import { m as Fd, i as Bd, c as sn, u as ze, O as Uo, a as Vd, g as Fn, b as Hd, d as Qm, A as yt, s as eg, v as Le, e as Pi, S as Qs, f as tg, h as nr, j as Ni, k as ng, l as Wd, n as og, o as Yc, r as rg, p as sg, C as Ud, q as ag, t as pl, w as ig, x as lg, y as ro, z as hl, B as so, D as He, E as De, F as Ar, G as Is, H as qd, I as cg, J as ug, K as dg, L as fg, M as pg, N as ml, P as hg, Q as mg, R as gg, T as Kd, U as vg, V as yg, W as bg, X as wg, Y as xg, Z as Yd, _ as Sg, $ as Xd, a0 as Cg, a1 as jg, a2 as Xc, a3 as kg, a4 as Gd, a5 as Eg, a6 as or, a7 as Rg, a8 as Pg, a9 as Zd, aa as gl, ab as Ng, ac as Jd, ad as Tg, ae as Mg, af as Ag, ag as Ig, ah as Lg, ai as Bn, aj as Dg, ak as Og, al as $g, am as _g, an as zg, ao as Fg, ap as Bg, aq as Vg, ar as Gc, as as Hg, at as Wg, au as Qd, av as Ug, aw as qg, ax as Kg, ay as Yg, az as Xg, aA as Gg, aB as Zc, aC as Jc, aD as Zg, aE as Jg } from "./chunk-main.js";
import { r as f, F as Qg, H as Dn, t as qo, v as Jt, R as jn, M as ev, J as tv, f as ce, u as ne, w as vl, y as rr, K as yl, j as l, B as oe, N as ef, a as Te, c as Oe, o as Ie, z as Ko, d as en, b as Gr, O as tf, n as mt, x as Ir, P as Gn, l as nf, E as nv, Q as ov, V as rv, W as sv, I as av, C as iv, U as ao, X as Vn, g as Je, h as Be, Y as Ls, Z as ea, _ as sr, e as of, $ as lv, A as kr, L as cv, m as We, i as Fe, T as ie, S as we, k as de, G as Pe, a0 as uv, a1 as bl } from "./chunk-mantine-root.js";
import { a as Qe, u as jt, C as ta, I as At, b as dv, d as fv, c as kt, r as Qc, T as eu } from "./chunk-Title.js";
import { t as y, formatNumber as ke, formatCount as Rt, getLocale as wl, setLocale as pv } from "./i18n.js";
function Ds(e, t) {
  return (n) => {
    if (typeof n != "string" || n.trim().length === 0) throw new Error(t);
    return `${e}-${n}`;
  };
}
function Lr(e, t) {
  let n = e;
  for (; (n = n.parentElement) && !n.matches(t); ) ;
  return n;
}
function tu(e, t, n) {
  for (let o = e - 1; o >= 0; o -= 1) if (!t[o].disabled) return o;
  if (n) {
    for (let o = t.length - 1; o > -1; o -= 1) if (!t[o].disabled) return o;
  }
  return e;
}
function nu(e, t, n) {
  for (let o = e + 1; o < t.length; o += 1) if (!t[o].disabled) return o;
  if (n) {
    for (let o = 0; o < t.length; o += 1) if (!t[o].disabled) return o;
  }
  return e;
}
function hv(e, t, n) {
  return Lr(e, n) === Lr(t, n);
}
function rf({ parentSelector: e, siblingSelector: t, onKeyDown: n, loop: o = !0, activateOnFocus: r = !1, dir: s = "rtl", orientation: a }) {
  return (i) => {
    n?.(i);
    const c = Array.from(Lr(i.currentTarget, e)?.querySelectorAll(t) || []).filter((m) => hv(i.currentTarget, m, e)), u = c.findIndex((m) => i.currentTarget === m), d = nu(u, c, o), p = tu(u, c, o), h = s === "rtl" ? p : d, g = s === "rtl" ? d : p;
    switch (i.key) {
      case "ArrowRight":
        a === "horizontal" && (i.stopPropagation(), i.preventDefault(), c[h].focus(), r && c[h].click());
        break;
      case "ArrowLeft":
        a === "horizontal" && (i.stopPropagation(), i.preventDefault(), c[g].focus(), r && c[g].click());
        break;
      case "ArrowUp":
        a === "vertical" && (i.stopPropagation(), i.preventDefault(), c[p].focus(), r && c[p].click());
        break;
      case "ArrowDown":
        a === "vertical" && (i.stopPropagation(), i.preventDefault(), c[d].focus(), r && c[d].click());
        break;
      case "Home":
        i.stopPropagation(), i.preventDefault(), c[nu(-1, c, !1)]?.focus();
        break;
      case "End":
        i.stopPropagation(), i.preventDefault(), c[tu(c.length, c, !1)]?.focus();
    }
  };
}
const Os = () => {
};
function mv(e, t = { active: !0 }) {
  return typeof e != "function" || !t.active ? t.onKeyDown || Os : (n) => {
    n.key === "Escape" && (e(n), t.onTrigger?.());
  };
}
function Eo(e, t) {
  return (n) => {
    e?.(n), t?.(n);
  };
}
function Mn(e, t, n) {
  return t === void 0 && n === void 0 ? e : t !== void 0 && n === void 0 ? Math.max(e, t) : Math.min(t === void 0 && n !== void 0 ? e : Math.max(e, t), n);
}
function gv(e, t) {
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
function Do(e) {
  const t = f.useRef(e);
  return f.useEffect(() => {
    t.current = e;
  }), f.useMemo(() => ((...n) => t.current?.(...n)), []);
}
function na(e, t) {
  const { delay: n, flushOnUnmount: o, leading: r, maxWait: s } = typeof t == "number" ? {
    delay: t,
    flushOnUnmount: !1,
    leading: !1,
    maxWait: void 0
  } : t, a = Do(e), i = f.useRef(0), c = f.useRef(0), u = f.useRef(null), d = f.useMemo(() => {
    const p = Object.assign((...h) => {
      window.clearTimeout(i.current), u.current = h;
      const g = p._isFirstCall;
      p._isFirstCall = !1;
      function m() {
        window.clearTimeout(i.current), window.clearTimeout(c.current), i.current = 0, c.current = 0, p._isFirstCall = !0, p._hasPendingCallback = !1;
      }
      function v() {
        s !== void 0 && c.current === 0 && (c.current = window.setTimeout(() => {
          if (i.current !== 0) {
            const j = u.current;
            m(), a(...j);
          }
        }, s));
      }
      if (r && g) {
        a(...h);
        const j = () => {
          m();
        }, C = () => {
          i.current !== 0 && (m(), a(...h));
        }, k = () => {
          m();
        };
        p.flush = C, p.cancel = k, i.current = window.setTimeout(j, n), v();
        return;
      }
      if (r && !g) {
        p._hasPendingCallback = !0;
        const j = () => {
          i.current !== 0 && (m(), a(...h));
        }, C = () => {
          m();
        };
        p.flush = j, p.cancel = C;
        const k = () => {
          m();
        };
        i.current = window.setTimeout(k, n), v();
        return;
      }
      p._hasPendingCallback = !0;
      const w = () => {
        i.current !== 0 && (m(), a(...h));
      }, x = () => {
        m();
      };
      p.flush = w, p.cancel = x, i.current = window.setTimeout(w, n), v();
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
  return f.useEffect(() => () => {
    o ? d.flush() : d.cancel();
  }, [d, o]), d;
}
const vv = ["mousedown", "touchstart"];
function sf(e, t, n, o = !0, r = !1) {
  const s = f.useRef(null), a = t || vv, i = f.useEffectEvent((u) => {
    const { target: d } = u ?? {};
    if (!document.body.contains(d) && d?.tagName !== "HTML") return;
    const p = u.composedPath();
    Array.isArray(n) ? n.every((h) => !!h && !p.includes(h)) && e(u) : s.current && !p.includes(s.current) && e(u);
  }), c = a.join(",");
  return f.useEffect(() => {
    if (!o) return;
    const u = c.split(",");
    return u.forEach((d) => document.addEventListener(d, i, r)), () => {
      u.forEach((d) => document.removeEventListener(d, i, r));
    };
  }, [
    c,
    o,
    r
  ]), s;
}
function yv(e, t) {
  return Qg("(prefers-color-scheme: dark)", e === "dark", t) ? "dark" : "light";
}
function af({ opened: e, shouldReturnFocus: t = !0 }) {
  const n = f.useRef(null), o = () => {
    n.current && "focus" in n.current && typeof n.current.focus == "function" && n.current?.focus({ preventScroll: !0 });
  };
  return Dn(() => {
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
const bv = /input|select|textarea|button|object/, lf = "a, input, select, textarea, button, object, [tabindex]";
function wv(e) {
  return e.style.display === "none";
}
function xv(e) {
  if (e.getAttribute("aria-hidden") || e.getAttribute("hidden") || e.getAttribute("type") === "hidden") return !1;
  let t = e;
  for (; t && !(t === document.body || t.nodeType === 11); ) {
    if (wv(t)) return !1;
    t = t.parentNode;
  }
  return !0;
}
function cf(e) {
  let t = e.getAttribute("tabindex");
  return t === null && (t = void 0), parseInt(t, 10);
}
function Ti(e) {
  const t = e.nodeName.toLowerCase(), n = !Number.isNaN(cf(e));
  return (bv.test(t) && !e.disabled || e instanceof HTMLAnchorElement && e.href || n) && xv(e);
}
function uf(e) {
  const t = cf(e);
  return (Number.isNaN(t) || t >= 0) && Ti(e);
}
function Sv(e) {
  return Array.from(e.querySelectorAll(lf)).filter(uf);
}
function Cv(e, t) {
  const n = Sv(e);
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
function jv(e = !0) {
  const t = f.useRef(null), n = (r) => {
    let s = r.querySelector("[data-autofocus]");
    if (!s) {
      const a = Array.from(r.querySelectorAll(lf));
      s = a.find(uf) || a.find(Ti) || null, !s && Ti(r) && (s = r);
    }
    s ? s.focus({ preventScroll: !0 }) : console.warn("[@mantine/hooks/use-focus-trap] Failed to find focusable element within provided node", r);
  }, o = f.useCallback((r) => {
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
  return f.useEffect(() => {
    if (!e) return;
    t.current && setTimeout(() => {
      t.current && n(t.current);
    });
    const r = (s) => {
      s.key === "Tab" && t.current && Cv(t.current, s);
    };
    return document.addEventListener("keydown", r), () => document.removeEventListener("keydown", r);
  }, [e]), o;
}
const kv = (e) => (e + 1) % 1e6;
function Ev() {
  const [, e] = f.useReducer(kv, 0);
  return e;
}
function Rv(e, t, n) {
  const o = f.useEffectEvent(t);
  f.useEffect(() => (window.addEventListener(e, o, n), () => window.removeEventListener(e, o, n)), [e]);
}
function df(e) {
  return {
    x: Mn(e.x, 0, 1),
    y: Mn(e.y, 0, 1)
  };
}
function ff(e, t, n = "ltr") {
  const o = f.useRef(!1), r = f.useRef(!1), s = f.useRef(0), a = f.useRef(null), [i, c] = f.useState(!1);
  return f.useEffect(() => (o.current = !0, () => {
    a.current?.();
  }), []), {
    ref: f.useCallback((u) => {
      const d = ({ x: C, y: k }) => {
        cancelAnimationFrame(s.current), s.current = requestAnimationFrame(() => {
          if (o.current && u) {
            u.style.userSelect = "none";
            const R = u.getBoundingClientRect();
            if (R.width && R.height) {
              const M = Mn((C - R.left) / R.width, 0, 1);
              e({
                x: n === "ltr" ? M : 1 - M,
                y: Mn((k - R.top) / R.height, 0, 1)
              });
            }
          }
        });
      }, p = () => {
        document.addEventListener("mousemove", w), document.addEventListener("mouseup", m), document.addEventListener("touchmove", j, { passive: !1 }), document.addEventListener("touchend", m);
      }, h = () => {
        document.removeEventListener("mousemove", w), document.removeEventListener("mouseup", m), document.removeEventListener("touchmove", j), document.removeEventListener("touchend", m);
      }, g = () => {
        !r.current && o.current && (r.current = !0, typeof t?.onScrubStart == "function" && t.onScrubStart(), c(!0), p());
      }, m = () => {
        r.current && o.current && (r.current = !1, c(!1), h(), setTimeout(() => {
          typeof t?.onScrubEnd == "function" && t.onScrubEnd();
        }, 0));
      }, v = (C) => {
        g(), C.preventDefault(), w(C);
      }, w = (C) => d({
        x: C.clientX,
        y: C.clientY
      }), x = (C) => {
        C.cancelable && C.preventDefault(), g(), j(C);
      }, j = (C) => {
        C.cancelable && C.preventDefault(), d({
          x: C.changedTouches[0].clientX,
          y: C.changedTouches[0].clientY
        });
      };
      return u?.addEventListener("mousedown", v), u?.addEventListener("touchstart", x, { passive: !1 }), a.current = () => {
        h(), cancelAnimationFrame(s.current);
      }, () => {
        u && (u.removeEventListener("mousedown", v), u.removeEventListener("touchstart", x));
      };
    }, [n, e]),
    active: i
  };
}
function Pv(e, t) {
  if (!e || !t) return !1;
  if (e === t) return !0;
  if (e.length !== t.length) return !1;
  for (let n = 0; n < e.length; n += 1) if (!gv(e[n], t[n])) return !1;
  return !0;
}
function Nv(e) {
  const t = f.useRef([]), n = f.useRef(0);
  return Pv(t.current, e) || (t.current = e, n.current += 1), [n.current];
}
function ou(e, t) {
  f.useEffect(e, Nv(t));
}
function Tv(e, t, n = { autoInvoke: !1 }) {
  const o = f.useRef(null), r = Do(e), s = f.useCallback((...i) => {
    o.current || (o.current = window.setTimeout(() => {
      r(...i), o.current = null;
    }, t));
  }, [t]), a = f.useCallback(() => {
    o.current && (window.clearTimeout(o.current), o.current = null);
  }, []);
  return f.useEffect(() => (n.autoInvoke && s(), a), [a, s]), {
    start: s,
    clear: a
  };
}
function Mv(e) {
  const t = f.useRef(void 0);
  return f.useEffect(() => {
    t.current = e;
  }, [e]), t.current;
}
function Av() {
  const [e, t] = f.useState(!1);
  return qo(() => {
    t(typeof window < "u" && !Iv() && "EyeDropper" in window);
  }, []), {
    supported: e,
    open: f.useCallback((n = {}) => e ? new window.EyeDropper().open(n) : Promise.resolve(void 0), [e])
  };
}
function Iv() {
  return navigator.userAgent.includes("OPR");
}
function Lv(e, t, n) {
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
function Dv() {
  const [e, t] = f.useState(!1);
  return f.useEffect(() => t(!0), []), e;
}
const Ov = ["mouse", "touch"], $v = 10;
function _v(e, t = {}) {
  const { threshold: n = 400, events: o = Ov, cancelOnMove: r = !1, onStart: s, onFinish: a, onCancel: i } = t, c = f.useRef(!1), u = f.useRef(!1), d = f.useRef(-1), p = f.useRef(null);
  f.useEffect(() => () => window.clearTimeout(d.current), []);
  const h = o.join(",");
  return f.useMemo(() => {
    if (typeof e != "function") return {};
    const g = r !== !1, m = r === !0 ? $v : r === !1 ? 0 : r, v = (C) => {
      !su(C) && !Mi(C) || (s && s(C), p.current = ru(C), u.current = !0, d.current = window.setTimeout(() => {
        e(C), c.current = !0;
      }, n));
    }, w = (C) => {
      !su(C) && !Mi(C) || (c.current ? a && a(C) : u.current && i && i(C), c.current = !1, u.current = !1, p.current = null, d.current !== -1 && (window.clearTimeout(d.current), d.current = -1));
    }, x = (C) => {
      if (!g || !u.current || c.current) return;
      const k = ru(C);
      if (!k || !p.current) return;
      const R = k.x - p.current.x, M = k.y - p.current.y;
      Math.sqrt(R * R + M * M) > m && w(C);
    }, j = {};
    return o.includes("mouse") && (j.onMouseDown = v, j.onMouseUp = w, j.onMouseLeave = w, g && (j.onMouseMove = x)), o.includes("touch") && (j.onTouchStart = v, j.onTouchEnd = w, j.onTouchCancel = w, g && (j.onTouchMove = x)), j;
  }, [
    e,
    n,
    i,
    a,
    s,
    r,
    h
  ]);
}
function ru(e) {
  if (Mi(e)) {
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
function Mi(e) {
  return window.TouchEvent ? e.nativeEvent instanceof TouchEvent : "touches" in e.nativeEvent;
}
function su(e) {
  return e.nativeEvent instanceof MouseEvent;
}
function zv(e) {
  if (!e || typeof e == "string") return 0;
  const t = e / 36;
  return Math.round((4 + 15 * t ** 0.25 + t / 5) * 10);
}
function Ka(e) {
  return e.current ? e.current.scrollHeight : "auto";
}
function $s(e) {
  return typeof e == "number" && e > 0;
}
function Fv({ transitionDuration: e, transitionTimingFunction: t = "ease", onTransitionEnd: n, onTransitionStart: o, expanded: r, keepMounted: s }) {
  const a = {
    height: 0,
    overflow: "hidden",
    ...s ? {} : { display: "none" }
  }, i = f.useEffectEvent(() => o?.()), c = f.useEffectEvent(() => n?.()), u = f.useRef(null), [d, p] = f.useState(r ? {} : a), [h, g] = f.useState(r ? "entered" : "exited"), m = (C) => {
    Jt.flushSync(() => p(C));
  }, v = (C) => {
    m((k) => ({
      ...k,
      ...C
    }));
  }, w = (C) => {
    const k = e ?? zv(C);
    return { transition: `height ${k}ms ${t}, opacity ${k}ms ${t}` };
  }, x = f.useRef(0);
  Dn(() => {
    x.current += 1;
    const C = x.current, k = () => x.current === C;
    e !== 0 && i(), r ? window.requestAnimationFrame(() => {
      !k() || !u.current || (Jt.flushSync(() => g("entering")), v({
        willChange: "height",
        display: "block",
        overflow: "hidden"
      }), window.requestAnimationFrame(() => {
        if (!k() || !u.current) return;
        const R = Ka(u);
        if (!$s(R)) {
          m({}), g("entered"), c();
          return;
        }
        v({
          ...w(R),
          height: R
        });
      }));
    }) : window.requestAnimationFrame(() => {
      if (!k() || !u.current) return;
      Jt.flushSync(() => g("exiting"));
      const R = Ka(u);
      if (!$s(R)) {
        m(a), g("exited"), c();
        return;
      }
      v({
        ...w(R),
        willChange: "height",
        height: R
      }), window.requestAnimationFrame(() => {
        !k() || !u.current || v({
          height: 0,
          overflow: "hidden"
        });
      });
    });
  }, [r]);
  const j = (C) => {
    if (!(C.target !== u.current || C.propertyName !== "height"))
      if (r) {
        const k = Ka(u);
        k === d.height ? m({}) : v({ height: k }), g("entered"), c();
      } else d.height === 0 && (m(a), g("exited"), c());
  };
  return {
    state: h,
    getCollapseProps: (C) => ({
      "aria-hidden": !r,
      inert: !r,
      ref: Fd(u, C?.ref),
      onTransitionEnd: j,
      style: {
        boxSizing: "border-box",
        ...C?.style,
        ...d
      }
    })
  };
}
function Bv(e) {
  if (!e || typeof e == "string") return 0;
  const t = e / 36;
  return Math.round((4 + 15 * t ** 0.25 + t / 5) * 10);
}
function Ya(e) {
  return e.current ? e.current.scrollWidth : "auto";
}
function Vv({ transitionDuration: e, transitionTimingFunction: t = "ease", onTransitionEnd: n, onTransitionStart: o, expanded: r, keepMounted: s }) {
  const a = {
    width: 0,
    overflow: "hidden",
    ...s ? {} : { display: "none" }
  }, i = f.useEffectEvent(() => o?.()), c = f.useEffectEvent(() => n?.()), u = f.useRef(null), [d, p] = f.useState(r ? {} : a), [h, g] = f.useState(r ? "entered" : "exited"), m = (C) => {
    Jt.flushSync(() => p(C));
  }, v = (C) => {
    m((k) => ({
      ...k,
      ...C
    }));
  }, w = (C) => {
    const k = e ?? Bv(C);
    return { transition: `width ${k}ms ${t}, opacity ${k}ms ${t}` };
  }, x = f.useRef(0);
  Dn(() => {
    x.current += 1;
    const C = x.current, k = () => x.current === C;
    e !== 0 && i(), r ? window.requestAnimationFrame(() => {
      !k() || !u.current || (Jt.flushSync(() => g("entering")), v({
        willChange: "width",
        display: "block",
        overflow: "hidden"
      }), window.requestAnimationFrame(() => {
        if (!k() || !u.current) return;
        const R = Ya(u);
        if (!$s(R)) {
          m({}), g("entered"), c();
          return;
        }
        v({
          ...w(R),
          width: R
        });
      }));
    }) : window.requestAnimationFrame(() => {
      if (!k() || !u.current) return;
      Jt.flushSync(() => g("exiting"));
      const R = Ya(u);
      if (!$s(R)) {
        m(a), g("exited"), c();
        return;
      }
      v({
        ...w(R),
        willChange: "width",
        width: R
      }), window.requestAnimationFrame(() => {
        !k() || !u.current || v({
          width: 0,
          overflow: "hidden"
        });
      });
    });
  }, [r]);
  const j = (C) => {
    if (!(C.target !== u.current || C.propertyName !== "width"))
      if (r) {
        const k = Ya(u);
        k === d.width ? m({}) : v({ width: k }), g("entered"), c();
      } else d.width === 0 && (m(a), g("exited"), c());
  };
  return {
    state: h,
    getCollapseProps: (C) => ({
      "aria-hidden": !r,
      inert: !r,
      ref: Fd(u, C?.ref),
      onTransitionEnd: j,
      style: {
        boxSizing: "border-box",
        ...C?.style,
        ...d
      }
    })
  };
}
function pf() {
  return typeof process < "u" && process.env, "development";
}
function hf(e) {
  const t = /* @__PURE__ */ new Map();
  return (...n) => {
    const o = JSON.stringify(n);
    if (t.has(o)) return t.get(o);
    const r = e(...n);
    return t.set(o, r), r;
  };
}
function oa(e) {
  const t = jn.version;
  return typeof jn.version != "string" || t.startsWith("18.") ? e?.ref : e?.props?.ref;
}
function Hv(e) {
  return typeof e == "string" || typeof e == "number" || typeof e == "boolean" || typeof e == "bigint";
}
function Ss(e, t = document) {
  const n = t.querySelector(e);
  if (n) return n;
  const o = t.querySelectorAll("*");
  for (let r = 0; r < o.length; r += 1) {
    const s = o[r];
    if (s.shadowRoot) {
      const a = Ss(e, s.shadowRoot);
      if (a) return a;
    }
  }
  return null;
}
function an(e, t = document) {
  const n = [], o = t.querySelectorAll(e);
  n.push(...Array.from(o));
  const r = t.querySelectorAll("*");
  for (let s = 0; s < r.length; s += 1) {
    const a = r[s];
    if (a.shadowRoot) {
      const i = an(e, a.shadowRoot);
      n.push(...i);
    }
  }
  return n;
}
function Yt(e) {
  if (!e) return document;
  const t = e.getRootNode();
  return t instanceof ShadowRoot || t instanceof Document ? t : document;
}
function mo(e) {
  const t = f.Children.toArray(e);
  return t.length !== 1 || !Bd(t[0]) ? null : t[0];
}
function Zr(e, t) {
  return typeof e == "boolean" ? e : t.autoContrast;
}
function au(e) {
  const t = document.createElement("style");
  return t.setAttribute("data-mantine-styles", "inline"), t.innerHTML = "*, *::before, *::after {transition: none !important;}", t.setAttribute("data-mantine-disable-transition", "true"), e && t.setAttribute("nonce", e), document.head.appendChild(t), () => document.querySelectorAll("[data-mantine-disable-transition]").forEach((o) => o.remove());
}
function Wv({ keepTransitions: e } = {}) {
  const t = f.useRef(Os), n = f.useRef(-1), o = f.use(ev), r = tv(), s = f.useRef(r?.());
  if (!o) throw new Error("[@mantine/core] MantineProvider was not found in tree");
  const a = (p) => {
    o.setColorScheme(p), t.current = e ? () => {
    } : au(s.current), window.clearTimeout(n.current), n.current = window.setTimeout(() => {
      t.current?.();
    }, 10);
  }, i = () => {
    o.clearColorScheme(), t.current = e ? () => {
    } : au(s.current), window.clearTimeout(n.current), n.current = window.setTimeout(() => {
      t.current?.();
    }, 10);
  }, c = yv("light", { getInitialValueInEffect: !1 }), u = o.colorScheme === "auto" ? c : o.colorScheme, d = f.useCallback(() => a(u === "light" ? "dark" : "light"), [a, u]);
  return f.useEffect(() => () => {
    t.current?.(), window.clearTimeout(n.current);
  }, []), {
    colorScheme: o.colorScheme,
    setColorScheme: a,
    clearColorScheme: i,
    toggleColorScheme: d
  };
}
function _s(e, t) {
  return Array.isArray(e) ? [...e].reduce((n, o) => ({
    ...n,
    ..._s(o, t)
  }), {}) : typeof e == "function" ? e(t) : e ?? {};
}
const Uv = f.createContext({
  dir: "ltr",
  toggleDirection: () => {
  },
  setDirection: () => {
  }
});
function go() {
  return f.use(Uv);
}
const qv = {
  transitionDuration: 200,
  transitionTimingFunction: "ease",
  animateOpacity: !0,
  orientation: "vertical",
  keepMounted: !0,
  keepMountedMode: "activity"
}, mf = ce((e) => {
  const { children: t, expanded: n, transitionDuration: o, transitionTimingFunction: r, style: s, onTransitionEnd: a, onTransitionStart: i, animateOpacity: c, keepMounted: u, keepMountedMode: d, ref: p, orientation: h, ...g } = ne("Collapse", qv, e), m = vl(), v = rr(), w = yl(), x = v.respectReducedMotion && w ? 0 : o, j = (h === "horizontal" ? Vv : Fv)({
    expanded: n,
    transitionDuration: x,
    transitionTimingFunction: r,
    onTransitionEnd: a,
    onTransitionStart: i,
    keepMounted: !1
  });
  if (x === 0)
    return u === !0 && (d === "display-none" || m !== "test") ? d === "display-none" ? /* @__PURE__ */ l.jsx(oe, {
      ...g,
      style: {
        ..._s(s, v),
        ...n ? {} : { display: "none" }
      },
      ref: p,
      children: t
    }) : /* @__PURE__ */ l.jsx(f.Activity, {
      mode: n ? "visible" : "hidden",
      children: /* @__PURE__ */ l.jsx(oe, {
        ...g,
        style: s,
        ref: p,
        children: t
      })
    }) : n ? /* @__PURE__ */ l.jsx(oe, {
      ...g,
      style: s,
      ref: p,
      children: t
    }) : null;
  const C = j.state === "exited";
  let k;
  return u === !1 ? k = C ? null : t : u === !0 ? k = d === "display-none" ? t : /* @__PURE__ */ l.jsx(f.Activity, {
    mode: C ? "hidden" : "visible",
    children: t
  }) : k = t, /* @__PURE__ */ l.jsx(oe, {
    ...g,
    ...j.getCollapseProps({
      style: {
        opacity: n || !c ? 1 : 0,
        transition: c ? `opacity ${x}ms ${r}` : "none",
        ..._s(s, v),
        ...u && d === "display-none" && C ? { display: "none" } : {}
      },
      ref: p
    }),
    children: k
  });
});
mf.displayName = "@mantine/core/Collapse";
const [Kv, Lt] = sn("ScrollArea.Root component was not found in tree");
function On(e, t) {
  const n = f.useEffectEvent(t);
  qo(() => {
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
function Yv(e) {
  const { style: t, ...n } = e, o = Lt(), [r, s] = f.useState(0), [a, i] = f.useState(0), c = !!(r && a);
  return On(o.scrollbarX, () => {
    const u = o.scrollbarX?.offsetHeight || 0;
    o.onCornerHeightChange(u), i(u);
  }), On(o.scrollbarY, () => {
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
function Xv(e) {
  const t = Lt(), n = !!(t.scrollbarX && t.scrollbarY);
  return t.type !== "scroll" && n ? /* @__PURE__ */ l.jsx(Yv, { ...e }) : null;
}
const Gv = {
  scrollHideDelay: 1e3,
  type: "hover"
};
function gf(e) {
  const { type: t, scrollHideDelay: n, scrollbars: o, getStyles: r, ref: s, ...a } = ne("ScrollAreaRoot", Gv, e), [i, c] = f.useState(null), [u, d] = f.useState(null), [p, h] = f.useState(null), [g, m] = f.useState(null), [v, w] = f.useState(null), [x, j] = f.useState(0), [C, k] = f.useState(0), [R, M] = f.useState(!1), [D, b] = f.useState(!1), T = ze(s, c);
  return /* @__PURE__ */ l.jsx(Kv, {
    value: {
      type: t,
      scrollHideDelay: n,
      scrollArea: i,
      viewport: u,
      onViewportChange: d,
      content: p,
      onContentChange: h,
      scrollbarX: g,
      onScrollbarXChange: m,
      scrollbarXEnabled: R,
      onScrollbarXEnabledChange: M,
      scrollbarY: v,
      onScrollbarYChange: w,
      scrollbarYEnabled: D,
      onScrollbarYEnabledChange: b,
      onCornerWidthChange: j,
      onCornerHeightChange: k,
      getStyles: r
    },
    children: /* @__PURE__ */ l.jsx(oe, {
      ...a,
      ref: T,
      __vars: {
        "--sa-corner-width": o !== "xy" ? "0px" : `${x}px`,
        "--sa-corner-height": o !== "xy" ? "0px" : `${C}px`
      }
    })
  });
}
gf.displayName = "@mantine/core/ScrollAreaRoot";
function vf(e, t) {
  const n = e / t;
  return Number.isNaN(n) ? 0 : n;
}
function ra(e) {
  const t = vf(e.viewport, e.content), n = e.scrollbar.paddingStart + e.scrollbar.paddingEnd, o = (e.scrollbar.size - n) * t;
  return Math.max(o, 18);
}
function yf(e, t) {
  return (n) => {
    if (e[0] === e[1] || t[0] === t[1]) return t[0];
    const o = (t[1] - t[0]) / (e[1] - e[0]);
    return t[0] + o * (n - e[0]);
  };
}
function Zv(e, [t, n]) {
  return Math.min(n, Math.max(t, e));
}
function iu(e, t, n = "ltr") {
  const o = ra(t), r = t.scrollbar.paddingStart + t.scrollbar.paddingEnd, s = t.scrollbar.size - r, a = t.content - t.viewport, i = s - o, c = Zv(e, n === "ltr" ? [0, a] : [a * -1, 0]);
  return yf([0, a], [0, i])(c);
}
function Jv(e, t, n, o = "ltr") {
  const r = ra(n), s = r / 2, a = t || s, i = r - a, c = n.scrollbar.paddingStart + a, u = n.scrollbar.size - n.scrollbar.paddingEnd - i, d = n.content - n.viewport, p = o === "ltr" ? [0, d] : [d * -1, 0];
  return yf([c, u], p)(e);
}
function bf(e, t) {
  return e > 0 && e < t;
}
function Rn(e) {
  return e ? parseInt(e, 10) : 0;
}
function Zn(e, t, { checkForDefaultPrevented: n = !0 } = {}) {
  return (o) => {
    e?.(o), (n === !1 || !o.defaultPrevented) && t?.(o);
  };
}
const [Qv, wf] = sn("ScrollAreaScrollbar was not found in tree");
function xf(e) {
  const { sizes: t, hasThumb: n, onThumbChange: o, onThumbPointerUp: r, onThumbPointerDown: s, onThumbPositionChange: a, onDragScroll: i, onWheelScroll: c, onResize: u, ref: d, ...p } = e, h = Lt(), [g, m] = f.useState(null), v = ze(d, m), w = f.useRef(null), x = f.useRef(""), { viewport: j } = h, C = t.content - t.viewport, k = f.useEffectEvent(c), R = Do(a), M = na(u, 10), D = (b) => {
    if (w.current) {
      const T = b.clientX - w.current.left, $ = b.clientY - w.current.top;
      i({
        x: T,
        y: $
      });
    }
  };
  return f.useEffect(() => {
    const b = (T) => {
      const $ = T.target;
      g?.contains($) && k(T, C);
    };
    return document.addEventListener("wheel", b, { passive: !1 }), () => document.removeEventListener("wheel", b, { passive: !1 });
  }, [
    j,
    g,
    C
  ]), f.useEffect(R, [t, R]), On(g, M), On(h.content, M), /* @__PURE__ */ l.jsx(Qv, {
    value: {
      scrollbar: g,
      hasThumb: n,
      onThumbChange: Do(o),
      onThumbPointerUp: Do(r),
      onThumbPositionChange: R,
      onThumbPointerDown: Do(s)
    },
    children: /* @__PURE__ */ l.jsx("div", {
      ...p,
      ref: v,
      "data-mantine-scrollbar": !0,
      style: {
        position: "absolute",
        ...p.style
      },
      onPointerDown: Zn(e.onPointerDown, (b) => {
        b.preventDefault(), b.button === 0 && (b.target.setPointerCapture(b.pointerId), w.current = g.getBoundingClientRect(), x.current = document.body.style.webkitUserSelect, document.body.style.webkitUserSelect = "none", D(b));
      }),
      onPointerMove: Zn(e.onPointerMove, D),
      onPointerUp: Zn(e.onPointerUp, (b) => {
        const T = b.target;
        T.hasPointerCapture(b.pointerId) && (b.preventDefault(), T.releasePointerCapture(b.pointerId));
      }),
      onLostPointerCapture: () => {
        document.body.style.webkitUserSelect = x.current, w.current = null;
      }
    })
  });
}
const Sf = (e) => {
  const { sizes: t, onSizesChange: n, style: o, ref: r, ...s } = e, a = Lt(), [i, c] = f.useState(), u = f.useRef(null), d = ze(r, u, a.onScrollbarXChange);
  return f.useEffect(() => {
    u.current && c(getComputedStyle(u.current));
  }, [u]), /* @__PURE__ */ l.jsx(xf, {
    "data-orientation": "horizontal",
    ...s,
    ref: d,
    sizes: t,
    style: {
      ...o,
      "--sa-thumb-width": `${ra(t)}px`
    },
    onThumbPointerDown: (p) => e.onThumbPointerDown(p.x),
    onDragScroll: (p) => e.onDragScroll(p.x),
    onWheelScroll: (p, h) => {
      if (a.viewport) {
        const g = a.viewport.scrollLeft + p.deltaX;
        e.onWheelScroll(g), bf(g, h) && p.preventDefault();
      }
    },
    onResize: () => {
      u.current && a.viewport && i && n({
        content: a.viewport.scrollWidth,
        viewport: a.viewport.offsetWidth,
        scrollbar: {
          size: u.current.clientWidth,
          paddingStart: Rn(i.paddingLeft),
          paddingEnd: Rn(i.paddingRight)
        }
      });
    }
  });
};
Sf.displayName = "@mantine/core/ScrollAreaScrollbarX";
function Cf(e) {
  const { sizes: t, onSizesChange: n, style: o, ref: r, ...s } = e, a = Lt(), [i, c] = f.useState(), u = f.useRef(null), d = ze(r, u, a.onScrollbarYChange);
  return f.useEffect(() => {
    u.current && c(window.getComputedStyle(u.current));
  }, []), /* @__PURE__ */ l.jsx(xf, {
    ...s,
    "data-orientation": "vertical",
    ref: d,
    sizes: t,
    style: {
      "--sa-thumb-height": `${ra(t)}px`,
      ...o
    },
    onThumbPointerDown: (p) => e.onThumbPointerDown(p.y),
    onDragScroll: (p) => e.onDragScroll(p.y),
    onWheelScroll: (p, h) => {
      if (a.viewport) {
        const g = a.viewport.scrollTop + p.deltaY;
        e.onWheelScroll(g), bf(g, h) && p.preventDefault();
      }
    },
    onResize: () => {
      u.current && a.viewport && i && n({
        content: a.viewport.scrollHeight,
        viewport: a.viewport.offsetHeight,
        scrollbar: {
          size: u.current.clientHeight,
          paddingStart: Rn(i.paddingTop),
          paddingEnd: Rn(i.paddingBottom)
        }
      });
    }
  });
}
Cf.displayName = "@mantine/core/ScrollAreaScrollbarY";
function sa(e) {
  const { orientation: t = "vertical", ...n } = e, { dir: o } = go(), r = Lt(), s = f.useRef(null), a = f.useRef(0), [i, c] = f.useState({
    content: 0,
    viewport: 0,
    scrollbar: {
      size: 0,
      paddingStart: 0,
      paddingEnd: 0
    }
  }), u = vf(i.viewport, i.content), d = {
    ...n,
    sizes: i,
    onSizesChange: c,
    hasThumb: u > 0 && u < 1,
    onThumbChange: (h) => {
      s.current = h;
    },
    onThumbPointerUp: () => {
      a.current = 0;
    },
    onThumbPointerDown: (h) => {
      a.current = h;
    }
  }, p = (h, g) => Jv(h, a.current, i, g);
  return t === "horizontal" ? /* @__PURE__ */ l.jsx(Sf, {
    ...d,
    onThumbPositionChange: () => {
      if (r.viewport && s.current) {
        const h = r.viewport.scrollLeft, g = iu(h, i, o);
        s.current.style.transform = `translate3d(${g}px, 0, 0)`;
      }
    },
    onWheelScroll: (h) => {
      r.viewport && (r.viewport.scrollLeft = h);
    },
    onDragScroll: (h) => {
      r.viewport && (r.viewport.scrollLeft = p(h, o));
    }
  }) : t === "vertical" ? /* @__PURE__ */ l.jsx(Cf, {
    ...d,
    onThumbPositionChange: () => {
      if (r.viewport && s.current) {
        const h = r.viewport.scrollTop, g = iu(h, i);
        i.scrollbar.size === 0 ? s.current.style.setProperty("--thumb-opacity", "0") : s.current.style.setProperty("--thumb-opacity", "1"), s.current.style.transform = `translate3d(0, ${g}px, 0)`;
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
sa.displayName = "@mantine/core/ScrollAreaScrollbarVisible";
function xl(e) {
  const t = Lt(), { forceMount: n, ...o } = e, [r, s] = f.useState(!1), a = e.orientation === "horizontal", i = na(() => {
    if (t.viewport) {
      const c = t.viewport.offsetWidth < t.viewport.scrollWidth, u = t.viewport.offsetHeight < t.viewport.scrollHeight;
      s(a ? c : u);
    }
  }, 10);
  return On(t.viewport, i), On(t.content, i), n || r ? /* @__PURE__ */ l.jsx(sa, {
    "data-state": r ? "visible" : "hidden",
    ...o
  }) : null;
}
xl.displayName = "@mantine/core/ScrollAreaScrollbarAuto";
function jf(e) {
  const { forceMount: t, ...n } = e, o = Lt(), [r, s] = f.useState(!1);
  return f.useEffect(() => {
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
  }, [o.scrollArea, o.scrollHideDelay]), t || r ? /* @__PURE__ */ l.jsx(xl, {
    "data-state": r ? "visible" : "hidden",
    ...n
  }) : null;
}
jf.displayName = "@mantine/core/ScrollAreaScrollbarHover";
function ey(e) {
  const { forceMount: t, ...n } = e, o = Lt(), r = e.orientation === "horizontal", [s, a] = f.useState("hidden"), i = na(() => a("idle"), 100);
  return f.useEffect(() => {
    if (s === "idle") {
      const c = window.setTimeout(() => a("hidden"), o.scrollHideDelay);
      return () => window.clearTimeout(c);
    }
  }, [s, o.scrollHideDelay]), f.useEffect(() => {
    const { viewport: c } = o, u = r ? "scrollLeft" : "scrollTop";
    if (c) {
      let d = c[u];
      const p = () => {
        const h = c[u];
        d !== h && (a("scrolling"), i()), d = h;
      };
      return c.addEventListener("scroll", p), () => c.removeEventListener("scroll", p);
    }
  }, [
    o.viewport,
    r,
    i
  ]), t || s !== "hidden" ? /* @__PURE__ */ l.jsx(sa, {
    "data-state": s === "hidden" ? "hidden" : "visible",
    ...n,
    onPointerEnter: Zn(e.onPointerEnter, () => a("interacting")),
    onPointerLeave: Zn(e.onPointerLeave, () => a("idle"))
  }) : null;
}
function Ai(e) {
  const { forceMount: t, ...n } = e, o = Lt(), { onScrollbarXEnabledChange: r, onScrollbarYEnabledChange: s } = o, a = e.orientation === "horizontal";
  return f.useEffect(() => (a ? r(!0) : s(!0), () => {
    a ? r(!1) : s(!1);
  }), [
    a,
    r,
    s
  ]), o.type === "hover" ? /* @__PURE__ */ l.jsx(jf, {
    ...n,
    forceMount: t
  }) : o.type === "scroll" ? /* @__PURE__ */ l.jsx(ey, {
    ...n,
    forceMount: t
  }) : o.type === "auto" ? /* @__PURE__ */ l.jsx(xl, {
    ...n,
    forceMount: t
  }) : o.type === "always" ? /* @__PURE__ */ l.jsx(sa, { ...n }) : null;
}
Ai.displayName = "@mantine/core/ScrollAreaScrollbar";
function ty(e, t = () => {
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
function kf(e) {
  const { style: t, ref: n, ...o } = e, r = Lt(), s = wf(), { onThumbPositionChange: a } = s, i = ze(n, s.onThumbChange), c = f.useRef(void 0), u = na(() => {
    c.current && (c.current(), c.current = void 0);
  }, 100);
  return f.useEffect(() => {
    const { viewport: d } = r;
    if (d) {
      const p = () => {
        if (u(), !c.current) {
          const h = ty(d, a);
          c.current = h, a();
        }
      };
      return a(), d.addEventListener("scroll", p), () => d.removeEventListener("scroll", p);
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
    onPointerDownCapture: Zn(e.onPointerDownCapture, (d) => {
      const p = d.target.getBoundingClientRect(), h = d.clientX - p.left, g = d.clientY - p.top;
      s.onThumbPointerDown({
        x: h,
        y: g
      });
    }),
    onPointerUp: Zn(e.onPointerUp, s.onThumbPointerUp)
  });
}
kf.displayName = "@mantine/core/ScrollAreaThumb";
function Ii(e) {
  const { forceMount: t, ...n } = e, o = wf();
  return t || o.hasThumb ? /* @__PURE__ */ l.jsx(kf, { ...n }) : null;
}
Ii.displayName = "@mantine/core/ScrollAreaThumb";
function Ef({ children: e, style: t, ref: n, onWheel: o, ...r }) {
  const s = Lt(), a = ze(n, s.onViewportChange), i = (c) => {
    if (o?.(c), s.scrollbarXEnabled && s.viewport && c.shiftKey) {
      const { scrollTop: u, scrollHeight: d, clientHeight: p, scrollWidth: h, clientWidth: g } = s.viewport, m = u < 1, v = u >= d - p - 1;
      h > g && (m || v) && c.stopPropagation();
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
Ef.displayName = "@mantine/core/ScrollAreaViewport";
var Sl = {
  root: "m_d57069b5",
  content: "m_b1336c6",
  viewport: "m_c0783ff9",
  viewportInner: "m_f8f631dd",
  scrollbar: "m_c44ba933",
  thumb: "m_d8b5e363",
  corner: "m_21657268"
};
function aa() {
  return typeof window < "u";
}
function ar(e) {
  return Rf(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function ut(e) {
  var t;
  return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function gn(e) {
  var t;
  return (t = (Rf(e) ? e.ownerDocument : e.document) || window.document) == null ? void 0 : t.documentElement;
}
function Rf(e) {
  return aa() ? e instanceof Node || e instanceof ut(e).Node : !1;
}
function _e(e) {
  return aa() ? e instanceof Element || e instanceof ut(e).Element : !1;
}
function qt(e) {
  return aa() ? e instanceof HTMLElement || e instanceof ut(e).HTMLElement : !1;
}
function zs(e) {
  return !aa() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof ut(e).ShadowRoot;
}
function ia(e) {
  const {
    overflow: t,
    overflowX: n,
    overflowY: o,
    display: r
  } = Wt(e);
  return /auto|scroll|overlay|hidden|clip/.test(t + o + n) && r !== "inline" && r !== "contents";
}
function ny(e) {
  return /^(table|td|th)$/.test(ar(e));
}
function la(e) {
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
const oy = /transform|translate|scale|rotate|perspective|filter/, ry = /paint|layout|strict|content/, Wn = (e) => !!e && e !== "none";
let Xa;
function Cl(e) {
  const t = _e(e) ? Wt(e) : e;
  return Wn(t.transform) || Wn(t.translate) || Wn(t.scale) || Wn(t.rotate) || Wn(t.perspective) || !ca() && (Wn(t.backdropFilter) || Wn(t.filter)) || oy.test(t.willChange || "") || ry.test(t.contain || "");
}
function sy(e) {
  let t = $n(e);
  for (; qt(t) && !An(t); ) {
    if (Cl(t))
      return t;
    if (la(t))
      return null;
    t = $n(t);
  }
  return null;
}
function ca() {
  return Xa == null && (Xa = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), Xa;
}
function An(e) {
  return /^(html|body|#document)$/.test(ar(e));
}
function Wt(e) {
  return ut(e).getComputedStyle(e);
}
function ua(e) {
  return _e(e) ? {
    scrollLeft: e.scrollLeft,
    scrollTop: e.scrollTop
  } : {
    scrollLeft: e.scrollX,
    scrollTop: e.scrollY
  };
}
function $n(e) {
  if (ar(e) === "html")
    return e;
  const t = (
    // Step into the shadow DOM of the parent of a slotted node.
    e.assignedSlot || // DOM Element detected.
    e.parentNode || // ShadowRoot detected.
    zs(e) && e.host || // Fallback.
    gn(e)
  );
  return zs(t) ? t.host : t;
}
function Pf(e) {
  const t = $n(e);
  return An(t) ? (e.ownerDocument || e).body : qt(t) && ia(t) ? t : Pf(t);
}
function dn(e, t, n) {
  var o;
  t === void 0 && (t = []), n === void 0 && (n = !0);
  const r = Pf(e), s = r === ((o = e.ownerDocument) == null ? void 0 : o.body), a = ut(r);
  if (s) {
    const i = Li(a);
    return t.concat(a, a.visualViewport || [], ia(r) ? r : [], i && n ? dn(i) : []);
  } else
    return t.concat(r, dn(r, [], n));
}
function Li(e) {
  return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
const ay = ["top", "right", "bottom", "left"], Ut = Math.min, Tt = Math.max, Fs = Math.round, ms = Math.floor, fn = (e) => ({
  x: e,
  y: e
}), iy = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function Nf(e, t, n) {
  return Tt(e, Ut(t, n));
}
function tn(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function nn(e) {
  return e.split("-")[0];
}
function ir(e) {
  return e.split("-")[1];
}
function jl(e) {
  return e === "x" ? "y" : "x";
}
function kl(e) {
  return e === "y" ? "height" : "width";
}
function zt(e) {
  const t = e[0];
  return t === "t" || t === "b" ? "y" : "x";
}
function El(e) {
  return jl(zt(e));
}
function ly(e, t, n) {
  n === void 0 && (n = !1);
  const o = ir(e), r = El(e), s = kl(r);
  let a = r === "x" ? o === (n ? "end" : "start") ? "right" : "left" : o === "start" ? "bottom" : "top";
  return t.reference[s] > t.floating[s] && (a = Bs(a)), [a, Bs(a)];
}
function cy(e) {
  const t = Bs(e);
  return [Di(e), t, Di(t)];
}
function Di(e) {
  return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
const lu = ["left", "right"], cu = ["right", "left"], uy = ["top", "bottom"], dy = ["bottom", "top"];
function fy(e, t, n) {
  switch (e) {
    case "top":
    case "bottom":
      return n ? t ? cu : lu : t ? lu : cu;
    case "left":
    case "right":
      return t ? uy : dy;
    default:
      return [];
  }
}
function py(e, t, n, o) {
  const r = ir(e);
  let s = fy(nn(e), n === "start", o);
  return r && (s = s.map((a) => a + "-" + r), t && (s = s.concat(s.map(Di)))), s;
}
function Bs(e) {
  const t = nn(e);
  return iy[t] + e.slice(t.length);
}
function hy(e) {
  var t, n, o, r;
  return {
    top: (t = e.top) != null ? t : 0,
    right: (n = e.right) != null ? n : 0,
    bottom: (o = e.bottom) != null ? o : 0,
    left: (r = e.left) != null ? r : 0
  };
}
function Rl(e) {
  return typeof e != "number" ? hy(e) : {
    top: e,
    right: e,
    bottom: e,
    left: e
  };
}
function In(e) {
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
function my() {
  const e = navigator.userAgentData;
  return e != null && e.platform ? e.platform : navigator.platform;
}
function gy() {
  const e = navigator.userAgentData;
  return e && Array.isArray(e.brands) ? e.brands.map((t) => {
    let {
      brand: n,
      version: o
    } = t;
    return n + "/" + o;
  }).join(" ") : navigator.userAgent;
}
function vy() {
  return /apple/i.test(navigator.vendor);
}
function yy() {
  return my().toLowerCase().startsWith("mac") && !navigator.maxTouchPoints;
}
function by() {
  return gy().includes("jsdom/");
}
const uu = "data-floating-ui-focusable", wy = "input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])";
function du(e) {
  let t = e.activeElement;
  for (; ((n = t) == null || (n = n.shadowRoot) == null ? void 0 : n.activeElement) != null; ) {
    var n;
    t = t.shadowRoot.activeElement;
  }
  return t;
}
function Dr(e, t) {
  if (!e || !t)
    return !1;
  const n = t.getRootNode == null ? void 0 : t.getRootNode();
  if (e.contains(t))
    return !0;
  if (n && zs(n)) {
    let o = t;
    for (; o; ) {
      if (e === o)
        return !0;
      o = o.parentNode || o.host;
    }
  }
  return !1;
}
function Io(e) {
  return "composedPath" in e ? e.composedPath()[0] : e.target;
}
function Ga(e, t) {
  if (t == null)
    return !1;
  if ("composedPath" in e)
    return e.composedPath().includes(t);
  const n = e;
  return n.target != null && t.contains(n.target);
}
function xy(e) {
  return e.matches("html,body");
}
function Kn(e) {
  return e?.ownerDocument || document;
}
function Sy(e) {
  return qt(e) && e.matches(wy);
}
function Cy(e) {
  if (!e || by()) return !0;
  try {
    return e.matches(":focus-visible");
  } catch {
    return !0;
  }
}
function jy(e) {
  return e ? e.hasAttribute(uu) ? e : e.querySelector("[" + uu + "]") || e : null;
}
function Cs(e, t, n) {
  return n === void 0 && (n = !0), e.filter((r) => {
    var s;
    return r.parentId === t && (!n || ((s = r.context) == null ? void 0 : s.open));
  }).flatMap((r) => [r, ...Cs(e, r.id, n)]);
}
function ky(e) {
  return "nativeEvent" in e;
}
function Oi(e, t) {
  const n = ["mouse", "pen"];
  return n.push("", void 0), n.includes(e);
}
var Ey = typeof document < "u", Ry = function() {
}, Qt = Ey ? f.useLayoutEffect : Ry;
const Py = {
  ...ef
};
function gs(e) {
  const t = f.useRef(e);
  return Qt(() => {
    t.current = e;
  }), t;
}
const Ny = Py.useInsertionEffect, Ty = Ny || ((e) => e());
function Xt(e) {
  const t = f.useRef(() => {
  });
  return Ty(() => {
    t.current = e;
  }), f.useCallback(function() {
    for (var n = arguments.length, o = new Array(n), r = 0; r < n; r++)
      o[r] = arguments[r];
    return t.current == null ? void 0 : t.current(...o);
  }, []);
}
function fu(e, t, n) {
  let {
    reference: o,
    floating: r
  } = e;
  const s = zt(t), a = El(t), i = kl(a), c = nn(t), u = s === "y", d = o.x + o.width / 2 - r.width / 2, p = o.y + o.height / 2 - r.height / 2, h = o[i] / 2 - r[i] / 2;
  let g;
  switch (c) {
    case "top":
      g = {
        x: d,
        y: o.y - r.height
      };
      break;
    case "bottom":
      g = {
        x: d,
        y: o.y + o.height
      };
      break;
    case "right":
      g = {
        x: o.x + o.width,
        y: p
      };
      break;
    case "left":
      g = {
        x: o.x - r.width,
        y: p
      };
      break;
    default:
      g = {
        x: o.x,
        y: o.y
      };
  }
  const m = ir(t);
  return m && (g[a] += h * (m === "end" ? 1 : -1) * (n && u ? -1 : 1)), g;
}
async function My(e, t) {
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
    rootBoundary: d = "viewport",
    elementContext: p = "floating",
    altBoundary: h = !1,
    padding: g = 0
  } = tn(t, e), m = Rl(g), w = i[h ? p === "floating" ? "reference" : "floating" : p], x = In(await s.getClippingRect({
    element: (n = await (s.isElement == null ? void 0 : s.isElement(w))) == null || n ? w : w.contextElement || await (s.getDocumentElement == null ? void 0 : s.getDocumentElement(i.floating)),
    boundary: u,
    rootBoundary: d,
    strategy: c
  })), j = p === "floating" ? {
    x: o,
    y: r,
    width: a.floating.width,
    height: a.floating.height
  } : a.reference, C = await (s.getOffsetParent == null ? void 0 : s.getOffsetParent(i.floating)), k = await (s.isElement == null ? void 0 : s.isElement(C)) && await (s.getScale == null ? void 0 : s.getScale(C)) || {
    x: 1,
    y: 1
  }, R = In(s.convertOffsetParentRelativeRectToViewportRelativeRect ? await s.convertOffsetParentRelativeRectToViewportRelativeRect({
    elements: i,
    rect: j,
    offsetParent: C,
    strategy: c
  }) : j);
  return {
    top: (x.top - R.top + m.top) / k.y,
    bottom: (R.bottom - x.bottom + m.bottom) / k.y,
    left: (x.left - R.left + m.left) / k.x,
    right: (R.right - x.right + m.right) / k.x
  };
}
const Ay = 50, Iy = async (e, t, n) => {
  const {
    placement: o = "bottom",
    strategy: r = "absolute",
    middleware: s = [],
    platform: a
  } = n, i = a.detectOverflow ? a : {
    ...a,
    detectOverflow: My
  }, c = await (a.isRTL == null ? void 0 : a.isRTL(t));
  let u = await a.getElementRects({
    reference: e,
    floating: t,
    strategy: r
  }), {
    x: d,
    y: p
  } = fu(u, o, c), h = o, g = 0;
  const m = {};
  for (let v = 0; v < s.length; v++) {
    const w = s[v];
    if (!w)
      continue;
    const {
      name: x,
      fn: j
    } = w, {
      x: C,
      y: k,
      data: R,
      reset: M
    } = await j({
      x: d,
      y: p,
      initialPlacement: o,
      placement: h,
      strategy: r,
      middlewareData: m,
      rects: u,
      platform: i,
      elements: {
        reference: e,
        floating: t
      }
    });
    d = C ?? d, p = k ?? p, m[x] = {
      ...m[x],
      ...R
    }, M && g < Ay && (g++, typeof M == "object" && (M.placement && (h = M.placement), M.rects && (u = M.rects === !0 ? await a.getElementRects({
      reference: e,
      floating: t,
      strategy: r
    }) : M.rects), {
      x: d,
      y: p
    } = fu(u, h, c)), v = -1);
  }
  return {
    x: d,
    y: p,
    placement: h,
    strategy: r,
    middlewareData: m
  };
}, Ly = (e) => ({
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
      padding: d = 0
    } = tn(e, t) || {};
    if (u == null)
      return {};
    const p = Rl(d), h = {
      x: n,
      y: o
    }, g = El(r), m = kl(g), v = await a.getDimensions(u), w = g === "y", x = w ? "top" : "left", j = w ? "bottom" : "right", C = w ? "clientHeight" : "clientWidth", k = s.reference[m] + s.reference[g] - h[g] - s.floating[m], R = h[g] - s.reference[g], M = await (a.getOffsetParent == null ? void 0 : a.getOffsetParent(u));
    let D = M ? M[C] : 0;
    (!D || !await (a.isElement == null ? void 0 : a.isElement(M))) && (D = i.floating[C] || s.floating[m]);
    const b = k / 2 - R / 2, T = D / 2 - v[m] / 2 - 1, $ = Ut(p[x], T), F = Ut(p[j], T), B = D - v[m] - F, z = D / 2 - v[m] / 2 + b, L = Nf($, z, B), V = !c.arrow && ir(r) != null && z !== L && s.reference[m] / 2 - (z < $ ? $ : F) - v[m] / 2 < 0, A = V ? z < $ ? z - $ : z - B : 0;
    return {
      [g]: h[g] + A,
      data: {
        [g]: L,
        centerOffset: z - L - A,
        ...V && {
          alignmentOffset: A
        }
      },
      reset: V
    };
  }
}), Dy = function(e) {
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
        mainAxis: d = !0,
        crossAxis: p = !0,
        fallbackPlacements: h,
        fallbackStrategy: g = "bestFit",
        fallbackAxisSideDirection: m = "none",
        flipAlignment: v = !0,
        ...w
      } = tn(e, t);
      if ((n = s.arrow) != null && n.alignmentOffset)
        return {};
      const x = nn(r), j = zt(i), C = nn(i) === i, k = await (c.isRTL == null ? void 0 : c.isRTL(u.floating)), R = h || (C || !v ? [Bs(i)] : cy(i)), M = m !== "none";
      !h && M && R.push(...py(i, v, m, k));
      const D = [i, ...R], b = await c.detectOverflow(t, w), T = [];
      let $ = ((o = s.flip) == null ? void 0 : o.overflows) || [];
      if (d && T.push(b[x]), p) {
        const L = ly(r, a, k);
        T.push(b[L[0]], b[L[1]]);
      }
      if ($ = [...$, {
        placement: r,
        overflows: T
      }], !T.every((L) => L <= 0)) {
        var F, B;
        const L = (((F = s.flip) == null ? void 0 : F.index) || 0) + 1, V = D[L];
        if (V && (!(p === "alignment" ? j !== zt(V) : !1) || // We leave the current main axis only if every placement on that axis
        // overflows the main axis.
        $.every((N) => zt(N.placement) === j ? N.overflows[0] > 0 : !0)))
          return {
            data: {
              index: L,
              overflows: $
            },
            reset: {
              placement: V
            }
          };
        let A = (B = $.filter((E) => E.overflows[0] <= 0).sort((E, N) => E.overflows[1] - N.overflows[1])[0]) == null ? void 0 : B.placement;
        if (!A)
          switch (g) {
            case "bestFit": {
              var z;
              const E = (z = $.filter((N) => {
                if (M) {
                  const O = zt(N.placement);
                  return O === j || // Create a bias to the `y` side axis due to horizontal
                  // reading directions favoring greater width.
                  O === "y";
                }
                return !0;
              }).map((N) => [N.placement, N.overflows.filter((O) => O > 0).reduce((O, I) => O + I, 0)]).sort((N, O) => N[1] - O[1])[0]) == null ? void 0 : z[0];
              E && (A = E);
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
function pu(e, t) {
  return {
    top: e.top - t.height,
    right: e.right - t.width,
    bottom: e.bottom - t.height,
    left: e.left - t.width
  };
}
function hu(e) {
  return ay.some((t) => e[t] >= 0);
}
const Oy = function(e) {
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
      } = tn(e, t);
      switch (r) {
        case "referenceHidden": {
          const a = await o.detectOverflow(t, {
            ...s,
            elementContext: "reference"
          }), i = pu(a, n.reference);
          return {
            data: {
              referenceHiddenOffsets: i,
              referenceHidden: hu(i)
            }
          };
        }
        case "escaped": {
          const a = await o.detectOverflow(t, {
            ...s,
            altBoundary: !0
          }), i = pu(a, n.floating);
          return {
            data: {
              escapedOffsets: i,
              escaped: hu(i)
            }
          };
        }
        default:
          return {};
      }
    }
  };
};
function Tf(e) {
  const t = Ut(...e.map((s) => s.left)), n = Ut(...e.map((s) => s.top)), o = Tt(...e.map((s) => s.right)), r = Tt(...e.map((s) => s.bottom));
  return {
    x: t,
    y: n,
    width: o - t,
    height: r - n
  };
}
function $y(e) {
  const t = e.slice().sort((r, s) => r.y - s.y), n = [];
  let o = null;
  for (let r = 0; r < t.length; r++) {
    const s = t[r];
    !o || s.y - o.y > o.height / 2 ? n.push([s]) : n[n.length - 1].push(s), o = s;
  }
  return n.map((r) => In(Tf(r)));
}
const _y = function(e) {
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
      } = tn(e, t), d = Array.from(await (s.getClientRects == null ? void 0 : s.getClientRects(o.reference)) || []);
      if (!d.length)
        return {};
      const p = $y(d), h = In(Tf(d)), g = Rl(i);
      function m() {
        if (p.length === 2 && (p[0].left > p[1].right || p[1].left > p[0].right) && c != null && u != null)
          return p.find((w) => c > w.left - g.left && c < w.right + g.right && u > w.top - g.top && u < w.bottom + g.bottom) || h;
        if (p.length >= 2) {
          if (zt(n) === "y") {
            const M = p[0], D = p[p.length - 1], b = nn(n) === "top", T = M.top, $ = D.bottom, F = b ? M.left : D.left, B = b ? M.right : D.right;
            return In({
              x: F,
              y: T,
              width: B - F,
              height: $ - T
            });
          }
          const w = nn(n) === "left", x = Tt(...p.map((M) => M.right)), j = Ut(...p.map((M) => M.left)), C = p.filter((M) => w ? M.left === j : M.right === x), k = C[0].top, R = C[C.length - 1].bottom;
          return In({
            x: j,
            y: k,
            width: x - j,
            height: R - k
          });
        }
        return h;
      }
      const v = await s.getElementRects({
        reference: {
          getBoundingClientRect: m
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
}, Mf = /* @__PURE__ */ new Set(["left", "top"]);
async function zy(e, t) {
  const {
    placement: n,
    platform: o,
    elements: r
  } = e, s = await (o.isRTL == null ? void 0 : o.isRTL(r.floating)), a = nn(n), i = ir(n), c = zt(n) === "y", u = Mf.has(a) ? -1 : 1, d = s && c ? -1 : 1, p = tn(t, e);
  let {
    mainAxis: h,
    crossAxis: g,
    alignmentAxis: m
  } = typeof p == "number" ? {
    mainAxis: p,
    crossAxis: 0,
    alignmentAxis: null
  } : {
    mainAxis: p.mainAxis || 0,
    crossAxis: p.crossAxis || 0,
    alignmentAxis: p.alignmentAxis
  };
  return i && typeof m == "number" && (g = i === "end" ? m * -1 : m), c ? {
    x: g * d,
    y: h * u
  } : {
    x: h * u,
    y: g * d
  };
}
const Fy = function(e) {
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
      } = t, c = await zy(t, e);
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
}, By = function(e) {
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
              x: C,
              y: k
            } = j;
            return {
              x: C,
              y: k
            };
          }
        },
        ...u
      } = tn(e, t), d = {
        x: n,
        y: o
      }, p = await s.detectOverflow(t, u), h = zt(r), g = jl(h);
      let m = d[g], v = d[h];
      const w = (j, C) => Nf(C + p[j === "y" ? "top" : "left"], C, C - p[j === "y" ? "bottom" : "right"]);
      a && (m = w(g, m)), i && (v = w(h, v));
      const x = c.fn({
        ...t,
        [g]: m,
        [h]: v
      });
      return {
        ...x,
        data: {
          x: x.x - n,
          y: x.y - o,
          enabled: {
            [g]: a,
            [h]: i
          }
        }
      };
    }
  };
}, Vy = function(e) {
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
        mainAxis: d = !0,
        crossAxis: p = !0
      } = tn(e, t), h = {
        x: r,
        y: s
      }, g = zt(a), m = jl(g);
      let v = h[m], w = h[g];
      const x = tn(u, t), j = typeof x == "number" ? {
        mainAxis: x,
        crossAxis: 0
      } : {
        mainAxis: (n = x.mainAxis) != null ? n : 0,
        crossAxis: (o = x.crossAxis) != null ? o : 0
      };
      if (d) {
        const R = m === "y" ? "height" : "width", M = i.reference[m] - i.floating[R] + j.mainAxis, D = i.reference[m] + i.reference[R] - j.mainAxis;
        v < M ? v = M : v > D && (v = D);
      }
      if (p) {
        var C, k;
        const R = m === "y" ? "width" : "height", M = Mf.has(nn(a)), D = i.reference[g] - i.floating[R] + (M && ((C = c.offset) == null ? void 0 : C[g]) || 0) + (M ? 0 : j.crossAxis), b = i.reference[g] + i.reference[R] + (M ? 0 : ((k = c.offset) == null ? void 0 : k[g]) || 0) - (M ? j.crossAxis : 0);
        w < D ? w = D : w > b && (w = b);
      }
      return {
        [m]: v,
        [g]: w
      };
    }
  };
}, Hy = function(e) {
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
      } = tn(e, t), c = await r.detectOverflow(t, i), u = nn(n), d = ir(n), p = zt(n) === "y", {
        width: h,
        height: g
      } = o.floating;
      let m, v;
      u === "top" || u === "bottom" ? (m = u, v = d === (await (r.isRTL == null ? void 0 : r.isRTL(s.floating)) ? "start" : "end") ? "left" : "right") : (v = u, m = d === "end" ? "top" : "bottom");
      const w = g - c.top - c.bottom, x = h - c.left - c.right, j = Ut(g - c[m], w), C = Ut(h - c[v], x), k = t.middlewareData.shift, R = !k;
      let M = j, D = C;
      k != null && k.enabled.x && (D = x), k != null && k.enabled.y && (M = w), R && !d && (p ? D = h - 2 * Tt(c.left, c.right) : M = g - 2 * Tt(c.top, c.bottom)), await a({
        ...t,
        availableWidth: D,
        availableHeight: M
      });
      const b = await r.getDimensions(s.floating);
      return h !== b.width || g !== b.height ? {
        reset: {
          rects: !0
        }
      } : {};
    }
  };
};
function Af(e) {
  const t = Wt(e);
  let n = parseFloat(t.width) || 0, o = parseFloat(t.height) || 0;
  const r = qt(e), s = r ? e.offsetWidth : n, a = r ? e.offsetHeight : o, i = Fs(n) !== s || Fs(o) !== a;
  return i && (n = s, o = a), {
    width: n,
    height: o,
    $: i
  };
}
function Pl(e) {
  return _e(e) ? e : e.contextElement;
}
function _o(e) {
  const t = Pl(e);
  if (!qt(t))
    return fn(1);
  const n = t.getBoundingClientRect(), {
    width: o,
    height: r,
    $: s
  } = Af(t);
  let a = (s ? Fs(n.width) : n.width) / o, i = (s ? Fs(n.height) : n.height) / r;
  return (!a || !Number.isFinite(a)) && (a = 1), (!i || !Number.isFinite(i)) && (i = 1), {
    x: a,
    y: i
  };
}
const Wy = /* @__PURE__ */ fn(0);
function If(e) {
  const t = ut(e);
  return !ca() || !t.visualViewport ? Wy : {
    x: t.visualViewport.offsetLeft,
    y: t.visualViewport.offsetTop
  };
}
function Uy(e, t, n) {
  return t === void 0 && (t = !1), !!n && t && n === ut(e);
}
function io(e, t, n, o) {
  t === void 0 && (t = !1), n === void 0 && (n = !1);
  const r = e.getBoundingClientRect(), s = Pl(e);
  let a = fn(1);
  t && (o ? _e(o) && (a = _o(o)) : a = _o(e));
  const i = Uy(s, n, o) ? If(s) : fn(0);
  let c = (r.left + i.x) / a.x, u = (r.top + i.y) / a.y, d = r.width / a.x, p = r.height / a.y;
  if (s && o) {
    const h = ut(s), g = _e(o) ? ut(o) : o;
    let m = h, v = Li(m);
    for (; v && g !== m; ) {
      const w = _o(v), x = v.getBoundingClientRect(), j = Wt(v), C = x.left + (v.clientLeft + parseFloat(j.paddingLeft)) * w.x, k = x.top + (v.clientTop + parseFloat(j.paddingTop)) * w.y;
      c *= w.x, u *= w.y, d *= w.x, p *= w.y, c += C, u += k, m = ut(v), v = Li(m);
    }
  }
  return In({
    width: d,
    height: p,
    x: c,
    y: u
  });
}
function da(e, t) {
  const n = ua(e).scrollLeft;
  return t ? t.left + n : io(gn(e)).left + n;
}
function Lf(e, t) {
  const n = e.getBoundingClientRect(), o = n.left + t.scrollLeft - da(e, n), r = n.top + t.scrollTop;
  return {
    x: o,
    y: r
  };
}
function qy(e) {
  let {
    elements: t,
    rect: n,
    offsetParent: o,
    strategy: r
  } = e;
  const s = r === "fixed", a = gn(o), i = t ? la(t.floating) : !1;
  if (o === a || i && s)
    return n;
  let c = {
    scrollLeft: 0,
    scrollTop: 0
  }, u = fn(1);
  const d = fn(0), p = qt(o);
  if ((p || !s) && ((ar(o) !== "body" || ia(a)) && (c = ua(o)), p)) {
    const g = io(o);
    u = _o(o), d.x = g.x + o.clientLeft, d.y = g.y + o.clientTop;
  }
  const h = a && !p && !s ? Lf(a, c) : fn(0);
  return {
    width: n.width * u.x,
    height: n.height * u.y,
    x: n.x * u.x - c.scrollLeft * u.x + d.x + h.x,
    y: n.y * u.y - c.scrollTop * u.y + d.y + h.y
  };
}
function Ky(e) {
  return e.getClientRects ? Array.from(e.getClientRects()) : [];
}
function Yy(e) {
  const t = ua(e), n = e.ownerDocument.body, o = Tt(e.scrollWidth, e.clientWidth, n.scrollWidth, n.clientWidth), r = Tt(e.scrollHeight, e.clientHeight, n.scrollHeight, n.clientHeight);
  let s = -t.scrollLeft + da(e);
  const a = -t.scrollTop;
  return Wt(n).direction === "rtl" && (s += Tt(e.clientWidth, n.clientWidth) - o), {
    width: o,
    height: r,
    x: s,
    y: a
  };
}
const Xy = 25;
function Gy(e, t, n) {
  n === void 0 && (n = "viewport");
  const o = n === "layoutViewport", r = ut(e), s = gn(e), a = r.visualViewport;
  let i = s.clientWidth, c = s.clientHeight, u = 0, d = 0;
  if (a) {
    const h = !ca() || t === "fixed";
    o ? h || (u = -a.offsetLeft, d = -a.offsetTop) : (i = a.width, c = a.height, h && (u = a.offsetLeft, d = a.offsetTop));
  }
  if (da(s) <= 0) {
    const h = s.ownerDocument, g = h.body, m = getComputedStyle(g), v = h.compatMode === "CSS1Compat" && parseFloat(m.marginLeft) + parseFloat(m.marginRight) || 0, w = Math.abs(s.clientWidth - g.clientWidth - v), x = getComputedStyle(s).scrollbarGutter === "stable both-edges" ? w / 2 : w;
    x <= Xy && (i -= x);
  }
  return {
    width: i,
    height: c,
    x: u,
    y: d
  };
}
function Zy(e, t) {
  const n = io(e, !0, t === "fixed"), o = n.top + e.clientTop, r = n.left + e.clientLeft, s = _o(e), a = e.clientWidth * s.x, i = e.clientHeight * s.y, c = r * s.x, u = o * s.y;
  return {
    width: a,
    height: i,
    x: c,
    y: u
  };
}
function mu(e, t, n) {
  let o;
  if (t === "viewport" || t === "layoutViewport")
    o = Gy(e, n, t);
  else if (t === "document")
    o = Yy(gn(e));
  else if (_e(t))
    o = Zy(t, n);
  else {
    const r = If(e);
    o = {
      x: t.x - r.x,
      y: t.y - r.y,
      width: t.width,
      height: t.height
    };
  }
  return In(o);
}
function Jy(e, t) {
  const n = t.get(e);
  if (n)
    return n;
  let o = dn(e, [], !1).filter((i) => _e(i) && ar(i) !== "body"), r = null;
  const s = Wt(e).position === "fixed";
  let a = s ? $n(e) : e;
  for (; _e(a) && !An(a); ) {
    const i = Wt(a), c = Cl(a), u = r ? r.position : s ? "fixed" : "";
    !c && (u === "fixed" || u === "absolute" && i.position === "static") ? o = o.filter((p) => p !== a) : r = i, a = $n(a);
  }
  return t.set(e, o), o;
}
function Qy(e) {
  let {
    element: t,
    boundary: n,
    rootBoundary: o,
    strategy: r
  } = e;
  const a = [...n === "clippingAncestors" ? la(t) ? [] : Jy(t, this._c) : [].concat(n), o], i = mu(t, a[0], r);
  let c = i.top, u = i.right, d = i.bottom, p = i.left;
  for (let h = 1; h < a.length; h++) {
    const g = mu(t, a[h], r);
    c = Tt(g.top, c), u = Ut(g.right, u), d = Ut(g.bottom, d), p = Tt(g.left, p);
  }
  return {
    width: u - p,
    height: d - c,
    x: p,
    y: c
  };
}
function eb(e) {
  const {
    width: t,
    height: n
  } = Af(e);
  return {
    width: t,
    height: n
  };
}
function tb(e, t, n) {
  const o = qt(t), r = gn(t), s = n === "fixed", a = io(e, !0, s, t);
  let i = {
    scrollLeft: 0,
    scrollTop: 0
  };
  const c = fn(0);
  if ((o || !s) && ((ar(t) !== "body" || ia(r)) && (i = ua(t)), o)) {
    const h = io(t, !0, s, t);
    c.x = h.x + t.clientLeft, c.y = h.y + t.clientTop;
  }
  !o && r && (c.x = da(r));
  const u = r && !o && !s ? Lf(r, i) : fn(0), d = a.left + i.scrollLeft - c.x - u.x, p = a.top + i.scrollTop - c.y - u.y;
  return {
    x: d,
    y: p,
    width: a.width,
    height: a.height
  };
}
function Za(e) {
  return Wt(e).position === "static";
}
function gu(e, t) {
  if (!qt(e) || Wt(e).position === "fixed")
    return null;
  if (t)
    return t(e);
  let n = e.offsetParent;
  return gn(e) === n && (n = n.ownerDocument.body), n;
}
function Df(e, t) {
  const n = ut(e);
  if (la(e))
    return n;
  if (!qt(e)) {
    let r = $n(e);
    for (; r && !An(r); ) {
      if (_e(r) && !Za(r))
        return r;
      r = $n(r);
    }
    return n;
  }
  let o = gu(e, t);
  for (; o && ny(o) && Za(o); )
    o = gu(o, t);
  return o && An(o) && Za(o) && !Cl(o) ? n : o || sy(e) || n;
}
const nb = async function(e) {
  const t = this.getOffsetParent || Df, n = this.getDimensions, o = await n(e.floating);
  return {
    reference: tb(e.reference, await t(e.floating), e.strategy),
    floating: {
      x: 0,
      y: 0,
      width: o.width,
      height: o.height
    }
  };
};
function ob(e) {
  return Wt(e).direction === "rtl";
}
const rb = {
  convertOffsetParentRelativeRectToViewportRelativeRect: qy,
  getDocumentElement: gn,
  getClippingRect: Qy,
  getOffsetParent: Df,
  getElementRects: nb,
  getClientRects: Ky,
  getDimensions: eb,
  getScale: _o,
  isElement: _e,
  isRTL: ob
};
function Of(e, t) {
  return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function sb(e, t, n) {
  let o = null, r;
  const s = gn(e);
  function a() {
    var d;
    clearTimeout(r), (d = o) == null || d.disconnect(), o = null;
  }
  function i(d, p) {
    d === void 0 && (d = !1), p === void 0 && (p = 1), a();
    const h = e.getBoundingClientRect(), {
      left: g,
      top: m,
      width: v,
      height: w
    } = h;
    if (d || t(), !v || !w)
      return;
    const x = ms(m), j = ms(s.clientWidth - (g + v)), C = ms(s.clientHeight - (m + w)), k = ms(g), M = {
      rootMargin: -x + "px " + -j + "px " + -C + "px " + -k + "px",
      threshold: Tt(0, Ut(1, p)) || 1
    };
    let D = !0;
    function b(T) {
      const $ = T[0].intersectionRatio;
      if (!Of(h, e.getBoundingClientRect()))
        return i();
      if ($ !== p) {
        if (!D)
          return i();
        $ ? i(!1, $) : r = setTimeout(() => {
          i(!1, 1e-7);
        }, 1e3);
      }
      D = !1;
    }
    try {
      o = new IntersectionObserver(b, {
        ...M,
        // Handle <iframe>s
        root: s.ownerDocument
      });
    } catch {
      o = new IntersectionObserver(b, M);
    }
    o.observe(e);
  }
  const c = ut(e), u = () => i(n);
  return c.addEventListener("resize", u), i(!0), () => {
    c.removeEventListener("resize", u), a();
  };
}
function $i(e, t, n, o) {
  o === void 0 && (o = {});
  const {
    ancestorScroll: r = !0,
    ancestorResize: s = !0,
    elementResize: a = typeof ResizeObserver == "function",
    layoutShift: i = typeof IntersectionObserver == "function",
    animationFrame: c = !1
  } = o, u = Pl(e), d = r || s ? [...u ? dn(u) : [], ...t ? dn(t) : []] : [];
  d.forEach((x) => {
    r && x.addEventListener("scroll", n), s && x.addEventListener("resize", n);
  });
  const p = u && i ? sb(u, n, s) : null;
  let h = -1, g = null;
  a && (g = new ResizeObserver((x) => {
    let [j] = x;
    j && j.target === u && g && t && (g.unobserve(t), cancelAnimationFrame(h), h = requestAnimationFrame(() => {
      var C;
      (C = g) == null || C.observe(t);
    })), n();
  }), u && !c && g.observe(u), t && g.observe(t));
  let m, v = c ? io(e) : null;
  c && w();
  function w() {
    const x = io(e);
    v && !Of(v, x) && n(), v = x, m = requestAnimationFrame(w);
  }
  return n(), () => {
    var x;
    d.forEach((j) => {
      r && j.removeEventListener("scroll", n), s && j.removeEventListener("resize", n);
    }), p?.(), (x = g) == null || x.disconnect(), g = null, c && cancelAnimationFrame(m);
  };
}
const ab = Fy, ib = By, lb = Dy, cb = Hy, ub = Oy, vu = Ly, db = _y, fb = Vy, pb = (e, t, n) => {
  const o = /* @__PURE__ */ new Map(), r = n ?? {}, s = {
    ...rb,
    ...r.platform,
    _c: o
  };
  return Iy(e, t, {
    ...r,
    platform: s
  });
};
var hb = typeof document < "u", mb = function() {
}, js = hb ? f.useLayoutEffect : mb;
function Vs(e, t) {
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
        if (!Vs(e[o], t[o]))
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
      if (!(s === "_owner" && e.$$typeof) && !Vs(e[s], t[s]))
        return !1;
    }
    return !0;
  }
  return e !== e && t !== t;
}
function $f(e) {
  return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function yu(e, t) {
  const n = $f(e);
  return Math.round(t * n) / n;
}
function Ja(e) {
  const t = f.useRef(e);
  return js(() => {
    t.current = e;
  }), t;
}
function gb(e) {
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
  } = e, [d, p] = f.useState({
    x: 0,
    y: 0,
    strategy: n,
    placement: t,
    middlewareData: {},
    isPositioned: !1
  }), [h, g] = f.useState(o);
  Vs(h, o) || g(o);
  const [m, v] = f.useState(null), [w, x] = f.useState(null), j = f.useCallback((N) => {
    N !== M.current && (M.current = N, v(N));
  }, []), C = f.useCallback((N) => {
    N !== D.current && (D.current = N, x(N));
  }, []), k = s || m, R = a || w, M = f.useRef(null), D = f.useRef(null), b = f.useRef(d), T = c != null, $ = Ja(c), F = Ja(r), B = Ja(u), z = f.useCallback(() => {
    if (!M.current || !D.current)
      return;
    const N = {
      placement: t,
      strategy: n,
      middleware: h
    };
    F.current && (N.platform = F.current), pb(M.current, D.current, N).then((O) => {
      const I = {
        ...O,
        // The floating element's position may be recomputed while it's closed
        // but still mounted (such as when transitioning out). To ensure
        // `isPositioned` will be `false` initially on the next open, avoid
        // setting it to `true` when `open === false` (must be specified).
        isPositioned: B.current !== !1
      };
      L.current && !Vs(b.current, I) && (b.current = I, Jt.flushSync(() => {
        p(I);
      }));
    });
  }, [h, t, n, F, B]);
  js(() => {
    u === !1 && b.current.isPositioned && (b.current.isPositioned = !1, p((N) => ({
      ...N,
      isPositioned: !1
    })));
  }, [u]);
  const L = f.useRef(!1);
  js(() => (L.current = !0, () => {
    L.current = !1;
  }), []), js(() => {
    if (k && (M.current = k), R && (D.current = R), k && R) {
      if ($.current)
        return $.current(k, R, z);
      z();
    }
  }, [k, R, z, $, T]);
  const V = f.useMemo(() => ({
    reference: M,
    floating: D,
    setReference: j,
    setFloating: C
  }), [j, C]), A = f.useMemo(() => ({
    reference: k,
    floating: R
  }), [k, R]), E = f.useMemo(() => {
    const N = {
      position: n,
      left: 0,
      top: 0
    };
    if (!A.floating)
      return N;
    const O = yu(A.floating, d.x), I = yu(A.floating, d.y);
    return i ? {
      ...N,
      transform: "translate(" + O + "px, " + I + "px)",
      ...$f(A.floating) >= 1.5 && {
        willChange: "transform"
      }
    } : {
      position: n,
      left: O,
      top: I
    };
  }, [n, i, A.floating, d.x, d.y]);
  return f.useMemo(() => ({
    ...d,
    update: z,
    refs: V,
    elements: A,
    floatingStyles: E
  }), [d, z, V, A, E]);
}
const vb = (e) => {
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
      return o && t(o) ? o.current != null ? vu({
        element: o.current,
        padding: r
      }).fn(n) : {} : o ? vu({
        element: o,
        padding: r
      }).fn(n) : {};
    }
  };
}, _f = (e, t) => {
  const n = ab(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, Nl = (e, t) => {
  const n = ib(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, yb = (e, t) => ({
  fn: fb(e).fn,
  options: [e, t]
}), _i = (e, t) => {
  const n = lb(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, bb = (e, t) => {
  const n = cb(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, wb = (e, t) => {
  const n = ub(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, Er = (e, t) => {
  const n = db(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, zf = (e, t) => {
  const n = vb(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
};
function Ff(e) {
  const t = f.useRef(void 0), n = f.useCallback((o) => {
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
  return f.useMemo(() => e.every((o) => o == null) ? null : (o) => {
    t.current && (t.current(), t.current = void 0), o != null && (t.current = n(o));
  }, e);
}
const xb = "data-floating-ui-focusable", bu = "active", wu = "selected", Sb = {
  ...ef
};
let xu = !1, Cb = 0;
const Su = () => (
  // Ensure the id is unique with multiple independent versions of Floating UI
  // on <React 18
  "floating-ui-" + Math.random().toString(36).slice(2, 6) + Cb++
);
function jb() {
  const [e, t] = f.useState(() => xu ? Su() : void 0);
  return Qt(() => {
    e == null && t(Su());
  }, []), f.useEffect(() => {
    xu = !0;
  }, []), e;
}
const kb = Sb.useId, Bf = kb || jb;
function Eb() {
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
const Rb = /* @__PURE__ */ f.createContext(null), Pb = /* @__PURE__ */ f.createContext(null), Tl = () => {
  var e;
  return ((e = f.useContext(Rb)) == null ? void 0 : e.id) || null;
}, Ml = () => f.useContext(Pb);
function Al(e) {
  return "data-floating-ui-" + e;
}
function gt(e) {
  e.current !== -1 && (clearTimeout(e.current), e.current = -1);
}
const Cu = /* @__PURE__ */ Al("safe-polygon");
function ks(e, t, n) {
  if (n && !Oi(n))
    return 0;
  if (typeof e == "number")
    return e;
  if (typeof e == "function") {
    const o = e();
    return typeof o == "number" ? o : o?.[t];
  }
  return e?.[t];
}
function Qa(e) {
  return typeof e == "function" ? e() : e;
}
function Nb(e, t) {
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
    mouseOnly: d = !1,
    restMs: p = 0,
    move: h = !0
  } = t, g = Ml(), m = Tl(), v = gs(u), w = gs(c), x = gs(n), j = gs(p), C = f.useRef(), k = f.useRef(-1), R = f.useRef(), M = f.useRef(-1), D = f.useRef(!0), b = f.useRef(!1), T = f.useRef(() => {
  }), $ = f.useRef(!1), F = Xt(() => {
    var E;
    const N = (E = r.current.openEvent) == null ? void 0 : E.type;
    return N?.includes("mouse") && N !== "mousedown";
  });
  f.useEffect(() => {
    if (!i) return;
    function E(N) {
      let {
        open: O
      } = N;
      O || (gt(k), gt(M), D.current = !0, $.current = !1);
    }
    return s.on("openchange", E), () => {
      s.off("openchange", E);
    };
  }, [i, s]), f.useEffect(() => {
    if (!i || !v.current || !n) return;
    function E(O) {
      F() && o(!1, O, "hover");
    }
    const N = Kn(a.floating).documentElement;
    return N.addEventListener("mouseleave", E), () => {
      N.removeEventListener("mouseleave", E);
    };
  }, [a.floating, n, o, i, v, F]);
  const B = f.useCallback(function(E, N, O) {
    N === void 0 && (N = !0), O === void 0 && (O = "hover");
    const I = ks(w.current, "close", C.current);
    I && !R.current ? (gt(k), k.current = window.setTimeout(() => o(!1, E, O), I)) : N && (gt(k), o(!1, E, O));
  }, [w, o]), z = Xt(() => {
    T.current(), R.current = void 0;
  }), L = Xt(() => {
    if (b.current) {
      const E = Kn(a.floating).body;
      E.style.pointerEvents = "", E.removeAttribute(Cu), b.current = !1;
    }
  }), V = Xt(() => r.current.openEvent ? ["click", "mousedown"].includes(r.current.openEvent.type) : !1);
  f.useEffect(() => {
    if (!i) return;
    function E(H) {
      if (gt(k), D.current = !1, d && !Oi(C.current) || Qa(j.current) > 0 && !ks(w.current, "open"))
        return;
      const W = ks(w.current, "open", C.current);
      W ? k.current = window.setTimeout(() => {
        x.current || o(!0, H, "hover");
      }, W) : n || o(!0, H, "hover");
    }
    function N(H) {
      if (V()) {
        L();
        return;
      }
      T.current();
      const W = Kn(a.floating);
      if (gt(M), $.current = !1, v.current && r.current.floatingContext) {
        n || gt(k), R.current = v.current({
          ...r.current.floatingContext,
          tree: g,
          x: H.clientX,
          y: H.clientY,
          onClose() {
            L(), z(), V() || B(H, !0, "safe-polygon");
          }
        });
        const ee = R.current;
        W.addEventListener("mousemove", ee), T.current = () => {
          W.removeEventListener("mousemove", ee);
        };
        return;
      }
      (C.current !== "touch" || !Dr(a.floating, H.relatedTarget)) && B(H);
    }
    function O(H) {
      V() || r.current.floatingContext && (v.current == null || v.current({
        ...r.current.floatingContext,
        tree: g,
        x: H.clientX,
        y: H.clientY,
        onClose() {
          L(), z(), V() || B(H);
        }
      })(H));
    }
    function I() {
      gt(k);
    }
    function _(H) {
      V() || B(H, !1);
    }
    if (_e(a.domReference)) {
      const H = a.domReference, W = a.floating;
      return n && H.addEventListener("mouseleave", O), h && H.addEventListener("mousemove", E, {
        once: !0
      }), H.addEventListener("mouseenter", E), H.addEventListener("mouseleave", N), W && (W.addEventListener("mouseleave", O), W.addEventListener("mouseenter", I), W.addEventListener("mouseleave", _)), () => {
        n && H.removeEventListener("mouseleave", O), h && H.removeEventListener("mousemove", E), H.removeEventListener("mouseenter", E), H.removeEventListener("mouseleave", N), W && (W.removeEventListener("mouseleave", O), W.removeEventListener("mouseenter", I), W.removeEventListener("mouseleave", _));
      };
    }
  }, [a, i, e, d, h, B, z, L, o, n, x, g, w, v, r, V, j]), Qt(() => {
    var E;
    if (i && n && (E = v.current) != null && (E = E.__options) != null && E.blockPointerEvents && F()) {
      b.current = !0;
      const O = a.floating;
      if (_e(a.domReference) && O) {
        var N;
        const I = Kn(a.floating).body;
        I.setAttribute(Cu, "");
        const _ = a.domReference, H = g == null || (N = g.nodesRef.current.find((W) => W.id === m)) == null || (N = N.context) == null ? void 0 : N.elements.floating;
        return H && (H.style.pointerEvents = ""), I.style.pointerEvents = "none", _.style.pointerEvents = "auto", O.style.pointerEvents = "auto", () => {
          I.style.pointerEvents = "", _.style.pointerEvents = "", O.style.pointerEvents = "";
        };
      }
    }
  }, [i, n, m, a, g, v, F]), Qt(() => {
    n || (C.current = void 0, $.current = !1, z(), L());
  }, [n, z, L]), f.useEffect(() => () => {
    z(), gt(k), gt(M), L();
  }, [i, a.domReference, z, L]);
  const A = f.useMemo(() => {
    function E(N) {
      C.current = N.pointerType;
    }
    return {
      onPointerDown: E,
      onPointerEnter: E,
      onMouseMove(N) {
        const {
          nativeEvent: O
        } = N;
        function I() {
          !D.current && !x.current && o(!0, O, "hover");
        }
        d && !Oi(C.current) || n || Qa(j.current) === 0 || $.current && N.movementX ** 2 + N.movementY ** 2 < 2 || (gt(M), C.current === "touch" ? I() : ($.current = !0, M.current = window.setTimeout(I, Qa(j.current))));
      }
    };
  }, [d, o, n, x, j]);
  return f.useMemo(() => i ? {
    reference: A
  } : {}, [i, A]);
}
const zi = () => {
}, Vf = /* @__PURE__ */ f.createContext({
  delay: 0,
  initialDelay: 0,
  timeoutMs: 0,
  currentId: null,
  setCurrentId: zi,
  setState: zi,
  isInstantPhase: !1
}), Tb = () => f.useContext(Vf);
function Mb(e) {
  const {
    children: t,
    delay: n,
    timeoutMs: o = 0
  } = e, [r, s] = f.useReducer((c, u) => ({
    ...c,
    ...u
  }), {
    delay: n,
    timeoutMs: o,
    initialDelay: n,
    currentId: null,
    isInstantPhase: !1
  }), a = f.useRef(null), i = f.useCallback((c) => {
    s({
      currentId: c
    });
  }, []);
  return Qt(() => {
    r.currentId ? a.current === null ? a.current = r.currentId : r.isInstantPhase || s({
      isInstantPhase: !0
    }) : (r.isInstantPhase && s({
      isInstantPhase: !1
    }), a.current = null);
  }, [r.currentId, r.isInstantPhase]), /* @__PURE__ */ l.jsx(Vf.Provider, {
    value: f.useMemo(() => ({
      ...r,
      setState: s,
      setCurrentId: i
    }), [r, i]),
    children: t
  });
}
function Ab(e, t) {
  t === void 0 && (t = {});
  const {
    open: n,
    onOpenChange: o,
    floatingId: r
  } = e, {
    id: s,
    enabled: a = !0
  } = t, i = s ?? r, c = Tb(), {
    currentId: u,
    setCurrentId: d,
    initialDelay: p,
    setState: h,
    timeoutMs: g
  } = c;
  return Qt(() => {
    a && u && (h({
      delay: {
        open: 1,
        close: ks(p, "close")
      }
    }), u !== i && o(!1));
  }, [a, i, o, h, u, p]), Qt(() => {
    function m() {
      o(!1), h({
        delay: p,
        currentId: null
      });
    }
    if (a && u && !n && u === i) {
      if (g) {
        const v = window.setTimeout(m, g);
        return () => {
          clearTimeout(v);
        };
      }
      m();
    }
  }, [a, n, h, u, i, o, p, g]), Qt(() => {
    a && (d === zi || !n || d(i));
  }, [a, n, d, i]), c;
}
function ei(e, t) {
  if (!e || !t)
    return !1;
  const n = t.getRootNode == null ? void 0 : t.getRootNode();
  if (e.contains(t))
    return !0;
  if (n && zs(n)) {
    let o = t;
    for (; o; ) {
      if (e === o)
        return !0;
      o = o.parentNode || o.host;
    }
  }
  return !1;
}
function Ib(e) {
  return "composedPath" in e ? e.composedPath()[0] : e.target;
}
const Lb = {
  pointerdown: "onPointerDown",
  mousedown: "onMouseDown",
  click: "onClick"
}, Db = {
  pointerdown: "onPointerDownCapture",
  mousedown: "onMouseDownCapture",
  click: "onClickCapture"
}, ju = (e) => {
  var t, n;
  return {
    escapeKey: typeof e == "boolean" ? e : (t = e?.escapeKey) != null ? t : !1,
    outsidePress: typeof e == "boolean" ? e : (n = e?.outsidePress) != null ? n : !0
  };
};
function Ob(e, t) {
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
    referencePress: d = !1,
    referencePressEvent: p = "pointerdown",
    ancestorScroll: h = !1,
    bubbles: g,
    capture: m
  } = t, v = Ml(), w = Xt(typeof c == "function" ? c : () => !1), x = typeof c == "function" ? w : c, j = f.useRef(!1), {
    escapeKey: C,
    outsidePress: k
  } = ju(g), {
    escapeKey: R,
    outsidePress: M
  } = ju(m), D = f.useRef(!1), b = Xt((L) => {
    var V;
    if (!n || !a || !i || L.key !== "Escape" || D.current)
      return;
    const A = (V = s.current.floatingContext) == null ? void 0 : V.nodeId, E = v ? Cs(v.nodesRef.current, A) : [];
    if (!C && (L.stopPropagation(), E.length > 0)) {
      let N = !0;
      if (E.forEach((O) => {
        var I;
        if ((I = O.context) != null && I.open && !O.context.dataRef.current.__escapeKeyBubbles) {
          N = !1;
          return;
        }
      }), !N)
        return;
    }
    o(!1, ky(L) ? L.nativeEvent : L, "escape-key");
  }), T = Xt((L) => {
    var V;
    const A = () => {
      var E;
      b(L), (E = Io(L)) == null || E.removeEventListener("keydown", A);
    };
    (V = Io(L)) == null || V.addEventListener("keydown", A);
  }), $ = Xt((L) => {
    var V;
    const A = s.current.insideReactTree;
    s.current.insideReactTree = !1;
    const E = j.current;
    if (j.current = !1, u === "click" && E || A || typeof x == "function" && !x(L))
      return;
    const N = Io(L), O = "[" + Al("inert") + "]", I = Kn(r.floating).querySelectorAll(O);
    let _ = _e(N) ? N : null;
    for (; _ && !An(_); ) {
      const ee = $n(_);
      if (An(ee) || !_e(ee))
        break;
      _ = ee;
    }
    if (I.length && _e(N) && !xy(N) && // Clicked on a direct ancestor (e.g. FloatingOverlay).
    !Dr(N, r.floating) && // If the target root element contains none of the markers, then the
    // element was injected after the floating element rendered.
    Array.from(I).every((ee) => !Dr(_, ee)))
      return;
    if (qt(N) && z) {
      const ee = An(N), re = Wt(N), Q = /auto|scroll/, J = ee || Q.test(re.overflowX), U = ee || Q.test(re.overflowY), K = J && N.clientWidth > 0 && N.scrollWidth > N.clientWidth, ae = U && N.clientHeight > 0 && N.scrollHeight > N.clientHeight, he = re.direction === "rtl", se = ae && (he ? L.offsetX <= N.offsetWidth - N.clientWidth : L.offsetX > N.clientWidth), xe = K && L.offsetY > N.clientHeight;
      if (se || xe)
        return;
    }
    const H = (V = s.current.floatingContext) == null ? void 0 : V.nodeId, W = v && Cs(v.nodesRef.current, H).some((ee) => {
      var re;
      return Ga(L, (re = ee.context) == null ? void 0 : re.elements.floating);
    });
    if (Ga(L, r.floating) || Ga(L, r.domReference) || W)
      return;
    const X = v ? Cs(v.nodesRef.current, H) : [];
    if (X.length > 0) {
      let ee = !0;
      if (X.forEach((re) => {
        var Q;
        if ((Q = re.context) != null && Q.open && !re.context.dataRef.current.__outsidePressBubbles) {
          ee = !1;
          return;
        }
      }), !ee)
        return;
    }
    o(!1, L, "outside-press");
  }), F = Xt((L) => {
    var V;
    const A = () => {
      var E;
      $(L), (E = Io(L)) == null || E.removeEventListener(u, A);
    };
    (V = Io(L)) == null || V.addEventListener(u, A);
  });
  f.useEffect(() => {
    if (!n || !a)
      return;
    s.current.__escapeKeyBubbles = C, s.current.__outsidePressBubbles = k;
    let L = -1;
    function V(I) {
      o(!1, I, "ancestor-scroll");
    }
    function A() {
      window.clearTimeout(L), D.current = !0;
    }
    function E() {
      L = window.setTimeout(
        () => {
          D.current = !1;
        },
        // 0ms or 1ms don't work in Safari. 5ms appears to consistently work.
        // Only apply to WebKit for the test to remain 0ms.
        ca() ? 5 : 0
      );
    }
    const N = Kn(r.floating);
    i && (N.addEventListener("keydown", R ? T : b, R), N.addEventListener("compositionstart", A), N.addEventListener("compositionend", E)), x && N.addEventListener(u, M ? F : $, M);
    let O = [];
    return h && (_e(r.domReference) && (O = dn(r.domReference)), _e(r.floating) && (O = O.concat(dn(r.floating))), !_e(r.reference) && r.reference && r.reference.contextElement && (O = O.concat(dn(r.reference.contextElement)))), O = O.filter((I) => {
      var _;
      return I !== ((_ = N.defaultView) == null ? void 0 : _.visualViewport);
    }), O.forEach((I) => {
      I.addEventListener("scroll", V);
    }), () => {
      i && (N.removeEventListener("keydown", R ? T : b, R), N.removeEventListener("compositionstart", A), N.removeEventListener("compositionend", E)), x && N.removeEventListener(u, M ? F : $, M), O.forEach((I) => {
        I.removeEventListener("scroll", V);
      }), window.clearTimeout(L);
    };
  }, [s, r, i, x, u, n, o, h, a, C, k, b, R, T, $, M, F]), f.useEffect(() => {
    s.current.insideReactTree = !1;
  }, [s, x, u]);
  const B = f.useMemo(() => ({
    onKeyDown: b,
    ...d && {
      [Lb[p]]: (L) => {
        o(!1, L.nativeEvent, "reference-press");
      },
      ...p !== "click" && {
        onClick(L) {
          o(!1, L.nativeEvent, "reference-press");
        }
      }
    }
  }), [b, o, d, p]), z = f.useMemo(() => {
    function L(V) {
      V.button === 0 && (j.current = !0);
    }
    return {
      onKeyDown: b,
      onMouseDown: L,
      onMouseUp: L,
      [Db[u]]: () => {
        s.current.insideReactTree = !0;
      }
    };
  }, [b, u, s]);
  return f.useMemo(() => a ? {
    reference: B,
    floating: z
  } : {}, [a, B, z]);
}
function $b(e) {
  const {
    open: t = !1,
    onOpenChange: n,
    elements: o
  } = e, r = Bf(), s = f.useRef({}), [a] = f.useState(() => Eb()), i = Tl() != null, [c, u] = f.useState(o.reference), d = Xt((g, m, v) => {
    s.current.openEvent = g ? m : void 0, a.emit("openchange", {
      open: g,
      event: m,
      reason: v,
      nested: i
    }), n?.(g, m, v);
  }), p = f.useMemo(() => ({
    setPositionReference: u
  }), []), h = f.useMemo(() => ({
    reference: c || o.reference || null,
    floating: o.floating || null,
    domReference: o.reference
  }), [c, o.reference, o.floating]);
  return f.useMemo(() => ({
    dataRef: s,
    open: t,
    onOpenChange: d,
    elements: h,
    events: a,
    floatingId: r,
    refs: p
  }), [t, d, h, a, r, p]);
}
function Il(e) {
  var t, n;
  let {
    elements: o,
    ...r
  } = e === void 0 ? {} : e;
  const {
    nodeId: s
  } = r, a = $b({
    ...r,
    elements: {
      reference: (t = o?.reference) != null ? t : null,
      floating: (n = o?.floating) != null ? n : null
    }
  }), i = r.rootContext || a, c = i.elements, [u, d] = f.useState(null), [p, h] = f.useState(null), m = c?.domReference || u, v = f.useRef(null), w = Ml();
  Qt(() => {
    m && (v.current = m);
  }, [m]);
  const x = gb({
    ...r,
    elements: {
      ...c,
      ...p && {
        reference: p
      }
    }
  }), j = f.useCallback((D) => {
    const b = _e(D) ? {
      getBoundingClientRect: () => D.getBoundingClientRect(),
      getClientRects: () => D.getClientRects(),
      contextElement: D
    } : D;
    h(b), x.refs.setReference(b);
  }, [x.refs]), C = f.useCallback((D) => {
    (_e(D) || D === null) && (v.current = D, d(D)), (_e(x.refs.reference.current) || x.refs.reference.current === null || // Don't allow setting virtual elements using the old technique back to
    // `null` to support `positionReference` + an unstable `reference`
    // callback ref.
    D !== null && !_e(D)) && x.refs.setReference(D);
  }, [x.refs]), k = f.useMemo(() => ({
    ...x.refs,
    setReference: C,
    setPositionReference: j,
    domReference: v
  }), [x.refs, C, j]), R = f.useMemo(() => ({
    ...x.elements,
    domReference: m
  }), [x.elements, m]), M = f.useMemo(() => ({
    ...x,
    ...i,
    refs: k,
    elements: R,
    nodeId: s
  }), [x, k, R, s, i]);
  return Qt(() => {
    i.dataRef.current.floatingContext = M;
    const D = w?.nodesRef.current.find((b) => b.id === s);
    D && (D.context = M);
  }), f.useMemo(() => ({
    ...x,
    context: M,
    refs: k,
    elements: R
  }), [x, k, R, M]);
}
function ti() {
  return yy() && vy();
}
function _b(e, t) {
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
  } = t, u = f.useRef(!1), d = f.useRef(-1), p = f.useRef(!0);
  f.useEffect(() => {
    if (!i) return;
    const g = ut(a.domReference);
    function m() {
      !n && qt(a.domReference) && a.domReference === du(Kn(a.domReference)) && (u.current = !0);
    }
    function v() {
      p.current = !0;
    }
    function w() {
      p.current = !1;
    }
    return g.addEventListener("blur", m), ti() && (g.addEventListener("keydown", v, !0), g.addEventListener("pointerdown", w, !0)), () => {
      g.removeEventListener("blur", m), ti() && (g.removeEventListener("keydown", v, !0), g.removeEventListener("pointerdown", w, !0));
    };
  }, [a.domReference, n, i]), f.useEffect(() => {
    if (!i) return;
    function g(m) {
      let {
        reason: v
      } = m;
      (v === "reference-press" || v === "escape-key") && (u.current = !0);
    }
    return r.on("openchange", g), () => {
      r.off("openchange", g);
    };
  }, [r, i]), f.useEffect(() => () => {
    gt(d);
  }, []);
  const h = f.useMemo(() => ({
    onMouseLeave() {
      u.current = !1;
    },
    onFocus(g) {
      if (u.current) return;
      const m = Io(g.nativeEvent);
      if (c && _e(m)) {
        if (ti() && !g.relatedTarget) {
          if (!p.current && !Sy(m))
            return;
        } else if (!Cy(m))
          return;
      }
      o(!0, g.nativeEvent, "focus");
    },
    onBlur(g) {
      u.current = !1;
      const m = g.relatedTarget, v = g.nativeEvent, w = _e(m) && m.hasAttribute(Al("focus-guard")) && m.getAttribute("data-type") === "outside";
      d.current = window.setTimeout(() => {
        var x;
        const j = du(a.domReference ? a.domReference.ownerDocument : document);
        !m && j === a.domReference || Dr((x = s.current.floatingContext) == null ? void 0 : x.refs.floating.current, j) || Dr(a.domReference, j) || w || o(!1, v, "focus");
      });
    }
  }), [s, a.domReference, o, c]);
  return f.useMemo(() => i ? {
    reference: h
  } : {}, [i, h]);
}
function ni(e, t, n) {
  const o = /* @__PURE__ */ new Map(), r = n === "item";
  let s = e;
  if (r && e) {
    const {
      [bu]: a,
      [wu]: i,
      ...c
    } = e;
    s = c;
  }
  return {
    ...n === "floating" && {
      tabIndex: -1,
      [xb]: ""
    },
    ...s,
    ...t.map((a) => {
      const i = a ? a[n] : null;
      return typeof i == "function" ? e ? i(e) : null : i;
    }).concat(e).reduce((a, i) => (i && Object.entries(i).forEach((c) => {
      let [u, d] = c;
      if (!(r && [bu, wu].includes(u)))
        if (u.indexOf("on") === 0) {
          if (o.has(u) || o.set(u, []), typeof d == "function") {
            var p;
            (p = o.get(u)) == null || p.push(d), a[u] = function() {
              for (var h, g = arguments.length, m = new Array(g), v = 0; v < g; v++)
                m[v] = arguments[v];
              return (h = o.get(u)) == null ? void 0 : h.map((w) => w(...m)).find((w) => w !== void 0);
            };
          }
        } else
          a[u] = d;
    }), a), {})
  };
}
function zb(e) {
  e === void 0 && (e = []);
  const t = e.map((i) => i?.reference), n = e.map((i) => i?.floating), o = e.map((i) => i?.item), r = f.useCallback(
    (i) => ni(i, e, "reference"),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    t
  ), s = f.useCallback(
    (i) => ni(i, e, "floating"),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    n
  ), a = f.useCallback(
    (i) => ni(i, e, "item"),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    o
  );
  return f.useMemo(() => ({
    getReferenceProps: r,
    getFloatingProps: s,
    getItemProps: a
  }), [r, s, a]);
}
const Fb = /* @__PURE__ */ new Map([["select", "listbox"], ["combobox", "listbox"], ["label", !1]]);
function Bb(e, t) {
  var n, o;
  t === void 0 && (t = {});
  const {
    open: r,
    elements: s,
    floatingId: a
  } = e, {
    enabled: i = !0,
    role: c = "dialog"
  } = t, u = Bf(), d = ((n = s.domReference) == null ? void 0 : n.id) || u, p = f.useMemo(() => {
    var j;
    return ((j = jy(s.floating)) == null ? void 0 : j.id) || a;
  }, [s.floating, a]), h = (o = Fb.get(c)) != null ? o : c, m = Tl() != null, v = f.useMemo(() => h === "tooltip" || c === "label" ? {
    ["aria-" + (c === "label" ? "labelledby" : "describedby")]: r ? p : void 0
  } : {
    "aria-expanded": r ? "true" : "false",
    "aria-haspopup": h === "alertdialog" ? "dialog" : h,
    "aria-controls": r ? p : void 0,
    ...h === "listbox" && {
      role: "combobox"
    },
    ...h === "menu" && {
      id: d
    },
    ...h === "menu" && m && {
      role: "menuitem"
    },
    ...c === "select" && {
      "aria-autocomplete": "none"
    },
    ...c === "combobox" && {
      "aria-autocomplete": "list"
    }
  }, [h, p, m, r, d, c]), w = f.useMemo(() => {
    const j = {
      id: p,
      ...h && {
        role: h
      }
    };
    return h === "tooltip" || c === "label" ? j : {
      ...j,
      ...h === "menu" && {
        "aria-labelledby": d
      }
    };
  }, [h, p, d, c]), x = f.useCallback((j) => {
    let {
      active: C,
      selected: k
    } = j;
    const R = {
      role: "option",
      ...C && {
        id: p + "-fui-option"
      }
    };
    switch (c) {
      case "select":
      case "combobox":
        return {
          ...R,
          "aria-selected": k
        };
    }
    return {};
  }, [p, c]);
  return f.useMemo(() => i ? {
    reference: v,
    floating: w,
    item: x
  } : {}, [i, v, w, x]);
}
function Hf(e, t, n) {
  return n === void 0 && (n = !0), e.filter((r) => {
    var s;
    return r.parentId === t && (!n || ((s = r.context) == null ? void 0 : s.open));
  }).flatMap((r) => [r, ...Hf(e, r.id, n)]);
}
function ku(e, t) {
  const [n, o] = e;
  let r = !1;
  const s = t.length;
  for (let a = 0, i = s - 1; a < s; i = a++) {
    const [c, u] = t[a] || [0, 0], [d, p] = t[i] || [0, 0];
    u >= o != p >= o && n <= (d - c) * (o - u) / (p - u) + c && (r = !r);
  }
  return r;
}
function Vb(e, t) {
  return e[0] >= t.x && e[0] <= t.x + t.width && e[1] >= t.y && e[1] <= t.y + t.height;
}
function Hb(e) {
  e === void 0 && (e = {});
  const {
    buffer: t = 0.5,
    blockPointerEvents: n = !1,
    requireIntent: o = !0
  } = e, r = {
    current: -1
  };
  let s = !1, a = null, i = null, c = typeof performance < "u" ? performance.now() : 0;
  function u(p, h) {
    const g = performance.now(), m = g - c;
    if (a === null || i === null || m === 0)
      return a = p, i = h, c = g, null;
    const v = p - a, w = h - i, j = Math.sqrt(v * v + w * w) / m;
    return a = p, i = h, c = g, j;
  }
  const d = (p) => {
    let {
      x: h,
      y: g,
      placement: m,
      elements: v,
      onClose: w,
      nodeId: x,
      tree: j
    } = p;
    return function(k) {
      function R() {
        gt(r), w();
      }
      if (gt(r), !v.domReference || !v.floating || m == null || h == null || g == null)
        return;
      const {
        clientX: M,
        clientY: D
      } = k, b = [M, D], T = Ib(k), $ = k.type === "mouseleave", F = ei(v.floating, T), B = ei(v.domReference, T), z = v.domReference.getBoundingClientRect(), L = v.floating.getBoundingClientRect(), V = m.split("-")[0], A = h > L.right - L.width / 2, E = g > L.bottom - L.height / 2, N = Vb(b, z), O = L.width > z.width, I = L.height > z.height, _ = (O ? z : L).left, H = (O ? z : L).right, W = (I ? z : L).top, X = (I ? z : L).bottom;
      if (F && (s = !0, !$))
        return;
      if (B && (s = !1), B && !$) {
        s = !0;
        return;
      }
      if ($ && _e(k.relatedTarget) && ei(v.floating, k.relatedTarget) || j && Hf(j.nodesRef.current, x).length)
        return;
      if (V === "top" && g >= z.bottom - 1 || V === "bottom" && g <= z.top + 1 || V === "left" && h >= z.right - 1 || V === "right" && h <= z.left + 1)
        return R();
      let ee = [];
      switch (V) {
        case "top":
          ee = [[_, z.top + 1], [_, L.bottom - 1], [H, L.bottom - 1], [H, z.top + 1]];
          break;
        case "bottom":
          ee = [[_, L.top + 1], [_, z.bottom - 1], [H, z.bottom - 1], [H, L.top + 1]];
          break;
        case "left":
          ee = [[L.right - 1, X], [L.right - 1, W], [z.left + 1, W], [z.left + 1, X]];
          break;
        case "right":
          ee = [[z.right - 1, X], [z.right - 1, W], [L.left + 1, W], [L.left + 1, X]];
          break;
      }
      function re(Q) {
        let [J, U] = Q;
        switch (V) {
          case "top": {
            const K = [O ? J + t / 2 : A ? J + t * 4 : J - t * 4, U + t + 1], ae = [O ? J - t / 2 : A ? J + t * 4 : J - t * 4, U + t + 1], he = [[L.left, A || O ? L.bottom - t : L.top], [L.right, A ? O ? L.bottom - t : L.top : L.bottom - t]];
            return [K, ae, ...he];
          }
          case "bottom": {
            const K = [O ? J + t / 2 : A ? J + t * 4 : J - t * 4, U - t], ae = [O ? J - t / 2 : A ? J + t * 4 : J - t * 4, U - t], he = [[L.left, A || O ? L.top + t : L.bottom], [L.right, A ? O ? L.top + t : L.bottom : L.top + t]];
            return [K, ae, ...he];
          }
          case "left": {
            const K = [J + t + 1, I ? U + t / 2 : E ? U + t * 4 : U - t * 4], ae = [J + t + 1, I ? U - t / 2 : E ? U + t * 4 : U - t * 4];
            return [...[[E || I ? L.right - t : L.left, L.top], [E ? I ? L.right - t : L.left : L.right - t, L.bottom]], K, ae];
          }
          case "right": {
            const K = [J - t, I ? U + t / 2 : E ? U + t * 4 : U - t * 4], ae = [J - t, I ? U - t / 2 : E ? U + t * 4 : U - t * 4], he = [[E || I ? L.left + t : L.right, L.top], [E ? I ? L.left + t : L.right : L.left + t, L.bottom]];
            return [K, ae, ...he];
          }
        }
      }
      if (!ku([M, D], ee)) {
        if (s && !N)
          return R();
        if (!$ && o) {
          const Q = u(k.clientX, k.clientY);
          if (Q !== null && Q < 0.1)
            return R();
        }
        ku([M, D], re([h, g])) ? !s && o && (r.current = window.setTimeout(R, 40)) : R();
      }
    };
  };
  return d.__options = {
    blockPointerEvents: n
  }, d;
}
const Wf = {
  scrollHideDelay: 1e3,
  type: "hover",
  scrollbars: "xy"
}, Uf = Oe((e, { scrollbarSize: t, overscrollBehavior: n, scrollbars: o }) => {
  let r = n;
  return n && o && (o === "x" ? r = `${n} auto` : o === "y" && (r = `auto ${n}`)), { root: {
    "--scrollarea-scrollbar-size": Ie(t),
    "--scrollarea-over-scroll-behavior": r
  } };
}), Hn = ce((e) => {
  const t = ne("ScrollArea", Wf, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, scrollbarSize: i, vars: c, type: u, scrollHideDelay: d, viewportProps: p, viewportRef: h, onScrollPositionChange: g, children: m, offsetScrollbars: v, scrollbars: w, onBottomReached: x, onTopReached: j, onLeftReached: C, onRightReached: k, overscrollBehavior: R, startScrollPosition: M, verticalScrollbarPosition: D, attributes: b, ...T } = t, [$, F] = f.useState(!1), [B, z] = f.useState(!1), [L, V] = f.useState(!1), A = f.useRef(!0), E = f.useRef(!1), N = f.useRef(!0), O = f.useRef(!1), I = Te({
    name: "ScrollArea",
    props: t,
    classes: Sl,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: b,
    vars: c,
    varsResolver: Uf
  }), _ = f.useRef(null), [H, W] = f.useState(null), X = f.useCallback((re) => {
    W((Q) => Q === re ? Q : re);
  }, []), ee = Ff([
    h,
    _,
    X
  ]);
  return On(v === "present" ? H : null, () => {
    const re = _.current;
    re && (z(re.scrollHeight > re.clientHeight), V(re.scrollWidth > re.clientWidth));
  }), qo(() => {
    M && _.current && _.current.scrollTo({
      left: M.x ?? 0,
      top: M.y ?? 0
    });
  }, []), /* @__PURE__ */ l.jsxs(gf, {
    getStyles: I,
    type: u === "never" ? "always" : u,
    scrollHideDelay: d,
    scrollbars: w,
    ...I("root"),
    ...T,
    children: [
      /* @__PURE__ */ l.jsx(Ef, {
        ...p,
        ...I("viewport", { style: p?.style }),
        ref: ee,
        "data-offset-scrollbars": v === !0 ? "xy" : v || void 0,
        "data-scrollbars": w || void 0,
        "data-vertical-scrollbar-position": D || void 0,
        "data-horizontal-hidden": v === "present" && !L ? "true" : void 0,
        "data-vertical-hidden": v === "present" && !B ? "true" : void 0,
        onScroll: (re) => {
          p?.onScroll?.(re), g?.({
            x: re.currentTarget.scrollLeft,
            y: re.currentTarget.scrollTop
          });
          const { scrollTop: Q, scrollHeight: J, clientHeight: U, scrollLeft: K, scrollWidth: ae, clientWidth: he } = re.currentTarget, se = Q - (J - U) >= -0.8, xe = Q === 0;
          se && !E.current && x?.(), xe && !A.current && j?.(), E.current = se, A.current = xe;
          const le = K - (ae - he) >= -0.8, Y = K === 0;
          le && !O.current && k?.(), Y && !N.current && C?.(), O.current = le, N.current = Y;
        },
        children: m
      }),
      (w === "xy" || w === "x") && /* @__PURE__ */ l.jsx(Ai, {
        ...I("scrollbar"),
        orientation: "horizontal",
        "data-vertical-scrollbar-position": D || void 0,
        "data-hidden": u === "never" || v === "present" && !L ? !0 : void 0,
        forceMount: !0,
        onMouseEnter: () => F(!0),
        onMouseLeave: () => F(!1),
        children: /* @__PURE__ */ l.jsx(Ii, { ...I("thumb") })
      }),
      (w === "xy" || w === "y") && /* @__PURE__ */ l.jsx(Ai, {
        ...I("scrollbar"),
        orientation: "vertical",
        "data-vertical-scrollbar-position": D || void 0,
        "data-hidden": u === "never" || v === "present" && !B ? !0 : void 0,
        forceMount: !0,
        onMouseEnter: () => F(!0),
        onMouseLeave: () => F(!1),
        children: /* @__PURE__ */ l.jsx(Ii, { ...I("thumb") })
      }),
      /* @__PURE__ */ l.jsx(Xv, {
        ...I("corner"),
        "data-vertical-scrollbar-position": D || void 0,
        "data-hovered": $ || void 0,
        "data-hidden": u === "never" || void 0
      })
    ]
  });
});
Hn.displayName = "@mantine/core/ScrollArea";
const Ll = ce((e) => {
  const { children: t, classNames: n, styles: o, scrollbarSize: r, scrollHideDelay: s, type: a, dir: i, offsetScrollbars: c, overscrollBehavior: u, viewportRef: d, onScrollPositionChange: p, unstyled: h, variant: g, viewportProps: m, scrollbars: v, style: w, vars: x, onBottomReached: j, onTopReached: C, startScrollPosition: k, verticalScrollbarPosition: R, onOverflowChange: M, ...D } = ne("ScrollAreaAutosize", Wf, e), b = f.useRef(null), [T, $] = f.useState(null), F = f.useCallback((A) => {
    $((E) => E === A ? E : A);
  }, []), B = Ff([
    d,
    b,
    F
  ]), z = f.useRef(!1), L = f.useRef(!1), V = f.useEffectEvent(() => {
    const A = b.current;
    if (!A || !M) return;
    const E = A.scrollHeight > A.clientHeight;
    E !== z.current && (L.current ? M(E) : (L.current = !0, E && M(!0)), z.current = E);
  });
  return On(M ? T : null, V), /* @__PURE__ */ l.jsx(oe, {
    ...D,
    variant: g,
    style: [{
      display: "flex",
      overflow: "hidden"
    }, w],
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
      children: /* @__PURE__ */ l.jsx(Hn, {
        classNames: n,
        styles: o,
        scrollHideDelay: s,
        scrollbarSize: r,
        type: a,
        dir: i,
        offsetScrollbars: c,
        overscrollBehavior: u,
        viewportRef: B,
        onScrollPositionChange: p,
        unstyled: h,
        variant: g,
        viewportProps: m,
        vars: x,
        scrollbars: v,
        onBottomReached: j,
        onTopReached: C,
        startScrollPosition: k,
        verticalScrollbarPosition: R,
        "data-autosize": "true",
        children: t
      })
    })
  });
});
Hn.classes = Sl;
Hn.varsResolver = Uf;
Ll.displayName = "@mantine/core/ScrollAreaAutosize";
Ll.classes = Sl;
Hn.Autosize = Ll;
var qf = { root: "m_515a97f8" };
const Dl = ce((e) => {
  const t = ne("VisuallyHidden", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, attributes: c, ...u } = t, d = Te({
    name: "VisuallyHidden",
    classes: qf,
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
    ...d("root"),
    ...u
  });
});
Dl.classes = qf;
Dl.displayName = "@mantine/core/VisuallyHidden";
function Eu(e, t, n, o) {
  return e === "center" || o === "center" ? { top: t } : e === "end" ? { bottom: n } : e === "start" ? { top: n } : {};
}
function Ru(e, t, n, o, r) {
  return e === "center" || o === "center" ? { left: t } : e === "end" ? { [r === "ltr" ? "right" : "left"]: n } : e === "start" ? { [r === "ltr" ? "left" : "right"]: n } : {};
}
const Wb = {
  bottom: "borderTopLeftRadius",
  left: "borderTopRightRadius",
  right: "borderBottomLeftRadius",
  top: "borderBottomRightRadius"
};
function Ub({ position: e, arrowSize: t, dir: n }) {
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
function qb({ position: e, arrowSize: t, arrowOffset: n, arrowRadius: o, arrowPosition: r, arrowX: s, arrowY: a, dir: i }) {
  if (r === "merge") {
    const h = Ub({
      position: e,
      arrowSize: t,
      dir: i
    });
    if (h) return h;
  }
  const [c, u = "center"] = e.split("-"), d = {
    width: t,
    height: t,
    transform: "rotate(45deg)",
    position: "absolute",
    [Wb[c]]: o
  }, p = -t / 2;
  return c === "left" ? {
    ...d,
    ...Eu(u, a, n, r),
    right: p,
    borderLeftColor: "transparent",
    borderBottomColor: "transparent",
    clipPath: "polygon(100% 0, 0 0, 100% 100%)"
  } : c === "right" ? {
    ...d,
    ...Eu(u, a, n, r),
    left: p,
    borderRightColor: "transparent",
    borderTopColor: "transparent",
    clipPath: "polygon(0 100%, 0 0, 100% 100%)"
  } : c === "top" ? {
    ...d,
    ...Ru(u, s, n, r, i),
    bottom: p,
    borderTopColor: "transparent",
    borderLeftColor: "transparent",
    clipPath: "polygon(0 100%, 100% 100%, 100% 0)"
  } : c === "bottom" ? {
    ...d,
    ...Ru(u, s, n, r, i),
    top: p,
    borderBottomColor: "transparent",
    borderRightColor: "transparent",
    clipPath: "polygon(0 100%, 0 0, 100% 0)"
  } : {};
}
function Kf({ position: e, dir: t }) {
  const [n, o] = e.split("-");
  if (!o) return;
  const r = o === "start" && t === "ltr" || o === "end" && t === "rtl";
  if (n === "bottom") return r ? { borderTopLeftRadius: 0 } : { borderTopRightRadius: 0 };
  if (n === "top") return r ? { borderBottomLeftRadius: 0 } : { borderBottomRightRadius: 0 };
  if (n === "left") return o === "start" ? { borderTopRightRadius: 0 } : { borderBottomRightRadius: 0 };
  if (n === "right") return o === "start" ? { borderTopLeftRadius: 0 } : { borderBottomLeftRadius: 0 };
}
function Hs({ position: e, arrowSize: t, arrowOffset: n, arrowRadius: o, arrowPosition: r, visible: s, arrowX: a, arrowY: i, style: c, ...u }) {
  const { dir: d } = go();
  return s ? /* @__PURE__ */ l.jsx("div", {
    role: "presentation",
    ...u,
    style: {
      ...c,
      ...qb({
        position: e,
        arrowSize: t,
        arrowOffset: n,
        arrowRadius: o,
        arrowPosition: r,
        dir: d,
        arrowX: a,
        arrowY: i
      })
    }
  }) : null;
}
Hs.displayName = "@mantine/core/FloatingArrow";
function Yf(e, t) {
  if (e === "rtl" && (t.includes("right") || t.includes("left"))) {
    const [n, o] = t.split("-"), r = n === "right" ? "left" : "right";
    return o === void 0 ? r : `${r}-${o}`;
  }
  return t;
}
const Kb = {
  duration: 100,
  transition: "fade"
};
function Pu(e, t) {
  return {
    ...Kb,
    ...t,
    ...e
  };
}
const [Yb, Ol] = sn("Popover component was not found in the tree");
function Xb({ childProps: e, disabled: t, opened: n, longPressDelay: o = 500, setReference: r, open: s }) {
  const a = f.useRef(!1), i = f.useRef(!1), c = f.useRef(null), u = f.useRef(t);
  u.current = t;
  const d = (m, v, w) => {
    r({
      getBoundingClientRect: () => ({
        x: m,
        y: v,
        width: 0,
        height: 0,
        top: v,
        left: m,
        right: m,
        bottom: v,
        toJSON: () => {
        }
      }),
      contextElement: w
    }), s();
  }, p = Eo(e.onMouseDown, (m) => {
    t || m.button === 2 && m.stopPropagation();
  }), h = Eo(e.onContextMenu, (m) => {
    t || m.defaultPrevented || (m.preventDefault(), !i.current && (d(m.clientX, m.clientY, m.currentTarget), a.current && (i.current = !0)));
  }), g = _v((m) => {
    if (u.current || i.current) return;
    const v = m, w = v.touches[0] ?? v.changedTouches[0];
    w && (d(w.clientX, w.clientY, c.current), i.current = !0);
  }, {
    threshold: o,
    events: ["touch"],
    cancelOnMove: !0,
    onStart: (m) => {
      a.current = !0, i.current = !1, c.current = m.currentTarget;
    },
    onFinish: (m) => {
      a.current = !1, i.current = !1, u.current || m.preventDefault();
    },
    onCancel: () => {
      a.current = !1, i.current = !1;
    }
  });
  return {
    onContextMenu: h,
    onMouseDown: p,
    onTouchStart: Eo(e.onTouchStart, g.onTouchStart),
    onTouchEnd: Eo(e.onTouchEnd, g.onTouchEnd),
    onTouchCancel: Eo(e.onTouchCancel, g.onTouchCancel),
    onTouchMove: Eo(e.onTouchMove, g.onTouchMove),
    style: t ? e.style : {
      ...e.style,
      WebkitTouchCallout: "none",
      WebkitUserSelect: "none",
      userSelect: "none"
    },
    "data-expanded": n ? !0 : void 0
  };
}
function Xf(e) {
  const { children: t, disabled: n, longPressDelay: o } = ne("PopoverContextMenu", null, e), r = mo(t);
  if (!r) throw new Error("Popover.ContextMenu component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const s = Ol(), a = Xb({
    childProps: r.props,
    disabled: n || s.disabled,
    opened: s.opened,
    longPressDelay: o,
    setReference: s.reference,
    open: () => {
      s.opened || s.onToggle();
    }
  });
  return f.cloneElement(r, a);
}
Xf.displayName = "@mantine/core/PopoverContextMenu";
function fa({ children: e, active: t = !0, refProp: n = "ref", innerRef: o }) {
  const r = jv(t), s = ze(r, o), a = mo(e);
  return a ? f.cloneElement(a, { [n]: s }) : e;
}
function Gf(e) {
  return /* @__PURE__ */ l.jsx(Dl, {
    tabIndex: -1,
    "data-autofocus": !0,
    ...e
  });
}
fa.displayName = "@mantine/core/FocusTrap";
Gf.displayName = "@mantine/core/FocusTrapInitialFocus";
fa.InitialFocus = Gf;
var Zf = {
  dropdown: "m_38a85659",
  arrow: "m_a31dc6c1",
  overlay: "m_3d7bc908"
};
const $l = ce((e) => {
  const t = ne("PopoverDropdown", null, e), { className: n, style: o, vars: r, children: s, onKeyDownCapture: a, variant: i, classNames: c, styles: u, ref: d, ...p } = t, h = Ol(), { dir: g } = go(), m = h.arrowPosition === "merge" && h.withArrow ? Kf({
    position: h.placement,
    dir: g
  }) : void 0, v = af({
    opened: h.opened,
    shouldReturnFocus: h.returnFocus
  }), w = h.withRoles ? {
    "aria-labelledby": h.getTargetId(),
    id: h.getDropdownId(),
    role: "dialog",
    tabIndex: -1
  } : {}, x = ze(d, h.floating);
  return h.disabled ? null : /* @__PURE__ */ l.jsx(Uo, {
    ...h.portalProps,
    withinPortal: h.withinPortal,
    children: /* @__PURE__ */ l.jsx(Ko, {
      mounted: h.opened,
      ...h.transitionProps,
      transition: h.transitionProps?.transition || "fade",
      duration: h.transitionProps?.duration ?? 150,
      keepMounted: h.keepMounted,
      keepMountedMode: h.keepMountedMode,
      exitDuration: typeof h.transitionProps?.exitDuration == "number" ? h.transitionProps.exitDuration : h.transitionProps?.duration,
      children: (j) => /* @__PURE__ */ l.jsx(fa, {
        active: h.trapFocus && h.opened,
        innerRef: x,
        children: /* @__PURE__ */ l.jsxs(oe, {
          ...w,
          ...p,
          variant: i,
          onKeyDownCapture: mv(() => {
            h.onClose?.(), h.onDismiss?.();
          }, {
            active: h.closeOnEscape,
            onTrigger: v,
            onKeyDown: a
          }),
          "data-position": h.placement,
          "data-fixed": h.floatingStrategy === "fixed" || void 0,
          ...h.getStyles("dropdown", {
            className: n,
            props: t,
            classNames: c,
            styles: u,
            style: [
              {
                ...j,
                ...m,
                zIndex: h.zIndex,
                top: h.y ?? 0,
                left: h.x ?? 0,
                width: h.width === "target" ? void 0 : Ie(h.width),
                ...h.referenceHidden ? { display: "none" } : null
              },
              h.resolvedStyles?.dropdown,
              u?.dropdown,
              o
            ]
          }),
          children: [s, /* @__PURE__ */ l.jsx(Hs, {
            ref: h.arrowRef,
            arrowX: h.arrowX,
            arrowY: h.arrowY,
            visible: h.withArrow,
            position: h.placement,
            arrowSize: h.arrowSize,
            arrowRadius: h.arrowRadius,
            arrowOffset: h.arrowOffset,
            arrowPosition: h.arrowPosition,
            ...h.getStyles("arrow", {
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
$l.classes = Zf;
$l.displayName = "@mantine/core/PopoverDropdown";
const Gb = {
  refProp: "ref",
  popupType: "dialog"
}, Jf = ce((e) => {
  const { children: t, refProp: n, popupType: o, ref: r, ...s } = ne("PopoverTarget", Gb, e), a = mo(t);
  if (!a) throw new Error("Popover.Target component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const i = s, c = Ol(), u = ze(c.reference, oa(a), r), d = c.withRoles ? {
    "aria-haspopup": o,
    "aria-expanded": c.opened,
    "aria-controls": c.opened ? c.getDropdownId() : void 0,
    id: c.getTargetId()
  } : {}, p = a.props;
  return f.cloneElement(a, {
    ...i,
    ...d,
    ...c.targetProps,
    className: en(c.targetProps.className, i.className, p.className),
    [n]: u,
    ...c.controlled ? null : { onClick: (h) => {
      c.onToggle(), p.onClick?.(h);
    } }
  });
});
Jf.displayName = "@mantine/core/PopoverTarget";
function Zb(e) {
  if (e === void 0) return {
    shift: !0,
    flip: !0
  };
  const t = { ...e };
  return e.shift === void 0 && (t.shift = !0), e.flip === void 0 && (t.flip = !0), t;
}
function Jb(e, t, n, o) {
  const r = Zb(e.middlewares), s = [_f(e.offset), wb()];
  if (r.flip && !n) {
    const a = typeof r.flip == "boolean" ? {} : r.flip, i = o ? {
      fallbackStrategy: "initialPlacement",
      ...a
    } : a;
    s.push(_i(i));
  }
  if (r.shift) {
    const a = typeof r.shift == "boolean" ? {} : r.shift;
    s.push(Nl((i) => {
      const c = i.placement.startsWith("top") || i.placement.startsWith("bottom");
      return {
        limiter: yb(),
        padding: 5,
        ...e.width === "target" && c ? { mainAxis: !1 } : null,
        ...a
      };
    }));
  }
  return r.inline && s.push(typeof r.inline == "boolean" ? Er() : Er(r.inline)), s.push(zf({
    element: e.arrowRef,
    padding: e.arrowOffset
  })), (r.size || e.width === "target") && s.push(bb({
    ...typeof r.size == "boolean" ? {} : r.size,
    apply({ rects: a, availableWidth: i, availableHeight: c, ...u }) {
      const d = t().refs.floating.current?.style ?? {};
      r.size && (typeof r.size == "object" && r.size.apply ? r.size.apply({
        rects: a,
        availableWidth: i,
        availableHeight: c,
        ...u
      }) : Object.assign(d, {
        maxWidth: `${i}px`,
        maxHeight: `${c}px`
      })), e.width === "target" && Object.assign(d, { width: `${a.reference.width}px` });
    }
  })), s;
}
function Qb(e) {
  const [t, n] = Qe({
    value: e.opened,
    defaultValue: e.defaultOpened,
    finalValue: !1,
    onChange: e.onChange
  }), o = f.useRef(t), r = f.useRef(!1), [s, a] = f.useState(null), i = e.preventPositionChangeWhenVisible !== !1, c = f.useRef(t);
  t !== c.current && (c.current = t, t && s !== null && a(null));
  const u = f.useRef(e.position);
  e.position !== u.current && (u.current = e.position, r.current = !1, s !== null && a(null));
  const d = f.useCallback(() => a(null), []), p = () => {
    t && !e.disabled && n(!1);
  }, h = () => {
    e.disabled || n(!t);
  }, g = Il({
    open: t,
    strategy: e.strategy,
    placement: i ? s ?? e.position : e.position,
    middleware: Jb(e, () => g, i && s !== null, i),
    whileElementsMounted: e.keepMounted ? void 0 : $i
  });
  f.useEffect(() => {
    if (!e.keepMounted) return;
    const v = g.refs.reference.current, w = g.refs.floating.current;
    if (t && v && w) return $i(v, w, g.update);
  }, [
    e.keepMounted,
    t,
    g.update,
    g.elements.reference,
    g.elements.floating
  ]), qo(() => {
    if (!t) {
      r.current = !1;
      return;
    }
    if (!i || s !== null) return;
    const v = g.refs.floating.current;
    if (!(!v || v.offsetHeight === 0 || v.offsetWidth === 0)) {
      if (!r.current) {
        r.current = !0, g.update();
        return;
      }
      g.isPositioned && a(g.placement);
    }
  }, [
    i,
    t,
    g.isPositioned,
    g.placement,
    s,
    g.update
  ]);
  const m = f.useRef(g.placement);
  return qo(() => {
    m.current !== g.placement && (m.current = g.placement, e.onPositionChange?.(g.placement));
  }, [g.placement]), Dn(() => {
    t !== o.current && (t ? e.onOpen?.() : e.onClose?.()), o.current = t;
  }, [
    t,
    e.onClose,
    e.onOpen
  ]), {
    floating: g,
    controlled: typeof e.opened == "boolean",
    opened: t,
    onClose: p,
    onToggle: h,
    resetLockedPlacement: d
  };
}
const ew = {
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
  zIndex: Fn("popover"),
  __staticSelector: "Popover",
  width: "max-content"
}, Qf = Oe((e, { radius: t, shadow: n }) => ({ dropdown: {
  "--popover-radius": t === void 0 ? void 0 : mt(t),
  "--popover-shadow": tf(n)
} }));
function Ue(e) {
  const t = ne("Popover", ew, e), { children: n, position: o, offset: r, onPositionChange: s, opened: a, transitionProps: i, onExitTransitionEnd: c, onEnterTransitionEnd: u, width: d, middlewares: p, withArrow: h, arrowSize: g, arrowOffset: m, arrowRadius: v, arrowPosition: w, unstyled: x, classNames: j, styles: C, closeOnClickOutside: k, withinPortal: R, portalProps: M, closeOnEscape: D, clickOutsideEvents: b, trapFocus: T, onClose: $, onDismiss: F, onOpen: B, onChange: z, zIndex: L, radius: V, shadow: A, id: E, defaultOpened: N, __staticSelector: O, withRoles: I, disabled: _, returnFocus: H, variant: W, keepMounted: X, keepMountedMode: ee, vars: re, floatingStrategy: Q, withOverlay: J, overlayProps: U, hideDetached: K, attributes: ae, preventPositionChangeWhenVisible: he, ...se } = t, xe = Te({
    name: O,
    props: t,
    classes: Zf,
    classNames: j,
    styles: C,
    unstyled: x,
    attributes: ae,
    rootSelector: "dropdown",
    vars: re,
    varsResolver: Qf
  }), { resolvedStyles: le } = Gr({
    classNames: j,
    styles: C,
    props: t
  }), Y = f.useRef(null), [q, G] = f.useState(null), [fe, Ce] = f.useState(null), { dir: Ne } = go(), me = vl(), be = jt(E), je = Qb({
    middlewares: p,
    width: d,
    position: Yf(Ne, o),
    offset: typeof r == "number" ? r + (h ? g / 2 : 0) : r,
    arrowRef: Y,
    arrowOffset: m,
    onPositionChange: s,
    opened: a,
    defaultOpened: N,
    onChange: z,
    onOpen: B,
    onClose: $,
    onDismiss: F,
    strategy: Q,
    disabled: _,
    preventPositionChangeWhenVisible: he,
    keepMounted: X
  });
  sf(() => {
    k && (je.onClose(), F?.());
  }, b, [q, fe]);
  const $e = f.useCallback((wt) => {
    G(wt), je.floating.refs.setReference(wt);
  }, [je.floating.refs.setReference]), ve = f.useCallback((wt) => {
    Ce(wt), je.floating.refs.setFloating(wt);
  }, [je.floating.refs.setFloating]), bt = f.useCallback(() => {
    i?.onExited?.(), c?.(), je.resetLockedPlacement();
  }, [
    i?.onExited,
    c,
    je.resetLockedPlacement
  ]), Me = f.useCallback(() => {
    i?.onEntered?.(), u?.();
  }, [i?.onEntered, u]);
  return /* @__PURE__ */ l.jsxs(Yb, {
    value: {
      returnFocus: H,
      disabled: _,
      controlled: je.controlled,
      reference: $e,
      floating: ve,
      x: je.floating.x,
      y: je.floating.y,
      arrowX: je.floating?.middlewareData?.arrow?.x,
      arrowY: je.floating?.middlewareData?.arrow?.y,
      opened: je.opened,
      arrowRef: Y,
      transitionProps: {
        ...i,
        onExited: bt,
        onEntered: Me
      },
      width: d,
      withArrow: h,
      arrowSize: g,
      arrowOffset: m,
      arrowRadius: v,
      arrowPosition: w,
      placement: je.floating.placement,
      trapFocus: T,
      withinPortal: R,
      portalProps: M,
      zIndex: L,
      radius: V,
      shadow: A,
      closeOnEscape: D,
      onDismiss: F,
      onClose: je.onClose,
      onToggle: je.onToggle,
      getTargetId: () => be,
      getDropdownId: () => `${be}-dropdown`,
      withRoles: I,
      targetProps: se,
      __staticSelector: O,
      classNames: j,
      styles: C,
      unstyled: x,
      variant: W,
      keepMounted: X,
      keepMountedMode: ee,
      getStyles: xe,
      resolvedStyles: le,
      floatingStrategy: Q,
      referenceHidden: K && me !== "test" ? je.floating.middlewareData.hide?.referenceHidden : !1
    },
    children: [n, J && /* @__PURE__ */ l.jsx(Ko, {
      transition: "fade",
      mounted: je.opened,
      duration: i?.duration || 250,
      exitDuration: i?.exitDuration || 250,
      children: (wt) => /* @__PURE__ */ l.jsx(Uo, {
        withinPortal: R,
        children: /* @__PURE__ */ l.jsx(Vd, {
          ...U,
          ...xe("overlay", {
            className: U?.className,
            style: [wt, U?.style]
          })
        })
      })
    })]
  });
}
Ue.Target = Jf;
Ue.Dropdown = $l;
Ue.ContextMenu = Xf;
Ue.varsResolver = Qf;
Ue.displayName = "@mantine/core/Popover";
Ue.extend = (e) => e;
Ue.withProps = (e) => {
  const t = (n) => /* @__PURE__ */ l.jsx(Ue, {
    ...e,
    ...n
  });
  return t.extend = Ue.extend, t.displayName = `WithProps(${Ue.displayName})`, t;
};
const [tw, vn] = sn("ModalBase component was not found in tree");
function nw({ opened: e, transitionDuration: t }) {
  const [n, o] = f.useState(e), r = f.useRef(-1), s = yl() ? 0 : t;
  return f.useEffect(() => (e ? (o(!0), window.clearTimeout(r.current)) : s === 0 ? o(!1) : r.current = window.setTimeout(() => o(!1), s), () => window.clearTimeout(r.current)), [e, s]), n;
}
function ow({ id: e, transitionProps: t, opened: n, trapFocus: o, closeOnEscape: r, onClose: s, returnFocus: a, handledEscapeEvents: i }) {
  const c = jt(e), [u, d] = f.useState(!1), [p, h] = f.useState(!1), g = typeof t?.duration == "number" ? t?.duration : 200, m = nw({
    opened: n,
    transitionDuration: g
  });
  return Rv("keydown", (v) => {
    v.key === "Escape" && r && !v.isComposing && n && !i?.has(v) && v.target?.getAttribute("data-mantine-stop-propagation") !== "true" && (i?.add(v), s());
  }, { capture: !0 }), af({
    opened: n,
    shouldReturnFocus: o && a
  }), {
    _id: c,
    titleMounted: u,
    bodyMounted: p,
    shouldLockScroll: m,
    setTitleMounted: d,
    setBodyMounted: h
  };
}
var Gt = function() {
  return Gt = Object.assign || function(t) {
    for (var n, o = 1, r = arguments.length; o < r; o++) {
      n = arguments[o];
      for (var s in n) Object.prototype.hasOwnProperty.call(n, s) && (t[s] = n[s]);
    }
    return t;
  }, Gt.apply(this, arguments);
};
function ep(e, t) {
  var n = {};
  for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++)
      t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
  return n;
}
function rw(e, t, n) {
  if (n || arguments.length === 2) for (var o = 0, r = t.length, s; o < r; o++)
    (s || !(o in t)) && (s || (s = Array.prototype.slice.call(t, 0, o)), s[o] = t[o]);
  return e.concat(s || Array.prototype.slice.call(t));
}
var Es = "right-scroll-bar-position", Rs = "width-before-scroll-bar", sw = "with-scroll-bars-hidden", aw = "--removed-body-scroll-bar-size";
function oi(e, t) {
  return typeof e == "function" ? e(t) : e && (e.current = t), e;
}
function iw(e, t) {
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
var lw = typeof window < "u" ? f.useLayoutEffect : f.useEffect, Nu = /* @__PURE__ */ new WeakMap();
function cw(e, t) {
  var n = iw(null, function(o) {
    return e.forEach(function(r) {
      return oi(r, o);
    });
  });
  return lw(function() {
    var o = Nu.get(n);
    if (o) {
      var r = new Set(o), s = new Set(e), a = n.current;
      r.forEach(function(i) {
        s.has(i) || oi(i, null);
      }), s.forEach(function(i) {
        r.has(i) || oi(i, a);
      });
    }
    Nu.set(n, e);
  }, [e]), n;
}
function uw(e) {
  return e;
}
function dw(e, t) {
  t === void 0 && (t = uw);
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
        var d = a;
        a = [], d.forEach(s);
      }, u = function() {
        return Promise.resolve().then(c);
      };
      u(), n = {
        push: function(d) {
          a.push(d), u();
        },
        filter: function(d) {
          return a = a.filter(d), n;
        }
      };
    }
  };
  return r;
}
function fw(e) {
  e === void 0 && (e = {});
  var t = dw(null);
  return t.options = Gt({ async: !0, ssr: !1 }, e), t;
}
var tp = function(e) {
  var t = e.sideCar, n = ep(e, ["sideCar"]);
  if (!t)
    throw new Error("Sidecar: please provide `sideCar` property to import the right car");
  var o = t.read();
  if (!o)
    throw new Error("Sidecar medium not found");
  return f.createElement(o, Gt({}, n));
};
tp.isSideCarExport = !0;
function pw(e, t) {
  return e.useMedium(t), tp;
}
var np = fw(), ri = function() {
}, pa = f.forwardRef(function(e, t) {
  var n = f.useRef(null), o = f.useState({
    onScrollCapture: ri,
    onWheelCapture: ri,
    onTouchMoveCapture: ri
  }), r = o[0], s = o[1], a = e.forwardProps, i = e.children, c = e.className, u = e.removeScrollBar, d = e.enabled, p = e.shards, h = e.sideCar, g = e.noRelative, m = e.noIsolation, v = e.inert, w = e.allowPinchZoom, x = e.as, j = x === void 0 ? "div" : x, C = e.gapMode, k = ep(e, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noRelative", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]), R = h, M = cw([n, t]), D = Gt(Gt({}, k), r);
  return f.createElement(
    f.Fragment,
    null,
    d && f.createElement(R, { sideCar: np, removeScrollBar: u, shards: p, noRelative: g, noIsolation: m, inert: v, setCallbacks: s, allowPinchZoom: !!w, lockRef: n, gapMode: C }),
    a ? f.cloneElement(f.Children.only(i), Gt(Gt({}, D), { ref: M })) : f.createElement(j, Gt({}, D, { className: c, ref: M }), i)
  );
});
pa.defaultProps = {
  enabled: !0,
  removeScrollBar: !0,
  inert: !1
};
pa.classNames = {
  fullWidth: Rs,
  zeroRight: Es
};
var hw = function() {
  if (typeof __webpack_nonce__ < "u")
    return __webpack_nonce__;
};
function mw() {
  if (!document)
    return null;
  var e = document.createElement("style");
  e.type = "text/css";
  var t = hw();
  return t && e.setAttribute("nonce", t), e;
}
function gw(e, t) {
  e.styleSheet ? e.styleSheet.cssText = t : e.appendChild(document.createTextNode(t));
}
function vw(e) {
  var t = document.head || document.getElementsByTagName("head")[0];
  t.appendChild(e);
}
var yw = function() {
  var e = 0, t = null;
  return {
    add: function(n) {
      e == 0 && (t = mw()) && (gw(t, n), vw(t)), e++;
    },
    remove: function() {
      e--, !e && t && (t.parentNode && t.parentNode.removeChild(t), t = null);
    }
  };
}, bw = function() {
  var e = yw();
  return function(t, n) {
    f.useEffect(function() {
      return e.add(t), function() {
        e.remove();
      };
    }, [t && n]);
  };
}, op = function() {
  var e = bw(), t = function(n) {
    var o = n.styles, r = n.dynamic;
    return e(o, r), null;
  };
  return t;
}, ww = {
  left: 0,
  top: 0,
  right: 0,
  gap: 0
}, si = function(e) {
  return parseInt(e || "", 10) || 0;
}, xw = function(e) {
  var t = window.getComputedStyle(document.body), n = t[e === "padding" ? "paddingLeft" : "marginLeft"], o = t[e === "padding" ? "paddingTop" : "marginTop"], r = t[e === "padding" ? "paddingRight" : "marginRight"];
  return [si(n), si(o), si(r)];
}, Sw = function(e) {
  if (e === void 0 && (e = "margin"), typeof window > "u")
    return ww;
  var t = xw(e), n = document.documentElement.clientWidth, o = window.innerWidth;
  return {
    left: t[0],
    top: t[1],
    right: t[2],
    gap: Math.max(0, o - n + t[2] - t[0])
  };
}, Cw = op(), zo = "data-scroll-locked", jw = function(e, t, n, o) {
  var r = e.left, s = e.top, a = e.right, i = e.gap;
  return n === void 0 && (n = "margin"), `
  .`.concat(sw, ` {
   overflow: hidden `).concat(o, `;
   padding-right: `).concat(i, "px ").concat(o, `;
  }
  body[`).concat(zo, `] {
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
  
  .`).concat(Es, ` {
    right: `).concat(i, "px ").concat(o, `;
  }
  
  .`).concat(Rs, ` {
    margin-right: `).concat(i, "px ").concat(o, `;
  }
  
  .`).concat(Es, " .").concat(Es, ` {
    right: 0 `).concat(o, `;
  }
  
  .`).concat(Rs, " .").concat(Rs, ` {
    margin-right: 0 `).concat(o, `;
  }
  
  body[`).concat(zo, `] {
    `).concat(aw, ": ").concat(i, `px;
  }
`);
}, Tu = function() {
  var e = parseInt(document.body.getAttribute(zo) || "0", 10);
  return isFinite(e) ? e : 0;
}, kw = function() {
  f.useEffect(function() {
    return document.body.setAttribute(zo, (Tu() + 1).toString()), function() {
      var e = Tu() - 1;
      e <= 0 ? document.body.removeAttribute(zo) : document.body.setAttribute(zo, e.toString());
    };
  }, []);
}, Ew = function(e) {
  var t = e.noRelative, n = e.noImportant, o = e.gapMode, r = o === void 0 ? "margin" : o;
  kw();
  var s = f.useMemo(function() {
    return Sw(r);
  }, [r]);
  return f.createElement(Cw, { styles: jw(s, !t, r, n ? "" : "!important") });
}, Fi = !1;
if (typeof window < "u")
  try {
    var vs = Object.defineProperty({}, "passive", {
      get: function() {
        return Fi = !0, !0;
      }
    });
    window.addEventListener("test", vs, vs), window.removeEventListener("test", vs, vs);
  } catch {
    Fi = !1;
  }
var Ro = Fi ? { passive: !1 } : !1, Rw = function(e) {
  return e.tagName === "TEXTAREA";
}, rp = function(e, t) {
  if (!(e instanceof Element))
    return !1;
  var n = window.getComputedStyle(e);
  return (
    // not-not-scrollable
    n[t] !== "hidden" && // contains scroll inside self
    !(n.overflowY === n.overflowX && !Rw(e) && n[t] === "visible")
  );
}, Pw = function(e) {
  return rp(e, "overflowY");
}, Nw = function(e) {
  return rp(e, "overflowX");
}, Mu = function(e, t) {
  var n = t.ownerDocument, o = t;
  do {
    typeof ShadowRoot < "u" && o instanceof ShadowRoot && (o = o.host);
    var r = sp(e, o);
    if (r) {
      var s = ap(e, o), a = s[1], i = s[2];
      if (a > i)
        return !0;
    }
    o = o.parentNode;
  } while (o && o !== n.body);
  return !1;
}, Tw = function(e) {
  var t = e.scrollTop, n = e.scrollHeight, o = e.clientHeight;
  return [
    t,
    n,
    o
  ];
}, Mw = function(e) {
  var t = e.scrollLeft, n = e.scrollWidth, o = e.clientWidth;
  return [
    t,
    n,
    o
  ];
}, sp = function(e, t) {
  return e === "v" ? Pw(t) : Nw(t);
}, ap = function(e, t) {
  return e === "v" ? Tw(t) : Mw(t);
}, Aw = function(e, t) {
  return e === "h" && t === "rtl" ? -1 : 1;
}, Iw = function(e, t, n, o, r) {
  var s = Aw(e, window.getComputedStyle(t).direction), a = s * o, i = n.target, c = t.contains(i), u = !1, d = a > 0, p = 0, h = 0;
  do {
    if (!i)
      break;
    var g = ap(e, i), m = g[0], v = g[1], w = g[2], x = v - w - s * m;
    (m || x) && sp(e, i) && (p += x, h += m);
    var j = i.parentNode;
    i = j && j.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? j.host : j;
  } while (
    // portaled content
    !c && i !== document.body || // self content
    c && (t.contains(i) || t === i)
  );
  return (d && Math.abs(p) < 1 || !d && Math.abs(h) < 1) && (u = !0), u;
}, ys = function(e) {
  return "changedTouches" in e ? [e.changedTouches[0].clientX, e.changedTouches[0].clientY] : [0, 0];
}, Au = function(e) {
  return [e.deltaX, e.deltaY];
}, Iu = function(e) {
  return e && "current" in e ? e.current : e;
}, Lw = function(e, t) {
  return e[0] === t[0] && e[1] === t[1];
}, Dw = function(e) {
  return `
  .block-interactivity-`.concat(e, ` {pointer-events: none;}
  .allow-interactivity-`).concat(e, ` {pointer-events: all;}
`);
}, Ow = 0, Po = [];
function $w(e) {
  var t = f.useRef([]), n = f.useRef([0, 0]), o = f.useRef(), r = f.useState(Ow++)[0], s = f.useState(op)[0], a = f.useRef(e);
  f.useEffect(function() {
    a.current = e;
  }, [e]), f.useEffect(function() {
    if (e.inert) {
      document.body.classList.add("block-interactivity-".concat(r));
      var v = rw([e.lockRef.current], (e.shards || []).map(Iu), !0).filter(Boolean);
      return v.forEach(function(w) {
        return w.classList.add("allow-interactivity-".concat(r));
      }), function() {
        document.body.classList.remove("block-interactivity-".concat(r)), v.forEach(function(w) {
          return w.classList.remove("allow-interactivity-".concat(r));
        });
      };
    }
  }, [e.inert, e.lockRef.current, e.shards]);
  var i = f.useCallback(function(v, w) {
    if ("touches" in v && v.touches.length === 2 || v.type === "wheel" && v.ctrlKey)
      return !a.current.allowPinchZoom;
    var x = ys(v), j = n.current, C = "deltaX" in v ? v.deltaX : j[0] - x[0], k = "deltaY" in v ? v.deltaY : j[1] - x[1], R, M = v.target, D = Math.abs(C) > Math.abs(k) ? "h" : "v";
    if ("touches" in v && D === "h" && M.type === "range")
      return !1;
    var b = window.getSelection(), T = b && b.anchorNode, $ = T ? T === M || T.contains(M) : !1;
    if ($)
      return !1;
    var F = Mu(D, M);
    if (!F)
      return !0;
    if (F ? R = D : (R = D === "v" ? "h" : "v", F = Mu(D, M)), !F)
      return !1;
    if (!o.current && "changedTouches" in v && (C || k) && (o.current = R), !R)
      return !0;
    var B = o.current || R;
    return Iw(B, w, v, B === "h" ? C : k);
  }, []), c = f.useCallback(function(v) {
    var w = v;
    if (!(!Po.length || Po[Po.length - 1] !== s)) {
      var x = "deltaY" in w ? Au(w) : ys(w), j = t.current.filter(function(R) {
        return R.name === w.type && (R.target === w.target || w.target === R.shadowParent) && Lw(R.delta, x);
      })[0];
      if (j && j.should) {
        w.cancelable && w.preventDefault();
        return;
      }
      if (!j) {
        var C = (a.current.shards || []).map(Iu).filter(Boolean).filter(function(R) {
          return R.contains(w.target);
        }), k = C.length > 0 ? i(w, C[0]) : !a.current.noIsolation;
        k && w.cancelable && w.preventDefault();
      }
    }
  }, []), u = f.useCallback(function(v, w, x, j) {
    var C = { name: v, delta: w, target: x, should: j, shadowParent: _w(x) };
    t.current.push(C), setTimeout(function() {
      t.current = t.current.filter(function(k) {
        return k !== C;
      });
    }, 1);
  }, []), d = f.useCallback(function(v) {
    n.current = ys(v), o.current = void 0;
  }, []), p = f.useCallback(function(v) {
    u(v.type, Au(v), v.target, i(v, e.lockRef.current));
  }, []), h = f.useCallback(function(v) {
    u(v.type, ys(v), v.target, i(v, e.lockRef.current));
  }, []);
  f.useEffect(function() {
    return Po.push(s), e.setCallbacks({
      onScrollCapture: p,
      onWheelCapture: p,
      onTouchMoveCapture: h
    }), document.addEventListener("wheel", c, Ro), document.addEventListener("touchmove", c, Ro), document.addEventListener("touchstart", d, Ro), function() {
      Po = Po.filter(function(v) {
        return v !== s;
      }), document.removeEventListener("wheel", c, Ro), document.removeEventListener("touchmove", c, Ro), document.removeEventListener("touchstart", d, Ro);
    };
  }, []);
  var g = e.removeScrollBar, m = e.inert;
  return f.createElement(
    f.Fragment,
    null,
    m ? f.createElement(s, { styles: Dw(r) }) : null,
    g ? f.createElement(Ew, { noRelative: e.noRelative, gapMode: e.gapMode }) : null
  );
}
function _w(e) {
  for (var t = null; e !== null; )
    e instanceof ShadowRoot && (t = e.host, e = e.host), e = e.parentNode;
  return t;
}
const zw = pw(np, $w);
var ip = f.forwardRef(function(e, t) {
  return f.createElement(pa, Gt({}, e, { ref: t, sideCar: zw }));
});
ip.classNames = pa.classNames;
function lp({ keepMounted: e, keepMountedMode: t = "activity", opened: n, onClose: o, id: r, transitionProps: s, onExitTransitionEnd: a, onEnterTransitionEnd: i, trapFocus: c, closeOnEscape: u, returnFocus: d, closeOnClickOutside: p, withinPortal: h, portalProps: g, lockScroll: m, children: v, zIndex: w, shadow: x, padding: j, __vars: C, unstyled: k, removeScrollProps: R, __handledEscapeEvents: M, ...D }) {
  const { _id: b, titleMounted: T, bodyMounted: $, shouldLockScroll: F, setTitleMounted: B, setBodyMounted: z } = ow({
    id: r,
    transitionProps: s,
    opened: n,
    trapFocus: c,
    closeOnEscape: u,
    onClose: o,
    returnFocus: d,
    handledEscapeEvents: M
  }), { key: L, ...V } = R || {};
  return /* @__PURE__ */ l.jsx(Uo, {
    ...g,
    withinPortal: h,
    children: /* @__PURE__ */ l.jsx(tw, {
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
        getTitleId: () => `${b}-title`,
        getBodyId: () => `${b}-body`,
        titleMounted: T,
        bodyMounted: $,
        setTitleMounted: B,
        setBodyMounted: z,
        trapFocus: c,
        closeOnEscape: u,
        zIndex: w,
        unstyled: k
      },
      children: /* @__PURE__ */ l.jsx(ip, {
        enabled: F && m,
        ...V,
        children: /* @__PURE__ */ l.jsx(oe, {
          ...D,
          id: b,
          __vars: {
            ...C,
            "--mb-z-index": (w || Fn("modal")).toString(),
            "--mb-shadow": tf(x),
            "--mb-padding": Ir(j)
          },
          children: v
        })
      }, L)
    })
  });
}
lp.displayName = "@mantine/core/ModalBase";
function Fw() {
  const e = vn();
  return f.useEffect(() => (e.setBodyMounted(!0), () => e.setBodyMounted(!1)), []), e.getBodyId();
}
var Yo = {
  title: "m_615af6c9",
  header: "m_b5489c3c",
  inner: "m_60c222c7",
  content: "m_fd1ab0aa",
  close: "m_606cb269",
  body: "m_5df29311"
};
function cp({ className: e, ...t }) {
  const n = Fw(), o = vn();
  return /* @__PURE__ */ l.jsx(oe, {
    id: n,
    className: en({ [Yo.body]: !o.unstyled }, e),
    ...t
  });
}
cp.displayName = "@mantine/core/ModalBaseBody";
function up({ className: e, onClick: t, ...n }) {
  const o = vn();
  return /* @__PURE__ */ l.jsx(ta, {
    ...n,
    onClick: (r) => {
      o.onClose(), t?.(r);
    },
    className: en({ [Yo.close]: !o.unstyled }, e),
    unstyled: o.unstyled
  });
}
up.displayName = "@mantine/core/ModalBaseCloseButton";
function dp({ transitionProps: e, className: t, innerProps: n, onKeyDown: o, style: r, ref: s, ...a }) {
  const i = vn();
  return /* @__PURE__ */ l.jsx(Ko, {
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
      className: en({ [Yo.inner]: !i.unstyled }, n.className),
      children: /* @__PURE__ */ l.jsx(fa, {
        active: i.opened && i.trapFocus,
        innerRef: s,
        children: /* @__PURE__ */ l.jsx(Gn, {
          ...a,
          component: "section",
          role: "dialog",
          tabIndex: -1,
          "aria-modal": !0,
          "aria-describedby": i.bodyMounted ? i.getBodyId() : void 0,
          "aria-labelledby": i.titleMounted ? i.getTitleId() : void 0,
          style: [r, c],
          className: en({ [Yo.content]: !i.unstyled }, t),
          unstyled: i.unstyled,
          children: a.children
        })
      })
    })
  });
}
dp.displayName = "@mantine/core/ModalBaseContent";
function fp({ className: e, ...t }) {
  const n = vn();
  return /* @__PURE__ */ l.jsx(oe, {
    component: "header",
    className: en({ [Yo.header]: !n.unstyled }, e),
    ...t
  });
}
fp.displayName = "@mantine/core/ModalBaseHeader";
const Bw = {
  duration: 200,
  timingFunction: "ease",
  transition: "fade"
};
function Vw(e) {
  const t = vn();
  return {
    ...Bw,
    ...t.transitionProps,
    ...e
  };
}
function pp({ onClick: e, transitionProps: t, style: n, visible: o, ...r }) {
  const s = vn(), a = Vw(t);
  return /* @__PURE__ */ l.jsx(Ko, {
    mounted: o !== void 0 ? o : s.opened,
    ...a,
    transition: "fade",
    children: (i) => /* @__PURE__ */ l.jsx(Vd, {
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
pp.displayName = "@mantine/core/ModalBaseOverlay";
function Hw() {
  const e = vn();
  return f.useEffect(() => (e.setTitleMounted(!0), () => e.setTitleMounted(!1)), []), e.getTitleId();
}
function hp({ className: e, ...t }) {
  const n = Hw(), o = vn();
  return /* @__PURE__ */ l.jsx(oe, {
    component: "h2",
    className: en({ [Yo.title]: !o.unstyled }, e),
    id: n,
    ...t
  });
}
hp.displayName = "@mantine/core/ModalBaseTitle";
function Ww({ children: e }) {
  return /* @__PURE__ */ l.jsx(l.Fragment, { children: e });
}
const Uw = {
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
var mp = { root: "m_8bffd616" };
const Jn = nf((e) => {
  const t = ne("Flex", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, gap: c, rowGap: u, columnGap: d, align: p, justify: h, wrap: g, direction: m, attributes: v, ...w } = t, x = Te({
    name: "Flex",
    classes: mp,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: v,
    vars: i
  }), j = rr(), C = nv(), k = ov({
    styleProps: {
      gap: c,
      rowGap: u,
      columnGap: d,
      align: p,
      justify: h,
      wrap: g,
      direction: m
    },
    theme: j,
    data: Uw
  }), R = rv(), M = R && k.hasResponsiveStyles ? sv(k.styles, k.media) : C;
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [k.hasResponsiveStyles && /* @__PURE__ */ l.jsx(av, {
    selector: `.${M}`,
    styles: k.styles,
    media: k.media,
    deduplicate: R
  }), /* @__PURE__ */ l.jsx(oe, {
    ...x("root", {
      className: M,
      style: iv(k.inlineStyles)
    }),
    ...w
  })] });
});
Jn.classes = mp;
Jn.displayName = "@mantine/core/Flex";
function qw(e, t) {
  if (!t || !e) return !1;
  let n = t.parentNode;
  for (; n != null; ) {
    if (n === e) return !0;
    n = n.parentNode;
  }
  return !1;
}
function Kw({ target: e, parent: t, ref: n, displayAfterTransitionEnd: o, onTransitionStart: r, onTransitionEnd: s }) {
  const a = f.useRef(-1), i = f.useRef(e), [c, u] = f.useState(!1), [d, p] = f.useState(typeof o == "boolean" ? o : !1), h = () => {
    if (!e || !t || !n.current) return;
    const w = e.getBoundingClientRect(), x = t.getBoundingClientRect(), j = t.offsetWidth === 0 ? 1 : x.width / t.offsetWidth, C = t.offsetHeight === 0 ? 1 : x.height / t.offsetHeight, k = window.getComputedStyle(e), R = window.getComputedStyle(t), M = Rn(k.borderTopWidth) + Rn(R.borderTopWidth), D = Rn(k.borderLeftWidth) + Rn(R.borderLeftWidth), b = {
      top: (w.top - x.top) / C - M,
      left: (w.left - x.left) / j - D,
      width: w.width / j,
      height: w.height / C
    };
    n.current.style.transform = `translateY(${b.top}px) translateX(${b.left}px)`, n.current.style.width = `${b.width}px`, n.current.style.height = `${b.height}px`;
  }, g = () => {
    window.clearTimeout(a.current), n.current && (n.current.style.transitionDuration = "0ms"), h(), a.current = window.setTimeout(() => {
      n.current && (n.current.style.transitionDuration = "");
    }, 30);
  }, m = f.useRef(null), v = f.useRef(null);
  return f.useEffect(() => {
    if (c && i.current !== e && r && r(), i.current = e, h(), e)
      return m.current = new ResizeObserver(g), m.current.observe(e), t && (v.current = new ResizeObserver(g), v.current.observe(t)), () => {
        m.current?.disconnect(), v.current?.disconnect();
      };
  }, [t, e]), f.useEffect(() => {
    if (t) {
      const w = (x) => {
        qw(x.target, t) && (g(), p(!1));
      };
      return t.addEventListener("transitionend", w), () => {
        t.removeEventListener("transitionend", w);
      };
    }
  }, [t]), f.useEffect(() => {
    if (n.current && s) {
      const w = (x) => {
        x.propertyName === "transform" && s();
      };
      return n.current.addEventListener("transitionend", w), () => {
        n.current?.removeEventListener("transitionend", w);
      };
    }
  }, [s]), Tv(() => {
    pf() !== "test" && u(!0);
  }, 20, { autoInvoke: !0 }), Lv((w) => {
    w.forEach((x) => {
      x.type === "attributes" && x.attributeName === "dir" && g();
    });
  }, {
    attributes: !0,
    attributeFilter: ["dir"]
  }, () => document.documentElement), {
    initialized: c,
    hidden: d
  };
}
var gp = { root: "m_96b553a6" };
const vp = Oe((e, { transitionDuration: t }, { shouldReduceMotion: n }) => ({ root: { "--transition-duration": e.respectReducedMotion && n ? "0ms" : typeof t == "number" ? `${t}ms` : t || "150ms" } })), ha = ce((e) => {
  const t = ne("FloatingIndicator", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, target: c, parent: u, transitionDuration: d, mod: p, displayAfterTransitionEnd: h, onTransitionStart: g, onTransitionEnd: m, attributes: v, ref: w, ...x } = t, j = yl(), C = Te({
    name: "FloatingIndicator",
    classes: gp,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: v,
    vars: i,
    varsResolver: vp,
    stylesCtx: { shouldReduceMotion: j }
  }), k = f.useRef(null), { initialized: R, hidden: M } = Kw({
    target: c,
    parent: u,
    ref: k,
    displayAfterTransitionEnd: h,
    onTransitionStart: g,
    onTransitionEnd: m
  }), D = ze(w, k);
  return !c || !u ? null : /* @__PURE__ */ l.jsx(oe, {
    ref: D,
    mod: [{
      initialized: R,
      hidden: M
    }, p],
    ...C("root"),
    ...x
  });
});
ha.displayName = "@mantine/core/FloatingIndicator";
ha.classes = gp;
ha.varsResolver = vp;
const [Yw, _l] = sn("Accordion component was not found in the tree");
function zl({ style: e, size: t = 16, ...n }) {
  return /* @__PURE__ */ l.jsx("svg", {
    viewBox: "0 0 15 15",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    style: {
      ...e,
      width: Ie(t),
      height: Ie(t),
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
zl.displayName = "@mantine/core/AccordionChevron";
const [Xw, yp] = sn("Accordion.Item component was not found in the tree");
var Jr = {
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
const Fl = ce((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, chevron: a, icon: i, onClick: c, onKeyDown: u, children: d, disabled: p, mod: h, ...g } = ne("AccordionControl", null, e), { value: m } = yp(), v = _l(), w = v.isItemActive(m), x = typeof v.order == "number", j = `h${v.order}`, C = /* @__PURE__ */ l.jsxs(ao, {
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
        active: w,
        "chevron-position": v.chevronPosition,
        disabled: p
      },
      h
    ],
    onClick: (k) => {
      c?.(k), v.onChange(m);
    },
    type: "button",
    disabled: p,
    "aria-expanded": w,
    "aria-controls": v.getRegionId(m),
    id: v.getControlId(m),
    onKeyDown: rf({
      siblingSelector: "[data-accordion-control]",
      parentSelector: "[data-accordion]",
      activateOnFocus: !1,
      loop: v.loop,
      orientation: "vertical",
      onKeyDown: u
    }),
    ...g,
    children: [
      /* @__PURE__ */ l.jsx(oe, {
        component: "span",
        mod: {
          rotate: !v.disableChevronRotation && w,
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
        children: d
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
  return x ? /* @__PURE__ */ l.jsx(j, {
    ...v.getStyles("itemTitle", {
      classNames: t,
      styles: r
    }),
    children: C
  }) : C;
});
Fl.displayName = "@mantine/core/AccordionControl";
Fl.classes = Jr;
const Bl = ce((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, value: a, mod: i, ...c } = ne("AccordionItem", null, e), u = _l();
  return /* @__PURE__ */ l.jsx(Xw, {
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
Bl.displayName = "@mantine/core/AccordionItem";
Bl.classes = Jr;
const Vl = ce((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: a, keepMounted: i, keepMountedMode: c, ...u } = ne("AccordionPanel", null, e), { value: d } = yp(), p = _l();
  return /* @__PURE__ */ l.jsx(mf, {
    ...p.getStyles("panel", {
      className: n,
      classNames: t,
      style: o,
      styles: r
    }),
    expanded: p.isItemActive(d),
    transitionDuration: p.transitionDuration ?? 200,
    role: "region",
    id: p.getRegionId(d),
    "aria-labelledby": p.getControlId(d),
    keepMounted: i ?? p.keepMounted,
    keepMountedMode: c ?? p.keepMountedMode,
    ...u,
    children: /* @__PURE__ */ l.jsx("div", {
      ...p.getStyles("content", {
        classNames: t,
        styles: r
      }),
      children: a
    })
  });
});
Vl.displayName = "@mantine/core/AccordionPanel";
Vl.classes = Jr;
const Gw = {
  multiple: !1,
  loop: !0,
  disableChevronRotation: !1,
  disableCollapse: !1,
  chevronPosition: "right",
  variant: "default",
  chevronSize: "auto",
  chevronIconSize: 16,
  keepMountedMode: "activity"
}, bp = Oe((e, { transitionDuration: t, chevronSize: n, radius: o }) => ({ root: {
  "--accordion-transition-duration": t === void 0 ? void 0 : `${t}ms`,
  "--accordion-chevron-size": n === void 0 ? void 0 : Ie(n),
  "--accordion-radius": o === void 0 ? void 0 : mt(o)
} })), Ae = Vn((e) => {
  const t = ne("Accordion", Gw, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, children: c, multiple: u, value: d, defaultValue: p, onChange: h, id: g, loop: m, transitionDuration: v, disableChevronRotation: w, disableCollapse: x, chevronPosition: j, chevronSize: C, order: k, chevron: R, variant: M, radius: D, chevronIconSize: b, attributes: T, keepMounted: $, keepMountedMode: F, ...B } = t, z = jt(g), [L, V] = Qe({
    value: d,
    defaultValue: p,
    finalValue: u ? [] : null,
    onChange: h
  }), A = (O) => Array.isArray(L) ? L.includes(O) : O === L, E = (O) => {
    if (!Array.isArray(L) && x && O === L) return;
    const I = Array.isArray(L) ? L.includes(O) ? L.filter((_) => _ !== O) : [...L, O] : O === L ? null : O;
    V(I);
  }, N = Te({
    name: "Accordion",
    classes: Jr,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: T,
    vars: i,
    varsResolver: bp
  });
  return /* @__PURE__ */ l.jsx(Yw, {
    value: {
      isItemActive: A,
      onChange: E,
      getControlId: Ds(`${z}-control`, "Accordion.Item component was rendered with invalid value or without value"),
      getRegionId: Ds(`${z}-panel`, "Accordion.Item component was rendered with invalid value or without value"),
      chevron: R === null ? null : R || /* @__PURE__ */ l.jsx(zl, { size: b }),
      transitionDuration: v,
      disableChevronRotation: w,
      chevronPosition: j,
      order: k,
      loop: m,
      getStyles: N,
      variant: M,
      unstyled: a,
      keepMounted: $,
      keepMountedMode: F
    },
    children: /* @__PURE__ */ l.jsx(oe, {
      ...N("root"),
      id: z,
      ...B,
      variant: M,
      "data-accordion": !0,
      children: c
    })
  });
});
Ae.classes = Jr;
Ae.varsResolver = bp;
Ae.displayName = "@mantine/core/Accordion";
Ae.Item = Bl;
Ae.Panel = Vl;
Ae.Control = Fl;
Ae.Chevron = zl;
var wp = {
  root: "m_66836ed3",
  wrapper: "m_a5d60502",
  body: "m_667c2793",
  title: "m_6a03f287",
  label: "m_698f4f23",
  icon: "m_667f2a6a",
  message: "m_7fa78076",
  closeButton: "m_87f54839"
};
const xp = Oe((e, { radius: t, color: n, variant: o, autoContrast: r }) => {
  const s = e.variantColorResolver({
    color: n || e.primaryColor,
    theme: e,
    variant: o || "light",
    autoContrast: r
  });
  return { root: {
    "--alert-radius": t === void 0 ? void 0 : mt(t),
    "--alert-bg": n || o ? s.background : void 0,
    "--alert-color": s.color,
    "--alert-bd": n || o ? s.border : void 0
  } };
}), ma = ce((e) => {
  const t = ne("Alert", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, radius: c, color: u, title: d, children: p, id: h, icon: g, withCloseButton: m, onClose: v, closeButtonLabel: w, variant: x, autoContrast: j, role: C, attributes: k, ...R } = t, M = Te({
    name: "Alert",
    classes: wp,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: k,
    vars: i,
    varsResolver: xp
  }), D = jt(h), b = d && `${D}-title` || void 0, T = `${D}-body`;
  return /* @__PURE__ */ l.jsx(oe, {
    id: D,
    ...M("root", { variant: x }),
    variant: x,
    ...R,
    role: C || "alert",
    "aria-describedby": p ? T : void 0,
    "aria-labelledby": d ? b : void 0,
    children: /* @__PURE__ */ l.jsxs("div", {
      ...M("wrapper"),
      children: [
        g && /* @__PURE__ */ l.jsx("div", {
          ...M("icon"),
          children: g
        }),
        /* @__PURE__ */ l.jsxs("div", {
          ...M("body"),
          children: [d && /* @__PURE__ */ l.jsx("div", {
            ...M("title"),
            "data-with-close-button": m || void 0,
            children: /* @__PURE__ */ l.jsx("span", {
              id: b,
              ...M("label"),
              children: d
            })
          }), p && /* @__PURE__ */ l.jsx("div", {
            id: T,
            ...M("message"),
            "data-variant": x,
            children: p
          })]
        }),
        m && /* @__PURE__ */ l.jsx(ta, {
          ...M("closeButton"),
          onClick: v,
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
ma.classes = wp;
ma.varsResolver = xp;
ma.displayName = "@mantine/core/Alert";
function Sp(e) {
  return typeof e == "string" ? {
    value: e,
    label: e
  } : typeof e == "object" && "value" in e && !("label" in e) ? {
    value: e.value,
    label: `${e.value}`,
    disabled: e.disabled
  } : typeof e == "object" && "group" in e ? {
    group: e.group,
    items: e.items.map((t) => Sp(t))
  } : typeof e == "number" || typeof e == "bigint" || typeof e == "boolean" ? {
    value: e,
    label: `${e}`
  } : e;
}
function Cp(e) {
  return e ? e.map((t) => Sp(t)) : [];
}
function jp(e) {
  return e.reduce((t, n) => "group" in n ? {
    ...t,
    ...jp(n.items)
  } : (t[`${n.value}`] = n, t), {});
}
var dt = {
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
const Zw = { error: null }, kp = Oe((e, { size: t, color: n }) => ({ chevron: {
  "--combobox-chevron-size": Be(t, "combobox-chevron-size"),
  "--combobox-chevron-color": n ? Je(n, e) : void 0
} })), Qr = ce((e) => {
  const t = ne("ComboboxChevron", Zw, e), { size: n, error: o, style: r, className: s, classNames: a, styles: i, unstyled: c, vars: u, attributes: d, mod: p, ...h } = t, g = Te({
    name: "ComboboxChevron",
    classes: dt,
    props: t,
    style: r,
    className: s,
    classNames: a,
    styles: i,
    unstyled: c,
    vars: u,
    varsResolver: kp,
    attributes: d,
    rootSelector: "chevron"
  });
  return /* @__PURE__ */ l.jsx(oe, {
    component: "svg",
    ...h,
    ...g("chevron"),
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
Qr.classes = dt;
Qr.varsResolver = kp;
Qr.displayName = "@mantine/core/ComboboxChevron";
const [Jw, Et] = sn("Combobox component was not found in tree");
function Ep({ onMouseDown: e, onClick: t, onClear: n, ...o }) {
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
Ep.displayName = "@mantine/core/ComboboxClearButton";
const Hl = ce((e) => {
  const { classNames: t, styles: n, className: o, style: r, hidden: s, ...a } = ne("ComboboxDropdown", null, e), i = Et();
  return /* @__PURE__ */ l.jsx(Ue.Dropdown, {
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
Hl.classes = dt;
Hl.displayName = "@mantine/core/ComboboxDropdown";
const Qw = { refProp: "ref" }, Rp = ce((e) => {
  const { children: t, refProp: n, ref: o } = ne("ComboboxDropdownTarget", Qw, e);
  if (Et(), !Bd(t)) throw new Error("Combobox.DropdownTarget component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  return /* @__PURE__ */ l.jsx(Ue.Target, {
    ref: o,
    refProp: n,
    children: t
  });
});
Rp.displayName = "@mantine/core/ComboboxDropdownTarget";
const Wl = ce((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ne("ComboboxEmpty", null, e), i = Et();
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
Wl.classes = dt;
Wl.displayName = "@mantine/core/ComboboxEmpty";
function Ul({ onKeyDown: e, onClick: t, withKeyboardNavigation: n, withAriaAttributes: o, withExpandedAttribute: r, targetType: s, autoComplete: a }) {
  const i = Et(), [c, u] = f.useState(null), d = (g) => {
    if (e?.(g), !i.readOnly && n) {
      if (g.nativeEvent.isComposing) return;
      if (g.nativeEvent.code === "ArrowDown" && (g.preventDefault(), i.store.dropdownOpened ? u(i.store.selectNextOption()) : (i.store.openDropdown("keyboard"), u(i.store.selectActiveOption()), i.store.updateSelectedOptionIndex("selected", { scrollIntoView: !0 }))), g.nativeEvent.code === "ArrowUp" && (g.preventDefault(), i.store.dropdownOpened ? u(i.store.selectPreviousOption()) : (i.store.openDropdown("keyboard"), u(i.store.selectActiveOption()), i.store.updateSelectedOptionIndex("selected", { scrollIntoView: !0 }))), g.nativeEvent.code === "Enter" || g.nativeEvent.code === "NumpadEnter") {
        if (g.nativeEvent.keyCode === 229) return;
        const m = i.store.getSelectedOptionIndex();
        i.store.dropdownOpened && m !== -1 ? (g.preventDefault(), i.store.clickSelectedOption()) : s === "button" && (g.preventDefault(), i.store.openDropdown("keyboard"));
      }
      g.key === "Escape" && i.store.closeDropdown("keyboard"), g.nativeEvent.code === "Space" && s === "button" && (g.preventDefault(), i.store.toggleDropdown("keyboard"));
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
    onKeyDown: d,
    onClick: (g) => {
      s === "button" && g.currentTarget.focus(), t?.(g);
    }
  };
}
const ex = {
  refProp: "ref",
  targetType: "input",
  withKeyboardNavigation: !0,
  withAriaAttributes: !0,
  withExpandedAttribute: !1,
  autoComplete: "off"
}, Pp = ce((e) => {
  const { children: t, refProp: n, withKeyboardNavigation: o, withAriaAttributes: r, withExpandedAttribute: s, targetType: a, autoComplete: i, ref: c, ...u } = ne("ComboboxEventsTarget", ex, e), d = mo(t);
  if (!d) throw new Error("Combobox.EventsTarget component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const p = Et(), h = Ul({
    targetType: a,
    withAriaAttributes: r,
    withKeyboardNavigation: o,
    withExpandedAttribute: s,
    onKeyDown: d.props.onKeyDown,
    onClick: d.props.onClick,
    autoComplete: i
  });
  return f.cloneElement(d, {
    ...h,
    ...u,
    [n]: ze(c, p.store.targetRef, oa(d))
  });
});
Pp.displayName = "@mantine/core/ComboboxEventsTarget";
const ql = ce((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ne("ComboboxFooter", null, e), i = Et();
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
ql.classes = dt;
ql.displayName = "@mantine/core/ComboboxFooter";
const Kl = ce((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: a, label: i, id: c, ...u } = ne("ComboboxGroup", null, e), d = Et(), p = jt(c), h = i != null && i !== !1 && i !== "";
  return /* @__PURE__ */ l.jsxs(oe, {
    role: "group",
    "aria-labelledby": h ? p : void 0,
    ...d.getStyles("group", {
      className: n,
      classNames: t,
      style: o,
      styles: r
    }),
    ...u,
    children: [h && /* @__PURE__ */ l.jsx("div", {
      id: p,
      ...d.getStyles("groupLabel", {
        classNames: t,
        styles: r
      }),
      children: i
    }), a]
  });
});
Kl.classes = dt;
Kl.displayName = "@mantine/core/ComboboxGroup";
const Yl = ce((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ne("ComboboxHeader", null, e), i = Et();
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
Yl.classes = dt;
Yl.displayName = "@mantine/core/ComboboxHeader";
function Np({ value: e, valuesDivider: t = ",", ...n }) {
  return /* @__PURE__ */ l.jsx("input", {
    type: "hidden",
    value: Array.isArray(e) ? e.join(t) : e ? `${e}` : "",
    ...n
  });
}
Np.displayName = "@mantine/core/ComboboxHiddenInput";
const Xl = ce((e) => {
  const t = ne("ComboboxOption", null, e), { classNames: n, className: o, style: r, styles: s, vars: a, onClick: i, id: c, active: u, onMouseDown: d, onMouseOver: p, disabled: h, selected: g, mod: m, ...v } = t, w = Et(), x = f.useId(), j = c || x;
  return /* @__PURE__ */ l.jsx(oe, {
    ...w.getStyles("option", {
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
        "combobox-disabled": h,
        "combobox-selected": g
      },
      m
    ],
    role: "option",
    onClick: (C) => {
      h ? C.preventDefault() : (w.onOptionSubmit?.(t.value, t), i?.(C));
    },
    onMouseDown: (C) => {
      C.preventDefault(), d?.(C);
    },
    onMouseOver: (C) => {
      w.resetSelectionOnOptionHover && w.store.resetSelectedOption(), p?.(C);
    }
  });
});
Xl.classes = dt;
Xl.displayName = "@mantine/core/ComboboxOption";
const Gl = ce((e) => {
  const { classNames: t, className: n, style: o, styles: r, id: s, onMouseDown: a, labelledBy: i, ...c } = ne("ComboboxOptions", null, e), u = Et(), d = jt(s);
  return f.useEffect(() => {
    u.store.setListId(d);
  }, [d]), /* @__PURE__ */ l.jsx(oe, {
    ...u.getStyles("options", {
      className: n,
      style: o,
      classNames: t,
      styles: r
    }),
    ...c,
    id: d,
    role: "listbox",
    "aria-labelledby": i,
    onMouseDown: (p) => {
      p.preventDefault(), a?.(p);
    }
  });
});
Gl.classes = dt;
Gl.displayName = "@mantine/core/ComboboxOptions";
const tx = {
  withAriaAttributes: !0,
  withKeyboardNavigation: !0
}, Zl = ce((e) => {
  const { classNames: t, styles: n, unstyled: o, vars: r, withAriaAttributes: s, onKeyDown: a, onClick: i, withKeyboardNavigation: c, size: u, ref: d, ...p } = ne("ComboboxSearch", tx, e), h = Et(), g = h.getStyles("search"), m = Ul({
    targetType: "input",
    withAriaAttributes: s,
    withKeyboardNavigation: c,
    withExpandedAttribute: !1,
    onKeyDown: a,
    onClick: i,
    autoComplete: "off"
  });
  return /* @__PURE__ */ l.jsx(At, {
    ref: ze(d, h.store.searchRef),
    classNames: [{ input: g.className }, t],
    styles: [{ input: g.style }, n],
    size: u || h.size,
    ...m,
    ...p,
    __staticSelector: "Combobox"
  });
});
Zl.classes = dt;
Zl.displayName = "@mantine/core/ComboboxSearch";
const nx = {
  refProp: "ref",
  targetType: "input",
  withKeyboardNavigation: !0,
  withAriaAttributes: !0,
  withExpandedAttribute: !1,
  autoComplete: "off"
}, Tp = ce((e) => {
  const { children: t, refProp: n, withKeyboardNavigation: o, withAriaAttributes: r, withExpandedAttribute: s, targetType: a, autoComplete: i, ref: c, ...u } = ne("ComboboxTarget", nx, e), d = mo(t);
  if (!d) throw new Error("Combobox.Target component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const p = Et(), h = Ul({
    targetType: a,
    withAriaAttributes: r,
    withKeyboardNavigation: o,
    withExpandedAttribute: s,
    onKeyDown: d.props.onKeyDown,
    onClick: d.props.onClick,
    autoComplete: i
  }), g = f.cloneElement(d, {
    ...h,
    ...u
  });
  return /* @__PURE__ */ l.jsx(Ue.Target, {
    refProp: n,
    ref: ze(c, p.store.targetRef),
    children: g
  });
});
Tp.displayName = "@mantine/core/ComboboxTarget";
function ox(e, t, n) {
  for (let o = e - 1; o >= 0; o -= 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  if (n) {
    for (let o = t.length - 1; o > -1; o -= 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  }
  return e;
}
function rx(e, t, n) {
  for (let o = e + 1; o < t.length; o += 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  if (n) {
    for (let o = 0; o < t.length; o += 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  }
  return e;
}
function sx(e) {
  for (let t = 0; t < e.length; t += 1) if (!e[t].hasAttribute("data-combobox-disabled")) return t;
  return -1;
}
function Jl({ defaultOpened: e, opened: t, onOpenedChange: n, onDropdownClose: o, onDropdownOpen: r, loop: s = !0, scrollBehavior: a = "instant" } = {}) {
  const [i, c] = Qe({
    value: t,
    defaultValue: e,
    finalValue: !1,
    onChange: n
  }), u = f.useRef(null), d = f.useRef(-1), p = f.useRef(null), h = f.useRef(null), g = f.useRef(-1), m = f.useRef(-1), v = f.useRef(-1), w = f.useCallback((A = "unknown") => {
    i || (c(!0), r?.(A));
  }, [
    c,
    r,
    i
  ]), x = f.useCallback((A = "unknown") => {
    i && (c(!1), o?.(A));
  }, [
    c,
    o,
    i
  ]), j = f.useCallback((A = "unknown") => {
    i ? x(A) : w(A);
  }, [
    x,
    w,
    i
  ]), C = f.useCallback(() => {
    const A = Yt(h.current);
    Ss(`#${u.current} [data-combobox-selected]`, A)?.removeAttribute("data-combobox-selected");
  }, []), k = f.useCallback((A) => {
    const E = Yt(h.current), N = Ss(`#${u.current}`, E), O = N ? an("[data-combobox-option]", N) : null;
    if (!O) return null;
    const I = A >= O.length ? 0 : A < 0 ? O.length - 1 : A;
    return d.current = I, O?.[I] && !O[I].hasAttribute("data-combobox-disabled") ? (C(), O[I].setAttribute("data-combobox-selected", "true"), O[I].scrollIntoView({
      block: "nearest",
      behavior: a
    }), O[I].id) : null;
  }, [a, C]), R = f.useCallback(() => {
    const A = Yt(h.current), E = Ss(`#${u.current} [data-combobox-active]`, A);
    if (E) {
      const N = an(`#${u.current} [data-combobox-option]`, A).findIndex((O) => O === E);
      return k(N);
    }
    return k(0);
  }, [k]), M = f.useCallback(() => {
    const A = Yt(h.current), E = an(`#${u.current} [data-combobox-option]`, A);
    return k(rx(d.current, E, s));
  }, [k, s]), D = f.useCallback(() => {
    const A = Yt(h.current), E = an(`#${u.current} [data-combobox-option]`, A);
    return k(ox(d.current, E, s));
  }, [k, s]), b = f.useCallback(() => {
    const A = Yt(h.current), E = an(`#${u.current} [data-combobox-option]`, A);
    return k(sx(E));
  }, [k]), T = f.useCallback((A = "selected", E) => {
    if (typeof A == "number") {
      d.current = A;
      const N = Yt(h.current), O = an(`#${u.current} [data-combobox-option]`, N);
      E?.scrollIntoView && O[A]?.scrollIntoView({
        block: "nearest",
        behavior: a
      });
      return;
    }
    v.current = window.setTimeout(() => {
      const N = Yt(h.current), O = an(`#${u.current} [data-combobox-option]`, N), I = O.findIndex((_) => _.hasAttribute(`data-combobox-${A}`));
      d.current = I, E?.scrollIntoView && O[I]?.scrollIntoView({
        block: "nearest",
        behavior: a
      });
    }, 0);
  }, []), $ = f.useCallback(() => {
    d.current = -1, C();
  }, [C]), F = f.useCallback(() => {
    const A = Yt(h.current);
    an(`#${u.current} [data-combobox-option]`, A)?.[d.current]?.click();
  }, []), B = f.useCallback((A) => {
    u.current = A;
  }, []), z = f.useCallback(() => {
    g.current = window.setTimeout(() => p.current?.focus(), 0);
  }, []), L = f.useCallback(() => {
    m.current = window.setTimeout(() => h.current?.focus(), 0);
  }, []), V = f.useCallback(() => d.current, []);
  return f.useEffect(() => () => {
    window.clearTimeout(g.current), window.clearTimeout(m.current), window.clearTimeout(v.current);
  }, []), {
    dropdownOpened: i,
    openDropdown: w,
    closeDropdown: x,
    toggleDropdown: j,
    selectedOptionIndex: d.current,
    getSelectedOptionIndex: V,
    selectOption: k,
    selectFirstOption: b,
    selectActiveOption: R,
    selectNextOption: M,
    selectPreviousOption: D,
    resetSelectedOption: $,
    updateSelectedOptionIndex: T,
    listId: u.current,
    setListId: B,
    clickSelectedOption: F,
    searchRef: p,
    focusSearchInput: z,
    targetRef: h,
    focusTarget: L
  };
}
const ax = {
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
}, Mp = Oe((e, { size: t, dropdownPadding: n }) => ({
  options: {
    "--combobox-option-fz": Ls(t),
    "--combobox-option-padding": Be(t, "combobox-option-padding")
  },
  dropdown: {
    "--combobox-padding": n === void 0 ? void 0 : Ie(n),
    "--combobox-option-fz": Ls(t),
    "--combobox-option-padding": Be(t, "combobox-option-padding")
  }
})), Ee = (e) => {
  const t = ne("Combobox", ax, e), { classNames: n, styles: o, unstyled: r, children: s, store: a, vars: i, onOptionSubmit: c, onClose: u, size: d, dropdownPadding: p, resetSelectionOnOptionHover: h, __staticSelector: g, readOnly: m, attributes: v, floatingHeight: w, middlewares: x, ...j } = t, C = w === "viewport" ? {
    ...x,
    flip: !1,
    size: {
      ...typeof x?.size == "object" ? x.size : {},
      padding: typeof x?.size == "object" && x.size.padding !== void 0 ? x.size.padding : 10,
      apply: ({ availableHeight: b, availableWidth: T, elements: $, ...F }) => {
        $.floating.style.setProperty("--combobox-floating-max-height", `${b}px`);
        const B = x?.size;
        typeof B == "object" && B.apply ? B.apply({
          availableHeight: b,
          availableWidth: T,
          elements: $,
          ...F
        }) : B && Object.assign($.floating.style, {
          maxWidth: `${T}px`,
          maxHeight: `${b}px`
        });
      }
    }
  } : x, k = Jl(), R = a || k, M = Te({
    name: g || "Combobox",
    classes: dt,
    props: t,
    classNames: n,
    styles: o,
    unstyled: r,
    attributes: v,
    vars: i,
    varsResolver: Mp
  }), D = () => {
    u?.(), R.closeDropdown();
  };
  return /* @__PURE__ */ l.jsx(Jw, {
    value: {
      getStyles: M,
      store: R,
      onOptionSubmit: c,
      size: d,
      resetSelectionOnOptionHover: h,
      readOnly: m,
      floatingHeight: w
    },
    children: /* @__PURE__ */ l.jsx(Ue, {
      opened: R.dropdownOpened,
      ...j,
      middlewares: C,
      onChange: (b) => !b && D(),
      withRoles: !1,
      unstyled: r,
      children: s
    })
  });
}, ix = (e) => e;
Ee.extend = ix;
Ee.classes = dt;
Ee.varsResolver = Mp;
Ee.displayName = "@mantine/core/Combobox";
Ee.Target = Tp;
Ee.Dropdown = Hl;
Ee.Options = Gl;
Ee.Option = Xl;
Ee.Search = Zl;
Ee.Empty = Wl;
Ee.Chevron = Qr;
Ee.Footer = ql;
Ee.Header = Yl;
Ee.EventsTarget = Pp;
Ee.DropdownTarget = Rp;
Ee.Group = Kl;
Ee.ClearButton = Ep;
Ee.HiddenInput = Np;
function Ap({ children: e, role: t }) {
  const n = f.use(dv);
  return n ? /* @__PURE__ */ l.jsx("div", {
    role: t,
    "aria-labelledby": n.labelId,
    "aria-describedby": n.describedBy,
    children: e
  }) : /* @__PURE__ */ l.jsx(l.Fragment, { children: e });
}
const Ql = f.createContext(null), lx = { hiddenInputValuesSeparator: "," }, ec = Vn(((e) => {
  const { value: t, defaultValue: n, onChange: o, size: r, wrapperProps: s, children: a, readOnly: i, name: c, hiddenInputValuesSeparator: u, hiddenInputProps: d, maxSelectedValues: p, disabled: h, ...g } = ne("CheckboxGroup", lx, e), [m, v] = Qe({
    value: t,
    defaultValue: n,
    finalValue: [],
    onChange: o
  }), w = (C) => {
    const k = typeof C == "string" ? C : C.currentTarget.value;
    if (i) return;
    const R = m.includes(k);
    !R && p && m.length >= p || v(R ? m.filter((M) => M !== k) : [...m, k]);
  }, x = (C) => {
    if (h) return !0;
    if (!p) return !1;
    const k = m.includes(C), R = m.length >= p;
    return !k && R;
  }, j = m.join(u);
  return /* @__PURE__ */ l.jsx(Ql, {
    value: {
      value: m,
      onChange: w,
      size: r,
      isDisabled: x
    },
    children: /* @__PURE__ */ l.jsxs(At.Wrapper, {
      size: r,
      ...s,
      ...g,
      labelElement: "div",
      __staticSelector: "CheckboxGroup",
      children: [/* @__PURE__ */ l.jsx(Ap, {
        role: "group",
        children: a
      }), /* @__PURE__ */ l.jsx("input", {
        type: "hidden",
        name: c,
        value: j,
        ...d
      })]
    })
  });
}));
ec.classes = At.Wrapper.classes;
ec.displayName = "@mantine/core/CheckboxGroup";
var Ip = { card: "m_26775b0a" };
const Lp = f.createContext(null), cx = { withBorder: !0 }, Dp = Oe((e, { radius: t }) => ({ card: { "--card-radius": mt(t) } })), ga = ce((e) => {
  const t = ne("CheckboxCard", cx, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, checked: c, mod: u, withBorder: d, value: p, onClick: h, defaultChecked: g, onChange: m, indeterminate: v, attributes: w, ...x } = t, j = Te({
    name: "CheckboxCard",
    classes: Ip,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: w,
    vars: i,
    varsResolver: Dp,
    rootSelector: "card"
  }), C = f.use(Ql), k = typeof c == "boolean" ? c : C ? C.value.includes(p || "") : void 0, [R, M] = Qe({
    value: k,
    defaultValue: g,
    finalValue: !1,
    onChange: m
  });
  return /* @__PURE__ */ l.jsx(Lp, {
    value: {
      checked: R,
      indeterminate: v
    },
    children: /* @__PURE__ */ l.jsx(ao, {
      mod: [{
        "with-border": d,
        checked: R,
        indeterminate: v
      }, u],
      ...j("card"),
      ...x,
      role: "checkbox",
      "aria-checked": v ? "mixed" : R,
      onClick: (D) => {
        h?.(D), C?.onChange(p || ""), M(!R);
      }
    })
  });
});
ga.displayName = "@mantine/core/CheckboxCard";
ga.classes = Ip;
ga.varsResolver = Dp;
function tc({ size: e, style: t, ...n }) {
  const o = e !== void 0 ? {
    width: Ie(e),
    height: Ie(e),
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
function Op({ indeterminate: e, ...t }) {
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
  }) : /* @__PURE__ */ l.jsx(tc, { ...t });
}
var $p = {
  indicator: "m_5e5256ee",
  icon: "m_1b1c543a",
  "indicator--outline": "m_76e20374"
};
const ux = {
  icon: Op,
  variant: "filled",
  radius: "sm"
}, _p = Oe((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = ea({
    color: n || e.primaryColor,
    theme: e
  }), c = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { indicator: {
    "--checkbox-size": Be(o, "checkbox-size"),
    "--checkbox-radius": t === void 0 ? void 0 : mt(t),
    "--checkbox-color": s === "outline" ? c : Je(n, e),
    "--checkbox-icon-color": r ? Je(r, e) : Zr(a, e) ? sr({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), va = ce((e) => {
  const t = ne("CheckboxIndicator", ux, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, icon: c, indeterminate: u, radius: d, color: p, iconColor: h, autoContrast: g, checked: m, mod: v, variant: w, disabled: x, attributes: j, ...C } = t, k = Te({
    name: "CheckboxIndicator",
    classes: $p,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: j,
    vars: i,
    varsResolver: _p,
    rootSelector: "indicator"
  }), R = f.use(Lp), M = typeof u == "boolean" ? u : R?.indeterminate, D = typeof m == "boolean" || typeof u == "boolean" ? m || u : R?.checked || R?.indeterminate || !1;
  return /* @__PURE__ */ l.jsx(oe, {
    ...k("indicator", { variant: w }),
    variant: w,
    mod: [{
      checked: D,
      disabled: x
    }, v],
    ...C,
    children: /* @__PURE__ */ l.jsx(c, {
      indeterminate: M,
      ...k("icon")
    })
  });
});
va.displayName = "@mantine/core/CheckboxIndicator";
va.classes = $p;
va.varsResolver = _p;
var zp = {
  root: "m_5f75b09e",
  body: "m_5f6e695e",
  labelWrapper: "m_d3ea56bb",
  label: "m_8ee546b8",
  description: "m_328f68c0",
  error: "m_8e8a99cc"
};
const dx = zp;
function nc({ __staticSelector: e, __stylesApiProps: t, className: n, classNames: o, styles: r, unstyled: s, children: a, label: i, description: c, id: u, disabled: d, error: p, size: h, labelPosition: g = "left", bodyElement: m = "div", labelElement: v = "label", variant: w, style: x, vars: j, mod: C, attributes: k, ...R }) {
  const M = Te({
    name: e,
    props: t,
    className: n,
    style: x,
    classes: zp,
    classNames: o,
    styles: r,
    unstyled: s,
    attributes: k
  }), D = c ? `${u}-description` : void 0, b = p && typeof p != "boolean" ? `${u}-error` : void 0;
  return /* @__PURE__ */ l.jsx(oe, {
    ...M("root"),
    __vars: {
      "--label-fz": Ls(h),
      "--label-lh": Be(h, "label-lh")
    },
    mod: [{ "label-position": g }, C],
    variant: w,
    size: h,
    ...R,
    children: /* @__PURE__ */ l.jsxs(oe, {
      component: m,
      htmlFor: m === "label" ? u : void 0,
      ...M("body"),
      children: [a, /* @__PURE__ */ l.jsxs("div", {
        ...M("labelWrapper"),
        "data-disabled": d || void 0,
        children: [
          i && /* @__PURE__ */ l.jsx(oe, {
            component: v,
            htmlFor: v === "label" ? u : void 0,
            ...M("label"),
            "data-disabled": d || void 0,
            children: i
          }),
          c && /* @__PURE__ */ l.jsx(At.Description, {
            id: D,
            size: h,
            __inheritStyles: !1,
            ...M("description"),
            children: c
          }),
          p && typeof p != "boolean" && /* @__PURE__ */ l.jsx(At.Error, {
            id: b,
            size: h,
            __inheritStyles: !1,
            ...M("error"),
            children: p
          })
        ]
      })]
    })
  });
}
nc.displayName = "@mantine/core/InlineInput";
var Fp = {
  root: "m_bf2d988c",
  inner: "m_26062bec",
  input: "m_26063560",
  icon: "m_bf295423",
  "input--outline": "m_215c4542"
};
const fx = {
  labelPosition: "right",
  icon: Op,
  withErrorStyles: !0,
  variant: "filled",
  radius: "sm"
}, Bp = Oe((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = ea({
    color: n || e.primaryColor,
    theme: e
  }), c = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { root: {
    "--checkbox-size": Be(o, "checkbox-size"),
    "--checkbox-radius": t === void 0 ? void 0 : mt(t),
    "--checkbox-color": s === "outline" ? c : Je(n, e),
    "--checkbox-icon-color": r ? Je(r, e) : Zr(a, e) ? sr({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), on = ce((e) => {
  const t = ne("Checkbox", fx, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, color: c, label: u, id: d, size: p, radius: h, wrapperProps: g, checked: m, labelPosition: v, description: w, error: x, disabled: j, variant: C, indeterminate: k, icon: R, rootRef: M, iconColor: D, onChange: b, autoContrast: T, mod: $, attributes: F, readOnly: B, onClick: z, withErrorStyles: L, ref: V, ...A } = t, E = f.useRef(null), N = f.use(Ql), O = p || N?.size, I = Te({
    name: "Checkbox",
    props: t,
    classes: Fp,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: F,
    vars: i,
    varsResolver: Bp
  }), { styleProps: _, rest: H } = of(A), W = jt(d), X = [
    w ? `${W}-description` : void 0,
    x && typeof x != "boolean" ? `${W}-error` : void 0,
    H["aria-describedby"]
  ].filter(Boolean).join(" ") || void 0, ee = {
    checked: N?.value.includes(H.value) ?? m,
    onChange: (J) => {
      B || (N?.onChange(J), b?.(J));
    }
  }, re = N?.isDisabled?.(H.value) ?? !1, Q = j || re;
  return f.useEffect(() => {
    E.current && (E.current.indeterminate = k || !1, k ? E.current.setAttribute("data-indeterminate", "true") : E.current.removeAttribute("data-indeterminate"));
  }, [k]), /* @__PURE__ */ l.jsx(nc, {
    ...I("root"),
    __staticSelector: "Checkbox",
    __stylesApiProps: t,
    id: W,
    size: O,
    labelPosition: v,
    label: u,
    description: w,
    error: x,
    disabled: Q,
    classNames: n,
    styles: s,
    unstyled: a,
    "data-checked": ee.checked || m || void 0,
    variant: C,
    ref: M,
    mod: $,
    attributes: F,
    inert: H.inert,
    ..._,
    ...g,
    children: /* @__PURE__ */ l.jsxs(oe, {
      ...I("inner"),
      mod: { labelPosition: v },
      children: [/* @__PURE__ */ l.jsx(oe, {
        component: "input",
        id: W,
        ref: ze(E, V),
        mod: {
          error: !!x,
          "with-error-styles": L
        },
        ...I("input", {
          focusable: !0,
          variant: C
        }),
        ...H,
        ...ee,
        "aria-describedby": X,
        disabled: Q,
        inert: H.inert,
        type: "checkbox",
        onClick: (J) => {
          B && ee.checked === void 0 && J.preventDefault(), z?.(J);
        }
      }), /* @__PURE__ */ l.jsx(R, {
        indeterminate: k,
        ...I("icon")
      })]
    })
  });
});
on.classes = {
  ...Fp,
  ...dx
};
on.varsResolver = Bp;
on.displayName = "@mantine/core/Checkbox";
on.Group = ec;
on.Indicator = va;
on.Card = ga;
function Or(e) {
  return "group" in e;
}
function Vp({ options: e, search: t, limit: n }) {
  const o = t.trim().toLowerCase(), r = [];
  for (let s = 0; s < e.length; s += 1) {
    const a = e[s];
    if (r.length === n) return r;
    Or(a) && r.push({
      group: a.group,
      items: Vp({
        options: a.items,
        search: t,
        limit: n - r.length
      })
    }), Or(a) || a.label.toLowerCase().includes(o) && r.push(a);
  }
  return r;
}
function px(e) {
  if (e.length === 0) return !0;
  for (const t of e)
    if (!("group" in t) || t.items.length > 0) return !1;
  return !0;
}
function Hp(e, t = /* @__PURE__ */ new Set()) {
  if (Array.isArray(e))
    for (const n of e) if (Or(n)) Hp(n.items, t);
    else {
      if (typeof n.value > "u") throw new Error("[@mantine/core] Each option must have value property");
      if (t.has(n.value)) throw new Error(`[@mantine/core] Duplicate options are not supported. Option with value "${n.value}" was provided more than once`);
      t.add(n.value);
    }
}
function hx(e, t) {
  return Array.isArray(e) ? e.includes(t) : e === t;
}
function Wp({ data: e, withCheckIcon: t, withAlignedLabels: n, value: o, checkIconPosition: r, unstyled: s, renderOption: a }) {
  if (!Or(e)) {
    const c = hx(o, e.value), u = t && (c ? /* @__PURE__ */ l.jsx(tc, { className: dt.optionsDropdownCheckIcon }) : n ? /* @__PURE__ */ l.jsx("div", { className: dt.optionsDropdownCheckPlaceholder }) : null), d = /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      r === "left" && u,
      /* @__PURE__ */ l.jsx("span", { children: e.label }),
      r === "right" && u
    ] });
    return /* @__PURE__ */ l.jsx(Ee.Option, {
      value: e.value,
      disabled: e.disabled,
      className: en({ [dt.optionsDropdownOption]: !s }),
      "data-reverse": r === "right" || void 0,
      "data-checked": c || void 0,
      "aria-selected": c,
      active: c,
      children: typeof a == "function" ? a({
        option: e,
        checked: c
      }) : d
    });
  }
  const i = e.items.map((c) => /* @__PURE__ */ l.jsx(Wp, {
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
function mx({ data: e, hidden: t, hiddenWhenEmpty: n, filter: o, search: r, limit: s, maxDropdownHeight: a, floatingHeight: i, withScrollArea: c = !0, filterOptions: u = !0, withCheckIcon: d = !1, withAlignedLabels: p = !1, value: h, checkIconPosition: g, nothingFoundMessage: m, unstyled: v, labelId: w, renderOption: x, scrollAreaProps: j, "aria-label": C }) {
  const k = Et();
  Hp(e);
  const R = typeof r == "string" ? (o || Vp)({
    options: e,
    search: u ? r : "",
    limit: s ?? 1 / 0
  }) : e, M = px(R), D = R.map((b, T) => /* @__PURE__ */ l.jsx(Wp, {
    data: b,
    withCheckIcon: d,
    withAlignedLabels: p,
    value: h,
    checkIconPosition: g,
    unstyled: v,
    renderOption: x
  }, Or(b) ? `group-${typeof b.group == "string" ? b.group : T}` : `${b.value}`));
  return /* @__PURE__ */ l.jsx(Ee.Dropdown, {
    hidden: t || n && M,
    "data-composed": !0,
    children: /* @__PURE__ */ l.jsxs(Ee.Options, {
      labelledBy: w,
      "aria-label": C,
      children: [c ? /* @__PURE__ */ l.jsx(Hn.Autosize, {
        mah: (i ?? k.floatingHeight) === "viewport" ? "var(--combobox-floating-options-max-height)" : a ?? 220,
        type: "scroll",
        scrollbarSize: "var(--combobox-padding)",
        offsetScrollbars: "y",
        ...j,
        children: D
      }) : D, M && m && /* @__PURE__ */ l.jsx(Ee.Empty, { children: m })]
    })
  });
}
function gx(e) {
  const t = e.currentTarget;
  return Yt(t).activeElement !== t;
}
var Up = {
  root: "m_de3d2490",
  colorOverlay: "m_862f3d1b",
  shadowOverlay: "m_98ae7f22",
  alphaOverlay: "m_95709ac0",
  childrenOverlay: "m_93e74e3"
};
const Lu = { withShadow: !0 }, qp = Oe((e, { radius: t, size: n }) => ({ root: {
  "--cs-radius": t === void 0 ? void 0 : mt(t),
  "--cs-size": Ie(n)
} })), lr = nf((e) => {
  const t = ne("ColorSwatch", Lu, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, color: c, radius: u, withShadow: d, children: p, attributes: h, ...g } = ne("ColorSwatch", Lu, t), m = Te({
    name: "ColorSwatch",
    props: t,
    classes: Up,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: h,
    vars: i,
    varsResolver: qp
  });
  return /* @__PURE__ */ l.jsxs(oe, {
    ...m("root", { focusable: !0 }),
    ...g,
    children: [
      /* @__PURE__ */ l.jsx("span", { ...m("alphaOverlay") }),
      d && /* @__PURE__ */ l.jsx("span", { ...m("shadowOverlay") }),
      /* @__PURE__ */ l.jsx("span", { ...m("colorOverlay", { style: { backgroundColor: c } }) }),
      /* @__PURE__ */ l.jsx("span", {
        ...m("childrenOverlay"),
        children: p
      })
    ]
  });
});
lr.classes = Up;
lr.varsResolver = qp;
lr.displayName = "@mantine/core/ColorSwatch";
function Nt(e, t = 0, n = 10 ** t) {
  return Math.round(n * e) / n;
}
function vx({ h: e, s: t, l: n, a: o }) {
  const r = t * ((n < 50 ? n : 100 - n) / 100);
  return {
    h: e,
    s: r > 0 ? 2 * r / (n + r) * 100 : 0,
    v: n + r,
    a: o
  };
}
const yx = {
  grad: 360 / 400,
  turn: 360,
  rad: 360 / (Math.PI * 2)
};
function bx(e, t = "deg") {
  return Number(e) * (yx[t] || 1);
}
const wx = /hsla?\(?\s*(-?\d*\.?\d+)(deg|rad|grad|turn)?[,\s]+(-?\d*\.?\d+)%?[,\s]+(-?\d*\.?\d+)%?,?\s*[/\s]*(-?\d*\.?\d+)?(%)?\s*\)?/i;
function Du(e) {
  const t = wx.exec(e);
  return t ? vx({
    h: bx(t[1], t[2]),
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
function Bi({ r: e, g: t, b: n, a: o }) {
  const r = Math.max(e, t, n), s = r - Math.min(e, t, n), a = s ? r === e ? (t - n) / s : r === t ? 2 + (n - e) / s : 4 + (e - t) / s : 0;
  return {
    h: Nt(60 * (a < 0 ? a + 6 : a), 3),
    s: Nt(r ? s / r * 100 : 0, 3),
    v: Nt(r / 255 * 100, 3),
    a: o
  };
}
function Vi(e) {
  const t = e[0] === "#" ? e.slice(1) : e;
  return t.length === 3 ? Bi({
    r: parseInt(t[0] + t[0], 16),
    g: parseInt(t[1] + t[1], 16),
    b: parseInt(t[2] + t[2], 16),
    a: 1
  }) : Bi({
    r: parseInt(t.slice(0, 2), 16),
    g: parseInt(t.slice(2, 4), 16),
    b: parseInt(t.slice(4, 6), 16),
    a: 1
  });
}
function xx(e) {
  const t = e[0] === "#" ? e.slice(1) : e, n = (s) => Nt(parseInt(s, 16) / 255, 3);
  if (t.length === 4) {
    const s = t.slice(0, 3), a = n(t[3] + t[3]);
    return {
      ...Vi(s),
      a
    };
  }
  const o = t.slice(0, 6), r = n(t.slice(6, 8));
  return {
    ...Vi(o),
    a: r
  };
}
const Sx = /rgba?\(?\s*(-?\d*\.?\d+)(%)?[,\s]+(-?\d*\.?\d+)(%)?[,\s]+(-?\d*\.?\d+)(%)?,?\s*[/\s]*(-?\d*\.?\d+)?(%)?\s*\)?/i;
function Ou(e) {
  const t = Sx.exec(e);
  return t ? Bi({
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
const Kp = {
  hex: /^#?([0-9A-F]{3}){1,2}$/i,
  hexa: /^#?([0-9A-F]{4}){1,2}$/i,
  rgb: /^rgb\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d+(?:\.\d+)?))?\)$/i,
  rgba: /^rgba\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d+(?:\.\d+)?))?\)$/i,
  hsl: /hsl\(\s*(\d+)\s*,\s*(\d+(?:\.\d+)?%)\s*,\s*(\d+(?:\.\d+)?%)\)/i,
  hsla: /^hsla\((\d+),\s*([\d.]+)%,\s*([\d.]+)%,\s*(\d*(?:\.\d+)?)\)$/i
}, Cx = {
  hex: Vi,
  hexa: xx,
  rgb: Ou,
  rgba: Ou,
  hsl: Du,
  hsla: Du
};
function xr(e) {
  for (const [, t] of Object.entries(Kp)) if (t.test(e)) return !0;
  return !1;
}
function Yn(e) {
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
  for (const [n, o] of Object.entries(Kp)) if (o.test(t)) return Cx[n](t);
  return {
    h: 0,
    s: 0,
    v: 0,
    a: 1
  };
}
const ya = f.createContext(null);
function oc({ position: e, ...t }) {
  return /* @__PURE__ */ l.jsx(oe, {
    __vars: {
      "--thumb-y-offset": `${e.y * 100}%`,
      "--thumb-x-offset": `${e.x * 100}%`
    },
    ...t
  });
}
oc.displayName = "@mantine/core/ColorPickerThumb";
var ba = {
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
const cr = ce((e) => {
  const t = ne("ColorSlider", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, onChange: c, onChangeEnd: u, maxValue: d, round: p, size: h = "md", focusable: g = !0, value: m, overlays: v, thumbColor: w = "transparent", onScrubStart: x, onScrubEnd: j, __staticSelector: C = "ColorPicker", attributes: k, ref: R, ...M } = t, D = Te({
    name: C,
    classes: ba,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: k,
    rootSelector: "slider"
  }), b = f.use(ya)?.getStyles || D, T = rr(), [$, F] = f.useState({
    y: 0,
    x: m / d
  }), B = f.useRef($), z = (N) => p ? Math.round(N * d) : N * d, { ref: L } = ff(({ x: N, y: O }) => {
    B.current = {
      x: N,
      y: O
    }, c?.(z(N));
  }, {
    onScrubEnd: () => {
      const { x: N } = B.current;
      u?.(z(N)), j?.();
    },
    onScrubStart: x
  });
  Dn(() => {
    F({
      y: 0,
      x: m / d
    });
  }, [m]);
  const V = (N, O) => {
    N.preventDefault();
    const I = df(O);
    c?.(z(I.x)), u?.(z(I.x));
  }, A = (N) => {
    switch (N.key) {
      case "ArrowRight":
        V(N, {
          x: $.x + 0.05,
          y: $.y
        });
        break;
      case "ArrowLeft":
        V(N, {
          x: $.x - 0.05,
          y: $.y
        });
    }
  }, E = v.map((N, O) => /* @__PURE__ */ f.createElement("div", {
    ...b("sliderOverlay"),
    style: N,
    key: O
  }));
  return /* @__PURE__ */ l.jsxs(oe, {
    ...M,
    ref: ze(L, R),
    ...b("slider"),
    size: h,
    role: "slider",
    "aria-valuenow": m,
    "aria-valuemax": d,
    "aria-valuemin": 0,
    tabIndex: g ? 0 : -1,
    onKeyDown: A,
    "data-focus-ring": T.focusRing,
    __vars: { "--cp-thumb-size": `var(--cp-thumb-size-${h})` },
    children: [E, /* @__PURE__ */ l.jsx(oc, {
      position: $,
      ...b("thumb", { style: {
        top: Ie(1),
        background: w
      } })
    })]
  });
});
cr.displayName = "@mantine/core/ColorSlider";
cr.classes = ba;
const jx = { __staticSelector: "AlphaSlider" }, rc = ce((e) => {
  const { value: t, onChange: n, onChangeEnd: o, color: r, ...s } = ne("AlphaSlider", jx, e);
  return /* @__PURE__ */ l.jsx(cr, {
    ...s,
    value: t,
    onChange: (a) => n?.(Nt(a, 2)),
    onChangeEnd: (a) => o?.(Nt(a, 2)),
    maxValue: 1,
    round: !1,
    "data-alpha": !0,
    overlays: [
      {
        backgroundImage: "linear-gradient(45deg, var(--slider-checkers) 25%, transparent 25%), linear-gradient(-45deg, var(--slider-checkers) 25%, transparent 25%), linear-gradient(45deg, transparent 75%, var(--slider-checkers) 75%), linear-gradient(-45deg, var(--mantine-color-body) 75%, var(--slider-checkers) 75%)",
        backgroundSize: `${Ie(8)} ${Ie(8)}`,
        backgroundPosition: `0 0, 0 ${Ie(4)}, ${Ie(4)} ${Ie(-4)}, ${Ie(-4)} 0`
      },
      { backgroundImage: `linear-gradient(90deg, transparent, ${r})` },
      { boxShadow: `rgba(0, 0, 0, .1) 0 0 0 ${Ie(1)} inset, rgb(0, 0, 0, .15) 0 0 ${Ie(4)} inset` }
    ]
  });
});
rc.displayName = "@mantine/core/AlphaSlider";
rc.classes = cr.classes;
function Yp({ h: e, s: t, v: n, a: o }) {
  const r = e / 360 * 6, s = t / 100, a = n / 100, i = Math.floor(r), c = a * (1 - s), u = a * (1 - (r - i) * s), d = a * (1 - (1 - r + i) * s), p = i % 6;
  return {
    r: Nt([
      a,
      u,
      c,
      c,
      d,
      a
    ][p] * 255),
    g: Nt([
      d,
      a,
      a,
      u,
      c,
      c
    ][p] * 255),
    b: Nt([
      c,
      c,
      d,
      a,
      a,
      u
    ][p] * 255),
    a: Nt(o, 2)
  };
}
function $u(e, t) {
  const { r: n, g: o, b: r, a: s } = Yp(e);
  return t ? `rgba(${n}, ${o}, ${r}, ${Nt(s, 2)})` : `rgb(${n}, ${o}, ${r})`;
}
function _u({ h: e, s: t, v: n, a: o }, r) {
  const s = (200 - t) * n / 100, a = {
    h: Math.round(e),
    s: Math.round(s > 0 && s < 200 ? t * n / 100 / (s <= 100 ? s : 200 - s) * 100 : 0),
    l: Math.round(s / 2)
  };
  return r ? `hsla(${a.h}, ${a.s}%, ${a.l}%, ${Nt(o, 2)})` : `hsl(${a.h}, ${a.s}%, ${a.l}%)`;
}
function Ps(e) {
  const t = e.toString(16);
  return t.length < 2 ? `0${t}` : t;
}
function Xp(e) {
  const { r: t, g: n, b: o } = Yp(e);
  return `#${Ps(t)}${Ps(n)}${Ps(o)}`;
}
function kx(e) {
  const t = Math.round(e.a * 255);
  return `${Xp(e)}${Ps(t)}`;
}
const ai = {
  hex: Xp,
  hexa: (e) => kx(e),
  rgb: (e) => $u(e, !1),
  rgba: (e) => $u(e, !0),
  hsl: (e) => _u(e, !1),
  hsla: (e) => _u(e, !0)
};
function _t(e, t) {
  return t ? e in ai ? ai[e](t) : ai.hex(t) : "#000000";
}
const Ex = { __staticSelector: "HueSlider" }, sc = ce((e) => {
  const { value: t, onChange: n, onChangeEnd: o, color: r, ...s } = ne("HueSlider", Ex, e);
  return /* @__PURE__ */ l.jsx(cr, {
    ...s,
    value: t,
    onChange: n,
    onChangeEnd: o,
    maxValue: 360,
    thumbColor: `hsl(${t}, 100%, 50%)`,
    round: !0,
    "data-hue": !0,
    overlays: [{ backgroundImage: "linear-gradient(to right,hsl(0,100%,50%),hsl(60,100%,50%),hsl(120,100%,50%),hsl(170,100%,50%),hsl(240,100%,50%),hsl(300,100%,50%),hsl(360,100%,50%))" }, { boxShadow: `rgba(0, 0, 0, .1) 0 0 0 ${Ie(1)} inset, rgb(0, 0, 0, .15) 0 0 ${Ie(4)} inset` }]
  });
});
sc.displayName = "@mantine/core/HueSlider";
sc.classes = cr.classes;
function Gp({ className: e, onChange: t, onChangeEnd: n, value: o, saturationLabel: r, focusable: s = !0, size: a, color: i, onScrubStart: c, onScrubEnd: u, ...d }) {
  const { getStyles: p } = f.use(ya), [h, g] = f.useState({
    x: o.s / 100,
    y: 1 - o.v / 100
  }), m = f.useRef(h), { ref: v } = ff(({ x: j, y: C }) => {
    m.current = {
      x: j,
      y: C
    }, t({
      s: Math.round(j * 100),
      v: Math.round((1 - C) * 100)
    });
  }, {
    onScrubEnd: () => {
      const { x: j, y: C } = m.current;
      n({
        s: Math.round(j * 100),
        v: Math.round((1 - C) * 100)
      }), u?.();
    },
    onScrubStart: c
  });
  f.useEffect(() => {
    g({
      x: o.s / 100,
      y: 1 - o.v / 100
    });
  }, [o.s, o.v]);
  const w = (j, C) => {
    j.preventDefault();
    const k = df(C);
    t({
      s: Math.round(k.x * 100),
      v: Math.round((1 - k.y) * 100)
    }), n({
      s: Math.round(k.x * 100),
      v: Math.round((1 - k.y) * 100)
    });
  }, x = (j) => {
    switch (j.key) {
      case "ArrowUp":
        w(j, {
          y: h.y - 0.05,
          x: h.x
        });
        break;
      case "ArrowDown":
        w(j, {
          y: h.y + 0.05,
          x: h.x
        });
        break;
      case "ArrowRight":
        w(j, {
          x: h.x + 0.05,
          y: h.y
        });
        break;
      case "ArrowLeft":
        w(j, {
          x: h.x - 0.05,
          y: h.y
        });
    }
  };
  return /* @__PURE__ */ l.jsxs(oe, {
    ...p("saturation"),
    ref: v,
    ...d,
    role: "slider",
    "aria-label": r,
    "aria-valuenow": h.x,
    "aria-valuetext": _t("rgba", o),
    tabIndex: s ? 0 : -1,
    onKeyDown: x,
    children: [
      /* @__PURE__ */ l.jsx("div", { ...p("saturationOverlay", { style: { backgroundColor: `hsl(${o.h}, 100%, 50%)` } }) }),
      /* @__PURE__ */ l.jsx("div", { ...p("saturationOverlay", { style: { backgroundImage: "linear-gradient(90deg, #fff, transparent)" } }) }),
      /* @__PURE__ */ l.jsx("div", { ...p("saturationOverlay", { style: { backgroundImage: "linear-gradient(0deg, #000, transparent)" } }) }),
      /* @__PURE__ */ l.jsx(oc, {
        position: h,
        ...p("thumb", { style: { backgroundColor: i } })
      })
    ]
  });
}
Gp.displayName = "@mantine/core/Saturation";
function Zp({ className: e, datatype: t, setValue: n, onChangeEnd: o, size: r, focusable: s, data: a, swatchesPerRow: i, value: c, ...u }) {
  const d = f.use(ya), p = a.map((h, g) => /* @__PURE__ */ f.createElement(lr, {
    ...d.getStyles("swatch"),
    unstyled: d.unstyled,
    component: "button",
    type: "button",
    color: h,
    key: g,
    radius: "sm",
    onClick: () => {
      n(h), o?.(h);
    },
    "aria-label": h,
    tabIndex: s ? 0 : -1,
    "data-swatch": !0
  }, c === h && /* @__PURE__ */ l.jsx(tc, {
    size: "35%",
    color: lv(h) < 0.5 ? "white" : "black"
  })));
  return /* @__PURE__ */ l.jsx(oe, {
    ...d.getStyles("swatches"),
    ...u,
    children: p
  });
}
Zp.displayName = "@mantine/core/Swatches";
const Rx = {
  swatchesPerRow: 7,
  withPicker: !0,
  focusable: !0,
  size: "md",
  __staticSelector: "ColorPicker"
}, Jp = Oe((e, { size: t, swatchesPerRow: n }) => ({ wrapper: {
  "--cp-preview-size": Be(t, "cp-preview-size"),
  "--cp-width": Be(t, "cp-width"),
  "--cp-body-spacing": Ir(t),
  "--cp-swatch-size": `${100 / n}%`,
  "--cp-thumb-size": Be(t, "cp-thumb-size"),
  "--cp-saturation-height": Be(t, "cp-saturation-height")
} })), wa = ce((e) => {
  const t = ne("ColorPicker", Rx, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, format: c = "hex", value: u, defaultValue: d, onChange: p, onChangeEnd: h, withPicker: g, size: m, saturationLabel: v, hueLabel: w, alphaLabel: x, focusable: j, swatches: C, swatchesPerRow: k, fullWidth: R, onColorSwatchClick: M, __staticSelector: D, mod: b, attributes: T, name: $, hiddenInputProps: F, ...B } = t, z = Te({
    name: D,
    props: t,
    classes: ba,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: T,
    rootSelector: "wrapper",
    vars: i,
    varsResolver: Jp
  }), L = f.useRef(c || "hex"), V = f.useRef(""), A = f.useRef(-1), E = f.useRef(!1), N = c === "hexa" || c === "rgba" || c === "hsla", [O, I, _] = Qe({
    value: u,
    defaultValue: d,
    finalValue: "#FFFFFF",
    onChange: p
  }), [H, W] = f.useState(Yn(O)), X = () => {
    window.clearTimeout(A.current), E.current = !0;
  }, ee = () => {
    window.clearTimeout(A.current), A.current = window.setTimeout(() => {
      E.current = !1;
    }, 200);
  }, re = (Q) => {
    W((J) => {
      const U = {
        ...J,
        ...Q
      };
      return V.current = _t(L.current, U), U;
    }), I(V.current);
  };
  return Dn(() => {
    typeof u == "string" && xr(u) && !E.current && W(Yn(u));
  }, [u]), Dn(() => {
    L.current = c || "hex", I(_t(L.current, H));
  }, [c]), /* @__PURE__ */ l.jsx(ya, {
    value: {
      getStyles: z,
      unstyled: a
    },
    children: /* @__PURE__ */ l.jsxs(oe, {
      ...z("wrapper"),
      size: m,
      mod: [{ "full-width": R }, b],
      ...B,
      children: [
        $ && /* @__PURE__ */ l.jsx("input", {
          type: "hidden",
          name: $,
          value: O,
          ...F
        }),
        g && /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(Gp, {
          value: H,
          onChange: re,
          onChangeEnd: ({ s: Q, v: J }) => h?.(_t(L.current, {
            ...H,
            s: Q,
            v: J
          })),
          color: O,
          size: m,
          focusable: j,
          saturationLabel: v,
          onScrubStart: X,
          onScrubEnd: ee
        }), /* @__PURE__ */ l.jsxs("div", {
          ...z("body"),
          children: [/* @__PURE__ */ l.jsxs("div", {
            ...z("sliders"),
            children: [/* @__PURE__ */ l.jsx(sc, {
              value: H.h,
              onChange: (Q) => re({ h: Q }),
              onChangeEnd: (Q) => h?.(_t(L.current, {
                ...H,
                h: Q
              })),
              size: m,
              focusable: j,
              "aria-label": w,
              onScrubStart: X,
              onScrubEnd: ee
            }), N && /* @__PURE__ */ l.jsx(rc, {
              value: H.a,
              onChange: (Q) => re({ a: Q }),
              onChangeEnd: (Q) => {
                h?.(_t(L.current, {
                  ...H,
                  a: Q
                }));
              },
              size: m,
              color: _t("hex", H),
              focusable: j,
              "aria-label": x,
              onScrubStart: X,
              onScrubEnd: ee
            })]
          }), N && /* @__PURE__ */ l.jsx(lr, {
            color: O,
            radius: "sm",
            size: "var(--cp-preview-size)",
            ...z("preview")
          })]
        })] }),
        Array.isArray(C) && /* @__PURE__ */ l.jsx(Zp, {
          data: C,
          swatchesPerRow: k,
          focusable: j,
          setValue: I,
          value: O,
          onChangeEnd: (Q) => {
            const J = _t(c, Yn(Q));
            M?.(J), h?.(J), _ || W(Yn(Q));
          }
        })
      ]
    })
  });
});
wa.classes = ba;
wa.varsResolver = Jp;
wa.displayName = "@mantine/core/ColorPicker";
function Px({ style: e, ...t }) {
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
var zu = {
  eyeDropperIcon: "m_b077c2bc",
  eyeDropperButton: "m_66a028b5",
  colorPreview: "m_c5ccdcab",
  dropdown: "m_5ece2cd7"
};
const Fu = {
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
}, Qp = Oe((e, { size: t }) => ({
  eyeDropperIcon: { "--ci-eye-dropper-icon-size": Be(t, "ci-eye-dropper-icon-size") },
  eyeDropperButton: { "--ci-button-size": Be(t, "ci-button-size") },
  colorPreview: { "--ci-preview-size": Be(t, "ci-preview-size") }
})), es = ce((e) => {
  const t = ne([
    "Input",
    "InputWrapper",
    "ColorInput"
  ], Fu, e), { classNames: n, styles: o, unstyled: r, disallowInput: s, fixOnBlur: a, popoverProps: i, withPreview: c, withEyeDropper: u, eyeDropperIcon: d, closeOnColorSwatchClick: p, eyeDropperButtonProps: h, value: g, defaultValue: m, onChange: v, onChangeEnd: w, onClick: x, onFocus: j, onBlur: C, inputProps: k, format: R = "hex", wrapperProps: M, readOnly: D, withPicker: b, swatches: T, disabled: $, leftSection: F, rightSection: B, swatchesPerRow: z, fullWidth: L, ...V } = fv("ColorInput", Fu, e), A = Te({
    name: "ColorInput",
    props: t,
    classes: zu,
    classNames: n,
    styles: o,
    unstyled: r,
    rootSelector: "wrapper",
    vars: t.vars,
    varsResolver: Qp
  }), { resolvedClassNames: E, resolvedStyles: N } = Gr({
    classNames: n,
    styles: o,
    props: t
  }), [O, I] = f.useState(!1), [_, H] = f.useState(""), [W, X] = Qe({
    value: g,
    defaultValue: m,
    finalValue: "",
    onChange: v
  }), { supported: ee, open: re } = Av(), Q = /* @__PURE__ */ l.jsx(kr, {
    ...h,
    ...A("eyeDropperButton", {
      className: h?.className,
      style: h?.style
    }),
    variant: "subtle",
    color: "gray",
    unstyled: r,
    onClick: () => re().then((ae) => {
      if (ae?.sRGBHex) {
        const he = _t(R, Yn(ae.sRGBHex));
        X(he), w?.(he);
      }
    }).catch(() => {
    }),
    children: d || /* @__PURE__ */ l.jsx(Px, { ...A("eyeDropperIcon") })
  }), J = (ae) => {
    j?.(ae), I(!0);
  }, U = (ae) => {
    a && X(_), C?.(ae), I(!1);
  }, K = (ae) => {
    x?.(ae), I(!0);
  };
  return f.useEffect(() => {
    (xr(W) || W.trim() === "") && H(W);
  }, [W]), Dn(() => {
    xr(W) && X(_t(R, Yn(W)));
  }, [R]), /* @__PURE__ */ l.jsx(At.Wrapper, {
    ...M,
    classNames: E,
    styles: N,
    __staticSelector: "ColorInput",
    children: /* @__PURE__ */ l.jsxs(Ue, {
      __staticSelector: "ColorInput",
      position: "bottom-start",
      offset: 5,
      opened: O,
      width: L ? "target" : void 0,
      ...i,
      classNames: E,
      styles: N,
      unstyled: r,
      withRoles: !1,
      disabled: D || b === !1 && (!Array.isArray(T) || T.length === 0),
      children: [/* @__PURE__ */ l.jsx(Ue.Target, { children: /* @__PURE__ */ l.jsx(At, {
        autoComplete: "off",
        ...V,
        ...k,
        classNames: E,
        styles: N,
        disabled: $,
        __staticSelector: "ColorInput",
        onFocus: J,
        onBlur: U,
        onClick: K,
        spellCheck: !1,
        value: W,
        onChange: (ae) => {
          const he = ae.currentTarget.value;
          X(he), xr(he) && w?.(_t(R, Yn(he)));
        },
        leftSection: F || (c ? /* @__PURE__ */ l.jsx(lr, {
          color: xr(W) ? W : "#fff",
          size: "var(--ci-preview-size)",
          ...A("colorPreview")
        }) : null),
        readOnly: s || D,
        pointer: s,
        unstyled: r,
        rightSection: B || (u && !$ && !D && ee ? Q : null)
      }) }), /* @__PURE__ */ l.jsx(Ue.Dropdown, {
        onMouseDown: (ae) => ae.preventDefault(),
        className: zu.dropdown,
        children: /* @__PURE__ */ l.jsx(wa, {
          __staticSelector: "ColorInput",
          value: W,
          onChange: X,
          onChangeEnd: w,
          format: R,
          swatches: T,
          swatchesPerRow: z,
          withPicker: b,
          size: k.size,
          focusable: !1,
          unstyled: r,
          styles: N,
          classNames: E,
          onColorSwatchClick: () => p && I(!1),
          attributes: M.attributes,
          fullWidth: L
        })
      })]
    })
  });
});
es.classes = kt.classes;
es.varsResolver = Qp;
es.displayName = "@mantine/core/ColorInput";
var eh = {
  root: "m_3eebeb36",
  label: "m_9e365f20"
};
const Nx = { orientation: "horizontal" }, th = Oe((e, { color: t, variant: n, size: o }) => ({ root: {
  "--divider-color": t ? Je(t, e) : void 0,
  "--divider-border-style": n,
  "--divider-size": Be(o, "divider-size")
} })), xa = ce((e) => {
  const t = ne("Divider", Nx, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, color: c, orientation: u, label: d, labelPosition: p, mod: h, attributes: g, ...m } = t, v = Te({
    name: "Divider",
    classes: eh,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: g,
    vars: i,
    varsResolver: th
  });
  return /* @__PURE__ */ l.jsx(oe, {
    mod: [{
      orientation: u,
      withLabel: !!d
    }, h],
    role: "separator",
    ...v("root"),
    ...m,
    children: d && /* @__PURE__ */ l.jsx(oe, {
      component: "span",
      mod: { position: p },
      ...v("label"),
      children: d
    })
  });
});
xa.classes = eh;
xa.varsResolver = th;
xa.displayName = "@mantine/core/Divider";
const nh = Vn((e) => {
  const { onChange: t, children: n, multiple: o, accept: r, name: s, form: a, resetRef: i, disabled: c, capture: u, inputProps: d, ref: p, ...h } = ne("FileButton", null, e), g = f.useRef(null), m = () => {
    !c && g.current?.click();
  }, v = (x) => {
    if (x.currentTarget.files === null) return t(o ? [] : null);
    t(o ? Array.from(x.currentTarget.files) : x.currentTarget.files[0] || null);
  };
  return Hd(i, () => {
    g.current && (g.current.value = "");
  }), /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx("input", {
    style: { display: "none" },
    type: "file",
    accept: r,
    multiple: o,
    onChange: v,
    ref: ze(p, g),
    name: s,
    form: a,
    capture: u,
    ...d
  }), n({
    onClick: m,
    ...h
  })] });
});
nh.displayName = "@mantine/core/FileButton";
const Tx = ({ value: e }) => /* @__PURE__ */ l.jsx("div", {
  style: {
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap"
  },
  children: Array.isArray(e) ? e.map((t) => t.name).join(", ") : e?.name
}), Mx = {
  valueComponent: Tx,
  size: "sm"
}, Sa = Vn((e) => {
  const t = ne([
    "Input",
    "InputWrapper",
    "FileInput"
  ], Mx, e), { unstyled: n, vars: o, onChange: r, value: s, defaultValue: a, multiple: i, accept: c, name: u, form: d, valueComponent: p, clearable: h, clearSectionMode: g, clearButtonProps: m, readOnly: v, capture: w, fileInputProps: x, rightSection: j, size: C, placeholder: k, component: R, resetRef: M, classNames: D, styles: b, attributes: T, ...$ } = t, F = f.useRef(null), { resolvedClassNames: B, resolvedStyles: z } = Gr({
    classNames: D,
    styles: b,
    props: t
  }), [L, V] = Qe({
    value: s,
    defaultValue: a,
    onChange: r,
    finalValue: i ? [] : null
  }), A = Array.isArray(L) ? L.length !== 0 : L !== null, E = /* @__PURE__ */ l.jsx(ta, {
    ...m,
    variant: "subtle",
    onClick: () => V(i ? [] : null),
    size: C,
    unstyled: n
  }), N = h && A && !v;
  return f.useEffect(() => {
    (Array.isArray(L) && L.length === 0 || L === null) && F.current?.();
  }, [L]), /* @__PURE__ */ l.jsx(nh, {
    onChange: V,
    multiple: i,
    accept: c,
    name: u,
    form: d,
    resetRef: ze(F, M),
    disabled: v,
    capture: w,
    inputProps: x,
    children: (O) => /* @__PURE__ */ l.jsx(kt, {
      component: R || "button",
      rightSection: j,
      __clearSection: E,
      __clearable: N,
      __clearSectionMode: g,
      ...O,
      ...$,
      __staticSelector: "FileInput",
      multiline: !0,
      type: "button",
      pointer: !0,
      __stylesApiProps: t,
      unstyled: n,
      size: C,
      classNames: D,
      styles: b,
      attributes: T,
      children: A ? /* @__PURE__ */ l.jsx(p, { value: L }) : /* @__PURE__ */ l.jsx(At.Placeholder, {
        __staticSelector: "FileInput",
        classNames: B,
        styles: z,
        attributes: T,
        children: k
      })
    })
  });
});
Sa.classes = kt.classes;
Sa.displayName = "@mantine/core/FileInput";
const Ax = [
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
], Bu = {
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
function Vu(e) {
  Object.keys(Bu).forEach((t) => {
    e.style.setProperty(t, Bu[t], "important");
  });
}
function Ix(e) {
  const t = window.getComputedStyle(e);
  if (t === null) return null;
  const n = {};
  for (const o of Ax) n[o] = t[o];
  return n.boxSizing === "" ? null : {
    sizingStyle: n,
    paddingSize: parseFloat(n.paddingBottom) + parseFloat(n.paddingTop),
    borderSize: parseFloat(n.borderBottomWidth) + parseFloat(n.borderTopWidth)
  };
}
let Ge = null;
function Lx(e, t, n = 1, o = 1 / 0) {
  Ge || (Ge = document.createElement("textarea"), Ge.setAttribute("tabindex", "-1"), Ge.setAttribute("aria-hidden", "true"), Ge.setAttribute("aria-label", "autosize measurement"), Vu(Ge)), Ge.parentNode === null && document.body.appendChild(Ge);
  const { paddingSize: r, borderSize: s, sizingStyle: a } = e, { boxSizing: i } = a;
  Object.keys(a).forEach((h) => {
    Ge.style[h] = a[h];
  }), Vu(Ge), Ge.value = t;
  let c = i === "border-box" ? Ge.scrollHeight + s : Ge.scrollHeight - r;
  Ge.value = t, c = i === "border-box" ? Ge.scrollHeight + s : Ge.scrollHeight - r, Ge.value = "x";
  const u = Ge.scrollHeight - r;
  let d = u * n;
  i === "border-box" && (d = d + r + s), c = Math.max(d, c);
  let p = u * o;
  return i === "border-box" && (p = p + r + s), c = Math.min(p, c), [c, u];
}
function Dx({ maxRows: e, minRows: t, onChange: n, ref: o, ...r }) {
  const s = r.value !== void 0, a = f.useRef(null), i = ze(a, o), c = f.useRef(0), u = f.useRef(0), d = () => {
    const g = a.current;
    if (!g) return;
    const m = Ix(g);
    if (!m) return;
    const [v] = Lx(m, g.value || g.placeholder || "x", t, e);
    c.current !== v && (c.current = v, g.style.setProperty("height", `${v}px`, "important"));
  }, p = f.useEffectEvent(d), h = (g) => {
    s || d(), n?.(g);
  };
  return f.useLayoutEffect(d), f.useEffect(() => {
    const g = () => d();
    return window.addEventListener("resize", g), () => window.removeEventListener("resize", g);
  }, []), f.useEffect(() => {
    const g = a.current;
    if (!g || typeof ResizeObserver > "u") return;
    u.current = g.offsetWidth;
    let m = 0;
    const v = new ResizeObserver(() => {
      a.current && a.current.offsetWidth !== u.current && (u.current = a.current.offsetWidth, cancelAnimationFrame(m), m = requestAnimationFrame(p));
    });
    return v.observe(g), () => {
      cancelAnimationFrame(m), v.disconnect();
    };
  }, []), f.useEffect(() => {
    const g = () => d();
    return document.fonts.addEventListener("loadingdone", g), () => document.fonts.removeEventListener("loadingdone", g);
  }, []), f.useEffect(() => {
    const g = (m) => {
      if (a.current?.form === m.target && !s) {
        const v = a.current.value;
        requestAnimationFrame(() => {
          a.current && v !== a.current.value && d();
        });
      }
    };
    return document.body.addEventListener("reset", g), () => document.body.removeEventListener("reset", g);
  }, [s]), /* @__PURE__ */ l.jsx("textarea", {
    rows: t,
    ...r,
    onChange: h,
    ref: i
  });
}
const lo = ce((e) => {
  const { autosize: t, maxRows: n, minRows: o, __staticSelector: r, resize: s, bottomSection: a, bottomSectionProps: i, ...c } = ne([
    "Input",
    "InputWrapper",
    "Textarea"
  ], null, e), u = t && pf() !== "test", d = u ? {
    maxRows: n,
    minRows: o
  } : {};
  return /* @__PURE__ */ l.jsx(kt, {
    component: u ? Dx : "textarea",
    ...c,
    __staticSelector: r || "Textarea",
    __bottomSection: a,
    __bottomSectionProps: i,
    multiline: !0,
    "data-no-overflow": t && n === void 0 || void 0,
    __vars: { "--input-resize": s },
    ...d
  });
});
lo.classes = kt.classes;
lo.displayName = "@mantine/core/Textarea";
function oh({ size: e, style: t, ...n }) {
  return /* @__PURE__ */ l.jsx("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 5 5",
    style: {
      width: Ie(e),
      height: Ie(e),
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
const [Ox, ur] = sn("Modal component was not found in tree");
var yn = {
  root: "m_9df02822",
  content: "m_54c44539",
  inner: "m_1f958f16",
  header: "m_d0e2b9cd"
};
const Ca = ce((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ne("ModalBody", null, e), i = ur();
  return /* @__PURE__ */ l.jsx(cp, {
    ...i.getStyles("body", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
Ca.classes = yn;
Ca.displayName = "@mantine/core/ModalBody";
const ja = ce((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ne("ModalCloseButton", null, e), i = ur();
  return /* @__PURE__ */ l.jsx(up, {
    ...i.getStyles("close", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
ja.classes = yn;
ja.displayName = "@mantine/core/ModalCloseButton";
const ka = ce((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: a, __hidden: i, ...c } = ne("ModalContent", null, e), u = ur(), d = u.scrollAreaComponent || Ww;
  return /* @__PURE__ */ l.jsx(dp, {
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
    children: /* @__PURE__ */ l.jsx(d, {
      style: { maxHeight: u.fullScreen ? "100dvh" : `calc(100dvh - (${Ie(u.yOffset)} * 2))` },
      children: a
    })
  });
});
ka.classes = yn;
ka.displayName = "@mantine/core/ModalContent";
const Ea = ce((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ne("ModalHeader", null, e), i = ur();
  return /* @__PURE__ */ l.jsx(fp, {
    ...i.getStyles("header", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
Ea.classes = yn;
Ea.displayName = "@mantine/core/ModalHeader";
const Ra = ce((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ne("ModalOverlay", null, e), i = ur();
  return /* @__PURE__ */ l.jsx(pp, {
    ...i.getStyles("overlay", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
Ra.classes = yn;
Ra.displayName = "@mantine/core/ModalOverlay";
const $x = {
  __staticSelector: "Modal",
  closeOnClickOutside: !0,
  withinPortal: !0,
  lockScroll: !0,
  trapFocus: !0,
  returnFocus: !0,
  closeOnEscape: !0,
  keepMounted: !1,
  zIndex: Fn("modal"),
  transitionProps: {
    duration: 200,
    transition: "fade-down"
  },
  yOffset: "5dvh"
}, rh = Oe((e, { radius: t, size: n, yOffset: o, xOffset: r }) => ({ root: {
  "--modal-radius": t === void 0 ? void 0 : mt(t),
  "--modal-size": Be(n, "modal-size"),
  "--modal-y-offset": Ie(o),
  "--modal-x-offset": Ie(r)
} })), ts = ce((e) => {
  const t = ne("ModalRoot", $x, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, yOffset: c, scrollAreaComponent: u, radius: d, fullScreen: p, centered: h, xOffset: g, __staticSelector: m, attributes: v, ...w } = t, x = Te({
    name: m,
    classes: yn,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: v,
    vars: i,
    varsResolver: rh
  });
  return /* @__PURE__ */ l.jsx(Ox, {
    value: {
      yOffset: c,
      scrollAreaComponent: u,
      getStyles: x,
      fullScreen: p
    },
    children: /* @__PURE__ */ l.jsx(lp, {
      ...x("root"),
      "data-full-screen": p || void 0,
      "data-centered": h || void 0,
      "data-offset-scrollbars": u === Hn.Autosize || void 0,
      unstyled: a,
      ...w
    })
  });
});
ts.classes = yn;
ts.varsResolver = rh;
ts.displayName = "@mantine/core/ModalRoot";
const sh = f.createContext(null);
function ah({ children: e }) {
  const [t, n] = f.useState([]), [o, r] = f.useState(Fn("modal")), [s] = f.useState(() => /* @__PURE__ */ new WeakSet());
  return /* @__PURE__ */ l.jsx(sh, {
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
ah.displayName = "@mantine/core/ModalStack";
const Pa = ce((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ne("ModalTitle", null, e), i = ur();
  return /* @__PURE__ */ l.jsx(hp, {
    ...i.getStyles("title", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
Pa.classes = yn;
Pa.displayName = "@mantine/core/ModalTitle";
const _x = {
  closeOnClickOutside: !0,
  withinPortal: !0,
  lockScroll: !0,
  trapFocus: !0,
  returnFocus: !0,
  closeOnEscape: !0,
  keepMounted: !1,
  zIndex: Fn("modal"),
  transitionProps: {
    duration: 200,
    transition: "fade-down"
  },
  withOverlay: !0,
  withCloseButton: !0
}, it = ce((e) => {
  const { title: t, withOverlay: n, overlayProps: o, withCloseButton: r, closeButtonProps: s, children: a, radius: i, opened: c, stackId: u, zIndex: d, ...p } = ne("Modal", _x, e), h = f.use(sh), g = !!t || r, m = h && u ? {
    closeOnEscape: h.currentId === u,
    trapFocus: h.currentId === u,
    zIndex: h.getZIndex(u),
    __handledEscapeEvents: h.handledEscapeEvents
  } : {}, v = n === !1 ? !1 : u && h ? h.currentId === u : c;
  return f.useEffect(() => {
    h && u && (c ? h.addModal(u, d || Fn("modal")) : h.removeModal(u));
  }, [
    c,
    u,
    d
  ]), /* @__PURE__ */ l.jsxs(ts, {
    radius: i,
    opened: c,
    zIndex: h && u ? h.getZIndex(u) : d,
    ...p,
    ...m,
    children: [n && /* @__PURE__ */ l.jsx(Ra, {
      visible: v,
      transitionProps: h && u ? { duration: 0 } : void 0,
      ...o
    }), /* @__PURE__ */ l.jsxs(ka, {
      radius: i,
      __hidden: h && u && c ? u !== h.currentId : !1,
      children: [g && /* @__PURE__ */ l.jsxs(Ea, { children: [t && /* @__PURE__ */ l.jsx(Pa, { children: t }), r && /* @__PURE__ */ l.jsx(ja, { ...s })] }), /* @__PURE__ */ l.jsx(Ca, { children: a })]
    })]
  });
});
it.classes = yn;
it.displayName = "@mantine/core/Modal";
it.Root = ts;
it.Overlay = Ra;
it.Content = ka;
it.Body = Ca;
it.Header = Ea;
it.Title = Pa;
it.CloseButton = ja;
it.Stack = ah;
function zx(e, t) {
  const n = t.trim().toLowerCase();
  if (n === "") return;
  const o = Object.values(e).filter((r) => !r.disabled && r.label.trim().toLowerCase() === n);
  return o.length === 1 ? o[0] : void 0;
}
function Fx(e) {
  return "group" in e;
}
function ac({ data: e }) {
  if (Fx(e)) {
    const r = e.items.map((s) => /* @__PURE__ */ l.jsx(ac, { data: s }, s.value));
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
ac.displayName = "@mantine/core/NativeSelectOption";
const Bx = {
  size: "sm",
  rightSectionPointerEvents: "none"
}, co = ce((e) => {
  const { data: t, children: n, size: o, error: r, rightSection: s, unstyled: a, ...i } = ne([
    "Input",
    "InputWrapper",
    "NativeSelect"
  ], Bx, e), c = Cp(t).map((u, d) => /* @__PURE__ */ l.jsx(ac, { data: u }, d));
  return /* @__PURE__ */ l.jsx(kt, {
    component: "select",
    ...i,
    __staticSelector: "NativeSelect",
    size: o,
    pointer: !0,
    error: r,
    unstyled: a,
    rightSection: s || /* @__PURE__ */ l.jsx(Qr, {
      size: o,
      error: r,
      unstyled: a
    }),
    children: n || c
  });
});
co.classes = kt.classes;
co.displayName = "@mantine/core/NativeSelect";
function ih(e, t) {
  var n = {};
  for (var o in e)
    Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++)
      t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
  return n;
}
var Xo;
(function(e) {
  e.event = "event", e.props = "prop";
})(Xo || (Xo = {}));
function kn() {
}
function Vx(e) {
  var t, n = void 0;
  return function() {
    for (var o = [], r = arguments.length; r--; ) o[r] = arguments[r];
    return t && o.length === t.length && o.every(function(s, a) {
      return s === t[a];
    }) || (t = o, n = e.apply(void 0, o)), n;
  };
}
function $r(e) {
  return !!(e || "").match(/\d/);
}
function Pn(e) {
  return e == null;
}
function Hx(e) {
  return typeof e == "number" && isNaN(e);
}
function lh(e) {
  return Pn(e) || Hx(e) || typeof e == "number" && !isFinite(e);
}
function ch(e) {
  return e.replace(/[-[\]/{}()*+?.\\^$|]/g, "\\$&");
}
function Wx(e) {
  switch (e) {
    case "lakh":
      return /(\d+?)(?=(\d\d)+(\d)(?!\d))(\.\d+)?/g;
    case "wan":
      return /(\d)(?=(\d{4})+(?!\d))/g;
    default:
      return /(\d)(?=(\d{3})+(?!\d))/g;
  }
}
function Ux(e, t, n) {
  var o = Wx(n), r = e.search(/[1-9]/);
  return r = r === -1 ? e.length : r, e.substring(0, r) + e.substring(r, e.length).replace(o, "$1" + t);
}
function Hu(e) {
  var t = f.useRef(e);
  t.current = e;
  var n = f.useRef(function() {
    for (var o = [], r = arguments.length; r--; ) o[r] = arguments[r];
    return t.current.apply(t, o);
  });
  return n.current;
}
function ic(e, t) {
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
function qx(e) {
  if (!e)
    return e;
  var t = e[0] === "-";
  t && (e = e.substring(1, e.length));
  var n = e.split("."), o = n[0].replace(/^0+/, "") || "0", r = n[1] || "";
  return (t ? "-" : "") + o + (r ? "." + r : "");
}
function uh(e, t, n) {
  for (var o = "", r = n ? "0" : "", s = 0; s <= t - 1; s++)
    o += e[s] || r;
  return o;
}
function Wu(e, t) {
  return Array(t + 1).join(e);
}
function dh(e) {
  var t = e + "", n = t[0] === "-" ? "-" : "";
  n && (t = t.substring(1));
  var o = t.split(/[eE]/g), r = o[0], s = o[1];
  if (s = Number(s), !s)
    return n + r;
  r = r.replace(".", "");
  var a = 1 + s, i = r.length;
  return a < 0 ? r = "0." + Wu("0", Math.abs(a)) + r : a >= i ? r = r + Wu("0", a - i) : r = (r.substring(0, a) || "0") + "." + r.substring(a), n + r;
}
function Uu(e, t, n) {
  if (["", "-"].indexOf(e) !== -1)
    return e;
  var o = (e.indexOf(".") !== -1 || n) && t, r = ic(e), s = r.beforeDecimal, a = r.afterDecimal, i = r.hasNegation, c = parseFloat("0." + (a || "0")), u = a.length <= t ? "0." + a : c.toFixed(t), d = u.split("."), p = s;
  s && Number(d[0]) && (p = s.split("").reverse().reduce(function(v, w, x) {
    return v.length > x ? (Number(v[0]) + Number(w)).toString() + v.substring(1, v.length) : w + v;
  }, d[0]));
  var h = uh(d[1] || "", t, n), g = i ? "-" : "", m = o ? "." : "";
  return "" + g + p + m + h;
}
function qn(e, t) {
  if (e.value = e.value, e !== null) {
    if (e.createTextRange) {
      var n = e.createTextRange();
      return n.move("character", t), n.select(), !0;
    }
    return e.selectionStart || e.selectionStart === 0 ? (e.focus(), e.setSelectionRange(t, t), !0) : (e.focus(), !1);
  }
}
var fh = Vx(function(e, t) {
  for (var n = 0, o = 0, r = e.length, s = t.length; e[n] === t[n] && n < r; )
    n++;
  for (; e[r - 1 - o] === t[s - 1 - o] && s - o > n && r - o > n; )
    o++;
  return {
    from: { start: n, end: r - o },
    to: { start: n, end: s - o }
  };
}), Kx = function(e, t) {
  var n = Math.min(e.selectionStart, t);
  return {
    from: { start: n, end: e.selectionEnd },
    to: { start: n, end: t }
  };
};
function Yx(e, t, n) {
  return Math.min(Math.max(e, t), n);
}
function ii(e) {
  return Math.max(e.selectionStart, e.selectionEnd);
}
function Xx() {
  return typeof navigator < "u" && !(navigator.platform && /iPhone|iPod/.test(navigator.platform));
}
function Gx(e) {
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
function Zx(e) {
  var t = e.currentValue, n = e.formattedValue, o = e.currentValueIndex, r = e.formattedValueIndex;
  return t[o] === n[r];
}
function Jx(e, t, n, o, r, s, a) {
  a === void 0 && (a = Zx);
  var i = r.findIndex(function(k) {
    return k;
  }), c = e.slice(0, i);
  !t && !n.startsWith(c) && (t = c, n = c + n, o = o + c.length);
  for (var u = n.length, d = e.length, p = {}, h = new Array(u), g = 0; g < u; g++) {
    h[g] = -1;
    for (var m = 0, v = d; m < v; m++) {
      var w = a({
        currentValue: n,
        lastValue: t,
        formattedValue: e,
        currentValueIndex: g,
        formattedValueIndex: m
      });
      if (w && p[m] !== !0) {
        h[g] = m, p[m] = !0;
        break;
      }
    }
  }
  for (var x = o; x < u && (h[x] === -1 || !s(n[x])); )
    x++;
  var j = x === u || h[x] === -1 ? d : h[x];
  for (x = o - 1; x > 0 && h[x] === -1; )
    x--;
  var C = x === -1 || h[x] === -1 ? 0 : h[x] + 1;
  return C > j ? j : o - C < j - o ? C : j;
}
function qu(e, t, n, o) {
  var r = e.length;
  if (t = Yx(t, 0, r), o === "left") {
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
function Qx(e) {
  for (var t = Array.from({ length: e.length + 1 }).map(function() {
    return !0;
  }), n = 0, o = t.length; n < o; n++)
    t[n] = !!($r(e[n]) || $r(e[n - 1]));
  return t;
}
function ph(e, t, n, o, r, s) {
  s === void 0 && (s = kn);
  var a = Hu(function(m, v) {
    var w, x;
    return lh(m) ? (x = "", w = "") : typeof m == "number" || v ? (x = typeof m == "number" ? dh(m) : m, w = o(x)) : (x = r(m, void 0), w = o(x)), { formattedValue: w, numAsString: x };
  }), i = f.useState(function() {
    return a(Pn(e) ? t : e, n);
  }), c = i[0], u = i[1], d = Hu(function(m, v) {
    m.formattedValue !== c.formattedValue && u({
      formattedValue: m.formattedValue,
      numAsString: m.value
    }), s(m, v);
  }), p = e, h = n;
  Pn(e) && (p = c.numAsString, h = !0);
  var g = a(p, h);
  return f.useMemo(function() {
    u(g);
  }, [g.formattedValue]), f.useEffect(function() {
    if (!Pn(t) && Pn(e) && c.formattedValue !== "") {
      var m = parseFloat(c.numAsString);
      d({
        formattedValue: c.formattedValue,
        value: c.numAsString,
        floatValue: isNaN(m) ? void 0 : m
      }, { event: void 0, source: Xo.props });
    }
  }, []), [c, d];
}
function e0(e) {
  return e.replace(/[^0-9]/g, "");
}
function t0(e) {
  return e;
}
function n0(e) {
  var t = e.type;
  t === void 0 && (t = "text");
  var n = e.displayType;
  n === void 0 && (n = "input");
  var o = e.customInput, r = e.renderText, s = e.getInputRef, a = e.format;
  a === void 0 && (a = t0);
  var i = e.removeFormatting;
  i === void 0 && (i = e0);
  var c = e.defaultValue, u = e.valueIsNumericString, d = e.onValueChange, p = e.isAllowed, h = e.onChange;
  h === void 0 && (h = kn);
  var g = e.onKeyDown;
  g === void 0 && (g = kn);
  var m = e.onMouseUp;
  m === void 0 && (m = kn);
  var v = e.onFocus;
  v === void 0 && (v = kn);
  var w = e.onBlur;
  w === void 0 && (w = kn);
  var x = e.value, j = e.getCaretBoundary;
  j === void 0 && (j = Qx);
  var C = e.isValidInputCharacter;
  C === void 0 && (C = $r);
  var k = e.isCharacterSame, R = ih(e, ["type", "displayType", "customInput", "renderText", "getInputRef", "format", "removeFormatting", "defaultValue", "valueIsNumericString", "onValueChange", "isAllowed", "onChange", "onKeyDown", "onMouseUp", "onFocus", "onBlur", "value", "getCaretBoundary", "isValidInputCharacter", "isCharacterSame"]), M = ph(x, c, !!u, a, i, d), D = M[0], b = D.formattedValue, T = D.numAsString, $ = M[1], F = f.useRef(), B = f.useRef({ formattedValue: b, numAsString: T }), z = function(q, G) {
    B.current = { formattedValue: q.formattedValue, numAsString: q.value }, $(q, G);
  }, L = f.useState(!1), V = L[0], A = L[1], E = f.useRef(null), N = f.useRef({
    setCaretTimeout: null,
    focusTimeout: null
  });
  f.useEffect(function() {
    return A(!0), function() {
      clearTimeout(N.current.setCaretTimeout), clearTimeout(N.current.focusTimeout);
    };
  }, []);
  var O = a, I = function(q, G) {
    var fe = parseFloat(G);
    return {
      formattedValue: q,
      value: G,
      floatValue: isNaN(fe) ? void 0 : fe
    };
  }, _ = function(q, G, fe) {
    q.selectionStart === 0 && q.selectionEnd === q.value.length || (qn(q, G), N.current.setCaretTimeout = setTimeout(function() {
      q.value === fe && q.selectionStart !== G && qn(q, G);
    }, 0));
  }, H = function(q, G, fe) {
    return qu(q, G, j(q), fe);
  }, W = function(q, G, fe) {
    var Ce = j(G), Ne = Jx(G, b, q, fe, Ce, C, k);
    return Ne = qu(G, Ne, Ce), Ne;
  }, X = function(q) {
    var G = q.formattedValue;
    G === void 0 && (G = "");
    var fe = q.input, Ce = q.source, Ne = q.event, me = q.numAsString, be;
    if (fe) {
      var je = q.inputValue || fe.value, $e = ii(fe);
      fe.value = G, be = W(je, G, $e), be !== void 0 && _(fe, be, G);
    }
    G !== b && z(I(G, me), { event: Ne, source: Ce });
  };
  f.useEffect(function() {
    var q = B.current, G = q.formattedValue, fe = q.numAsString;
    (b !== G || T !== fe) && z(I(b, T), {
      event: void 0,
      source: Xo.props
    });
  }, [b, T]);
  var ee = E.current ? ii(E.current) : void 0, re = typeof window < "u" ? f.useLayoutEffect : f.useEffect;
  re(function() {
    var q = E.current;
    if (b !== B.current.formattedValue && q) {
      var G = W(B.current.formattedValue, b, ee);
      q.value = b, _(q, G, b);
    }
  }, [b]);
  var Q = function(q, G, fe) {
    var Ce = G.target, Ne = F.current ? Kx(F.current, Ce.selectionEnd) : fh(b, q), me = Object.assign(Object.assign({}, Ne), { lastValue: b }), be = i(q, me), je = O(be);
    if (be = i(je, void 0), p && !p(I(je, be))) {
      var $e = G.target, ve = ii($e), bt = W(q, b, ve);
      return $e.value = b, _($e, bt, b), !1;
    }
    return X({
      formattedValue: je,
      numAsString: be,
      inputValue: q,
      event: G,
      source: fe,
      input: G.target
    }), !0;
  }, J = function(q, G) {
    G === void 0 && (G = 0);
    var fe = q.selectionStart, Ce = q.selectionEnd;
    F.current = { selectionStart: fe, selectionEnd: Ce + G };
  }, U = function(q) {
    var G = q.target, fe = G.value, Ce = Q(fe, q, Xo.event);
    Ce && h(q), F.current = void 0;
  }, K = function(q) {
    var G = q.target, fe = q.key, Ce = G.selectionStart, Ne = G.selectionEnd, me = G.value;
    me === void 0 && (me = "");
    var be;
    fe === "ArrowLeft" || fe === "Backspace" ? be = Math.max(Ce - 1, 0) : fe === "ArrowRight" ? be = Math.min(Ce + 1, me.length) : fe === "Delete" && (be = Ce);
    var je = 0;
    fe === "Delete" && Ce === Ne && (je = 1);
    var $e = fe === "ArrowLeft" || fe === "ArrowRight";
    if (be === void 0 || Ce !== Ne && !$e) {
      g(q), J(G, je);
      return;
    }
    var ve = be;
    if ($e) {
      var bt = fe === "ArrowLeft" ? "left" : "right";
      ve = H(me, be, bt), ve !== be && q.preventDefault();
    } else fe === "Delete" && !C(me[be]) ? ve = H(me, be, "right") : fe === "Backspace" && !C(me[be]) && (ve = H(me, be, "left"));
    ve !== be && _(G, ve, me), g(q), J(G, je);
  }, ae = function(q) {
    var G = q.target, fe = function() {
      var Ce = G.selectionStart, Ne = G.selectionEnd, me = G.value;
      if (me === void 0 && (me = ""), Ce === Ne) {
        var be = H(me, Ce);
        be !== Ce && _(G, be, me);
      }
    };
    fe(), requestAnimationFrame(function() {
      fe();
    }), m(q), J(G);
  }, he = function(q) {
    q.persist && q.persist();
    var G = q.target, fe = q.currentTarget;
    E.current = G, N.current.focusTimeout = setTimeout(function() {
      var Ce = G.selectionStart, Ne = G.selectionEnd, me = G.value;
      me === void 0 && (me = "");
      var be = H(me, Ce);
      be !== Ce && !(Ce === 0 && Ne === me.length) && _(G, be, me), v(Object.assign(Object.assign({}, q), { currentTarget: fe }));
    }, 0);
  }, se = function(q) {
    E.current = null, clearTimeout(N.current.focusTimeout), clearTimeout(N.current.setCaretTimeout), w(q);
  }, xe = V && Xx() ? "numeric" : void 0, le = Object.assign({ inputMode: xe }, R, {
    type: t,
    value: b,
    onChange: U,
    onKeyDown: K,
    onMouseUp: ae,
    onFocus: he,
    onBlur: se
  });
  if (n === "text")
    return r ? jn.createElement(jn.Fragment, null, r(b, R) || null) : jn.createElement("span", Object.assign({}, R, { ref: s }), b);
  if (o) {
    var Y = o;
    return jn.createElement(Y, Object.assign({}, le, { ref: s }));
  }
  return jn.createElement("input", Object.assign({}, le, { ref: s }));
}
function Ku(e, t) {
  var n = t.decimalScale, o = t.fixedDecimalScale, r = t.prefix;
  r === void 0 && (r = "");
  var s = t.suffix;
  s === void 0 && (s = "");
  var a = t.allowNegative, i = t.thousandsGroupStyle;
  if (i === void 0 && (i = "thousand"), e === "" || e === "-")
    return e;
  var c = Na(t), u = c.thousandSeparator, d = c.decimalSeparator, p = n !== 0 && e.indexOf(".") !== -1 || n && o, h = ic(e, a), g = h.beforeDecimal, m = h.afterDecimal, v = h.addNegation;
  return n !== void 0 && (m = uh(m, n, !!o)), u && (g = Ux(g, u, i)), r && (g = r + g), s && (m = m + s), v && (g = "-" + g), e = g + (p && d || "") + m, e;
}
function Na(e) {
  var t = e.decimalSeparator;
  t === void 0 && (t = ".");
  var n = e.thousandSeparator, o = e.allowedDecimalSeparators;
  return n === !0 && (n = ","), o || (o = [t, "."]), {
    decimalSeparator: t,
    thousandSeparator: n,
    allowedDecimalSeparators: o
  };
}
function o0(e, t) {
  e === void 0 && (e = "");
  var n = new RegExp("(-)"), o = new RegExp("(-)(.)*(-)"), r = n.test(e), s = o.test(e);
  return e = e.replace(/-/g, ""), r && !s && t && (e = "-" + e), e;
}
function r0(e, t) {
  return new RegExp("(^-)|[0-9]|" + ch(e), "g");
}
function s0(e, t, n) {
  return e === "" ? !0 : !t?.match(/\d/) && !n?.match(/\d/) && typeof e == "string" && !isNaN(Number(e));
}
function a0(e, t, n) {
  var o;
  t === void 0 && (t = Gx(e));
  var r = n.allowNegative, s = n.prefix;
  s === void 0 && (s = "");
  var a = n.suffix;
  a === void 0 && (a = "");
  var i = n.decimalScale, c = t.from, u = t.to, d = u.start, p = u.end, h = Na(n), g = h.allowedDecimalSeparators, m = h.decimalSeparator, v = e[p] === m;
  if ($r(e) && (e === s || e === a) && t.lastValue === "")
    return e;
  if (p - d === 1 && g.indexOf(e[d]) !== -1) {
    var w = i === 0 ? "" : m;
    e = e.substring(0, d) + w + e.substring(d + 1, e.length);
  }
  var x = function(E, N, O) {
    var I = !1, _ = !1;
    s.startsWith("-") ? I = !1 : E.startsWith("--") ? (I = !1, _ = !0) : a.startsWith("-") && E.length === a.length ? I = !1 : E[0] === "-" && (I = !0);
    var H = I ? 1 : 0;
    return _ && (H = 2), H && (E = E.substring(H), N -= H, O -= H), { value: E, start: N, end: O, hasNegation: I };
  }, j = x(e, d, p), C = j.hasNegation;
  o = j, e = o.value, d = o.start, p = o.end;
  var k = x(t.lastValue, c.start, c.end), R = k.start, M = k.end, D = k.value, b = e.substring(d, p);
  e.length && D.length && (R > D.length - a.length || M < s.length) && !(b && a.startsWith(b)) && (e = D);
  var T = 0;
  e.startsWith(s) ? T += s.length : d < s.length && (T = d), e = e.substring(T), p -= T;
  var $ = e.length, F = e.length - a.length;
  e.endsWith(a) ? $ = F : (p > F || p > e.length - a.length) && ($ = p), e = e.substring(0, $), e = o0(C ? "-" + e : e, r), e = (e.match(r0(m)) || []).join("");
  var B = e.indexOf(m);
  e = e.replace(new RegExp(ch(m), "g"), function(E, N) {
    return N === B ? "." : "";
  });
  var z = ic(e, r), L = z.beforeDecimal, V = z.afterDecimal, A = z.addNegation;
  return u.end - u.start < c.end - c.start && L === "" && v && !parseFloat(V) && (e = A ? "-" : ""), e;
}
function i0(e, t) {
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
function l0(e) {
  var t = Na(e), n = t.thousandSeparator, o = t.decimalSeparator, r = e.prefix;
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
function c0(e) {
  e = l0(e), e.decimalSeparator, e.allowedDecimalSeparators, e.thousandsGroupStyle;
  var t = e.suffix, n = e.allowNegative, o = e.allowLeadingZeros, r = e.onKeyDown;
  r === void 0 && (r = kn);
  var s = e.onBlur;
  s === void 0 && (s = kn);
  var a = e.thousandSeparator, i = e.decimalScale, c = e.fixedDecimalScale, u = e.prefix;
  u === void 0 && (u = "");
  var d = e.defaultValue, p = e.value, h = e.valueIsNumericString, g = e.onValueChange, m = ih(e, ["decimalSeparator", "allowedDecimalSeparators", "thousandsGroupStyle", "suffix", "allowNegative", "allowLeadingZeros", "onKeyDown", "onBlur", "thousandSeparator", "decimalScale", "fixedDecimalScale", "prefix", "defaultValue", "value", "valueIsNumericString", "onValueChange"]), v = Na(e), w = v.decimalSeparator, x = v.allowedDecimalSeparators, j = function(A) {
    return Ku(A, e);
  }, C = function(A, E) {
    return a0(A, E, e);
  }, k = Pn(p) ? d : p, R = h ?? s0(k, u, t);
  Pn(p) ? Pn(d) || (R = R || typeof d == "number") : R = R || typeof p == "number";
  var M = function(A) {
    return lh(A) ? A : (typeof A == "number" && (A = dh(A)), R && typeof i == "number" ? Uu(A, i, !!c) : A);
  }, D = ph(M(p), M(d), !!R, j, C, g), b = D[0], T = b.numAsString, $ = b.formattedValue, F = D[1], B = function(A) {
    var E = A.target, N = A.key, O = E.selectionStart, I = E.selectionEnd, _ = E.value;
    if (_ === void 0 && (_ = ""), (N === "Backspace" || N === "Delete") && I < u.length && _ !== "-") {
      A.preventDefault();
      return;
    }
    if (O !== I) {
      r(A);
      return;
    }
    N === "Backspace" && _[0] === "-" && O === u.length + 1 && n && qn(E, 1), i && c && (N === "Backspace" && _[O - 1] === w ? (qn(E, O - 1), A.preventDefault()) : N === "Delete" && _[O] === w && A.preventDefault()), x?.includes(N) && _[O] === w && qn(E, O + 1);
    var H = a === !0 ? "," : a;
    N === "Backspace" && _[O - 1] === H && qn(E, O - 1), N === "Delete" && _[O] === H && qn(E, O + 1), r(A);
  }, z = function(A) {
    var E = T;
    if (E.match(/\d/g) || (E = ""), o || (E = qx(E)), c && i && (E = Uu(E, i, c)), E !== T) {
      var N = Ku(E, e);
      F({
        formattedValue: N,
        value: E,
        floatValue: parseFloat(E)
      }, {
        event: A,
        source: Xo.event
      });
    }
    s(A);
  }, L = function(A) {
    return A === w ? !0 : $r(A);
  }, V = function(A) {
    var E = A.currentValue, N = A.lastValue, O = A.formattedValue, I = A.currentValueIndex, _ = A.formattedValueIndex, H = E[I], W = O[_], X = fh(N, E), ee = X.to, re = function(Q) {
      return C(Q).indexOf(".") + u.length;
    };
    return p === 0 && c && i && E[ee.start] === w && re(E) < I && re(O) > _ ? !1 : I >= ee.start && I < ee.end && x && x.includes(H) && W === w ? !0 : H === W;
  };
  return Object.assign(Object.assign({}, m), {
    value: $,
    valueIsNumericString: !1,
    isValidInputCharacter: L,
    isCharacterSame: V,
    onValueChange: F,
    format: j,
    removeFormatting: C,
    getCaretBoundary: function(A) {
      return i0(A, e);
    },
    onKeyDown: B,
    onBlur: z
  });
}
function u0(e) {
  var t = c0(e);
  return jn.createElement(n0, Object.assign({}, t));
}
function Yu(e, t) {
  return /\d/.test(e) || e === t;
}
function d0(e, t, n, o) {
  let r = 0;
  for (let s = 0; s < t && s < e.length; s += 1) Yu(e[s], o) && (r += 1);
  if (r === 0) return Math.min(t, n.length);
  for (let s = 0; s < n.length; s += 1) if (Yu(n[s], o) && (r -= 1, r === 0))
    return s + 1;
  return n.length;
}
function f0(e, t) {
  let n = 0;
  for (; t + n < e.length && /\d/.test(e[t + n]); ) n += 1;
  return n;
}
function p0(e, { decimalSeparator: t, thousandSeparator: n, allowedDecimalSeparators: o, thousandsGroupStyle: r }) {
  const s = new Set([...o, t].filter((g) => g.length === 1)), a = e.split(""), i = a.reduce((g, m, v) => (s.has(m) && g.push(v), g), []);
  if (i.length === 0) return e;
  const c = i[i.length - 1], u = a[c], d = i.filter((g) => a[g] === u).length, p = r === "wan" ? 4 : 3;
  let h = -1;
  return d === 1 && (u === t ? h = c : u === n ? h = f0(e, c + 1) === p ? -1 : c : h = c), a.map((g, m) => m === h ? t : s.has(g) && g !== n ? "" : g).join("");
}
function Xu({ direction: e, style: t, ...n }) {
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
var Hi = {
  root: "m_e2f5cd4e",
  controls: "m_95e17d22",
  control: "m_80b4b171"
};
const h0 = /^(0\.0*|-0(\.0*)?)$/, Gu = /^-?0\d+(\.\d+)?\.?$/, m0 = /\.\d*0$/, hh = /^-?\d+\.$/;
function Wi(e) {
  return typeof e == "string" && e !== "" && !Number.isNaN(Number(e));
}
function li(e) {
  return typeof e == "bigint";
}
function ci(e) {
  return typeof e == "number" ? e < Number.MAX_SAFE_INTEGER : e === "" || Wi(e) && Number(e) < Number.MAX_SAFE_INTEGER;
}
function mh(e, t) {
  return e === "" || e === "-" || !t && e.startsWith("-") ? !1 : /^-?\d+$/.test(e);
}
function ui(e, t) {
  return typeof e == "bigint" ? !0 : e === "" || mh(e, t);
}
function Sr(e) {
  if (!/^-?\d+$/.test(e)) return null;
  try {
    return BigInt(e);
  } catch {
    return null;
  }
}
function bs(e) {
  if (typeof e == "bigint") return e;
  if (typeof e == "number" && Number.isFinite(e) && Number.isInteger(e)) return BigInt(e);
}
function Ns(e, t, n) {
  return t !== void 0 && e < t ? t : n !== void 0 && e > n ? n : e;
}
function g0(e) {
  return e.toString().replace(".", "").length;
}
function v0(e, t) {
  return (typeof e == "number" ? e < Number.MAX_SAFE_INTEGER : !Number.isNaN(Number(e))) && !Number.isNaN(e) && g0(t) < 14 && t !== "";
}
function y0(e, t, n) {
  return e === void 0 ? !0 : (t === void 0 || e >= t) && (n === void 0 || e <= n);
}
const di = {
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
}, gh = Oe((e, { size: t }) => ({ controls: { "--ni-chevron-size": Be(t, "ni-chevron-size") } }));
function Zu(e, t) {
  return t ? `${e}.` : e;
}
function b0(e, t) {
  const n = hh.test(e), o = t.trim ? e.replace(/^0+(?=\d)/, "") : e, r = parseFloat(o);
  if (Number.isNaN(r)) return o;
  if (!t.clamp) return t.trim ? Zu(r, n) : e;
  const s = r > Number.MAX_SAFE_INTEGER && t.max !== void 0 ? t.max : Mn(r, t.min, t.max);
  return !t.trim && s === r ? e : Zu(s, n);
}
function w0(e, t) {
  if (e === "" || e === "-") return e;
  const n = Sr(e);
  return n === null ? e : t.clampBehavior === "blur" ? Ns(n, t.min, t.max) : n;
}
const Go = Vn((e) => {
  const t = ne([
    "Input",
    "InputWrapper",
    "NumberInput"
  ], di, e), { className: n, classNames: o, styles: r, unstyled: s, vars: a, onChange: i, onValueChange: c, value: u, defaultValue: d, max: p, min: h, step: g, hideControls: m, rightSection: v, isAllowed: w, clampBehavior: x, onBlur: j, allowDecimal: C, decimalScale: k, onKeyDown: R, onKeyDownCapture: M, handlersRef: D, startValue: b, disabled: T, rightSectionPointerEvents: $, allowNegative: F, readOnly: B, size: z, rightSectionWidth: L, stepHoldInterval: V, stepHoldDelay: A, allowLeadingZeros: E, withKeyboardEvents: N, trimLeadingZeroesOnBlur: O, allowedDecimalSeparators: I, selectAllOnFocus: _, onMinReached: H, onMaxReached: W, onFocus: X, attributes: ee, ref: re, ...Q } = t, J = F ?? !0, U = E ?? !0, K = Te({
    name: "NumberInput",
    classes: Hi,
    props: t,
    classNames: o,
    styles: r,
    unstyled: s,
    attributes: ee,
    vars: a,
    varsResolver: gh
  }), { resolvedClassNames: ae, resolvedStyles: he } = Gr({
    classNames: o,
    styles: r,
    props: t
  }), se = f.useRef(li(u) || li(d) ? "bigint" : "number");
  li(u) ? se.current = "bigint" : typeof u == "number" && (se.current = "number");
  const xe = se.current === "bigint", [le, Y] = Qe({
    value: u,
    defaultValue: d,
    finalValue: "",
    onChange: i
  }), q = A !== void 0 && V !== void 0, G = f.useRef(null), fe = f.useRef(null), Ce = f.useRef(0), Ne = typeof h == "number" ? h : void 0, me = typeof p == "number" ? p : void 0, be = typeof g == "number" ? g : di.step, je = typeof b == "number" ? b : di.startValue, $e = bs(h), ve = bs(p), bt = bs(g) ?? BigInt(1), Me = bs(b) ?? BigInt(0), wt = (te) => !mh(te, J) || U && Gu.test(te) ? te : Sr(te) ?? te, wo = (te) => {
    const pe = Number(te);
    return Number.isSafeInteger(pe) ? pe : void 0;
  }, Ot = (te, pe) => {
    pe.source === "event" && Y(xe ? wt(te.value) : v0(te.floatValue, te.value) && !h0.test(te.value) && !(U && Gu.test(te.value)) && !m0.test(te.value) && !hh.test(te.value) ? te.floatValue : te.value), c?.(te, pe);
  }, wn = (te) => {
    const pe = String(te).match(/(?:\.(\d+))?(?:[eE]([+-]?\d+))?$/);
    return pe ? Math.max(0, (pe[1] ? pe[1].length : 0) - (pe[2] ? +pe[2] : 0)) : 0;
  }, $t = (te) => {
    G.current && typeof te < "u" && G.current.setSelectionRange(te, te);
  }, xo = f.useRef(Os);
  xo.current = () => {
    if (xe) {
      if (!ui(le, J)) return;
      let Ye;
      const Xe = le;
      if (typeof Xe == "bigint") {
        const lt = Xe + bt;
        ve !== void 0 && lt > ve && W?.(), Ye = ve !== void 0 && lt > ve ? ve : lt;
      } else if (typeof Xe == "string" && Xe !== "") {
        const lt = Sr(Xe);
        if (lt === null) return;
        const Sn = lt + bt;
        ve !== void 0 && Sn > ve && W?.(), Ye = ve !== void 0 && Sn > ve ? ve : Sn;
      } else Ye = Ns(Me, $e, ve);
      const Ze = Ye.toString();
      Y(Ye), c?.({
        floatValue: wo(Ye),
        formattedValue: Ze,
        value: Ze
      }, { source: "increment" }), setTimeout(() => $t(G.current?.value.length), 0);
      return;
    }
    if (!ci(le)) return;
    let te;
    const pe = wn(le), Co = wn(be), jo = Math.max(pe, Co), xt = 10 ** jo;
    if (!Wi(le) && (typeof le != "number" || Number.isNaN(le))) te = Mn(je, Ne, me);
    else if (me !== void 0) {
      const Ye = (Math.round(Number(le) * xt) + Math.round(be * xt)) / xt;
      Ye > me && W?.(), te = Ye <= me ? Ye : me;
    } else te = (Math.round(Number(le) * xt) + Math.round(be * xt)) / xt;
    const ot = te.toFixed(jo);
    Y(parseFloat(ot)), c?.({
      floatValue: parseFloat(ot),
      formattedValue: ot,
      value: ot
    }, { source: "increment" }), setTimeout(() => $t(G.current?.value.length), 0);
  };
  const So = f.useRef(Os);
  So.current = () => {
    if (xe) {
      if (!ui(le, J)) return;
      let Xe;
      const Ze = $e !== void 0 ? $e : J ? void 0 : BigInt(0), lt = le;
      if (typeof lt == "bigint") {
        const ko = lt - bt;
        Ze !== void 0 && ko < Ze && H?.(), Xe = Ze !== void 0 && ko < Ze ? Ze : ko;
      } else if (typeof lt == "string" && lt !== "") {
        const ko = Sr(lt);
        if (ko === null) return;
        const qa = ko - bt;
        Ze !== void 0 && qa < Ze && H?.(), Xe = Ze !== void 0 && qa < Ze ? Ze : qa;
      } else Xe = Ns(Me, Ze, ve);
      const Sn = Xe.toString();
      Y(Xe), c?.({
        floatValue: wo(Xe),
        formattedValue: Sn,
        value: Sn
      }, { source: "decrement" }), setTimeout(() => $t(G.current?.value.length), 0);
      return;
    }
    if (!ci(le)) return;
    let te;
    const pe = Ne !== void 0 ? Ne : J ? Number.MIN_SAFE_INTEGER : 0, Co = wn(le), jo = wn(be), xt = Math.max(Co, jo), ot = 10 ** xt;
    if (!Wi(le) && typeof le != "number" || Number.isNaN(le)) te = Mn(je, pe, me);
    else {
      const Xe = (Math.round(Number(le) * ot) - Math.round(be * ot)) / ot;
      pe !== void 0 && Xe < pe && H?.(), te = pe !== void 0 && Xe < pe ? pe : Xe;
    }
    const Ye = te.toFixed(xt);
    Y(parseFloat(Ye)), c?.({
      floatValue: parseFloat(Ye),
      formattedValue: Ye,
      value: Ye
    }, { source: "decrement" }), setTimeout(() => $t(G.current?.value.length), 0);
  };
  const tt = (te) => {
    const pe = te.clipboardData.getData("text"), Co = Q.decimalSeparator || ".", jo = Q.thousandSeparator === !0 ? "," : Q.thousandSeparator === !1 ? void 0 : Q.thousandSeparator, xt = p0(pe, {
      decimalSeparator: Co,
      thousandSeparator: jo,
      allowedDecimalSeparators: I || [".", ","],
      thousandsGroupStyle: Q.thousandsGroupStyle
    });
    if (xt !== pe) {
      te.preventDefault();
      const ot = G.current;
      if (ot) {
        const Ye = ot.selectionStart ?? 0, Xe = ot.selectionEnd ?? 0, Ze = ot.value, lt = Ze.substring(0, Ye) + xt + Ze.substring(Xe);
        Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value")?.set?.call(ot, lt), ot.dispatchEvent(new Event("change", { bubbles: !0 }));
        const Sn = Ye + xt.length;
        setTimeout(() => $t(d0(lt, Sn, ot.value, Co)), 0);
      }
    }
    Q.onPaste?.(te);
  }, Kt = (te) => {
    R?.(te), !(B || !N) && (te.key === "ArrowUp" && (te.preventDefault(), xo.current?.()), te.key === "ArrowDown" && (te.preventDefault(), So.current?.()));
  }, fs = (te) => {
    if (M?.(te), te.key === "Backspace") {
      const pe = G.current;
      pe && pe.selectionStart === 0 && pe.selectionStart === pe.selectionEnd && (te.preventDefault(), window.setTimeout(() => $t(0), 0));
    }
  }, ps = (te) => {
    _ && window.setTimeout(() => G.current?.select(), 0), X?.(te);
  }, Ua = (te) => {
    let pe = le;
    xe ? (x === "blur" && typeof pe == "bigint" && (pe = Ns(pe, $e, ve)), O && typeof pe == "string" && (pe = w0(pe, {
      min: $e,
      max: ve,
      clampBehavior: x
    }))) : typeof pe == "number" ? x === "blur" && (pe = Mn(pe, Ne, me)) : typeof pe == "string" && (pe = b0(pe, {
      min: Ne,
      max: me,
      trim: !!O && wn(pe) < 15,
      clamp: x === "blur"
    })), le !== pe && Y(pe), j?.(te);
  };
  Hd(D, {
    increment: xo.current,
    decrement: So.current
  });
  const hs = (te) => {
    te ? xo.current?.() : So.current?.(), Ce.current += 1;
  }, qe = (te) => {
    if (hs(te), q) {
      const pe = typeof V == "number" ? V : V(Ce.current);
      fe.current = window.setTimeout(() => qe(te), pe);
    }
  }, nt = (te, pe) => {
    te.preventDefault(), G.current?.focus(), hs(pe), q && (fe.current = window.setTimeout(() => qe(pe), A));
  }, xn = () => {
    fe.current && window.clearTimeout(fe.current), fe.current = null, Ce.current = 0;
  }, Jm = /* @__PURE__ */ l.jsxs("div", {
    ...K("controls"),
    children: [/* @__PURE__ */ l.jsx(ao, {
      ...K("control"),
      tabIndex: -1,
      "aria-hidden": !0,
      disabled: T || typeof le == "number" && me !== void 0 && le >= me || typeof le == "bigint" && ve !== void 0 && le >= ve,
      mod: { direction: "up" },
      onMouseDown: (te) => te.preventDefault(),
      onPointerDown: (te) => {
        nt(te, !0);
      },
      onPointerUp: xn,
      onPointerLeave: xn,
      children: /* @__PURE__ */ l.jsx(Xu, { direction: "up" })
    }), /* @__PURE__ */ l.jsx(ao, {
      ...K("control"),
      tabIndex: -1,
      "aria-hidden": !0,
      disabled: T || typeof le == "number" && Ne !== void 0 && le <= Ne || typeof le == "bigint" && $e !== void 0 && le <= $e,
      mod: { direction: "down" },
      onMouseDown: (te) => te.preventDefault(),
      onPointerDown: (te) => {
        nt(te, !1);
      },
      onPointerUp: xn,
      onPointerLeave: xn,
      children: /* @__PURE__ */ l.jsx(Xu, { direction: "down" })
    })]
  });
  return /* @__PURE__ */ l.jsx(kt, {
    component: u0,
    allowNegative: F,
    className: en(Hi.root, n),
    size: z,
    ...Q,
    inputMode: xe ? "numeric" : "decimal",
    readOnly: B,
    disabled: T,
    value: typeof le == "bigint" ? le.toString() : le,
    getInputRef: ze(re, G),
    onValueChange: Ot,
    rightSection: m || B || !(xe ? ui(le, J) : ci(le)) ? v : v || Jm,
    classNames: ae,
    styles: he,
    unstyled: s,
    __staticSelector: "NumberInput",
    decimalScale: xe ? 0 : C ? k : 0,
    onPaste: tt,
    onFocus: ps,
    onKeyDown: Kt,
    onKeyDownCapture: fs,
    rightSectionPointerEvents: $ ?? (T ? "none" : void 0),
    rightSectionWidth: L ?? `var(--ni-right-section-width-${z || "sm"})`,
    allowLeadingZeros: E,
    allowedDecimalSeparators: I,
    onBlur: Ua,
    attributes: ee,
    isAllowed: (te) => {
      if (!(!w || w(te))) return !1;
      if (x !== "strict") return !0;
      if (!xe) return y0(te.floatValue, Ne, me);
      if (te.value === "" || te.value === "-") return !0;
      const pe = Sr(te.value);
      return pe === null ? !0 : ($e === void 0 || pe >= $e) && (ve === void 0 || pe <= ve);
    }
  });
});
Go.classes = {
  ...kt.classes,
  ...Hi
};
Go.varsResolver = gh;
Go.displayName = "@mantine/core/NumberInput";
const lc = f.createContext(null), cc = Vn(((e) => {
  const { value: t, defaultValue: n, onChange: o, size: r, wrapperProps: s, children: a, name: i, readOnly: c, disabled: u, ...d } = ne("RadioGroup", null, e), p = jt(i), [h, g] = Qe({
    value: t,
    defaultValue: n,
    finalValue: "",
    onChange: o
  }), m = (v) => !c && g(typeof v == "string" ? v : v.currentTarget.value);
  return /* @__PURE__ */ l.jsx(lc, {
    value: {
      value: h,
      onChange: m,
      size: r,
      name: p,
      disabled: u
    },
    children: /* @__PURE__ */ l.jsx(At.Wrapper, {
      size: r,
      ...s,
      ...d,
      labelElement: "div",
      __staticSelector: "RadioGroup",
      children: /* @__PURE__ */ l.jsx(Ap, {
        role: "radiogroup",
        children: a
      })
    })
  });
}));
cc.classes = At.Wrapper.classes;
cc.displayName = "@mantine/core/RadioGroup";
var vh = { card: "m_9dc8ae12" };
const yh = f.createContext(null), x0 = { withBorder: !0 }, bh = Oe((e, { radius: t }) => ({ card: { "--card-radius": mt(t) } })), Ta = ce((e) => {
  const t = ne("RadioCard", x0, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, checked: c, mod: u, withBorder: d, value: p, onClick: h, name: g, onKeyDown: m, attributes: v, ...w } = t, x = Te({
    name: "RadioCard",
    classes: vh,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: v,
    vars: i,
    varsResolver: bh,
    rootSelector: "card"
  }), { dir: j } = go(), C = f.use(lc), k = typeof c == "boolean" ? c : C?.value === p || !1, R = g || C?.name, M = (D) => {
    if (m?.(D), !!R && [
      "ArrowDown",
      "ArrowUp",
      "ArrowLeft",
      "ArrowRight"
    ].includes(D.nativeEvent.code)) {
      D.preventDefault();
      const b = Array.from(document.querySelectorAll(`[role="radio"][name="${R}"]`)), T = b.findIndex((B) => B === D.target), $ = T + 1 >= b.length ? 0 : T + 1, F = T - 1 < 0 ? b.length - 1 : T - 1;
      D.nativeEvent.code === "ArrowDown" && (b[$].focus(), b[$].click()), D.nativeEvent.code === "ArrowUp" && (b[F].focus(), b[F].click()), D.nativeEvent.code === "ArrowLeft" && (b[j === "ltr" ? F : $].focus(), b[j === "ltr" ? F : $].click()), D.nativeEvent.code === "ArrowRight" && (b[j === "ltr" ? $ : F].focus(), b[j === "ltr" ? $ : F].click());
    }
  };
  return /* @__PURE__ */ l.jsx(yh, {
    value: { checked: k },
    children: /* @__PURE__ */ l.jsx(ao, {
      mod: [{
        "with-border": d,
        checked: k
      }, u],
      ...x("card"),
      ...w,
      role: "radio",
      "aria-checked": k,
      name: R,
      onClick: (D) => {
        h?.(D), C?.onChange(p || "");
      },
      onKeyDown: M
    })
  });
});
Ta.displayName = "@mantine/core/RadioCard";
Ta.classes = vh;
Ta.varsResolver = bh;
var wh = {
  indicator: "m_717d7ff6",
  icon: "m_3e4da632",
  "indicator--outline": "m_2980836c"
};
const S0 = { icon: oh }, xh = Oe((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = ea({
    color: n || e.primaryColor,
    theme: e
  }), c = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { indicator: {
    "--radio-size": Be(o, "radio-size"),
    "--radio-radius": t === void 0 ? void 0 : mt(t),
    "--radio-color": s === "outline" ? c : Je(n, e),
    "--radio-icon-size": typeof o == "number" ? `calc(${Be(o, "radio-size")} * 0.4)` : Be(o, "radio-icon-size"),
    "--radio-icon-color": r ? Je(r, e) : Zr(a, e) ? sr({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), Ma = ce((e) => {
  const t = ne("RadioIndicator", S0, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, icon: c, radius: u, color: d, iconColor: p, autoContrast: h, checked: g, mod: m, variant: v, disabled: w, attributes: x, ...j } = t, C = Te({
    name: "RadioIndicator",
    classes: wh,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: x,
    vars: i,
    varsResolver: xh,
    rootSelector: "indicator"
  }), k = f.use(yh), R = typeof g == "boolean" ? g : k?.checked || !1;
  return /* @__PURE__ */ l.jsx(oe, {
    ...C("indicator", { variant: v }),
    variant: v,
    mod: [{
      checked: R,
      disabled: w
    }, m],
    ...j,
    children: /* @__PURE__ */ l.jsx(c, { ...C("icon") })
  });
});
Ma.displayName = "@mantine/core/RadioIndicator";
Ma.classes = wh;
Ma.varsResolver = xh;
var Sh = {
  root: "m_f3f1af94",
  inner: "m_89c4f5e4",
  icon: "m_f3ed6b2b",
  radio: "m_8a3dbb89",
  "radio--outline": "m_1bfe9d39"
};
const C0 = {
  labelPosition: "right",
  withErrorStyles: !0
}, Ch = Oe((e, { size: t, radius: n, color: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = ea({
    color: o || e.primaryColor,
    theme: e
  }), c = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { root: {
    "--radio-size": Be(t, "radio-size"),
    "--radio-radius": n === void 0 ? void 0 : mt(n),
    "--radio-color": s === "outline" ? c : Je(o, e),
    "--radio-icon-color": r ? Je(r, e) : Zr(a, e) ? sr({
      color: o,
      theme: e,
      autoContrast: a
    }) : void 0,
    "--radio-icon-size": Be(t, "radio-icon-size")
  } };
}), _n = ce((e) => {
  const t = ne("Radio", C0, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, id: c, size: u, label: d, labelPosition: p, description: h, error: g, radius: m, color: v, variant: w, disabled: x, wrapperProps: j, icon: C = oh, rootRef: k, iconColor: R, onChange: M, mod: D, attributes: b, withErrorStyles: T, checked: $, ...F } = t, B = Te({
    name: "Radio",
    classes: Sh,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: b,
    vars: i,
    varsResolver: Ch
  }), z = f.use(lc), L = z?.size ?? u, V = t.size ? u : L, { styleProps: A, rest: E } = of(F), N = jt(c), O = [
    h ? `${N}-description` : void 0,
    g && typeof g != "boolean" ? `${N}-error` : void 0,
    E["aria-describedby"]
  ].filter(Boolean).join(" ") || void 0, I = z ? z.value === E.value : void 0, _ = {
    checked: I ?? $,
    name: E.name ?? z?.name,
    onChange: (H) => {
      z?.onChange(H), M?.(H);
    },
    disabled: z?.disabled ?? x
  };
  return /* @__PURE__ */ l.jsx(nc, {
    ...B("root"),
    __staticSelector: "Radio",
    __stylesApiProps: t,
    id: N,
    size: V,
    labelPosition: p,
    label: d,
    description: h,
    error: g,
    disabled: _.disabled,
    classNames: n,
    styles: s,
    unstyled: a,
    "data-checked": (I ?? $) || void 0,
    variant: w,
    ref: k,
    mod: D,
    attributes: b,
    ...A,
    ...j,
    children: /* @__PURE__ */ l.jsxs(oe, {
      ...B("inner"),
      mod: { "label-position": p },
      children: [/* @__PURE__ */ l.jsx(oe, {
        ...B("radio", {
          focusable: !0,
          variant: w
        }),
        ...E,
        ..._,
        component: "input",
        mod: {
          error: !!g,
          "with-error-styles": T
        },
        id: N,
        type: "radio",
        "aria-describedby": O
      }), /* @__PURE__ */ l.jsx(C, {
        ...B("icon"),
        "aria-hidden": !0
      })]
    })
  });
});
_n.classes = Sh;
_n.varsResolver = Ch;
_n.displayName = "@mantine/core/Radio";
_n.Group = cc;
_n.Card = Ta;
_n.Indicator = Ma;
function j0({ offset: e, position: t, defaultOpened: n }) {
  const [o, r] = f.useState(n), s = f.useRef(null), { x: a, y: i, elements: c, refs: u, update: d, placement: p } = Il({
    placement: t,
    middleware: [Nl({
      crossAxis: !0,
      padding: 5,
      rootBoundary: "document"
    })]
  }), h = p.includes("right") ? e : t.includes("left") ? e * -1 : 0, g = p.includes("bottom") ? e : t.includes("top") ? e * -1 : 0, m = f.useCallback(({ clientX: v, clientY: w }) => {
    !Number.isFinite(v) || !Number.isFinite(w) || u.setPositionReference({ getBoundingClientRect() {
      return {
        width: 0,
        height: 0,
        x: v,
        y: w,
        left: v + h,
        top: w + g,
        right: v,
        bottom: w
      };
    } });
  }, [c.reference]);
  return f.useEffect(() => {
    if (u.floating.current) {
      const v = s.current;
      v.addEventListener("mousemove", m);
      const w = dn(u.floating.current);
      return w.forEach((x) => {
        x.addEventListener("scroll", d);
      }), () => {
        v.removeEventListener("mousemove", m), w.forEach((x) => {
          x.removeEventListener("scroll", d);
        });
      };
    }
  }, [
    c.reference,
    u.floating.current,
    d,
    m,
    o
  ]), {
    handleMouseMove: m,
    x: a,
    y: i,
    opened: o,
    setOpened: r,
    boundaryRef: s,
    floating: u.setFloating
  };
}
var Aa = {
  tooltip: "m_1b3c8819",
  arrow: "m_f898399f"
};
const k0 = {
  refProp: "ref",
  withinPortal: !0,
  offset: 10,
  position: "right",
  zIndex: Fn("popover")
}, jh = Oe((e, { radius: t, color: n }) => ({ tooltip: {
  "--tooltip-radius": t === void 0 ? void 0 : mt(t),
  "--tooltip-bg": n ? Je(n, e) : void 0,
  "--tooltip-color": n ? "var(--mantine-color-white)" : void 0
} })), Ia = ce((e) => {
  const t = ne("TooltipFloating", k0, e), { children: n, refProp: o, withinPortal: r, style: s, className: a, classNames: i, styles: c, unstyled: u, radius: d, color: p, label: h, offset: g, position: m, multiline: v, zIndex: w, disabled: x, defaultOpened: j, variant: C, vars: k, portalProps: R, attributes: M, ref: D, ...b } = t, T = rr(), $ = Te({
    name: "TooltipFloating",
    props: t,
    classes: Aa,
    className: a,
    style: s,
    classNames: i,
    styles: c,
    unstyled: u,
    attributes: M,
    rootSelector: "tooltip",
    vars: k,
    varsResolver: jh
  }), { handleMouseMove: F, x: B, y: z, opened: L, boundaryRef: V, floating: A, setOpened: E } = j0({
    offset: g,
    position: m,
    defaultOpened: j
  }), N = mo(n);
  if (!N) throw new Error("[@mantine/core] Tooltip.Floating component children should be an element or a component that accepts ref, fragments, strings, numbers and other primitive values are not supported");
  const O = ze(V, oa(N), D), I = N.props, _ = (W) => {
    I.onMouseEnter?.(W), F(W), E(!0);
  }, H = (W) => {
    I.onMouseLeave?.(W), E(!1);
  };
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(Uo, {
    ...R,
    withinPortal: r,
    children: /* @__PURE__ */ l.jsx(oe, {
      ...b,
      ...$("tooltip", { style: {
        ..._s(s, T),
        zIndex: w,
        display: !x && L ? "block" : "none",
        top: Number.isFinite(z) ? Math.round(z) : "",
        left: Number.isFinite(B) ? Math.round(B) : ""
      } }),
      variant: C,
      ref: A,
      mod: { multiline: v },
      children: h
    })
  }), f.cloneElement(N, {
    ...I,
    [o]: O,
    onMouseEnter: _,
    onMouseLeave: H
  })] });
});
Ia.classes = Aa;
Ia.varsResolver = jh;
Ia.displayName = "@mantine/core/TooltipFloating";
const kh = f.createContext({ withinGroup: !1 }), E0 = {
  openDelay: 0,
  closeDelay: 0
};
function uc(e) {
  const { openDelay: t, closeDelay: n, children: o } = ne("TooltipGroup", E0, e);
  return /* @__PURE__ */ l.jsx(kh, {
    value: { withinGroup: !0 },
    children: /* @__PURE__ */ l.jsx(Mb, {
      delay: {
        open: t,
        close: n
      },
      children: o
    })
  });
}
uc.displayName = "@mantine/core/TooltipGroup";
uc.extend = (e) => e;
function R0(e) {
  if (e === void 0) return {
    shift: !0,
    flip: !0
  };
  const t = { ...e };
  return e.shift === void 0 && (t.shift = !0), e.flip === void 0 && (t.flip = !0), t;
}
function P0(e) {
  const t = R0(e.middlewares), n = [_f(e.offset)];
  return t.shift && n.push(Nl(typeof t.shift == "boolean" ? { padding: 8 } : {
    padding: 8,
    ...t.shift
  })), t.flip && n.push(typeof t.flip == "boolean" ? _i() : _i(t.flip)), n.push(zf({
    element: e.arrowRef,
    padding: e.arrowOffset
  })), t.inline ? n.push(typeof t.inline == "boolean" ? Er() : Er(t.inline)) : e.inline && n.push(Er()), n;
}
function N0(e) {
  const [t, n] = f.useState(e.defaultOpened), o = typeof e.opened == "boolean" ? e.opened : t, r = f.use(kh).withinGroup, s = jt(), a = f.useCallback((R) => {
    n(R), R && w(s);
  }, [s]), { x: i, y: c, context: u, refs: d, placement: p, middlewareData: { arrow: { x: h, y: g } = {} } } = Il({
    strategy: e.strategy,
    placement: e.position,
    open: o,
    onOpenChange: a,
    middleware: P0(e),
    whileElementsMounted: $i
  }), { delay: m, currentId: v, setCurrentId: w } = Ab(u, { id: s }), { getReferenceProps: x, getFloatingProps: j } = zb([
    Nb(u, {
      enabled: e.events?.hover,
      delay: r ? m : {
        open: e.openDelay,
        close: e.closeDelay
      },
      mouseOnly: !e.events?.touch,
      handleClose: e.interactive ? Hb() : null
    }),
    _b(u, {
      enabled: e.events?.focus,
      visibleOnly: !0
    }),
    Bb(u, { role: "tooltip" }),
    Ob(u, { enabled: typeof e.opened > "u" })
  ]), C = f.useRef(p);
  qo(() => {
    C.current !== p && (C.current = p, e.onPositionChange?.(p));
  }, [p]);
  const k = o && v && v !== s;
  return {
    x: i,
    y: c,
    arrowX: h,
    arrowY: g,
    reference: d.setReference,
    floating: d.setFloating,
    getFloatingProps: j,
    getReferenceProps: x,
    isGroupPhase: k,
    opened: o,
    placement: p
  };
}
const T0 = {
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
  zIndex: Fn("popover"),
  middlewares: {
    flip: !0,
    shift: !0,
    inline: !1
  }
}, Eh = Oe((e, { radius: t, color: n, variant: o, autoContrast: r }) => {
  const s = e.variantColorResolver({
    theme: e,
    color: n || e.primaryColor,
    autoContrast: r,
    variant: o || "filled"
  });
  return { tooltip: {
    "--tooltip-radius": t === void 0 ? void 0 : mt(t),
    "--tooltip-bg": n ? s.background : void 0,
    "--tooltip-color": n ? s.color : void 0
  } };
}), dr = ce((e) => {
  const t = ne("Tooltip", T0, e), { children: n, position: o, refProp: r, label: s, openDelay: a, closeDelay: i, onPositionChange: c, opened: u, defaultOpened: d, withinPortal: p, radius: h, color: g, classNames: m, styles: v, unstyled: w, style: x, className: j, withArrow: C, arrowSize: k, arrowOffset: R, arrowRadius: M, arrowPosition: D, offset: b, transitionProps: T, multiline: $, events: F, interactive: B, zIndex: z, disabled: L, onClick: V, onMouseEnter: A, onMouseLeave: E, inline: N, variant: O, keepMounted: I, vars: _, portalProps: H, mod: W, floatingStrategy: X, middlewares: ee, autoContrast: re, attributes: Q, target: J, ref: U, ...K } = t, { dir: ae } = go(), he = f.useRef(null), se = N0({
    position: Yf(ae, o),
    closeDelay: i,
    openDelay: a,
    onPositionChange: c,
    opened: u,
    defaultOpened: d,
    events: F,
    interactive: B,
    arrowRef: he,
    arrowOffset: R,
    offset: typeof b == "number" ? b + (C ? k / 2 : 0) : b,
    inline: N,
    strategy: X,
    middlewares: ee
  });
  f.useEffect(() => {
    const me = J instanceof HTMLElement ? J : typeof J == "string" ? document.querySelector(J) : J?.current || null;
    me && se.reference(me);
  }, [J, se]);
  const xe = Te({
    name: "Tooltip",
    props: t,
    classes: Aa,
    className: j,
    style: x,
    classNames: m,
    styles: v,
    unstyled: w,
    attributes: Q,
    rootSelector: "tooltip",
    vars: _,
    varsResolver: Eh
  }), le = mo(n);
  if (!J && !le) throw new Error("[@mantine/core] Tooltip component children should be an element or a component that accepts ref, fragments, strings, numbers and other primitive values are not supported");
  const Y = xe("tooltip"), q = B && !L && !!se.opened, G = D === "merge" && C ? Kf({
    position: se.placement,
    dir: ae
  }) : void 0;
  if (J) {
    const me = Pu(T, {
      duration: 100,
      transition: "fade"
    });
    return /* @__PURE__ */ l.jsx(l.Fragment, { children: /* @__PURE__ */ l.jsx(Uo, {
      ...H,
      withinPortal: p,
      children: /* @__PURE__ */ l.jsx(Ko, {
        ...me,
        keepMounted: I,
        mounted: !L && !!se.opened,
        duration: se.isGroupPhase ? 10 : me.duration,
        children: (be) => /* @__PURE__ */ l.jsxs(oe, {
          ...K,
          "data-fixed": X === "fixed" || void 0,
          variant: O,
          mod: [{
            multiline: $,
            interactive: q
          }, W],
          ...Y,
          ...se.getFloatingProps({
            ref: se.floating,
            className: Y.className,
            style: {
              ...Y.style,
              ...be,
              ...G,
              zIndex: z,
              top: se.y ?? 0,
              left: se.x ?? 0
            }
          }),
          children: [s, /* @__PURE__ */ l.jsx(Hs, {
            ref: he,
            arrowX: se.arrowX,
            arrowY: se.arrowY,
            visible: C,
            position: se.placement,
            arrowSize: k,
            arrowOffset: R,
            arrowRadius: M,
            arrowPosition: D,
            ...xe("arrow")
          })]
        })
      })
    }) });
  }
  const fe = le.props, Ce = ze(se.reference, oa(le), U), Ne = Pu(T, {
    duration: 100,
    transition: "fade"
  });
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(Uo, {
    ...H,
    withinPortal: p,
    children: /* @__PURE__ */ l.jsx(Ko, {
      ...Ne,
      keepMounted: I,
      mounted: !L && !!se.opened,
      duration: se.isGroupPhase ? 10 : Ne.duration,
      children: (me) => /* @__PURE__ */ l.jsxs(oe, {
        ...K,
        "data-fixed": X === "fixed" || void 0,
        variant: O,
        mod: [{
          multiline: $,
          interactive: q
        }, W],
        ...se.getFloatingProps({
          ref: se.floating,
          className: xe("tooltip").className,
          style: {
            ...xe("tooltip").style,
            ...me,
            ...G,
            zIndex: z,
            top: se.y ?? 0,
            left: se.x ?? 0
          }
        }),
        children: [s, /* @__PURE__ */ l.jsx(Hs, {
          ref: he,
          arrowX: se.arrowX,
          arrowY: se.arrowY,
          visible: C,
          position: se.placement,
          arrowSize: k,
          arrowOffset: R,
          arrowRadius: M,
          arrowPosition: D,
          ...xe("arrow")
        })]
      })
    })
  }), f.cloneElement(le, se.getReferenceProps({
    onClick: V,
    onMouseEnter: A,
    onMouseLeave: E,
    onMouseMove: t.onMouseMove,
    onPointerDown: t.onPointerDown,
    onPointerEnter: t.onPointerEnter,
    ...fe,
    className: en(j, fe.className),
    [r]: Ce
  }))] });
});
dr.classes = Aa;
dr.varsResolver = Eh;
dr.displayName = "@mantine/core/Tooltip";
dr.Floating = Ia;
dr.Group = uc;
var Rh = {
  root: "m_cf365364",
  indicator: "m_9e182ccd",
  label: "m_1738fcb2",
  input: "m_1714d588",
  control: "m_69686b9b",
  innerLabel: "m_78882f40"
};
const M0 = { withItemsBorders: !0 }, Ph = Oe((e, { radius: t, color: n, transitionDuration: o, size: r, transitionTimingFunction: s }) => ({ root: {
  "--sc-radius": t === void 0 ? void 0 : mt(t),
  "--sc-color": n ? Je(n, e) : void 0,
  "--sc-shadow": n ? void 0 : "var(--mantine-shadow-xs)",
  "--sc-transition-duration": o === void 0 ? void 0 : `${o}ms`,
  "--sc-transition-timing-function": s,
  "--sc-padding": Be(r, "sc-padding"),
  "--sc-font-size": Ls(r)
} })), uo = Vn((e) => {
  const t = ne("SegmentedControl", M0, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, data: c, value: u, defaultValue: d, onChange: p, size: h, name: g, disabled: m, readOnly: v, fullWidth: w, orientation: x, radius: j, color: C, transitionDuration: k, transitionTimingFunction: R, variant: M, autoContrast: D, withItemsBorders: b, mod: T, attributes: $, ref: F, ...B } = t, z = Te({
    name: "SegmentedControl",
    props: t,
    classes: Rh,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: $,
    vars: i,
    varsResolver: Ph
  }), L = rr(), V = c.map((K) => Hv(K) ? {
    label: `${K}`,
    value: K
  } : K), A = Dv(), [E, N] = f.useState(Qc()), [O, I] = f.useState(null), [_, H] = f.useState({}), W = (K, ae) => {
    K === null || _[ae] === K || (_[ae] = K, H({ ..._ }));
  }, [X, ee] = Qe({
    value: u,
    defaultValue: d,
    finalValue: Array.isArray(c) ? V.find((K) => !K.disabled)?.value ?? c[0]?.value ?? null : null,
    onChange: p
  }), re = jt(g), Q = V.map((K) => `${K.value}`), J = V.map((K) => /* @__PURE__ */ f.createElement(oe, {
    ...z("control"),
    mod: {
      active: X === K.value,
      orientation: x
    },
    key: `${K.value}`
  }, /* @__PURE__ */ f.createElement("input", {
    ...z("input"),
    disabled: m || K.disabled,
    type: "radio",
    name: re,
    value: `${K.value}`,
    id: `${re}-${K.value}`,
    checked: X === K.value,
    onChange: () => !v && ee(K.value),
    "data-focus-ring": L.focusRing,
    key: `${K.value}-input`
  }), /* @__PURE__ */ f.createElement(oe, {
    component: "label",
    ...z("label"),
    mod: {
      active: X === K.value && !(m || K.disabled),
      disabled: m || K.disabled,
      "read-only": v
    },
    htmlFor: `${re}-${K.value}`,
    ref: (ae) => W(ae, `${K.value}`),
    __vars: { "--sc-label-color": C !== void 0 ? sr({
      color: C,
      theme: L,
      autoContrast: D
    }) : void 0 },
    key: `${K.value}-label`
  }, /* @__PURE__ */ l.jsx("span", {
    ...z("innerLabel"),
    children: K.label
  })))), U = ze(F, I);
  return ou(() => {
    N(Qc());
  }, [c.length]), ou(() => {
    H((K) => {
      const ae = {};
      return Q.forEach((he) => {
        he in K && (ae[he] = K[he]);
      }), Object.keys(ae).length === Object.keys(K).length ? K : ae;
    });
  }, [Q]), c.length === 0 ? null : /* @__PURE__ */ l.jsxs(oe, {
    ...z("root"),
    variant: M,
    size: h,
    ref: U,
    mod: [{
      "full-width": w,
      orientation: x,
      initialized: A,
      "with-items-borders": b
    }, T],
    ...B,
    role: "radiogroup",
    "data-disabled": m,
    children: [typeof X < "u" && /* @__PURE__ */ l.jsx(ha, {
      target: _[`${X}`],
      parent: O,
      component: "span",
      transitionDuration: "var(--sc-transition-duration)",
      ...z("indicator")
    }, E), J]
  });
});
uo.classes = Rh;
uo.varsResolver = Ph;
uo.displayName = "@mantine/core/SegmentedControl";
const A0 = {
  size: "sm",
  withCheckIcon: !0,
  allowDeselect: !0,
  checkIconPosition: "left",
  openOnFocus: !0
}, Fo = Vn((e) => {
  const t = ne([
    "Input",
    "InputWrapper",
    "Select"
  ], A0, e), { classNames: n, styles: o, unstyled: r, vars: s, dropdownOpened: a, defaultDropdownOpened: i, onDropdownClose: c, onDropdownOpen: u, onFocus: d, onBlur: p, onClick: h, onChange: g, data: m, value: v, defaultValue: w, selectFirstOptionOnChange: x, selectFirstOptionOnDropdownOpen: j, onOptionSubmit: C, comboboxProps: k, readOnly: R, disabled: M, filter: D, limit: b, withScrollArea: T, maxDropdownHeight: $, floatingHeight: F, size: B, searchable: z, rightSection: L, checkIconPosition: V, withCheckIcon: A, withAlignedLabels: E, nothingFoundMessage: N, name: O, form: I, searchValue: _, defaultSearchValue: H, onSearchChange: W, allowDeselect: X, error: ee, rightSectionPointerEvents: re, id: Q, clearable: J, clearSectionMode: U, clearButtonProps: K, hiddenInputProps: ae, renderOption: he, onClear: se, autoComplete: xe, scrollAreaProps: le, __defaultRightSection: Y, __clearSection: q, __clearable: G, chevronColor: fe, autoSelectOnBlur: Ce, openOnFocus: Ne, attributes: me, ...be } = t, je = f.useMemo(() => Cp(m), [m]), $e = f.useRef({}), ve = f.useMemo(() => jp(je), [je]), bt = jt(Q), [Me, wt, wo] = Qe({
    value: v,
    defaultValue: w,
    finalValue: null,
    onChange: g
  }), Ot = Me != null ? `${Me}` in ve ? ve[`${Me}`] : $e.current[`${Me}`] : void 0, wn = Mv(Ot), [$t, xo, So] = Qe({
    value: _,
    defaultValue: H,
    finalValue: Ot ? Ot.label : "",
    onChange: W
  }), tt = Jl({
    opened: a,
    defaultOpened: i,
    onDropdownOpen: () => {
      u?.(), j ? tt.selectFirstOption() : tt.updateSelectedOptionIndex("active", { scrollIntoView: !0 });
    },
    onDropdownClose: () => {
      c?.(), setTimeout(tt.resetSelectedOption, 0);
    }
  }), Kt = (qe) => {
    xo(qe), tt.resetSelectedOption();
  }, { resolvedClassNames: fs, resolvedStyles: ps } = Gr({
    props: t,
    styles: o,
    classNames: n
  });
  f.useEffect(() => {
    x && tt.selectFirstOption();
  }, [x, $t]), f.useEffect(() => {
    v === null && Kt(""), v != null && Ot && (wn?.value !== Ot.value || wn?.label !== Ot.label) && Kt(Ot.label);
  }, [v, Ot]), f.useEffect(() => {
    !wo && !So && Kt(Me != null ? `${Me}` in ve ? ve[`${Me}`]?.label : $e.current[`${Me}`]?.label || "" : "");
  }, [ve, Me]), f.useEffect(() => {
    Me && `${Me}` in ve && ($e.current[`${Me}`] = ve[`${Me}`]);
  }, [ve, Me]);
  const Ua = /* @__PURE__ */ l.jsx(Ee.ClearButton, {
    ...K,
    onClear: () => {
      wt(null, null), Kt(""), se?.();
    }
  }), hs = J && Me != null && !M && !R;
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsxs(Ee, {
    store: tt,
    __staticSelector: "Select",
    classNames: fs,
    styles: ps,
    unstyled: r,
    readOnly: R,
    size: B,
    attributes: me,
    floatingHeight: F,
    keepMounted: Ce,
    onOptionSubmit: (qe) => {
      C?.(qe);
      const nt = X && `${ve[qe].value}` == `${Me}` ? null : ve[qe], xn = nt ? nt.value : null;
      xn !== Me && wt(xn, nt), !wo && Kt(xn != null && nt?.label || ""), tt.closeDropdown();
    },
    ...k,
    children: [/* @__PURE__ */ l.jsx(Ee.Target, {
      targetType: z ? "input" : "button",
      autoComplete: xe,
      withExpandedAttribute: !0,
      children: /* @__PURE__ */ l.jsx(kt, {
        id: bt,
        __defaultRightSection: /* @__PURE__ */ l.jsx(Ee.Chevron, {
          size: B,
          error: ee,
          unstyled: r,
          color: fe
        }),
        __clearSection: Ua,
        __clearable: hs,
        __clearSectionMode: U,
        rightSection: L,
        rightSectionPointerEvents: re || "none",
        ...be,
        size: B,
        __staticSelector: "Select",
        disabled: M,
        readOnly: R || !z,
        value: $t,
        onChange: (qe) => {
          if (gx(qe)) {
            if (!R) {
              const nt = zx(ve, qe.currentTarget.value);
              nt && `${nt.value}` != `${Me}` && (wt(nt.value, nt), !wo && Kt(nt.label));
            }
            return;
          }
          Kt(qe.currentTarget.value), tt.openDropdown(), x && tt.selectFirstOption();
        },
        onFocus: (qe) => {
          Ne && z && tt.openDropdown(), d?.(qe);
        },
        onBlur: (qe) => {
          Ce && tt.clickSelectedOption(), tt.closeDropdown();
          const nt = Me != null && (`${Me}` in ve ? ve[`${Me}`] : $e.current[`${Me}`]);
          Kt(nt && nt.label || ""), p?.(qe);
        },
        onClick: (qe) => {
          z ? tt.openDropdown() : tt.toggleDropdown(), h?.(qe);
        },
        classNames: fs,
        styles: ps,
        unstyled: r,
        pointer: !z,
        error: ee,
        attributes: me
      })
    }), /* @__PURE__ */ l.jsx(mx, {
      data: je,
      hidden: R || M,
      filter: D,
      search: $t,
      limit: b,
      hiddenWhenEmpty: !N,
      withScrollArea: T,
      maxDropdownHeight: $,
      filterOptions: !!z && Ot?.label !== $t,
      value: Me,
      checkIconPosition: V,
      withCheckIcon: A,
      withAlignedLabels: E,
      nothingFoundMessage: N,
      unstyled: r,
      labelId: be.label ? `${bt}-label` : void 0,
      "aria-label": be.label ? void 0 : be["aria-label"],
      renderOption: he,
      scrollAreaProps: le
    })]
  }), /* @__PURE__ */ l.jsx(Ee.HiddenInput, {
    value: Me,
    name: O,
    form: I,
    disabled: M,
    ...ae
  })] });
});
Fo.classes = {
  ...kt.classes,
  ...Ee.classes
};
Fo.displayName = "@mantine/core/Select";
const [I0, L0] = sn("Table component was not found in the tree");
var ns = {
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
function D0(e, t) {
  if (!t) return;
  const n = {};
  return t.columnBorder && e.withColumnBorders && (n["data-with-column-border"] = !0), t.rowBorder && e.withRowBorders && (n["data-with-row-border"] = !0), t.striped && e.striped && (n["data-striped"] = e.striped), t.highlightOnHover && e.highlightOnHover && (n["data-hover"] = !0), t.captionSide && e.captionSide && (n["data-side"] = e.captionSide), t.stickyHeader && e.stickyHeader && (n["data-sticky"] = !0), n;
}
function vo(e, t) {
  const n = `Table${e.charAt(0).toUpperCase()}${e.slice(1)}`, o = ce((r) => {
    const s = ne(n, {}, r), { classNames: a, className: i, style: c, styles: u, ...d } = s, p = L0();
    return /* @__PURE__ */ l.jsx(oe, {
      component: e,
      ...D0(p, t),
      ...p.getStyles(e, {
        className: i,
        classNames: a,
        style: c,
        styles: u,
        props: s
      }),
      ...d
    });
  });
  return o.displayName = `@mantine/core/${n}`, o.classes = ns, o;
}
const Ui = vo("th", { columnBorder: !0 }), Nh = vo("td", { columnBorder: !0 }), Ts = vo("tr", {
  rowBorder: !0,
  striped: !0,
  highlightOnHover: !0
}), Th = vo("thead", { stickyHeader: !0 }), Mh = vo("tbody"), Ah = vo("tfoot"), Ih = vo("caption", { captionSide: !0 }), O0 = { type: "scrollarea" }, Lh = Oe((e, { minWidth: t, maxHeight: n, type: o }) => ({ scrollContainer: {
  "--table-min-width": Ie(t),
  "--table-max-height": Ie(n),
  "--table-overflow": o === "native" ? "auto" : void 0
} })), La = ce((e) => {
  const t = ne("TableScrollContainer", O0, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, children: c, minWidth: u, maxHeight: d, type: p, scrollAreaProps: h, attributes: g, ...m } = t, v = Te({
    name: "TableScrollContainer",
    classes: ns,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: g,
    vars: i,
    varsResolver: Lh,
    rootSelector: "scrollContainer"
  });
  return /* @__PURE__ */ l.jsx(oe, {
    component: p === "scrollarea" ? Hn : "div",
    ...p === "scrollarea" ? d ? {
      offsetScrollbars: "xy",
      ...h
    } : {
      offsetScrollbars: "x",
      ...h
    } : {},
    ...v("scrollContainer"),
    ...m,
    children: /* @__PURE__ */ l.jsx("div", {
      ...v("scrollContainerInner"),
      children: c
    })
  });
});
La.classes = ns;
La.varsResolver = Lh;
La.displayName = "@mantine/core/TableScrollContainer";
function dc({ data: e }) {
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    e.caption && /* @__PURE__ */ l.jsx(Ih, { children: e.caption }),
    e.head && /* @__PURE__ */ l.jsx(Th, { children: /* @__PURE__ */ l.jsx(Ts, { children: e.head.map((t, n) => /* @__PURE__ */ l.jsx(Ui, { children: t }, n)) }) }),
    e.body && /* @__PURE__ */ l.jsx(Mh, { children: e.body.map((t, n) => /* @__PURE__ */ l.jsx(Ts, { children: t.map((o, r) => /* @__PURE__ */ l.jsx(Nh, { children: o }, r)) }, n)) }),
    e.foot && /* @__PURE__ */ l.jsx(Ah, { children: /* @__PURE__ */ l.jsx(Ts, { children: e.foot.map((t, n) => /* @__PURE__ */ l.jsx(Ui, { children: t }, n)) }) })
  ] });
}
dc.displayName = "@mantine/core/TableDataRenderer";
const $0 = {
  withRowBorders: !0,
  verticalSpacing: 7
}, Dh = Oe((e, { layout: t, captionSide: n, horizontalSpacing: o, verticalSpacing: r, borderColor: s, stripedColor: a, highlightOnHoverColor: i, striped: c, highlightOnHover: u, stickyHeaderOffset: d, stickyHeader: p }) => ({ table: {
  "--table-layout": t,
  "--table-caption-side": n,
  "--table-horizontal-spacing": Ir(o),
  "--table-vertical-spacing": Ir(r),
  "--table-border-color": s ? Je(s, e) : void 0,
  "--table-striped-color": c && a ? Je(a, e) : void 0,
  "--table-highlight-on-hover-color": u && i ? Je(i, e) : void 0,
  "--table-sticky-header-offset": p ? Ie(d) : void 0
} })), at = ce((e) => {
  const t = ne("Table", $0, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, horizontalSpacing: c, verticalSpacing: u, captionSide: d, stripedColor: p, highlightOnHoverColor: h, striped: g, highlightOnHover: m, withColumnBorders: v, withRowBorders: w, withTableBorder: x, borderColor: j, layout: C, data: k, children: R, stickyHeader: M, stickyHeaderOffset: D, mod: b, tabularNums: T, attributes: $, ...F } = t, B = Te({
    name: "Table",
    props: t,
    className: o,
    style: r,
    classes: ns,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: $,
    rootSelector: "table",
    vars: i,
    varsResolver: Dh,
    stable: !0
  }), z = g === !0 ? "odd" : g || void 0, L = d || "bottom", V = f.useMemo(() => ({
    getStyles: B,
    stickyHeader: M,
    striped: z,
    highlightOnHover: m,
    withColumnBorders: v,
    withRowBorders: w,
    captionSide: L
  }), [
    B,
    M,
    z,
    m,
    v,
    w,
    L
  ]);
  return /* @__PURE__ */ l.jsx(I0, {
    value: V,
    children: /* @__PURE__ */ l.jsx(oe, {
      component: "table",
      mod: [{
        withTableBorder: x,
        tabularNums: T
      }, b],
      ...B("table"),
      ...F,
      children: R || !!k && /* @__PURE__ */ l.jsx(dc, { data: k })
    })
  });
});
at.classes = ns;
at.varsResolver = Dh;
at.displayName = "@mantine/core/Table";
at.Td = Nh;
at.Th = Ui;
at.Tr = Ts;
at.Thead = Th;
at.Tbody = Mh;
at.Tfoot = Ah;
at.Caption = Ih;
at.ScrollContainer = La;
at.DataRenderer = dc;
const [_0, fc] = sn("Tabs component was not found in the tree");
var os = {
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
const pc = ce((e) => {
  const t = ne("TabsList", null, e), { children: n, className: o, grow: r, justify: s, classNames: a, styles: i, style: c, mod: u, ...d } = t, p = fc();
  return /* @__PURE__ */ l.jsx(oe, {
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
    }, u],
    "aria-orientation": p.orientation,
    __vars: { "--tabs-justify": s },
    ...d,
    children: n
  });
});
pc.classes = os;
pc.displayName = "@mantine/core/TabsList";
const hc = ce((e) => {
  const t = ne("TabsPanel", null, e), { children: n, className: o, value: r, classNames: s, styles: a, style: i, mod: c, keepMounted: u, ...d } = t, p = vl(), h = fc();
  f.useEffect(() => (h.setMountedPanel(r, !0), () => {
    h.setMountedPanel(r, !1);
  }), [r]);
  const g = h.value === r, m = h.keepMounted || u, v = h.keepMountedMode !== "display-none", w = m && v && p !== "test" ? /* @__PURE__ */ l.jsx(f.Activity, {
    mode: g ? "visible" : "hidden",
    children: n
  }) : m || g ? n : null;
  return /* @__PURE__ */ l.jsx(oe, {
    ...h.getStyles("panel", {
      className: o,
      classNames: s,
      styles: a,
      style: [i, g ? void 0 : { display: "none" }],
      props: t
    }),
    mod: [{ orientation: h.orientation }, c],
    role: "tabpanel",
    id: h.getPanelId(r),
    "aria-labelledby": h.getTabId(r),
    ...d,
    children: w
  });
});
hc.classes = os;
hc.displayName = "@mantine/core/TabsPanel";
const mc = ce((e) => {
  const t = ne("TabsTab", null, e), { className: n, children: o, rightSection: r, leftSection: s, value: a, onClick: i, onKeyDown: c, disabled: u, color: d, style: p, classNames: h, styles: g, vars: m, mod: v, tabIndex: w, ...x } = t, j = rr(), { dir: C } = go(), k = fc(), R = a === k.value, M = (b) => {
    k.onChange(k.allowTabDeactivation && a === k.value ? null : a), i?.(b);
  }, D = {
    classNames: h,
    styles: g,
    props: t
  };
  return /* @__PURE__ */ l.jsxs(ao, {
    ...k.getStyles("tab", {
      className: n,
      style: p,
      variant: k.variant,
      ...D
    }),
    disabled: u,
    unstyled: k.unstyled,
    variant: k.variant,
    mod: [{
      active: R,
      disabled: u,
      orientation: k.orientation,
      inverted: k.inverted,
      placement: k.orientation === "vertical" && k.placement
    }, v],
    role: "tab",
    id: k.getTabId(a),
    "aria-selected": R,
    tabIndex: w !== void 0 ? w : R || k.value === null ? 0 : -1,
    "aria-controls": k.mountedPanels.current.has(a) ? k.getPanelId(a) : void 0,
    onClick: M,
    __vars: { "--tabs-color": d ? Je(d, j) : void 0 },
    onKeyDown: rf({
      siblingSelector: '[role="tab"]',
      parentSelector: '[role="tablist"]',
      activateOnFocus: k.activateTabWithKeyboard,
      loop: k.loop,
      orientation: k.orientation || "horizontal",
      dir: C,
      onKeyDown: c
    }),
    ...x,
    children: [
      s && /* @__PURE__ */ l.jsx("span", {
        ...k.getStyles("tabSection", D),
        "data-position": "left",
        children: s
      }),
      o && /* @__PURE__ */ l.jsx("span", {
        ...k.getStyles("tabLabel", D),
        children: o
      }),
      r && /* @__PURE__ */ l.jsx("span", {
        ...k.getStyles("tabSection", D),
        "data-position": "right",
        children: r
      })
    ]
  });
});
mc.classes = os;
mc.displayName = "@mantine/core/TabsTab";
const Ju = "Tabs.Tab or Tabs.Panel component was rendered with invalid value or without value", z0 = {
  keepMounted: !0,
  keepMountedMode: "activity",
  orientation: "horizontal",
  loop: !0,
  activateTabWithKeyboard: !0,
  variant: "default",
  placement: "left"
}, Oh = Oe((e, { radius: t, color: n, autoContrast: o }) => ({ root: {
  "--tabs-radius": mt(t),
  "--tabs-color": Je(n, e),
  "--tabs-text-color": Zr(o, e) ? sr({
    color: n,
    theme: e,
    autoContrast: o
  }) : void 0
} })), vt = ce((e) => {
  const t = ne("Tabs", z0, e), { defaultValue: n, value: o, onChange: r, orientation: s, children: a, loop: i, id: c, activateTabWithKeyboard: u, allowTabDeactivation: d, variant: p, color: h, radius: g, inverted: m, placement: v, keepMounted: w, keepMountedMode: x, classNames: j, styles: C, unstyled: k, className: R, style: M, vars: D, autoContrast: b, mod: T, attributes: $, ...F } = t, B = jt(c), z = f.useRef(/* @__PURE__ */ new Set()), L = Ev(), V = f.useCallback((O, I) => {
    const _ = z.current;
    I && !_.has(O) ? (_.add(O), L()) : !I && _.has(O) && (_.delete(O), L());
  }, []), [A, E] = Qe({
    value: o,
    defaultValue: n,
    finalValue: null,
    onChange: r
  }), N = Te({
    name: "Tabs",
    props: t,
    classes: os,
    className: R,
    style: M,
    classNames: j,
    styles: C,
    unstyled: k,
    attributes: $,
    vars: D,
    varsResolver: Oh
  });
  return /* @__PURE__ */ l.jsx(_0, {
    value: {
      placement: v,
      value: A,
      orientation: s,
      id: B,
      loop: i,
      activateTabWithKeyboard: u,
      getTabId: Ds(`${B}-tab`, Ju),
      getPanelId: Ds(`${B}-panel`, Ju),
      onChange: E,
      allowTabDeactivation: d,
      variant: p,
      color: h,
      radius: g,
      inverted: m,
      keepMounted: w,
      keepMountedMode: x,
      unstyled: k,
      getStyles: N,
      mountedPanels: z,
      setMountedPanel: V
    },
    children: /* @__PURE__ */ l.jsx(oe, {
      id: B,
      variant: p,
      mod: [{
        orientation: s,
        inverted: s === "horizontal" && m,
        placement: s === "vertical" && v
      }, T],
      ...N("root"),
      ...F,
      children: a
    })
  });
});
vt.classes = os;
vt.varsResolver = Oh;
vt.displayName = "@mantine/core/Tabs";
vt.Tab = mc;
vt.Panel = hc;
vt.List = pc;
const et = ce((e) => {
  const t = ne([
    "Input",
    "InputWrapper",
    "TextInput"
  ], null, e);
  return /* @__PURE__ */ l.jsx(kt, {
    component: "input",
    ...t,
    __staticSelector: "TextInput"
  });
});
et.classes = kt.classes;
et.displayName = "@mantine/core/TextInput";
function _r(e, t) {
  for (const n of t) {
    if (n.value === e) return n;
    if (Array.isArray(n.children)) {
      const o = _r(e, n.children);
      if (o) return o;
    }
  }
  return null;
}
function Ws(e, t, n = []) {
  const o = _r(e, t);
  return o ? !Array.isArray(o.children) || o.children.length === 0 ? [o.value] : (o.children.forEach((r) => {
    Array.isArray(r.children) && r.children.length > 0 ? Ws(r.value, t, n) : n.push(r.value);
  }), n) : n;
}
function $h(e) {
  return e.reduce((t, n) => (Array.isArray(n.children) && n.children.length > 0 ? t.push(...$h(n.children)) : t.push(n.value), t), []);
}
function Da(e, t, n = []) {
  const o = [];
  for (const r of e) if (Array.isArray(r.children) && r.children.length > 0) {
    const s = Da(r.children, t, n);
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
function F0(e, t, n) {
  return n.length === 0 ? !1 : n.includes(e) ? !0 : Da(t, n).result.some((o) => o.value === e && o.checked);
}
const B0 = hf(F0);
function V0(e, t, n) {
  return n.length === 0 ? !1 : Da(t, n).result.some((o) => o.value === e && o.indeterminate);
}
const H0 = hf(V0);
function _h(e, t, n, o = {}) {
  return t.forEach((r) => {
    o[r.value] = r.value in e ? e[r.value] : r.value === n, Array.isArray(r.children) && _h(e, r.children, n, o);
  }), o;
}
function W0(e, t, n) {
  if (n) return e;
  const o = [];
  return e.forEach((r) => o.push(...Ws(r, t))), Array.from(new Set(o));
}
function zh(e) {
  const t = [];
  for (const n of e)
    t.push(n.value), Array.isArray(n.children) && n.children.length > 0 && t.push(...zh(n.children));
  return t;
}
function Fh({ initialSelectedState: e = [], expandedState: t, initialCheckedState: n = [], checkedState: o, initialExpandedState: r = {}, selectedState: s, multiple: a = !1, onNodeCollapse: i, onNodeExpand: c, onCheckedStateChange: u, onSelectedStateChange: d, onExpandedStateChange: p, onLoadChildren: h, checkStrictly: g = !1 } = {}) {
  const [m, v] = f.useState([]), [w, x] = Qe({
    value: t,
    defaultValue: r,
    finalValue: {},
    onChange: p
  }), [j, C] = Qe({
    value: s,
    defaultValue: e,
    finalValue: [],
    onChange: d
  }), [k, R] = Qe({
    value: o,
    defaultValue: n,
    finalValue: [],
    onChange: u
  }), [M, D] = f.useState(null), b = f.useRef(/* @__PURE__ */ new Set()), T = f.useRef(/* @__PURE__ */ new Set()), [$, F] = f.useState([]), [B, z] = f.useState({}), L = f.useCallback((Y) => {
    x(_h(w, Y, j)), R(W0(k, Y, g)), v(Y);
  }, [
    j,
    k,
    w,
    g
  ]), V = f.useCallback(async (Y) => {
    if (h && !(b.current.has(Y) || T.current.has(Y))) {
      b.current.add(Y), F(Array.from(b.current)), z((q) => {
        if (!(Y in q)) return q;
        const G = { ...q };
        return delete G[Y], G;
      });
      try {
        await h(Y), T.current.add(Y);
      } catch (q) {
        const G = q instanceof Error ? q : new Error(String(q));
        z((fe) => ({
          ...fe,
          [Y]: G
        }));
      } finally {
        b.current.delete(Y), F(Array.from(b.current));
      }
    }
  }, [h]), A = f.useCallback((Y) => {
    if (!h) return;
    const q = _r(Y, m);
    q && q.hasChildren && !Array.isArray(q.children) && V(Y);
  }, [
    h,
    m,
    V
  ]), E = f.useCallback((Y) => {
    const q = {
      ...w,
      [Y]: !w[Y]
    };
    q[Y] ? c?.(Y) : i?.(Y), q[Y] && A(Y), x(q);
  }, [
    i,
    c,
    w,
    A
  ]), N = f.useCallback((Y) => {
    w[Y] !== !1 && i?.(Y), x({
      ...w,
      [Y]: !1
    });
  }, [i, w]), O = f.useCallback((Y) => {
    w[Y] !== !0 && c?.(Y), A(Y), x({
      ...w,
      [Y]: !0
    });
  }, [
    c,
    w,
    A
  ]), I = f.useCallback(() => {
    const Y = { ...w };
    Object.keys(Y).forEach((q) => {
      Y[q] = !0, A(q);
    }), x(Y);
  }, [w, A]), _ = f.useCallback(() => {
    const Y = { ...w };
    Object.keys(Y).forEach((q) => {
      Y[q] = !1;
    }), x(Y);
  }, [w]), H = f.useCallback((Y) => {
    if (!a)
      return j.includes(Y) ? (D(null), []) : (D(Y), [Y]);
    if (j.includes(Y))
      return D(null), j.filter((q) => q !== Y);
    D(Y), C([...j, Y]);
  }, [j]), W = f.useCallback((Y) => {
    D(Y), C(a ? j.includes(Y) ? j : [...j, Y] : [Y]);
  }, [j]), X = f.useCallback((Y) => {
    M === Y && D(null), C(j.filter((q) => q !== Y));
  }, [j]), ee = f.useCallback(() => {
    C([]), D(null);
  }, []), re = f.useCallback((Y) => {
    if (g)
      k.includes(Y) || R([...k, Y]);
    else {
      const q = Ws(Y, m);
      R(Array.from(/* @__PURE__ */ new Set([...k, ...q])));
    }
  }, [
    m,
    k,
    g
  ]), Q = f.useCallback((Y) => {
    if (g) R(k.filter((q) => q !== Y));
    else {
      const q = Ws(Y, m);
      R(k.filter((G) => !q.includes(G)));
    }
  }, [
    m,
    k,
    g
  ]), J = f.useCallback(() => {
    R(g ? zh(m) : $h(m));
  }, [m, g]), U = f.useCallback(() => {
    R([]);
  }, []), K = f.useCallback(() => g ? k.map((Y) => {
    const q = _r(Y, m);
    return {
      checked: !0,
      indeterminate: !1,
      value: Y,
      hasChildren: q ? Array.isArray(q.children) && q.children.length > 0 || !!q.hasChildren : !1
    };
  }) : Da(m, k).result, [
    g,
    k,
    m
  ]), ae = f.useCallback((Y) => g ? k.includes(Y) : B0(Y, m, k), [
    g,
    k,
    m
  ]), he = f.useCallback((Y) => g ? !1 : H0(Y, m, k), [
    g,
    k,
    m
  ]), se = f.useCallback((Y) => $.includes(Y), [$]), xe = f.useCallback((Y) => B[Y] || null, [B]), le = f.useCallback((Y) => {
    T.current.delete(Y), z((q) => {
      if (!(Y in q)) return q;
      const G = { ...q };
      return delete G[Y], G;
    });
  }, []);
  return f.useMemo(() => ({
    checkStrictly: g,
    multiple: a,
    expandedState: w,
    selectedState: j,
    checkedState: k,
    anchorNode: M,
    initialize: L,
    toggleExpanded: E,
    collapse: N,
    expand: O,
    expandAllNodes: I,
    collapseAllNodes: _,
    setExpandedState: x,
    checkNode: re,
    uncheckNode: Q,
    checkAllNodes: J,
    uncheckAllNodes: U,
    setCheckedState: R,
    toggleSelected: H,
    select: W,
    deselect: X,
    clearSelected: ee,
    setSelectedState: C,
    getCheckedNodes: K,
    isNodeChecked: ae,
    isNodeIndeterminate: he,
    isNodeLoading: se,
    getNodeLoadError: xe,
    loadNode: V,
    invalidateNode: le
  }), [
    g,
    a,
    w,
    j,
    k,
    M,
    L,
    E,
    N,
    O,
    I,
    _,
    x,
    re,
    Q,
    J,
    U,
    R,
    H,
    W,
    X,
    ee,
    C,
    K,
    ae,
    he,
    se,
    xe,
    V,
    le
  ]);
}
function U0(e, t, n) {
  const o = _r(t, e);
  if (!o || !o.children) return !1;
  function r(s) {
    for (const a of s)
      if (a.value === n || a.children && r(a.children)) return !0;
    return !1;
  }
  return r(o.children);
}
function q0(e, t, n, o) {
  const r = t.getBoundingClientRect(), s = e.clientY - r.top, a = r.height;
  return n ? o ? s < a * 0.5 ? "before" : "inside" : s < a * 0.25 ? "before" : s > a * 0.75 ? "after" : "inside" : s < a * 0.5 ? "before" : "after";
}
const K0 = {
  elementProps: {},
  dragHandleProps: void 0
};
function Y0({ nodeValue: e, hasChildren: t, isExpanded: n, data: o, onDragDrop: r, dragStateRef: s, allowDrop: a, withDragHandle: i }) {
  const [c, u] = f.useState(!1);
  return f.useEffect(() => {
    if (!i || !c) return;
    const v = () => u(!1);
    return window.addEventListener("mouseup", v), () => window.removeEventListener("mouseup", v);
  }, [i, c]), r ? {
    elementProps: {
      draggable: i ? c : !0,
      onDragStart: (v) => {
        if (i && !c) return;
        v.stopPropagation(), v.dataTransfer.effectAllowed = "move", v.dataTransfer.setData("text/plain", e), s.current.draggedValue = e;
        const w = v.currentTarget, x = w.closest("[role=treeitem]");
        x && x.setAttribute("data-dragging", "true"), requestAnimationFrame(() => {
          w.setAttribute("data-dragging", "true");
        });
      },
      onDragOver: (v) => {
        const w = s.current.draggedValue;
        if (!w || w === e || U0(o, w, e)) return;
        const x = v.currentTarget, j = q0(v, x, t, n);
        if (a && !a({
          draggedNode: w,
          targetNode: e,
          position: j
        })) {
          const k = s.current.currentDropTarget;
          k && k !== x && k.removeAttribute("data-drag-over"), x.removeAttribute("data-drag-over"), s.current.currentDropTarget = null;
          return;
        }
        v.preventDefault(), v.stopPropagation(), v.dataTransfer.dropEffect = "move";
        const C = s.current.currentDropTarget;
        C && C !== x && C.removeAttribute("data-drag-over"), x.setAttribute("data-drag-over", j), s.current.currentDropTarget = x;
      },
      onDragLeave: (v) => {
        const w = v.currentTarget, x = v.relatedTarget;
        x && w.contains(x) || (w.removeAttribute("data-drag-over"), s.current.currentDropTarget === w && (s.current.currentDropTarget = null));
      },
      onDrop: (v) => {
        v.preventDefault(), v.stopPropagation();
        const w = v.currentTarget, x = w.getAttribute("data-drag-over");
        w.removeAttribute("data-drag-over");
        const j = s.current.draggedValue;
        if (j && x && j !== e) {
          const C = {
            draggedNode: j,
            targetNode: e,
            position: x
          };
          (!a || a(C)) && r(C);
        }
        s.current.draggedValue = null, s.current.currentDropTarget = null;
      },
      onDragEnd: (v) => {
        const w = v.currentTarget;
        w.removeAttribute("data-dragging");
        const x = w.closest("[role=treeitem]");
        x && x.removeAttribute("data-dragging");
        const j = s.current.currentDropTarget;
        j && j.removeAttribute("data-drag-over"), s.current.draggedValue = null, s.current.currentDropTarget = null, i && u(!1);
      }
    },
    dragHandleProps: i ? { onMouseDown: () => u(!0) } : void 0
  } : K0;
}
function Qu(e, t, n) {
  if (!e || !t) return [];
  const o = n.indexOf(e), r = n.indexOf(t), s = Math.min(o, r), a = Math.max(o, r);
  return n.slice(s, a + 1);
}
function X0(e, t) {
  for (let n = e; n && n !== t; ) {
    if (n.style.display === "none") return !1;
    n = n.parentElement;
  }
  return !0;
}
function gc({ node: e, getStyles: t, rootIndex: n, controller: o, expandOnClick: r, selectOnClick: s, isSubtree: a, level: i = 1, renderNode: c, flatValues: u, allowRangeSelection: d, expandOnSpace: p, checkOnSpace: h, keepMounted: g, onDragDrop: m, allowDrop: v, withDragHandle: w, dragStateRef: x, data: j }) {
  const C = f.useRef(null), k = Array.isArray(e.children) && e.children.length > 0, R = !!e.hasChildren && !k, M = k || R, D = o.isNodeLoading(e.value), b = o.getNodeLoadError(e.value), T = o.expandedState[e.value] || !1, $ = (e.children || []).map((N) => /* @__PURE__ */ l.jsx(gc, {
    node: N,
    flatValues: u,
    getStyles: t,
    rootIndex: void 0,
    level: i + 1,
    controller: o,
    expandOnClick: r,
    isSubtree: !0,
    renderNode: c,
    selectOnClick: s,
    allowRangeSelection: d,
    expandOnSpace: p,
    checkOnSpace: h,
    keepMounted: g,
    onDragDrop: m,
    allowDrop: v,
    withDragHandle: w,
    dragStateRef: x,
    data: j
  }, N.value)), { elementProps: F, dragHandleProps: B } = Y0({
    nodeValue: e.value,
    hasChildren: M,
    isExpanded: T,
    data: j,
    onDragDrop: m,
    dragStateRef: x,
    allowDrop: v,
    withDragHandle: w
  }), z = (N) => {
    if (N.nativeEvent.code === "ArrowRight")
      if (N.stopPropagation(), N.preventDefault(), T) {
        const O = N.currentTarget.querySelector("[role=treeitem]");
        O?.setAttribute("data-focus-ring", "true"), O?.focus();
      } else o.expand(e.value);
    if (N.nativeEvent.code === "ArrowLeft") {
      if (N.stopPropagation(), N.preventDefault(), T && M) o.collapse(e.value);
      else if (a) {
        const O = Lr(N.currentTarget, "[role=treeitem]");
        O?.setAttribute("data-focus-ring", "true"), O?.focus();
      }
    }
    if (N.nativeEvent.code === "ArrowDown" || N.nativeEvent.code === "ArrowUp") {
      const O = Lr(N.currentTarget, "[data-tree-root]");
      if (!O) return;
      N.stopPropagation(), N.preventDefault();
      const I = Array.from(O.querySelectorAll("[role=treeitem]")).filter((X) => X0(X, O)), _ = I.indexOf(N.currentTarget);
      if (_ === -1) return;
      const H = N.nativeEvent.code === "ArrowDown" ? _ + 1 : _ - 1, W = I[H];
      if (W?.setAttribute("data-focus-ring", "true"), W?.focus(), N.shiftKey) {
        const X = I[H];
        X && o.setSelectedState(Qu(o.anchorNode, X.dataset.value, u));
      }
    }
    N.nativeEvent.code === "Space" && (p && (N.stopPropagation(), N.preventDefault(), o.toggleExpanded(e.value)), h && (N.stopPropagation(), N.preventDefault(), o.isNodeChecked(e.value) ? o.uncheckNode(e.value) : o.checkNode(e.value)));
  }, L = (N) => {
    N.stopPropagation(), d && N.shiftKey && o.anchorNode ? (o.setSelectedState(Qu(o.anchorNode, e.value, u)), C.current?.focus()) : (r && o.toggleExpanded(e.value), s && o.select(e.value), C.current?.focus());
  }, V = o.selectedState.includes(e.value), A = {
    ...t("label"),
    onClick: L,
    "data-selected": V || void 0,
    "data-value": e.value,
    ...F
  }, E = T && D && $.length === 0;
  return /* @__PURE__ */ l.jsxs("li", {
    ...t("node", { style: { "--label-offset": `calc(var(--level-offset) * ${i - 1})` } }),
    role: "treeitem",
    "aria-selected": V,
    "data-value": e.value,
    "data-selected": V || void 0,
    "data-level": i,
    tabIndex: n === 0 ? 0 : -1,
    onKeyDown: z,
    onBlur: (N) => {
      N.currentTarget.contains(N.relatedTarget) || N.currentTarget.removeAttribute("data-focus-ring");
    },
    ref: C,
    children: [
      typeof c == "function" ? c({
        node: e,
        level: i,
        selected: V,
        isRoot: i === 1,
        tree: o,
        expanded: T,
        hasChildren: M,
        isLoading: D,
        loadError: b,
        elementProps: A,
        dragHandleProps: B
      }) : /* @__PURE__ */ l.jsx("div", {
        ...A,
        children: e.label
      }),
      E && /* @__PURE__ */ l.jsx(oe, {
        component: "ul",
        role: "group",
        ...t("subtree"),
        "data-level": i,
        children: /* @__PURE__ */ l.jsx("li", {
          ...t("node", { style: { "--label-offset": `calc(var(--level-offset) * ${i})` } }),
          children: /* @__PURE__ */ l.jsx("div", {
            ...t("label"),
            children: /* @__PURE__ */ l.jsx(cv, {
              size: 16,
              style: { marginInlineStart: 4 }
            })
          })
        })
      }),
      g && $.length > 0 ? /* @__PURE__ */ l.jsx(f.Activity, {
        mode: T ? "visible" : "hidden",
        children: /* @__PURE__ */ l.jsx(oe, {
          component: "ul",
          role: "group",
          ...t("subtree"),
          "data-level": i,
          children: $
        })
      }) : T && $.length > 0 && /* @__PURE__ */ l.jsx(oe, {
        component: "ul",
        role: "group",
        ...t("subtree"),
        "data-level": i,
        children: $
      })
    ]
  });
}
gc.displayName = "@mantine/core/TreeNode";
var Bh = {
  root: "m_f698e191",
  subtree: "m_75f3ecf",
  node: "m_f6970eb1",
  label: "m_dc283425",
  flatLine: "m_c03b303c",
  flatLineClosing: "m_bf7448d9"
};
function Vh(e) {
  return e.reduce((t, n) => (t.push(n.value), n.children && t.push(...Vh(n.children)), t), []);
}
const G0 = {
  expandOnClick: !0,
  allowRangeSelection: !0,
  expandOnSpace: !0
}, Hh = Oe((e, { levelOffset: t }) => ({ root: { "--level-offset": Ir(t) } })), Oa = ce((e) => {
  const t = ne("Tree", G0, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, data: c, expandOnClick: u, tree: d, renderNode: p, selectOnClick: h, clearSelectionOnOutsideClick: g, allowRangeSelection: m, expandOnSpace: v, levelOffset: w, checkOnSpace: x, keepMounted: j, onDragDrop: C, allowDrop: k, withDragHandle: R, withLines: M, attributes: D, ref: b, ...T } = t, $ = Fh(), F = d || $, B = f.useRef({
    draggedValue: null,
    currentDropTarget: null
  }), z = Te({
    name: "Tree",
    classes: Bh,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: D,
    vars: i,
    varsResolver: Hh
  }), L = sf(() => g && F.clearSelected()), V = ze(b, L), A = f.useMemo(() => Vh(c), [c]);
  f.useEffect(() => {
    F.initialize(c);
  }, [c]);
  const E = c.map((N, O) => /* @__PURE__ */ l.jsx(gc, {
    node: N,
    getStyles: z,
    rootIndex: O,
    expandOnClick: u,
    selectOnClick: h,
    controller: F,
    renderNode: p,
    flatValues: A,
    allowRangeSelection: m,
    expandOnSpace: v,
    checkOnSpace: x,
    keepMounted: j,
    onDragDrop: C,
    allowDrop: k,
    withDragHandle: R,
    dragStateRef: B,
    data: c
  }, N.value));
  return /* @__PURE__ */ l.jsx(oe, {
    component: "ul",
    ref: V,
    ...z("root"),
    ...T,
    role: "tree",
    "aria-multiselectable": F.multiple,
    "data-tree-root": !0,
    "data-with-lines": M || void 0,
    children: E
  });
});
Oa.displayName = "@mantine/core/Tree";
Oa.classes = Bh;
Oa.varsResolver = Hh;
function ed(e) {
  return !e.includes("'") && !/[\r\n]/.test(e) ? `'${e}'` : JSON.stringify(e);
}
function Z0(e) {
  const t = ["mcp", "--workspace", e.workspace], n = JSON.stringify(
    { mcpServers: { assemblash: { command: e.executable, args: t } } },
    null,
    2
  ), o = [
    "[mcp_servers.assemblash]",
    `command = ${ed(e.executable)}`,
    `args = [${t.map(ed).join(", ")}]`
  ].join(`
`);
  return [
    { id: "json", title: y("agents.jsonTitle"), hint: y("agents.jsonHint"), text: n },
    { id: "codex", title: y("agents.codexTitle"), hint: y("agents.codexHint"), text: o },
    { id: "url", title: y("agents.urlTitle"), hint: y("agents.urlHint"), text: e.mcpUrl }
  ];
}
async function J0(e) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(e);
    return;
  }
  const t = document.createElement("textarea");
  t.value = e, t.setAttribute("readonly", ""), t.style.position = "fixed", t.style.opacity = "0", document.body.append(t), t.select();
  const n = document.execCommand("copy");
  if (t.remove(), !n) throw new Error(y("agents.copyRefused"));
}
const td = "assemblash-agent-hint-v1";
function Q0({
  host: e,
  controller: t
}) {
  Fe();
  const [n, o] = f.useState(null), [r, s] = f.useState(!1), a = f.useRef(e);
  a.current = e, f.useEffect(() => (t.current = (c) => {
    o(c), s(!0);
  }, () => {
    t.current = null;
  }), [t]);
  const i = n === null ? [] : Z0(n);
  return /* @__PURE__ */ l.jsxs(
    it,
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
        /* @__PURE__ */ l.jsx(Jn, { align: "center", justify: "between", gap: "3", mb: "md", children: /* @__PURE__ */ l.jsxs("div", { children: [
          /* @__PURE__ */ l.jsx(ie, { component: "p", size: "xs", fw: 600, mb: 4, style: { letterSpacing: "0.08em" }, children: y("agents.protocol") }),
          /* @__PURE__ */ l.jsx(eu, { order: 2, size: "h2", m: 0, children: y("agents.dialogTitle") })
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
        /* @__PURE__ */ l.jsx(we, { id: "agents-blocks", gap: "md", children: i.map((c) => /* @__PURE__ */ l.jsxs(we, { component: "section", className: "agent-block", "data-block": c.id, gap: "xs", children: [
          /* @__PURE__ */ l.jsxs(Jn, { align: "center", justify: "between", gap: "md", my: "sm", children: [
            /* @__PURE__ */ l.jsx(eu, { order: 3, size: "h4", m: 0, children: c.title }),
            /* @__PURE__ */ l.jsxs(
              de,
              {
                size: "xs",
                variant: "light",
                className: "agent-copy",
                onClick: () => {
                  J0(c.text).then(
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
        /* @__PURE__ */ l.jsx(Jn, { justify: "flex-end", gap: "md", mt: "lg", children: /* @__PURE__ */ l.jsx(de, { id: "agents-done", onClick: () => s(!1), children: y("common.done") }) })
      ]
    }
  );
}
function eS(e) {
  const t = document.createElement("div");
  t.dataset.island = "agents", document.body.append(t);
  const n = { current: null };
  We("agents", t, /* @__PURE__ */ l.jsx(Q0, { host: e, controller: n }));
  async function o() {
    try {
      const s = await Qm();
      n.current?.(s);
    } catch (s) {
      const a = s instanceof yt ? s.message : String(s);
      e.say(y("agents.openError", { error: a }), "error");
      return;
    }
  }
  function r() {
    let s = !1;
    try {
      s = window.localStorage.getItem(td) !== null, window.localStorage.setItem(td, "shown");
    } catch {
    }
    s || o();
  }
  return { open: o, offerOnFirstRun: r };
}
const Wh = [
  { id: "png", label: "PNG", detail: "export.pngDetail", icon: "ph-image" },
  { id: "svg", label: "SVG", detail: "export.svgDetail", icon: "ph-file-svg" },
  { id: "pdf", label: "PDF", detail: "export.pdfDetail", icon: "ph-file-pdf" },
  { id: "jpeg", label: "JPEG", detail: "export.jpegDetail", icon: "ph-file-jpg" },
  { id: "webp", label: "WebP", detail: "export.webpDetail", icon: "ph-file-image" }
];
function tS(e) {
  return e === "jpeg" ? "jpg" : e;
}
const fi = 90;
function Uh(e) {
  const t = e.canvas.bleed;
  return t ? [t.top, t.right, t.bottom, t.left].some((n) => typeof n == "number" && n > 0) : !1;
}
function nS(e, t) {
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
      return e.pageSet && (n.pages = e.pageSet), e.print && Uh(t) && (n.print = !0), n;
    }
  }
}
function oS(e, t, n, o) {
  if (e === "svg")
    return {
      url: eg(t, Le(n)),
      filename: `${o}.svg`
    };
  const r = tS(e);
  return { url: Pi(t, o, r), filename: `${o}.${r}` };
}
const pi = [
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
function br(e, t) {
  const n = e.canvas.width, o = e.canvas.height, r = t.longEdge === null ? 1 : t.longEdge / Math.max(n, o);
  return {
    width: Math.max(1, Math.round(n * r)),
    height: Math.max(1, Math.round(o * r)),
    scale: r
  };
}
const rS = {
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
function nd(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function Un(e, t = "?") {
  return typeof e == "string" && e.length > 0 ? e : t;
}
function qh(e) {
  const t = rS[e.code];
  if (t) return y(t);
  const n = nd(e.details);
  switch (e.code) {
    case "pageSetNotFound":
      return y("refusals.pageSetNotFound", { set: Un(n.name) });
    case "pageSetMalformed":
      return y("refusals.pageSetMalformed", { set: Un(n.set) });
    case "pageSetMemberMissing": {
      const r = (Array.isArray(n.missing) ? n.missing : []).map((s) => Un(nd(s).name)).join(", ");
      return y("refusals.pageSetMemberMissing", { set: Un(n.set), names: r || "?" });
    }
    case "pageSetLoop": {
      const o = Array.isArray(n.chain) ? n.chain.map((r) => Un(r)) : [];
      return y("refusals.pageSetLoop", { set: o[0] ?? "?", chain: o.join(" → ") || "?" });
    }
    case "pageSetDuplicatePage": {
      const o = (r) => typeof r == "number" ? String(r + 1) : "?";
      return y("refusals.pageSetDuplicatePage", {
        set: Un(n.set),
        project: Un(n.project),
        first: o(n.first),
        second: o(n.second)
      });
    }
    default:
      return null;
  }
}
function sS(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function od(e) {
  return e.trim().toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "assemblash-export";
}
function rd(e) {
  return e < 1024 ? y("export.bytes", { count: ke(e) }) : e < 1024 * 1024 ? `${ke(Math.round(e / 102.4) / 10)} KB` : `${ke(Math.round(e / (1024 * 1024) * 10) / 10)} MB`;
}
function hi(e) {
  return Wh.find((t) => t.id === e)?.label ?? e.toUpperCase();
}
function aS(e) {
  return e instanceof yt ? qh(e) ?? `${e.message} (${e.code})` : y("errors.unexpected", { message: String(e) });
}
function iS({ host: e, controller: t }) {
  const [n, o] = f.useState("png"), [r, s] = f.useState("8k"), [a, i] = f.useState(fi), [c, u] = f.useState(!1), [d, p] = f.useState(!1), [h, g] = f.useState("assemblash-export"), [m, v] = f.useState(null), [w, x] = f.useState(null), [j, C] = f.useState(!1), [k, R] = f.useState(!1), [M, D] = f.useState(null);
  Fe();
  const b = f.useRef(null), T = e.document(), $ = e.pageSet(), F = n === "svg", B = T ? Uh(T) : !1, z = n === "pdf" && d && $ !== null, L = pi.find((_) => _.id === r) ?? pi[0];
  function V() {
    b.current && URL.revokeObjectURL(b.current), b.current = null, D(null), x(null), v(null);
  }
  function A() {
    const _ = e.document();
    if (!_) return y("export.noProject");
    if (z && $) return y("export.pageSetSummary", { count: ke($.count), set: $.set });
    const H = F ? { width: _.canvas.width, height: _.canvas.height } : br(_, L), W = `${ke(H.width)} × ${ke(H.height)}`;
    return n === "svg" ? `${W} ${y("export.svgSummary")}` : n === "png" ? `${W} ${y("export.pngSummary")}` : `${W} ${y("export.rasterSummary", { format: hi(n) })}`;
  }
  f.useEffect(() => {
    const _ = () => {
      const H = e.document(), W = e.project();
      if (!H || !W) {
        e.say(y("export.projectRequired"), "error");
        return;
      }
      V(), g(od(H.name ?? W)), o("png"), s("8k"), i(fi), u(!1), p(!1), R(!0);
    };
    return t.current = _, window.addEventListener("assemblash:export-open", _), () => {
      window.removeEventListener("assemblash:export-open", _), t.current = null, b.current && URL.revokeObjectURL(b.current);
    };
  }, [t, e]);
  function E(_) {
    _ !== n && (V(), o(_), _ === "pdf" && s("original"));
  }
  async function N(_) {
    if (_.preventDefault(), !_.currentTarget.reportValidity()) return;
    const H = e.project(), W = e.document();
    if (!H || !W) return;
    const X = n, ee = X === "svg" ? { width: W.canvas.width, height: W.canvas.height, scale: 1 } : br(W, L), re = od(h);
    g(re);
    const Q = oS(X, H, W, re), J = nS({
      format: X,
      quality: a,
      print: c,
      pageSet: z && $ ? $.set : null
    }, W), U = hi(X);
    await e.guard(y("export.openButton"), async () => {
      V(), C(!0);
      try {
        const K = X === "svg" ? { width: ee.width, height: ee.height, bytes: 0, pages: void 0 } : await tg(H, re, ee.scale, J), ae = await nr(Q.url);
        b.current = URL.createObjectURL(ae), D({ url: b.current, filename: Q.filename });
        const he = X === "svg" ? ae.size : K.bytes;
        K.pages !== void 0 ? (x(y("export.readyPages", { format: U, pages: ke(K.pages), size: rd(he) })), e.say(y("export.exportedPages", { pages: ke(K.pages), format: U }))) : (x(`${ke(K.width)} × ${ke(K.height)} ${y("export.ready", { format: U, size: rd(he) })}`), e.say(y("export.exported", { width: ke(K.width), height: ke(K.height), format: U })));
      } catch (K) {
        throw v({ code: K instanceof yt ? K.code : "unexpected", text: aS(K) }), K;
      } finally {
        C(!1);
      }
    });
  }
  const O = j ? z && $ ? y("export.pageSetSummary", { count: ke($.count), set: $.set }) : y("export.renderingSize", {
    width: ke(F || !T ? T?.canvas.width ?? 0 : br(T, L).width),
    height: ke(F || !T ? T?.canvas.height ?? 0 : br(T, L).height)
  }) : w ?? (m ? "" : A()), I = () => {
    R(!1), V();
  };
  return /* @__PURE__ */ l.jsx(it, { id: "export-dialog", "data-state": k ? "open" : "closed", opened: k, onClose: I, title: null, withCloseButton: !1, centered: !0, size: "lg", withinPortal: !1, keepMounted: !0, children: /* @__PURE__ */ l.jsx("div", { className: "export-mantine-root", children: /* @__PURE__ */ l.jsx("form", { id: "export-form", onSubmit: (_) => {
    N(_);
  }, children: /* @__PURE__ */ l.jsxs(we, { gap: "md", children: [
    /* @__PURE__ */ l.jsxs(Pe, { justify: "space-between", align: "flex-start", children: [
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsx(ie, { size: "xs", c: "dimmed", children: y("export.eyebrow") }),
        /* @__PURE__ */ l.jsx(ie, { component: "h2", fw: 700, size: "lg", children: y("export.title") })
      ] }),
      /* @__PURE__ */ l.jsx(de, { type: "button", variant: "subtle", "aria-label": y("common.close"), onClick: I, children: "×" })
    ] }),
    /* @__PURE__ */ l.jsxs(we, { gap: "xs", children: [
      /* @__PURE__ */ l.jsx(ie, { fw: 600, children: y("export.format") }),
      /* @__PURE__ */ l.jsx(Qs, { id: "export-formats", role: "radiogroup", "aria-label": y("export.format"), cols: { base: 2, xs: 3 }, spacing: "xs", children: Wh.map((_) => /* @__PURE__ */ l.jsx(Gn, { component: "button", type: "button", "data-format": _.id, role: "radio", "aria-checked": n === _.id, withBorder: !0, p: "sm", bg: n === _.id ? "red.0" : void 0, style: { cursor: "pointer", textAlign: "left" }, onClick: () => E(_.id), children: /* @__PURE__ */ l.jsxs(we, { gap: 4, children: [
        /* @__PURE__ */ l.jsxs(Pe, { gap: "xs", children: [
          /* @__PURE__ */ l.jsx("i", { className: `ph ${_.icon}`, "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsx("b", { children: _.label })
        ] }),
        /* @__PURE__ */ l.jsx(ie, { size: "sm", children: y(_.detail) })
      ] }) }, _.id)) })
    ] }),
    n === "pdf" && $ ? /* @__PURE__ */ l.jsxs(we, { gap: "xs", children: [
      /* @__PURE__ */ l.jsx(ie, { fw: 600, children: y("export.pages") }),
      /* @__PURE__ */ l.jsx(Pe, { id: "export-pages", role: "radiogroup", "aria-label": y("export.pages"), grow: !0, children: [["this", y("export.pagesThis")], ["set", y("export.pagesSet", { count: ke($.count), set: $.set })]].map(([_, H]) => {
        const W = _ === "set" === d;
        return /* @__PURE__ */ l.jsx(Gn, { component: "button", type: "button", "data-pages": _, role: "radio", "aria-checked": W, withBorder: !0, p: "sm", bg: W ? "red.0" : void 0, style: { cursor: "pointer", textAlign: "left" }, onClick: () => {
          V(), p(_ === "set");
        }, children: /* @__PURE__ */ l.jsxs(Pe, { gap: "xs", children: [
          /* @__PURE__ */ l.jsx("i", { className: `ph ${_ === "set" ? "ph-files" : "ph-file"}`, "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsx("b", { children: H })
        ] }) }, _);
      }) })
    ] }) : null,
    /* @__PURE__ */ l.jsxs(we, { id: "export-resolution-row", "aria-disabled": F, gap: "xs", children: [
      /* @__PURE__ */ l.jsx(ie, { fw: 600, children: y("export.resolution") }),
      /* @__PURE__ */ l.jsx(Pe, { id: "export-options", role: "radiogroup", "aria-label": y("export.resolution"), "aria-disabled": F, grow: !0, children: pi.map((_) => {
        const H = T ? br(T, _) : null;
        return /* @__PURE__ */ l.jsx(Gn, { component: "button", type: "button", "data-resolution": _.id, disabled: F, role: "radio", "aria-checked": r === _.id && !F, withBorder: !0, p: "sm", bg: r === _.id && !F ? "red.0" : void 0, style: { cursor: F ? "not-allowed" : "pointer", textAlign: "left" }, onClick: () => {
          s(_.id), V();
        }, children: /* @__PURE__ */ l.jsxs(we, { gap: 4, children: [
          /* @__PURE__ */ l.jsxs(Pe, { gap: "xs", children: [
            /* @__PURE__ */ l.jsx("i", { className: `ph ${_.icon}`, "aria-hidden": "true" }),
            /* @__PURE__ */ l.jsx("b", { children: _.id === "original" ? y("export.original") : _.id === "8k" ? y("export.resolution8k") : _.label })
          ] }),
          /* @__PURE__ */ l.jsx(ie, { size: "sm", children: H ? `${ke(H.width)} × ${ke(H.height)}` : y(_.id === "original" ? "export.documentSize" : `export.longEdge${_.id}`) })
        ] }) }, _.id);
      }) })
    ] }),
    n === "jpeg" ? /* @__PURE__ */ l.jsx(Go, { id: "export-quality", label: y("export.quality"), description: y("export.qualityHint"), value: a, min: 1, max: 100, step: 1, clampBehavior: "strict", allowDecimal: !1, required: !0, onChange: (_) => {
      V(), i(typeof _ == "number" ? _ : Number(_) || fi);
    } }) : null,
    n === "pdf" && B ? /* @__PURE__ */ l.jsx(on, { id: "export-print", label: y("export.print"), description: y("export.printHint"), checked: c, onChange: (_) => {
      V(), u(_.currentTarget.checked);
    } }) : null,
    /* @__PURE__ */ l.jsx(et, { id: "export-name", label: y("export.fileName"), value: h, onChange: (_) => g(_.currentTarget.value), pattern: "[A-Za-z0-9_-]+", maxLength: 60, required: !0 }),
    /* @__PURE__ */ l.jsx(ie, { id: "export-summary", "aria-live": "polite", fw: 500, children: O }),
    m ? /* @__PURE__ */ l.jsx(ie, { id: "export-error", role: "alert", c: "red", fw: 500, "data-error-code": m.code, children: m.text }) : null,
    /* @__PURE__ */ l.jsxs(Pe, { justify: "flex-end", children: [
      /* @__PURE__ */ l.jsxs(de, { id: "export-download", component: "a", href: M?.url ?? "#", download: M?.filename, hidden: !M, variant: "default", children: [
        /* @__PURE__ */ l.jsx("i", { className: "ph ph-download-simple", "aria-hidden": "true" }),
        " ",
        y("common.download")
      ] }),
      /* @__PURE__ */ l.jsx(de, { id: "export-cancel", type: "button", variant: "default", onClick: I, children: y("common.cancel") }),
      /* @__PURE__ */ l.jsxs(de, { id: "export-confirm", type: "submit", loading: j, value: "default", children: [
        /* @__PURE__ */ l.jsx("i", { className: `ph ${j ? "ph-circle-notch" : "ph-export"}`, "aria-hidden": "true" }),
        " ",
        j ? y("export.rendering") : y("export.confirm", { format: hi(n) })
      ] })
    ] })
  ] }) }) }) });
}
function lS(e) {
  const t = sS("export-dialog-mount"), n = { current: null };
  return We("export", t, /* @__PURE__ */ l.jsx(iS, { host: e, controller: n })), { open: () => {
    n.current ? n.current() : queueMicrotask(() => n.current?.());
  } };
}
function sd(e, t, n) {
  const o = n * Math.PI / 180, r = Math.sin(o), s = Math.cos(o);
  return { x: e * s - t * r, y: e * r + t * s };
}
function Us(e) {
  const t = e.rotation * Math.PI / 180, n = Math.abs(Math.sin(t)), o = Math.abs(Math.cos(t)), r = e.width * o + e.height * n, s = e.width * n + e.height * o, a = e.x + e.width / 2, i = e.y + e.height / 2;
  return {
    x: a - r / 2,
    y: i - s / 2,
    width: r,
    height: s
  };
}
function vc(e) {
  if (e.length === 0) return { x: 0, y: 0, width: 0, height: 0 };
  const t = e.map(Us), n = Math.min(...t.map((a) => a.x)), o = Math.min(...t.map((a) => a.y)), r = Math.max(...t.map((a) => a.x + a.width)), s = Math.max(...t.map((a) => a.y + a.height));
  return { x: n, y: o, width: r - n, height: s - o };
}
function Kh(e, t) {
  const n = e.width ?? 0, o = e.height ?? 0;
  if (!(n > 0) || !(o > 0)) return { width: 300, height: 200 };
  const r = Math.min(t.width / n, t.height / o, 1);
  return {
    width: Math.max(1, Math.round(n * r)),
    height: Math.max(1, Math.round(o * r))
  };
}
function Yh(e, t, n, o = !1) {
  const r = n.width / (o ? t.width : Math.max(1, t.width)), s = n.height / (o ? t.height : Math.max(1, t.height)), a = n.x + (e.x + e.width / 2 - t.x) * r, i = n.y + (e.y + e.height / 2 - t.y) * s, c = o ? e.width * r : Math.max(1, e.width * r), u = o ? e.height * s : Math.max(1, e.height * s);
  return {
    x: a - c / 2,
    y: i - u / 2,
    width: c,
    height: u
  };
}
function mi(e) {
  const t = new DataView(new ArrayBuffer(8));
  return t.setFloat64(0, e), t.setBigUint64(0, t.getBigUint64(0) + 1n), t.getFloat64(0);
}
function cS(e, t, n, o, r, s, a = [e]) {
  if (![e.x, e.y, e.width, e.height, t, o, r].every(Number.isFinite)) return null;
  const i = n.includes("e") ? 1 : n.includes("w") ? -1 : 0, c = n.includes("s") ? 1 : n.includes("n") ? -1 : 0, u = sd(o, r, -t), d = i * u.x * (s.centre ? 2 : 1), p = c * u.y * (s.centre ? 2 : 1);
  if (d === 0 && p === 0) return { ...e };
  if (!(e.width > 0 && e.height > 0) || a.length === 0 || a.some((b) => !Number.isFinite(b.width) || !Number.isFinite(b.height) || b.width <= 0 || b.height <= 0)) return null;
  const h = 1 + d / e.width, g = 1 + p / e.height;
  if (![h, g].every(Number.isFinite)) return null;
  const m = Math.max(...a.map((b) => Math.min(1, b.width) / b.width)), v = Math.max(...a.map((b) => Math.min(1, b.height) / b.height));
  let w, x;
  if (s.ratio) {
    const b = i && c ? Math.abs(h - 1) >= Math.abs(g - 1) ? h : g : i ? h : g;
    w = x = Math.max(b, m, v);
  } else
    w = i ? Math.max(h, m) : 1, x = c ? Math.max(g, v) : 1;
  for (let b = 0; b < 4; b += 1) {
    const T = a.some((F) => F.width * w < Math.min(1, F.width)), $ = a.some((F) => F.height * x < Math.min(1, F.height));
    if (!T && !$) break;
    s.ratio ? w = x = mi(w) : (T && (w = mi(w)), $ && (x = mi(x)));
  }
  if (w === 1 && x === 1) return { ...e };
  const j = e.width * w, C = e.height * x, k = sd(
    s.centre ? 0 : i * (j - e.width) / 2,
    s.centre ? 0 : c * (C - e.height) / 2,
    t
  ), R = {
    x: e.x + e.width / 2 + k.x - j / 2,
    y: e.y + e.height / 2 + k.y - C / 2,
    width: j,
    height: C
  };
  if (t === 0 && (R.x = s.centre || i === 0 ? e.x + (e.width - j) / 2 : i > 0 ? e.x : e.x + e.width - j, R.y = s.centre || c === 0 ? e.y + (e.height - C) / 2 : c > 0 ? e.y : e.y + e.height - C), !Object.values(R).every(Number.isFinite) || j <= 0 || C <= 0) return null;
  const M = R.width / e.width, D = R.height / e.height;
  return a.some((b) => {
    const T = b.width * M, $ = b.height * D;
    return !Number.isFinite(T) || !Number.isFinite($) || T < Math.min(1, b.width) || $ < Math.min(1, b.height);
  }) ? null : R;
}
function uS(e, t) {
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
function dS(e, t, n) {
  const o = (e.transform.rotation ?? 0) * Math.PI / 180, r = Math.cos(o), s = Math.sin(o), a = e.transform.flipHorizontal ? -1 : 1, i = e.transform.flipVertical ? -1 : 1, c = (n.width - t.width) / 2, u = (n.height - t.height) / 2, d = n.x - t.x, p = n.y - t.y;
  if (e.type === "text" || e.type === "group") {
    const k = r * a * c - s * i * u, R = s * a * c + r * i * u, M = e.type === "group" && (a < 0 || i < 0), D = [1, 0, 0, 1, d + (M ? 0 : c) - k, p + (M ? 0 : u) - R];
    return D.every(Number.isFinite) ? D : null;
  }
  const h = n.width / t.width, g = n.height / t.height, m = r * r * h + s * s * g, v = r * s * (h - g), w = s * s * h + r * r * g, x = t.x + t.width / 2, j = t.y + t.height / 2, C = [m, v, v, w, n.x + n.width / 2 - m * x - v * j, n.y + n.height / 2 - v * x - w * j];
  return C.every(Number.isFinite) ? C : null;
}
class Xh {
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
const fS = 0.1, pS = 8, hS = [0.125, 0.1768, 0.25, 0.3536, 0.5, 0.7071, 1], mS = 2048, gS = 4096, vS = 32;
function qi(e) {
  return Number.isFinite(e) ? Math.min(pS, Math.max(fS, e)) : 1;
}
function yS(e, t, n = mS) {
  const o = Math.max(e.width, e.height), r = hS, s = Number.isFinite(t) && t > 0 ? Math.min(1, t) : 1;
  let a = r.find((i) => i >= s - 1e-9) ?? 1;
  if (Number.isFinite(o) && o > 0 && o * a > n) {
    const i = r.filter((c) => o * c <= n);
    a = i.length > 0 ? i[i.length - 1] : Math.max(1e-4, Math.floor(n / o * 1e4) / 1e4);
  }
  return a;
}
function bS(e, t) {
  return Number.isFinite(t) && t > e * 1.001;
}
function wS(e, t, n) {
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
function xS(e, t, n, o = 0, r = gS) {
  if (![e.width, e.height, t.x, t.y, t.width, t.height, n].every(Number.isFinite) || e.width <= 0 || e.height <= 0 || t.width <= 0 || t.height <= 0 || n <= 0) return null;
  let s = Math.fround(Math.min(n, vS));
  const a = Math.min(e.width, t.x + t.width) - Math.max(0, t.x), i = Math.min(e.height, t.y + t.height) - Math.max(0, t.y);
  if (a <= 0 || i <= 0) return null;
  const c = Math.max(a, i) * s;
  if (c > r - 2 && (s = Math.fround(s * ((r - 2) / c))), !(s > 0)) return null;
  const u = (v, w, x) => {
    const j = Math.floor(x * s + 1e-9);
    if (j < 1) return null;
    const C = Math.min(j, Math.max(0, Math.floor(v * s + 1e-9))), k = Math.min(j, Math.max(0, Math.ceil((v + w) * s - 1e-9)));
    if (k <= C) return null;
    const R = Math.max(0, Math.floor((r - (k - C)) / 2)), M = Math.max(0, Math.min(Math.round(o), R));
    return { from: Math.max(0, C - M), to: Math.min(j, k + M) };
  }, d = u(t.x, t.width, e.width), p = u(t.y, t.height, e.height);
  if (!d || !p) return null;
  const h = (v, w, x) => {
    const j = v / s;
    let C = (w - v) / s;
    for (let k = 0; k < 8 && j + C > x; k += 1) C *= 1 - 2 ** -52;
    return j + C > x && (C = Math.max(0, x - j) * (1 - 2 ** -40)), { start: j, length: C };
  }, g = h(d.from, d.to, e.width), m = h(p.from, p.to, e.height);
  return g.length <= 0 || m.length <= 0 ? null : {
    x: g.start,
    y: m.start,
    w: g.length,
    h: m.length,
    scale: s,
    pixels: {
      x: d.from,
      y: p.from,
      width: d.to - d.from,
      height: p.to - p.from
    }
  };
}
function SS(e, t, n, o = 0) {
  const r = Math.max(0, t.x), s = Math.max(0, t.y), a = Math.min(n.width, t.x + t.width), i = Math.min(n.height, t.y + t.height);
  return e.x <= r + o && e.y <= s + o && e.x + e.w >= a - o && e.y + e.h >= i - o;
}
function yc(e, t) {
  const n = e.width >= e.height, o = n ? e.width : e.height, r = Math.max(1, Math.round(o * t)), s = r / o;
  return {
    width: n ? r : e.width * s,
    height: n ? e.height * s : r,
    scale: s
  };
}
function Gh(e, t, n, o) {
  const r = Number.isFinite(o) && o > 0 ? o : 1, s = (u) => Math.floor(u * r + 1e-6) / r, a = (u, d, p, h) => {
    const g = Math.max(0, d - p - h), m = Math.max(0, g - Math.max(0, Math.min(n, g / 2))), v = u + p;
    return { before: Math.max(0, s(v + m) - v), after: s(m) };
  }, i = a(e.left, e.width, t.left, t.right), c = a(e.top, e.height, t.top, t.bottom);
  return { left: i.before, right: i.after, top: c.before, bottom: c.after };
}
function CS(e, t, n, o) {
  const r = (s, a, i, c, u) => {
    const d = s + c;
    return { min: Math.min(d, s + a - u - i), max: d };
  };
  return {
    left: r(e.left, e.width, t.width, n.left + o.left, n.right + o.right),
    top: r(e.top, e.height, t.height, n.top + o.top, n.bottom + o.bottom)
  };
}
function jS(e) {
  if (typeof e != "string") return !1;
  const t = /^v?(\d+)\.(\d+)\.(\d+)(?![\d.])/.exec(e.trim());
  if (!t) return !1;
  const [n, o, r] = [Number(t[1]), Number(t[2]), Number(t[3])];
  return n !== 1 ? n > 1 : o !== 16 ? o > 16 : r >= 1;
}
function kS(e) {
  const t = [137, 80, 78, 71, 13, 10, 26, 10, 0, 0, 0, 13, 73, 72, 68, 82];
  if (e.length < 24 || t.some((o, r) => e[r] !== o)) return null;
  const n = (o) => (e[o] << 24 | e[o + 1] << 16 | e[o + 2] << 8 | e[o + 3]) >>> 0;
  return { width: n(16), height: n(20) };
}
function ad(e, t) {
  return Math.abs(e.width - t.width) <= 1 && Math.abs(e.height - t.height) <= 1;
}
const ES = "Aa Bb 0123", No = /* @__PURE__ */ new Map(), Ki = /* @__PURE__ */ new WeakMap(), Yi = /* @__PURE__ */ new WeakSet();
function RS(e) {
  let t = No.get(e);
  if (!t && (t = nr(e).catch((n) => {
    throw No.delete(e), n;
  }), No.set(e, t), No.size > 64)) {
    const n = No.keys().next().value;
    n && No.delete(n);
  }
  return t;
}
function Xi(e) {
  for (const t of e.querySelectorAll("img[data-font-specimen]")) {
    const n = Ki.get(t);
    n && URL.revokeObjectURL(n), Ki.delete(t), Yi.add(t), t.removeAttribute("src");
  }
}
function PS(e, t, n) {
  const o = window.document.createElement("span");
  o.className = "font-specimen";
  const r = window.document.createElement("img");
  r.className = "font-specimen-image", r.dataset.fontSpecimen = "", r.alt = "", r.setAttribute("aria-hidden", "true");
  const s = window.document.createElement("span");
  s.className = "font-specimen-status", s.hidden = !0, o.append(r, s), e.append(o), RS(t).then((a) => {
    if (!r.isConnected || Yi.has(r)) return;
    const i = URL.createObjectURL(a);
    Ki.set(r, i), r.src = i, s.hidden = !0;
  }).catch(() => {
    !r.isConnected || Yi.has(r) || (s.textContent = y(n), s.hidden = !1);
  });
}
function NS(e) {
  return e.find((t) => t.weight === 400 && t.style === "normal") ?? e.find((t) => t.style === "normal") ?? e[0] ?? null;
}
function Zh(e, t, n = ES) {
  PS(e, Ni(t, n), "fonts.previewUnavailable");
}
function Jh(e, t) {
  return t.filter((n) => n.family === e).sort((n, o) => n.weight - o.weight);
}
let TS = 0;
function MS({ host: e, value: t, disabled: n, label: o, onCommit: r }) {
  const s = f.useMemo(() => ({ initialFamily: t, initialDisabled: n }), []);
  return f.useEffect(() => {
    s.setFamily?.(t), s.setDisabled?.(n);
  }, [s, t, n]), s.label = o, /* @__PURE__ */ l.jsx("span", { className: "font-selector", children: /* @__PURE__ */ l.jsx(Qh, { host: e, actions: s, onCommit: r }) });
}
let AS = 0;
function IS(e, t) {
  const n = e.trim().toLowerCase();
  return n ? t.families.find((o) => o.toLowerCase() === n) ?? null : null;
}
function LS({
  family: e,
  face: t,
  active: n,
  selected: o,
  id: r,
  onMouseDown: s
}) {
  const a = f.useRef(null);
  return f.useLayoutEffect(() => {
    const i = a.current;
    if (i)
      return t && Zh(i, t), () => Xi(i);
  }, [t]), /* @__PURE__ */ l.jsx("li", { ref: a, id: r, "data-family": e, className: n ? "active" : void 0, "aria-selected": o, onMouseDown: s, children: /* @__PURE__ */ l.jsxs(Ee.Option, { value: e, active: n, selected: o, children: [
    /* @__PURE__ */ l.jsx("span", { className: "font-selector-family", children: e }),
    /* @__PURE__ */ l.jsx(ie, { component: "span", size: "xs", c: "dimmed", className: "font-selector-faces", children: t ? `${t.style === "italic" ? y("fonts.styleItalic") : y("fonts.styleNormal")} ${ke(t.weight)}` : y("fonts.facesUnknown") }),
    !t && /* @__PURE__ */ l.jsx("span", { className: "font-specimen-status", children: y("fonts.previewUnavailable") })
  ] }) });
}
function Qh({
  host: e,
  onCommit: t,
  actions: n
}) {
  Fe();
  const [o, r] = f.useState(n.initialFamily), [s, a] = f.useState(!1), [i, c] = f.useState(n.initialDisabled), [u, d] = f.useState(-1), p = f.useRef(null), h = f.useRef(""), g = f.useMemo(() => `font-selector-options-${++AS}`, []), m = Jl({
    loop: !0,
    onDropdownClose: () => d(-1)
  }), v = e.store(), w = o.trim().toLowerCase(), x = w ? v.families.filter((b) => b.toLowerCase().includes(w)) : v.families, j = f.useCallback(() => {
    m.closeDropdown(), d(-1);
  }, [m]), C = f.useCallback((b) => {
    h.current = b, r(b), a(!1), j(), p.current?.blur(), t(b);
  }, [j, t]), k = f.useCallback(() => {
    j();
    const b = p.current?.value.trim() ?? "";
    if (!b || b.toLowerCase() === h.current.toLowerCase()) return;
    const T = IS(b, e.store());
    if (!T) {
      a(!0);
      return;
    }
    h.current = T, r(T), a(!1), t(T);
  }, [j, e, t]), R = f.useCallback(() => {
    r(p.current?.value ?? ""), a(!1), d(-1), m.openDropdown();
  }, [m]), M = f.useCallback((b) => {
    p.current = b, b && (b.onfocus = () => Jt.flushSync(() => R()), b.onblur = k, b.oninput = () => {
      Jt.flushSync(() => {
        r(b.value), a(!1), d(-1), m.openDropdown();
      });
    }, b.onkeydown = (T) => Jt.flushSync(() => D(T)));
  }, [n, k, R, D]);
  n.setFamily = (b) => {
    h.current = b, r(b), a(!1);
  }, n.setDisabled = (b) => {
    c(b), b && j();
  };
  function D(b) {
    if (b.key === "ArrowDown" || b.key === "ArrowUp") {
      b.preventDefault(), m.dropdownOpened || m.openDropdown(), x.length && d((T) => {
        const $ = b.key === "ArrowDown" ? 1 : -1;
        return (T + $ + x.length) % x.length;
      });
      return;
    }
    if (b.key === "Enter" && m.dropdownOpened && u >= 0) {
      const T = x[u];
      T && (b.preventDefault(), C(T));
      return;
    }
    b.key === "Escape" && m.dropdownOpened && (b.preventDefault(), b.stopPropagation(), j());
  }
  return f.useLayoutEffect(() => {
    u < 0 || document.getElementById(`${g}-${u}`)?.scrollIntoView({ block: "nearest" });
  }, [u, g]), /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsxs(
      Ee,
      {
        store: m,
        onOptionSubmit: C,
        position: "bottom-start",
        offset: 4,
        withinPortal: !1,
        floatingStrategy: "fixed",
        shadow: "md",
        onDismiss: () => j(),
        children: [
          /* @__PURE__ */ l.jsx(Ee.Target, { withKeyboardNavigation: !1, withAriaAttributes: !1, children: /* @__PURE__ */ l.jsx(
            et,
            {
              ref: M,
              value: o,
              autoComplete: "off",
              disabled: i,
              role: "combobox",
              "aria-autocomplete": "list",
              "aria-label": n.label ?? y("editor.fontFamily"),
              "aria-expanded": m.dropdownOpened,
              "aria-controls": g,
              "aria-activedescendant": u >= 0 ? `${g}-${u}` : void 0,
              onChange: (b) => {
                r(b.currentTarget.value), a(!1), d(-1), m.openDropdown();
              }
            }
          ) }),
          /* @__PURE__ */ l.jsxs(
            Ee.Dropdown,
            {
              className: "font-selector-list",
              hidden: !m.dropdownOpened,
              "aria-labelledby": `${g}-heading`,
              children: [
                /* @__PURE__ */ l.jsx(ie, { component: "p", size: "xs", fw: 700, c: "dimmed", id: `${g}-heading`, className: "font-selector-heading", "data-i18n": "fonts.selectorHeading", children: y("fonts.selectorHeading") }),
                /* @__PURE__ */ l.jsxs(Ee.Options, { id: g, role: "listbox", children: [
                  x.map((b, T) => {
                    const $ = Jh(b, v.faces);
                    return /* @__PURE__ */ l.jsx(
                      LS,
                      {
                        id: `${g}-${T}`,
                        family: b,
                        face: NS($),
                        active: T === u,
                        selected: T === u,
                        onMouseDown: (F) => {
                          F.preventDefault(), C(b);
                        }
                      },
                      b
                    );
                  }),
                  x.length === 0 && /* @__PURE__ */ l.jsx(Ee.Empty, { className: "font-selector-none", children: /* @__PURE__ */ l.jsx(ie, { component: "span", size: "xs", c: "dimmed", "data-i18n": "fonts.noFamilyMatches", children: y("fonts.noFamilyMatches") }) })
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
function DS(e, t) {
  const n = window.document.createElement("span");
  n.className = "font-selector";
  const o = {
    initialFamily: "",
    initialDisabled: !1
  }, r = We(
    `font-selector-${++TS}`,
    n,
    /* @__PURE__ */ l.jsx(Qh, { host: e, onCommit: t, actions: o })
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
const id = "Aa Bb 0123";
function wr(e) {
  if (e.length <= 1) return e[0] ?? "";
  const t = wl();
  return new Intl.ListFormat(t === "pseudo" ? "en" : t, {
    style: "long",
    type: "conjunction"
  }).format(e);
}
function ld(e) {
  const t = e / 1048576;
  return t >= 10 ? `${ke(Math.round(t))} MB` : `${ke(Math.max(0.1, Math.round(t * 10) / 10))} MB`;
}
const To = /* @__PURE__ */ new Map();
function OS(e) {
  let t = To.get(e);
  if (!t && (t = nr(e).catch((n) => {
    throw To.delete(e), n;
  }), To.set(e, t), To.size > 64)) {
    const n = To.keys().next().value;
    n && To.delete(n);
  }
  return t;
}
function cd({
  url: e,
  unavailable: t,
  generation: n
}) {
  const [o, r] = f.useState(""), [s, a] = f.useState(!1);
  return f.useEffect(() => {
    let i = !0, c = "";
    return r(""), a(!1), OS(e).then((u) => {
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
function $S({ host: e, controller: t }) {
  const [n, o] = f.useState([]), [r, s] = f.useState([]), [a, i] = f.useState(id), [c, u] = f.useState(id), [d, p] = f.useState([]), [h, g] = f.useState(null), [m, v] = f.useState({}), [w, x] = f.useState(!1), [j, C] = f.useState(""), [k, R] = f.useState(!1), [M, D] = f.useState(0), [b, T] = f.useState(null), $ = Fe(), [F, B] = f.useState(!0), z = f.useRef(n), L = f.useRef(null), V = f.useRef(null), A = f.useRef(void 0);
  z.current = n;
  const E = f.useCallback((U, K) => {
    z.current = U, o(U), s(K), e.fontsChanged({ families: U, faces: K });
  }, [e]), N = f.useCallback(async () => {
    B(!0);
    const U = await ng();
    E([...U.families], [...U.faces]);
  }, [E]);
  f.useLayoutEffect(() => (t.reload = N, t.focusInstall = () => L.current?.focus(), t.hasFamilies = () => z.current.length > 0, t.releaseSamples = () => {
    B(!1), D((U) => U + 1);
  }, N(), () => {
    window.clearTimeout(A.current), t.reload = async () => {
    }, t.focusInstall = () => {
    }, t.hasFamilies = () => !1, t.releaseSamples = () => {
    };
  }), [t, N]);
  const O = f.useCallback(async () => {
    if (h) return h;
    const U = await Wd();
    return g(U), U;
  }, [h]);
  f.useEffect(() => {
    O().catch(() => g(null));
  }, [O]);
  const I = f.useCallback(async () => {
    try {
      const U = await O(), K = U.packs.default ?? [], ae = U.families.filter((he) => K.includes(he.family)).reduce((he, se) => he + se.bytes, 0);
      C(K.length ? y("fonts.defaultPackDescription", { names: wr(K), bytes: ld(ae) }) : y("fonts.noDefaultPack")), R(!1);
    } catch (U) {
      C(U instanceof yt ? y("fonts.packDescribeErrorCode", { error: U.message, code: U.code }) : y("fonts.packDescribeError")), R(!0);
    }
  }, [O]);
  f.useEffect(() => {
    n.length || I();
  }, [n.length, I]), f.useEffect(() => {
    let U = !0;
    return og().then((K) => {
      U && v(K);
    }).catch(() => {
      U && v({});
    }), () => {
      U = !1;
    };
  }, []);
  const _ = f.useCallback(async () => {
    e.project() && await e.refresh();
  }, [e]), H = async () => {
    await e.guard(y("fonts.installFonts"), async () => {
      x(!0), e.say(y("fonts.downloadingDefault"));
      try {
        const U = await Yc("default");
        await N(), await _(), e.say(y("fonts.installedFamilies", { names: wr(U.families) }));
      } finally {
        x(!1);
      }
    });
  }, W = (U) => {
    e.guard(y("fonts.installNamedPack", { pack: U }), async () => {
      try {
        await Yc(U), await N(), await _(), e.say(y("fonts.installedNamedPack", { pack: U }));
      } finally {
        D((K) => K + 1);
      }
    });
  }, X = (U) => {
    const K = [...U ?? []];
    V.current && (V.current.value = ""), K.length && e.guard(y("fonts.importFont"), async () => {
      p([]);
      let ae = 0;
      const he = [];
      for (const xe of K)
        try {
          const le = await sg(xe);
          ae += 1;
          const Y = [...new Set(le.imported.map((q) => q.family))];
          he.push(Y.length ? `${xe.name} → ${wr(Y)}` : y("fonts.importedFile", { file: xe.name }));
        } catch (le) {
          he.push(le instanceof yt ? `${xe.name}: ${le.message} (${le.code})` : `${xe.name}: ${String(le)}`);
        }
      p(he), await N(), ae && await _();
      const se = K.length - ae;
      ae ? e.say(Rt("fonts.importResult", ae, {
        refused: se ? Rt("fonts.refusedCount", se) : ""
      })) : e.say(y("fonts.noneImported", { refused: Rt("fonts.refusedCount", se) }), "error");
    });
  }, ee = (U) => {
    window.confirm(y("fonts.confirmRemove", { family: U })) && e.guard(y("fonts.removeAction", { family: U }), async () => {
      p([]);
      const K = await rg(U);
      p([Rt("fonts.removedFiles", K.removed, { family: U })]), await N(), await _(), e.say(y("fonts.removedFromStore", { family: U }));
    });
  }, re = (U) => {
    u(U), window.clearTimeout(A.current), A.current = window.setTimeout(() => {
      const K = U.trim();
      !K || [...K].some((ae) => /[\u0000-\u001f\u007f]/u.test(ae)) || i(K);
    }, 180);
  }, Q = h ? ["text", "display", "mono", ...Object.keys(h.packs).filter((U) => !["default", "text", "display", "mono"].includes(U)).sort()] : [], J = n.length === 0;
  return /* @__PURE__ */ l.jsxs(we, { gap: "md", "data-testid": "font-manager", children: [
    /* @__PURE__ */ l.jsx(oe, { id: "font-empty", "data-testid": "font-empty", hidden: !J, children: /* @__PURE__ */ l.jsxs(we, { gap: "sm", children: [
      /* @__PURE__ */ l.jsx(ie, { component: "p", size: "sm", children: y("fonts.noneInstalled") }),
      /* @__PURE__ */ l.jsx(ie, { component: "p", className: "font-install-copy", size: "sm", c: "dimmed", children: y("fonts.defaultPackCopy") }),
      /* @__PURE__ */ l.jsx(
        de,
        {
          id: "install-default",
          "data-testid": "install-default",
          ref: L,
          disabled: w || h !== null && (h.packs.default ?? []).length === 0,
          onClick: () => {
            H();
          },
          children: /* @__PURE__ */ l.jsxs(we, { gap: 2, children: [
            /* @__PURE__ */ l.jsx("span", { id: "install-default-label", children: w ? y("fonts.installingDefault") : y("fonts.installDefaultPack") }),
            /* @__PURE__ */ l.jsx(ie, { id: "install-default-detail", component: "span", size: "xs", c: k ? "red" : void 0, children: j })
          ] })
        }
      )
    ] }) }),
    /* @__PURE__ */ l.jsx(
      et,
      {
        className: "font-sample-field",
        ref: (U) => {
          U && (U.oninput = () => re(U.value));
        },
        "data-testid": "font-sample",
        label: y("fonts.customSample"),
        "aria-label": y("fonts.customSample"),
        value: c,
        maxLength: 64,
        hidden: J,
        onChange: (U) => re(U.currentTarget.value)
      }
    ),
    /* @__PURE__ */ l.jsx("ul", { id: "font-list", "data-testid": "font-list", className: "font-list", hidden: J, children: n.map((U) => {
      const K = r.filter((se) => se.family === U), ae = K.map(
        (se) => `${se.style === "italic" ? y("fonts.styleItalic") : y("fonts.styleNormal")} ${ke(se.weight)}`
      ).join(", "), he = K.find((se) => se.weight === 400 && se.style === "normal") ?? K.find((se) => se.style === "normal") ?? K[0];
      return /* @__PURE__ */ l.jsxs("li", { className: "font-family", "data-family": U, children: [
        /* @__PURE__ */ l.jsxs(Pe, { className: "font-family-head", justify: "space-between", align: "flex-start", gap: "sm", wrap: "nowrap", children: [
          /* @__PURE__ */ l.jsxs("div", { className: "font-family-text", children: [
            /* @__PURE__ */ l.jsx("strong", { children: U }),
            /* @__PURE__ */ l.jsx("span", { className: "font-faces", children: Rt("fonts.faceCount", K.length, { described: ae }) })
          ] }),
          /* @__PURE__ */ l.jsx(
            de,
            {
              size: "xs",
              color: "red",
              variant: "subtle",
              className: "small danger-action",
              "data-remove-family": U,
              "data-testid": `remove-font-${U}`,
              "aria-label": y("fonts.removeFamily", { family: U }),
              onClick: () => ee(U),
              children: y("fonts.removeButton")
            }
          )
        ] }),
        F && he ? /* @__PURE__ */ l.jsx(
          cd,
          {
            url: Ni(he, a),
            unavailable: "fonts.previewUnavailable",
            generation: M + $
          }
        ) : F ? /* @__PURE__ */ l.jsx("span", { className: "font-specimen-status", children: y("fonts.previewUnavailable") }) : null
      ] }, U);
    }) }),
    /* @__PURE__ */ l.jsx(
      Ae,
      {
        id: "font-pack-section",
        "data-testid": "font-pack-section",
        className: "font-pack-section",
        hidden: Q.length === 0,
        value: b,
        onChange: T,
        keepMounted: !0,
        keepMountedMode: "display-none",
        children: /* @__PURE__ */ l.jsxs(Ae.Item, { value: "packs", children: [
          /* @__PURE__ */ l.jsx(Ae.Control, { children: y("fonts.morePacks") }),
          /* @__PURE__ */ l.jsx(Ae.Panel, { children: /* @__PURE__ */ l.jsx(we, { id: "font-pack-options", "data-testid": "font-pack-options", className: "font-pack-options", gap: "sm", children: Q.map((U) => {
            const K = h?.packs[U] ?? [], ae = K.filter((se) => !n.includes(se)), he = h?.families.filter((se) => ae.includes(se.family)).reduce((se, xe) => se + xe.bytes, 0) ?? 0;
            return /* @__PURE__ */ l.jsx(
              de,
              {
                "data-pack": U,
                "data-testid": `font-pack-${U}`,
                className: "font-pack-button",
                variant: "default",
                disabled: ae.length === 0,
                onClick: () => W(U),
                children: /* @__PURE__ */ l.jsxs(we, { gap: "xs", align: "stretch", children: [
                  /* @__PURE__ */ l.jsx("strong", { children: y("fonts.namedPackTitle", { pack: U }) }),
                  /* @__PURE__ */ l.jsx(ie, { component: "span", size: "xs", c: "dimmed", children: ae.length ? y("fonts.namedPackDownload", { names: wr(K), bytes: ld(he) }) : y("fonts.namedPackInstalled", { names: wr(K) }) }),
                  /* @__PURE__ */ l.jsx(Pe, { gap: "xs", wrap: "wrap", className: "font-pack-samples", children: K.map((se) => {
                    const xe = r.filter((q) => q.family === se).find((q) => q.weight === 400 && q.style === "normal") ?? r.find((q) => q.family === se), le = m[se], Y = xe ? Ni(xe) : le ? `/catalogue-specimens/${le.src.replace(/^\.\//u, "")}` : null;
                    return /* @__PURE__ */ l.jsxs("span", { className: "font-pack-family", children: [
                      /* @__PURE__ */ l.jsx(ie, { component: "span", size: "xs", fw: 700, className: "font-pack-family-name", children: se }),
                      F && Y ? /* @__PURE__ */ l.jsx(
                        cd,
                        {
                          url: Y,
                          unavailable: xe ? "fonts.previewUnavailable" : "fonts.cataloguePreviewUnavailable",
                          generation: M + $
                        }
                      ) : Y ? null : /* @__PURE__ */ l.jsx("span", { className: "font-specimen-status", children: y("fonts.cataloguePreviewUnavailable") })
                    ] }, se);
                  }) })
                ] })
              },
              U
            );
          }) }) })
        ] })
      }
    ),
    /* @__PURE__ */ l.jsx(
      de,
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
        onChange: (U) => X(U.currentTarget.files)
      }
    ),
    /* @__PURE__ */ l.jsx("div", { id: "font-feedback", "data-testid": "font-feedback", className: "font-feedback", "aria-live": "polite", children: d.map((U, K) => /* @__PURE__ */ l.jsx("p", { children: U }, `${K}-${U}`)) })
  ] });
}
function _S(e, t) {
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
  return We("font-manager", t, /* @__PURE__ */ l.jsx($S, { host: e, controller: n })), {
    reload: () => n.reload(),
    focusInstall: () => n.focusInstall(),
    hasFamilies: () => n.hasFamilies(),
    releaseSamples: () => n.releaseSamples()
  };
}
class zS {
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
const FS = [
  { size: "1080x1080", width: 1080, height: 1080, label: "common.square" },
  { size: "1920x1080", width: 1920, height: 1080, label: "common.landscape" },
  { size: "1080x1350", width: 1080, height: 1350, label: "common.portrait" },
  { size: "1080x1920", width: 1080, height: 1920, label: "common.story" }
];
function BS({
  host: e,
  controller: t
}) {
  const [n, o] = f.useState(!1), [r, s] = f.useState(""), [a, i] = f.useState(1080), [c, u] = f.useState(1080), [d, p] = f.useState("#ffffff"), [h, g] = f.useState("1080x1080"), [m, v] = f.useState(!1);
  Fe(), f.useEffect(() => (t.current = () => {
    s(""), i(1080), u(1080), p("#ffffff"), g("1080x1080"), o(!0);
  }, () => {
    t.current = null;
  }), [t]);
  async function w(x) {
    x.preventDefault();
    const j = r.trim(), C = Number(a), k = Number(c);
    if (!(!j || !Number.isFinite(C) || !Number.isFinite(k)) && !(C <= 0 || k <= 0 || m)) {
      v(!0);
      try {
        await e.create(j, C, k, d) && o(!1);
      } finally {
        v(!1);
      }
    }
  }
  return /* @__PURE__ */ l.jsx(
    it,
    {
      id: "new-project-dialog",
      "data-state": n ? "open" : "closed",
      opened: n,
      onClose: () => o(!1),
      title: y("dialogs.newProjectTitle"),
      centered: !0,
      size: "lg",
      children: /* @__PURE__ */ l.jsx("form", { id: "new-project-form", onSubmit: (x) => {
        w(x);
      }, children: /* @__PURE__ */ l.jsxs(we, { gap: "md", children: [
        /* @__PURE__ */ l.jsx(
          et,
          {
            id: "new-project-name",
            label: y("common.name"),
            placeholder: y("dialogs.projectNamePlaceholder"),
            value: r,
            onChange: (x) => s(x.currentTarget.value),
            autoComplete: "off",
            required: !0,
            "data-autofocus": !0
          }
        ),
        /* @__PURE__ */ l.jsxs(we, { gap: "xs", children: [
          /* @__PURE__ */ l.jsx(ie, { fw: 600, children: y("canvas.label") }),
          /* @__PURE__ */ l.jsx(Qs, { id: "canvas-presets", cols: { base: 2, sm: 4 }, children: FS.map((x) => /* @__PURE__ */ l.jsx(
            de,
            {
              type: "button",
              "data-size": x.size,
              variant: h === x.size ? "light" : "default",
              onClick: () => {
                i(x.width), u(x.height), g(x.size);
              },
              children: y(x.label)
            },
            x.size
          )) })
        ] }),
        /* @__PURE__ */ l.jsxs(Pe, { grow: !0, align: "start", children: [
          /* @__PURE__ */ l.jsx(
            Go,
            {
              id: "new-project-width",
              label: y("common.width"),
              value: a,
              onChange: (x) => {
                i(x), g("");
              },
              min: 1,
              allowDecimal: !1,
              required: !0
            }
          ),
          /* @__PURE__ */ l.jsx(
            Go,
            {
              id: "new-project-height",
              label: y("common.height"),
              value: c,
              onChange: (x) => {
                u(x), g("");
              },
              min: 1,
              allowDecimal: !1,
              required: !0
            }
          ),
          /* @__PURE__ */ l.jsx(
            es,
            {
              id: "new-project-background",
              label: y("common.background"),
              value: d,
              onChange: p,
              format: "hex",
              required: !0
            }
          )
        ] }),
        /* @__PURE__ */ l.jsxs(Pe, { justify: "flex-end", children: [
          /* @__PURE__ */ l.jsx(de, { id: "new-project-cancel", type: "button", variant: "default", onClick: () => o(!1), children: y("common.cancel") }),
          /* @__PURE__ */ l.jsx(de, { id: "create-project-confirm", type: "submit", loading: m, children: y("dialogs.createProject") })
        ] })
      ] }) })
    }
  );
}
function VS(e) {
  const t = document.getElementById("new-project-dialog-mount");
  if (!t) throw new Error("missing element #new-project-dialog-mount");
  const n = { current: null };
  return We("project-create", t, /* @__PURE__ */ l.jsx(BS, { host: e, controller: n })), { open: () => n.current?.() };
}
function HS({ controller: e }) {
  const [t, n] = f.useState(null), [o, r] = f.useState(!1);
  Fe();
  const [s, a] = f.useState(""), i = f.useRef(null), c = f.useRef(null), u = f.useRef(null), d = f.useCallback(() => {
    r(!1), n(null), a("");
  }, []), p = f.useCallback((g) => {
    g.preventDefault();
    const m = i.current;
    if (!m?.reportValidity()) return;
    const v = m.value.trim();
    if (!v) return;
    const w = t?.submit;
    d(), w?.(v);
  }, [d, t]), h = f.useCallback((g) => {
    n(g), a(""), r(!0);
  }, []);
  return e.open = h, /* @__PURE__ */ l.jsxs(
    it,
    {
      id: "name-dialog",
      "data-state": o ? "open" : "closed",
      opened: o,
      onClose: d,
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
      ref: (g) => {
        g && Object.defineProperty(g, "open", {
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
            onSubmit: p,
            onKeyDown: (g) => {
              g.key === "Enter" && (g.preventDefault(), c.current && u.current && c.current.requestSubmit(u.current));
            },
            children: [
              /* @__PURE__ */ l.jsx(
                et,
                {
                  id: "name-dialog-input",
                  ref: i,
                  label: /* @__PURE__ */ l.jsx("span", { id: "name-dialog-label", children: t ? y(t.labelKey) : y("common.name") }),
                  value: s,
                  onChange: (g) => a(g.currentTarget.value),
                  autoComplete: "off",
                  maxLength: 80,
                  required: !0,
                  autoFocus: !0
                }
              ),
              /* @__PURE__ */ l.jsxs(Jn, { justify: "flex-end", gap: "sm", mt: "lg", children: [
                /* @__PURE__ */ l.jsx(de, { type: "button", variant: "default", onClick: d, children: y("common.cancel") }),
                /* @__PURE__ */ l.jsx(de, { id: "name-dialog-confirm", ref: u, type: "submit", children: t ? y(t.confirmKey) : y("common.save") })
              ] })
            ]
          }
        )
      ]
    }
  );
}
function WS() {
  const e = window.document.createElement("div");
  e.dataset.island = "name-prompt", window.document.body.append(e);
  const t = {};
  We("name-prompt", e, /* @__PURE__ */ l.jsx(HS, { controller: t }));
  const n = t.open;
  if (!n) throw new Error("Mantine name prompt failed to mount");
  return {
    request(o, r, s, a) {
      n({ titleKey: o, labelKey: r, confirmKey: s, submit: a });
    }
  };
}
const US = {
  chart: "generated.kindChart",
  table: "generated.kindTable",
  qr: "generated.kindQr"
}, em = {
  bar: "generated.typeBar",
  column: "generated.typeColumn",
  line: "generated.typeLine",
  area: "generated.typeArea",
  pie: "generated.typePie",
  donut: "generated.typeDonut",
  scatter: "generated.typeScatter"
};
function ud(e) {
  return e === "qr" ? "data" : "csv";
}
function qS({ controller: e }) {
  Fe();
  const [t, n] = f.useState(null), [o, r] = f.useState(!1), [s, a] = f.useState("chart"), [i, c] = f.useState("csv"), [u, d] = f.useState("bar"), [p, h] = f.useState(""), [g, m] = f.useState(null), [v, w] = f.useState(""), [x, j] = f.useState(""), [C, k] = f.useState(null), [R, M] = f.useState(!1), D = f.useCallback(() => {
    r(!1), n(null), k(null), M(!1);
  }, []);
  e.open = (B) => {
    n(B), a(B.kind), c(B.mode === "replace" ? "json" : ud(B.kind)), d("bar"), h(""), m(null), w(B.spec), j(""), k(null), M(!1), r(!0);
  };
  const b = async () => {
    if (i === "json") {
      let z;
      try {
        z = JSON.parse(v);
      } catch {
        throw new Error(y("generated.invalidJson"));
      }
      if (!z || typeof z != "object" || Array.isArray(z))
        throw new Error(y("generated.invalidJson"));
      return { spec: { ...z, kind: s } };
    }
    if (i === "data") {
      if (!x) throw new Error(y("generated.dataRequired"));
      return { spec: { kind: "qr", data: x } };
    }
    if (!g) throw new Error(y("generated.fileRequired"));
    const B = await g.text();
    return s === "chart" ? { csv: { kind: "chart", chartType: u, text: B, ...p.trim() ? { title: p.trim() } : {} } } : { csv: { kind: "table", text: B } };
  }, T = async (B) => {
    if (B.preventDefault(), !t || R) return;
    k(null);
    let z;
    try {
      z = await b();
    } catch (L) {
      k(L instanceof Error ? L.message : String(L));
      return;
    }
    M(!0);
    try {
      await t.submit(z), D();
    } catch (L) {
      M(!1), k(L instanceof Error ? L.message : String(L));
    }
  }, $ = t?.mode === "replace", F = s === "qr" ? [{ value: "data", label: y("generated.sourceData") }, { value: "json", label: y("generated.sourceJson") }] : [{ value: "csv", label: y("generated.sourceCsv") }, { value: "json", label: y("generated.sourceJson") }];
  return /* @__PURE__ */ l.jsx(
    it,
    {
      id: "generated-dialog",
      "data-state": o ? "open" : "closed",
      opened: o,
      onClose: D,
      title: y($ ? "generated.replaceTitle" : "generated.insertTitle"),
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
        T(B);
      }, children: /* @__PURE__ */ l.jsxs(we, { gap: "sm", children: [
        $ ? null : /* @__PURE__ */ l.jsx(
          uo,
          {
            id: "generated-kind",
            fullWidth: !0,
            value: s,
            onChange: (B) => {
              const z = B;
              a(z), c(ud(z)), k(null);
            },
            data: ["chart", "table", "qr"].map((B) => ({ value: B, label: y(US[B]) }))
          }
        ),
        $ ? null : /* @__PURE__ */ l.jsx(
          uo,
          {
            id: "generated-source",
            fullWidth: !0,
            size: "xs",
            value: i,
            onChange: (B) => {
              c(B), k(null);
            },
            data: F
          }
        ),
        i === "csv" ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
          /* @__PURE__ */ l.jsx(
            Sa,
            {
              id: "generated-csv",
              label: y("generated.csvFile"),
              description: y(s === "chart" ? "generated.csvChartHint" : "generated.csvTableHint"),
              accept: ".csv,text/csv",
              value: g,
              onChange: m,
              clearable: !0
            }
          ),
          s === "chart" ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
            /* @__PURE__ */ l.jsx(
              co,
              {
                id: "generated-chart-type",
                label: y("generated.chartType"),
                value: u,
                onChange: (B) => d(B.currentTarget.value),
                data: Ud.map((B) => ({ value: B, label: y(em[B]) }))
              }
            ),
            /* @__PURE__ */ l.jsx(
              et,
              {
                id: "generated-title",
                label: y("generated.chartTitle"),
                value: p,
                onChange: (B) => h(B.currentTarget.value),
                maxLength: 200
              }
            )
          ] }) : null
        ] }) : null,
        i === "data" ? /* @__PURE__ */ l.jsx(
          et,
          {
            id: "generated-qr-data",
            label: y("generated.qrData"),
            description: y("generated.qrDataHint"),
            value: x,
            onChange: (B) => j(B.currentTarget.value),
            autoComplete: "off"
          }
        ) : null,
        i === "json" ? /* @__PURE__ */ l.jsx(
          lo,
          {
            id: "generated-spec",
            label: y("generated.specJson"),
            description: y("generated.specJsonHint"),
            value: v,
            onChange: (B) => w(B.currentTarget.value),
            autosize: !0,
            minRows: 8,
            maxRows: 18,
            styles: { input: { fontFamily: "var(--mantine-font-family-monospace)", fontSize: "0.8rem" } }
          }
        ) : null,
        C ? /* @__PURE__ */ l.jsx(ma, { id: "generated-error", color: "red", variant: "light", children: C }) : null,
        /* @__PURE__ */ l.jsxs(Jn, { justify: "flex-end", gap: "sm", mt: "sm", children: [
          /* @__PURE__ */ l.jsx(de, { type: "button", variant: "default", onClick: D, children: y("common.cancel") }),
          /* @__PURE__ */ l.jsx(de, { id: "generated-confirm", type: "submit", loading: R, children: y($ ? "generated.replaceConfirm" : "generated.insertConfirm") })
        ] })
      ] }) })
    }
  );
}
function KS() {
  const e = window.document.createElement("div");
  e.dataset.island = "generated-dialog", window.document.body.append(e);
  const t = {};
  We("generated-dialog", e, /* @__PURE__ */ l.jsx(qS, { controller: t }));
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
function YS(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function XS({ controller: e }) {
  const { colorScheme: t, setColorScheme: n } = Wv(), [o, r] = f.useState(!1), [s, a] = f.useState("settings-agents");
  Fe();
  const i = f.useRef(null), c = f.useRef(null), u = f.useRef(null);
  function d(g = "settings-agents", m) {
    a(g), m && (i.current && (i.current.checked = m.follow), c.current && (c.current.value = m.language)), r(!0);
  }
  function p() {
    r(!1);
  }
  f.useLayoutEffect(() => {
    e.current = { open: d, close: p, isOpen: () => o };
  }), f.useLayoutEffect(() => {
    const g = u.current;
    if (g)
      return Object.defineProperty(g, "open", {
        configurable: !0,
        get: () => o
      }), Object.defineProperty(g, "close", {
        configurable: !0,
        value: (m) => p()
      }), () => {
        delete g.open, delete g.close;
      };
  }, [o]), f.useEffect(() => () => {
    e.current = null;
  }, [e]);
  function h(g) {
    g.preventDefault(), g.nativeEvent.submitter?.value === "cancel" && p();
  }
  return /* @__PURE__ */ l.jsx(it, { ref: u, id: "settings-dialog", "data-state": o ? "open" : "closed", opened: o, onClose: p, title: null, withCloseButton: !1, centered: !0, size: "xl", withinPortal: !1, keepMounted: !0, keepMountedMode: "display-none", children: /* @__PURE__ */ l.jsx("form", { id: "settings-form", onSubmit: h, children: /* @__PURE__ */ l.jsxs(we, { gap: "md", children: [
    /* @__PURE__ */ l.jsxs(Pe, { justify: "space-between", align: "flex-start", children: [
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsx(ie, { size: "xs", c: "dimmed", children: y("settings.preferences") }),
        /* @__PURE__ */ l.jsx(ie, { component: "h2", fw: 700, children: y("settings.openButton") })
      ] }),
      /* @__PURE__ */ l.jsx(de, { id: "settings-close", type: "submit", value: "cancel", variant: "subtle", title: y("common.close"), "aria-label": y("common.close"), children: "×" })
    ] }),
    /* @__PURE__ */ l.jsxs(Ae, { value: s, onChange: (g) => a(g), variant: "separated", keepMounted: !0, keepMountedMode: "display-none", children: [
      /* @__PURE__ */ l.jsxs(Ae.Item, { id: "settings-agents", className: "settings-section", value: "settings-agents", children: [
        /* @__PURE__ */ l.jsx(Ae.Control, { children: /* @__PURE__ */ l.jsxs(Pe, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx("i", { className: "ph ph-robot", "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsxs(we, { gap: 0, children: [
            /* @__PURE__ */ l.jsx(ie, { size: "xs", c: "dimmed", children: y("settings.collaboration") }),
            /* @__PURE__ */ l.jsx(ie, { id: "settings-agents-heading", fw: 600, children: y("settings.aiAgents") })
          ] })
        ] }) }),
        /* @__PURE__ */ l.jsx(Ae.Panel, { children: /* @__PURE__ */ l.jsxs(we, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx(de, { id: "agents", type: "button", leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-plugs-connected", "aria-hidden": "true" }), children: y("agents.dialogTitle") }),
          /* @__PURE__ */ l.jsx(on, { id: "setting-follow", ref: i, defaultChecked: !0, label: y("agents.followChanges") }),
          /* @__PURE__ */ l.jsx(ie, { size: "sm", c: "dimmed", children: y("agents.followHint") })
        ] }) })
      ] }),
      /* @__PURE__ */ l.jsxs(Ae.Item, { id: "settings-document", className: "settings-section", value: "settings-document", children: [
        /* @__PURE__ */ l.jsx(Ae.Control, { children: /* @__PURE__ */ l.jsxs(Pe, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx("i", { className: "ph ph-file", "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsxs(we, { gap: 0, children: [
            /* @__PURE__ */ l.jsx(ie, { size: "xs", c: "dimmed", children: y("settings.project") }),
            /* @__PURE__ */ l.jsx(ie, { id: "settings-document-heading", fw: 600, children: y("settings.projectActions") })
          ] })
        ] }) }),
        /* @__PURE__ */ l.jsx(Ae.Panel, { children: /* @__PURE__ */ l.jsxs(we, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx(de, { id: "rename-project", type: "button", variant: "default", disabled: !0, leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-pencil-simple", "aria-hidden": "true" }), children: y("projects.renameButton") }),
          /* @__PURE__ */ l.jsx(de, { id: "duplicate-project", type: "button", variant: "default", disabled: !0, leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-copy", "aria-hidden": "true" }), children: y("projects.duplicateButton") }),
          /* @__PURE__ */ l.jsx(de, { id: "reload", type: "button", variant: "default", disabled: !0, leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-arrows-clockwise", "aria-hidden": "true" }), children: y("projects.reloadButton") }),
          /* @__PURE__ */ l.jsx(de, { id: "delete-project", type: "button", color: "red", variant: "light", disabled: !0, leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-trash", "aria-hidden": "true" }), children: y("projects.deleteButton") })
        ] }) })
      ] }),
      /* @__PURE__ */ l.jsxs(Ae.Item, { id: "settings-fonts", className: "settings-section", value: "settings-fonts", children: [
        /* @__PURE__ */ l.jsx(Ae.Control, { children: /* @__PURE__ */ l.jsxs(Pe, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx("i", { className: "ph ph-text-aa", "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsxs(we, { gap: 0, children: [
            /* @__PURE__ */ l.jsx(ie, { size: "xs", c: "dimmed", children: y("settings.workspace") }),
            /* @__PURE__ */ l.jsx(ie, { id: "settings-fonts-heading", fw: 600, children: y("toolbar.fontsButton") })
          ] })
        ] }) }),
        /* @__PURE__ */ l.jsx(Ae.Panel, { children: /* @__PURE__ */ l.jsxs(we, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx(ie, { className: "hint", size: "sm", c: "dimmed", children: y("fonts.settingsHint") }),
          /* @__PURE__ */ l.jsx(de, { id: "settings-fonts-open", type: "button", variant: "default", leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-arrow-square-out", "aria-hidden": "true" }), children: y("fonts.openTools") })
        ] }) })
      ] }),
      /* @__PURE__ */ l.jsxs(Ae.Item, { id: "settings-application", className: "settings-section", value: "settings-application", children: [
        /* @__PURE__ */ l.jsx(Ae.Control, { children: /* @__PURE__ */ l.jsxs(Pe, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx("i", { className: "ph ph-gear-six", "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsxs(we, { gap: 0, children: [
            /* @__PURE__ */ l.jsx(ie, { size: "xs", c: "dimmed", children: y("settings.application") }),
            /* @__PURE__ */ l.jsx(ie, { id: "settings-application-heading", fw: 600, children: y("settings.updatesControl") })
          ] })
        ] }) }),
        /* @__PURE__ */ l.jsx(Ae.Panel, { children: /* @__PURE__ */ l.jsxs(we, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx(co, { id: "setting-language", ref: c, label: /* @__PURE__ */ l.jsx("span", { "data-i18n": "settings.languageLabel", children: y("settings.languageLabel") }), defaultValue: "en", data: [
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
                uo,
                {
                  id: "setting-appearance",
                  name: "setting-appearance",
                  "aria-labelledby": "setting-appearance-label",
                  fullWidth: !0,
                  value: t === "auto" ? "system" : t,
                  onChange: (g) => {
                    g === "system" ? n("auto") : (g === "light" || g === "dark") && n(g);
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
          /* @__PURE__ */ l.jsx(on, { id: "setting-update-check", label: y("updates.dailyCheckSetting") }),
          /* @__PURE__ */ l.jsxs(ie, { size: "sm", c: "dimmed", children: [
            y("updates.dailyCheckBeforeCommand"),
            " ",
            /* @__PURE__ */ l.jsx("code", { children: "assemblash upgrade" }),
            y("updates.dailyCheckAfterCommand")
          ] }),
          /* @__PURE__ */ l.jsx(ie, { id: "update-note", component: "p", size: "sm", c: "dimmed", hidden: !0, "aria-live": "polite" }),
          /* @__PURE__ */ l.jsxs(we, { id: "setting-program", gap: 2, children: [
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
          /* @__PURE__ */ l.jsx(de, { id: "shutdown", type: "button", color: "red", variant: "light", hidden: !0, leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-power", "aria-hidden": "true" }), children: y("app.stop") })
        ] }) })
      ] })
    ] })
  ] }) }) });
}
function GS() {
  const e = YS("settings-dialog-mount"), t = { current: null };
  return We("settings", e, /* @__PURE__ */ l.jsx(XS, { controller: t })), {
    open: (n, o) => t.current?.open(n, o),
    close: () => t.current?.close(),
    isOpen: () => t.current?.isOpen() ?? !1
  };
}
function ZS(e, t) {
  const n = new Set(t), o = e.filter((a) => !n.has(a)), r = e.findIndex((a) => n.has(a)), s = r < 0 ? o.length : e.slice(0, r).filter((a) => !n.has(a)).length;
  return [...o.slice(0, s), ...t, ...o.slice(s)];
}
const qs = 64;
class JS {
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
    if (this.entries.length >= qs) throw new RangeError(`at most ${qs} tabs`);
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
function QS(e) {
  const t = { projects: [], active: null };
  if (!e || typeof e != "object" || Array.isArray(e)) return t;
  const n = e.projects;
  if (!Array.isArray(n)) return t;
  const o = [];
  for (const s of n)
    if (!(typeof s != "string" || s.length === 0 || o.includes(s)) && (o.push(s), o.length === qs))
      break;
  const r = e.active;
  return {
    projects: o,
    active: typeof r == "string" && o.includes(r) ? r : o[0] ?? null
  };
}
function eC(e, t) {
  const n = t.trim().toLocaleLowerCase();
  return e.filter((o) => !n || o.toLocaleLowerCase().includes(n));
}
function tC(e, t, n = qs) {
  if (e.length === 0) return { kind: "empty" };
  const o = e.filter((r) => !t.includes(r));
  return t.length + o.length > n ? { kind: "tooMany", count: e.length, max: n } : { kind: "open", pages: [...e], toOpen: o, order: ZS(t, e) };
}
const gi = {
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
function nC({ host: e, controller: t, boundary: n }) {
  const [o, r] = f.useState({
    projects: [],
    query: "",
    currentProject: null,
    unreadable: []
  }), [s, a] = f.useState(""), i = f.useRef(""), [c, u] = f.useState(y("projects.searchPlaceholder")), [d, p] = f.useState(!1), [h, g] = f.useState(-1), [m, v] = f.useState(t.pageSets), w = Fe(), x = f.useRef(null), j = f.useRef(!1), C = f.useRef(void 0), k = f.useRef(o);
  k.current = o, f.useEffect(() => (t.setProjects = (E) => {
    if (k.current = E, r(E), g(-1), !E.query) {
      const N = E.currentProject ? E.projects.find((O) => O.id === E.currentProject) : void 0;
      u(N?.name ?? N?.id ?? (E.projects.length ? y("projects.searchPlaceholder") : y("projects.none")));
    }
  }, t.setCurrentProject = (E) => {
    const N = k.current, O = { ...N, currentProject: E };
    k.current = O, r(O);
    const I = E ? N.projects.find((_) => _.id === E) : void 0;
    u(I?.name ?? I?.id ?? (N.projects.length ? y("projects.searchPlaceholder") : y("projects.none")));
  }, t.setPageSets = (E) => v(E), v(t.pageSets), t.focus = () => x.current?.focus(), t.setOpen = (E) => {
    p((N) => {
      const O = E ?? !N;
      return O && !N && (j.current = !0), O;
    }), E === !1 && g(-1);
  }, () => {
    window.clearTimeout(C.current), t.setProjects = () => {
    }, t.setCurrentProject = () => {
    }, t.setPageSets = () => {
    }, t.focus = () => {
    }, t.setOpen = () => {
    };
  }), [t]), f.useEffect(() => {
    e.openChanged?.(d), d && j.current && x.current?.focus(), j.current = !1;
  }, [d]), f.useEffect(() => {
    if (s) return;
    const E = o.currentProject ? o.projects.find((N) => N.id === o.currentProject) : void 0;
    u(E?.name ?? E?.id ?? (o.projects.length ? y("projects.searchPlaceholder") : y("projects.none")));
  }, [w]), f.useEffect(() => {
    const E = (N) => {
      (!(N.target instanceof Node) || !n.contains(N.target)) && (p(!1), g(-1));
    };
    return document.addEventListener("pointerdown", E), () => document.removeEventListener("pointerdown", E);
  }, [n]);
  function R(E) {
    p(E), E || g(-1);
  }
  function M(E) {
    const N = { ...k.current, currentProject: E.id };
    k.current = N, r(N), u(E.name ?? E.id), i.current = "", a(""), x.current && (x.current.value = ""), x.current?.blur(), R(!1), e.openProject(E.id);
  }
  function D(E) {
    i.current = E, a(E), window.clearTimeout(C.current), C.current = window.setTimeout(() => e.search(E.trim()), 150);
  }
  function b(E) {
    i.current = "", a(""), x.current && (x.current.value = ""), x.current?.blur(), R(!1), e.openPageSet(E);
  }
  const T = eC(m, s), $ = o.projects.length + T.length, F = (E) => E < o.projects.length ? `project-option-${E}` : `page-set-option-${E - o.projects.length}`;
  function B(E) {
    if (d || R(!0), $ === 0) return;
    const N = E > 0 ? 0 : $ - 1, O = h < 0 ? N : Math.max(0, Math.min($ - 1, h + E));
    g(O), window.requestAnimationFrame(() => {
      document.getElementById(F(O))?.scrollIntoView({ block: "nearest" });
    });
  }
  const z = s.trim().toLocaleLowerCase(), L = o.unreadable.filter((E) => !z || E.id.toLocaleLowerCase().includes(z)), V = o.projects.length === 0 && T.length === 0 && L.length === 0 ? o.query ? y("projects.noMatching") : y("projects.none") : "", A = d && h >= 0 && h < $ ? F(h) : void 0;
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx("i", { className: "ph ph-magnifying-glass", "aria-hidden": "true" }),
    /* @__PURE__ */ l.jsx(
      et,
      {
        id: "project-search",
        "data-current-project": o.currentProject ?? "",
        ref: x,
        type: "search",
        autoComplete: "off",
        defaultValue: "",
        placeholder: c,
        "aria-label": y("projects.searchPlaceholder"),
        "aria-controls": "project-options",
        "aria-expanded": d,
        "aria-autocomplete": "list",
        "aria-activedescendant": A,
        role: "combobox",
        onChange: (E) => D(E.currentTarget.value),
        onFocus: () => R(!0),
        onKeyDown: (E) => {
          if (E.key === "ArrowDown" || E.key === "ArrowUp") {
            E.preventDefault(), B(E.key === "ArrowDown" ? 1 : -1);
            return;
          }
          if (E.key === "Escape") {
            R(!1);
            return;
          }
          if (E.key !== "Enter") return;
          const N = x.current?.value ?? i.current;
          N !== i.current && (i.current = N, a(N));
          const O = h >= o.projects.length ? T[h - o.projects.length] : void 0;
          if (O) {
            E.preventDefault(), b(O);
            return;
          }
          const I = o.projects[h], _ = N.trim().toLocaleLowerCase(), W = o.projects.find(
            (X) => X.id.toLocaleLowerCase() === _ || (X.name ?? X.id).toLocaleLowerCase() === _
          ) ?? I;
          W && (E.preventDefault(), M(W));
        }
      }
    ),
    /* @__PURE__ */ l.jsx(
      de,
      {
        id: "project-picker-toggle",
        className: "project-picker-toggle",
        type: "button",
        variant: "subtle",
        "aria-label": y("projects.showButton"),
        "aria-controls": "project-options",
        "aria-expanded": d,
        onClick: () => {
          const E = !d;
          E && (j.current = !0), R(E);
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
        hidden: !d,
        children: [
          o.projects.map((E, N) => /* @__PURE__ */ l.jsxs(
            de,
            {
              id: `project-option-${N}`,
              className: `project-option${N === h ? " active" : ""}`,
              styles: gi,
              type: "button",
              variant: "subtle",
              title: E.name ?? E.id,
              "data-project-id": E.id,
              role: "option",
              "aria-selected": E.id === o.currentProject,
              onClick: () => M(E),
              children: [
                /* @__PURE__ */ l.jsx("strong", { children: E.name ?? E.id }),
                /* @__PURE__ */ l.jsx(
                  "span",
                  {
                    className: "project-option-count",
                    "data-i18n-count": "projects.layerCount",
                    "data-count": String(E.layers),
                    children: Rt("projects.layerCount", E.layers)
                  }
                )
              ]
            },
            E.id
          )),
          L.map((E) => /* @__PURE__ */ l.jsxs(
            de,
            {
              className: "project-option project-option-unreadable",
              styles: gi,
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
                /* @__PURE__ */ l.jsx("span", { className: "project-option-count", children: y("projects.unreadable") })
              ]
            },
            `unreadable:${E.id}`
          )),
          T.length > 0 ? /* @__PURE__ */ l.jsx("p", { className: "project-options-heading", role: "presentation", children: y("pageSets.heading") }) : null,
          T.map((E, N) => /* @__PURE__ */ l.jsxs(
            de,
            {
              id: `page-set-option-${N}`,
              className: `project-option page-set-option${o.projects.length + N === h ? " active" : ""}`,
              styles: gi,
              type: "button",
              variant: "subtle",
              title: y("pageSets.openLabel", { set: E }),
              "data-page-set": E,
              role: "option",
              "aria-selected": !1,
              onClick: () => b(E),
              children: [
                /* @__PURE__ */ l.jsxs("strong", { children: [
                  /* @__PURE__ */ l.jsx("i", { className: "ph ph-files", "aria-hidden": "true" }),
                  " ",
                  E
                ] }),
                /* @__PURE__ */ l.jsx("span", { className: "project-option-count", children: y("pageSets.option") })
              ]
            },
            `set:${E}`
          )),
          V ? /* @__PURE__ */ l.jsx("p", { className: "project-options-empty", children: V }) : null
        ]
      }
    )
  ] });
}
function oC(e, t) {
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
    /* @__PURE__ */ l.jsx(
      nC,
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
function rC(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function dd(e) {
  return e.kind ?? "text";
}
const sC = 384;
function aC({ host: e, projectController: t }) {
  const [n, o] = f.useState([]), [r, s] = f.useState(() => /* @__PURE__ */ new Map()), [a, i] = f.useState([]), [c, u] = f.useState(""), [d, p] = f.useState([]), [h, g] = f.useState(!1), [m, v] = f.useState(!1);
  Fe();
  const [w, x] = f.useState(null), j = f.useRef([]), C = f.useRef(h);
  C.current = h;
  const k = f.useRef(null), R = f.useRef(null);
  function M() {
    for (const A of j.current) URL.revokeObjectURL(A);
    j.current = [];
  }
  function D() {
    const A = {};
    for (const E of n) {
      const N = r.get(E.name);
      N && (A[E.name] = N);
    }
    return A;
  }
  function b(A, E) {
    s((N) => new Map(N).set(A, E));
  }
  async function T(A, E) {
    M(), p([]);
    const N = E.previews;
    if (N && N.length === E.variants.length) {
      p(E.variants.map((I, _) => ({ variant: I, url: N[_] ?? "" })));
      return;
    }
    const O = await Promise.all(E.variants.map(async (I) => {
      const _ = await ro(Pi(A, I.name));
      return j.current.push(_), { variant: I, url: _ };
    }));
    p(O);
  }
  async function $(A) {
    await e.guard(y("templates.downloadButton"), async () => {
      const E = e.project();
      if (!E) return;
      const N = URL.createObjectURL(await nr(Pi(E, A))), O = document.createElement("a");
      O.href = N, O.download = `${A}.png`, O.click(), setTimeout(() => URL.revokeObjectURL(N), 1e3);
    });
  }
  async function F(A, E) {
    await e.guard(A, async () => {
      const N = e.project();
      if (!N) return;
      const O = await ig(N, E, 1, sC);
      await T(N, O), e.say(Rt("templates.renderedCount", O.variants.length, {
        what: A,
        version: ke(O.templateVersion)
      }));
    });
  }
  async function B(A = null) {
    const E = e.project();
    if (s(/* @__PURE__ */ new Map()), i([]), u(""), M(), p([]), !E) {
      o([]), C.current = !1, g(!1);
      return;
    }
    const N = await ag(E), O = N.isTemplate ? N.slots : [];
    o(O), C.current = O.length > 0, g(O.length > 0);
    const I = /* @__PURE__ */ new Map();
    for (const _ of O)
      dd(_) === "color" && I.set(_.name, "#000000");
    if (A) {
      for (const [_, H] of A.values)
        O.some((W) => W.name === _) && I.set(_, H);
      i([...A.batch]), u(A.variantName);
    }
    s(I);
  }
  f.useLayoutEffect(() => {
    t.current = {
      projectChanged: B,
      draft: () => ({ values: new Map(r), batch: [...a], variantName: c }),
      setOpen: v,
      isVisible: () => C.current
    };
  }), f.useEffect(() => () => {
    t.current = null, M();
  }, [t]);
  async function z(A) {
    const E = A.currentTarget.files?.[0];
    A.currentTarget.value = "", E && await e.guard(y("templates.loadValues"), async () => {
      if (E.name.toLowerCase().endsWith(".csv")) {
        const I = e.project();
        if (!I) return;
        const _ = await lg(I, await E.text());
        i(_), e.say(Rt("templates.loadedVariants", _.length, { file: E.name }));
        return;
      }
      const N = JSON.parse(await E.text());
      if (!Array.isArray(N)) throw new Error(y("templates.expectedArray"));
      const O = [];
      for (const I of N) {
        const _ = I;
        if (typeof _.name != "string") throw new Error(y("templates.missingName"));
        const H = {};
        for (const [W, X] of Object.entries(_.values ?? {})) H[W] = String(X);
        O.push({ name: _.name, values: H });
      }
      i(O), e.say(Rt("templates.loadedVariants", O.length, { file: E.name }));
    });
  }
  async function L(A) {
    const E = A.currentTarget.files?.[0];
    A.currentTarget.value = "";
    const N = w;
    x(null), !(!E || !N) && await e.guard(y("templates.importImage"), async () => {
      const O = e.project();
      if (!O) return;
      const I = await pl(O, E);
      b(N, I.asset.id), await e.refresh(), s((_) => new Map(_)), e.say(y("templates.importedImage", { file: E.name, slot: N }));
    });
  }
  const V = e.document()?.assets ?? [];
  return /* @__PURE__ */ l.jsxs(we, { component: "section", id: "templates", className: m ? "templates open" : "templates", hidden: !h, gap: "md", "aria-label": y("templates.drawerLabel"), children: [
    /* @__PURE__ */ l.jsxs(Pe, { justify: "space-between", align: "flex-start", children: [
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsx(ie, { size: "xs", c: "dimmed", children: y("templates.workspace") }),
        /* @__PURE__ */ l.jsx(ie, { component: "h2", fw: 700, children: y("templates.buildVariants") })
      ] }),
      /* @__PURE__ */ l.jsx(de, { id: "templates-close", type: "button", variant: "subtle", title: y("templates.close"), "aria-label": y("common.close"), children: "×" })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 18rem), 1fr))", gap: "var(--mantine-spacing-md)" }, children: [
      /* @__PURE__ */ l.jsxs(we, { gap: "sm", children: [
        /* @__PURE__ */ l.jsx(ie, { component: "h3", fw: 600, children: y("templates.fillSlots") }),
        /* @__PURE__ */ l.jsx(we, { id: "slot-form", gap: "sm", children: n.map((A) => {
          const E = dd(A), N = r.get(A.name) ?? (E === "color" ? "#000000" : "");
          return /* @__PURE__ */ l.jsxs(we, { gap: 4, "data-slot": A.name, children: [
            E === "image" ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
              /* @__PURE__ */ l.jsx(Fo, { label: `${A.name}${A.required ? " *" : ""}`, title: A.description ?? void 0, "data-slot": A.name, value: r.get(A.name) ?? "", onChange: (O) => b(A.name, O ?? ""), data: [{ value: "", label: y(V.length ? "templates.leaveAsIs" : "templates.noImages") }, ...V.map((O) => ({ value: O.id, label: O.path }))] }),
              /* @__PURE__ */ l.jsx(de, { type: "button", size: "xs", variant: "default", onClick: () => {
                x(A.name), k.current?.click();
              }, children: y("templates.importButton") })
            ] }) : E === "color" ? /* @__PURE__ */ l.jsx(et, { type: "color", label: `${A.name}${A.required ? " *" : ""}`, title: A.description ?? void 0, "data-slot": A.name, value: N, onChange: (O) => b(A.name, O.currentTarget.value) }) : /* @__PURE__ */ l.jsx(et, { label: `${A.name}${A.required ? " *" : ""}`, title: A.description ?? void 0, "data-slot": A.name, value: N, onChange: (O) => b(A.name, O.currentTarget.value) }),
            A.description && /* @__PURE__ */ l.jsx(ie, { size: "xs", c: "dimmed", children: A.description })
          ] }, A.name);
        }) }),
        /* @__PURE__ */ l.jsx("input", { ref: k, id: "slot-image-file", type: "file", accept: "image/*,.svg", hidden: !0, onChange: (A) => {
          L(A);
        } }),
        /* @__PURE__ */ l.jsxs(Pe, { align: "end", wrap: "wrap", children: [
          /* @__PURE__ */ l.jsx(de, { id: "preview-variant", type: "button", onClick: () => {
            F(y("templates.preview"), [{ name: "preview", values: D() }]);
          }, children: y("templates.preview") }),
          /* @__PURE__ */ l.jsx(et, { id: "variant-name", label: y("templates.variantName"), value: c, onChange: (A) => u(A.currentTarget.value) }),
          /* @__PURE__ */ l.jsx(de, { id: "add-variant", type: "button", variant: "default", onClick: () => {
            const A = c.trim();
            if (!A) {
              e.say(y("templates.variantNameRequired"), "error");
              return;
            }
            i((E) => [...E, { name: A, values: D() }]), u(""), e.say(y("templates.addedToBatch", { name: A }));
          }, children: y("templates.addToBatch") })
        ] })
      ] }),
      /* @__PURE__ */ l.jsxs(we, { gap: "sm", children: [
        /* @__PURE__ */ l.jsx(ie, { component: "h3", fw: 600, children: y("templates.batch") }),
        /* @__PURE__ */ l.jsx(we, { component: "ol", id: "variant-rows", gap: "xs", m: 0, p: 0, children: a.map((A, E) => /* @__PURE__ */ l.jsx(Gn, { component: "li", withBorder: !0, p: "xs", children: /* @__PURE__ */ l.jsxs(Pe, { justify: "space-between", align: "flex-start", wrap: "nowrap", children: [
          /* @__PURE__ */ l.jsxs(we, { gap: 2, style: { minWidth: 0 }, children: [
            /* @__PURE__ */ l.jsx(ie, { fw: 600, children: A.name }),
            /* @__PURE__ */ l.jsx(ie, { size: "xs", c: "dimmed", children: Object.entries(A.values).map(([N, O]) => `${N}=${O}`).join("  ") })
          ] }),
          /* @__PURE__ */ l.jsx(de, { type: "button", size: "xs", variant: "subtle", onClick: () => i((N) => N.filter((O, I) => I !== E)), children: y("templates.removeButton") })
        ] }) }, `${E}-${A.name}`)) }),
        /* @__PURE__ */ l.jsx("input", { ref: R, id: "values-file", type: "file", accept: "application/json,.json,text/csv,.csv", hidden: !0, onChange: (A) => {
          z(A);
        } }),
        /* @__PURE__ */ l.jsxs(Pe, { wrap: "wrap", children: [
          /* @__PURE__ */ l.jsx(de, { id: "load-values", type: "button", variant: "default", onClick: () => R.current?.click(), children: y("templates.loadJson") }),
          /* @__PURE__ */ l.jsx(de, { id: "render-batch", type: "button", disabled: !a.length, onClick: () => {
            F(y("templates.renderBatch"), a);
          }, children: a.length ? Rt("templates.renderVariants", a.length) : y("templates.renderBatch") }),
          /* @__PURE__ */ l.jsx(de, { id: "clear-batch", type: "button", variant: "default", disabled: !a.length, onClick: () => i([]), children: y("templates.clear") })
        ] })
      ] }),
      /* @__PURE__ */ l.jsxs(we, { gap: "sm", children: [
        /* @__PURE__ */ l.jsx(ie, { component: "h3", fw: 600, children: y("templates.renderedVariants") }),
        /* @__PURE__ */ l.jsx("div", { id: "gallery", style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(12rem, 1fr))", gap: "var(--mantine-spacing-sm)" }, children: d.map(({ variant: A, url: E }) => /* @__PURE__ */ l.jsxs(Gn, { component: "figure", withBorder: !0, p: "sm", m: 0, children: [
          /* @__PURE__ */ l.jsx("img", { src: E, alt: y("templates.variantAlt", { name: A.name }), decoding: "async", style: { display: "block", width: "100%", height: "auto" } }),
          /* @__PURE__ */ l.jsxs(we, { component: "figcaption", gap: 4, mt: "sm", children: [
            /* @__PURE__ */ l.jsx(ie, { component: "strong", children: A.name }),
            /* @__PURE__ */ l.jsx(ie, { size: "xs", children: y("templates.bytesSize", { width: ke(A.width), height: ke(A.height), bytes: ke(A.bytes) }) }),
            /* @__PURE__ */ l.jsx(ie, { component: "code", size: "xs", title: A.hash, children: A.hash.replace(/^sha256:/, "").slice(0, 12) }),
            /* @__PURE__ */ l.jsx(de, { type: "button", variant: "default", size: "xs", onClick: () => {
              $(A.name);
            }, children: y("templates.downloadButton") })
          ] })
        ] }, `${A.name}-${A.hash}`)) })
      ] })
    ] })
  ] });
}
function iC(e) {
  const t = rC("templates-mantine-mount"), n = { current: null };
  return We("templates", t, /* @__PURE__ */ l.jsx(aC, { host: e, projectController: n })), {
    projectChanged: async (o) => {
      await n.current?.projectChanged(o);
    },
    draft: () => n.current?.draft() ?? { values: /* @__PURE__ */ new Map(), batch: [], variantName: "" },
    setOpen: (o) => n.current?.setOpen(o),
    isVisible: () => n.current?.isVisible() ?? !1
  };
}
function fd(e, t) {
  return !!(e?.group && t?.group && e.group.set === t.group.set);
}
const vi = "application/x-assemblash-tab";
function lC({ host: e, bind: t }) {
  Fe();
  const [n, o] = f.useState([]), [r, s] = f.useState(null), a = f.useRef(null), i = f.useRef(null);
  f.useEffect(() => {
    t(o);
  }, [t]), f.useEffect(() => {
    const m = a.current;
    m && (a.current = null, i.current?.querySelector(`[data-tab-id="${CSS.escape(m)}"]`)?.focus());
  }, [n]);
  const c = n.find((m) => m.active)?.id ?? null;
  if (f.useEffect(() => {
    c !== null && i.current?.querySelector(`[data-tab-id="${CSS.escape(c)}"]`)?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [c, n.length]), n.length === 0) return null;
  const u = n.some((m) => m.active), d = (m) => {
    const v = n[(m + n.length) % n.length];
    v && i.current?.querySelector(`[data-tab-id="${CSS.escape(v.id)}"]`)?.focus();
  }, p = (m, v, w) => {
    const x = m.key === "ArrowLeft" ? -1 : m.key === "ArrowRight" ? 1 : 0;
    if ((x !== 0 || ["Home", "End", "Delete"].includes(m.key)) && m.stopPropagation(), x !== 0 && m.altKey && m.shiftKey) {
      m.preventDefault(), a.current = w.id, e.move(w.id, v + x);
      return;
    }
    x !== 0 ? (m.preventDefault(), d(v + x)) : m.key === "Home" || m.key === "End" ? (m.preventDefault(), d(m.key === "Home" ? 0 : n.length - 1)) : m.key === "Delete" && (m.preventDefault(), e.close(w.id));
  }, h = (m, v) => {
    m.button === 1 && (m.preventDefault(), e.close(v));
  }, g = (m, v) => {
    const w = m.currentTarget.getBoundingClientRect();
    return m.clientX > w.left + w.width / 2 ? v + 1 : v;
  };
  return /* @__PURE__ */ l.jsx(
    "div",
    {
      ref: i,
      className: "project-tabs",
      role: "tablist",
      "aria-label": y("tabs.label"),
      title: y("tabs.reorderHint"),
      onDragLeave: (m) => {
        m.currentTarget.contains(m.relatedTarget) || s(null);
      },
      children: n.map((m, v) => {
        const w = m.group, x = !!w && !fd(n[v - 1], m), j = !!w && !fd(m, n[v + 1]), C = w ? y("tabs.page", { page: w.page, count: w.count, set: w.set }) : "", k = [m.name, C, m.changed ? y("tabs.changed") : ""].filter(Boolean).join(" — ");
        return /* @__PURE__ */ l.jsxs(
          "div",
          {
            className: "project-tab",
            "data-active": m.active || void 0,
            "data-changed": m.changed || void 0,
            "data-page-set": w?.set,
            "data-page-number": w?.page,
            "data-group-start": x || void 0,
            "data-group-end": j || void 0,
            "data-drop": r === v ? "before" : r === v + 1 && v === n.length - 1 ? "after" : void 0,
            draggable: !0,
            onDragStart: (R) => {
              R.dataTransfer.setData(vi, m.id), R.dataTransfer.effectAllowed = "move";
            },
            onDragOver: (R) => {
              R.dataTransfer.types.includes(vi) && (R.preventDefault(), R.dataTransfer.dropEffect = "move", s(g(R, v)));
            },
            onDrop: (R) => {
              const M = R.dataTransfer.getData(vi);
              if (s(null), !M) return;
              R.preventDefault();
              const D = n.findIndex((T) => T.id === M);
              let b = g(R, v);
              D >= 0 && D < b && (b -= 1), e.move(M, b);
            },
            onDragEnd: () => s(null),
            children: [
              x && w ? /* @__PURE__ */ l.jsxs("span", { className: "project-tab-group-label", "data-group-label": w.set, title: y("tabs.groupLabel", { set: w.set }), children: [
                /* @__PURE__ */ l.jsx("i", { className: "ph ph-files", "aria-hidden": "true" }),
                w.set
              ] }) : null,
              /* @__PURE__ */ l.jsxs(
                ao,
                {
                  className: "project-tab-button",
                  role: "tab",
                  id: `project-tab-${m.id}`,
                  "data-tab-id": m.id,
                  "aria-selected": m.active,
                  tabIndex: m.active || !u && v === 0 ? 0 : -1,
                  title: k,
                  onClick: () => e.activate(m.id),
                  onAuxClick: (R) => h(R, m.id),
                  onMouseDown: (R) => {
                    R.button === 1 && R.preventDefault();
                  },
                  onKeyDown: (R) => p(R, v, m),
                  children: [
                    w ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
                      /* @__PURE__ */ l.jsx("span", { className: "project-tab-page", "data-tab-page": w.page, "aria-hidden": "true", children: w.page }),
                      /* @__PURE__ */ l.jsx("span", { className: "project-tab-thumb", "aria-hidden": "true", children: m.thumbnail ? /* @__PURE__ */ l.jsx("img", { src: m.thumbnail, alt: "", "data-tab-thumbnail": m.id, draggable: !1 }) : null })
                    ] }) : null,
                    /* @__PURE__ */ l.jsx("span", { className: "project-tab-name", children: m.name }),
                    C ? /* @__PURE__ */ l.jsx("span", { className: "sr-only", children: `, ${C}` }) : null,
                    m.changed ? /* @__PURE__ */ l.jsx("span", { className: "project-tab-marker", "data-tab-marker": m.id, role: "img", "aria-label": y("tabs.changed") }) : null
                  ]
                }
              ),
              /* @__PURE__ */ l.jsx(
                ta,
                {
                  size: "sm",
                  className: "project-tab-close",
                  "data-tab-close": m.id,
                  tabIndex: -1,
                  "aria-label": y("tabs.close", { name: m.name }),
                  title: y("tabs.close", { name: m.name }),
                  onClick: () => e.close(m.id)
                }
              )
            ]
          },
          m.id
        );
      })
    }
  );
}
function cC(e, t) {
  let n = [], o = null;
  const r = (s) => {
    o = s, s(n);
  };
  return We("project-tabs", t, /* @__PURE__ */ l.jsx(lC, { host: e, bind: r })), {
    setTabs(s) {
      n = s, o?.(s);
    }
  };
}
const pd = 56, uC = 60, dC = 2, fC = 350, pC = 250, hd = 240, Oo = /* @__PURE__ */ new Map(), Rr = /* @__PURE__ */ new Set(), Nn = /* @__PURE__ */ new Map(), Qn = [];
let Gi = 0, yi = null, bc = 0, tm = () => !0;
function hC(e) {
  return e.visible !== !1 && (e.type === "image" || e.type === "svg" || e.type === "shape");
}
function mC(e) {
  tm = e;
}
function gC(e, t, n) {
  const o = n ? `${n.x},${n.y}` : "-";
  return `${t.project}
${t.canvas.width}x${t.canvas.height}
${o}
${JSON.stringify(e)}`;
}
function vC(e, t, n) {
  const { width: o, height: r } = t.canvas, s = { only: [e.id], encode: "fast" }, a = e.transform;
  if (n && a && !a.rotation && a.width >= 0 && a.height >= 0 && a.width + a.height > 0) {
    const c = Math.max(a.width, a.height), u = Math.max(a.width, c / 6, 1), d = Math.max(a.height, c / 6, 1), p = Math.max(0, n.x + a.x - (u - a.width) / 2), h = Math.max(0, n.y + a.y - (d - a.height) / 2), g = Math.min(o, p + u), m = Math.min(r, h + d);
    if (g - p >= 1 && m - h >= 1) {
      const v = (j) => Math.round(j * 100) / 100, w = { x: v(p), y: v(h), w: v(g - p), h: v(m - h) }, x = Math.min(4, pd / Math.max(w.w, w.h));
      return so(t.project, t.version, Number(x.toFixed(4)), { ...s, region: w });
    }
  }
  const i = Math.min(1, pd / Math.max(o, r, 1));
  return so(t.project, t.version, Number(i.toFixed(4)), s);
}
function md(e) {
  return Oo.get(e) ?? null;
}
function yC() {
  bc = Date.now() + fC;
}
function bC() {
  Oo.clear(), Rr.clear(), Qn.length = 0;
  for (const e of Nn.values()) e.controller?.abort();
  Nn.clear();
}
function wC(e, t, n) {
  if (Rr.has(e))
    return n(null), () => {
    };
  let o = Nn.get(e);
  o || (o = { key: e, url: t, listeners: /* @__PURE__ */ new Set(), controller: null }, Nn.set(e, o), Qn.push(o)), o.url = t, o.listeners.add(n);
  const r = o;
  return Ks(), () => {
    if (r.listeners.delete(n), r.listeners.size > 0 || Nn.get(e) !== r) return;
    Nn.delete(e);
    const s = Qn.indexOf(r);
    s >= 0 && Qn.splice(s, 1), r.controller?.abort();
  };
}
function Ks(e = 0) {
  yi === null && (yi = setTimeout(() => {
    yi = null, xC();
  }, Math.max(e, bc - Date.now(), 0)));
}
function xC() {
  if (Qn.length !== 0) {
    if (Date.now() < bc) {
      Ks();
      return;
    }
    if (!tm()) {
      Ks(pC);
      return;
    }
    for (; Gi < dC && Qn.length > 0; ) {
      const e = Qn.shift();
      SC(e);
    }
  }
}
async function SC(e) {
  const t = e.url();
  if (t === null) {
    gd(e, null, !1);
    return;
  }
  Gi += 1, e.controller = new AbortController();
  let n = null, o = !1;
  try {
    n = await CC(await nr(t, e.controller.signal));
  } catch (r) {
    o = e.controller.signal.aborted || hl(r);
  }
  Gi -= 1, gd(e, n, o), Ks();
}
function gd(e, t, n) {
  if (Nn.get(e.key) === e && (Nn.delete(e.key), !n)) {
    if (t === null)
      Rr.add(e.key);
    else {
      Oo.set(e.key, t);
      for (const o of Oo.keys()) {
        if (Oo.size <= hd) break;
        Oo.delete(o);
      }
    }
    Rr.size > hd && Rr.clear();
    for (const o of e.listeners) o(t);
  }
}
function CC(e) {
  return new Promise((t, n) => {
    const o = new FileReader();
    o.onload = () => t(String(o.result)), o.onerror = () => n(o.error ?? new Error("the thumbnail was not read")), o.readAsDataURL(e);
  });
}
const Ln = (e) => /* @__PURE__ */ l.jsx("i", { className: `ph ${e}`, "aria-hidden": "true" });
function Ys(e) {
  return e.name ?? (e.type === "text" ? e.text : e.type) ?? e.type;
}
function jC(e) {
  return e.type === "shape" ? { rect: "ph-square", ellipse: "ph-circle", line: "ph-line-segment", path: "ph-bezier-curve" }[qd(e) ?? ""] ?? "ph-shapes" : { text: "ph-text-t", image: "ph-image", svg: "ph-pen-nib", group: "ph-stack" }[e.type] ?? "ph-square";
}
function kC({ layer: e, offset: t, source: n }) {
  const o = f.useRef(null), r = f.useRef(n);
  r.current = n;
  const s = n && hC(e) ? gC(e, n, t) : null, [a, i] = f.useState(!1), [c, u] = f.useState(() => s ? md(s) : null);
  return f.useEffect(() => {
    if (!o.current || typeof IntersectionObserver > "u") return;
    const d = new IntersectionObserver((p) => i(p.some((h) => h.isIntersecting)));
    return d.observe(o.current), () => d.disconnect();
  }, []), f.useEffect(() => {
    if (!s) {
      u(null);
      return;
    }
    const d = md(s);
    if (d) {
      u(d);
      return;
    }
    if (a)
      return wC(s, () => r.current ? vC(e, r.current, t) : null, u);
  }, [s, a]), /* @__PURE__ */ l.jsxs(oe, { ref: o, className: "layer-icon", "data-thumbnail": c ? "" : void 0, children: [
    Ln(jC(e)),
    c ? /* @__PURE__ */ l.jsx("img", { className: "layer-thumb", src: c, alt: "", draggable: !1 }) : null
  ] });
}
function ws({ name: e, label: t }) {
  return /* @__PURE__ */ l.jsx("span", { className: "layer-mark", role: "img", title: y(t), "aria-label": y(t), children: Ln(e) });
}
function EC({ layer: e, finish: t }) {
  const n = f.useRef(null), o = f.useRef(!1);
  f.useEffect(() => {
    n.current?.focus(), n.current?.select();
  }, []);
  const r = (s) => {
    o.current || (o.current = !0, t(s ? n.current?.value.trim() ?? "" : null));
  };
  return /* @__PURE__ */ l.jsx(
    et,
    {
      ref: n,
      size: "xs",
      autoFocus: !0,
      defaultValue: Ys(e),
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
function RC({ layer: e, depth: t, parent: n, offset: o, inheritedGuard: r, snapshot: s, commands: a, elementProps: i, renaming: c, startRename: u, finishRename: d, expanded: p, hasChildren: h, toggleExpanded: g }) {
  const [m, v] = f.useState(!1), [w, x] = f.useState(!1), j = f.useRef(null);
  f.useEffect(() => () => {
    j.current && clearTimeout(j.current.timer);
  }, []);
  const C = s.selectedIds.includes(e.id), k = !r && Ar(e), R = r || !!Is(e), M = !r && !e.protected && !e.readOnly, D = (T, $) => {
    C || a.select(e.id, !1), a.contextMenu?.(e.id, T, $);
  }, b = () => {
    j.current && clearTimeout(j.current.timer);
  };
  return /* @__PURE__ */ l.jsx(
    oe,
    {
      ...i,
      className: `${i.className} layer${C ? " selected" : ""}${R ? " guarded" : ""}${e.visible === !1 ? " hidden-layer" : ""}${m ? " dragging" : ""}${w ? " drop-target" : ""}`,
      "data-id": e.id,
      "data-type": e.type,
      "data-parent": n ?? "",
      style: { ...i.style, "--layer-depth": t },
      draggable: k,
      onClick: (T) => {
        if (j.current?.fired) {
          j.current = null;
          return;
        }
        i.onClick(T), a.select(e.id, T.shiftKey || T.ctrlKey || T.metaKey);
      },
      onContextMenu: (T) => {
        T.preventDefault(), D(T.clientX, T.clientY);
      },
      onPointerDown: (T) => {
        if (T.pointerType !== "touch" || !a.contextMenu) return;
        b();
        const $ = T.clientX, F = T.clientY;
        j.current = { x: $, y: F, fired: !1, timer: setTimeout(() => {
          j.current && (j.current.fired = !0), D($, F);
        }, 450) };
      },
      onPointerMove: (T) => {
        j.current && Math.hypot(T.clientX - j.current.x, T.clientY - j.current.y) > 8 && b();
      },
      onPointerUp: b,
      onPointerCancel: b,
      onDragStart: (T) => {
        T.dataTransfer.setData("text/plain", e.id), v(!0);
      },
      onDragEnd: () => {
        v(!1), x(!1);
      },
      onDragOver: (T) => {
        T.preventDefault(), x(!0);
      },
      onDragLeave: () => x(!1),
      onDrop: (T) => {
        T.preventDefault(), x(!1);
        const $ = T.dataTransfer.getData("text/plain");
        if (!$ || $ === e.id || !s.document) return;
        const F = He(De(s.document)), B = n ? F.find((V) => V.layer.id === n)?.layer : null, z = B?.type === "group" ? B.children ?? [] : De(s.document), L = Math.max(0, z.findIndex((V) => V.id === e.id) + 1);
        a.reorder($, e.id, e.type === "group" ? { at: "in", parent: e.id } : n ? { at: "in", parent: n, index: L } : { at: "root", index: L });
      },
      children: /* @__PURE__ */ l.jsxs(Pe, { gap: 6, wrap: "nowrap", children: [
        h ? /* @__PURE__ */ l.jsx(
          kr,
          {
            className: "layer-control layer-caret",
            size: "sm",
            variant: "subtle",
            color: "gray",
            "data-layer-toggle": e.id,
            title: y(p ? "layers.collapseGroup" : "layers.expandGroup"),
            "aria-label": y(p ? "layers.collapseGroup" : "layers.expandGroup"),
            "aria-expanded": p,
            onClick: (T) => {
              T.stopPropagation(), g();
            },
            children: Ln(p ? "ph-caret-down" : "ph-caret-right")
          }
        ) : /* @__PURE__ */ l.jsx("span", { className: "layer-caret", "aria-hidden": "true" }),
        /* @__PURE__ */ l.jsx(kC, { layer: e, offset: o, source: s.thumbnails ?? null }),
        /* @__PURE__ */ l.jsx(oe, { style: { flex: 1, minWidth: 0 }, children: c ? /* @__PURE__ */ l.jsx(EC, { layer: e, finish: (T) => {
          d(), T !== null && T !== (e.name ?? "") && a.rename(e.id, T);
        } }) : /* @__PURE__ */ l.jsx(
          ie,
          {
            component: "span",
            className: "name",
            size: "sm",
            truncate: !0,
            title: Is(e) ?? y("layers.renameHint"),
            onDoubleClick: (T) => {
              T.stopPropagation(), k && u();
            },
            children: Ys(e)
          }
        ) }),
        /* @__PURE__ */ l.jsx("span", { className: "layer-slot", children: M ? /* @__PURE__ */ l.jsx(
          kr,
          {
            className: "layer-control layer-lock",
            size: "sm",
            variant: "subtle",
            color: "gray",
            "data-on": e.locked ? "" : void 0,
            title: y(e.locked ? "layers.unlock" : "layers.lock"),
            "aria-label": y(e.locked ? "layers.unlock" : "layers.lock"),
            "aria-pressed": !!e.locked,
            onClick: (T) => {
              T.stopPropagation(), a.toggleLocked(e.id);
            },
            children: Ln(e.locked ? "ph-lock" : "ph-lock-open")
          }
        ) : e.protected ? /* @__PURE__ */ l.jsx(ws, { name: "ph-shield-check", label: "layers.protectedMark" }) : e.readOnly ? /* @__PURE__ */ l.jsx(ws, { name: "ph-shield", label: "layers.readOnlyMark" }) : e.locked ? /* @__PURE__ */ l.jsx(ws, { name: "ph-lock", label: "layers.lockedMark" }) : null }),
        /* @__PURE__ */ l.jsx("span", { className: "layer-slot", children: k ? /* @__PURE__ */ l.jsx(
          kr,
          {
            className: "layer-control layer-eye",
            size: "sm",
            variant: "subtle",
            color: "gray",
            "data-on": e.visible === !1 ? "" : void 0,
            title: y(e.visible === !1 ? "layers.show" : "layers.hide"),
            "aria-label": y(e.visible === !1 ? "layers.show" : "layers.hide"),
            onClick: (T) => {
              T.stopPropagation(), a.toggleVisibility(e.id);
            },
            children: Ln(e.visible === !1 ? "ph-eye-slash" : "ph-eye")
          }
        ) : e.visible === !1 ? /* @__PURE__ */ l.jsx(ws, { name: "ph-eye-slash", label: "layers.hiddenMark" }) : null })
      ] })
    }
  );
}
function PC({ snapshot: e, commands: t }) {
  Fe();
  const [n, o] = f.useState(null), [r, s] = f.useState({}), a = e.document ? De(e.document) : [], i = f.useMemo(() => {
    const p = e.query.trim().toLowerCase(), h = (v) => Ys(v).toLowerCase().includes(p) || v.type === "group" && (v.children ?? []).some(h), g = (v, w) => {
      const x = v.transform;
      return w && !x.rotation && !x.flipHorizontal && !x.flipVertical ? { x: w.x + x.x, y: w.y + x.y } : null;
    }, m = (v, w, x, j) => [...v].reverse().filter((C) => !p || h(C)).map((C) => ({
      value: C.id,
      label: Ys(C),
      layer: C,
      parent: w,
      guarded: x,
      offset: j,
      ...C.type === "group" ? { children: m(C.children ?? [], C.id, x || !Ar(C), g(C, j)) } : {}
    }));
    return m(e.document ? De(e.document) : [], null, !1, { x: 0, y: 0 });
  }, [e.document, e.query]), c = f.useMemo(() => {
    const p = /* @__PURE__ */ new Map(), h = (g) => {
      for (const m of g)
        p.set(m.value, m), m.children && h(m.children);
    };
    return h(i), p;
  }, [i]), u = f.useMemo(() => Object.fromEntries([...c.keys()].map((p) => [p, r[p] ?? !0])), [c, r]), d = Fh({
    multiple: !0,
    selectedState: [...e.selectedIds],
    expandedState: u,
    onExpandedStateChange: s,
    onSelectedStateChange(p) {
      if (p.length) {
        t.select(p[0], !1);
        for (const h of p.slice(1)) t.select(h, !0);
      }
    }
  });
  return i.length ? /* @__PURE__ */ l.jsx(
    Oa,
    {
      id: "layers",
      "aria-label": y("layers.tab"),
      data: i,
      tree: d,
      m: 0,
      p: 0,
      expandOnClick: !1,
      expandOnSpace: !1,
      selectOnClick: !1,
      allowRangeSelection: !1,
      onKeyDown: (p) => {
        const h = p.target;
        if (h.getAttribute("role") !== "treeitem" && !h.classList.contains("layer")) return;
        const g = c.get(h.dataset.value ?? "");
        if (g && (p.key === "F2" && (p.preventDefault(), p.stopPropagation(), !g.guarded && Ar(g.layer) && o(g.value)), (p.key === "Enter" || p.key === " ") && (p.preventDefault(), p.stopPropagation(), t.select(g.value, p.shiftKey || p.ctrlKey || p.metaKey)), p.key === "F10" && p.shiftKey)) {
          p.preventDefault(), p.stopPropagation(), e.selectedIds.includes(g.value) || t.select(g.value, !1);
          const m = (h.classList.contains("layer") ? h : h.querySelector(".layer")).getBoundingClientRect();
          t.contextMenu?.(g.value, m.left + 24, m.top + 24);
        }
      },
      renderNode: ({ node: p, level: h, elementProps: g, expanded: m, hasChildren: v }) => {
        const { layer: w, parent: x, guarded: j, offset: C } = p;
        return /* @__PURE__ */ l.jsx(
          RC,
          {
            layer: w,
            depth: h - 1,
            parent: x,
            offset: C,
            inheritedGuard: j,
            snapshot: e,
            commands: t,
            elementProps: g,
            renaming: n === w.id,
            startRename: () => o(w.id),
            finishRename: () => o(null),
            expanded: m,
            hasChildren: v,
            toggleExpanded: () => d.toggleExpanded(w.id)
          }
        );
      }
    }
  ) : /* @__PURE__ */ l.jsx(oe, { component: "ul", id: "layers", role: "tree", "aria-label": y("layers.tab"), m: 0, p: 0, style: { listStyle: "none" }, children: /* @__PURE__ */ l.jsx(oe, { component: "li", className: `layers-empty${a.length ? " compact" : ""}`, p: "md", children: /* @__PURE__ */ l.jsxs(we, { gap: "xs", align: "center", children: [
    /* @__PURE__ */ l.jsx(oe, { children: Ln(a.length ? "ph-magnifying-glass" : "ph-stack-simple") }),
    /* @__PURE__ */ l.jsx(ie, { fw: 600, children: y(a.length ? "layers.noMatching" : "layers.none") }),
    /* @__PURE__ */ l.jsx(ie, { size: "sm", c: "dimmed", children: y(a.length ? "layers.trySearch" : "layers.emptyHint") })
  ] }) }) });
}
function NC({ snapshot: e }) {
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
function TC({ snapshot: e, commands: t }) {
  Fe();
  const [n, o] = f.useState(e.dock ?? "properties");
  f.useEffect(() => {
    e.dock && o(e.dock);
  }, [e.dock]);
  const r = e.document ? He(De(e.document)) : [], s = r.filter((u) => e.selectedIds.includes(u.layer.id)), a = s.length > 0 && s.every((u) => {
    if (!Ar(u.layer)) return !1;
    let d = u.parent;
    for (; d; ) {
      const p = r.find((h) => h.layer.id === d);
      if (!p || !Ar(p.layer)) return !1;
      d = p.parent;
    }
    return !0;
  }), i = a && s.length > 1, c = (u) => {
    (u === "properties" || u === "layers" || u === "history") && (o(u), t.showDock(u));
  };
  return /* @__PURE__ */ l.jsxs(
    vt,
    {
      value: n,
      onChange: c,
      keepMounted: !0,
      keepMountedMode: "display-none",
      className: "structure-tabs",
      classNames: { root: "structure-tabs-root", list: "structure-tab-list", tab: "structure-tab", panel: "structure-tab-panel" },
      children: [
        /* @__PURE__ */ l.jsxs(vt.List, { children: [
          /* @__PURE__ */ l.jsx(vt.Tab, { id: "properties-tab", value: "properties", children: y("properties.tab") }),
          /* @__PURE__ */ l.jsx(vt.Tab, { id: "layers-tab", value: "layers", children: y("layers.tab") }),
          /* @__PURE__ */ l.jsx(vt.Tab, { id: "history-tab", value: "history", children: y("history.tab") })
        ] }),
        /* @__PURE__ */ l.jsx(vt.Panel, { value: "properties", id: "properties-panel", className: "dock-view", children: /* @__PURE__ */ l.jsx("div", { id: "advanced-inspector" }) }),
        /* @__PURE__ */ l.jsx(vt.Panel, { value: "layers", id: "layers-view", className: "dock-view", children: /* @__PURE__ */ l.jsxs(we, { className: "layers-content", gap: "xs", children: [
          /* @__PURE__ */ l.jsx(
            et,
            {
              id: "layer-search",
              value: e.query,
              disabled: vd(e.document),
              placeholder: y(vd(e.document) ? "layers.noSearch" : "layers.searchPlaceholder"),
              "aria-label": y("layers.searchPlaceholder"),
              onChange: (u) => t.setQuery(u.currentTarget.value)
            }
          ),
          /* @__PURE__ */ l.jsx(PC, { snapshot: e, commands: t }),
          /* @__PURE__ */ l.jsxs(Pe, { className: "structure-actions", gap: "xs", wrap: "nowrap", hidden: !a, children: [
            /* @__PURE__ */ l.jsx(
              de,
              {
                id: "group-layers",
                variant: "default",
                size: "xs",
                hidden: !i,
                disabled: !i,
                leftSection: Ln("ph-stack"),
                onClick: t.groupSelection,
                children: y("layers.groupButton")
              }
            ),
            /* @__PURE__ */ l.jsx(
              de,
              {
                id: "delete-layer",
                variant: "subtle",
                color: "red",
                size: "xs",
                hidden: !a,
                disabled: !a,
                leftSection: Ln("ph-trash"),
                onClick: t.deleteSelection,
                children: y("layers.deleteButton")
              }
            )
          ] })
        ] }) }),
        /* @__PURE__ */ l.jsx(vt.Panel, { value: "history", id: "history-view", className: "dock-view", children: /* @__PURE__ */ l.jsx(NC, { snapshot: e }) })
      ]
    }
  );
}
function vd(e) {
  return !e || De(e).length === 0;
}
function MC(e, t, n) {
  let o = (a) => {
  };
  function r() {
    const [a, i] = f.useState(t);
    return f.useEffect(() => (o = (c) => i({ ...c }), () => {
      o = () => {
      };
    }), []), /* @__PURE__ */ l.jsx(TC, { snapshot: a, commands: n });
  }
  const s = We("structure", e, /* @__PURE__ */ l.jsx(r, {}));
  return { setSnapshot: (a) => o(a), destroy: s };
}
function AC(e) {
  return typeof e == "string" ? e : JSON.stringify(e, null, 2);
}
function Xs(e) {
  return Array.isArray(e) ? `[${e.map(Xs).join(",")}]` : e && typeof e == "object" ? `{${Object.keys(e).sort().map(
    (t) => `${JSON.stringify(t)}:${Xs(e[t])}`
  ).join(",")}}` : JSON.stringify(e);
}
function yd(e, t) {
  if (typeof e == "string" && typeof t == "string") {
    const n = (o) => {
      const r = /^#([\da-f]{6})([\da-f]{2})?$/i.exec(o);
      return r ? `${r[1].toLowerCase()}${(r[2] ?? "ff").toLowerCase()}` : o;
    };
    return n(e) === n(t);
  }
  return Xs(e) === Xs(t);
}
function nm({ id: e, label: t, value: n, className: o, compact: r = !1, disabled: s = !1, onCommit: a, clear: i }) {
  Fe();
  const c = typeof n == "string" ? n : "#000000", [u, d] = f.useState(typeof n == "string" ? "solid" : "json"), [p, h] = f.useState(c), [g, m] = f.useState(AC(n)), [v, w] = f.useState(""), [x, j] = f.useState(!1), C = f.useRef(n);
  function k(b) {
    let T = b.trim();
    /^#[\da-f]{6}(?:[\da-f]{2})?$/i.test(T) && (typeof C.current == "string" && /^#[\da-f]{6}$/i.test(C.current) && /^#([\da-f]{6})ff$/i.test(T) && (T = T.slice(0, 7)), w(""), !yd(C.current, T) && (C.current = T, a(T)));
  }
  function R() {
    let b;
    try {
      b = JSON.parse(g);
    } catch {
      w(y("paint.jsonSyntaxError"));
      return;
    }
    if (!b || typeof b != "object" || Array.isArray(b) || !("kind" in b)) {
      w(y("paint.jsonObjectError"));
      return;
    }
    w("");
    const T = b;
    yd(C.current, T) || (C.current = T, a(T));
  }
  const M = /* @__PURE__ */ l.jsxs(we, { gap: "xs", className: "paint-input", "data-paint-editor": e, children: [
    /* @__PURE__ */ l.jsx(
      uo,
      {
        "aria-label": t,
        value: u,
        onChange: (b) => d(b),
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
        es,
        {
          id: `${e}-solid`,
          classNames: o ? { input: o } : void 0,
          label: t,
          value: p,
          format: "hexa",
          fixOnBlur: !1,
          disabled: s,
          onChange: (b) => h(b),
          onChangeEnd: k,
          onBlur: (b) => k(b.currentTarget.value),
          "aria-label": t,
          "data-paint-solid": e,
          style: { flex: 1 }
        }
      ),
      i ? /* @__PURE__ */ l.jsx(
        de,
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
        lo,
        {
          id: `${e}-json`,
          classNames: { input: o ? `${o} paint-json` : "paint-json" },
          label: t,
          value: g,
          onChange: (b) => m(b.currentTarget.value),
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
          /* @__PURE__ */ l.jsx(de, { id: `${e}-apply-json`, type: "button", size: "xs", variant: "light", disabled: s, onClick: R, children: y("paint.applyJson") }),
          i ? /* @__PURE__ */ l.jsx(
            de,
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
  if (!r) return M;
  const D = typeof n == "string" ? { backgroundColor: n } : { background: "linear-gradient(135deg, var(--color-accent) 0 50%, var(--color-surface-subtle) 50% 100%)" };
  return /* @__PURE__ */ l.jsxs(
    Ue,
    {
      id: e,
      opened: x,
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
        /* @__PURE__ */ l.jsx(Ue.Target, { children: /* @__PURE__ */ l.jsx(
          kr,
          {
            className: "paint-swatch-trigger",
            type: "button",
            variant: "default",
            "aria-label": t,
            title: t,
            "aria-haspopup": "dialog",
            "aria-expanded": x,
            "data-paint-trigger": e,
            disabled: s,
            onClick: () => j((b) => !b),
            children: /* @__PURE__ */ l.jsx("span", { className: "paint-swatch", "aria-hidden": "true", style: D })
          }
        ) }),
        /* @__PURE__ */ l.jsx(Ue.Dropdown, { className: "paint-popover", "data-paint-popover": e, children: M })
      ]
    }
  );
}
let IC = 0;
function LC(e, t) {
  return We(`paint-${++IC}`, e, /* @__PURE__ */ l.jsx(nm, { ...t }));
}
let om = 0;
function wc(e) {
  return JSON.stringify([e.project, e.document, e.layer]);
}
function rm(e) {
  const t = e.runs.every(Zi) && e.runs.map((n) => n.text).join("") === e.text;
  return { capture: structuredClone(e), rows: e.runs.map((n) => ({ key: ++om, raw: structuredClone(n), legacy: !t || !Zi(n) })), error: "", pending: !1 };
}
function bd(e = "") {
  return { key: ++om, raw: { text: e } };
}
function Ms(e) {
  return !e.legacy && !!e.raw && typeof e.raw == "object" && !Array.isArray(e.raw) && typeof e.raw.text == "string";
}
function Zi(e) {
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
  return !(n != null && !DC(n));
}
function DC(e) {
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
function OC(e, t, n) {
  const o = structuredClone(e);
  return n === void 0 ? delete o[t] : o[t] = structuredClone(n), o;
}
function Lo(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function bi(e, t) {
  return Object.fromEntries(Object.entries(structuredClone(e)).filter(([n]) => !t.includes(n)));
}
function wd(e) {
  const t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Set();
  for (const o of e) {
    if (!Lo(o) || typeof o.offset != "number" || !Number.isFinite(o.offset)) continue;
    const r = o.offset;
    t.has(r) && n.add(r), t.set(r, o);
  }
  for (const o of n) t.delete(o);
  return t;
}
function $C(e, t) {
  if (!Lo(e) || !Lo(t) || e.kind !== t.kind || !["linear", "radial"].includes(String(t.kind))) return structuredClone(t);
  const n = t.kind === "radial", o = {
    ...bi(e, n ? ["kind", "center", "radius", "stops"] : ["kind", "angle", "stops"]),
    ...structuredClone(t)
  };
  if (Array.isArray(e.stops) && Array.isArray(t.stops)) {
    const r = wd(e.stops), s = wd(t.stops);
    o.stops = t.stops.map((a) => {
      if (!Lo(a) || typeof a.offset != "number" || !s.has(a.offset)) return structuredClone(a);
      const i = r.get(a.offset);
      return { ...i ? bi(i, ["offset", "color", "alpha"]) : {}, ...structuredClone(a) };
    });
  }
  if (n && Lo(e.center)) {
    const r = bi(e.center, ["x", "y"]);
    Lo(t.center) ? o.center = { ...r, ...structuredClone(t.center) } : !Object.hasOwn(t, "center") && Object.keys(r).length && (o.center = { ...r, x: 0.5, y: 0.5 });
  }
  return o;
}
function Ji(e) {
  return JSON.stringify(e.rows.map((t) => t.raw)) !== JSON.stringify(e.capture.runs);
}
function _C(e) {
  if (!Ji(e)) return null;
  const t = e.rows.map((o) => structuredClone(o.raw)), n = { op: "update", id: e.capture.layer, runs: t };
  if (t.length && e.rows.every(Ms) && t.every(Zi)) {
    const o = t.map((r) => r.text).join("");
    o !== e.capture.text && Object.assign(n, { text: o });
  }
  return n;
}
function zC(e) {
  Fe();
  const [, t] = f.useState(0), n = f.useRef(null), o = wc(e.capture), r = e.drafts.get(o), s = e.disabled || !!r?.pending || !!r?.reconcile, a = () => t((m) => m + 1), i = (m) => requestAnimationFrame(() => {
    (n.current ?? [...document.querySelectorAll("[data-runs-editor]")].find((w) => w.dataset.runsIdentity === o))?.querySelector(m)?.focus();
  }), c = (m) => {
    e.drafts.set(o, m), a();
  }, u = () => {
    c(rm(e.capture)), i("#runs-add");
  }, d = (m, v, w) => {
    if (!r || s) return;
    const x = r.rows[m];
    Ms(x) && (x.raw = OC(x.raw, v, w), r.error = "", c(r));
  };
  async function p() {
    if (!r || s || !Ji(r)) return;
    r.pending = !0, r.error = "", c(r);
    const m = await e.submit(r);
    r.pending = !1, m.status === "applied" ? e.drafts.delete(o) : (r.error = m.error, r.reconcile = m.status === "committed" || m.status === "unknown"), a(), i(m.status === "applied" ? "#runs-edit" : "#runs-error");
  }
  async function h() {
    if (!r || r.pending) return;
    r.pending = !0, c(r);
    const m = await e.reload();
    m ? (r.pending = !1, r.error = m, c(r), i("#runs-error")) : i("textarea[data-run-text], #runs-add");
  }
  function g(m, v, w, x, j) {
    const C = m[w], k = C != null, R = `run-${r.rows[v].key}-${w}`, M = `${y("runs.row", { number: v + 1 })}: ${y(x)}`;
    return /* @__PURE__ */ l.jsxs(we, { gap: 4, style: { minWidth: 0 }, children: [
      /* @__PURE__ */ l.jsx(
        Fo,
        {
          "aria-label": `${M}: ${y("runs.mode")}`,
          label: y(x),
          size: "xs",
          value: k ? "value" : "inherit",
          data: [{ value: "inherit", label: y("runs.inherit") }, { value: "value", label: y("runs.override") }],
          disabled: s,
          onChange: (D) => d(v, w, D === "inherit" ? void 0 : j)
        }
      ),
      w === "fontFamily" ? /* @__PURE__ */ l.jsx(MS, { host: e.fonts, label: M, value: String(k ? C : j), disabled: s || !k, onCommit: (D) => d(v, w, D) }) : w === "fontStyle" ? /* @__PURE__ */ l.jsx(
        Fo,
        {
          id: R,
          "aria-label": M,
          size: "xs",
          value: String(k ? C : j),
          disabled: s || !k,
          data: [{ value: "normal", label: y("runs.normal") }, { value: "italic", label: y("runs.italic") }],
          onChange: (D) => d(v, w, D)
        }
      ) : /* @__PURE__ */ l.jsx(
        et,
        {
          id: R,
          "aria-label": M,
          size: "xs",
          type: "number",
          value: String(k ? C : j),
          disabled: s || !k,
          onChange: (D) => {
            const b = D.currentTarget.value;
            d(v, w, b === "" ? "" : Number(b));
          }
        }
      )
    ] }, w);
  }
  return /* @__PURE__ */ l.jsx("div", { ref: n, className: "runs-editor", "data-runs-editor": !0, "data-runs-identity": o, onKeyDown: (m) => m.stopPropagation(), children: /* @__PURE__ */ l.jsxs(we, { gap: "xs", children: [
    /* @__PURE__ */ l.jsx(ie, { fw: 600, children: y("runs.title") }),
    /* @__PURE__ */ l.jsx(ie, { size: "xs", c: "dimmed", children: y("runs.help") }),
    r ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      r.capture.version !== e.capture.version && /* @__PURE__ */ l.jsx(ie, { size: "xs", c: "orange", role: "status", children: y("runs.conflict") }),
      /* @__PURE__ */ l.jsx(at, { "aria-label": y("runs.title"), style: { tableLayout: "fixed", width: "100%" }, children: /* @__PURE__ */ l.jsx(at.Tbody, { children: r.rows.map((m, v) => /* @__PURE__ */ l.jsx(at.Tr, { "data-run-row": m.key, children: /* @__PURE__ */ l.jsx(at.Td, { style: { padding: "8px 0" }, children: /* @__PURE__ */ l.jsxs(we, { gap: "xs", children: [
        /* @__PURE__ */ l.jsxs(Pe, { justify: "space-between", gap: 4, children: [
          /* @__PURE__ */ l.jsx(ie, { size: "sm", fw: 600, children: y("runs.row", { number: v + 1 }) }),
          /* @__PURE__ */ l.jsxs(Pe, { gap: 4, wrap: "wrap", children: [
            [[-1, "runs.up"], [1, "runs.down"]].map(([w, x]) => /* @__PURE__ */ l.jsx(
              de,
              {
                size: "compact-xs",
                variant: "subtle",
                "aria-label": `${y(x)}: ${v + 1}`,
                "data-run-move": w,
                disabled: s || v + w < 0 || v + w >= r.rows.length,
                onClick: () => {
                  [r.rows[v], r.rows[v + w]] = [r.rows[v + w], r.rows[v]], c(r), i(`[data-run-row="${m.key}"] textarea`);
                },
                children: y(x)
              },
              w
            )),
            /* @__PURE__ */ l.jsx(
              de,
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
        Ms(m) ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
          /* @__PURE__ */ l.jsx(
            lo,
            {
              "data-run-text": !0,
              "aria-label": `${y("runs.text")}: ${v + 1}`,
              label: y("runs.text"),
              value: m.raw.text,
              autosize: !0,
              minRows: 2,
              disabled: s,
              onChange: (w) => d(v, "text", w.currentTarget.value)
            }
          ),
          /* @__PURE__ */ l.jsxs(Qs, { cols: 2, spacing: "xs", children: [
            g(m.raw, v, "fontFamily", "editor.fontFamily", e.layer.fontFamily),
            g(m.raw, v, "fontSize", "properties.fontSize", e.layer.fontSize),
            g(m.raw, v, "fontWeight", "properties.weight", e.layer.fontWeight ?? 400),
            g(m.raw, v, "fontStyle", "properties.style", e.layer.fontStyle ?? "normal"),
            g(m.raw, v, "letterSpacing", "properties.letterSpacing", e.layer.letterSpacing ?? 0)
          ] }),
          /* @__PURE__ */ l.jsx(
            Fo,
            {
              size: "xs",
              label: y("properties.colour"),
              "aria-label": `${y("runs.fillMode")}: ${v + 1}`,
              "data-run-fill-mode": !0,
              value: Object.hasOwn(m.raw, "color") ? m.raw.color === null ? "none" : "value" : "inherit",
              disabled: s,
              data: [{ value: "inherit", label: y("runs.inherit") }, { value: "none", label: y("runs.noFill") }, { value: "value", label: y("runs.override") }],
              onChange: (w) => d(v, "color", w === "inherit" ? void 0 : w === "none" ? null : e.layer.color ?? "#000000")
            }
          ),
          Object.hasOwn(m.raw, "color") && m.raw.color !== null && /* @__PURE__ */ l.jsx(
            nm,
            {
              id: `run-${m.key}-paint`,
              label: `${y("properties.colour")}: ${v + 1}`,
              value: m.raw.color,
              disabled: s,
              onCommit: (w) => d(v, "color", $C(r.rows[v].raw.color, w))
            },
            `${m.key}-${typeof m.raw.color}`
          )
        ] }) : /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
          /* @__PURE__ */ l.jsx(ie, { size: "xs", c: "orange", children: y("runs.unsupported") }),
          /* @__PURE__ */ l.jsx(lo, { "aria-label": `${y("runs.raw")}: ${v + 1}`, value: JSON.stringify(m.raw, null, 2), readOnly: !0, autosize: !0, maxRows: 6 })
        ] })
      ] }) }) }, m.key)) }) }),
      /* @__PURE__ */ l.jsxs(Pe, { gap: "xs", children: [
        /* @__PURE__ */ l.jsx(de, { id: "runs-add", size: "xs", variant: "light", disabled: s, onClick: () => {
          const m = bd(r.rows.length === 0 && r.capture.runs.length === 0 ? r.capture.text : "");
          r.rows.push(m), c(r), i(`[data-run-row="${m.key}"] textarea`);
        }, children: y("runs.add") }),
        /* @__PURE__ */ l.jsx(de, { id: "runs-clear", size: "xs", variant: "light", disabled: s || !r.rows.length, onClick: () => {
          r.rows = [], c(r), i("#runs-add");
        }, children: y("runs.clear") }),
        r.rows.some((m) => !Ms(m)) && /* @__PURE__ */ l.jsx(de, { id: "runs-replace", size: "xs", variant: "light", disabled: s, onClick: () => {
          const m = bd(r.capture.text);
          r.rows = [m], c(r), i(`[data-run-row="${m.key}"] textarea`);
        }, children: y("runs.replace") })
      ] }),
      r.error && /* @__PURE__ */ l.jsx(ie, { id: "runs-error", role: "alert", tabIndex: -1, size: "xs", c: "red", children: r.error }),
      (r.error || r.capture.version !== e.capture.version) && /* @__PURE__ */ l.jsx(de, { id: "runs-reload", size: "xs", variant: "light", disabled: r.pending, onClick: () => {
        h();
      }, children: y("runs.reload") }),
      /* @__PURE__ */ l.jsxs(Pe, { gap: "xs", children: [
        /* @__PURE__ */ l.jsx(de, { id: "runs-apply", size: "xs", disabled: s || !Ji(r), loading: r.pending, onClick: () => {
          p();
        }, children: y("runs.apply") }),
        /* @__PURE__ */ l.jsx(de, { id: "runs-cancel", size: "xs", variant: "default", disabled: r.pending, onClick: () => {
          e.drafts.delete(o), a(), i("#runs-edit");
        }, children: y("runs.cancel") })
      ] })
    ] }) : /* @__PURE__ */ l.jsx(de, { id: "runs-edit", size: "xs", variant: "light", disabled: e.disabled, onClick: u, children: y("runs.edit") })
  ] }) });
}
let FC = 0;
function BC(e, t) {
  return We(`text-runs-${++FC}`, e, /* @__PURE__ */ l.jsx(zC, { ...t }));
}
function VC({ assets: e, value: t, disabled: n = !1, onChange: o, onUpload: r }) {
  Fe();
  const [s, a] = f.useState(null), [i, c] = f.useState(t);
  f.useEffect(() => c(t), [t]);
  const u = e.filter((p) => p.mediaType.startsWith("image/")), d = [
    { value: "", label: y("canvas.backgroundImageNone") },
    ...u.map((p) => ({
      value: p.id,
      label: `${p.path.split("/").at(-1) ?? p.path} (${p.mediaType})`
    }))
  ];
  return /* @__PURE__ */ l.jsxs(we, { gap: "xs", className: "canvas-image-input", children: [
    /* @__PURE__ */ l.jsx(
      co,
      {
        id: "canvas-background-image",
        label: y("canvas.backgroundImage"),
        value: i?.asset ?? "",
        data: d,
        disabled: n,
        onChange: (p) => {
          const h = p.currentTarget.value, g = h ? { asset: h, fit: i?.fit ?? "fill" } : null;
          c(g), o(g);
        }
      }
    ),
    /* @__PURE__ */ l.jsx(
      co,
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
        onChange: (p) => {
          if (!i) return;
          const h = { ...i, fit: p.currentTarget.value };
          c(h), o(h);
        }
      }
    ),
    /* @__PURE__ */ l.jsxs(Pe, { align: "end", gap: "xs", children: [
      /* @__PURE__ */ l.jsx(
        Sa,
        {
          id: "canvas-background-upload",
          label: y("canvas.backgroundImageUpload"),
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
        de,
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
let HC = 0;
function WC(e, t) {
  return We(
    `canvas-image-${++HC}`,
    e,
    /* @__PURE__ */ l.jsx(VC, { ...t })
  );
}
const UC = [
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
function qC({ value: e, disabled: t, onChange: n }) {
  return Fe(), /* @__PURE__ */ l.jsx(
    _n.Group,
    {
      id: "canvas-anchor-group",
      name: "canvas-anchor",
      value: e,
      onChange: (o) => n(o),
      children: /* @__PURE__ */ l.jsx(Qs, { cols: 3, className: "canvas-size-anchor-grid", children: UC.map((o) => /* @__PURE__ */ l.jsx(
        _n,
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
function KC(e, t, n, o) {
  let r = (i, c) => {
  };
  function s() {
    const [i, c] = f.useState(t), [u, d] = f.useState(n);
    return f.useEffect(() => (r = (p, h) => {
      c(p), d(h);
    }, () => {
      r = () => {
      };
    }), []), /* @__PURE__ */ l.jsx(qC, { value: i, disabled: u, onChange: o });
  }
  const a = We("canvas-anchor-picker", e, /* @__PURE__ */ l.jsx(s, {}));
  return { setState: (i, c) => r(i, c), destroy: a };
}
const Bo = (e) => typeof e == "function" ? e() : e;
function YC(e) {
  Fe();
  const t = Bo(e.label), n = e.title === void 0 ? void 0 : Bo(e.title), o = f.useRef(e.value), r = (s) => {
    s !== o.current && (o.current = s, e.onCommit(s));
  };
  return e.options ? /* @__PURE__ */ l.jsx(
    co,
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
      data: e.options.map((s) => ({ value: s.value, label: Bo(s.label) })),
      classNames: e.className ? { input: e.className } : void 0,
      onChange: (s) => r(s.currentTarget.value)
    }
  ) : e.type === "textarea" ? /* @__PURE__ */ l.jsx(
    lo,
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
    et,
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
function XC(e) {
  Fe();
  const t = Bo(e.label), n = e.title === void 0 ? void 0 : Bo(e.title), o = /* @__PURE__ */ l.jsx(
    de,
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
  return e.tooltip ? /* @__PURE__ */ l.jsx(dr, { label: t, openDelay: 350, position: "bottom", withArrow: !0, children: o }) : o;
}
let xc = 0;
function GC(e) {
  Fe();
  const [t, n] = f.useState(e.checked);
  return f.useEffect(() => {
    n(e.checked);
  }, [e.checked]), /* @__PURE__ */ l.jsx(
    on,
    {
      id: e.id,
      label: Bo(e.label),
      checked: t,
      disabled: e.disabled,
      classNames: e.className ? { input: e.className } : void 0,
      onChange: (o) => {
        n(o.currentTarget.checked), e.onChange(o.currentTarget.checked);
      }
    }
  );
}
function Pr(e, t) {
  return We(`inspector-checkbox-${++xc}`, e, /* @__PURE__ */ l.jsx(GC, { ...t }));
}
function ct(e, t) {
  return We(`inspector-field-${++xc}`, e, /* @__PURE__ */ l.jsx(YC, { ...t }));
}
function rt(e, t) {
  return We(`inspector-button-${++xc}`, e, /* @__PURE__ */ l.jsx(XC, { ...t }));
}
function ZC({ state: e, onClose: t }) {
  return Fe(), f.useEffect(() => {
    e.open && document.querySelector("#context-menu button[role=menuitem]:not(:disabled)")?.focus();
  }, [e.open, e.items]), /* @__PURE__ */ l.jsx(
    Gn,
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
      children: /* @__PURE__ */ l.jsx(we, { gap: 4, children: e.items.map((n, o) => n.kind === "separator" ? /* @__PURE__ */ l.jsx(xa, { role: "separator" }, `separator-${o}`) : /* @__PURE__ */ l.jsx(
        de,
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
function JC(e) {
  const t = { open: !1, items: [], x: 8, y: 8 };
  let n = t, o = (a) => {
  };
  function r() {
    const [a, i] = f.useState(t);
    return f.useEffect(() => (o = (c) => {
      n = c, i(c);
    }, () => {
      o = () => {
      };
    }), []), /* @__PURE__ */ l.jsx(ZC, { state: a, onClose: () => o({ ...n, open: !1 }) });
  }
  const s = We("context-menu", e, /* @__PURE__ */ l.jsx(r, {}));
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
const QC = {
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
}, ej = {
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
function tj({ title: e, initiallyOpen: t, bodyElement: n }) {
  Fe();
  const [o, r] = f.useState(t ? e : null), s = QC[e], a = s ? y(s) : e;
  return /* @__PURE__ */ l.jsx(
    Ae,
    {
      value: o,
      onChange: r,
      keepMounted: !0,
      keepMountedMode: "display-none",
      className: "dock-accordion",
      classNames: { item: "dock-section", control: "dock-section-control", panel: "dock-section-panel", content: "dock-section-content" },
      children: /* @__PURE__ */ l.jsxs(Ae.Item, { value: e, children: [
        /* @__PURE__ */ l.jsx(Ae.Control, { children: /* @__PURE__ */ l.jsxs(Pe, { gap: "xs", wrap: "nowrap", children: [
          /* @__PURE__ */ l.jsx("span", { className: "dock-section-icon", children: /* @__PURE__ */ l.jsx("i", { className: `ph ${ej[e] ?? "ph-sliders-horizontal"}`, "aria-hidden": "true" }) }),
          /* @__PURE__ */ l.jsx(ie, { component: "span", className: "dock-section-heading", children: a })
        ] }) }),
        /* @__PURE__ */ l.jsx(Ae.Panel, { children: /* @__PURE__ */ l.jsx("div", { ref: (i) => {
          i && n.parentElement !== i && i.append(n);
        } }) })
      ] })
    }
  );
}
let nj = 0;
function oj(e, t, n) {
  const o = document.createElement("div");
  o.className = "dock-section-host", e.append(o);
  const r = document.createElement("div");
  r.className = "dock-section-body";
  const s = `inspector-section-${++nj}`, a = We(
    s,
    o,
    /* @__PURE__ */ l.jsx(tj, { title: t, initiallyOpen: n, bodyElement: r })
  );
  return {
    body: r,
    destroy() {
      a(), o.remove();
    }
  };
}
function Sc(e) {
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
let S = Sc(null);
function Cc(e) {
  return {
    state: Sc(e),
    layerQuery: "",
    historySnapshot: null,
    activeDock: "layers",
    templateDraft: null,
    thumbnail: null
  };
}
const ge = new JS(), bn = new zS(), Qi = /* @__PURE__ */ new Map(), pn = [];
bn.onSettled = (e) => {
  pn.push({
    label: e.label,
    ok: e.ok,
    superseded: e.superseded,
    at: performance.now() - e.waitedMs,
    waitedMs: e.waitedMs,
    ranMs: e.ranMs,
    previewSettledAt: null
  }), pn.length > 50 && pn.shift(), am();
};
function el(e, t) {
  mg(e, t);
}
let sm = !1;
bn.onActiveChange = (e) => {
  sm = e, e ? (cg("info"), el("ph-circle-notch", "save.working")) : ug() !== "error" && el("ph-check-circle", "save.allChangesSaved");
};
function rj() {
  for (let e = pn.length - 1; e >= 0; e--) {
    const t = pn[e];
    if (t && t.previewSettledAt === null) {
      t.previewSettledAt = performance.now();
      break;
    }
  }
  am();
}
const sj = new URLSearchParams(window.location.search).has("perf");
window.__assemblashPerf = pn;
function am() {
  if (!sj) return;
  let e = document.getElementById("assemblash-perf");
  e || (e = document.createElement("div"), e.id = "assemblash-perf", e.setAttribute(
    "style",
    "position:fixed;bottom:8px;left:8px;z-index:9999;font:11px/1.5 ui-monospace,monospace;background:rgba(0,0,0,.82);color:#eee;padding:6px 9px;border-radius:6px;pointer-events:none;white-space:pre"
  ), document.body.append(e));
  const t = pn[pn.length - 1], n = t && t.previewSettledAt !== null ? `${Math.round(t.previewSettledAt - t.at)}ms` : "…";
  e.textContent = t ? `${t.label}: waited ${t.waitedMs}ms, ran ${t.ranMs ?? "–"}ms, settled ${n}
queue ${bn.size}, records ${pn.length}` : "no interactions yet";
}
const jc = "#3366cc";
function aj(e) {
  return typeof e == "string" ? e : null;
}
const im = "#111111", lm = 2, ij = ["rect", "ellipse"];
function lj(e) {
  const t = e.clip;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t.shape;
    if (typeof n == "string") return n;
  }
  return null;
}
function xd(e) {
  const t = e.clip;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t.cornerRadius;
    if (typeof n == "number") return n;
  }
  return 0;
}
function cj(e) {
  if (e.type !== "image") return null;
  const t = e.crop;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t, o = n.x, r = n.y, s = n.width, a = n.height;
    if (typeof o == "number" && typeof r == "number" && typeof s == "number" && typeof a == "number")
      return { x: o, y: r, width: s, height: a };
  }
  return null;
}
function uj(e) {
  return e.type !== "image" && e.type !== "svg" ? null : (S.document?.assets ?? []).find((t) => t.id === e.asset) ?? null;
}
let St = null, kc = 0, ln = null, eo = [], Vt = null, zr = null;
function Z(e) {
  const t = document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function Sd(e) {
  const t = document.createElement("span");
  return t.dataset.i18n = e, t.textContent = y(e), t;
}
const ft = GS();
let Fr = "", rs = null, ss = "layers";
const dj = MC(Z("structure-panel"), {
  document: null,
  selectedIds: [],
  query: Fr,
  history: rs,
  dock: ss
}, {
  setQuery(e) {
    Fr = e, It();
  },
  select(e, t) {
    S.selection = t ? S.selection.includes(e) ? S.selection.filter((n) => n !== e) : [...S.selection, e] : [e], It(), ht(), pt(), window.matchMedia("(max-width: 720px)").matches && Ec()?.type !== "text" && bo(!1);
  },
  toggleVisibility(e) {
    const t = S.document && He(De(S.document)).find((n) => n.layer.id === e)?.layer;
    t && ue(t.visible === !1 ? "show layer" : "hide layer", { op: "setVisible", id: e, visible: t.visible === !1 });
  },
  toggleLocked(e) {
    const t = S.document && He(De(S.document)).find((n) => n.layer.id === e)?.layer;
    t && ue(t.locked ? "unlock layer" : "lock layer", { op: "setLocked", id: e, locked: !t.locked });
  },
  rename(e, t) {
    ue("rename layer", { op: "rename", id: e, name: t || void 0 });
  },
  reorder(e, t, n) {
    const o = n.at === "root" ? { at: "root", index: n.index } : { at: "in", parent: n.parent, index: n.index };
    ue("reorder layer", { op: "reorder", id: e, to: o });
  },
  groupSelection() {
    S.selection.length < 2 || ue("group", { op: "group", ids: [...S.selection] });
  },
  deleteSelection() {
    Kr();
  },
  undo() {
    P.undo.click();
  },
  redo() {
    P.redo.click();
  },
  showDock(e) {
    vr(e);
  },
  contextMenu(e, t, n) {
    ht(), pt(), Yr(t, n);
  }
});
mC(() => P.canvas.dataset.view !== "moving" && P.canvas.dataset.view !== "loading" && !S.drag && !ln && !S.editingText && !P.overlay.querySelector(".selection-marquee"));
const Zt = JC(Z("context-menu-root")), P = {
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
  recents: Z("recents-mount"),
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
  emptyCreate: Z("empty-create"),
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
dg(
  P.statusChromeRoot,
  (e) => {
    pm(e);
  },
  (e) => {
    window.localStorage.setItem("assemblash-update-banner-v1", e), Xd(null);
  }
);
fg(Z("agents-indicator-root"));
const fr = oC({
  openProject: (e) => Vm(e),
  search: () => {
    Re("search", async () => {
      await yr();
    });
  },
  openPageSet: (e) => {
    Ke(), Re("open page set", () => Qj(e));
  },
  openChanged: (e) => {
    const t = P.projectMenu.parentElement, n = P.projectMenu.contains(document.activeElement);
    t.toggleAttribute("data-open", e), P.projectAdd.setAttribute("aria-expanded", String(e)), !e && n && P.projectAdd.focus();
  }
}, document.querySelector(".project-combobox"));
P.projectAdd.addEventListener("click", () => fr.setOpen());
const fj = WS(), cm = KS();
function as(e, t, n, o) {
  fj.request(e, t, n, o);
}
function ye(e, t = "info") {
  yg(e, t);
}
const Xn = { families: [], faces: [] }, Cn = /* @__PURE__ */ new Map();
let Cd = "";
async function Re(e, t) {
  await bn.enqueue({ label: e, coalesceKey: null, run: t, onError: (n) => rn(e, n) });
}
const pj = {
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
function $a(e) {
  const t = qh(e);
  if (t) return t;
  const n = pj[e.code];
  return n ? y(n) : `${e.message} (${e.code})`;
}
function rn(e, t) {
  el("ph-warning-circle", "save.needsAttention"), t instanceof yt ? ye($a(t), "error") : ye(y("errors.unexpected", { message: String(t) }), "error");
}
Z("add-template-section").append(Z("templates-mantine-mount"));
const Ft = iC({
  project: () => S.project,
  document: () => S.document,
  say: ye,
  guard: Re,
  refresh: () => Ve()
}), Zo = _S({
  project: () => S.project,
  document: () => S.document,
  say: ye,
  guard: Re,
  refresh: () => Ve(),
  fontsChanged: (e) => {
    Xn.families = [...e.families], Xn.faces = [...e.faces], pt();
  }
}, Z("fonts-mantine-mount")), hj = lS({
  project: () => S.project,
  document: () => S.document,
  pageSet: () => {
    const e = ge.active?.group;
    return e ? { set: e.set, count: e.count } : null;
  },
  say: ye,
  guard: Re
}), mj = VS({
  create: async (e, t, n, o) => {
    let r = !1;
    return await Re("create", async () => {
      await vg(e, t, n, o, e), await yr(e), ye(y("projects.created", { id: e })), r = !0;
    }), r;
  }
}), um = eS({ say: ye });
P.agents.addEventListener("click", () => {
  ft.isOpen() && ft.close();
}, { capture: !0 });
const dm = "assemblash-follow-v1";
function tl() {
  return window.localStorage.getItem(dm) !== "off";
}
function gj(e = "settings-agents") {
  P.settingFollow.checked = tl();
  const t = wl(), n = t === "pseudo" ? "en" : t;
  P.settingLanguage.value = n, ft.open(e, { follow: tl(), language: n });
}
P.settings.addEventListener("click", () => gj());
P.settingLanguage.value = wl();
P.settingLanguage.addEventListener("change", () => {
  pv(P.settingLanguage.value);
});
uv(() => {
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
  const e = P.canvasImage.dataset.previewName;
  e && (P.canvasImage.alt = y("canvas.previewAlt", { name: e })), S.document && (P.version.textContent = ke(Le(S.document)), gl(
    `${ke(Math.round(S.document.canvas.width))} × ${ke(Math.round(S.document.canvas.height))}`
  ), qr());
});
P.settingFollow.addEventListener("change", () => {
  window.localStorage.setItem(dm, P.settingFollow.checked ? "on" : "off");
});
P.settingsFontsOpen.addEventListener("click", () => {
  ft.close(), Re("fonts", () => Wa(!0));
});
const vj = "assemblash-update-banner-v1";
async function fm() {
  let e;
  try {
    e = await Sg();
  } catch {
    return;
  }
  P.settingUpdateCheck.checked = e.consent === "notify", Kd(e.consent === null);
  const t = window.localStorage.getItem(vj), n = e.newer && !!e.latest && t !== e.latest;
  Xd(n && e.latest ? {
    version: e.latest,
    text: y("updates.versionAvailable", { latest: e.latest, current: e.current }),
    notesUrl: e.notesUrl ?? null
  } : null);
}
async function pm(e) {
  try {
    const t = await gg(e);
    Kd(t.consent === null), P.settingUpdateCheck.checked = t.consent === "notify", ye(t.consent === "notify" ? y("updates.checkOn") : y("updates.checkOff"));
  } catch (t) {
    rn(y("updates.saveChoiceFailed"), t), fm();
  }
}
P.settingUpdateCheck.addEventListener("change", () => {
  pm(P.settingUpdateCheck.checked ? "notify" : "off");
});
P.settingsForm.addEventListener("submit", (e) => {
  e.submitter?.value === "cancel" && ft.close();
});
function Ec() {
  if (!S.document || S.selection.length !== 1) return null;
  const e = S.selection[0];
  return He(De(S.document)).find(({ layer: t }) => t.id === e)?.layer ?? null;
}
function Bt() {
  if (!S.document) return [];
  const e = new Set(S.selection);
  return He(De(S.document)).map(({ layer: t }) => t).filter((t) => e.has(t.id));
}
function Jo(e, t = !1) {
  const n = Is(e);
  if (n && (!t || e.protected || e.readOnly)) return n;
  if (!S.document) return null;
  const o = He(De(S.document));
  let r = o.find((s) => s.layer.id === e.id)?.parent;
  for (; r; ) {
    const s = o.find((i) => i.layer.id === r);
    if (!s) break;
    const a = Is(s.layer);
    if (a) return a;
    r = s.parent;
  }
  return null;
}
function st(e) {
  return Jo(e) === null;
}
function nl() {
  if (!S.document || S.selection.length === 0) return !1;
  const e = He(De(S.document)), t = new Set(S.selection);
  return S.selection.every((n) => {
    const o = e.find((s) => s.layer.id === n);
    if (!o || !st(o.layer) || !Tc(e, o.parent) || o.layer.transform.width <= 0 || o.layer.transform.height <= 0) return !1;
    let r = o.parent;
    for (; r; ) {
      if (t.has(r)) return !1;
      r = e.find((s) => s.layer.id === r)?.parent ?? null;
    }
    return !0;
  });
}
function yj(e, t) {
  let n = 0, o = { x: 0, y: 0 };
  const r = () => {
    window.clearTimeout(n), n = 0;
  };
  e.addEventListener("pointerdown", (s) => {
    s.pointerType !== "touch" && s.pointerType !== "pen" || (o = { x: s.clientX, y: s.clientY }, n = window.setTimeout(() => {
      Yr(o.x, o.y), navigator.vibrate?.(20);
    }, 550));
  }), e.addEventListener("pointermove", (s) => {
    Math.hypot(s.clientX - o.x, s.clientY - o.y) > 8 && r();
  }), e.addEventListener("pointerup", r), e.addEventListener("pointercancel", r);
}
let jd = null, ol;
const hm = "assemblash-pan-hint-v1";
function bj() {
  try {
    return window.sessionStorage.getItem(hm) !== null;
  } catch {
    return !1;
  }
}
function wj() {
  window.clearTimeout(ol), P.canvasHints.hidden = !0;
  try {
    window.sessionStorage.setItem(hm, "panned");
  } catch {
  }
}
function xj() {
  !S.project || jd === S.project || bj() || (jd = S.project, P.canvasHints.hidden = !1, window.clearTimeout(ol), ol = window.setTimeout(() => {
    P.canvasHints.hidden = !0;
  }, 5e3));
}
let rl = 0;
async function Ve() {
  if (Ke(), !S.project) return;
  const e = ++rl, t = await or(S.project);
  e !== rl || !S.project || yo(t);
}
function yo(e) {
  const t = S.drag?.mode === "resize" ? S.drag : ln;
  t && (e.id !== S.document?.id || Le(e) !== t.version) && Ke(), e !== Ed && (Ed = e, fo += 1), S.document = e, Zd(S.project, e), S.selection = S.selection.filter(
    (r) => He(De(e)).some(({ layer: s }) => s.id === r)
  ), P.version.textContent = ke(Le(e)), P.canvasEmpty.hidden = !0, P.canvas.hidden = !1, P.canvasControlsRoot.hidden = !1, xj(), gl(
    `${ke(Math.round(e.canvas.width))} × ${ke(Math.round(e.canvas.height))}`
  ), S.slots = e.slots ?? [], Vt !== null && Le(e) !== Vt && Mt();
  const n = `${S.project ?? ""}
${e.canvas.width}
${e.canvas.height}`, o = n !== al;
  al = n, qr(), vm(), o ? zn() : xm(), It(), ht(), pt(), Sj().catch((r) => rn("presets", r)), Oj().catch((r) => rn("history", r));
}
let sl = 0;
async function Sj() {
  if (!S.project) return;
  const e = ++sl, t = await Tg(S.project);
  e === sl && (S.presets = t);
}
const Cj = 110, mm = 96, jj = 96;
let Ht = null, hn = 0, Vo = 0, gm = 1, Br = { x: 0, y: 0 }, Rc = null, $o = null, al = null;
function Pt() {
  P.canvas.dataset.view = Ht !== null || Vo !== 0 ? "moving" : _a.pendingKey !== null || En.pendingKey !== null ? "loading" : "settled";
}
const _a = new Xh({ onIdle: Pt }), En = new Xh({ onIdle: Pt });
let kd = 0, Pc = null, fo = 0, Ed = null, Vr = !1, Rd = null, to = null, no = null;
async function kj() {
  await Promise.all([_a.idle(), En.idle()]);
}
function vm() {
  if (!S.project || !S.document) return;
  const e = S.project, t = Le(S.document), n = fo, o = pr();
  Pc = o, kd += 1, _a.request(`${e}
${t}
${o}
${kd}`, async (r) => {
    let s;
    try {
      s = await ro(so(e, t, o, { encode: "fast" }), r);
    } catch (c) {
      !r.aborted && !hl(c) && rn("preview", c);
      return;
    }
    const a = S.document;
    if (r.aborted || S.project !== e || !a || fo !== n) {
      URL.revokeObjectURL(s);
      return;
    }
    const i = P.canvasImage.src;
    P.canvasImage.src = s, i.startsWith("blob:") && URL.revokeObjectURL(i), to = { project: e, revision: n, scale: o }, !S.drag && (Vt === null || t >= Vt) && Mt(), P.canvasImage.dataset.previewName = a.name ?? e, P.canvasImage.alt = y("canvas.previewAlt", { name: a.name ?? e }), no && !bm() && Fa(), wm(), rj();
  }), Pt();
}
function Ej() {
  !S.document || pr() === Pc || vm();
}
function Nc() {
  const e = window.getComputedStyle(P.stage), t = (n) => {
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
function is(e = Nc()) {
  if (!S.document) return 1;
  const t = Math.max(1, P.stageViewport.clientWidth - e.left - e.right), n = Math.max(1, P.stageViewport.clientHeight - e.top - e.bottom);
  return Math.min(
    t / S.document.canvas.width,
    n / S.document.canvas.height,
    1
  );
}
function za() {
  return S.zoom ?? is();
}
function pr() {
  if (!S.document) return 1;
  const e = Math.max(1, window.devicePixelRatio || 1);
  return yS(S.document.canvas, za() * e);
}
function ym() {
  return gm * (window.devicePixelRatio || 1);
}
function bm() {
  return !Vr || !S.document || P.canvas.hidden ? !1 : bS(pr(), ym());
}
function Fa() {
  const e = no;
  no = null, e && (e.image.remove(), URL.revokeObjectURL(e.url));
}
function wm() {
  const e = no;
  if (!e) return;
  const t = S.document !== null && e.project === S.project && e.revision === fo, n = to !== null && to.project === e.project && to.revision === e.revision;
  e.image.hidden = !(t || n);
}
function Pd() {
  Vr && (Vr = !1, console.warn("the engine does not render preview regions; the editor shows the whole-canvas preview only"), Fa());
}
function xm() {
  if (!S.project || !S.document || P.canvas.hidden || !bm()) {
    En.cancel();
    const d = S.document ? pr() : 0;
    (!Vr || !S.document || P.canvas.hidden || to !== null && to.scale >= d) && Fa(), Pt();
    return;
  }
  const e = S.project, t = { width: S.document.canvas.width, height: S.document.canvas.height }, n = Le(S.document), o = fo, r = window.devicePixelRatio || 1, s = ym(), a = wS(t, Am(P.canvas), Ur()), i = a && xS(t, a, s, Math.round(jj * r));
  if (!a || !i) {
    En.cancel(), Pt();
    return;
  }
  const c = no;
  if (c && c.project === e && c.revision === o && Math.abs(c.region.scale - i.scale) <= i.scale * 1e-9 && SS(c.region, a, t, 0.5 / i.scale)) {
    En.cancel(), Pt();
    return;
  }
  const u = [e, o, i.scale, i.x, i.y, i.w, i.h].join(`
`);
  if (u === Rd) {
    En.cancel(), Pt();
    return;
  }
  En.request(u, async (d) => {
    let p;
    try {
      const x = await nr(
        so(e, n, i.scale, { region: i, encode: "fast" }),
        d
      ), j = kS(new Uint8Array(await x.slice(0, 24).arrayBuffer()));
      if (j && !ad(j, i.pixels)) {
        Pd();
        return;
      }
      p = URL.createObjectURL(x);
    } catch (x) {
      if (d.aborted || hl(x)) return;
      x instanceof yt && x.code === "previewTooLarge" ? Rd = u : rn("preview", x);
      return;
    }
    const h = document.createElement("img");
    h.id = "canvas-region", h.alt = "", h.draggable = !1, h.src = p;
    const g = await h.decode().then(() => !0, () => !1), m = d.aborted || S.project !== e || !S.document || fo !== o, v = g && ad({ width: h.naturalWidth, height: h.naturalHeight }, i.pixels);
    if (g && !v && Pd(), m || !v) {
      URL.revokeObjectURL(p);
      return;
    }
    h.style.left = `${i.x / t.width * 100}%`, h.style.top = `${i.y / t.height * 100}%`, h.style.width = `${i.w / t.width * 100}%`, h.style.height = `${i.h / t.height * 100}%`, h.dataset.version = String(n), h.dataset.scale = String(i.scale), h.dataset.region = [i.x, i.y, i.w, i.h].join(",");
    const w = no;
    no = { project: e, revision: o, region: i, url: p, image: h }, wm(), P.canvasImage.after(h), w && (w.image.remove(), URL.revokeObjectURL(w.url));
  }), Pt();
}
function Rj() {
  Ej(), xm();
}
function It() {
  dj.setSnapshot({
    document: S.document,
    selectedIds: S.selection,
    query: Fr,
    history: rs,
    dock: ss,
    thumbnails: Pj()
  });
}
let Nd = null, Td = null;
function Pj() {
  return S.project !== Nd && (Nd = S.project, bC()), !S.project || !S.document || (S.document !== Td && (Td = S.document, yC()), He(De(S.document)).length > uC) ? null : {
    project: S.project,
    version: Le(S.document),
    canvas: { width: S.document.canvas.width, height: S.document.canvas.height }
  };
}
function Hr(e, t) {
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
function Tc(e, t) {
  let n = t;
  for (; n; ) {
    const o = e.find((r) => r.layer.id === n);
    if (!o || o.layer.transform.flipHorizontal || o.layer.transform.flipVertical) return null;
    n = o.parent;
  }
  return Hr(e, t);
}
function ht() {
  if (P.overlay.replaceChildren(), !S.document) return;
  const { width: e, height: t } = S.document.canvas, n = He(De(S.document)), o = n.flatMap(({ layer: c, parent: u }) => {
    const d = Tc(n, u);
    return d ? [{
      layer: c,
      x: c.transform.x + d.x,
      y: c.transform.y + d.y,
      width: c.transform.width,
      height: c.transform.height
    }] : [];
  });
  for (const c of o) {
    const u = document.createElement("div");
    u.className = "layer-hitbox", u.dataset.id = c.layer.id, u.style.left = `${c.x / e * 100}%`, u.style.top = `${c.y / t * 100}%`, u.style.width = `${c.width / e * 100}%`, u.style.height = `${c.height / t * 100}%`, u.style.transformOrigin = "center", u.style.transform = `rotate(${c.layer.transform.rotation ?? 0}deg)`, u.addEventListener("pointerdown", (d) => {
      d.shiftKey || d.ctrlKey || d.metaKey ? S.selection = S.selection.includes(c.layer.id) ? S.selection.filter((p) => p !== c.layer.id) : [...S.selection, c.layer.id] : S.selection.includes(c.layer.id) || (S.selection = [c.layer.id]), It(), pt(), ht();
    }), u.addEventListener("dblclick", (d) => {
      d.stopPropagation(), c.layer.type === "text" && Qo(c.layer);
    }), u.addEventListener("contextmenu", (d) => {
      d.preventDefault(), S.selection.includes(c.layer.id) || (S.selection = [c.layer.id]), It(), pt(), ht(), Yr(d.clientX, d.clientY);
    }), yj(u), P.overlay.append(u);
  }
  const r = o.filter(({ layer: c }) => S.selection.includes(c.id));
  if (r.length === 0) return;
  Rm(r.map(({ layer: c }) => c.id));
  const s = r.length === 1 ? {
    x: r[0].x,
    y: r[0].y,
    width: r[0].width,
    height: r[0].height
  } : vc(r.map((c) => ({
    x: c.x,
    y: c.y,
    width: c.width,
    height: c.height,
    rotation: c.layer.transform.rotation ?? 0
  }))), a = document.createElement("div");
  if (a.className = "handle-box", a.style.left = `${s.x / e * 100}%`, a.style.top = `${s.y / t * 100}%`, a.style.width = `${s.width / e * 100}%`, a.style.height = `${s.height / t * 100}%`, a.style.transformOrigin = "center", r.length === 1 && (a.style.transform = `rotate(${r[0]?.layer.transform.rotation ?? 0}deg)`), a.dataset.ids = S.selection.join(","), a.addEventListener("contextmenu", (c) => {
    c.preventDefault(), c.stopPropagation(), Yr(c.clientX, c.clientY);
  }), r.every(({ layer: c }) => st(c))) {
    a.addEventListener("pointerdown", (u) => xi(u, r, s, "move")), a.addEventListener("dblclick", (u) => {
      u.stopPropagation();
      const d = r.length === 1 && r[0]?.layer.type === "text" ? r[0].layer : null;
      d && Qo(d);
    }), nl() || (a.title = y("canvas.resizeUnavailable"));
    for (const u of nl() ? ["nw", "n", "ne", "e", "se", "s", "sw", "w"] : []) {
      const d = document.createElement("button");
      d.type = "button", d.className = `resize-handle handle-${u}`, d.dataset.handle = u, d.dataset.resizeHandle = u, d.setAttribute("aria-label", y("canvas.resizeHandle", { handle: u })), d.title = y("canvas.resizeHelp"), d.setAttribute("aria-description", d.title), d.dataset.i18nAttr = "title:canvas.resizeHelp;aria-description:canvas.resizeHelp", d.addEventListener("pointerdown", (p) => {
        p.stopPropagation(), xi(p, r, s, "resize", u);
      }), a.append(d);
    }
    const c = document.createElement("button");
    c.type = "button", c.className = "rotation-handle", c.setAttribute("aria-label", y("canvas.rotateSelection")), c.dataset.i18nAttr = "aria-label:canvas.rotateSelection", c.innerHTML = '<i class="ph ph-arrow-clockwise" aria-hidden="true"></i>', c.addEventListener("pointerdown", (u) => {
      u.stopPropagation(), xi(u, r, s, "rotate");
    }), a.append(c);
  } else
    a.classList.add("guarded"), a.title = r.map(({ layer: c }) => Jo(c)).filter(Boolean).join("; ");
  P.overlay.append(a);
}
function Nj(e) {
  if (!S.document) return;
  const t = S.document.canvas, n = document.createElement("form");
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
  Se.push(ct(o, {
    id: "canvas-width",
    label: () => y("canvas.widthPx"),
    value: String(t.width),
    type: "number",
    min: 0,
    step: "any",
    onMount: (M) => {
      s = M, R();
    },
    onCommit: () => {
    }
  })), Se.push(ct(r, {
    id: "canvas-height",
    label: () => y("canvas.heightPx"),
    value: String(t.height),
    type: "number",
    min: 0,
    step: "any",
    onMount: (M) => {
      a = M, R();
    },
    onCommit: () => {
    }
  }));
  const c = n.querySelector("#canvas-transparent-mount"), u = n.querySelector("#canvas-size-anchor-grid"), d = n.querySelector(".canvas-anchor-fieldset"), p = n.querySelector("#canvas-apply-mount");
  let h = t.background ?? "#ffffff", g = t.backgroundImage ?? null, m = t.background == null, v = "top-left";
  As(
    n.querySelector("#canvas-background-paint"),
    "canvas-background",
    y("common.background"),
    h,
    !1,
    (M) => {
      h = M, m = !1, j(), R();
    }
  );
  const w = () => ({
    id: "canvas-transparent",
    label: () => y("canvas.transparentBackground"),
    checked: m,
    onChange(M) {
      m = M, R();
    }
  });
  let x = Pr(c, w());
  Se.push(() => x());
  function j() {
    bl(() => {
      x(), x = Pr(c, w());
    });
  }
  const C = KC(u, v, !0, (M) => {
    v = M, R();
  });
  Se.push(C.destroy), Se.push(WC(n.querySelector("#canvas-background-image-mount"), {
    assets: S.document.assets ?? [],
    value: g,
    onChange(M) {
      g = M, ue(M ? "set canvas background image" : "clear canvas background image", M ? { op: "updateCanvas", backgroundImage: M } : { op: "updateCanvas", clearBackgroundImage: !0 });
    },
    onUpload(M) {
      const D = S.project;
      D && Re("upload canvas background image", async () => {
        const b = await pl(D, M), T = {
          op: "updateCanvas",
          backgroundImage: { asset: b.asset.id, fit: g?.fit ?? "fill" }
        }, $ = await Bn(D, T, b.version);
        ye(y("status.editDone", { version: $.version })), $.document ? yo($.document) : await Ve();
      });
    }
  })), Se.push(rt(p, {
    id: "canvas-apply",
    type: "submit",
    label: () => y("canvas.applyChanges"),
    className: "primary",
    disabled: !0,
    onMount: (M) => {
      i = M, R();
    },
    onClick: () => {
    }
  }));
  const k = () => !!(s && a && (Number(s.value) !== t.width || Number(a.value) !== t.height));
  function R() {
    if (!(!s || !a || !i)) {
      for (const M of [s, a])
        M.setCustomValidity(Number.isFinite(M.valueAsNumber) && M.valueAsNumber > 0 ? "" : y("canvas.invalidDimension"));
      d.disabled = !k(), C.setState(v, !k()), i.disabled = !k() && Md(m ? null : h, t.background ?? null);
    }
  }
  n.addEventListener("input", R), n.addEventListener("change", R), n.addEventListener("submit", (M) => {
    if (M.preventDefault(), R(), !i || i.disabled || !n.reportValidity() || !s || !a) return;
    const D = m ? null : h, b = {
      op: "updateCanvas",
      ...k() ? { width: Number(s.value), height: Number(a.value), anchor: v } : {},
      ...Md(D, t.background ?? null) ? {} : { background: D }
    };
    i.disabled = !0, ue("update canvas", b);
  }), R(), e.append(n);
}
function Wr(e, t) {
  const n = oj(
    e,
    t,
    !["Clip and mirror", "Appearance", "Effects", "Presets", "Slots"].includes(t)
  );
  return Cm.push(n.destroy), n.body;
}
const Sm = [], Se = [], Cm = [];
let Tn = 0;
function As(e, t, n, o, r, s, a, i, c = !1) {
  Se.push(LC(e, { id: t, label: n, value: o, disabled: r, onCommit: s, className: a, clear: i, compact: c }));
}
function Md(e, t) {
  return JSON.stringify(e) === JSON.stringify(t);
}
function Ad(e, t) {
  const n = DS({ store: () => Xn }, (o) => {
    ue("change font", { op: "update", id: e.id, fontFamily: o });
  });
  return Sm.push(n), n.setFamily(e.fontFamily), n.setDisabled(t), n;
}
let Id = "";
function Tj(e) {
  const t = e.map((n) => n.id).join(",");
  t !== Id && e.length === 1 && e[0]?.type === "text" && (vr("properties"), window.matchMedia("(max-width: 720px)").matches && bo(!0)), Id = t;
}
function pt() {
  bl(Mj);
}
function Mj() {
  for (const b of Sm.splice(0)) b.destroy();
  for (const b of Se.splice(0)) b();
  for (const b of Cm.splice(0)) b();
  Xi(P.inspector), Xi(P.advancedInspector), P.inspector.replaceChildren(), P.advancedInspector.replaceChildren();
  let e = P.advancedInspector;
  const t = (b) => (e = Wr(P.advancedInspector, b), e), n = Bt(), o = n.length === 1 ? n[0] ?? null : null;
  Tj(n);
  const r = n.map((b) => b.id).join(",");
  if (r !== Cd && (Cn.clear(), Cd = r), P.deleteLayer.disabled = n.length === 0 || n.some((b) => !st(b)), P.groupLayers.disabled = n.length < 2 || n.some((b) => !st(b)), Dc(n), P.inspector.hidden = n.length === 0, n.length === 0) {
    const b = document.createElement("p");
    if (b.className = "empty-panel-copy", b.dataset.i18n = S.document ? "editor.setCanvasHint" : "editor.openProjectHint", b.textContent = y(S.document ? "editor.setCanvasHint" : "editor.openProjectHint"), e.append(b), S.document) {
      const T = Wr(P.advancedInspector, "Canvas");
      Nj(T);
    }
    return;
  }
  const s = n.some((b) => !st(b));
  let a = 0;
  const i = (b, T, $, F = s, B = "toolbar-action", z, L = !1) => {
    const V = document.createElement("span");
    return V.className = "inspector-button-host", V.style.display = "contents", Se.push(rt(V, {
      id: `inspector-action-${++a}`,
      label: () => y(b),
      icon: T,
      className: B,
      iconOnly: L,
      tooltip: !0,
      disabled: F,
      onMount(A) {
        z?.(A);
      },
      onClick: $
    })), V;
  };
  if (o?.type === "text") {
    const b = document.createElement("label");
    b.className = "toolbar-field toolbar-font", b.append(Sd("editor.fontFamily")), b.firstElementChild?.classList.add("sr-only");
    const T = Ad(o, s);
    b.append(T.root), P.inspector.append(b);
    const $ = document.createElement("span");
    $.className = "toolbar-field toolbar-number", Se.push(ct($, {
      id: "toolbar-font-size",
      label: () => y("editor.fontSize"),
      title: () => y("editor.fontSize"),
      value: String(o.fontSize),
      type: "number",
      size: "xs",
      min: 1,
      disabled: s,
      className: "toolbar-font-size",
      onCommit: (z) => {
        ue("change font size", {
          op: "update",
          id: o.id,
          fontSize: Number(z)
        });
      }
    })), P.inspector.append($);
    const F = document.createElement("div");
    F.className = "toolbar-paint", As(
      F,
      "text-color",
      y("editor.textColour"),
      o.color ?? "#000000",
      s,
      (z) => {
        ue("change colour", { op: "update", id: o.id, color: z });
      },
      "toolbar-colour",
      void 0,
      !0
    ), P.inspector.append(F);
    for (const [z, L] of [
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
      }[z], A = i(V, L, () => {
        ue(`align text ${z}`, { op: "update", id: o.id, align: z });
      }, s, "icon-button toolbar-icon", (E) => {
        const N = (o.align ?? "left") === z;
        E.dataset.textAlign = z, E.classList.toggle("selected", N), E.setAttribute("aria-pressed", String(N));
      }, !0);
      P.inspector.append(A);
    }
    const B = document.createElement("span");
    B.className = "toolbar-divider", P.inspector.append(B);
  } else {
    const b = document.createElement("span");
    b.className = "selection-label", n.length === 1 ? b.textContent = o?.type ?? y("editor.layerGeneric") : (b.dataset.i18nCount = "editor.layerCount", b.dataset.count = String(n.length), b.textContent = Rt("editor.layerCount", n.length)), P.inspector.append(b);
  }
  const c = n.map((b) => b.id);
  if (P.inspector.append(
    i("editor.centreHorizontally", "ph-align-center-horizontal", () => {
      ue("centre horizontally", { op: "centerOnCanvas", ids: c, axis: "horizontal" });
    }, s, "toolbar-action toolbar-compact"),
    i("editor.centreVertically", "ph-align-center-vertical", () => {
      ue("centre vertically", { op: "centerOnCanvas", ids: c, axis: "vertical" });
    }, s, "toolbar-action toolbar-compact"),
    i("position.title", "ph-bounding-box", () => ho(), !1, "toolbar-action position-button")
  ), c.length > 1 && P.inspector.append(i("layers.groupButton", "ph-stack", () => {
    ue("group", { op: "group", ids: c });
  })), P.inspector.append(i("editor.duplicate", "ph-copy", () => {
    Ct("duplicate", c.map((b) => ({ op: "duplicate", id: b })));
  })), !o) {
    const b = document.createElement("p");
    b.className = "empty-panel-copy";
    const T = n.filter((F) => F.type === "text"), $ = T.length > 1 && new Set(T.map((F) => F.fontFamily)).size > 1;
    b.dataset.i18n = $ ? "properties.mixedFonts" : "editor.selectionCountHint", b.textContent = $ ? y("properties.mixedFonts") : y("editor.selectionCountHint", { count: n.length }), e.append(b);
    return;
  }
  const u = Jo(o);
  if (u) {
    const b = document.createElement("p");
    b.className = "guarded-note", b.textContent = u, e.append(b);
  }
  const d = (b, T, $, F = "number", B, z, L = !1) => {
    const V = document.createElement("div");
    V.className = "field", Se.push(ct(V, {
      id: z ?? `field-${b.replaceAll(".", "-")}`,
      label: () => y(b),
      value: T,
      type: F,
      className: z,
      disabled: u !== null || L,
      list: B,
      onCommit(A) {
        if (A === T) return;
        const E = $(A);
        E && ue(`change ${y(b)}`, E);
      }
    })), e.append(V);
  }, p = (b, T, $, F, B, z = !1) => {
    const L = document.createElement("div");
    L.className = "field", Se.push(ct(L, {
      id: T,
      label: () => y(b),
      value: $,
      className: T,
      disabled: u !== null || z,
      options: F,
      onCommit: B
    })), e.append(L);
  }, h = (b, T, $, F, B) => {
    const z = document.createElement("div");
    z.className = "field paint-field", As(
      z,
      T,
      y(b),
      $,
      u !== null,
      (L) => {
        ue(`change ${y(b)}`, F(L));
      },
      T,
      B ? {
        label: y("canvas.none"),
        className: B.className,
        title: y("canvas.removeColor", { label: y(b).toLowerCase() }),
        disabled: B.disabled,
        onClear: B.onClear
      } : void 0
    ), e.append(z);
  };
  if (o.type === "text") {
    e = t("Typography");
    const b = document.createElement("span");
    b.style.display = "contents", Se.push(rt(b, {
      id: "edit-layer-text",
      label: () => y("canvas.editText"),
      icon: "ph-pencil-simple",
      className: "wide-action edit-text-button",
      disabled: u !== null,
      onClick: () => Qo(o)
    })), e.append(b);
    const T = Xn.families.includes(o.fontFamily), $ = document.createElement("div");
    $.className = "current-font-summary";
    const F = document.createElement("strong");
    F.className = "current-font-family", F.textContent = o.fontFamily;
    const B = document.createElement("span");
    if (B.className = "current-font-face", B.textContent = `${o.fontWeight ?? 400} · ${o.fontStyle ?? "normal"} · ${o.fontSize} px`, $.append(F, B), T) {
      const I = document.createElement("span");
      I.className = "current-font-specimen";
      const _ = Xn.faces.find(
        (H) => H.family === o.fontFamily && H.weight === (o.fontWeight ?? 400) && H.style === (o.fontStyle ?? "normal")
      );
      if (_)
        Zh(I, _);
      else {
        const H = document.createElement("span");
        H.className = "font-specimen-status", H.textContent = y("fonts.previewUnavailable"), I.append(H);
      }
      $.append(I);
    } else {
      const I = document.createElement("p");
      I.className = "current-font-status", I.dataset.i18n = "properties.fontMissing", I.textContent = y("properties.fontMissing");
      const _ = document.createElement("span");
      _.style.display = "contents", Se.push(rt(_, {
        id: "install-fonts",
        label: () => y("fonts.installFonts"),
        className: "small",
        onClick: () => {
          Re("fonts", () => Wa(!0));
        }
      })), $.append(I, _);
    }
    e.append($);
    const z = document.createElement("label");
    z.className = "field", z.append(Sd("properties.font"));
    const L = Ad(o, u !== null);
    z.append(L.root), e.append(z), d("properties.fontSize", String(o.fontSize), (I) => ({ op: "update", id: o.id, fontSize: Number(I) })), d("properties.lineHeight", String(o.lineHeight ?? 1.2), (I) => ({ op: "update", id: o.id, lineHeight: Number(I) })), d("properties.paragraphSpacing", String(o.paragraphSpacing ?? 0), (I) => ({ op: "update", id: o.id, paragraphSpacing: Number(I) }));
    const V = Jh(o.fontFamily, Xn.faces);
    if (V.length) {
      const I = o.fontWeight ?? 400, _ = o.fontStyle ?? "normal", H = [.../* @__PURE__ */ new Set([
        ...V.filter((W) => W.style === _).map((W) => W.weight),
        I
      ])].sort((W, X) => W - X);
      p(
        "properties.weight",
        "font-weight",
        String(I),
        H.map((W) => ({ value: String(W), label: String(W) })),
        (W) => {
          ue("change Weight", { op: "update", id: o.id, fontWeight: Number(W) });
        }
      );
    } else
      d("properties.weight", String(o.fontWeight ?? 400), (I) => ({ op: "update", id: o.id, fontWeight: Number(I) }));
    d("properties.letterSpacing", String(o.letterSpacing ?? 0), (I) => ({ op: "update", id: o.id, letterSpacing: Number(I) }));
    const A = o.fontStyle ?? "normal", E = o.fontWeight ?? 400, N = V.filter((I) => I.weight === E).map((I) => I.style === "oblique" ? "italic" : I.style), O = V.length ? [.../* @__PURE__ */ new Set([...N, A])] : [A];
    if (p(
      "properties.style",
      "font-style",
      o.fontStyle ?? "normal",
      O.map((I) => ({ value: I, label: I })),
      (I) => {
        ue("change font style", { op: "update", id: o.id, fontStyle: I });
      }
    ), p(
      "properties.verticalAlign",
      "vertical-align",
      o.verticalAlign ?? "top",
      ["top", "middle", "bottom"].map((I) => ({ value: I, label: I })),
      (I) => {
        ue("change vertical align", { op: "update", id: o.id, verticalAlign: I });
      }
    ), h(
      "properties.colour",
      "text-fill",
      o.color ?? "#000000",
      (I) => ({ op: "update", id: o.id, color: I })
    ), h(
      "properties.strokeColour",
      "text-stroke",
      o.stroke?.color ?? "#000000",
      (I) => ({ op: "update", id: o.id, stroke: { color: I, width: o.stroke?.width ?? 1 } }),
      { className: "text-stroke-none", disabled: !o.stroke, onClear: () => {
        ue("clear text stroke", { op: "update", id: o.id, stroke: null });
      } }
    ), d("properties.strokeWidth", String(o.stroke?.width ?? 1), (I) => ({ op: "update", id: o.id, stroke: { color: o.stroke?.color ?? "#000000", width: Number(I) } })), S.project && S.document) {
      const I = Od(S.project, S.document, o), _ = document.createElement("div");
      e.append(_), Se.push(BC(_, {
        capture: I,
        layer: o,
        drafts: Qi,
        disabled: u !== null,
        fonts: { store: () => Xn },
        submit: _j,
        reload: async () => {
          const H = await bn.outcome("reload runs", async () => {
            if (S.project !== I.project || S.document?.id !== I.document) throw new Error(y("runs.notSent"));
            const W = await or(I.project);
            if (S.project !== I.project || S.document?.id !== I.document) throw new Error(y("runs.notSent"));
            const X = He(De(W)).find((ee) => ee.layer.id === I.layer)?.layer;
            if (!X || X.type !== "text") throw new Error(y("runs.notSent"));
            Qi.set(wc(I), rm(Od(I.project, W, X))), yo(W);
          });
          return H.status === "refused" ? String(H.error) : null;
        }
      }));
    }
  }
  t("Transform");
  const g = document.createElement("div");
  g.className = "property-grid";
  const m = (b, T, $) => {
    const F = `transform-${b.split(".").at(-1)}`, B = document.createElement("div");
    B.className = "field", Se.push(ct(B, {
      id: F,
      label: () => y(b),
      value: T,
      type: "number",
      className: F,
      disabled: u !== null,
      onCommit(z) {
        const L = $(z);
        L && ue(`change ${y(b)}`, L);
      }
    })), g.append(B);
  }, v = o.transform;
  if (m("properties.x", String(v.x), (b) => Ld(o, Number(b), v.y)), m("properties.y", String(v.y), (b) => Ld(o, v.x, Number(b))), m("properties.width", String(v.width), (b) => Dd(o, Number(b), v.height)), m("properties.height", String(v.height), (b) => Dd(o, v.width, Number(b))), m("properties.rotation", String(v.rotation ?? 0), (b) => ({ op: "rotate", id: o.id, degrees: Number(b) })), m("properties.opacity", String(o.opacity ?? 1), (b) => ({ op: "update", id: o.id, opacity: Number(b) })), e.append(g), (o.type === "image" || o.type === "svg") && (e = t("Media"), p(
    "properties.fit",
    "layer-fit",
    o.fit ?? "fill",
    Gg.map((b) => ({ value: b, label: b })),
    (b) => {
      ue("change fit", { op: "update", id: o.id, fit: b });
    }
  ), o.type === "image")) {
    const b = cj(o), T = uj(o), $ = T?.width ?? null, F = T?.height ?? null, B = typeof $ == "number" && $ > 0 && typeof F == "number" && F > 0, z = document.createElement("p");
    z.className = "hint";
    const L = B ? "canvas.cropAvailableHint" : "canvas.cropUnavailableHint";
    z.dataset.i18n = L, z.textContent = y(L), e.append(z);
    const V = b ?? { x: 0, y: 0, width: $ ?? 0, height: F ?? 0 }, A = (I, _, H, W) => {
      d(I, String(H), (X) => W(Number(X)), "number", void 0, _, !B);
    }, E = (I) => !Number.isFinite(I.x) || !Number.isFinite(I.y) || !(I.width > 0) || !(I.height > 0) ? null : { op: "update", id: o.id, crop: I };
    A("canvas.cropX", "crop-x", V.x, (I) => E({ ...V, x: I })), A("canvas.cropY", "crop-y", V.y, (I) => E({ ...V, y: I })), A("canvas.cropWidth", "crop-width", V.width, (I) => E({ ...V, width: I })), A("canvas.cropHeight", "crop-height", V.height, (I) => E({ ...V, height: I }));
    const N = document.createElement("div");
    N.className = "field";
    const O = document.createElement("span");
    O.style.display = "contents", Se.push(rt(O, {
      id: "clear-image-crop",
      label: () => y("canvas.clearCrop"),
      title: () => y("canvas.wholeImage"),
      className: "small crop-clear",
      disabled: u !== null || b === null,
      onClick: () => {
        ue("clear crop", { op: "update", id: o.id, crop: null });
      }
    })), N.append(O), e.append(N);
  }
  const w = Ag(o);
  if (w) {
    e = t("Generated");
    const b = document.createElement("p");
    if (b.className = "hint", b.dataset.i18n = "generated.inspectorHint", b.textContent = y("generated.inspectorHint"), e.append(b), w.kind === "chart") {
      const F = typeof w.spec.type == "string" ? w.spec.type : "bar";
      p(
        "generated.chartType",
        "generated-layer-chart-type",
        F,
        Ud.map((B) => ({ value: B, label: y(em[B]) })),
        (B) => {
          B !== F && Re("change chart type", async () => {
            if (!S.project || !S.document) return;
            const z = await Zc(
              S.project,
              o.id,
              { chartType: B },
              Le(S.document)
            );
            ye(y("generated.regeneratedVersion", { version: z.version })), await Ve();
          });
        }
      );
    }
    const T = document.createElement("div");
    T.className = "field";
    const $ = document.createElement("span");
    $.style.display = "contents", Se.push(rt($, {
      id: "generated-layer-replace-spec",
      label: () => y("generated.replaceSpec"),
      title: () => y("generated.replaceSpecTitle"),
      className: "small",
      disabled: u !== null,
      onClick: () => cm.replace(w.kind, w.spec, (F) => Um("replace generated spec", async () => {
        if (!S.project || !S.document || !("spec" in F)) return;
        const B = await Zc(
          S.project,
          o.id,
          { spec: F.spec },
          Le(S.document)
        );
        ye(y("generated.regeneratedVersion", { version: B.version })), await Ve();
      }))
    })), T.append($), e.append(T);
  }
  if (o.type === "shape") {
    e = t("Shape");
    const b = qd(o), T = o.stroke?.color ?? im, $ = o.stroke?.width ?? lm, F = (I, _, H, W, X, ee) => {
      const re = document.createElement("div");
      re.className = "field shape-field";
      const Q = document.createElement("span");
      Q.dataset.i18n = I, Q.textContent = y(I);
      const J = document.createElement("span");
      J.className = "shape-paint", As(
        J,
        _,
        y(I),
        H,
        u !== null,
        (U) => {
          ue(`change ${y(I)}`, X(U));
        },
        _,
        {
          label: y("canvas.none"),
          className: `small ${_}-none`,
          title: y("canvas.removeColor", { label: y(I).toLowerCase() }),
          disabled: !W,
          onClear: () => {
            ue(`clear ${y(I)}`, ee());
          }
        }
      ), W || (J.title = y("canvas.noColor", { label: y(I).toLowerCase() })), re.append(Q, J), e.append(re);
    };
    F(
      "properties.fill",
      "shape-fill",
      o.fill ?? jc,
      !!o.fill,
      (I) => ({ op: "update", id: o.id, fill: I }),
      () => ({ op: "update", id: o.id, fill: null })
    ), F(
      "properties.stroke",
      "shape-stroke",
      T,
      !!o.stroke,
      (I) => ({ op: "update", id: o.id, stroke: { color: I, width: $ } }),
      () => ({ op: "update", id: o.id, stroke: null })
    ), d(
      "properties.strokeWidth",
      String($),
      (I) => ({
        op: "update",
        id: o.id,
        stroke: { color: T, width: Number(I) }
      }),
      "number",
      void 0,
      "shape-stroke-width"
    ), b === "rect" && d(
      "properties.cornerRadius",
      String(Ig(o)),
      (I) => ({ op: "update", id: o.id, cornerRadius: Number(I) }),
      "number",
      void 0,
      "shape-corner-radius"
    );
    const B = (I, _) => {
      const H = Cn.get(_);
      if (!H) return;
      const W = document.createElement("span");
      W.className = `control-error ${_}-note`, W.textContent = H, I.append(W);
    }, z = (I) => (_) => {
      Cn.set(
        I,
        _ instanceof yt ? $a(_) : String(_)
      ), pt();
    }, L = document.createElement("div");
    L.className = "field shape-field shape-path";
    const V = o.shape, A = b === "path" && typeof V.d == "string" ? V.d : "";
    Se.push(ct(L, {
      id: "shape-path-d",
      label: () => y("canvas.pathData"),
      type: "textarea",
      value: A,
      className: "shape-path-d",
      rows: 3,
      maxLength: 2048,
      disabled: u !== null,
      onCommit: (I) => {
        const _ = I.trim();
        !_ || _ === A || (Cn.delete("path-d"), ue("set path data", {
          op: "update",
          id: o.id,
          shape: { kind: "path", d: _ }
        }, z("path-d")));
      }
    })), B(L, "path-d"), e.append(L);
    const E = document.createElement("div");
    E.className = "field shape-field shape-dash-row";
    const N = (o.stroke?.dashArray ?? []).join(", ");
    Se.push(ct(E, {
      id: "shape-dash",
      label: () => y("canvas.dashPattern"),
      type: "text",
      value: N,
      className: "shape-dash",
      placeholder: y("canvas.dashExample"),
      disabled: u !== null,
      onCommit: (I) => {
        const _ = I.trim();
        Cn.delete("dash");
        const H = _ ? _.split(",").map((X) => Number(X.trim())) : [];
        if (H.some((X) => !Number.isFinite(X) || X <= 0)) {
          Cn.set("dash", y("canvas.dashPositiveError")), pt();
          return;
        }
        if (H.length > Jc) {
          Cn.set("dash", y("canvas.dashMaxError", { count: Jc })), pt();
          return;
        }
        const W = {
          ...o.stroke ?? { color: T, width: $ },
          dashArray: H.length ? H : null
        };
        ue("change dash pattern", { op: "update", id: o.id, stroke: W }, z("dash"));
      }
    })), B(E, "dash"), e.append(E);
    const O = (I, _, H, W) => {
      const X = o.stroke?.[H], ee = typeof X == "string" ? X : null, re = ee && !W.includes(ee) ? [...W, ee] : [...W];
      p(I, _, ee ?? W[0] ?? "", re.map((Q) => ({ value: Q, label: Q })), (Q) => {
        const J = {
          ...o.stroke ?? { color: T, width: $ },
          [H]: Q
        };
        ue(`change ${y(I).toLowerCase()}`, { op: "update", id: o.id, stroke: J });
      });
    };
    if (O("properties.lineCap", "shape-stroke-cap", "lineCap", ["butt", "round", "square"]), O("properties.lineJoin", "shape-stroke-join", "lineJoin", ["miter", "round", "bevel"]), b === "line") {
      const I = (_, H, W) => {
        const X = V[W], ee = typeof X == "string" && X !== "none" && !["arrow", "circle"].includes(X) ? ["none", "arrow", "circle", X] : ["none", "arrow", "circle"];
        p(
          _,
          H,
          typeof X == "string" ? X : "none",
          ee.map((re) => ({ value: re, label: re })),
          (re) => {
            ue(`change ${y(_).toLowerCase()}`, {
              op: "update",
              id: o.id,
              [W]: re
            });
          }
        );
      };
      I("properties.markerStart", "shape-marker-start", "markerStart"), I("properties.markerEnd", "shape-marker-end", "markerEnd");
    }
  }
  e = t("Clip and mirror");
  const x = lj(o), j = [...ij];
  x && !j.includes(x) && j.push(x), p("properties.clip", "clip-shape", x ?? "none", ["none", ...j].map((b) => ({ value: b, label: b })), (b) => {
    if (b === (x ?? "none")) return;
    const T = b === "none" ? null : b === "rect" ? { shape: "rect", cornerRadius: xd(o) } : { shape: b };
    ue("change clip", { op: "update", id: o.id, clip: T });
  }), x === "rect" && d(
    "properties.clipRadius",
    String(xd(o)),
    (b) => ({
      op: "update",
      id: o.id,
      clip: { shape: "rect", cornerRadius: Number(b) }
    }),
    "number",
    void 0,
    "clip-radius"
  );
  const C = document.createElement("div");
  C.className = "property-flags";
  const k = (b, T, $, F) => {
    const B = document.createElement("div");
    B.className = "field checkbox", Se.push(Pr(B, {
      id: T,
      label: () => y(b),
      checked: F,
      disabled: u !== null,
      className: T,
      onChange: (z) => {
        ue(y(b).toLowerCase(), { op: "update", id: o.id, [$]: z });
      }
    })), C.append(B);
  };
  k("properties.flipHorizontal", "flip-horizontal", "flipHorizontal", o.transform.flipHorizontal ?? !1), k("properties.flipVertical", "flip-vertical", "flipVertical", o.transform.flipVertical ?? !1), e.append(C), e = t("Appearance"), p(
    "properties.blendMode",
    "blend-mode",
    o.blendMode ?? "normal",
    Zg.map((b) => ({ value: b, label: b })),
    (b) => {
      ue("change blend mode", { op: "update", id: o.id, blendMode: b });
    }
  ), Aj(P.advancedInspector, o, u !== null), Ij(P.advancedInspector, o, u !== null), Lj(P.advancedInspector, o);
  const R = document.createElement("div");
  R.className = "property-flags";
  const M = document.createElement("div");
  M.className = "field checkbox", Se.push(Pr(M, {
    id: "layer-visible",
    label: () => y("properties.visible"),
    checked: o.visible ?? !0,
    disabled: u !== null,
    onChange: (b) => {
      ue("show/hide", { op: "setVisible", id: o.id, visible: b });
    }
  }));
  const D = document.createElement("div");
  D.className = "field checkbox", Se.push(Pr(D, {
    id: "layer-locked",
    label: () => y("properties.locked"),
    checked: o.locked ?? !1,
    disabled: Jo(o, !0) !== null,
    onChange: (b) => {
      ue(b ? "lock layer" : "unlock layer", { op: "setLocked", id: o.id, locked: b });
    }
  })), R.append(M, D), e.append(R);
}
function wi(e) {
  return e === "hueRotate" ? y("effects.hueRotate") : e === "invert" ? y("effects.invert") : e.replace(/([A-Z])/g, " $1").replace(/^./, (t) => t.toUpperCase());
}
function Aj(e, t, n) {
  const o = t.effects ?? [], r = Wr(e, "Effects"), s = (d) => {
    ue("effects", { op: "update", id: t.id, effects: d });
  };
  for (const [d, p] of o.entries()) {
    const h = document.createElement("div");
    h.className = "effect-row", h.dataset.effect = p.type;
    const g = document.createElement("span");
    g.className = "effect-name", g.textContent = wi(p.type), (p.type === "hueRotate" || p.type === "invert") && (g.dataset.i18n = `effects.${p.type}`), h.append(g);
    const m = Lg(p);
    m.length > 1 && h.classList.add("multi");
    const v = (j) => {
      const C = document.createElement("span");
      C.className = "effect-input-host";
      const k = `effect-${t.id}-${d}-${j.name}`;
      return Se.push(ct(C, {
        id: k,
        label: () => `${wi(p.type)} ${j.name === "degrees" ? y("effects.degrees") : p.type === "invert" && j.name === "amount" ? y("effects.amount") : j.name}`,
        value: String(j.value),
        type: j.kind === "color" ? "text" : "number",
        step: j.kind === "number" ? j.name === "degrees" ? "1" : "0.05" : void 0,
        disabled: n,
        onMount: (R) => {
          R.dataset.field = j.name;
        },
        onCommit: (R) => {
          const M = j.kind === "color" ? R.trim() : Number(R);
          typeof M == "number" && !Number.isFinite(M) || M !== j.value && s(o.map((D, b) => b === d ? { ...D, [j.name]: M } : D));
        }
      })), C;
    };
    if (m.length === 1 && m[0])
      h.append(v(m[0]));
    else if (m.length > 1) {
      const j = document.createElement("span");
      j.className = "effect-fields";
      for (const C of m) {
        const k = document.createElement("label");
        k.className = "effect-field";
        const R = document.createElement("span");
        R.textContent = C.name, k.append(R, v(C)), j.append(k);
      }
      h.append(j);
    }
    const w = (j) => {
      const C = [...o], k = C[d], R = C[j];
      !k || !R || (C[d] = R, C[j] = k, s(C));
    }, x = (j, C, k, R, M) => {
      const D = document.createElement("span");
      return D.style.display = "contents", Se.push(rt(D, {
        id: `effect-action-${t.id}-${d}-${j}`,
        className: j,
        label: C,
        title: C,
        icon: k,
        disabled: R,
        onClick: M
      })), D;
    };
    h.append(
      x("small effect-up", y("effects.moveUp", { effect: p.type }), "ph-arrow-up", n || d === 0, () => w(d - 1)),
      x("small effect-down", y("effects.moveDown", { effect: p.type }), "ph-arrow-down", n || d === o.length - 1, () => w(d + 1)),
      x("small effect-remove", y("effects.remove"), "ph-trash", n, () => s(o.filter((j, C) => C !== d)))
    ), r.append(h);
  }
  const a = document.createElement("div");
  a.className = "effect-add-row";
  let i = Gc[0] ?? "brightness";
  const c = document.createElement("span");
  Se.push(ct(c, {
    id: `effect-chooser-${t.id}`,
    label: () => y("effects.choose"),
    value: i,
    className: "effect-chooser",
    disabled: n,
    options: Gc.map((d) => ({ value: d, label: () => wi(d) })),
    onCommit: (d) => {
      i = d;
    }
  }));
  const u = document.createElement("span");
  u.style.display = "contents", Se.push(rt(u, {
    id: `effect-add-${t.id}`,
    className: "effect-add",
    icon: "ph-plus",
    label: () => y("effects.add"),
    disabled: n,
    onClick: () => {
      const d = P.advancedInspector.querySelector(".effect-chooser");
      d && (i = d.value), s([...o, Hg(i)]);
    }
  })), a.append(c, u), r.append(a);
}
function Ij(e, t, n) {
  const o = Wr(e, "Presets");
  if (S.presets.length === 0) {
    const a = document.createElement("p");
    a.className = "hint", a.dataset.i18n = "presets.none", a.textContent = y("presets.none"), o.append(a);
  }
  for (const a of S.presets) {
    const i = document.createElement("div");
    i.className = "preset-row";
    const c = document.createElement("span");
    c.className = "effect-name", c.textContent = a.name, a.description && (c.title = a.description), i.append(c);
    const u = document.createElement("span");
    u.style.display = "contents", Se.push(rt(u, {
      id: `preset-apply-${++Tn}`,
      label: () => y("common.apply"),
      className: "small",
      disabled: n,
      onClick: () => {
        ue(`apply ${a.name}`, {
          op: "applyPreset",
          id: t.id,
          preset: a.name
        });
      }
    })), i.append(u);
    const d = document.createElement("span");
    d.style.display = "contents", Se.push(rt(d, {
      id: `preset-remove-${++Tn}`,
      label: () => y("common.delete"),
      className: "small",
      onClick: () => {
        ue(`delete ${a.name}`, {
          op: "deletePreset",
          name: a.name
        });
      }
    })), i.append(d), o.append(i);
  }
  const r = document.createElement("div");
  r.className = "inspector-add-row";
  const s = document.createElement("span");
  s.style.display = "contents", Se.push(rt(s, {
    id: `preset-save-${++Tn}`,
    label: () => y("presets.saveStyle"),
    onClick: () => {
      as("presets.saveTitle", "presets.name", "presets.saveButton", (a) => {
        ue(`define ${a}`, {
          op: "definePreset",
          preset: { name: a, properties: Wg(t) }
        });
      });
    }
  })), r.append(s), o.append(r);
}
function Lj(e, t) {
  const n = Wr(e, "Slots");
  for (const i of S.slots) {
    const c = document.createElement("div");
    c.className = "slot-row";
    const u = document.createElement("span");
    u.className = "effect-name", u.textContent = `${i.name}${i.required ? " *" : ""}`, u.title = i.description ?? `${i.kind ?? "text"} → ${i.layer}`, i.layer === t.id && u.classList.add("slot-on-this-layer"), c.append(u);
    const d = document.createElement("span");
    d.style.display = "contents", Se.push(rt(d, {
      id: `slot-edit-${++Tn}`,
      label: () => y("common.edit"),
      className: "small slot-edit",
      title: () => y("slots.editHint", { name: i.name }),
      onMount(h) {
        h.dataset.slot = i.name, h.dataset.slotName = i.name;
      },
      onClick: () => Dj(c, i)
    })), c.append(d);
    const p = document.createElement("span");
    p.style.display = "contents", Se.push(rt(p, {
      id: `slot-remove-${++Tn}`,
      label: () => y("common.remove"),
      className: "small",
      onClick: () => {
        ue(`remove slot ${i.name}`, {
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
  s.style.display = "contents", Se.push(ct(s, {
    id: `slot-kind-${++Tn}`,
    label: () => y("slots.kind"),
    value: r,
    className: "slot-kind-select",
    options: ["text", "image", "color"].map((i) => ({ value: i, label: i })),
    onCommit: (i) => {
      r = i;
    }
  }));
  const a = document.createElement("span");
  a.style.display = "contents", Se.push(rt(a, {
    id: `slot-offer-${++Tn}`,
    label: () => y("slots.offer"),
    onClick: () => {
      as("slots.createTitle", "slots.name", "slots.createButton", (i) => {
        ue(`offer ${i}`, {
          op: "defineSlot",
          slot: { name: i, layer: t.id, kind: r }
        });
      });
    }
  })), o.append(s, a), n.append(o);
}
function Dj(e, t) {
  e.replaceChildren();
  const n = document.createElement("span"), o = document.createElement("span"), r = document.createElement("span"), s = document.createElement("span"), a = document.createElement("span");
  for (const u of [n, o, r, s, a]) u.style.display = "contents";
  e.append(n, o, r, s, a);
  const i = ++Tn;
  Se.push(ct(n, {
    id: `slot-edit-name-${i}`,
    label: () => y("slots.name"),
    value: t.name,
    className: "slot-edit-name",
    onCommit: () => {
    }
  })), Se.push(ct(o, {
    id: `slot-edit-kind-${i}`,
    label: () => y("slots.kind"),
    value: t.kind ?? "text",
    className: "slot-edit-kind",
    options: ["text", "image", "color"].map((u) => ({ value: u, label: u })),
    onCommit: () => {
    }
  })), Se.push(ct(r, {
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
      pt();
      return;
    }
    const d = e.querySelector(".slot-edit-name")?.value.trim() ?? "";
    d && ue(`update slot ${t.name}`, {
      op: "updateSlot",
      name: t.name,
      slot: {
        name: d,
        layer: e.querySelector(".slot-edit-layer")?.value.trim() || t.layer,
        kind: e.querySelector(".slot-edit-kind")?.value ?? t.kind ?? "text",
        description: t.description,
        required: t.required ?? !1
      }
    });
  };
  Se.push(rt(s, {
    id: `slot-edit-save-${i}`,
    label: () => y("common.save"),
    className: "small slot-edit-save",
    onClick: () => c(!0)
  })), Se.push(rt(a, {
    id: `slot-edit-cancel-${i}`,
    label: () => y("common.cancel"),
    className: "small",
    onClick: () => c(!1)
  })), e.addEventListener("keydown", (u) => {
    u.key === "Enter" && (u.preventDefault(), c(!0)), u.key === "Escape" && (u.preventDefault(), u.stopPropagation(), c(!1));
  }), e.querySelector(".slot-edit-name")?.focus();
}
let il = 0;
async function Oj() {
  if (!S.project) return;
  const e = ++il, t = await Mg(S.project);
  e === il && (rs = { entries: t.entries, position: t.position, head: t.head }, It(), P.undo.disabled = t.position === 0, P.redo.disabled = t.position >= t.head);
}
function Ld(e, t, n) {
  const o = t - e.transform.x, r = n - e.transform.y;
  return o === 0 && r === 0 ? null : { op: "move", id: e.id, dx: o, dy: r };
}
function Dd(e, t, n) {
  return t === e.transform.width && n === e.transform.height ? null : { op: "resize", id: e.id, width: t, height: n };
}
function $j(e) {
  if (!("id" in e) || e.op !== "update") return null;
  const t = e.id;
  if (typeof t != "string") return null;
  const n = Object.keys(e).filter((o) => o !== "op" && o !== "id" && o !== "expectedVersion").sort();
  return n.length > 0 ? `update:${t}:${n.join(",")}` : null;
}
function jm(e) {
  if (!S.document) return !1;
  let t = !1;
  for (const n of e)
    if (n.op === "move" || n.op === "resize" || n.op === "rotate") {
      const o = He(De(S.document)).find(({ layer: r }) => r.id === n.id)?.layer;
      if (!o) continue;
      n.op === "move" ? (o.transform.x += n.dx, o.transform.y += n.dy) : n.op === "resize" ? (o.transform.width = n.width, o.transform.height = n.height) : o.transform.rotation = n.degrees, t = !0;
    }
  return t && (ht(), ml() && Dc(Bt())), t;
}
function km() {
  const e = S.project, t = S.document ? structuredClone(S.document) : null;
  return () => {
    if (!t || S.project !== e) return;
    const n = S.document;
    if (n && Le(n) === Le(t)) {
      Mt(), S.document = t, It(), ht(), pt();
      return;
    }
    Re("reload", Ve);
  };
}
function Od(e, t, n) {
  return { project: e, document: t.id, layer: n.id, version: Le(t), text: n.text, runs: n.runs ?? [] };
}
async function _j(e) {
  const t = _C(e);
  if (!t) return { status: "applied" };
  let n = !1;
  const o = await bn.outcome("apply runs", async () => {
    const r = e.capture;
    if (S.project !== r.project || S.document?.id !== r.document || S.selection.length !== 1 || S.selection[0] !== r.layer) throw new Error(y("runs.notSent"));
    const s = He(De(S.document)).find((c) => c.layer.id === r.layer)?.layer;
    if (!s || Jo(s)) throw new Error(y("runs.notSent"));
    const a = await Bn(r.project, t, r.version);
    n = !0;
    const i = a.document ?? await or(r.project);
    if (S.project !== r.project || S.document?.id !== r.document) throw new Error(y("runs.notSent"));
    Qi.delete(wc(r)), yo(i), ye(y("status.editDone", { version: a.version }));
  });
  return o.status === "applied" ? { status: "applied" } : (rn("apply runs", o.error), { status: n ? "committed" : o.error instanceof yt ? "refused" : "unknown", error: n ? y("runs.committed") : o.error instanceof yt ? $a(o.error) : `${y("runs.failed")} ${String(o.error)}` });
}
async function ue(e, t, n) {
  if (!S.project || !S.document) return;
  const o = S.project, r = km();
  let s = !1;
  jm([t]), await bn.enqueue({
    label: e,
    coalesceKey: $j(t),
    run: async () => {
      if (S.project !== o || !S.document) {
        ye(y("status.editNotSent"), "error");
        return;
      }
      const a = await Bn(
        o,
        t,
        Le(S.document)
      );
      s = !0, ye(y("status.editDone", { version: a.version })), a.created?.length && (S.selection = a.created), a.document ? yo(a.document) : await Ve();
    },
    onError: (a) => {
      s || r(), n && n(a), rn(e, a);
    },
    onSuperseded: r
  });
}
async function zj(e, t) {
  await Ct(e, t);
}
async function Ct(e, t, n) {
  if (!S.project || !S.document || t.length === 0) return;
  const o = S.project, r = km();
  let s = !1;
  jm(t), await bn.enqueue({
    label: e,
    coalesceKey: null,
    run: async () => {
      if (S.project !== o || !S.document || n && !ls(n)) {
        r(), Mt(), ye(y("status.editNotSent"), "error");
        return;
      }
      const a = await Dg(
        o,
        e,
        t,
        n?.version ?? Le(S.document)
      );
      s = !0, a.created?.length && (S.selection = a.created), ye(y("status.editDone", { version: a.version })), a.document ? yo(a.document) : await Ve();
    },
    onError: (a) => {
      s || r(), rn(e, a);
    }
  });
}
function xi(e, t, n, o, r) {
  if (e.preventDefault(), !S.document || P.canvas.getBoundingClientRect().width === 0 || S.drag && S.drag.pointerId !== e.pointerId || o === "resize" && !nl()) return;
  Ke();
  const s = P.canvas;
  if (S.drag = {
    ids: t.map(({ layer: a }) => a.id),
    mode: o,
    handle: r,
    startX: e.clientX,
    startY: e.clientY,
    pointerId: e.pointerId,
    capture: s,
    project: S.project,
    version: Le(S.document),
    generation: ++kc,
    shift: e.shiftKey,
    alt: e.altKey,
    epoch: 0,
    bounds: n,
    origins: t.map(({ layer: a, x: i, y: c, width: u, height: d }) => ({
      id: a.id,
      x: a.transform.x,
      y: a.transform.y,
      absoluteX: i,
      absoluteY: c,
      width: u,
      height: d,
      rotation: a.transform.rotation ?? 0,
      layer: structuredClone(a)
    })),
    preserveSelectionScale: o === "resize" && t.length === 1 && t[0]?.layer.type === "text"
  }, !Fj(S.drag)) {
    Vt !== null && Mt(), $d(S.drag);
    const a = St;
    !S.drag.previewActive && a && a.pending.then(() => {
      S.drag && St === a && $d(S.drag);
    });
  }
  try {
    s.setPointerCapture?.(e.pointerId);
  } catch {
    e.isTrusted && Ke();
  }
}
function Fj(e) {
  return e.mode !== "move" || !S.document || zr === null || Vt !== Le(S.document) ? !1 : (e.adoptedDelta = zr, e.previewActive = !0, Ac(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0), !0);
}
function Mc(e) {
  return !S.project || !S.document ? null : `${S.project}:${fo}:${[...e].sort().join(",")}`;
}
function Em() {
  const e = St;
  if (St = null, !!e) {
    e.baseUrl && !eo.includes(e.baseUrl) && URL.revokeObjectURL(e.baseUrl), e.selectionUrl && !eo.includes(e.selectionUrl) && URL.revokeObjectURL(e.selectionUrl);
    for (const t of e.items ?? []) eo.includes(t.url) || URL.revokeObjectURL(t.url);
  }
}
async function Rm(e) {
  const t = Mc(e);
  if (!t || !S.project || !S.document) return;
  if (St?.key === t) return St.pending;
  Em();
  const n = S.project, o = Le(S.document), r = pr(), s = {
    key: t,
    pending: Promise.resolve()
  };
  return St = s, s.pending = Promise.all([
    ro(so(n, o, r, { exclude: e, encode: "fast" })),
    ro(so(n, o, r, { only: e, encode: "fast" }))
  ]).then(([a, i]) => {
    if (St !== s) {
      URL.revokeObjectURL(a), URL.revokeObjectURL(i);
      return;
    }
    s.baseUrl = a, s.selectionUrl = i;
  }).catch(() => {
    St === s && (St = null);
  }), s.pending;
}
function $d(e) {
  if (e.mode === "resize") {
    Zs(e);
    return;
  }
  const t = St;
  if (e.previewActive || t?.key !== Mc(e.ids) || !t.baseUrl || !t.selectionUrl) return;
  const n = document.createElement("img");
  n.id = "drag-preview-base", n.className = "drag-preview-image", n.alt = "", n.src = t.baseUrl;
  const o = document.createElement("img");
  o.id = "drag-preview-selection", o.className = "drag-preview-image drag-preview-selection", o.alt = "", o.src = t.selectionUrl, P.overlay.before(n, o), P.canvasImage.classList.add("drag-preview-hidden"), eo = [t.baseUrl, t.selectionUrl], e.previewActive = !0, Ac(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0);
}
function Mt() {
  document.getElementById("drag-preview-base")?.remove(), document.getElementById("drag-preview-selection")?.remove(), document.querySelectorAll("[data-resize-preview-item]").forEach((e) => e.remove()), P.canvasImage.classList.remove("drag-preview-hidden");
  for (const e of eo) URL.revokeObjectURL(e);
  eo = [], Vt = null, zr = null, Em();
}
function Gs(e) {
  return e.handle?.length === 2 && e.origins.length === 1 && e.origins[0]?.layer.type === "image" ? !e.shift : e.shift;
}
function ls(e) {
  if (e.cancelled || e.generation !== kc || S.project !== e.project || !S.document || Le(S.document) !== e.version) return !1;
  const t = He(De(S.document));
  return e.ids.every((n) => {
    const o = t.find((r) => r.layer.id === n);
    return o && st(o.layer) && Tc(t, o.parent) !== null;
  });
}
function ll(e) {
  e.capture.hasPointerCapture?.(e.pointerId) && e.capture.releasePointerCapture(e.pointerId);
}
function Ke() {
  const e = S.drag?.mode === "resize" ? S.drag : ln;
  e && (e.cancelled = !0, kc += 1, S.drag === e && (S.drag = null), ln = null, ll(e), Mt(), delete P.canvas.dataset.resizePreview, ht());
}
function Pm(e, t, n) {
  const o = cS(
    e.bounds,
    e.origins.length === 1 ? e.origins[0].rotation : 0,
    e.handle ?? "se",
    t,
    n,
    { ratio: Gs(e), centre: e.alt },
    e.origins
  ), r = e.measurement;
  return o && r?.height !== void 0 && r.width === o.width && r.epoch === e.epoch && !Gs(e) && (o.y += (o.height - r.height) / 2, o.height = r.height), o && Object.values(o).every(Number.isFinite) ? o : null;
}
function Nm(e, t) {
  return e.origins.map((n) => ({ origin: n, next: e.origins.length === 1 ? t : Yh(
    { x: n.absoluteX, y: n.absoluteY, width: n.width, height: n.height },
    e.bounds,
    t,
    !0
  ) }));
}
function Bj(e, t) {
  const n = e.origins[0];
  if (e.origins.length !== 1 || n?.layer.type !== "text" || Gs(e) || e.handle !== "e" && e.handle !== "w" || t.width === e.bounds.width || e.measurement?.width === t.width && e.measurement.epoch === e.epoch) return;
  const o = { width: t.width, epoch: e.epoch, pending: Promise.resolve(), height: void 0 };
  e.measurement = o, o.pending = Qd(e.project, n.id, t.width).then((r) => {
    if (!ls(e) || e.measurement !== o || e.epoch !== o.epoch || Gs(e)) return;
    const s = Math.max(1, Math.ceil(r.height));
    Number.isFinite(s) && (o.height = s, S.drag === e && Ba(e));
  }).catch(() => {
  });
}
function Cr(e) {
  (e.previewActive || Vt !== null || document.querySelector(".drag-preview-image")) && Mt(), e.previewActive = !1, P.canvas.dataset.resizePreview = "handles-only";
}
function Zs(e) {
  if (!S.document || e.cancelled || !ls(e)) return;
  const t = e.next, n = uS(S.document, e.ids), o = t ? Nm(e, t) : [], r = o.some(({ origin: u, next: d }) => [
    { x: u.absoluteX, y: u.absoluteY, width: u.width, height: u.height },
    d
  ].some((p) => {
    const h = Us({ ...p, rotation: u.rotation });
    return h.x < 0 || h.y < 0 || h.x + h.width > S.document.canvas.width || h.y + h.height > S.document.canvas.height;
  })), s = P.canvasImage.getBoundingClientRect(), a = s.width === S.document.canvas.width && s.height === S.document.canvas.height;
  if (!t || !n || r || !a) {
    Cr(e);
    return;
  }
  const i = St;
  if (!i || i.key !== Mc(e.ids) || !i.baseUrl) {
    Cr(e), Rm(e.ids).then(() => {
      S.drag === e && Zs(e);
    });
    return;
  }
  if (!i.items) {
    Cr(e), i.itemsPending ??= (async () => {
      const u = [];
      try {
        for (const d of n) u.push({ id: d.id, url: await ro(so(e.project, e.version, pr(), { only: [d.id], encode: "fast" })) });
        if (St !== i) {
          for (const d of u) URL.revokeObjectURL(d.url);
          return;
        }
        i.items = u, S.drag === e && Zs(e);
      } catch {
        for (const d of u) URL.revokeObjectURL(d.url);
      }
    })();
    return;
  }
  const c = i.items.map((u) => {
    const d = o.find(({ origin: p }) => p.id === u.id);
    return dS(
      d.origin.layer,
      { x: d.origin.absoluteX, y: d.origin.absoluteY, width: d.origin.width, height: d.origin.height },
      d.next
    );
  });
  if (c.some((u) => !u)) {
    Cr(e);
    return;
  }
  if (!e.previewActive) {
    const u = document.createElement("img");
    u.id = "drag-preview-base", u.className = "drag-preview-image", u.alt = "", u.src = i.baseUrl, u.style.objectFit = "contain", P.overlay.before(u);
    for (const d of i.items) {
      const p = document.createElement("img");
      p.className = "drag-preview-image drag-preview-selection", p.dataset.resizePreviewItem = d.id, p.alt = "", p.src = d.url, p.style.objectFit = "contain", P.overlay.before(p);
    }
    P.canvasImage.classList.add("drag-preview-hidden"), eo = [i.baseUrl, ...i.items.map((d) => d.url)], e.previewActive = !0;
  }
  for (let u = 0; u < i.items.length; u += 1) {
    const d = document.querySelector(`[data-resize-preview-item="${CSS.escape(i.items[u].id)}"]`), p = c[u];
    d.style.transformOrigin = "0 0", d.style.transform = `matrix(${p[0]},${p[1]},${p[2]},${p[3]},${p[4] * s.width / S.document.canvas.width},${p[5] * s.height / S.document.canvas.height})`;
  }
  P.canvas.dataset.resizePreview = "items";
}
function Ba(e) {
  if (!ls(e)) {
    Ke();
    return;
  }
  const t = Pm(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0);
  if (e.invalid = t === null, e.next = t ?? void 0, !t) {
    Cr(e);
    return;
  }
  Bj(e, t);
  const n = P.overlay.querySelector(".handle-box");
  n && S.document && (n.style.left = `${t.x / S.document.canvas.width * 100}%`, n.style.top = `${t.y / S.document.canvas.height * 100}%`, n.style.width = `${t.width / S.document.canvas.width * 100}%`, n.style.height = `${t.height / S.document.canvas.height * 100}%`), Zs(e);
}
function Ac(e, t, n) {
  if (e.mode === "resize") {
    Ba(e);
    return;
  }
  if (!S.document || !e.previewActive) return;
  const o = document.getElementById("drag-preview-selection");
  if (!o) return;
  const r = S.document.canvas;
  if (o.style.transformOrigin = "0 0", e.mode === "move")
    o.style.transform = `translate(${((e.adoptedDelta?.x ?? 0) + t) / r.width * 100}%, ${((e.adoptedDelta?.y ?? 0) + n) / r.height * 100}%)`;
  else {
    const s = P.canvas.getBoundingClientRect(), a = s.left + (e.bounds.x + e.bounds.width / 2) / r.width * s.width, i = s.top + (e.bounds.y + e.bounds.height / 2) / r.height * s.height, c = Math.atan2(e.startY - i, e.startX - a), u = Math.atan2(e.startY + n / cn() - i, e.startX + t / cn() - a);
    o.style.transformOrigin = `${(e.bounds.x + e.bounds.width / 2) / r.width * 100}% ${(e.bounds.y + e.bounds.height / 2) / r.height * 100}%`, o.style.transform = `rotate(${(u - c) * 180 / Math.PI}deg)`;
  }
}
function cn() {
  const e = P.canvas.getBoundingClientRect();
  return S.document && e.width !== 0 ? S.document.canvas.width / e.width : 1;
}
function Tm(e) {
  const t = S.drag;
  if (t?.mode !== "resize") return !1;
  if (e.key === "Escape")
    return e.preventDefault(), Ke(), !0;
  if (e.key !== "Shift" && e.key !== "Alt") return !1;
  const n = e.key === "Shift" ? e.type === "keydown" : e.shiftKey, o = e.key === "Alt" ? e.type === "keydown" : e.altKey;
  return (n !== t.shift || o !== t.alt) && (t.shift = n, t.alt = o, t.epoch += 1, t.measurement = void 0, Ba(t)), !0;
}
window.addEventListener("pointermove", (e) => {
  const t = S.drag;
  if (!t || !S.document || e.pointerId !== t.pointerId) return;
  let n = (e.clientX - t.startX) * cn(), o = (e.clientY - t.startY) * cn();
  P.overlay.querySelectorAll(".smart-guide").forEach((s) => s.remove()), t.mode === "move" && ({ dx: n, dy: o } = Vj(n, o, t.bounds, t.ids, cn())), t.mode === "resize" && (t.shift !== e.shiftKey || t.alt !== e.altKey) && (t.shift = e.shiftKey, t.alt = e.altKey, t.epoch += 1, t.measurement = void 0), t.lastDelta = { x: n, y: o }, Ac(t, n, o);
  const r = P.overlay.querySelector(".handle-box");
  if (r) {
    if (t.mode === "move")
      r.style.left = `${(t.bounds.x + n) / S.document.canvas.width * 100}%`, r.style.top = `${(t.bounds.y + o) / S.document.canvas.height * 100}%`;
    else if (t.mode === "rotate") {
      const s = P.canvas.getBoundingClientRect(), a = s.left + (t.bounds.x + t.bounds.width / 2) / S.document.canvas.width * s.width, i = s.top + (t.bounds.y + t.bounds.height / 2) / S.document.canvas.height * s.height, c = (Math.atan2(e.clientY - i, e.clientX - a) - Math.atan2(t.startY - i, t.startX - a)) * 180 / Math.PI;
      r.style.transform = `rotate(${(t.origins.length === 1 ? t.origins[0].rotation : 0) + c}deg)`;
    }
  }
});
window.addEventListener("pointerup", async (e) => {
  const t = S.drag;
  if (!t || e.pointerId !== t.pointerId) return;
  if (t.mode === "resize") {
    if ((t.shift !== e.shiftKey || t.alt !== e.altKey) && (t.shift = e.shiftKey, t.alt = e.altKey, t.epoch += 1, t.measurement = void 0), t.lastDelta = { x: (e.clientX - t.startX) * cn(), y: (e.clientY - t.startY) * cn() }, Ba(t), S.drag = null, ln = t, ll(t), await t.measurement?.pending, !ls(t) || t.invalid) {
      ln === t && Ke();
      return;
    }
    const r = Pm(t, t.lastDelta.x, t.lastDelta.y);
    if (!r) {
      Ke();
      return;
    }
    if (r.x === t.bounds.x && r.y === t.bounds.y && r.width === t.bounds.width && r.height === t.bounds.height) {
      ln = null, Mt(), ht();
      return;
    }
    const s = [];
    for (const { origin: a, next: i } of Nm(t, r)) {
      const c = i.x - a.absoluteX, u = i.y - a.absoluteY;
      (c !== 0 || u !== 0) && s.push({ op: "move", id: a.id, dx: c, dy: u }), (i.width !== a.width || i.height !== a.height) && s.push({ op: "resize", id: a.id, width: i.width, height: i.height });
    }
    if (ln = null, !s.length) {
      Mt(), ht();
      return;
    }
    Vt = t.previewActive ? t.version + 1 : null, zr = null, await Ct("resize selection", s, t), delete P.canvas.dataset.resizePreview;
    return;
  }
  S.drag = null, ll(t);
  const n = Math.round(t.lastDelta?.x ?? (e.clientX - t.startX) * cn()), o = Math.round(t.lastDelta?.y ?? (e.clientY - t.startY) * cn());
  if (n === 0 && o === 0) {
    Vt === null && Mt();
    return;
  }
  if (Vt = Le(S.document) + 1, zr = t.mode === "move" ? { x: (t.adoptedDelta?.x ?? 0) + n, y: (t.adoptedDelta?.y ?? 0) + o } : null, t.mode === "move")
    Ct("move selection", t.ids.map((r) => ({ op: "move", id: r, dx: n, dy: o })));
  else {
    const r = P.canvas.getBoundingClientRect(), s = r.left + (t.bounds.x + t.bounds.width / 2) / S.document.canvas.width * r.width, a = r.top + (t.bounds.y + t.bounds.height / 2) / S.document.canvas.height * r.height, i = (Math.atan2(e.clientY - a, e.clientX - s) - Math.atan2(t.startY - a, t.startX - s)) * 180 / Math.PI;
    Ct("rotate selection", t.origins.map((c) => ({ op: "rotate", id: c.id, degrees: Math.round((c.rotation + i) * 10) / 10 })));
  }
});
window.addEventListener("pointercancel", (e) => {
  S.drag?.pointerId === e.pointerId && Ke();
});
window.addEventListener("lostpointercapture", (e) => {
  S.drag?.pointerId === e.pointerId && Ke();
}, !0);
window.addEventListener("blur", Ke);
function Vj(e, t, n, o, r) {
  if (!S.document) return { dx: e, dy: t };
  const s = 6 * r, a = He(De(S.document));
  let i = n;
  if (o.length === 1) {
    const b = a.find(({ layer: $ }) => $.id === o[0]), T = b ? Hr(a, b.parent) : null;
    b && T && (i = Us({
      x: b.layer.transform.x + T.x,
      y: b.layer.transform.y + T.y,
      width: b.layer.transform.width,
      height: b.layer.transform.height,
      rotation: b.layer.transform.rotation ?? 0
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
  ], d = [0, S.document.canvas.width / 2, S.document.canvas.width], p = [0, S.document.canvas.height / 2, S.document.canvas.height], h = [];
  for (const { layer: b, parent: T } of a) {
    if (o.includes(b.id)) continue;
    const $ = Hr(a, T);
    if (!$) continue;
    const F = Us({
      x: b.transform.x + $.x,
      y: b.transform.y + $.y,
      width: b.transform.width,
      height: b.transform.height,
      rotation: b.transform.rotation ?? 0
    });
    h.push({
      left: F.x,
      right: F.x + F.width,
      top: F.y,
      bottom: F.y + F.height
    }), d.push(F.x, F.x + F.width / 2, F.x + F.width), p.push(F.y, F.y + F.height / 2, F.y + F.height);
  }
  const g = (b, T) => {
    let $ = null;
    for (const F of b) for (const B of T) {
      const z = B - F;
      Math.abs(z) <= s && (!$ || Math.abs(z) < Math.abs($.delta)) && ($ = { delta: z, target: B });
    }
    return $;
  }, m = g(c, d), v = g(u, p);
  m && (e += m.delta, Mo("vertical", m.target)), v && (t += v.delta, Mo("horizontal", v.target));
  const w = i.x + e, x = w + i.width, j = h.filter((b) => b.right <= w + s).sort((b, T) => T.right - b.right)[0], C = h.filter((b) => b.left >= x - s).sort((b, T) => b.left - T.left)[0];
  if (j && C) {
    const T = j.right + (C.left - j.right - i.width) / 2 - w;
    Math.abs(T) <= s && (e += T, Mo("vertical", j.right), Mo("vertical", C.left));
  }
  const k = i.y + t, R = k + i.height, M = h.filter((b) => b.bottom <= k + s).sort((b, T) => T.bottom - b.bottom)[0], D = h.filter((b) => b.top >= R - s).sort((b, T) => b.top - T.top)[0];
  if (M && D) {
    const T = M.bottom + (D.top - M.bottom - i.height) / 2 - k;
    Math.abs(T) <= s && (t += T, Mo("horizontal", M.bottom), Mo("horizontal", D.top));
  }
  return { dx: e, dy: t };
}
function Mo(e, t) {
  if (!S.document) return;
  const n = document.createElement("div");
  n.className = `smart-guide ${e}`, e === "vertical" ? n.style.left = `${t / S.document.canvas.width * 100}%` : n.style.top = `${t / S.document.canvas.height * 100}%`, P.overlay.append(n);
}
function cs() {
  if (!S.document) return [];
  const e = He(De(S.document));
  return e.flatMap(({ layer: t, parent: n }) => {
    if (!S.selection.includes(t.id)) return [];
    const o = Hr(e, n);
    return o ? [{
      layer: t,
      x: t.transform.x + o.x,
      y: t.transform.y + o.y,
      width: t.transform.width,
      height: t.transform.height
    }] : [];
  });
}
function Hj(e = cs()) {
  if (e.length === 0) return null;
  if (e.length === 1) {
    const t = e[0];
    return { x: t.x, y: t.y, width: t.width, height: t.height };
  }
  return vc(e.map((t) => ({
    x: t.x,
    y: t.y,
    width: t.width,
    height: t.height,
    rotation: t.layer.transform.rotation ?? 0
  })));
}
function Mm(e = cs()) {
  return e.length === 0 ? null : vc(e.map((t) => ({
    x: t.x,
    y: t.y,
    width: t.width,
    height: t.height,
    rotation: t.layer.transform.rotation ?? 0
  })));
}
function Am(e) {
  const t = e.getBoundingClientRect();
  return { left: t.left, top: t.top, width: t.width, height: t.height };
}
function Ur() {
  const e = P.stageViewport.getBoundingClientRect();
  return {
    left: e.left + P.stageViewport.clientLeft,
    top: e.top + P.stageViewport.clientTop,
    width: P.stageViewport.clientWidth,
    height: P.stageViewport.clientHeight
  };
}
function Wj() {
  const e = Ur();
  return { x: e.left + e.width / 2, y: e.top + e.height / 2 };
}
function Im() {
  if (!S.document) return;
  P.stageViewport.classList.add("has-canvas"), P.stageViewport.classList.toggle("at-fit", S.zoom === null), P.stage.classList.add("has-canvas");
  const e = Nc(), t = yc(S.document.canvas, S.zoom ?? is(e)), n = Gh(Ur(), e, mm, window.devicePixelRatio || 1);
  Rc = { insets: e, margins: n }, gm = t.scale, Br = { x: e.left + n.left, y: e.top + n.top }, P.canvas.style.width = `${t.width}px`, P.canvas.style.height = `${t.height}px`, P.canvas.style.margin = `${n.top}px ${n.right}px ${n.bottom}px ${n.left}px`, P.canvas.style.setProperty("--canvas-scale", String(t.scale)), P.stage.style.width = `${e.left + n.left + t.width + n.right + e.right}px`, P.stage.style.height = `${e.top + n.top + t.height + n.bottom + e.bottom}px`;
}
function Uj() {
  P.stageViewport.classList.remove("has-canvas", "at-fit"), P.stage.classList.remove("has-canvas"), P.stage.style.width = "", P.stage.style.height = "", P.canvas.style.margin = "";
}
let Si = null;
function qj() {
  const e = window.devicePixelRatio || 1;
  if (Si?.density !== e) {
    const t = document.createElement("div");
    t.className = "stage-scroll-probe", t.style.cssText = "position:absolute;top:0;left:0;width:100px;height:100px;overflow:scroll;visibility:hidden;contain:strict", document.body.append(t), Si = { density: e, x: t.offsetWidth - t.clientWidth, y: t.offsetHeight - t.clientHeight }, t.remove();
  }
  return Si;
}
function Kj() {
  if (!S.document) return { x: 0, y: 0 };
  const e = Nc(), t = yc(S.document.canvas, S.zoom ?? is(e));
  return {
    x: e.left + (P.stageViewport.clientWidth - e.left - e.right - t.width) / 2,
    y: e.top + (P.stageViewport.clientHeight - e.top - e.bottom - t.height) / 2
  };
}
function Lm(e) {
  const t = window.devicePixelRatio || 1, n = (o) => Math.round(o * t) / t;
  P.stageViewport.scrollLeft = n(Br.x - e.x), P.stageViewport.scrollTop = n(Br.y - e.y), $o = { left: P.stageViewport.scrollLeft, top: P.stageViewport.scrollTop };
}
function Ic() {
  if (!S.document || !$o) return !1;
  const e = P.stageViewport.scrollLeft, t = P.stageViewport.scrollTop;
  return Math.abs(e - $o.left) < 0.75 && Math.abs(t - $o.top) < 0.75 ? !1 : ($o = { left: e, top: t }, S.pan = { x: Br.x - e, y: Br.y - t }, !0);
}
function Lc(e) {
  const t = e === null ? y("canvas.zoomFit") : `${ke(Math.round(e * 100))}%`;
  P.zoomValue.textContent !== t && (P.zoomValue.textContent = t);
}
function qr() {
  S.document && (po(), Ic(), Im(), Lm(S.pan ?? Kj()), Lc(S.zoom), P.zoomValue.title = S.zoom === null ? y("canvas.zoomFitPercent", { percent: ke(Math.round(is() * 100)) }) : y("canvas.zoomResetFit"));
}
function Va() {
  !S.document || P.canvas.hidden || (S.zoom === null && (S.pan = null), qr(), zn());
}
function Dm() {
  hn !== 0 && window.cancelAnimationFrame(hn), hn = 0, Ht = null, P.canvas.style.transform = "", P.canvas.classList.remove("camera-moving"), window.clearTimeout(Vo), Vo = 0, _a.clearWaiting(), En.clearWaiting(), al = null, $o = null, Rc = null, Pt();
}
function zn() {
  window.clearTimeout(Vo), Vo = window.setTimeout(() => {
    Vo = 0, po(), Rj(), Pt();
  }, Cj), Pt();
}
function Ha() {
  if (!S.document || P.canvas.hidden) return null;
  const e = Ht;
  if (e) {
    if (e.stale) {
      const o = P.canvas.getBoundingClientRect();
      e.left = o.left - e.painted.x, e.top = o.top - e.painted.y, e.view = Ur(), e.stale = !1;
    }
    return e;
  }
  const t = Am(P.canvas);
  if (t.width <= 0 || t.height <= 0) return null;
  const n = za();
  return Ht = {
    left: t.left,
    top: t.top,
    width: t.width,
    height: t.height,
    view: Ur(),
    from: n,
    zoom: n,
    x: 0,
    y: 0,
    painted: { x: 0, y: 0 },
    zoomed: !1,
    stale: !1
  }, P.canvas.classList.add("camera-moving"), Ht;
}
function Om(e) {
  const t = Rc;
  if (!t || !S.document) return;
  const n = e.zoomed ? yc(S.document.canvas, e.zoom) : { width: e.width, height: e.height };
  let o = e.view, r = t.margins;
  if (e.zoomed && S.zoom === null) {
    const i = qj();
    o = { ...o, width: Math.max(1, o.width - i.x), height: Math.max(1, o.height - i.y) }, r = Gh(o, t.insets, mm, window.devicePixelRatio || 1);
  }
  const s = CS(o, n, t.insets, r), a = (i, c) => Math.min(c.max, Math.max(c.min, i));
  e.x = a(e.left + e.x, s.left) - e.left, e.y = a(e.top + e.y, s.top) - e.top;
}
function $m() {
  hn === 0 && (hn = window.requestAnimationFrame(() => {
    hn = 0, Yj();
  }));
}
function Yj() {
  const e = Ht;
  e && (P.canvas.style.transform = `translate3d(${e.x}px, ${e.y}px, 0) scale(${e.zoom / e.from})`, e.painted = { x: e.x, y: e.y }, e.zoomed && Lc(e.zoom));
}
function Xj(e, t, n) {
  const o = Ha();
  o && (_m(o, o.zoom * e, t, n), $m(), zn());
}
function _m(e, t, n, o) {
  const r = qi(t), s = r / e.zoom;
  s !== 1 && (e.x = n - e.left - (n - e.left - e.x) * s, e.y = o - e.top - (o - e.top - e.y) * s, e.zoom = r, e.zoomed = !0), Om(e);
}
function Gj(e, t) {
  const n = Ha();
  if (!n) {
    P.stageViewport.scrollLeft -= e, P.stageViewport.scrollTop -= t;
    return;
  }
  (e !== 0 || t !== 0) && wj(), n.x += e, n.y += t, Om(n), $m(), zn();
}
function po() {
  const e = Ht;
  e && (e.stale && Ha(), Ht = null, hn !== 0 && window.cancelAnimationFrame(hn), hn = 0, P.canvas.style.transform = "", P.canvas.classList.remove("camera-moving"), S.document && (e.zoomed && (S.zoom = e.zoom), S.pan = {
    x: e.left + e.x - e.view.left,
    y: e.top + e.y - e.view.top
  }, Im(), Lm(S.pan), Lc(S.zoom), P.zoomValue.title = S.zoom === null ? y("canvas.zoomFitPercent", { percent: ke(Math.round(is() * 100)) }) : y("canvas.zoomResetFit"), Pt()));
}
function us(e, t = Wj()) {
  if (!S.document) return;
  if (po(), e === null) {
    S.zoom = null, S.pan = null, qr(), zn();
    return;
  }
  const n = Ha();
  n ? (_m(n, e, t.x, t.y), n.zoomed = !0, n.zoom = qi(n.zoom), po()) : (S.zoom = qi(e), qr()), zn();
}
function Qo(e) {
  if (!S.document || !st(e)) return;
  P.overlay.querySelector(".inline-text-editor")?.remove();
  const t = He(De(S.document)), n = t.find(({ layer: i }) => i.id === e.id), o = Hr(t, n?.parent ?? null);
  if (!o) return;
  const r = document.createElement("textarea");
  r.className = "inline-text-editor", r.value = e.text, r.setAttribute("aria-label", y("canvas.editText")), r.dataset.i18nAttr = "aria-label:canvas.editText", r.style.left = `${(e.transform.x + o.x) / S.document.canvas.width * 100}%`, r.style.top = `${(e.transform.y + o.y) / S.document.canvas.height * 100}%`, r.style.width = `${e.transform.width / S.document.canvas.width * 100}%`, r.style.height = `${e.transform.height / S.document.canvas.height * 100}%`, r.style.transformOrigin = "center", r.style.transform = `rotate(${e.transform.rotation ?? 0}deg)`, r.style.fontFamily = e.fontFamily, r.style.fontSize = `max(12px, calc(${e.fontSize}px * var(--canvas-scale, 1)))`, r.style.lineHeight = String(e.lineHeight ?? 1.2), r.style.textAlign = e.align ?? "left", r.style.color = aj(e.color) ?? "#000000", P.overlay.append(r), S.editingText = { id: e.id, original: e.text }, r.focus(), r.select();
  let s = !1;
  const a = (i) => {
    if (s) return;
    s = !0;
    const c = r.value;
    r.remove(), S.editingText = null, i && c !== e.text ? ue("edit text", { op: "update", id: e.id, text: c }) : ht();
  };
  r.addEventListener("keydown", (i) => {
    i.key === "Escape" ? (i.preventDefault(), a(!1)) : i.key === "Enter" && (i.ctrlKey || i.metaKey) && (i.preventDefault(), a(!0));
  }), r.addEventListener("blur", () => a(!0));
}
function Dc(e) {
  bl(() => Zj(e));
}
function Zj(e) {
  for (const r of Ci) r();
  Ci = [];
  const t = cs(), n = Hj(t);
  if (!n || e.length === 0) return;
  const o = [
    ["X", n.x, "x"],
    ["Y", n.y, "y"],
    ["W", n.width, "width"],
    ["H", n.height, "height"],
    ["°", e.length === 1 ? e[0]?.transform.rotation ?? 0 : 0, "rotation"]
  ];
  for (const [r, s, a] of o) {
    const i = ct(P.positionFields, {
      id: `position-${a}`,
      label: r,
      type: "number",
      value: String(Math.round(s * 10) / 10),
      className: "position-field-input",
      disabled: e.some((c) => !st(c)) || a === "rotation" && e.length > 1,
      onCommit: async (c) => {
        const u = Number(c);
        if (Number.isFinite(u))
          if (a === "x" || a === "y") {
            const d = a === "x" ? u - n.x : 0, p = a === "y" ? u - n.y : 0;
            Ct("position selection", e.map((h) => ({ op: "move", id: h.id, dx: d, dy: p })));
          } else if (a === "rotation" && e[0])
            ue("rotate layer", { op: "rotate", id: e[0].id, degrees: u });
          else {
            if (a === "width" && e.length === 1 && e[0]?.type === "text" && S.project)
              try {
                const h = await Qd(S.project, e[0].id, u);
                Ct("resize text box", [{
                  op: "resize",
                  id: e[0].id,
                  width: Math.max(1, u),
                  height: Math.max(1, Math.ceil(h.height))
                }]);
                return;
              } catch {
              }
            const d = {
              ...n,
              width: a === "width" ? Math.max(1, u) : n.width,
              height: a === "height" ? Math.max(1, u) : n.height
            }, p = [];
            for (const h of t) {
              const g = t.length === 1 ? {
                x: h.x,
                y: h.y,
                width: a === "width" ? d.width : h.width,
                height: a === "height" ? d.height : h.height
              } : Yh(h, n, d), m = g.x - h.x, v = g.y - h.y;
              (m || v) && p.push({ op: "move", id: h.layer.id, dx: m, dy: v }), p.push({
                op: "resize",
                id: h.layer.id,
                width: g.width,
                height: g.height
              });
            }
            Ct("resize selection", p);
          }
      }
    });
    Ci.push(i);
  }
}
let Ci = [];
function ho(e) {
  const t = e ?? !ml();
  if (bg(t), !t) return;
  Dc(Bt());
  const o = P.inspector.querySelector(".position-button")?.getBoundingClientRect(), r = P.inspector.getBoundingClientRect().left + 8, s = P.structure.getBoundingClientRect().left, a = (o?.right ?? r + 320) - 320;
  P.positionPopover.style.left = `${Math.max(r, Math.min(s - 332, a))}px`, P.positionPopover.style.top = `${Math.min(window.innerHeight - 520, (o?.bottom ?? 100) + 8)}px`, P.positionPopover.querySelector("[data-canvas-anchor]")?.focus();
}
const zm = "assemblash-layer-clipboard-v1";
function Js() {
  if (!S.project || !S.document || S.selection.length === 0) return !1;
  const e = He(De(S.document)), t = new Set(S.selection), n = e.filter(({ layer: o, parent: r }) => t.has(o.id) && (!r || !t.has(r))).map(({ layer: o }) => structuredClone(o));
  return sessionStorage.setItem(zm, JSON.stringify({ project: S.project, layers: n })), ye(Rt("editor.copiedLayers", n.length)), n.length > 0;
}
function Fm() {
  if (!S.project) return null;
  try {
    const e = JSON.parse(sessionStorage.getItem(zm) ?? "null");
    return e?.project === S.project && Array.isArray(e.layers) ? e.layers : null;
  } catch {
    return null;
  }
}
function Bm() {
  const e = Fm();
  if (!e || !S.project) {
    ye(y("editor.nothingToPaste"), "error");
    return;
  }
  Ct("paste layers", [{
    op: "insertLayerTree",
    sourceProject: S.project,
    layers: e,
    position: { at: "root" },
    offsetX: 20,
    offsetY: 20
  }]);
}
function Kr(e = "delete selection") {
  const t = Bt();
  t.length === 0 || t.some((n) => !st(n)) || Ct(e, t.map((n) => ({ op: "delete", id: n.id })));
}
function xs(e) {
  if (!S.document || S.selection.length !== 1) return;
  const t = S.selection[0], n = He(De(S.document)), o = n.find(({ layer: u }) => u.id === t);
  if (!o || !st(o.layer)) return;
  const r = o.parent ? n.find(({ layer: u }) => u.id === o.parent)?.layer : null, s = r?.type === "group" ? r.children ?? [] : De(S.document), a = s.findIndex((u) => u.id === t);
  let i = a;
  if (e === "front" && (i = s.length - 1), e === "forward" && (i = Math.min(s.length - 1, a + 1)), e === "backward" && (i = Math.max(0, a - 1)), e === "back" && (i = 0), i === a) return;
  const c = o.parent ? { at: "in", parent: o.parent, index: i } : { at: "root", index: i };
  ue(`send ${e}`, { op: "reorder", id: t, to: c });
}
function Yr(e, t) {
  const n = Bt(), o = n.length > 0 && n.every(st), r = n.length === 1 ? n[0] : null, s = [], a = (c, u, d, p = !1) => {
    s.push({ kind: "item", key: c, icon: u, disabled: p, run: d });
  }, i = () => {
    s.push({ kind: "separator" });
  };
  r?.type === "text" && (a("context.editText", "ph-pencil-simple", () => Qo(r), !o), i()), a("context.cut", "ph-scissors", () => {
    Js() && Kr("cut layers");
  }, !o), a("context.copy", "ph-copy", () => {
    Js();
  }, n.length === 0), a("context.paste", "ph-clipboard-text", Bm, !Fm()), a("context.duplicate", "ph-copy-simple", () => {
    Ct("duplicate", n.map((c) => ({ op: "duplicate", id: c.id })));
  }, !o), a("context.delete", "ph-trash", Kr, !o), i(), a("context.bringFront", "ph-arrow-line-up", () => xs("front"), !r || !o), a("context.bringForward", "ph-arrow-up", () => xs("forward"), !r || !o), a("context.sendBackward", "ph-arrow-down", () => xs("backward"), !r || !o), a("context.sendBack", "ph-arrow-line-down", () => xs("back"), !r || !o), i(), a("context.group", "ph-stack", () => {
    ue("group", { op: "group", ids: n.map((c) => c.id) });
  }, n.length < 2 || !o), a("context.ungroup", "ph-stack-minus", () => {
    r && ue("ungroup", { op: "ungroup", id: r.id });
  }, r?.type !== "group" || !o), a(r?.locked ? "context.unlock" : "context.lock", r?.locked ? "ph-lock-open" : "ph-lock", () => {
    r && ue(r.locked ? "unlock layer" : "lock layer", { op: "setLocked", id: r.id, locked: !r.locked });
  }, !r || Jo(r, !0) !== null), a(r?.visible === !1 ? "context.show" : "context.hide", r?.visible === !1 ? "ph-eye" : "ph-eye-slash", () => {
    r && ue(r.visible === !1 ? "show layer" : "hide layer", { op: "setVisible", id: r.id, visible: r.visible === !1 });
  }, !r || !o), a("context.rename", "ph-pencil-simple", () => {
    if (!r) return;
    vr("layers");
    const c = P.layers.querySelector(`[data-id="${CSS.escape(r.id)}"]`);
    c && (c.focus(), c.dispatchEvent(new KeyboardEvent("keydown", { key: "F2", bubbles: !0 })));
  }, !r || !o), i(), a("context.alignLeft", "ph-align-left-simple", () => Ao("left"), !o), a("context.alignHorizontalCenters", "ph-align-center-horizontal", () => Ao("centerHorizontal"), !o), a("context.alignRight", "ph-align-right-simple", () => Ao("right"), !o), a("context.alignTop", "ph-align-top-simple", () => Ao("top"), !o), a("context.alignVerticalMiddles", "ph-align-center-vertical", () => Ao("centerVertical"), !o), a("context.alignBottom", "ph-align-bottom-simple", () => Ao("bottom"), !o), a("context.distributeHorizontally", "ph-columns", () => {
    ue("distribute horizontally", { op: "distribute", ids: n.map((c) => c.id), axis: "horizontal" });
  }, !o || n.length < 3), a("context.distributeVertically", "ph-rows", () => {
    ue("distribute vertically", { op: "distribute", ids: n.map((c) => c.id), axis: "vertical" });
  }, !o || n.length < 3), Zt.open(s, e, t);
}
function Ao(e) {
  if (!S.document) return;
  const t = Bt(), n = t.map((a) => a.id);
  if (t.length !== 1) {
    ue("align selection", { op: "align", ids: n, edge: e });
    return;
  }
  const o = Mm(cs());
  if (!o) return;
  let r = 0, s = 0;
  e === "left" && (r = -o.x), e === "centerHorizontal" && (r = S.document.canvas.width / 2 - (o.x + o.width / 2)), e === "right" && (r = S.document.canvas.width - (o.x + o.width)), e === "top" && (s = -o.y), e === "centerVertical" && (s = S.document.canvas.height / 2 - (o.y + o.height / 2)), e === "bottom" && (s = S.document.canvas.height - (o.y + o.height)), (r !== 0 || s !== 0) && ue("align layer to canvas", { op: "move", id: t[0].id, dx: r, dy: s });
}
function Vm(e) {
  Ke(), Re("open", () => Fc(e));
}
const Oc = /* @__PURE__ */ new Map();
function $c(e) {
  return e.record.state.document?.name ?? Oc.get(e.id) ?? e.id;
}
const Jj = cC({
  activate: (e) => {
    ge.active?.id !== e && (Ke(), Re("switch tab", () => Fc(e)));
  },
  close: (e) => {
    Ke(), Re("close tab", () => ek(e));
  },
  move: (e, t) => {
    ge.move(e, t) && (Dt(), mn());
  }
}, Z("project-tabs-root"));
function Dt() {
  Jj.setTabs(ge.all.map((e) => ({
    id: e.id,
    name: $c(e),
    active: e === ge.active,
    changed: e.changed,
    group: e.group,
    thumbnail: e.group ? e.record.thumbnail : null
  }))), P.home.setAttribute("aria-pressed", String(ge.active === null));
}
function _c(e) {
  e.record.thumbnail && URL.revokeObjectURL(e.record.thumbnail), e.record.thumbnail = null;
}
function zc(e) {
  e.group && Re("tab thumbnail", async () => {
    if (!(!e.group || !ge.all.includes(e)))
      try {
        const t = await ro(Gd(e.id));
        if (!e.group || !ge.all.includes(e)) {
          URL.revokeObjectURL(t);
          return;
        }
        _c(e), e.record.thumbnail = t, Dt();
      } catch (t) {
        console.error(`could not read the thumbnail of ${e.id}`, t);
      }
  });
}
async function Qj(e) {
  const n = (await Og(e)).pages.map((s) => s.project), o = tC(n, ge.all.map((s) => s.id));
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
    for (const s of o.toOpen) r.push([s, await or(s)]);
  } catch (s) {
    for (const [a] of r) await Jd(a).catch(() => !1);
    throw s;
  }
  ds();
  for (const [s, a] of r) {
    const { entry: i } = ge.open(s, () => Cc(s));
    i.record.state.document = a;
  }
  ge.arrange(o.order), ge.setGroup(e, o.pages), Dt(), mn(), await er(ge.find(o.pages[0]));
  for (const s of o.pages) {
    const a = ge.find(s);
    a && zc(a);
  }
  ye(y("pageSets.opened", { set: e, count: o.pages.length }));
}
function mn() {
  const e = ge.serialize();
  e.active === null && Nr !== null && ge.has(Nr) && (e.active = Nr), Ng(e).catch((t) => {
    console.error("could not save the open tabs", t);
  });
}
function ds() {
  const e = ge.active;
  if (!e) return;
  const t = e.record;
  Ke(), po(), Ic(), Dm(), t.layerQuery = Fr, t.historySnapshot = rs, t.activeDock = ss, t.addSection = P.addPanel.classList.contains("collapsed") ? null : Vc, t.templateDraft = Ft.draft(), S.drag = null, Zt.close(), ho(!1), Mt(), Hm(), rl++, sl++, il++, Cn.clear(), e.group && zc(e);
}
function Hm() {
  const e = P.canvasImage.src;
  P.canvasImage.removeAttribute("src"), delete P.canvasImage.dataset.previewName, e.startsWith("blob:") && URL.revokeObjectURL(e), Pc = null, to = null, Fa();
}
function oo(e) {
  ge.activate(e?.id ?? null), Nr = null;
  const t = e?.record;
  if (S = t?.state ?? Sc(null), Zd(S.project, S.document), Fr = t?.layerQuery ?? "", rs = t?.historySnapshot ?? null, ss = t?.activeDock ?? "layers", fr.setCurrentProject(e?.id ?? null), t && t.addSection !== void 0) {
    if (t.addSection === null) gr();
    else if (t.addSection !== Vc || P.addPanel.classList.contains("collapsed")) {
      const n = ul.find(([o]) => o === t.addSection);
      n && mr(n[0], n[2]);
    }
  }
  Dt();
}
async function Fc(e) {
  const t = ge.active;
  if (t && t.id === e) {
    S.selection = [], Mt(), await cl();
    return;
  }
  if (ds(), e === null) {
    oo(null), Wo(), mn();
    return;
  }
  const n = ge.find(e);
  if (n) {
    await er(n), mn();
    return;
  }
  const { entry: o } = ge.open(e, () => Cc(e));
  try {
    oo(o), await cl();
  } catch (r) {
    throw ge.close(o.id), oo(null), t && ge.has(t.id) ? await er(t).catch(() => Wo()) : Wo(), r;
  }
  Dt(), mn();
}
async function er(e) {
  oo(e);
  const t = e.record;
  if (!S.document) {
    await cl(t.templateDraft);
    return;
  }
  try {
    await Ve();
  } catch (n) {
    throw yo(S.document), n;
  }
  await Ft.projectChanged(t.templateDraft), Bc(), Dt(), ye(y("projects.opened", { name: $c(e) }));
}
async function ek(e) {
  const t = ge.find(e);
  if (!t) return;
  const n = $c(t), o = ge.active === t;
  o && ds();
  const { next: r } = ge.close(e);
  _c(t), Dt(), mn(), o && await kj(), await Jd(e), o && (r ? await er(r) : (oo(null), Wo())), ye(y("tabs.closed", { name: n }));
}
async function tk(e) {
  const t = ge.find(e);
  if (!t) return;
  const n = ge.active === t;
  n && ds();
  const { next: o } = ge.close(e);
  _c(t), n && (o ? await er(o) : (oo(null), Wo())), Dt(), mn();
}
async function nk(e) {
  let t;
  try {
    t = QS(await Xg());
  } catch (o) {
    console.error("could not read the open tabs", o);
    return;
  }
  for (const o of t.projects)
    if (!(!e.has(o) || ge.has(o)))
      try {
        const r = await or(o), { entry: s } = ge.open(o, () => Cc(o));
        s.record.state.document = r;
      } catch (r) {
        console.error(`could not restore the tab of ${o}`, r);
      }
  if (ge.size === 0) return;
  const n = ge.find(t.active) ?? ge.all[0];
  try {
    await er(n);
  } catch (o) {
    rn("open", o);
  }
  Dt(), mn();
}
function Bc() {
  P.renameProject.disabled = !S.project, P.duplicateProject.disabled = !S.project, P.deleteProject.disabled = !S.project, P.reload.disabled = !S.project;
}
async function cl(e = null) {
  try {
    await Ve();
  } catch (t) {
    const n = t instanceof yt ? t.details : null, o = n && typeof n.pid == "number" ? n.pid : null;
    if (!(t instanceof yt) || t.code !== "projectLocked" || o === null || !S.project)
      throw t;
    const r = Oc.get(S.project) ?? S.project;
    if (!window.confirm(y("projects.recoverLockConfirm", { pid: o, tab: r }))) throw t;
    await Rg(S.project, o), await Ve(), ye(y("projects.recovered"));
  }
  if (await Ft.projectChanged(e), Bc(), Dt(), ye(y("projects.opened", { name: S.document?.name ?? S.project ?? "" })), S.project)
    try {
      const t = await Pg(S.project);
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
P.reload.addEventListener("click", () => {
  Re("reload", async () => {
    await Ve(), ye(y("projects.refreshed"));
  });
});
P.newProject.addEventListener("click", () => {
  fr.setOpen(!1), mj.open();
});
let Nr = null;
async function ok() {
  const e = ge.active;
  e && (ds(), oo(null), Nr = e.id, Wo(), await Kc());
}
P.home.addEventListener("click", () => {
  ge.active && (Ke(), Re("home", ok));
});
P.emptyCreate.addEventListener("click", () => P.newProject.click());
P.agents.addEventListener("click", () => {
  um.open();
});
const ul = [
  ["add-text-section", "toolbar.textButton", P.addText],
  ["add-shape-section", "toolbar.elementsButton", P.addShape],
  ["add-upload-section", "toolbar.uploadsButton", P.addImage],
  ["add-template-section", "toolbar.templatesButton", P.templatesToggle],
  ["add-fonts-section", "toolbar.fontsButton", P.addFonts]
];
function Wm(e) {
  for (const t of [P.selectTool, P.addText, P.addShape, P.addImage, P.templatesToggle, P.addFonts]) {
    const n = t === e;
    t.classList.toggle("active", n), t.setAttribute("aria-pressed", String(n));
  }
}
let Vc = null;
function hr() {
  return window.matchMedia("(max-width: 900px)").matches;
}
function Hc() {
  return hr() ? P.structure.classList.contains("mobile-open") : !P.structure.classList.contains("dock-closed");
}
function bo(e) {
  hr() ? P.structure.classList.toggle("mobile-open", e) : P.structure.classList.toggle("dock-closed", !e), P.dockToggle.setAttribute("aria-expanded", String(Hc()));
}
function Tr() {
  return P.workspace.classList.contains("panels-hidden");
}
function Xr(e, t = !0) {
  if (e === Tr()) return;
  const n = document.activeElement, o = n instanceof HTMLElement && [P.addPanel, P.structure, P.inspector, P.selectTool.closest(".toolrail")].some((r) => r?.contains(n));
  P.workspace.classList.toggle("panels-hidden", e), wg(e), e && o && !P.canvas.hidden && P.canvas.focus(), t && ye(e ? y("panels.hiddenStatus", { keys: xg("panels.toggle") }) : y("panels.shownStatus"));
}
let Mr = null;
function mr(e = "add-text-section", t = P.addText) {
  Vc = e, e !== "add-fonts-section" && Zo.releaseSamples();
  const n = document.activeElement;
  n instanceof HTMLButtonElement && !P.addPanel.contains(n) ? Mr = n : (P.addPanel.classList.contains("collapsed") || !Mr) && (Mr = t), P.addPanel.classList.remove("collapsed"), hr() && bo(!1), Ft.setOpen(!1);
  const o = ul.find(([s]) => s === e)?.[1] ?? "toolbar.textButton";
  P.addPanelTitle.dataset.i18n = o, P.addPanelTitle.textContent = y(o);
  for (const [s] of ul) {
    const a = document.getElementById(s);
    a && (a.hidden = s !== e);
  }
  const r = e === "add-template-section";
  Ft.setOpen(r && Ft.isVisible()), P.openTemplates.hidden = r && Ft.isVisible(), P.addPanel.scrollTop = 0, Wm(t);
}
function gr() {
  Zo.releaseSamples(), P.addPanel.classList.add("collapsed"), Wm(P.selectTool);
}
function rk() {
  const e = Mr;
  gr(), Mr = null, e && e.isConnected && e.getClientRects().length > 0 ? e.focus() : P.canvas.hidden || P.canvas.focus();
}
P.addPanelClose.addEventListener("click", gr);
P.addText.addEventListener("click", () => mr("add-text-section", P.addText));
P.addShape.addEventListener("click", () => mr("add-shape-section", P.addShape));
P.addImage.addEventListener("click", () => mr("add-upload-section", P.addImage));
P.templatesToggle.addEventListener("click", () => mr("add-template-section", P.templatesToggle));
P.addFonts.addEventListener("click", () => {
  Re("fonts", () => Wa());
});
async function Wa(e = !1) {
  mr("add-fonts-section", P.addFonts), await Zo.reload(), e && Zo.focusInstall();
}
async function sk(e) {
  try {
    return ((await Wd()).packs.mono ?? []).find((n) => e.includes(n));
  } catch {
    return;
  }
}
async function ak(e) {
  const t = await Ug(), n = (e === "caption" ? await sk(t) : void 0) ?? t[0];
  if (!n) {
    ye(y("fonts.noneInstalled"), "error"), await Wa(!0);
    return;
  }
  if (!S.project || !S.document) return;
  const o = {
    plain: { text: "Add text", fontSize: 24, width: 460, height: 80 },
    heading: { text: "Add a heading", fontSize: 64, width: 600, height: 100 },
    subheading: { text: "Add a subheading", fontSize: 36, width: 520, height: 64 },
    body: { text: "Add body text", fontSize: 22, width: 460, height: 120 },
    caption: { text: "Add a caption", fontSize: 16, width: 360, height: 40 }
  }[e], r = {
    x: Math.round((S.document.canvas.width - o.width) / 2),
    y: Math.round((S.document.canvas.height - o.height) / 2),
    width: o.width,
    height: o.height
  }, a = (await Bn(
    S.project,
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
    Le(S.document)
  )).created?.[0];
  a && (S.selection = [a]);
  const i = { plain: "text.plain", heading: "text.heading", subheading: "text.subheading", body: "text.body", caption: "text.caption" }[e];
  ye(y("editor.addedText", { preset: y(i) })), await Ve();
  const c = Ec();
  c?.type === "text" && Qo(c);
}
async function ik(e) {
  if (!S.project || !S.document) return;
  const t = {
    rect: { width: 320, height: 240 },
    ellipse: { width: 320, height: 240 },
    line: { width: 400, height: 24 }
  }[e], n = {
    x: Math.round((S.document.canvas.width - t.width) / 2),
    y: Math.round((S.document.canvas.height - t.height) / 2),
    width: t.width,
    height: t.height
  }, o = e === "line" ? { stroke: { color: im, width: lm } } : { fill: jc }, r = e === "rect" ? { kind: "rect", cornerRadius: 0 } : { kind: e }, a = (await Bn(
    S.project,
    {
      op: "create",
      position: { at: "root" },
      transform: n,
      type: "shape",
      shape: r,
      ...o
    },
    Le(S.document)
  )).created?.[0];
  a && (S.selection = [a]);
  const i = { rect: "shapes.rectangle", ellipse: "shapes.ellipse", line: "shapes.line" }[e];
  ye(y("editor.addedShape", { kind: y(i) })), await Ve();
}
async function lk(e) {
  if (!S.project || !S.document) return;
  const t = 320, n = 240, o = {
    x: Math.round((S.document.canvas.width - t) / 2),
    y: Math.round((S.document.canvas.height - n) / 2),
    width: t,
    height: n
  }, s = (await Bn(
    S.project,
    {
      op: "create",
      position: { at: "root" },
      transform: o,
      type: "shape",
      shape: { kind: "path", d: e },
      fill: jc
    },
    Le(S.document)
  )).created?.[0];
  s && (S.selection = [s]), ye(y("editor.addedPath")), await Ve();
}
P.addPanel.addEventListener("click", (e) => {
  const t = e.target, o = t.closest("[data-text-preset]")?.dataset.textPreset;
  o && Re(`add ${o}`, () => ak(o));
  const r = t.closest("[data-shape]")?.dataset.shape;
  (r === "rect" || r === "ellipse" || r === "line") && Re(`add ${r}`, () => ik(r)), r === "path" && as("editor.addPathTitle", "editor.pathDataLabel", "editor.addPathButton", (s) => {
    Re("add path", () => lk(s));
  });
});
P.undo.addEventListener("click", () => {
  Re("undo", async () => {
    if (!S.project) return;
    const e = await $g(S.project);
    ye(y("status.undoDone", { version: e.version })), await Ve();
  });
});
P.redo.addEventListener("click", () => {
  Re("redo", async () => {
    if (!S.project) return;
    const e = await _g(S.project);
    ye(y("status.redoDone", { version: e.version })), await Ve();
  });
});
P.exportButton.addEventListener("click", () => hj.open());
zg((e) => dl(
  e,
  e.type === "image/svg+xml" || e.name.toLowerCase().endsWith(".svg") ? "svg" : "image"
));
pg(ck);
function ck(e) {
  Re("add asset", async () => {
    if (!S.project || !S.document) return;
    const { width: t, height: n } = Kh(e, S.document.canvas), o = {
      x: Math.round((S.document.canvas.width - t) / 2),
      y: Math.round((S.document.canvas.height - n) / 2),
      width: t,
      height: n
    }, r = e.mediaType === "image/svg+xml" ? { op: "create", position: { at: "root" }, transform: o, type: "svg", asset: e.id } : { op: "create", position: { at: "root" }, transform: o, type: "image", asset: e.id, fit: "contain" }, s = await Bn(S.project, r, Le(S.document));
    s.created?.length && (S.selection = s.created), ye(y("uploads.addedVersion", { name: Fg(e), version: s.version })), await Ve();
  });
}
function Um(e, t) {
  return new Promise((n, o) => {
    bn.enqueue({
      label: e,
      coalesceKey: null,
      run: async () => {
        try {
          await t(), n();
        } catch (r) {
          const s = r instanceof yt ? r.code === "malformedRequest" ? r.message : $a(r) : String(r);
          o(new Error(s));
        }
      },
      onError: (r) => o(r instanceof Error ? r : new Error(String(r)))
    });
  });
}
Z("open-generated").addEventListener("click", () => {
  if (!S.project) {
    ye(y("generated.needsProject"), "error");
    return;
  }
  cm.insert((e) => Um("insert generated layer", async () => {
    if (!S.project || !S.document) return;
    const t = await Jg(S.project, e, Le(S.document));
    S.selection = [t.layer], ye(y("generated.addedVersion", { version: t.version })), await Ve();
  }));
});
function dl(e, t, n) {
  e && Re(t === "svg" ? "add vector" : "add image", async () => {
    if (!(!S.project || !S.document)) {
      P.uploadFeedback.textContent = y("uploads.uploading", { name: e.name });
      try {
        const o = await pl(S.project, e), r = o.asset.mediaType === "image/svg+xml" || t === "svg", { width: s, height: a } = Kh(
          o.asset,
          S.document.canvas
        ), i = Math.round(n?.x ?? (S.document.canvas.width - s) / 2), c = Math.round(n?.y ?? (S.document.canvas.height - a) / 2), u = r ? {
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
        }, d = await Bn(
          S.project,
          u,
          o.version
        );
        d.created?.length && (S.selection = d.created), ye(y("uploads.addedVersion", { name: e.name, version: d.version })), P.uploadFeedback.textContent = y("uploads.added", { name: e.name }), await Ve();
      } catch (o) {
        throw P.uploadFeedback.textContent = y("uploads.failed", { name: e.name }), o;
      }
    }
  });
}
for (const e of ["dragenter", "dragover"])
  P.stageViewport.addEventListener(e, (t) => t.preventDefault());
P.stageViewport.addEventListener("drop", (e) => {
  e.preventDefault();
  const t = e.dataTransfer?.files[0];
  if (!t || !S.document) return;
  const n = P.canvas.getBoundingClientRect();
  if (e.clientX < n.left || e.clientX > n.right || e.clientY < n.top || e.clientY > n.bottom) {
    dl(t, t.type === "image/svg+xml" ? "svg" : "image");
    return;
  }
  const o = {
    x: (e.clientX - n.left) / n.width * S.document.canvas.width - 150,
    y: (e.clientY - n.top) / n.height * S.document.canvas.height - 100
  };
  dl(t, t.type === "image/svg+xml" ? "svg" : "image", o);
});
function vr(e) {
  ss = e, It();
}
P.historyShortcut.addEventListener("click", () => vr("history"));
P.dockToggle.addEventListener("click", () => {
  const e = !Hc();
  bo(e), e && (hr() && gr(), P.layersTab.focus());
});
P.selectTool.addEventListener("click", () => {
  S.document && (gr(), Ft.setOpen(!1), hr() && bo(!1), P.canvas.focus());
});
P.positionClose.addEventListener("click", () => ho(!1));
P.positionPopover.addEventListener("click", (e) => {
  const t = e.target.closest(
    "[data-canvas-anchor], [data-layout]"
  ), n = t?.dataset.canvasAnchor;
  if (n && !t.disabled && S.selection.length > 0 && S.document) {
    const a = cs(), i = Mm(a);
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
    const d = [], p = u.horizontal === "left" ? 0 : u.horizontal === "right" ? S.document.canvas.width - i.width : (S.document.canvas.width - i.width) / 2, h = u.vertical === "top" ? 0 : u.vertical === "bottom" ? S.document.canvas.height - i.height : (S.document.canvas.height - i.height) / 2;
    for (const g of Bt())
      d.push({ op: "move", id: g.id, dx: p - i.x, dy: h - i.y });
    ho(!1), zj(`place layer ${t.title.toLowerCase()}`, d);
    return;
  }
  const o = t?.dataset.layout;
  if (!o || t.disabled || S.selection.length === 0) return;
  const r = [...S.selection];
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
  s && (ho(!1), ue("arrange layers", s));
});
document.addEventListener("pointerdown", (e) => {
  const t = e.target;
  ml() && !P.positionPopover.contains(t) && !P.inspector.contains(t) && ho(!1), Zt.isOpen() && !P.contextMenu.contains(t) && Zt.close();
});
P.openTemplates.addEventListener("click", () => {
  if (!Ft.isVisible()) {
    ye(y("editor.noSlotsHint")), gr(), vr("properties"), bo(!0);
    return;
  }
  Ft.setOpen(!0), P.openTemplates.hidden = !0, P.templatesPanel.scrollIntoView({ block: "nearest" });
});
P.templatesClose.addEventListener("click", () => {
  Ft.setOpen(!1), P.openTemplates.hidden = !1;
});
P.zoomOut.addEventListener("click", () => us(za() / 1.2));
P.zoomIn.addEventListener("click", () => us(za() * 1.2));
P.zoomValue.addEventListener("click", () => us(null));
P.zoom100.addEventListener("click", () => us(1));
P.zoomFit.addEventListener("click", () => us(null));
P.panelsToggle.addEventListener("click", () => Xr(!Tr()));
P.editCanvas.addEventListener("click", () => {
  Zt.close(), S.selection = [], It(), ht(), pt(), vr("properties"), Xr(!1, !1), bo(!0);
});
P.stageViewport.addEventListener("wheel", (e) => {
  if (!(e.ctrlKey || e.metaKey) || (e.preventDefault(), S.drag || P.overlay.querySelector(".selection-marquee"))) return;
  const t = e.deltaMode === WheelEvent.DOM_DELTA_LINE ? e.deltaY * 16 : e.deltaMode === WheelEvent.DOM_DELTA_PAGE ? e.deltaY * P.stageViewport.clientHeight : e.deltaY, n = Math.exp(-t * Math.log(1.1) / 100);
  Xj(n, e.clientX, e.clientY);
}, { passive: !1 });
P.stageViewport.addEventListener("scroll", () => {
  !S.document || P.canvas.hidden || !Ic() || (Ht && (Ht.stale = !0), zn());
}, { passive: !0 });
function qm() {
  P.structure.classList.remove("mobile-open"), hr() && (Zo.releaseSamples(), P.addPanel.classList.add("collapsed")), P.dockToggle.setAttribute("aria-expanded", String(Hc()));
}
const uk = new MutationObserver(Va);
for (const e of [P.workspace, P.addPanel, P.structure])
  uk.observe(e, { attributes: !0, attributeFilter: ["class"] });
const ji = P.statusChromeRoot.querySelector(".notice-stack");
ji && new ResizeObserver(() => {
  const e = ji.offsetHeight;
  P.workspace.style.setProperty("--notice-height", `${e}px`), P.workspace.toggleAttribute("data-notice", e > 0), Va();
}).observe(ji);
window.addEventListener("resize", () => {
  Va(), qm();
});
const dk = new ResizeObserver(Va);
dk.observe(P.stageViewport);
qm();
let tr = !1, jr = null, Wc = !1, Km = !1, Ho = null;
window.addEventListener("keydown", (e) => {
  ["Shift", "Control", "Alt", "Meta"].includes(e.key) || (Wc = !0);
}, { capture: !0 });
window.addEventListener("pointerdown", () => {
  Wc = !1;
}, { capture: !0 });
window.addEventListener("focusin", () => {
  Km = Wc;
}, { capture: !0 });
P.stageViewport.addEventListener("pointermove", (e) => {
  e.pointerType !== "touch" && (Ho = { x: e.clientX, y: e.clientY });
}, { passive: !0 });
P.stageViewport.addEventListener("pointerleave", () => {
  Ho = null;
});
P.canvas.addEventListener("blur", () => {
  delete P.canvas.dataset.pointerFocus;
});
function fk() {
  if (!Ho) return !1;
  const e = document.elementFromPoint(Ho.x, Ho.y);
  return e !== null && P.stageViewport.contains(e);
}
function pk(e) {
  e.pointerType !== "touch" && (Ho = { x: e.clientX, y: e.clientY }), !(!S.document || P.canvas.hidden) && (Uc(e.target) || (P.canvas.dataset.pointerFocus = "", document.activeElement !== P.canvas && P.canvas.focus({ preventScroll: !0 })));
}
window.addEventListener("keyup", (e) => {
  Tm(e) || e.code === "Space" && (tr && e.preventDefault(), tr = !1, P.stageViewport.classList.remove("pan-ready"));
});
window.addEventListener("blur", () => {
  tr = !1, P.stageViewport.classList.remove("pan-ready"), jr?.();
});
P.stageViewport.addEventListener("pointerdown", (e) => {
  if (pk(e), e.button !== 1 && !(tr && e.button === 0)) {
    po();
    return;
  }
  e.preventDefault(), e.stopPropagation(), jr?.();
  let t = { x: e.clientX, y: e.clientY };
  P.stageViewport.classList.add("panning");
  const n = (s) => {
    s.pointerId === e.pointerId && (Gj(s.clientX - t.x, s.clientY - t.y), t = { x: s.clientX, y: s.clientY });
  }, o = () => {
    window.removeEventListener("pointermove", n), window.removeEventListener("pointerup", r), window.removeEventListener("pointercancel", r), window.removeEventListener("blur", o), P.stageViewport.classList.remove("panning"), jr === o && (jr = null), Ht && (po(), zn());
  }, r = (s) => {
    s.pointerId === e.pointerId && o();
  };
  jr = o, window.addEventListener("pointermove", n), window.addEventListener("pointerup", r), window.addEventListener("pointercancel", r), window.addEventListener("blur", o, { once: !0 });
}, { capture: !0 });
P.overlay.addEventListener("pointerdown", (e) => {
  if (tr || e.target !== P.overlay || e.button !== 0 || !S.document) return;
  e.preventDefault();
  const t = P.canvas.getBoundingClientRect(), n = (c) => Math.min(t.right, Math.max(t.left, c)), o = (c) => Math.min(t.bottom, Math.max(t.top, c)), r = { x: n(e.clientX), y: o(e.clientY) }, s = document.createElement("div");
  s.className = "selection-marquee", P.overlay.append(s);
  const a = (c) => {
    const u = n(c.clientX), d = o(c.clientY), p = Math.min(r.x, u), h = Math.min(r.y, d), g = Math.max(r.x, u), m = Math.max(r.y, d);
    s.style.left = `${(p - t.left) / t.width * 100}%`, s.style.top = `${(h - t.top) / t.height * 100}%`, s.style.width = `${(g - p) / t.width * 100}%`, s.style.height = `${(m - h) / t.height * 100}%`;
  }, i = (c) => {
    window.removeEventListener("pointermove", a), window.removeEventListener("pointerup", i);
    const u = n(c.clientX), d = o(c.clientY), p = {
      left: Math.min(r.x, u),
      top: Math.min(r.y, d),
      right: Math.max(r.x, u),
      bottom: Math.max(r.y, d)
    }, h = [...P.overlay.querySelectorAll(".layer-hitbox")].filter((g) => {
      const m = g.getBoundingClientRect();
      return m.right >= p.left && m.left <= p.right && m.bottom >= p.top && m.top <= p.bottom;
    }).map((g) => g.dataset.id).filter((g) => !!g);
    S.selection = e.shiftKey ? [.../* @__PURE__ */ new Set([...S.selection, ...h])] : h, It(), pt(), ht();
  };
  window.addEventListener("pointermove", a), window.addEventListener("pointerup", i);
});
const hk = 'button, a[href], summary, [role="button"], [role="link"], [role="menuitem"], [role="option"], [role="tab"], [role="treeitem"]', mk = 'dialog, [role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"]';
function gk(e) {
  if (!S.document || P.canvas.hidden || S.editingText || ft.isOpen() || Zt.isOpen()) return !1;
  const t = e instanceof Element ? e : null;
  return !t || t === document.body || t === document.documentElement ? !0 : Uc(t) || t.closest(mk) ? !1 : t === P.canvas || !Km && fk() ? !0 : P.stageViewport.contains(t) && !t.closest(hk);
}
function Uc(e) {
  const t = e;
  return t ? t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable : !1;
}
window.addEventListener("keydown", (e) => {
  if (Tm(e)) return;
  if (e.key === "Escape" && ln) {
    e.preventDefault(), Ke();
    return;
  }
  const t = hg("panels.toggle", e);
  if (t.includes("global")) {
    e.preventDefault(), Xr(!Tr());
    return;
  }
  if (Uc(e.target)) return;
  if (t.includes("canvas") && e.target === P.canvas && !P.canvas.hidden && !S.editingText && !ft.isOpen() && !Zt.isOpen()) {
    e.preventDefault(), Xr(!Tr());
    return;
  }
  if (e.target instanceof Element && e.target.closest("button[data-text-align]") && (e.key === "Enter" || e.code === "Space")) return;
  const n = e.ctrlKey || e.metaKey;
  if (e.code === "Space") {
    if (!gk(e.target)) return;
    tr = !0, P.stageViewport.classList.add("pan-ready"), e.preventDefault();
    return;
  }
  if (n && e.key.toLowerCase() === "z") {
    e.preventDefault(), (e.shiftKey ? P.redo : P.undo).click();
    return;
  }
  const o = e.key.toLowerCase();
  if (n && o === "c") {
    e.preventDefault(), Js();
    return;
  }
  if (n && o === "x") {
    e.preventDefault(), Bt().every(st) && Js() && Kr("cut layers");
    return;
  }
  if (n && o === "v") {
    e.preventDefault(), Bm();
    return;
  }
  if (n && o === "d") {
    e.preventDefault();
    const u = Bt();
    u.length && u.every(st) && Ct("duplicate", u.map((d) => ({ op: "duplicate", id: d.id })));
    return;
  }
  if (n && o === "g") {
    e.preventDefault();
    const u = Bt();
    if (e.shiftKey) {
      const d = u.length === 1 && u[0]?.type === "group" ? u[0] : null;
      d && ue("ungroup", { op: "ungroup", id: d.id });
    } else u.length > 1 && u.every(st) && ue("group", { op: "group", ids: u.map((d) => d.id) });
    return;
  }
  if (e.key === "F10" && e.shiftKey) {
    e.preventDefault();
    const u = P.canvas.getBoundingClientRect();
    Yr(u.left + u.width / 2, u.top + u.height / 2);
    return;
  }
  if (e.key === "Escape") {
    if (Zt.isOpen()) {
      Zt.close(), P.canvas.focus();
      return;
    }
    if (ft.isOpen()) {
      ft.close();
      return;
    }
    if (!P.addPanel.classList.contains("collapsed") && !Tr()) {
      e.preventDefault(), rk();
      return;
    }
    S.selection = [], Zt.close(), ho(!1), It(), ht(), pt();
    return;
  }
  const r = Ec(), s = Bt();
  if ((e.key === "Enter" || e.key === "F2") && r?.type === "text" && st(r)) {
    e.preventDefault(), Qo(r);
    return;
  }
  if (s.length === 0 || s.some((u) => !st(u))) return;
  if (e.key === "Delete" || e.key === "Backspace") {
    e.preventDefault(), Kr();
    return;
  }
  const a = e.shiftKey ? 10 : 1, c = {
    ArrowLeft: [-a, 0],
    ArrowRight: [a, 0],
    ArrowUp: [0, -a],
    ArrowDown: [0, a]
  }[e.key];
  c && (e.preventDefault(), Ct("nudge selection", s.map((u) => ({
    op: "move",
    id: u.id,
    dx: c[0],
    dy: c[1]
  }))));
});
function Wo() {
  Ke(), Xr(!1, !1), gl(null), P.canvas.hidden = !0, P.canvasControlsRoot.hidden = !0, P.canvasHints.hidden = !0, Dm(), Uj(), Hm(), P.canvasEmpty.hidden = !1, P.stageViewport.scrollTo(0, 0), Bc(), P.undo.disabled = !0, P.redo.disabled = !0, P.version.textContent = "–", It(), ht(), pt();
}
function Ym(e, t) {
  as("projects.renameTitle", "common.name", "projects.rename", (n) => {
    Re("rename project", async () => {
      const o = await qg(e, n);
      ye(y("projects.renamed", { oldName: t ?? e, newName: n }));
      const r = ge.find(e);
      r && ge.rename(e, o.project) && (r.record.state.project = o.project, mn()), await yr(), r && ge.active === r && (fr.setCurrentProject(o.project), await Ve()), Dt();
    });
  });
}
function vk(e, t) {
  as("projects.duplicateTitle", "common.name", "projects.duplicate", (n) => {
    Re("copy project", async () => {
      const o = await Kg(e, n);
      await yr(o.id), ye(y("projects.duplicated", { name: t ?? e, newName: o.id }));
    });
  });
}
function Xm(e, t) {
  const n = t ?? e, o = y("projects.deleteConfirm", { name: n });
  window.confirm(o) && Re("delete project", async () => {
    await Yg(e), await tk(e), ye(y("projects.deleted", { name: n })), await yr();
  });
}
P.renameProject.addEventListener("click", () => {
  const e = S.project;
  e && (ft.isOpen() && ft.close(), Ym(e, S.document?.name ?? null));
});
P.duplicateProject.addEventListener("click", () => {
  const e = S.project;
  e && (ft.isOpen() && ft.close(), vk(e, S.document?.name ?? null));
});
P.deleteProject.addEventListener("click", () => {
  const e = S.project;
  e && (ft.isOpen() && ft.close(), Xm(e, S.document?.name ?? null));
});
async function yr(e) {
  e && (P.search.value = "");
  const t = P.search.value.trim(), { projects: n, unreadable: o } = await Yd(t);
  Gm(n, t, o);
  try {
    fr.setPageSets(await Cg());
  } catch (r) {
    console.error("could not read the page sets", r);
  }
  return e && await Fc(e), await Kc(), n;
}
function Gm(e, t, n = []) {
  qc = Zm(e);
  for (const o of e) o.name && Oc.set(o.id, o.name);
  fr.setProjects(e, t, S.project, n);
}
const yk = 1500;
let qc = "";
function Zm(e) {
  return e.map((t) => `${t.id}\0${t.name ?? ""}\0${t.layers}`).join(`
`);
}
let _d = !0;
async function fl() {
  if (_d)
    try {
      const { count: e } = await jg();
      Xc(e);
    } catch (e) {
      e instanceof yt && e.code.startsWith("http4") && (_d = !1, Xc(null));
    }
}
let un = null;
function bk(e) {
  return e instanceof HTMLInputElement || e instanceof HTMLTextAreaElement || e instanceof HTMLElement && e.isContentEditable;
}
document.addEventListener("input", (e) => {
  e.target !== P.search && bk(e.target) && (un = e.target);
}, !0);
document.addEventListener("change", (e) => {
  e.target === un && (un = null);
}, !0);
document.addEventListener("focusout", (e) => {
  e.target === un && (un = null);
}, !0);
function wk() {
  return un instanceof Node && !un.isConnected && (un = null), un !== null;
}
function zd() {
  return document.visibilityState === "visible" && !sm && !S.drag && !S.editingText && !wk() && !document.body.classList.contains("stopped");
}
let ki = !1;
async function xk() {
  if (!(ki || !zd())) {
    if (!tl()) {
      fl();
      return;
    }
    ki = !0;
    try {
      const e = P.search.value.trim(), { projects: t, unreadable: n } = await Yd(e);
      if (!zd()) return;
      fl(), Zm(t) !== qc && document.activeElement !== document.getElementById("project-search") && (Gm(t, e, n), S.project || Kc().catch(() => {
      })), Sk(t);
      const o = S.project, r = t.find((a) => a.id === o), s = S.document;
      if (!o || !r || !s || r.documentId !== s.id || r.version === Le(s)) return;
      Re("follow", async () => {
        S.project !== o || S.drag || S.editingText || await Ve();
      });
    } catch {
    } finally {
      ki = !1;
    }
  }
}
function Sk(e) {
  for (const t of ge.all) {
    if (t === ge.active) continue;
    const n = t.record.state.document, o = e.find((r) => r.id === t.id);
    !n || !o || o.documentId !== n.id || o.version === Le(n) || Re("follow tab", async () => {
      if (ge.active === t || !ge.all.includes(t)) return;
      const r = await or(t.id);
      if (ge.active === t || !ge.all.includes(t)) return;
      const s = t.record;
      s.state.document = r, s.state.selection = s.state.selection.filter(
        (a) => He(De(r)).some(({ layer: i }) => i.id === a)
      ), s.historySnapshot = null, ge.markChanged(t.id), Dt(), zc(t);
    });
  }
}
window.setInterval(() => {
  xk();
}, yk);
let Ei = [], Ri = 0;
async function Kc() {
  const e = ++Ri;
  for (const o of Ei) URL.revokeObjectURL(o);
  Ei = [];
  const t = await kg(8);
  if (e !== Ri) return;
  const n = await Promise.all(t.map(async (o) => {
    try {
      return { project: o, thumbnail: await ro(Gd(o.id)) };
    } catch {
      return { project: o, thumbnail: null };
    }
  }));
  if (e !== Ri) {
    for (const { thumbnail: o } of n) o && URL.revokeObjectURL(o);
    return;
  }
  Ei = n.flatMap(({ thumbnail: o }) => o ? [o] : []), Eg(
    P.recents,
    n,
    (o) => Vm(o),
    (o, r) => Ym(o, r),
    (o, r) => Xm(o, r)
  );
}
P.shutdown.addEventListener("click", () => {
  window.confirm(y("projects.stopConfirm")) && Re("stop", async () => {
    await Bg(), P.shutdown.disabled = !0, document.body.classList.add("stopped"), ye(y("app.stopped"));
  });
});
Re("start", async () => {
  const e = await Vg();
  P.shutdown.hidden = !e.canShutdown, Vr = jS(e.version), Z("setting-version").textContent = e.version, Z("setting-executable").textContent = e.executable ?? "—";
  try {
    await Zo.reload();
  } catch {
  }
  const t = await yr();
  await nk(new Set(t.map((n) => n.id))), fl(), fm(), ye(y("status.ready", { version: e.version })), !qc && !P.search.value.trim() && um.offerOnFirstRun();
});
