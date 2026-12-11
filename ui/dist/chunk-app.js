import { m as Pd, i as Nd, c as sn, u as ze, O as Wo, a as Td, g as Bn, b as Md, d as Hh, A as yt, s as Wh, v as Le, e as Si, S as Ys, f as Uh, h as Ur, j as Ci, k as qh, l as Ad, n as Kh, o as zc, r as Yh, p as Xh, C as Id, q as Gh, t as al, w as Zh, x as Jh, y as so, z as He, B as De, D as Rr, E as Ns, F as Qh, G as eg, H as Fc, I as tg, J as ng, K as Ld, L as og, M as rg, N as sg, P as ag, Q as ig, R as il, T as lg, U as cg, V as ug, W as Dd, X as dg, Y as fg, Z as pg, _ as mg, $ as hg, a0 as Od, a1 as gg, a2 as $d, a3 as vg, a4 as yg, a5 as Bc, a6 as bg, a7 as _d, a8 as wg, a9 as tr, aa as xg, ab as Sg, ac as Cg, ad as zd, ae as ll, af as jg, ag as Pr, ah as Fd, ai as Bd, aj as Vd, ak as Hd, al as kg, am as Eg, an as Rg, ao as Pg, ap as Ng, aq as Tg, ar as Mg, as as Ag, at as Ig, au as Vn, av as Lg, aw as Dg, ax as Og, ay as $g, az as _g, aA as zg, aB as Fg, aC as Bg, aD as Vc, aE as Vg, aF as Hg, aG as Wd, aH as Wg, aI as Ug, aJ as qg, aK as Kg, aL as Yg, aM as Xg, aN as Hc, aO as Wc, aP as Gg, aQ as Zg } from "./chunk-main.js";
import { r as f, F as Jg, H as Ln, t as Uo, v as Jt, R as jn, M as Qg, J as ev, f as ce, u as ne, w as cl, y as nr, K as ul, j as l, B as oe, N as Ud, a as Te, c as Oe, o as Ie, z as qo, d as en, b as qr, O as qd, n as ht, x as Nr, P as Jn, l as Kd, E as tv, Q as nv, V as ov, W as rv, I as sv, C as av, U as ao, X as Hn, g as Je, h as Be, Y as Ts, Z as Xs, _ as or, e as Yd, $ as iv, A as Sr, L as lv, m as We, i as Fe, T as ie, S as we, k as de, G as Pe, a0 as cv, a1 as dl } from "./chunk-mantine-root.js";
import { a as Qe, u as jt, C as Gs, I as It, b as uv, d as dv, c as kt, r as Uc, T as qc } from "./chunk-Title.js";
import { t as y, formatNumber as ke, formatCount as Rt, getLocale as fl, setLocale as fv } from "./i18n.js";
function Ms(e, t) {
  return (n) => {
    if (typeof n != "string" || n.trim().length === 0) throw new Error(t);
    return `${e}-${n}`;
  };
}
function Tr(e, t) {
  let n = e;
  for (; (n = n.parentElement) && !n.matches(t); ) ;
  return n;
}
function Kc(e, t, n) {
  for (let o = e - 1; o >= 0; o -= 1) if (!t[o].disabled) return o;
  if (n) {
    for (let o = t.length - 1; o > -1; o -= 1) if (!t[o].disabled) return o;
  }
  return e;
}
function Yc(e, t, n) {
  for (let o = e + 1; o < t.length; o += 1) if (!t[o].disabled) return o;
  if (n) {
    for (let o = 0; o < t.length; o += 1) if (!t[o].disabled) return o;
  }
  return e;
}
function pv(e, t, n) {
  return Tr(e, n) === Tr(t, n);
}
function Xd({ parentSelector: e, siblingSelector: t, onKeyDown: n, loop: o = !0, activateOnFocus: r = !1, dir: s = "rtl", orientation: a }) {
  return (i) => {
    n?.(i);
    const c = Array.from(Tr(i.currentTarget, e)?.querySelectorAll(t) || []).filter((h) => pv(i.currentTarget, h, e)), u = c.findIndex((h) => i.currentTarget === h), d = Yc(u, c, o), m = Kc(u, c, o), p = s === "rtl" ? m : d, g = s === "rtl" ? d : m;
    switch (i.key) {
      case "ArrowRight":
        a === "horizontal" && (i.stopPropagation(), i.preventDefault(), c[p].focus(), r && c[p].click());
        break;
      case "ArrowLeft":
        a === "horizontal" && (i.stopPropagation(), i.preventDefault(), c[g].focus(), r && c[g].click());
        break;
      case "ArrowUp":
        a === "vertical" && (i.stopPropagation(), i.preventDefault(), c[m].focus(), r && c[m].click());
        break;
      case "ArrowDown":
        a === "vertical" && (i.stopPropagation(), i.preventDefault(), c[d].focus(), r && c[d].click());
        break;
      case "Home":
        i.stopPropagation(), i.preventDefault(), c[Yc(-1, c, !1)]?.focus();
        break;
      case "End":
        i.stopPropagation(), i.preventDefault(), c[Kc(c.length, c, !1)]?.focus();
    }
  };
}
const As = () => {
};
function mv(e, t = { active: !0 }) {
  return typeof e != "function" || !t.active ? t.onKeyDown || As : (n) => {
    n.key === "Escape" && (e(n), t.onTrigger?.());
  };
}
function ko(e, t) {
  return (n) => {
    e?.(n), t?.(n);
  };
}
function Tn(e, t, n) {
  return t === void 0 && n === void 0 ? e : t !== void 0 && n === void 0 ? Math.max(e, t) : Math.min(t === void 0 && n !== void 0 ? e : Math.max(e, t), n);
}
function hv(e, t) {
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
function Lo(e) {
  const t = f.useRef(e);
  return f.useEffect(() => {
    t.current = e;
  }), f.useMemo(() => ((...n) => t.current?.(...n)), []);
}
function Zs(e, t) {
  const { delay: n, flushOnUnmount: o, leading: r, maxWait: s } = typeof t == "number" ? {
    delay: t,
    flushOnUnmount: !1,
    leading: !1,
    maxWait: void 0
  } : t, a = Lo(e), i = f.useRef(0), c = f.useRef(0), u = f.useRef(null), d = f.useMemo(() => {
    const m = Object.assign((...p) => {
      window.clearTimeout(i.current), u.current = p;
      const g = m._isFirstCall;
      m._isFirstCall = !1;
      function h() {
        window.clearTimeout(i.current), window.clearTimeout(c.current), i.current = 0, c.current = 0, m._isFirstCall = !0, m._hasPendingCallback = !1;
      }
      function v() {
        s !== void 0 && c.current === 0 && (c.current = window.setTimeout(() => {
          if (i.current !== 0) {
            const j = u.current;
            h(), a(...j);
          }
        }, s));
      }
      if (r && g) {
        a(...p);
        const j = () => {
          h();
        }, C = () => {
          i.current !== 0 && (h(), a(...p));
        }, k = () => {
          h();
        };
        m.flush = C, m.cancel = k, i.current = window.setTimeout(j, n), v();
        return;
      }
      if (r && !g) {
        m._hasPendingCallback = !0;
        const j = () => {
          i.current !== 0 && (h(), a(...p));
        }, C = () => {
          h();
        };
        m.flush = j, m.cancel = C;
        const k = () => {
          h();
        };
        i.current = window.setTimeout(k, n), v();
        return;
      }
      m._hasPendingCallback = !0;
      const w = () => {
        i.current !== 0 && (h(), a(...p));
      }, x = () => {
        h();
      };
      m.flush = w, m.cancel = x, i.current = window.setTimeout(w, n), v();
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
  return f.useEffect(() => () => {
    o ? d.flush() : d.cancel();
  }, [d, o]), d;
}
const gv = ["mousedown", "touchstart"];
function Gd(e, t, n, o = !0, r = !1) {
  const s = f.useRef(null), a = t || gv, i = f.useEffectEvent((u) => {
    const { target: d } = u ?? {};
    if (!document.body.contains(d) && d?.tagName !== "HTML") return;
    const m = u.composedPath();
    Array.isArray(n) ? n.every((p) => !!p && !m.includes(p)) && e(u) : s.current && !m.includes(s.current) && e(u);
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
function vv(e, t) {
  return Jg("(prefers-color-scheme: dark)", e === "dark", t) ? "dark" : "light";
}
function Zd({ opened: e, shouldReturnFocus: t = !0 }) {
  const n = f.useRef(null), o = () => {
    n.current && "focus" in n.current && typeof n.current.focus == "function" && n.current?.focus({ preventScroll: !0 });
  };
  return Ln(() => {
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
const yv = /input|select|textarea|button|object/, Jd = "a, input, select, textarea, button, object, [tabindex]";
function bv(e) {
  return e.style.display === "none";
}
function wv(e) {
  if (e.getAttribute("aria-hidden") || e.getAttribute("hidden") || e.getAttribute("type") === "hidden") return !1;
  let t = e;
  for (; t && !(t === document.body || t.nodeType === 11); ) {
    if (bv(t)) return !1;
    t = t.parentNode;
  }
  return !0;
}
function Qd(e) {
  let t = e.getAttribute("tabindex");
  return t === null && (t = void 0), parseInt(t, 10);
}
function ji(e) {
  const t = e.nodeName.toLowerCase(), n = !Number.isNaN(Qd(e));
  return (yv.test(t) && !e.disabled || e instanceof HTMLAnchorElement && e.href || n) && wv(e);
}
function ef(e) {
  const t = Qd(e);
  return (Number.isNaN(t) || t >= 0) && ji(e);
}
function xv(e) {
  return Array.from(e.querySelectorAll(Jd)).filter(ef);
}
function Sv(e, t) {
  const n = xv(e);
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
function Cv(e = !0) {
  const t = f.useRef(null), n = (r) => {
    let s = r.querySelector("[data-autofocus]");
    if (!s) {
      const a = Array.from(r.querySelectorAll(Jd));
      s = a.find(ef) || a.find(ji) || null, !s && ji(r) && (s = r);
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
      s.key === "Tab" && t.current && Sv(t.current, s);
    };
    return document.addEventListener("keydown", r), () => document.removeEventListener("keydown", r);
  }, [e]), o;
}
const jv = (e) => (e + 1) % 1e6;
function kv() {
  const [, e] = f.useReducer(jv, 0);
  return e;
}
function Ev(e, t, n) {
  const o = f.useEffectEvent(t);
  f.useEffect(() => (window.addEventListener(e, o, n), () => window.removeEventListener(e, o, n)), [e]);
}
function tf(e) {
  return {
    x: Tn(e.x, 0, 1),
    y: Tn(e.y, 0, 1)
  };
}
function nf(e, t, n = "ltr") {
  const o = f.useRef(!1), r = f.useRef(!1), s = f.useRef(0), a = f.useRef(null), [i, c] = f.useState(!1);
  return f.useEffect(() => (o.current = !0, () => {
    a.current?.();
  }), []), {
    ref: f.useCallback((u) => {
      const d = ({ x: C, y: k }) => {
        cancelAnimationFrame(s.current), s.current = requestAnimationFrame(() => {
          if (o.current && u) {
            u.style.userSelect = "none";
            const P = u.getBoundingClientRect();
            if (P.width && P.height) {
              const M = Tn((C - P.left) / P.width, 0, 1);
              e({
                x: n === "ltr" ? M : 1 - M,
                y: Tn((k - P.top) / P.height, 0, 1)
              });
            }
          }
        });
      }, m = () => {
        document.addEventListener("mousemove", w), document.addEventListener("mouseup", h), document.addEventListener("touchmove", j, { passive: !1 }), document.addEventListener("touchend", h);
      }, p = () => {
        document.removeEventListener("mousemove", w), document.removeEventListener("mouseup", h), document.removeEventListener("touchmove", j), document.removeEventListener("touchend", h);
      }, g = () => {
        !r.current && o.current && (r.current = !0, typeof t?.onScrubStart == "function" && t.onScrubStart(), c(!0), m());
      }, h = () => {
        r.current && o.current && (r.current = !1, c(!1), p(), setTimeout(() => {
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
        p(), cancelAnimationFrame(s.current);
      }, () => {
        u && (u.removeEventListener("mousedown", v), u.removeEventListener("touchstart", x));
      };
    }, [n, e]),
    active: i
  };
}
function Rv(e, t) {
  if (!e || !t) return !1;
  if (e === t) return !0;
  if (e.length !== t.length) return !1;
  for (let n = 0; n < e.length; n += 1) if (!hv(e[n], t[n])) return !1;
  return !0;
}
function Pv(e) {
  const t = f.useRef([]), n = f.useRef(0);
  return Rv(t.current, e) || (t.current = e, n.current += 1), [n.current];
}
function Xc(e, t) {
  f.useEffect(e, Pv(t));
}
function Nv(e, t, n = { autoInvoke: !1 }) {
  const o = f.useRef(null), r = Lo(e), s = f.useCallback((...i) => {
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
function Tv(e) {
  const t = f.useRef(void 0);
  return f.useEffect(() => {
    t.current = e;
  }, [e]), t.current;
}
function Mv() {
  const [e, t] = f.useState(!1);
  return Uo(() => {
    t(typeof window < "u" && !Av() && "EyeDropper" in window);
  }, []), {
    supported: e,
    open: f.useCallback((n = {}) => e ? new window.EyeDropper().open(n) : Promise.resolve(void 0), [e])
  };
}
function Av() {
  return navigator.userAgent.includes("OPR");
}
function Iv(e, t, n) {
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
function Lv() {
  const [e, t] = f.useState(!1);
  return f.useEffect(() => t(!0), []), e;
}
const Dv = ["mouse", "touch"], Ov = 10;
function $v(e, t = {}) {
  const { threshold: n = 400, events: o = Dv, cancelOnMove: r = !1, onStart: s, onFinish: a, onCancel: i } = t, c = f.useRef(!1), u = f.useRef(!1), d = f.useRef(-1), m = f.useRef(null);
  f.useEffect(() => () => window.clearTimeout(d.current), []);
  const p = o.join(",");
  return f.useMemo(() => {
    if (typeof e != "function") return {};
    const g = r !== !1, h = r === !0 ? Ov : r === !1 ? 0 : r, v = (C) => {
      !Zc(C) && !ki(C) || (s && s(C), m.current = Gc(C), u.current = !0, d.current = window.setTimeout(() => {
        e(C), c.current = !0;
      }, n));
    }, w = (C) => {
      !Zc(C) && !ki(C) || (c.current ? a && a(C) : u.current && i && i(C), c.current = !1, u.current = !1, m.current = null, d.current !== -1 && (window.clearTimeout(d.current), d.current = -1));
    }, x = (C) => {
      if (!g || !u.current || c.current) return;
      const k = Gc(C);
      if (!k || !m.current) return;
      const P = k.x - m.current.x, M = k.y - m.current.y;
      Math.sqrt(P * P + M * M) > h && w(C);
    }, j = {};
    return o.includes("mouse") && (j.onMouseDown = v, j.onMouseUp = w, j.onMouseLeave = w, g && (j.onMouseMove = x)), o.includes("touch") && (j.onTouchStart = v, j.onTouchEnd = w, j.onTouchCancel = w, g && (j.onTouchMove = x)), j;
  }, [
    e,
    n,
    i,
    a,
    s,
    r,
    p
  ]);
}
function Gc(e) {
  if (ki(e)) {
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
function ki(e) {
  return window.TouchEvent ? e.nativeEvent instanceof TouchEvent : "touches" in e.nativeEvent;
}
function Zc(e) {
  return e.nativeEvent instanceof MouseEvent;
}
function _v(e) {
  if (!e || typeof e == "string") return 0;
  const t = e / 36;
  return Math.round((4 + 15 * t ** 0.25 + t / 5) * 10);
}
function Va(e) {
  return e.current ? e.current.scrollHeight : "auto";
}
function Is(e) {
  return typeof e == "number" && e > 0;
}
function zv({ transitionDuration: e, transitionTimingFunction: t = "ease", onTransitionEnd: n, onTransitionStart: o, expanded: r, keepMounted: s }) {
  const a = {
    height: 0,
    overflow: "hidden",
    ...s ? {} : { display: "none" }
  }, i = f.useEffectEvent(() => o?.()), c = f.useEffectEvent(() => n?.()), u = f.useRef(null), [d, m] = f.useState(r ? {} : a), [p, g] = f.useState(r ? "entered" : "exited"), h = (C) => {
    Jt.flushSync(() => m(C));
  }, v = (C) => {
    h((k) => ({
      ...k,
      ...C
    }));
  }, w = (C) => {
    const k = e ?? _v(C);
    return { transition: `height ${k}ms ${t}, opacity ${k}ms ${t}` };
  }, x = f.useRef(0);
  Ln(() => {
    x.current += 1;
    const C = x.current, k = () => x.current === C;
    e !== 0 && i(), r ? window.requestAnimationFrame(() => {
      !k() || !u.current || (Jt.flushSync(() => g("entering")), v({
        willChange: "height",
        display: "block",
        overflow: "hidden"
      }), window.requestAnimationFrame(() => {
        if (!k() || !u.current) return;
        const P = Va(u);
        if (!Is(P)) {
          h({}), g("entered"), c();
          return;
        }
        v({
          ...w(P),
          height: P
        });
      }));
    }) : window.requestAnimationFrame(() => {
      if (!k() || !u.current) return;
      Jt.flushSync(() => g("exiting"));
      const P = Va(u);
      if (!Is(P)) {
        h(a), g("exited"), c();
        return;
      }
      v({
        ...w(P),
        willChange: "height",
        height: P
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
        const k = Va(u);
        k === d.height ? h({}) : v({ height: k }), g("entered"), c();
      } else d.height === 0 && (h(a), g("exited"), c());
  };
  return {
    state: p,
    getCollapseProps: (C) => ({
      "aria-hidden": !r,
      inert: !r,
      ref: Pd(u, C?.ref),
      onTransitionEnd: j,
      style: {
        boxSizing: "border-box",
        ...C?.style,
        ...d
      }
    })
  };
}
function Fv(e) {
  if (!e || typeof e == "string") return 0;
  const t = e / 36;
  return Math.round((4 + 15 * t ** 0.25 + t / 5) * 10);
}
function Ha(e) {
  return e.current ? e.current.scrollWidth : "auto";
}
function Bv({ transitionDuration: e, transitionTimingFunction: t = "ease", onTransitionEnd: n, onTransitionStart: o, expanded: r, keepMounted: s }) {
  const a = {
    width: 0,
    overflow: "hidden",
    ...s ? {} : { display: "none" }
  }, i = f.useEffectEvent(() => o?.()), c = f.useEffectEvent(() => n?.()), u = f.useRef(null), [d, m] = f.useState(r ? {} : a), [p, g] = f.useState(r ? "entered" : "exited"), h = (C) => {
    Jt.flushSync(() => m(C));
  }, v = (C) => {
    h((k) => ({
      ...k,
      ...C
    }));
  }, w = (C) => {
    const k = e ?? Fv(C);
    return { transition: `width ${k}ms ${t}, opacity ${k}ms ${t}` };
  }, x = f.useRef(0);
  Ln(() => {
    x.current += 1;
    const C = x.current, k = () => x.current === C;
    e !== 0 && i(), r ? window.requestAnimationFrame(() => {
      !k() || !u.current || (Jt.flushSync(() => g("entering")), v({
        willChange: "width",
        display: "block",
        overflow: "hidden"
      }), window.requestAnimationFrame(() => {
        if (!k() || !u.current) return;
        const P = Ha(u);
        if (!Is(P)) {
          h({}), g("entered"), c();
          return;
        }
        v({
          ...w(P),
          width: P
        });
      }));
    }) : window.requestAnimationFrame(() => {
      if (!k() || !u.current) return;
      Jt.flushSync(() => g("exiting"));
      const P = Ha(u);
      if (!Is(P)) {
        h(a), g("exited"), c();
        return;
      }
      v({
        ...w(P),
        willChange: "width",
        width: P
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
        const k = Ha(u);
        k === d.width ? h({}) : v({ width: k }), g("entered"), c();
      } else d.width === 0 && (h(a), g("exited"), c());
  };
  return {
    state: p,
    getCollapseProps: (C) => ({
      "aria-hidden": !r,
      inert: !r,
      ref: Pd(u, C?.ref),
      onTransitionEnd: j,
      style: {
        boxSizing: "border-box",
        ...C?.style,
        ...d
      }
    })
  };
}
function of() {
  return typeof process < "u" && process.env, "development";
}
function rf(e) {
  const t = /* @__PURE__ */ new Map();
  return (...n) => {
    const o = JSON.stringify(n);
    if (t.has(o)) return t.get(o);
    const r = e(...n);
    return t.set(o, r), r;
  };
}
function Js(e) {
  const t = jn.version;
  return typeof jn.version != "string" || t.startsWith("18.") ? e?.ref : e?.props?.ref;
}
function Vv(e) {
  return typeof e == "string" || typeof e == "number" || typeof e == "boolean" || typeof e == "bigint";
}
function ys(e, t = document) {
  const n = t.querySelector(e);
  if (n) return n;
  const o = t.querySelectorAll("*");
  for (let r = 0; r < o.length; r += 1) {
    const s = o[r];
    if (s.shadowRoot) {
      const a = ys(e, s.shadowRoot);
      if (a) return a;
    }
  }
  return null;
}
function ln(e, t = document) {
  const n = [], o = t.querySelectorAll(e);
  n.push(...Array.from(o));
  const r = t.querySelectorAll("*");
  for (let s = 0; s < r.length; s += 1) {
    const a = r[s];
    if (a.shadowRoot) {
      const i = ln(e, a.shadowRoot);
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
  return t.length !== 1 || !Nd(t[0]) ? null : t[0];
}
function Kr(e, t) {
  return typeof e == "boolean" ? e : t.autoContrast;
}
function Jc(e) {
  const t = document.createElement("style");
  return t.setAttribute("data-mantine-styles", "inline"), t.innerHTML = "*, *::before, *::after {transition: none !important;}", t.setAttribute("data-mantine-disable-transition", "true"), e && t.setAttribute("nonce", e), document.head.appendChild(t), () => document.querySelectorAll("[data-mantine-disable-transition]").forEach((o) => o.remove());
}
function Hv({ keepTransitions: e } = {}) {
  const t = f.useRef(As), n = f.useRef(-1), o = f.use(Qg), r = ev(), s = f.useRef(r?.());
  if (!o) throw new Error("[@mantine/core] MantineProvider was not found in tree");
  const a = (m) => {
    o.setColorScheme(m), t.current = e ? () => {
    } : Jc(s.current), window.clearTimeout(n.current), n.current = window.setTimeout(() => {
      t.current?.();
    }, 10);
  }, i = () => {
    o.clearColorScheme(), t.current = e ? () => {
    } : Jc(s.current), window.clearTimeout(n.current), n.current = window.setTimeout(() => {
      t.current?.();
    }, 10);
  }, c = vv("light", { getInitialValueInEffect: !1 }), u = o.colorScheme === "auto" ? c : o.colorScheme, d = f.useCallback(() => a(u === "light" ? "dark" : "light"), [a, u]);
  return f.useEffect(() => () => {
    t.current?.(), window.clearTimeout(n.current);
  }, []), {
    colorScheme: o.colorScheme,
    setColorScheme: a,
    clearColorScheme: i,
    toggleColorScheme: d
  };
}
function Ls(e, t) {
  return Array.isArray(e) ? [...e].reduce((n, o) => ({
    ...n,
    ...Ls(o, t)
  }), {}) : typeof e == "function" ? e(t) : e ?? {};
}
const Wv = f.createContext({
  dir: "ltr",
  toggleDirection: () => {
  },
  setDirection: () => {
  }
});
function ho() {
  return f.use(Wv);
}
const Uv = {
  transitionDuration: 200,
  transitionTimingFunction: "ease",
  animateOpacity: !0,
  orientation: "vertical",
  keepMounted: !0,
  keepMountedMode: "activity"
}, sf = ce((e) => {
  const { children: t, expanded: n, transitionDuration: o, transitionTimingFunction: r, style: s, onTransitionEnd: a, onTransitionStart: i, animateOpacity: c, keepMounted: u, keepMountedMode: d, ref: m, orientation: p, ...g } = ne("Collapse", Uv, e), h = cl(), v = nr(), w = ul(), x = v.respectReducedMotion && w ? 0 : o, j = (p === "horizontal" ? Bv : zv)({
    expanded: n,
    transitionDuration: x,
    transitionTimingFunction: r,
    onTransitionEnd: a,
    onTransitionStart: i,
    keepMounted: !1
  });
  if (x === 0)
    return u === !0 && (d === "display-none" || h !== "test") ? d === "display-none" ? /* @__PURE__ */ l.jsx(oe, {
      ...g,
      style: {
        ...Ls(s, v),
        ...n ? {} : { display: "none" }
      },
      ref: m,
      children: t
    }) : /* @__PURE__ */ l.jsx(f.Activity, {
      mode: n ? "visible" : "hidden",
      children: /* @__PURE__ */ l.jsx(oe, {
        ...g,
        style: s,
        ref: m,
        children: t
      })
    }) : n ? /* @__PURE__ */ l.jsx(oe, {
      ...g,
      style: s,
      ref: m,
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
        ...Ls(s, v),
        ...u && d === "display-none" && C ? { display: "none" } : {}
      },
      ref: m
    }),
    children: k
  });
});
sf.displayName = "@mantine/core/Collapse";
const [qv, Dt] = sn("ScrollArea.Root component was not found in tree");
function Dn(e, t) {
  const n = f.useEffectEvent(t);
  Uo(() => {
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
function Kv(e) {
  const { style: t, ...n } = e, o = Dt(), [r, s] = f.useState(0), [a, i] = f.useState(0), c = !!(r && a);
  return Dn(o.scrollbarX, () => {
    const u = o.scrollbarX?.offsetHeight || 0;
    o.onCornerHeightChange(u), i(u);
  }), Dn(o.scrollbarY, () => {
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
function Yv(e) {
  const t = Dt(), n = !!(t.scrollbarX && t.scrollbarY);
  return t.type !== "scroll" && n ? /* @__PURE__ */ l.jsx(Kv, { ...e }) : null;
}
const Xv = {
  scrollHideDelay: 1e3,
  type: "hover"
};
function af(e) {
  const { type: t, scrollHideDelay: n, scrollbars: o, getStyles: r, ref: s, ...a } = ne("ScrollAreaRoot", Xv, e), [i, c] = f.useState(null), [u, d] = f.useState(null), [m, p] = f.useState(null), [g, h] = f.useState(null), [v, w] = f.useState(null), [x, j] = f.useState(0), [C, k] = f.useState(0), [P, M] = f.useState(!1), [D, b] = f.useState(!1), T = ze(s, c);
  return /* @__PURE__ */ l.jsx(qv, {
    value: {
      type: t,
      scrollHideDelay: n,
      scrollArea: i,
      viewport: u,
      onViewportChange: d,
      content: m,
      onContentChange: p,
      scrollbarX: g,
      onScrollbarXChange: h,
      scrollbarXEnabled: P,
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
af.displayName = "@mantine/core/ScrollAreaRoot";
function lf(e, t) {
  const n = e / t;
  return Number.isNaN(n) ? 0 : n;
}
function Qs(e) {
  const t = lf(e.viewport, e.content), n = e.scrollbar.paddingStart + e.scrollbar.paddingEnd, o = (e.scrollbar.size - n) * t;
  return Math.max(o, 18);
}
function cf(e, t) {
  return (n) => {
    if (e[0] === e[1] || t[0] === t[1]) return t[0];
    const o = (t[1] - t[0]) / (e[1] - e[0]);
    return t[0] + o * (n - e[0]);
  };
}
function Gv(e, [t, n]) {
  return Math.min(n, Math.max(t, e));
}
function Qc(e, t, n = "ltr") {
  const o = Qs(t), r = t.scrollbar.paddingStart + t.scrollbar.paddingEnd, s = t.scrollbar.size - r, a = t.content - t.viewport, i = s - o, c = Gv(e, n === "ltr" ? [0, a] : [a * -1, 0]);
  return cf([0, a], [0, i])(c);
}
function Zv(e, t, n, o = "ltr") {
  const r = Qs(n), s = r / 2, a = t || s, i = r - a, c = n.scrollbar.paddingStart + a, u = n.scrollbar.size - n.scrollbar.paddingEnd - i, d = n.content - n.viewport, m = o === "ltr" ? [0, d] : [d * -1, 0];
  return cf([c, u], m)(e);
}
function uf(e, t) {
  return e > 0 && e < t;
}
function Rn(e) {
  return e ? parseInt(e, 10) : 0;
}
function Qn(e, t, { checkForDefaultPrevented: n = !0 } = {}) {
  return (o) => {
    e?.(o), (n === !1 || !o.defaultPrevented) && t?.(o);
  };
}
const [Jv, df] = sn("ScrollAreaScrollbar was not found in tree");
function ff(e) {
  const { sizes: t, hasThumb: n, onThumbChange: o, onThumbPointerUp: r, onThumbPointerDown: s, onThumbPositionChange: a, onDragScroll: i, onWheelScroll: c, onResize: u, ref: d, ...m } = e, p = Dt(), [g, h] = f.useState(null), v = ze(d, h), w = f.useRef(null), x = f.useRef(""), { viewport: j } = p, C = t.content - t.viewport, k = f.useEffectEvent(c), P = Lo(a), M = Zs(u, 10), D = (b) => {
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
  ]), f.useEffect(P, [t, P]), Dn(g, M), Dn(p.content, M), /* @__PURE__ */ l.jsx(Jv, {
    value: {
      scrollbar: g,
      hasThumb: n,
      onThumbChange: Lo(o),
      onThumbPointerUp: Lo(r),
      onThumbPositionChange: P,
      onThumbPointerDown: Lo(s)
    },
    children: /* @__PURE__ */ l.jsx("div", {
      ...m,
      ref: v,
      "data-mantine-scrollbar": !0,
      style: {
        position: "absolute",
        ...m.style
      },
      onPointerDown: Qn(e.onPointerDown, (b) => {
        b.preventDefault(), b.button === 0 && (b.target.setPointerCapture(b.pointerId), w.current = g.getBoundingClientRect(), x.current = document.body.style.webkitUserSelect, document.body.style.webkitUserSelect = "none", D(b));
      }),
      onPointerMove: Qn(e.onPointerMove, D),
      onPointerUp: Qn(e.onPointerUp, (b) => {
        const T = b.target;
        T.hasPointerCapture(b.pointerId) && (b.preventDefault(), T.releasePointerCapture(b.pointerId));
      }),
      onLostPointerCapture: () => {
        document.body.style.webkitUserSelect = x.current, w.current = null;
      }
    })
  });
}
const pf = (e) => {
  const { sizes: t, onSizesChange: n, style: o, ref: r, ...s } = e, a = Dt(), [i, c] = f.useState(), u = f.useRef(null), d = ze(r, u, a.onScrollbarXChange);
  return f.useEffect(() => {
    u.current && c(getComputedStyle(u.current));
  }, [u]), /* @__PURE__ */ l.jsx(ff, {
    "data-orientation": "horizontal",
    ...s,
    ref: d,
    sizes: t,
    style: {
      ...o,
      "--sa-thumb-width": `${Qs(t)}px`
    },
    onThumbPointerDown: (m) => e.onThumbPointerDown(m.x),
    onDragScroll: (m) => e.onDragScroll(m.x),
    onWheelScroll: (m, p) => {
      if (a.viewport) {
        const g = a.viewport.scrollLeft + m.deltaX;
        e.onWheelScroll(g), uf(g, p) && m.preventDefault();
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
pf.displayName = "@mantine/core/ScrollAreaScrollbarX";
function mf(e) {
  const { sizes: t, onSizesChange: n, style: o, ref: r, ...s } = e, a = Dt(), [i, c] = f.useState(), u = f.useRef(null), d = ze(r, u, a.onScrollbarYChange);
  return f.useEffect(() => {
    u.current && c(window.getComputedStyle(u.current));
  }, []), /* @__PURE__ */ l.jsx(ff, {
    ...s,
    "data-orientation": "vertical",
    ref: d,
    sizes: t,
    style: {
      "--sa-thumb-height": `${Qs(t)}px`,
      ...o
    },
    onThumbPointerDown: (m) => e.onThumbPointerDown(m.y),
    onDragScroll: (m) => e.onDragScroll(m.y),
    onWheelScroll: (m, p) => {
      if (a.viewport) {
        const g = a.viewport.scrollTop + m.deltaY;
        e.onWheelScroll(g), uf(g, p) && m.preventDefault();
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
mf.displayName = "@mantine/core/ScrollAreaScrollbarY";
function ea(e) {
  const { orientation: t = "vertical", ...n } = e, { dir: o } = ho(), r = Dt(), s = f.useRef(null), a = f.useRef(0), [i, c] = f.useState({
    content: 0,
    viewport: 0,
    scrollbar: {
      size: 0,
      paddingStart: 0,
      paddingEnd: 0
    }
  }), u = lf(i.viewport, i.content), d = {
    ...n,
    sizes: i,
    onSizesChange: c,
    hasThumb: u > 0 && u < 1,
    onThumbChange: (p) => {
      s.current = p;
    },
    onThumbPointerUp: () => {
      a.current = 0;
    },
    onThumbPointerDown: (p) => {
      a.current = p;
    }
  }, m = (p, g) => Zv(p, a.current, i, g);
  return t === "horizontal" ? /* @__PURE__ */ l.jsx(pf, {
    ...d,
    onThumbPositionChange: () => {
      if (r.viewport && s.current) {
        const p = r.viewport.scrollLeft, g = Qc(p, i, o);
        s.current.style.transform = `translate3d(${g}px, 0, 0)`;
      }
    },
    onWheelScroll: (p) => {
      r.viewport && (r.viewport.scrollLeft = p);
    },
    onDragScroll: (p) => {
      r.viewport && (r.viewport.scrollLeft = m(p, o));
    }
  }) : t === "vertical" ? /* @__PURE__ */ l.jsx(mf, {
    ...d,
    onThumbPositionChange: () => {
      if (r.viewport && s.current) {
        const p = r.viewport.scrollTop, g = Qc(p, i);
        i.scrollbar.size === 0 ? s.current.style.setProperty("--thumb-opacity", "0") : s.current.style.setProperty("--thumb-opacity", "1"), s.current.style.transform = `translate3d(0, ${g}px, 0)`;
      }
    },
    onWheelScroll: (p) => {
      r.viewport && (r.viewport.scrollTop = p);
    },
    onDragScroll: (p) => {
      r.viewport && (r.viewport.scrollTop = m(p));
    }
  }) : null;
}
ea.displayName = "@mantine/core/ScrollAreaScrollbarVisible";
function pl(e) {
  const t = Dt(), { forceMount: n, ...o } = e, [r, s] = f.useState(!1), a = e.orientation === "horizontal", i = Zs(() => {
    if (t.viewport) {
      const c = t.viewport.offsetWidth < t.viewport.scrollWidth, u = t.viewport.offsetHeight < t.viewport.scrollHeight;
      s(a ? c : u);
    }
  }, 10);
  return Dn(t.viewport, i), Dn(t.content, i), n || r ? /* @__PURE__ */ l.jsx(ea, {
    "data-state": r ? "visible" : "hidden",
    ...o
  }) : null;
}
pl.displayName = "@mantine/core/ScrollAreaScrollbarAuto";
function hf(e) {
  const { forceMount: t, ...n } = e, o = Dt(), [r, s] = f.useState(!1);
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
  }, [o.scrollArea, o.scrollHideDelay]), t || r ? /* @__PURE__ */ l.jsx(pl, {
    "data-state": r ? "visible" : "hidden",
    ...n
  }) : null;
}
hf.displayName = "@mantine/core/ScrollAreaScrollbarHover";
function Qv(e) {
  const { forceMount: t, ...n } = e, o = Dt(), r = e.orientation === "horizontal", [s, a] = f.useState("hidden"), i = Zs(() => a("idle"), 100);
  return f.useEffect(() => {
    if (s === "idle") {
      const c = window.setTimeout(() => a("hidden"), o.scrollHideDelay);
      return () => window.clearTimeout(c);
    }
  }, [s, o.scrollHideDelay]), f.useEffect(() => {
    const { viewport: c } = o, u = r ? "scrollLeft" : "scrollTop";
    if (c) {
      let d = c[u];
      const m = () => {
        const p = c[u];
        d !== p && (a("scrolling"), i()), d = p;
      };
      return c.addEventListener("scroll", m), () => c.removeEventListener("scroll", m);
    }
  }, [
    o.viewport,
    r,
    i
  ]), t || s !== "hidden" ? /* @__PURE__ */ l.jsx(ea, {
    "data-state": s === "hidden" ? "hidden" : "visible",
    ...n,
    onPointerEnter: Qn(e.onPointerEnter, () => a("interacting")),
    onPointerLeave: Qn(e.onPointerLeave, () => a("idle"))
  }) : null;
}
function Ei(e) {
  const { forceMount: t, ...n } = e, o = Dt(), { onScrollbarXEnabledChange: r, onScrollbarYEnabledChange: s } = o, a = e.orientation === "horizontal";
  return f.useEffect(() => (a ? r(!0) : s(!0), () => {
    a ? r(!1) : s(!1);
  }), [
    a,
    r,
    s
  ]), o.type === "hover" ? /* @__PURE__ */ l.jsx(hf, {
    ...n,
    forceMount: t
  }) : o.type === "scroll" ? /* @__PURE__ */ l.jsx(Qv, {
    ...n,
    forceMount: t
  }) : o.type === "auto" ? /* @__PURE__ */ l.jsx(pl, {
    ...n,
    forceMount: t
  }) : o.type === "always" ? /* @__PURE__ */ l.jsx(ea, { ...n }) : null;
}
Ei.displayName = "@mantine/core/ScrollAreaScrollbar";
function ey(e, t = () => {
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
function gf(e) {
  const { style: t, ref: n, ...o } = e, r = Dt(), s = df(), { onThumbPositionChange: a } = s, i = ze(n, s.onThumbChange), c = f.useRef(void 0), u = Zs(() => {
    c.current && (c.current(), c.current = void 0);
  }, 100);
  return f.useEffect(() => {
    const { viewport: d } = r;
    if (d) {
      const m = () => {
        if (u(), !c.current) {
          const p = ey(d, a);
          c.current = p, a();
        }
      };
      return a(), d.addEventListener("scroll", m), () => d.removeEventListener("scroll", m);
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
    onPointerDownCapture: Qn(e.onPointerDownCapture, (d) => {
      const m = d.target.getBoundingClientRect(), p = d.clientX - m.left, g = d.clientY - m.top;
      s.onThumbPointerDown({
        x: p,
        y: g
      });
    }),
    onPointerUp: Qn(e.onPointerUp, s.onThumbPointerUp)
  });
}
gf.displayName = "@mantine/core/ScrollAreaThumb";
function Ri(e) {
  const { forceMount: t, ...n } = e, o = df();
  return t || o.hasThumb ? /* @__PURE__ */ l.jsx(gf, { ...n }) : null;
}
Ri.displayName = "@mantine/core/ScrollAreaThumb";
function vf({ children: e, style: t, ref: n, onWheel: o, ...r }) {
  const s = Dt(), a = ze(n, s.onViewportChange), i = (c) => {
    if (o?.(c), s.scrollbarXEnabled && s.viewport && c.shiftKey) {
      const { scrollTop: u, scrollHeight: d, clientHeight: m, scrollWidth: p, clientWidth: g } = s.viewport, h = u < 1, v = u >= d - m - 1;
      p > g && (h || v) && c.stopPropagation();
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
vf.displayName = "@mantine/core/ScrollAreaViewport";
var ml = {
  root: "m_d57069b5",
  content: "m_b1336c6",
  viewport: "m_c0783ff9",
  viewportInner: "m_f8f631dd",
  scrollbar: "m_c44ba933",
  thumb: "m_d8b5e363",
  corner: "m_21657268"
};
function ta() {
  return typeof window < "u";
}
function rr(e) {
  return yf(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function ut(e) {
  var t;
  return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function vn(e) {
  var t;
  return (t = (yf(e) ? e.ownerDocument : e.document) || window.document) == null ? void 0 : t.documentElement;
}
function yf(e) {
  return ta() ? e instanceof Node || e instanceof ut(e).Node : !1;
}
function _e(e) {
  return ta() ? e instanceof Element || e instanceof ut(e).Element : !1;
}
function qt(e) {
  return ta() ? e instanceof HTMLElement || e instanceof ut(e).HTMLElement : !1;
}
function Ds(e) {
  return !ta() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof ut(e).ShadowRoot;
}
function na(e) {
  const {
    overflow: t,
    overflowX: n,
    overflowY: o,
    display: r
  } = Wt(e);
  return /auto|scroll|overlay|hidden|clip/.test(t + o + n) && r !== "inline" && r !== "contents";
}
function ty(e) {
  return /^(table|td|th)$/.test(rr(e));
}
function oa(e) {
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
const ny = /transform|translate|scale|rotate|perspective|filter/, oy = /paint|layout|strict|content/, qn = (e) => !!e && e !== "none";
let Wa;
function hl(e) {
  const t = _e(e) ? Wt(e) : e;
  return qn(t.transform) || qn(t.translate) || qn(t.scale) || qn(t.rotate) || qn(t.perspective) || !ra() && (qn(t.backdropFilter) || qn(t.filter)) || ny.test(t.willChange || "") || oy.test(t.contain || "");
}
function ry(e) {
  let t = On(e);
  for (; qt(t) && !Mn(t); ) {
    if (hl(t))
      return t;
    if (oa(t))
      return null;
    t = On(t);
  }
  return null;
}
function ra() {
  return Wa == null && (Wa = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), Wa;
}
function Mn(e) {
  return /^(html|body|#document)$/.test(rr(e));
}
function Wt(e) {
  return ut(e).getComputedStyle(e);
}
function sa(e) {
  return _e(e) ? {
    scrollLeft: e.scrollLeft,
    scrollTop: e.scrollTop
  } : {
    scrollLeft: e.scrollX,
    scrollTop: e.scrollY
  };
}
function On(e) {
  if (rr(e) === "html")
    return e;
  const t = (
    // Step into the shadow DOM of the parent of a slotted node.
    e.assignedSlot || // DOM Element detected.
    e.parentNode || // ShadowRoot detected.
    Ds(e) && e.host || // Fallback.
    vn(e)
  );
  return Ds(t) ? t.host : t;
}
function bf(e) {
  const t = On(e);
  return Mn(t) ? (e.ownerDocument || e).body : qt(t) && na(t) ? t : bf(t);
}
function fn(e, t, n) {
  var o;
  t === void 0 && (t = []), n === void 0 && (n = !0);
  const r = bf(e), s = r === ((o = e.ownerDocument) == null ? void 0 : o.body), a = ut(r);
  if (s) {
    const i = Pi(a);
    return t.concat(a, a.visualViewport || [], na(r) ? r : [], i && n ? fn(i) : []);
  } else
    return t.concat(r, fn(r, [], n));
}
function Pi(e) {
  return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
const sy = ["top", "right", "bottom", "left"], Ut = Math.min, Mt = Math.max, Os = Math.round, ds = Math.floor, pn = (e) => ({
  x: e,
  y: e
}), ay = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function wf(e, t, n) {
  return Mt(e, Ut(t, n));
}
function tn(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function nn(e) {
  return e.split("-")[0];
}
function sr(e) {
  return e.split("-")[1];
}
function gl(e) {
  return e === "x" ? "y" : "x";
}
function vl(e) {
  return e === "y" ? "height" : "width";
}
function Ft(e) {
  const t = e[0];
  return t === "t" || t === "b" ? "y" : "x";
}
function yl(e) {
  return gl(Ft(e));
}
function iy(e, t, n) {
  n === void 0 && (n = !1);
  const o = sr(e), r = yl(e), s = vl(r);
  let a = r === "x" ? o === (n ? "end" : "start") ? "right" : "left" : o === "start" ? "bottom" : "top";
  return t.reference[s] > t.floating[s] && (a = $s(a)), [a, $s(a)];
}
function ly(e) {
  const t = $s(e);
  return [Ni(e), t, Ni(t)];
}
function Ni(e) {
  return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
const eu = ["left", "right"], tu = ["right", "left"], cy = ["top", "bottom"], uy = ["bottom", "top"];
function dy(e, t, n) {
  switch (e) {
    case "top":
    case "bottom":
      return n ? t ? tu : eu : t ? eu : tu;
    case "left":
    case "right":
      return t ? cy : uy;
    default:
      return [];
  }
}
function fy(e, t, n, o) {
  const r = sr(e);
  let s = dy(nn(e), n === "start", o);
  return r && (s = s.map((a) => a + "-" + r), t && (s = s.concat(s.map(Ni)))), s;
}
function $s(e) {
  const t = nn(e);
  return ay[t] + e.slice(t.length);
}
function py(e) {
  var t, n, o, r;
  return {
    top: (t = e.top) != null ? t : 0,
    right: (n = e.right) != null ? n : 0,
    bottom: (o = e.bottom) != null ? o : 0,
    left: (r = e.left) != null ? r : 0
  };
}
function bl(e) {
  return typeof e != "number" ? py(e) : {
    top: e,
    right: e,
    bottom: e,
    left: e
  };
}
function An(e) {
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
function hy() {
  const e = navigator.userAgentData;
  return e && Array.isArray(e.brands) ? e.brands.map((t) => {
    let {
      brand: n,
      version: o
    } = t;
    return n + "/" + o;
  }).join(" ") : navigator.userAgent;
}
function gy() {
  return /apple/i.test(navigator.vendor);
}
function vy() {
  return my().toLowerCase().startsWith("mac") && !navigator.maxTouchPoints;
}
function yy() {
  return hy().includes("jsdom/");
}
const nu = "data-floating-ui-focusable", by = "input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])";
function ou(e) {
  let t = e.activeElement;
  for (; ((n = t) == null || (n = n.shadowRoot) == null ? void 0 : n.activeElement) != null; ) {
    var n;
    t = t.shadowRoot.activeElement;
  }
  return t;
}
function Mr(e, t) {
  if (!e || !t)
    return !1;
  const n = t.getRootNode == null ? void 0 : t.getRootNode();
  if (e.contains(t))
    return !0;
  if (n && Ds(n)) {
    let o = t;
    for (; o; ) {
      if (e === o)
        return !0;
      o = o.parentNode || o.host;
    }
  }
  return !1;
}
function Ao(e) {
  return "composedPath" in e ? e.composedPath()[0] : e.target;
}
function Ua(e, t) {
  if (t == null)
    return !1;
  if ("composedPath" in e)
    return e.composedPath().includes(t);
  const n = e;
  return n.target != null && t.contains(n.target);
}
function wy(e) {
  return e.matches("html,body");
}
function Xn(e) {
  return e?.ownerDocument || document;
}
function xy(e) {
  return qt(e) && e.matches(by);
}
function Sy(e) {
  if (!e || yy()) return !0;
  try {
    return e.matches(":focus-visible");
  } catch {
    return !0;
  }
}
function Cy(e) {
  return e ? e.hasAttribute(nu) ? e : e.querySelector("[" + nu + "]") || e : null;
}
function bs(e, t, n) {
  return n === void 0 && (n = !0), e.filter((r) => {
    var s;
    return r.parentId === t && (!n || ((s = r.context) == null ? void 0 : s.open));
  }).flatMap((r) => [r, ...bs(e, r.id, n)]);
}
function jy(e) {
  return "nativeEvent" in e;
}
function Ti(e, t) {
  const n = ["mouse", "pen"];
  return n.push("", void 0), n.includes(e);
}
var ky = typeof document < "u", Ey = function() {
}, Qt = ky ? f.useLayoutEffect : Ey;
const Ry = {
  ...Ud
};
function fs(e) {
  const t = f.useRef(e);
  return Qt(() => {
    t.current = e;
  }), t;
}
const Py = Ry.useInsertionEffect, Ny = Py || ((e) => e());
function Xt(e) {
  const t = f.useRef(() => {
  });
  return Ny(() => {
    t.current = e;
  }), f.useCallback(function() {
    for (var n = arguments.length, o = new Array(n), r = 0; r < n; r++)
      o[r] = arguments[r];
    return t.current == null ? void 0 : t.current(...o);
  }, []);
}
function ru(e, t, n) {
  let {
    reference: o,
    floating: r
  } = e;
  const s = Ft(t), a = yl(t), i = vl(a), c = nn(t), u = s === "y", d = o.x + o.width / 2 - r.width / 2, m = o.y + o.height / 2 - r.height / 2, p = o[i] / 2 - r[i] / 2;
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
        y: m
      };
      break;
    case "left":
      g = {
        x: o.x - r.width,
        y: m
      };
      break;
    default:
      g = {
        x: o.x,
        y: o.y
      };
  }
  const h = sr(t);
  return h && (g[a] += p * (h === "end" ? 1 : -1) * (n && u ? -1 : 1)), g;
}
async function Ty(e, t) {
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
    elementContext: m = "floating",
    altBoundary: p = !1,
    padding: g = 0
  } = tn(t, e), h = bl(g), w = i[p ? m === "floating" ? "reference" : "floating" : m], x = An(await s.getClippingRect({
    element: (n = await (s.isElement == null ? void 0 : s.isElement(w))) == null || n ? w : w.contextElement || await (s.getDocumentElement == null ? void 0 : s.getDocumentElement(i.floating)),
    boundary: u,
    rootBoundary: d,
    strategy: c
  })), j = m === "floating" ? {
    x: o,
    y: r,
    width: a.floating.width,
    height: a.floating.height
  } : a.reference, C = await (s.getOffsetParent == null ? void 0 : s.getOffsetParent(i.floating)), k = await (s.isElement == null ? void 0 : s.isElement(C)) && await (s.getScale == null ? void 0 : s.getScale(C)) || {
    x: 1,
    y: 1
  }, P = An(s.convertOffsetParentRelativeRectToViewportRelativeRect ? await s.convertOffsetParentRelativeRectToViewportRelativeRect({
    elements: i,
    rect: j,
    offsetParent: C,
    strategy: c
  }) : j);
  return {
    top: (x.top - P.top + h.top) / k.y,
    bottom: (P.bottom - x.bottom + h.bottom) / k.y,
    left: (x.left - P.left + h.left) / k.x,
    right: (P.right - x.right + h.right) / k.x
  };
}
const My = 50, Ay = async (e, t, n) => {
  const {
    placement: o = "bottom",
    strategy: r = "absolute",
    middleware: s = [],
    platform: a
  } = n, i = a.detectOverflow ? a : {
    ...a,
    detectOverflow: Ty
  }, c = await (a.isRTL == null ? void 0 : a.isRTL(t));
  let u = await a.getElementRects({
    reference: e,
    floating: t,
    strategy: r
  }), {
    x: d,
    y: m
  } = ru(u, o, c), p = o, g = 0;
  const h = {};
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
      data: P,
      reset: M
    } = await j({
      x: d,
      y: m,
      initialPlacement: o,
      placement: p,
      strategy: r,
      middlewareData: h,
      rects: u,
      platform: i,
      elements: {
        reference: e,
        floating: t
      }
    });
    d = C ?? d, m = k ?? m, h[x] = {
      ...h[x],
      ...P
    }, M && g < My && (g++, typeof M == "object" && (M.placement && (p = M.placement), M.rects && (u = M.rects === !0 ? await a.getElementRects({
      reference: e,
      floating: t,
      strategy: r
    }) : M.rects), {
      x: d,
      y: m
    } = ru(u, p, c)), v = -1);
  }
  return {
    x: d,
    y: m,
    placement: p,
    strategy: r,
    middlewareData: h
  };
}, Iy = (e) => ({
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
    const m = bl(d), p = {
      x: n,
      y: o
    }, g = yl(r), h = vl(g), v = await a.getDimensions(u), w = g === "y", x = w ? "top" : "left", j = w ? "bottom" : "right", C = w ? "clientHeight" : "clientWidth", k = s.reference[h] + s.reference[g] - p[g] - s.floating[h], P = p[g] - s.reference[g], M = await (a.getOffsetParent == null ? void 0 : a.getOffsetParent(u));
    let D = M ? M[C] : 0;
    (!D || !await (a.isElement == null ? void 0 : a.isElement(M))) && (D = i.floating[C] || s.floating[h]);
    const b = k / 2 - P / 2, T = D / 2 - v[h] / 2 - 1, $ = Ut(m[x], T), F = Ut(m[j], T), B = D - v[h] - F, z = D / 2 - v[h] / 2 + b, L = wf($, z, B), V = !c.arrow && sr(r) != null && z !== L && s.reference[h] / 2 - (z < $ ? $ : F) - v[h] / 2 < 0, A = V ? z < $ ? z - $ : z - B : 0;
    return {
      [g]: p[g] + A,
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
}), Ly = function(e) {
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
        crossAxis: m = !0,
        fallbackPlacements: p,
        fallbackStrategy: g = "bestFit",
        fallbackAxisSideDirection: h = "none",
        flipAlignment: v = !0,
        ...w
      } = tn(e, t);
      if ((n = s.arrow) != null && n.alignmentOffset)
        return {};
      const x = nn(r), j = Ft(i), C = nn(i) === i, k = await (c.isRTL == null ? void 0 : c.isRTL(u.floating)), P = p || (C || !v ? [$s(i)] : ly(i)), M = h !== "none";
      !p && M && P.push(...fy(i, v, h, k));
      const D = [i, ...P], b = await c.detectOverflow(t, w), T = [];
      let $ = ((o = s.flip) == null ? void 0 : o.overflows) || [];
      if (d && T.push(b[x]), m) {
        const L = iy(r, a, k);
        T.push(b[L[0]], b[L[1]]);
      }
      if ($ = [...$, {
        placement: r,
        overflows: T
      }], !T.every((L) => L <= 0)) {
        var F, B;
        const L = (((F = s.flip) == null ? void 0 : F.index) || 0) + 1, V = D[L];
        if (V && (!(m === "alignment" ? j !== Ft(V) : !1) || // We leave the current main axis only if every placement on that axis
        // overflows the main axis.
        $.every((N) => Ft(N.placement) === j ? N.overflows[0] > 0 : !0)))
          return {
            data: {
              index: L,
              overflows: $
            },
            reset: {
              placement: V
            }
          };
        let A = (B = $.filter((R) => R.overflows[0] <= 0).sort((R, N) => R.overflows[1] - N.overflows[1])[0]) == null ? void 0 : B.placement;
        if (!A)
          switch (g) {
            case "bestFit": {
              var z;
              const R = (z = $.filter((N) => {
                if (M) {
                  const O = Ft(N.placement);
                  return O === j || // Create a bias to the `y` side axis due to horizontal
                  // reading directions favoring greater width.
                  O === "y";
                }
                return !0;
              }).map((N) => [N.placement, N.overflows.filter((O) => O > 0).reduce((O, I) => O + I, 0)]).sort((N, O) => N[1] - O[1])[0]) == null ? void 0 : z[0];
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
function su(e, t) {
  return {
    top: e.top - t.height,
    right: e.right - t.width,
    bottom: e.bottom - t.height,
    left: e.left - t.width
  };
}
function au(e) {
  return sy.some((t) => e[t] >= 0);
}
const Dy = function(e) {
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
          }), i = su(a, n.reference);
          return {
            data: {
              referenceHiddenOffsets: i,
              referenceHidden: au(i)
            }
          };
        }
        case "escaped": {
          const a = await o.detectOverflow(t, {
            ...s,
            altBoundary: !0
          }), i = su(a, n.floating);
          return {
            data: {
              escapedOffsets: i,
              escaped: au(i)
            }
          };
        }
        default:
          return {};
      }
    }
  };
};
function xf(e) {
  const t = Ut(...e.map((s) => s.left)), n = Ut(...e.map((s) => s.top)), o = Mt(...e.map((s) => s.right)), r = Mt(...e.map((s) => s.bottom));
  return {
    x: t,
    y: n,
    width: o - t,
    height: r - n
  };
}
function Oy(e) {
  const t = e.slice().sort((r, s) => r.y - s.y), n = [];
  let o = null;
  for (let r = 0; r < t.length; r++) {
    const s = t[r];
    !o || s.y - o.y > o.height / 2 ? n.push([s]) : n[n.length - 1].push(s), o = s;
  }
  return n.map((r) => An(xf(r)));
}
const $y = function(e) {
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
      const m = Oy(d), p = An(xf(d)), g = bl(i);
      function h() {
        if (m.length === 2 && (m[0].left > m[1].right || m[1].left > m[0].right) && c != null && u != null)
          return m.find((w) => c > w.left - g.left && c < w.right + g.right && u > w.top - g.top && u < w.bottom + g.bottom) || p;
        if (m.length >= 2) {
          if (Ft(n) === "y") {
            const M = m[0], D = m[m.length - 1], b = nn(n) === "top", T = M.top, $ = D.bottom, F = b ? M.left : D.left, B = b ? M.right : D.right;
            return An({
              x: F,
              y: T,
              width: B - F,
              height: $ - T
            });
          }
          const w = nn(n) === "left", x = Mt(...m.map((M) => M.right)), j = Ut(...m.map((M) => M.left)), C = m.filter((M) => w ? M.left === j : M.right === x), k = C[0].top, P = C[C.length - 1].bottom;
          return An({
            x: j,
            y: k,
            width: x - j,
            height: P - k
          });
        }
        return p;
      }
      const v = await s.getElementRects({
        reference: {
          getBoundingClientRect: h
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
}, Sf = /* @__PURE__ */ new Set(["left", "top"]);
async function _y(e, t) {
  const {
    placement: n,
    platform: o,
    elements: r
  } = e, s = await (o.isRTL == null ? void 0 : o.isRTL(r.floating)), a = nn(n), i = sr(n), c = Ft(n) === "y", u = Sf.has(a) ? -1 : 1, d = s && c ? -1 : 1, m = tn(t, e);
  let {
    mainAxis: p,
    crossAxis: g,
    alignmentAxis: h
  } = typeof m == "number" ? {
    mainAxis: m,
    crossAxis: 0,
    alignmentAxis: null
  } : {
    mainAxis: m.mainAxis || 0,
    crossAxis: m.crossAxis || 0,
    alignmentAxis: m.alignmentAxis
  };
  return i && typeof h == "number" && (g = i === "end" ? h * -1 : h), c ? {
    x: g * d,
    y: p * u
  } : {
    x: p * u,
    y: g * d
  };
}
const zy = function(e) {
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
      } = t, c = await _y(t, e);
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
}, Fy = function(e) {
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
      }, m = await s.detectOverflow(t, u), p = Ft(r), g = gl(p);
      let h = d[g], v = d[p];
      const w = (j, C) => wf(C + m[j === "y" ? "top" : "left"], C, C - m[j === "y" ? "bottom" : "right"]);
      a && (h = w(g, h)), i && (v = w(p, v));
      const x = c.fn({
        ...t,
        [g]: h,
        [p]: v
      });
      return {
        ...x,
        data: {
          x: x.x - n,
          y: x.y - o,
          enabled: {
            [g]: a,
            [p]: i
          }
        }
      };
    }
  };
}, By = function(e) {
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
        crossAxis: m = !0
      } = tn(e, t), p = {
        x: r,
        y: s
      }, g = Ft(a), h = gl(g);
      let v = p[h], w = p[g];
      const x = tn(u, t), j = typeof x == "number" ? {
        mainAxis: x,
        crossAxis: 0
      } : {
        mainAxis: (n = x.mainAxis) != null ? n : 0,
        crossAxis: (o = x.crossAxis) != null ? o : 0
      };
      if (d) {
        const P = h === "y" ? "height" : "width", M = i.reference[h] - i.floating[P] + j.mainAxis, D = i.reference[h] + i.reference[P] - j.mainAxis;
        v < M ? v = M : v > D && (v = D);
      }
      if (m) {
        var C, k;
        const P = h === "y" ? "width" : "height", M = Sf.has(nn(a)), D = i.reference[g] - i.floating[P] + (M && ((C = c.offset) == null ? void 0 : C[g]) || 0) + (M ? 0 : j.crossAxis), b = i.reference[g] + i.reference[P] + (M ? 0 : ((k = c.offset) == null ? void 0 : k[g]) || 0) - (M ? j.crossAxis : 0);
        w < D ? w = D : w > b && (w = b);
      }
      return {
        [h]: v,
        [g]: w
      };
    }
  };
}, Vy = function(e) {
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
      } = tn(e, t), c = await r.detectOverflow(t, i), u = nn(n), d = sr(n), m = Ft(n) === "y", {
        width: p,
        height: g
      } = o.floating;
      let h, v;
      u === "top" || u === "bottom" ? (h = u, v = d === (await (r.isRTL == null ? void 0 : r.isRTL(s.floating)) ? "start" : "end") ? "left" : "right") : (v = u, h = d === "end" ? "top" : "bottom");
      const w = g - c.top - c.bottom, x = p - c.left - c.right, j = Ut(g - c[h], w), C = Ut(p - c[v], x), k = t.middlewareData.shift, P = !k;
      let M = j, D = C;
      k != null && k.enabled.x && (D = x), k != null && k.enabled.y && (M = w), P && !d && (m ? D = p - 2 * Mt(c.left, c.right) : M = g - 2 * Mt(c.top, c.bottom)), await a({
        ...t,
        availableWidth: D,
        availableHeight: M
      });
      const b = await r.getDimensions(s.floating);
      return p !== b.width || g !== b.height ? {
        reset: {
          rects: !0
        }
      } : {};
    }
  };
};
function Cf(e) {
  const t = Wt(e);
  let n = parseFloat(t.width) || 0, o = parseFloat(t.height) || 0;
  const r = qt(e), s = r ? e.offsetWidth : n, a = r ? e.offsetHeight : o, i = Os(n) !== s || Os(o) !== a;
  return i && (n = s, o = a), {
    width: n,
    height: o,
    $: i
  };
}
function wl(e) {
  return _e(e) ? e : e.contextElement;
}
function Oo(e) {
  const t = wl(e);
  if (!qt(t))
    return pn(1);
  const n = t.getBoundingClientRect(), {
    width: o,
    height: r,
    $: s
  } = Cf(t);
  let a = (s ? Os(n.width) : n.width) / o, i = (s ? Os(n.height) : n.height) / r;
  return (!a || !Number.isFinite(a)) && (a = 1), (!i || !Number.isFinite(i)) && (i = 1), {
    x: a,
    y: i
  };
}
const Hy = /* @__PURE__ */ pn(0);
function jf(e) {
  const t = ut(e);
  return !ra() || !t.visualViewport ? Hy : {
    x: t.visualViewport.offsetLeft,
    y: t.visualViewport.offsetTop
  };
}
function Wy(e, t, n) {
  return t === void 0 && (t = !1), !!n && t && n === ut(e);
}
function io(e, t, n, o) {
  t === void 0 && (t = !1), n === void 0 && (n = !1);
  const r = e.getBoundingClientRect(), s = wl(e);
  let a = pn(1);
  t && (o ? _e(o) && (a = Oo(o)) : a = Oo(e));
  const i = Wy(s, n, o) ? jf(s) : pn(0);
  let c = (r.left + i.x) / a.x, u = (r.top + i.y) / a.y, d = r.width / a.x, m = r.height / a.y;
  if (s && o) {
    const p = ut(s), g = _e(o) ? ut(o) : o;
    let h = p, v = Pi(h);
    for (; v && g !== h; ) {
      const w = Oo(v), x = v.getBoundingClientRect(), j = Wt(v), C = x.left + (v.clientLeft + parseFloat(j.paddingLeft)) * w.x, k = x.top + (v.clientTop + parseFloat(j.paddingTop)) * w.y;
      c *= w.x, u *= w.y, d *= w.x, m *= w.y, c += C, u += k, h = ut(v), v = Pi(h);
    }
  }
  return An({
    width: d,
    height: m,
    x: c,
    y: u
  });
}
function aa(e, t) {
  const n = sa(e).scrollLeft;
  return t ? t.left + n : io(vn(e)).left + n;
}
function kf(e, t) {
  const n = e.getBoundingClientRect(), o = n.left + t.scrollLeft - aa(e, n), r = n.top + t.scrollTop;
  return {
    x: o,
    y: r
  };
}
function Uy(e) {
  let {
    elements: t,
    rect: n,
    offsetParent: o,
    strategy: r
  } = e;
  const s = r === "fixed", a = vn(o), i = t ? oa(t.floating) : !1;
  if (o === a || i && s)
    return n;
  let c = {
    scrollLeft: 0,
    scrollTop: 0
  }, u = pn(1);
  const d = pn(0), m = qt(o);
  if ((m || !s) && ((rr(o) !== "body" || na(a)) && (c = sa(o)), m)) {
    const g = io(o);
    u = Oo(o), d.x = g.x + o.clientLeft, d.y = g.y + o.clientTop;
  }
  const p = a && !m && !s ? kf(a, c) : pn(0);
  return {
    width: n.width * u.x,
    height: n.height * u.y,
    x: n.x * u.x - c.scrollLeft * u.x + d.x + p.x,
    y: n.y * u.y - c.scrollTop * u.y + d.y + p.y
  };
}
function qy(e) {
  return e.getClientRects ? Array.from(e.getClientRects()) : [];
}
function Ky(e) {
  const t = sa(e), n = e.ownerDocument.body, o = Mt(e.scrollWidth, e.clientWidth, n.scrollWidth, n.clientWidth), r = Mt(e.scrollHeight, e.clientHeight, n.scrollHeight, n.clientHeight);
  let s = -t.scrollLeft + aa(e);
  const a = -t.scrollTop;
  return Wt(n).direction === "rtl" && (s += Mt(e.clientWidth, n.clientWidth) - o), {
    width: o,
    height: r,
    x: s,
    y: a
  };
}
const Yy = 25;
function Xy(e, t, n) {
  n === void 0 && (n = "viewport");
  const o = n === "layoutViewport", r = ut(e), s = vn(e), a = r.visualViewport;
  let i = s.clientWidth, c = s.clientHeight, u = 0, d = 0;
  if (a) {
    const p = !ra() || t === "fixed";
    o ? p || (u = -a.offsetLeft, d = -a.offsetTop) : (i = a.width, c = a.height, p && (u = a.offsetLeft, d = a.offsetTop));
  }
  if (aa(s) <= 0) {
    const p = s.ownerDocument, g = p.body, h = getComputedStyle(g), v = p.compatMode === "CSS1Compat" && parseFloat(h.marginLeft) + parseFloat(h.marginRight) || 0, w = Math.abs(s.clientWidth - g.clientWidth - v), x = getComputedStyle(s).scrollbarGutter === "stable both-edges" ? w / 2 : w;
    x <= Yy && (i -= x);
  }
  return {
    width: i,
    height: c,
    x: u,
    y: d
  };
}
function Gy(e, t) {
  const n = io(e, !0, t === "fixed"), o = n.top + e.clientTop, r = n.left + e.clientLeft, s = Oo(e), a = e.clientWidth * s.x, i = e.clientHeight * s.y, c = r * s.x, u = o * s.y;
  return {
    width: a,
    height: i,
    x: c,
    y: u
  };
}
function iu(e, t, n) {
  let o;
  if (t === "viewport" || t === "layoutViewport")
    o = Xy(e, n, t);
  else if (t === "document")
    o = Ky(vn(e));
  else if (_e(t))
    o = Gy(t, n);
  else {
    const r = jf(e);
    o = {
      x: t.x - r.x,
      y: t.y - r.y,
      width: t.width,
      height: t.height
    };
  }
  return An(o);
}
function Zy(e, t) {
  const n = t.get(e);
  if (n)
    return n;
  let o = fn(e, [], !1).filter((i) => _e(i) && rr(i) !== "body"), r = null;
  const s = Wt(e).position === "fixed";
  let a = s ? On(e) : e;
  for (; _e(a) && !Mn(a); ) {
    const i = Wt(a), c = hl(a), u = r ? r.position : s ? "fixed" : "";
    !c && (u === "fixed" || u === "absolute" && i.position === "static") ? o = o.filter((m) => m !== a) : r = i, a = On(a);
  }
  return t.set(e, o), o;
}
function Jy(e) {
  let {
    element: t,
    boundary: n,
    rootBoundary: o,
    strategy: r
  } = e;
  const a = [...n === "clippingAncestors" ? oa(t) ? [] : Zy(t, this._c) : [].concat(n), o], i = iu(t, a[0], r);
  let c = i.top, u = i.right, d = i.bottom, m = i.left;
  for (let p = 1; p < a.length; p++) {
    const g = iu(t, a[p], r);
    c = Mt(g.top, c), u = Ut(g.right, u), d = Ut(g.bottom, d), m = Mt(g.left, m);
  }
  return {
    width: u - m,
    height: d - c,
    x: m,
    y: c
  };
}
function Qy(e) {
  const {
    width: t,
    height: n
  } = Cf(e);
  return {
    width: t,
    height: n
  };
}
function eb(e, t, n) {
  const o = qt(t), r = vn(t), s = n === "fixed", a = io(e, !0, s, t);
  let i = {
    scrollLeft: 0,
    scrollTop: 0
  };
  const c = pn(0);
  if ((o || !s) && ((rr(t) !== "body" || na(r)) && (i = sa(t)), o)) {
    const p = io(t, !0, s, t);
    c.x = p.x + t.clientLeft, c.y = p.y + t.clientTop;
  }
  !o && r && (c.x = aa(r));
  const u = r && !o && !s ? kf(r, i) : pn(0), d = a.left + i.scrollLeft - c.x - u.x, m = a.top + i.scrollTop - c.y - u.y;
  return {
    x: d,
    y: m,
    width: a.width,
    height: a.height
  };
}
function qa(e) {
  return Wt(e).position === "static";
}
function lu(e, t) {
  if (!qt(e) || Wt(e).position === "fixed")
    return null;
  if (t)
    return t(e);
  let n = e.offsetParent;
  return vn(e) === n && (n = n.ownerDocument.body), n;
}
function Ef(e, t) {
  const n = ut(e);
  if (oa(e))
    return n;
  if (!qt(e)) {
    let r = On(e);
    for (; r && !Mn(r); ) {
      if (_e(r) && !qa(r))
        return r;
      r = On(r);
    }
    return n;
  }
  let o = lu(e, t);
  for (; o && ty(o) && qa(o); )
    o = lu(o, t);
  return o && Mn(o) && qa(o) && !hl(o) ? n : o || ry(e) || n;
}
const tb = async function(e) {
  const t = this.getOffsetParent || Ef, n = this.getDimensions, o = await n(e.floating);
  return {
    reference: eb(e.reference, await t(e.floating), e.strategy),
    floating: {
      x: 0,
      y: 0,
      width: o.width,
      height: o.height
    }
  };
};
function nb(e) {
  return Wt(e).direction === "rtl";
}
const ob = {
  convertOffsetParentRelativeRectToViewportRelativeRect: Uy,
  getDocumentElement: vn,
  getClippingRect: Jy,
  getOffsetParent: Ef,
  getElementRects: tb,
  getClientRects: qy,
  getDimensions: Qy,
  getScale: Oo,
  isElement: _e,
  isRTL: nb
};
function Rf(e, t) {
  return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function rb(e, t, n) {
  let o = null, r;
  const s = vn(e);
  function a() {
    var d;
    clearTimeout(r), (d = o) == null || d.disconnect(), o = null;
  }
  function i(d, m) {
    d === void 0 && (d = !1), m === void 0 && (m = 1), a();
    const p = e.getBoundingClientRect(), {
      left: g,
      top: h,
      width: v,
      height: w
    } = p;
    if (d || t(), !v || !w)
      return;
    const x = ds(h), j = ds(s.clientWidth - (g + v)), C = ds(s.clientHeight - (h + w)), k = ds(g), M = {
      rootMargin: -x + "px " + -j + "px " + -C + "px " + -k + "px",
      threshold: Mt(0, Ut(1, m)) || 1
    };
    let D = !0;
    function b(T) {
      const $ = T[0].intersectionRatio;
      if (!Rf(p, e.getBoundingClientRect()))
        return i();
      if ($ !== m) {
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
function Mi(e, t, n, o) {
  o === void 0 && (o = {});
  const {
    ancestorScroll: r = !0,
    ancestorResize: s = !0,
    elementResize: a = typeof ResizeObserver == "function",
    layoutShift: i = typeof IntersectionObserver == "function",
    animationFrame: c = !1
  } = o, u = wl(e), d = r || s ? [...u ? fn(u) : [], ...t ? fn(t) : []] : [];
  d.forEach((x) => {
    r && x.addEventListener("scroll", n), s && x.addEventListener("resize", n);
  });
  const m = u && i ? rb(u, n, s) : null;
  let p = -1, g = null;
  a && (g = new ResizeObserver((x) => {
    let [j] = x;
    j && j.target === u && g && t && (g.unobserve(t), cancelAnimationFrame(p), p = requestAnimationFrame(() => {
      var C;
      (C = g) == null || C.observe(t);
    })), n();
  }), u && !c && g.observe(u), t && g.observe(t));
  let h, v = c ? io(e) : null;
  c && w();
  function w() {
    const x = io(e);
    v && !Rf(v, x) && n(), v = x, h = requestAnimationFrame(w);
  }
  return n(), () => {
    var x;
    d.forEach((j) => {
      r && j.removeEventListener("scroll", n), s && j.removeEventListener("resize", n);
    }), m?.(), (x = g) == null || x.disconnect(), g = null, c && cancelAnimationFrame(h);
  };
}
const sb = zy, ab = Fy, ib = Ly, lb = Vy, cb = Dy, cu = Iy, ub = $y, db = By, fb = (e, t, n) => {
  const o = /* @__PURE__ */ new Map(), r = n ?? {}, s = {
    ...ob,
    ...r.platform,
    _c: o
  };
  return Ay(e, t, {
    ...r,
    platform: s
  });
};
var pb = typeof document < "u", mb = function() {
}, ws = pb ? f.useLayoutEffect : mb;
function _s(e, t) {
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
        if (!_s(e[o], t[o]))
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
      if (!(s === "_owner" && e.$$typeof) && !_s(e[s], t[s]))
        return !1;
    }
    return !0;
  }
  return e !== e && t !== t;
}
function Pf(e) {
  return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function uu(e, t) {
  const n = Pf(e);
  return Math.round(t * n) / n;
}
function Ka(e) {
  const t = f.useRef(e);
  return ws(() => {
    t.current = e;
  }), t;
}
function hb(e) {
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
  } = e, [d, m] = f.useState({
    x: 0,
    y: 0,
    strategy: n,
    placement: t,
    middlewareData: {},
    isPositioned: !1
  }), [p, g] = f.useState(o);
  _s(p, o) || g(o);
  const [h, v] = f.useState(null), [w, x] = f.useState(null), j = f.useCallback((N) => {
    N !== M.current && (M.current = N, v(N));
  }, []), C = f.useCallback((N) => {
    N !== D.current && (D.current = N, x(N));
  }, []), k = s || h, P = a || w, M = f.useRef(null), D = f.useRef(null), b = f.useRef(d), T = c != null, $ = Ka(c), F = Ka(r), B = Ka(u), z = f.useCallback(() => {
    if (!M.current || !D.current)
      return;
    const N = {
      placement: t,
      strategy: n,
      middleware: p
    };
    F.current && (N.platform = F.current), fb(M.current, D.current, N).then((O) => {
      const I = {
        ...O,
        // The floating element's position may be recomputed while it's closed
        // but still mounted (such as when transitioning out). To ensure
        // `isPositioned` will be `false` initially on the next open, avoid
        // setting it to `true` when `open === false` (must be specified).
        isPositioned: B.current !== !1
      };
      L.current && !_s(b.current, I) && (b.current = I, Jt.flushSync(() => {
        m(I);
      }));
    });
  }, [p, t, n, F, B]);
  ws(() => {
    u === !1 && b.current.isPositioned && (b.current.isPositioned = !1, m((N) => ({
      ...N,
      isPositioned: !1
    })));
  }, [u]);
  const L = f.useRef(!1);
  ws(() => (L.current = !0, () => {
    L.current = !1;
  }), []), ws(() => {
    if (k && (M.current = k), P && (D.current = P), k && P) {
      if ($.current)
        return $.current(k, P, z);
      z();
    }
  }, [k, P, z, $, T]);
  const V = f.useMemo(() => ({
    reference: M,
    floating: D,
    setReference: j,
    setFloating: C
  }), [j, C]), A = f.useMemo(() => ({
    reference: k,
    floating: P
  }), [k, P]), R = f.useMemo(() => {
    const N = {
      position: n,
      left: 0,
      top: 0
    };
    if (!A.floating)
      return N;
    const O = uu(A.floating, d.x), I = uu(A.floating, d.y);
    return i ? {
      ...N,
      transform: "translate(" + O + "px, " + I + "px)",
      ...Pf(A.floating) >= 1.5 && {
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
    floatingStyles: R
  }), [d, z, V, A, R]);
}
const gb = (e) => {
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
      return o && t(o) ? o.current != null ? cu({
        element: o.current,
        padding: r
      }).fn(n) : {} : o ? cu({
        element: o,
        padding: r
      }).fn(n) : {};
    }
  };
}, Nf = (e, t) => {
  const n = sb(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, xl = (e, t) => {
  const n = ab(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, vb = (e, t) => ({
  fn: db(e).fn,
  options: [e, t]
}), Ai = (e, t) => {
  const n = ib(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, yb = (e, t) => {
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
}, Cr = (e, t) => {
  const n = ub(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, Tf = (e, t) => {
  const n = gb(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
};
function Mf(e) {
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
const wb = "data-floating-ui-focusable", du = "active", fu = "selected", xb = {
  ...Ud
};
let pu = !1, Sb = 0;
const mu = () => (
  // Ensure the id is unique with multiple independent versions of Floating UI
  // on <React 18
  "floating-ui-" + Math.random().toString(36).slice(2, 6) + Sb++
);
function Cb() {
  const [e, t] = f.useState(() => pu ? mu() : void 0);
  return Qt(() => {
    e == null && t(mu());
  }, []), f.useEffect(() => {
    pu = !0;
  }, []), e;
}
const jb = xb.useId, Af = jb || Cb;
function kb() {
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
const Eb = /* @__PURE__ */ f.createContext(null), Rb = /* @__PURE__ */ f.createContext(null), Sl = () => {
  var e;
  return ((e = f.useContext(Eb)) == null ? void 0 : e.id) || null;
}, Cl = () => f.useContext(Rb);
function jl(e) {
  return "data-floating-ui-" + e;
}
function gt(e) {
  e.current !== -1 && (clearTimeout(e.current), e.current = -1);
}
const hu = /* @__PURE__ */ jl("safe-polygon");
function xs(e, t, n) {
  if (n && !Ti(n))
    return 0;
  if (typeof e == "number")
    return e;
  if (typeof e == "function") {
    const o = e();
    return typeof o == "number" ? o : o?.[t];
  }
  return e?.[t];
}
function Ya(e) {
  return typeof e == "function" ? e() : e;
}
function Pb(e, t) {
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
    restMs: m = 0,
    move: p = !0
  } = t, g = Cl(), h = Sl(), v = fs(u), w = fs(c), x = fs(n), j = fs(m), C = f.useRef(), k = f.useRef(-1), P = f.useRef(), M = f.useRef(-1), D = f.useRef(!0), b = f.useRef(!1), T = f.useRef(() => {
  }), $ = f.useRef(!1), F = Xt(() => {
    var R;
    const N = (R = r.current.openEvent) == null ? void 0 : R.type;
    return N?.includes("mouse") && N !== "mousedown";
  });
  f.useEffect(() => {
    if (!i) return;
    function R(N) {
      let {
        open: O
      } = N;
      O || (gt(k), gt(M), D.current = !0, $.current = !1);
    }
    return s.on("openchange", R), () => {
      s.off("openchange", R);
    };
  }, [i, s]), f.useEffect(() => {
    if (!i || !v.current || !n) return;
    function R(O) {
      F() && o(!1, O, "hover");
    }
    const N = Xn(a.floating).documentElement;
    return N.addEventListener("mouseleave", R), () => {
      N.removeEventListener("mouseleave", R);
    };
  }, [a.floating, n, o, i, v, F]);
  const B = f.useCallback(function(R, N, O) {
    N === void 0 && (N = !0), O === void 0 && (O = "hover");
    const I = xs(w.current, "close", C.current);
    I && !P.current ? (gt(k), k.current = window.setTimeout(() => o(!1, R, O), I)) : N && (gt(k), o(!1, R, O));
  }, [w, o]), z = Xt(() => {
    T.current(), P.current = void 0;
  }), L = Xt(() => {
    if (b.current) {
      const R = Xn(a.floating).body;
      R.style.pointerEvents = "", R.removeAttribute(hu), b.current = !1;
    }
  }), V = Xt(() => r.current.openEvent ? ["click", "mousedown"].includes(r.current.openEvent.type) : !1);
  f.useEffect(() => {
    if (!i) return;
    function R(H) {
      if (gt(k), D.current = !1, d && !Ti(C.current) || Ya(j.current) > 0 && !xs(w.current, "open"))
        return;
      const W = xs(w.current, "open", C.current);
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
      const W = Xn(a.floating);
      if (gt(M), $.current = !1, v.current && r.current.floatingContext) {
        n || gt(k), P.current = v.current({
          ...r.current.floatingContext,
          tree: g,
          x: H.clientX,
          y: H.clientY,
          onClose() {
            L(), z(), V() || B(H, !0, "safe-polygon");
          }
        });
        const ee = P.current;
        W.addEventListener("mousemove", ee), T.current = () => {
          W.removeEventListener("mousemove", ee);
        };
        return;
      }
      (C.current !== "touch" || !Mr(a.floating, H.relatedTarget)) && B(H);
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
      return n && H.addEventListener("mouseleave", O), p && H.addEventListener("mousemove", R, {
        once: !0
      }), H.addEventListener("mouseenter", R), H.addEventListener("mouseleave", N), W && (W.addEventListener("mouseleave", O), W.addEventListener("mouseenter", I), W.addEventListener("mouseleave", _)), () => {
        n && H.removeEventListener("mouseleave", O), p && H.removeEventListener("mousemove", R), H.removeEventListener("mouseenter", R), H.removeEventListener("mouseleave", N), W && (W.removeEventListener("mouseleave", O), W.removeEventListener("mouseenter", I), W.removeEventListener("mouseleave", _));
      };
    }
  }, [a, i, e, d, p, B, z, L, o, n, x, g, w, v, r, V, j]), Qt(() => {
    var R;
    if (i && n && (R = v.current) != null && (R = R.__options) != null && R.blockPointerEvents && F()) {
      b.current = !0;
      const O = a.floating;
      if (_e(a.domReference) && O) {
        var N;
        const I = Xn(a.floating).body;
        I.setAttribute(hu, "");
        const _ = a.domReference, H = g == null || (N = g.nodesRef.current.find((W) => W.id === h)) == null || (N = N.context) == null ? void 0 : N.elements.floating;
        return H && (H.style.pointerEvents = ""), I.style.pointerEvents = "none", _.style.pointerEvents = "auto", O.style.pointerEvents = "auto", () => {
          I.style.pointerEvents = "", _.style.pointerEvents = "", O.style.pointerEvents = "";
        };
      }
    }
  }, [i, n, h, a, g, v, F]), Qt(() => {
    n || (C.current = void 0, $.current = !1, z(), L());
  }, [n, z, L]), f.useEffect(() => () => {
    z(), gt(k), gt(M), L();
  }, [i, a.domReference, z, L]);
  const A = f.useMemo(() => {
    function R(N) {
      C.current = N.pointerType;
    }
    return {
      onPointerDown: R,
      onPointerEnter: R,
      onMouseMove(N) {
        const {
          nativeEvent: O
        } = N;
        function I() {
          !D.current && !x.current && o(!0, O, "hover");
        }
        d && !Ti(C.current) || n || Ya(j.current) === 0 || $.current && N.movementX ** 2 + N.movementY ** 2 < 2 || (gt(M), C.current === "touch" ? I() : ($.current = !0, M.current = window.setTimeout(I, Ya(j.current))));
      }
    };
  }, [d, o, n, x, j]);
  return f.useMemo(() => i ? {
    reference: A
  } : {}, [i, A]);
}
const Ii = () => {
}, If = /* @__PURE__ */ f.createContext({
  delay: 0,
  initialDelay: 0,
  timeoutMs: 0,
  currentId: null,
  setCurrentId: Ii,
  setState: Ii,
  isInstantPhase: !1
}), Nb = () => f.useContext(If);
function Tb(e) {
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
  }, [r.currentId, r.isInstantPhase]), /* @__PURE__ */ l.jsx(If.Provider, {
    value: f.useMemo(() => ({
      ...r,
      setState: s,
      setCurrentId: i
    }), [r, i]),
    children: t
  });
}
function Mb(e, t) {
  t === void 0 && (t = {});
  const {
    open: n,
    onOpenChange: o,
    floatingId: r
  } = e, {
    id: s,
    enabled: a = !0
  } = t, i = s ?? r, c = Nb(), {
    currentId: u,
    setCurrentId: d,
    initialDelay: m,
    setState: p,
    timeoutMs: g
  } = c;
  return Qt(() => {
    a && u && (p({
      delay: {
        open: 1,
        close: xs(m, "close")
      }
    }), u !== i && o(!1));
  }, [a, i, o, p, u, m]), Qt(() => {
    function h() {
      o(!1), p({
        delay: m,
        currentId: null
      });
    }
    if (a && u && !n && u === i) {
      if (g) {
        const v = window.setTimeout(h, g);
        return () => {
          clearTimeout(v);
        };
      }
      h();
    }
  }, [a, n, p, u, i, o, m, g]), Qt(() => {
    a && (d === Ii || !n || d(i));
  }, [a, n, d, i]), c;
}
function Xa(e, t) {
  if (!e || !t)
    return !1;
  const n = t.getRootNode == null ? void 0 : t.getRootNode();
  if (e.contains(t))
    return !0;
  if (n && Ds(n)) {
    let o = t;
    for (; o; ) {
      if (e === o)
        return !0;
      o = o.parentNode || o.host;
    }
  }
  return !1;
}
function Ab(e) {
  return "composedPath" in e ? e.composedPath()[0] : e.target;
}
const Ib = {
  pointerdown: "onPointerDown",
  mousedown: "onMouseDown",
  click: "onClick"
}, Lb = {
  pointerdown: "onPointerDownCapture",
  mousedown: "onMouseDownCapture",
  click: "onClickCapture"
}, gu = (e) => {
  var t, n;
  return {
    escapeKey: typeof e == "boolean" ? e : (t = e?.escapeKey) != null ? t : !1,
    outsidePress: typeof e == "boolean" ? e : (n = e?.outsidePress) != null ? n : !0
  };
};
function Db(e, t) {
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
    referencePressEvent: m = "pointerdown",
    ancestorScroll: p = !1,
    bubbles: g,
    capture: h
  } = t, v = Cl(), w = Xt(typeof c == "function" ? c : () => !1), x = typeof c == "function" ? w : c, j = f.useRef(!1), {
    escapeKey: C,
    outsidePress: k
  } = gu(g), {
    escapeKey: P,
    outsidePress: M
  } = gu(h), D = f.useRef(!1), b = Xt((L) => {
    var V;
    if (!n || !a || !i || L.key !== "Escape" || D.current)
      return;
    const A = (V = s.current.floatingContext) == null ? void 0 : V.nodeId, R = v ? bs(v.nodesRef.current, A) : [];
    if (!C && (L.stopPropagation(), R.length > 0)) {
      let N = !0;
      if (R.forEach((O) => {
        var I;
        if ((I = O.context) != null && I.open && !O.context.dataRef.current.__escapeKeyBubbles) {
          N = !1;
          return;
        }
      }), !N)
        return;
    }
    o(!1, jy(L) ? L.nativeEvent : L, "escape-key");
  }), T = Xt((L) => {
    var V;
    const A = () => {
      var R;
      b(L), (R = Ao(L)) == null || R.removeEventListener("keydown", A);
    };
    (V = Ao(L)) == null || V.addEventListener("keydown", A);
  }), $ = Xt((L) => {
    var V;
    const A = s.current.insideReactTree;
    s.current.insideReactTree = !1;
    const R = j.current;
    if (j.current = !1, u === "click" && R || A || typeof x == "function" && !x(L))
      return;
    const N = Ao(L), O = "[" + jl("inert") + "]", I = Xn(r.floating).querySelectorAll(O);
    let _ = _e(N) ? N : null;
    for (; _ && !Mn(_); ) {
      const ee = On(_);
      if (Mn(ee) || !_e(ee))
        break;
      _ = ee;
    }
    if (I.length && _e(N) && !wy(N) && // Clicked on a direct ancestor (e.g. FloatingOverlay).
    !Mr(N, r.floating) && // If the target root element contains none of the markers, then the
    // element was injected after the floating element rendered.
    Array.from(I).every((ee) => !Mr(_, ee)))
      return;
    if (qt(N) && z) {
      const ee = Mn(N), re = Wt(N), Q = /auto|scroll/, J = ee || Q.test(re.overflowX), U = ee || Q.test(re.overflowY), K = J && N.clientWidth > 0 && N.scrollWidth > N.clientWidth, ae = U && N.clientHeight > 0 && N.scrollHeight > N.clientHeight, me = re.direction === "rtl", se = ae && (me ? L.offsetX <= N.offsetWidth - N.clientWidth : L.offsetX > N.clientWidth), xe = K && L.offsetY > N.clientHeight;
      if (se || xe)
        return;
    }
    const H = (V = s.current.floatingContext) == null ? void 0 : V.nodeId, W = v && bs(v.nodesRef.current, H).some((ee) => {
      var re;
      return Ua(L, (re = ee.context) == null ? void 0 : re.elements.floating);
    });
    if (Ua(L, r.floating) || Ua(L, r.domReference) || W)
      return;
    const X = v ? bs(v.nodesRef.current, H) : [];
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
      var R;
      $(L), (R = Ao(L)) == null || R.removeEventListener(u, A);
    };
    (V = Ao(L)) == null || V.addEventListener(u, A);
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
    function R() {
      L = window.setTimeout(
        () => {
          D.current = !1;
        },
        // 0ms or 1ms don't work in Safari. 5ms appears to consistently work.
        // Only apply to WebKit for the test to remain 0ms.
        ra() ? 5 : 0
      );
    }
    const N = Xn(r.floating);
    i && (N.addEventListener("keydown", P ? T : b, P), N.addEventListener("compositionstart", A), N.addEventListener("compositionend", R)), x && N.addEventListener(u, M ? F : $, M);
    let O = [];
    return p && (_e(r.domReference) && (O = fn(r.domReference)), _e(r.floating) && (O = O.concat(fn(r.floating))), !_e(r.reference) && r.reference && r.reference.contextElement && (O = O.concat(fn(r.reference.contextElement)))), O = O.filter((I) => {
      var _;
      return I !== ((_ = N.defaultView) == null ? void 0 : _.visualViewport);
    }), O.forEach((I) => {
      I.addEventListener("scroll", V);
    }), () => {
      i && (N.removeEventListener("keydown", P ? T : b, P), N.removeEventListener("compositionstart", A), N.removeEventListener("compositionend", R)), x && N.removeEventListener(u, M ? F : $, M), O.forEach((I) => {
        I.removeEventListener("scroll", V);
      }), window.clearTimeout(L);
    };
  }, [s, r, i, x, u, n, o, p, a, C, k, b, P, T, $, M, F]), f.useEffect(() => {
    s.current.insideReactTree = !1;
  }, [s, x, u]);
  const B = f.useMemo(() => ({
    onKeyDown: b,
    ...d && {
      [Ib[m]]: (L) => {
        o(!1, L.nativeEvent, "reference-press");
      },
      ...m !== "click" && {
        onClick(L) {
          o(!1, L.nativeEvent, "reference-press");
        }
      }
    }
  }), [b, o, d, m]), z = f.useMemo(() => {
    function L(V) {
      V.button === 0 && (j.current = !0);
    }
    return {
      onKeyDown: b,
      onMouseDown: L,
      onMouseUp: L,
      [Lb[u]]: () => {
        s.current.insideReactTree = !0;
      }
    };
  }, [b, u, s]);
  return f.useMemo(() => a ? {
    reference: B,
    floating: z
  } : {}, [a, B, z]);
}
function Ob(e) {
  const {
    open: t = !1,
    onOpenChange: n,
    elements: o
  } = e, r = Af(), s = f.useRef({}), [a] = f.useState(() => kb()), i = Sl() != null, [c, u] = f.useState(o.reference), d = Xt((g, h, v) => {
    s.current.openEvent = g ? h : void 0, a.emit("openchange", {
      open: g,
      event: h,
      reason: v,
      nested: i
    }), n?.(g, h, v);
  }), m = f.useMemo(() => ({
    setPositionReference: u
  }), []), p = f.useMemo(() => ({
    reference: c || o.reference || null,
    floating: o.floating || null,
    domReference: o.reference
  }), [c, o.reference, o.floating]);
  return f.useMemo(() => ({
    dataRef: s,
    open: t,
    onOpenChange: d,
    elements: p,
    events: a,
    floatingId: r,
    refs: m
  }), [t, d, p, a, r, m]);
}
function kl(e) {
  var t, n;
  let {
    elements: o,
    ...r
  } = e === void 0 ? {} : e;
  const {
    nodeId: s
  } = r, a = Ob({
    ...r,
    elements: {
      reference: (t = o?.reference) != null ? t : null,
      floating: (n = o?.floating) != null ? n : null
    }
  }), i = r.rootContext || a, c = i.elements, [u, d] = f.useState(null), [m, p] = f.useState(null), h = c?.domReference || u, v = f.useRef(null), w = Cl();
  Qt(() => {
    h && (v.current = h);
  }, [h]);
  const x = hb({
    ...r,
    elements: {
      ...c,
      ...m && {
        reference: m
      }
    }
  }), j = f.useCallback((D) => {
    const b = _e(D) ? {
      getBoundingClientRect: () => D.getBoundingClientRect(),
      getClientRects: () => D.getClientRects(),
      contextElement: D
    } : D;
    p(b), x.refs.setReference(b);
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
  }), [x.refs, C, j]), P = f.useMemo(() => ({
    ...x.elements,
    domReference: h
  }), [x.elements, h]), M = f.useMemo(() => ({
    ...x,
    ...i,
    refs: k,
    elements: P,
    nodeId: s
  }), [x, k, P, s, i]);
  return Qt(() => {
    i.dataRef.current.floatingContext = M;
    const D = w?.nodesRef.current.find((b) => b.id === s);
    D && (D.context = M);
  }), f.useMemo(() => ({
    ...x,
    context: M,
    refs: k,
    elements: P
  }), [x, k, P, M]);
}
function Ga() {
  return vy() && gy();
}
function $b(e, t) {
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
  } = t, u = f.useRef(!1), d = f.useRef(-1), m = f.useRef(!0);
  f.useEffect(() => {
    if (!i) return;
    const g = ut(a.domReference);
    function h() {
      !n && qt(a.domReference) && a.domReference === ou(Xn(a.domReference)) && (u.current = !0);
    }
    function v() {
      m.current = !0;
    }
    function w() {
      m.current = !1;
    }
    return g.addEventListener("blur", h), Ga() && (g.addEventListener("keydown", v, !0), g.addEventListener("pointerdown", w, !0)), () => {
      g.removeEventListener("blur", h), Ga() && (g.removeEventListener("keydown", v, !0), g.removeEventListener("pointerdown", w, !0));
    };
  }, [a.domReference, n, i]), f.useEffect(() => {
    if (!i) return;
    function g(h) {
      let {
        reason: v
      } = h;
      (v === "reference-press" || v === "escape-key") && (u.current = !0);
    }
    return r.on("openchange", g), () => {
      r.off("openchange", g);
    };
  }, [r, i]), f.useEffect(() => () => {
    gt(d);
  }, []);
  const p = f.useMemo(() => ({
    onMouseLeave() {
      u.current = !1;
    },
    onFocus(g) {
      if (u.current) return;
      const h = Ao(g.nativeEvent);
      if (c && _e(h)) {
        if (Ga() && !g.relatedTarget) {
          if (!m.current && !xy(h))
            return;
        } else if (!Sy(h))
          return;
      }
      o(!0, g.nativeEvent, "focus");
    },
    onBlur(g) {
      u.current = !1;
      const h = g.relatedTarget, v = g.nativeEvent, w = _e(h) && h.hasAttribute(jl("focus-guard")) && h.getAttribute("data-type") === "outside";
      d.current = window.setTimeout(() => {
        var x;
        const j = ou(a.domReference ? a.domReference.ownerDocument : document);
        !h && j === a.domReference || Mr((x = s.current.floatingContext) == null ? void 0 : x.refs.floating.current, j) || Mr(a.domReference, j) || w || o(!1, v, "focus");
      });
    }
  }), [s, a.domReference, o, c]);
  return f.useMemo(() => i ? {
    reference: p
  } : {}, [i, p]);
}
function Za(e, t, n) {
  const o = /* @__PURE__ */ new Map(), r = n === "item";
  let s = e;
  if (r && e) {
    const {
      [du]: a,
      [fu]: i,
      ...c
    } = e;
    s = c;
  }
  return {
    ...n === "floating" && {
      tabIndex: -1,
      [wb]: ""
    },
    ...s,
    ...t.map((a) => {
      const i = a ? a[n] : null;
      return typeof i == "function" ? e ? i(e) : null : i;
    }).concat(e).reduce((a, i) => (i && Object.entries(i).forEach((c) => {
      let [u, d] = c;
      if (!(r && [du, fu].includes(u)))
        if (u.indexOf("on") === 0) {
          if (o.has(u) || o.set(u, []), typeof d == "function") {
            var m;
            (m = o.get(u)) == null || m.push(d), a[u] = function() {
              for (var p, g = arguments.length, h = new Array(g), v = 0; v < g; v++)
                h[v] = arguments[v];
              return (p = o.get(u)) == null ? void 0 : p.map((w) => w(...h)).find((w) => w !== void 0);
            };
          }
        } else
          a[u] = d;
    }), a), {})
  };
}
function _b(e) {
  e === void 0 && (e = []);
  const t = e.map((i) => i?.reference), n = e.map((i) => i?.floating), o = e.map((i) => i?.item), r = f.useCallback(
    (i) => Za(i, e, "reference"),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    t
  ), s = f.useCallback(
    (i) => Za(i, e, "floating"),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    n
  ), a = f.useCallback(
    (i) => Za(i, e, "item"),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    o
  );
  return f.useMemo(() => ({
    getReferenceProps: r,
    getFloatingProps: s,
    getItemProps: a
  }), [r, s, a]);
}
const zb = /* @__PURE__ */ new Map([["select", "listbox"], ["combobox", "listbox"], ["label", !1]]);
function Fb(e, t) {
  var n, o;
  t === void 0 && (t = {});
  const {
    open: r,
    elements: s,
    floatingId: a
  } = e, {
    enabled: i = !0,
    role: c = "dialog"
  } = t, u = Af(), d = ((n = s.domReference) == null ? void 0 : n.id) || u, m = f.useMemo(() => {
    var j;
    return ((j = Cy(s.floating)) == null ? void 0 : j.id) || a;
  }, [s.floating, a]), p = (o = zb.get(c)) != null ? o : c, h = Sl() != null, v = f.useMemo(() => p === "tooltip" || c === "label" ? {
    ["aria-" + (c === "label" ? "labelledby" : "describedby")]: r ? m : void 0
  } : {
    "aria-expanded": r ? "true" : "false",
    "aria-haspopup": p === "alertdialog" ? "dialog" : p,
    "aria-controls": r ? m : void 0,
    ...p === "listbox" && {
      role: "combobox"
    },
    ...p === "menu" && {
      id: d
    },
    ...p === "menu" && h && {
      role: "menuitem"
    },
    ...c === "select" && {
      "aria-autocomplete": "none"
    },
    ...c === "combobox" && {
      "aria-autocomplete": "list"
    }
  }, [p, m, h, r, d, c]), w = f.useMemo(() => {
    const j = {
      id: m,
      ...p && {
        role: p
      }
    };
    return p === "tooltip" || c === "label" ? j : {
      ...j,
      ...p === "menu" && {
        "aria-labelledby": d
      }
    };
  }, [p, m, d, c]), x = f.useCallback((j) => {
    let {
      active: C,
      selected: k
    } = j;
    const P = {
      role: "option",
      ...C && {
        id: m + "-fui-option"
      }
    };
    switch (c) {
      case "select":
      case "combobox":
        return {
          ...P,
          "aria-selected": k
        };
    }
    return {};
  }, [m, c]);
  return f.useMemo(() => i ? {
    reference: v,
    floating: w,
    item: x
  } : {}, [i, v, w, x]);
}
function Lf(e, t, n) {
  return n === void 0 && (n = !0), e.filter((r) => {
    var s;
    return r.parentId === t && (!n || ((s = r.context) == null ? void 0 : s.open));
  }).flatMap((r) => [r, ...Lf(e, r.id, n)]);
}
function vu(e, t) {
  const [n, o] = e;
  let r = !1;
  const s = t.length;
  for (let a = 0, i = s - 1; a < s; i = a++) {
    const [c, u] = t[a] || [0, 0], [d, m] = t[i] || [0, 0];
    u >= o != m >= o && n <= (d - c) * (o - u) / (m - u) + c && (r = !r);
  }
  return r;
}
function Bb(e, t) {
  return e[0] >= t.x && e[0] <= t.x + t.width && e[1] >= t.y && e[1] <= t.y + t.height;
}
function Vb(e) {
  e === void 0 && (e = {});
  const {
    buffer: t = 0.5,
    blockPointerEvents: n = !1,
    requireIntent: o = !0
  } = e, r = {
    current: -1
  };
  let s = !1, a = null, i = null, c = typeof performance < "u" ? performance.now() : 0;
  function u(m, p) {
    const g = performance.now(), h = g - c;
    if (a === null || i === null || h === 0)
      return a = m, i = p, c = g, null;
    const v = m - a, w = p - i, j = Math.sqrt(v * v + w * w) / h;
    return a = m, i = p, c = g, j;
  }
  const d = (m) => {
    let {
      x: p,
      y: g,
      placement: h,
      elements: v,
      onClose: w,
      nodeId: x,
      tree: j
    } = m;
    return function(k) {
      function P() {
        gt(r), w();
      }
      if (gt(r), !v.domReference || !v.floating || h == null || p == null || g == null)
        return;
      const {
        clientX: M,
        clientY: D
      } = k, b = [M, D], T = Ab(k), $ = k.type === "mouseleave", F = Xa(v.floating, T), B = Xa(v.domReference, T), z = v.domReference.getBoundingClientRect(), L = v.floating.getBoundingClientRect(), V = h.split("-")[0], A = p > L.right - L.width / 2, R = g > L.bottom - L.height / 2, N = Bb(b, z), O = L.width > z.width, I = L.height > z.height, _ = (O ? z : L).left, H = (O ? z : L).right, W = (I ? z : L).top, X = (I ? z : L).bottom;
      if (F && (s = !0, !$))
        return;
      if (B && (s = !1), B && !$) {
        s = !0;
        return;
      }
      if ($ && _e(k.relatedTarget) && Xa(v.floating, k.relatedTarget) || j && Lf(j.nodesRef.current, x).length)
        return;
      if (V === "top" && g >= z.bottom - 1 || V === "bottom" && g <= z.top + 1 || V === "left" && p >= z.right - 1 || V === "right" && p <= z.left + 1)
        return P();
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
            const K = [O ? J + t / 2 : A ? J + t * 4 : J - t * 4, U + t + 1], ae = [O ? J - t / 2 : A ? J + t * 4 : J - t * 4, U + t + 1], me = [[L.left, A || O ? L.bottom - t : L.top], [L.right, A ? O ? L.bottom - t : L.top : L.bottom - t]];
            return [K, ae, ...me];
          }
          case "bottom": {
            const K = [O ? J + t / 2 : A ? J + t * 4 : J - t * 4, U - t], ae = [O ? J - t / 2 : A ? J + t * 4 : J - t * 4, U - t], me = [[L.left, A || O ? L.top + t : L.bottom], [L.right, A ? O ? L.top + t : L.bottom : L.top + t]];
            return [K, ae, ...me];
          }
          case "left": {
            const K = [J + t + 1, I ? U + t / 2 : R ? U + t * 4 : U - t * 4], ae = [J + t + 1, I ? U - t / 2 : R ? U + t * 4 : U - t * 4];
            return [...[[R || I ? L.right - t : L.left, L.top], [R ? I ? L.right - t : L.left : L.right - t, L.bottom]], K, ae];
          }
          case "right": {
            const K = [J - t, I ? U + t / 2 : R ? U + t * 4 : U - t * 4], ae = [J - t, I ? U - t / 2 : R ? U + t * 4 : U - t * 4], me = [[R || I ? L.left + t : L.right, L.top], [R ? I ? L.left + t : L.right : L.left + t, L.bottom]];
            return [K, ae, ...me];
          }
        }
      }
      if (!vu([M, D], ee)) {
        if (s && !N)
          return P();
        if (!$ && o) {
          const Q = u(k.clientX, k.clientY);
          if (Q !== null && Q < 0.1)
            return P();
        }
        vu([M, D], re([p, g])) ? !s && o && (r.current = window.setTimeout(P, 40)) : P();
      }
    };
  };
  return d.__options = {
    blockPointerEvents: n
  }, d;
}
const Df = {
  scrollHideDelay: 1e3,
  type: "hover",
  scrollbars: "xy"
}, Of = Oe((e, { scrollbarSize: t, overscrollBehavior: n, scrollbars: o }) => {
  let r = n;
  return n && o && (o === "x" ? r = `${n} auto` : o === "y" && (r = `auto ${n}`)), { root: {
    "--scrollarea-scrollbar-size": Ie(t),
    "--scrollarea-over-scroll-behavior": r
  } };
}), Wn = ce((e) => {
  const t = ne("ScrollArea", Df, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, scrollbarSize: i, vars: c, type: u, scrollHideDelay: d, viewportProps: m, viewportRef: p, onScrollPositionChange: g, children: h, offsetScrollbars: v, scrollbars: w, onBottomReached: x, onTopReached: j, onLeftReached: C, onRightReached: k, overscrollBehavior: P, startScrollPosition: M, verticalScrollbarPosition: D, attributes: b, ...T } = t, [$, F] = f.useState(!1), [B, z] = f.useState(!1), [L, V] = f.useState(!1), A = f.useRef(!0), R = f.useRef(!1), N = f.useRef(!0), O = f.useRef(!1), I = Te({
    name: "ScrollArea",
    props: t,
    classes: ml,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: b,
    vars: c,
    varsResolver: Of
  }), _ = f.useRef(null), [H, W] = f.useState(null), X = f.useCallback((re) => {
    W((Q) => Q === re ? Q : re);
  }, []), ee = Mf([
    p,
    _,
    X
  ]);
  return Dn(v === "present" ? H : null, () => {
    const re = _.current;
    re && (z(re.scrollHeight > re.clientHeight), V(re.scrollWidth > re.clientWidth));
  }), Uo(() => {
    M && _.current && _.current.scrollTo({
      left: M.x ?? 0,
      top: M.y ?? 0
    });
  }, []), /* @__PURE__ */ l.jsxs(af, {
    getStyles: I,
    type: u === "never" ? "always" : u,
    scrollHideDelay: d,
    scrollbars: w,
    ...I("root"),
    ...T,
    children: [
      /* @__PURE__ */ l.jsx(vf, {
        ...m,
        ...I("viewport", { style: m?.style }),
        ref: ee,
        "data-offset-scrollbars": v === !0 ? "xy" : v || void 0,
        "data-scrollbars": w || void 0,
        "data-vertical-scrollbar-position": D || void 0,
        "data-horizontal-hidden": v === "present" && !L ? "true" : void 0,
        "data-vertical-hidden": v === "present" && !B ? "true" : void 0,
        onScroll: (re) => {
          m?.onScroll?.(re), g?.({
            x: re.currentTarget.scrollLeft,
            y: re.currentTarget.scrollTop
          });
          const { scrollTop: Q, scrollHeight: J, clientHeight: U, scrollLeft: K, scrollWidth: ae, clientWidth: me } = re.currentTarget, se = Q - (J - U) >= -0.8, xe = Q === 0;
          se && !R.current && x?.(), xe && !A.current && j?.(), R.current = se, A.current = xe;
          const le = K - (ae - me) >= -0.8, Y = K === 0;
          le && !O.current && k?.(), Y && !N.current && C?.(), O.current = le, N.current = Y;
        },
        children: h
      }),
      (w === "xy" || w === "x") && /* @__PURE__ */ l.jsx(Ei, {
        ...I("scrollbar"),
        orientation: "horizontal",
        "data-vertical-scrollbar-position": D || void 0,
        "data-hidden": u === "never" || v === "present" && !L ? !0 : void 0,
        forceMount: !0,
        onMouseEnter: () => F(!0),
        onMouseLeave: () => F(!1),
        children: /* @__PURE__ */ l.jsx(Ri, { ...I("thumb") })
      }),
      (w === "xy" || w === "y") && /* @__PURE__ */ l.jsx(Ei, {
        ...I("scrollbar"),
        orientation: "vertical",
        "data-vertical-scrollbar-position": D || void 0,
        "data-hidden": u === "never" || v === "present" && !B ? !0 : void 0,
        forceMount: !0,
        onMouseEnter: () => F(!0),
        onMouseLeave: () => F(!1),
        children: /* @__PURE__ */ l.jsx(Ri, { ...I("thumb") })
      }),
      /* @__PURE__ */ l.jsx(Yv, {
        ...I("corner"),
        "data-vertical-scrollbar-position": D || void 0,
        "data-hovered": $ || void 0,
        "data-hidden": u === "never" || void 0
      })
    ]
  });
});
Wn.displayName = "@mantine/core/ScrollArea";
const El = ce((e) => {
  const { children: t, classNames: n, styles: o, scrollbarSize: r, scrollHideDelay: s, type: a, dir: i, offsetScrollbars: c, overscrollBehavior: u, viewportRef: d, onScrollPositionChange: m, unstyled: p, variant: g, viewportProps: h, scrollbars: v, style: w, vars: x, onBottomReached: j, onTopReached: C, startScrollPosition: k, verticalScrollbarPosition: P, onOverflowChange: M, ...D } = ne("ScrollAreaAutosize", Df, e), b = f.useRef(null), [T, $] = f.useState(null), F = f.useCallback((A) => {
    $((R) => R === A ? R : A);
  }, []), B = Mf([
    d,
    b,
    F
  ]), z = f.useRef(!1), L = f.useRef(!1), V = f.useEffectEvent(() => {
    const A = b.current;
    if (!A || !M) return;
    const R = A.scrollHeight > A.clientHeight;
    R !== z.current && (L.current ? M(R) : (L.current = !0, R && M(!0)), z.current = R);
  });
  return Dn(M ? T : null, V), /* @__PURE__ */ l.jsx(oe, {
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
      children: /* @__PURE__ */ l.jsx(Wn, {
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
        unstyled: p,
        variant: g,
        viewportProps: h,
        vars: x,
        scrollbars: v,
        onBottomReached: j,
        onTopReached: C,
        startScrollPosition: k,
        verticalScrollbarPosition: P,
        "data-autosize": "true",
        children: t
      })
    })
  });
});
Wn.classes = ml;
Wn.varsResolver = Of;
El.displayName = "@mantine/core/ScrollAreaAutosize";
El.classes = ml;
Wn.Autosize = El;
var $f = { root: "m_515a97f8" };
const Rl = ce((e) => {
  const t = ne("VisuallyHidden", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, attributes: c, ...u } = t, d = Te({
    name: "VisuallyHidden",
    classes: $f,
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
Rl.classes = $f;
Rl.displayName = "@mantine/core/VisuallyHidden";
function yu(e, t, n, o) {
  return e === "center" || o === "center" ? { top: t } : e === "end" ? { bottom: n } : e === "start" ? { top: n } : {};
}
function bu(e, t, n, o, r) {
  return e === "center" || o === "center" ? { left: t } : e === "end" ? { [r === "ltr" ? "right" : "left"]: n } : e === "start" ? { [r === "ltr" ? "left" : "right"]: n } : {};
}
const Hb = {
  bottom: "borderTopLeftRadius",
  left: "borderTopRightRadius",
  right: "borderBottomLeftRadius",
  top: "borderBottomRightRadius"
};
function Wb({ position: e, arrowSize: t, dir: n }) {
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
function Ub({ position: e, arrowSize: t, arrowOffset: n, arrowRadius: o, arrowPosition: r, arrowX: s, arrowY: a, dir: i }) {
  if (r === "merge") {
    const p = Wb({
      position: e,
      arrowSize: t,
      dir: i
    });
    if (p) return p;
  }
  const [c, u = "center"] = e.split("-"), d = {
    width: t,
    height: t,
    transform: "rotate(45deg)",
    position: "absolute",
    [Hb[c]]: o
  }, m = -t / 2;
  return c === "left" ? {
    ...d,
    ...yu(u, a, n, r),
    right: m,
    borderLeftColor: "transparent",
    borderBottomColor: "transparent",
    clipPath: "polygon(100% 0, 0 0, 100% 100%)"
  } : c === "right" ? {
    ...d,
    ...yu(u, a, n, r),
    left: m,
    borderRightColor: "transparent",
    borderTopColor: "transparent",
    clipPath: "polygon(0 100%, 0 0, 100% 100%)"
  } : c === "top" ? {
    ...d,
    ...bu(u, s, n, r, i),
    bottom: m,
    borderTopColor: "transparent",
    borderLeftColor: "transparent",
    clipPath: "polygon(0 100%, 100% 100%, 100% 0)"
  } : c === "bottom" ? {
    ...d,
    ...bu(u, s, n, r, i),
    top: m,
    borderBottomColor: "transparent",
    borderRightColor: "transparent",
    clipPath: "polygon(0 100%, 0 0, 100% 0)"
  } : {};
}
function _f({ position: e, dir: t }) {
  const [n, o] = e.split("-");
  if (!o) return;
  const r = o === "start" && t === "ltr" || o === "end" && t === "rtl";
  if (n === "bottom") return r ? { borderTopLeftRadius: 0 } : { borderTopRightRadius: 0 };
  if (n === "top") return r ? { borderBottomLeftRadius: 0 } : { borderBottomRightRadius: 0 };
  if (n === "left") return o === "start" ? { borderTopRightRadius: 0 } : { borderBottomRightRadius: 0 };
  if (n === "right") return o === "start" ? { borderTopLeftRadius: 0 } : { borderBottomLeftRadius: 0 };
}
function zs({ position: e, arrowSize: t, arrowOffset: n, arrowRadius: o, arrowPosition: r, visible: s, arrowX: a, arrowY: i, style: c, ...u }) {
  const { dir: d } = ho();
  return s ? /* @__PURE__ */ l.jsx("div", {
    role: "presentation",
    ...u,
    style: {
      ...c,
      ...Ub({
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
zs.displayName = "@mantine/core/FloatingArrow";
function zf(e, t) {
  if (e === "rtl" && (t.includes("right") || t.includes("left"))) {
    const [n, o] = t.split("-"), r = n === "right" ? "left" : "right";
    return o === void 0 ? r : `${r}-${o}`;
  }
  return t;
}
const qb = {
  duration: 100,
  transition: "fade"
};
function wu(e, t) {
  return {
    ...qb,
    ...t,
    ...e
  };
}
const [Kb, Pl] = sn("Popover component was not found in the tree");
function Yb({ childProps: e, disabled: t, opened: n, longPressDelay: o = 500, setReference: r, open: s }) {
  const a = f.useRef(!1), i = f.useRef(!1), c = f.useRef(null), u = f.useRef(t);
  u.current = t;
  const d = (h, v, w) => {
    r({
      getBoundingClientRect: () => ({
        x: h,
        y: v,
        width: 0,
        height: 0,
        top: v,
        left: h,
        right: h,
        bottom: v,
        toJSON: () => {
        }
      }),
      contextElement: w
    }), s();
  }, m = ko(e.onMouseDown, (h) => {
    t || h.button === 2 && h.stopPropagation();
  }), p = ko(e.onContextMenu, (h) => {
    t || h.defaultPrevented || (h.preventDefault(), !i.current && (d(h.clientX, h.clientY, h.currentTarget), a.current && (i.current = !0)));
  }), g = $v((h) => {
    if (u.current || i.current) return;
    const v = h, w = v.touches[0] ?? v.changedTouches[0];
    w && (d(w.clientX, w.clientY, c.current), i.current = !0);
  }, {
    threshold: o,
    events: ["touch"],
    cancelOnMove: !0,
    onStart: (h) => {
      a.current = !0, i.current = !1, c.current = h.currentTarget;
    },
    onFinish: (h) => {
      a.current = !1, i.current = !1, u.current || h.preventDefault();
    },
    onCancel: () => {
      a.current = !1, i.current = !1;
    }
  });
  return {
    onContextMenu: p,
    onMouseDown: m,
    onTouchStart: ko(e.onTouchStart, g.onTouchStart),
    onTouchEnd: ko(e.onTouchEnd, g.onTouchEnd),
    onTouchCancel: ko(e.onTouchCancel, g.onTouchCancel),
    onTouchMove: ko(e.onTouchMove, g.onTouchMove),
    style: t ? e.style : {
      ...e.style,
      WebkitTouchCallout: "none",
      WebkitUserSelect: "none",
      userSelect: "none"
    },
    "data-expanded": n ? !0 : void 0
  };
}
function Ff(e) {
  const { children: t, disabled: n, longPressDelay: o } = ne("PopoverContextMenu", null, e), r = mo(t);
  if (!r) throw new Error("Popover.ContextMenu component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const s = Pl(), a = Yb({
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
Ff.displayName = "@mantine/core/PopoverContextMenu";
function ia({ children: e, active: t = !0, refProp: n = "ref", innerRef: o }) {
  const r = Cv(t), s = ze(r, o), a = mo(e);
  return a ? f.cloneElement(a, { [n]: s }) : e;
}
function Bf(e) {
  return /* @__PURE__ */ l.jsx(Rl, {
    tabIndex: -1,
    "data-autofocus": !0,
    ...e
  });
}
ia.displayName = "@mantine/core/FocusTrap";
Bf.displayName = "@mantine/core/FocusTrapInitialFocus";
ia.InitialFocus = Bf;
var Vf = {
  dropdown: "m_38a85659",
  arrow: "m_a31dc6c1",
  overlay: "m_3d7bc908"
};
const Nl = ce((e) => {
  const t = ne("PopoverDropdown", null, e), { className: n, style: o, vars: r, children: s, onKeyDownCapture: a, variant: i, classNames: c, styles: u, ref: d, ...m } = t, p = Pl(), { dir: g } = ho(), h = p.arrowPosition === "merge" && p.withArrow ? _f({
    position: p.placement,
    dir: g
  }) : void 0, v = Zd({
    opened: p.opened,
    shouldReturnFocus: p.returnFocus
  }), w = p.withRoles ? {
    "aria-labelledby": p.getTargetId(),
    id: p.getDropdownId(),
    role: "dialog",
    tabIndex: -1
  } : {}, x = ze(d, p.floating);
  return p.disabled ? null : /* @__PURE__ */ l.jsx(Wo, {
    ...p.portalProps,
    withinPortal: p.withinPortal,
    children: /* @__PURE__ */ l.jsx(qo, {
      mounted: p.opened,
      ...p.transitionProps,
      transition: p.transitionProps?.transition || "fade",
      duration: p.transitionProps?.duration ?? 150,
      keepMounted: p.keepMounted,
      keepMountedMode: p.keepMountedMode,
      exitDuration: typeof p.transitionProps?.exitDuration == "number" ? p.transitionProps.exitDuration : p.transitionProps?.duration,
      children: (j) => /* @__PURE__ */ l.jsx(ia, {
        active: p.trapFocus && p.opened,
        innerRef: x,
        children: /* @__PURE__ */ l.jsxs(oe, {
          ...w,
          ...m,
          variant: i,
          onKeyDownCapture: mv(() => {
            p.onClose?.(), p.onDismiss?.();
          }, {
            active: p.closeOnEscape,
            onTrigger: v,
            onKeyDown: a
          }),
          "data-position": p.placement,
          "data-fixed": p.floatingStrategy === "fixed" || void 0,
          ...p.getStyles("dropdown", {
            className: n,
            props: t,
            classNames: c,
            styles: u,
            style: [
              {
                ...j,
                ...h,
                zIndex: p.zIndex,
                top: p.y ?? 0,
                left: p.x ?? 0,
                width: p.width === "target" ? void 0 : Ie(p.width),
                ...p.referenceHidden ? { display: "none" } : null
              },
              p.resolvedStyles?.dropdown,
              u?.dropdown,
              o
            ]
          }),
          children: [s, /* @__PURE__ */ l.jsx(zs, {
            ref: p.arrowRef,
            arrowX: p.arrowX,
            arrowY: p.arrowY,
            visible: p.withArrow,
            position: p.placement,
            arrowSize: p.arrowSize,
            arrowRadius: p.arrowRadius,
            arrowOffset: p.arrowOffset,
            arrowPosition: p.arrowPosition,
            ...p.getStyles("arrow", {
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
Nl.classes = Vf;
Nl.displayName = "@mantine/core/PopoverDropdown";
const Xb = {
  refProp: "ref",
  popupType: "dialog"
}, Hf = ce((e) => {
  const { children: t, refProp: n, popupType: o, ref: r, ...s } = ne("PopoverTarget", Xb, e), a = mo(t);
  if (!a) throw new Error("Popover.Target component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const i = s, c = Pl(), u = ze(c.reference, Js(a), r), d = c.withRoles ? {
    "aria-haspopup": o,
    "aria-expanded": c.opened,
    "aria-controls": c.opened ? c.getDropdownId() : void 0,
    id: c.getTargetId()
  } : {}, m = a.props;
  return f.cloneElement(a, {
    ...i,
    ...d,
    ...c.targetProps,
    className: en(c.targetProps.className, i.className, m.className),
    [n]: u,
    ...c.controlled ? null : { onClick: (p) => {
      c.onToggle(), m.onClick?.(p);
    } }
  });
});
Hf.displayName = "@mantine/core/PopoverTarget";
function Gb(e) {
  if (e === void 0) return {
    shift: !0,
    flip: !0
  };
  const t = { ...e };
  return e.shift === void 0 && (t.shift = !0), e.flip === void 0 && (t.flip = !0), t;
}
function Zb(e, t, n, o) {
  const r = Gb(e.middlewares), s = [Nf(e.offset), bb()];
  if (r.flip && !n) {
    const a = typeof r.flip == "boolean" ? {} : r.flip, i = o ? {
      fallbackStrategy: "initialPlacement",
      ...a
    } : a;
    s.push(Ai(i));
  }
  if (r.shift) {
    const a = typeof r.shift == "boolean" ? {} : r.shift;
    s.push(xl((i) => {
      const c = i.placement.startsWith("top") || i.placement.startsWith("bottom");
      return {
        limiter: vb(),
        padding: 5,
        ...e.width === "target" && c ? { mainAxis: !1 } : null,
        ...a
      };
    }));
  }
  return r.inline && s.push(typeof r.inline == "boolean" ? Cr() : Cr(r.inline)), s.push(Tf({
    element: e.arrowRef,
    padding: e.arrowOffset
  })), (r.size || e.width === "target") && s.push(yb({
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
function Jb(e) {
  const [t, n] = Qe({
    value: e.opened,
    defaultValue: e.defaultOpened,
    finalValue: !1,
    onChange: e.onChange
  }), o = f.useRef(t), r = f.useRef(!1), [s, a] = f.useState(null), i = e.preventPositionChangeWhenVisible !== !1, c = f.useRef(t);
  t !== c.current && (c.current = t, t && s !== null && a(null));
  const u = f.useRef(e.position);
  e.position !== u.current && (u.current = e.position, r.current = !1, s !== null && a(null));
  const d = f.useCallback(() => a(null), []), m = () => {
    t && !e.disabled && n(!1);
  }, p = () => {
    e.disabled || n(!t);
  }, g = kl({
    open: t,
    strategy: e.strategy,
    placement: i ? s ?? e.position : e.position,
    middleware: Zb(e, () => g, i && s !== null, i),
    whileElementsMounted: e.keepMounted ? void 0 : Mi
  });
  f.useEffect(() => {
    if (!e.keepMounted) return;
    const v = g.refs.reference.current, w = g.refs.floating.current;
    if (t && v && w) return Mi(v, w, g.update);
  }, [
    e.keepMounted,
    t,
    g.update,
    g.elements.reference,
    g.elements.floating
  ]), Uo(() => {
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
  const h = f.useRef(g.placement);
  return Uo(() => {
    h.current !== g.placement && (h.current = g.placement, e.onPositionChange?.(g.placement));
  }, [g.placement]), Ln(() => {
    t !== o.current && (t ? e.onOpen?.() : e.onClose?.()), o.current = t;
  }, [
    t,
    e.onClose,
    e.onOpen
  ]), {
    floating: g,
    controlled: typeof e.opened == "boolean",
    opened: t,
    onClose: m,
    onToggle: p,
    resetLockedPlacement: d
  };
}
const Qb = {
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
  zIndex: Bn("popover"),
  __staticSelector: "Popover",
  width: "max-content"
}, Wf = Oe((e, { radius: t, shadow: n }) => ({ dropdown: {
  "--popover-radius": t === void 0 ? void 0 : ht(t),
  "--popover-shadow": qd(n)
} }));
function Ue(e) {
  const t = ne("Popover", Qb, e), { children: n, position: o, offset: r, onPositionChange: s, opened: a, transitionProps: i, onExitTransitionEnd: c, onEnterTransitionEnd: u, width: d, middlewares: m, withArrow: p, arrowSize: g, arrowOffset: h, arrowRadius: v, arrowPosition: w, unstyled: x, classNames: j, styles: C, closeOnClickOutside: k, withinPortal: P, portalProps: M, closeOnEscape: D, clickOutsideEvents: b, trapFocus: T, onClose: $, onDismiss: F, onOpen: B, onChange: z, zIndex: L, radius: V, shadow: A, id: R, defaultOpened: N, __staticSelector: O, withRoles: I, disabled: _, returnFocus: H, variant: W, keepMounted: X, keepMountedMode: ee, vars: re, floatingStrategy: Q, withOverlay: J, overlayProps: U, hideDetached: K, attributes: ae, preventPositionChangeWhenVisible: me, ...se } = t, xe = Te({
    name: O,
    props: t,
    classes: Vf,
    classNames: j,
    styles: C,
    unstyled: x,
    attributes: ae,
    rootSelector: "dropdown",
    vars: re,
    varsResolver: Wf
  }), { resolvedStyles: le } = qr({
    classNames: j,
    styles: C,
    props: t
  }), Y = f.useRef(null), [q, G] = f.useState(null), [fe, Ce] = f.useState(null), { dir: Ne } = ho(), he = cl(), be = jt(R), je = Jb({
    middlewares: m,
    width: d,
    position: zf(Ne, o),
    offset: typeof r == "number" ? r + (p ? g / 2 : 0) : r,
    arrowRef: Y,
    arrowOffset: h,
    onPositionChange: s,
    opened: a,
    defaultOpened: N,
    onChange: z,
    onOpen: B,
    onClose: $,
    onDismiss: F,
    strategy: Q,
    disabled: _,
    preventPositionChangeWhenVisible: me,
    keepMounted: X
  });
  Gd(() => {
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
  return /* @__PURE__ */ l.jsxs(Kb, {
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
      withArrow: p,
      arrowSize: g,
      arrowOffset: h,
      arrowRadius: v,
      arrowPosition: w,
      placement: je.floating.placement,
      trapFocus: T,
      withinPortal: P,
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
      referenceHidden: K && he !== "test" ? je.floating.middlewareData.hide?.referenceHidden : !1
    },
    children: [n, J && /* @__PURE__ */ l.jsx(qo, {
      transition: "fade",
      mounted: je.opened,
      duration: i?.duration || 250,
      exitDuration: i?.exitDuration || 250,
      children: (wt) => /* @__PURE__ */ l.jsx(Wo, {
        withinPortal: P,
        children: /* @__PURE__ */ l.jsx(Td, {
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
Ue.Target = Hf;
Ue.Dropdown = Nl;
Ue.ContextMenu = Ff;
Ue.varsResolver = Wf;
Ue.displayName = "@mantine/core/Popover";
Ue.extend = (e) => e;
Ue.withProps = (e) => {
  const t = (n) => /* @__PURE__ */ l.jsx(Ue, {
    ...e,
    ...n
  });
  return t.extend = Ue.extend, t.displayName = `WithProps(${Ue.displayName})`, t;
};
const [ew, yn] = sn("ModalBase component was not found in tree");
function tw({ opened: e, transitionDuration: t }) {
  const [n, o] = f.useState(e), r = f.useRef(-1), s = ul() ? 0 : t;
  return f.useEffect(() => (e ? (o(!0), window.clearTimeout(r.current)) : s === 0 ? o(!1) : r.current = window.setTimeout(() => o(!1), s), () => window.clearTimeout(r.current)), [e, s]), n;
}
function nw({ id: e, transitionProps: t, opened: n, trapFocus: o, closeOnEscape: r, onClose: s, returnFocus: a, handledEscapeEvents: i }) {
  const c = jt(e), [u, d] = f.useState(!1), [m, p] = f.useState(!1), g = typeof t?.duration == "number" ? t?.duration : 200, h = tw({
    opened: n,
    transitionDuration: g
  });
  return Ev("keydown", (v) => {
    v.key === "Escape" && r && !v.isComposing && n && !i?.has(v) && v.target?.getAttribute("data-mantine-stop-propagation") !== "true" && (i?.add(v), s());
  }, { capture: !0 }), Zd({
    opened: n,
    shouldReturnFocus: o && a
  }), {
    _id: c,
    titleMounted: u,
    bodyMounted: m,
    shouldLockScroll: h,
    setTitleMounted: d,
    setBodyMounted: p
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
function Uf(e, t) {
  var n = {};
  for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++)
      t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
  return n;
}
function ow(e, t, n) {
  if (n || arguments.length === 2) for (var o = 0, r = t.length, s; o < r; o++)
    (s || !(o in t)) && (s || (s = Array.prototype.slice.call(t, 0, o)), s[o] = t[o]);
  return e.concat(s || Array.prototype.slice.call(t));
}
var Ss = "right-scroll-bar-position", Cs = "width-before-scroll-bar", rw = "with-scroll-bars-hidden", sw = "--removed-body-scroll-bar-size";
function Ja(e, t) {
  return typeof e == "function" ? e(t) : e && (e.current = t), e;
}
function aw(e, t) {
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
var iw = typeof window < "u" ? f.useLayoutEffect : f.useEffect, xu = /* @__PURE__ */ new WeakMap();
function lw(e, t) {
  var n = aw(null, function(o) {
    return e.forEach(function(r) {
      return Ja(r, o);
    });
  });
  return iw(function() {
    var o = xu.get(n);
    if (o) {
      var r = new Set(o), s = new Set(e), a = n.current;
      r.forEach(function(i) {
        s.has(i) || Ja(i, null);
      }), s.forEach(function(i) {
        r.has(i) || Ja(i, a);
      });
    }
    xu.set(n, e);
  }, [e]), n;
}
function cw(e) {
  return e;
}
function uw(e, t) {
  t === void 0 && (t = cw);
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
function dw(e) {
  e === void 0 && (e = {});
  var t = uw(null);
  return t.options = Gt({ async: !0, ssr: !1 }, e), t;
}
var qf = function(e) {
  var t = e.sideCar, n = Uf(e, ["sideCar"]);
  if (!t)
    throw new Error("Sidecar: please provide `sideCar` property to import the right car");
  var o = t.read();
  if (!o)
    throw new Error("Sidecar medium not found");
  return f.createElement(o, Gt({}, n));
};
qf.isSideCarExport = !0;
function fw(e, t) {
  return e.useMedium(t), qf;
}
var Kf = dw(), Qa = function() {
}, la = f.forwardRef(function(e, t) {
  var n = f.useRef(null), o = f.useState({
    onScrollCapture: Qa,
    onWheelCapture: Qa,
    onTouchMoveCapture: Qa
  }), r = o[0], s = o[1], a = e.forwardProps, i = e.children, c = e.className, u = e.removeScrollBar, d = e.enabled, m = e.shards, p = e.sideCar, g = e.noRelative, h = e.noIsolation, v = e.inert, w = e.allowPinchZoom, x = e.as, j = x === void 0 ? "div" : x, C = e.gapMode, k = Uf(e, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noRelative", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]), P = p, M = lw([n, t]), D = Gt(Gt({}, k), r);
  return f.createElement(
    f.Fragment,
    null,
    d && f.createElement(P, { sideCar: Kf, removeScrollBar: u, shards: m, noRelative: g, noIsolation: h, inert: v, setCallbacks: s, allowPinchZoom: !!w, lockRef: n, gapMode: C }),
    a ? f.cloneElement(f.Children.only(i), Gt(Gt({}, D), { ref: M })) : f.createElement(j, Gt({}, D, { className: c, ref: M }), i)
  );
});
la.defaultProps = {
  enabled: !0,
  removeScrollBar: !0,
  inert: !1
};
la.classNames = {
  fullWidth: Cs,
  zeroRight: Ss
};
var pw = function() {
  if (typeof __webpack_nonce__ < "u")
    return __webpack_nonce__;
};
function mw() {
  if (!document)
    return null;
  var e = document.createElement("style");
  e.type = "text/css";
  var t = pw();
  return t && e.setAttribute("nonce", t), e;
}
function hw(e, t) {
  e.styleSheet ? e.styleSheet.cssText = t : e.appendChild(document.createTextNode(t));
}
function gw(e) {
  var t = document.head || document.getElementsByTagName("head")[0];
  t.appendChild(e);
}
var vw = function() {
  var e = 0, t = null;
  return {
    add: function(n) {
      e == 0 && (t = mw()) && (hw(t, n), gw(t)), e++;
    },
    remove: function() {
      e--, !e && t && (t.parentNode && t.parentNode.removeChild(t), t = null);
    }
  };
}, yw = function() {
  var e = vw();
  return function(t, n) {
    f.useEffect(function() {
      return e.add(t), function() {
        e.remove();
      };
    }, [t && n]);
  };
}, Yf = function() {
  var e = yw(), t = function(n) {
    var o = n.styles, r = n.dynamic;
    return e(o, r), null;
  };
  return t;
}, bw = {
  left: 0,
  top: 0,
  right: 0,
  gap: 0
}, ei = function(e) {
  return parseInt(e || "", 10) || 0;
}, ww = function(e) {
  var t = window.getComputedStyle(document.body), n = t[e === "padding" ? "paddingLeft" : "marginLeft"], o = t[e === "padding" ? "paddingTop" : "marginTop"], r = t[e === "padding" ? "paddingRight" : "marginRight"];
  return [ei(n), ei(o), ei(r)];
}, xw = function(e) {
  if (e === void 0 && (e = "margin"), typeof window > "u")
    return bw;
  var t = ww(e), n = document.documentElement.clientWidth, o = window.innerWidth;
  return {
    left: t[0],
    top: t[1],
    right: t[2],
    gap: Math.max(0, o - n + t[2] - t[0])
  };
}, Sw = Yf(), $o = "data-scroll-locked", Cw = function(e, t, n, o) {
  var r = e.left, s = e.top, a = e.right, i = e.gap;
  return n === void 0 && (n = "margin"), `
  .`.concat(rw, ` {
   overflow: hidden `).concat(o, `;
   padding-right: `).concat(i, "px ").concat(o, `;
  }
  body[`).concat($o, `] {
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
  
  .`).concat(Ss, ` {
    right: `).concat(i, "px ").concat(o, `;
  }
  
  .`).concat(Cs, ` {
    margin-right: `).concat(i, "px ").concat(o, `;
  }
  
  .`).concat(Ss, " .").concat(Ss, ` {
    right: 0 `).concat(o, `;
  }
  
  .`).concat(Cs, " .").concat(Cs, ` {
    margin-right: 0 `).concat(o, `;
  }
  
  body[`).concat($o, `] {
    `).concat(sw, ": ").concat(i, `px;
  }
`);
}, Su = function() {
  var e = parseInt(document.body.getAttribute($o) || "0", 10);
  return isFinite(e) ? e : 0;
}, jw = function() {
  f.useEffect(function() {
    return document.body.setAttribute($o, (Su() + 1).toString()), function() {
      var e = Su() - 1;
      e <= 0 ? document.body.removeAttribute($o) : document.body.setAttribute($o, e.toString());
    };
  }, []);
}, kw = function(e) {
  var t = e.noRelative, n = e.noImportant, o = e.gapMode, r = o === void 0 ? "margin" : o;
  jw();
  var s = f.useMemo(function() {
    return xw(r);
  }, [r]);
  return f.createElement(Sw, { styles: Cw(s, !t, r, n ? "" : "!important") });
}, Li = !1;
if (typeof window < "u")
  try {
    var ps = Object.defineProperty({}, "passive", {
      get: function() {
        return Li = !0, !0;
      }
    });
    window.addEventListener("test", ps, ps), window.removeEventListener("test", ps, ps);
  } catch {
    Li = !1;
  }
var Eo = Li ? { passive: !1 } : !1, Ew = function(e) {
  return e.tagName === "TEXTAREA";
}, Xf = function(e, t) {
  if (!(e instanceof Element))
    return !1;
  var n = window.getComputedStyle(e);
  return (
    // not-not-scrollable
    n[t] !== "hidden" && // contains scroll inside self
    !(n.overflowY === n.overflowX && !Ew(e) && n[t] === "visible")
  );
}, Rw = function(e) {
  return Xf(e, "overflowY");
}, Pw = function(e) {
  return Xf(e, "overflowX");
}, Cu = function(e, t) {
  var n = t.ownerDocument, o = t;
  do {
    typeof ShadowRoot < "u" && o instanceof ShadowRoot && (o = o.host);
    var r = Gf(e, o);
    if (r) {
      var s = Zf(e, o), a = s[1], i = s[2];
      if (a > i)
        return !0;
    }
    o = o.parentNode;
  } while (o && o !== n.body);
  return !1;
}, Nw = function(e) {
  var t = e.scrollTop, n = e.scrollHeight, o = e.clientHeight;
  return [
    t,
    n,
    o
  ];
}, Tw = function(e) {
  var t = e.scrollLeft, n = e.scrollWidth, o = e.clientWidth;
  return [
    t,
    n,
    o
  ];
}, Gf = function(e, t) {
  return e === "v" ? Rw(t) : Pw(t);
}, Zf = function(e, t) {
  return e === "v" ? Nw(t) : Tw(t);
}, Mw = function(e, t) {
  return e === "h" && t === "rtl" ? -1 : 1;
}, Aw = function(e, t, n, o, r) {
  var s = Mw(e, window.getComputedStyle(t).direction), a = s * o, i = n.target, c = t.contains(i), u = !1, d = a > 0, m = 0, p = 0;
  do {
    if (!i)
      break;
    var g = Zf(e, i), h = g[0], v = g[1], w = g[2], x = v - w - s * h;
    (h || x) && Gf(e, i) && (m += x, p += h);
    var j = i.parentNode;
    i = j && j.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? j.host : j;
  } while (
    // portaled content
    !c && i !== document.body || // self content
    c && (t.contains(i) || t === i)
  );
  return (d && Math.abs(m) < 1 || !d && Math.abs(p) < 1) && (u = !0), u;
}, ms = function(e) {
  return "changedTouches" in e ? [e.changedTouches[0].clientX, e.changedTouches[0].clientY] : [0, 0];
}, ju = function(e) {
  return [e.deltaX, e.deltaY];
}, ku = function(e) {
  return e && "current" in e ? e.current : e;
}, Iw = function(e, t) {
  return e[0] === t[0] && e[1] === t[1];
}, Lw = function(e) {
  return `
  .block-interactivity-`.concat(e, ` {pointer-events: none;}
  .allow-interactivity-`).concat(e, ` {pointer-events: all;}
`);
}, Dw = 0, Ro = [];
function Ow(e) {
  var t = f.useRef([]), n = f.useRef([0, 0]), o = f.useRef(), r = f.useState(Dw++)[0], s = f.useState(Yf)[0], a = f.useRef(e);
  f.useEffect(function() {
    a.current = e;
  }, [e]), f.useEffect(function() {
    if (e.inert) {
      document.body.classList.add("block-interactivity-".concat(r));
      var v = ow([e.lockRef.current], (e.shards || []).map(ku), !0).filter(Boolean);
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
    var x = ms(v), j = n.current, C = "deltaX" in v ? v.deltaX : j[0] - x[0], k = "deltaY" in v ? v.deltaY : j[1] - x[1], P, M = v.target, D = Math.abs(C) > Math.abs(k) ? "h" : "v";
    if ("touches" in v && D === "h" && M.type === "range")
      return !1;
    var b = window.getSelection(), T = b && b.anchorNode, $ = T ? T === M || T.contains(M) : !1;
    if ($)
      return !1;
    var F = Cu(D, M);
    if (!F)
      return !0;
    if (F ? P = D : (P = D === "v" ? "h" : "v", F = Cu(D, M)), !F)
      return !1;
    if (!o.current && "changedTouches" in v && (C || k) && (o.current = P), !P)
      return !0;
    var B = o.current || P;
    return Aw(B, w, v, B === "h" ? C : k);
  }, []), c = f.useCallback(function(v) {
    var w = v;
    if (!(!Ro.length || Ro[Ro.length - 1] !== s)) {
      var x = "deltaY" in w ? ju(w) : ms(w), j = t.current.filter(function(P) {
        return P.name === w.type && (P.target === w.target || w.target === P.shadowParent) && Iw(P.delta, x);
      })[0];
      if (j && j.should) {
        w.cancelable && w.preventDefault();
        return;
      }
      if (!j) {
        var C = (a.current.shards || []).map(ku).filter(Boolean).filter(function(P) {
          return P.contains(w.target);
        }), k = C.length > 0 ? i(w, C[0]) : !a.current.noIsolation;
        k && w.cancelable && w.preventDefault();
      }
    }
  }, []), u = f.useCallback(function(v, w, x, j) {
    var C = { name: v, delta: w, target: x, should: j, shadowParent: $w(x) };
    t.current.push(C), setTimeout(function() {
      t.current = t.current.filter(function(k) {
        return k !== C;
      });
    }, 1);
  }, []), d = f.useCallback(function(v) {
    n.current = ms(v), o.current = void 0;
  }, []), m = f.useCallback(function(v) {
    u(v.type, ju(v), v.target, i(v, e.lockRef.current));
  }, []), p = f.useCallback(function(v) {
    u(v.type, ms(v), v.target, i(v, e.lockRef.current));
  }, []);
  f.useEffect(function() {
    return Ro.push(s), e.setCallbacks({
      onScrollCapture: m,
      onWheelCapture: m,
      onTouchMoveCapture: p
    }), document.addEventListener("wheel", c, Eo), document.addEventListener("touchmove", c, Eo), document.addEventListener("touchstart", d, Eo), function() {
      Ro = Ro.filter(function(v) {
        return v !== s;
      }), document.removeEventListener("wheel", c, Eo), document.removeEventListener("touchmove", c, Eo), document.removeEventListener("touchstart", d, Eo);
    };
  }, []);
  var g = e.removeScrollBar, h = e.inert;
  return f.createElement(
    f.Fragment,
    null,
    h ? f.createElement(s, { styles: Lw(r) }) : null,
    g ? f.createElement(kw, { noRelative: e.noRelative, gapMode: e.gapMode }) : null
  );
}
function $w(e) {
  for (var t = null; e !== null; )
    e instanceof ShadowRoot && (t = e.host, e = e.host), e = e.parentNode;
  return t;
}
const _w = fw(Kf, Ow);
var Jf = f.forwardRef(function(e, t) {
  return f.createElement(la, Gt({}, e, { ref: t, sideCar: _w }));
});
Jf.classNames = la.classNames;
function Qf({ keepMounted: e, keepMountedMode: t = "activity", opened: n, onClose: o, id: r, transitionProps: s, onExitTransitionEnd: a, onEnterTransitionEnd: i, trapFocus: c, closeOnEscape: u, returnFocus: d, closeOnClickOutside: m, withinPortal: p, portalProps: g, lockScroll: h, children: v, zIndex: w, shadow: x, padding: j, __vars: C, unstyled: k, removeScrollProps: P, __handledEscapeEvents: M, ...D }) {
  const { _id: b, titleMounted: T, bodyMounted: $, shouldLockScroll: F, setTitleMounted: B, setBodyMounted: z } = nw({
    id: r,
    transitionProps: s,
    opened: n,
    trapFocus: c,
    closeOnEscape: u,
    onClose: o,
    returnFocus: d,
    handledEscapeEvents: M
  }), { key: L, ...V } = P || {};
  return /* @__PURE__ */ l.jsx(Wo, {
    ...g,
    withinPortal: p,
    children: /* @__PURE__ */ l.jsx(ew, {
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
      children: /* @__PURE__ */ l.jsx(Jf, {
        enabled: F && h,
        ...V,
        children: /* @__PURE__ */ l.jsx(oe, {
          ...D,
          id: b,
          __vars: {
            ...C,
            "--mb-z-index": (w || Bn("modal")).toString(),
            "--mb-shadow": qd(x),
            "--mb-padding": Nr(j)
          },
          children: v
        })
      }, L)
    })
  });
}
Qf.displayName = "@mantine/core/ModalBase";
function zw() {
  const e = yn();
  return f.useEffect(() => (e.setBodyMounted(!0), () => e.setBodyMounted(!1)), []), e.getBodyId();
}
var Ko = {
  title: "m_615af6c9",
  header: "m_b5489c3c",
  inner: "m_60c222c7",
  content: "m_fd1ab0aa",
  close: "m_606cb269",
  body: "m_5df29311"
};
function ep({ className: e, ...t }) {
  const n = zw(), o = yn();
  return /* @__PURE__ */ l.jsx(oe, {
    id: n,
    className: en({ [Ko.body]: !o.unstyled }, e),
    ...t
  });
}
ep.displayName = "@mantine/core/ModalBaseBody";
function tp({ className: e, onClick: t, ...n }) {
  const o = yn();
  return /* @__PURE__ */ l.jsx(Gs, {
    ...n,
    onClick: (r) => {
      o.onClose(), t?.(r);
    },
    className: en({ [Ko.close]: !o.unstyled }, e),
    unstyled: o.unstyled
  });
}
tp.displayName = "@mantine/core/ModalBaseCloseButton";
function np({ transitionProps: e, className: t, innerProps: n, onKeyDown: o, style: r, ref: s, ...a }) {
  const i = yn();
  return /* @__PURE__ */ l.jsx(qo, {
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
      className: en({ [Ko.inner]: !i.unstyled }, n.className),
      children: /* @__PURE__ */ l.jsx(ia, {
        active: i.opened && i.trapFocus,
        innerRef: s,
        children: /* @__PURE__ */ l.jsx(Jn, {
          ...a,
          component: "section",
          role: "dialog",
          tabIndex: -1,
          "aria-modal": !0,
          "aria-describedby": i.bodyMounted ? i.getBodyId() : void 0,
          "aria-labelledby": i.titleMounted ? i.getTitleId() : void 0,
          style: [r, c],
          className: en({ [Ko.content]: !i.unstyled }, t),
          unstyled: i.unstyled,
          children: a.children
        })
      })
    })
  });
}
np.displayName = "@mantine/core/ModalBaseContent";
function op({ className: e, ...t }) {
  const n = yn();
  return /* @__PURE__ */ l.jsx(oe, {
    component: "header",
    className: en({ [Ko.header]: !n.unstyled }, e),
    ...t
  });
}
op.displayName = "@mantine/core/ModalBaseHeader";
const Fw = {
  duration: 200,
  timingFunction: "ease",
  transition: "fade"
};
function Bw(e) {
  const t = yn();
  return {
    ...Fw,
    ...t.transitionProps,
    ...e
  };
}
function rp({ onClick: e, transitionProps: t, style: n, visible: o, ...r }) {
  const s = yn(), a = Bw(t);
  return /* @__PURE__ */ l.jsx(qo, {
    mounted: o !== void 0 ? o : s.opened,
    ...a,
    transition: "fade",
    children: (i) => /* @__PURE__ */ l.jsx(Td, {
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
rp.displayName = "@mantine/core/ModalBaseOverlay";
function Vw() {
  const e = yn();
  return f.useEffect(() => (e.setTitleMounted(!0), () => e.setTitleMounted(!1)), []), e.getTitleId();
}
function sp({ className: e, ...t }) {
  const n = Vw(), o = yn();
  return /* @__PURE__ */ l.jsx(oe, {
    component: "h2",
    className: en({ [Ko.title]: !o.unstyled }, e),
    id: n,
    ...t
  });
}
sp.displayName = "@mantine/core/ModalBaseTitle";
function Hw({ children: e }) {
  return /* @__PURE__ */ l.jsx(l.Fragment, { children: e });
}
const Ww = {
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
var ap = { root: "m_8bffd616" };
const eo = Kd((e) => {
  const t = ne("Flex", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, gap: c, rowGap: u, columnGap: d, align: m, justify: p, wrap: g, direction: h, attributes: v, ...w } = t, x = Te({
    name: "Flex",
    classes: ap,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: v,
    vars: i
  }), j = nr(), C = tv(), k = nv({
    styleProps: {
      gap: c,
      rowGap: u,
      columnGap: d,
      align: m,
      justify: p,
      wrap: g,
      direction: h
    },
    theme: j,
    data: Ww
  }), P = ov(), M = P && k.hasResponsiveStyles ? rv(k.styles, k.media) : C;
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [k.hasResponsiveStyles && /* @__PURE__ */ l.jsx(sv, {
    selector: `.${M}`,
    styles: k.styles,
    media: k.media,
    deduplicate: P
  }), /* @__PURE__ */ l.jsx(oe, {
    ...x("root", {
      className: M,
      style: av(k.inlineStyles)
    }),
    ...w
  })] });
});
eo.classes = ap;
eo.displayName = "@mantine/core/Flex";
function Uw(e, t) {
  if (!t || !e) return !1;
  let n = t.parentNode;
  for (; n != null; ) {
    if (n === e) return !0;
    n = n.parentNode;
  }
  return !1;
}
function qw({ target: e, parent: t, ref: n, displayAfterTransitionEnd: o, onTransitionStart: r, onTransitionEnd: s }) {
  const a = f.useRef(-1), i = f.useRef(e), [c, u] = f.useState(!1), [d, m] = f.useState(typeof o == "boolean" ? o : !1), p = () => {
    if (!e || !t || !n.current) return;
    const w = e.getBoundingClientRect(), x = t.getBoundingClientRect(), j = t.offsetWidth === 0 ? 1 : x.width / t.offsetWidth, C = t.offsetHeight === 0 ? 1 : x.height / t.offsetHeight, k = window.getComputedStyle(e), P = window.getComputedStyle(t), M = Rn(k.borderTopWidth) + Rn(P.borderTopWidth), D = Rn(k.borderLeftWidth) + Rn(P.borderLeftWidth), b = {
      top: (w.top - x.top) / C - M,
      left: (w.left - x.left) / j - D,
      width: w.width / j,
      height: w.height / C
    };
    n.current.style.transform = `translateY(${b.top}px) translateX(${b.left}px)`, n.current.style.width = `${b.width}px`, n.current.style.height = `${b.height}px`;
  }, g = () => {
    window.clearTimeout(a.current), n.current && (n.current.style.transitionDuration = "0ms"), p(), a.current = window.setTimeout(() => {
      n.current && (n.current.style.transitionDuration = "");
    }, 30);
  }, h = f.useRef(null), v = f.useRef(null);
  return f.useEffect(() => {
    if (c && i.current !== e && r && r(), i.current = e, p(), e)
      return h.current = new ResizeObserver(g), h.current.observe(e), t && (v.current = new ResizeObserver(g), v.current.observe(t)), () => {
        h.current?.disconnect(), v.current?.disconnect();
      };
  }, [t, e]), f.useEffect(() => {
    if (t) {
      const w = (x) => {
        Uw(x.target, t) && (g(), m(!1));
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
  }, [s]), Nv(() => {
    of() !== "test" && u(!0);
  }, 20, { autoInvoke: !0 }), Iv((w) => {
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
var ip = { root: "m_96b553a6" };
const lp = Oe((e, { transitionDuration: t }, { shouldReduceMotion: n }) => ({ root: { "--transition-duration": e.respectReducedMotion && n ? "0ms" : typeof t == "number" ? `${t}ms` : t || "150ms" } })), ca = ce((e) => {
  const t = ne("FloatingIndicator", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, target: c, parent: u, transitionDuration: d, mod: m, displayAfterTransitionEnd: p, onTransitionStart: g, onTransitionEnd: h, attributes: v, ref: w, ...x } = t, j = ul(), C = Te({
    name: "FloatingIndicator",
    classes: ip,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: v,
    vars: i,
    varsResolver: lp,
    stylesCtx: { shouldReduceMotion: j }
  }), k = f.useRef(null), { initialized: P, hidden: M } = qw({
    target: c,
    parent: u,
    ref: k,
    displayAfterTransitionEnd: p,
    onTransitionStart: g,
    onTransitionEnd: h
  }), D = ze(w, k);
  return !c || !u ? null : /* @__PURE__ */ l.jsx(oe, {
    ref: D,
    mod: [{
      initialized: P,
      hidden: M
    }, m],
    ...C("root"),
    ...x
  });
});
ca.displayName = "@mantine/core/FloatingIndicator";
ca.classes = ip;
ca.varsResolver = lp;
const [Kw, Tl] = sn("Accordion component was not found in the tree");
function Ml({ style: e, size: t = 16, ...n }) {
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
Ml.displayName = "@mantine/core/AccordionChevron";
const [Yw, cp] = sn("Accordion.Item component was not found in the tree");
var Yr = {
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
const Al = ce((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, chevron: a, icon: i, onClick: c, onKeyDown: u, children: d, disabled: m, mod: p, ...g } = ne("AccordionControl", null, e), { value: h } = cp(), v = Tl(), w = v.isItemActive(h), x = typeof v.order == "number", j = `h${v.order}`, C = /* @__PURE__ */ l.jsxs(ao, {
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
        disabled: m
      },
      p
    ],
    onClick: (k) => {
      c?.(k), v.onChange(h);
    },
    type: "button",
    disabled: m,
    "aria-expanded": w,
    "aria-controls": v.getRegionId(h),
    id: v.getControlId(h),
    onKeyDown: Xd({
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
Al.displayName = "@mantine/core/AccordionControl";
Al.classes = Yr;
const Il = ce((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, value: a, mod: i, ...c } = ne("AccordionItem", null, e), u = Tl();
  return /* @__PURE__ */ l.jsx(Yw, {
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
Il.displayName = "@mantine/core/AccordionItem";
Il.classes = Yr;
const Ll = ce((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: a, keepMounted: i, keepMountedMode: c, ...u } = ne("AccordionPanel", null, e), { value: d } = cp(), m = Tl();
  return /* @__PURE__ */ l.jsx(sf, {
    ...m.getStyles("panel", {
      className: n,
      classNames: t,
      style: o,
      styles: r
    }),
    expanded: m.isItemActive(d),
    transitionDuration: m.transitionDuration ?? 200,
    role: "region",
    id: m.getRegionId(d),
    "aria-labelledby": m.getControlId(d),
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
Ll.displayName = "@mantine/core/AccordionPanel";
Ll.classes = Yr;
const Xw = {
  multiple: !1,
  loop: !0,
  disableChevronRotation: !1,
  disableCollapse: !1,
  chevronPosition: "right",
  variant: "default",
  chevronSize: "auto",
  chevronIconSize: 16,
  keepMountedMode: "activity"
}, up = Oe((e, { transitionDuration: t, chevronSize: n, radius: o }) => ({ root: {
  "--accordion-transition-duration": t === void 0 ? void 0 : `${t}ms`,
  "--accordion-chevron-size": n === void 0 ? void 0 : Ie(n),
  "--accordion-radius": o === void 0 ? void 0 : ht(o)
} })), Ae = Hn((e) => {
  const t = ne("Accordion", Xw, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, children: c, multiple: u, value: d, defaultValue: m, onChange: p, id: g, loop: h, transitionDuration: v, disableChevronRotation: w, disableCollapse: x, chevronPosition: j, chevronSize: C, order: k, chevron: P, variant: M, radius: D, chevronIconSize: b, attributes: T, keepMounted: $, keepMountedMode: F, ...B } = t, z = jt(g), [L, V] = Qe({
    value: d,
    defaultValue: m,
    finalValue: u ? [] : null,
    onChange: p
  }), A = (O) => Array.isArray(L) ? L.includes(O) : O === L, R = (O) => {
    if (!Array.isArray(L) && x && O === L) return;
    const I = Array.isArray(L) ? L.includes(O) ? L.filter((_) => _ !== O) : [...L, O] : O === L ? null : O;
    V(I);
  }, N = Te({
    name: "Accordion",
    classes: Yr,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: T,
    vars: i,
    varsResolver: up
  });
  return /* @__PURE__ */ l.jsx(Kw, {
    value: {
      isItemActive: A,
      onChange: R,
      getControlId: Ms(`${z}-control`, "Accordion.Item component was rendered with invalid value or without value"),
      getRegionId: Ms(`${z}-panel`, "Accordion.Item component was rendered with invalid value or without value"),
      chevron: P === null ? null : P || /* @__PURE__ */ l.jsx(Ml, { size: b }),
      transitionDuration: v,
      disableChevronRotation: w,
      chevronPosition: j,
      order: k,
      loop: h,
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
Ae.classes = Yr;
Ae.varsResolver = up;
Ae.displayName = "@mantine/core/Accordion";
Ae.Item = Il;
Ae.Panel = Ll;
Ae.Control = Al;
Ae.Chevron = Ml;
var dp = {
  root: "m_66836ed3",
  wrapper: "m_a5d60502",
  body: "m_667c2793",
  title: "m_6a03f287",
  label: "m_698f4f23",
  icon: "m_667f2a6a",
  message: "m_7fa78076",
  closeButton: "m_87f54839"
};
const fp = Oe((e, { radius: t, color: n, variant: o, autoContrast: r }) => {
  const s = e.variantColorResolver({
    color: n || e.primaryColor,
    theme: e,
    variant: o || "light",
    autoContrast: r
  });
  return { root: {
    "--alert-radius": t === void 0 ? void 0 : ht(t),
    "--alert-bg": n || o ? s.background : void 0,
    "--alert-color": s.color,
    "--alert-bd": n || o ? s.border : void 0
  } };
}), ua = ce((e) => {
  const t = ne("Alert", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, radius: c, color: u, title: d, children: m, id: p, icon: g, withCloseButton: h, onClose: v, closeButtonLabel: w, variant: x, autoContrast: j, role: C, attributes: k, ...P } = t, M = Te({
    name: "Alert",
    classes: dp,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: k,
    vars: i,
    varsResolver: fp
  }), D = jt(p), b = d && `${D}-title` || void 0, T = `${D}-body`;
  return /* @__PURE__ */ l.jsx(oe, {
    id: D,
    ...M("root", { variant: x }),
    variant: x,
    ...P,
    role: C || "alert",
    "aria-describedby": m ? T : void 0,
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
            "data-with-close-button": h || void 0,
            children: /* @__PURE__ */ l.jsx("span", {
              id: b,
              ...M("label"),
              children: d
            })
          }), m && /* @__PURE__ */ l.jsx("div", {
            id: T,
            ...M("message"),
            "data-variant": x,
            children: m
          })]
        }),
        h && /* @__PURE__ */ l.jsx(Gs, {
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
ua.classes = dp;
ua.varsResolver = fp;
ua.displayName = "@mantine/core/Alert";
function pp(e) {
  return typeof e == "string" ? {
    value: e,
    label: e
  } : typeof e == "object" && "value" in e && !("label" in e) ? {
    value: e.value,
    label: `${e.value}`,
    disabled: e.disabled
  } : typeof e == "object" && "group" in e ? {
    group: e.group,
    items: e.items.map((t) => pp(t))
  } : typeof e == "number" || typeof e == "bigint" || typeof e == "boolean" ? {
    value: e,
    label: `${e}`
  } : e;
}
function mp(e) {
  return e ? e.map((t) => pp(t)) : [];
}
function hp(e) {
  return e.reduce((t, n) => "group" in n ? {
    ...t,
    ...hp(n.items)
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
const Gw = { error: null }, gp = Oe((e, { size: t, color: n }) => ({ chevron: {
  "--combobox-chevron-size": Be(t, "combobox-chevron-size"),
  "--combobox-chevron-color": n ? Je(n, e) : void 0
} })), Xr = ce((e) => {
  const t = ne("ComboboxChevron", Gw, e), { size: n, error: o, style: r, className: s, classNames: a, styles: i, unstyled: c, vars: u, attributes: d, mod: m, ...p } = t, g = Te({
    name: "ComboboxChevron",
    classes: dt,
    props: t,
    style: r,
    className: s,
    classNames: a,
    styles: i,
    unstyled: c,
    vars: u,
    varsResolver: gp,
    attributes: d,
    rootSelector: "chevron"
  });
  return /* @__PURE__ */ l.jsx(oe, {
    component: "svg",
    ...p,
    ...g("chevron"),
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
Xr.classes = dt;
Xr.varsResolver = gp;
Xr.displayName = "@mantine/core/ComboboxChevron";
const [Zw, Et] = sn("Combobox component was not found in tree");
function vp({ onMouseDown: e, onClick: t, onClear: n, ...o }) {
  return /* @__PURE__ */ l.jsx(It.ClearButton, {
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
vp.displayName = "@mantine/core/ComboboxClearButton";
const Dl = ce((e) => {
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
Dl.classes = dt;
Dl.displayName = "@mantine/core/ComboboxDropdown";
const Jw = { refProp: "ref" }, yp = ce((e) => {
  const { children: t, refProp: n, ref: o } = ne("ComboboxDropdownTarget", Jw, e);
  if (Et(), !Nd(t)) throw new Error("Combobox.DropdownTarget component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  return /* @__PURE__ */ l.jsx(Ue.Target, {
    ref: o,
    refProp: n,
    children: t
  });
});
yp.displayName = "@mantine/core/ComboboxDropdownTarget";
const Ol = ce((e) => {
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
Ol.classes = dt;
Ol.displayName = "@mantine/core/ComboboxEmpty";
function $l({ onKeyDown: e, onClick: t, withKeyboardNavigation: n, withAriaAttributes: o, withExpandedAttribute: r, targetType: s, autoComplete: a }) {
  const i = Et(), [c, u] = f.useState(null), d = (g) => {
    if (e?.(g), !i.readOnly && n) {
      if (g.nativeEvent.isComposing) return;
      if (g.nativeEvent.code === "ArrowDown" && (g.preventDefault(), i.store.dropdownOpened ? u(i.store.selectNextOption()) : (i.store.openDropdown("keyboard"), u(i.store.selectActiveOption()), i.store.updateSelectedOptionIndex("selected", { scrollIntoView: !0 }))), g.nativeEvent.code === "ArrowUp" && (g.preventDefault(), i.store.dropdownOpened ? u(i.store.selectPreviousOption()) : (i.store.openDropdown("keyboard"), u(i.store.selectActiveOption()), i.store.updateSelectedOptionIndex("selected", { scrollIntoView: !0 }))), g.nativeEvent.code === "Enter" || g.nativeEvent.code === "NumpadEnter") {
        if (g.nativeEvent.keyCode === 229) return;
        const h = i.store.getSelectedOptionIndex();
        i.store.dropdownOpened && h !== -1 ? (g.preventDefault(), i.store.clickSelectedOption()) : s === "button" && (g.preventDefault(), i.store.openDropdown("keyboard"));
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
const Qw = {
  refProp: "ref",
  targetType: "input",
  withKeyboardNavigation: !0,
  withAriaAttributes: !0,
  withExpandedAttribute: !1,
  autoComplete: "off"
}, bp = ce((e) => {
  const { children: t, refProp: n, withKeyboardNavigation: o, withAriaAttributes: r, withExpandedAttribute: s, targetType: a, autoComplete: i, ref: c, ...u } = ne("ComboboxEventsTarget", Qw, e), d = mo(t);
  if (!d) throw new Error("Combobox.EventsTarget component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const m = Et(), p = $l({
    targetType: a,
    withAriaAttributes: r,
    withKeyboardNavigation: o,
    withExpandedAttribute: s,
    onKeyDown: d.props.onKeyDown,
    onClick: d.props.onClick,
    autoComplete: i
  });
  return f.cloneElement(d, {
    ...p,
    ...u,
    [n]: ze(c, m.store.targetRef, Js(d))
  });
});
bp.displayName = "@mantine/core/ComboboxEventsTarget";
const _l = ce((e) => {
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
_l.classes = dt;
_l.displayName = "@mantine/core/ComboboxFooter";
const zl = ce((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: a, label: i, id: c, ...u } = ne("ComboboxGroup", null, e), d = Et(), m = jt(c), p = i != null && i !== !1 && i !== "";
  return /* @__PURE__ */ l.jsxs(oe, {
    role: "group",
    "aria-labelledby": p ? m : void 0,
    ...d.getStyles("group", {
      className: n,
      classNames: t,
      style: o,
      styles: r
    }),
    ...u,
    children: [p && /* @__PURE__ */ l.jsx("div", {
      id: m,
      ...d.getStyles("groupLabel", {
        classNames: t,
        styles: r
      }),
      children: i
    }), a]
  });
});
zl.classes = dt;
zl.displayName = "@mantine/core/ComboboxGroup";
const Fl = ce((e) => {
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
Fl.classes = dt;
Fl.displayName = "@mantine/core/ComboboxHeader";
function wp({ value: e, valuesDivider: t = ",", ...n }) {
  return /* @__PURE__ */ l.jsx("input", {
    type: "hidden",
    value: Array.isArray(e) ? e.join(t) : e ? `${e}` : "",
    ...n
  });
}
wp.displayName = "@mantine/core/ComboboxHiddenInput";
const Bl = ce((e) => {
  const t = ne("ComboboxOption", null, e), { classNames: n, className: o, style: r, styles: s, vars: a, onClick: i, id: c, active: u, onMouseDown: d, onMouseOver: m, disabled: p, selected: g, mod: h, ...v } = t, w = Et(), x = f.useId(), j = c || x;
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
        "combobox-disabled": p,
        "combobox-selected": g
      },
      h
    ],
    role: "option",
    onClick: (C) => {
      p ? C.preventDefault() : (w.onOptionSubmit?.(t.value, t), i?.(C));
    },
    onMouseDown: (C) => {
      C.preventDefault(), d?.(C);
    },
    onMouseOver: (C) => {
      w.resetSelectionOnOptionHover && w.store.resetSelectedOption(), m?.(C);
    }
  });
});
Bl.classes = dt;
Bl.displayName = "@mantine/core/ComboboxOption";
const Vl = ce((e) => {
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
    onMouseDown: (m) => {
      m.preventDefault(), a?.(m);
    }
  });
});
Vl.classes = dt;
Vl.displayName = "@mantine/core/ComboboxOptions";
const ex = {
  withAriaAttributes: !0,
  withKeyboardNavigation: !0
}, Hl = ce((e) => {
  const { classNames: t, styles: n, unstyled: o, vars: r, withAriaAttributes: s, onKeyDown: a, onClick: i, withKeyboardNavigation: c, size: u, ref: d, ...m } = ne("ComboboxSearch", ex, e), p = Et(), g = p.getStyles("search"), h = $l({
    targetType: "input",
    withAriaAttributes: s,
    withKeyboardNavigation: c,
    withExpandedAttribute: !1,
    onKeyDown: a,
    onClick: i,
    autoComplete: "off"
  });
  return /* @__PURE__ */ l.jsx(It, {
    ref: ze(d, p.store.searchRef),
    classNames: [{ input: g.className }, t],
    styles: [{ input: g.style }, n],
    size: u || p.size,
    ...h,
    ...m,
    __staticSelector: "Combobox"
  });
});
Hl.classes = dt;
Hl.displayName = "@mantine/core/ComboboxSearch";
const tx = {
  refProp: "ref",
  targetType: "input",
  withKeyboardNavigation: !0,
  withAriaAttributes: !0,
  withExpandedAttribute: !1,
  autoComplete: "off"
}, xp = ce((e) => {
  const { children: t, refProp: n, withKeyboardNavigation: o, withAriaAttributes: r, withExpandedAttribute: s, targetType: a, autoComplete: i, ref: c, ...u } = ne("ComboboxTarget", tx, e), d = mo(t);
  if (!d) throw new Error("Combobox.Target component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const m = Et(), p = $l({
    targetType: a,
    withAriaAttributes: r,
    withKeyboardNavigation: o,
    withExpandedAttribute: s,
    onKeyDown: d.props.onKeyDown,
    onClick: d.props.onClick,
    autoComplete: i
  }), g = f.cloneElement(d, {
    ...p,
    ...u
  });
  return /* @__PURE__ */ l.jsx(Ue.Target, {
    refProp: n,
    ref: ze(c, m.store.targetRef),
    children: g
  });
});
xp.displayName = "@mantine/core/ComboboxTarget";
function nx(e, t, n) {
  for (let o = e - 1; o >= 0; o -= 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  if (n) {
    for (let o = t.length - 1; o > -1; o -= 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  }
  return e;
}
function ox(e, t, n) {
  for (let o = e + 1; o < t.length; o += 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  if (n) {
    for (let o = 0; o < t.length; o += 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  }
  return e;
}
function rx(e) {
  for (let t = 0; t < e.length; t += 1) if (!e[t].hasAttribute("data-combobox-disabled")) return t;
  return -1;
}
function Wl({ defaultOpened: e, opened: t, onOpenedChange: n, onDropdownClose: o, onDropdownOpen: r, loop: s = !0, scrollBehavior: a = "instant" } = {}) {
  const [i, c] = Qe({
    value: t,
    defaultValue: e,
    finalValue: !1,
    onChange: n
  }), u = f.useRef(null), d = f.useRef(-1), m = f.useRef(null), p = f.useRef(null), g = f.useRef(-1), h = f.useRef(-1), v = f.useRef(-1), w = f.useCallback((A = "unknown") => {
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
    const A = Yt(p.current);
    ys(`#${u.current} [data-combobox-selected]`, A)?.removeAttribute("data-combobox-selected");
  }, []), k = f.useCallback((A) => {
    const R = Yt(p.current), N = ys(`#${u.current}`, R), O = N ? ln("[data-combobox-option]", N) : null;
    if (!O) return null;
    const I = A >= O.length ? 0 : A < 0 ? O.length - 1 : A;
    return d.current = I, O?.[I] && !O[I].hasAttribute("data-combobox-disabled") ? (C(), O[I].setAttribute("data-combobox-selected", "true"), O[I].scrollIntoView({
      block: "nearest",
      behavior: a
    }), O[I].id) : null;
  }, [a, C]), P = f.useCallback(() => {
    const A = Yt(p.current), R = ys(`#${u.current} [data-combobox-active]`, A);
    if (R) {
      const N = ln(`#${u.current} [data-combobox-option]`, A).findIndex((O) => O === R);
      return k(N);
    }
    return k(0);
  }, [k]), M = f.useCallback(() => {
    const A = Yt(p.current), R = ln(`#${u.current} [data-combobox-option]`, A);
    return k(ox(d.current, R, s));
  }, [k, s]), D = f.useCallback(() => {
    const A = Yt(p.current), R = ln(`#${u.current} [data-combobox-option]`, A);
    return k(nx(d.current, R, s));
  }, [k, s]), b = f.useCallback(() => {
    const A = Yt(p.current), R = ln(`#${u.current} [data-combobox-option]`, A);
    return k(rx(R));
  }, [k]), T = f.useCallback((A = "selected", R) => {
    if (typeof A == "number") {
      d.current = A;
      const N = Yt(p.current), O = ln(`#${u.current} [data-combobox-option]`, N);
      R?.scrollIntoView && O[A]?.scrollIntoView({
        block: "nearest",
        behavior: a
      });
      return;
    }
    v.current = window.setTimeout(() => {
      const N = Yt(p.current), O = ln(`#${u.current} [data-combobox-option]`, N), I = O.findIndex((_) => _.hasAttribute(`data-combobox-${A}`));
      d.current = I, R?.scrollIntoView && O[I]?.scrollIntoView({
        block: "nearest",
        behavior: a
      });
    }, 0);
  }, []), $ = f.useCallback(() => {
    d.current = -1, C();
  }, [C]), F = f.useCallback(() => {
    const A = Yt(p.current);
    ln(`#${u.current} [data-combobox-option]`, A)?.[d.current]?.click();
  }, []), B = f.useCallback((A) => {
    u.current = A;
  }, []), z = f.useCallback(() => {
    g.current = window.setTimeout(() => m.current?.focus(), 0);
  }, []), L = f.useCallback(() => {
    h.current = window.setTimeout(() => p.current?.focus(), 0);
  }, []), V = f.useCallback(() => d.current, []);
  return f.useEffect(() => () => {
    window.clearTimeout(g.current), window.clearTimeout(h.current), window.clearTimeout(v.current);
  }, []), {
    dropdownOpened: i,
    openDropdown: w,
    closeDropdown: x,
    toggleDropdown: j,
    selectedOptionIndex: d.current,
    getSelectedOptionIndex: V,
    selectOption: k,
    selectFirstOption: b,
    selectActiveOption: P,
    selectNextOption: M,
    selectPreviousOption: D,
    resetSelectedOption: $,
    updateSelectedOptionIndex: T,
    listId: u.current,
    setListId: B,
    clickSelectedOption: F,
    searchRef: m,
    focusSearchInput: z,
    targetRef: p,
    focusTarget: L
  };
}
const sx = {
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
}, Sp = Oe((e, { size: t, dropdownPadding: n }) => ({
  options: {
    "--combobox-option-fz": Ts(t),
    "--combobox-option-padding": Be(t, "combobox-option-padding")
  },
  dropdown: {
    "--combobox-padding": n === void 0 ? void 0 : Ie(n),
    "--combobox-option-fz": Ts(t),
    "--combobox-option-padding": Be(t, "combobox-option-padding")
  }
})), Ee = (e) => {
  const t = ne("Combobox", sx, e), { classNames: n, styles: o, unstyled: r, children: s, store: a, vars: i, onOptionSubmit: c, onClose: u, size: d, dropdownPadding: m, resetSelectionOnOptionHover: p, __staticSelector: g, readOnly: h, attributes: v, floatingHeight: w, middlewares: x, ...j } = t, C = w === "viewport" ? {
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
  } : x, k = Wl(), P = a || k, M = Te({
    name: g || "Combobox",
    classes: dt,
    props: t,
    classNames: n,
    styles: o,
    unstyled: r,
    attributes: v,
    vars: i,
    varsResolver: Sp
  }), D = () => {
    u?.(), P.closeDropdown();
  };
  return /* @__PURE__ */ l.jsx(Zw, {
    value: {
      getStyles: M,
      store: P,
      onOptionSubmit: c,
      size: d,
      resetSelectionOnOptionHover: p,
      readOnly: h,
      floatingHeight: w
    },
    children: /* @__PURE__ */ l.jsx(Ue, {
      opened: P.dropdownOpened,
      ...j,
      middlewares: C,
      onChange: (b) => !b && D(),
      withRoles: !1,
      unstyled: r,
      children: s
    })
  });
}, ax = (e) => e;
Ee.extend = ax;
Ee.classes = dt;
Ee.varsResolver = Sp;
Ee.displayName = "@mantine/core/Combobox";
Ee.Target = xp;
Ee.Dropdown = Dl;
Ee.Options = Vl;
Ee.Option = Bl;
Ee.Search = Hl;
Ee.Empty = Ol;
Ee.Chevron = Xr;
Ee.Footer = _l;
Ee.Header = Fl;
Ee.EventsTarget = bp;
Ee.DropdownTarget = yp;
Ee.Group = zl;
Ee.ClearButton = vp;
Ee.HiddenInput = wp;
function Cp({ children: e, role: t }) {
  const n = f.use(uv);
  return n ? /* @__PURE__ */ l.jsx("div", {
    role: t,
    "aria-labelledby": n.labelId,
    "aria-describedby": n.describedBy,
    children: e
  }) : /* @__PURE__ */ l.jsx(l.Fragment, { children: e });
}
const Ul = f.createContext(null), ix = { hiddenInputValuesSeparator: "," }, ql = Hn(((e) => {
  const { value: t, defaultValue: n, onChange: o, size: r, wrapperProps: s, children: a, readOnly: i, name: c, hiddenInputValuesSeparator: u, hiddenInputProps: d, maxSelectedValues: m, disabled: p, ...g } = ne("CheckboxGroup", ix, e), [h, v] = Qe({
    value: t,
    defaultValue: n,
    finalValue: [],
    onChange: o
  }), w = (C) => {
    const k = typeof C == "string" ? C : C.currentTarget.value;
    if (i) return;
    const P = h.includes(k);
    !P && m && h.length >= m || v(P ? h.filter((M) => M !== k) : [...h, k]);
  }, x = (C) => {
    if (p) return !0;
    if (!m) return !1;
    const k = h.includes(C), P = h.length >= m;
    return !k && P;
  }, j = h.join(u);
  return /* @__PURE__ */ l.jsx(Ul, {
    value: {
      value: h,
      onChange: w,
      size: r,
      isDisabled: x
    },
    children: /* @__PURE__ */ l.jsxs(It.Wrapper, {
      size: r,
      ...s,
      ...g,
      labelElement: "div",
      __staticSelector: "CheckboxGroup",
      children: [/* @__PURE__ */ l.jsx(Cp, {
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
ql.classes = It.Wrapper.classes;
ql.displayName = "@mantine/core/CheckboxGroup";
var jp = { card: "m_26775b0a" };
const kp = f.createContext(null), lx = { withBorder: !0 }, Ep = Oe((e, { radius: t }) => ({ card: { "--card-radius": ht(t) } })), da = ce((e) => {
  const t = ne("CheckboxCard", lx, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, checked: c, mod: u, withBorder: d, value: m, onClick: p, defaultChecked: g, onChange: h, indeterminate: v, attributes: w, ...x } = t, j = Te({
    name: "CheckboxCard",
    classes: jp,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: w,
    vars: i,
    varsResolver: Ep,
    rootSelector: "card"
  }), C = f.use(Ul), k = typeof c == "boolean" ? c : C ? C.value.includes(m || "") : void 0, [P, M] = Qe({
    value: k,
    defaultValue: g,
    finalValue: !1,
    onChange: h
  });
  return /* @__PURE__ */ l.jsx(kp, {
    value: {
      checked: P,
      indeterminate: v
    },
    children: /* @__PURE__ */ l.jsx(ao, {
      mod: [{
        "with-border": d,
        checked: P,
        indeterminate: v
      }, u],
      ...j("card"),
      ...x,
      role: "checkbox",
      "aria-checked": v ? "mixed" : P,
      onClick: (D) => {
        p?.(D), C?.onChange(m || ""), M(!P);
      }
    })
  });
});
da.displayName = "@mantine/core/CheckboxCard";
da.classes = jp;
da.varsResolver = Ep;
function Kl({ size: e, style: t, ...n }) {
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
function Rp({ indeterminate: e, ...t }) {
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
  }) : /* @__PURE__ */ l.jsx(Kl, { ...t });
}
var Pp = {
  indicator: "m_5e5256ee",
  icon: "m_1b1c543a",
  "indicator--outline": "m_76e20374"
};
const cx = {
  icon: Rp,
  variant: "filled",
  radius: "sm"
}, Np = Oe((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = Xs({
    color: n || e.primaryColor,
    theme: e
  }), c = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { indicator: {
    "--checkbox-size": Be(o, "checkbox-size"),
    "--checkbox-radius": t === void 0 ? void 0 : ht(t),
    "--checkbox-color": s === "outline" ? c : Je(n, e),
    "--checkbox-icon-color": r ? Je(r, e) : Kr(a, e) ? or({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), fa = ce((e) => {
  const t = ne("CheckboxIndicator", cx, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, icon: c, indeterminate: u, radius: d, color: m, iconColor: p, autoContrast: g, checked: h, mod: v, variant: w, disabled: x, attributes: j, ...C } = t, k = Te({
    name: "CheckboxIndicator",
    classes: Pp,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: j,
    vars: i,
    varsResolver: Np,
    rootSelector: "indicator"
  }), P = f.use(kp), M = typeof u == "boolean" ? u : P?.indeterminate, D = typeof h == "boolean" || typeof u == "boolean" ? h || u : P?.checked || P?.indeterminate || !1;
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
fa.displayName = "@mantine/core/CheckboxIndicator";
fa.classes = Pp;
fa.varsResolver = Np;
var Tp = {
  root: "m_5f75b09e",
  body: "m_5f6e695e",
  labelWrapper: "m_d3ea56bb",
  label: "m_8ee546b8",
  description: "m_328f68c0",
  error: "m_8e8a99cc"
};
const ux = Tp;
function Yl({ __staticSelector: e, __stylesApiProps: t, className: n, classNames: o, styles: r, unstyled: s, children: a, label: i, description: c, id: u, disabled: d, error: m, size: p, labelPosition: g = "left", bodyElement: h = "div", labelElement: v = "label", variant: w, style: x, vars: j, mod: C, attributes: k, ...P }) {
  const M = Te({
    name: e,
    props: t,
    className: n,
    style: x,
    classes: Tp,
    classNames: o,
    styles: r,
    unstyled: s,
    attributes: k
  }), D = c ? `${u}-description` : void 0, b = m && typeof m != "boolean" ? `${u}-error` : void 0;
  return /* @__PURE__ */ l.jsx(oe, {
    ...M("root"),
    __vars: {
      "--label-fz": Ts(p),
      "--label-lh": Be(p, "label-lh")
    },
    mod: [{ "label-position": g }, C],
    variant: w,
    size: p,
    ...P,
    children: /* @__PURE__ */ l.jsxs(oe, {
      component: h,
      htmlFor: h === "label" ? u : void 0,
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
          c && /* @__PURE__ */ l.jsx(It.Description, {
            id: D,
            size: p,
            __inheritStyles: !1,
            ...M("description"),
            children: c
          }),
          m && typeof m != "boolean" && /* @__PURE__ */ l.jsx(It.Error, {
            id: b,
            size: p,
            __inheritStyles: !1,
            ...M("error"),
            children: m
          })
        ]
      })]
    })
  });
}
Yl.displayName = "@mantine/core/InlineInput";
var Mp = {
  root: "m_bf2d988c",
  inner: "m_26062bec",
  input: "m_26063560",
  icon: "m_bf295423",
  "input--outline": "m_215c4542"
};
const dx = {
  labelPosition: "right",
  icon: Rp,
  withErrorStyles: !0,
  variant: "filled",
  radius: "sm"
}, Ap = Oe((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = Xs({
    color: n || e.primaryColor,
    theme: e
  }), c = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { root: {
    "--checkbox-size": Be(o, "checkbox-size"),
    "--checkbox-radius": t === void 0 ? void 0 : ht(t),
    "--checkbox-color": s === "outline" ? c : Je(n, e),
    "--checkbox-icon-color": r ? Je(r, e) : Kr(a, e) ? or({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), on = ce((e) => {
  const t = ne("Checkbox", dx, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, color: c, label: u, id: d, size: m, radius: p, wrapperProps: g, checked: h, labelPosition: v, description: w, error: x, disabled: j, variant: C, indeterminate: k, icon: P, rootRef: M, iconColor: D, onChange: b, autoContrast: T, mod: $, attributes: F, readOnly: B, onClick: z, withErrorStyles: L, ref: V, ...A } = t, R = f.useRef(null), N = f.use(Ul), O = m || N?.size, I = Te({
    name: "Checkbox",
    props: t,
    classes: Mp,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: F,
    vars: i,
    varsResolver: Ap
  }), { styleProps: _, rest: H } = Yd(A), W = jt(d), X = [
    w ? `${W}-description` : void 0,
    x && typeof x != "boolean" ? `${W}-error` : void 0,
    H["aria-describedby"]
  ].filter(Boolean).join(" ") || void 0, ee = {
    checked: N?.value.includes(H.value) ?? h,
    onChange: (J) => {
      B || (N?.onChange(J), b?.(J));
    }
  }, re = N?.isDisabled?.(H.value) ?? !1, Q = j || re;
  return f.useEffect(() => {
    R.current && (R.current.indeterminate = k || !1, k ? R.current.setAttribute("data-indeterminate", "true") : R.current.removeAttribute("data-indeterminate"));
  }, [k]), /* @__PURE__ */ l.jsx(Yl, {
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
    "data-checked": ee.checked || h || void 0,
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
        ref: ze(R, V),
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
      }), /* @__PURE__ */ l.jsx(P, {
        indeterminate: k,
        ...I("icon")
      })]
    })
  });
});
on.classes = {
  ...Mp,
  ...ux
};
on.varsResolver = Ap;
on.displayName = "@mantine/core/Checkbox";
on.Group = ql;
on.Indicator = fa;
on.Card = da;
function Ar(e) {
  return "group" in e;
}
function Ip({ options: e, search: t, limit: n }) {
  const o = t.trim().toLowerCase(), r = [];
  for (let s = 0; s < e.length; s += 1) {
    const a = e[s];
    if (r.length === n) return r;
    Ar(a) && r.push({
      group: a.group,
      items: Ip({
        options: a.items,
        search: t,
        limit: n - r.length
      })
    }), Ar(a) || a.label.toLowerCase().includes(o) && r.push(a);
  }
  return r;
}
function fx(e) {
  if (e.length === 0) return !0;
  for (const t of e)
    if (!("group" in t) || t.items.length > 0) return !1;
  return !0;
}
function Lp(e, t = /* @__PURE__ */ new Set()) {
  if (Array.isArray(e))
    for (const n of e) if (Ar(n)) Lp(n.items, t);
    else {
      if (typeof n.value > "u") throw new Error("[@mantine/core] Each option must have value property");
      if (t.has(n.value)) throw new Error(`[@mantine/core] Duplicate options are not supported. Option with value "${n.value}" was provided more than once`);
      t.add(n.value);
    }
}
function px(e, t) {
  return Array.isArray(e) ? e.includes(t) : e === t;
}
function Dp({ data: e, withCheckIcon: t, withAlignedLabels: n, value: o, checkIconPosition: r, unstyled: s, renderOption: a }) {
  if (!Ar(e)) {
    const c = px(o, e.value), u = t && (c ? /* @__PURE__ */ l.jsx(Kl, { className: dt.optionsDropdownCheckIcon }) : n ? /* @__PURE__ */ l.jsx("div", { className: dt.optionsDropdownCheckPlaceholder }) : null), d = /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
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
  const i = e.items.map((c) => /* @__PURE__ */ l.jsx(Dp, {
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
function mx({ data: e, hidden: t, hiddenWhenEmpty: n, filter: o, search: r, limit: s, maxDropdownHeight: a, floatingHeight: i, withScrollArea: c = !0, filterOptions: u = !0, withCheckIcon: d = !1, withAlignedLabels: m = !1, value: p, checkIconPosition: g, nothingFoundMessage: h, unstyled: v, labelId: w, renderOption: x, scrollAreaProps: j, "aria-label": C }) {
  const k = Et();
  Lp(e);
  const P = typeof r == "string" ? (o || Ip)({
    options: e,
    search: u ? r : "",
    limit: s ?? 1 / 0
  }) : e, M = fx(P), D = P.map((b, T) => /* @__PURE__ */ l.jsx(Dp, {
    data: b,
    withCheckIcon: d,
    withAlignedLabels: m,
    value: p,
    checkIconPosition: g,
    unstyled: v,
    renderOption: x
  }, Ar(b) ? `group-${typeof b.group == "string" ? b.group : T}` : `${b.value}`));
  return /* @__PURE__ */ l.jsx(Ee.Dropdown, {
    hidden: t || n && M,
    "data-composed": !0,
    children: /* @__PURE__ */ l.jsxs(Ee.Options, {
      labelledBy: w,
      "aria-label": C,
      children: [c ? /* @__PURE__ */ l.jsx(Wn.Autosize, {
        mah: (i ?? k.floatingHeight) === "viewport" ? "var(--combobox-floating-options-max-height)" : a ?? 220,
        type: "scroll",
        scrollbarSize: "var(--combobox-padding)",
        offsetScrollbars: "y",
        ...j,
        children: D
      }) : D, M && h && /* @__PURE__ */ l.jsx(Ee.Empty, { children: h })]
    })
  });
}
function hx(e) {
  const t = e.currentTarget;
  return Yt(t).activeElement !== t;
}
var Op = {
  root: "m_de3d2490",
  colorOverlay: "m_862f3d1b",
  shadowOverlay: "m_98ae7f22",
  alphaOverlay: "m_95709ac0",
  childrenOverlay: "m_93e74e3"
};
const Eu = { withShadow: !0 }, $p = Oe((e, { radius: t, size: n }) => ({ root: {
  "--cs-radius": t === void 0 ? void 0 : ht(t),
  "--cs-size": Ie(n)
} })), ar = Kd((e) => {
  const t = ne("ColorSwatch", Eu, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, color: c, radius: u, withShadow: d, children: m, attributes: p, ...g } = ne("ColorSwatch", Eu, t), h = Te({
    name: "ColorSwatch",
    props: t,
    classes: Op,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: p,
    vars: i,
    varsResolver: $p
  });
  return /* @__PURE__ */ l.jsxs(oe, {
    ...h("root", { focusable: !0 }),
    ...g,
    children: [
      /* @__PURE__ */ l.jsx("span", { ...h("alphaOverlay") }),
      d && /* @__PURE__ */ l.jsx("span", { ...h("shadowOverlay") }),
      /* @__PURE__ */ l.jsx("span", { ...h("colorOverlay", { style: { backgroundColor: c } }) }),
      /* @__PURE__ */ l.jsx("span", {
        ...h("childrenOverlay"),
        children: m
      })
    ]
  });
});
ar.classes = Op;
ar.varsResolver = $p;
ar.displayName = "@mantine/core/ColorSwatch";
function Nt(e, t = 0, n = 10 ** t) {
  return Math.round(n * e) / n;
}
function gx({ h: e, s: t, l: n, a: o }) {
  const r = t * ((n < 50 ? n : 100 - n) / 100);
  return {
    h: e,
    s: r > 0 ? 2 * r / (n + r) * 100 : 0,
    v: n + r,
    a: o
  };
}
const vx = {
  grad: 360 / 400,
  turn: 360,
  rad: 360 / (Math.PI * 2)
};
function yx(e, t = "deg") {
  return Number(e) * (vx[t] || 1);
}
const bx = /hsla?\(?\s*(-?\d*\.?\d+)(deg|rad|grad|turn)?[,\s]+(-?\d*\.?\d+)%?[,\s]+(-?\d*\.?\d+)%?,?\s*[/\s]*(-?\d*\.?\d+)?(%)?\s*\)?/i;
function Ru(e) {
  const t = bx.exec(e);
  return t ? gx({
    h: yx(t[1], t[2]),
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
function Di({ r: e, g: t, b: n, a: o }) {
  const r = Math.max(e, t, n), s = r - Math.min(e, t, n), a = s ? r === e ? (t - n) / s : r === t ? 2 + (n - e) / s : 4 + (e - t) / s : 0;
  return {
    h: Nt(60 * (a < 0 ? a + 6 : a), 3),
    s: Nt(r ? s / r * 100 : 0, 3),
    v: Nt(r / 255 * 100, 3),
    a: o
  };
}
function Oi(e) {
  const t = e[0] === "#" ? e.slice(1) : e;
  return t.length === 3 ? Di({
    r: parseInt(t[0] + t[0], 16),
    g: parseInt(t[1] + t[1], 16),
    b: parseInt(t[2] + t[2], 16),
    a: 1
  }) : Di({
    r: parseInt(t.slice(0, 2), 16),
    g: parseInt(t.slice(2, 4), 16),
    b: parseInt(t.slice(4, 6), 16),
    a: 1
  });
}
function wx(e) {
  const t = e[0] === "#" ? e.slice(1) : e, n = (s) => Nt(parseInt(s, 16) / 255, 3);
  if (t.length === 4) {
    const s = t.slice(0, 3), a = n(t[3] + t[3]);
    return {
      ...Oi(s),
      a
    };
  }
  const o = t.slice(0, 6), r = n(t.slice(6, 8));
  return {
    ...Oi(o),
    a: r
  };
}
const xx = /rgba?\(?\s*(-?\d*\.?\d+)(%)?[,\s]+(-?\d*\.?\d+)(%)?[,\s]+(-?\d*\.?\d+)(%)?,?\s*[/\s]*(-?\d*\.?\d+)?(%)?\s*\)?/i;
function Pu(e) {
  const t = xx.exec(e);
  return t ? Di({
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
const _p = {
  hex: /^#?([0-9A-F]{3}){1,2}$/i,
  hexa: /^#?([0-9A-F]{4}){1,2}$/i,
  rgb: /^rgb\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d+(?:\.\d+)?))?\)$/i,
  rgba: /^rgba\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d+(?:\.\d+)?))?\)$/i,
  hsl: /hsl\(\s*(\d+)\s*,\s*(\d+(?:\.\d+)?%)\s*,\s*(\d+(?:\.\d+)?%)\)/i,
  hsla: /^hsla\((\d+),\s*([\d.]+)%,\s*([\d.]+)%,\s*(\d*(?:\.\d+)?)\)$/i
}, Sx = {
  hex: Oi,
  hexa: wx,
  rgb: Pu,
  rgba: Pu,
  hsl: Ru,
  hsla: Ru
};
function yr(e) {
  for (const [, t] of Object.entries(_p)) if (t.test(e)) return !0;
  return !1;
}
function Gn(e) {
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
  for (const [n, o] of Object.entries(_p)) if (o.test(t)) return Sx[n](t);
  return {
    h: 0,
    s: 0,
    v: 0,
    a: 1
  };
}
const pa = f.createContext(null);
function Xl({ position: e, ...t }) {
  return /* @__PURE__ */ l.jsx(oe, {
    __vars: {
      "--thumb-y-offset": `${e.y * 100}%`,
      "--thumb-x-offset": `${e.x * 100}%`
    },
    ...t
  });
}
Xl.displayName = "@mantine/core/ColorPickerThumb";
var ma = {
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
const ir = ce((e) => {
  const t = ne("ColorSlider", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, onChange: c, onChangeEnd: u, maxValue: d, round: m, size: p = "md", focusable: g = !0, value: h, overlays: v, thumbColor: w = "transparent", onScrubStart: x, onScrubEnd: j, __staticSelector: C = "ColorPicker", attributes: k, ref: P, ...M } = t, D = Te({
    name: C,
    classes: ma,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: k,
    rootSelector: "slider"
  }), b = f.use(pa)?.getStyles || D, T = nr(), [$, F] = f.useState({
    y: 0,
    x: h / d
  }), B = f.useRef($), z = (N) => m ? Math.round(N * d) : N * d, { ref: L } = nf(({ x: N, y: O }) => {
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
  Ln(() => {
    F({
      y: 0,
      x: h / d
    });
  }, [h]);
  const V = (N, O) => {
    N.preventDefault();
    const I = tf(O);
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
  }, R = v.map((N, O) => /* @__PURE__ */ f.createElement("div", {
    ...b("sliderOverlay"),
    style: N,
    key: O
  }));
  return /* @__PURE__ */ l.jsxs(oe, {
    ...M,
    ref: ze(L, P),
    ...b("slider"),
    size: p,
    role: "slider",
    "aria-valuenow": h,
    "aria-valuemax": d,
    "aria-valuemin": 0,
    tabIndex: g ? 0 : -1,
    onKeyDown: A,
    "data-focus-ring": T.focusRing,
    __vars: { "--cp-thumb-size": `var(--cp-thumb-size-${p})` },
    children: [R, /* @__PURE__ */ l.jsx(Xl, {
      position: $,
      ...b("thumb", { style: {
        top: Ie(1),
        background: w
      } })
    })]
  });
});
ir.displayName = "@mantine/core/ColorSlider";
ir.classes = ma;
const Cx = { __staticSelector: "AlphaSlider" }, Gl = ce((e) => {
  const { value: t, onChange: n, onChangeEnd: o, color: r, ...s } = ne("AlphaSlider", Cx, e);
  return /* @__PURE__ */ l.jsx(ir, {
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
Gl.displayName = "@mantine/core/AlphaSlider";
Gl.classes = ir.classes;
function zp({ h: e, s: t, v: n, a: o }) {
  const r = e / 360 * 6, s = t / 100, a = n / 100, i = Math.floor(r), c = a * (1 - s), u = a * (1 - (r - i) * s), d = a * (1 - (1 - r + i) * s), m = i % 6;
  return {
    r: Nt([
      a,
      u,
      c,
      c,
      d,
      a
    ][m] * 255),
    g: Nt([
      d,
      a,
      a,
      u,
      c,
      c
    ][m] * 255),
    b: Nt([
      c,
      c,
      d,
      a,
      a,
      u
    ][m] * 255),
    a: Nt(o, 2)
  };
}
function Nu(e, t) {
  const { r: n, g: o, b: r, a: s } = zp(e);
  return t ? `rgba(${n}, ${o}, ${r}, ${Nt(s, 2)})` : `rgb(${n}, ${o}, ${r})`;
}
function Tu({ h: e, s: t, v: n, a: o }, r) {
  const s = (200 - t) * n / 100, a = {
    h: Math.round(e),
    s: Math.round(s > 0 && s < 200 ? t * n / 100 / (s <= 100 ? s : 200 - s) * 100 : 0),
    l: Math.round(s / 2)
  };
  return r ? `hsla(${a.h}, ${a.s}%, ${a.l}%, ${Nt(o, 2)})` : `hsl(${a.h}, ${a.s}%, ${a.l}%)`;
}
function js(e) {
  const t = e.toString(16);
  return t.length < 2 ? `0${t}` : t;
}
function Fp(e) {
  const { r: t, g: n, b: o } = zp(e);
  return `#${js(t)}${js(n)}${js(o)}`;
}
function jx(e) {
  const t = Math.round(e.a * 255);
  return `${Fp(e)}${js(t)}`;
}
const ti = {
  hex: Fp,
  hexa: (e) => jx(e),
  rgb: (e) => Nu(e, !1),
  rgba: (e) => Nu(e, !0),
  hsl: (e) => Tu(e, !1),
  hsla: (e) => Tu(e, !0)
};
function zt(e, t) {
  return t ? e in ti ? ti[e](t) : ti.hex(t) : "#000000";
}
const kx = { __staticSelector: "HueSlider" }, Zl = ce((e) => {
  const { value: t, onChange: n, onChangeEnd: o, color: r, ...s } = ne("HueSlider", kx, e);
  return /* @__PURE__ */ l.jsx(ir, {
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
Zl.displayName = "@mantine/core/HueSlider";
Zl.classes = ir.classes;
function Bp({ className: e, onChange: t, onChangeEnd: n, value: o, saturationLabel: r, focusable: s = !0, size: a, color: i, onScrubStart: c, onScrubEnd: u, ...d }) {
  const { getStyles: m } = f.use(pa), [p, g] = f.useState({
    x: o.s / 100,
    y: 1 - o.v / 100
  }), h = f.useRef(p), { ref: v } = nf(({ x: j, y: C }) => {
    h.current = {
      x: j,
      y: C
    }, t({
      s: Math.round(j * 100),
      v: Math.round((1 - C) * 100)
    });
  }, {
    onScrubEnd: () => {
      const { x: j, y: C } = h.current;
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
    const k = tf(C);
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
          y: p.y - 0.05,
          x: p.x
        });
        break;
      case "ArrowDown":
        w(j, {
          y: p.y + 0.05,
          x: p.x
        });
        break;
      case "ArrowRight":
        w(j, {
          x: p.x + 0.05,
          y: p.y
        });
        break;
      case "ArrowLeft":
        w(j, {
          x: p.x - 0.05,
          y: p.y
        });
    }
  };
  return /* @__PURE__ */ l.jsxs(oe, {
    ...m("saturation"),
    ref: v,
    ...d,
    role: "slider",
    "aria-label": r,
    "aria-valuenow": p.x,
    "aria-valuetext": zt("rgba", o),
    tabIndex: s ? 0 : -1,
    onKeyDown: x,
    children: [
      /* @__PURE__ */ l.jsx("div", { ...m("saturationOverlay", { style: { backgroundColor: `hsl(${o.h}, 100%, 50%)` } }) }),
      /* @__PURE__ */ l.jsx("div", { ...m("saturationOverlay", { style: { backgroundImage: "linear-gradient(90deg, #fff, transparent)" } }) }),
      /* @__PURE__ */ l.jsx("div", { ...m("saturationOverlay", { style: { backgroundImage: "linear-gradient(0deg, #000, transparent)" } }) }),
      /* @__PURE__ */ l.jsx(Xl, {
        position: p,
        ...m("thumb", { style: { backgroundColor: i } })
      })
    ]
  });
}
Bp.displayName = "@mantine/core/Saturation";
function Vp({ className: e, datatype: t, setValue: n, onChangeEnd: o, size: r, focusable: s, data: a, swatchesPerRow: i, value: c, ...u }) {
  const d = f.use(pa), m = a.map((p, g) => /* @__PURE__ */ f.createElement(ar, {
    ...d.getStyles("swatch"),
    unstyled: d.unstyled,
    component: "button",
    type: "button",
    color: p,
    key: g,
    radius: "sm",
    onClick: () => {
      n(p), o?.(p);
    },
    "aria-label": p,
    tabIndex: s ? 0 : -1,
    "data-swatch": !0
  }, c === p && /* @__PURE__ */ l.jsx(Kl, {
    size: "35%",
    color: iv(p) < 0.5 ? "white" : "black"
  })));
  return /* @__PURE__ */ l.jsx(oe, {
    ...d.getStyles("swatches"),
    ...u,
    children: m
  });
}
Vp.displayName = "@mantine/core/Swatches";
const Ex = {
  swatchesPerRow: 7,
  withPicker: !0,
  focusable: !0,
  size: "md",
  __staticSelector: "ColorPicker"
}, Hp = Oe((e, { size: t, swatchesPerRow: n }) => ({ wrapper: {
  "--cp-preview-size": Be(t, "cp-preview-size"),
  "--cp-width": Be(t, "cp-width"),
  "--cp-body-spacing": Nr(t),
  "--cp-swatch-size": `${100 / n}%`,
  "--cp-thumb-size": Be(t, "cp-thumb-size"),
  "--cp-saturation-height": Be(t, "cp-saturation-height")
} })), ha = ce((e) => {
  const t = ne("ColorPicker", Ex, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, format: c = "hex", value: u, defaultValue: d, onChange: m, onChangeEnd: p, withPicker: g, size: h, saturationLabel: v, hueLabel: w, alphaLabel: x, focusable: j, swatches: C, swatchesPerRow: k, fullWidth: P, onColorSwatchClick: M, __staticSelector: D, mod: b, attributes: T, name: $, hiddenInputProps: F, ...B } = t, z = Te({
    name: D,
    props: t,
    classes: ma,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: T,
    rootSelector: "wrapper",
    vars: i,
    varsResolver: Hp
  }), L = f.useRef(c || "hex"), V = f.useRef(""), A = f.useRef(-1), R = f.useRef(!1), N = c === "hexa" || c === "rgba" || c === "hsla", [O, I, _] = Qe({
    value: u,
    defaultValue: d,
    finalValue: "#FFFFFF",
    onChange: m
  }), [H, W] = f.useState(Gn(O)), X = () => {
    window.clearTimeout(A.current), R.current = !0;
  }, ee = () => {
    window.clearTimeout(A.current), A.current = window.setTimeout(() => {
      R.current = !1;
    }, 200);
  }, re = (Q) => {
    W((J) => {
      const U = {
        ...J,
        ...Q
      };
      return V.current = zt(L.current, U), U;
    }), I(V.current);
  };
  return Ln(() => {
    typeof u == "string" && yr(u) && !R.current && W(Gn(u));
  }, [u]), Ln(() => {
    L.current = c || "hex", I(zt(L.current, H));
  }, [c]), /* @__PURE__ */ l.jsx(pa, {
    value: {
      getStyles: z,
      unstyled: a
    },
    children: /* @__PURE__ */ l.jsxs(oe, {
      ...z("wrapper"),
      size: h,
      mod: [{ "full-width": P }, b],
      ...B,
      children: [
        $ && /* @__PURE__ */ l.jsx("input", {
          type: "hidden",
          name: $,
          value: O,
          ...F
        }),
        g && /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(Bp, {
          value: H,
          onChange: re,
          onChangeEnd: ({ s: Q, v: J }) => p?.(zt(L.current, {
            ...H,
            s: Q,
            v: J
          })),
          color: O,
          size: h,
          focusable: j,
          saturationLabel: v,
          onScrubStart: X,
          onScrubEnd: ee
        }), /* @__PURE__ */ l.jsxs("div", {
          ...z("body"),
          children: [/* @__PURE__ */ l.jsxs("div", {
            ...z("sliders"),
            children: [/* @__PURE__ */ l.jsx(Zl, {
              value: H.h,
              onChange: (Q) => re({ h: Q }),
              onChangeEnd: (Q) => p?.(zt(L.current, {
                ...H,
                h: Q
              })),
              size: h,
              focusable: j,
              "aria-label": w,
              onScrubStart: X,
              onScrubEnd: ee
            }), N && /* @__PURE__ */ l.jsx(Gl, {
              value: H.a,
              onChange: (Q) => re({ a: Q }),
              onChangeEnd: (Q) => {
                p?.(zt(L.current, {
                  ...H,
                  a: Q
                }));
              },
              size: h,
              color: zt("hex", H),
              focusable: j,
              "aria-label": x,
              onScrubStart: X,
              onScrubEnd: ee
            })]
          }), N && /* @__PURE__ */ l.jsx(ar, {
            color: O,
            radius: "sm",
            size: "var(--cp-preview-size)",
            ...z("preview")
          })]
        })] }),
        Array.isArray(C) && /* @__PURE__ */ l.jsx(Vp, {
          data: C,
          swatchesPerRow: k,
          focusable: j,
          setValue: I,
          value: O,
          onChangeEnd: (Q) => {
            const J = zt(c, Gn(Q));
            M?.(J), p?.(J), _ || W(Gn(Q));
          }
        })
      ]
    })
  });
});
ha.classes = ma;
ha.varsResolver = Hp;
ha.displayName = "@mantine/core/ColorPicker";
function Rx({ style: e, ...t }) {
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
var Mu = {
  eyeDropperIcon: "m_b077c2bc",
  eyeDropperButton: "m_66a028b5",
  colorPreview: "m_c5ccdcab",
  dropdown: "m_5ece2cd7"
};
const Au = {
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
}, Wp = Oe((e, { size: t }) => ({
  eyeDropperIcon: { "--ci-eye-dropper-icon-size": Be(t, "ci-eye-dropper-icon-size") },
  eyeDropperButton: { "--ci-button-size": Be(t, "ci-button-size") },
  colorPreview: { "--ci-preview-size": Be(t, "ci-preview-size") }
})), Gr = ce((e) => {
  const t = ne([
    "Input",
    "InputWrapper",
    "ColorInput"
  ], Au, e), { classNames: n, styles: o, unstyled: r, disallowInput: s, fixOnBlur: a, popoverProps: i, withPreview: c, withEyeDropper: u, eyeDropperIcon: d, closeOnColorSwatchClick: m, eyeDropperButtonProps: p, value: g, defaultValue: h, onChange: v, onChangeEnd: w, onClick: x, onFocus: j, onBlur: C, inputProps: k, format: P = "hex", wrapperProps: M, readOnly: D, withPicker: b, swatches: T, disabled: $, leftSection: F, rightSection: B, swatchesPerRow: z, fullWidth: L, ...V } = dv("ColorInput", Au, e), A = Te({
    name: "ColorInput",
    props: t,
    classes: Mu,
    classNames: n,
    styles: o,
    unstyled: r,
    rootSelector: "wrapper",
    vars: t.vars,
    varsResolver: Wp
  }), { resolvedClassNames: R, resolvedStyles: N } = qr({
    classNames: n,
    styles: o,
    props: t
  }), [O, I] = f.useState(!1), [_, H] = f.useState(""), [W, X] = Qe({
    value: g,
    defaultValue: h,
    finalValue: "",
    onChange: v
  }), { supported: ee, open: re } = Mv(), Q = /* @__PURE__ */ l.jsx(Sr, {
    ...p,
    ...A("eyeDropperButton", {
      className: p?.className,
      style: p?.style
    }),
    variant: "subtle",
    color: "gray",
    unstyled: r,
    onClick: () => re().then((ae) => {
      if (ae?.sRGBHex) {
        const me = zt(P, Gn(ae.sRGBHex));
        X(me), w?.(me);
      }
    }).catch(() => {
    }),
    children: d || /* @__PURE__ */ l.jsx(Rx, { ...A("eyeDropperIcon") })
  }), J = (ae) => {
    j?.(ae), I(!0);
  }, U = (ae) => {
    a && X(_), C?.(ae), I(!1);
  }, K = (ae) => {
    x?.(ae), I(!0);
  };
  return f.useEffect(() => {
    (yr(W) || W.trim() === "") && H(W);
  }, [W]), Ln(() => {
    yr(W) && X(zt(P, Gn(W)));
  }, [P]), /* @__PURE__ */ l.jsx(It.Wrapper, {
    ...M,
    classNames: R,
    styles: N,
    __staticSelector: "ColorInput",
    children: /* @__PURE__ */ l.jsxs(Ue, {
      __staticSelector: "ColorInput",
      position: "bottom-start",
      offset: 5,
      opened: O,
      width: L ? "target" : void 0,
      ...i,
      classNames: R,
      styles: N,
      unstyled: r,
      withRoles: !1,
      disabled: D || b === !1 && (!Array.isArray(T) || T.length === 0),
      children: [/* @__PURE__ */ l.jsx(Ue.Target, { children: /* @__PURE__ */ l.jsx(It, {
        autoComplete: "off",
        ...V,
        ...k,
        classNames: R,
        styles: N,
        disabled: $,
        __staticSelector: "ColorInput",
        onFocus: J,
        onBlur: U,
        onClick: K,
        spellCheck: !1,
        value: W,
        onChange: (ae) => {
          const me = ae.currentTarget.value;
          X(me), yr(me) && w?.(zt(P, Gn(me)));
        },
        leftSection: F || (c ? /* @__PURE__ */ l.jsx(ar, {
          color: yr(W) ? W : "#fff",
          size: "var(--ci-preview-size)",
          ...A("colorPreview")
        }) : null),
        readOnly: s || D,
        pointer: s,
        unstyled: r,
        rightSection: B || (u && !$ && !D && ee ? Q : null)
      }) }), /* @__PURE__ */ l.jsx(Ue.Dropdown, {
        onMouseDown: (ae) => ae.preventDefault(),
        className: Mu.dropdown,
        children: /* @__PURE__ */ l.jsx(ha, {
          __staticSelector: "ColorInput",
          value: W,
          onChange: X,
          onChangeEnd: w,
          format: P,
          swatches: T,
          swatchesPerRow: z,
          withPicker: b,
          size: k.size,
          focusable: !1,
          unstyled: r,
          styles: N,
          classNames: R,
          onColorSwatchClick: () => m && I(!1),
          attributes: M.attributes,
          fullWidth: L
        })
      })]
    })
  });
});
Gr.classes = kt.classes;
Gr.varsResolver = Wp;
Gr.displayName = "@mantine/core/ColorInput";
var Up = {
  root: "m_3eebeb36",
  label: "m_9e365f20"
};
const Px = { orientation: "horizontal" }, qp = Oe((e, { color: t, variant: n, size: o }) => ({ root: {
  "--divider-color": t ? Je(t, e) : void 0,
  "--divider-border-style": n,
  "--divider-size": Be(o, "divider-size")
} })), ga = ce((e) => {
  const t = ne("Divider", Px, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, color: c, orientation: u, label: d, labelPosition: m, mod: p, attributes: g, ...h } = t, v = Te({
    name: "Divider",
    classes: Up,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: g,
    vars: i,
    varsResolver: qp
  });
  return /* @__PURE__ */ l.jsx(oe, {
    mod: [{
      orientation: u,
      withLabel: !!d
    }, p],
    role: "separator",
    ...v("root"),
    ...h,
    children: d && /* @__PURE__ */ l.jsx(oe, {
      component: "span",
      mod: { position: m },
      ...v("label"),
      children: d
    })
  });
});
ga.classes = Up;
ga.varsResolver = qp;
ga.displayName = "@mantine/core/Divider";
const Kp = Hn((e) => {
  const { onChange: t, children: n, multiple: o, accept: r, name: s, form: a, resetRef: i, disabled: c, capture: u, inputProps: d, ref: m, ...p } = ne("FileButton", null, e), g = f.useRef(null), h = () => {
    !c && g.current?.click();
  }, v = (x) => {
    if (x.currentTarget.files === null) return t(o ? [] : null);
    t(o ? Array.from(x.currentTarget.files) : x.currentTarget.files[0] || null);
  };
  return Md(i, () => {
    g.current && (g.current.value = "");
  }), /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx("input", {
    style: { display: "none" },
    type: "file",
    accept: r,
    multiple: o,
    onChange: v,
    ref: ze(m, g),
    name: s,
    form: a,
    capture: u,
    ...d
  }), n({
    onClick: h,
    ...p
  })] });
});
Kp.displayName = "@mantine/core/FileButton";
const Nx = ({ value: e }) => /* @__PURE__ */ l.jsx("div", {
  style: {
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap"
  },
  children: Array.isArray(e) ? e.map((t) => t.name).join(", ") : e?.name
}), Tx = {
  valueComponent: Nx,
  size: "sm"
}, va = Hn((e) => {
  const t = ne([
    "Input",
    "InputWrapper",
    "FileInput"
  ], Tx, e), { unstyled: n, vars: o, onChange: r, value: s, defaultValue: a, multiple: i, accept: c, name: u, form: d, valueComponent: m, clearable: p, clearSectionMode: g, clearButtonProps: h, readOnly: v, capture: w, fileInputProps: x, rightSection: j, size: C, placeholder: k, component: P, resetRef: M, classNames: D, styles: b, attributes: T, ...$ } = t, F = f.useRef(null), { resolvedClassNames: B, resolvedStyles: z } = qr({
    classNames: D,
    styles: b,
    props: t
  }), [L, V] = Qe({
    value: s,
    defaultValue: a,
    onChange: r,
    finalValue: i ? [] : null
  }), A = Array.isArray(L) ? L.length !== 0 : L !== null, R = /* @__PURE__ */ l.jsx(Gs, {
    ...h,
    variant: "subtle",
    onClick: () => V(i ? [] : null),
    size: C,
    unstyled: n
  }), N = p && A && !v;
  return f.useEffect(() => {
    (Array.isArray(L) && L.length === 0 || L === null) && F.current?.();
  }, [L]), /* @__PURE__ */ l.jsx(Kp, {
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
      component: P || "button",
      rightSection: j,
      __clearSection: R,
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
      children: A ? /* @__PURE__ */ l.jsx(m, { value: L }) : /* @__PURE__ */ l.jsx(It.Placeholder, {
        __staticSelector: "FileInput",
        classNames: B,
        styles: z,
        attributes: T,
        children: k
      })
    })
  });
});
va.classes = kt.classes;
va.displayName = "@mantine/core/FileInput";
const Mx = [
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
], Iu = {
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
function Lu(e) {
  Object.keys(Iu).forEach((t) => {
    e.style.setProperty(t, Iu[t], "important");
  });
}
function Ax(e) {
  const t = window.getComputedStyle(e);
  if (t === null) return null;
  const n = {};
  for (const o of Mx) n[o] = t[o];
  return n.boxSizing === "" ? null : {
    sizingStyle: n,
    paddingSize: parseFloat(n.paddingBottom) + parseFloat(n.paddingTop),
    borderSize: parseFloat(n.borderBottomWidth) + parseFloat(n.borderTopWidth)
  };
}
let Ge = null;
function Ix(e, t, n = 1, o = 1 / 0) {
  Ge || (Ge = document.createElement("textarea"), Ge.setAttribute("tabindex", "-1"), Ge.setAttribute("aria-hidden", "true"), Ge.setAttribute("aria-label", "autosize measurement"), Lu(Ge)), Ge.parentNode === null && document.body.appendChild(Ge);
  const { paddingSize: r, borderSize: s, sizingStyle: a } = e, { boxSizing: i } = a;
  Object.keys(a).forEach((p) => {
    Ge.style[p] = a[p];
  }), Lu(Ge), Ge.value = t;
  let c = i === "border-box" ? Ge.scrollHeight + s : Ge.scrollHeight - r;
  Ge.value = t, c = i === "border-box" ? Ge.scrollHeight + s : Ge.scrollHeight - r, Ge.value = "x";
  const u = Ge.scrollHeight - r;
  let d = u * n;
  i === "border-box" && (d = d + r + s), c = Math.max(d, c);
  let m = u * o;
  return i === "border-box" && (m = m + r + s), c = Math.min(m, c), [c, u];
}
function Lx({ maxRows: e, minRows: t, onChange: n, ref: o, ...r }) {
  const s = r.value !== void 0, a = f.useRef(null), i = ze(a, o), c = f.useRef(0), u = f.useRef(0), d = () => {
    const g = a.current;
    if (!g) return;
    const h = Ax(g);
    if (!h) return;
    const [v] = Ix(h, g.value || g.placeholder || "x", t, e);
    c.current !== v && (c.current = v, g.style.setProperty("height", `${v}px`, "important"));
  }, m = f.useEffectEvent(d), p = (g) => {
    s || d(), n?.(g);
  };
  return f.useLayoutEffect(d), f.useEffect(() => {
    const g = () => d();
    return window.addEventListener("resize", g), () => window.removeEventListener("resize", g);
  }, []), f.useEffect(() => {
    const g = a.current;
    if (!g || typeof ResizeObserver > "u") return;
    u.current = g.offsetWidth;
    let h = 0;
    const v = new ResizeObserver(() => {
      a.current && a.current.offsetWidth !== u.current && (u.current = a.current.offsetWidth, cancelAnimationFrame(h), h = requestAnimationFrame(m));
    });
    return v.observe(g), () => {
      cancelAnimationFrame(h), v.disconnect();
    };
  }, []), f.useEffect(() => {
    const g = () => d();
    return document.fonts.addEventListener("loadingdone", g), () => document.fonts.removeEventListener("loadingdone", g);
  }, []), f.useEffect(() => {
    const g = (h) => {
      if (a.current?.form === h.target && !s) {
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
    onChange: p,
    ref: i
  });
}
const lo = ce((e) => {
  const { autosize: t, maxRows: n, minRows: o, __staticSelector: r, resize: s, bottomSection: a, bottomSectionProps: i, ...c } = ne([
    "Input",
    "InputWrapper",
    "Textarea"
  ], null, e), u = t && of() !== "test", d = u ? {
    maxRows: n,
    minRows: o
  } : {};
  return /* @__PURE__ */ l.jsx(kt, {
    component: u ? Lx : "textarea",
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
function Yp({ size: e, style: t, ...n }) {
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
const [Dx, lr] = sn("Modal component was not found in tree");
var bn = {
  root: "m_9df02822",
  content: "m_54c44539",
  inner: "m_1f958f16",
  header: "m_d0e2b9cd"
};
const ya = ce((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ne("ModalBody", null, e), i = lr();
  return /* @__PURE__ */ l.jsx(ep, {
    ...i.getStyles("body", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
ya.classes = bn;
ya.displayName = "@mantine/core/ModalBody";
const ba = ce((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ne("ModalCloseButton", null, e), i = lr();
  return /* @__PURE__ */ l.jsx(tp, {
    ...i.getStyles("close", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
ba.classes = bn;
ba.displayName = "@mantine/core/ModalCloseButton";
const wa = ce((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: a, __hidden: i, ...c } = ne("ModalContent", null, e), u = lr(), d = u.scrollAreaComponent || Hw;
  return /* @__PURE__ */ l.jsx(np, {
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
wa.classes = bn;
wa.displayName = "@mantine/core/ModalContent";
const xa = ce((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ne("ModalHeader", null, e), i = lr();
  return /* @__PURE__ */ l.jsx(op, {
    ...i.getStyles("header", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
xa.classes = bn;
xa.displayName = "@mantine/core/ModalHeader";
const Sa = ce((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ne("ModalOverlay", null, e), i = lr();
  return /* @__PURE__ */ l.jsx(rp, {
    ...i.getStyles("overlay", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
Sa.classes = bn;
Sa.displayName = "@mantine/core/ModalOverlay";
const Ox = {
  __staticSelector: "Modal",
  closeOnClickOutside: !0,
  withinPortal: !0,
  lockScroll: !0,
  trapFocus: !0,
  returnFocus: !0,
  closeOnEscape: !0,
  keepMounted: !1,
  zIndex: Bn("modal"),
  transitionProps: {
    duration: 200,
    transition: "fade-down"
  },
  yOffset: "5dvh"
}, Xp = Oe((e, { radius: t, size: n, yOffset: o, xOffset: r }) => ({ root: {
  "--modal-radius": t === void 0 ? void 0 : ht(t),
  "--modal-size": Be(n, "modal-size"),
  "--modal-y-offset": Ie(o),
  "--modal-x-offset": Ie(r)
} })), Zr = ce((e) => {
  const t = ne("ModalRoot", Ox, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, yOffset: c, scrollAreaComponent: u, radius: d, fullScreen: m, centered: p, xOffset: g, __staticSelector: h, attributes: v, ...w } = t, x = Te({
    name: h,
    classes: bn,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: v,
    vars: i,
    varsResolver: Xp
  });
  return /* @__PURE__ */ l.jsx(Dx, {
    value: {
      yOffset: c,
      scrollAreaComponent: u,
      getStyles: x,
      fullScreen: m
    },
    children: /* @__PURE__ */ l.jsx(Qf, {
      ...x("root"),
      "data-full-screen": m || void 0,
      "data-centered": p || void 0,
      "data-offset-scrollbars": u === Wn.Autosize || void 0,
      unstyled: a,
      ...w
    })
  });
});
Zr.classes = bn;
Zr.varsResolver = Xp;
Zr.displayName = "@mantine/core/ModalRoot";
const Gp = f.createContext(null);
function Zp({ children: e }) {
  const [t, n] = f.useState([]), [o, r] = f.useState(Bn("modal")), [s] = f.useState(() => /* @__PURE__ */ new WeakSet());
  return /* @__PURE__ */ l.jsx(Gp, {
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
Zp.displayName = "@mantine/core/ModalStack";
const Ca = ce((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ne("ModalTitle", null, e), i = lr();
  return /* @__PURE__ */ l.jsx(sp, {
    ...i.getStyles("title", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
Ca.classes = bn;
Ca.displayName = "@mantine/core/ModalTitle";
const $x = {
  closeOnClickOutside: !0,
  withinPortal: !0,
  lockScroll: !0,
  trapFocus: !0,
  returnFocus: !0,
  closeOnEscape: !0,
  keepMounted: !1,
  zIndex: Bn("modal"),
  transitionProps: {
    duration: 200,
    transition: "fade-down"
  },
  withOverlay: !0,
  withCloseButton: !0
}, it = ce((e) => {
  const { title: t, withOverlay: n, overlayProps: o, withCloseButton: r, closeButtonProps: s, children: a, radius: i, opened: c, stackId: u, zIndex: d, ...m } = ne("Modal", $x, e), p = f.use(Gp), g = !!t || r, h = p && u ? {
    closeOnEscape: p.currentId === u,
    trapFocus: p.currentId === u,
    zIndex: p.getZIndex(u),
    __handledEscapeEvents: p.handledEscapeEvents
  } : {}, v = n === !1 ? !1 : u && p ? p.currentId === u : c;
  return f.useEffect(() => {
    p && u && (c ? p.addModal(u, d || Bn("modal")) : p.removeModal(u));
  }, [
    c,
    u,
    d
  ]), /* @__PURE__ */ l.jsxs(Zr, {
    radius: i,
    opened: c,
    zIndex: p && u ? p.getZIndex(u) : d,
    ...m,
    ...h,
    children: [n && /* @__PURE__ */ l.jsx(Sa, {
      visible: v,
      transitionProps: p && u ? { duration: 0 } : void 0,
      ...o
    }), /* @__PURE__ */ l.jsxs(wa, {
      radius: i,
      __hidden: p && u && c ? u !== p.currentId : !1,
      children: [g && /* @__PURE__ */ l.jsxs(xa, { children: [t && /* @__PURE__ */ l.jsx(Ca, { children: t }), r && /* @__PURE__ */ l.jsx(ba, { ...s })] }), /* @__PURE__ */ l.jsx(ya, { children: a })]
    })]
  });
});
it.classes = bn;
it.displayName = "@mantine/core/Modal";
it.Root = Zr;
it.Overlay = Sa;
it.Content = wa;
it.Body = ya;
it.Header = xa;
it.Title = Ca;
it.CloseButton = ba;
it.Stack = Zp;
function _x(e, t) {
  const n = t.trim().toLowerCase();
  if (n === "") return;
  const o = Object.values(e).filter((r) => !r.disabled && r.label.trim().toLowerCase() === n);
  return o.length === 1 ? o[0] : void 0;
}
function zx(e) {
  return "group" in e;
}
function Jl({ data: e }) {
  if (zx(e)) {
    const r = e.items.map((s) => /* @__PURE__ */ l.jsx(Jl, { data: s }, s.value));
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
Jl.displayName = "@mantine/core/NativeSelectOption";
const Fx = {
  size: "sm",
  rightSectionPointerEvents: "none"
}, co = ce((e) => {
  const { data: t, children: n, size: o, error: r, rightSection: s, unstyled: a, ...i } = ne([
    "Input",
    "InputWrapper",
    "NativeSelect"
  ], Fx, e), c = mp(t).map((u, d) => /* @__PURE__ */ l.jsx(Jl, { data: u }, d));
  return /* @__PURE__ */ l.jsx(kt, {
    component: "select",
    ...i,
    __staticSelector: "NativeSelect",
    size: o,
    pointer: !0,
    error: r,
    unstyled: a,
    rightSection: s || /* @__PURE__ */ l.jsx(Xr, {
      size: o,
      error: r,
      unstyled: a
    }),
    children: n || c
  });
});
co.classes = kt.classes;
co.displayName = "@mantine/core/NativeSelect";
function Jp(e, t) {
  var n = {};
  for (var o in e)
    Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++)
      t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
  return n;
}
var Yo;
(function(e) {
  e.event = "event", e.props = "prop";
})(Yo || (Yo = {}));
function kn() {
}
function Bx(e) {
  var t, n = void 0;
  return function() {
    for (var o = [], r = arguments.length; r--; ) o[r] = arguments[r];
    return t && o.length === t.length && o.every(function(s, a) {
      return s === t[a];
    }) || (t = o, n = e.apply(void 0, o)), n;
  };
}
function Ir(e) {
  return !!(e || "").match(/\d/);
}
function Pn(e) {
  return e == null;
}
function Vx(e) {
  return typeof e == "number" && isNaN(e);
}
function Qp(e) {
  return Pn(e) || Vx(e) || typeof e == "number" && !isFinite(e);
}
function em(e) {
  return e.replace(/[-[\]/{}()*+?.\\^$|]/g, "\\$&");
}
function Hx(e) {
  switch (e) {
    case "lakh":
      return /(\d+?)(?=(\d\d)+(\d)(?!\d))(\.\d+)?/g;
    case "wan":
      return /(\d)(?=(\d{4})+(?!\d))/g;
    default:
      return /(\d)(?=(\d{3})+(?!\d))/g;
  }
}
function Wx(e, t, n) {
  var o = Hx(n), r = e.search(/[1-9]/);
  return r = r === -1 ? e.length : r, e.substring(0, r) + e.substring(r, e.length).replace(o, "$1" + t);
}
function Du(e) {
  var t = f.useRef(e);
  t.current = e;
  var n = f.useRef(function() {
    for (var o = [], r = arguments.length; r--; ) o[r] = arguments[r];
    return t.current.apply(t, o);
  });
  return n.current;
}
function Ql(e, t) {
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
function Ux(e) {
  if (!e)
    return e;
  var t = e[0] === "-";
  t && (e = e.substring(1, e.length));
  var n = e.split("."), o = n[0].replace(/^0+/, "") || "0", r = n[1] || "";
  return (t ? "-" : "") + o + (r ? "." + r : "");
}
function tm(e, t, n) {
  for (var o = "", r = n ? "0" : "", s = 0; s <= t - 1; s++)
    o += e[s] || r;
  return o;
}
function Ou(e, t) {
  return Array(t + 1).join(e);
}
function nm(e) {
  var t = e + "", n = t[0] === "-" ? "-" : "";
  n && (t = t.substring(1));
  var o = t.split(/[eE]/g), r = o[0], s = o[1];
  if (s = Number(s), !s)
    return n + r;
  r = r.replace(".", "");
  var a = 1 + s, i = r.length;
  return a < 0 ? r = "0." + Ou("0", Math.abs(a)) + r : a >= i ? r = r + Ou("0", a - i) : r = (r.substring(0, a) || "0") + "." + r.substring(a), n + r;
}
function $u(e, t, n) {
  if (["", "-"].indexOf(e) !== -1)
    return e;
  var o = (e.indexOf(".") !== -1 || n) && t, r = Ql(e), s = r.beforeDecimal, a = r.afterDecimal, i = r.hasNegation, c = parseFloat("0." + (a || "0")), u = a.length <= t ? "0." + a : c.toFixed(t), d = u.split("."), m = s;
  s && Number(d[0]) && (m = s.split("").reverse().reduce(function(v, w, x) {
    return v.length > x ? (Number(v[0]) + Number(w)).toString() + v.substring(1, v.length) : w + v;
  }, d[0]));
  var p = tm(d[1] || "", t, n), g = i ? "-" : "", h = o ? "." : "";
  return "" + g + m + h + p;
}
function Yn(e, t) {
  if (e.value = e.value, e !== null) {
    if (e.createTextRange) {
      var n = e.createTextRange();
      return n.move("character", t), n.select(), !0;
    }
    return e.selectionStart || e.selectionStart === 0 ? (e.focus(), e.setSelectionRange(t, t), !0) : (e.focus(), !1);
  }
}
var om = Bx(function(e, t) {
  for (var n = 0, o = 0, r = e.length, s = t.length; e[n] === t[n] && n < r; )
    n++;
  for (; e[r - 1 - o] === t[s - 1 - o] && s - o > n && r - o > n; )
    o++;
  return {
    from: { start: n, end: r - o },
    to: { start: n, end: s - o }
  };
}), qx = function(e, t) {
  var n = Math.min(e.selectionStart, t);
  return {
    from: { start: n, end: e.selectionEnd },
    to: { start: n, end: t }
  };
};
function Kx(e, t, n) {
  return Math.min(Math.max(e, t), n);
}
function ni(e) {
  return Math.max(e.selectionStart, e.selectionEnd);
}
function Yx() {
  return typeof navigator < "u" && !(navigator.platform && /iPhone|iPod/.test(navigator.platform));
}
function Xx(e) {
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
function Gx(e) {
  var t = e.currentValue, n = e.formattedValue, o = e.currentValueIndex, r = e.formattedValueIndex;
  return t[o] === n[r];
}
function Zx(e, t, n, o, r, s, a) {
  a === void 0 && (a = Gx);
  var i = r.findIndex(function(k) {
    return k;
  }), c = e.slice(0, i);
  !t && !n.startsWith(c) && (t = c, n = c + n, o = o + c.length);
  for (var u = n.length, d = e.length, m = {}, p = new Array(u), g = 0; g < u; g++) {
    p[g] = -1;
    for (var h = 0, v = d; h < v; h++) {
      var w = a({
        currentValue: n,
        lastValue: t,
        formattedValue: e,
        currentValueIndex: g,
        formattedValueIndex: h
      });
      if (w && m[h] !== !0) {
        p[g] = h, m[h] = !0;
        break;
      }
    }
  }
  for (var x = o; x < u && (p[x] === -1 || !s(n[x])); )
    x++;
  var j = x === u || p[x] === -1 ? d : p[x];
  for (x = o - 1; x > 0 && p[x] === -1; )
    x--;
  var C = x === -1 || p[x] === -1 ? 0 : p[x] + 1;
  return C > j ? j : o - C < j - o ? C : j;
}
function _u(e, t, n, o) {
  var r = e.length;
  if (t = Kx(t, 0, r), o === "left") {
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
function Jx(e) {
  for (var t = Array.from({ length: e.length + 1 }).map(function() {
    return !0;
  }), n = 0, o = t.length; n < o; n++)
    t[n] = !!(Ir(e[n]) || Ir(e[n - 1]));
  return t;
}
function rm(e, t, n, o, r, s) {
  s === void 0 && (s = kn);
  var a = Du(function(h, v) {
    var w, x;
    return Qp(h) ? (x = "", w = "") : typeof h == "number" || v ? (x = typeof h == "number" ? nm(h) : h, w = o(x)) : (x = r(h, void 0), w = o(x)), { formattedValue: w, numAsString: x };
  }), i = f.useState(function() {
    return a(Pn(e) ? t : e, n);
  }), c = i[0], u = i[1], d = Du(function(h, v) {
    h.formattedValue !== c.formattedValue && u({
      formattedValue: h.formattedValue,
      numAsString: h.value
    }), s(h, v);
  }), m = e, p = n;
  Pn(e) && (m = c.numAsString, p = !0);
  var g = a(m, p);
  return f.useMemo(function() {
    u(g);
  }, [g.formattedValue]), f.useEffect(function() {
    if (!Pn(t) && Pn(e) && c.formattedValue !== "") {
      var h = parseFloat(c.numAsString);
      d({
        formattedValue: c.formattedValue,
        value: c.numAsString,
        floatValue: isNaN(h) ? void 0 : h
      }, { event: void 0, source: Yo.props });
    }
  }, []), [c, d];
}
function Qx(e) {
  return e.replace(/[^0-9]/g, "");
}
function e0(e) {
  return e;
}
function t0(e) {
  var t = e.type;
  t === void 0 && (t = "text");
  var n = e.displayType;
  n === void 0 && (n = "input");
  var o = e.customInput, r = e.renderText, s = e.getInputRef, a = e.format;
  a === void 0 && (a = e0);
  var i = e.removeFormatting;
  i === void 0 && (i = Qx);
  var c = e.defaultValue, u = e.valueIsNumericString, d = e.onValueChange, m = e.isAllowed, p = e.onChange;
  p === void 0 && (p = kn);
  var g = e.onKeyDown;
  g === void 0 && (g = kn);
  var h = e.onMouseUp;
  h === void 0 && (h = kn);
  var v = e.onFocus;
  v === void 0 && (v = kn);
  var w = e.onBlur;
  w === void 0 && (w = kn);
  var x = e.value, j = e.getCaretBoundary;
  j === void 0 && (j = Jx);
  var C = e.isValidInputCharacter;
  C === void 0 && (C = Ir);
  var k = e.isCharacterSame, P = Jp(e, ["type", "displayType", "customInput", "renderText", "getInputRef", "format", "removeFormatting", "defaultValue", "valueIsNumericString", "onValueChange", "isAllowed", "onChange", "onKeyDown", "onMouseUp", "onFocus", "onBlur", "value", "getCaretBoundary", "isValidInputCharacter", "isCharacterSame"]), M = rm(x, c, !!u, a, i, d), D = M[0], b = D.formattedValue, T = D.numAsString, $ = M[1], F = f.useRef(), B = f.useRef({ formattedValue: b, numAsString: T }), z = function(q, G) {
    B.current = { formattedValue: q.formattedValue, numAsString: q.value }, $(q, G);
  }, L = f.useState(!1), V = L[0], A = L[1], R = f.useRef(null), N = f.useRef({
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
    q.selectionStart === 0 && q.selectionEnd === q.value.length || (Yn(q, G), N.current.setCaretTimeout = setTimeout(function() {
      q.value === fe && q.selectionStart !== G && Yn(q, G);
    }, 0));
  }, H = function(q, G, fe) {
    return _u(q, G, j(q), fe);
  }, W = function(q, G, fe) {
    var Ce = j(G), Ne = Zx(G, b, q, fe, Ce, C, k);
    return Ne = _u(G, Ne, Ce), Ne;
  }, X = function(q) {
    var G = q.formattedValue;
    G === void 0 && (G = "");
    var fe = q.input, Ce = q.source, Ne = q.event, he = q.numAsString, be;
    if (fe) {
      var je = q.inputValue || fe.value, $e = ni(fe);
      fe.value = G, be = W(je, G, $e), be !== void 0 && _(fe, be, G);
    }
    G !== b && z(I(G, he), { event: Ne, source: Ce });
  };
  f.useEffect(function() {
    var q = B.current, G = q.formattedValue, fe = q.numAsString;
    (b !== G || T !== fe) && z(I(b, T), {
      event: void 0,
      source: Yo.props
    });
  }, [b, T]);
  var ee = R.current ? ni(R.current) : void 0, re = typeof window < "u" ? f.useLayoutEffect : f.useEffect;
  re(function() {
    var q = R.current;
    if (b !== B.current.formattedValue && q) {
      var G = W(B.current.formattedValue, b, ee);
      q.value = b, _(q, G, b);
    }
  }, [b]);
  var Q = function(q, G, fe) {
    var Ce = G.target, Ne = F.current ? qx(F.current, Ce.selectionEnd) : om(b, q), he = Object.assign(Object.assign({}, Ne), { lastValue: b }), be = i(q, he), je = O(be);
    if (be = i(je, void 0), m && !m(I(je, be))) {
      var $e = G.target, ve = ni($e), bt = W(q, b, ve);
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
    var G = q.target, fe = G.value, Ce = Q(fe, q, Yo.event);
    Ce && p(q), F.current = void 0;
  }, K = function(q) {
    var G = q.target, fe = q.key, Ce = G.selectionStart, Ne = G.selectionEnd, he = G.value;
    he === void 0 && (he = "");
    var be;
    fe === "ArrowLeft" || fe === "Backspace" ? be = Math.max(Ce - 1, 0) : fe === "ArrowRight" ? be = Math.min(Ce + 1, he.length) : fe === "Delete" && (be = Ce);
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
      ve = H(he, be, bt), ve !== be && q.preventDefault();
    } else fe === "Delete" && !C(he[be]) ? ve = H(he, be, "right") : fe === "Backspace" && !C(he[be]) && (ve = H(he, be, "left"));
    ve !== be && _(G, ve, he), g(q), J(G, je);
  }, ae = function(q) {
    var G = q.target, fe = function() {
      var Ce = G.selectionStart, Ne = G.selectionEnd, he = G.value;
      if (he === void 0 && (he = ""), Ce === Ne) {
        var be = H(he, Ce);
        be !== Ce && _(G, be, he);
      }
    };
    fe(), requestAnimationFrame(function() {
      fe();
    }), h(q), J(G);
  }, me = function(q) {
    q.persist && q.persist();
    var G = q.target, fe = q.currentTarget;
    R.current = G, N.current.focusTimeout = setTimeout(function() {
      var Ce = G.selectionStart, Ne = G.selectionEnd, he = G.value;
      he === void 0 && (he = "");
      var be = H(he, Ce);
      be !== Ce && !(Ce === 0 && Ne === he.length) && _(G, be, he), v(Object.assign(Object.assign({}, q), { currentTarget: fe }));
    }, 0);
  }, se = function(q) {
    R.current = null, clearTimeout(N.current.focusTimeout), clearTimeout(N.current.setCaretTimeout), w(q);
  }, xe = V && Yx() ? "numeric" : void 0, le = Object.assign({ inputMode: xe }, P, {
    type: t,
    value: b,
    onChange: U,
    onKeyDown: K,
    onMouseUp: ae,
    onFocus: me,
    onBlur: se
  });
  if (n === "text")
    return r ? jn.createElement(jn.Fragment, null, r(b, P) || null) : jn.createElement("span", Object.assign({}, P, { ref: s }), b);
  if (o) {
    var Y = o;
    return jn.createElement(Y, Object.assign({}, le, { ref: s }));
  }
  return jn.createElement("input", Object.assign({}, le, { ref: s }));
}
function zu(e, t) {
  var n = t.decimalScale, o = t.fixedDecimalScale, r = t.prefix;
  r === void 0 && (r = "");
  var s = t.suffix;
  s === void 0 && (s = "");
  var a = t.allowNegative, i = t.thousandsGroupStyle;
  if (i === void 0 && (i = "thousand"), e === "" || e === "-")
    return e;
  var c = ja(t), u = c.thousandSeparator, d = c.decimalSeparator, m = n !== 0 && e.indexOf(".") !== -1 || n && o, p = Ql(e, a), g = p.beforeDecimal, h = p.afterDecimal, v = p.addNegation;
  return n !== void 0 && (h = tm(h, n, !!o)), u && (g = Wx(g, u, i)), r && (g = r + g), s && (h = h + s), v && (g = "-" + g), e = g + (m && d || "") + h, e;
}
function ja(e) {
  var t = e.decimalSeparator;
  t === void 0 && (t = ".");
  var n = e.thousandSeparator, o = e.allowedDecimalSeparators;
  return n === !0 && (n = ","), o || (o = [t, "."]), {
    decimalSeparator: t,
    thousandSeparator: n,
    allowedDecimalSeparators: o
  };
}
function n0(e, t) {
  e === void 0 && (e = "");
  var n = new RegExp("(-)"), o = new RegExp("(-)(.)*(-)"), r = n.test(e), s = o.test(e);
  return e = e.replace(/-/g, ""), r && !s && t && (e = "-" + e), e;
}
function o0(e, t) {
  return new RegExp("(^-)|[0-9]|" + em(e), "g");
}
function r0(e, t, n) {
  return e === "" ? !0 : !t?.match(/\d/) && !n?.match(/\d/) && typeof e == "string" && !isNaN(Number(e));
}
function s0(e, t, n) {
  var o;
  t === void 0 && (t = Xx(e));
  var r = n.allowNegative, s = n.prefix;
  s === void 0 && (s = "");
  var a = n.suffix;
  a === void 0 && (a = "");
  var i = n.decimalScale, c = t.from, u = t.to, d = u.start, m = u.end, p = ja(n), g = p.allowedDecimalSeparators, h = p.decimalSeparator, v = e[m] === h;
  if (Ir(e) && (e === s || e === a) && t.lastValue === "")
    return e;
  if (m - d === 1 && g.indexOf(e[d]) !== -1) {
    var w = i === 0 ? "" : h;
    e = e.substring(0, d) + w + e.substring(d + 1, e.length);
  }
  var x = function(R, N, O) {
    var I = !1, _ = !1;
    s.startsWith("-") ? I = !1 : R.startsWith("--") ? (I = !1, _ = !0) : a.startsWith("-") && R.length === a.length ? I = !1 : R[0] === "-" && (I = !0);
    var H = I ? 1 : 0;
    return _ && (H = 2), H && (R = R.substring(H), N -= H, O -= H), { value: R, start: N, end: O, hasNegation: I };
  }, j = x(e, d, m), C = j.hasNegation;
  o = j, e = o.value, d = o.start, m = o.end;
  var k = x(t.lastValue, c.start, c.end), P = k.start, M = k.end, D = k.value, b = e.substring(d, m);
  e.length && D.length && (P > D.length - a.length || M < s.length) && !(b && a.startsWith(b)) && (e = D);
  var T = 0;
  e.startsWith(s) ? T += s.length : d < s.length && (T = d), e = e.substring(T), m -= T;
  var $ = e.length, F = e.length - a.length;
  e.endsWith(a) ? $ = F : (m > F || m > e.length - a.length) && ($ = m), e = e.substring(0, $), e = n0(C ? "-" + e : e, r), e = (e.match(o0(h)) || []).join("");
  var B = e.indexOf(h);
  e = e.replace(new RegExp(em(h), "g"), function(R, N) {
    return N === B ? "." : "";
  });
  var z = Ql(e, r), L = z.beforeDecimal, V = z.afterDecimal, A = z.addNegation;
  return u.end - u.start < c.end - c.start && L === "" && v && !parseFloat(V) && (e = A ? "-" : ""), e;
}
function a0(e, t) {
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
function i0(e) {
  var t = ja(e), n = t.thousandSeparator, o = t.decimalSeparator, r = e.prefix;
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
function l0(e) {
  e = i0(e), e.decimalSeparator, e.allowedDecimalSeparators, e.thousandsGroupStyle;
  var t = e.suffix, n = e.allowNegative, o = e.allowLeadingZeros, r = e.onKeyDown;
  r === void 0 && (r = kn);
  var s = e.onBlur;
  s === void 0 && (s = kn);
  var a = e.thousandSeparator, i = e.decimalScale, c = e.fixedDecimalScale, u = e.prefix;
  u === void 0 && (u = "");
  var d = e.defaultValue, m = e.value, p = e.valueIsNumericString, g = e.onValueChange, h = Jp(e, ["decimalSeparator", "allowedDecimalSeparators", "thousandsGroupStyle", "suffix", "allowNegative", "allowLeadingZeros", "onKeyDown", "onBlur", "thousandSeparator", "decimalScale", "fixedDecimalScale", "prefix", "defaultValue", "value", "valueIsNumericString", "onValueChange"]), v = ja(e), w = v.decimalSeparator, x = v.allowedDecimalSeparators, j = function(A) {
    return zu(A, e);
  }, C = function(A, R) {
    return s0(A, R, e);
  }, k = Pn(m) ? d : m, P = p ?? r0(k, u, t);
  Pn(m) ? Pn(d) || (P = P || typeof d == "number") : P = P || typeof m == "number";
  var M = function(A) {
    return Qp(A) ? A : (typeof A == "number" && (A = nm(A)), P && typeof i == "number" ? $u(A, i, !!c) : A);
  }, D = rm(M(m), M(d), !!P, j, C, g), b = D[0], T = b.numAsString, $ = b.formattedValue, F = D[1], B = function(A) {
    var R = A.target, N = A.key, O = R.selectionStart, I = R.selectionEnd, _ = R.value;
    if (_ === void 0 && (_ = ""), (N === "Backspace" || N === "Delete") && I < u.length && _ !== "-") {
      A.preventDefault();
      return;
    }
    if (O !== I) {
      r(A);
      return;
    }
    N === "Backspace" && _[0] === "-" && O === u.length + 1 && n && Yn(R, 1), i && c && (N === "Backspace" && _[O - 1] === w ? (Yn(R, O - 1), A.preventDefault()) : N === "Delete" && _[O] === w && A.preventDefault()), x?.includes(N) && _[O] === w && Yn(R, O + 1);
    var H = a === !0 ? "," : a;
    N === "Backspace" && _[O - 1] === H && Yn(R, O - 1), N === "Delete" && _[O] === H && Yn(R, O + 1), r(A);
  }, z = function(A) {
    var R = T;
    if (R.match(/\d/g) || (R = ""), o || (R = Ux(R)), c && i && (R = $u(R, i, c)), R !== T) {
      var N = zu(R, e);
      F({
        formattedValue: N,
        value: R,
        floatValue: parseFloat(R)
      }, {
        event: A,
        source: Yo.event
      });
    }
    s(A);
  }, L = function(A) {
    return A === w ? !0 : Ir(A);
  }, V = function(A) {
    var R = A.currentValue, N = A.lastValue, O = A.formattedValue, I = A.currentValueIndex, _ = A.formattedValueIndex, H = R[I], W = O[_], X = om(N, R), ee = X.to, re = function(Q) {
      return C(Q).indexOf(".") + u.length;
    };
    return m === 0 && c && i && R[ee.start] === w && re(R) < I && re(O) > _ ? !1 : I >= ee.start && I < ee.end && x && x.includes(H) && W === w ? !0 : H === W;
  };
  return Object.assign(Object.assign({}, h), {
    value: $,
    valueIsNumericString: !1,
    isValidInputCharacter: L,
    isCharacterSame: V,
    onValueChange: F,
    format: j,
    removeFormatting: C,
    getCaretBoundary: function(A) {
      return a0(A, e);
    },
    onKeyDown: B,
    onBlur: z
  });
}
function c0(e) {
  var t = l0(e);
  return jn.createElement(t0, Object.assign({}, t));
}
function Fu(e, t) {
  return /\d/.test(e) || e === t;
}
function u0(e, t, n, o) {
  let r = 0;
  for (let s = 0; s < t && s < e.length; s += 1) Fu(e[s], o) && (r += 1);
  if (r === 0) return Math.min(t, n.length);
  for (let s = 0; s < n.length; s += 1) if (Fu(n[s], o) && (r -= 1, r === 0))
    return s + 1;
  return n.length;
}
function d0(e, t) {
  let n = 0;
  for (; t + n < e.length && /\d/.test(e[t + n]); ) n += 1;
  return n;
}
function f0(e, { decimalSeparator: t, thousandSeparator: n, allowedDecimalSeparators: o, thousandsGroupStyle: r }) {
  const s = new Set([...o, t].filter((g) => g.length === 1)), a = e.split(""), i = a.reduce((g, h, v) => (s.has(h) && g.push(v), g), []);
  if (i.length === 0) return e;
  const c = i[i.length - 1], u = a[c], d = i.filter((g) => a[g] === u).length, m = r === "wan" ? 4 : 3;
  let p = -1;
  return d === 1 && (u === t ? p = c : u === n ? p = d0(e, c + 1) === m ? -1 : c : p = c), a.map((g, h) => h === p ? t : s.has(g) && g !== n ? "" : g).join("");
}
function Bu({ direction: e, style: t, ...n }) {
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
var $i = {
  root: "m_e2f5cd4e",
  controls: "m_95e17d22",
  control: "m_80b4b171"
};
const p0 = /^(0\.0*|-0(\.0*)?)$/, Vu = /^-?0\d+(\.\d+)?\.?$/, m0 = /\.\d*0$/, sm = /^-?\d+\.$/;
function _i(e) {
  return typeof e == "string" && e !== "" && !Number.isNaN(Number(e));
}
function oi(e) {
  return typeof e == "bigint";
}
function ri(e) {
  return typeof e == "number" ? e < Number.MAX_SAFE_INTEGER : e === "" || _i(e) && Number(e) < Number.MAX_SAFE_INTEGER;
}
function am(e, t) {
  return e === "" || e === "-" || !t && e.startsWith("-") ? !1 : /^-?\d+$/.test(e);
}
function si(e, t) {
  return typeof e == "bigint" ? !0 : e === "" || am(e, t);
}
function br(e) {
  if (!/^-?\d+$/.test(e)) return null;
  try {
    return BigInt(e);
  } catch {
    return null;
  }
}
function hs(e) {
  if (typeof e == "bigint") return e;
  if (typeof e == "number" && Number.isFinite(e) && Number.isInteger(e)) return BigInt(e);
}
function ks(e, t, n) {
  return t !== void 0 && e < t ? t : n !== void 0 && e > n ? n : e;
}
function h0(e) {
  return e.toString().replace(".", "").length;
}
function g0(e, t) {
  return (typeof e == "number" ? e < Number.MAX_SAFE_INTEGER : !Number.isNaN(Number(e))) && !Number.isNaN(e) && h0(t) < 14 && t !== "";
}
function v0(e, t, n) {
  return e === void 0 ? !0 : (t === void 0 || e >= t) && (n === void 0 || e <= n);
}
const ai = {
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
}, im = Oe((e, { size: t }) => ({ controls: { "--ni-chevron-size": Be(t, "ni-chevron-size") } }));
function Hu(e, t) {
  return t ? `${e}.` : e;
}
function y0(e, t) {
  const n = sm.test(e), o = t.trim ? e.replace(/^0+(?=\d)/, "") : e, r = parseFloat(o);
  if (Number.isNaN(r)) return o;
  if (!t.clamp) return t.trim ? Hu(r, n) : e;
  const s = r > Number.MAX_SAFE_INTEGER && t.max !== void 0 ? t.max : Tn(r, t.min, t.max);
  return !t.trim && s === r ? e : Hu(s, n);
}
function b0(e, t) {
  if (e === "" || e === "-") return e;
  const n = br(e);
  return n === null ? e : t.clampBehavior === "blur" ? ks(n, t.min, t.max) : n;
}
const Xo = Hn((e) => {
  const t = ne([
    "Input",
    "InputWrapper",
    "NumberInput"
  ], ai, e), { className: n, classNames: o, styles: r, unstyled: s, vars: a, onChange: i, onValueChange: c, value: u, defaultValue: d, max: m, min: p, step: g, hideControls: h, rightSection: v, isAllowed: w, clampBehavior: x, onBlur: j, allowDecimal: C, decimalScale: k, onKeyDown: P, onKeyDownCapture: M, handlersRef: D, startValue: b, disabled: T, rightSectionPointerEvents: $, allowNegative: F, readOnly: B, size: z, rightSectionWidth: L, stepHoldInterval: V, stepHoldDelay: A, allowLeadingZeros: R, withKeyboardEvents: N, trimLeadingZeroesOnBlur: O, allowedDecimalSeparators: I, selectAllOnFocus: _, onMinReached: H, onMaxReached: W, onFocus: X, attributes: ee, ref: re, ...Q } = t, J = F ?? !0, U = R ?? !0, K = Te({
    name: "NumberInput",
    classes: $i,
    props: t,
    classNames: o,
    styles: r,
    unstyled: s,
    attributes: ee,
    vars: a,
    varsResolver: im
  }), { resolvedClassNames: ae, resolvedStyles: me } = qr({
    classNames: o,
    styles: r,
    props: t
  }), se = f.useRef(oi(u) || oi(d) ? "bigint" : "number");
  oi(u) ? se.current = "bigint" : typeof u == "number" && (se.current = "number");
  const xe = se.current === "bigint", [le, Y] = Qe({
    value: u,
    defaultValue: d,
    finalValue: "",
    onChange: i
  }), q = A !== void 0 && V !== void 0, G = f.useRef(null), fe = f.useRef(null), Ce = f.useRef(0), Ne = typeof p == "number" ? p : void 0, he = typeof m == "number" ? m : void 0, be = typeof g == "number" ? g : ai.step, je = typeof b == "number" ? b : ai.startValue, $e = hs(p), ve = hs(m), bt = hs(g) ?? BigInt(1), Me = hs(b) ?? BigInt(0), wt = (te) => !am(te, J) || U && Vu.test(te) ? te : br(te) ?? te, bo = (te) => {
    const pe = Number(te);
    return Number.isSafeInteger(pe) ? pe : void 0;
  }, $t = (te, pe) => {
    pe.source === "event" && Y(xe ? wt(te.value) : g0(te.floatValue, te.value) && !p0.test(te.value) && !(U && Vu.test(te.value)) && !m0.test(te.value) && !sm.test(te.value) ? te.floatValue : te.value), c?.(te, pe);
  }, wn = (te) => {
    const pe = String(te).match(/(?:\.(\d+))?(?:[eE]([+-]?\d+))?$/);
    return pe ? Math.max(0, (pe[1] ? pe[1].length : 0) - (pe[2] ? +pe[2] : 0)) : 0;
  }, _t = (te) => {
    G.current && typeof te < "u" && G.current.setSelectionRange(te, te);
  }, wo = f.useRef(As);
  wo.current = () => {
    if (xe) {
      if (!si(le, J)) return;
      let Ye;
      const Xe = le;
      if (typeof Xe == "bigint") {
        const lt = Xe + bt;
        ve !== void 0 && lt > ve && W?.(), Ye = ve !== void 0 && lt > ve ? ve : lt;
      } else if (typeof Xe == "string" && Xe !== "") {
        const lt = br(Xe);
        if (lt === null) return;
        const Sn = lt + bt;
        ve !== void 0 && Sn > ve && W?.(), Ye = ve !== void 0 && Sn > ve ? ve : Sn;
      } else Ye = ks(Me, $e, ve);
      const Ze = Ye.toString();
      Y(Ye), c?.({
        floatValue: bo(Ye),
        formattedValue: Ze,
        value: Ze
      }, { source: "increment" }), setTimeout(() => _t(G.current?.value.length), 0);
      return;
    }
    if (!ri(le)) return;
    let te;
    const pe = wn(le), So = wn(be), Co = Math.max(pe, So), xt = 10 ** Co;
    if (!_i(le) && (typeof le != "number" || Number.isNaN(le))) te = Tn(je, Ne, he);
    else if (he !== void 0) {
      const Ye = (Math.round(Number(le) * xt) + Math.round(be * xt)) / xt;
      Ye > he && W?.(), te = Ye <= he ? Ye : he;
    } else te = (Math.round(Number(le) * xt) + Math.round(be * xt)) / xt;
    const ot = te.toFixed(Co);
    Y(parseFloat(ot)), c?.({
      floatValue: parseFloat(ot),
      formattedValue: ot,
      value: ot
    }, { source: "increment" }), setTimeout(() => _t(G.current?.value.length), 0);
  };
  const xo = f.useRef(As);
  xo.current = () => {
    if (xe) {
      if (!si(le, J)) return;
      let Xe;
      const Ze = $e !== void 0 ? $e : J ? void 0 : BigInt(0), lt = le;
      if (typeof lt == "bigint") {
        const jo = lt - bt;
        Ze !== void 0 && jo < Ze && H?.(), Xe = Ze !== void 0 && jo < Ze ? Ze : jo;
      } else if (typeof lt == "string" && lt !== "") {
        const jo = br(lt);
        if (jo === null) return;
        const Ba = jo - bt;
        Ze !== void 0 && Ba < Ze && H?.(), Xe = Ze !== void 0 && Ba < Ze ? Ze : Ba;
      } else Xe = ks(Me, Ze, ve);
      const Sn = Xe.toString();
      Y(Xe), c?.({
        floatValue: bo(Xe),
        formattedValue: Sn,
        value: Sn
      }, { source: "decrement" }), setTimeout(() => _t(G.current?.value.length), 0);
      return;
    }
    if (!ri(le)) return;
    let te;
    const pe = Ne !== void 0 ? Ne : J ? Number.MIN_SAFE_INTEGER : 0, So = wn(le), Co = wn(be), xt = Math.max(So, Co), ot = 10 ** xt;
    if (!_i(le) && typeof le != "number" || Number.isNaN(le)) te = Tn(je, pe, he);
    else {
      const Xe = (Math.round(Number(le) * ot) - Math.round(be * ot)) / ot;
      pe !== void 0 && Xe < pe && H?.(), te = pe !== void 0 && Xe < pe ? pe : Xe;
    }
    const Ye = te.toFixed(xt);
    Y(parseFloat(Ye)), c?.({
      floatValue: parseFloat(Ye),
      formattedValue: Ye,
      value: Ye
    }, { source: "decrement" }), setTimeout(() => _t(G.current?.value.length), 0);
  };
  const tt = (te) => {
    const pe = te.clipboardData.getData("text"), So = Q.decimalSeparator || ".", Co = Q.thousandSeparator === !0 ? "," : Q.thousandSeparator === !1 ? void 0 : Q.thousandSeparator, xt = f0(pe, {
      decimalSeparator: So,
      thousandSeparator: Co,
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
        setTimeout(() => _t(u0(lt, Sn, ot.value, So)), 0);
      }
    }
    Q.onPaste?.(te);
  }, Kt = (te) => {
    P?.(te), !(B || !N) && (te.key === "ArrowUp" && (te.preventDefault(), wo.current?.()), te.key === "ArrowDown" && (te.preventDefault(), xo.current?.()));
  }, ls = (te) => {
    if (M?.(te), te.key === "Backspace") {
      const pe = G.current;
      pe && pe.selectionStart === 0 && pe.selectionStart === pe.selectionEnd && (te.preventDefault(), window.setTimeout(() => _t(0), 0));
    }
  }, cs = (te) => {
    _ && window.setTimeout(() => G.current?.select(), 0), X?.(te);
  }, Fa = (te) => {
    let pe = le;
    xe ? (x === "blur" && typeof pe == "bigint" && (pe = ks(pe, $e, ve)), O && typeof pe == "string" && (pe = b0(pe, {
      min: $e,
      max: ve,
      clampBehavior: x
    }))) : typeof pe == "number" ? x === "blur" && (pe = Tn(pe, Ne, he)) : typeof pe == "string" && (pe = y0(pe, {
      min: Ne,
      max: he,
      trim: !!O && wn(pe) < 15,
      clamp: x === "blur"
    })), le !== pe && Y(pe), j?.(te);
  };
  Md(D, {
    increment: wo.current,
    decrement: xo.current
  });
  const us = (te) => {
    te ? wo.current?.() : xo.current?.(), Ce.current += 1;
  }, qe = (te) => {
    if (us(te), q) {
      const pe = typeof V == "number" ? V : V(Ce.current);
      fe.current = window.setTimeout(() => qe(te), pe);
    }
  }, nt = (te, pe) => {
    te.preventDefault(), G.current?.focus(), us(pe), q && (fe.current = window.setTimeout(() => qe(pe), A));
  }, xn = () => {
    fe.current && window.clearTimeout(fe.current), fe.current = null, Ce.current = 0;
  }, Vh = /* @__PURE__ */ l.jsxs("div", {
    ...K("controls"),
    children: [/* @__PURE__ */ l.jsx(ao, {
      ...K("control"),
      tabIndex: -1,
      "aria-hidden": !0,
      disabled: T || typeof le == "number" && he !== void 0 && le >= he || typeof le == "bigint" && ve !== void 0 && le >= ve,
      mod: { direction: "up" },
      onMouseDown: (te) => te.preventDefault(),
      onPointerDown: (te) => {
        nt(te, !0);
      },
      onPointerUp: xn,
      onPointerLeave: xn,
      children: /* @__PURE__ */ l.jsx(Bu, { direction: "up" })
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
      children: /* @__PURE__ */ l.jsx(Bu, { direction: "down" })
    })]
  });
  return /* @__PURE__ */ l.jsx(kt, {
    component: c0,
    allowNegative: F,
    className: en($i.root, n),
    size: z,
    ...Q,
    inputMode: xe ? "numeric" : "decimal",
    readOnly: B,
    disabled: T,
    value: typeof le == "bigint" ? le.toString() : le,
    getInputRef: ze(re, G),
    onValueChange: $t,
    rightSection: h || B || !(xe ? si(le, J) : ri(le)) ? v : v || Vh,
    classNames: ae,
    styles: me,
    unstyled: s,
    __staticSelector: "NumberInput",
    decimalScale: xe ? 0 : C ? k : 0,
    onPaste: tt,
    onFocus: cs,
    onKeyDown: Kt,
    onKeyDownCapture: ls,
    rightSectionPointerEvents: $ ?? (T ? "none" : void 0),
    rightSectionWidth: L ?? `var(--ni-right-section-width-${z || "sm"})`,
    allowLeadingZeros: R,
    allowedDecimalSeparators: I,
    onBlur: Fa,
    attributes: ee,
    isAllowed: (te) => {
      if (!(!w || w(te))) return !1;
      if (x !== "strict") return !0;
      if (!xe) return v0(te.floatValue, Ne, he);
      if (te.value === "" || te.value === "-") return !0;
      const pe = br(te.value);
      return pe === null ? !0 : ($e === void 0 || pe >= $e) && (ve === void 0 || pe <= ve);
    }
  });
});
Xo.classes = {
  ...kt.classes,
  ...$i
};
Xo.varsResolver = im;
Xo.displayName = "@mantine/core/NumberInput";
const ec = f.createContext(null), tc = Hn(((e) => {
  const { value: t, defaultValue: n, onChange: o, size: r, wrapperProps: s, children: a, name: i, readOnly: c, disabled: u, ...d } = ne("RadioGroup", null, e), m = jt(i), [p, g] = Qe({
    value: t,
    defaultValue: n,
    finalValue: "",
    onChange: o
  }), h = (v) => !c && g(typeof v == "string" ? v : v.currentTarget.value);
  return /* @__PURE__ */ l.jsx(ec, {
    value: {
      value: p,
      onChange: h,
      size: r,
      name: m,
      disabled: u
    },
    children: /* @__PURE__ */ l.jsx(It.Wrapper, {
      size: r,
      ...s,
      ...d,
      labelElement: "div",
      __staticSelector: "RadioGroup",
      children: /* @__PURE__ */ l.jsx(Cp, {
        role: "radiogroup",
        children: a
      })
    })
  });
}));
tc.classes = It.Wrapper.classes;
tc.displayName = "@mantine/core/RadioGroup";
var lm = { card: "m_9dc8ae12" };
const cm = f.createContext(null), w0 = { withBorder: !0 }, um = Oe((e, { radius: t }) => ({ card: { "--card-radius": ht(t) } })), ka = ce((e) => {
  const t = ne("RadioCard", w0, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, checked: c, mod: u, withBorder: d, value: m, onClick: p, name: g, onKeyDown: h, attributes: v, ...w } = t, x = Te({
    name: "RadioCard",
    classes: lm,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: v,
    vars: i,
    varsResolver: um,
    rootSelector: "card"
  }), { dir: j } = ho(), C = f.use(ec), k = typeof c == "boolean" ? c : C?.value === m || !1, P = g || C?.name, M = (D) => {
    if (h?.(D), !!P && [
      "ArrowDown",
      "ArrowUp",
      "ArrowLeft",
      "ArrowRight"
    ].includes(D.nativeEvent.code)) {
      D.preventDefault();
      const b = Array.from(document.querySelectorAll(`[role="radio"][name="${P}"]`)), T = b.findIndex((B) => B === D.target), $ = T + 1 >= b.length ? 0 : T + 1, F = T - 1 < 0 ? b.length - 1 : T - 1;
      D.nativeEvent.code === "ArrowDown" && (b[$].focus(), b[$].click()), D.nativeEvent.code === "ArrowUp" && (b[F].focus(), b[F].click()), D.nativeEvent.code === "ArrowLeft" && (b[j === "ltr" ? F : $].focus(), b[j === "ltr" ? F : $].click()), D.nativeEvent.code === "ArrowRight" && (b[j === "ltr" ? $ : F].focus(), b[j === "ltr" ? $ : F].click());
    }
  };
  return /* @__PURE__ */ l.jsx(cm, {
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
      name: P,
      onClick: (D) => {
        p?.(D), C?.onChange(m || "");
      },
      onKeyDown: M
    })
  });
});
ka.displayName = "@mantine/core/RadioCard";
ka.classes = lm;
ka.varsResolver = um;
var dm = {
  indicator: "m_717d7ff6",
  icon: "m_3e4da632",
  "indicator--outline": "m_2980836c"
};
const x0 = { icon: Yp }, fm = Oe((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = Xs({
    color: n || e.primaryColor,
    theme: e
  }), c = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { indicator: {
    "--radio-size": Be(o, "radio-size"),
    "--radio-radius": t === void 0 ? void 0 : ht(t),
    "--radio-color": s === "outline" ? c : Je(n, e),
    "--radio-icon-size": typeof o == "number" ? `calc(${Be(o, "radio-size")} * 0.4)` : Be(o, "radio-icon-size"),
    "--radio-icon-color": r ? Je(r, e) : Kr(a, e) ? or({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), Ea = ce((e) => {
  const t = ne("RadioIndicator", x0, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, icon: c, radius: u, color: d, iconColor: m, autoContrast: p, checked: g, mod: h, variant: v, disabled: w, attributes: x, ...j } = t, C = Te({
    name: "RadioIndicator",
    classes: dm,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: x,
    vars: i,
    varsResolver: fm,
    rootSelector: "indicator"
  }), k = f.use(cm), P = typeof g == "boolean" ? g : k?.checked || !1;
  return /* @__PURE__ */ l.jsx(oe, {
    ...C("indicator", { variant: v }),
    variant: v,
    mod: [{
      checked: P,
      disabled: w
    }, h],
    ...j,
    children: /* @__PURE__ */ l.jsx(c, { ...C("icon") })
  });
});
Ea.displayName = "@mantine/core/RadioIndicator";
Ea.classes = dm;
Ea.varsResolver = fm;
var pm = {
  root: "m_f3f1af94",
  inner: "m_89c4f5e4",
  icon: "m_f3ed6b2b",
  radio: "m_8a3dbb89",
  "radio--outline": "m_1bfe9d39"
};
const S0 = {
  labelPosition: "right",
  withErrorStyles: !0
}, mm = Oe((e, { size: t, radius: n, color: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = Xs({
    color: o || e.primaryColor,
    theme: e
  }), c = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { root: {
    "--radio-size": Be(t, "radio-size"),
    "--radio-radius": n === void 0 ? void 0 : ht(n),
    "--radio-color": s === "outline" ? c : Je(o, e),
    "--radio-icon-color": r ? Je(r, e) : Kr(a, e) ? or({
      color: o,
      theme: e,
      autoContrast: a
    }) : void 0,
    "--radio-icon-size": Be(t, "radio-icon-size")
  } };
}), $n = ce((e) => {
  const t = ne("Radio", S0, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, id: c, size: u, label: d, labelPosition: m, description: p, error: g, radius: h, color: v, variant: w, disabled: x, wrapperProps: j, icon: C = Yp, rootRef: k, iconColor: P, onChange: M, mod: D, attributes: b, withErrorStyles: T, checked: $, ...F } = t, B = Te({
    name: "Radio",
    classes: pm,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: b,
    vars: i,
    varsResolver: mm
  }), z = f.use(ec), L = z?.size ?? u, V = t.size ? u : L, { styleProps: A, rest: R } = Yd(F), N = jt(c), O = [
    p ? `${N}-description` : void 0,
    g && typeof g != "boolean" ? `${N}-error` : void 0,
    R["aria-describedby"]
  ].filter(Boolean).join(" ") || void 0, I = z ? z.value === R.value : void 0, _ = {
    checked: I ?? $,
    name: R.name ?? z?.name,
    onChange: (H) => {
      z?.onChange(H), M?.(H);
    },
    disabled: z?.disabled ?? x
  };
  return /* @__PURE__ */ l.jsx(Yl, {
    ...B("root"),
    __staticSelector: "Radio",
    __stylesApiProps: t,
    id: N,
    size: V,
    labelPosition: m,
    label: d,
    description: p,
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
      mod: { "label-position": m },
      children: [/* @__PURE__ */ l.jsx(oe, {
        ...B("radio", {
          focusable: !0,
          variant: w
        }),
        ...R,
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
$n.classes = pm;
$n.varsResolver = mm;
$n.displayName = "@mantine/core/Radio";
$n.Group = tc;
$n.Card = ka;
$n.Indicator = Ea;
function C0({ offset: e, position: t, defaultOpened: n }) {
  const [o, r] = f.useState(n), s = f.useRef(null), { x: a, y: i, elements: c, refs: u, update: d, placement: m } = kl({
    placement: t,
    middleware: [xl({
      crossAxis: !0,
      padding: 5,
      rootBoundary: "document"
    })]
  }), p = m.includes("right") ? e : t.includes("left") ? e * -1 : 0, g = m.includes("bottom") ? e : t.includes("top") ? e * -1 : 0, h = f.useCallback(({ clientX: v, clientY: w }) => {
    !Number.isFinite(v) || !Number.isFinite(w) || u.setPositionReference({ getBoundingClientRect() {
      return {
        width: 0,
        height: 0,
        x: v,
        y: w,
        left: v + p,
        top: w + g,
        right: v,
        bottom: w
      };
    } });
  }, [c.reference]);
  return f.useEffect(() => {
    if (u.floating.current) {
      const v = s.current;
      v.addEventListener("mousemove", h);
      const w = fn(u.floating.current);
      return w.forEach((x) => {
        x.addEventListener("scroll", d);
      }), () => {
        v.removeEventListener("mousemove", h), w.forEach((x) => {
          x.removeEventListener("scroll", d);
        });
      };
    }
  }, [
    c.reference,
    u.floating.current,
    d,
    h,
    o
  ]), {
    handleMouseMove: h,
    x: a,
    y: i,
    opened: o,
    setOpened: r,
    boundaryRef: s,
    floating: u.setFloating
  };
}
var Ra = {
  tooltip: "m_1b3c8819",
  arrow: "m_f898399f"
};
const j0 = {
  refProp: "ref",
  withinPortal: !0,
  offset: 10,
  position: "right",
  zIndex: Bn("popover")
}, hm = Oe((e, { radius: t, color: n }) => ({ tooltip: {
  "--tooltip-radius": t === void 0 ? void 0 : ht(t),
  "--tooltip-bg": n ? Je(n, e) : void 0,
  "--tooltip-color": n ? "var(--mantine-color-white)" : void 0
} })), Pa = ce((e) => {
  const t = ne("TooltipFloating", j0, e), { children: n, refProp: o, withinPortal: r, style: s, className: a, classNames: i, styles: c, unstyled: u, radius: d, color: m, label: p, offset: g, position: h, multiline: v, zIndex: w, disabled: x, defaultOpened: j, variant: C, vars: k, portalProps: P, attributes: M, ref: D, ...b } = t, T = nr(), $ = Te({
    name: "TooltipFloating",
    props: t,
    classes: Ra,
    className: a,
    style: s,
    classNames: i,
    styles: c,
    unstyled: u,
    attributes: M,
    rootSelector: "tooltip",
    vars: k,
    varsResolver: hm
  }), { handleMouseMove: F, x: B, y: z, opened: L, boundaryRef: V, floating: A, setOpened: R } = C0({
    offset: g,
    position: h,
    defaultOpened: j
  }), N = mo(n);
  if (!N) throw new Error("[@mantine/core] Tooltip.Floating component children should be an element or a component that accepts ref, fragments, strings, numbers and other primitive values are not supported");
  const O = ze(V, Js(N), D), I = N.props, _ = (W) => {
    I.onMouseEnter?.(W), F(W), R(!0);
  }, H = (W) => {
    I.onMouseLeave?.(W), R(!1);
  };
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(Wo, {
    ...P,
    withinPortal: r,
    children: /* @__PURE__ */ l.jsx(oe, {
      ...b,
      ...$("tooltip", { style: {
        ...Ls(s, T),
        zIndex: w,
        display: !x && L ? "block" : "none",
        top: Number.isFinite(z) ? Math.round(z) : "",
        left: Number.isFinite(B) ? Math.round(B) : ""
      } }),
      variant: C,
      ref: A,
      mod: { multiline: v },
      children: p
    })
  }), f.cloneElement(N, {
    ...I,
    [o]: O,
    onMouseEnter: _,
    onMouseLeave: H
  })] });
});
Pa.classes = Ra;
Pa.varsResolver = hm;
Pa.displayName = "@mantine/core/TooltipFloating";
const gm = f.createContext({ withinGroup: !1 }), k0 = {
  openDelay: 0,
  closeDelay: 0
};
function nc(e) {
  const { openDelay: t, closeDelay: n, children: o } = ne("TooltipGroup", k0, e);
  return /* @__PURE__ */ l.jsx(gm, {
    value: { withinGroup: !0 },
    children: /* @__PURE__ */ l.jsx(Tb, {
      delay: {
        open: t,
        close: n
      },
      children: o
    })
  });
}
nc.displayName = "@mantine/core/TooltipGroup";
nc.extend = (e) => e;
function E0(e) {
  if (e === void 0) return {
    shift: !0,
    flip: !0
  };
  const t = { ...e };
  return e.shift === void 0 && (t.shift = !0), e.flip === void 0 && (t.flip = !0), t;
}
function R0(e) {
  const t = E0(e.middlewares), n = [Nf(e.offset)];
  return t.shift && n.push(xl(typeof t.shift == "boolean" ? { padding: 8 } : {
    padding: 8,
    ...t.shift
  })), t.flip && n.push(typeof t.flip == "boolean" ? Ai() : Ai(t.flip)), n.push(Tf({
    element: e.arrowRef,
    padding: e.arrowOffset
  })), t.inline ? n.push(typeof t.inline == "boolean" ? Cr() : Cr(t.inline)) : e.inline && n.push(Cr()), n;
}
function P0(e) {
  const [t, n] = f.useState(e.defaultOpened), o = typeof e.opened == "boolean" ? e.opened : t, r = f.use(gm).withinGroup, s = jt(), a = f.useCallback((P) => {
    n(P), P && w(s);
  }, [s]), { x: i, y: c, context: u, refs: d, placement: m, middlewareData: { arrow: { x: p, y: g } = {} } } = kl({
    strategy: e.strategy,
    placement: e.position,
    open: o,
    onOpenChange: a,
    middleware: R0(e),
    whileElementsMounted: Mi
  }), { delay: h, currentId: v, setCurrentId: w } = Mb(u, { id: s }), { getReferenceProps: x, getFloatingProps: j } = _b([
    Pb(u, {
      enabled: e.events?.hover,
      delay: r ? h : {
        open: e.openDelay,
        close: e.closeDelay
      },
      mouseOnly: !e.events?.touch,
      handleClose: e.interactive ? Vb() : null
    }),
    $b(u, {
      enabled: e.events?.focus,
      visibleOnly: !0
    }),
    Fb(u, { role: "tooltip" }),
    Db(u, { enabled: typeof e.opened > "u" })
  ]), C = f.useRef(m);
  Uo(() => {
    C.current !== m && (C.current = m, e.onPositionChange?.(m));
  }, [m]);
  const k = o && v && v !== s;
  return {
    x: i,
    y: c,
    arrowX: p,
    arrowY: g,
    reference: d.setReference,
    floating: d.setFloating,
    getFloatingProps: j,
    getReferenceProps: x,
    isGroupPhase: k,
    opened: o,
    placement: m
  };
}
const N0 = {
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
  zIndex: Bn("popover"),
  middlewares: {
    flip: !0,
    shift: !0,
    inline: !1
  }
}, vm = Oe((e, { radius: t, color: n, variant: o, autoContrast: r }) => {
  const s = e.variantColorResolver({
    theme: e,
    color: n || e.primaryColor,
    autoContrast: r,
    variant: o || "filled"
  });
  return { tooltip: {
    "--tooltip-radius": t === void 0 ? void 0 : ht(t),
    "--tooltip-bg": n ? s.background : void 0,
    "--tooltip-color": n ? s.color : void 0
  } };
}), cr = ce((e) => {
  const t = ne("Tooltip", N0, e), { children: n, position: o, refProp: r, label: s, openDelay: a, closeDelay: i, onPositionChange: c, opened: u, defaultOpened: d, withinPortal: m, radius: p, color: g, classNames: h, styles: v, unstyled: w, style: x, className: j, withArrow: C, arrowSize: k, arrowOffset: P, arrowRadius: M, arrowPosition: D, offset: b, transitionProps: T, multiline: $, events: F, interactive: B, zIndex: z, disabled: L, onClick: V, onMouseEnter: A, onMouseLeave: R, inline: N, variant: O, keepMounted: I, vars: _, portalProps: H, mod: W, floatingStrategy: X, middlewares: ee, autoContrast: re, attributes: Q, target: J, ref: U, ...K } = t, { dir: ae } = ho(), me = f.useRef(null), se = P0({
    position: zf(ae, o),
    closeDelay: i,
    openDelay: a,
    onPositionChange: c,
    opened: u,
    defaultOpened: d,
    events: F,
    interactive: B,
    arrowRef: me,
    arrowOffset: P,
    offset: typeof b == "number" ? b + (C ? k / 2 : 0) : b,
    inline: N,
    strategy: X,
    middlewares: ee
  });
  f.useEffect(() => {
    const he = J instanceof HTMLElement ? J : typeof J == "string" ? document.querySelector(J) : J?.current || null;
    he && se.reference(he);
  }, [J, se]);
  const xe = Te({
    name: "Tooltip",
    props: t,
    classes: Ra,
    className: j,
    style: x,
    classNames: h,
    styles: v,
    unstyled: w,
    attributes: Q,
    rootSelector: "tooltip",
    vars: _,
    varsResolver: vm
  }), le = mo(n);
  if (!J && !le) throw new Error("[@mantine/core] Tooltip component children should be an element or a component that accepts ref, fragments, strings, numbers and other primitive values are not supported");
  const Y = xe("tooltip"), q = B && !L && !!se.opened, G = D === "merge" && C ? _f({
    position: se.placement,
    dir: ae
  }) : void 0;
  if (J) {
    const he = wu(T, {
      duration: 100,
      transition: "fade"
    });
    return /* @__PURE__ */ l.jsx(l.Fragment, { children: /* @__PURE__ */ l.jsx(Wo, {
      ...H,
      withinPortal: m,
      children: /* @__PURE__ */ l.jsx(qo, {
        ...he,
        keepMounted: I,
        mounted: !L && !!se.opened,
        duration: se.isGroupPhase ? 10 : he.duration,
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
          children: [s, /* @__PURE__ */ l.jsx(zs, {
            ref: me,
            arrowX: se.arrowX,
            arrowY: se.arrowY,
            visible: C,
            position: se.placement,
            arrowSize: k,
            arrowOffset: P,
            arrowRadius: M,
            arrowPosition: D,
            ...xe("arrow")
          })]
        })
      })
    }) });
  }
  const fe = le.props, Ce = ze(se.reference, Js(le), U), Ne = wu(T, {
    duration: 100,
    transition: "fade"
  });
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(Wo, {
    ...H,
    withinPortal: m,
    children: /* @__PURE__ */ l.jsx(qo, {
      ...Ne,
      keepMounted: I,
      mounted: !L && !!se.opened,
      duration: se.isGroupPhase ? 10 : Ne.duration,
      children: (he) => /* @__PURE__ */ l.jsxs(oe, {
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
            ...he,
            ...G,
            zIndex: z,
            top: se.y ?? 0,
            left: se.x ?? 0
          }
        }),
        children: [s, /* @__PURE__ */ l.jsx(zs, {
          ref: me,
          arrowX: se.arrowX,
          arrowY: se.arrowY,
          visible: C,
          position: se.placement,
          arrowSize: k,
          arrowOffset: P,
          arrowRadius: M,
          arrowPosition: D,
          ...xe("arrow")
        })]
      })
    })
  }), f.cloneElement(le, se.getReferenceProps({
    onClick: V,
    onMouseEnter: A,
    onMouseLeave: R,
    onMouseMove: t.onMouseMove,
    onPointerDown: t.onPointerDown,
    onPointerEnter: t.onPointerEnter,
    ...fe,
    className: en(j, fe.className),
    [r]: Ce
  }))] });
});
cr.classes = Ra;
cr.varsResolver = vm;
cr.displayName = "@mantine/core/Tooltip";
cr.Floating = Pa;
cr.Group = nc;
var ym = {
  root: "m_cf365364",
  indicator: "m_9e182ccd",
  label: "m_1738fcb2",
  input: "m_1714d588",
  control: "m_69686b9b",
  innerLabel: "m_78882f40"
};
const T0 = { withItemsBorders: !0 }, bm = Oe((e, { radius: t, color: n, transitionDuration: o, size: r, transitionTimingFunction: s }) => ({ root: {
  "--sc-radius": t === void 0 ? void 0 : ht(t),
  "--sc-color": n ? Je(n, e) : void 0,
  "--sc-shadow": n ? void 0 : "var(--mantine-shadow-xs)",
  "--sc-transition-duration": o === void 0 ? void 0 : `${o}ms`,
  "--sc-transition-timing-function": s,
  "--sc-padding": Be(r, "sc-padding"),
  "--sc-font-size": Ts(r)
} })), uo = Hn((e) => {
  const t = ne("SegmentedControl", T0, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, data: c, value: u, defaultValue: d, onChange: m, size: p, name: g, disabled: h, readOnly: v, fullWidth: w, orientation: x, radius: j, color: C, transitionDuration: k, transitionTimingFunction: P, variant: M, autoContrast: D, withItemsBorders: b, mod: T, attributes: $, ref: F, ...B } = t, z = Te({
    name: "SegmentedControl",
    props: t,
    classes: ym,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: $,
    vars: i,
    varsResolver: bm
  }), L = nr(), V = c.map((K) => Vv(K) ? {
    label: `${K}`,
    value: K
  } : K), A = Lv(), [R, N] = f.useState(Uc()), [O, I] = f.useState(null), [_, H] = f.useState({}), W = (K, ae) => {
    K === null || _[ae] === K || (_[ae] = K, H({ ..._ }));
  }, [X, ee] = Qe({
    value: u,
    defaultValue: d,
    finalValue: Array.isArray(c) ? V.find((K) => !K.disabled)?.value ?? c[0]?.value ?? null : null,
    onChange: m
  }), re = jt(g), Q = V.map((K) => `${K.value}`), J = V.map((K) => /* @__PURE__ */ f.createElement(oe, {
    ...z("control"),
    mod: {
      active: X === K.value,
      orientation: x
    },
    key: `${K.value}`
  }, /* @__PURE__ */ f.createElement("input", {
    ...z("input"),
    disabled: h || K.disabled,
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
      active: X === K.value && !(h || K.disabled),
      disabled: h || K.disabled,
      "read-only": v
    },
    htmlFor: `${re}-${K.value}`,
    ref: (ae) => W(ae, `${K.value}`),
    __vars: { "--sc-label-color": C !== void 0 ? or({
      color: C,
      theme: L,
      autoContrast: D
    }) : void 0 },
    key: `${K.value}-label`
  }, /* @__PURE__ */ l.jsx("span", {
    ...z("innerLabel"),
    children: K.label
  })))), U = ze(F, I);
  return Xc(() => {
    N(Uc());
  }, [c.length]), Xc(() => {
    H((K) => {
      const ae = {};
      return Q.forEach((me) => {
        me in K && (ae[me] = K[me]);
      }), Object.keys(ae).length === Object.keys(K).length ? K : ae;
    });
  }, [Q]), c.length === 0 ? null : /* @__PURE__ */ l.jsxs(oe, {
    ...z("root"),
    variant: M,
    size: p,
    ref: U,
    mod: [{
      "full-width": w,
      orientation: x,
      initialized: A,
      "with-items-borders": b
    }, T],
    ...B,
    role: "radiogroup",
    "data-disabled": h,
    children: [typeof X < "u" && /* @__PURE__ */ l.jsx(ca, {
      target: _[`${X}`],
      parent: O,
      component: "span",
      transitionDuration: "var(--sc-transition-duration)",
      ...z("indicator")
    }, R), J]
  });
});
uo.classes = ym;
uo.varsResolver = bm;
uo.displayName = "@mantine/core/SegmentedControl";
const M0 = {
  size: "sm",
  withCheckIcon: !0,
  allowDeselect: !0,
  checkIconPosition: "left",
  openOnFocus: !0
}, _o = Hn((e) => {
  const t = ne([
    "Input",
    "InputWrapper",
    "Select"
  ], M0, e), { classNames: n, styles: o, unstyled: r, vars: s, dropdownOpened: a, defaultDropdownOpened: i, onDropdownClose: c, onDropdownOpen: u, onFocus: d, onBlur: m, onClick: p, onChange: g, data: h, value: v, defaultValue: w, selectFirstOptionOnChange: x, selectFirstOptionOnDropdownOpen: j, onOptionSubmit: C, comboboxProps: k, readOnly: P, disabled: M, filter: D, limit: b, withScrollArea: T, maxDropdownHeight: $, floatingHeight: F, size: B, searchable: z, rightSection: L, checkIconPosition: V, withCheckIcon: A, withAlignedLabels: R, nothingFoundMessage: N, name: O, form: I, searchValue: _, defaultSearchValue: H, onSearchChange: W, allowDeselect: X, error: ee, rightSectionPointerEvents: re, id: Q, clearable: J, clearSectionMode: U, clearButtonProps: K, hiddenInputProps: ae, renderOption: me, onClear: se, autoComplete: xe, scrollAreaProps: le, __defaultRightSection: Y, __clearSection: q, __clearable: G, chevronColor: fe, autoSelectOnBlur: Ce, openOnFocus: Ne, attributes: he, ...be } = t, je = f.useMemo(() => mp(h), [h]), $e = f.useRef({}), ve = f.useMemo(() => hp(je), [je]), bt = jt(Q), [Me, wt, bo] = Qe({
    value: v,
    defaultValue: w,
    finalValue: null,
    onChange: g
  }), $t = Me != null ? `${Me}` in ve ? ve[`${Me}`] : $e.current[`${Me}`] : void 0, wn = Tv($t), [_t, wo, xo] = Qe({
    value: _,
    defaultValue: H,
    finalValue: $t ? $t.label : "",
    onChange: W
  }), tt = Wl({
    opened: a,
    defaultOpened: i,
    onDropdownOpen: () => {
      u?.(), j ? tt.selectFirstOption() : tt.updateSelectedOptionIndex("active", { scrollIntoView: !0 });
    },
    onDropdownClose: () => {
      c?.(), setTimeout(tt.resetSelectedOption, 0);
    }
  }), Kt = (qe) => {
    wo(qe), tt.resetSelectedOption();
  }, { resolvedClassNames: ls, resolvedStyles: cs } = qr({
    props: t,
    styles: o,
    classNames: n
  });
  f.useEffect(() => {
    x && tt.selectFirstOption();
  }, [x, _t]), f.useEffect(() => {
    v === null && Kt(""), v != null && $t && (wn?.value !== $t.value || wn?.label !== $t.label) && Kt($t.label);
  }, [v, $t]), f.useEffect(() => {
    !bo && !xo && Kt(Me != null ? `${Me}` in ve ? ve[`${Me}`]?.label : $e.current[`${Me}`]?.label || "" : "");
  }, [ve, Me]), f.useEffect(() => {
    Me && `${Me}` in ve && ($e.current[`${Me}`] = ve[`${Me}`]);
  }, [ve, Me]);
  const Fa = /* @__PURE__ */ l.jsx(Ee.ClearButton, {
    ...K,
    onClear: () => {
      wt(null, null), Kt(""), se?.();
    }
  }), us = J && Me != null && !M && !P;
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsxs(Ee, {
    store: tt,
    __staticSelector: "Select",
    classNames: ls,
    styles: cs,
    unstyled: r,
    readOnly: P,
    size: B,
    attributes: he,
    floatingHeight: F,
    keepMounted: Ce,
    onOptionSubmit: (qe) => {
      C?.(qe);
      const nt = X && `${ve[qe].value}` == `${Me}` ? null : ve[qe], xn = nt ? nt.value : null;
      xn !== Me && wt(xn, nt), !bo && Kt(xn != null && nt?.label || ""), tt.closeDropdown();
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
        __clearSection: Fa,
        __clearable: us,
        __clearSectionMode: U,
        rightSection: L,
        rightSectionPointerEvents: re || "none",
        ...be,
        size: B,
        __staticSelector: "Select",
        disabled: M,
        readOnly: P || !z,
        value: _t,
        onChange: (qe) => {
          if (hx(qe)) {
            if (!P) {
              const nt = _x(ve, qe.currentTarget.value);
              nt && `${nt.value}` != `${Me}` && (wt(nt.value, nt), !bo && Kt(nt.label));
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
          Kt(nt && nt.label || ""), m?.(qe);
        },
        onClick: (qe) => {
          z ? tt.openDropdown() : tt.toggleDropdown(), p?.(qe);
        },
        classNames: ls,
        styles: cs,
        unstyled: r,
        pointer: !z,
        error: ee,
        attributes: he
      })
    }), /* @__PURE__ */ l.jsx(mx, {
      data: je,
      hidden: P || M,
      filter: D,
      search: _t,
      limit: b,
      hiddenWhenEmpty: !N,
      withScrollArea: T,
      maxDropdownHeight: $,
      filterOptions: !!z && $t?.label !== _t,
      value: Me,
      checkIconPosition: V,
      withCheckIcon: A,
      withAlignedLabels: R,
      nothingFoundMessage: N,
      unstyled: r,
      labelId: be.label ? `${bt}-label` : void 0,
      "aria-label": be.label ? void 0 : be["aria-label"],
      renderOption: me,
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
_o.classes = {
  ...kt.classes,
  ...Ee.classes
};
_o.displayName = "@mantine/core/Select";
const [A0, I0] = sn("Table component was not found in the tree");
var Jr = {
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
function L0(e, t) {
  if (!t) return;
  const n = {};
  return t.columnBorder && e.withColumnBorders && (n["data-with-column-border"] = !0), t.rowBorder && e.withRowBorders && (n["data-with-row-border"] = !0), t.striped && e.striped && (n["data-striped"] = e.striped), t.highlightOnHover && e.highlightOnHover && (n["data-hover"] = !0), t.captionSide && e.captionSide && (n["data-side"] = e.captionSide), t.stickyHeader && e.stickyHeader && (n["data-sticky"] = !0), n;
}
function go(e, t) {
  const n = `Table${e.charAt(0).toUpperCase()}${e.slice(1)}`, o = ce((r) => {
    const s = ne(n, {}, r), { classNames: a, className: i, style: c, styles: u, ...d } = s, m = I0();
    return /* @__PURE__ */ l.jsx(oe, {
      component: e,
      ...L0(m, t),
      ...m.getStyles(e, {
        className: i,
        classNames: a,
        style: c,
        styles: u,
        props: s
      }),
      ...d
    });
  });
  return o.displayName = `@mantine/core/${n}`, o.classes = Jr, o;
}
const zi = go("th", { columnBorder: !0 }), wm = go("td", { columnBorder: !0 }), Es = go("tr", {
  rowBorder: !0,
  striped: !0,
  highlightOnHover: !0
}), xm = go("thead", { stickyHeader: !0 }), Sm = go("tbody"), Cm = go("tfoot"), jm = go("caption", { captionSide: !0 }), D0 = { type: "scrollarea" }, km = Oe((e, { minWidth: t, maxHeight: n, type: o }) => ({ scrollContainer: {
  "--table-min-width": Ie(t),
  "--table-max-height": Ie(n),
  "--table-overflow": o === "native" ? "auto" : void 0
} })), Na = ce((e) => {
  const t = ne("TableScrollContainer", D0, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, children: c, minWidth: u, maxHeight: d, type: m, scrollAreaProps: p, attributes: g, ...h } = t, v = Te({
    name: "TableScrollContainer",
    classes: Jr,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: g,
    vars: i,
    varsResolver: km,
    rootSelector: "scrollContainer"
  });
  return /* @__PURE__ */ l.jsx(oe, {
    component: m === "scrollarea" ? Wn : "div",
    ...m === "scrollarea" ? d ? {
      offsetScrollbars: "xy",
      ...p
    } : {
      offsetScrollbars: "x",
      ...p
    } : {},
    ...v("scrollContainer"),
    ...h,
    children: /* @__PURE__ */ l.jsx("div", {
      ...v("scrollContainerInner"),
      children: c
    })
  });
});
Na.classes = Jr;
Na.varsResolver = km;
Na.displayName = "@mantine/core/TableScrollContainer";
function oc({ data: e }) {
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    e.caption && /* @__PURE__ */ l.jsx(jm, { children: e.caption }),
    e.head && /* @__PURE__ */ l.jsx(xm, { children: /* @__PURE__ */ l.jsx(Es, { children: e.head.map((t, n) => /* @__PURE__ */ l.jsx(zi, { children: t }, n)) }) }),
    e.body && /* @__PURE__ */ l.jsx(Sm, { children: e.body.map((t, n) => /* @__PURE__ */ l.jsx(Es, { children: t.map((o, r) => /* @__PURE__ */ l.jsx(wm, { children: o }, r)) }, n)) }),
    e.foot && /* @__PURE__ */ l.jsx(Cm, { children: /* @__PURE__ */ l.jsx(Es, { children: e.foot.map((t, n) => /* @__PURE__ */ l.jsx(zi, { children: t }, n)) }) })
  ] });
}
oc.displayName = "@mantine/core/TableDataRenderer";
const O0 = {
  withRowBorders: !0,
  verticalSpacing: 7
}, Em = Oe((e, { layout: t, captionSide: n, horizontalSpacing: o, verticalSpacing: r, borderColor: s, stripedColor: a, highlightOnHoverColor: i, striped: c, highlightOnHover: u, stickyHeaderOffset: d, stickyHeader: m }) => ({ table: {
  "--table-layout": t,
  "--table-caption-side": n,
  "--table-horizontal-spacing": Nr(o),
  "--table-vertical-spacing": Nr(r),
  "--table-border-color": s ? Je(s, e) : void 0,
  "--table-striped-color": c && a ? Je(a, e) : void 0,
  "--table-highlight-on-hover-color": u && i ? Je(i, e) : void 0,
  "--table-sticky-header-offset": m ? Ie(d) : void 0
} })), at = ce((e) => {
  const t = ne("Table", O0, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, horizontalSpacing: c, verticalSpacing: u, captionSide: d, stripedColor: m, highlightOnHoverColor: p, striped: g, highlightOnHover: h, withColumnBorders: v, withRowBorders: w, withTableBorder: x, borderColor: j, layout: C, data: k, children: P, stickyHeader: M, stickyHeaderOffset: D, mod: b, tabularNums: T, attributes: $, ...F } = t, B = Te({
    name: "Table",
    props: t,
    className: o,
    style: r,
    classes: Jr,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: $,
    rootSelector: "table",
    vars: i,
    varsResolver: Em,
    stable: !0
  }), z = g === !0 ? "odd" : g || void 0, L = d || "bottom", V = f.useMemo(() => ({
    getStyles: B,
    stickyHeader: M,
    striped: z,
    highlightOnHover: h,
    withColumnBorders: v,
    withRowBorders: w,
    captionSide: L
  }), [
    B,
    M,
    z,
    h,
    v,
    w,
    L
  ]);
  return /* @__PURE__ */ l.jsx(A0, {
    value: V,
    children: /* @__PURE__ */ l.jsx(oe, {
      component: "table",
      mod: [{
        withTableBorder: x,
        tabularNums: T
      }, b],
      ...B("table"),
      ...F,
      children: P || !!k && /* @__PURE__ */ l.jsx(oc, { data: k })
    })
  });
});
at.classes = Jr;
at.varsResolver = Em;
at.displayName = "@mantine/core/Table";
at.Td = wm;
at.Th = zi;
at.Tr = Es;
at.Thead = xm;
at.Tbody = Sm;
at.Tfoot = Cm;
at.Caption = jm;
at.ScrollContainer = Na;
at.DataRenderer = oc;
const [$0, rc] = sn("Tabs component was not found in the tree");
var Qr = {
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
const sc = ce((e) => {
  const t = ne("TabsList", null, e), { children: n, className: o, grow: r, justify: s, classNames: a, styles: i, style: c, mod: u, ...d } = t, m = rc();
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
    ...d,
    children: n
  });
});
sc.classes = Qr;
sc.displayName = "@mantine/core/TabsList";
const ac = ce((e) => {
  const t = ne("TabsPanel", null, e), { children: n, className: o, value: r, classNames: s, styles: a, style: i, mod: c, keepMounted: u, ...d } = t, m = cl(), p = rc();
  f.useEffect(() => (p.setMountedPanel(r, !0), () => {
    p.setMountedPanel(r, !1);
  }), [r]);
  const g = p.value === r, h = p.keepMounted || u, v = p.keepMountedMode !== "display-none", w = h && v && m !== "test" ? /* @__PURE__ */ l.jsx(f.Activity, {
    mode: g ? "visible" : "hidden",
    children: n
  }) : h || g ? n : null;
  return /* @__PURE__ */ l.jsx(oe, {
    ...p.getStyles("panel", {
      className: o,
      classNames: s,
      styles: a,
      style: [i, g ? void 0 : { display: "none" }],
      props: t
    }),
    mod: [{ orientation: p.orientation }, c],
    role: "tabpanel",
    id: p.getPanelId(r),
    "aria-labelledby": p.getTabId(r),
    ...d,
    children: w
  });
});
ac.classes = Qr;
ac.displayName = "@mantine/core/TabsPanel";
const ic = ce((e) => {
  const t = ne("TabsTab", null, e), { className: n, children: o, rightSection: r, leftSection: s, value: a, onClick: i, onKeyDown: c, disabled: u, color: d, style: m, classNames: p, styles: g, vars: h, mod: v, tabIndex: w, ...x } = t, j = nr(), { dir: C } = ho(), k = rc(), P = a === k.value, M = (b) => {
    k.onChange(k.allowTabDeactivation && a === k.value ? null : a), i?.(b);
  }, D = {
    classNames: p,
    styles: g,
    props: t
  };
  return /* @__PURE__ */ l.jsxs(ao, {
    ...k.getStyles("tab", {
      className: n,
      style: m,
      variant: k.variant,
      ...D
    }),
    disabled: u,
    unstyled: k.unstyled,
    variant: k.variant,
    mod: [{
      active: P,
      disabled: u,
      orientation: k.orientation,
      inverted: k.inverted,
      placement: k.orientation === "vertical" && k.placement
    }, v],
    role: "tab",
    id: k.getTabId(a),
    "aria-selected": P,
    tabIndex: w !== void 0 ? w : P || k.value === null ? 0 : -1,
    "aria-controls": k.mountedPanels.current.has(a) ? k.getPanelId(a) : void 0,
    onClick: M,
    __vars: { "--tabs-color": d ? Je(d, j) : void 0 },
    onKeyDown: Xd({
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
ic.classes = Qr;
ic.displayName = "@mantine/core/TabsTab";
const Wu = "Tabs.Tab or Tabs.Panel component was rendered with invalid value or without value", _0 = {
  keepMounted: !0,
  keepMountedMode: "activity",
  orientation: "horizontal",
  loop: !0,
  activateTabWithKeyboard: !0,
  variant: "default",
  placement: "left"
}, Rm = Oe((e, { radius: t, color: n, autoContrast: o }) => ({ root: {
  "--tabs-radius": ht(t),
  "--tabs-color": Je(n, e),
  "--tabs-text-color": Kr(o, e) ? or({
    color: n,
    theme: e,
    autoContrast: o
  }) : void 0
} })), vt = ce((e) => {
  const t = ne("Tabs", _0, e), { defaultValue: n, value: o, onChange: r, orientation: s, children: a, loop: i, id: c, activateTabWithKeyboard: u, allowTabDeactivation: d, variant: m, color: p, radius: g, inverted: h, placement: v, keepMounted: w, keepMountedMode: x, classNames: j, styles: C, unstyled: k, className: P, style: M, vars: D, autoContrast: b, mod: T, attributes: $, ...F } = t, B = jt(c), z = f.useRef(/* @__PURE__ */ new Set()), L = kv(), V = f.useCallback((O, I) => {
    const _ = z.current;
    I && !_.has(O) ? (_.add(O), L()) : !I && _.has(O) && (_.delete(O), L());
  }, []), [A, R] = Qe({
    value: o,
    defaultValue: n,
    finalValue: null,
    onChange: r
  }), N = Te({
    name: "Tabs",
    props: t,
    classes: Qr,
    className: P,
    style: M,
    classNames: j,
    styles: C,
    unstyled: k,
    attributes: $,
    vars: D,
    varsResolver: Rm
  });
  return /* @__PURE__ */ l.jsx($0, {
    value: {
      placement: v,
      value: A,
      orientation: s,
      id: B,
      loop: i,
      activateTabWithKeyboard: u,
      getTabId: Ms(`${B}-tab`, Wu),
      getPanelId: Ms(`${B}-panel`, Wu),
      onChange: R,
      allowTabDeactivation: d,
      variant: m,
      color: p,
      radius: g,
      inverted: h,
      keepMounted: w,
      keepMountedMode: x,
      unstyled: k,
      getStyles: N,
      mountedPanels: z,
      setMountedPanel: V
    },
    children: /* @__PURE__ */ l.jsx(oe, {
      id: B,
      variant: m,
      mod: [{
        orientation: s,
        inverted: s === "horizontal" && h,
        placement: s === "vertical" && v
      }, T],
      ...N("root"),
      ...F,
      children: a
    })
  });
});
vt.classes = Qr;
vt.varsResolver = Rm;
vt.displayName = "@mantine/core/Tabs";
vt.Tab = ic;
vt.Panel = ac;
vt.List = sc;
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
function Lr(e, t) {
  for (const n of t) {
    if (n.value === e) return n;
    if (Array.isArray(n.children)) {
      const o = Lr(e, n.children);
      if (o) return o;
    }
  }
  return null;
}
function Fs(e, t, n = []) {
  const o = Lr(e, t);
  return o ? !Array.isArray(o.children) || o.children.length === 0 ? [o.value] : (o.children.forEach((r) => {
    Array.isArray(r.children) && r.children.length > 0 ? Fs(r.value, t, n) : n.push(r.value);
  }), n) : n;
}
function Pm(e) {
  return e.reduce((t, n) => (Array.isArray(n.children) && n.children.length > 0 ? t.push(...Pm(n.children)) : t.push(n.value), t), []);
}
function Ta(e, t, n = []) {
  const o = [];
  for (const r of e) if (Array.isArray(r.children) && r.children.length > 0) {
    const s = Ta(r.children, t, n);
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
function z0(e, t, n) {
  return n.length === 0 ? !1 : n.includes(e) ? !0 : Ta(t, n).result.some((o) => o.value === e && o.checked);
}
const F0 = rf(z0);
function B0(e, t, n) {
  return n.length === 0 ? !1 : Ta(t, n).result.some((o) => o.value === e && o.indeterminate);
}
const V0 = rf(B0);
function Nm(e, t, n, o = {}) {
  return t.forEach((r) => {
    o[r.value] = r.value in e ? e[r.value] : r.value === n, Array.isArray(r.children) && Nm(e, r.children, n, o);
  }), o;
}
function H0(e, t, n) {
  if (n) return e;
  const o = [];
  return e.forEach((r) => o.push(...Fs(r, t))), Array.from(new Set(o));
}
function Tm(e) {
  const t = [];
  for (const n of e)
    t.push(n.value), Array.isArray(n.children) && n.children.length > 0 && t.push(...Tm(n.children));
  return t;
}
function Mm({ initialSelectedState: e = [], expandedState: t, initialCheckedState: n = [], checkedState: o, initialExpandedState: r = {}, selectedState: s, multiple: a = !1, onNodeCollapse: i, onNodeExpand: c, onCheckedStateChange: u, onSelectedStateChange: d, onExpandedStateChange: m, onLoadChildren: p, checkStrictly: g = !1 } = {}) {
  const [h, v] = f.useState([]), [w, x] = Qe({
    value: t,
    defaultValue: r,
    finalValue: {},
    onChange: m
  }), [j, C] = Qe({
    value: s,
    defaultValue: e,
    finalValue: [],
    onChange: d
  }), [k, P] = Qe({
    value: o,
    defaultValue: n,
    finalValue: [],
    onChange: u
  }), [M, D] = f.useState(null), b = f.useRef(/* @__PURE__ */ new Set()), T = f.useRef(/* @__PURE__ */ new Set()), [$, F] = f.useState([]), [B, z] = f.useState({}), L = f.useCallback((Y) => {
    x(Nm(w, Y, j)), P(H0(k, Y, g)), v(Y);
  }, [
    j,
    k,
    w,
    g
  ]), V = f.useCallback(async (Y) => {
    if (p && !(b.current.has(Y) || T.current.has(Y))) {
      b.current.add(Y), F(Array.from(b.current)), z((q) => {
        if (!(Y in q)) return q;
        const G = { ...q };
        return delete G[Y], G;
      });
      try {
        await p(Y), T.current.add(Y);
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
  }, [p]), A = f.useCallback((Y) => {
    if (!p) return;
    const q = Lr(Y, h);
    q && q.hasChildren && !Array.isArray(q.children) && V(Y);
  }, [
    p,
    h,
    V
  ]), R = f.useCallback((Y) => {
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
      k.includes(Y) || P([...k, Y]);
    else {
      const q = Fs(Y, h);
      P(Array.from(/* @__PURE__ */ new Set([...k, ...q])));
    }
  }, [
    h,
    k,
    g
  ]), Q = f.useCallback((Y) => {
    if (g) P(k.filter((q) => q !== Y));
    else {
      const q = Fs(Y, h);
      P(k.filter((G) => !q.includes(G)));
    }
  }, [
    h,
    k,
    g
  ]), J = f.useCallback(() => {
    P(g ? Tm(h) : Pm(h));
  }, [h, g]), U = f.useCallback(() => {
    P([]);
  }, []), K = f.useCallback(() => g ? k.map((Y) => {
    const q = Lr(Y, h);
    return {
      checked: !0,
      indeterminate: !1,
      value: Y,
      hasChildren: q ? Array.isArray(q.children) && q.children.length > 0 || !!q.hasChildren : !1
    };
  }) : Ta(h, k).result, [
    g,
    k,
    h
  ]), ae = f.useCallback((Y) => g ? k.includes(Y) : F0(Y, h, k), [
    g,
    k,
    h
  ]), me = f.useCallback((Y) => g ? !1 : V0(Y, h, k), [
    g,
    k,
    h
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
    toggleExpanded: R,
    collapse: N,
    expand: O,
    expandAllNodes: I,
    collapseAllNodes: _,
    setExpandedState: x,
    checkNode: re,
    uncheckNode: Q,
    checkAllNodes: J,
    uncheckAllNodes: U,
    setCheckedState: P,
    toggleSelected: H,
    select: W,
    deselect: X,
    clearSelected: ee,
    setSelectedState: C,
    getCheckedNodes: K,
    isNodeChecked: ae,
    isNodeIndeterminate: me,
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
    R,
    N,
    O,
    I,
    _,
    x,
    re,
    Q,
    J,
    U,
    P,
    H,
    W,
    X,
    ee,
    C,
    K,
    ae,
    me,
    se,
    xe,
    V,
    le
  ]);
}
function W0(e, t, n) {
  const o = Lr(t, e);
  if (!o || !o.children) return !1;
  function r(s) {
    for (const a of s)
      if (a.value === n || a.children && r(a.children)) return !0;
    return !1;
  }
  return r(o.children);
}
function U0(e, t, n, o) {
  const r = t.getBoundingClientRect(), s = e.clientY - r.top, a = r.height;
  return n ? o ? s < a * 0.5 ? "before" : "inside" : s < a * 0.25 ? "before" : s > a * 0.75 ? "after" : "inside" : s < a * 0.5 ? "before" : "after";
}
const q0 = {
  elementProps: {},
  dragHandleProps: void 0
};
function K0({ nodeValue: e, hasChildren: t, isExpanded: n, data: o, onDragDrop: r, dragStateRef: s, allowDrop: a, withDragHandle: i }) {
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
        if (!w || w === e || W0(o, w, e)) return;
        const x = v.currentTarget, j = U0(v, x, t, n);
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
  } : q0;
}
function Uu(e, t, n) {
  if (!e || !t) return [];
  const o = n.indexOf(e), r = n.indexOf(t), s = Math.min(o, r), a = Math.max(o, r);
  return n.slice(s, a + 1);
}
function Y0(e, t) {
  for (let n = e; n && n !== t; ) {
    if (n.style.display === "none") return !1;
    n = n.parentElement;
  }
  return !0;
}
function lc({ node: e, getStyles: t, rootIndex: n, controller: o, expandOnClick: r, selectOnClick: s, isSubtree: a, level: i = 1, renderNode: c, flatValues: u, allowRangeSelection: d, expandOnSpace: m, checkOnSpace: p, keepMounted: g, onDragDrop: h, allowDrop: v, withDragHandle: w, dragStateRef: x, data: j }) {
  const C = f.useRef(null), k = Array.isArray(e.children) && e.children.length > 0, P = !!e.hasChildren && !k, M = k || P, D = o.isNodeLoading(e.value), b = o.getNodeLoadError(e.value), T = o.expandedState[e.value] || !1, $ = (e.children || []).map((N) => /* @__PURE__ */ l.jsx(lc, {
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
    expandOnSpace: m,
    checkOnSpace: p,
    keepMounted: g,
    onDragDrop: h,
    allowDrop: v,
    withDragHandle: w,
    dragStateRef: x,
    data: j
  }, N.value)), { elementProps: F, dragHandleProps: B } = K0({
    nodeValue: e.value,
    hasChildren: M,
    isExpanded: T,
    data: j,
    onDragDrop: h,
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
        const O = Tr(N.currentTarget, "[role=treeitem]");
        O?.setAttribute("data-focus-ring", "true"), O?.focus();
      }
    }
    if (N.nativeEvent.code === "ArrowDown" || N.nativeEvent.code === "ArrowUp") {
      const O = Tr(N.currentTarget, "[data-tree-root]");
      if (!O) return;
      N.stopPropagation(), N.preventDefault();
      const I = Array.from(O.querySelectorAll("[role=treeitem]")).filter((X) => Y0(X, O)), _ = I.indexOf(N.currentTarget);
      if (_ === -1) return;
      const H = N.nativeEvent.code === "ArrowDown" ? _ + 1 : _ - 1, W = I[H];
      if (W?.setAttribute("data-focus-ring", "true"), W?.focus(), N.shiftKey) {
        const X = I[H];
        X && o.setSelectedState(Uu(o.anchorNode, X.dataset.value, u));
      }
    }
    N.nativeEvent.code === "Space" && (m && (N.stopPropagation(), N.preventDefault(), o.toggleExpanded(e.value)), p && (N.stopPropagation(), N.preventDefault(), o.isNodeChecked(e.value) ? o.uncheckNode(e.value) : o.checkNode(e.value)));
  }, L = (N) => {
    N.stopPropagation(), d && N.shiftKey && o.anchorNode ? (o.setSelectedState(Uu(o.anchorNode, e.value, u)), C.current?.focus()) : (r && o.toggleExpanded(e.value), s && o.select(e.value), C.current?.focus());
  }, V = o.selectedState.includes(e.value), A = {
    ...t("label"),
    onClick: L,
    "data-selected": V || void 0,
    "data-value": e.value,
    ...F
  }, R = T && D && $.length === 0;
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
      R && /* @__PURE__ */ l.jsx(oe, {
        component: "ul",
        role: "group",
        ...t("subtree"),
        "data-level": i,
        children: /* @__PURE__ */ l.jsx("li", {
          ...t("node", { style: { "--label-offset": `calc(var(--level-offset) * ${i})` } }),
          children: /* @__PURE__ */ l.jsx("div", {
            ...t("label"),
            children: /* @__PURE__ */ l.jsx(lv, {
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
lc.displayName = "@mantine/core/TreeNode";
var Am = {
  root: "m_f698e191",
  subtree: "m_75f3ecf",
  node: "m_f6970eb1",
  label: "m_dc283425",
  flatLine: "m_c03b303c",
  flatLineClosing: "m_bf7448d9"
};
function Im(e) {
  return e.reduce((t, n) => (t.push(n.value), n.children && t.push(...Im(n.children)), t), []);
}
const X0 = {
  expandOnClick: !0,
  allowRangeSelection: !0,
  expandOnSpace: !0
}, Lm = Oe((e, { levelOffset: t }) => ({ root: { "--level-offset": Nr(t) } })), Ma = ce((e) => {
  const t = ne("Tree", X0, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, data: c, expandOnClick: u, tree: d, renderNode: m, selectOnClick: p, clearSelectionOnOutsideClick: g, allowRangeSelection: h, expandOnSpace: v, levelOffset: w, checkOnSpace: x, keepMounted: j, onDragDrop: C, allowDrop: k, withDragHandle: P, withLines: M, attributes: D, ref: b, ...T } = t, $ = Mm(), F = d || $, B = f.useRef({
    draggedValue: null,
    currentDropTarget: null
  }), z = Te({
    name: "Tree",
    classes: Am,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: D,
    vars: i,
    varsResolver: Lm
  }), L = Gd(() => g && F.clearSelected()), V = ze(b, L), A = f.useMemo(() => Im(c), [c]);
  f.useEffect(() => {
    F.initialize(c);
  }, [c]);
  const R = c.map((N, O) => /* @__PURE__ */ l.jsx(lc, {
    node: N,
    getStyles: z,
    rootIndex: O,
    expandOnClick: u,
    selectOnClick: p,
    controller: F,
    renderNode: m,
    flatValues: A,
    allowRangeSelection: h,
    expandOnSpace: v,
    checkOnSpace: x,
    keepMounted: j,
    onDragDrop: C,
    allowDrop: k,
    withDragHandle: P,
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
    children: R
  });
});
Ma.displayName = "@mantine/core/Tree";
Ma.classes = Am;
Ma.varsResolver = Lm;
function qu(e) {
  return !e.includes("'") && !/[\r\n]/.test(e) ? `'${e}'` : JSON.stringify(e);
}
function G0(e) {
  const t = ["mcp", "--workspace", e.workspace], n = JSON.stringify(
    { mcpServers: { assemblash: { command: e.executable, args: t } } },
    null,
    2
  ), o = [
    "[mcp_servers.assemblash]",
    `command = ${qu(e.executable)}`,
    `args = [${t.map(qu).join(", ")}]`
  ].join(`
`);
  return [
    { id: "json", title: y("agents.jsonTitle"), hint: y("agents.jsonHint"), text: n },
    { id: "codex", title: y("agents.codexTitle"), hint: y("agents.codexHint"), text: o },
    { id: "url", title: y("agents.urlTitle"), hint: y("agents.urlHint"), text: e.mcpUrl }
  ];
}
async function Z0(e) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(e);
    return;
  }
  const t = document.createElement("textarea");
  t.value = e, t.setAttribute("readonly", ""), t.style.position = "fixed", t.style.opacity = "0", document.body.append(t), t.select();
  const n = document.execCommand("copy");
  if (t.remove(), !n) throw new Error(y("agents.copyRefused"));
}
const Ku = "assemblash-agent-hint-v1";
function J0({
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
  const i = n === null ? [] : G0(n);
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
        /* @__PURE__ */ l.jsx(eo, { align: "center", justify: "between", gap: "3", mb: "md", children: /* @__PURE__ */ l.jsxs("div", { children: [
          /* @__PURE__ */ l.jsx(ie, { component: "p", size: "xs", fw: 600, mb: 4, style: { letterSpacing: "0.08em" }, children: y("agents.protocol") }),
          /* @__PURE__ */ l.jsx(qc, { order: 2, size: "h2", m: 0, children: y("agents.dialogTitle") })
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
          /* @__PURE__ */ l.jsxs(eo, { align: "center", justify: "between", gap: "md", my: "sm", children: [
            /* @__PURE__ */ l.jsx(qc, { order: 3, size: "h4", m: 0, children: c.title }),
            /* @__PURE__ */ l.jsxs(
              de,
              {
                size: "xs",
                variant: "light",
                className: "agent-copy",
                onClick: () => {
                  Z0(c.text).then(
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
        /* @__PURE__ */ l.jsx(eo, { justify: "flex-end", gap: "md", mt: "lg", children: /* @__PURE__ */ l.jsx(de, { id: "agents-done", onClick: () => s(!1), children: y("common.done") }) })
      ]
    }
  );
}
function Q0(e) {
  const t = document.createElement("div");
  t.dataset.island = "agents", document.body.append(t);
  const n = { current: null };
  We("agents", t, /* @__PURE__ */ l.jsx(J0, { host: e, controller: n }));
  async function o() {
    try {
      const s = await Hh();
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
      s = window.localStorage.getItem(Ku) !== null, window.localStorage.setItem(Ku, "shown");
    } catch {
    }
    s || o();
  }
  return { open: o, offerOnFirstRun: r };
}
const Dm = [
  { id: "png", label: "PNG", detail: "export.pngDetail", icon: "ph-image" },
  { id: "svg", label: "SVG", detail: "export.svgDetail", icon: "ph-file-svg" },
  { id: "pdf", label: "PDF", detail: "export.pdfDetail", icon: "ph-file-pdf" },
  { id: "jpeg", label: "JPEG", detail: "export.jpegDetail", icon: "ph-file-jpg" },
  { id: "webp", label: "WebP", detail: "export.webpDetail", icon: "ph-file-image" }
];
function eS(e) {
  return e === "jpeg" ? "jpg" : e;
}
const ii = 90;
function Om(e) {
  const t = e.canvas.bleed;
  return t ? [t.top, t.right, t.bottom, t.left].some((n) => typeof n == "number" && n > 0) : !1;
}
function tS(e, t) {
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
      return e.pageSet && (n.pages = e.pageSet), e.print && Om(t) && (n.print = !0), n;
    }
  }
}
function nS(e, t, n, o) {
  if (e === "svg")
    return {
      url: Wh(t, Le(n)),
      filename: `${o}.svg`
    };
  const r = eS(e);
  return { url: Si(t, o, r), filename: `${o}.${r}` };
}
const li = [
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
function gr(e, t) {
  const n = e.canvas.width, o = e.canvas.height, r = t.longEdge === null ? 1 : t.longEdge / Math.max(n, o);
  return {
    width: Math.max(1, Math.round(n * r)),
    height: Math.max(1, Math.round(o * r)),
    scale: r
  };
}
const oS = {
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
function Yu(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function Kn(e, t = "?") {
  return typeof e == "string" && e.length > 0 ? e : t;
}
function $m(e) {
  const t = oS[e.code];
  if (t) return y(t);
  const n = Yu(e.details);
  switch (e.code) {
    case "pageSetNotFound":
      return y("refusals.pageSetNotFound", { set: Kn(n.name) });
    case "pageSetMalformed":
      return y("refusals.pageSetMalformed", { set: Kn(n.set) });
    case "pageSetMemberMissing": {
      const r = (Array.isArray(n.missing) ? n.missing : []).map((s) => Kn(Yu(s).name)).join(", ");
      return y("refusals.pageSetMemberMissing", { set: Kn(n.set), names: r || "?" });
    }
    case "pageSetLoop": {
      const o = Array.isArray(n.chain) ? n.chain.map((r) => Kn(r)) : [];
      return y("refusals.pageSetLoop", { set: o[0] ?? "?", chain: o.join(" → ") || "?" });
    }
    case "pageSetDuplicatePage": {
      const o = (r) => typeof r == "number" ? String(r + 1) : "?";
      return y("refusals.pageSetDuplicatePage", {
        set: Kn(n.set),
        project: Kn(n.project),
        first: o(n.first),
        second: o(n.second)
      });
    }
    default:
      return null;
  }
}
function rS(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function Xu(e) {
  return e.trim().toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "assemblash-export";
}
function Gu(e) {
  return e < 1024 ? y("export.bytes", { count: ke(e) }) : e < 1024 * 1024 ? `${ke(Math.round(e / 102.4) / 10)} KB` : `${ke(Math.round(e / (1024 * 1024) * 10) / 10)} MB`;
}
function ci(e) {
  return Dm.find((t) => t.id === e)?.label ?? e.toUpperCase();
}
function sS(e) {
  return e instanceof yt ? $m(e) ?? `${e.message} (${e.code})` : y("errors.unexpected", { message: String(e) });
}
function aS({ host: e, controller: t }) {
  const [n, o] = f.useState("png"), [r, s] = f.useState("8k"), [a, i] = f.useState(ii), [c, u] = f.useState(!1), [d, m] = f.useState(!1), [p, g] = f.useState("assemblash-export"), [h, v] = f.useState(null), [w, x] = f.useState(null), [j, C] = f.useState(!1), [k, P] = f.useState(!1), [M, D] = f.useState(null);
  Fe();
  const b = f.useRef(null), T = e.document(), $ = e.pageSet(), F = n === "svg", B = T ? Om(T) : !1, z = n === "pdf" && d && $ !== null, L = li.find((_) => _.id === r) ?? li[0];
  function V() {
    b.current && URL.revokeObjectURL(b.current), b.current = null, D(null), x(null), v(null);
  }
  function A() {
    const _ = e.document();
    if (!_) return y("export.noProject");
    if (z && $) return y("export.pageSetSummary", { count: ke($.count), set: $.set });
    const H = F ? { width: _.canvas.width, height: _.canvas.height } : gr(_, L), W = `${ke(H.width)} × ${ke(H.height)}`;
    return n === "svg" ? `${W} ${y("export.svgSummary")}` : n === "png" ? `${W} ${y("export.pngSummary")}` : `${W} ${y("export.rasterSummary", { format: ci(n) })}`;
  }
  f.useEffect(() => {
    const _ = () => {
      const H = e.document(), W = e.project();
      if (!H || !W) {
        e.say(y("export.projectRequired"), "error");
        return;
      }
      V(), g(Xu(H.name ?? W)), o("png"), s("8k"), i(ii), u(!1), m(!1), P(!0);
    };
    return t.current = _, window.addEventListener("assemblash:export-open", _), () => {
      window.removeEventListener("assemblash:export-open", _), t.current = null, b.current && URL.revokeObjectURL(b.current);
    };
  }, [t, e]);
  function R(_) {
    _ !== n && (V(), o(_), _ === "pdf" && s("original"));
  }
  async function N(_) {
    if (_.preventDefault(), !_.currentTarget.reportValidity()) return;
    const H = e.project(), W = e.document();
    if (!H || !W) return;
    const X = n, ee = X === "svg" ? { width: W.canvas.width, height: W.canvas.height, scale: 1 } : gr(W, L), re = Xu(p);
    g(re);
    const Q = nS(X, H, W, re), J = tS({
      format: X,
      quality: a,
      print: c,
      pageSet: z && $ ? $.set : null
    }, W), U = ci(X);
    await e.guard(y("export.openButton"), async () => {
      V(), C(!0);
      try {
        const K = X === "svg" ? { width: ee.width, height: ee.height, bytes: 0, pages: void 0 } : await Uh(H, re, ee.scale, J), ae = await Ur(Q.url);
        b.current = URL.createObjectURL(ae), D({ url: b.current, filename: Q.filename });
        const me = X === "svg" ? ae.size : K.bytes;
        K.pages !== void 0 ? (x(y("export.readyPages", { format: U, pages: ke(K.pages), size: Gu(me) })), e.say(y("export.exportedPages", { pages: ke(K.pages), format: U }))) : (x(`${ke(K.width)} × ${ke(K.height)} ${y("export.ready", { format: U, size: Gu(me) })}`), e.say(y("export.exported", { width: ke(K.width), height: ke(K.height), format: U })));
      } catch (K) {
        throw v({ code: K instanceof yt ? K.code : "unexpected", text: sS(K) }), K;
      } finally {
        C(!1);
      }
    });
  }
  const O = j ? z && $ ? y("export.pageSetSummary", { count: ke($.count), set: $.set }) : y("export.renderingSize", {
    width: ke(F || !T ? T?.canvas.width ?? 0 : gr(T, L).width),
    height: ke(F || !T ? T?.canvas.height ?? 0 : gr(T, L).height)
  }) : w ?? (h ? "" : A()), I = () => {
    P(!1), V();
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
      /* @__PURE__ */ l.jsx(Ys, { id: "export-formats", role: "radiogroup", "aria-label": y("export.format"), cols: { base: 2, xs: 3 }, spacing: "xs", children: Dm.map((_) => /* @__PURE__ */ l.jsx(Jn, { component: "button", type: "button", "data-format": _.id, role: "radio", "aria-checked": n === _.id, withBorder: !0, p: "sm", bg: n === _.id ? "red.0" : void 0, style: { cursor: "pointer", textAlign: "left" }, onClick: () => R(_.id), children: /* @__PURE__ */ l.jsxs(we, { gap: 4, children: [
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
        return /* @__PURE__ */ l.jsx(Jn, { component: "button", type: "button", "data-pages": _, role: "radio", "aria-checked": W, withBorder: !0, p: "sm", bg: W ? "red.0" : void 0, style: { cursor: "pointer", textAlign: "left" }, onClick: () => {
          V(), m(_ === "set");
        }, children: /* @__PURE__ */ l.jsxs(Pe, { gap: "xs", children: [
          /* @__PURE__ */ l.jsx("i", { className: `ph ${_ === "set" ? "ph-files" : "ph-file"}`, "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsx("b", { children: H })
        ] }) }, _);
      }) })
    ] }) : null,
    /* @__PURE__ */ l.jsxs(we, { id: "export-resolution-row", "aria-disabled": F, gap: "xs", children: [
      /* @__PURE__ */ l.jsx(ie, { fw: 600, children: y("export.resolution") }),
      /* @__PURE__ */ l.jsx(Pe, { id: "export-options", role: "radiogroup", "aria-label": y("export.resolution"), "aria-disabled": F, grow: !0, children: li.map((_) => {
        const H = T ? gr(T, _) : null;
        return /* @__PURE__ */ l.jsx(Jn, { component: "button", type: "button", "data-resolution": _.id, disabled: F, role: "radio", "aria-checked": r === _.id && !F, withBorder: !0, p: "sm", bg: r === _.id && !F ? "red.0" : void 0, style: { cursor: F ? "not-allowed" : "pointer", textAlign: "left" }, onClick: () => {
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
    n === "jpeg" ? /* @__PURE__ */ l.jsx(Xo, { id: "export-quality", label: y("export.quality"), description: y("export.qualityHint"), value: a, min: 1, max: 100, step: 1, clampBehavior: "strict", allowDecimal: !1, required: !0, onChange: (_) => {
      V(), i(typeof _ == "number" ? _ : Number(_) || ii);
    } }) : null,
    n === "pdf" && B ? /* @__PURE__ */ l.jsx(on, { id: "export-print", label: y("export.print"), description: y("export.printHint"), checked: c, onChange: (_) => {
      V(), u(_.currentTarget.checked);
    } }) : null,
    /* @__PURE__ */ l.jsx(et, { id: "export-name", label: y("export.fileName"), value: p, onChange: (_) => g(_.currentTarget.value), pattern: "[A-Za-z0-9_-]+", maxLength: 60, required: !0 }),
    /* @__PURE__ */ l.jsx(ie, { id: "export-summary", "aria-live": "polite", fw: 500, children: O }),
    h ? /* @__PURE__ */ l.jsx(ie, { id: "export-error", role: "alert", c: "red", fw: 500, "data-error-code": h.code, children: h.text }) : null,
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
        j ? y("export.rendering") : y("export.confirm", { format: ci(n) })
      ] })
    ] })
  ] }) }) }) });
}
function iS(e) {
  const t = rS("export-dialog-mount"), n = { current: null };
  return We("export", t, /* @__PURE__ */ l.jsx(aS, { host: e, controller: n })), { open: () => {
    n.current ? n.current() : queueMicrotask(() => n.current?.());
  } };
}
function Zu(e, t, n) {
  const o = n * Math.PI / 180, r = Math.sin(o), s = Math.cos(o);
  return { x: e * s - t * r, y: e * r + t * s };
}
function Bs(e) {
  const t = e.rotation * Math.PI / 180, n = Math.abs(Math.sin(t)), o = Math.abs(Math.cos(t)), r = e.width * o + e.height * n, s = e.width * n + e.height * o, a = e.x + e.width / 2, i = e.y + e.height / 2;
  return {
    x: a - r / 2,
    y: i - s / 2,
    width: r,
    height: s
  };
}
function cc(e) {
  if (e.length === 0) return { x: 0, y: 0, width: 0, height: 0 };
  const t = e.map(Bs), n = Math.min(...t.map((a) => a.x)), o = Math.min(...t.map((a) => a.y)), r = Math.max(...t.map((a) => a.x + a.width)), s = Math.max(...t.map((a) => a.y + a.height));
  return { x: n, y: o, width: r - n, height: s - o };
}
function _m(e, t) {
  const n = e.width ?? 0, o = e.height ?? 0;
  if (!(n > 0) || !(o > 0)) return { width: 300, height: 200 };
  const r = Math.min(t.width / n, t.height / o, 1);
  return {
    width: Math.max(1, Math.round(n * r)),
    height: Math.max(1, Math.round(o * r))
  };
}
function zm(e, t, n, o = !1) {
  const r = n.width / (o ? t.width : Math.max(1, t.width)), s = n.height / (o ? t.height : Math.max(1, t.height)), a = n.x + (e.x + e.width / 2 - t.x) * r, i = n.y + (e.y + e.height / 2 - t.y) * s, c = o ? e.width * r : Math.max(1, e.width * r), u = o ? e.height * s : Math.max(1, e.height * s);
  return {
    x: a - c / 2,
    y: i - u / 2,
    width: c,
    height: u
  };
}
function ui(e) {
  const t = new DataView(new ArrayBuffer(8));
  return t.setFloat64(0, e), t.setBigUint64(0, t.getBigUint64(0) + 1n), t.getFloat64(0);
}
function lS(e, t, n, o, r, s, a = [e]) {
  if (![e.x, e.y, e.width, e.height, t, o, r].every(Number.isFinite)) return null;
  const i = n.includes("e") ? 1 : n.includes("w") ? -1 : 0, c = n.includes("s") ? 1 : n.includes("n") ? -1 : 0, u = Zu(o, r, -t), d = i * u.x * (s.centre ? 2 : 1), m = c * u.y * (s.centre ? 2 : 1);
  if (d === 0 && m === 0) return { ...e };
  if (!(e.width > 0 && e.height > 0) || a.length === 0 || a.some((b) => !Number.isFinite(b.width) || !Number.isFinite(b.height) || b.width <= 0 || b.height <= 0)) return null;
  const p = 1 + d / e.width, g = 1 + m / e.height;
  if (![p, g].every(Number.isFinite)) return null;
  const h = Math.max(...a.map((b) => Math.min(1, b.width) / b.width)), v = Math.max(...a.map((b) => Math.min(1, b.height) / b.height));
  let w, x;
  if (s.ratio) {
    const b = i && c ? Math.abs(p - 1) >= Math.abs(g - 1) ? p : g : i ? p : g;
    w = x = Math.max(b, h, v);
  } else
    w = i ? Math.max(p, h) : 1, x = c ? Math.max(g, v) : 1;
  for (let b = 0; b < 4; b += 1) {
    const T = a.some((F) => F.width * w < Math.min(1, F.width)), $ = a.some((F) => F.height * x < Math.min(1, F.height));
    if (!T && !$) break;
    s.ratio ? w = x = ui(w) : (T && (w = ui(w)), $ && (x = ui(x)));
  }
  if (w === 1 && x === 1) return { ...e };
  const j = e.width * w, C = e.height * x, k = Zu(
    s.centre ? 0 : i * (j - e.width) / 2,
    s.centre ? 0 : c * (C - e.height) / 2,
    t
  ), P = {
    x: e.x + e.width / 2 + k.x - j / 2,
    y: e.y + e.height / 2 + k.y - C / 2,
    width: j,
    height: C
  };
  if (t === 0 && (P.x = s.centre || i === 0 ? e.x + (e.width - j) / 2 : i > 0 ? e.x : e.x + e.width - j, P.y = s.centre || c === 0 ? e.y + (e.height - C) / 2 : c > 0 ? e.y : e.y + e.height - C), !Object.values(P).every(Number.isFinite) || j <= 0 || C <= 0) return null;
  const M = P.width / e.width, D = P.height / e.height;
  return a.some((b) => {
    const T = b.width * M, $ = b.height * D;
    return !Number.isFinite(T) || !Number.isFinite($) || T < Math.min(1, b.width) || $ < Math.min(1, b.height);
  }) ? null : P;
}
function cS(e, t) {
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
function uS(e, t, n) {
  const o = (e.transform.rotation ?? 0) * Math.PI / 180, r = Math.cos(o), s = Math.sin(o), a = e.transform.flipHorizontal ? -1 : 1, i = e.transform.flipVertical ? -1 : 1, c = (n.width - t.width) / 2, u = (n.height - t.height) / 2, d = n.x - t.x, m = n.y - t.y;
  if (e.type === "text" || e.type === "group") {
    const k = r * a * c - s * i * u, P = s * a * c + r * i * u, M = e.type === "group" && (a < 0 || i < 0), D = [1, 0, 0, 1, d + (M ? 0 : c) - k, m + (M ? 0 : u) - P];
    return D.every(Number.isFinite) ? D : null;
  }
  const p = n.width / t.width, g = n.height / t.height, h = r * r * p + s * s * g, v = r * s * (p - g), w = s * s * p + r * r * g, x = t.x + t.width / 2, j = t.y + t.height / 2, C = [h, v, v, w, n.x + n.width / 2 - h * x - v * j, n.y + n.height / 2 - v * x - w * j];
  return C.every(Number.isFinite) ? C : null;
}
class Fm {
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
const dS = 0.1, fS = 8, pS = [0.125, 0.1768, 0.25, 0.3536, 0.5, 0.7071, 1], mS = 2048, hS = 4096, gS = 32;
function Fi(e) {
  return Number.isFinite(e) ? Math.min(fS, Math.max(dS, e)) : 1;
}
function vS(e, t, n = mS) {
  const o = Math.max(e.width, e.height), r = pS, s = Number.isFinite(t) && t > 0 ? Math.min(1, t) : 1;
  let a = r.find((i) => i >= s - 1e-9) ?? 1;
  if (Number.isFinite(o) && o > 0 && o * a > n) {
    const i = r.filter((c) => o * c <= n);
    a = i.length > 0 ? i[i.length - 1] : Math.max(1e-4, Math.floor(n / o * 1e4) / 1e4);
  }
  return a;
}
function yS(e, t) {
  return Number.isFinite(t) && t > e * 1.001;
}
function bS(e, t, n) {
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
function wS(e, t, n, o = 0, r = hS) {
  if (![e.width, e.height, t.x, t.y, t.width, t.height, n].every(Number.isFinite) || e.width <= 0 || e.height <= 0 || t.width <= 0 || t.height <= 0 || n <= 0) return null;
  let s = Math.fround(Math.min(n, gS));
  const a = Math.min(e.width, t.x + t.width) - Math.max(0, t.x), i = Math.min(e.height, t.y + t.height) - Math.max(0, t.y);
  if (a <= 0 || i <= 0) return null;
  const c = Math.max(a, i) * s;
  if (c > r - 2 && (s = Math.fround(s * ((r - 2) / c))), !(s > 0)) return null;
  const u = (v, w, x) => {
    const j = Math.floor(x * s + 1e-9);
    if (j < 1) return null;
    const C = Math.min(j, Math.max(0, Math.floor(v * s + 1e-9))), k = Math.min(j, Math.max(0, Math.ceil((v + w) * s - 1e-9)));
    if (k <= C) return null;
    const P = Math.max(0, Math.floor((r - (k - C)) / 2)), M = Math.max(0, Math.min(Math.round(o), P));
    return { from: Math.max(0, C - M), to: Math.min(j, k + M) };
  }, d = u(t.x, t.width, e.width), m = u(t.y, t.height, e.height);
  if (!d || !m) return null;
  const p = (v, w, x) => {
    const j = v / s;
    let C = (w - v) / s;
    for (let k = 0; k < 8 && j + C > x; k += 1) C *= 1 - 2 ** -52;
    return j + C > x && (C = Math.max(0, x - j) * (1 - 2 ** -40)), { start: j, length: C };
  }, g = p(d.from, d.to, e.width), h = p(m.from, m.to, e.height);
  return g.length <= 0 || h.length <= 0 ? null : {
    x: g.start,
    y: h.start,
    w: g.length,
    h: h.length,
    scale: s,
    pixels: {
      x: d.from,
      y: m.from,
      width: d.to - d.from,
      height: m.to - m.from
    }
  };
}
function xS(e, t, n, o = 0) {
  const r = Math.max(0, t.x), s = Math.max(0, t.y), a = Math.min(n.width, t.x + t.width), i = Math.min(n.height, t.y + t.height);
  return e.x <= r + o && e.y <= s + o && e.x + e.w >= a - o && e.y + e.h >= i - o;
}
function uc(e, t) {
  const n = e.width >= e.height, o = n ? e.width : e.height, r = Math.max(1, Math.round(o * t)), s = r / o;
  return {
    width: n ? r : e.width * s,
    height: n ? e.height * s : r,
    scale: s
  };
}
function Bm(e, t, n, o) {
  const r = Number.isFinite(o) && o > 0 ? o : 1, s = (u) => Math.floor(u * r + 1e-6) / r, a = (u, d, m, p) => {
    const g = Math.max(0, d - m - p), h = Math.max(0, g - Math.max(0, Math.min(n, g / 2))), v = u + m;
    return { before: Math.max(0, s(v + h) - v), after: s(h) };
  }, i = a(e.left, e.width, t.left, t.right), c = a(e.top, e.height, t.top, t.bottom);
  return { left: i.before, right: i.after, top: c.before, bottom: c.after };
}
function SS(e, t, n, o) {
  const r = (s, a, i, c, u) => {
    const d = s + c;
    return { min: Math.min(d, s + a - u - i), max: d };
  };
  return {
    left: r(e.left, e.width, t.width, n.left + o.left, n.right + o.right),
    top: r(e.top, e.height, t.height, n.top + o.top, n.bottom + o.bottom)
  };
}
function CS(e) {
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
function Ju(e, t) {
  return Math.abs(e.width - t.width) <= 1 && Math.abs(e.height - t.height) <= 1;
}
const kS = "Aa Bb 0123", Po = /* @__PURE__ */ new Map(), Bi = /* @__PURE__ */ new WeakMap(), Vi = /* @__PURE__ */ new WeakSet();
function ES(e) {
  let t = Po.get(e);
  if (!t && (t = Ur(e).catch((n) => {
    throw Po.delete(e), n;
  }), Po.set(e, t), Po.size > 64)) {
    const n = Po.keys().next().value;
    n && Po.delete(n);
  }
  return t;
}
function Hi(e) {
  for (const t of e.querySelectorAll("img[data-font-specimen]")) {
    const n = Bi.get(t);
    n && URL.revokeObjectURL(n), Bi.delete(t), Vi.add(t), t.removeAttribute("src");
  }
}
function RS(e, t, n) {
  const o = window.document.createElement("span");
  o.className = "font-specimen";
  const r = window.document.createElement("img");
  r.className = "font-specimen-image", r.dataset.fontSpecimen = "", r.alt = "", r.setAttribute("aria-hidden", "true");
  const s = window.document.createElement("span");
  s.className = "font-specimen-status", s.hidden = !0, o.append(r, s), e.append(o), ES(t).then((a) => {
    if (!r.isConnected || Vi.has(r)) return;
    const i = URL.createObjectURL(a);
    Bi.set(r, i), r.src = i, s.hidden = !0;
  }).catch(() => {
    !r.isConnected || Vi.has(r) || (s.textContent = y(n), s.hidden = !1);
  });
}
function PS(e) {
  return e.find((t) => t.weight === 400 && t.style === "normal") ?? e.find((t) => t.style === "normal") ?? e[0] ?? null;
}
function Vm(e, t, n = kS) {
  RS(e, Ci(t, n), "fonts.previewUnavailable");
}
function Hm(e, t) {
  return t.filter((n) => n.family === e).sort((n, o) => n.weight - o.weight);
}
let NS = 0;
function TS({ host: e, value: t, disabled: n, label: o, onCommit: r }) {
  const s = f.useMemo(() => ({ initialFamily: t, initialDisabled: n }), []);
  return f.useEffect(() => {
    s.setFamily?.(t), s.setDisabled?.(n);
  }, [s, t, n]), s.label = o, /* @__PURE__ */ l.jsx("span", { className: "font-selector", children: /* @__PURE__ */ l.jsx(Wm, { host: e, actions: s, onCommit: r }) });
}
let MS = 0;
function AS(e, t) {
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
  const a = f.useRef(null);
  return f.useLayoutEffect(() => {
    const i = a.current;
    if (i)
      return t && Vm(i, t), () => Hi(i);
  }, [t]), /* @__PURE__ */ l.jsx("li", { ref: a, id: r, "data-family": e, className: n ? "active" : void 0, "aria-selected": o, onMouseDown: s, children: /* @__PURE__ */ l.jsxs(Ee.Option, { value: e, active: n, selected: o, children: [
    /* @__PURE__ */ l.jsx("span", { className: "font-selector-family", children: e }),
    /* @__PURE__ */ l.jsx(ie, { component: "span", size: "xs", c: "dimmed", className: "font-selector-faces", children: t ? `${t.style === "italic" ? y("fonts.styleItalic") : y("fonts.styleNormal")} ${ke(t.weight)}` : y("fonts.facesUnknown") }),
    !t && /* @__PURE__ */ l.jsx("span", { className: "font-specimen-status", children: y("fonts.previewUnavailable") })
  ] }) });
}
function Wm({
  host: e,
  onCommit: t,
  actions: n
}) {
  Fe();
  const [o, r] = f.useState(n.initialFamily), [s, a] = f.useState(!1), [i, c] = f.useState(n.initialDisabled), [u, d] = f.useState(-1), m = f.useRef(null), p = f.useRef(""), g = f.useMemo(() => `font-selector-options-${++MS}`, []), h = Wl({
    loop: !0,
    onDropdownClose: () => d(-1)
  }), v = e.store(), w = o.trim().toLowerCase(), x = w ? v.families.filter((b) => b.toLowerCase().includes(w)) : v.families, j = f.useCallback(() => {
    h.closeDropdown(), d(-1);
  }, [h]), C = f.useCallback((b) => {
    p.current = b, r(b), a(!1), j(), m.current?.blur(), t(b);
  }, [j, t]), k = f.useCallback(() => {
    j();
    const b = m.current?.value.trim() ?? "";
    if (!b || b.toLowerCase() === p.current.toLowerCase()) return;
    const T = AS(b, e.store());
    if (!T) {
      a(!0);
      return;
    }
    p.current = T, r(T), a(!1), t(T);
  }, [j, e, t]), P = f.useCallback(() => {
    r(m.current?.value ?? ""), a(!1), d(-1), h.openDropdown();
  }, [h]), M = f.useCallback((b) => {
    m.current = b, b && (b.onfocus = () => Jt.flushSync(() => P()), b.onblur = k, b.oninput = () => {
      Jt.flushSync(() => {
        r(b.value), a(!1), d(-1), h.openDropdown();
      });
    }, b.onkeydown = (T) => Jt.flushSync(() => D(T)));
  }, [n, k, P, D]);
  n.setFamily = (b) => {
    p.current = b, r(b), a(!1);
  }, n.setDisabled = (b) => {
    c(b), b && j();
  };
  function D(b) {
    if (b.key === "ArrowDown" || b.key === "ArrowUp") {
      b.preventDefault(), h.dropdownOpened || h.openDropdown(), x.length && d((T) => {
        const $ = b.key === "ArrowDown" ? 1 : -1;
        return (T + $ + x.length) % x.length;
      });
      return;
    }
    if (b.key === "Enter" && h.dropdownOpened && u >= 0) {
      const T = x[u];
      T && (b.preventDefault(), C(T));
      return;
    }
    b.key === "Escape" && h.dropdownOpened && (b.preventDefault(), b.stopPropagation(), j());
  }
  return f.useLayoutEffect(() => {
    u < 0 || document.getElementById(`${g}-${u}`)?.scrollIntoView({ block: "nearest" });
  }, [u, g]), /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsxs(
      Ee,
      {
        store: h,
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
              "aria-expanded": h.dropdownOpened,
              "aria-controls": g,
              "aria-activedescendant": u >= 0 ? `${g}-${u}` : void 0,
              onChange: (b) => {
                r(b.currentTarget.value), a(!1), d(-1), h.openDropdown();
              }
            }
          ) }),
          /* @__PURE__ */ l.jsxs(
            Ee.Dropdown,
            {
              className: "font-selector-list",
              hidden: !h.dropdownOpened,
              "aria-labelledby": `${g}-heading`,
              children: [
                /* @__PURE__ */ l.jsx(ie, { component: "p", size: "xs", fw: 700, c: "dimmed", id: `${g}-heading`, className: "font-selector-heading", "data-i18n": "fonts.selectorHeading", children: y("fonts.selectorHeading") }),
                /* @__PURE__ */ l.jsxs(Ee.Options, { id: g, role: "listbox", children: [
                  x.map((b, T) => {
                    const $ = Hm(b, v.faces);
                    return /* @__PURE__ */ l.jsx(
                      IS,
                      {
                        id: `${g}-${T}`,
                        family: b,
                        face: PS($),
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
function LS(e, t) {
  const n = window.document.createElement("span");
  n.className = "font-selector";
  const o = {
    initialFamily: "",
    initialDisabled: !1
  }, r = We(
    `font-selector-${++NS}`,
    n,
    /* @__PURE__ */ l.jsx(Wm, { host: e, onCommit: t, actions: o })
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
const Qu = "Aa Bb 0123";
function vr(e) {
  if (e.length <= 1) return e[0] ?? "";
  const t = fl();
  return new Intl.ListFormat(t === "pseudo" ? "en" : t, {
    style: "long",
    type: "conjunction"
  }).format(e);
}
function ed(e) {
  const t = e / 1048576;
  return t >= 10 ? `${ke(Math.round(t))} MB` : `${ke(Math.max(0.1, Math.round(t * 10) / 10))} MB`;
}
const No = /* @__PURE__ */ new Map();
function DS(e) {
  let t = No.get(e);
  if (!t && (t = Ur(e).catch((n) => {
    throw No.delete(e), n;
  }), No.set(e, t), No.size > 64)) {
    const n = No.keys().next().value;
    n && No.delete(n);
  }
  return t;
}
function td({
  url: e,
  unavailable: t,
  generation: n
}) {
  const [o, r] = f.useState(""), [s, a] = f.useState(!1);
  return f.useEffect(() => {
    let i = !0, c = "";
    return r(""), a(!1), DS(e).then((u) => {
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
function OS({ host: e, controller: t }) {
  const [n, o] = f.useState([]), [r, s] = f.useState([]), [a, i] = f.useState(Qu), [c, u] = f.useState(Qu), [d, m] = f.useState([]), [p, g] = f.useState(null), [h, v] = f.useState({}), [w, x] = f.useState(!1), [j, C] = f.useState(""), [k, P] = f.useState(!1), [M, D] = f.useState(0), [b, T] = f.useState(null), $ = Fe(), [F, B] = f.useState(!0), z = f.useRef(n), L = f.useRef(null), V = f.useRef(null), A = f.useRef(void 0);
  z.current = n;
  const R = f.useCallback((U, K) => {
    z.current = U, o(U), s(K), e.fontsChanged({ families: U, faces: K });
  }, [e]), N = f.useCallback(async () => {
    B(!0);
    const U = await qh();
    R([...U.families], [...U.faces]);
  }, [R]);
  f.useLayoutEffect(() => (t.reload = N, t.focusInstall = () => L.current?.focus(), t.hasFamilies = () => z.current.length > 0, t.releaseSamples = () => {
    B(!1), D((U) => U + 1);
  }, N(), () => {
    window.clearTimeout(A.current), t.reload = async () => {
    }, t.focusInstall = () => {
    }, t.hasFamilies = () => !1, t.releaseSamples = () => {
    };
  }), [t, N]);
  const O = f.useCallback(async () => {
    if (p) return p;
    const U = await Ad();
    return g(U), U;
  }, [p]);
  f.useEffect(() => {
    O().catch(() => g(null));
  }, [O]);
  const I = f.useCallback(async () => {
    try {
      const U = await O(), K = U.packs.default ?? [], ae = U.families.filter((me) => K.includes(me.family)).reduce((me, se) => me + se.bytes, 0);
      C(K.length ? y("fonts.defaultPackDescription", { names: vr(K), bytes: ed(ae) }) : y("fonts.noDefaultPack")), P(!1);
    } catch (U) {
      C(U instanceof yt ? y("fonts.packDescribeErrorCode", { error: U.message, code: U.code }) : y("fonts.packDescribeError")), P(!0);
    }
  }, [O]);
  f.useEffect(() => {
    n.length || I();
  }, [n.length, I]), f.useEffect(() => {
    let U = !0;
    return Kh().then((K) => {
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
        const U = await zc("default");
        await N(), await _(), e.say(y("fonts.installedFamilies", { names: vr(U.families) }));
      } finally {
        x(!1);
      }
    });
  }, W = (U) => {
    e.guard(y("fonts.installNamedPack", { pack: U }), async () => {
      try {
        await zc(U), await N(), await _(), e.say(y("fonts.installedNamedPack", { pack: U }));
      } finally {
        D((K) => K + 1);
      }
    });
  }, X = (U) => {
    const K = [...U ?? []];
    V.current && (V.current.value = ""), K.length && e.guard(y("fonts.importFont"), async () => {
      m([]);
      let ae = 0;
      const me = [];
      for (const xe of K)
        try {
          const le = await Xh(xe);
          ae += 1;
          const Y = [...new Set(le.imported.map((q) => q.family))];
          me.push(Y.length ? `${xe.name} → ${vr(Y)}` : y("fonts.importedFile", { file: xe.name }));
        } catch (le) {
          me.push(le instanceof yt ? `${xe.name}: ${le.message} (${le.code})` : `${xe.name}: ${String(le)}`);
        }
      m(me), await N(), ae && await _();
      const se = K.length - ae;
      ae ? e.say(Rt("fonts.importResult", ae, {
        refused: se ? Rt("fonts.refusedCount", se) : ""
      })) : e.say(y("fonts.noneImported", { refused: Rt("fonts.refusedCount", se) }), "error");
    });
  }, ee = (U) => {
    window.confirm(y("fonts.confirmRemove", { family: U })) && e.guard(y("fonts.removeAction", { family: U }), async () => {
      m([]);
      const K = await Yh(U);
      m([Rt("fonts.removedFiles", K.removed, { family: U })]), await N(), await _(), e.say(y("fonts.removedFromStore", { family: U }));
    });
  }, re = (U) => {
    u(U), window.clearTimeout(A.current), A.current = window.setTimeout(() => {
      const K = U.trim();
      !K || [...K].some((ae) => /[\u0000-\u001f\u007f]/u.test(ae)) || i(K);
    }, 180);
  }, Q = p ? ["text", "display", "mono", ...Object.keys(p.packs).filter((U) => !["default", "text", "display", "mono"].includes(U)).sort()] : [], J = n.length === 0;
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
          disabled: w || p !== null && (p.packs.default ?? []).length === 0,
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
      ).join(", "), me = K.find((se) => se.weight === 400 && se.style === "normal") ?? K.find((se) => se.style === "normal") ?? K[0];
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
        F && me ? /* @__PURE__ */ l.jsx(
          td,
          {
            url: Ci(me, a),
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
            const K = p?.packs[U] ?? [], ae = K.filter((se) => !n.includes(se)), me = p?.families.filter((se) => ae.includes(se.family)).reduce((se, xe) => se + xe.bytes, 0) ?? 0;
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
                  /* @__PURE__ */ l.jsx(ie, { component: "span", size: "xs", c: "dimmed", children: ae.length ? y("fonts.namedPackDownload", { names: vr(K), bytes: ed(me) }) : y("fonts.namedPackInstalled", { names: vr(K) }) }),
                  /* @__PURE__ */ l.jsx(Pe, { gap: "xs", wrap: "wrap", className: "font-pack-samples", children: K.map((se) => {
                    const xe = r.filter((q) => q.family === se).find((q) => q.weight === 400 && q.style === "normal") ?? r.find((q) => q.family === se), le = h[se], Y = xe ? Ci(xe) : le ? `/catalogue-specimens/${le.src.replace(/^\.\//u, "")}` : null;
                    return /* @__PURE__ */ l.jsxs("span", { className: "font-pack-family", children: [
                      /* @__PURE__ */ l.jsx(ie, { component: "span", size: "xs", fw: 700, className: "font-pack-family-name", children: se }),
                      F && Y ? /* @__PURE__ */ l.jsx(
                        td,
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
function $S(e, t) {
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
  return We("font-manager", t, /* @__PURE__ */ l.jsx(OS, { host: e, controller: n })), {
    reload: () => n.reload(),
    focusInstall: () => n.focusInstall(),
    hasFamilies: () => n.hasFamilies(),
    releaseSamples: () => n.releaseSamples()
  };
}
class _S {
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
const zS = [
  { size: "1080x1080", width: 1080, height: 1080, label: "common.square" },
  { size: "1920x1080", width: 1920, height: 1080, label: "common.landscape" },
  { size: "1080x1350", width: 1080, height: 1350, label: "common.portrait" },
  { size: "1080x1920", width: 1080, height: 1920, label: "common.story" }
];
function FS({
  host: e,
  controller: t
}) {
  const [n, o] = f.useState(!1), [r, s] = f.useState(""), [a, i] = f.useState(1080), [c, u] = f.useState(1080), [d, m] = f.useState("#ffffff"), [p, g] = f.useState("1080x1080"), [h, v] = f.useState(!1);
  Fe(), f.useEffect(() => (t.current = () => {
    s(""), i(1080), u(1080), m("#ffffff"), g("1080x1080"), o(!0);
  }, () => {
    t.current = null;
  }), [t]);
  async function w(x) {
    x.preventDefault();
    const j = r.trim(), C = Number(a), k = Number(c);
    if (!(!j || !Number.isFinite(C) || !Number.isFinite(k)) && !(C <= 0 || k <= 0 || h)) {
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
          /* @__PURE__ */ l.jsx(Ys, { id: "canvas-presets", cols: { base: 2, sm: 4 }, children: zS.map((x) => /* @__PURE__ */ l.jsx(
            de,
            {
              type: "button",
              "data-size": x.size,
              variant: p === x.size ? "light" : "default",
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
            Xo,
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
            Xo,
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
            Gr,
            {
              id: "new-project-background",
              label: y("common.background"),
              value: d,
              onChange: m,
              format: "hex",
              required: !0
            }
          )
        ] }),
        /* @__PURE__ */ l.jsxs(Pe, { justify: "flex-end", children: [
          /* @__PURE__ */ l.jsx(de, { id: "new-project-cancel", type: "button", variant: "default", onClick: () => o(!1), children: y("common.cancel") }),
          /* @__PURE__ */ l.jsx(de, { id: "create-project-confirm", type: "submit", loading: h, children: y("dialogs.createProject") })
        ] })
      ] }) })
    }
  );
}
function BS(e) {
  const t = document.getElementById("new-project-dialog-mount");
  if (!t) throw new Error("missing element #new-project-dialog-mount");
  const n = { current: null };
  return We("project-create", t, /* @__PURE__ */ l.jsx(FS, { host: e, controller: n })), { open: () => n.current?.() };
}
function VS({ controller: e }) {
  const [t, n] = f.useState(null), [o, r] = f.useState(!1);
  Fe();
  const [s, a] = f.useState(""), i = f.useRef(null), c = f.useRef(null), u = f.useRef(null), d = f.useCallback(() => {
    r(!1), n(null), a("");
  }, []), m = f.useCallback((g) => {
    g.preventDefault();
    const h = i.current;
    if (!h?.reportValidity()) return;
    const v = h.value.trim();
    if (!v) return;
    const w = t?.submit;
    d(), w?.(v);
  }, [d, t]), p = f.useCallback((g) => {
    n(g), a(""), r(!0);
  }, []);
  return e.open = p, /* @__PURE__ */ l.jsxs(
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
            onSubmit: m,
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
              /* @__PURE__ */ l.jsxs(eo, { justify: "flex-end", gap: "sm", mt: "lg", children: [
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
function HS() {
  const e = window.document.createElement("div");
  e.dataset.island = "name-prompt", window.document.body.append(e);
  const t = {};
  We("name-prompt", e, /* @__PURE__ */ l.jsx(VS, { controller: t }));
  const n = t.open;
  if (!n) throw new Error("Mantine name prompt failed to mount");
  return {
    request(o, r, s, a) {
      n({ titleKey: o, labelKey: r, confirmKey: s, submit: a });
    }
  };
}
const WS = {
  chart: "generated.kindChart",
  table: "generated.kindTable",
  qr: "generated.kindQr"
}, Um = {
  bar: "generated.typeBar",
  column: "generated.typeColumn",
  line: "generated.typeLine",
  area: "generated.typeArea",
  pie: "generated.typePie",
  donut: "generated.typeDonut",
  scatter: "generated.typeScatter"
};
function nd(e) {
  return e === "qr" ? "data" : "csv";
}
function US({ controller: e }) {
  Fe();
  const [t, n] = f.useState(null), [o, r] = f.useState(!1), [s, a] = f.useState("chart"), [i, c] = f.useState("csv"), [u, d] = f.useState("bar"), [m, p] = f.useState(""), [g, h] = f.useState(null), [v, w] = f.useState(""), [x, j] = f.useState(""), [C, k] = f.useState(null), [P, M] = f.useState(!1), D = f.useCallback(() => {
    r(!1), n(null), k(null), M(!1);
  }, []);
  e.open = (B) => {
    n(B), a(B.kind), c(B.mode === "replace" ? "json" : nd(B.kind)), d("bar"), p(""), h(null), w(B.spec), j(""), k(null), M(!1), r(!0);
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
    return s === "chart" ? { csv: { kind: "chart", chartType: u, text: B, ...m.trim() ? { title: m.trim() } : {} } } : { csv: { kind: "table", text: B } };
  }, T = async (B) => {
    if (B.preventDefault(), !t || P) return;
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
              a(z), c(nd(z)), k(null);
            },
            data: ["chart", "table", "qr"].map((B) => ({ value: B, label: y(WS[B]) }))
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
            va,
            {
              id: "generated-csv",
              label: y("generated.csvFile"),
              description: y(s === "chart" ? "generated.csvChartHint" : "generated.csvTableHint"),
              accept: ".csv,text/csv",
              value: g,
              onChange: h,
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
                data: Id.map((B) => ({ value: B, label: y(Um[B]) }))
              }
            ),
            /* @__PURE__ */ l.jsx(
              et,
              {
                id: "generated-title",
                label: y("generated.chartTitle"),
                value: m,
                onChange: (B) => p(B.currentTarget.value),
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
        C ? /* @__PURE__ */ l.jsx(ua, { id: "generated-error", color: "red", variant: "light", children: C }) : null,
        /* @__PURE__ */ l.jsxs(eo, { justify: "flex-end", gap: "sm", mt: "sm", children: [
          /* @__PURE__ */ l.jsx(de, { type: "button", variant: "default", onClick: D, children: y("common.cancel") }),
          /* @__PURE__ */ l.jsx(de, { id: "generated-confirm", type: "submit", loading: P, children: y($ ? "generated.replaceConfirm" : "generated.insertConfirm") })
        ] })
      ] }) })
    }
  );
}
function qS() {
  const e = window.document.createElement("div");
  e.dataset.island = "generated-dialog", window.document.body.append(e);
  const t = {};
  We("generated-dialog", e, /* @__PURE__ */ l.jsx(US, { controller: t }));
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
function KS(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function YS({ controller: e }) {
  const { colorScheme: t, setColorScheme: n } = Hv(), [o, r] = f.useState(!1), [s, a] = f.useState("settings-agents");
  Fe();
  const i = f.useRef(null), c = f.useRef(null), u = f.useRef(null);
  function d(g = "settings-agents", h) {
    a(g), h && (i.current && (i.current.checked = h.follow), c.current && (c.current.value = h.language)), r(!0);
  }
  function m() {
    r(!1);
  }
  f.useLayoutEffect(() => {
    e.current = { open: d, close: m, isOpen: () => o };
  }), f.useLayoutEffect(() => {
    const g = u.current;
    if (g)
      return Object.defineProperty(g, "open", {
        configurable: !0,
        get: () => o
      }), Object.defineProperty(g, "close", {
        configurable: !0,
        value: (h) => m()
      }), () => {
        delete g.open, delete g.close;
      };
  }, [o]), f.useEffect(() => () => {
    e.current = null;
  }, [e]);
  function p(g) {
    g.preventDefault(), g.nativeEvent.submitter?.value === "cancel" && m();
  }
  return /* @__PURE__ */ l.jsx(it, { ref: u, id: "settings-dialog", "data-state": o ? "open" : "closed", opened: o, onClose: m, title: null, withCloseButton: !1, centered: !0, size: "xl", withinPortal: !1, keepMounted: !0, keepMountedMode: "display-none", children: /* @__PURE__ */ l.jsx("form", { id: "settings-form", onSubmit: p, children: /* @__PURE__ */ l.jsxs(we, { gap: "md", children: [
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
            It.Wrapper,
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
function XS() {
  const e = KS("settings-dialog-mount"), t = { current: null };
  return We("settings", e, /* @__PURE__ */ l.jsx(YS, { controller: t })), {
    open: (n, o) => t.current?.open(n, o),
    close: () => t.current?.close(),
    isOpen: () => t.current?.isOpen() ?? !1
  };
}
function GS(e, t) {
  const n = new Set(t), o = e.filter((a) => !n.has(a)), r = e.findIndex((a) => n.has(a)), s = r < 0 ? o.length : e.slice(0, r).filter((a) => !n.has(a)).length;
  return [...o.slice(0, s), ...t, ...o.slice(s)];
}
const Vs = 64;
class ZS {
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
    if (this.entries.length >= Vs) throw new RangeError(`at most ${Vs} tabs`);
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
function JS(e) {
  const t = { projects: [], active: null };
  if (!e || typeof e != "object" || Array.isArray(e)) return t;
  const n = e.projects;
  if (!Array.isArray(n)) return t;
  const o = [];
  for (const s of n)
    if (!(typeof s != "string" || s.length === 0 || o.includes(s)) && (o.push(s), o.length === Vs))
      break;
  const r = e.active;
  return {
    projects: o,
    active: typeof r == "string" && o.includes(r) ? r : o[0] ?? null
  };
}
function QS(e, t) {
  const n = t.trim().toLocaleLowerCase();
  return e.filter((o) => !n || o.toLocaleLowerCase().includes(n));
}
function eC(e, t, n = Vs) {
  if (e.length === 0) return { kind: "empty" };
  const o = e.filter((r) => !t.includes(r));
  return t.length + o.length > n ? { kind: "tooMany", count: e.length, max: n } : { kind: "open", pages: [...e], toOpen: o, order: GS(t, e) };
}
const di = {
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
function tC({ host: e, controller: t, boundary: n }) {
  const [o, r] = f.useState({
    projects: [],
    query: "",
    currentProject: null,
    unreadable: []
  }), [s, a] = f.useState(""), i = f.useRef(""), [c, u] = f.useState(y("projects.searchPlaceholder")), [d, m] = f.useState(!1), [p, g] = f.useState(-1), [h, v] = f.useState(t.pageSets), w = Fe(), x = f.useRef(null), j = f.useRef(!1), C = f.useRef(void 0), k = f.useRef(o);
  k.current = o, f.useEffect(() => (t.setProjects = (R) => {
    if (k.current = R, r(R), g(-1), !R.query) {
      const N = R.currentProject ? R.projects.find((O) => O.id === R.currentProject) : void 0;
      u(N?.name ?? N?.id ?? (R.projects.length ? y("projects.searchPlaceholder") : y("projects.none")));
    }
  }, t.setCurrentProject = (R) => {
    const N = k.current, O = { ...N, currentProject: R };
    k.current = O, r(O);
    const I = R ? N.projects.find((_) => _.id === R) : void 0;
    u(I?.name ?? I?.id ?? (N.projects.length ? y("projects.searchPlaceholder") : y("projects.none")));
  }, t.setPageSets = (R) => v(R), v(t.pageSets), t.focus = () => x.current?.focus(), t.setOpen = (R) => {
    m((N) => {
      const O = R ?? !N;
      return O && !N && (j.current = !0), O;
    }), R === !1 && g(-1);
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
    const R = o.currentProject ? o.projects.find((N) => N.id === o.currentProject) : void 0;
    u(R?.name ?? R?.id ?? (o.projects.length ? y("projects.searchPlaceholder") : y("projects.none")));
  }, [w]), f.useEffect(() => {
    const R = (N) => {
      (!(N.target instanceof Node) || !n.contains(N.target)) && (m(!1), g(-1));
    };
    return document.addEventListener("pointerdown", R), () => document.removeEventListener("pointerdown", R);
  }, [n]);
  function P(R) {
    m(R), R || g(-1);
  }
  function M(R) {
    const N = { ...k.current, currentProject: R.id };
    k.current = N, r(N), u(R.name ?? R.id), i.current = "", a(""), x.current && (x.current.value = ""), x.current?.blur(), P(!1), e.openProject(R.id);
  }
  function D(R) {
    i.current = R, a(R), window.clearTimeout(C.current), C.current = window.setTimeout(() => e.search(R.trim()), 150);
  }
  function b(R) {
    i.current = "", a(""), x.current && (x.current.value = ""), x.current?.blur(), P(!1), e.openPageSet(R);
  }
  const T = QS(h, s), $ = o.projects.length + T.length, F = (R) => R < o.projects.length ? `project-option-${R}` : `page-set-option-${R - o.projects.length}`;
  function B(R) {
    if (d || P(!0), $ === 0) return;
    const N = R > 0 ? 0 : $ - 1, O = p < 0 ? N : Math.max(0, Math.min($ - 1, p + R));
    g(O), window.requestAnimationFrame(() => {
      document.getElementById(F(O))?.scrollIntoView({ block: "nearest" });
    });
  }
  const z = s.trim().toLocaleLowerCase(), L = o.unreadable.filter((R) => !z || R.id.toLocaleLowerCase().includes(z)), V = o.projects.length === 0 && T.length === 0 && L.length === 0 ? o.query ? y("projects.noMatching") : y("projects.none") : "", A = d && p >= 0 && p < $ ? F(p) : void 0;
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
        onChange: (R) => D(R.currentTarget.value),
        onFocus: () => P(!0),
        onKeyDown: (R) => {
          if (R.key === "ArrowDown" || R.key === "ArrowUp") {
            R.preventDefault(), B(R.key === "ArrowDown" ? 1 : -1);
            return;
          }
          if (R.key === "Escape") {
            P(!1);
            return;
          }
          if (R.key !== "Enter") return;
          const N = x.current?.value ?? i.current;
          N !== i.current && (i.current = N, a(N));
          const O = p >= o.projects.length ? T[p - o.projects.length] : void 0;
          if (O) {
            R.preventDefault(), b(O);
            return;
          }
          const I = o.projects[p], _ = N.trim().toLocaleLowerCase(), W = o.projects.find(
            (X) => X.id.toLocaleLowerCase() === _ || (X.name ?? X.id).toLocaleLowerCase() === _
          ) ?? I;
          W && (R.preventDefault(), M(W));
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
          const R = !d;
          R && (j.current = !0), P(R);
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
          o.projects.map((R, N) => /* @__PURE__ */ l.jsxs(
            de,
            {
              id: `project-option-${N}`,
              className: `project-option${N === p ? " active" : ""}`,
              styles: di,
              type: "button",
              variant: "subtle",
              title: R.name ?? R.id,
              "data-project-id": R.id,
              role: "option",
              "aria-selected": R.id === o.currentProject,
              onClick: () => M(R),
              children: [
                /* @__PURE__ */ l.jsx("strong", { children: R.name ?? R.id }),
                /* @__PURE__ */ l.jsx(
                  "span",
                  {
                    className: "project-option-count",
                    "data-i18n-count": "projects.layerCount",
                    "data-count": String(R.layers),
                    children: Rt("projects.layerCount", R.layers)
                  }
                )
              ]
            },
            R.id
          )),
          L.map((R) => /* @__PURE__ */ l.jsxs(
            de,
            {
              className: "project-option project-option-unreadable",
              styles: di,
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
          T.length > 0 ? /* @__PURE__ */ l.jsx("p", { className: "project-options-heading", role: "presentation", children: y("pageSets.heading") }) : null,
          T.map((R, N) => /* @__PURE__ */ l.jsxs(
            de,
            {
              id: `page-set-option-${N}`,
              className: `project-option page-set-option${o.projects.length + N === p ? " active" : ""}`,
              styles: di,
              type: "button",
              variant: "subtle",
              title: y("pageSets.openLabel", { set: R }),
              "data-page-set": R,
              role: "option",
              "aria-selected": !1,
              onClick: () => b(R),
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
          V ? /* @__PURE__ */ l.jsx("p", { className: "project-options-empty", children: V }) : null
        ]
      }
    )
  ] });
}
function nC(e, t) {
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
      tC,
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
function oC(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function od(e) {
  return e.kind ?? "text";
}
const rC = 384;
function sC({ host: e, projectController: t }) {
  const [n, o] = f.useState([]), [r, s] = f.useState(() => /* @__PURE__ */ new Map()), [a, i] = f.useState([]), [c, u] = f.useState(""), [d, m] = f.useState([]), [p, g] = f.useState(!1), [h, v] = f.useState(!1);
  Fe();
  const [w, x] = f.useState(null), j = f.useRef([]), C = f.useRef(p);
  C.current = p;
  const k = f.useRef(null), P = f.useRef(null);
  function M() {
    for (const A of j.current) URL.revokeObjectURL(A);
    j.current = [];
  }
  function D() {
    const A = {};
    for (const R of n) {
      const N = r.get(R.name);
      N && (A[R.name] = N);
    }
    return A;
  }
  function b(A, R) {
    s((N) => new Map(N).set(A, R));
  }
  async function T(A, R) {
    M(), m([]);
    const N = R.previews;
    if (N && N.length === R.variants.length) {
      m(R.variants.map((I, _) => ({ variant: I, url: N[_] ?? "" })));
      return;
    }
    const O = await Promise.all(R.variants.map(async (I) => {
      const _ = await so(Si(A, I.name));
      return j.current.push(_), { variant: I, url: _ };
    }));
    m(O);
  }
  async function $(A) {
    await e.guard(y("templates.downloadButton"), async () => {
      const R = e.project();
      if (!R) return;
      const N = URL.createObjectURL(await Ur(Si(R, A))), O = document.createElement("a");
      O.href = N, O.download = `${A}.png`, O.click(), setTimeout(() => URL.revokeObjectURL(N), 1e3);
    });
  }
  async function F(A, R) {
    await e.guard(A, async () => {
      const N = e.project();
      if (!N) return;
      const O = await Zh(N, R, 1, rC);
      await T(N, O), e.say(Rt("templates.renderedCount", O.variants.length, {
        what: A,
        version: ke(O.templateVersion)
      }));
    });
  }
  async function B(A = null) {
    const R = e.project();
    if (s(/* @__PURE__ */ new Map()), i([]), u(""), M(), m([]), !R) {
      o([]), C.current = !1, g(!1);
      return;
    }
    const N = await Gh(R), O = N.isTemplate ? N.slots : [];
    o(O), C.current = O.length > 0, g(O.length > 0);
    const I = /* @__PURE__ */ new Map();
    for (const _ of O)
      od(_) === "color" && I.set(_.name, "#000000");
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
    const R = A.currentTarget.files?.[0];
    A.currentTarget.value = "", R && await e.guard(y("templates.loadValues"), async () => {
      if (R.name.toLowerCase().endsWith(".csv")) {
        const I = e.project();
        if (!I) return;
        const _ = await Jh(I, await R.text());
        i(_), e.say(Rt("templates.loadedVariants", _.length, { file: R.name }));
        return;
      }
      const N = JSON.parse(await R.text());
      if (!Array.isArray(N)) throw new Error(y("templates.expectedArray"));
      const O = [];
      for (const I of N) {
        const _ = I;
        if (typeof _.name != "string") throw new Error(y("templates.missingName"));
        const H = {};
        for (const [W, X] of Object.entries(_.values ?? {})) H[W] = String(X);
        O.push({ name: _.name, values: H });
      }
      i(O), e.say(Rt("templates.loadedVariants", O.length, { file: R.name }));
    });
  }
  async function L(A) {
    const R = A.currentTarget.files?.[0];
    A.currentTarget.value = "";
    const N = w;
    x(null), !(!R || !N) && await e.guard(y("templates.importImage"), async () => {
      const O = e.project();
      if (!O) return;
      const I = await al(O, R);
      b(N, I.asset.id), await e.refresh(), s((_) => new Map(_)), e.say(y("templates.importedImage", { file: R.name, slot: N }));
    });
  }
  const V = e.document()?.assets ?? [];
  return /* @__PURE__ */ l.jsxs(we, { component: "section", id: "templates", className: h ? "templates open" : "templates", hidden: !p, gap: "md", "aria-label": y("templates.drawerLabel"), children: [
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
          const R = od(A), N = r.get(A.name) ?? (R === "color" ? "#000000" : "");
          return /* @__PURE__ */ l.jsxs(we, { gap: 4, "data-slot": A.name, children: [
            R === "image" ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
              /* @__PURE__ */ l.jsx(_o, { label: `${A.name}${A.required ? " *" : ""}`, title: A.description ?? void 0, "data-slot": A.name, value: r.get(A.name) ?? "", onChange: (O) => b(A.name, O ?? ""), data: [{ value: "", label: y(V.length ? "templates.leaveAsIs" : "templates.noImages") }, ...V.map((O) => ({ value: O.id, label: O.path }))] }),
              /* @__PURE__ */ l.jsx(de, { type: "button", size: "xs", variant: "default", onClick: () => {
                x(A.name), k.current?.click();
              }, children: y("templates.importButton") })
            ] }) : R === "color" ? /* @__PURE__ */ l.jsx(et, { type: "color", label: `${A.name}${A.required ? " *" : ""}`, title: A.description ?? void 0, "data-slot": A.name, value: N, onChange: (O) => b(A.name, O.currentTarget.value) }) : /* @__PURE__ */ l.jsx(et, { label: `${A.name}${A.required ? " *" : ""}`, title: A.description ?? void 0, "data-slot": A.name, value: N, onChange: (O) => b(A.name, O.currentTarget.value) }),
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
            i((R) => [...R, { name: A, values: D() }]), u(""), e.say(y("templates.addedToBatch", { name: A }));
          }, children: y("templates.addToBatch") })
        ] })
      ] }),
      /* @__PURE__ */ l.jsxs(we, { gap: "sm", children: [
        /* @__PURE__ */ l.jsx(ie, { component: "h3", fw: 600, children: y("templates.batch") }),
        /* @__PURE__ */ l.jsx(we, { component: "ol", id: "variant-rows", gap: "xs", m: 0, p: 0, children: a.map((A, R) => /* @__PURE__ */ l.jsx(Jn, { component: "li", withBorder: !0, p: "xs", children: /* @__PURE__ */ l.jsxs(Pe, { justify: "space-between", align: "flex-start", wrap: "nowrap", children: [
          /* @__PURE__ */ l.jsxs(we, { gap: 2, style: { minWidth: 0 }, children: [
            /* @__PURE__ */ l.jsx(ie, { fw: 600, children: A.name }),
            /* @__PURE__ */ l.jsx(ie, { size: "xs", c: "dimmed", children: Object.entries(A.values).map(([N, O]) => `${N}=${O}`).join("  ") })
          ] }),
          /* @__PURE__ */ l.jsx(de, { type: "button", size: "xs", variant: "subtle", onClick: () => i((N) => N.filter((O, I) => I !== R)), children: y("templates.removeButton") })
        ] }) }, `${R}-${A.name}`)) }),
        /* @__PURE__ */ l.jsx("input", { ref: P, id: "values-file", type: "file", accept: "application/json,.json,text/csv,.csv", hidden: !0, onChange: (A) => {
          z(A);
        } }),
        /* @__PURE__ */ l.jsxs(Pe, { wrap: "wrap", children: [
          /* @__PURE__ */ l.jsx(de, { id: "load-values", type: "button", variant: "default", onClick: () => P.current?.click(), children: y("templates.loadJson") }),
          /* @__PURE__ */ l.jsx(de, { id: "render-batch", type: "button", disabled: !a.length, onClick: () => {
            F(y("templates.renderBatch"), a);
          }, children: a.length ? Rt("templates.renderVariants", a.length) : y("templates.renderBatch") }),
          /* @__PURE__ */ l.jsx(de, { id: "clear-batch", type: "button", variant: "default", disabled: !a.length, onClick: () => i([]), children: y("templates.clear") })
        ] })
      ] }),
      /* @__PURE__ */ l.jsxs(we, { gap: "sm", children: [
        /* @__PURE__ */ l.jsx(ie, { component: "h3", fw: 600, children: y("templates.renderedVariants") }),
        /* @__PURE__ */ l.jsx("div", { id: "gallery", style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(12rem, 1fr))", gap: "var(--mantine-spacing-sm)" }, children: d.map(({ variant: A, url: R }) => /* @__PURE__ */ l.jsxs(Jn, { component: "figure", withBorder: !0, p: "sm", m: 0, children: [
          /* @__PURE__ */ l.jsx("img", { src: R, alt: y("templates.variantAlt", { name: A.name }), decoding: "async", style: { display: "block", width: "100%", height: "auto" } }),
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
function aC(e) {
  const t = oC("templates-mantine-mount"), n = { current: null };
  return We("templates", t, /* @__PURE__ */ l.jsx(sC, { host: e, projectController: n })), {
    projectChanged: async (o) => {
      await n.current?.projectChanged(o);
    },
    draft: () => n.current?.draft() ?? { values: /* @__PURE__ */ new Map(), batch: [], variantName: "" },
    setOpen: (o) => n.current?.setOpen(o),
    isVisible: () => n.current?.isVisible() ?? !1
  };
}
function rd(e, t) {
  return !!(e?.group && t?.group && e.group.set === t.group.set);
}
const fi = "application/x-assemblash-tab";
function iC({ host: e, bind: t }) {
  Fe();
  const [n, o] = f.useState([]), [r, s] = f.useState(null), a = f.useRef(null), i = f.useRef(null);
  f.useEffect(() => {
    t(o);
  }, [t]), f.useEffect(() => {
    const h = a.current;
    h && (a.current = null, i.current?.querySelector(`[data-tab-id="${CSS.escape(h)}"]`)?.focus());
  }, [n]);
  const c = n.find((h) => h.active)?.id ?? null;
  if (f.useEffect(() => {
    c !== null && i.current?.querySelector(`[data-tab-id="${CSS.escape(c)}"]`)?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [c, n.length]), n.length === 0) return null;
  const u = n.some((h) => h.active), d = (h) => {
    const v = n[(h + n.length) % n.length];
    v && i.current?.querySelector(`[data-tab-id="${CSS.escape(v.id)}"]`)?.focus();
  }, m = (h, v, w) => {
    const x = h.key === "ArrowLeft" ? -1 : h.key === "ArrowRight" ? 1 : 0;
    if ((x !== 0 || ["Home", "End", "Delete"].includes(h.key)) && h.stopPropagation(), x !== 0 && h.altKey && h.shiftKey) {
      h.preventDefault(), a.current = w.id, e.move(w.id, v + x);
      return;
    }
    x !== 0 ? (h.preventDefault(), d(v + x)) : h.key === "Home" || h.key === "End" ? (h.preventDefault(), d(h.key === "Home" ? 0 : n.length - 1)) : h.key === "Delete" && (h.preventDefault(), e.close(w.id));
  }, p = (h, v) => {
    h.button === 1 && (h.preventDefault(), e.close(v));
  }, g = (h, v) => {
    const w = h.currentTarget.getBoundingClientRect();
    return h.clientX > w.left + w.width / 2 ? v + 1 : v;
  };
  return /* @__PURE__ */ l.jsx(
    "div",
    {
      ref: i,
      className: "project-tabs",
      role: "tablist",
      "aria-label": y("tabs.label"),
      title: y("tabs.reorderHint"),
      onDragLeave: (h) => {
        h.currentTarget.contains(h.relatedTarget) || s(null);
      },
      children: n.map((h, v) => {
        const w = h.group, x = !!w && !rd(n[v - 1], h), j = !!w && !rd(h, n[v + 1]), C = w ? y("tabs.page", { page: w.page, count: w.count, set: w.set }) : "", k = [h.name, C, h.changed ? y("tabs.changed") : ""].filter(Boolean).join(" — ");
        return /* @__PURE__ */ l.jsxs(
          "div",
          {
            className: "project-tab",
            "data-active": h.active || void 0,
            "data-changed": h.changed || void 0,
            "data-page-set": w?.set,
            "data-page-number": w?.page,
            "data-group-start": x || void 0,
            "data-group-end": j || void 0,
            "data-drop": r === v ? "before" : r === v + 1 && v === n.length - 1 ? "after" : void 0,
            draggable: !0,
            onDragStart: (P) => {
              P.dataTransfer.setData(fi, h.id), P.dataTransfer.effectAllowed = "move";
            },
            onDragOver: (P) => {
              P.dataTransfer.types.includes(fi) && (P.preventDefault(), P.dataTransfer.dropEffect = "move", s(g(P, v)));
            },
            onDrop: (P) => {
              const M = P.dataTransfer.getData(fi);
              if (s(null), !M) return;
              P.preventDefault();
              const D = n.findIndex((T) => T.id === M);
              let b = g(P, v);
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
                  id: `project-tab-${h.id}`,
                  "data-tab-id": h.id,
                  "aria-selected": h.active,
                  tabIndex: h.active || !u && v === 0 ? 0 : -1,
                  title: k,
                  onClick: () => e.activate(h.id),
                  onAuxClick: (P) => p(P, h.id),
                  onMouseDown: (P) => {
                    P.button === 1 && P.preventDefault();
                  },
                  onKeyDown: (P) => m(P, v, h),
                  children: [
                    w ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
                      /* @__PURE__ */ l.jsx("span", { className: "project-tab-page", "data-tab-page": w.page, "aria-hidden": "true", children: w.page }),
                      /* @__PURE__ */ l.jsx("span", { className: "project-tab-thumb", "aria-hidden": "true", children: h.thumbnail ? /* @__PURE__ */ l.jsx("img", { src: h.thumbnail, alt: "", "data-tab-thumbnail": h.id, draggable: !1 }) : null })
                    ] }) : null,
                    /* @__PURE__ */ l.jsx("span", { className: "project-tab-name", children: h.name }),
                    C ? /* @__PURE__ */ l.jsx("span", { className: "sr-only", children: `, ${C}` }) : null,
                    h.changed ? /* @__PURE__ */ l.jsx("span", { className: "project-tab-marker", "data-tab-marker": h.id, role: "img", "aria-label": y("tabs.changed") }) : null
                  ]
                }
              ),
              /* @__PURE__ */ l.jsx(
                Gs,
                {
                  size: "sm",
                  className: "project-tab-close",
                  "data-tab-close": h.id,
                  tabIndex: -1,
                  "aria-label": y("tabs.close", { name: h.name }),
                  title: y("tabs.close", { name: h.name }),
                  onClick: () => e.close(h.id)
                }
              )
            ]
          },
          h.id
        );
      })
    }
  );
}
function lC(e, t) {
  let n = [], o = null;
  const r = (s) => {
    o = s, s(n);
  };
  return We("project-tabs", t, /* @__PURE__ */ l.jsx(iC, { host: e, bind: r })), {
    setTabs(s) {
      n = s, o?.(s);
    }
  };
}
const In = (e) => /* @__PURE__ */ l.jsx("i", { className: `ph ${e}`, "aria-hidden": "true" });
function Hs(e) {
  return e.name ?? (e.type === "text" ? e.text : e.type) ?? e.type;
}
function cC(e) {
  return e.type === "shape" ? { rect: "ph-square", ellipse: "ph-circle", line: "ph-line-segment", path: "ph-bezier-curve" }[Ld(e) ?? ""] ?? "ph-shapes" : { text: "ph-text-t", image: "ph-image", svg: "ph-pen-nib", group: "ph-stack" }[e.type] ?? "ph-square";
}
function uC({ layer: e, offset: t, source: n }) {
  const o = f.useRef(null), r = f.useRef(n);
  r.current = n;
  const s = n && Qh(e) ? eg(e, n, t) : null, [a, i] = f.useState(!1), [c, u] = f.useState(() => s ? Fc(s) : null);
  return f.useEffect(() => {
    if (!o.current || typeof IntersectionObserver > "u") return;
    const d = new IntersectionObserver((m) => i(m.some((p) => p.isIntersecting)));
    return d.observe(o.current), () => d.disconnect();
  }, []), f.useEffect(() => {
    if (!s) {
      u(null);
      return;
    }
    const d = Fc(s);
    if (d) {
      u(d);
      return;
    }
    if (!a) return;
    const m = n.project;
    return tg(m, s, () => {
      const p = r.current;
      return p && p.project === m ? ng(e, p, t) : null;
    }, u);
  }, [s, a]), /* @__PURE__ */ l.jsxs(oe, { ref: o, className: "layer-icon", "data-thumbnail": c ? "" : void 0, children: [
    In(cC(e)),
    c ? /* @__PURE__ */ l.jsx("img", { className: "layer-thumb", src: c, alt: "", draggable: !1 }) : null
  ] });
}
function gs({ name: e, label: t }) {
  return /* @__PURE__ */ l.jsx("span", { className: "layer-mark", role: "img", title: y(t), "aria-label": y(t), children: In(e) });
}
function dC({ layer: e, finish: t }) {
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
      defaultValue: Hs(e),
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
function fC({ layer: e, depth: t, parent: n, offset: o, inheritedGuard: r, snapshot: s, commands: a, elementProps: i, renaming: c, startRename: u, finishRename: d, expanded: m, hasChildren: p, toggleExpanded: g }) {
  const [h, v] = f.useState(!1), [w, x] = f.useState(!1), j = f.useRef(null);
  f.useEffect(() => () => {
    j.current && clearTimeout(j.current.timer);
  }, []);
  const C = s.selectedIds.includes(e.id), k = !r && Rr(e), P = r || !!Ns(e), M = !r && !e.protected && !e.readOnly, D = (T, $) => {
    C || a.select(e.id, !1), a.contextMenu?.(e.id, T, $);
  }, b = () => {
    j.current && clearTimeout(j.current.timer);
  };
  return /* @__PURE__ */ l.jsx(
    oe,
    {
      ...i,
      className: `${i.className} layer${C ? " selected" : ""}${P ? " guarded" : ""}${e.visible === !1 ? " hidden-layer" : ""}${h ? " dragging" : ""}${w ? " drop-target" : ""}`,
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
        p ? /* @__PURE__ */ l.jsx(
          Sr,
          {
            className: "layer-control layer-caret",
            size: "sm",
            variant: "subtle",
            color: "gray",
            "data-layer-toggle": e.id,
            title: y(m ? "layers.collapseGroup" : "layers.expandGroup"),
            "aria-label": y(m ? "layers.collapseGroup" : "layers.expandGroup"),
            "aria-expanded": m,
            onClick: (T) => {
              T.stopPropagation(), g();
            },
            children: In(m ? "ph-caret-down" : "ph-caret-right")
          }
        ) : /* @__PURE__ */ l.jsx("span", { className: "layer-caret", "aria-hidden": "true" }),
        /* @__PURE__ */ l.jsx(uC, { layer: e, offset: o, source: s.thumbnails ?? null }),
        /* @__PURE__ */ l.jsx(oe, { style: { flex: 1, minWidth: 0 }, children: c ? /* @__PURE__ */ l.jsx(dC, { layer: e, finish: (T) => {
          d(), T !== null && T !== (e.name ?? "") && a.rename(e.id, T);
        } }) : /* @__PURE__ */ l.jsx(
          ie,
          {
            component: "span",
            className: "name",
            size: "sm",
            truncate: !0,
            title: Ns(e) ?? y("layers.renameHint"),
            onDoubleClick: (T) => {
              T.stopPropagation(), k && u();
            },
            children: Hs(e)
          }
        ) }),
        /* @__PURE__ */ l.jsx("span", { className: "layer-slot", children: M ? /* @__PURE__ */ l.jsx(
          Sr,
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
            children: In(e.locked ? "ph-lock" : "ph-lock-open")
          }
        ) : e.protected ? /* @__PURE__ */ l.jsx(gs, { name: "ph-shield-check", label: "layers.protectedMark" }) : e.readOnly ? /* @__PURE__ */ l.jsx(gs, { name: "ph-shield", label: "layers.readOnlyMark" }) : e.locked ? /* @__PURE__ */ l.jsx(gs, { name: "ph-lock", label: "layers.lockedMark" }) : null }),
        /* @__PURE__ */ l.jsx("span", { className: "layer-slot", children: k ? /* @__PURE__ */ l.jsx(
          Sr,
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
            children: In(e.visible === !1 ? "ph-eye-slash" : "ph-eye")
          }
        ) : e.visible === !1 ? /* @__PURE__ */ l.jsx(gs, { name: "ph-eye-slash", label: "layers.hiddenMark" }) : null })
      ] })
    }
  );
}
function pC({ snapshot: e, commands: t }) {
  Fe();
  const [n, o] = f.useState(null), [r, s] = f.useState({}), a = e.document ? De(e.document) : [], i = f.useMemo(() => {
    const m = e.query.trim().toLowerCase(), p = (v) => Hs(v).toLowerCase().includes(m) || v.type === "group" && (v.children ?? []).some(p), g = (v, w) => {
      const x = v.transform;
      return w && !x.rotation && !x.flipHorizontal && !x.flipVertical ? { x: w.x + x.x, y: w.y + x.y } : null;
    }, h = (v, w, x, j) => [...v].reverse().filter((C) => !m || p(C)).map((C) => ({
      value: C.id,
      label: Hs(C),
      layer: C,
      parent: w,
      guarded: x,
      offset: j,
      ...C.type === "group" ? { children: h(C.children ?? [], C.id, x || !Rr(C), g(C, j)) } : {}
    }));
    return h(e.document ? De(e.document) : [], null, !1, { x: 0, y: 0 });
  }, [e.document, e.query]), c = f.useMemo(() => {
    const m = /* @__PURE__ */ new Map(), p = (g) => {
      for (const h of g)
        m.set(h.value, h), h.children && p(h.children);
    };
    return p(i), m;
  }, [i]), u = f.useMemo(() => Object.fromEntries([...c.keys()].map((m) => [m, r[m] ?? !0])), [c, r]), d = Mm({
    multiple: !0,
    selectedState: [...e.selectedIds],
    expandedState: u,
    onExpandedStateChange: s,
    onSelectedStateChange(m) {
      if (m.length) {
        t.select(m[0], !1);
        for (const p of m.slice(1)) t.select(p, !0);
      }
    }
  });
  return i.length ? /* @__PURE__ */ l.jsx(
    Ma,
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
      onKeyDown: (m) => {
        const p = m.target;
        if (p.getAttribute("role") !== "treeitem" && !p.classList.contains("layer")) return;
        const g = c.get(p.dataset.value ?? "");
        if (g && (m.key === "F2" && (m.preventDefault(), m.stopPropagation(), !g.guarded && Rr(g.layer) && o(g.value)), (m.key === "Enter" || m.key === " ") && (m.preventDefault(), m.stopPropagation(), t.select(g.value, m.shiftKey || m.ctrlKey || m.metaKey)), m.key === "F10" && m.shiftKey)) {
          m.preventDefault(), m.stopPropagation(), e.selectedIds.includes(g.value) || t.select(g.value, !1);
          const h = (p.classList.contains("layer") ? p : p.querySelector(".layer")).getBoundingClientRect();
          t.contextMenu?.(g.value, h.left + 24, h.top + 24);
        }
      },
      renderNode: ({ node: m, level: p, elementProps: g, expanded: h, hasChildren: v }) => {
        const { layer: w, parent: x, guarded: j, offset: C } = m;
        return /* @__PURE__ */ l.jsx(
          fC,
          {
            layer: w,
            depth: p - 1,
            parent: x,
            offset: C,
            inheritedGuard: j,
            snapshot: e,
            commands: t,
            elementProps: g,
            renaming: n === w.id,
            startRename: () => o(w.id),
            finishRename: () => o(null),
            expanded: h,
            hasChildren: v,
            toggleExpanded: () => d.toggleExpanded(w.id)
          }
        );
      }
    }
  ) : /* @__PURE__ */ l.jsx(oe, { component: "ul", id: "layers", role: "tree", "aria-label": y("layers.tab"), m: 0, p: 0, style: { listStyle: "none" }, children: /* @__PURE__ */ l.jsx(oe, { component: "li", className: `layers-empty${a.length ? " compact" : ""}`, p: "md", children: /* @__PURE__ */ l.jsxs(we, { gap: "xs", align: "center", children: [
    /* @__PURE__ */ l.jsx(oe, { children: In(a.length ? "ph-magnifying-glass" : "ph-stack-simple") }),
    /* @__PURE__ */ l.jsx(ie, { fw: 600, children: y(a.length ? "layers.noMatching" : "layers.none") }),
    /* @__PURE__ */ l.jsx(ie, { size: "sm", c: "dimmed", children: y(a.length ? "layers.trySearch" : "layers.emptyHint") })
  ] }) }) });
}
function mC({ snapshot: e }) {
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
function hC({ snapshot: e, commands: t }) {
  Fe();
  const [n, o] = f.useState(e.dock ?? "properties");
  f.useEffect(() => {
    e.dock && o(e.dock);
  }, [e.dock]);
  const r = e.document ? He(De(e.document)) : [], s = r.filter((u) => e.selectedIds.includes(u.layer.id)), a = s.length > 0 && s.every((u) => {
    if (!Rr(u.layer)) return !1;
    let d = u.parent;
    for (; d; ) {
      const m = r.find((p) => p.layer.id === d);
      if (!m || !Rr(m.layer)) return !1;
      d = m.parent;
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
              disabled: sd(e.document),
              placeholder: y(sd(e.document) ? "layers.noSearch" : "layers.searchPlaceholder"),
              "aria-label": y("layers.searchPlaceholder"),
              onChange: (u) => t.setQuery(u.currentTarget.value)
            }
          ),
          /* @__PURE__ */ l.jsx(pC, { snapshot: e, commands: t }),
          /* @__PURE__ */ l.jsxs(Pe, { className: "structure-actions", gap: "xs", wrap: "nowrap", hidden: !a, children: [
            /* @__PURE__ */ l.jsx(
              de,
              {
                id: "group-layers",
                variant: "default",
                size: "xs",
                hidden: !i,
                disabled: !i,
                leftSection: In("ph-stack"),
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
                leftSection: In("ph-trash"),
                onClick: t.deleteSelection,
                children: y("layers.deleteButton")
              }
            )
          ] })
        ] }) }),
        /* @__PURE__ */ l.jsx(vt.Panel, { value: "history", id: "history-view", className: "dock-view", children: /* @__PURE__ */ l.jsx(mC, { snapshot: e }) })
      ]
    }
  );
}
function sd(e) {
  return !e || De(e).length === 0;
}
function gC(e, t, n) {
  let o = (a) => {
  };
  function r() {
    const [a, i] = f.useState(t);
    return f.useEffect(() => (o = (c) => i({ ...c }), () => {
      o = () => {
      };
    }), []), /* @__PURE__ */ l.jsx(hC, { snapshot: a, commands: n });
  }
  const s = We("structure", e, /* @__PURE__ */ l.jsx(r, {}));
  return { setSnapshot: (a) => o(a), destroy: s };
}
function vC(e) {
  return typeof e == "string" ? e : JSON.stringify(e, null, 2);
}
function Ws(e) {
  return Array.isArray(e) ? `[${e.map(Ws).join(",")}]` : e && typeof e == "object" ? `{${Object.keys(e).sort().map(
    (t) => `${JSON.stringify(t)}:${Ws(e[t])}`
  ).join(",")}}` : JSON.stringify(e);
}
function ad(e, t) {
  if (typeof e == "string" && typeof t == "string") {
    const n = (o) => {
      const r = /^#([\da-f]{6})([\da-f]{2})?$/i.exec(o);
      return r ? `${r[1].toLowerCase()}${(r[2] ?? "ff").toLowerCase()}` : o;
    };
    return n(e) === n(t);
  }
  return Ws(e) === Ws(t);
}
function qm({ id: e, label: t, value: n, className: o, compact: r = !1, disabled: s = !1, onCommit: a, clear: i }) {
  Fe();
  const c = typeof n == "string" ? n : "#000000", [u, d] = f.useState(typeof n == "string" ? "solid" : "json"), [m, p] = f.useState(c), [g, h] = f.useState(vC(n)), [v, w] = f.useState(""), [x, j] = f.useState(!1), C = f.useRef(n);
  function k(b) {
    let T = b.trim();
    /^#[\da-f]{6}(?:[\da-f]{2})?$/i.test(T) && (typeof C.current == "string" && /^#[\da-f]{6}$/i.test(C.current) && /^#([\da-f]{6})ff$/i.test(T) && (T = T.slice(0, 7)), w(""), !ad(C.current, T) && (C.current = T, a(T)));
  }
  function P() {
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
    ad(C.current, T) || (C.current = T, a(T));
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
        Gr,
        {
          id: `${e}-solid`,
          classNames: o ? { input: o } : void 0,
          label: t,
          value: m,
          format: "hexa",
          fixOnBlur: !1,
          disabled: s,
          onChange: (b) => p(b),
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
          onChange: (b) => h(b.currentTarget.value),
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
          /* @__PURE__ */ l.jsx(de, { id: `${e}-apply-json`, type: "button", size: "xs", variant: "light", disabled: s, onClick: P, children: y("paint.applyJson") }),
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
          Sr,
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
let yC = 0;
function bC(e, t) {
  return We(`paint-${++yC}`, e, /* @__PURE__ */ l.jsx(qm, { ...t }));
}
let Km = 0;
function dc(e) {
  return JSON.stringify([e.project, e.document, e.layer]);
}
function Ym(e) {
  const t = e.runs.every(Wi) && e.runs.map((n) => n.text).join("") === e.text;
  return { capture: structuredClone(e), rows: e.runs.map((n) => ({ key: ++Km, raw: structuredClone(n), legacy: !t || !Wi(n) })), error: "", pending: !1 };
}
function id(e = "") {
  return { key: ++Km, raw: { text: e } };
}
function Rs(e) {
  return !e.legacy && !!e.raw && typeof e.raw == "object" && !Array.isArray(e.raw) && typeof e.raw.text == "string";
}
function Wi(e) {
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
  return !(n != null && !wC(n));
}
function wC(e) {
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
function xC(e, t, n) {
  const o = structuredClone(e);
  return n === void 0 ? delete o[t] : o[t] = structuredClone(n), o;
}
function Io(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function pi(e, t) {
  return Object.fromEntries(Object.entries(structuredClone(e)).filter(([n]) => !t.includes(n)));
}
function ld(e) {
  const t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Set();
  for (const o of e) {
    if (!Io(o) || typeof o.offset != "number" || !Number.isFinite(o.offset)) continue;
    const r = o.offset;
    t.has(r) && n.add(r), t.set(r, o);
  }
  for (const o of n) t.delete(o);
  return t;
}
function SC(e, t) {
  if (!Io(e) || !Io(t) || e.kind !== t.kind || !["linear", "radial"].includes(String(t.kind))) return structuredClone(t);
  const n = t.kind === "radial", o = {
    ...pi(e, n ? ["kind", "center", "radius", "stops"] : ["kind", "angle", "stops"]),
    ...structuredClone(t)
  };
  if (Array.isArray(e.stops) && Array.isArray(t.stops)) {
    const r = ld(e.stops), s = ld(t.stops);
    o.stops = t.stops.map((a) => {
      if (!Io(a) || typeof a.offset != "number" || !s.has(a.offset)) return structuredClone(a);
      const i = r.get(a.offset);
      return { ...i ? pi(i, ["offset", "color", "alpha"]) : {}, ...structuredClone(a) };
    });
  }
  if (n && Io(e.center)) {
    const r = pi(e.center, ["x", "y"]);
    Io(t.center) ? o.center = { ...r, ...structuredClone(t.center) } : !Object.hasOwn(t, "center") && Object.keys(r).length && (o.center = { ...r, x: 0.5, y: 0.5 });
  }
  return o;
}
function Ui(e) {
  return JSON.stringify(e.rows.map((t) => t.raw)) !== JSON.stringify(e.capture.runs);
}
function CC(e) {
  if (!Ui(e)) return null;
  const t = e.rows.map((o) => structuredClone(o.raw)), n = { op: "update", id: e.capture.layer, runs: t };
  if (t.length && e.rows.every(Rs) && t.every(Wi)) {
    const o = t.map((r) => r.text).join("");
    o !== e.capture.text && Object.assign(n, { text: o });
  }
  return n;
}
function jC(e) {
  Fe();
  const [, t] = f.useState(0), n = f.useRef(null), o = dc(e.capture), r = e.drafts.get(o), s = e.disabled || !!r?.pending || !!r?.reconcile, a = () => t((h) => h + 1), i = (h) => requestAnimationFrame(() => {
    (n.current ?? [...document.querySelectorAll("[data-runs-editor]")].find((w) => w.dataset.runsIdentity === o))?.querySelector(h)?.focus();
  }), c = (h) => {
    e.drafts.set(o, h), a();
  }, u = () => {
    c(Ym(e.capture)), i("#runs-add");
  }, d = (h, v, w) => {
    if (!r || s) return;
    const x = r.rows[h];
    Rs(x) && (x.raw = xC(x.raw, v, w), r.error = "", c(r));
  };
  async function m() {
    if (!r || s || !Ui(r)) return;
    r.pending = !0, r.error = "", c(r);
    const h = await e.submit(r);
    r.pending = !1, h.status === "applied" ? e.drafts.delete(o) : (r.error = h.error, r.reconcile = h.status === "committed" || h.status === "unknown"), a(), i(h.status === "applied" ? "#runs-edit" : "#runs-error");
  }
  async function p() {
    if (!r || r.pending) return;
    r.pending = !0, c(r);
    const h = await e.reload();
    h ? (r.pending = !1, r.error = h, c(r), i("#runs-error")) : i("textarea[data-run-text], #runs-add");
  }
  function g(h, v, w, x, j) {
    const C = h[w], k = C != null, P = `run-${r.rows[v].key}-${w}`, M = `${y("runs.row", { number: v + 1 })}: ${y(x)}`;
    return /* @__PURE__ */ l.jsxs(we, { gap: 4, style: { minWidth: 0 }, children: [
      /* @__PURE__ */ l.jsx(
        _o,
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
      w === "fontFamily" ? /* @__PURE__ */ l.jsx(TS, { host: e.fonts, label: M, value: String(k ? C : j), disabled: s || !k, onCommit: (D) => d(v, w, D) }) : w === "fontStyle" ? /* @__PURE__ */ l.jsx(
        _o,
        {
          id: P,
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
          id: P,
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
  return /* @__PURE__ */ l.jsx("div", { ref: n, className: "runs-editor", "data-runs-editor": !0, "data-runs-identity": o, onKeyDown: (h) => h.stopPropagation(), children: /* @__PURE__ */ l.jsxs(we, { gap: "xs", children: [
    /* @__PURE__ */ l.jsx(ie, { fw: 600, children: y("runs.title") }),
    /* @__PURE__ */ l.jsx(ie, { size: "xs", c: "dimmed", children: y("runs.help") }),
    r ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      r.capture.version !== e.capture.version && /* @__PURE__ */ l.jsx(ie, { size: "xs", c: "orange", role: "status", children: y("runs.conflict") }),
      /* @__PURE__ */ l.jsx(at, { "aria-label": y("runs.title"), style: { tableLayout: "fixed", width: "100%" }, children: /* @__PURE__ */ l.jsx(at.Tbody, { children: r.rows.map((h, v) => /* @__PURE__ */ l.jsx(at.Tr, { "data-run-row": h.key, children: /* @__PURE__ */ l.jsx(at.Td, { style: { padding: "8px 0" }, children: /* @__PURE__ */ l.jsxs(we, { gap: "xs", children: [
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
                  [r.rows[v], r.rows[v + w]] = [r.rows[v + w], r.rows[v]], c(r), i(`[data-run-row="${h.key}"] textarea`);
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
        Rs(h) ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
          /* @__PURE__ */ l.jsx(
            lo,
            {
              "data-run-text": !0,
              "aria-label": `${y("runs.text")}: ${v + 1}`,
              label: y("runs.text"),
              value: h.raw.text,
              autosize: !0,
              minRows: 2,
              disabled: s,
              onChange: (w) => d(v, "text", w.currentTarget.value)
            }
          ),
          /* @__PURE__ */ l.jsxs(Ys, { cols: 2, spacing: "xs", children: [
            g(h.raw, v, "fontFamily", "editor.fontFamily", e.layer.fontFamily),
            g(h.raw, v, "fontSize", "properties.fontSize", e.layer.fontSize),
            g(h.raw, v, "fontWeight", "properties.weight", e.layer.fontWeight ?? 400),
            g(h.raw, v, "fontStyle", "properties.style", e.layer.fontStyle ?? "normal"),
            g(h.raw, v, "letterSpacing", "properties.letterSpacing", e.layer.letterSpacing ?? 0)
          ] }),
          /* @__PURE__ */ l.jsx(
            _o,
            {
              size: "xs",
              label: y("properties.colour"),
              "aria-label": `${y("runs.fillMode")}: ${v + 1}`,
              "data-run-fill-mode": !0,
              value: Object.hasOwn(h.raw, "color") ? h.raw.color === null ? "none" : "value" : "inherit",
              disabled: s,
              data: [{ value: "inherit", label: y("runs.inherit") }, { value: "none", label: y("runs.noFill") }, { value: "value", label: y("runs.override") }],
              onChange: (w) => d(v, "color", w === "inherit" ? void 0 : w === "none" ? null : e.layer.color ?? "#000000")
            }
          ),
          Object.hasOwn(h.raw, "color") && h.raw.color !== null && /* @__PURE__ */ l.jsx(
            qm,
            {
              id: `run-${h.key}-paint`,
              label: `${y("properties.colour")}: ${v + 1}`,
              value: h.raw.color,
              disabled: s,
              onCommit: (w) => d(v, "color", SC(r.rows[v].raw.color, w))
            },
            `${h.key}-${typeof h.raw.color}`
          )
        ] }) : /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
          /* @__PURE__ */ l.jsx(ie, { size: "xs", c: "orange", children: y("runs.unsupported") }),
          /* @__PURE__ */ l.jsx(lo, { "aria-label": `${y("runs.raw")}: ${v + 1}`, value: JSON.stringify(h.raw, null, 2), readOnly: !0, autosize: !0, maxRows: 6 })
        ] })
      ] }) }) }, h.key)) }) }),
      /* @__PURE__ */ l.jsxs(Pe, { gap: "xs", children: [
        /* @__PURE__ */ l.jsx(de, { id: "runs-add", size: "xs", variant: "light", disabled: s, onClick: () => {
          const h = id(r.rows.length === 0 && r.capture.runs.length === 0 ? r.capture.text : "");
          r.rows.push(h), c(r), i(`[data-run-row="${h.key}"] textarea`);
        }, children: y("runs.add") }),
        /* @__PURE__ */ l.jsx(de, { id: "runs-clear", size: "xs", variant: "light", disabled: s || !r.rows.length, onClick: () => {
          r.rows = [], c(r), i("#runs-add");
        }, children: y("runs.clear") }),
        r.rows.some((h) => !Rs(h)) && /* @__PURE__ */ l.jsx(de, { id: "runs-replace", size: "xs", variant: "light", disabled: s, onClick: () => {
          const h = id(r.capture.text);
          r.rows = [h], c(r), i(`[data-run-row="${h.key}"] textarea`);
        }, children: y("runs.replace") })
      ] }),
      r.error && /* @__PURE__ */ l.jsx(ie, { id: "runs-error", role: "alert", tabIndex: -1, size: "xs", c: "red", children: r.error }),
      (r.error || r.capture.version !== e.capture.version) && /* @__PURE__ */ l.jsx(de, { id: "runs-reload", size: "xs", variant: "light", disabled: r.pending, onClick: () => {
        p();
      }, children: y("runs.reload") }),
      /* @__PURE__ */ l.jsxs(Pe, { gap: "xs", children: [
        /* @__PURE__ */ l.jsx(de, { id: "runs-apply", size: "xs", disabled: s || !Ui(r), loading: r.pending, onClick: () => {
          m();
        }, children: y("runs.apply") }),
        /* @__PURE__ */ l.jsx(de, { id: "runs-cancel", size: "xs", variant: "default", disabled: r.pending, onClick: () => {
          e.drafts.delete(o), a(), i("#runs-edit");
        }, children: y("runs.cancel") })
      ] })
    ] }) : /* @__PURE__ */ l.jsx(de, { id: "runs-edit", size: "xs", variant: "light", disabled: e.disabled, onClick: u, children: y("runs.edit") })
  ] }) });
}
let kC = 0;
function EC(e, t) {
  return We(`text-runs-${++kC}`, e, /* @__PURE__ */ l.jsx(jC, { ...t }));
}
function RC({ assets: e, value: t, disabled: n = !1, onChange: o, onUpload: r }) {
  Fe();
  const [s, a] = f.useState(null), [i, c] = f.useState(t);
  f.useEffect(() => c(t), [t]);
  const u = e.filter((m) => m.mediaType.startsWith("image/")), d = [
    { value: "", label: y("canvas.backgroundImageNone") },
    ...u.map((m) => ({
      value: m.id,
      label: `${m.path.split("/").at(-1) ?? m.path} (${m.mediaType})`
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
        onChange: (m) => {
          const p = m.currentTarget.value, g = p ? { asset: p, fit: i?.fit ?? "fill" } : null;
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
        onChange: (m) => {
          if (!i) return;
          const p = { ...i, fit: m.currentTarget.value };
          c(p), o(p);
        }
      }
    ),
    /* @__PURE__ */ l.jsxs(Pe, { align: "end", gap: "xs", children: [
      /* @__PURE__ */ l.jsx(
        va,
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
let PC = 0;
function NC(e, t) {
  return We(
    `canvas-image-${++PC}`,
    e,
    /* @__PURE__ */ l.jsx(RC, { ...t })
  );
}
const TC = [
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
function MC({ value: e, disabled: t, onChange: n }) {
  return Fe(), /* @__PURE__ */ l.jsx(
    $n.Group,
    {
      id: "canvas-anchor-group",
      name: "canvas-anchor",
      value: e,
      onChange: (o) => n(o),
      children: /* @__PURE__ */ l.jsx(Ys, { cols: 3, className: "canvas-size-anchor-grid", children: TC.map((o) => /* @__PURE__ */ l.jsx(
        $n,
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
function AC(e, t, n, o) {
  let r = (i, c) => {
  };
  function s() {
    const [i, c] = f.useState(t), [u, d] = f.useState(n);
    return f.useEffect(() => (r = (m, p) => {
      c(m), d(p);
    }, () => {
      r = () => {
      };
    }), []), /* @__PURE__ */ l.jsx(MC, { value: i, disabled: u, onChange: o });
  }
  const a = We("canvas-anchor-picker", e, /* @__PURE__ */ l.jsx(s, {}));
  return { setState: (i, c) => r(i, c), destroy: a };
}
const zo = (e) => typeof e == "function" ? e() : e;
function IC(e) {
  Fe();
  const t = zo(e.label), n = e.title === void 0 ? void 0 : zo(e.title), o = f.useRef(e.value), r = (s) => {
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
      data: e.options.map((s) => ({ value: s.value, label: zo(s.label) })),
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
function LC(e) {
  Fe();
  const t = zo(e.label), n = e.title === void 0 ? void 0 : zo(e.title), o = /* @__PURE__ */ l.jsx(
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
  return e.tooltip ? /* @__PURE__ */ l.jsx(cr, { label: t, openDelay: 350, position: "bottom", withArrow: !0, children: o }) : o;
}
let fc = 0;
function DC(e) {
  Fe();
  const [t, n] = f.useState(e.checked);
  return f.useEffect(() => {
    n(e.checked);
  }, [e.checked]), /* @__PURE__ */ l.jsx(
    on,
    {
      id: e.id,
      label: zo(e.label),
      checked: t,
      disabled: e.disabled,
      classNames: e.className ? { input: e.className } : void 0,
      onChange: (o) => {
        n(o.currentTarget.checked), e.onChange(o.currentTarget.checked);
      }
    }
  );
}
function jr(e, t) {
  return We(`inspector-checkbox-${++fc}`, e, /* @__PURE__ */ l.jsx(DC, { ...t }));
}
function ct(e, t) {
  return We(`inspector-field-${++fc}`, e, /* @__PURE__ */ l.jsx(IC, { ...t }));
}
function rt(e, t) {
  return We(`inspector-button-${++fc}`, e, /* @__PURE__ */ l.jsx(LC, { ...t }));
}
function OC({ state: e, onClose: t }) {
  return Fe(), f.useEffect(() => {
    e.open && document.querySelector("#context-menu button[role=menuitem]:not(:disabled)")?.focus();
  }, [e.open, e.items]), /* @__PURE__ */ l.jsx(
    Jn,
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
      children: /* @__PURE__ */ l.jsx(we, { gap: 4, children: e.items.map((n, o) => n.kind === "separator" ? /* @__PURE__ */ l.jsx(ga, { role: "separator" }, `separator-${o}`) : /* @__PURE__ */ l.jsx(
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
function $C(e) {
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
    }), []), /* @__PURE__ */ l.jsx(OC, { state: a, onClose: () => o({ ...n, open: !1 }) });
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
const _C = {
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
}, zC = {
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
function FC({ title: e, initiallyOpen: t, bodyElement: n }) {
  Fe();
  const [o, r] = f.useState(t ? e : null), s = _C[e], a = s ? y(s) : e;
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
          /* @__PURE__ */ l.jsx("span", { className: "dock-section-icon", children: /* @__PURE__ */ l.jsx("i", { className: `ph ${zC[e] ?? "ph-sliders-horizontal"}`, "aria-hidden": "true" }) }),
          /* @__PURE__ */ l.jsx(ie, { component: "span", className: "dock-section-heading", children: a })
        ] }) }),
        /* @__PURE__ */ l.jsx(Ae.Panel, { children: /* @__PURE__ */ l.jsx("div", { ref: (i) => {
          i && n.parentElement !== i && i.append(n);
        } }) })
      ] })
    }
  );
}
let BC = 0;
function VC(e, t, n) {
  const o = document.createElement("div");
  o.className = "dock-section-host", e.append(o);
  const r = document.createElement("div");
  r.className = "dock-section-body";
  const s = `inspector-section-${++BC}`, a = We(
    s,
    o,
    /* @__PURE__ */ l.jsx(FC, { title: t, initiallyOpen: n, bodyElement: r })
  );
  return {
    body: r,
    destroy() {
      a(), o.remove();
    }
  };
}
function pc(e) {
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
let S = pc(null);
function mc(e) {
  return {
    state: pc(e),
    layerQuery: "",
    historySnapshot: null,
    activeDock: "layers",
    templateDraft: null,
    thumbnail: null
  };
}
const ge = new ZS(), an = new _S(), qi = /* @__PURE__ */ new Map(), mn = [];
an.onSettled = (e) => {
  mn.push({
    label: e.label,
    ok: e.ok,
    superseded: e.superseded,
    at: performance.now() - e.waitedMs,
    waitedMs: e.waitedMs,
    ranMs: e.ranMs,
    previewSettledAt: null
  }), mn.length > 50 && mn.shift(), Gm();
};
function Ki(e, t) {
  cg(e, t);
}
let Xm = !1;
an.onActiveChange = (e) => {
  Xm = e, e ? (og("info"), Ki("ph-circle-notch", "save.working")) : rg() !== "error" && Ki("ph-check-circle", "save.allChangesSaved");
};
function HC() {
  for (let e = mn.length - 1; e >= 0; e--) {
    const t = mn[e];
    if (t && t.previewSettledAt === null) {
      t.previewSettledAt = performance.now();
      break;
    }
  }
  Gm();
}
const WC = new URLSearchParams(window.location.search).has("perf");
window.__assemblashPerf = mn;
function Gm() {
  if (!WC) return;
  let e = document.getElementById("assemblash-perf");
  e || (e = document.createElement("div"), e.id = "assemblash-perf", e.setAttribute(
    "style",
    "position:fixed;bottom:8px;left:8px;z-index:9999;font:11px/1.5 ui-monospace,monospace;background:rgba(0,0,0,.82);color:#eee;padding:6px 9px;border-radius:6px;pointer-events:none;white-space:pre"
  ), document.body.append(e));
  const t = mn[mn.length - 1], n = t && t.previewSettledAt !== null ? `${Math.round(t.previewSettledAt - t.at)}ms` : "…";
  e.textContent = t ? `${t.label}: waited ${t.waitedMs}ms, ran ${t.ranMs ?? "–"}ms, settled ${n}
queue ${an.size}, records ${mn.length}` : "no interactions yet";
}
const hc = "#3366cc";
function UC(e) {
  return typeof e == "string" ? e : null;
}
const Zm = "#111111", Jm = 2, qC = ["rect", "ellipse"];
function KC(e) {
  const t = e.clip;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t.shape;
    if (typeof n == "string") return n;
  }
  return null;
}
function cd(e) {
  const t = e.clip;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t.cornerRadius;
    if (typeof n == "number") return n;
  }
  return 0;
}
function YC(e) {
  if (e.type !== "image") return null;
  const t = e.crop;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t, o = n.x, r = n.y, s = n.width, a = n.height;
    if (typeof o == "number" && typeof r == "number" && typeof s == "number" && typeof a == "number")
      return { x: o, y: r, width: s, height: a };
  }
  return null;
}
function XC(e) {
  return e.type !== "image" && e.type !== "svg" ? null : (S.document?.assets ?? []).find((t) => t.id === e.asset) ?? null;
}
let St = null, gc = 0, cn = null, to = [], Vt = null, Dr = null;
function Z(e) {
  const t = document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function ud(e) {
  const t = document.createElement("span");
  return t.dataset.i18n = e, t.textContent = y(e), t;
}
const ft = XS();
let Or = "", es = null, ts = "layers";
const GC = gC(Z("structure-panel"), {
  document: null,
  selectedIds: [],
  query: Or,
  history: es,
  dock: ts
}, {
  setQuery(e) {
    Or = e, Lt();
  },
  select(e, t) {
    S.selection = t ? S.selection.includes(e) ? S.selection.filter((n) => n !== e) : [...S.selection, e] : [e], Lt(), mt(), pt(), window.matchMedia("(max-width: 720px)").matches && vc()?.type !== "text" && yo(!1);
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
    Hr();
  },
  undo() {
    E.undo.click();
  },
  redo() {
    E.redo.click();
  },
  showDock(e) {
    mr(e);
  },
  contextMenu(e, t, n) {
    mt(), pt(), Wr(t, n);
  }
});
Rg(() => E.canvas.dataset.view !== "moving" && E.canvas.dataset.view !== "loading" && !S.drag && !cn && !S.editingText && !E.overlay.querySelector(".selection-marquee"));
Pg(() => an.active);
const Zt = $C(Z("context-menu-root")), E = {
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
sg(
  E.statusChromeRoot,
  (e) => {
    oh(e);
  },
  (e) => {
    window.localStorage.setItem("assemblash-update-banner-v1", e), $d(null);
  }
);
ag(Z("agents-indicator-root"));
const Un = nC({
  openProject: (e) => Ah(e),
  search: () => {
    Re("search", async () => {
      await hr();
    });
  },
  openPageSet: (e) => {
    Ke(), Re("open page set", () => _j(e));
  },
  openChanged: (e) => {
    const t = E.projectMenu.parentElement, n = E.projectMenu.contains(document.activeElement);
    t.toggleAttribute("data-open", e), E.projectAdd.setAttribute("aria-expanded", String(e)), !e && n && E.projectAdd.focus();
  }
}, document.querySelector(".project-combobox"));
E.projectAdd.addEventListener("click", () => Un.setOpen());
E.projectMenu.addEventListener("keydown", (e) => {
  e.key !== "Escape" || !E.projectMenu.parentElement.hasAttribute("data-open") || (e.preventDefault(), e.stopPropagation(), Un.setOpen(!1), E.projectAdd.focus());
});
E.projectMenu.addEventListener("focusout", (e) => {
  if (!E.projectMenu.parentElement.hasAttribute("data-open")) return;
  const t = e.relatedTarget;
  !(t instanceof Node) || E.projectMenu.contains(t) || E.projectAdd.contains(t) || Un.setOpen(!1);
});
const ZC = HS(), Qm = qS();
function ns(e, t, n, o) {
  ZC.request(e, t, n, o);
}
function ye(e, t = "info") {
  fg(e, t);
}
const Zn = { families: [], faces: [] }, Cn = /* @__PURE__ */ new Map();
let dd = "";
async function Re(e, t) {
  await an.enqueue({ label: e, coalesceKey: null, run: t, onError: (n) => rn(e, n) });
}
const JC = {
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
function Aa(e) {
  const t = $m(e);
  if (t) return t;
  const n = JC[e.code];
  return n ? y(n) : `${e.message} (${e.code})`;
}
function rn(e, t) {
  Ki("ph-warning-circle", "save.needsAttention"), t instanceof yt ? ye(Aa(t), "error") : ye(y("errors.unexpected", { message: String(t) }), "error");
}
Z("add-template-section").append(Z("templates-mantine-mount"));
const Tt = aC({
  project: () => S.project,
  document: () => S.document,
  say: ye,
  guard: Re,
  refresh: () => Ve()
}), Go = $S({
  project: () => S.project,
  document: () => S.document,
  say: ye,
  guard: Re,
  refresh: () => Ve(),
  fontsChanged: (e) => {
    Zn.families = [...e.families], Zn.faces = [...e.faces], pt();
  }
}, Z("fonts-mantine-mount")), QC = iS({
  project: () => S.project,
  document: () => S.document,
  pageSet: () => {
    const e = ge.active?.group;
    return e ? { set: e.set, count: e.count } : null;
  },
  say: ye,
  guard: Re
}), ej = BS({
  create: async (e, t, n, o) => {
    let r = !1;
    return await Re("create", async () => {
      await dg(e, t, n, o, e), await hr(e), ye(y("projects.created", { id: e })), r = !0;
    }), r;
  }
}), eh = Q0({ say: ye });
E.agents.addEventListener("click", () => {
  ft.isOpen() && ft.close();
}, { capture: !0 });
const th = "assemblash-follow-v1";
function Yi() {
  return window.localStorage.getItem(th) !== "off";
}
function tj(e = "settings-agents") {
  E.settingFollow.checked = Yi();
  const t = fl(), n = t === "pseudo" ? "en" : t;
  E.settingLanguage.value = n, ft.open(e, { follow: Yi(), language: n });
}
E.settings.addEventListener("click", () => tj());
E.settingLanguage.value = fl();
E.settingLanguage.addEventListener("change", () => {
  fv(E.settingLanguage.value);
});
cv(() => {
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
  const e = E.canvasImage.dataset.previewName;
  e && (E.canvasImage.alt = y("canvas.previewAlt", { name: e })), S.document && (E.version.textContent = ke(Le(S.document)), ll(
    `${ke(Math.round(S.document.canvas.width))} × ${ke(Math.round(S.document.canvas.height))}`
  ), Vr());
});
E.settingFollow.addEventListener("change", () => {
  window.localStorage.setItem(th, E.settingFollow.checked ? "on" : "off");
});
E.settingsFontsOpen.addEventListener("click", () => {
  ft.close(), Re("fonts", () => za(!0));
});
const nj = "assemblash-update-banner-v1";
async function nh() {
  let e;
  try {
    e = await gg();
  } catch {
    return;
  }
  E.settingUpdateCheck.checked = e.consent === "notify", Dd(e.consent === null);
  const t = window.localStorage.getItem(nj), n = e.newer && !!e.latest && t !== e.latest;
  $d(n && e.latest ? {
    version: e.latest,
    text: y("updates.versionAvailable", { latest: e.latest, current: e.current }),
    notesUrl: e.notesUrl ?? null
  } : null);
}
async function oh(e) {
  try {
    const t = await ug(e);
    Dd(t.consent === null), E.settingUpdateCheck.checked = t.consent === "notify", ye(t.consent === "notify" ? y("updates.checkOn") : y("updates.checkOff"));
  } catch (t) {
    rn(y("updates.saveChoiceFailed"), t), nh();
  }
}
E.settingUpdateCheck.addEventListener("change", () => {
  oh(E.settingUpdateCheck.checked ? "notify" : "off");
});
E.settingsForm.addEventListener("submit", (e) => {
  e.submitter?.value === "cancel" && ft.close();
});
function vc() {
  if (!S.document || S.selection.length !== 1) return null;
  const e = S.selection[0];
  return He(De(S.document)).find(({ layer: t }) => t.id === e)?.layer ?? null;
}
function Bt() {
  if (!S.document) return [];
  const e = new Set(S.selection);
  return He(De(S.document)).map(({ layer: t }) => t).filter((t) => e.has(t.id));
}
function Zo(e, t = !1) {
  const n = Ns(e);
  if (n && (!t || e.protected || e.readOnly)) return n;
  if (!S.document) return null;
  const o = He(De(S.document));
  let r = o.find((s) => s.layer.id === e.id)?.parent;
  for (; r; ) {
    const s = o.find((i) => i.layer.id === r);
    if (!s) break;
    const a = Ns(s.layer);
    if (a) return a;
    r = s.parent;
  }
  return null;
}
function st(e) {
  return Zo(e) === null;
}
function Xi() {
  if (!S.document || S.selection.length === 0) return !1;
  const e = He(De(S.document)), t = new Set(S.selection);
  return S.selection.every((n) => {
    const o = e.find((s) => s.layer.id === n);
    if (!o || !st(o.layer) || !xc(e, o.parent) || o.layer.transform.width <= 0 || o.layer.transform.height <= 0) return !1;
    let r = o.parent;
    for (; r; ) {
      if (t.has(r)) return !1;
      r = e.find((s) => s.layer.id === r)?.parent ?? null;
    }
    return !0;
  });
}
function oj(e, t) {
  let n = 0, o = { x: 0, y: 0 };
  const r = () => {
    window.clearTimeout(n), n = 0;
  };
  e.addEventListener("pointerdown", (s) => {
    s.pointerType !== "touch" && s.pointerType !== "pen" || (o = { x: s.clientX, y: s.clientY }, n = window.setTimeout(() => {
      Wr(o.x, o.y), navigator.vibrate?.(20);
    }, 550));
  }), e.addEventListener("pointermove", (s) => {
    Math.hypot(s.clientX - o.x, s.clientY - o.y) > 8 && r();
  }), e.addEventListener("pointerup", r), e.addEventListener("pointercancel", r);
}
let fd = null, Gi;
const rh = "assemblash-pan-hint-v1";
function rj() {
  try {
    return window.sessionStorage.getItem(rh) !== null;
  } catch {
    return !1;
  }
}
function sj() {
  window.clearTimeout(Gi), E.canvasHints.hidden = !0;
  try {
    window.sessionStorage.setItem(rh, "panned");
  } catch {
  }
}
function aj() {
  !S.project || fd === S.project || rj() || (fd = S.project, E.canvasHints.hidden = !1, window.clearTimeout(Gi), Gi = window.setTimeout(() => {
    E.canvasHints.hidden = !0;
  }, 5e3));
}
let Zi = 0;
async function Ve() {
  if (Ke(), !S.project) return;
  const e = ++Zi, t = await tr(S.project);
  e !== Zi || !S.project || vo(t);
}
function vo(e) {
  const t = S.drag?.mode === "resize" ? S.drag : cn;
  t && (e.id !== S.document?.id || Le(e) !== t.version) && Ke(), e !== md && (md = e, fo += 1, Bd()), S.document = e, zd(S.project, e), S.selection = S.selection.filter(
    (r) => He(De(e)).some(({ layer: s }) => s.id === r)
  ), E.version.textContent = ke(Le(e)), E.canvasEmpty.hidden = !0, E.canvas.hidden = !1, E.canvasControlsRoot.hidden = !1, aj(), ll(
    `${ke(Math.round(e.canvas.width))} × ${ke(Math.round(e.canvas.height))}`
  ), S.slots = e.slots ?? [], Vt !== null && Le(e) !== Vt && At();
  const n = `${S.project ?? ""}
${e.canvas.width}
${e.canvas.height}`, o = n !== Qi;
  Qi = n, Vr(), ih(), o ? _n() : dh(), Lt(), mt(), pt(), ij().catch((r) => rn("presets", r)), xj().catch((r) => rn("history", r));
}
let Ji = 0;
async function ij() {
  if (!S.project) return;
  const e = ++Ji, t = await kg(S.project);
  e === Ji && (S.presets = t);
}
const lj = 110, sh = 96, cj = 96;
let Ht = null, hn = 0, Fo = 0, ah = 1, $r = { x: 0, y: 0 }, yc = null, Do = null, Qi = null;
function Pt() {
  E.canvas.dataset.view = Ht !== null || Fo !== 0 ? "moving" : Ia.pendingKey !== null || En.pendingKey !== null ? "loading" : "settled";
}
const Ia = new Fm({ onIdle: Pt }), En = new Fm({ onIdle: Pt });
let pd = 0, bc = null, fo = 0, md = null, _r = !1, hd = null, no = null, oo = null;
async function uj() {
  await Promise.all([Ia.idle(), En.idle()]);
}
function ih() {
  if (!S.project || !S.document) return;
  const e = S.project, t = Le(S.document), n = fo, o = ur();
  bc = o, pd += 1, Ia.request(`${e}
${t}
${o}
${pd}`, async (r) => {
    let s;
    try {
      s = await so(Pr(e, t, o, { encode: "fast" }), r);
    } catch (c) {
      !r.aborted && !Fd(c) && rn("preview", c);
      return;
    }
    const a = S.document;
    if (r.aborted || S.project !== e || !a || fo !== n) {
      URL.revokeObjectURL(s);
      return;
    }
    const i = E.canvasImage.src;
    E.canvasImage.src = s, i.startsWith("blob:") && URL.revokeObjectURL(i), no = { project: e, revision: n, scale: o }, !S.drag && (Vt === null || t >= Vt) && At(), E.canvasImage.dataset.previewName = a.name ?? e, E.canvasImage.alt = y("canvas.previewAlt", { name: a.name ?? e }), oo && !ch() && Da(), uh(), HC();
  }), Pt();
}
function dj() {
  !S.document || ur() === bc || ih();
}
function wc() {
  const e = window.getComputedStyle(E.stage), t = (n) => {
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
function os(e = wc()) {
  if (!S.document) return 1;
  const t = Math.max(1, E.stageViewport.clientWidth - e.left - e.right), n = Math.max(1, E.stageViewport.clientHeight - e.top - e.bottom);
  return Math.min(
    t / S.document.canvas.width,
    n / S.document.canvas.height,
    1
  );
}
function La() {
  return S.zoom ?? os();
}
function ur() {
  if (!S.document) return 1;
  const e = Math.max(1, window.devicePixelRatio || 1);
  return vS(S.document.canvas, La() * e);
}
function lh() {
  return ah * (window.devicePixelRatio || 1);
}
function ch() {
  return !_r || !S.document || E.canvas.hidden ? !1 : yS(ur(), lh());
}
function Da() {
  const e = oo;
  oo = null, e && (e.image.remove(), URL.revokeObjectURL(e.url));
}
function uh() {
  const e = oo;
  if (!e) return;
  const t = S.document !== null && e.project === S.project && e.revision === fo, n = no !== null && no.project === e.project && no.revision === e.revision;
  e.image.hidden = !(t || n);
}
function gd() {
  _r && (_r = !1, console.warn("the engine does not render preview regions; the editor shows the whole-canvas preview only"), Da());
}
function dh() {
  if (!S.project || !S.document || E.canvas.hidden || !ch()) {
    En.cancel();
    const d = S.document ? ur() : 0;
    (!_r || !S.document || E.canvas.hidden || no !== null && no.scale >= d) && Da(), Pt();
    return;
  }
  const e = S.project, t = { width: S.document.canvas.width, height: S.document.canvas.height }, n = Le(S.document), o = fo, r = window.devicePixelRatio || 1, s = lh(), a = bS(t, Sh(E.canvas), Br()), i = a && wS(t, a, s, Math.round(cj * r));
  if (!a || !i) {
    En.cancel(), Pt();
    return;
  }
  const c = oo;
  if (c && c.project === e && c.revision === o && Math.abs(c.region.scale - i.scale) <= i.scale * 1e-9 && xS(c.region, a, t, 0.5 / i.scale)) {
    En.cancel(), Pt();
    return;
  }
  const u = [e, o, i.scale, i.x, i.y, i.w, i.h].join(`
`);
  if (u === hd) {
    En.cancel(), Pt();
    return;
  }
  En.request(u, async (d) => {
    let m;
    try {
      const x = await Ur(
        Pr(e, n, i.scale, { region: i, encode: "fast" }),
        d
      ), j = jS(new Uint8Array(await x.slice(0, 24).arrayBuffer()));
      if (j && !Ju(j, i.pixels)) {
        gd();
        return;
      }
      m = URL.createObjectURL(x);
    } catch (x) {
      if (d.aborted || Fd(x)) return;
      x instanceof yt && x.code === "previewTooLarge" ? hd = u : rn("preview", x);
      return;
    }
    const p = document.createElement("img");
    p.id = "canvas-region", p.alt = "", p.draggable = !1, p.src = m;
    const g = await p.decode().then(() => !0, () => !1), h = d.aborted || S.project !== e || !S.document || fo !== o, v = g && Ju({ width: p.naturalWidth, height: p.naturalHeight }, i.pixels);
    if (g && !v && gd(), h || !v) {
      URL.revokeObjectURL(m);
      return;
    }
    p.style.left = `${i.x / t.width * 100}%`, p.style.top = `${i.y / t.height * 100}%`, p.style.width = `${i.w / t.width * 100}%`, p.style.height = `${i.h / t.height * 100}%`, p.dataset.version = String(n), p.dataset.scale = String(i.scale), p.dataset.region = [i.x, i.y, i.w, i.h].join(",");
    const w = oo;
    oo = { project: e, revision: o, region: i, url: m, image: p }, uh(), E.canvasImage.after(p), w && (w.image.remove(), URL.revokeObjectURL(w.url));
  }), Pt();
}
function fj() {
  dj(), dh();
}
function Lt() {
  GC.setSnapshot({
    document: S.document,
    selectedIds: S.selection,
    query: Or,
    history: es,
    dock: ts,
    thumbnails: pj()
  });
}
let vd = null, yd = null;
function pj() {
  return S.project !== vd && (vd = S.project, Ng(S.project)), !S.project || !S.document || (S.document !== yd && (yd = S.document, Bd()), He(De(S.document)).length > Tg) ? null : {
    project: S.project,
    version: Le(S.document),
    canvas: { width: S.document.canvas.width, height: S.document.canvas.height }
  };
}
function zr(e, t) {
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
function xc(e, t) {
  let n = t;
  for (; n; ) {
    const o = e.find((r) => r.layer.id === n);
    if (!o || o.layer.transform.flipHorizontal || o.layer.transform.flipVertical) return null;
    n = o.parent;
  }
  return zr(e, t);
}
function mt() {
  if (E.overlay.replaceChildren(), !S.document) return;
  const { width: e, height: t } = S.document.canvas, n = He(De(S.document)), o = n.flatMap(({ layer: c, parent: u }) => {
    const d = xc(n, u);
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
      d.shiftKey || d.ctrlKey || d.metaKey ? S.selection = S.selection.includes(c.layer.id) ? S.selection.filter((m) => m !== c.layer.id) : [...S.selection, c.layer.id] : S.selection.includes(c.layer.id) || (S.selection = [c.layer.id]), Lt(), pt(), mt();
    }), u.addEventListener("dblclick", (d) => {
      d.stopPropagation(), c.layer.type === "text" && Jo(c.layer);
    }), u.addEventListener("contextmenu", (d) => {
      d.preventDefault(), S.selection.includes(c.layer.id) || (S.selection = [c.layer.id]), Lt(), pt(), mt(), Wr(d.clientX, d.clientY);
    }), oj(u), E.overlay.append(u);
  }
  const r = o.filter(({ layer: c }) => S.selection.includes(c.id));
  if (r.length === 0) return;
  vh(r.map(({ layer: c }) => c.id));
  const s = r.length === 1 ? {
    x: r[0].x,
    y: r[0].y,
    width: r[0].width,
    height: r[0].height
  } : cc(r.map((c) => ({
    x: c.x,
    y: c.y,
    width: c.width,
    height: c.height,
    rotation: c.layer.transform.rotation ?? 0
  }))), a = document.createElement("div");
  if (a.className = "handle-box", a.style.left = `${s.x / e * 100}%`, a.style.top = `${s.y / t * 100}%`, a.style.width = `${s.width / e * 100}%`, a.style.height = `${s.height / t * 100}%`, a.style.transformOrigin = "center", r.length === 1 && (a.style.transform = `rotate(${r[0]?.layer.transform.rotation ?? 0}deg)`), a.dataset.ids = S.selection.join(","), a.addEventListener("contextmenu", (c) => {
    c.preventDefault(), c.stopPropagation(), Wr(c.clientX, c.clientY);
  }), r.every(({ layer: c }) => st(c))) {
    a.addEventListener("pointerdown", (u) => hi(u, r, s, "move")), a.addEventListener("dblclick", (u) => {
      u.stopPropagation();
      const d = r.length === 1 && r[0]?.layer.type === "text" ? r[0].layer : null;
      d && Jo(d);
    }), Xi() || (a.title = y("canvas.resizeUnavailable"));
    for (const u of Xi() ? ["nw", "n", "ne", "e", "se", "s", "sw", "w"] : []) {
      const d = document.createElement("button");
      d.type = "button", d.className = `resize-handle handle-${u}`, d.dataset.handle = u, d.dataset.resizeHandle = u, d.setAttribute("aria-label", y("canvas.resizeHandle", { handle: u })), d.title = y("canvas.resizeHelp"), d.setAttribute("aria-description", d.title), d.dataset.i18nAttr = "title:canvas.resizeHelp;aria-description:canvas.resizeHelp", d.addEventListener("pointerdown", (m) => {
        m.stopPropagation(), hi(m, r, s, "resize", u);
      }), a.append(d);
    }
    const c = document.createElement("button");
    c.type = "button", c.className = "rotation-handle", c.setAttribute("aria-label", y("canvas.rotateSelection")), c.dataset.i18nAttr = "aria-label:canvas.rotateSelection", c.innerHTML = '<i class="ph ph-arrow-clockwise" aria-hidden="true"></i>', c.addEventListener("pointerdown", (u) => {
      u.stopPropagation(), hi(u, r, s, "rotate");
    }), a.append(c);
  } else
    a.classList.add("guarded"), a.title = r.map(({ layer: c }) => Zo(c)).filter(Boolean).join("; ");
  E.overlay.append(a);
}
function mj(e) {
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
      s = M, P();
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
      a = M, P();
    },
    onCommit: () => {
    }
  }));
  const c = n.querySelector("#canvas-transparent-mount"), u = n.querySelector("#canvas-size-anchor-grid"), d = n.querySelector(".canvas-anchor-fieldset"), m = n.querySelector("#canvas-apply-mount");
  let p = t.background ?? "#ffffff", g = t.backgroundImage ?? null, h = t.background == null, v = "top-left";
  Ps(
    n.querySelector("#canvas-background-paint"),
    "canvas-background",
    y("common.background"),
    p,
    !1,
    (M) => {
      p = M, h = !1, j(), P();
    }
  );
  const w = () => ({
    id: "canvas-transparent",
    label: () => y("canvas.transparentBackground"),
    checked: h,
    onChange(M) {
      h = M, P();
    }
  });
  let x = jr(c, w());
  Se.push(() => x());
  function j() {
    dl(() => {
      x(), x = jr(c, w());
    });
  }
  const C = AC(u, v, !0, (M) => {
    v = M, P();
  });
  Se.push(C.destroy), Se.push(NC(n.querySelector("#canvas-background-image-mount"), {
    assets: S.document.assets ?? [],
    value: g,
    onChange(M) {
      g = M, ue(M ? "set canvas background image" : "clear canvas background image", M ? { op: "updateCanvas", backgroundImage: M } : { op: "updateCanvas", clearBackgroundImage: !0 });
    },
    onUpload(M) {
      const D = S.project;
      D && Re("upload canvas background image", async () => {
        const b = await al(D, M), T = {
          op: "updateCanvas",
          backgroundImage: { asset: b.asset.id, fit: g?.fit ?? "fill" }
        }, $ = await Vn(D, T, b.version);
        ye(y("status.editDone", { version: $.version })), $.document ? vo($.document) : await Ve();
      });
    }
  })), Se.push(rt(m, {
    id: "canvas-apply",
    type: "submit",
    label: () => y("canvas.applyChanges"),
    className: "primary",
    disabled: !0,
    onMount: (M) => {
      i = M, P();
    },
    onClick: () => {
    }
  }));
  const k = () => !!(s && a && (Number(s.value) !== t.width || Number(a.value) !== t.height));
  function P() {
    if (!(!s || !a || !i)) {
      for (const M of [s, a])
        M.setCustomValidity(Number.isFinite(M.valueAsNumber) && M.valueAsNumber > 0 ? "" : y("canvas.invalidDimension"));
      d.disabled = !k(), C.setState(v, !k()), i.disabled = !k() && bd(h ? null : p, t.background ?? null);
    }
  }
  n.addEventListener("input", P), n.addEventListener("change", P), n.addEventListener("submit", (M) => {
    if (M.preventDefault(), P(), !i || i.disabled || !n.reportValidity() || !s || !a) return;
    const D = h ? null : p, b = {
      op: "updateCanvas",
      ...k() ? { width: Number(s.value), height: Number(a.value), anchor: v } : {},
      ...bd(D, t.background ?? null) ? {} : { background: D }
    };
    i.disabled = !0, ue("update canvas", b);
  }), P(), e.append(n);
}
function Fr(e, t) {
  const n = VC(
    e,
    t,
    !["Clip and mirror", "Appearance", "Effects", "Presets", "Slots"].includes(t)
  );
  return ph.push(n.destroy), n.body;
}
const fh = [], Se = [], ph = [];
let Nn = 0;
function Ps(e, t, n, o, r, s, a, i, c = !1) {
  Se.push(bC(e, { id: t, label: n, value: o, disabled: r, onCommit: s, className: a, clear: i, compact: c }));
}
function bd(e, t) {
  return JSON.stringify(e) === JSON.stringify(t);
}
function wd(e, t) {
  const n = LS({ store: () => Zn }, (o) => {
    ue("change font", { op: "update", id: e.id, fontFamily: o });
  });
  return fh.push(n), n.setFamily(e.fontFamily), n.setDisabled(t), n;
}
let xd = "";
function hj(e) {
  const t = e.map((n) => n.id).join(",");
  t !== xd && e.length === 1 && e[0]?.type === "text" && (mr("properties"), window.matchMedia("(max-width: 720px)").matches && !Bo() && yo(!0)), xd = t;
}
function pt() {
  dl(gj);
}
function gj() {
  for (const b of fh.splice(0)) b.destroy();
  for (const b of Se.splice(0)) b();
  for (const b of ph.splice(0)) b();
  Hi(E.inspector), Hi(E.advancedInspector), E.inspector.replaceChildren(), E.advancedInspector.replaceChildren();
  let e = E.advancedInspector;
  const t = (b) => (e = Fr(E.advancedInspector, b), e), n = Bt(), o = n.length === 1 ? n[0] ?? null : null;
  hj(n);
  const r = n.map((b) => b.id).join(",");
  if (r !== dd && (Cn.clear(), dd = r), E.deleteLayer.disabled = n.length === 0 || n.some((b) => !st(b)), E.groupLayers.disabled = n.length < 2 || n.some((b) => !st(b)), Ec(n), E.inspector.hidden = n.length === 0, n.length === 0) {
    const b = document.createElement("p");
    if (b.className = "empty-panel-copy", b.dataset.i18n = S.document ? "editor.setCanvasHint" : "editor.openProjectHint", b.textContent = y(S.document ? "editor.setCanvasHint" : "editor.openProjectHint"), e.append(b), S.document) {
      const T = Fr(E.advancedInspector, "Canvas");
      mj(T);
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
    b.className = "toolbar-field toolbar-font", b.append(ud("editor.fontFamily")), b.firstElementChild?.classList.add("sr-only");
    const T = wd(o, s);
    b.append(T.root), E.inspector.append(b);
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
    })), E.inspector.append($);
    const F = document.createElement("div");
    F.className = "toolbar-paint", Ps(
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
    ), E.inspector.append(F);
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
      }, s, "icon-button toolbar-icon", (R) => {
        const N = (o.align ?? "left") === z;
        R.dataset.textAlign = z, R.classList.toggle("selected", N), R.setAttribute("aria-pressed", String(N));
      }, !0);
      E.inspector.append(A);
    }
    const B = document.createElement("span");
    B.className = "toolbar-divider", E.inspector.append(B);
  } else {
    const b = document.createElement("span");
    b.className = "selection-label", n.length === 1 ? b.textContent = o?.type ?? y("editor.layerGeneric") : (b.dataset.i18nCount = "editor.layerCount", b.dataset.count = String(n.length), b.textContent = Rt("editor.layerCount", n.length)), E.inspector.append(b);
  }
  const c = n.map((b) => b.id);
  if (E.inspector.append(
    i("editor.centreHorizontally", "ph-align-center-horizontal", () => {
      ue("centre horizontally", { op: "centerOnCanvas", ids: c, axis: "horizontal" });
    }, s, "toolbar-action toolbar-compact"),
    i("editor.centreVertically", "ph-align-center-vertical", () => {
      ue("centre vertically", { op: "centerOnCanvas", ids: c, axis: "vertical" });
    }, s, "toolbar-action toolbar-compact"),
    i("position.title", "ph-bounding-box", () => zn(), !1, "toolbar-action position-button")
  ), c.length > 1 && E.inspector.append(i("layers.groupButton", "ph-stack", () => {
    ue("group", { op: "group", ids: c });
  })), E.inspector.append(i("editor.duplicate", "ph-copy", () => {
    Ct("duplicate", c.map((b) => ({ op: "duplicate", id: b })));
  })), !o) {
    const b = document.createElement("p");
    b.className = "empty-panel-copy";
    const T = n.filter((F) => F.type === "text"), $ = T.length > 1 && new Set(T.map((F) => F.fontFamily)).size > 1;
    b.dataset.i18n = $ ? "properties.mixedFonts" : "editor.selectionCountHint", b.textContent = $ ? y("properties.mixedFonts") : y("editor.selectionCountHint", { count: n.length }), e.append(b);
    return;
  }
  const u = Zo(o);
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
        const R = $(A);
        R && ue(`change ${y(b)}`, R);
      }
    })), e.append(V);
  }, m = (b, T, $, F, B, z = !1) => {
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
  }, p = (b, T, $, F, B) => {
    const z = document.createElement("div");
    z.className = "field paint-field", Ps(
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
      onClick: () => Jo(o)
    })), e.append(b);
    const T = Zn.families.includes(o.fontFamily), $ = document.createElement("div");
    $.className = "current-font-summary";
    const F = document.createElement("strong");
    F.className = "current-font-family", F.textContent = o.fontFamily;
    const B = document.createElement("span");
    if (B.className = "current-font-face", B.textContent = `${o.fontWeight ?? 400} · ${o.fontStyle ?? "normal"} · ${o.fontSize} px`, $.append(F, B), T) {
      const I = document.createElement("span");
      I.className = "current-font-specimen";
      const _ = Zn.faces.find(
        (H) => H.family === o.fontFamily && H.weight === (o.fontWeight ?? 400) && H.style === (o.fontStyle ?? "normal")
      );
      if (_)
        Vm(I, _);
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
          Re("fonts", () => za(!0));
        }
      })), $.append(I, _);
    }
    e.append($);
    const z = document.createElement("label");
    z.className = "field", z.append(ud("properties.font"));
    const L = wd(o, u !== null);
    z.append(L.root), e.append(z), d("properties.fontSize", String(o.fontSize), (I) => ({ op: "update", id: o.id, fontSize: Number(I) })), d("properties.lineHeight", String(o.lineHeight ?? 1.2), (I) => ({ op: "update", id: o.id, lineHeight: Number(I) })), d("properties.paragraphSpacing", String(o.paragraphSpacing ?? 0), (I) => ({ op: "update", id: o.id, paragraphSpacing: Number(I) }));
    const V = Hm(o.fontFamily, Zn.faces);
    if (V.length) {
      const I = o.fontWeight ?? 400, _ = o.fontStyle ?? "normal", H = [.../* @__PURE__ */ new Set([
        ...V.filter((W) => W.style === _).map((W) => W.weight),
        I
      ])].sort((W, X) => W - X);
      m(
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
    const A = o.fontStyle ?? "normal", R = o.fontWeight ?? 400, N = V.filter((I) => I.weight === R).map((I) => I.style === "oblique" ? "italic" : I.style), O = V.length ? [.../* @__PURE__ */ new Set([...N, A])] : [A];
    if (m(
      "properties.style",
      "font-style",
      o.fontStyle ?? "normal",
      O.map((I) => ({ value: I, label: I })),
      (I) => {
        ue("change font style", { op: "update", id: o.id, fontStyle: I });
      }
    ), m(
      "properties.verticalAlign",
      "vertical-align",
      o.verticalAlign ?? "top",
      ["top", "middle", "bottom"].map((I) => ({ value: I, label: I })),
      (I) => {
        ue("change vertical align", { op: "update", id: o.id, verticalAlign: I });
      }
    ), p(
      "properties.colour",
      "text-fill",
      o.color ?? "#000000",
      (I) => ({ op: "update", id: o.id, color: I })
    ), p(
      "properties.strokeColour",
      "text-stroke",
      o.stroke?.color ?? "#000000",
      (I) => ({ op: "update", id: o.id, stroke: { color: I, width: o.stroke?.width ?? 1 } }),
      { className: "text-stroke-none", disabled: !o.stroke, onClear: () => {
        ue("clear text stroke", { op: "update", id: o.id, stroke: null });
      } }
    ), d("properties.strokeWidth", String(o.stroke?.width ?? 1), (I) => ({ op: "update", id: o.id, stroke: { color: o.stroke?.color ?? "#000000", width: Number(I) } })), S.project && S.document) {
      const I = jd(S.project, S.document, o), _ = document.createElement("div");
      e.append(_), Se.push(EC(_, {
        capture: I,
        layer: o,
        drafts: qi,
        disabled: u !== null,
        fonts: { store: () => Zn },
        submit: Cj,
        reload: async () => {
          const H = await an.outcome("reload runs", async () => {
            if (S.project !== I.project || S.document?.id !== I.document) throw new Error(y("runs.notSent"));
            const W = await tr(I.project);
            if (S.project !== I.project || S.document?.id !== I.document) throw new Error(y("runs.notSent"));
            const X = He(De(W)).find((ee) => ee.layer.id === I.layer)?.layer;
            if (!X || X.type !== "text") throw new Error(y("runs.notSent"));
            qi.set(dc(I), Ym(jd(I.project, W, X))), vo(W);
          });
          return H.status === "refused" ? String(H.error) : null;
        }
      }));
    }
  }
  t("Transform");
  const g = document.createElement("div");
  g.className = "property-grid";
  const h = (b, T, $) => {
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
  if (h("properties.x", String(v.x), (b) => Sd(o, Number(b), v.y)), h("properties.y", String(v.y), (b) => Sd(o, v.x, Number(b))), h("properties.width", String(v.width), (b) => Cd(o, Number(b), v.height)), h("properties.height", String(v.height), (b) => Cd(o, v.width, Number(b))), h("properties.rotation", String(v.rotation ?? 0), (b) => ({ op: "rotate", id: o.id, degrees: Number(b) })), h("properties.opacity", String(o.opacity ?? 1), (b) => ({ op: "update", id: o.id, opacity: Number(b) })), e.append(g), (o.type === "image" || o.type === "svg") && (e = t("Media"), m(
    "properties.fit",
    "layer-fit",
    o.fit ?? "fill",
    Xg.map((b) => ({ value: b, label: b })),
    (b) => {
      ue("change fit", { op: "update", id: o.id, fit: b });
    }
  ), o.type === "image")) {
    const b = YC(o), T = XC(o), $ = T?.width ?? null, F = T?.height ?? null, B = typeof $ == "number" && $ > 0 && typeof F == "number" && F > 0, z = document.createElement("p");
    z.className = "hint";
    const L = B ? "canvas.cropAvailableHint" : "canvas.cropUnavailableHint";
    z.dataset.i18n = L, z.textContent = y(L), e.append(z);
    const V = b ?? { x: 0, y: 0, width: $ ?? 0, height: F ?? 0 }, A = (I, _, H, W) => {
      d(I, String(H), (X) => W(Number(X)), "number", void 0, _, !B);
    }, R = (I) => !Number.isFinite(I.x) || !Number.isFinite(I.y) || !(I.width > 0) || !(I.height > 0) ? null : { op: "update", id: o.id, crop: I };
    A("canvas.cropX", "crop-x", V.x, (I) => R({ ...V, x: I })), A("canvas.cropY", "crop-y", V.y, (I) => R({ ...V, y: I })), A("canvas.cropWidth", "crop-width", V.width, (I) => R({ ...V, width: I })), A("canvas.cropHeight", "crop-height", V.height, (I) => R({ ...V, height: I }));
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
  const w = Mg(o);
  if (w) {
    e = t("Generated");
    const b = document.createElement("p");
    if (b.className = "hint", b.dataset.i18n = "generated.inspectorHint", b.textContent = y("generated.inspectorHint"), e.append(b), w.kind === "chart") {
      const F = typeof w.spec.type == "string" ? w.spec.type : "bar";
      m(
        "generated.chartType",
        "generated-layer-chart-type",
        F,
        Id.map((B) => ({ value: B, label: y(Um[B]) })),
        (B) => {
          B !== F && Re("change chart type", async () => {
            if (!S.project || !S.document) return;
            const z = await Hc(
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
      onClick: () => Qm.replace(w.kind, w.spec, (F) => Dh("replace generated spec", async () => {
        if (!S.project || !S.document || !("spec" in F)) return;
        const B = await Hc(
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
    const b = Ld(o), T = o.stroke?.color ?? Zm, $ = o.stroke?.width ?? Jm, F = (I, _, H, W, X, ee) => {
      const re = document.createElement("div");
      re.className = "field shape-field";
      const Q = document.createElement("span");
      Q.dataset.i18n = I, Q.textContent = y(I);
      const J = document.createElement("span");
      J.className = "shape-paint", Ps(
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
      o.fill ?? hc,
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
      String(Ag(o)),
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
        _ instanceof yt ? Aa(_) : String(_)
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
    const R = document.createElement("div");
    R.className = "field shape-field shape-dash-row";
    const N = (o.stroke?.dashArray ?? []).join(", ");
    Se.push(ct(R, {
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
        if (H.length > Wc) {
          Cn.set("dash", y("canvas.dashMaxError", { count: Wc })), pt();
          return;
        }
        const W = {
          ...o.stroke ?? { color: T, width: $ },
          dashArray: H.length ? H : null
        };
        ue("change dash pattern", { op: "update", id: o.id, stroke: W }, z("dash"));
      }
    })), B(R, "dash"), e.append(R);
    const O = (I, _, H, W) => {
      const X = o.stroke?.[H], ee = typeof X == "string" ? X : null, re = ee && !W.includes(ee) ? [...W, ee] : [...W];
      m(I, _, ee ?? W[0] ?? "", re.map((Q) => ({ value: Q, label: Q })), (Q) => {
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
        m(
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
  const x = KC(o), j = [...qC];
  x && !j.includes(x) && j.push(x), m("properties.clip", "clip-shape", x ?? "none", ["none", ...j].map((b) => ({ value: b, label: b })), (b) => {
    if (b === (x ?? "none")) return;
    const T = b === "none" ? null : b === "rect" ? { shape: "rect", cornerRadius: cd(o) } : { shape: b };
    ue("change clip", { op: "update", id: o.id, clip: T });
  }), x === "rect" && d(
    "properties.clipRadius",
    String(cd(o)),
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
    B.className = "field checkbox", Se.push(jr(B, {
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
  k("properties.flipHorizontal", "flip-horizontal", "flipHorizontal", o.transform.flipHorizontal ?? !1), k("properties.flipVertical", "flip-vertical", "flipVertical", o.transform.flipVertical ?? !1), e.append(C), e = t("Appearance"), m(
    "properties.blendMode",
    "blend-mode",
    o.blendMode ?? "normal",
    Gg.map((b) => ({ value: b, label: b })),
    (b) => {
      ue("change blend mode", { op: "update", id: o.id, blendMode: b });
    }
  ), vj(E.advancedInspector, o, u !== null), yj(E.advancedInspector, o, u !== null), bj(E.advancedInspector, o);
  const P = document.createElement("div");
  P.className = "property-flags";
  const M = document.createElement("div");
  M.className = "field checkbox", Se.push(jr(M, {
    id: "layer-visible",
    label: () => y("properties.visible"),
    checked: o.visible ?? !0,
    disabled: u !== null,
    onChange: (b) => {
      ue("show/hide", { op: "setVisible", id: o.id, visible: b });
    }
  }));
  const D = document.createElement("div");
  D.className = "field checkbox", Se.push(jr(D, {
    id: "layer-locked",
    label: () => y("properties.locked"),
    checked: o.locked ?? !1,
    disabled: Zo(o, !0) !== null,
    onChange: (b) => {
      ue(b ? "lock layer" : "unlock layer", { op: "setLocked", id: o.id, locked: b });
    }
  })), P.append(M, D), e.append(P);
}
function mi(e) {
  return e === "hueRotate" ? y("effects.hueRotate") : e === "invert" ? y("effects.invert") : e.replace(/([A-Z])/g, " $1").replace(/^./, (t) => t.toUpperCase());
}
function vj(e, t, n) {
  const o = t.effects ?? [], r = Fr(e, "Effects"), s = (d) => {
    ue("effects", { op: "update", id: t.id, effects: d });
  };
  for (const [d, m] of o.entries()) {
    const p = document.createElement("div");
    p.className = "effect-row", p.dataset.effect = m.type;
    const g = document.createElement("span");
    g.className = "effect-name", g.textContent = mi(m.type), (m.type === "hueRotate" || m.type === "invert") && (g.dataset.i18n = `effects.${m.type}`), p.append(g);
    const h = Ig(m);
    h.length > 1 && p.classList.add("multi");
    const v = (j) => {
      const C = document.createElement("span");
      C.className = "effect-input-host";
      const k = `effect-${t.id}-${d}-${j.name}`;
      return Se.push(ct(C, {
        id: k,
        label: () => `${mi(m.type)} ${j.name === "degrees" ? y("effects.degrees") : m.type === "invert" && j.name === "amount" ? y("effects.amount") : j.name}`,
        value: String(j.value),
        type: j.kind === "color" ? "text" : "number",
        step: j.kind === "number" ? j.name === "degrees" ? "1" : "0.05" : void 0,
        disabled: n,
        onMount: (P) => {
          P.dataset.field = j.name;
        },
        onCommit: (P) => {
          const M = j.kind === "color" ? P.trim() : Number(P);
          typeof M == "number" && !Number.isFinite(M) || M !== j.value && s(o.map((D, b) => b === d ? { ...D, [j.name]: M } : D));
        }
      })), C;
    };
    if (h.length === 1 && h[0])
      p.append(v(h[0]));
    else if (h.length > 1) {
      const j = document.createElement("span");
      j.className = "effect-fields";
      for (const C of h) {
        const k = document.createElement("label");
        k.className = "effect-field";
        const P = document.createElement("span");
        P.textContent = C.name, k.append(P, v(C)), j.append(k);
      }
      p.append(j);
    }
    const w = (j) => {
      const C = [...o], k = C[d], P = C[j];
      !k || !P || (C[d] = P, C[j] = k, s(C));
    }, x = (j, C, k, P, M) => {
      const D = document.createElement("span");
      return D.style.display = "contents", Se.push(rt(D, {
        id: `effect-action-${t.id}-${d}-${j}`,
        className: j,
        label: C,
        title: C,
        icon: k,
        disabled: P,
        onClick: M
      })), D;
    };
    p.append(
      x("small effect-up", y("effects.moveUp", { effect: m.type }), "ph-arrow-up", n || d === 0, () => w(d - 1)),
      x("small effect-down", y("effects.moveDown", { effect: m.type }), "ph-arrow-down", n || d === o.length - 1, () => w(d + 1)),
      x("small effect-remove", y("effects.remove"), "ph-trash", n, () => s(o.filter((j, C) => C !== d)))
    ), r.append(p);
  }
  const a = document.createElement("div");
  a.className = "effect-add-row";
  let i = Vc[0] ?? "brightness";
  const c = document.createElement("span");
  Se.push(ct(c, {
    id: `effect-chooser-${t.id}`,
    label: () => y("effects.choose"),
    value: i,
    className: "effect-chooser",
    disabled: n,
    options: Vc.map((d) => ({ value: d, label: () => mi(d) })),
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
      const d = E.advancedInspector.querySelector(".effect-chooser");
      d && (i = d.value), s([...o, Vg(i)]);
    }
  })), a.append(c, u), r.append(a);
}
function yj(e, t, n) {
  const o = Fr(e, "Presets");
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
      id: `preset-apply-${++Nn}`,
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
      id: `preset-remove-${++Nn}`,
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
    id: `preset-save-${++Nn}`,
    label: () => y("presets.saveStyle"),
    onClick: () => {
      ns("presets.saveTitle", "presets.name", "presets.saveButton", (a) => {
        ue(`define ${a}`, {
          op: "definePreset",
          preset: { name: a, properties: Hg(t) }
        });
      });
    }
  })), r.append(s), o.append(r);
}
function bj(e, t) {
  const n = Fr(e, "Slots");
  for (const i of S.slots) {
    const c = document.createElement("div");
    c.className = "slot-row";
    const u = document.createElement("span");
    u.className = "effect-name", u.textContent = `${i.name}${i.required ? " *" : ""}`, u.title = i.description ?? `${i.kind ?? "text"} → ${i.layer}`, i.layer === t.id && u.classList.add("slot-on-this-layer"), c.append(u);
    const d = document.createElement("span");
    d.style.display = "contents", Se.push(rt(d, {
      id: `slot-edit-${++Nn}`,
      label: () => y("common.edit"),
      className: "small slot-edit",
      title: () => y("slots.editHint", { name: i.name }),
      onMount(p) {
        p.dataset.slot = i.name, p.dataset.slotName = i.name;
      },
      onClick: () => wj(c, i)
    })), c.append(d);
    const m = document.createElement("span");
    m.style.display = "contents", Se.push(rt(m, {
      id: `slot-remove-${++Nn}`,
      label: () => y("common.remove"),
      className: "small",
      onClick: () => {
        ue(`remove slot ${i.name}`, {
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
  s.style.display = "contents", Se.push(ct(s, {
    id: `slot-kind-${++Nn}`,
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
    id: `slot-offer-${++Nn}`,
    label: () => y("slots.offer"),
    onClick: () => {
      ns("slots.createTitle", "slots.name", "slots.createButton", (i) => {
        ue(`offer ${i}`, {
          op: "defineSlot",
          slot: { name: i, layer: t.id, kind: r }
        });
      });
    }
  })), o.append(s, a), n.append(o);
}
function wj(e, t) {
  e.replaceChildren();
  const n = document.createElement("span"), o = document.createElement("span"), r = document.createElement("span"), s = document.createElement("span"), a = document.createElement("span");
  for (const u of [n, o, r, s, a]) u.style.display = "contents";
  e.append(n, o, r, s, a);
  const i = ++Nn;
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
let el = 0;
async function xj() {
  if (!S.project) return;
  const e = ++el, t = await Eg(S.project);
  e === el && (es = { entries: t.entries, position: t.position, head: t.head }, Lt(), E.undo.disabled = t.position === 0, E.redo.disabled = t.position >= t.head);
}
function Sd(e, t, n) {
  const o = t - e.transform.x, r = n - e.transform.y;
  return o === 0 && r === 0 ? null : { op: "move", id: e.id, dx: o, dy: r };
}
function Cd(e, t, n) {
  return t === e.transform.width && n === e.transform.height ? null : { op: "resize", id: e.id, width: t, height: n };
}
function Sj(e) {
  if (!("id" in e) || e.op !== "update") return null;
  const t = e.id;
  if (typeof t != "string") return null;
  const n = Object.keys(e).filter((o) => o !== "op" && o !== "id" && o !== "expectedVersion").sort();
  return n.length > 0 ? `update:${t}:${n.join(",")}` : null;
}
function mh(e) {
  if (!S.document) return !1;
  let t = !1;
  for (const n of e)
    if (n.op === "move" || n.op === "resize" || n.op === "rotate") {
      const o = He(De(S.document)).find(({ layer: r }) => r.id === n.id)?.layer;
      if (!o) continue;
      n.op === "move" ? (o.transform.x += n.dx, o.transform.y += n.dy) : n.op === "resize" ? (o.transform.width = n.width, o.transform.height = n.height) : o.transform.rotation = n.degrees, t = !0;
    }
  return t && (mt(), il() && Ec(Bt())), t;
}
function hh() {
  const e = S.project, t = S.document ? structuredClone(S.document) : null;
  return () => {
    if (!t || S.project !== e) return;
    const n = S.document;
    if (n && Le(n) === Le(t)) {
      At(), S.document = t, Lt(), mt(), pt();
      return;
    }
    Re("reload", Ve);
  };
}
function jd(e, t, n) {
  return { project: e, document: t.id, layer: n.id, version: Le(t), text: n.text, runs: n.runs ?? [] };
}
async function Cj(e) {
  const t = CC(e);
  if (!t) return { status: "applied" };
  let n = !1;
  const o = await an.outcome("apply runs", async () => {
    const r = e.capture;
    if (S.project !== r.project || S.document?.id !== r.document || S.selection.length !== 1 || S.selection[0] !== r.layer) throw new Error(y("runs.notSent"));
    const s = He(De(S.document)).find((c) => c.layer.id === r.layer)?.layer;
    if (!s || Zo(s)) throw new Error(y("runs.notSent"));
    const a = await Vn(r.project, t, r.version);
    n = !0;
    const i = a.document ?? await tr(r.project);
    if (S.project !== r.project || S.document?.id !== r.document) throw new Error(y("runs.notSent"));
    qi.delete(dc(r)), vo(i), ye(y("status.editDone", { version: a.version }));
  });
  return o.status === "applied" ? { status: "applied" } : (rn("apply runs", o.error), { status: n ? "committed" : o.error instanceof yt ? "refused" : "unknown", error: n ? y("runs.committed") : o.error instanceof yt ? Aa(o.error) : `${y("runs.failed")} ${String(o.error)}` });
}
async function ue(e, t, n) {
  if (!S.project || !S.document) return;
  const o = S.project, r = hh();
  let s = !1;
  mh([t]), await an.enqueue({
    label: e,
    coalesceKey: Sj(t),
    run: async () => {
      if (S.project !== o || !S.document) {
        ye(y("status.editNotSent"), "error");
        return;
      }
      const a = await Vn(
        o,
        t,
        Le(S.document)
      );
      s = !0, ye(y("status.editDone", { version: a.version })), a.created?.length && (S.selection = a.created), a.document ? vo(a.document) : await Ve();
    },
    onError: (a) => {
      s || r(), n && n(a), rn(e, a);
    },
    onSuperseded: r
  });
}
async function jj(e, t) {
  await Ct(e, t);
}
async function Ct(e, t, n) {
  if (!S.project || !S.document || t.length === 0) return;
  const o = S.project, r = hh();
  let s = !1;
  mh(t), await an.enqueue({
    label: e,
    coalesceKey: null,
    run: async () => {
      if (S.project !== o || !S.document || n && !rs(n)) {
        r(), At(), ye(y("status.editNotSent"), "error");
        return;
      }
      const a = await Lg(
        o,
        e,
        t,
        n?.version ?? Le(S.document)
      );
      s = !0, a.created?.length && (S.selection = a.created), ye(y("status.editDone", { version: a.version })), a.document ? vo(a.document) : await Ve();
    },
    onError: (a) => {
      s || r(), rn(e, a);
    }
  });
}
function hi(e, t, n, o, r) {
  if (e.preventDefault(), !S.document || E.canvas.getBoundingClientRect().width === 0 || S.drag && S.drag.pointerId !== e.pointerId || o === "resize" && !Xi()) return;
  Ke();
  const s = E.canvas;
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
    generation: ++gc,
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
  }, !kj(S.drag)) {
    Vt !== null && At(), kd(S.drag);
    const a = St;
    !S.drag.previewActive && a && a.pending.then(() => {
      S.drag && St === a && kd(S.drag);
    });
  }
  try {
    s.setPointerCapture?.(e.pointerId);
  } catch {
    e.isTrusted && Ke();
  }
}
function kj(e) {
  return e.mode !== "move" || !S.document || Dr === null || Vt !== Le(S.document) ? !1 : (e.adoptedDelta = Dr, e.previewActive = !0, Cc(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0), !0);
}
function Sc(e) {
  return !S.project || !S.document ? null : `${S.project}:${fo}:${[...e].sort().join(",")}`;
}
function gh() {
  const e = St;
  if (St = null, !!e) {
    e.baseUrl && !to.includes(e.baseUrl) && URL.revokeObjectURL(e.baseUrl), e.selectionUrl && !to.includes(e.selectionUrl) && URL.revokeObjectURL(e.selectionUrl);
    for (const t of e.items ?? []) to.includes(t.url) || URL.revokeObjectURL(t.url);
  }
}
async function vh(e) {
  const t = Sc(e);
  if (!t || !S.project || !S.document) return;
  if (St?.key === t) return St.pending;
  gh();
  const n = S.project, o = Le(S.document), r = ur(), s = {
    key: t,
    pending: Promise.resolve()
  };
  return St = s, s.pending = Promise.all([
    so(Pr(n, o, r, { exclude: e, encode: "fast" })),
    so(Pr(n, o, r, { only: e, encode: "fast" }))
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
function kd(e) {
  if (e.mode === "resize") {
    qs(e);
    return;
  }
  const t = St;
  if (e.previewActive || t?.key !== Sc(e.ids) || !t.baseUrl || !t.selectionUrl) return;
  const n = document.createElement("img");
  n.id = "drag-preview-base", n.className = "drag-preview-image", n.alt = "", n.src = t.baseUrl;
  const o = document.createElement("img");
  o.id = "drag-preview-selection", o.className = "drag-preview-image drag-preview-selection", o.alt = "", o.src = t.selectionUrl, E.overlay.before(n, o), E.canvasImage.classList.add("drag-preview-hidden"), to = [t.baseUrl, t.selectionUrl], e.previewActive = !0, Cc(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0);
}
function At() {
  document.getElementById("drag-preview-base")?.remove(), document.getElementById("drag-preview-selection")?.remove(), document.querySelectorAll("[data-resize-preview-item]").forEach((e) => e.remove()), E.canvasImage.classList.remove("drag-preview-hidden");
  for (const e of to) URL.revokeObjectURL(e);
  to = [], Vt = null, Dr = null, gh();
}
function Us(e) {
  return e.handle?.length === 2 && e.origins.length === 1 && e.origins[0]?.layer.type === "image" ? !e.shift : e.shift;
}
function rs(e) {
  if (e.cancelled || e.generation !== gc || S.project !== e.project || !S.document || Le(S.document) !== e.version) return !1;
  const t = He(De(S.document));
  return e.ids.every((n) => {
    const o = t.find((r) => r.layer.id === n);
    return o && st(o.layer) && xc(t, o.parent) !== null;
  });
}
function tl(e) {
  e.capture.hasPointerCapture?.(e.pointerId) && e.capture.releasePointerCapture(e.pointerId);
}
function Ke() {
  const e = S.drag?.mode === "resize" ? S.drag : cn;
  e && (e.cancelled = !0, gc += 1, S.drag === e && (S.drag = null), cn = null, tl(e), At(), delete E.canvas.dataset.resizePreview, mt());
}
function yh(e, t, n) {
  const o = lS(
    e.bounds,
    e.origins.length === 1 ? e.origins[0].rotation : 0,
    e.handle ?? "se",
    t,
    n,
    { ratio: Us(e), centre: e.alt },
    e.origins
  ), r = e.measurement;
  return o && r?.height !== void 0 && r.width === o.width && r.epoch === e.epoch && !Us(e) && (o.y += (o.height - r.height) / 2, o.height = r.height), o && Object.values(o).every(Number.isFinite) ? o : null;
}
function bh(e, t) {
  return e.origins.map((n) => ({ origin: n, next: e.origins.length === 1 ? t : zm(
    { x: n.absoluteX, y: n.absoluteY, width: n.width, height: n.height },
    e.bounds,
    t,
    !0
  ) }));
}
function Ej(e, t) {
  const n = e.origins[0];
  if (e.origins.length !== 1 || n?.layer.type !== "text" || Us(e) || e.handle !== "e" && e.handle !== "w" || t.width === e.bounds.width || e.measurement?.width === t.width && e.measurement.epoch === e.epoch) return;
  const o = { width: t.width, epoch: e.epoch, pending: Promise.resolve(), height: void 0 };
  e.measurement = o, o.pending = Wd(e.project, n.id, t.width).then((r) => {
    if (!rs(e) || e.measurement !== o || e.epoch !== o.epoch || Us(e)) return;
    const s = Math.max(1, Math.ceil(r.height));
    Number.isFinite(s) && (o.height = s, S.drag === e && Oa(e));
  }).catch(() => {
  });
}
function wr(e) {
  (e.previewActive || Vt !== null || document.querySelector(".drag-preview-image")) && At(), e.previewActive = !1, E.canvas.dataset.resizePreview = "handles-only";
}
function qs(e) {
  if (!S.document || e.cancelled || !rs(e)) return;
  const t = e.next, n = cS(S.document, e.ids), o = t ? bh(e, t) : [], r = o.some(({ origin: u, next: d }) => [
    { x: u.absoluteX, y: u.absoluteY, width: u.width, height: u.height },
    d
  ].some((m) => {
    const p = Bs({ ...m, rotation: u.rotation });
    return p.x < 0 || p.y < 0 || p.x + p.width > S.document.canvas.width || p.y + p.height > S.document.canvas.height;
  })), s = E.canvasImage.getBoundingClientRect(), a = s.width === S.document.canvas.width && s.height === S.document.canvas.height;
  if (!t || !n || r || !a) {
    wr(e);
    return;
  }
  const i = St;
  if (!i || i.key !== Sc(e.ids) || !i.baseUrl) {
    wr(e), vh(e.ids).then(() => {
      S.drag === e && qs(e);
    });
    return;
  }
  if (!i.items) {
    wr(e), i.itemsPending ??= (async () => {
      const u = [];
      try {
        for (const d of n) u.push({ id: d.id, url: await so(Pr(e.project, e.version, ur(), { only: [d.id], encode: "fast" })) });
        if (St !== i) {
          for (const d of u) URL.revokeObjectURL(d.url);
          return;
        }
        i.items = u, S.drag === e && qs(e);
      } catch {
        for (const d of u) URL.revokeObjectURL(d.url);
      }
    })();
    return;
  }
  const c = i.items.map((u) => {
    const d = o.find(({ origin: m }) => m.id === u.id);
    return uS(
      d.origin.layer,
      { x: d.origin.absoluteX, y: d.origin.absoluteY, width: d.origin.width, height: d.origin.height },
      d.next
    );
  });
  if (c.some((u) => !u)) {
    wr(e);
    return;
  }
  if (!e.previewActive) {
    const u = document.createElement("img");
    u.id = "drag-preview-base", u.className = "drag-preview-image", u.alt = "", u.src = i.baseUrl, u.style.objectFit = "contain", E.overlay.before(u);
    for (const d of i.items) {
      const m = document.createElement("img");
      m.className = "drag-preview-image drag-preview-selection", m.dataset.resizePreviewItem = d.id, m.alt = "", m.src = d.url, m.style.objectFit = "contain", E.overlay.before(m);
    }
    E.canvasImage.classList.add("drag-preview-hidden"), to = [i.baseUrl, ...i.items.map((d) => d.url)], e.previewActive = !0;
  }
  for (let u = 0; u < i.items.length; u += 1) {
    const d = document.querySelector(`[data-resize-preview-item="${CSS.escape(i.items[u].id)}"]`), m = c[u];
    d.style.transformOrigin = "0 0", d.style.transform = `matrix(${m[0]},${m[1]},${m[2]},${m[3]},${m[4] * s.width / S.document.canvas.width},${m[5] * s.height / S.document.canvas.height})`;
  }
  E.canvas.dataset.resizePreview = "items";
}
function Oa(e) {
  if (!rs(e)) {
    Ke();
    return;
  }
  const t = yh(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0);
  if (e.invalid = t === null, e.next = t ?? void 0, !t) {
    wr(e);
    return;
  }
  Ej(e, t);
  const n = E.overlay.querySelector(".handle-box");
  n && S.document && (n.style.left = `${t.x / S.document.canvas.width * 100}%`, n.style.top = `${t.y / S.document.canvas.height * 100}%`, n.style.width = `${t.width / S.document.canvas.width * 100}%`, n.style.height = `${t.height / S.document.canvas.height * 100}%`), qs(e);
}
function Cc(e, t, n) {
  if (e.mode === "resize") {
    Oa(e);
    return;
  }
  if (!S.document || !e.previewActive) return;
  const o = document.getElementById("drag-preview-selection");
  if (!o) return;
  const r = S.document.canvas;
  if (o.style.transformOrigin = "0 0", e.mode === "move")
    o.style.transform = `translate(${((e.adoptedDelta?.x ?? 0) + t) / r.width * 100}%, ${((e.adoptedDelta?.y ?? 0) + n) / r.height * 100}%)`;
  else {
    const s = E.canvas.getBoundingClientRect(), a = s.left + (e.bounds.x + e.bounds.width / 2) / r.width * s.width, i = s.top + (e.bounds.y + e.bounds.height / 2) / r.height * s.height, c = Math.atan2(e.startY - i, e.startX - a), u = Math.atan2(e.startY + n / un() - i, e.startX + t / un() - a);
    o.style.transformOrigin = `${(e.bounds.x + e.bounds.width / 2) / r.width * 100}% ${(e.bounds.y + e.bounds.height / 2) / r.height * 100}%`, o.style.transform = `rotate(${(u - c) * 180 / Math.PI}deg)`;
  }
}
function un() {
  const e = E.canvas.getBoundingClientRect();
  return S.document && e.width !== 0 ? S.document.canvas.width / e.width : 1;
}
function wh(e) {
  const t = S.drag;
  if (t?.mode !== "resize") return !1;
  if (e.key === "Escape")
    return e.preventDefault(), Ke(), !0;
  if (e.key !== "Shift" && e.key !== "Alt") return !1;
  const n = e.key === "Shift" ? e.type === "keydown" : e.shiftKey, o = e.key === "Alt" ? e.type === "keydown" : e.altKey;
  return (n !== t.shift || o !== t.alt) && (t.shift = n, t.alt = o, t.epoch += 1, t.measurement = void 0, Oa(t)), !0;
}
window.addEventListener("pointermove", (e) => {
  const t = S.drag;
  if (!t || !S.document || e.pointerId !== t.pointerId) return;
  let n = (e.clientX - t.startX) * un(), o = (e.clientY - t.startY) * un();
  E.overlay.querySelectorAll(".smart-guide").forEach((s) => s.remove()), t.mode === "move" && ({ dx: n, dy: o } = Rj(n, o, t.bounds, t.ids, un())), t.mode === "resize" && (t.shift !== e.shiftKey || t.alt !== e.altKey) && (t.shift = e.shiftKey, t.alt = e.altKey, t.epoch += 1, t.measurement = void 0), t.lastDelta = { x: n, y: o }, Cc(t, n, o);
  const r = E.overlay.querySelector(".handle-box");
  if (r) {
    if (t.mode === "move")
      r.style.left = `${(t.bounds.x + n) / S.document.canvas.width * 100}%`, r.style.top = `${(t.bounds.y + o) / S.document.canvas.height * 100}%`;
    else if (t.mode === "rotate") {
      const s = E.canvas.getBoundingClientRect(), a = s.left + (t.bounds.x + t.bounds.width / 2) / S.document.canvas.width * s.width, i = s.top + (t.bounds.y + t.bounds.height / 2) / S.document.canvas.height * s.height, c = (Math.atan2(e.clientY - i, e.clientX - a) - Math.atan2(t.startY - i, t.startX - a)) * 180 / Math.PI;
      r.style.transform = `rotate(${(t.origins.length === 1 ? t.origins[0].rotation : 0) + c}deg)`;
    }
  }
});
window.addEventListener("pointerup", async (e) => {
  const t = S.drag;
  if (!t || e.pointerId !== t.pointerId) return;
  if (t.mode === "resize") {
    if ((t.shift !== e.shiftKey || t.alt !== e.altKey) && (t.shift = e.shiftKey, t.alt = e.altKey, t.epoch += 1, t.measurement = void 0), t.lastDelta = { x: (e.clientX - t.startX) * un(), y: (e.clientY - t.startY) * un() }, Oa(t), S.drag = null, cn = t, tl(t), await t.measurement?.pending, !rs(t) || t.invalid) {
      cn === t && Ke();
      return;
    }
    const r = yh(t, t.lastDelta.x, t.lastDelta.y);
    if (!r) {
      Ke();
      return;
    }
    if (r.x === t.bounds.x && r.y === t.bounds.y && r.width === t.bounds.width && r.height === t.bounds.height) {
      cn = null, At(), mt();
      return;
    }
    const s = [];
    for (const { origin: a, next: i } of bh(t, r)) {
      const c = i.x - a.absoluteX, u = i.y - a.absoluteY;
      (c !== 0 || u !== 0) && s.push({ op: "move", id: a.id, dx: c, dy: u }), (i.width !== a.width || i.height !== a.height) && s.push({ op: "resize", id: a.id, width: i.width, height: i.height });
    }
    if (cn = null, !s.length) {
      At(), mt();
      return;
    }
    Vt = t.previewActive ? t.version + 1 : null, Dr = null, await Ct("resize selection", s, t), delete E.canvas.dataset.resizePreview;
    return;
  }
  S.drag = null, tl(t);
  const n = Math.round(t.lastDelta?.x ?? (e.clientX - t.startX) * un()), o = Math.round(t.lastDelta?.y ?? (e.clientY - t.startY) * un());
  if (n === 0 && o === 0) {
    Vt === null && At();
    return;
  }
  if (Vt = Le(S.document) + 1, Dr = t.mode === "move" ? { x: (t.adoptedDelta?.x ?? 0) + n, y: (t.adoptedDelta?.y ?? 0) + o } : null, t.mode === "move")
    Ct("move selection", t.ids.map((r) => ({ op: "move", id: r, dx: n, dy: o })));
  else {
    const r = E.canvas.getBoundingClientRect(), s = r.left + (t.bounds.x + t.bounds.width / 2) / S.document.canvas.width * r.width, a = r.top + (t.bounds.y + t.bounds.height / 2) / S.document.canvas.height * r.height, i = (Math.atan2(e.clientY - a, e.clientX - s) - Math.atan2(t.startY - a, t.startX - s)) * 180 / Math.PI;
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
function Rj(e, t, n, o, r) {
  if (!S.document) return { dx: e, dy: t };
  const s = 6 * r, a = He(De(S.document));
  let i = n;
  if (o.length === 1) {
    const b = a.find(({ layer: $ }) => $.id === o[0]), T = b ? zr(a, b.parent) : null;
    b && T && (i = Bs({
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
  ], d = [0, S.document.canvas.width / 2, S.document.canvas.width], m = [0, S.document.canvas.height / 2, S.document.canvas.height], p = [];
  for (const { layer: b, parent: T } of a) {
    if (o.includes(b.id)) continue;
    const $ = zr(a, T);
    if (!$) continue;
    const F = Bs({
      x: b.transform.x + $.x,
      y: b.transform.y + $.y,
      width: b.transform.width,
      height: b.transform.height,
      rotation: b.transform.rotation ?? 0
    });
    p.push({
      left: F.x,
      right: F.x + F.width,
      top: F.y,
      bottom: F.y + F.height
    }), d.push(F.x, F.x + F.width / 2, F.x + F.width), m.push(F.y, F.y + F.height / 2, F.y + F.height);
  }
  const g = (b, T) => {
    let $ = null;
    for (const F of b) for (const B of T) {
      const z = B - F;
      Math.abs(z) <= s && (!$ || Math.abs(z) < Math.abs($.delta)) && ($ = { delta: z, target: B });
    }
    return $;
  }, h = g(c, d), v = g(u, m);
  h && (e += h.delta, To("vertical", h.target)), v && (t += v.delta, To("horizontal", v.target));
  const w = i.x + e, x = w + i.width, j = p.filter((b) => b.right <= w + s).sort((b, T) => T.right - b.right)[0], C = p.filter((b) => b.left >= x - s).sort((b, T) => b.left - T.left)[0];
  if (j && C) {
    const T = j.right + (C.left - j.right - i.width) / 2 - w;
    Math.abs(T) <= s && (e += T, To("vertical", j.right), To("vertical", C.left));
  }
  const k = i.y + t, P = k + i.height, M = p.filter((b) => b.bottom <= k + s).sort((b, T) => T.bottom - b.bottom)[0], D = p.filter((b) => b.top >= P - s).sort((b, T) => b.top - T.top)[0];
  if (M && D) {
    const T = M.bottom + (D.top - M.bottom - i.height) / 2 - k;
    Math.abs(T) <= s && (t += T, To("horizontal", M.bottom), To("horizontal", D.top));
  }
  return { dx: e, dy: t };
}
function To(e, t) {
  if (!S.document) return;
  const n = document.createElement("div");
  n.className = `smart-guide ${e}`, e === "vertical" ? n.style.left = `${t / S.document.canvas.width * 100}%` : n.style.top = `${t / S.document.canvas.height * 100}%`, E.overlay.append(n);
}
function ss() {
  if (!S.document) return [];
  const e = He(De(S.document));
  return e.flatMap(({ layer: t, parent: n }) => {
    if (!S.selection.includes(t.id)) return [];
    const o = zr(e, n);
    return o ? [{
      layer: t,
      x: t.transform.x + o.x,
      y: t.transform.y + o.y,
      width: t.transform.width,
      height: t.transform.height
    }] : [];
  });
}
function Pj(e = ss()) {
  if (e.length === 0) return null;
  if (e.length === 1) {
    const t = e[0];
    return { x: t.x, y: t.y, width: t.width, height: t.height };
  }
  return cc(e.map((t) => ({
    x: t.x,
    y: t.y,
    width: t.width,
    height: t.height,
    rotation: t.layer.transform.rotation ?? 0
  })));
}
function xh(e = ss()) {
  return e.length === 0 ? null : cc(e.map((t) => ({
    x: t.x,
    y: t.y,
    width: t.width,
    height: t.height,
    rotation: t.layer.transform.rotation ?? 0
  })));
}
function Sh(e) {
  const t = e.getBoundingClientRect();
  return { left: t.left, top: t.top, width: t.width, height: t.height };
}
function Br() {
  const e = E.stageViewport.getBoundingClientRect();
  return {
    left: e.left + E.stageViewport.clientLeft,
    top: e.top + E.stageViewport.clientTop,
    width: E.stageViewport.clientWidth,
    height: E.stageViewport.clientHeight
  };
}
function Nj() {
  const e = Br();
  return { x: e.left + e.width / 2, y: e.top + e.height / 2 };
}
function Ch() {
  if (!S.document) return;
  E.stageViewport.classList.add("has-canvas"), E.stageViewport.classList.toggle("at-fit", S.zoom === null), E.stage.classList.add("has-canvas");
  const e = wc(), t = uc(S.document.canvas, S.zoom ?? os(e)), n = Bm(Br(), e, sh, window.devicePixelRatio || 1);
  yc = { insets: e, margins: n }, ah = t.scale, $r = { x: e.left + n.left, y: e.top + n.top }, E.canvas.style.width = `${t.width}px`, E.canvas.style.height = `${t.height}px`, E.canvas.style.margin = `${n.top}px ${n.right}px ${n.bottom}px ${n.left}px`, E.canvas.style.setProperty("--canvas-scale", String(t.scale)), E.stage.style.width = `${e.left + n.left + t.width + n.right + e.right}px`, E.stage.style.height = `${e.top + n.top + t.height + n.bottom + e.bottom}px`;
}
function Tj() {
  E.stageViewport.classList.remove("has-canvas", "at-fit"), E.stage.classList.remove("has-canvas"), E.stage.style.width = "", E.stage.style.height = "", E.canvas.style.margin = "";
}
let gi = null;
function Mj() {
  const e = window.devicePixelRatio || 1;
  if (gi?.density !== e) {
    const t = document.createElement("div");
    t.className = "stage-scroll-probe", t.style.cssText = "position:absolute;top:0;left:0;width:100px;height:100px;overflow:scroll;visibility:hidden;contain:strict", document.body.append(t), gi = { density: e, x: t.offsetWidth - t.clientWidth, y: t.offsetHeight - t.clientHeight }, t.remove();
  }
  return gi;
}
function Aj() {
  if (!S.document) return { x: 0, y: 0 };
  const e = wc(), t = uc(S.document.canvas, S.zoom ?? os(e));
  return {
    x: e.left + (E.stageViewport.clientWidth - e.left - e.right - t.width) / 2,
    y: e.top + (E.stageViewport.clientHeight - e.top - e.bottom - t.height) / 2
  };
}
function jh(e) {
  const t = window.devicePixelRatio || 1, n = (o) => Math.round(o * t) / t;
  E.stageViewport.scrollLeft = n($r.x - e.x), E.stageViewport.scrollTop = n($r.y - e.y), Do = { left: E.stageViewport.scrollLeft, top: E.stageViewport.scrollTop };
}
function jc() {
  if (!S.document || !Do) return !1;
  const e = E.stageViewport.scrollLeft, t = E.stageViewport.scrollTop;
  return Math.abs(e - Do.left) < 0.75 && Math.abs(t - Do.top) < 0.75 ? !1 : (Do = { left: e, top: t }, S.pan = { x: $r.x - e, y: $r.y - t }, !0);
}
function kc(e) {
  const t = e === null ? y("canvas.zoomFit") : `${ke(Math.round(e * 100))}%`;
  E.zoomValue.textContent !== t && (E.zoomValue.textContent = t);
}
function Vr() {
  S.document && (po(), jc(), Ch(), jh(S.pan ?? Aj()), kc(S.zoom), E.zoomValue.title = S.zoom === null ? y("canvas.zoomFitPercent", { percent: ke(Math.round(os() * 100)) }) : y("canvas.zoomResetFit"));
}
function $a() {
  !S.document || E.canvas.hidden || (S.zoom === null && (S.pan = null), Vr(), _n());
}
function kh() {
  hn !== 0 && window.cancelAnimationFrame(hn), hn = 0, Ht = null, E.canvas.style.transform = "", E.canvas.classList.remove("camera-moving"), window.clearTimeout(Fo), Fo = 0, Ia.clearWaiting(), En.clearWaiting(), Qi = null, Do = null, yc = null, Pt();
}
function _n() {
  window.clearTimeout(Fo), Fo = window.setTimeout(() => {
    Fo = 0, po(), fj(), Pt();
  }, lj), Pt();
}
function _a() {
  if (!S.document || E.canvas.hidden) return null;
  const e = Ht;
  if (e) {
    if (e.stale) {
      const o = E.canvas.getBoundingClientRect();
      e.left = o.left - e.painted.x, e.top = o.top - e.painted.y, e.view = Br(), e.stale = !1;
    }
    return e;
  }
  const t = Sh(E.canvas);
  if (t.width <= 0 || t.height <= 0) return null;
  const n = La();
  return Ht = {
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
  }, E.canvas.classList.add("camera-moving"), Ht;
}
function Eh(e) {
  const t = yc;
  if (!t || !S.document) return;
  const n = e.zoomed ? uc(S.document.canvas, e.zoom) : { width: e.width, height: e.height };
  let o = e.view, r = t.margins;
  if (e.zoomed && S.zoom === null) {
    const i = Mj();
    o = { ...o, width: Math.max(1, o.width - i.x), height: Math.max(1, o.height - i.y) }, r = Bm(o, t.insets, sh, window.devicePixelRatio || 1);
  }
  const s = SS(o, n, t.insets, r), a = (i, c) => Math.min(c.max, Math.max(c.min, i));
  e.x = a(e.left + e.x, s.left) - e.left, e.y = a(e.top + e.y, s.top) - e.top;
}
function Rh() {
  hn === 0 && (hn = window.requestAnimationFrame(() => {
    hn = 0, Ij();
  }));
}
function Ij() {
  const e = Ht;
  e && (E.canvas.style.transform = `translate3d(${e.x}px, ${e.y}px, 0) scale(${e.zoom / e.from})`, e.painted = { x: e.x, y: e.y }, e.zoomed && kc(e.zoom));
}
function Lj(e, t, n) {
  const o = _a();
  o && (Ph(o, o.zoom * e, t, n), Rh(), _n());
}
function Ph(e, t, n, o) {
  const r = Fi(t), s = r / e.zoom;
  s !== 1 && (e.x = n - e.left - (n - e.left - e.x) * s, e.y = o - e.top - (o - e.top - e.y) * s, e.zoom = r, e.zoomed = !0), Eh(e);
}
function Dj(e, t) {
  const n = _a();
  if (!n) {
    E.stageViewport.scrollLeft -= e, E.stageViewport.scrollTop -= t;
    return;
  }
  (e !== 0 || t !== 0) && sj(), n.x += e, n.y += t, Eh(n), Rh(), _n();
}
function po() {
  const e = Ht;
  e && (e.stale && _a(), Ht = null, hn !== 0 && window.cancelAnimationFrame(hn), hn = 0, E.canvas.style.transform = "", E.canvas.classList.remove("camera-moving"), S.document && (e.zoomed && (S.zoom = e.zoom), S.pan = {
    x: e.left + e.x - e.view.left,
    y: e.top + e.y - e.view.top
  }, Ch(), jh(S.pan), kc(S.zoom), E.zoomValue.title = S.zoom === null ? y("canvas.zoomFitPercent", { percent: ke(Math.round(os() * 100)) }) : y("canvas.zoomResetFit"), Pt()));
}
function as(e, t = Nj()) {
  if (!S.document) return;
  if (po(), e === null) {
    S.zoom = null, S.pan = null, Vr(), _n();
    return;
  }
  const n = _a();
  n ? (Ph(n, e, t.x, t.y), n.zoomed = !0, n.zoom = Fi(n.zoom), po()) : (S.zoom = Fi(e), Vr()), _n();
}
function Jo(e) {
  if (!S.document || !st(e)) return;
  E.overlay.querySelector(".inline-text-editor")?.remove();
  const t = He(De(S.document)), n = t.find(({ layer: i }) => i.id === e.id), o = zr(t, n?.parent ?? null);
  if (!o) return;
  const r = document.createElement("textarea");
  r.className = "inline-text-editor", r.value = e.text, r.setAttribute("aria-label", y("canvas.editText")), r.dataset.i18nAttr = "aria-label:canvas.editText", r.style.left = `${(e.transform.x + o.x) / S.document.canvas.width * 100}%`, r.style.top = `${(e.transform.y + o.y) / S.document.canvas.height * 100}%`, r.style.width = `${e.transform.width / S.document.canvas.width * 100}%`, r.style.height = `${e.transform.height / S.document.canvas.height * 100}%`, r.style.transformOrigin = "center", r.style.transform = `rotate(${e.transform.rotation ?? 0}deg)`, r.style.fontFamily = e.fontFamily, r.style.fontSize = `max(12px, calc(${e.fontSize}px * var(--canvas-scale, 1)))`, r.style.lineHeight = String(e.lineHeight ?? 1.2), r.style.textAlign = e.align ?? "left", r.style.color = UC(e.color) ?? "#000000", E.overlay.append(r), S.editingText = { id: e.id, original: e.text }, r.focus(), r.select();
  let s = !1;
  const a = (i) => {
    if (s) return;
    s = !0;
    const c = r.value;
    r.remove(), S.editingText = null, i && c !== e.text ? ue("edit text", { op: "update", id: e.id, text: c }) : mt();
  };
  r.addEventListener("keydown", (i) => {
    i.key === "Escape" ? (i.preventDefault(), a(!1)) : i.key === "Enter" && (i.ctrlKey || i.metaKey) && (i.preventDefault(), a(!0));
  }), r.addEventListener("blur", () => a(!0));
}
function Ec(e) {
  dl(() => Oj(e));
}
function Oj(e) {
  for (const r of vi) r();
  vi = [];
  const t = ss(), n = Pj(t);
  if (!n || e.length === 0) return;
  const o = [
    ["X", n.x, "x"],
    ["Y", n.y, "y"],
    ["W", n.width, "width"],
    ["H", n.height, "height"],
    ["°", e.length === 1 ? e[0]?.transform.rotation ?? 0 : 0, "rotation"]
  ];
  for (const [r, s, a] of o) {
    const i = ct(E.positionFields, {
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
            const d = a === "x" ? u - n.x : 0, m = a === "y" ? u - n.y : 0;
            Ct("position selection", e.map((p) => ({ op: "move", id: p.id, dx: d, dy: m })));
          } else if (a === "rotation" && e[0])
            ue("rotate layer", { op: "rotate", id: e[0].id, degrees: u });
          else {
            if (a === "width" && e.length === 1 && e[0]?.type === "text" && S.project)
              try {
                const p = await Wd(S.project, e[0].id, u);
                Ct("resize text box", [{
                  op: "resize",
                  id: e[0].id,
                  width: Math.max(1, u),
                  height: Math.max(1, Math.ceil(p.height))
                }]);
                return;
              } catch {
              }
            const d = {
              ...n,
              width: a === "width" ? Math.max(1, u) : n.width,
              height: a === "height" ? Math.max(1, u) : n.height
            }, m = [];
            for (const p of t) {
              const g = t.length === 1 ? {
                x: p.x,
                y: p.y,
                width: a === "width" ? d.width : p.width,
                height: a === "height" ? d.height : p.height
              } : zm(p, n, d), h = g.x - p.x, v = g.y - p.y;
              (h || v) && m.push({ op: "move", id: p.layer.id, dx: h, dy: v }), m.push({
                op: "resize",
                id: p.layer.id,
                width: g.width,
                height: g.height
              });
            }
            Ct("resize selection", m);
          }
      }
    });
    vi.push(i);
  }
}
let vi = [];
function zn(e) {
  const t = e ?? !il();
  if (pg(t), !t) return;
  Ec(Bt());
  const o = E.inspector.querySelector(".position-button")?.getBoundingClientRect(), r = E.inspector.getBoundingClientRect().left + 8, s = E.structure.getBoundingClientRect().left, a = (o?.right ?? r + 320) - 320;
  E.positionPopover.style.left = `${Math.max(r, Math.min(s - 332, a))}px`, E.positionPopover.style.top = `${Math.min(window.innerHeight - 520, (o?.bottom ?? 100) + 8)}px`, E.positionPopover.querySelector("[data-canvas-anchor]")?.focus();
}
const Nh = "assemblash-layer-clipboard-v1";
function Ks() {
  if (!S.project || !S.document || S.selection.length === 0) return !1;
  const e = He(De(S.document)), t = new Set(S.selection), n = e.filter(({ layer: o, parent: r }) => t.has(o.id) && (!r || !t.has(r))).map(({ layer: o }) => structuredClone(o));
  return sessionStorage.setItem(Nh, JSON.stringify({ project: S.project, layers: n })), ye(Rt("editor.copiedLayers", n.length)), n.length > 0;
}
function Th() {
  if (!S.project) return null;
  try {
    const e = JSON.parse(sessionStorage.getItem(Nh) ?? "null");
    return e?.project === S.project && Array.isArray(e.layers) ? e.layers : null;
  } catch {
    return null;
  }
}
function Mh() {
  const e = Th();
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
function Hr(e = "delete selection") {
  const t = Bt();
  t.length === 0 || t.some((n) => !st(n)) || Ct(e, t.map((n) => ({ op: "delete", id: n.id })));
}
function vs(e) {
  if (!S.document || S.selection.length !== 1) return;
  const t = S.selection[0], n = He(De(S.document)), o = n.find(({ layer: u }) => u.id === t);
  if (!o || !st(o.layer)) return;
  const r = o.parent ? n.find(({ layer: u }) => u.id === o.parent)?.layer : null, s = r?.type === "group" ? r.children ?? [] : De(S.document), a = s.findIndex((u) => u.id === t);
  let i = a;
  if (e === "front" && (i = s.length - 1), e === "forward" && (i = Math.min(s.length - 1, a + 1)), e === "backward" && (i = Math.max(0, a - 1)), e === "back" && (i = 0), i === a) return;
  const c = o.parent ? { at: "in", parent: o.parent, index: i } : { at: "root", index: i };
  ue(`send ${e}`, { op: "reorder", id: t, to: c });
}
function Wr(e, t) {
  const n = Bt(), o = n.length > 0 && n.every(st), r = n.length === 1 ? n[0] : null, s = [], a = (c, u, d, m = !1) => {
    s.push({ kind: "item", key: c, icon: u, disabled: m, run: d });
  }, i = () => {
    s.push({ kind: "separator" });
  };
  r?.type === "text" && (a("context.editText", "ph-pencil-simple", () => Jo(r), !o), i()), a("context.cut", "ph-scissors", () => {
    Ks() && Hr("cut layers");
  }, !o), a("context.copy", "ph-copy", () => {
    Ks();
  }, n.length === 0), a("context.paste", "ph-clipboard-text", Mh, !Th()), a("context.duplicate", "ph-copy-simple", () => {
    Ct("duplicate", n.map((c) => ({ op: "duplicate", id: c.id })));
  }, !o), a("context.delete", "ph-trash", Hr, !o), i(), a("context.bringFront", "ph-arrow-line-up", () => vs("front"), !r || !o), a("context.bringForward", "ph-arrow-up", () => vs("forward"), !r || !o), a("context.sendBackward", "ph-arrow-down", () => vs("backward"), !r || !o), a("context.sendBack", "ph-arrow-line-down", () => vs("back"), !r || !o), i(), a("context.group", "ph-stack", () => {
    ue("group", { op: "group", ids: n.map((c) => c.id) });
  }, n.length < 2 || !o), a("context.ungroup", "ph-stack-minus", () => {
    r && ue("ungroup", { op: "ungroup", id: r.id });
  }, r?.type !== "group" || !o), a(r?.locked ? "context.unlock" : "context.lock", r?.locked ? "ph-lock-open" : "ph-lock", () => {
    r && ue(r.locked ? "unlock layer" : "lock layer", { op: "setLocked", id: r.id, locked: !r.locked });
  }, !r || Zo(r, !0) !== null), a(r?.visible === !1 ? "context.show" : "context.hide", r?.visible === !1 ? "ph-eye" : "ph-eye-slash", () => {
    r && ue(r.visible === !1 ? "show layer" : "hide layer", { op: "setVisible", id: r.id, visible: r.visible === !1 });
  }, !r || !o), a("context.rename", "ph-pencil-simple", () => {
    if (!r) return;
    mr("layers");
    const c = E.layers.querySelector(`[data-id="${CSS.escape(r.id)}"]`);
    c && (c.focus(), c.dispatchEvent(new KeyboardEvent("keydown", { key: "F2", bubbles: !0 })));
  }, !r || !o), i(), a("context.alignLeft", "ph-align-left-simple", () => Mo("left"), !o), a("context.alignHorizontalCenters", "ph-align-center-horizontal", () => Mo("centerHorizontal"), !o), a("context.alignRight", "ph-align-right-simple", () => Mo("right"), !o), a("context.alignTop", "ph-align-top-simple", () => Mo("top"), !o), a("context.alignVerticalMiddles", "ph-align-center-vertical", () => Mo("centerVertical"), !o), a("context.alignBottom", "ph-align-bottom-simple", () => Mo("bottom"), !o), a("context.distributeHorizontally", "ph-columns", () => {
    ue("distribute horizontally", { op: "distribute", ids: n.map((c) => c.id), axis: "horizontal" });
  }, !o || n.length < 3), a("context.distributeVertically", "ph-rows", () => {
    ue("distribute vertically", { op: "distribute", ids: n.map((c) => c.id), axis: "vertical" });
  }, !o || n.length < 3), Zt.open(s, e, t);
}
function Mo(e) {
  if (!S.document) return;
  const t = Bt(), n = t.map((a) => a.id);
  if (t.length !== 1) {
    ue("align selection", { op: "align", ids: n, edge: e });
    return;
  }
  const o = xh(ss());
  if (!o) return;
  let r = 0, s = 0;
  e === "left" && (r = -o.x), e === "centerHorizontal" && (r = S.document.canvas.width / 2 - (o.x + o.width / 2)), e === "right" && (r = S.document.canvas.width - (o.x + o.width)), e === "top" && (s = -o.y), e === "centerVertical" && (s = S.document.canvas.height / 2 - (o.y + o.height / 2)), e === "bottom" && (s = S.document.canvas.height - (o.y + o.height)), (r !== 0 || s !== 0) && ue("align layer to canvas", { op: "move", id: t[0].id, dx: r, dy: s });
}
function Ah(e) {
  Ke(), Re("open", () => Mc(e));
}
const Rc = /* @__PURE__ */ new Map();
function Pc(e) {
  return e.record.state.document?.name ?? Rc.get(e.id) ?? e.id;
}
const $j = lC({
  activate: (e) => {
    ge.active?.id !== e && (Ke(), Re("switch tab", () => Mc(e)));
  },
  close: (e) => {
    Ke(), Re("close tab", () => zj(e));
  },
  move: (e, t) => {
    ge.move(e, t) && (Ot(), gn());
  }
}, Z("project-tabs-root"));
function Ot() {
  $j.setTabs(ge.all.map((e) => ({
    id: e.id,
    name: Pc(e),
    active: e === ge.active,
    changed: e.changed,
    group: e.group,
    thumbnail: e.group ? e.record.thumbnail : null
  }))), E.home.setAttribute("aria-pressed", String(ge.active === null));
}
function Nc(e) {
  e.record.thumbnail && URL.revokeObjectURL(e.record.thumbnail), e.record.thumbnail = null;
}
function Tc(e) {
  e.group && Re("tab thumbnail", async () => {
    if (!(!e.group || !ge.all.includes(e)))
      try {
        const t = await so(_d(e.id));
        if (!e.group || !ge.all.includes(e)) {
          URL.revokeObjectURL(t);
          return;
        }
        Nc(e), e.record.thumbnail = t, Ot();
      } catch (t) {
        console.error(`could not read the thumbnail of ${e.id}`, t);
      }
  });
}
async function _j(e) {
  const n = (await Dg(e)).pages.map((s) => s.project), o = eC(n, ge.all.map((s) => s.id));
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
    for (const s of o.toOpen) r.push([s, await tr(s)]);
  } catch (s) {
    for (const [a] of r) await Hd(a).catch(() => !1);
    throw s;
  }
  is();
  for (const [s, a] of r) {
    const { entry: i } = ge.open(s, () => mc(s));
    i.record.state.document = a;
  }
  ge.arrange(o.order), ge.setGroup(e, o.pages), Ot(), gn(), await Qo(ge.find(o.pages[0]));
  for (const s of o.pages) {
    const a = ge.find(s);
    a && Tc(a);
  }
  ye(y("pageSets.opened", { set: e, count: o.pages.length }));
}
function gn() {
  const e = ge.serialize();
  e.active === null && kr !== null && ge.has(kr) && (e.active = kr), jg(e).catch((t) => {
    console.error("could not save the open tabs", t);
  });
}
function is() {
  const e = ge.active;
  if (!e) return;
  const t = e.record;
  Ke(), po(), jc(), kh(), t.layerQuery = Or, t.historySnapshot = es, t.activeDock = ts, t.addSection = E.addPanel.classList.contains("collapsed") ? null : Ic, t.templateDraft = Tt.draft(), S.drag = null, Zt.close(), zn(!1), At(), Ih(), Zi++, Ji++, el++, Cn.clear(), e.group && Tc(e);
}
function Ih() {
  const e = E.canvasImage.src;
  E.canvasImage.removeAttribute("src"), delete E.canvasImage.dataset.previewName, e.startsWith("blob:") && URL.revokeObjectURL(e), bc = null, no = null, Da();
}
function ro(e) {
  ge.activate(e?.id ?? null), e && Cg(e.id), kr = null;
  const t = e?.record;
  if (S = t?.state ?? pc(null), zd(S.project, S.document), Or = t?.layerQuery ?? "", es = t?.historySnapshot ?? null, ts = t?.activeDock ?? "layers", Un.setCurrentProject(e?.id ?? null), t && t.addSection !== void 0) {
    if (t.addSection === null) pr();
    else if (t.addSection !== Ic || E.addPanel.classList.contains("collapsed")) {
      const n = ol.find(([o]) => o === t.addSection);
      n && fr(n[0], n[2]);
    }
  }
  Ot();
}
async function Mc(e) {
  const t = ge.active;
  if (t && t.id === e) {
    S.selection = [], At(), await nl();
    return;
  }
  if (is(), e === null) {
    ro(null), Ho(), gn();
    return;
  }
  const n = ge.find(e);
  if (n) {
    await Qo(n), gn();
    return;
  }
  const { entry: o } = ge.open(e, () => mc(e));
  try {
    ro(o), await nl();
  } catch (r) {
    throw ge.close(o.id), ro(null), t && ge.has(t.id) ? await Qo(t).catch(() => Ho()) : Ho(), r;
  }
  Ot(), gn();
}
async function Qo(e) {
  ro(e);
  const t = e.record;
  if (!S.document) {
    await nl(t.templateDraft);
    return;
  }
  try {
    await Ve();
  } catch (n) {
    throw vo(S.document), n;
  }
  await Tt.projectChanged(t.templateDraft), Ac(), Ot(), ye(y("projects.opened", { name: Pc(e) }));
}
async function zj(e) {
  const t = ge.find(e);
  if (!t) return;
  const n = Pc(t), o = ge.active === t;
  o && is();
  const { next: r } = ge.close(e);
  Nc(t), Ot(), gn();
  const s = Vd(e);
  o && await uj(), await s, await Hd(e), o && (r ? await Qo(r) : (ro(null), Ho())), ye(y("tabs.closed", { name: n }));
}
async function Fj(e) {
  const t = ge.find(e);
  if (!t) return;
  const n = ge.active === t;
  n && is();
  const { next: o } = ge.close(e);
  Nc(t), Vd(e), n && (o ? await Qo(o) : (ro(null), Ho())), Ot(), gn();
}
async function Bj(e) {
  let t;
  try {
    t = JS(await Yg());
  } catch (o) {
    console.error("could not read the open tabs", o);
    return;
  }
  for (const o of t.projects)
    if (!(!e.has(o) || ge.has(o)))
      try {
        const r = await tr(o), { entry: s } = ge.open(o, () => mc(o));
        s.record.state.document = r;
      } catch (r) {
        console.error(`could not restore the tab of ${o}`, r);
      }
  if (ge.size === 0) return;
  const n = ge.find(t.active) ?? ge.all[0];
  try {
    await Qo(n);
  } catch (o) {
    rn("open", o);
  }
  Ot(), gn();
}
function Ac() {
  E.renameProject.disabled = !S.project, E.duplicateProject.disabled = !S.project, E.deleteProject.disabled = !S.project, E.reload.disabled = !S.project;
}
async function nl(e = null) {
  Fn(!1, !1);
  try {
    await Ve();
  } catch (t) {
    const n = t instanceof yt ? t.details : null, o = n && typeof n.pid == "number" ? n.pid : null;
    if (!(t instanceof yt) || t.code !== "projectLocked" || o === null || !S.project)
      throw t;
    const r = Rc.get(S.project) ?? S.project;
    if (!window.confirm(y("projects.recoverLockConfirm", { pid: o, tab: r }))) throw t;
    await xg(S.project, o), await Ve(), ye(y("projects.recovered"));
  }
  if (await Tt.projectChanged(e), Ac(), Ot(), ye(y("projects.opened", { name: S.document?.name ?? S.project ?? "" })), S.project)
    try {
      const t = await Sg(S.project);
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
E.reload.addEventListener("click", () => {
  Re("reload", async () => {
    await Ve(), ye(y("projects.refreshed"));
  });
});
E.newProject.addEventListener("click", () => {
  Un.setOpen(!1), ej.open();
});
let kr = null;
async function Vj() {
  const e = ge.active;
  e && (is(), ro(null), kr = e.id, Ho(), await _c());
}
E.home.addEventListener("click", () => {
  ge.active && (Ke(), Re("home", Vj));
});
E.emptyCreate.addEventListener("click", () => E.newProject.click());
E.agents.addEventListener("click", () => {
  eh.open();
});
const ol = [
  ["add-text-section", "toolbar.textButton", E.addText],
  ["add-shape-section", "toolbar.elementsButton", E.addShape],
  ["add-upload-section", "toolbar.uploadsButton", E.addImage],
  ["add-template-section", "toolbar.templatesButton", E.templatesToggle],
  ["add-fonts-section", "toolbar.fontsButton", E.addFonts]
];
function Lh(e) {
  for (const t of [E.selectTool, E.addText, E.addShape, E.addImage, E.templatesToggle, E.addFonts]) {
    const n = t === e;
    t.classList.toggle("active", n), t.setAttribute("aria-pressed", String(n));
  }
}
let Ic = null;
function dr() {
  return window.matchMedia("(max-width: 900px)").matches;
}
function Lc() {
  return dr() ? E.structure.classList.contains("mobile-open") : !E.structure.classList.contains("dock-closed");
}
function yo(e) {
  e && Fn(!1, !1), dr() ? E.structure.classList.toggle("mobile-open", e) : E.structure.classList.toggle("dock-closed", !e), E.dockToggle.setAttribute("aria-expanded", String(Lc()));
}
function Bo() {
  return E.workspace.classList.contains("panels-hidden");
}
function Fn(e, t = !0) {
  if (e === Bo() || e && E.canvas.hidden) return;
  const n = document.activeElement, o = E.templatesPanel, r = n instanceof HTMLElement && [E.addPanel, E.structure, E.inspector, E.selectTool.closest(".toolrail"), E.positionPopover, o].some((s) => s?.contains(n));
  E.workspace.classList.toggle("panels-hidden", e), mg(e), e && (zn(!1), o.classList.contains("open") && (Tt.setOpen(!1), E.openTemplates.hidden = !1), r && (E.canvas.hidden ? E.panelsToggle.getClientRects().length > 0 ? E.panelsToggle : E.home : E.canvas).focus()), t && ye(e ? y("panels.hiddenStatus", { keys: hg("panels.toggle") }) : y("panels.shownStatus"));
}
let Er = null;
function fr(e = "add-text-section", t = E.addText) {
  Fn(!1, !1), Ic = e, e !== "add-fonts-section" && Go.releaseSamples();
  const n = document.activeElement;
  n instanceof HTMLButtonElement && !E.addPanel.contains(n) ? Er = n : (E.addPanel.classList.contains("collapsed") || !Er) && (Er = t), E.addPanel.classList.remove("collapsed"), dr() && yo(!1), Tt.setOpen(!1);
  const o = ol.find(([s]) => s === e)?.[1] ?? "toolbar.textButton";
  E.addPanelTitle.dataset.i18n = o, E.addPanelTitle.textContent = y(o);
  for (const [s] of ol) {
    const a = document.getElementById(s);
    a && (a.hidden = s !== e);
  }
  const r = e === "add-template-section";
  Tt.setOpen(r && Tt.isVisible()), E.openTemplates.hidden = r && Tt.isVisible(), E.addPanel.scrollTop = 0, Lh(t);
}
function pr() {
  Go.releaseSamples(), E.addPanel.classList.add("collapsed"), Lh(E.selectTool);
}
function Hj() {
  const e = Er;
  pr(), Er = null, e && e.isConnected && e.getClientRects().length > 0 ? e.focus() : E.canvas.hidden || E.canvas.focus();
}
E.addPanelClose.addEventListener("click", pr);
E.addText.addEventListener("click", () => fr("add-text-section", E.addText));
E.addShape.addEventListener("click", () => fr("add-shape-section", E.addShape));
E.addImage.addEventListener("click", () => fr("add-upload-section", E.addImage));
E.templatesToggle.addEventListener("click", () => fr("add-template-section", E.templatesToggle));
E.addFonts.addEventListener("click", () => {
  Re("fonts", () => za());
});
async function za(e = !1) {
  fr("add-fonts-section", E.addFonts), await Go.reload(), e && Go.focusInstall();
}
async function Wj(e) {
  try {
    return ((await Ad()).packs.mono ?? []).find((n) => e.includes(n));
  } catch {
    return;
  }
}
async function Uj(e) {
  const t = await Wg(), n = (e === "caption" ? await Wj(t) : void 0) ?? t[0];
  if (!n) {
    ye(y("fonts.noneInstalled"), "error"), await za(!0);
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
  }, a = (await Vn(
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
  const c = vc();
  c?.type === "text" && Jo(c);
}
async function qj(e) {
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
  }, o = e === "line" ? { stroke: { color: Zm, width: Jm } } : { fill: hc }, r = e === "rect" ? { kind: "rect", cornerRadius: 0 } : { kind: e }, a = (await Vn(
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
async function Kj(e) {
  if (!S.project || !S.document) return;
  const t = 320, n = 240, o = {
    x: Math.round((S.document.canvas.width - t) / 2),
    y: Math.round((S.document.canvas.height - n) / 2),
    width: t,
    height: n
  }, s = (await Vn(
    S.project,
    {
      op: "create",
      position: { at: "root" },
      transform: o,
      type: "shape",
      shape: { kind: "path", d: e },
      fill: hc
    },
    Le(S.document)
  )).created?.[0];
  s && (S.selection = [s]), ye(y("editor.addedPath")), await Ve();
}
E.addPanel.addEventListener("click", (e) => {
  const t = e.target, o = t.closest("[data-text-preset]")?.dataset.textPreset;
  o && Re(`add ${o}`, () => Uj(o));
  const r = t.closest("[data-shape]")?.dataset.shape;
  (r === "rect" || r === "ellipse" || r === "line") && Re(`add ${r}`, () => qj(r)), r === "path" && ns("editor.addPathTitle", "editor.pathDataLabel", "editor.addPathButton", (s) => {
    Re("add path", () => Kj(s));
  });
});
E.undo.addEventListener("click", () => {
  Re("undo", async () => {
    if (!S.project) return;
    const e = await Og(S.project);
    ye(y("status.undoDone", { version: e.version })), await Ve();
  });
});
E.redo.addEventListener("click", () => {
  Re("redo", async () => {
    if (!S.project) return;
    const e = await $g(S.project);
    ye(y("status.redoDone", { version: e.version })), await Ve();
  });
});
E.exportButton.addEventListener("click", () => QC.open());
_g((e) => rl(
  e,
  e.type === "image/svg+xml" || e.name.toLowerCase().endsWith(".svg") ? "svg" : "image"
));
ig(Yj);
function Yj(e) {
  Re("add asset", async () => {
    if (!S.project || !S.document) return;
    const { width: t, height: n } = _m(e, S.document.canvas), o = {
      x: Math.round((S.document.canvas.width - t) / 2),
      y: Math.round((S.document.canvas.height - n) / 2),
      width: t,
      height: n
    }, r = e.mediaType === "image/svg+xml" ? { op: "create", position: { at: "root" }, transform: o, type: "svg", asset: e.id } : { op: "create", position: { at: "root" }, transform: o, type: "image", asset: e.id, fit: "contain" }, s = await Vn(S.project, r, Le(S.document));
    s.created?.length && (S.selection = s.created), ye(y("uploads.addedVersion", { name: zg(e), version: s.version })), await Ve();
  });
}
function Dh(e, t) {
  return new Promise((n, o) => {
    an.enqueue({
      label: e,
      coalesceKey: null,
      run: async () => {
        try {
          await t(), n();
        } catch (r) {
          const s = r instanceof yt ? r.code === "malformedRequest" ? r.message : Aa(r) : String(r);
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
  Qm.insert((e) => Dh("insert generated layer", async () => {
    if (!S.project || !S.document) return;
    const t = await Zg(S.project, e, Le(S.document));
    S.selection = [t.layer], ye(y("generated.addedVersion", { version: t.version })), await Ve();
  }));
});
function rl(e, t, n) {
  e && Re(t === "svg" ? "add vector" : "add image", async () => {
    if (!(!S.project || !S.document)) {
      E.uploadFeedback.textContent = y("uploads.uploading", { name: e.name });
      try {
        const o = await al(S.project, e), r = o.asset.mediaType === "image/svg+xml" || t === "svg", { width: s, height: a } = _m(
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
        }, d = await Vn(
          S.project,
          u,
          o.version
        );
        d.created?.length && (S.selection = d.created), ye(y("uploads.addedVersion", { name: e.name, version: d.version })), E.uploadFeedback.textContent = y("uploads.added", { name: e.name }), await Ve();
      } catch (o) {
        throw E.uploadFeedback.textContent = y("uploads.failed", { name: e.name }), o;
      }
    }
  });
}
for (const e of ["dragenter", "dragover"])
  E.stageViewport.addEventListener(e, (t) => t.preventDefault());
E.stageViewport.addEventListener("drop", (e) => {
  e.preventDefault();
  const t = e.dataTransfer?.files[0];
  if (!t || !S.document) return;
  const n = E.canvas.getBoundingClientRect();
  if (e.clientX < n.left || e.clientX > n.right || e.clientY < n.top || e.clientY > n.bottom) {
    rl(t, t.type === "image/svg+xml" ? "svg" : "image");
    return;
  }
  const o = {
    x: (e.clientX - n.left) / n.width * S.document.canvas.width - 150,
    y: (e.clientY - n.top) / n.height * S.document.canvas.height - 100
  };
  rl(t, t.type === "image/svg+xml" ? "svg" : "image", o);
});
function mr(e) {
  ts = e, Lt();
}
E.historyShortcut.addEventListener("click", () => mr("history"));
E.dockToggle.addEventListener("click", () => {
  const e = !Lc();
  yo(e), e && (dr() && pr(), E.layersTab.focus());
});
E.selectTool.addEventListener("click", () => {
  S.document && (pr(), Tt.setOpen(!1), dr() && yo(!1), E.canvas.focus());
});
E.positionClose.addEventListener("click", () => zn(!1));
E.positionPopover.addEventListener("click", (e) => {
  const t = e.target.closest(
    "[data-canvas-anchor], [data-layout]"
  ), n = t?.dataset.canvasAnchor;
  if (n && !t.disabled && S.selection.length > 0 && S.document) {
    const a = ss(), i = xh(a);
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
    const d = [], m = u.horizontal === "left" ? 0 : u.horizontal === "right" ? S.document.canvas.width - i.width : (S.document.canvas.width - i.width) / 2, p = u.vertical === "top" ? 0 : u.vertical === "bottom" ? S.document.canvas.height - i.height : (S.document.canvas.height - i.height) / 2;
    for (const g of Bt())
      d.push({ op: "move", id: g.id, dx: m - i.x, dy: p - i.y });
    zn(!1), jj(`place layer ${t.title.toLowerCase()}`, d);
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
  s && (zn(!1), ue("arrange layers", s));
});
document.addEventListener("pointerdown", (e) => {
  const t = e.target;
  il() && !E.positionPopover.contains(t) && !E.inspector.contains(t) && zn(!1), Zt.isOpen() && !E.contextMenu.contains(t) && Zt.close();
});
E.openTemplates.addEventListener("click", () => {
  if (!Tt.isVisible()) {
    ye(y("editor.noSlotsHint")), pr(), mr("properties"), yo(!0);
    return;
  }
  Tt.setOpen(!0), E.openTemplates.hidden = !0, E.templatesPanel.scrollIntoView({ block: "nearest" });
});
E.templatesClose.addEventListener("click", () => {
  Tt.setOpen(!1), E.openTemplates.hidden = !1;
});
E.zoomOut.addEventListener("click", () => as(La() / 1.2));
E.zoomIn.addEventListener("click", () => as(La() * 1.2));
E.zoomValue.addEventListener("click", () => as(null));
E.zoom100.addEventListener("click", () => as(1));
E.zoomFit.addEventListener("click", () => as(null));
E.panelsToggle.addEventListener("click", () => Fn(!Bo()));
E.editCanvas.addEventListener("click", () => {
  Zt.close(), S.selection = [], Lt(), mt(), pt(), mr("properties"), Fn(!1, !1), yo(!0);
});
E.stageViewport.addEventListener("wheel", (e) => {
  if (!(e.ctrlKey || e.metaKey) || (e.preventDefault(), S.drag || E.overlay.querySelector(".selection-marquee"))) return;
  const t = e.deltaMode === WheelEvent.DOM_DELTA_LINE ? e.deltaY * 16 : e.deltaMode === WheelEvent.DOM_DELTA_PAGE ? e.deltaY * E.stageViewport.clientHeight : e.deltaY, n = Math.exp(-t * Math.log(1.1) / 100);
  Lj(n, e.clientX, e.clientY);
}, { passive: !1 });
E.stageViewport.addEventListener("scroll", () => {
  !S.document || E.canvas.hidden || !jc() || (Ht && (Ht.stale = !0), _n());
}, { passive: !0 });
function Oh() {
  E.structure.classList.remove("mobile-open"), dr() && (Go.releaseSamples(), E.addPanel.classList.add("collapsed")), E.dockToggle.setAttribute("aria-expanded", String(Lc()));
}
const Xj = new MutationObserver($a);
for (const e of [E.workspace, E.addPanel, E.structure])
  Xj.observe(e, { attributes: !0, attributeFilter: ["class"] });
const yi = E.statusChromeRoot.querySelector(".notice-stack");
yi && new ResizeObserver(() => {
  const e = yi.offsetHeight;
  E.workspace.style.setProperty("--notice-height", `${e}px`), E.workspace.toggleAttribute("data-notice", e > 0), $a();
}).observe(yi);
window.addEventListener("resize", () => {
  $a(), Oh();
});
const Gj = new ResizeObserver($a);
Gj.observe(E.stageViewport);
Oh();
let er = !1, xr = null, Dc = !1, $h = !1, Vo = null;
window.addEventListener("keydown", (e) => {
  ["Shift", "Control", "Alt", "Meta"].includes(e.key) || (Dc = !0);
}, { capture: !0 });
window.addEventListener("pointerdown", () => {
  Dc = !1;
}, { capture: !0 });
window.addEventListener("focusin", () => {
  $h = Dc;
}, { capture: !0 });
E.stageViewport.addEventListener("pointermove", (e) => {
  e.pointerType !== "touch" && (Vo = { x: e.clientX, y: e.clientY });
}, { passive: !0 });
E.stageViewport.addEventListener("pointerleave", () => {
  Vo = null;
});
E.canvas.addEventListener("blur", () => {
  delete E.canvas.dataset.pointerFocus;
});
function Zj() {
  if (!Vo) return !1;
  const e = document.elementFromPoint(Vo.x, Vo.y);
  return e !== null && E.stageViewport.contains(e);
}
function Jj(e) {
  e.pointerType !== "touch" && (Vo = { x: e.clientX, y: e.clientY }), !(!S.document || E.canvas.hidden) && (Oc(e.target) || (E.canvas.dataset.pointerFocus = "", document.activeElement !== E.canvas && E.canvas.focus({ preventScroll: !0 })));
}
window.addEventListener("keyup", (e) => {
  wh(e) || e.code === "Space" && (er && e.preventDefault(), er = !1, E.stageViewport.classList.remove("pan-ready"));
});
window.addEventListener("blur", () => {
  er = !1, E.stageViewport.classList.remove("pan-ready"), xr?.();
});
E.stageViewport.addEventListener("pointerdown", (e) => {
  if (Jj(e), e.button !== 1 && !(er && e.button === 0)) {
    po();
    return;
  }
  e.preventDefault(), e.stopPropagation(), xr?.();
  let t = { x: e.clientX, y: e.clientY };
  E.stageViewport.classList.add("panning");
  const n = (s) => {
    s.pointerId === e.pointerId && (Dj(s.clientX - t.x, s.clientY - t.y), t = { x: s.clientX, y: s.clientY });
  }, o = () => {
    window.removeEventListener("pointermove", n), window.removeEventListener("pointerup", r), window.removeEventListener("pointercancel", r), window.removeEventListener("blur", o), E.stageViewport.classList.remove("panning"), xr === o && (xr = null), Ht && (po(), _n());
  }, r = (s) => {
    s.pointerId === e.pointerId && o();
  };
  xr = o, window.addEventListener("pointermove", n), window.addEventListener("pointerup", r), window.addEventListener("pointercancel", r), window.addEventListener("blur", o, { once: !0 });
}, { capture: !0 });
E.overlay.addEventListener("pointerdown", (e) => {
  if (er || e.target !== E.overlay || e.button !== 0 || !S.document) return;
  e.preventDefault();
  const t = E.canvas.getBoundingClientRect(), n = (c) => Math.min(t.right, Math.max(t.left, c)), o = (c) => Math.min(t.bottom, Math.max(t.top, c)), r = { x: n(e.clientX), y: o(e.clientY) }, s = document.createElement("div");
  s.className = "selection-marquee", E.overlay.append(s);
  const a = (c) => {
    const u = n(c.clientX), d = o(c.clientY), m = Math.min(r.x, u), p = Math.min(r.y, d), g = Math.max(r.x, u), h = Math.max(r.y, d);
    s.style.left = `${(m - t.left) / t.width * 100}%`, s.style.top = `${(p - t.top) / t.height * 100}%`, s.style.width = `${(g - m) / t.width * 100}%`, s.style.height = `${(h - p) / t.height * 100}%`;
  }, i = (c) => {
    window.removeEventListener("pointermove", a), window.removeEventListener("pointerup", i);
    const u = n(c.clientX), d = o(c.clientY), m = {
      left: Math.min(r.x, u),
      top: Math.min(r.y, d),
      right: Math.max(r.x, u),
      bottom: Math.max(r.y, d)
    }, p = [...E.overlay.querySelectorAll(".layer-hitbox")].filter((g) => {
      const h = g.getBoundingClientRect();
      return h.right >= m.left && h.left <= m.right && h.bottom >= m.top && h.top <= m.bottom;
    }).map((g) => g.dataset.id).filter((g) => !!g);
    S.selection = e.shiftKey ? [.../* @__PURE__ */ new Set([...S.selection, ...p])] : p, Lt(), pt(), mt();
  };
  window.addEventListener("pointermove", a), window.addEventListener("pointerup", i);
});
const Qj = 'button, a[href], summary, [role="button"], [role="link"], [role="menuitem"], [role="option"], [role="tab"], [role="treeitem"]', ek = 'dialog, [role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"]';
function tk(e) {
  if (!S.document || E.canvas.hidden || S.editingText || ft.isOpen() || Zt.isOpen()) return !1;
  const t = e instanceof Element ? e : null;
  return !t || t === document.body || t === document.documentElement ? !0 : Oc(t) || t.closest(ek) ? !1 : t === E.canvas || !$h && Zj() ? !0 : E.stageViewport.contains(t) && !t.closest(Qj);
}
function Oc(e) {
  const t = e;
  return t ? t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable : !1;
}
window.addEventListener("keydown", (e) => {
  if (wh(e)) return;
  if (e.key === "Escape" && cn) {
    e.preventDefault(), Ke();
    return;
  }
  const t = lg("panels.toggle", e);
  if (t.includes("global")) {
    e.preventDefault(), Fn(!Bo());
    return;
  }
  if (Oc(e.target)) return;
  if (t.includes("canvas") && e.target === E.canvas && !E.canvas.hidden && !S.editingText && !ft.isOpen() && !Zt.isOpen() && !E.templatesPanel.classList.contains("open") && !(document.activeElement instanceof Element && document.activeElement.closest("[data-resize-handle], .rotation-handle"))) {
    e.preventDefault(), Fn(!Bo());
    return;
  }
  if (e.target instanceof Element && e.target.closest("button[data-text-align]") && (e.key === "Enter" || e.code === "Space")) return;
  const n = e.ctrlKey || e.metaKey;
  if (e.code === "Space") {
    if (!tk(e.target)) return;
    er = !0, E.stageViewport.classList.add("pan-ready"), e.preventDefault();
    return;
  }
  if (n && e.key.toLowerCase() === "z") {
    e.preventDefault(), (e.shiftKey ? E.redo : E.undo).click();
    return;
  }
  const o = e.key.toLowerCase();
  if (n && o === "c") {
    e.preventDefault(), Ks();
    return;
  }
  if (n && o === "x") {
    e.preventDefault(), Bt().every(st) && Ks() && Hr("cut layers");
    return;
  }
  if (n && o === "v") {
    e.preventDefault(), Mh();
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
    const u = E.canvas.getBoundingClientRect();
    Wr(u.left + u.width / 2, u.top + u.height / 2);
    return;
  }
  if (e.key === "Escape") {
    if (Zt.isOpen()) {
      Zt.close(), E.canvas.focus();
      return;
    }
    if (ft.isOpen()) {
      ft.close();
      return;
    }
    if (!E.addPanel.classList.contains("collapsed") && !Bo()) {
      e.preventDefault(), Hj();
      return;
    }
    S.selection = [], Zt.close(), zn(!1), Lt(), mt(), pt();
    return;
  }
  const r = vc(), s = Bt();
  if ((e.key === "Enter" || e.key === "F2") && r?.type === "text" && st(r)) {
    e.preventDefault(), Jo(r);
    return;
  }
  if (s.length === 0 || s.some((u) => !st(u))) return;
  if (e.key === "Delete" || e.key === "Backspace") {
    e.preventDefault(), Hr();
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
function Ho() {
  Ke(), Fn(!1, !1), ll(null), E.canvas.hidden = !0, E.canvasControlsRoot.hidden = !0, E.canvasHints.hidden = !0, kh(), Tj(), Ih(), E.canvasEmpty.hidden = !1, E.stageViewport.scrollTo(0, 0), Ac(), E.undo.disabled = !0, E.redo.disabled = !0, E.version.textContent = "–", Lt(), mt(), pt();
}
function _h(e, t) {
  ns("projects.renameTitle", "common.name", "projects.rename", (n) => {
    Re("rename project", async () => {
      const o = await Ug(e, n);
      ye(y("projects.renamed", { oldName: t ?? e, newName: n }));
      const r = ge.find(e);
      r && ge.rename(e, o.project) && (r.record.state.project = o.project, gn()), await hr(), r && ge.active === r && (Un.setCurrentProject(o.project), await Ve()), Ot();
    });
  });
}
function nk(e, t) {
  ns("projects.duplicateTitle", "common.name", "projects.duplicate", (n) => {
    Re("copy project", async () => {
      const o = await qg(e, n);
      await hr(o.id), ye(y("projects.duplicated", { name: t ?? e, newName: o.id }));
    });
  });
}
function zh(e, t) {
  const n = t ?? e, o = y("projects.deleteConfirm", { name: n });
  window.confirm(o) && Re("delete project", async () => {
    await Kg(e), await Fj(e), ye(y("projects.deleted", { name: n })), await hr();
  });
}
E.renameProject.addEventListener("click", () => {
  const e = S.project;
  e && (ft.isOpen() && ft.close(), _h(e, S.document?.name ?? null));
});
E.duplicateProject.addEventListener("click", () => {
  const e = S.project;
  e && (ft.isOpen() && ft.close(), nk(e, S.document?.name ?? null));
});
E.deleteProject.addEventListener("click", () => {
  const e = S.project;
  e && (ft.isOpen() && ft.close(), zh(e, S.document?.name ?? null));
});
async function hr(e) {
  e && (E.search.value = "");
  const t = E.search.value.trim(), { projects: n, unreadable: o } = await Od(t);
  Fh(n, t, o);
  try {
    Un.setPageSets(await vg());
  } catch (r) {
    console.error("could not read the page sets", r);
  }
  return e && await Mc(e), await _c(), n;
}
function Fh(e, t, n = []) {
  $c = Bh(e);
  for (const o of e) o.name && Rc.set(o.id, o.name);
  Un.setProjects(e, t, S.project, n);
}
const ok = 1500;
let $c = "";
function Bh(e) {
  return e.map((t) => `${t.id}\0${t.name ?? ""}\0${t.layers}`).join(`
`);
}
let Ed = !0;
async function sl() {
  if (Ed)
    try {
      const { count: e } = await yg();
      Bc(e);
    } catch (e) {
      e instanceof yt && e.code.startsWith("http4") && (Ed = !1, Bc(null));
    }
}
let dn = null;
function rk(e) {
  return e instanceof HTMLInputElement || e instanceof HTMLTextAreaElement || e instanceof HTMLElement && e.isContentEditable;
}
document.addEventListener("input", (e) => {
  e.target !== E.search && rk(e.target) && (dn = e.target);
}, !0);
document.addEventListener("change", (e) => {
  e.target === dn && (dn = null);
}, !0);
document.addEventListener("focusout", (e) => {
  e.target === dn && (dn = null);
}, !0);
function sk() {
  return dn instanceof Node && !dn.isConnected && (dn = null), dn !== null;
}
function Rd() {
  return document.visibilityState === "visible" && !Xm && !S.drag && !S.editingText && !sk() && !document.body.classList.contains("stopped");
}
let bi = !1;
async function ak() {
  if (!(bi || !Rd())) {
    if (!Yi()) {
      sl();
      return;
    }
    bi = !0;
    try {
      const e = E.search.value.trim(), { projects: t, unreadable: n } = await Od(e);
      if (!Rd()) return;
      sl(), Bh(t) !== $c && document.activeElement !== document.getElementById("project-search") && (Fh(t, e, n), S.project || _c().catch(() => {
      })), ik(t);
      const o = S.project, r = t.find((a) => a.id === o), s = S.document;
      if (!o || !r || !s || r.documentId !== s.id || r.version === Le(s)) return;
      Re("follow", async () => {
        S.project !== o || S.drag || S.editingText || await Ve();
      });
    } catch {
    } finally {
      bi = !1;
    }
  }
}
function ik(e) {
  for (const t of ge.all) {
    if (t === ge.active) continue;
    const n = t.record.state.document, o = e.find((r) => r.id === t.id);
    !n || !o || o.documentId !== n.id || o.version === Le(n) || Re("follow tab", async () => {
      if (ge.active === t || !ge.all.includes(t)) return;
      const r = await tr(t.id);
      if (ge.active === t || !ge.all.includes(t)) return;
      const s = t.record;
      s.state.document = r, s.state.selection = s.state.selection.filter(
        (a) => He(De(r)).some(({ layer: i }) => i.id === a)
      ), s.historySnapshot = null, ge.markChanged(t.id), Ot(), Tc(t);
    });
  }
}
window.setInterval(() => {
  ak();
}, ok);
let wi = [], xi = 0;
async function _c() {
  const e = ++xi;
  for (const o of wi) URL.revokeObjectURL(o);
  wi = [];
  const t = await bg(8);
  if (e !== xi) return;
  const n = await Promise.all(t.map(async (o) => {
    try {
      return { project: o, thumbnail: await so(_d(o.id)) };
    } catch {
      return { project: o, thumbnail: null };
    }
  }));
  if (e !== xi) {
    for (const { thumbnail: o } of n) o && URL.revokeObjectURL(o);
    return;
  }
  wi = n.flatMap(({ thumbnail: o }) => o ? [o] : []), wg(
    E.recents,
    n,
    (o) => Ah(o),
    (o, r) => _h(o, r),
    (o, r) => zh(o, r)
  );
}
E.shutdown.addEventListener("click", () => {
  window.confirm(y("projects.stopConfirm")) && Re("stop", async () => {
    await Fg(), E.shutdown.disabled = !0, document.body.classList.add("stopped"), ye(y("app.stopped"));
  });
});
Re("start", async () => {
  const e = await Bg();
  E.shutdown.hidden = !e.canShutdown, _r = CS(e.version), Z("setting-version").textContent = e.version, Z("setting-executable").textContent = e.executable ?? "—";
  try {
    await Go.reload();
  } catch {
  }
  const t = await hr();
  await Bj(new Set(t.map((n) => n.id))), sl(), nh(), ye(y("status.ready", { version: e.version })), !$c && !E.search.value.trim() && eh.offerOnFirstRun();
});
