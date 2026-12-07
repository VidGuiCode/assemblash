import { r as h, F as Nh, H as Rn, t as rr, v as Xt, R as bn, M as Th, J as Ph, f as ie, u as Q, w as xi, y as Sr, K as Si, j as c, B as ee, N as ku, a as De, c as ze, o as Ie, z as ws, d as un, b as Cr, O as Eu, n as Ct, x as sr, P as Bn, l as Ru, E as Ah, Q as Mh, V as Ih, W as Dh, I as Lh, C as Oh, U as Kn, X as Mn, g as it, h as Fe, Y as os, Z as xs, _ as Do, e as Nu, $ as $h, A as tr, L as zh, m as Ue, i as _e, T as te, S as me, k as ae, G as Ne, a0 as _h, a1 as Ci } from "./chunk-mantine-root.js";
import { m as Tu, i as Pu, c as en, u as We, O as ji, a as Au, g as Lo, b as Mu, S as Ss, s as Fh, d as Bh, e as Vh, p as ki, f as Hh, h as Iu, j as Uh, k as Wh, l as Du, n as qc, o as qh, q as Ei, r as Kh } from "./chunk-main.js";
import { a as et, u as Mt, C as Cs, I as Pt, b as Xh, d as Yh, c as jt, r as Kc, T as Xc } from "./chunk-Title.js";
import { t as y, formatNumber as je, formatCount as Et, getLocale as Ri, setLocale as Gh } from "./i18n.js";
function rs(e, t) {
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
function Yc(e, t, n) {
  for (let o = e - 1; o >= 0; o -= 1) if (!t[o].disabled) return o;
  if (n) {
    for (let o = t.length - 1; o > -1; o -= 1) if (!t[o].disabled) return o;
  }
  return e;
}
function Gc(e, t, n) {
  for (let o = e + 1; o < t.length; o += 1) if (!t[o].disabled) return o;
  if (n) {
    for (let o = 0; o < t.length; o += 1) if (!t[o].disabled) return o;
  }
  return e;
}
function Jh(e, t, n) {
  return ar(e, n) === ar(t, n);
}
function Lu({ parentSelector: e, siblingSelector: t, onKeyDown: n, loop: o = !0, activateOnFocus: r = !1, dir: s = "rtl", orientation: a }) {
  return (i) => {
    n?.(i);
    const l = Array.from(ar(i.currentTarget, e)?.querySelectorAll(t) || []).filter((g) => Jh(i.currentTarget, g, e)), u = l.findIndex((g) => i.currentTarget === g), f = Gc(u, l, o), p = Yc(u, l, o), d = s === "rtl" ? p : f, m = s === "rtl" ? f : p;
    switch (i.key) {
      case "ArrowRight":
        a === "horizontal" && (i.stopPropagation(), i.preventDefault(), l[d].focus(), r && l[d].click());
        break;
      case "ArrowLeft":
        a === "horizontal" && (i.stopPropagation(), i.preventDefault(), l[m].focus(), r && l[m].click());
        break;
      case "ArrowUp":
        a === "vertical" && (i.stopPropagation(), i.preventDefault(), l[p].focus(), r && l[p].click());
        break;
      case "ArrowDown":
        a === "vertical" && (i.stopPropagation(), i.preventDefault(), l[f].focus(), r && l[f].click());
        break;
      case "Home":
        i.stopPropagation(), i.preventDefault(), l[Gc(-1, l, !1)]?.focus();
        break;
      case "End":
        i.stopPropagation(), i.preventDefault(), l[Yc(l.length, l, !1)]?.focus();
    }
  };
}
const ss = () => {
};
function Zh(e, t = { active: !0 }) {
  return typeof e != "function" || !t.active ? t.onKeyDown || ss : (n) => {
    n.key === "Escape" && (e(n), t.onTrigger?.());
  };
}
function uo(e, t) {
  return (n) => {
    e?.(n), t?.(n);
  };
}
function kn(e, t, n) {
  return t === void 0 && n === void 0 ? e : t !== void 0 && n === void 0 ? Math.max(e, t) : Math.min(t === void 0 && n !== void 0 ? e : Math.max(e, t), n);
}
function Qh(e, t) {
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
function bo(e) {
  const t = h.useRef(e);
  return h.useEffect(() => {
    t.current = e;
  }), h.useMemo(() => ((...n) => t.current?.(...n)), []);
}
function js(e, t) {
  const { delay: n, flushOnUnmount: o, leading: r, maxWait: s } = typeof t == "number" ? {
    delay: t,
    flushOnUnmount: !1,
    leading: !1,
    maxWait: void 0
  } : t, a = bo(e), i = h.useRef(0), l = h.useRef(0), u = h.useRef(null), f = h.useMemo(() => {
    const p = Object.assign((...d) => {
      window.clearTimeout(i.current), u.current = d;
      const m = p._isFirstCall;
      p._isFirstCall = !1;
      function g() {
        window.clearTimeout(i.current), window.clearTimeout(l.current), i.current = 0, l.current = 0, p._isFirstCall = !0, p._hasPendingCallback = !1;
      }
      function b() {
        s !== void 0 && l.current === 0 && (l.current = window.setTimeout(() => {
          if (i.current !== 0) {
            const k = u.current;
            g(), a(...k);
          }
        }, s));
      }
      if (r && m) {
        a(...d);
        const k = () => {
          g();
        }, C = () => {
          i.current !== 0 && (g(), a(...d));
        }, j = () => {
          g();
        };
        p.flush = C, p.cancel = j, i.current = window.setTimeout(k, n), b();
        return;
      }
      if (r && !m) {
        p._hasPendingCallback = !0;
        const k = () => {
          i.current !== 0 && (g(), a(...d));
        }, C = () => {
          g();
        };
        p.flush = k, p.cancel = C;
        const j = () => {
          g();
        };
        i.current = window.setTimeout(j, n), b();
        return;
      }
      p._hasPendingCallback = !0;
      const x = () => {
        i.current !== 0 && (g(), a(...d));
      }, w = () => {
        g();
      };
      p.flush = x, p.cancel = w, i.current = window.setTimeout(x, n), b();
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
  return h.useEffect(() => () => {
    o ? f.flush() : f.cancel();
  }, [f, o]), f;
}
const em = ["mousedown", "touchstart"];
function Ou(e, t, n, o = !0, r = !1) {
  const s = h.useRef(null), a = t || em, i = h.useEffectEvent((u) => {
    const { target: f } = u ?? {};
    if (!document.body.contains(f) && f?.tagName !== "HTML") return;
    const p = u.composedPath();
    Array.isArray(n) ? n.every((d) => !!d && !p.includes(d)) && e(u) : s.current && !p.includes(s.current) && e(u);
  }), l = a.join(",");
  return h.useEffect(() => {
    if (!o) return;
    const u = l.split(",");
    return u.forEach((f) => document.addEventListener(f, i, r)), () => {
      u.forEach((f) => document.removeEventListener(f, i, r));
    };
  }, [
    l,
    o,
    r
  ]), s;
}
function tm(e, t) {
  return Nh("(prefers-color-scheme: dark)", e === "dark", t) ? "dark" : "light";
}
function $u({ opened: e, shouldReturnFocus: t = !0 }) {
  const n = h.useRef(null), o = () => {
    n.current && "focus" in n.current && typeof n.current.focus == "function" && n.current?.focus({ preventScroll: !0 });
  };
  return Rn(() => {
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
const nm = /input|select|textarea|button|object/, zu = "a, input, select, textarea, button, object, [tabindex]";
function om(e) {
  return e.style.display === "none";
}
function rm(e) {
  if (e.getAttribute("aria-hidden") || e.getAttribute("hidden") || e.getAttribute("type") === "hidden") return !1;
  let t = e;
  for (; t && !(t === document.body || t.nodeType === 11); ) {
    if (om(t)) return !1;
    t = t.parentNode;
  }
  return !0;
}
function _u(e) {
  let t = e.getAttribute("tabindex");
  return t === null && (t = void 0), parseInt(t, 10);
}
function Fa(e) {
  const t = e.nodeName.toLowerCase(), n = !Number.isNaN(_u(e));
  return (nm.test(t) && !e.disabled || e instanceof HTMLAnchorElement && e.href || n) && rm(e);
}
function Fu(e) {
  const t = _u(e);
  return (Number.isNaN(t) || t >= 0) && Fa(e);
}
function sm(e) {
  return Array.from(e.querySelectorAll(zu)).filter(Fu);
}
function am(e, t) {
  const n = sm(e);
  if (!n.length) {
    t.preventDefault();
    return;
  }
  const o = n[t.shiftKey ? 0 : n.length - 1], r = e.getRootNode();
  let s = o === r.activeElement || e === r.activeElement;
  const a = r.activeElement;
  if (a.tagName === "INPUT" && a.getAttribute("type") === "radio" && (s = n.filter((l) => l.getAttribute("type") === "radio" && l.getAttribute("name") === a.getAttribute("name")).includes(o)), !s) return;
  t.preventDefault();
  const i = n[t.shiftKey ? n.length - 1 : 0];
  i && i.focus();
}
function im(e = !0) {
  const t = h.useRef(null), n = (r) => {
    let s = r.querySelector("[data-autofocus]");
    if (!s) {
      const a = Array.from(r.querySelectorAll(zu));
      s = a.find(Fu) || a.find(Fa) || null, !s && Fa(r) && (s = r);
    }
    s ? s.focus({ preventScroll: !0 }) : console.warn("[@mantine/hooks/use-focus-trap] Failed to find focusable element within provided node", r);
  }, o = h.useCallback((r) => {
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
  return h.useEffect(() => {
    if (!e) return;
    t.current && setTimeout(() => {
      t.current && n(t.current);
    });
    const r = (s) => {
      s.key === "Tab" && t.current && am(t.current, s);
    };
    return document.addEventListener("keydown", r), () => document.removeEventListener("keydown", r);
  }, [e]), o;
}
const cm = (e) => (e + 1) % 1e6;
function lm() {
  const [, e] = h.useReducer(cm, 0);
  return e;
}
function um(e, t, n) {
  const o = h.useEffectEvent(t);
  h.useEffect(() => (window.addEventListener(e, o, n), () => window.removeEventListener(e, o, n)), [e]);
}
function Bu(e) {
  return {
    x: kn(e.x, 0, 1),
    y: kn(e.y, 0, 1)
  };
}
function Vu(e, t, n = "ltr") {
  const o = h.useRef(!1), r = h.useRef(!1), s = h.useRef(0), a = h.useRef(null), [i, l] = h.useState(!1);
  return h.useEffect(() => (o.current = !0, () => {
    a.current?.();
  }), []), {
    ref: h.useCallback((u) => {
      const f = ({ x: C, y: j }) => {
        cancelAnimationFrame(s.current), s.current = requestAnimationFrame(() => {
          if (o.current && u) {
            u.style.userSelect = "none";
            const N = u.getBoundingClientRect();
            if (N.width && N.height) {
              const T = kn((C - N.left) / N.width, 0, 1);
              e({
                x: n === "ltr" ? T : 1 - T,
                y: kn((j - N.top) / N.height, 0, 1)
              });
            }
          }
        });
      }, p = () => {
        document.addEventListener("mousemove", x), document.addEventListener("mouseup", g), document.addEventListener("touchmove", k, { passive: !1 }), document.addEventListener("touchend", g);
      }, d = () => {
        document.removeEventListener("mousemove", x), document.removeEventListener("mouseup", g), document.removeEventListener("touchmove", k), document.removeEventListener("touchend", g);
      }, m = () => {
        !r.current && o.current && (r.current = !0, typeof t?.onScrubStart == "function" && t.onScrubStart(), l(!0), p());
      }, g = () => {
        r.current && o.current && (r.current = !1, l(!1), d(), setTimeout(() => {
          typeof t?.onScrubEnd == "function" && t.onScrubEnd();
        }, 0));
      }, b = (C) => {
        m(), C.preventDefault(), x(C);
      }, x = (C) => f({
        x: C.clientX,
        y: C.clientY
      }), w = (C) => {
        C.cancelable && C.preventDefault(), m(), k(C);
      }, k = (C) => {
        C.cancelable && C.preventDefault(), f({
          x: C.changedTouches[0].clientX,
          y: C.changedTouches[0].clientY
        });
      };
      return u?.addEventListener("mousedown", b), u?.addEventListener("touchstart", w, { passive: !1 }), a.current = () => {
        d(), cancelAnimationFrame(s.current);
      }, () => {
        u && (u.removeEventListener("mousedown", b), u.removeEventListener("touchstart", w));
      };
    }, [n, e]),
    active: i
  };
}
function dm(e, t) {
  if (!e || !t) return !1;
  if (e === t) return !0;
  if (e.length !== t.length) return !1;
  for (let n = 0; n < e.length; n += 1) if (!Qh(e[n], t[n])) return !1;
  return !0;
}
function fm(e) {
  const t = h.useRef([]), n = h.useRef(0);
  return dm(t.current, e) || (t.current = e, n.current += 1), [n.current];
}
function Jc(e, t) {
  h.useEffect(e, fm(t));
}
function pm(e, t, n = { autoInvoke: !1 }) {
  const o = h.useRef(null), r = bo(e), s = h.useCallback((...i) => {
    o.current || (o.current = window.setTimeout(() => {
      r(...i), o.current = null;
    }, t));
  }, [t]), a = h.useCallback(() => {
    o.current && (window.clearTimeout(o.current), o.current = null);
  }, []);
  return h.useEffect(() => (n.autoInvoke && s(), a), [a, s]), {
    start: s,
    clear: a
  };
}
function hm(e) {
  const t = h.useRef(void 0);
  return h.useEffect(() => {
    t.current = e;
  }, [e]), t.current;
}
function mm() {
  const [e, t] = h.useState(!1);
  return rr(() => {
    t(typeof window < "u" && !gm() && "EyeDropper" in window);
  }, []), {
    supported: e,
    open: h.useCallback((n = {}) => e ? new window.EyeDropper().open(n) : Promise.resolve(void 0), [e])
  };
}
function gm() {
  return navigator.userAgent.includes("OPR");
}
function vm(e, t, n) {
  const o = h.useRef(null);
  h.useEffect(() => {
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
function ym() {
  const [e, t] = h.useState(!1);
  return h.useEffect(() => t(!0), []), e;
}
const bm = ["mouse", "touch"], wm = 10;
function xm(e, t = {}) {
  const { threshold: n = 400, events: o = bm, cancelOnMove: r = !1, onStart: s, onFinish: a, onCancel: i } = t, l = h.useRef(!1), u = h.useRef(!1), f = h.useRef(-1), p = h.useRef(null);
  h.useEffect(() => () => window.clearTimeout(f.current), []);
  const d = o.join(",");
  return h.useMemo(() => {
    if (typeof e != "function") return {};
    const m = r !== !1, g = r === !0 ? wm : r === !1 ? 0 : r, b = (C) => {
      !Qc(C) && !Ba(C) || (s && s(C), p.current = Zc(C), u.current = !0, f.current = window.setTimeout(() => {
        e(C), l.current = !0;
      }, n));
    }, x = (C) => {
      !Qc(C) && !Ba(C) || (l.current ? a && a(C) : u.current && i && i(C), l.current = !1, u.current = !1, p.current = null, f.current !== -1 && (window.clearTimeout(f.current), f.current = -1));
    }, w = (C) => {
      if (!m || !u.current || l.current) return;
      const j = Zc(C);
      if (!j || !p.current) return;
      const N = j.x - p.current.x, T = j.y - p.current.y;
      Math.sqrt(N * N + T * T) > g && x(C);
    }, k = {};
    return o.includes("mouse") && (k.onMouseDown = b, k.onMouseUp = x, k.onMouseLeave = x, m && (k.onMouseMove = w)), o.includes("touch") && (k.onTouchStart = b, k.onTouchEnd = x, k.onTouchCancel = x, m && (k.onTouchMove = w)), k;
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
function Zc(e) {
  if (Ba(e)) {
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
function Ba(e) {
  return window.TouchEvent ? e.nativeEvent instanceof TouchEvent : "touches" in e.nativeEvent;
}
function Qc(e) {
  return e.nativeEvent instanceof MouseEvent;
}
function Sm(e) {
  if (!e || typeof e == "string") return 0;
  const t = e / 36;
  return Math.round((4 + 15 * t ** 0.25 + t / 5) * 10);
}
function pa(e) {
  return e.current ? e.current.scrollHeight : "auto";
}
function as(e) {
  return typeof e == "number" && e > 0;
}
function Cm({ transitionDuration: e, transitionTimingFunction: t = "ease", onTransitionEnd: n, onTransitionStart: o, expanded: r, keepMounted: s }) {
  const a = {
    height: 0,
    overflow: "hidden",
    ...s ? {} : { display: "none" }
  }, i = h.useEffectEvent(() => o?.()), l = h.useEffectEvent(() => n?.()), u = h.useRef(null), [f, p] = h.useState(r ? {} : a), [d, m] = h.useState(r ? "entered" : "exited"), g = (C) => {
    Xt.flushSync(() => p(C));
  }, b = (C) => {
    g((j) => ({
      ...j,
      ...C
    }));
  }, x = (C) => {
    const j = e ?? Sm(C);
    return { transition: `height ${j}ms ${t}, opacity ${j}ms ${t}` };
  }, w = h.useRef(0);
  Rn(() => {
    w.current += 1;
    const C = w.current, j = () => w.current === C;
    e !== 0 && i(), r ? window.requestAnimationFrame(() => {
      !j() || !u.current || (Xt.flushSync(() => m("entering")), b({
        willChange: "height",
        display: "block",
        overflow: "hidden"
      }), window.requestAnimationFrame(() => {
        if (!j() || !u.current) return;
        const N = pa(u);
        if (!as(N)) {
          g({}), m("entered"), l();
          return;
        }
        b({
          ...x(N),
          height: N
        });
      }));
    }) : window.requestAnimationFrame(() => {
      if (!j() || !u.current) return;
      Xt.flushSync(() => m("exiting"));
      const N = pa(u);
      if (!as(N)) {
        g(a), m("exited"), l();
        return;
      }
      b({
        ...x(N),
        willChange: "height",
        height: N
      }), window.requestAnimationFrame(() => {
        !j() || !u.current || b({
          height: 0,
          overflow: "hidden"
        });
      });
    });
  }, [r]);
  const k = (C) => {
    if (!(C.target !== u.current || C.propertyName !== "height"))
      if (r) {
        const j = pa(u);
        j === f.height ? g({}) : b({ height: j }), m("entered"), l();
      } else f.height === 0 && (g(a), m("exited"), l());
  };
  return {
    state: d,
    getCollapseProps: (C) => ({
      "aria-hidden": !r,
      inert: !r,
      ref: Tu(u, C?.ref),
      onTransitionEnd: k,
      style: {
        boxSizing: "border-box",
        ...C?.style,
        ...f
      }
    })
  };
}
function jm(e) {
  if (!e || typeof e == "string") return 0;
  const t = e / 36;
  return Math.round((4 + 15 * t ** 0.25 + t / 5) * 10);
}
function ha(e) {
  return e.current ? e.current.scrollWidth : "auto";
}
function km({ transitionDuration: e, transitionTimingFunction: t = "ease", onTransitionEnd: n, onTransitionStart: o, expanded: r, keepMounted: s }) {
  const a = {
    width: 0,
    overflow: "hidden",
    ...s ? {} : { display: "none" }
  }, i = h.useEffectEvent(() => o?.()), l = h.useEffectEvent(() => n?.()), u = h.useRef(null), [f, p] = h.useState(r ? {} : a), [d, m] = h.useState(r ? "entered" : "exited"), g = (C) => {
    Xt.flushSync(() => p(C));
  }, b = (C) => {
    g((j) => ({
      ...j,
      ...C
    }));
  }, x = (C) => {
    const j = e ?? jm(C);
    return { transition: `width ${j}ms ${t}, opacity ${j}ms ${t}` };
  }, w = h.useRef(0);
  Rn(() => {
    w.current += 1;
    const C = w.current, j = () => w.current === C;
    e !== 0 && i(), r ? window.requestAnimationFrame(() => {
      !j() || !u.current || (Xt.flushSync(() => m("entering")), b({
        willChange: "width",
        display: "block",
        overflow: "hidden"
      }), window.requestAnimationFrame(() => {
        if (!j() || !u.current) return;
        const N = ha(u);
        if (!as(N)) {
          g({}), m("entered"), l();
          return;
        }
        b({
          ...x(N),
          width: N
        });
      }));
    }) : window.requestAnimationFrame(() => {
      if (!j() || !u.current) return;
      Xt.flushSync(() => m("exiting"));
      const N = ha(u);
      if (!as(N)) {
        g(a), m("exited"), l();
        return;
      }
      b({
        ...x(N),
        willChange: "width",
        width: N
      }), window.requestAnimationFrame(() => {
        !j() || !u.current || b({
          width: 0,
          overflow: "hidden"
        });
      });
    });
  }, [r]);
  const k = (C) => {
    if (!(C.target !== u.current || C.propertyName !== "width"))
      if (r) {
        const j = ha(u);
        j === f.width ? g({}) : b({ width: j }), m("entered"), l();
      } else f.width === 0 && (g(a), m("exited"), l());
  };
  return {
    state: d,
    getCollapseProps: (C) => ({
      "aria-hidden": !r,
      inert: !r,
      ref: Tu(u, C?.ref),
      onTransitionEnd: k,
      style: {
        boxSizing: "border-box",
        ...C?.style,
        ...f
      }
    })
  };
}
function Hu() {
  return typeof process < "u" && process.env, "development";
}
function Uu(e) {
  const t = /* @__PURE__ */ new Map();
  return (...n) => {
    const o = JSON.stringify(n);
    if (t.has(o)) return t.get(o);
    const r = e(...n);
    return t.set(o, r), r;
  };
}
function Wu(e) {
  const t = bn.version;
  return typeof bn.version != "string" || t.startsWith("18.") ? e?.ref : e?.props?.ref;
}
function Em(e) {
  return typeof e == "string" || typeof e == "number" || typeof e == "boolean" || typeof e == "bigint";
}
function Xr(e, t = document) {
  const n = t.querySelector(e);
  if (n) return n;
  const o = t.querySelectorAll("*");
  for (let r = 0; r < o.length; r += 1) {
    const s = o[r];
    if (s.shadowRoot) {
      const a = Xr(e, s.shadowRoot);
      if (a) return a;
    }
  }
  return null;
}
function tn(e, t = document) {
  const n = [], o = t.querySelectorAll(e);
  n.push(...Array.from(o));
  const r = t.querySelectorAll("*");
  for (let s = 0; s < r.length; s += 1) {
    const a = r[s];
    if (a.shadowRoot) {
      const i = tn(e, a.shadowRoot);
      n.push(...i);
    }
  }
  return n;
}
function qt(e) {
  if (!e) return document;
  const t = e.getRootNode();
  return t instanceof ShadowRoot || t instanceof Document ? t : document;
}
function jr(e) {
  const t = h.Children.toArray(e);
  return t.length !== 1 || !Pu(t[0]) ? null : t[0];
}
function kr(e, t) {
  return typeof e == "boolean" ? e : t.autoContrast;
}
function el(e) {
  const t = document.createElement("style");
  return t.setAttribute("data-mantine-styles", "inline"), t.innerHTML = "*, *::before, *::after {transition: none !important;}", t.setAttribute("data-mantine-disable-transition", "true"), e && t.setAttribute("nonce", e), document.head.appendChild(t), () => document.querySelectorAll("[data-mantine-disable-transition]").forEach((o) => o.remove());
}
function Rm({ keepTransitions: e } = {}) {
  const t = h.useRef(ss), n = h.useRef(-1), o = h.use(Th), r = Ph(), s = h.useRef(r?.());
  if (!o) throw new Error("[@mantine/core] MantineProvider was not found in tree");
  const a = (p) => {
    o.setColorScheme(p), t.current = e ? () => {
    } : el(s.current), window.clearTimeout(n.current), n.current = window.setTimeout(() => {
      t.current?.();
    }, 10);
  }, i = () => {
    o.clearColorScheme(), t.current = e ? () => {
    } : el(s.current), window.clearTimeout(n.current), n.current = window.setTimeout(() => {
      t.current?.();
    }, 10);
  }, l = tm("light", { getInitialValueInEffect: !1 }), u = o.colorScheme === "auto" ? l : o.colorScheme, f = h.useCallback(() => a(u === "light" ? "dark" : "light"), [a, u]);
  return h.useEffect(() => () => {
    t.current?.(), window.clearTimeout(n.current);
  }, []), {
    colorScheme: o.colorScheme,
    setColorScheme: a,
    clearColorScheme: i,
    toggleColorScheme: f
  };
}
function Va(e, t) {
  return Array.isArray(e) ? [...e].reduce((n, o) => ({
    ...n,
    ...Va(o, t)
  }), {}) : typeof e == "function" ? e(t) : e ?? {};
}
const Nm = h.createContext({
  dir: "ltr",
  toggleDirection: () => {
  },
  setDirection: () => {
  }
});
function Oo() {
  return h.use(Nm);
}
const Tm = {
  transitionDuration: 200,
  transitionTimingFunction: "ease",
  animateOpacity: !0,
  orientation: "vertical",
  keepMounted: !0,
  keepMountedMode: "activity"
}, qu = ie((e) => {
  const { children: t, expanded: n, transitionDuration: o, transitionTimingFunction: r, style: s, onTransitionEnd: a, onTransitionStart: i, animateOpacity: l, keepMounted: u, keepMountedMode: f, ref: p, orientation: d, ...m } = Q("Collapse", Tm, e), g = xi(), b = Sr(), x = Si(), w = b.respectReducedMotion && x ? 0 : o, k = (d === "horizontal" ? km : Cm)({
    expanded: n,
    transitionDuration: w,
    transitionTimingFunction: r,
    onTransitionEnd: a,
    onTransitionStart: i,
    keepMounted: !1
  });
  if (w === 0)
    return u === !0 && (f === "display-none" || g !== "test") ? f === "display-none" ? /* @__PURE__ */ c.jsx(ee, {
      ...m,
      style: {
        ...Va(s, b),
        ...n ? {} : { display: "none" }
      },
      ref: p,
      children: t
    }) : /* @__PURE__ */ c.jsx(h.Activity, {
      mode: n ? "visible" : "hidden",
      children: /* @__PURE__ */ c.jsx(ee, {
        ...m,
        style: s,
        ref: p,
        children: t
      })
    }) : n ? /* @__PURE__ */ c.jsx(ee, {
      ...m,
      style: s,
      ref: p,
      children: t
    }) : null;
  const C = k.state === "exited";
  let j;
  return u === !1 ? j = C ? null : t : u === !0 ? j = f === "display-none" ? t : /* @__PURE__ */ c.jsx(h.Activity, {
    mode: C ? "hidden" : "visible",
    children: t
  }) : j = t, /* @__PURE__ */ c.jsx(ee, {
    ...m,
    ...k.getCollapseProps({
      style: {
        opacity: n || !l ? 1 : 0,
        transition: l ? `opacity ${w}ms ${r}` : "none",
        ...Va(s, b),
        ...u && f === "display-none" && C ? { display: "none" } : {}
      },
      ref: p
    }),
    children: j
  });
});
qu.displayName = "@mantine/core/Collapse";
const [Pm, It] = en("ScrollArea.Root component was not found in tree");
function Nn(e, t) {
  const n = h.useEffectEvent(t);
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
function Am(e) {
  const { style: t, ...n } = e, o = It(), [r, s] = h.useState(0), [a, i] = h.useState(0), l = !!(r && a);
  return Nn(o.scrollbarX, () => {
    const u = o.scrollbarX?.offsetHeight || 0;
    o.onCornerHeightChange(u), i(u);
  }), Nn(o.scrollbarY, () => {
    const u = o.scrollbarY?.offsetWidth || 0;
    o.onCornerWidthChange(u), s(u);
  }), l ? /* @__PURE__ */ c.jsx("div", {
    ...n,
    style: {
      ...t,
      width: r,
      height: a
    }
  }) : null;
}
function Mm(e) {
  const t = It(), n = !!(t.scrollbarX && t.scrollbarY);
  return t.type !== "scroll" && n ? /* @__PURE__ */ c.jsx(Am, { ...e }) : null;
}
const Im = {
  scrollHideDelay: 1e3,
  type: "hover"
};
function Ku(e) {
  const { type: t, scrollHideDelay: n, scrollbars: o, getStyles: r, ref: s, ...a } = Q("ScrollAreaRoot", Im, e), [i, l] = h.useState(null), [u, f] = h.useState(null), [p, d] = h.useState(null), [m, g] = h.useState(null), [b, x] = h.useState(null), [w, k] = h.useState(0), [C, j] = h.useState(0), [N, T] = h.useState(!1), [A, v] = h.useState(!1), P = We(s, l);
  return /* @__PURE__ */ c.jsx(Pm, {
    value: {
      type: t,
      scrollHideDelay: n,
      scrollArea: i,
      viewport: u,
      onViewportChange: f,
      content: p,
      onContentChange: d,
      scrollbarX: m,
      onScrollbarXChange: g,
      scrollbarXEnabled: N,
      onScrollbarXEnabledChange: T,
      scrollbarY: b,
      onScrollbarYChange: x,
      scrollbarYEnabled: A,
      onScrollbarYEnabledChange: v,
      onCornerWidthChange: k,
      onCornerHeightChange: j,
      getStyles: r
    },
    children: /* @__PURE__ */ c.jsx(ee, {
      ...a,
      ref: P,
      __vars: {
        "--sa-corner-width": o !== "xy" ? "0px" : `${w}px`,
        "--sa-corner-height": o !== "xy" ? "0px" : `${C}px`
      }
    })
  });
}
Ku.displayName = "@mantine/core/ScrollAreaRoot";
function Xu(e, t) {
  const n = e / t;
  return Number.isNaN(n) ? 0 : n;
}
function ks(e) {
  const t = Xu(e.viewport, e.content), n = e.scrollbar.paddingStart + e.scrollbar.paddingEnd, o = (e.scrollbar.size - n) * t;
  return Math.max(o, 18);
}
function Yu(e, t) {
  return (n) => {
    if (e[0] === e[1] || t[0] === t[1]) return t[0];
    const o = (t[1] - t[0]) / (e[1] - e[0]);
    return t[0] + o * (n - e[0]);
  };
}
function Dm(e, [t, n]) {
  return Math.min(n, Math.max(t, e));
}
function tl(e, t, n = "ltr") {
  const o = ks(t), r = t.scrollbar.paddingStart + t.scrollbar.paddingEnd, s = t.scrollbar.size - r, a = t.content - t.viewport, i = s - o, l = Dm(e, n === "ltr" ? [0, a] : [a * -1, 0]);
  return Yu([0, a], [0, i])(l);
}
function Lm(e, t, n, o = "ltr") {
  const r = ks(n), s = r / 2, a = t || s, i = r - a, l = n.scrollbar.paddingStart + a, u = n.scrollbar.size - n.scrollbar.paddingEnd - i, f = n.content - n.viewport, p = o === "ltr" ? [0, f] : [f * -1, 0];
  return Yu([l, u], p)(e);
}
function Gu(e, t) {
  return e > 0 && e < t;
}
function xn(e) {
  return e ? parseInt(e, 10) : 0;
}
function Vn(e, t, { checkForDefaultPrevented: n = !0 } = {}) {
  return (o) => {
    e?.(o), (n === !1 || !o.defaultPrevented) && t?.(o);
  };
}
const [Om, Ju] = en("ScrollAreaScrollbar was not found in tree");
function Zu(e) {
  const { sizes: t, hasThumb: n, onThumbChange: o, onThumbPointerUp: r, onThumbPointerDown: s, onThumbPositionChange: a, onDragScroll: i, onWheelScroll: l, onResize: u, ref: f, ...p } = e, d = It(), [m, g] = h.useState(null), b = We(f, g), x = h.useRef(null), w = h.useRef(""), { viewport: k } = d, C = t.content - t.viewport, j = h.useEffectEvent(l), N = bo(a), T = js(u, 10), A = (v) => {
    if (x.current) {
      const P = v.clientX - x.current.left, L = v.clientY - x.current.top;
      i({
        x: P,
        y: L
      });
    }
  };
  return h.useEffect(() => {
    const v = (P) => {
      const L = P.target;
      m?.contains(L) && j(P, C);
    };
    return document.addEventListener("wheel", v, { passive: !1 }), () => document.removeEventListener("wheel", v, { passive: !1 });
  }, [
    k,
    m,
    C
  ]), h.useEffect(N, [t, N]), Nn(m, T), Nn(d.content, T), /* @__PURE__ */ c.jsx(Om, {
    value: {
      scrollbar: m,
      hasThumb: n,
      onThumbChange: bo(o),
      onThumbPointerUp: bo(r),
      onThumbPositionChange: N,
      onThumbPointerDown: bo(s)
    },
    children: /* @__PURE__ */ c.jsx("div", {
      ...p,
      ref: b,
      "data-mantine-scrollbar": !0,
      style: {
        position: "absolute",
        ...p.style
      },
      onPointerDown: Vn(e.onPointerDown, (v) => {
        v.preventDefault(), v.button === 0 && (v.target.setPointerCapture(v.pointerId), x.current = m.getBoundingClientRect(), w.current = document.body.style.webkitUserSelect, document.body.style.webkitUserSelect = "none", A(v));
      }),
      onPointerMove: Vn(e.onPointerMove, A),
      onPointerUp: Vn(e.onPointerUp, (v) => {
        const P = v.target;
        P.hasPointerCapture(v.pointerId) && (v.preventDefault(), P.releasePointerCapture(v.pointerId));
      }),
      onLostPointerCapture: () => {
        document.body.style.webkitUserSelect = w.current, x.current = null;
      }
    })
  });
}
const Qu = (e) => {
  const { sizes: t, onSizesChange: n, style: o, ref: r, ...s } = e, a = It(), [i, l] = h.useState(), u = h.useRef(null), f = We(r, u, a.onScrollbarXChange);
  return h.useEffect(() => {
    u.current && l(getComputedStyle(u.current));
  }, [u]), /* @__PURE__ */ c.jsx(Zu, {
    "data-orientation": "horizontal",
    ...s,
    ref: f,
    sizes: t,
    style: {
      ...o,
      "--sa-thumb-width": `${ks(t)}px`
    },
    onThumbPointerDown: (p) => e.onThumbPointerDown(p.x),
    onDragScroll: (p) => e.onDragScroll(p.x),
    onWheelScroll: (p, d) => {
      if (a.viewport) {
        const m = a.viewport.scrollLeft + p.deltaX;
        e.onWheelScroll(m), Gu(m, d) && p.preventDefault();
      }
    },
    onResize: () => {
      u.current && a.viewport && i && n({
        content: a.viewport.scrollWidth,
        viewport: a.viewport.offsetWidth,
        scrollbar: {
          size: u.current.clientWidth,
          paddingStart: xn(i.paddingLeft),
          paddingEnd: xn(i.paddingRight)
        }
      });
    }
  });
};
Qu.displayName = "@mantine/core/ScrollAreaScrollbarX";
function ed(e) {
  const { sizes: t, onSizesChange: n, style: o, ref: r, ...s } = e, a = It(), [i, l] = h.useState(), u = h.useRef(null), f = We(r, u, a.onScrollbarYChange);
  return h.useEffect(() => {
    u.current && l(window.getComputedStyle(u.current));
  }, []), /* @__PURE__ */ c.jsx(Zu, {
    ...s,
    "data-orientation": "vertical",
    ref: f,
    sizes: t,
    style: {
      "--sa-thumb-height": `${ks(t)}px`,
      ...o
    },
    onThumbPointerDown: (p) => e.onThumbPointerDown(p.y),
    onDragScroll: (p) => e.onDragScroll(p.y),
    onWheelScroll: (p, d) => {
      if (a.viewport) {
        const m = a.viewport.scrollTop + p.deltaY;
        e.onWheelScroll(m), Gu(m, d) && p.preventDefault();
      }
    },
    onResize: () => {
      u.current && a.viewport && i && n({
        content: a.viewport.scrollHeight,
        viewport: a.viewport.offsetHeight,
        scrollbar: {
          size: u.current.clientHeight,
          paddingStart: xn(i.paddingTop),
          paddingEnd: xn(i.paddingBottom)
        }
      });
    }
  });
}
ed.displayName = "@mantine/core/ScrollAreaScrollbarY";
function Es(e) {
  const { orientation: t = "vertical", ...n } = e, { dir: o } = Oo(), r = It(), s = h.useRef(null), a = h.useRef(0), [i, l] = h.useState({
    content: 0,
    viewport: 0,
    scrollbar: {
      size: 0,
      paddingStart: 0,
      paddingEnd: 0
    }
  }), u = Xu(i.viewport, i.content), f = {
    ...n,
    sizes: i,
    onSizesChange: l,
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
  }, p = (d, m) => Lm(d, a.current, i, m);
  return t === "horizontal" ? /* @__PURE__ */ c.jsx(Qu, {
    ...f,
    onThumbPositionChange: () => {
      if (r.viewport && s.current) {
        const d = r.viewport.scrollLeft, m = tl(d, i, o);
        s.current.style.transform = `translate3d(${m}px, 0, 0)`;
      }
    },
    onWheelScroll: (d) => {
      r.viewport && (r.viewport.scrollLeft = d);
    },
    onDragScroll: (d) => {
      r.viewport && (r.viewport.scrollLeft = p(d, o));
    }
  }) : t === "vertical" ? /* @__PURE__ */ c.jsx(ed, {
    ...f,
    onThumbPositionChange: () => {
      if (r.viewport && s.current) {
        const d = r.viewport.scrollTop, m = tl(d, i);
        i.scrollbar.size === 0 ? s.current.style.setProperty("--thumb-opacity", "0") : s.current.style.setProperty("--thumb-opacity", "1"), s.current.style.transform = `translate3d(0, ${m}px, 0)`;
      }
    },
    onWheelScroll: (d) => {
      r.viewport && (r.viewport.scrollTop = d);
    },
    onDragScroll: (d) => {
      r.viewport && (r.viewport.scrollTop = p(d));
    }
  }) : null;
}
Es.displayName = "@mantine/core/ScrollAreaScrollbarVisible";
function Ni(e) {
  const t = It(), { forceMount: n, ...o } = e, [r, s] = h.useState(!1), a = e.orientation === "horizontal", i = js(() => {
    if (t.viewport) {
      const l = t.viewport.offsetWidth < t.viewport.scrollWidth, u = t.viewport.offsetHeight < t.viewport.scrollHeight;
      s(a ? l : u);
    }
  }, 10);
  return Nn(t.viewport, i), Nn(t.content, i), n || r ? /* @__PURE__ */ c.jsx(Es, {
    "data-state": r ? "visible" : "hidden",
    ...o
  }) : null;
}
Ni.displayName = "@mantine/core/ScrollAreaScrollbarAuto";
function td(e) {
  const { forceMount: t, ...n } = e, o = It(), [r, s] = h.useState(!1);
  return h.useEffect(() => {
    const { scrollArea: a } = o;
    let i = 0;
    if (a) {
      const l = () => {
        window.clearTimeout(i), s(!0);
      }, u = () => {
        i = window.setTimeout(() => s(!1), o.scrollHideDelay);
      };
      return a.addEventListener("pointerenter", l), a.addEventListener("pointerleave", u), () => {
        window.clearTimeout(i), a.removeEventListener("pointerenter", l), a.removeEventListener("pointerleave", u);
      };
    }
  }, [o.scrollArea, o.scrollHideDelay]), t || r ? /* @__PURE__ */ c.jsx(Ni, {
    "data-state": r ? "visible" : "hidden",
    ...n
  }) : null;
}
td.displayName = "@mantine/core/ScrollAreaScrollbarHover";
function $m(e) {
  const { forceMount: t, ...n } = e, o = It(), r = e.orientation === "horizontal", [s, a] = h.useState("hidden"), i = js(() => a("idle"), 100);
  return h.useEffect(() => {
    if (s === "idle") {
      const l = window.setTimeout(() => a("hidden"), o.scrollHideDelay);
      return () => window.clearTimeout(l);
    }
  }, [s, o.scrollHideDelay]), h.useEffect(() => {
    const { viewport: l } = o, u = r ? "scrollLeft" : "scrollTop";
    if (l) {
      let f = l[u];
      const p = () => {
        const d = l[u];
        f !== d && (a("scrolling"), i()), f = d;
      };
      return l.addEventListener("scroll", p), () => l.removeEventListener("scroll", p);
    }
  }, [
    o.viewport,
    r,
    i
  ]), t || s !== "hidden" ? /* @__PURE__ */ c.jsx(Es, {
    "data-state": s === "hidden" ? "hidden" : "visible",
    ...n,
    onPointerEnter: Vn(e.onPointerEnter, () => a("interacting")),
    onPointerLeave: Vn(e.onPointerLeave, () => a("idle"))
  }) : null;
}
function Ha(e) {
  const { forceMount: t, ...n } = e, o = It(), { onScrollbarXEnabledChange: r, onScrollbarYEnabledChange: s } = o, a = e.orientation === "horizontal";
  return h.useEffect(() => (a ? r(!0) : s(!0), () => {
    a ? r(!1) : s(!1);
  }), [
    a,
    r,
    s
  ]), o.type === "hover" ? /* @__PURE__ */ c.jsx(td, {
    ...n,
    forceMount: t
  }) : o.type === "scroll" ? /* @__PURE__ */ c.jsx($m, {
    ...n,
    forceMount: t
  }) : o.type === "auto" ? /* @__PURE__ */ c.jsx(Ni, {
    ...n,
    forceMount: t
  }) : o.type === "always" ? /* @__PURE__ */ c.jsx(Es, { ...n }) : null;
}
Ha.displayName = "@mantine/core/ScrollAreaScrollbar";
function zm(e, t = () => {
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
function nd(e) {
  const { style: t, ref: n, ...o } = e, r = It(), s = Ju(), { onThumbPositionChange: a } = s, i = We(n, s.onThumbChange), l = h.useRef(void 0), u = js(() => {
    l.current && (l.current(), l.current = void 0);
  }, 100);
  return h.useEffect(() => {
    const { viewport: f } = r;
    if (f) {
      const p = () => {
        if (u(), !l.current) {
          const d = zm(f, a);
          l.current = d, a();
        }
      };
      return a(), f.addEventListener("scroll", p), () => f.removeEventListener("scroll", p);
    }
  }, [
    r.viewport,
    u,
    a
  ]), /* @__PURE__ */ c.jsx("div", {
    "data-state": s.hasThumb ? "visible" : "hidden",
    ...o,
    ref: i,
    style: {
      width: "var(--sa-thumb-width)",
      height: "var(--sa-thumb-height)",
      ...t
    },
    onPointerDownCapture: Vn(e.onPointerDownCapture, (f) => {
      const p = f.target.getBoundingClientRect(), d = f.clientX - p.left, m = f.clientY - p.top;
      s.onThumbPointerDown({
        x: d,
        y: m
      });
    }),
    onPointerUp: Vn(e.onPointerUp, s.onThumbPointerUp)
  });
}
nd.displayName = "@mantine/core/ScrollAreaThumb";
function Ua(e) {
  const { forceMount: t, ...n } = e, o = Ju();
  return t || o.hasThumb ? /* @__PURE__ */ c.jsx(nd, { ...n }) : null;
}
Ua.displayName = "@mantine/core/ScrollAreaThumb";
function od({ children: e, style: t, ref: n, onWheel: o, ...r }) {
  const s = It(), a = We(n, s.onViewportChange), i = (l) => {
    if (o?.(l), s.scrollbarXEnabled && s.viewport && l.shiftKey) {
      const { scrollTop: u, scrollHeight: f, clientHeight: p, scrollWidth: d, clientWidth: m } = s.viewport, g = u < 1, b = u >= f - p - 1;
      d > m && (g || b) && l.stopPropagation();
    }
  };
  return /* @__PURE__ */ c.jsx(ee, {
    ...r,
    ref: a,
    onWheel: i,
    "data-scrollarea-viewport": !0,
    style: {
      overflowX: s.scrollbarXEnabled ? "scroll" : "hidden",
      overflowY: s.scrollbarYEnabled ? "scroll" : "hidden",
      ...t
    },
    children: /* @__PURE__ */ c.jsx("div", {
      ...s.getStyles("content"),
      ref: s.onContentChange,
      children: e
    })
  });
}
od.displayName = "@mantine/core/ScrollAreaViewport";
var Ti = {
  root: "m_d57069b5",
  content: "m_b1336c6",
  viewport: "m_c0783ff9",
  viewportInner: "m_f8f631dd",
  scrollbar: "m_c44ba933",
  thumb: "m_d8b5e363",
  corner: "m_21657268"
};
function Rs() {
  return typeof window < "u";
}
function $o(e) {
  return rd(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function gt(e) {
  var t;
  return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function dn(e) {
  var t;
  return (t = (rd(e) ? e.ownerDocument : e.document) || window.document) == null ? void 0 : t.documentElement;
}
function rd(e) {
  return Rs() ? e instanceof Node || e instanceof gt(e).Node : !1;
}
function mt(e) {
  return Rs() ? e instanceof Element || e instanceof gt(e).Element : !1;
}
function In(e) {
  return Rs() ? e instanceof HTMLElement || e instanceof gt(e).HTMLElement : !1;
}
function nl(e) {
  return !Rs() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof gt(e).ShadowRoot;
}
function Ns(e) {
  const {
    overflow: t,
    overflowX: n,
    overflowY: o,
    display: r
  } = Yt(e);
  return /auto|scroll|overlay|hidden|clip/.test(t + o + n) && r !== "inline" && r !== "contents";
}
function _m(e) {
  return /^(table|td|th)$/.test($o(e));
}
function Ts(e) {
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
const Fm = /transform|translate|scale|rotate|perspective|filter/, Bm = /paint|layout|strict|content/, Ln = (e) => !!e && e !== "none";
let ma;
function Pi(e) {
  const t = mt(e) ? Yt(e) : e;
  return Ln(t.transform) || Ln(t.translate) || Ln(t.scale) || Ln(t.rotate) || Ln(t.perspective) || !Ai() && (Ln(t.backdropFilter) || Ln(t.filter)) || Fm.test(t.willChange || "") || Bm.test(t.contain || "");
}
function Vm(e) {
  let t = Xn(e);
  for (; In(t) && !ir(t); ) {
    if (Pi(t))
      return t;
    if (Ts(t))
      return null;
    t = Xn(t);
  }
  return null;
}
function Ai() {
  return ma == null && (ma = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), ma;
}
function ir(e) {
  return /^(html|body|#document)$/.test($o(e));
}
function Yt(e) {
  return gt(e).getComputedStyle(e);
}
function Ps(e) {
  return mt(e) ? {
    scrollLeft: e.scrollLeft,
    scrollTop: e.scrollTop
  } : {
    scrollLeft: e.scrollX,
    scrollTop: e.scrollY
  };
}
function Xn(e) {
  if ($o(e) === "html")
    return e;
  const t = (
    // Step into the shadow DOM of the parent of a slotted node.
    e.assignedSlot || // DOM Element detected.
    e.parentNode || // ShadowRoot detected.
    nl(e) && e.host || // Fallback.
    dn(e)
  );
  return nl(t) ? t.host : t;
}
function sd(e) {
  const t = Xn(e);
  return ir(t) ? (e.ownerDocument || e).body : In(t) && Ns(t) ? t : sd(t);
}
function cr(e, t, n) {
  var o;
  t === void 0 && (t = []), n === void 0 && (n = !0);
  const r = sd(e), s = r === ((o = e.ownerDocument) == null ? void 0 : o.body), a = gt(r);
  if (s) {
    const i = Wa(a);
    return t.concat(a, a.visualViewport || [], Ns(r) ? r : [], i && n ? cr(i) : []);
  } else
    return t.concat(r, cr(r, [], n));
}
function Wa(e) {
  return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
const Hm = ["top", "right", "bottom", "left"], Ut = Math.min, Nt = Math.max, is = Math.round, Hr = Math.floor, rn = (e) => ({
  x: e,
  y: e
}), Um = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function ad(e, t, n) {
  return Nt(e, Ut(t, n));
}
function Gt(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function Jt(e) {
  return e.split("-")[0];
}
function zo(e) {
  return e.split("-")[1];
}
function Mi(e) {
  return e === "x" ? "y" : "x";
}
function Ii(e) {
  return e === "y" ? "height" : "width";
}
function zt(e) {
  const t = e[0];
  return t === "t" || t === "b" ? "y" : "x";
}
function Di(e) {
  return Mi(zt(e));
}
function Wm(e, t, n) {
  n === void 0 && (n = !1);
  const o = zo(e), r = Di(e), s = Ii(r);
  let a = r === "x" ? o === (n ? "end" : "start") ? "right" : "left" : o === "start" ? "bottom" : "top";
  return t.reference[s] > t.floating[s] && (a = cs(a)), [a, cs(a)];
}
function qm(e) {
  const t = cs(e);
  return [qa(e), t, qa(t)];
}
function qa(e) {
  return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
const ol = ["left", "right"], rl = ["right", "left"], Km = ["top", "bottom"], Xm = ["bottom", "top"];
function Ym(e, t, n) {
  switch (e) {
    case "top":
    case "bottom":
      return n ? t ? rl : ol : t ? ol : rl;
    case "left":
    case "right":
      return t ? Km : Xm;
    default:
      return [];
  }
}
function Gm(e, t, n, o) {
  const r = zo(e);
  let s = Ym(Jt(e), n === "start", o);
  return r && (s = s.map((a) => a + "-" + r), t && (s = s.concat(s.map(qa)))), s;
}
function cs(e) {
  const t = Jt(e);
  return Um[t] + e.slice(t.length);
}
function Jm(e) {
  var t, n, o, r;
  return {
    top: (t = e.top) != null ? t : 0,
    right: (n = e.right) != null ? n : 0,
    bottom: (o = e.bottom) != null ? o : 0,
    left: (r = e.left) != null ? r : 0
  };
}
function Li(e) {
  return typeof e != "number" ? Jm(e) : {
    top: e,
    right: e,
    bottom: e,
    left: e
  };
}
function En(e) {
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
var Zm = typeof document < "u", Qm = function() {
}, Ka = Zm ? h.useLayoutEffect : Qm;
const eg = {
  ...ku
}, tg = eg.useInsertionEffect, ng = tg || ((e) => e());
function og(e) {
  const t = h.useRef(() => {
  });
  return ng(() => {
    t.current = e;
  }), h.useCallback(function() {
    for (var n = arguments.length, o = new Array(n), r = 0; r < n; r++)
      o[r] = arguments[r];
    return t.current == null ? void 0 : t.current(...o);
  }, []);
}
function sl(e, t, n) {
  let {
    reference: o,
    floating: r
  } = e;
  const s = zt(t), a = Di(t), i = Ii(a), l = Jt(t), u = s === "y", f = o.x + o.width / 2 - r.width / 2, p = o.y + o.height / 2 - r.height / 2, d = o[i] / 2 - r[i] / 2;
  let m;
  switch (l) {
    case "top":
      m = {
        x: f,
        y: o.y - r.height
      };
      break;
    case "bottom":
      m = {
        x: f,
        y: o.y + o.height
      };
      break;
    case "right":
      m = {
        x: o.x + o.width,
        y: p
      };
      break;
    case "left":
      m = {
        x: o.x - r.width,
        y: p
      };
      break;
    default:
      m = {
        x: o.x,
        y: o.y
      };
  }
  const g = zo(t);
  return g && (m[a] += d * (g === "end" ? 1 : -1) * (n && u ? -1 : 1)), m;
}
async function rg(e, t) {
  var n;
  t === void 0 && (t = {});
  const {
    x: o,
    y: r,
    platform: s,
    rects: a,
    elements: i,
    strategy: l
  } = e, {
    boundary: u = "clippingAncestors",
    rootBoundary: f = "viewport",
    elementContext: p = "floating",
    altBoundary: d = !1,
    padding: m = 0
  } = Gt(t, e), g = Li(m), x = i[d ? p === "floating" ? "reference" : "floating" : p], w = En(await s.getClippingRect({
    element: (n = await (s.isElement == null ? void 0 : s.isElement(x))) == null || n ? x : x.contextElement || await (s.getDocumentElement == null ? void 0 : s.getDocumentElement(i.floating)),
    boundary: u,
    rootBoundary: f,
    strategy: l
  })), k = p === "floating" ? {
    x: o,
    y: r,
    width: a.floating.width,
    height: a.floating.height
  } : a.reference, C = await (s.getOffsetParent == null ? void 0 : s.getOffsetParent(i.floating)), j = await (s.isElement == null ? void 0 : s.isElement(C)) && await (s.getScale == null ? void 0 : s.getScale(C)) || {
    x: 1,
    y: 1
  }, N = En(s.convertOffsetParentRelativeRectToViewportRelativeRect ? await s.convertOffsetParentRelativeRectToViewportRelativeRect({
    elements: i,
    rect: k,
    offsetParent: C,
    strategy: l
  }) : k);
  return {
    top: (w.top - N.top + g.top) / j.y,
    bottom: (N.bottom - w.bottom + g.bottom) / j.y,
    left: (w.left - N.left + g.left) / j.x,
    right: (N.right - w.right + g.right) / j.x
  };
}
const sg = 50, ag = async (e, t, n) => {
  const {
    placement: o = "bottom",
    strategy: r = "absolute",
    middleware: s = [],
    platform: a
  } = n, i = a.detectOverflow ? a : {
    ...a,
    detectOverflow: rg
  }, l = await (a.isRTL == null ? void 0 : a.isRTL(t));
  let u = await a.getElementRects({
    reference: e,
    floating: t,
    strategy: r
  }), {
    x: f,
    y: p
  } = sl(u, o, l), d = o, m = 0;
  const g = {};
  for (let b = 0; b < s.length; b++) {
    const x = s[b];
    if (!x)
      continue;
    const {
      name: w,
      fn: k
    } = x, {
      x: C,
      y: j,
      data: N,
      reset: T
    } = await k({
      x: f,
      y: p,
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
    f = C ?? f, p = j ?? p, g[w] = {
      ...g[w],
      ...N
    }, T && m < sg && (m++, typeof T == "object" && (T.placement && (d = T.placement), T.rects && (u = T.rects === !0 ? await a.getElementRects({
      reference: e,
      floating: t,
      strategy: r
    }) : T.rects), {
      x: f,
      y: p
    } = sl(u, d, l)), b = -1);
  }
  return {
    x: f,
    y: p,
    placement: d,
    strategy: r,
    middlewareData: g
  };
}, ig = (e) => ({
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
      middlewareData: l
    } = t, {
      element: u,
      padding: f = 0
    } = Gt(e, t) || {};
    if (u == null)
      return {};
    const p = Li(f), d = {
      x: n,
      y: o
    }, m = Di(r), g = Ii(m), b = await a.getDimensions(u), x = m === "y", w = x ? "top" : "left", k = x ? "bottom" : "right", C = x ? "clientHeight" : "clientWidth", j = s.reference[g] + s.reference[m] - d[m] - s.floating[g], N = d[m] - s.reference[m], T = await (a.getOffsetParent == null ? void 0 : a.getOffsetParent(u));
    let A = T ? T[C] : 0;
    (!A || !await (a.isElement == null ? void 0 : a.isElement(T))) && (A = i.floating[C] || s.floating[g]);
    const v = j / 2 - N / 2, P = A / 2 - b[g] / 2 - 1, L = Ut(p[w], P), $ = Ut(p[k], P), z = A - b[g] - $, _ = A / 2 - b[g] / 2 + v, B = ad(L, _, z), V = !l.arrow && zo(r) != null && _ !== B && s.reference[g] / 2 - (_ < L ? L : $) - b[g] / 2 < 0, E = V ? _ < L ? _ - L : _ - z : 0;
    return {
      [m]: d[m] + E,
      data: {
        [m]: B,
        centerOffset: _ - B - E,
        ...V && {
          alignmentOffset: E
        }
      },
      reset: V
    };
  }
}), cg = function(e) {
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
        platform: l,
        elements: u
      } = t, {
        mainAxis: f = !0,
        crossAxis: p = !0,
        fallbackPlacements: d,
        fallbackStrategy: m = "bestFit",
        fallbackAxisSideDirection: g = "none",
        flipAlignment: b = !0,
        ...x
      } = Gt(e, t);
      if ((n = s.arrow) != null && n.alignmentOffset)
        return {};
      const w = Jt(r), k = zt(i), C = Jt(i) === i, j = await (l.isRTL == null ? void 0 : l.isRTL(u.floating)), N = d || (C || !b ? [cs(i)] : qm(i)), T = g !== "none";
      !d && T && N.push(...Gm(i, b, g, j));
      const A = [i, ...N], v = await l.detectOverflow(t, x), P = [];
      let L = ((o = s.flip) == null ? void 0 : o.overflows) || [];
      if (f && P.push(v[w]), p) {
        const B = Wm(r, a, j);
        P.push(v[B[0]], v[B[1]]);
      }
      if (L = [...L, {
        placement: r,
        overflows: P
      }], !P.every((B) => B <= 0)) {
        var $, z;
        const B = ((($ = s.flip) == null ? void 0 : $.index) || 0) + 1, V = A[B];
        if (V && (!(p === "alignment" ? k !== zt(V) : !1) || // We leave the current main axis only if every placement on that axis
        // overflows the main axis.
        L.every((M) => zt(M.placement) === k ? M.overflows[0] > 0 : !0)))
          return {
            data: {
              index: B,
              overflows: L
            },
            reset: {
              placement: V
            }
          };
        let E = (z = L.filter((D) => D.overflows[0] <= 0).sort((D, M) => D.overflows[1] - M.overflows[1])[0]) == null ? void 0 : z.placement;
        if (!E)
          switch (m) {
            case "bestFit": {
              var _;
              const D = (_ = L.filter((M) => {
                if (T) {
                  const F = zt(M.placement);
                  return F === k || // Create a bias to the `y` side axis due to horizontal
                  // reading directions favoring greater width.
                  F === "y";
                }
                return !0;
              }).map((M) => [M.placement, M.overflows.filter((F) => F > 0).reduce((F, I) => F + I, 0)]).sort((M, F) => M[1] - F[1])[0]) == null ? void 0 : _[0];
              D && (E = D);
              break;
            }
            case "initialPlacement":
              E = i;
              break;
          }
        if (r !== E)
          return {
            reset: {
              placement: E
            }
          };
      }
      return {};
    }
  };
};
function al(e, t) {
  return {
    top: e.top - t.height,
    right: e.right - t.width,
    bottom: e.bottom - t.height,
    left: e.left - t.width
  };
}
function il(e) {
  return Hm.some((t) => e[t] >= 0);
}
const lg = function(e) {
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
      } = Gt(e, t);
      switch (r) {
        case "referenceHidden": {
          const a = await o.detectOverflow(t, {
            ...s,
            elementContext: "reference"
          }), i = al(a, n.reference);
          return {
            data: {
              referenceHiddenOffsets: i,
              referenceHidden: il(i)
            }
          };
        }
        case "escaped": {
          const a = await o.detectOverflow(t, {
            ...s,
            altBoundary: !0
          }), i = al(a, n.floating);
          return {
            data: {
              escapedOffsets: i,
              escaped: il(i)
            }
          };
        }
        default:
          return {};
      }
    }
  };
};
function id(e) {
  const t = Ut(...e.map((s) => s.left)), n = Ut(...e.map((s) => s.top)), o = Nt(...e.map((s) => s.right)), r = Nt(...e.map((s) => s.bottom));
  return {
    x: t,
    y: n,
    width: o - t,
    height: r - n
  };
}
function ug(e) {
  const t = e.slice().sort((r, s) => r.y - s.y), n = [];
  let o = null;
  for (let r = 0; r < t.length; r++) {
    const s = t[r];
    !o || s.y - o.y > o.height / 2 ? n.push([s]) : n[n.length - 1].push(s), o = s;
  }
  return n.map((r) => En(id(r)));
}
const dg = function(e) {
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
        x: l,
        y: u
      } = Gt(e, t), f = Array.from(await (s.getClientRects == null ? void 0 : s.getClientRects(o.reference)) || []);
      if (!f.length)
        return {};
      const p = ug(f), d = En(id(f)), m = Li(i);
      function g() {
        if (p.length === 2 && (p[0].left > p[1].right || p[1].left > p[0].right) && l != null && u != null)
          return p.find((x) => l > x.left - m.left && l < x.right + m.right && u > x.top - m.top && u < x.bottom + m.bottom) || d;
        if (p.length >= 2) {
          if (zt(n) === "y") {
            const T = p[0], A = p[p.length - 1], v = Jt(n) === "top", P = T.top, L = A.bottom, $ = v ? T.left : A.left, z = v ? T.right : A.right;
            return En({
              x: $,
              y: P,
              width: z - $,
              height: L - P
            });
          }
          const x = Jt(n) === "left", w = Nt(...p.map((T) => T.right)), k = Ut(...p.map((T) => T.left)), C = p.filter((T) => x ? T.left === k : T.right === w), j = C[0].top, N = C[C.length - 1].bottom;
          return En({
            x: k,
            y: j,
            width: w - k,
            height: N - j
          });
        }
        return d;
      }
      const b = await s.getElementRects({
        reference: {
          getBoundingClientRect: g
        },
        floating: o.floating,
        strategy: a
      });
      return r.reference.x !== b.reference.x || r.reference.y !== b.reference.y || r.reference.width !== b.reference.width || r.reference.height !== b.reference.height ? {
        reset: {
          rects: b
        }
      } : {};
    }
  };
}, cd = /* @__PURE__ */ new Set(["left", "top"]);
async function fg(e, t) {
  const {
    placement: n,
    platform: o,
    elements: r
  } = e, s = await (o.isRTL == null ? void 0 : o.isRTL(r.floating)), a = Jt(n), i = zo(n), l = zt(n) === "y", u = cd.has(a) ? -1 : 1, f = s && l ? -1 : 1, p = Gt(t, e);
  let {
    mainAxis: d,
    crossAxis: m,
    alignmentAxis: g
  } = typeof p == "number" ? {
    mainAxis: p,
    crossAxis: 0,
    alignmentAxis: null
  } : {
    mainAxis: p.mainAxis || 0,
    crossAxis: p.crossAxis || 0,
    alignmentAxis: p.alignmentAxis
  };
  return i && typeof g == "number" && (m = i === "end" ? g * -1 : g), l ? {
    x: m * f,
    y: d * u
  } : {
    x: d * u,
    y: m * f
  };
}
const pg = function(e) {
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
      } = t, l = await fg(t, e);
      return a === ((n = i.offset) == null ? void 0 : n.placement) && (o = i.arrow) != null && o.alignmentOffset ? {} : {
        x: r + l.x,
        y: s + l.y,
        data: {
          ...l,
          placement: a
        }
      };
    }
  };
}, hg = function(e) {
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
        limiter: l = {
          fn: (k) => {
            let {
              x: C,
              y: j
            } = k;
            return {
              x: C,
              y: j
            };
          }
        },
        ...u
      } = Gt(e, t), f = {
        x: n,
        y: o
      }, p = await s.detectOverflow(t, u), d = zt(r), m = Mi(d);
      let g = f[m], b = f[d];
      const x = (k, C) => ad(C + p[k === "y" ? "top" : "left"], C, C - p[k === "y" ? "bottom" : "right"]);
      a && (g = x(m, g)), i && (b = x(d, b));
      const w = l.fn({
        ...t,
        [m]: g,
        [d]: b
      });
      return {
        ...w,
        data: {
          x: w.x - n,
          y: w.y - o,
          enabled: {
            [m]: a,
            [d]: i
          }
        }
      };
    }
  };
}, mg = function(e) {
  return e === void 0 && (e = {}), {
    options: e,
    fn(t) {
      var n, o;
      const {
        x: r,
        y: s,
        placement: a,
        rects: i,
        middlewareData: l
      } = t, {
        offset: u = 0,
        mainAxis: f = !0,
        crossAxis: p = !0
      } = Gt(e, t), d = {
        x: r,
        y: s
      }, m = zt(a), g = Mi(m);
      let b = d[g], x = d[m];
      const w = Gt(u, t), k = typeof w == "number" ? {
        mainAxis: w,
        crossAxis: 0
      } : {
        mainAxis: (n = w.mainAxis) != null ? n : 0,
        crossAxis: (o = w.crossAxis) != null ? o : 0
      };
      if (f) {
        const N = g === "y" ? "height" : "width", T = i.reference[g] - i.floating[N] + k.mainAxis, A = i.reference[g] + i.reference[N] - k.mainAxis;
        b < T ? b = T : b > A && (b = A);
      }
      if (p) {
        var C, j;
        const N = g === "y" ? "width" : "height", T = cd.has(Jt(a)), A = i.reference[m] - i.floating[N] + (T && ((C = l.offset) == null ? void 0 : C[m]) || 0) + (T ? 0 : k.crossAxis), v = i.reference[m] + i.reference[N] + (T ? 0 : ((j = l.offset) == null ? void 0 : j[m]) || 0) - (T ? k.crossAxis : 0);
        x < A ? x = A : x > v && (x = v);
      }
      return {
        [g]: b,
        [m]: x
      };
    }
  };
}, gg = function(e) {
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
      } = Gt(e, t), l = await r.detectOverflow(t, i), u = Jt(n), f = zo(n), p = zt(n) === "y", {
        width: d,
        height: m
      } = o.floating;
      let g, b;
      u === "top" || u === "bottom" ? (g = u, b = f === (await (r.isRTL == null ? void 0 : r.isRTL(s.floating)) ? "start" : "end") ? "left" : "right") : (b = u, g = f === "end" ? "top" : "bottom");
      const x = m - l.top - l.bottom, w = d - l.left - l.right, k = Ut(m - l[g], x), C = Ut(d - l[b], w), j = t.middlewareData.shift, N = !j;
      let T = k, A = C;
      j != null && j.enabled.x && (A = w), j != null && j.enabled.y && (T = x), N && !f && (p ? A = d - 2 * Nt(l.left, l.right) : T = m - 2 * Nt(l.top, l.bottom)), await a({
        ...t,
        availableWidth: A,
        availableHeight: T
      });
      const v = await r.getDimensions(s.floating);
      return d !== v.width || m !== v.height ? {
        reset: {
          rects: !0
        }
      } : {};
    }
  };
};
function ld(e) {
  const t = Yt(e);
  let n = parseFloat(t.width) || 0, o = parseFloat(t.height) || 0;
  const r = In(e), s = r ? e.offsetWidth : n, a = r ? e.offsetHeight : o, i = is(n) !== s || is(o) !== a;
  return i && (n = s, o = a), {
    width: n,
    height: o,
    $: i
  };
}
function Oi(e) {
  return mt(e) ? e : e.contextElement;
}
function xo(e) {
  const t = Oi(e);
  if (!In(t))
    return rn(1);
  const n = t.getBoundingClientRect(), {
    width: o,
    height: r,
    $: s
  } = ld(t);
  let a = (s ? is(n.width) : n.width) / o, i = (s ? is(n.height) : n.height) / r;
  return (!a || !Number.isFinite(a)) && (a = 1), (!i || !Number.isFinite(i)) && (i = 1), {
    x: a,
    y: i
  };
}
const vg = /* @__PURE__ */ rn(0);
function ud(e) {
  const t = gt(e);
  return !Ai() || !t.visualViewport ? vg : {
    x: t.visualViewport.offsetLeft,
    y: t.visualViewport.offsetTop
  };
}
function yg(e, t, n) {
  return t === void 0 && (t = !1), !!n && t && n === gt(e);
}
function Yn(e, t, n, o) {
  t === void 0 && (t = !1), n === void 0 && (n = !1);
  const r = e.getBoundingClientRect(), s = Oi(e);
  let a = rn(1);
  t && (o ? mt(o) && (a = xo(o)) : a = xo(e));
  const i = yg(s, n, o) ? ud(s) : rn(0);
  let l = (r.left + i.x) / a.x, u = (r.top + i.y) / a.y, f = r.width / a.x, p = r.height / a.y;
  if (s && o) {
    const d = gt(s), m = mt(o) ? gt(o) : o;
    let g = d, b = Wa(g);
    for (; b && m !== g; ) {
      const x = xo(b), w = b.getBoundingClientRect(), k = Yt(b), C = w.left + (b.clientLeft + parseFloat(k.paddingLeft)) * x.x, j = w.top + (b.clientTop + parseFloat(k.paddingTop)) * x.y;
      l *= x.x, u *= x.y, f *= x.x, p *= x.y, l += C, u += j, g = gt(b), b = Wa(g);
    }
  }
  return En({
    width: f,
    height: p,
    x: l,
    y: u
  });
}
function As(e, t) {
  const n = Ps(e).scrollLeft;
  return t ? t.left + n : Yn(dn(e)).left + n;
}
function dd(e, t) {
  const n = e.getBoundingClientRect(), o = n.left + t.scrollLeft - As(e, n), r = n.top + t.scrollTop;
  return {
    x: o,
    y: r
  };
}
function bg(e) {
  let {
    elements: t,
    rect: n,
    offsetParent: o,
    strategy: r
  } = e;
  const s = r === "fixed", a = dn(o), i = t ? Ts(t.floating) : !1;
  if (o === a || i && s)
    return n;
  let l = {
    scrollLeft: 0,
    scrollTop: 0
  }, u = rn(1);
  const f = rn(0), p = In(o);
  if ((p || !s) && (($o(o) !== "body" || Ns(a)) && (l = Ps(o)), p)) {
    const m = Yn(o);
    u = xo(o), f.x = m.x + o.clientLeft, f.y = m.y + o.clientTop;
  }
  const d = a && !p && !s ? dd(a, l) : rn(0);
  return {
    width: n.width * u.x,
    height: n.height * u.y,
    x: n.x * u.x - l.scrollLeft * u.x + f.x + d.x,
    y: n.y * u.y - l.scrollTop * u.y + f.y + d.y
  };
}
function wg(e) {
  return e.getClientRects ? Array.from(e.getClientRects()) : [];
}
function xg(e) {
  const t = Ps(e), n = e.ownerDocument.body, o = Nt(e.scrollWidth, e.clientWidth, n.scrollWidth, n.clientWidth), r = Nt(e.scrollHeight, e.clientHeight, n.scrollHeight, n.clientHeight);
  let s = -t.scrollLeft + As(e);
  const a = -t.scrollTop;
  return Yt(n).direction === "rtl" && (s += Nt(e.clientWidth, n.clientWidth) - o), {
    width: o,
    height: r,
    x: s,
    y: a
  };
}
const Sg = 25;
function Cg(e, t, n) {
  n === void 0 && (n = "viewport");
  const o = n === "layoutViewport", r = gt(e), s = dn(e), a = r.visualViewport;
  let i = s.clientWidth, l = s.clientHeight, u = 0, f = 0;
  if (a) {
    const d = !Ai() || t === "fixed";
    o ? d || (u = -a.offsetLeft, f = -a.offsetTop) : (i = a.width, l = a.height, d && (u = a.offsetLeft, f = a.offsetTop));
  }
  if (As(s) <= 0) {
    const d = s.ownerDocument, m = d.body, g = getComputedStyle(m), b = d.compatMode === "CSS1Compat" && parseFloat(g.marginLeft) + parseFloat(g.marginRight) || 0, x = Math.abs(s.clientWidth - m.clientWidth - b), w = getComputedStyle(s).scrollbarGutter === "stable both-edges" ? x / 2 : x;
    w <= Sg && (i -= w);
  }
  return {
    width: i,
    height: l,
    x: u,
    y: f
  };
}
function jg(e, t) {
  const n = Yn(e, !0, t === "fixed"), o = n.top + e.clientTop, r = n.left + e.clientLeft, s = xo(e), a = e.clientWidth * s.x, i = e.clientHeight * s.y, l = r * s.x, u = o * s.y;
  return {
    width: a,
    height: i,
    x: l,
    y: u
  };
}
function cl(e, t, n) {
  let o;
  if (t === "viewport" || t === "layoutViewport")
    o = Cg(e, n, t);
  else if (t === "document")
    o = xg(dn(e));
  else if (mt(t))
    o = jg(t, n);
  else {
    const r = ud(e);
    o = {
      x: t.x - r.x,
      y: t.y - r.y,
      width: t.width,
      height: t.height
    };
  }
  return En(o);
}
function kg(e, t) {
  const n = t.get(e);
  if (n)
    return n;
  let o = cr(e, [], !1).filter((i) => mt(i) && $o(i) !== "body"), r = null;
  const s = Yt(e).position === "fixed";
  let a = s ? Xn(e) : e;
  for (; mt(a) && !ir(a); ) {
    const i = Yt(a), l = Pi(a), u = r ? r.position : s ? "fixed" : "";
    !l && (u === "fixed" || u === "absolute" && i.position === "static") ? o = o.filter((p) => p !== a) : r = i, a = Xn(a);
  }
  return t.set(e, o), o;
}
function Eg(e) {
  let {
    element: t,
    boundary: n,
    rootBoundary: o,
    strategy: r
  } = e;
  const a = [...n === "clippingAncestors" ? Ts(t) ? [] : kg(t, this._c) : [].concat(n), o], i = cl(t, a[0], r);
  let l = i.top, u = i.right, f = i.bottom, p = i.left;
  for (let d = 1; d < a.length; d++) {
    const m = cl(t, a[d], r);
    l = Nt(m.top, l), u = Ut(m.right, u), f = Ut(m.bottom, f), p = Nt(m.left, p);
  }
  return {
    width: u - p,
    height: f - l,
    x: p,
    y: l
  };
}
function Rg(e) {
  const {
    width: t,
    height: n
  } = ld(e);
  return {
    width: t,
    height: n
  };
}
function Ng(e, t, n) {
  const o = In(t), r = dn(t), s = n === "fixed", a = Yn(e, !0, s, t);
  let i = {
    scrollLeft: 0,
    scrollTop: 0
  };
  const l = rn(0);
  if ((o || !s) && (($o(t) !== "body" || Ns(r)) && (i = Ps(t)), o)) {
    const d = Yn(t, !0, s, t);
    l.x = d.x + t.clientLeft, l.y = d.y + t.clientTop;
  }
  !o && r && (l.x = As(r));
  const u = r && !o && !s ? dd(r, i) : rn(0), f = a.left + i.scrollLeft - l.x - u.x, p = a.top + i.scrollTop - l.y - u.y;
  return {
    x: f,
    y: p,
    width: a.width,
    height: a.height
  };
}
function ga(e) {
  return Yt(e).position === "static";
}
function ll(e, t) {
  if (!In(e) || Yt(e).position === "fixed")
    return null;
  if (t)
    return t(e);
  let n = e.offsetParent;
  return dn(e) === n && (n = n.ownerDocument.body), n;
}
function fd(e, t) {
  const n = gt(e);
  if (Ts(e))
    return n;
  if (!In(e)) {
    let r = Xn(e);
    for (; r && !ir(r); ) {
      if (mt(r) && !ga(r))
        return r;
      r = Xn(r);
    }
    return n;
  }
  let o = ll(e, t);
  for (; o && _m(o) && ga(o); )
    o = ll(o, t);
  return o && ir(o) && ga(o) && !Pi(o) ? n : o || Vm(e) || n;
}
const Tg = async function(e) {
  const t = this.getOffsetParent || fd, n = this.getDimensions, o = await n(e.floating);
  return {
    reference: Ng(e.reference, await t(e.floating), e.strategy),
    floating: {
      x: 0,
      y: 0,
      width: o.width,
      height: o.height
    }
  };
};
function Pg(e) {
  return Yt(e).direction === "rtl";
}
const Ag = {
  convertOffsetParentRelativeRectToViewportRelativeRect: bg,
  getDocumentElement: dn,
  getClippingRect: Eg,
  getOffsetParent: fd,
  getElementRects: Tg,
  getClientRects: wg,
  getDimensions: Rg,
  getScale: xo,
  isElement: mt,
  isRTL: Pg
};
function pd(e, t) {
  return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function Mg(e, t, n) {
  let o = null, r;
  const s = dn(e);
  function a() {
    var f;
    clearTimeout(r), (f = o) == null || f.disconnect(), o = null;
  }
  function i(f, p) {
    f === void 0 && (f = !1), p === void 0 && (p = 1), a();
    const d = e.getBoundingClientRect(), {
      left: m,
      top: g,
      width: b,
      height: x
    } = d;
    if (f || t(), !b || !x)
      return;
    const w = Hr(g), k = Hr(s.clientWidth - (m + b)), C = Hr(s.clientHeight - (g + x)), j = Hr(m), T = {
      rootMargin: -w + "px " + -k + "px " + -C + "px " + -j + "px",
      threshold: Nt(0, Ut(1, p)) || 1
    };
    let A = !0;
    function v(P) {
      const L = P[0].intersectionRatio;
      if (!pd(d, e.getBoundingClientRect()))
        return i();
      if (L !== p) {
        if (!A)
          return i();
        L ? i(!1, L) : r = setTimeout(() => {
          i(!1, 1e-7);
        }, 1e3);
      }
      A = !1;
    }
    try {
      o = new IntersectionObserver(v, {
        ...T,
        // Handle <iframe>s
        root: s.ownerDocument
      });
    } catch {
      o = new IntersectionObserver(v, T);
    }
    o.observe(e);
  }
  const l = gt(e), u = () => i(n);
  return l.addEventListener("resize", u), i(!0), () => {
    l.removeEventListener("resize", u), a();
  };
}
function ul(e, t, n, o) {
  o === void 0 && (o = {});
  const {
    ancestorScroll: r = !0,
    ancestorResize: s = !0,
    elementResize: a = typeof ResizeObserver == "function",
    layoutShift: i = typeof IntersectionObserver == "function",
    animationFrame: l = !1
  } = o, u = Oi(e), f = r || s ? [...u ? cr(u) : [], ...t ? cr(t) : []] : [];
  f.forEach((w) => {
    r && w.addEventListener("scroll", n), s && w.addEventListener("resize", n);
  });
  const p = u && i ? Mg(u, n, s) : null;
  let d = -1, m = null;
  a && (m = new ResizeObserver((w) => {
    let [k] = w;
    k && k.target === u && m && t && (m.unobserve(t), cancelAnimationFrame(d), d = requestAnimationFrame(() => {
      var C;
      (C = m) == null || C.observe(t);
    })), n();
  }), u && !l && m.observe(u), t && m.observe(t));
  let g, b = l ? Yn(e) : null;
  l && x();
  function x() {
    const w = Yn(e);
    b && !pd(b, w) && n(), b = w, g = requestAnimationFrame(x);
  }
  return n(), () => {
    var w;
    f.forEach((k) => {
      r && k.removeEventListener("scroll", n), s && k.removeEventListener("resize", n);
    }), p?.(), (w = m) == null || w.disconnect(), m = null, l && cancelAnimationFrame(g);
  };
}
const Ig = pg, Dg = hg, Lg = cg, Og = gg, $g = lg, dl = ig, zg = dg, _g = mg, Fg = (e, t, n) => {
  const o = /* @__PURE__ */ new Map(), r = n ?? {}, s = {
    ...Ag,
    ...r.platform,
    _c: o
  };
  return ag(e, t, {
    ...r,
    platform: s
  });
};
var Bg = typeof document < "u", Vg = function() {
}, Yr = Bg ? h.useLayoutEffect : Vg;
function ls(e, t) {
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
        if (!ls(e[o], t[o]))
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
      if (!(s === "_owner" && e.$$typeof) && !ls(e[s], t[s]))
        return !1;
    }
    return !0;
  }
  return e !== e && t !== t;
}
function hd(e) {
  return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function fl(e, t) {
  const n = hd(e);
  return Math.round(t * n) / n;
}
function va(e) {
  const t = h.useRef(e);
  return Yr(() => {
    t.current = e;
  }), t;
}
function Hg(e) {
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
    whileElementsMounted: l,
    open: u
  } = e, [f, p] = h.useState({
    x: 0,
    y: 0,
    strategy: n,
    placement: t,
    middlewareData: {},
    isPositioned: !1
  }), [d, m] = h.useState(o);
  ls(d, o) || m(o);
  const [g, b] = h.useState(null), [x, w] = h.useState(null), k = h.useCallback((M) => {
    M !== T.current && (T.current = M, b(M));
  }, []), C = h.useCallback((M) => {
    M !== A.current && (A.current = M, w(M));
  }, []), j = s || g, N = a || x, T = h.useRef(null), A = h.useRef(null), v = h.useRef(f), P = l != null, L = va(l), $ = va(r), z = va(u), _ = h.useCallback(() => {
    if (!T.current || !A.current)
      return;
    const M = {
      placement: t,
      strategy: n,
      middleware: d
    };
    $.current && (M.platform = $.current), Fg(T.current, A.current, M).then((F) => {
      const I = {
        ...F,
        // The floating element's position may be recomputed while it's closed
        // but still mounted (such as when transitioning out). To ensure
        // `isPositioned` will be `false` initially on the next open, avoid
        // setting it to `true` when `open === false` (must be specified).
        isPositioned: z.current !== !1
      };
      B.current && !ls(v.current, I) && (v.current = I, Xt.flushSync(() => {
        p(I);
      }));
    });
  }, [d, t, n, $, z]);
  Yr(() => {
    u === !1 && v.current.isPositioned && (v.current.isPositioned = !1, p((M) => ({
      ...M,
      isPositioned: !1
    })));
  }, [u]);
  const B = h.useRef(!1);
  Yr(() => (B.current = !0, () => {
    B.current = !1;
  }), []), Yr(() => {
    if (j && (T.current = j), N && (A.current = N), j && N) {
      if (L.current)
        return L.current(j, N, _);
      _();
    }
  }, [j, N, _, L, P]);
  const V = h.useMemo(() => ({
    reference: T,
    floating: A,
    setReference: k,
    setFloating: C
  }), [k, C]), E = h.useMemo(() => ({
    reference: j,
    floating: N
  }), [j, N]), D = h.useMemo(() => {
    const M = {
      position: n,
      left: 0,
      top: 0
    };
    if (!E.floating)
      return M;
    const F = fl(E.floating, f.x), I = fl(E.floating, f.y);
    return i ? {
      ...M,
      transform: "translate(" + F + "px, " + I + "px)",
      ...hd(E.floating) >= 1.5 && {
        willChange: "transform"
      }
    } : {
      position: n,
      left: F,
      top: I
    };
  }, [n, i, E.floating, f.x, f.y]);
  return h.useMemo(() => ({
    ...f,
    update: _,
    refs: V,
    elements: E,
    floatingStyles: D
  }), [f, _, V, E, D]);
}
const Ug = (e) => {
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
      return o && t(o) ? o.current != null ? dl({
        element: o.current,
        padding: r
      }).fn(n) : {} : o ? dl({
        element: o,
        padding: r
      }).fn(n) : {};
    }
  };
}, Wg = (e, t) => {
  const n = Ig(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, qg = (e, t) => {
  const n = Dg(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, Kg = (e, t) => ({
  fn: _g(e).fn,
  options: [e, t]
}), Xg = (e, t) => {
  const n = Lg(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, Yg = (e, t) => {
  const n = Og(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, Gg = (e, t) => {
  const n = $g(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, pl = (e, t) => {
  const n = zg(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, Jg = (e, t) => {
  const n = Ug(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
};
function md(e) {
  const t = h.useRef(void 0), n = h.useCallback((o) => {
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
  return h.useMemo(() => e.every((o) => o == null) ? null : (o) => {
    t.current && (t.current(), t.current = void 0), o != null && (t.current = n(o));
  }, e);
}
const Zg = {
  ...ku
};
let hl = !1, Qg = 0;
const ml = () => (
  // Ensure the id is unique with multiple independent versions of Floating UI
  // on <React 18
  "floating-ui-" + Math.random().toString(36).slice(2, 6) + Qg++
);
function ev() {
  const [e, t] = h.useState(() => hl ? ml() : void 0);
  return Ka(() => {
    e == null && t(ml());
  }, []), h.useEffect(() => {
    hl = !0;
  }, []), e;
}
const tv = Zg.useId, nv = tv || ev;
function ov() {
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
const rv = /* @__PURE__ */ h.createContext(null), sv = /* @__PURE__ */ h.createContext(null), av = () => {
  var e;
  return ((e = h.useContext(rv)) == null ? void 0 : e.id) || null;
}, iv = () => h.useContext(sv);
function cv(e) {
  const {
    open: t = !1,
    onOpenChange: n,
    elements: o
  } = e, r = nv(), s = h.useRef({}), [a] = h.useState(() => ov()), i = av() != null, [l, u] = h.useState(o.reference), f = og((m, g, b) => {
    s.current.openEvent = m ? g : void 0, a.emit("openchange", {
      open: m,
      event: g,
      reason: b,
      nested: i
    }), n?.(m, g, b);
  }), p = h.useMemo(() => ({
    setPositionReference: u
  }), []), d = h.useMemo(() => ({
    reference: l || o.reference || null,
    floating: o.floating || null,
    domReference: o.reference
  }), [l, o.reference, o.floating]);
  return h.useMemo(() => ({
    dataRef: s,
    open: t,
    onOpenChange: f,
    elements: d,
    events: a,
    floatingId: r,
    refs: p
  }), [t, f, d, a, r, p]);
}
function lv(e) {
  var t, n;
  let {
    elements: o,
    ...r
  } = e === void 0 ? {} : e;
  const {
    nodeId: s
  } = r, a = cv({
    ...r,
    elements: {
      reference: (t = o?.reference) != null ? t : null,
      floating: (n = o?.floating) != null ? n : null
    }
  }), i = r.rootContext || a, l = i.elements, [u, f] = h.useState(null), [p, d] = h.useState(null), g = l?.domReference || u, b = h.useRef(null), x = iv();
  Ka(() => {
    g && (b.current = g);
  }, [g]);
  const w = Hg({
    ...r,
    elements: {
      ...l,
      ...p && {
        reference: p
      }
    }
  }), k = h.useCallback((A) => {
    const v = mt(A) ? {
      getBoundingClientRect: () => A.getBoundingClientRect(),
      getClientRects: () => A.getClientRects(),
      contextElement: A
    } : A;
    d(v), w.refs.setReference(v);
  }, [w.refs]), C = h.useCallback((A) => {
    (mt(A) || A === null) && (b.current = A, f(A)), (mt(w.refs.reference.current) || w.refs.reference.current === null || // Don't allow setting virtual elements using the old technique back to
    // `null` to support `positionReference` + an unstable `reference`
    // callback ref.
    A !== null && !mt(A)) && w.refs.setReference(A);
  }, [w.refs]), j = h.useMemo(() => ({
    ...w.refs,
    setReference: C,
    setPositionReference: k,
    domReference: b
  }), [w.refs, C, k]), N = h.useMemo(() => ({
    ...w.elements,
    domReference: g
  }), [w.elements, g]), T = h.useMemo(() => ({
    ...w,
    ...i,
    refs: j,
    elements: N,
    nodeId: s
  }), [w, j, N, s, i]);
  return Ka(() => {
    i.dataRef.current.floatingContext = T;
    const A = x?.nodesRef.current.find((v) => v.id === s);
    A && (A.context = T);
  }), h.useMemo(() => ({
    ...w,
    context: T,
    refs: j,
    elements: N
  }), [w, j, N, T]);
}
const gd = {
  scrollHideDelay: 1e3,
  type: "hover",
  scrollbars: "xy"
}, vd = ze((e, { scrollbarSize: t, overscrollBehavior: n, scrollbars: o }) => {
  let r = n;
  return n && o && (o === "x" ? r = `${n} auto` : o === "y" && (r = `auto ${n}`)), { root: {
    "--scrollarea-scrollbar-size": Ie(t),
    "--scrollarea-over-scroll-behavior": r
  } };
}), Dn = ie((e) => {
  const t = Q("ScrollArea", gd, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, scrollbarSize: i, vars: l, type: u, scrollHideDelay: f, viewportProps: p, viewportRef: d, onScrollPositionChange: m, children: g, offsetScrollbars: b, scrollbars: x, onBottomReached: w, onTopReached: k, onLeftReached: C, onRightReached: j, overscrollBehavior: N, startScrollPosition: T, verticalScrollbarPosition: A, attributes: v, ...P } = t, [L, $] = h.useState(!1), [z, _] = h.useState(!1), [B, V] = h.useState(!1), E = h.useRef(!0), D = h.useRef(!1), M = h.useRef(!0), F = h.useRef(!1), I = De({
    name: "ScrollArea",
    props: t,
    classes: Ti,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: v,
    vars: l,
    varsResolver: vd
  }), O = h.useRef(null), [U, W] = h.useState(null), J = h.useCallback((oe) => {
    W((ne) => ne === oe ? ne : oe);
  }, []), fe = md([
    d,
    O,
    J
  ]);
  return Nn(b === "present" ? U : null, () => {
    const oe = O.current;
    oe && (_(oe.scrollHeight > oe.clientHeight), V(oe.scrollWidth > oe.clientWidth));
  }), rr(() => {
    T && O.current && O.current.scrollTo({
      left: T.x ?? 0,
      top: T.y ?? 0
    });
  }, []), /* @__PURE__ */ c.jsxs(Ku, {
    getStyles: I,
    type: u === "never" ? "always" : u,
    scrollHideDelay: f,
    scrollbars: x,
    ...I("root"),
    ...P,
    children: [
      /* @__PURE__ */ c.jsx(od, {
        ...p,
        ...I("viewport", { style: p?.style }),
        ref: fe,
        "data-offset-scrollbars": b === !0 ? "xy" : b || void 0,
        "data-scrollbars": x || void 0,
        "data-vertical-scrollbar-position": A || void 0,
        "data-horizontal-hidden": b === "present" && !B ? "true" : void 0,
        "data-vertical-hidden": b === "present" && !z ? "true" : void 0,
        onScroll: (oe) => {
          p?.onScroll?.(oe), m?.({
            x: oe.currentTarget.scrollLeft,
            y: oe.currentTarget.scrollTop
          });
          const { scrollTop: ne, scrollHeight: de, clientHeight: X, scrollLeft: K, scrollWidth: ce, clientWidth: xe } = oe.currentTarget, he = ne - (de - X) >= -0.8, Ee = ne === 0;
          he && !D.current && w?.(), Ee && !E.current && k?.(), D.current = he, E.current = Ee;
          const re = K - (ce - xe) >= -0.8, q = K === 0;
          re && !F.current && j?.(), q && !M.current && C?.(), F.current = re, M.current = q;
        },
        children: g
      }),
      (x === "xy" || x === "x") && /* @__PURE__ */ c.jsx(Ha, {
        ...I("scrollbar"),
        orientation: "horizontal",
        "data-vertical-scrollbar-position": A || void 0,
        "data-hidden": u === "never" || b === "present" && !B ? !0 : void 0,
        forceMount: !0,
        onMouseEnter: () => $(!0),
        onMouseLeave: () => $(!1),
        children: /* @__PURE__ */ c.jsx(Ua, { ...I("thumb") })
      }),
      (x === "xy" || x === "y") && /* @__PURE__ */ c.jsx(Ha, {
        ...I("scrollbar"),
        orientation: "vertical",
        "data-vertical-scrollbar-position": A || void 0,
        "data-hidden": u === "never" || b === "present" && !z ? !0 : void 0,
        forceMount: !0,
        onMouseEnter: () => $(!0),
        onMouseLeave: () => $(!1),
        children: /* @__PURE__ */ c.jsx(Ua, { ...I("thumb") })
      }),
      /* @__PURE__ */ c.jsx(Mm, {
        ...I("corner"),
        "data-vertical-scrollbar-position": A || void 0,
        "data-hovered": L || void 0,
        "data-hidden": u === "never" || void 0
      })
    ]
  });
});
Dn.displayName = "@mantine/core/ScrollArea";
const $i = ie((e) => {
  const { children: t, classNames: n, styles: o, scrollbarSize: r, scrollHideDelay: s, type: a, dir: i, offsetScrollbars: l, overscrollBehavior: u, viewportRef: f, onScrollPositionChange: p, unstyled: d, variant: m, viewportProps: g, scrollbars: b, style: x, vars: w, onBottomReached: k, onTopReached: C, startScrollPosition: j, verticalScrollbarPosition: N, onOverflowChange: T, ...A } = Q("ScrollAreaAutosize", gd, e), v = h.useRef(null), [P, L] = h.useState(null), $ = h.useCallback((E) => {
    L((D) => D === E ? D : E);
  }, []), z = md([
    f,
    v,
    $
  ]), _ = h.useRef(!1), B = h.useRef(!1), V = h.useEffectEvent(() => {
    const E = v.current;
    if (!E || !T) return;
    const D = E.scrollHeight > E.clientHeight;
    D !== _.current && (B.current ? T(D) : (B.current = !0, D && T(!0)), _.current = D);
  });
  return Nn(T ? P : null, V), /* @__PURE__ */ c.jsx(ee, {
    ...A,
    variant: m,
    style: [{
      display: "flex",
      overflow: "hidden"
    }, x],
    children: /* @__PURE__ */ c.jsx(ee, {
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
      children: /* @__PURE__ */ c.jsx(Dn, {
        classNames: n,
        styles: o,
        scrollHideDelay: s,
        scrollbarSize: r,
        type: a,
        dir: i,
        offsetScrollbars: l,
        overscrollBehavior: u,
        viewportRef: z,
        onScrollPositionChange: p,
        unstyled: d,
        variant: m,
        viewportProps: g,
        vars: w,
        scrollbars: b,
        onBottomReached: k,
        onTopReached: C,
        startScrollPosition: j,
        verticalScrollbarPosition: N,
        "data-autosize": "true",
        children: t
      })
    })
  });
});
Dn.classes = Ti;
Dn.varsResolver = vd;
$i.displayName = "@mantine/core/ScrollAreaAutosize";
$i.classes = Ti;
Dn.Autosize = $i;
var yd = { root: "m_515a97f8" };
const zi = ie((e) => {
  const t = Q("VisuallyHidden", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, attributes: l, ...u } = t, f = De({
    name: "VisuallyHidden",
    classes: yd,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: l
  });
  return /* @__PURE__ */ c.jsx(ee, {
    component: "span",
    ...f("root"),
    ...u
  });
});
zi.classes = yd;
zi.displayName = "@mantine/core/VisuallyHidden";
function gl(e, t, n, o) {
  return e === "center" || o === "center" ? { top: t } : e === "end" ? { bottom: n } : e === "start" ? { top: n } : {};
}
function vl(e, t, n, o, r) {
  return e === "center" || o === "center" ? { left: t } : e === "end" ? { [r === "ltr" ? "right" : "left"]: n } : e === "start" ? { [r === "ltr" ? "left" : "right"]: n } : {};
}
const uv = {
  bottom: "borderTopLeftRadius",
  left: "borderTopRightRadius",
  right: "borderBottomLeftRadius",
  top: "borderBottomRightRadius"
};
function dv({ position: e, arrowSize: t, dir: n }) {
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
function fv({ position: e, arrowSize: t, arrowOffset: n, arrowRadius: o, arrowPosition: r, arrowX: s, arrowY: a, dir: i }) {
  if (r === "merge") {
    const d = dv({
      position: e,
      arrowSize: t,
      dir: i
    });
    if (d) return d;
  }
  const [l, u = "center"] = e.split("-"), f = {
    width: t,
    height: t,
    transform: "rotate(45deg)",
    position: "absolute",
    [uv[l]]: o
  }, p = -t / 2;
  return l === "left" ? {
    ...f,
    ...gl(u, a, n, r),
    right: p,
    borderLeftColor: "transparent",
    borderBottomColor: "transparent",
    clipPath: "polygon(100% 0, 0 0, 100% 100%)"
  } : l === "right" ? {
    ...f,
    ...gl(u, a, n, r),
    left: p,
    borderRightColor: "transparent",
    borderTopColor: "transparent",
    clipPath: "polygon(0 100%, 0 0, 100% 100%)"
  } : l === "top" ? {
    ...f,
    ...vl(u, s, n, r, i),
    bottom: p,
    borderTopColor: "transparent",
    borderLeftColor: "transparent",
    clipPath: "polygon(0 100%, 100% 100%, 100% 0)"
  } : l === "bottom" ? {
    ...f,
    ...vl(u, s, n, r, i),
    top: p,
    borderBottomColor: "transparent",
    borderRightColor: "transparent",
    clipPath: "polygon(0 100%, 0 0, 100% 0)"
  } : {};
}
function pv({ position: e, dir: t }) {
  const [n, o] = e.split("-");
  if (!o) return;
  const r = o === "start" && t === "ltr" || o === "end" && t === "rtl";
  if (n === "bottom") return r ? { borderTopLeftRadius: 0 } : { borderTopRightRadius: 0 };
  if (n === "top") return r ? { borderBottomLeftRadius: 0 } : { borderBottomRightRadius: 0 };
  if (n === "left") return o === "start" ? { borderTopRightRadius: 0 } : { borderBottomRightRadius: 0 };
  if (n === "right") return o === "start" ? { borderTopLeftRadius: 0 } : { borderBottomLeftRadius: 0 };
}
function bd({ position: e, arrowSize: t, arrowOffset: n, arrowRadius: o, arrowPosition: r, visible: s, arrowX: a, arrowY: i, style: l, ...u }) {
  const { dir: f } = Oo();
  return s ? /* @__PURE__ */ c.jsx("div", {
    role: "presentation",
    ...u,
    style: {
      ...l,
      ...fv({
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
bd.displayName = "@mantine/core/FloatingArrow";
function hv(e, t) {
  if (e === "rtl" && (t.includes("right") || t.includes("left"))) {
    const [n, o] = t.split("-"), r = n === "right" ? "left" : "right";
    return o === void 0 ? r : `${r}-${o}`;
  }
  return t;
}
const [mv, _i] = en("Popover component was not found in the tree");
function gv({ childProps: e, disabled: t, opened: n, longPressDelay: o = 500, setReference: r, open: s }) {
  const a = h.useRef(!1), i = h.useRef(!1), l = h.useRef(null), u = h.useRef(t);
  u.current = t;
  const f = (g, b, x) => {
    r({
      getBoundingClientRect: () => ({
        x: g,
        y: b,
        width: 0,
        height: 0,
        top: b,
        left: g,
        right: g,
        bottom: b,
        toJSON: () => {
        }
      }),
      contextElement: x
    }), s();
  }, p = uo(e.onMouseDown, (g) => {
    t || g.button === 2 && g.stopPropagation();
  }), d = uo(e.onContextMenu, (g) => {
    t || g.defaultPrevented || (g.preventDefault(), !i.current && (f(g.clientX, g.clientY, g.currentTarget), a.current && (i.current = !0)));
  }), m = xm((g) => {
    if (u.current || i.current) return;
    const b = g, x = b.touches[0] ?? b.changedTouches[0];
    x && (f(x.clientX, x.clientY, l.current), i.current = !0);
  }, {
    threshold: o,
    events: ["touch"],
    cancelOnMove: !0,
    onStart: (g) => {
      a.current = !0, i.current = !1, l.current = g.currentTarget;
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
    onMouseDown: p,
    onTouchStart: uo(e.onTouchStart, m.onTouchStart),
    onTouchEnd: uo(e.onTouchEnd, m.onTouchEnd),
    onTouchCancel: uo(e.onTouchCancel, m.onTouchCancel),
    onTouchMove: uo(e.onTouchMove, m.onTouchMove),
    style: t ? e.style : {
      ...e.style,
      WebkitTouchCallout: "none",
      WebkitUserSelect: "none",
      userSelect: "none"
    },
    "data-expanded": n ? !0 : void 0
  };
}
function wd(e) {
  const { children: t, disabled: n, longPressDelay: o } = Q("PopoverContextMenu", null, e), r = jr(t);
  if (!r) throw new Error("Popover.ContextMenu component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const s = _i(), a = gv({
    childProps: r.props,
    disabled: n || s.disabled,
    opened: s.opened,
    longPressDelay: o,
    setReference: s.reference,
    open: () => {
      s.opened || s.onToggle();
    }
  });
  return h.cloneElement(r, a);
}
wd.displayName = "@mantine/core/PopoverContextMenu";
function Ms({ children: e, active: t = !0, refProp: n = "ref", innerRef: o }) {
  const r = im(t), s = We(r, o), a = jr(e);
  return a ? h.cloneElement(a, { [n]: s }) : e;
}
function xd(e) {
  return /* @__PURE__ */ c.jsx(zi, {
    tabIndex: -1,
    "data-autofocus": !0,
    ...e
  });
}
Ms.displayName = "@mantine/core/FocusTrap";
xd.displayName = "@mantine/core/FocusTrapInitialFocus";
Ms.InitialFocus = xd;
var Sd = {
  dropdown: "m_38a85659",
  arrow: "m_a31dc6c1",
  overlay: "m_3d7bc908"
};
const Fi = ie((e) => {
  const t = Q("PopoverDropdown", null, e), { className: n, style: o, vars: r, children: s, onKeyDownCapture: a, variant: i, classNames: l, styles: u, ref: f, ...p } = t, d = _i(), { dir: m } = Oo(), g = d.arrowPosition === "merge" && d.withArrow ? pv({
    position: d.placement,
    dir: m
  }) : void 0, b = $u({
    opened: d.opened,
    shouldReturnFocus: d.returnFocus
  }), x = d.withRoles ? {
    "aria-labelledby": d.getTargetId(),
    id: d.getDropdownId(),
    role: "dialog",
    tabIndex: -1
  } : {}, w = We(f, d.floating);
  return d.disabled ? null : /* @__PURE__ */ c.jsx(ji, {
    ...d.portalProps,
    withinPortal: d.withinPortal,
    children: /* @__PURE__ */ c.jsx(ws, {
      mounted: d.opened,
      ...d.transitionProps,
      transition: d.transitionProps?.transition || "fade",
      duration: d.transitionProps?.duration ?? 150,
      keepMounted: d.keepMounted,
      keepMountedMode: d.keepMountedMode,
      exitDuration: typeof d.transitionProps?.exitDuration == "number" ? d.transitionProps.exitDuration : d.transitionProps?.duration,
      children: (k) => /* @__PURE__ */ c.jsx(Ms, {
        active: d.trapFocus && d.opened,
        innerRef: w,
        children: /* @__PURE__ */ c.jsxs(ee, {
          ...x,
          ...p,
          variant: i,
          onKeyDownCapture: Zh(() => {
            d.onClose?.(), d.onDismiss?.();
          }, {
            active: d.closeOnEscape,
            onTrigger: b,
            onKeyDown: a
          }),
          "data-position": d.placement,
          "data-fixed": d.floatingStrategy === "fixed" || void 0,
          ...d.getStyles("dropdown", {
            className: n,
            props: t,
            classNames: l,
            styles: u,
            style: [
              {
                ...k,
                ...g,
                zIndex: d.zIndex,
                top: d.y ?? 0,
                left: d.x ?? 0,
                width: d.width === "target" ? void 0 : Ie(d.width),
                ...d.referenceHidden ? { display: "none" } : null
              },
              d.resolvedStyles?.dropdown,
              u?.dropdown,
              o
            ]
          }),
          children: [s, /* @__PURE__ */ c.jsx(bd, {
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
              classNames: l,
              styles: u
            })
          })]
        })
      })
    })
  });
});
Fi.classes = Sd;
Fi.displayName = "@mantine/core/PopoverDropdown";
const vv = {
  refProp: "ref",
  popupType: "dialog"
}, Cd = ie((e) => {
  const { children: t, refProp: n, popupType: o, ref: r, ...s } = Q("PopoverTarget", vv, e), a = jr(t);
  if (!a) throw new Error("Popover.Target component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const i = s, l = _i(), u = We(l.reference, Wu(a), r), f = l.withRoles ? {
    "aria-haspopup": o,
    "aria-expanded": l.opened,
    "aria-controls": l.opened ? l.getDropdownId() : void 0,
    id: l.getTargetId()
  } : {}, p = a.props;
  return h.cloneElement(a, {
    ...i,
    ...f,
    ...l.targetProps,
    className: un(l.targetProps.className, i.className, p.className),
    [n]: u,
    ...l.controlled ? null : { onClick: (d) => {
      l.onToggle(), p.onClick?.(d);
    } }
  });
});
Cd.displayName = "@mantine/core/PopoverTarget";
function yv(e) {
  if (e === void 0) return {
    shift: !0,
    flip: !0
  };
  const t = { ...e };
  return e.shift === void 0 && (t.shift = !0), e.flip === void 0 && (t.flip = !0), t;
}
function bv(e, t, n, o) {
  const r = yv(e.middlewares), s = [Wg(e.offset), Gg()];
  if (r.flip && !n) {
    const a = typeof r.flip == "boolean" ? {} : r.flip, i = o ? {
      fallbackStrategy: "initialPlacement",
      ...a
    } : a;
    s.push(Xg(i));
  }
  if (r.shift) {
    const a = typeof r.shift == "boolean" ? {} : r.shift;
    s.push(qg((i) => {
      const l = i.placement.startsWith("top") || i.placement.startsWith("bottom");
      return {
        limiter: Kg(),
        padding: 5,
        ...e.width === "target" && l ? { mainAxis: !1 } : null,
        ...a
      };
    }));
  }
  return r.inline && s.push(typeof r.inline == "boolean" ? pl() : pl(r.inline)), s.push(Jg({
    element: e.arrowRef,
    padding: e.arrowOffset
  })), (r.size || e.width === "target") && s.push(Yg({
    ...typeof r.size == "boolean" ? {} : r.size,
    apply({ rects: a, availableWidth: i, availableHeight: l, ...u }) {
      const f = t().refs.floating.current?.style ?? {};
      r.size && (typeof r.size == "object" && r.size.apply ? r.size.apply({
        rects: a,
        availableWidth: i,
        availableHeight: l,
        ...u
      }) : Object.assign(f, {
        maxWidth: `${i}px`,
        maxHeight: `${l}px`
      })), e.width === "target" && Object.assign(f, { width: `${a.reference.width}px` });
    }
  })), s;
}
function wv(e) {
  const [t, n] = et({
    value: e.opened,
    defaultValue: e.defaultOpened,
    finalValue: !1,
    onChange: e.onChange
  }), o = h.useRef(t), r = h.useRef(!1), [s, a] = h.useState(null), i = e.preventPositionChangeWhenVisible !== !1, l = h.useRef(t);
  t !== l.current && (l.current = t, t && s !== null && a(null));
  const u = h.useRef(e.position);
  e.position !== u.current && (u.current = e.position, r.current = !1, s !== null && a(null));
  const f = h.useCallback(() => a(null), []), p = () => {
    t && !e.disabled && n(!1);
  }, d = () => {
    e.disabled || n(!t);
  }, m = lv({
    open: t,
    strategy: e.strategy,
    placement: i ? s ?? e.position : e.position,
    middleware: bv(e, () => m, i && s !== null, i),
    whileElementsMounted: e.keepMounted ? void 0 : ul
  });
  h.useEffect(() => {
    if (!e.keepMounted) return;
    const b = m.refs.reference.current, x = m.refs.floating.current;
    if (t && b && x) return ul(b, x, m.update);
  }, [
    e.keepMounted,
    t,
    m.update,
    m.elements.reference,
    m.elements.floating
  ]), rr(() => {
    if (!t) {
      r.current = !1;
      return;
    }
    if (!i || s !== null) return;
    const b = m.refs.floating.current;
    if (!(!b || b.offsetHeight === 0 || b.offsetWidth === 0)) {
      if (!r.current) {
        r.current = !0, m.update();
        return;
      }
      m.isPositioned && a(m.placement);
    }
  }, [
    i,
    t,
    m.isPositioned,
    m.placement,
    s,
    m.update
  ]);
  const g = h.useRef(m.placement);
  return rr(() => {
    g.current !== m.placement && (g.current = m.placement, e.onPositionChange?.(m.placement));
  }, [m.placement]), Rn(() => {
    t !== o.current && (t ? e.onOpen?.() : e.onClose?.()), o.current = t;
  }, [
    t,
    e.onClose,
    e.onOpen
  ]), {
    floating: m,
    controlled: typeof e.opened == "boolean",
    opened: t,
    onClose: p,
    onToggle: d,
    resetLockedPlacement: f
  };
}
const xv = {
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
  zIndex: Lo("popover"),
  __staticSelector: "Popover",
  width: "max-content"
}, jd = ze((e, { radius: t, shadow: n }) => ({ dropdown: {
  "--popover-radius": t === void 0 ? void 0 : Ct(t),
  "--popover-shadow": Eu(n)
} }));
function qe(e) {
  const t = Q("Popover", xv, e), { children: n, position: o, offset: r, onPositionChange: s, opened: a, transitionProps: i, onExitTransitionEnd: l, onEnterTransitionEnd: u, width: f, middlewares: p, withArrow: d, arrowSize: m, arrowOffset: g, arrowRadius: b, arrowPosition: x, unstyled: w, classNames: k, styles: C, closeOnClickOutside: j, withinPortal: N, portalProps: T, closeOnEscape: A, clickOutsideEvents: v, trapFocus: P, onClose: L, onDismiss: $, onOpen: z, onChange: _, zIndex: B, radius: V, shadow: E, id: D, defaultOpened: M, __staticSelector: F, withRoles: I, disabled: O, returnFocus: U, variant: W, keepMounted: J, keepMountedMode: fe, vars: oe, floatingStrategy: ne, withOverlay: de, overlayProps: X, hideDetached: K, attributes: ce, preventPositionChangeWhenVisible: xe, ...he } = t, Ee = De({
    name: F,
    props: t,
    classes: Sd,
    classNames: k,
    styles: C,
    unstyled: w,
    attributes: ce,
    rootSelector: "dropdown",
    vars: oe,
    varsResolver: jd
  }), { resolvedStyles: re } = Cr({
    classNames: k,
    styles: C,
    props: t
  }), q = h.useRef(null), [H, Y] = h.useState(null), [ue, Re] = h.useState(null), { dir: Le } = Oo(), ye = xi(), be = Mt(D), Ce = wv({
    middlewares: p,
    width: f,
    position: hv(Le, o),
    offset: typeof r == "number" ? r + (d ? m / 2 : 0) : r,
    arrowRef: q,
    arrowOffset: g,
    onPositionChange: s,
    opened: a,
    defaultOpened: M,
    onChange: _,
    onOpen: z,
    onClose: L,
    onDismiss: $,
    strategy: ne,
    disabled: O,
    preventPositionChangeWhenVisible: xe,
    keepMounted: J
  });
  Ou(() => {
    j && (Ce.onClose(), $?.());
  }, v, [H, ue]);
  const Oe = h.useCallback((bt) => {
    Y(bt), Ce.floating.refs.setReference(bt);
  }, [Ce.floating.refs.setReference]), pe = h.useCallback((bt) => {
    Re(bt), Ce.floating.refs.setFloating(bt);
  }, [Ce.floating.refs.setFloating]), yt = h.useCallback(() => {
    i?.onExited?.(), l?.(), Ce.resetLockedPlacement();
  }, [
    i?.onExited,
    l,
    Ce.resetLockedPlacement
  ]), Te = h.useCallback(() => {
    i?.onEntered?.(), u?.();
  }, [i?.onEntered, u]);
  return /* @__PURE__ */ c.jsxs(mv, {
    value: {
      returnFocus: U,
      disabled: O,
      controlled: Ce.controlled,
      reference: Oe,
      floating: pe,
      x: Ce.floating.x,
      y: Ce.floating.y,
      arrowX: Ce.floating?.middlewareData?.arrow?.x,
      arrowY: Ce.floating?.middlewareData?.arrow?.y,
      opened: Ce.opened,
      arrowRef: q,
      transitionProps: {
        ...i,
        onExited: yt,
        onEntered: Te
      },
      width: f,
      withArrow: d,
      arrowSize: m,
      arrowOffset: g,
      arrowRadius: b,
      arrowPosition: x,
      placement: Ce.floating.placement,
      trapFocus: P,
      withinPortal: N,
      portalProps: T,
      zIndex: B,
      radius: V,
      shadow: E,
      closeOnEscape: A,
      onDismiss: $,
      onClose: Ce.onClose,
      onToggle: Ce.onToggle,
      getTargetId: () => be,
      getDropdownId: () => `${be}-dropdown`,
      withRoles: I,
      targetProps: he,
      __staticSelector: F,
      classNames: k,
      styles: C,
      unstyled: w,
      variant: W,
      keepMounted: J,
      keepMountedMode: fe,
      getStyles: Ee,
      resolvedStyles: re,
      floatingStrategy: ne,
      referenceHidden: K && ye !== "test" ? Ce.floating.middlewareData.hide?.referenceHidden : !1
    },
    children: [n, de && /* @__PURE__ */ c.jsx(ws, {
      transition: "fade",
      mounted: Ce.opened,
      duration: i?.duration || 250,
      exitDuration: i?.exitDuration || 250,
      children: (bt) => /* @__PURE__ */ c.jsx(ji, {
        withinPortal: N,
        children: /* @__PURE__ */ c.jsx(Au, {
          ...X,
          ...Ee("overlay", {
            className: X?.className,
            style: [bt, X?.style]
          })
        })
      })
    })]
  });
}
qe.Target = Cd;
qe.Dropdown = Fi;
qe.ContextMenu = wd;
qe.varsResolver = jd;
qe.displayName = "@mantine/core/Popover";
qe.extend = (e) => e;
qe.withProps = (e) => {
  const t = (n) => /* @__PURE__ */ c.jsx(qe, {
    ...e,
    ...n
  });
  return t.extend = qe.extend, t.displayName = `WithProps(${qe.displayName})`, t;
};
const [Sv, fn] = en("ModalBase component was not found in tree");
function Cv({ opened: e, transitionDuration: t }) {
  const [n, o] = h.useState(e), r = h.useRef(-1), s = Si() ? 0 : t;
  return h.useEffect(() => (e ? (o(!0), window.clearTimeout(r.current)) : s === 0 ? o(!1) : r.current = window.setTimeout(() => o(!1), s), () => window.clearTimeout(r.current)), [e, s]), n;
}
function jv({ id: e, transitionProps: t, opened: n, trapFocus: o, closeOnEscape: r, onClose: s, returnFocus: a, handledEscapeEvents: i }) {
  const l = Mt(e), [u, f] = h.useState(!1), [p, d] = h.useState(!1), m = typeof t?.duration == "number" ? t?.duration : 200, g = Cv({
    opened: n,
    transitionDuration: m
  });
  return um("keydown", (b) => {
    b.key === "Escape" && r && !b.isComposing && n && !i?.has(b) && b.target?.getAttribute("data-mantine-stop-propagation") !== "true" && (i?.add(b), s());
  }, { capture: !0 }), $u({
    opened: n,
    shouldReturnFocus: o && a
  }), {
    _id: l,
    titleMounted: u,
    bodyMounted: p,
    shouldLockScroll: g,
    setTitleMounted: f,
    setBodyMounted: d
  };
}
var Kt = function() {
  return Kt = Object.assign || function(t) {
    for (var n, o = 1, r = arguments.length; o < r; o++) {
      n = arguments[o];
      for (var s in n) Object.prototype.hasOwnProperty.call(n, s) && (t[s] = n[s]);
    }
    return t;
  }, Kt.apply(this, arguments);
};
function kd(e, t) {
  var n = {};
  for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++)
      t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
  return n;
}
function kv(e, t, n) {
  if (n || arguments.length === 2) for (var o = 0, r = t.length, s; o < r; o++)
    (s || !(o in t)) && (s || (s = Array.prototype.slice.call(t, 0, o)), s[o] = t[o]);
  return e.concat(s || Array.prototype.slice.call(t));
}
var Gr = "right-scroll-bar-position", Jr = "width-before-scroll-bar", Ev = "with-scroll-bars-hidden", Rv = "--removed-body-scroll-bar-size";
function ya(e, t) {
  return typeof e == "function" ? e(t) : e && (e.current = t), e;
}
function Nv(e, t) {
  var n = h.useState(function() {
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
var Tv = typeof window < "u" ? h.useLayoutEffect : h.useEffect, yl = /* @__PURE__ */ new WeakMap();
function Pv(e, t) {
  var n = Nv(null, function(o) {
    return e.forEach(function(r) {
      return ya(r, o);
    });
  });
  return Tv(function() {
    var o = yl.get(n);
    if (o) {
      var r = new Set(o), s = new Set(e), a = n.current;
      r.forEach(function(i) {
        s.has(i) || ya(i, null);
      }), s.forEach(function(i) {
        r.has(i) || ya(i, a);
      });
    }
    yl.set(n, e);
  }, [e]), n;
}
function Av(e) {
  return e;
}
function Mv(e, t) {
  t === void 0 && (t = Av);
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
      var l = function() {
        var f = a;
        a = [], f.forEach(s);
      }, u = function() {
        return Promise.resolve().then(l);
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
function Iv(e) {
  e === void 0 && (e = {});
  var t = Mv(null);
  return t.options = Kt({ async: !0, ssr: !1 }, e), t;
}
var Ed = function(e) {
  var t = e.sideCar, n = kd(e, ["sideCar"]);
  if (!t)
    throw new Error("Sidecar: please provide `sideCar` property to import the right car");
  var o = t.read();
  if (!o)
    throw new Error("Sidecar medium not found");
  return h.createElement(o, Kt({}, n));
};
Ed.isSideCarExport = !0;
function Dv(e, t) {
  return e.useMedium(t), Ed;
}
var Rd = Iv(), ba = function() {
}, Is = h.forwardRef(function(e, t) {
  var n = h.useRef(null), o = h.useState({
    onScrollCapture: ba,
    onWheelCapture: ba,
    onTouchMoveCapture: ba
  }), r = o[0], s = o[1], a = e.forwardProps, i = e.children, l = e.className, u = e.removeScrollBar, f = e.enabled, p = e.shards, d = e.sideCar, m = e.noRelative, g = e.noIsolation, b = e.inert, x = e.allowPinchZoom, w = e.as, k = w === void 0 ? "div" : w, C = e.gapMode, j = kd(e, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noRelative", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]), N = d, T = Pv([n, t]), A = Kt(Kt({}, j), r);
  return h.createElement(
    h.Fragment,
    null,
    f && h.createElement(N, { sideCar: Rd, removeScrollBar: u, shards: p, noRelative: m, noIsolation: g, inert: b, setCallbacks: s, allowPinchZoom: !!x, lockRef: n, gapMode: C }),
    a ? h.cloneElement(h.Children.only(i), Kt(Kt({}, A), { ref: T })) : h.createElement(k, Kt({}, A, { className: l, ref: T }), i)
  );
});
Is.defaultProps = {
  enabled: !0,
  removeScrollBar: !0,
  inert: !1
};
Is.classNames = {
  fullWidth: Jr,
  zeroRight: Gr
};
var Lv = function() {
  if (typeof __webpack_nonce__ < "u")
    return __webpack_nonce__;
};
function Ov() {
  if (!document)
    return null;
  var e = document.createElement("style");
  e.type = "text/css";
  var t = Lv();
  return t && e.setAttribute("nonce", t), e;
}
function $v(e, t) {
  e.styleSheet ? e.styleSheet.cssText = t : e.appendChild(document.createTextNode(t));
}
function zv(e) {
  var t = document.head || document.getElementsByTagName("head")[0];
  t.appendChild(e);
}
var _v = function() {
  var e = 0, t = null;
  return {
    add: function(n) {
      e == 0 && (t = Ov()) && ($v(t, n), zv(t)), e++;
    },
    remove: function() {
      e--, !e && t && (t.parentNode && t.parentNode.removeChild(t), t = null);
    }
  };
}, Fv = function() {
  var e = _v();
  return function(t, n) {
    h.useEffect(function() {
      return e.add(t), function() {
        e.remove();
      };
    }, [t && n]);
  };
}, Nd = function() {
  var e = Fv(), t = function(n) {
    var o = n.styles, r = n.dynamic;
    return e(o, r), null;
  };
  return t;
}, Bv = {
  left: 0,
  top: 0,
  right: 0,
  gap: 0
}, wa = function(e) {
  return parseInt(e || "", 10) || 0;
}, Vv = function(e) {
  var t = window.getComputedStyle(document.body), n = t[e === "padding" ? "paddingLeft" : "marginLeft"], o = t[e === "padding" ? "paddingTop" : "marginTop"], r = t[e === "padding" ? "paddingRight" : "marginRight"];
  return [wa(n), wa(o), wa(r)];
}, Hv = function(e) {
  if (e === void 0 && (e = "margin"), typeof window > "u")
    return Bv;
  var t = Vv(e), n = document.documentElement.clientWidth, o = window.innerWidth;
  return {
    left: t[0],
    top: t[1],
    right: t[2],
    gap: Math.max(0, o - n + t[2] - t[0])
  };
}, Uv = Nd(), So = "data-scroll-locked", Wv = function(e, t, n, o) {
  var r = e.left, s = e.top, a = e.right, i = e.gap;
  return n === void 0 && (n = "margin"), `
  .`.concat(Ev, ` {
   overflow: hidden `).concat(o, `;
   padding-right: `).concat(i, "px ").concat(o, `;
  }
  body[`).concat(So, `] {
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
  
  .`).concat(Gr, ` {
    right: `).concat(i, "px ").concat(o, `;
  }
  
  .`).concat(Jr, ` {
    margin-right: `).concat(i, "px ").concat(o, `;
  }
  
  .`).concat(Gr, " .").concat(Gr, ` {
    right: 0 `).concat(o, `;
  }
  
  .`).concat(Jr, " .").concat(Jr, ` {
    margin-right: 0 `).concat(o, `;
  }
  
  body[`).concat(So, `] {
    `).concat(Rv, ": ").concat(i, `px;
  }
`);
}, bl = function() {
  var e = parseInt(document.body.getAttribute(So) || "0", 10);
  return isFinite(e) ? e : 0;
}, qv = function() {
  h.useEffect(function() {
    return document.body.setAttribute(So, (bl() + 1).toString()), function() {
      var e = bl() - 1;
      e <= 0 ? document.body.removeAttribute(So) : document.body.setAttribute(So, e.toString());
    };
  }, []);
}, Kv = function(e) {
  var t = e.noRelative, n = e.noImportant, o = e.gapMode, r = o === void 0 ? "margin" : o;
  qv();
  var s = h.useMemo(function() {
    return Hv(r);
  }, [r]);
  return h.createElement(Uv, { styles: Wv(s, !t, r, n ? "" : "!important") });
}, Xa = !1;
if (typeof window < "u")
  try {
    var Ur = Object.defineProperty({}, "passive", {
      get: function() {
        return Xa = !0, !0;
      }
    });
    window.addEventListener("test", Ur, Ur), window.removeEventListener("test", Ur, Ur);
  } catch {
    Xa = !1;
  }
var fo = Xa ? { passive: !1 } : !1, Xv = function(e) {
  return e.tagName === "TEXTAREA";
}, Td = function(e, t) {
  if (!(e instanceof Element))
    return !1;
  var n = window.getComputedStyle(e);
  return (
    // not-not-scrollable
    n[t] !== "hidden" && // contains scroll inside self
    !(n.overflowY === n.overflowX && !Xv(e) && n[t] === "visible")
  );
}, Yv = function(e) {
  return Td(e, "overflowY");
}, Gv = function(e) {
  return Td(e, "overflowX");
}, wl = function(e, t) {
  var n = t.ownerDocument, o = t;
  do {
    typeof ShadowRoot < "u" && o instanceof ShadowRoot && (o = o.host);
    var r = Pd(e, o);
    if (r) {
      var s = Ad(e, o), a = s[1], i = s[2];
      if (a > i)
        return !0;
    }
    o = o.parentNode;
  } while (o && o !== n.body);
  return !1;
}, Jv = function(e) {
  var t = e.scrollTop, n = e.scrollHeight, o = e.clientHeight;
  return [
    t,
    n,
    o
  ];
}, Zv = function(e) {
  var t = e.scrollLeft, n = e.scrollWidth, o = e.clientWidth;
  return [
    t,
    n,
    o
  ];
}, Pd = function(e, t) {
  return e === "v" ? Yv(t) : Gv(t);
}, Ad = function(e, t) {
  return e === "v" ? Jv(t) : Zv(t);
}, Qv = function(e, t) {
  return e === "h" && t === "rtl" ? -1 : 1;
}, ey = function(e, t, n, o, r) {
  var s = Qv(e, window.getComputedStyle(t).direction), a = s * o, i = n.target, l = t.contains(i), u = !1, f = a > 0, p = 0, d = 0;
  do {
    if (!i)
      break;
    var m = Ad(e, i), g = m[0], b = m[1], x = m[2], w = b - x - s * g;
    (g || w) && Pd(e, i) && (p += w, d += g);
    var k = i.parentNode;
    i = k && k.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? k.host : k;
  } while (
    // portaled content
    !l && i !== document.body || // self content
    l && (t.contains(i) || t === i)
  );
  return (f && Math.abs(p) < 1 || !f && Math.abs(d) < 1) && (u = !0), u;
}, Wr = function(e) {
  return "changedTouches" in e ? [e.changedTouches[0].clientX, e.changedTouches[0].clientY] : [0, 0];
}, xl = function(e) {
  return [e.deltaX, e.deltaY];
}, Sl = function(e) {
  return e && "current" in e ? e.current : e;
}, ty = function(e, t) {
  return e[0] === t[0] && e[1] === t[1];
}, ny = function(e) {
  return `
  .block-interactivity-`.concat(e, ` {pointer-events: none;}
  .allow-interactivity-`).concat(e, ` {pointer-events: all;}
`);
}, oy = 0, po = [];
function ry(e) {
  var t = h.useRef([]), n = h.useRef([0, 0]), o = h.useRef(), r = h.useState(oy++)[0], s = h.useState(Nd)[0], a = h.useRef(e);
  h.useEffect(function() {
    a.current = e;
  }, [e]), h.useEffect(function() {
    if (e.inert) {
      document.body.classList.add("block-interactivity-".concat(r));
      var b = kv([e.lockRef.current], (e.shards || []).map(Sl), !0).filter(Boolean);
      return b.forEach(function(x) {
        return x.classList.add("allow-interactivity-".concat(r));
      }), function() {
        document.body.classList.remove("block-interactivity-".concat(r)), b.forEach(function(x) {
          return x.classList.remove("allow-interactivity-".concat(r));
        });
      };
    }
  }, [e.inert, e.lockRef.current, e.shards]);
  var i = h.useCallback(function(b, x) {
    if ("touches" in b && b.touches.length === 2 || b.type === "wheel" && b.ctrlKey)
      return !a.current.allowPinchZoom;
    var w = Wr(b), k = n.current, C = "deltaX" in b ? b.deltaX : k[0] - w[0], j = "deltaY" in b ? b.deltaY : k[1] - w[1], N, T = b.target, A = Math.abs(C) > Math.abs(j) ? "h" : "v";
    if ("touches" in b && A === "h" && T.type === "range")
      return !1;
    var v = window.getSelection(), P = v && v.anchorNode, L = P ? P === T || P.contains(T) : !1;
    if (L)
      return !1;
    var $ = wl(A, T);
    if (!$)
      return !0;
    if ($ ? N = A : (N = A === "v" ? "h" : "v", $ = wl(A, T)), !$)
      return !1;
    if (!o.current && "changedTouches" in b && (C || j) && (o.current = N), !N)
      return !0;
    var z = o.current || N;
    return ey(z, x, b, z === "h" ? C : j);
  }, []), l = h.useCallback(function(b) {
    var x = b;
    if (!(!po.length || po[po.length - 1] !== s)) {
      var w = "deltaY" in x ? xl(x) : Wr(x), k = t.current.filter(function(N) {
        return N.name === x.type && (N.target === x.target || x.target === N.shadowParent) && ty(N.delta, w);
      })[0];
      if (k && k.should) {
        x.cancelable && x.preventDefault();
        return;
      }
      if (!k) {
        var C = (a.current.shards || []).map(Sl).filter(Boolean).filter(function(N) {
          return N.contains(x.target);
        }), j = C.length > 0 ? i(x, C[0]) : !a.current.noIsolation;
        j && x.cancelable && x.preventDefault();
      }
    }
  }, []), u = h.useCallback(function(b, x, w, k) {
    var C = { name: b, delta: x, target: w, should: k, shadowParent: sy(w) };
    t.current.push(C), setTimeout(function() {
      t.current = t.current.filter(function(j) {
        return j !== C;
      });
    }, 1);
  }, []), f = h.useCallback(function(b) {
    n.current = Wr(b), o.current = void 0;
  }, []), p = h.useCallback(function(b) {
    u(b.type, xl(b), b.target, i(b, e.lockRef.current));
  }, []), d = h.useCallback(function(b) {
    u(b.type, Wr(b), b.target, i(b, e.lockRef.current));
  }, []);
  h.useEffect(function() {
    return po.push(s), e.setCallbacks({
      onScrollCapture: p,
      onWheelCapture: p,
      onTouchMoveCapture: d
    }), document.addEventListener("wheel", l, fo), document.addEventListener("touchmove", l, fo), document.addEventListener("touchstart", f, fo), function() {
      po = po.filter(function(b) {
        return b !== s;
      }), document.removeEventListener("wheel", l, fo), document.removeEventListener("touchmove", l, fo), document.removeEventListener("touchstart", f, fo);
    };
  }, []);
  var m = e.removeScrollBar, g = e.inert;
  return h.createElement(
    h.Fragment,
    null,
    g ? h.createElement(s, { styles: ny(r) }) : null,
    m ? h.createElement(Kv, { noRelative: e.noRelative, gapMode: e.gapMode }) : null
  );
}
function sy(e) {
  for (var t = null; e !== null; )
    e instanceof ShadowRoot && (t = e.host, e = e.host), e = e.parentNode;
  return t;
}
const ay = Dv(Rd, ry);
var Md = h.forwardRef(function(e, t) {
  return h.createElement(Is, Kt({}, e, { ref: t, sideCar: ay }));
});
Md.classNames = Is.classNames;
function Id({ keepMounted: e, keepMountedMode: t = "activity", opened: n, onClose: o, id: r, transitionProps: s, onExitTransitionEnd: a, onEnterTransitionEnd: i, trapFocus: l, closeOnEscape: u, returnFocus: f, closeOnClickOutside: p, withinPortal: d, portalProps: m, lockScroll: g, children: b, zIndex: x, shadow: w, padding: k, __vars: C, unstyled: j, removeScrollProps: N, __handledEscapeEvents: T, ...A }) {
  const { _id: v, titleMounted: P, bodyMounted: L, shouldLockScroll: $, setTitleMounted: z, setBodyMounted: _ } = jv({
    id: r,
    transitionProps: s,
    opened: n,
    trapFocus: l,
    closeOnEscape: u,
    onClose: o,
    returnFocus: f,
    handledEscapeEvents: T
  }), { key: B, ...V } = N || {};
  return /* @__PURE__ */ c.jsx(ji, {
    ...m,
    withinPortal: d,
    children: /* @__PURE__ */ c.jsx(Sv, {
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
        getTitleId: () => `${v}-title`,
        getBodyId: () => `${v}-body`,
        titleMounted: P,
        bodyMounted: L,
        setTitleMounted: z,
        setBodyMounted: _,
        trapFocus: l,
        closeOnEscape: u,
        zIndex: x,
        unstyled: j
      },
      children: /* @__PURE__ */ c.jsx(Md, {
        enabled: $ && g,
        ...V,
        children: /* @__PURE__ */ c.jsx(ee, {
          ...A,
          id: v,
          __vars: {
            ...C,
            "--mb-z-index": (x || Lo("modal")).toString(),
            "--mb-shadow": Eu(w),
            "--mb-padding": sr(k)
          },
          children: b
        })
      }, B)
    })
  });
}
Id.displayName = "@mantine/core/ModalBase";
function iy() {
  const e = fn();
  return h.useEffect(() => (e.setBodyMounted(!0), () => e.setBodyMounted(!1)), []), e.getBodyId();
}
var Ro = {
  title: "m_615af6c9",
  header: "m_b5489c3c",
  inner: "m_60c222c7",
  content: "m_fd1ab0aa",
  close: "m_606cb269",
  body: "m_5df29311"
};
function Dd({ className: e, ...t }) {
  const n = iy(), o = fn();
  return /* @__PURE__ */ c.jsx(ee, {
    id: n,
    className: un({ [Ro.body]: !o.unstyled }, e),
    ...t
  });
}
Dd.displayName = "@mantine/core/ModalBaseBody";
function Ld({ className: e, onClick: t, ...n }) {
  const o = fn();
  return /* @__PURE__ */ c.jsx(Cs, {
    ...n,
    onClick: (r) => {
      o.onClose(), t?.(r);
    },
    className: un({ [Ro.close]: !o.unstyled }, e),
    unstyled: o.unstyled
  });
}
Ld.displayName = "@mantine/core/ModalBaseCloseButton";
function Od({ transitionProps: e, className: t, innerProps: n, onKeyDown: o, style: r, ref: s, ...a }) {
  const i = fn();
  return /* @__PURE__ */ c.jsx(ws, {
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
    children: (l) => /* @__PURE__ */ c.jsx("div", {
      ...n,
      className: un({ [Ro.inner]: !i.unstyled }, n.className),
      children: /* @__PURE__ */ c.jsx(Ms, {
        active: i.opened && i.trapFocus,
        innerRef: s,
        children: /* @__PURE__ */ c.jsx(Bn, {
          ...a,
          component: "section",
          role: "dialog",
          tabIndex: -1,
          "aria-modal": !0,
          "aria-describedby": i.bodyMounted ? i.getBodyId() : void 0,
          "aria-labelledby": i.titleMounted ? i.getTitleId() : void 0,
          style: [r, l],
          className: un({ [Ro.content]: !i.unstyled }, t),
          unstyled: i.unstyled,
          children: a.children
        })
      })
    })
  });
}
Od.displayName = "@mantine/core/ModalBaseContent";
function $d({ className: e, ...t }) {
  const n = fn();
  return /* @__PURE__ */ c.jsx(ee, {
    component: "header",
    className: un({ [Ro.header]: !n.unstyled }, e),
    ...t
  });
}
$d.displayName = "@mantine/core/ModalBaseHeader";
const cy = {
  duration: 200,
  timingFunction: "ease",
  transition: "fade"
};
function ly(e) {
  const t = fn();
  return {
    ...cy,
    ...t.transitionProps,
    ...e
  };
}
function zd({ onClick: e, transitionProps: t, style: n, visible: o, ...r }) {
  const s = fn(), a = ly(t);
  return /* @__PURE__ */ c.jsx(ws, {
    mounted: o !== void 0 ? o : s.opened,
    ...a,
    transition: "fade",
    children: (i) => /* @__PURE__ */ c.jsx(Au, {
      fixed: !0,
      style: [n, i],
      zIndex: s.zIndex,
      unstyled: s.unstyled,
      onClick: (l) => {
        e?.(l), s.closeOnClickOutside && s.onClose();
      },
      ...r
    })
  });
}
zd.displayName = "@mantine/core/ModalBaseOverlay";
function uy() {
  const e = fn();
  return h.useEffect(() => (e.setTitleMounted(!0), () => e.setTitleMounted(!1)), []), e.getTitleId();
}
function _d({ className: e, ...t }) {
  const n = uy(), o = fn();
  return /* @__PURE__ */ c.jsx(ee, {
    component: "h2",
    className: un({ [Ro.title]: !o.unstyled }, e),
    id: n,
    ...t
  });
}
_d.displayName = "@mantine/core/ModalBaseTitle";
function dy({ children: e }) {
  return /* @__PURE__ */ c.jsx(c.Fragment, { children: e });
}
const fy = {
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
var Fd = { root: "m_8bffd616" };
const Hn = Ru((e) => {
  const t = Q("Flex", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, gap: l, rowGap: u, columnGap: f, align: p, justify: d, wrap: m, direction: g, attributes: b, ...x } = t, w = De({
    name: "Flex",
    classes: Fd,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: b,
    vars: i
  }), k = Sr(), C = Ah(), j = Mh({
    styleProps: {
      gap: l,
      rowGap: u,
      columnGap: f,
      align: p,
      justify: d,
      wrap: m,
      direction: g
    },
    theme: k,
    data: fy
  }), N = Ih(), T = N && j.hasResponsiveStyles ? Dh(j.styles, j.media) : C;
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [j.hasResponsiveStyles && /* @__PURE__ */ c.jsx(Lh, {
    selector: `.${T}`,
    styles: j.styles,
    media: j.media,
    deduplicate: N
  }), /* @__PURE__ */ c.jsx(ee, {
    ...w("root", {
      className: T,
      style: Oh(j.inlineStyles)
    }),
    ...x
  })] });
});
Hn.classes = Fd;
Hn.displayName = "@mantine/core/Flex";
function py(e, t) {
  if (!t || !e) return !1;
  let n = t.parentNode;
  for (; n != null; ) {
    if (n === e) return !0;
    n = n.parentNode;
  }
  return !1;
}
function hy({ target: e, parent: t, ref: n, displayAfterTransitionEnd: o, onTransitionStart: r, onTransitionEnd: s }) {
  const a = h.useRef(-1), i = h.useRef(e), [l, u] = h.useState(!1), [f, p] = h.useState(typeof o == "boolean" ? o : !1), d = () => {
    if (!e || !t || !n.current) return;
    const x = e.getBoundingClientRect(), w = t.getBoundingClientRect(), k = t.offsetWidth === 0 ? 1 : w.width / t.offsetWidth, C = t.offsetHeight === 0 ? 1 : w.height / t.offsetHeight, j = window.getComputedStyle(e), N = window.getComputedStyle(t), T = xn(j.borderTopWidth) + xn(N.borderTopWidth), A = xn(j.borderLeftWidth) + xn(N.borderLeftWidth), v = {
      top: (x.top - w.top) / C - T,
      left: (x.left - w.left) / k - A,
      width: x.width / k,
      height: x.height / C
    };
    n.current.style.transform = `translateY(${v.top}px) translateX(${v.left}px)`, n.current.style.width = `${v.width}px`, n.current.style.height = `${v.height}px`;
  }, m = () => {
    window.clearTimeout(a.current), n.current && (n.current.style.transitionDuration = "0ms"), d(), a.current = window.setTimeout(() => {
      n.current && (n.current.style.transitionDuration = "");
    }, 30);
  }, g = h.useRef(null), b = h.useRef(null);
  return h.useEffect(() => {
    if (l && i.current !== e && r && r(), i.current = e, d(), e)
      return g.current = new ResizeObserver(m), g.current.observe(e), t && (b.current = new ResizeObserver(m), b.current.observe(t)), () => {
        g.current?.disconnect(), b.current?.disconnect();
      };
  }, [t, e]), h.useEffect(() => {
    if (t) {
      const x = (w) => {
        py(w.target, t) && (m(), p(!1));
      };
      return t.addEventListener("transitionend", x), () => {
        t.removeEventListener("transitionend", x);
      };
    }
  }, [t]), h.useEffect(() => {
    if (n.current && s) {
      const x = (w) => {
        w.propertyName === "transform" && s();
      };
      return n.current.addEventListener("transitionend", x), () => {
        n.current?.removeEventListener("transitionend", x);
      };
    }
  }, [s]), pm(() => {
    Hu() !== "test" && u(!0);
  }, 20, { autoInvoke: !0 }), vm((x) => {
    x.forEach((w) => {
      w.type === "attributes" && w.attributeName === "dir" && m();
    });
  }, {
    attributes: !0,
    attributeFilter: ["dir"]
  }, () => document.documentElement), {
    initialized: l,
    hidden: f
  };
}
var Bd = { root: "m_96b553a6" };
const Vd = ze((e, { transitionDuration: t }, { shouldReduceMotion: n }) => ({ root: { "--transition-duration": e.respectReducedMotion && n ? "0ms" : typeof t == "number" ? `${t}ms` : t || "150ms" } })), Ds = ie((e) => {
  const t = Q("FloatingIndicator", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, target: l, parent: u, transitionDuration: f, mod: p, displayAfterTransitionEnd: d, onTransitionStart: m, onTransitionEnd: g, attributes: b, ref: x, ...w } = t, k = Si(), C = De({
    name: "FloatingIndicator",
    classes: Bd,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: b,
    vars: i,
    varsResolver: Vd,
    stylesCtx: { shouldReduceMotion: k }
  }), j = h.useRef(null), { initialized: N, hidden: T } = hy({
    target: l,
    parent: u,
    ref: j,
    displayAfterTransitionEnd: d,
    onTransitionStart: m,
    onTransitionEnd: g
  }), A = We(x, j);
  return !l || !u ? null : /* @__PURE__ */ c.jsx(ee, {
    ref: A,
    mod: [{
      initialized: N,
      hidden: T
    }, p],
    ...C("root"),
    ...w
  });
});
Ds.displayName = "@mantine/core/FloatingIndicator";
Ds.classes = Bd;
Ds.varsResolver = Vd;
const [my, Bi] = en("Accordion component was not found in the tree");
function Vi({ style: e, size: t = 16, ...n }) {
  return /* @__PURE__ */ c.jsx("svg", {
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
    children: /* @__PURE__ */ c.jsx("path", {
      d: "M3.13523 6.15803C3.3241 5.95657 3.64052 5.94637 3.84197 6.13523L7.5 9.56464L11.158 6.13523C11.3595 5.94637 11.6759 5.95657 11.8648 6.15803C12.0536 6.35949 12.0434 6.67591 11.842 6.86477L7.84197 10.6148C7.64964 10.7951 7.35036 10.7951 7.15803 10.6148L3.15803 6.86477C2.95657 6.67591 2.94637 6.35949 3.13523 6.15803Z",
      fill: "currentColor",
      fillRule: "evenodd",
      clipRule: "evenodd"
    })
  });
}
Vi.displayName = "@mantine/core/AccordionChevron";
const [gy, Hd] = en("Accordion.Item component was not found in the tree");
var Er = {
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
const Hi = ie((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, chevron: a, icon: i, onClick: l, onKeyDown: u, children: f, disabled: p, mod: d, ...m } = Q("AccordionControl", null, e), { value: g } = Hd(), b = Bi(), x = b.isItemActive(g), w = typeof b.order == "number", k = `h${b.order}`, C = /* @__PURE__ */ c.jsxs(Kn, {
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
      d
    ],
    onClick: (j) => {
      l?.(j), b.onChange(g);
    },
    type: "button",
    disabled: p,
    "aria-expanded": x,
    "aria-controls": b.getRegionId(g),
    id: b.getControlId(g),
    onKeyDown: Lu({
      siblingSelector: "[data-accordion-control]",
      parentSelector: "[data-accordion]",
      activateOnFocus: !1,
      loop: b.loop,
      orientation: "vertical",
      onKeyDown: u
    }),
    ...m,
    children: [
      /* @__PURE__ */ c.jsx(ee, {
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
      /* @__PURE__ */ c.jsx("span", {
        ...b.getStyles("label", {
          classNames: t,
          styles: r
        }),
        children: f
      }),
      i && /* @__PURE__ */ c.jsx(ee, {
        component: "span",
        mod: { "chevron-position": b.chevronPosition },
        ...b.getStyles("icon", {
          classNames: t,
          styles: r
        }),
        children: i
      })
    ]
  });
  return w ? /* @__PURE__ */ c.jsx(k, {
    ...b.getStyles("itemTitle", {
      classNames: t,
      styles: r
    }),
    children: C
  }) : C;
});
Hi.displayName = "@mantine/core/AccordionControl";
Hi.classes = Er;
const Ui = ie((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, value: a, mod: i, ...l } = Q("AccordionItem", null, e), u = Bi();
  return /* @__PURE__ */ c.jsx(gy, {
    value: { value: a },
    children: /* @__PURE__ */ c.jsx(ee, {
      mod: [{ active: u.isItemActive(a) }, i],
      ...u.getStyles("item", {
        className: n,
        classNames: t,
        styles: r,
        style: o,
        variant: u.variant
      }),
      ...l
    })
  });
});
Ui.displayName = "@mantine/core/AccordionItem";
Ui.classes = Er;
const Wi = ie((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: a, keepMounted: i, keepMountedMode: l, ...u } = Q("AccordionPanel", null, e), { value: f } = Hd(), p = Bi();
  return /* @__PURE__ */ c.jsx(qu, {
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
    keepMounted: i ?? p.keepMounted,
    keepMountedMode: l ?? p.keepMountedMode,
    ...u,
    children: /* @__PURE__ */ c.jsx("div", {
      ...p.getStyles("content", {
        classNames: t,
        styles: r
      }),
      children: a
    })
  });
});
Wi.displayName = "@mantine/core/AccordionPanel";
Wi.classes = Er;
const vy = {
  multiple: !1,
  loop: !0,
  disableChevronRotation: !1,
  disableCollapse: !1,
  chevronPosition: "right",
  variant: "default",
  chevronSize: "auto",
  chevronIconSize: 16,
  keepMountedMode: "activity"
}, Ud = ze((e, { transitionDuration: t, chevronSize: n, radius: o }) => ({ root: {
  "--accordion-transition-duration": t === void 0 ? void 0 : `${t}ms`,
  "--accordion-chevron-size": n === void 0 ? void 0 : Ie(n),
  "--accordion-radius": o === void 0 ? void 0 : Ct(o)
} })), Me = Mn((e) => {
  const t = Q("Accordion", vy, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, children: l, multiple: u, value: f, defaultValue: p, onChange: d, id: m, loop: g, transitionDuration: b, disableChevronRotation: x, disableCollapse: w, chevronPosition: k, chevronSize: C, order: j, chevron: N, variant: T, radius: A, chevronIconSize: v, attributes: P, keepMounted: L, keepMountedMode: $, ...z } = t, _ = Mt(m), [B, V] = et({
    value: f,
    defaultValue: p,
    finalValue: u ? [] : null,
    onChange: d
  }), E = (F) => Array.isArray(B) ? B.includes(F) : F === B, D = (F) => {
    if (!Array.isArray(B) && w && F === B) return;
    const I = Array.isArray(B) ? B.includes(F) ? B.filter((O) => O !== F) : [...B, F] : F === B ? null : F;
    V(I);
  }, M = De({
    name: "Accordion",
    classes: Er,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: P,
    vars: i,
    varsResolver: Ud
  });
  return /* @__PURE__ */ c.jsx(my, {
    value: {
      isItemActive: E,
      onChange: D,
      getControlId: rs(`${_}-control`, "Accordion.Item component was rendered with invalid value or without value"),
      getRegionId: rs(`${_}-panel`, "Accordion.Item component was rendered with invalid value or without value"),
      chevron: N === null ? null : N || /* @__PURE__ */ c.jsx(Vi, { size: v }),
      transitionDuration: b,
      disableChevronRotation: x,
      chevronPosition: k,
      order: j,
      loop: g,
      getStyles: M,
      variant: T,
      unstyled: a,
      keepMounted: L,
      keepMountedMode: $
    },
    children: /* @__PURE__ */ c.jsx(ee, {
      ...M("root"),
      id: _,
      ...z,
      variant: T,
      "data-accordion": !0,
      children: l
    })
  });
});
Me.classes = Er;
Me.varsResolver = Ud;
Me.displayName = "@mantine/core/Accordion";
Me.Item = Ui;
Me.Panel = Wi;
Me.Control = Hi;
Me.Chevron = Vi;
var Wd = {
  root: "m_66836ed3",
  wrapper: "m_a5d60502",
  body: "m_667c2793",
  title: "m_6a03f287",
  label: "m_698f4f23",
  icon: "m_667f2a6a",
  message: "m_7fa78076",
  closeButton: "m_87f54839"
};
const qd = ze((e, { radius: t, color: n, variant: o, autoContrast: r }) => {
  const s = e.variantColorResolver({
    color: n || e.primaryColor,
    theme: e,
    variant: o || "light",
    autoContrast: r
  });
  return { root: {
    "--alert-radius": t === void 0 ? void 0 : Ct(t),
    "--alert-bg": n || o ? s.background : void 0,
    "--alert-color": s.color,
    "--alert-bd": n || o ? s.border : void 0
  } };
}), Ls = ie((e) => {
  const t = Q("Alert", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, radius: l, color: u, title: f, children: p, id: d, icon: m, withCloseButton: g, onClose: b, closeButtonLabel: x, variant: w, autoContrast: k, role: C, attributes: j, ...N } = t, T = De({
    name: "Alert",
    classes: Wd,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: j,
    vars: i,
    varsResolver: qd
  }), A = Mt(d), v = f && `${A}-title` || void 0, P = `${A}-body`;
  return /* @__PURE__ */ c.jsx(ee, {
    id: A,
    ...T("root", { variant: w }),
    variant: w,
    ...N,
    role: C || "alert",
    "aria-describedby": p ? P : void 0,
    "aria-labelledby": f ? v : void 0,
    children: /* @__PURE__ */ c.jsxs("div", {
      ...T("wrapper"),
      children: [
        m && /* @__PURE__ */ c.jsx("div", {
          ...T("icon"),
          children: m
        }),
        /* @__PURE__ */ c.jsxs("div", {
          ...T("body"),
          children: [f && /* @__PURE__ */ c.jsx("div", {
            ...T("title"),
            "data-with-close-button": g || void 0,
            children: /* @__PURE__ */ c.jsx("span", {
              id: v,
              ...T("label"),
              children: f
            })
          }), p && /* @__PURE__ */ c.jsx("div", {
            id: P,
            ...T("message"),
            "data-variant": w,
            children: p
          })]
        }),
        g && /* @__PURE__ */ c.jsx(Cs, {
          ...T("closeButton"),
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
Ls.classes = Wd;
Ls.varsResolver = qd;
Ls.displayName = "@mantine/core/Alert";
function Kd(e) {
  return typeof e == "string" ? {
    value: e,
    label: e
  } : typeof e == "object" && "value" in e && !("label" in e) ? {
    value: e.value,
    label: `${e.value}`,
    disabled: e.disabled
  } : typeof e == "object" && "group" in e ? {
    group: e.group,
    items: e.items.map((t) => Kd(t))
  } : typeof e == "number" || typeof e == "bigint" || typeof e == "boolean" ? {
    value: e,
    label: `${e}`
  } : e;
}
function Xd(e) {
  return e ? e.map((t) => Kd(t)) : [];
}
function Yd(e) {
  return e.reduce((t, n) => "group" in n ? {
    ...t,
    ...Yd(n.items)
  } : (t[`${n.value}`] = n, t), {});
}
var ft = {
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
const yy = { error: null }, Gd = ze((e, { size: t, color: n }) => ({ chevron: {
  "--combobox-chevron-size": Fe(t, "combobox-chevron-size"),
  "--combobox-chevron-color": n ? it(n, e) : void 0
} })), Rr = ie((e) => {
  const t = Q("ComboboxChevron", yy, e), { size: n, error: o, style: r, className: s, classNames: a, styles: i, unstyled: l, vars: u, attributes: f, mod: p, ...d } = t, m = De({
    name: "ComboboxChevron",
    classes: ft,
    props: t,
    style: r,
    className: s,
    classNames: a,
    styles: i,
    unstyled: l,
    vars: u,
    varsResolver: Gd,
    attributes: f,
    rootSelector: "chevron"
  });
  return /* @__PURE__ */ c.jsx(ee, {
    component: "svg",
    ...d,
    ...m("chevron"),
    size: n,
    viewBox: "0 0 15 15",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    mod: [
      "combobox-chevron",
      { error: o },
      p
    ],
    children: /* @__PURE__ */ c.jsx("path", {
      d: "M4.93179 5.43179C4.75605 5.60753 4.75605 5.89245 4.93179 6.06819C5.10753 6.24392 5.39245 6.24392 5.56819 6.06819L7.49999 4.13638L9.43179 6.06819C9.60753 6.24392 9.89245 6.24392 10.0682 6.06819C10.2439 5.89245 10.2439 5.60753 10.0682 5.43179L7.81819 3.18179C7.73379 3.0974 7.61933 3.04999 7.49999 3.04999C7.38064 3.04999 7.26618 3.0974 7.18179 3.18179L4.93179 5.43179ZM10.0682 9.56819C10.2439 9.39245 10.2439 9.10753 10.0682 8.93179C9.89245 8.75606 9.60753 8.75606 9.43179 8.93179L7.49999 10.8636L5.56819 8.93179C5.39245 8.75606 5.10753 8.75606 4.93179 8.93179C4.75605 9.10753 4.75605 9.39245 4.93179 9.56819L7.18179 11.8182C7.35753 11.9939 7.64245 11.9939 7.81819 11.8182L10.0682 9.56819Z",
      fill: "currentColor",
      fillRule: "evenodd",
      clipRule: "evenodd"
    })
  });
});
Rr.classes = ft;
Rr.varsResolver = Gd;
Rr.displayName = "@mantine/core/ComboboxChevron";
const [by, kt] = en("Combobox component was not found in tree");
function Jd({ onMouseDown: e, onClick: t, onClear: n, ...o }) {
  return /* @__PURE__ */ c.jsx(Pt.ClearButton, {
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
Jd.displayName = "@mantine/core/ComboboxClearButton";
const qi = ie((e) => {
  const { classNames: t, styles: n, className: o, style: r, hidden: s, ...a } = Q("ComboboxDropdown", null, e), i = kt();
  return /* @__PURE__ */ c.jsx(qe.Dropdown, {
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
qi.classes = ft;
qi.displayName = "@mantine/core/ComboboxDropdown";
const wy = { refProp: "ref" }, Zd = ie((e) => {
  const { children: t, refProp: n, ref: o } = Q("ComboboxDropdownTarget", wy, e);
  if (kt(), !Pu(t)) throw new Error("Combobox.DropdownTarget component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  return /* @__PURE__ */ c.jsx(qe.Target, {
    ref: o,
    refProp: n,
    children: t
  });
});
Zd.displayName = "@mantine/core/ComboboxDropdownTarget";
const Ki = ie((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = Q("ComboboxEmpty", null, e), i = kt();
  return /* @__PURE__ */ c.jsx(ee, {
    ...i.getStyles("empty", {
      className: n,
      classNames: t,
      styles: r,
      style: o
    }),
    ...a
  });
});
Ki.classes = ft;
Ki.displayName = "@mantine/core/ComboboxEmpty";
function Xi({ onKeyDown: e, onClick: t, withKeyboardNavigation: n, withAriaAttributes: o, withExpandedAttribute: r, targetType: s, autoComplete: a }) {
  const i = kt(), [l, u] = h.useState(null), f = (m) => {
    if (e?.(m), !i.readOnly && n) {
      if (m.nativeEvent.isComposing) return;
      if (m.nativeEvent.code === "ArrowDown" && (m.preventDefault(), i.store.dropdownOpened ? u(i.store.selectNextOption()) : (i.store.openDropdown("keyboard"), u(i.store.selectActiveOption()), i.store.updateSelectedOptionIndex("selected", { scrollIntoView: !0 }))), m.nativeEvent.code === "ArrowUp" && (m.preventDefault(), i.store.dropdownOpened ? u(i.store.selectPreviousOption()) : (i.store.openDropdown("keyboard"), u(i.store.selectActiveOption()), i.store.updateSelectedOptionIndex("selected", { scrollIntoView: !0 }))), m.nativeEvent.code === "Enter" || m.nativeEvent.code === "NumpadEnter") {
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
      "aria-activedescendant": i.store.dropdownOpened && l || void 0,
      autoComplete: a,
      "data-expanded": i.store.dropdownOpened || void 0,
      "data-mantine-stop-propagation": i.store.dropdownOpened || void 0
    } : {},
    onKeyDown: f,
    onClick: (m) => {
      s === "button" && m.currentTarget.focus(), t?.(m);
    }
  };
}
const xy = {
  refProp: "ref",
  targetType: "input",
  withKeyboardNavigation: !0,
  withAriaAttributes: !0,
  withExpandedAttribute: !1,
  autoComplete: "off"
}, Qd = ie((e) => {
  const { children: t, refProp: n, withKeyboardNavigation: o, withAriaAttributes: r, withExpandedAttribute: s, targetType: a, autoComplete: i, ref: l, ...u } = Q("ComboboxEventsTarget", xy, e), f = jr(t);
  if (!f) throw new Error("Combobox.EventsTarget component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const p = kt(), d = Xi({
    targetType: a,
    withAriaAttributes: r,
    withKeyboardNavigation: o,
    withExpandedAttribute: s,
    onKeyDown: f.props.onKeyDown,
    onClick: f.props.onClick,
    autoComplete: i
  });
  return h.cloneElement(f, {
    ...d,
    ...u,
    [n]: We(l, p.store.targetRef, Wu(f))
  });
});
Qd.displayName = "@mantine/core/ComboboxEventsTarget";
const Yi = ie((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = Q("ComboboxFooter", null, e), i = kt();
  return /* @__PURE__ */ c.jsx(ee, {
    ...i.getStyles("footer", {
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
Yi.classes = ft;
Yi.displayName = "@mantine/core/ComboboxFooter";
const Gi = ie((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: a, label: i, id: l, ...u } = Q("ComboboxGroup", null, e), f = kt(), p = Mt(l), d = i != null && i !== !1 && i !== "";
  return /* @__PURE__ */ c.jsxs(ee, {
    role: "group",
    "aria-labelledby": d ? p : void 0,
    ...f.getStyles("group", {
      className: n,
      classNames: t,
      style: o,
      styles: r
    }),
    ...u,
    children: [d && /* @__PURE__ */ c.jsx("div", {
      id: p,
      ...f.getStyles("groupLabel", {
        classNames: t,
        styles: r
      }),
      children: i
    }), a]
  });
});
Gi.classes = ft;
Gi.displayName = "@mantine/core/ComboboxGroup";
const Ji = ie((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = Q("ComboboxHeader", null, e), i = kt();
  return /* @__PURE__ */ c.jsx(ee, {
    ...i.getStyles("header", {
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
Ji.classes = ft;
Ji.displayName = "@mantine/core/ComboboxHeader";
function ef({ value: e, valuesDivider: t = ",", ...n }) {
  return /* @__PURE__ */ c.jsx("input", {
    type: "hidden",
    value: Array.isArray(e) ? e.join(t) : e ? `${e}` : "",
    ...n
  });
}
ef.displayName = "@mantine/core/ComboboxHiddenInput";
const Zi = ie((e) => {
  const t = Q("ComboboxOption", null, e), { classNames: n, className: o, style: r, styles: s, vars: a, onClick: i, id: l, active: u, onMouseDown: f, onMouseOver: p, disabled: d, selected: m, mod: g, ...b } = t, x = kt(), w = h.useId(), k = l || w;
  return /* @__PURE__ */ c.jsx(ee, {
    ...x.getStyles("option", {
      className: o,
      classNames: n,
      styles: s,
      style: r
    }),
    ...b,
    id: k,
    mod: [
      "combobox-option",
      {
        "combobox-active": u,
        "combobox-disabled": d,
        "combobox-selected": m
      },
      g
    ],
    role: "option",
    onClick: (C) => {
      d ? C.preventDefault() : (x.onOptionSubmit?.(t.value, t), i?.(C));
    },
    onMouseDown: (C) => {
      C.preventDefault(), f?.(C);
    },
    onMouseOver: (C) => {
      x.resetSelectionOnOptionHover && x.store.resetSelectedOption(), p?.(C);
    }
  });
});
Zi.classes = ft;
Zi.displayName = "@mantine/core/ComboboxOption";
const Qi = ie((e) => {
  const { classNames: t, className: n, style: o, styles: r, id: s, onMouseDown: a, labelledBy: i, ...l } = Q("ComboboxOptions", null, e), u = kt(), f = Mt(s);
  return h.useEffect(() => {
    u.store.setListId(f);
  }, [f]), /* @__PURE__ */ c.jsx(ee, {
    ...u.getStyles("options", {
      className: n,
      style: o,
      classNames: t,
      styles: r
    }),
    ...l,
    id: f,
    role: "listbox",
    "aria-labelledby": i,
    onMouseDown: (p) => {
      p.preventDefault(), a?.(p);
    }
  });
});
Qi.classes = ft;
Qi.displayName = "@mantine/core/ComboboxOptions";
const Sy = {
  withAriaAttributes: !0,
  withKeyboardNavigation: !0
}, ec = ie((e) => {
  const { classNames: t, styles: n, unstyled: o, vars: r, withAriaAttributes: s, onKeyDown: a, onClick: i, withKeyboardNavigation: l, size: u, ref: f, ...p } = Q("ComboboxSearch", Sy, e), d = kt(), m = d.getStyles("search"), g = Xi({
    targetType: "input",
    withAriaAttributes: s,
    withKeyboardNavigation: l,
    withExpandedAttribute: !1,
    onKeyDown: a,
    onClick: i,
    autoComplete: "off"
  });
  return /* @__PURE__ */ c.jsx(Pt, {
    ref: We(f, d.store.searchRef),
    classNames: [{ input: m.className }, t],
    styles: [{ input: m.style }, n],
    size: u || d.size,
    ...g,
    ...p,
    __staticSelector: "Combobox"
  });
});
ec.classes = ft;
ec.displayName = "@mantine/core/ComboboxSearch";
const Cy = {
  refProp: "ref",
  targetType: "input",
  withKeyboardNavigation: !0,
  withAriaAttributes: !0,
  withExpandedAttribute: !1,
  autoComplete: "off"
}, tf = ie((e) => {
  const { children: t, refProp: n, withKeyboardNavigation: o, withAriaAttributes: r, withExpandedAttribute: s, targetType: a, autoComplete: i, ref: l, ...u } = Q("ComboboxTarget", Cy, e), f = jr(t);
  if (!f) throw new Error("Combobox.Target component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const p = kt(), d = Xi({
    targetType: a,
    withAriaAttributes: r,
    withKeyboardNavigation: o,
    withExpandedAttribute: s,
    onKeyDown: f.props.onKeyDown,
    onClick: f.props.onClick,
    autoComplete: i
  }), m = h.cloneElement(f, {
    ...d,
    ...u
  });
  return /* @__PURE__ */ c.jsx(qe.Target, {
    refProp: n,
    ref: We(l, p.store.targetRef),
    children: m
  });
});
tf.displayName = "@mantine/core/ComboboxTarget";
function jy(e, t, n) {
  for (let o = e - 1; o >= 0; o -= 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  if (n) {
    for (let o = t.length - 1; o > -1; o -= 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  }
  return e;
}
function ky(e, t, n) {
  for (let o = e + 1; o < t.length; o += 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  if (n) {
    for (let o = 0; o < t.length; o += 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  }
  return e;
}
function Ey(e) {
  for (let t = 0; t < e.length; t += 1) if (!e[t].hasAttribute("data-combobox-disabled")) return t;
  return -1;
}
function tc({ defaultOpened: e, opened: t, onOpenedChange: n, onDropdownClose: o, onDropdownOpen: r, loop: s = !0, scrollBehavior: a = "instant" } = {}) {
  const [i, l] = et({
    value: t,
    defaultValue: e,
    finalValue: !1,
    onChange: n
  }), u = h.useRef(null), f = h.useRef(-1), p = h.useRef(null), d = h.useRef(null), m = h.useRef(-1), g = h.useRef(-1), b = h.useRef(-1), x = h.useCallback((E = "unknown") => {
    i || (l(!0), r?.(E));
  }, [
    l,
    r,
    i
  ]), w = h.useCallback((E = "unknown") => {
    i && (l(!1), o?.(E));
  }, [
    l,
    o,
    i
  ]), k = h.useCallback((E = "unknown") => {
    i ? w(E) : x(E);
  }, [
    w,
    x,
    i
  ]), C = h.useCallback(() => {
    const E = qt(d.current);
    Xr(`#${u.current} [data-combobox-selected]`, E)?.removeAttribute("data-combobox-selected");
  }, []), j = h.useCallback((E) => {
    const D = qt(d.current), M = Xr(`#${u.current}`, D), F = M ? tn("[data-combobox-option]", M) : null;
    if (!F) return null;
    const I = E >= F.length ? 0 : E < 0 ? F.length - 1 : E;
    return f.current = I, F?.[I] && !F[I].hasAttribute("data-combobox-disabled") ? (C(), F[I].setAttribute("data-combobox-selected", "true"), F[I].scrollIntoView({
      block: "nearest",
      behavior: a
    }), F[I].id) : null;
  }, [a, C]), N = h.useCallback(() => {
    const E = qt(d.current), D = Xr(`#${u.current} [data-combobox-active]`, E);
    if (D) {
      const M = tn(`#${u.current} [data-combobox-option]`, E).findIndex((F) => F === D);
      return j(M);
    }
    return j(0);
  }, [j]), T = h.useCallback(() => {
    const E = qt(d.current), D = tn(`#${u.current} [data-combobox-option]`, E);
    return j(ky(f.current, D, s));
  }, [j, s]), A = h.useCallback(() => {
    const E = qt(d.current), D = tn(`#${u.current} [data-combobox-option]`, E);
    return j(jy(f.current, D, s));
  }, [j, s]), v = h.useCallback(() => {
    const E = qt(d.current), D = tn(`#${u.current} [data-combobox-option]`, E);
    return j(Ey(D));
  }, [j]), P = h.useCallback((E = "selected", D) => {
    if (typeof E == "number") {
      f.current = E;
      const M = qt(d.current), F = tn(`#${u.current} [data-combobox-option]`, M);
      D?.scrollIntoView && F[E]?.scrollIntoView({
        block: "nearest",
        behavior: a
      });
      return;
    }
    b.current = window.setTimeout(() => {
      const M = qt(d.current), F = tn(`#${u.current} [data-combobox-option]`, M), I = F.findIndex((O) => O.hasAttribute(`data-combobox-${E}`));
      f.current = I, D?.scrollIntoView && F[I]?.scrollIntoView({
        block: "nearest",
        behavior: a
      });
    }, 0);
  }, []), L = h.useCallback(() => {
    f.current = -1, C();
  }, [C]), $ = h.useCallback(() => {
    const E = qt(d.current);
    tn(`#${u.current} [data-combobox-option]`, E)?.[f.current]?.click();
  }, []), z = h.useCallback((E) => {
    u.current = E;
  }, []), _ = h.useCallback(() => {
    m.current = window.setTimeout(() => p.current?.focus(), 0);
  }, []), B = h.useCallback(() => {
    g.current = window.setTimeout(() => d.current?.focus(), 0);
  }, []), V = h.useCallback(() => f.current, []);
  return h.useEffect(() => () => {
    window.clearTimeout(m.current), window.clearTimeout(g.current), window.clearTimeout(b.current);
  }, []), {
    dropdownOpened: i,
    openDropdown: x,
    closeDropdown: w,
    toggleDropdown: k,
    selectedOptionIndex: f.current,
    getSelectedOptionIndex: V,
    selectOption: j,
    selectFirstOption: v,
    selectActiveOption: N,
    selectNextOption: T,
    selectPreviousOption: A,
    resetSelectedOption: L,
    updateSelectedOptionIndex: P,
    listId: u.current,
    setListId: z,
    clickSelectedOption: $,
    searchRef: p,
    focusSearchInput: _,
    targetRef: d,
    focusTarget: B
  };
}
const Ry = {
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
}, nf = ze((e, { size: t, dropdownPadding: n }) => ({
  options: {
    "--combobox-option-fz": os(t),
    "--combobox-option-padding": Fe(t, "combobox-option-padding")
  },
  dropdown: {
    "--combobox-padding": n === void 0 ? void 0 : Ie(n),
    "--combobox-option-fz": os(t),
    "--combobox-option-padding": Fe(t, "combobox-option-padding")
  }
})), ke = (e) => {
  const t = Q("Combobox", Ry, e), { classNames: n, styles: o, unstyled: r, children: s, store: a, vars: i, onOptionSubmit: l, onClose: u, size: f, dropdownPadding: p, resetSelectionOnOptionHover: d, __staticSelector: m, readOnly: g, attributes: b, floatingHeight: x, middlewares: w, ...k } = t, C = x === "viewport" ? {
    ...w,
    flip: !1,
    size: {
      ...typeof w?.size == "object" ? w.size : {},
      padding: typeof w?.size == "object" && w.size.padding !== void 0 ? w.size.padding : 10,
      apply: ({ availableHeight: v, availableWidth: P, elements: L, ...$ }) => {
        L.floating.style.setProperty("--combobox-floating-max-height", `${v}px`);
        const z = w?.size;
        typeof z == "object" && z.apply ? z.apply({
          availableHeight: v,
          availableWidth: P,
          elements: L,
          ...$
        }) : z && Object.assign(L.floating.style, {
          maxWidth: `${P}px`,
          maxHeight: `${v}px`
        });
      }
    }
  } : w, j = tc(), N = a || j, T = De({
    name: m || "Combobox",
    classes: ft,
    props: t,
    classNames: n,
    styles: o,
    unstyled: r,
    attributes: b,
    vars: i,
    varsResolver: nf
  }), A = () => {
    u?.(), N.closeDropdown();
  };
  return /* @__PURE__ */ c.jsx(by, {
    value: {
      getStyles: T,
      store: N,
      onOptionSubmit: l,
      size: f,
      resetSelectionOnOptionHover: d,
      readOnly: g,
      floatingHeight: x
    },
    children: /* @__PURE__ */ c.jsx(qe, {
      opened: N.dropdownOpened,
      ...k,
      middlewares: C,
      onChange: (v) => !v && A(),
      withRoles: !1,
      unstyled: r,
      children: s
    })
  });
}, Ny = (e) => e;
ke.extend = Ny;
ke.classes = ft;
ke.varsResolver = nf;
ke.displayName = "@mantine/core/Combobox";
ke.Target = tf;
ke.Dropdown = qi;
ke.Options = Qi;
ke.Option = Zi;
ke.Search = ec;
ke.Empty = Ki;
ke.Chevron = Rr;
ke.Footer = Yi;
ke.Header = Ji;
ke.EventsTarget = Qd;
ke.DropdownTarget = Zd;
ke.Group = Gi;
ke.ClearButton = Jd;
ke.HiddenInput = ef;
function of({ children: e, role: t }) {
  const n = h.use(Xh);
  return n ? /* @__PURE__ */ c.jsx("div", {
    role: t,
    "aria-labelledby": n.labelId,
    "aria-describedby": n.describedBy,
    children: e
  }) : /* @__PURE__ */ c.jsx(c.Fragment, { children: e });
}
const nc = h.createContext(null), Ty = { hiddenInputValuesSeparator: "," }, oc = Mn(((e) => {
  const { value: t, defaultValue: n, onChange: o, size: r, wrapperProps: s, children: a, readOnly: i, name: l, hiddenInputValuesSeparator: u, hiddenInputProps: f, maxSelectedValues: p, disabled: d, ...m } = Q("CheckboxGroup", Ty, e), [g, b] = et({
    value: t,
    defaultValue: n,
    finalValue: [],
    onChange: o
  }), x = (C) => {
    const j = typeof C == "string" ? C : C.currentTarget.value;
    if (i) return;
    const N = g.includes(j);
    !N && p && g.length >= p || b(N ? g.filter((T) => T !== j) : [...g, j]);
  }, w = (C) => {
    if (d) return !0;
    if (!p) return !1;
    const j = g.includes(C), N = g.length >= p;
    return !j && N;
  }, k = g.join(u);
  return /* @__PURE__ */ c.jsx(nc, {
    value: {
      value: g,
      onChange: x,
      size: r,
      isDisabled: w
    },
    children: /* @__PURE__ */ c.jsxs(Pt.Wrapper, {
      size: r,
      ...s,
      ...m,
      labelElement: "div",
      __staticSelector: "CheckboxGroup",
      children: [/* @__PURE__ */ c.jsx(of, {
        role: "group",
        children: a
      }), /* @__PURE__ */ c.jsx("input", {
        type: "hidden",
        name: l,
        value: k,
        ...f
      })]
    })
  });
}));
oc.classes = Pt.Wrapper.classes;
oc.displayName = "@mantine/core/CheckboxGroup";
var rf = { card: "m_26775b0a" };
const sf = h.createContext(null), Py = { withBorder: !0 }, af = ze((e, { radius: t }) => ({ card: { "--card-radius": Ct(t) } })), Os = ie((e) => {
  const t = Q("CheckboxCard", Py, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, checked: l, mod: u, withBorder: f, value: p, onClick: d, defaultChecked: m, onChange: g, indeterminate: b, attributes: x, ...w } = t, k = De({
    name: "CheckboxCard",
    classes: rf,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: x,
    vars: i,
    varsResolver: af,
    rootSelector: "card"
  }), C = h.use(nc), j = typeof l == "boolean" ? l : C ? C.value.includes(p || "") : void 0, [N, T] = et({
    value: j,
    defaultValue: m,
    finalValue: !1,
    onChange: g
  });
  return /* @__PURE__ */ c.jsx(sf, {
    value: {
      checked: N,
      indeterminate: b
    },
    children: /* @__PURE__ */ c.jsx(Kn, {
      mod: [{
        "with-border": f,
        checked: N,
        indeterminate: b
      }, u],
      ...k("card"),
      ...w,
      role: "checkbox",
      "aria-checked": b ? "mixed" : N,
      onClick: (A) => {
        d?.(A), C?.onChange(p || ""), T(!N);
      }
    })
  });
});
Os.displayName = "@mantine/core/CheckboxCard";
Os.classes = rf;
Os.varsResolver = af;
function rc({ size: e, style: t, ...n }) {
  const o = e !== void 0 ? {
    width: Ie(e),
    height: Ie(e),
    ...t
  } : t;
  return /* @__PURE__ */ c.jsx("svg", {
    viewBox: "0 0 10 7",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    style: o,
    "aria-hidden": !0,
    ...n,
    children: /* @__PURE__ */ c.jsx("path", {
      d: "M4 4.586L1.707 2.293A1 1 0 1 0 .293 3.707l3 3a.997.997 0 0 0 1.414 0l5-5A1 1 0 1 0 8.293.293L4 4.586z",
      fill: "currentColor",
      fillRule: "evenodd",
      clipRule: "evenodd"
    })
  });
}
function cf({ indeterminate: e, ...t }) {
  return e ? /* @__PURE__ */ c.jsx("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 32 6",
    "aria-hidden": !0,
    ...t,
    children: /* @__PURE__ */ c.jsx("rect", {
      width: "32",
      height: "6",
      fill: "currentColor",
      rx: "3"
    })
  }) : /* @__PURE__ */ c.jsx(rc, { ...t });
}
var lf = {
  indicator: "m_5e5256ee",
  icon: "m_1b1c543a",
  "indicator--outline": "m_76e20374"
};
const Ay = {
  icon: cf,
  variant: "filled",
  radius: "sm"
}, uf = ze((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = xs({
    color: n || e.primaryColor,
    theme: e
  }), l = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { indicator: {
    "--checkbox-size": Fe(o, "checkbox-size"),
    "--checkbox-radius": t === void 0 ? void 0 : Ct(t),
    "--checkbox-color": s === "outline" ? l : it(n, e),
    "--checkbox-icon-color": r ? it(r, e) : kr(a, e) ? Do({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), $s = ie((e) => {
  const t = Q("CheckboxIndicator", Ay, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, icon: l, indeterminate: u, radius: f, color: p, iconColor: d, autoContrast: m, checked: g, mod: b, variant: x, disabled: w, attributes: k, ...C } = t, j = De({
    name: "CheckboxIndicator",
    classes: lf,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: k,
    vars: i,
    varsResolver: uf,
    rootSelector: "indicator"
  }), N = h.use(sf), T = typeof u == "boolean" ? u : N?.indeterminate, A = typeof g == "boolean" || typeof u == "boolean" ? g || u : N?.checked || N?.indeterminate || !1;
  return /* @__PURE__ */ c.jsx(ee, {
    ...j("indicator", { variant: x }),
    variant: x,
    mod: [{
      checked: A,
      disabled: w
    }, b],
    ...C,
    children: /* @__PURE__ */ c.jsx(l, {
      indeterminate: T,
      ...j("icon")
    })
  });
});
$s.displayName = "@mantine/core/CheckboxIndicator";
$s.classes = lf;
$s.varsResolver = uf;
var df = {
  root: "m_5f75b09e",
  body: "m_5f6e695e",
  labelWrapper: "m_d3ea56bb",
  label: "m_8ee546b8",
  description: "m_328f68c0",
  error: "m_8e8a99cc"
};
const My = df;
function sc({ __staticSelector: e, __stylesApiProps: t, className: n, classNames: o, styles: r, unstyled: s, children: a, label: i, description: l, id: u, disabled: f, error: p, size: d, labelPosition: m = "left", bodyElement: g = "div", labelElement: b = "label", variant: x, style: w, vars: k, mod: C, attributes: j, ...N }) {
  const T = De({
    name: e,
    props: t,
    className: n,
    style: w,
    classes: df,
    classNames: o,
    styles: r,
    unstyled: s,
    attributes: j
  }), A = l ? `${u}-description` : void 0, v = p && typeof p != "boolean" ? `${u}-error` : void 0;
  return /* @__PURE__ */ c.jsx(ee, {
    ...T("root"),
    __vars: {
      "--label-fz": os(d),
      "--label-lh": Fe(d, "label-lh")
    },
    mod: [{ "label-position": m }, C],
    variant: x,
    size: d,
    ...N,
    children: /* @__PURE__ */ c.jsxs(ee, {
      component: g,
      htmlFor: g === "label" ? u : void 0,
      ...T("body"),
      children: [a, /* @__PURE__ */ c.jsxs("div", {
        ...T("labelWrapper"),
        "data-disabled": f || void 0,
        children: [
          i && /* @__PURE__ */ c.jsx(ee, {
            component: b,
            htmlFor: b === "label" ? u : void 0,
            ...T("label"),
            "data-disabled": f || void 0,
            children: i
          }),
          l && /* @__PURE__ */ c.jsx(Pt.Description, {
            id: A,
            size: d,
            __inheritStyles: !1,
            ...T("description"),
            children: l
          }),
          p && typeof p != "boolean" && /* @__PURE__ */ c.jsx(Pt.Error, {
            id: v,
            size: d,
            __inheritStyles: !1,
            ...T("error"),
            children: p
          })
        ]
      })]
    })
  });
}
sc.displayName = "@mantine/core/InlineInput";
var ff = {
  root: "m_bf2d988c",
  inner: "m_26062bec",
  input: "m_26063560",
  icon: "m_bf295423",
  "input--outline": "m_215c4542"
};
const Iy = {
  labelPosition: "right",
  icon: cf,
  withErrorStyles: !0,
  variant: "filled",
  radius: "sm"
}, pf = ze((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = xs({
    color: n || e.primaryColor,
    theme: e
  }), l = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { root: {
    "--checkbox-size": Fe(o, "checkbox-size"),
    "--checkbox-radius": t === void 0 ? void 0 : Ct(t),
    "--checkbox-color": s === "outline" ? l : it(n, e),
    "--checkbox-icon-color": r ? it(r, e) : kr(a, e) ? Do({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), Zt = ie((e) => {
  const t = Q("Checkbox", Iy, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, color: l, label: u, id: f, size: p, radius: d, wrapperProps: m, checked: g, labelPosition: b, description: x, error: w, disabled: k, variant: C, indeterminate: j, icon: N, rootRef: T, iconColor: A, onChange: v, autoContrast: P, mod: L, attributes: $, readOnly: z, onClick: _, withErrorStyles: B, ref: V, ...E } = t, D = h.useRef(null), M = h.use(nc), F = p || M?.size, I = De({
    name: "Checkbox",
    props: t,
    classes: ff,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: $,
    vars: i,
    varsResolver: pf
  }), { styleProps: O, rest: U } = Nu(E), W = Mt(f), J = [
    x ? `${W}-description` : void 0,
    w && typeof w != "boolean" ? `${W}-error` : void 0,
    U["aria-describedby"]
  ].filter(Boolean).join(" ") || void 0, fe = {
    checked: M?.value.includes(U.value) ?? g,
    onChange: (de) => {
      z || (M?.onChange(de), v?.(de));
    }
  }, oe = M?.isDisabled?.(U.value) ?? !1, ne = k || oe;
  return h.useEffect(() => {
    D.current && (D.current.indeterminate = j || !1, j ? D.current.setAttribute("data-indeterminate", "true") : D.current.removeAttribute("data-indeterminate"));
  }, [j]), /* @__PURE__ */ c.jsx(sc, {
    ...I("root"),
    __staticSelector: "Checkbox",
    __stylesApiProps: t,
    id: W,
    size: F,
    labelPosition: b,
    label: u,
    description: x,
    error: w,
    disabled: ne,
    classNames: n,
    styles: s,
    unstyled: a,
    "data-checked": fe.checked || g || void 0,
    variant: C,
    ref: T,
    mod: L,
    attributes: $,
    inert: U.inert,
    ...O,
    ...m,
    children: /* @__PURE__ */ c.jsxs(ee, {
      ...I("inner"),
      mod: { labelPosition: b },
      children: [/* @__PURE__ */ c.jsx(ee, {
        component: "input",
        id: W,
        ref: We(D, V),
        mod: {
          error: !!w,
          "with-error-styles": B
        },
        ...I("input", {
          focusable: !0,
          variant: C
        }),
        ...U,
        ...fe,
        "aria-describedby": J,
        disabled: ne,
        inert: U.inert,
        type: "checkbox",
        onClick: (de) => {
          z && fe.checked === void 0 && de.preventDefault(), _?.(de);
        }
      }), /* @__PURE__ */ c.jsx(N, {
        indeterminate: j,
        ...I("icon")
      })]
    })
  });
});
Zt.classes = {
  ...ff,
  ...My
};
Zt.varsResolver = pf;
Zt.displayName = "@mantine/core/Checkbox";
Zt.Group = oc;
Zt.Indicator = $s;
Zt.Card = Os;
function lr(e) {
  return "group" in e;
}
function hf({ options: e, search: t, limit: n }) {
  const o = t.trim().toLowerCase(), r = [];
  for (let s = 0; s < e.length; s += 1) {
    const a = e[s];
    if (r.length === n) return r;
    lr(a) && r.push({
      group: a.group,
      items: hf({
        options: a.items,
        search: t,
        limit: n - r.length
      })
    }), lr(a) || a.label.toLowerCase().includes(o) && r.push(a);
  }
  return r;
}
function Dy(e) {
  if (e.length === 0) return !0;
  for (const t of e)
    if (!("group" in t) || t.items.length > 0) return !1;
  return !0;
}
function mf(e, t = /* @__PURE__ */ new Set()) {
  if (Array.isArray(e))
    for (const n of e) if (lr(n)) mf(n.items, t);
    else {
      if (typeof n.value > "u") throw new Error("[@mantine/core] Each option must have value property");
      if (t.has(n.value)) throw new Error(`[@mantine/core] Duplicate options are not supported. Option with value "${n.value}" was provided more than once`);
      t.add(n.value);
    }
}
function Ly(e, t) {
  return Array.isArray(e) ? e.includes(t) : e === t;
}
function gf({ data: e, withCheckIcon: t, withAlignedLabels: n, value: o, checkIconPosition: r, unstyled: s, renderOption: a }) {
  if (!lr(e)) {
    const l = Ly(o, e.value), u = t && (l ? /* @__PURE__ */ c.jsx(rc, { className: ft.optionsDropdownCheckIcon }) : n ? /* @__PURE__ */ c.jsx("div", { className: ft.optionsDropdownCheckPlaceholder }) : null), f = /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
      r === "left" && u,
      /* @__PURE__ */ c.jsx("span", { children: e.label }),
      r === "right" && u
    ] });
    return /* @__PURE__ */ c.jsx(ke.Option, {
      value: e.value,
      disabled: e.disabled,
      className: un({ [ft.optionsDropdownOption]: !s }),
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
  const i = e.items.map((l) => /* @__PURE__ */ c.jsx(gf, {
    data: l,
    value: o,
    unstyled: s,
    withCheckIcon: t,
    withAlignedLabels: n,
    checkIconPosition: r,
    renderOption: a
  }, `${l.value}`));
  return /* @__PURE__ */ c.jsx(ke.Group, {
    label: e.group,
    children: i
  });
}
function Oy({ data: e, hidden: t, hiddenWhenEmpty: n, filter: o, search: r, limit: s, maxDropdownHeight: a, floatingHeight: i, withScrollArea: l = !0, filterOptions: u = !0, withCheckIcon: f = !1, withAlignedLabels: p = !1, value: d, checkIconPosition: m, nothingFoundMessage: g, unstyled: b, labelId: x, renderOption: w, scrollAreaProps: k, "aria-label": C }) {
  const j = kt();
  mf(e);
  const N = typeof r == "string" ? (o || hf)({
    options: e,
    search: u ? r : "",
    limit: s ?? 1 / 0
  }) : e, T = Dy(N), A = N.map((v, P) => /* @__PURE__ */ c.jsx(gf, {
    data: v,
    withCheckIcon: f,
    withAlignedLabels: p,
    value: d,
    checkIconPosition: m,
    unstyled: b,
    renderOption: w
  }, lr(v) ? `group-${typeof v.group == "string" ? v.group : P}` : `${v.value}`));
  return /* @__PURE__ */ c.jsx(ke.Dropdown, {
    hidden: t || n && T,
    "data-composed": !0,
    children: /* @__PURE__ */ c.jsxs(ke.Options, {
      labelledBy: x,
      "aria-label": C,
      children: [l ? /* @__PURE__ */ c.jsx(Dn.Autosize, {
        mah: (i ?? j.floatingHeight) === "viewport" ? "var(--combobox-floating-options-max-height)" : a ?? 220,
        type: "scroll",
        scrollbarSize: "var(--combobox-padding)",
        offsetScrollbars: "y",
        ...k,
        children: A
      }) : A, T && g && /* @__PURE__ */ c.jsx(ke.Empty, { children: g })]
    })
  });
}
function $y(e) {
  const t = e.currentTarget;
  return qt(t).activeElement !== t;
}
var vf = {
  root: "m_de3d2490",
  colorOverlay: "m_862f3d1b",
  shadowOverlay: "m_98ae7f22",
  alphaOverlay: "m_95709ac0",
  childrenOverlay: "m_93e74e3"
};
const Cl = { withShadow: !0 }, yf = ze((e, { radius: t, size: n }) => ({ root: {
  "--cs-radius": t === void 0 ? void 0 : Ct(t),
  "--cs-size": Ie(n)
} })), _o = Ru((e) => {
  const t = Q("ColorSwatch", Cl, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, color: l, radius: u, withShadow: f, children: p, attributes: d, ...m } = Q("ColorSwatch", Cl, t), g = De({
    name: "ColorSwatch",
    props: t,
    classes: vf,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: d,
    vars: i,
    varsResolver: yf
  });
  return /* @__PURE__ */ c.jsxs(ee, {
    ...g("root", { focusable: !0 }),
    ...m,
    children: [
      /* @__PURE__ */ c.jsx("span", { ...g("alphaOverlay") }),
      f && /* @__PURE__ */ c.jsx("span", { ...g("shadowOverlay") }),
      /* @__PURE__ */ c.jsx("span", { ...g("colorOverlay", { style: { backgroundColor: l } }) }),
      /* @__PURE__ */ c.jsx("span", {
        ...g("childrenOverlay"),
        children: p
      })
    ]
  });
});
_o.classes = vf;
_o.varsResolver = yf;
_o.displayName = "@mantine/core/ColorSwatch";
function Rt(e, t = 0, n = 10 ** t) {
  return Math.round(n * e) / n;
}
function zy({ h: e, s: t, l: n, a: o }) {
  const r = t * ((n < 50 ? n : 100 - n) / 100);
  return {
    h: e,
    s: r > 0 ? 2 * r / (n + r) * 100 : 0,
    v: n + r,
    a: o
  };
}
const _y = {
  grad: 360 / 400,
  turn: 360,
  rad: 360 / (Math.PI * 2)
};
function Fy(e, t = "deg") {
  return Number(e) * (_y[t] || 1);
}
const By = /hsla?\(?\s*(-?\d*\.?\d+)(deg|rad|grad|turn)?[,\s]+(-?\d*\.?\d+)%?[,\s]+(-?\d*\.?\d+)%?,?\s*[/\s]*(-?\d*\.?\d+)?(%)?\s*\)?/i;
function jl(e) {
  const t = By.exec(e);
  return t ? zy({
    h: Fy(t[1], t[2]),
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
function Ya({ r: e, g: t, b: n, a: o }) {
  const r = Math.max(e, t, n), s = r - Math.min(e, t, n), a = s ? r === e ? (t - n) / s : r === t ? 2 + (n - e) / s : 4 + (e - t) / s : 0;
  return {
    h: Rt(60 * (a < 0 ? a + 6 : a), 3),
    s: Rt(r ? s / r * 100 : 0, 3),
    v: Rt(r / 255 * 100, 3),
    a: o
  };
}
function Ga(e) {
  const t = e[0] === "#" ? e.slice(1) : e;
  return t.length === 3 ? Ya({
    r: parseInt(t[0] + t[0], 16),
    g: parseInt(t[1] + t[1], 16),
    b: parseInt(t[2] + t[2], 16),
    a: 1
  }) : Ya({
    r: parseInt(t.slice(0, 2), 16),
    g: parseInt(t.slice(2, 4), 16),
    b: parseInt(t.slice(4, 6), 16),
    a: 1
  });
}
function Vy(e) {
  const t = e[0] === "#" ? e.slice(1) : e, n = (s) => Rt(parseInt(s, 16) / 255, 3);
  if (t.length === 4) {
    const s = t.slice(0, 3), a = n(t[3] + t[3]);
    return {
      ...Ga(s),
      a
    };
  }
  const o = t.slice(0, 6), r = n(t.slice(6, 8));
  return {
    ...Ga(o),
    a: r
  };
}
const Hy = /rgba?\(?\s*(-?\d*\.?\d+)(%)?[,\s]+(-?\d*\.?\d+)(%)?[,\s]+(-?\d*\.?\d+)(%)?,?\s*[/\s]*(-?\d*\.?\d+)?(%)?\s*\)?/i;
function kl(e) {
  const t = Hy.exec(e);
  return t ? Ya({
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
}, Uy = {
  hex: Ga,
  hexa: Vy,
  rgb: kl,
  rgba: kl,
  hsl: jl,
  hsla: jl
};
function Go(e) {
  for (const [, t] of Object.entries(bf)) if (t.test(e)) return !0;
  return !1;
}
function zn(e) {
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
  for (const [n, o] of Object.entries(bf)) if (o.test(t)) return Uy[n](t);
  return {
    h: 0,
    s: 0,
    v: 0,
    a: 1
  };
}
const zs = h.createContext(null);
function ac({ position: e, ...t }) {
  return /* @__PURE__ */ c.jsx(ee, {
    __vars: {
      "--thumb-y-offset": `${e.y * 100}%`,
      "--thumb-x-offset": `${e.x * 100}%`
    },
    ...t
  });
}
ac.displayName = "@mantine/core/ColorPickerThumb";
var _s = {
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
const Fo = ie((e) => {
  const t = Q("ColorSlider", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, onChange: l, onChangeEnd: u, maxValue: f, round: p, size: d = "md", focusable: m = !0, value: g, overlays: b, thumbColor: x = "transparent", onScrubStart: w, onScrubEnd: k, __staticSelector: C = "ColorPicker", attributes: j, ref: N, ...T } = t, A = De({
    name: C,
    classes: _s,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: j,
    rootSelector: "slider"
  }), v = h.use(zs)?.getStyles || A, P = Sr(), [L, $] = h.useState({
    y: 0,
    x: g / f
  }), z = h.useRef(L), _ = (M) => p ? Math.round(M * f) : M * f, { ref: B } = Vu(({ x: M, y: F }) => {
    z.current = {
      x: M,
      y: F
    }, l?.(_(M));
  }, {
    onScrubEnd: () => {
      const { x: M } = z.current;
      u?.(_(M)), k?.();
    },
    onScrubStart: w
  });
  Rn(() => {
    $({
      y: 0,
      x: g / f
    });
  }, [g]);
  const V = (M, F) => {
    M.preventDefault();
    const I = Bu(F);
    l?.(_(I.x)), u?.(_(I.x));
  }, E = (M) => {
    switch (M.key) {
      case "ArrowRight":
        V(M, {
          x: L.x + 0.05,
          y: L.y
        });
        break;
      case "ArrowLeft":
        V(M, {
          x: L.x - 0.05,
          y: L.y
        });
    }
  }, D = b.map((M, F) => /* @__PURE__ */ h.createElement("div", {
    ...v("sliderOverlay"),
    style: M,
    key: F
  }));
  return /* @__PURE__ */ c.jsxs(ee, {
    ...T,
    ref: We(B, N),
    ...v("slider"),
    size: d,
    role: "slider",
    "aria-valuenow": g,
    "aria-valuemax": f,
    "aria-valuemin": 0,
    tabIndex: m ? 0 : -1,
    onKeyDown: E,
    "data-focus-ring": P.focusRing,
    __vars: { "--cp-thumb-size": `var(--cp-thumb-size-${d})` },
    children: [D, /* @__PURE__ */ c.jsx(ac, {
      position: L,
      ...v("thumb", { style: {
        top: Ie(1),
        background: x
      } })
    })]
  });
});
Fo.displayName = "@mantine/core/ColorSlider";
Fo.classes = _s;
const Wy = { __staticSelector: "AlphaSlider" }, ic = ie((e) => {
  const { value: t, onChange: n, onChangeEnd: o, color: r, ...s } = Q("AlphaSlider", Wy, e);
  return /* @__PURE__ */ c.jsx(Fo, {
    ...s,
    value: t,
    onChange: (a) => n?.(Rt(a, 2)),
    onChangeEnd: (a) => o?.(Rt(a, 2)),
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
ic.displayName = "@mantine/core/AlphaSlider";
ic.classes = Fo.classes;
function wf({ h: e, s: t, v: n, a: o }) {
  const r = e / 360 * 6, s = t / 100, a = n / 100, i = Math.floor(r), l = a * (1 - s), u = a * (1 - (r - i) * s), f = a * (1 - (1 - r + i) * s), p = i % 6;
  return {
    r: Rt([
      a,
      u,
      l,
      l,
      f,
      a
    ][p] * 255),
    g: Rt([
      f,
      a,
      a,
      u,
      l,
      l
    ][p] * 255),
    b: Rt([
      l,
      l,
      f,
      a,
      a,
      u
    ][p] * 255),
    a: Rt(o, 2)
  };
}
function El(e, t) {
  const { r: n, g: o, b: r, a: s } = wf(e);
  return t ? `rgba(${n}, ${o}, ${r}, ${Rt(s, 2)})` : `rgb(${n}, ${o}, ${r})`;
}
function Rl({ h: e, s: t, v: n, a: o }, r) {
  const s = (200 - t) * n / 100, a = {
    h: Math.round(e),
    s: Math.round(s > 0 && s < 200 ? t * n / 100 / (s <= 100 ? s : 200 - s) * 100 : 0),
    l: Math.round(s / 2)
  };
  return r ? `hsla(${a.h}, ${a.s}%, ${a.l}%, ${Rt(o, 2)})` : `hsl(${a.h}, ${a.s}%, ${a.l}%)`;
}
function Zr(e) {
  const t = e.toString(16);
  return t.length < 2 ? `0${t}` : t;
}
function xf(e) {
  const { r: t, g: n, b: o } = wf(e);
  return `#${Zr(t)}${Zr(n)}${Zr(o)}`;
}
function qy(e) {
  const t = Math.round(e.a * 255);
  return `${xf(e)}${Zr(t)}`;
}
const xa = {
  hex: xf,
  hexa: (e) => qy(e),
  rgb: (e) => El(e, !1),
  rgba: (e) => El(e, !0),
  hsl: (e) => Rl(e, !1),
  hsla: (e) => Rl(e, !0)
};
function $t(e, t) {
  return t ? e in xa ? xa[e](t) : xa.hex(t) : "#000000";
}
const Ky = { __staticSelector: "HueSlider" }, cc = ie((e) => {
  const { value: t, onChange: n, onChangeEnd: o, color: r, ...s } = Q("HueSlider", Ky, e);
  return /* @__PURE__ */ c.jsx(Fo, {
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
cc.displayName = "@mantine/core/HueSlider";
cc.classes = Fo.classes;
function Sf({ className: e, onChange: t, onChangeEnd: n, value: o, saturationLabel: r, focusable: s = !0, size: a, color: i, onScrubStart: l, onScrubEnd: u, ...f }) {
  const { getStyles: p } = h.use(zs), [d, m] = h.useState({
    x: o.s / 100,
    y: 1 - o.v / 100
  }), g = h.useRef(d), { ref: b } = Vu(({ x: k, y: C }) => {
    g.current = {
      x: k,
      y: C
    }, t({
      s: Math.round(k * 100),
      v: Math.round((1 - C) * 100)
    });
  }, {
    onScrubEnd: () => {
      const { x: k, y: C } = g.current;
      n({
        s: Math.round(k * 100),
        v: Math.round((1 - C) * 100)
      }), u?.();
    },
    onScrubStart: l
  });
  h.useEffect(() => {
    m({
      x: o.s / 100,
      y: 1 - o.v / 100
    });
  }, [o.s, o.v]);
  const x = (k, C) => {
    k.preventDefault();
    const j = Bu(C);
    t({
      s: Math.round(j.x * 100),
      v: Math.round((1 - j.y) * 100)
    }), n({
      s: Math.round(j.x * 100),
      v: Math.round((1 - j.y) * 100)
    });
  }, w = (k) => {
    switch (k.key) {
      case "ArrowUp":
        x(k, {
          y: d.y - 0.05,
          x: d.x
        });
        break;
      case "ArrowDown":
        x(k, {
          y: d.y + 0.05,
          x: d.x
        });
        break;
      case "ArrowRight":
        x(k, {
          x: d.x + 0.05,
          y: d.y
        });
        break;
      case "ArrowLeft":
        x(k, {
          x: d.x - 0.05,
          y: d.y
        });
    }
  };
  return /* @__PURE__ */ c.jsxs(ee, {
    ...p("saturation"),
    ref: b,
    ...f,
    role: "slider",
    "aria-label": r,
    "aria-valuenow": d.x,
    "aria-valuetext": $t("rgba", o),
    tabIndex: s ? 0 : -1,
    onKeyDown: w,
    children: [
      /* @__PURE__ */ c.jsx("div", { ...p("saturationOverlay", { style: { backgroundColor: `hsl(${o.h}, 100%, 50%)` } }) }),
      /* @__PURE__ */ c.jsx("div", { ...p("saturationOverlay", { style: { backgroundImage: "linear-gradient(90deg, #fff, transparent)" } }) }),
      /* @__PURE__ */ c.jsx("div", { ...p("saturationOverlay", { style: { backgroundImage: "linear-gradient(0deg, #000, transparent)" } }) }),
      /* @__PURE__ */ c.jsx(ac, {
        position: d,
        ...p("thumb", { style: { backgroundColor: i } })
      })
    ]
  });
}
Sf.displayName = "@mantine/core/Saturation";
function Cf({ className: e, datatype: t, setValue: n, onChangeEnd: o, size: r, focusable: s, data: a, swatchesPerRow: i, value: l, ...u }) {
  const f = h.use(zs), p = a.map((d, m) => /* @__PURE__ */ h.createElement(_o, {
    ...f.getStyles("swatch"),
    unstyled: f.unstyled,
    component: "button",
    type: "button",
    color: d,
    key: m,
    radius: "sm",
    onClick: () => {
      n(d), o?.(d);
    },
    "aria-label": d,
    tabIndex: s ? 0 : -1,
    "data-swatch": !0
  }, l === d && /* @__PURE__ */ c.jsx(rc, {
    size: "35%",
    color: $h(d) < 0.5 ? "white" : "black"
  })));
  return /* @__PURE__ */ c.jsx(ee, {
    ...f.getStyles("swatches"),
    ...u,
    children: p
  });
}
Cf.displayName = "@mantine/core/Swatches";
const Xy = {
  swatchesPerRow: 7,
  withPicker: !0,
  focusable: !0,
  size: "md",
  __staticSelector: "ColorPicker"
}, jf = ze((e, { size: t, swatchesPerRow: n }) => ({ wrapper: {
  "--cp-preview-size": Fe(t, "cp-preview-size"),
  "--cp-width": Fe(t, "cp-width"),
  "--cp-body-spacing": sr(t),
  "--cp-swatch-size": `${100 / n}%`,
  "--cp-thumb-size": Fe(t, "cp-thumb-size"),
  "--cp-saturation-height": Fe(t, "cp-saturation-height")
} })), Fs = ie((e) => {
  const t = Q("ColorPicker", Xy, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, format: l = "hex", value: u, defaultValue: f, onChange: p, onChangeEnd: d, withPicker: m, size: g, saturationLabel: b, hueLabel: x, alphaLabel: w, focusable: k, swatches: C, swatchesPerRow: j, fullWidth: N, onColorSwatchClick: T, __staticSelector: A, mod: v, attributes: P, name: L, hiddenInputProps: $, ...z } = t, _ = De({
    name: A,
    props: t,
    classes: _s,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: P,
    rootSelector: "wrapper",
    vars: i,
    varsResolver: jf
  }), B = h.useRef(l || "hex"), V = h.useRef(""), E = h.useRef(-1), D = h.useRef(!1), M = l === "hexa" || l === "rgba" || l === "hsla", [F, I, O] = et({
    value: u,
    defaultValue: f,
    finalValue: "#FFFFFF",
    onChange: p
  }), [U, W] = h.useState(zn(F)), J = () => {
    window.clearTimeout(E.current), D.current = !0;
  }, fe = () => {
    window.clearTimeout(E.current), E.current = window.setTimeout(() => {
      D.current = !1;
    }, 200);
  }, oe = (ne) => {
    W((de) => {
      const X = {
        ...de,
        ...ne
      };
      return V.current = $t(B.current, X), X;
    }), I(V.current);
  };
  return Rn(() => {
    typeof u == "string" && Go(u) && !D.current && W(zn(u));
  }, [u]), Rn(() => {
    B.current = l || "hex", I($t(B.current, U));
  }, [l]), /* @__PURE__ */ c.jsx(zs, {
    value: {
      getStyles: _,
      unstyled: a
    },
    children: /* @__PURE__ */ c.jsxs(ee, {
      ..._("wrapper"),
      size: g,
      mod: [{ "full-width": N }, v],
      ...z,
      children: [
        L && /* @__PURE__ */ c.jsx("input", {
          type: "hidden",
          name: L,
          value: F,
          ...$
        }),
        m && /* @__PURE__ */ c.jsxs(c.Fragment, { children: [/* @__PURE__ */ c.jsx(Sf, {
          value: U,
          onChange: oe,
          onChangeEnd: ({ s: ne, v: de }) => d?.($t(B.current, {
            ...U,
            s: ne,
            v: de
          })),
          color: F,
          size: g,
          focusable: k,
          saturationLabel: b,
          onScrubStart: J,
          onScrubEnd: fe
        }), /* @__PURE__ */ c.jsxs("div", {
          ..._("body"),
          children: [/* @__PURE__ */ c.jsxs("div", {
            ..._("sliders"),
            children: [/* @__PURE__ */ c.jsx(cc, {
              value: U.h,
              onChange: (ne) => oe({ h: ne }),
              onChangeEnd: (ne) => d?.($t(B.current, {
                ...U,
                h: ne
              })),
              size: g,
              focusable: k,
              "aria-label": x,
              onScrubStart: J,
              onScrubEnd: fe
            }), M && /* @__PURE__ */ c.jsx(ic, {
              value: U.a,
              onChange: (ne) => oe({ a: ne }),
              onChangeEnd: (ne) => {
                d?.($t(B.current, {
                  ...U,
                  a: ne
                }));
              },
              size: g,
              color: $t("hex", U),
              focusable: k,
              "aria-label": w,
              onScrubStart: J,
              onScrubEnd: fe
            })]
          }), M && /* @__PURE__ */ c.jsx(_o, {
            color: F,
            radius: "sm",
            size: "var(--cp-preview-size)",
            ..._("preview")
          })]
        })] }),
        Array.isArray(C) && /* @__PURE__ */ c.jsx(Cf, {
          data: C,
          swatchesPerRow: j,
          focusable: k,
          setValue: I,
          value: F,
          onChangeEnd: (ne) => {
            const de = $t(l, zn(ne));
            T?.(de), d?.(de), O || W(zn(ne));
          }
        })
      ]
    })
  });
});
Fs.classes = _s;
Fs.varsResolver = jf;
Fs.displayName = "@mantine/core/ColorPicker";
function Yy({ style: e, ...t }) {
  return /* @__PURE__ */ c.jsxs("svg", {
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
      /* @__PURE__ */ c.jsx("path", {
        stroke: "none",
        d: "M0 0h24v24H0z",
        fill: "none"
      }),
      /* @__PURE__ */ c.jsx("path", { d: "M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" }),
      /* @__PURE__ */ c.jsx("path", { d: "M12 3l0 4" }),
      /* @__PURE__ */ c.jsx("path", { d: "M12 21l0 -3" }),
      /* @__PURE__ */ c.jsx("path", { d: "M3 12l4 0" }),
      /* @__PURE__ */ c.jsx("path", { d: "M21 12l-3 0" }),
      /* @__PURE__ */ c.jsx("path", { d: "M12 12l0 .01" })
    ]
  });
}
var Nl = {
  eyeDropperIcon: "m_b077c2bc",
  eyeDropperButton: "m_66a028b5",
  colorPreview: "m_c5ccdcab",
  dropdown: "m_5ece2cd7"
};
const Tl = {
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
}, kf = ze((e, { size: t }) => ({
  eyeDropperIcon: { "--ci-eye-dropper-icon-size": Fe(t, "ci-eye-dropper-icon-size") },
  eyeDropperButton: { "--ci-button-size": Fe(t, "ci-button-size") },
  colorPreview: { "--ci-preview-size": Fe(t, "ci-preview-size") }
})), Nr = ie((e) => {
  const t = Q([
    "Input",
    "InputWrapper",
    "ColorInput"
  ], Tl, e), { classNames: n, styles: o, unstyled: r, disallowInput: s, fixOnBlur: a, popoverProps: i, withPreview: l, withEyeDropper: u, eyeDropperIcon: f, closeOnColorSwatchClick: p, eyeDropperButtonProps: d, value: m, defaultValue: g, onChange: b, onChangeEnd: x, onClick: w, onFocus: k, onBlur: C, inputProps: j, format: N = "hex", wrapperProps: T, readOnly: A, withPicker: v, swatches: P, disabled: L, leftSection: $, rightSection: z, swatchesPerRow: _, fullWidth: B, ...V } = Yh("ColorInput", Tl, e), E = De({
    name: "ColorInput",
    props: t,
    classes: Nl,
    classNames: n,
    styles: o,
    unstyled: r,
    rootSelector: "wrapper",
    vars: t.vars,
    varsResolver: kf
  }), { resolvedClassNames: D, resolvedStyles: M } = Cr({
    classNames: n,
    styles: o,
    props: t
  }), [F, I] = h.useState(!1), [O, U] = h.useState(""), [W, J] = et({
    value: m,
    defaultValue: g,
    finalValue: "",
    onChange: b
  }), { supported: fe, open: oe } = mm(), ne = /* @__PURE__ */ c.jsx(tr, {
    ...d,
    ...E("eyeDropperButton", {
      className: d?.className,
      style: d?.style
    }),
    variant: "subtle",
    color: "gray",
    unstyled: r,
    onClick: () => oe().then((ce) => {
      if (ce?.sRGBHex) {
        const xe = $t(N, zn(ce.sRGBHex));
        J(xe), x?.(xe);
      }
    }).catch(() => {
    }),
    children: f || /* @__PURE__ */ c.jsx(Yy, { ...E("eyeDropperIcon") })
  }), de = (ce) => {
    k?.(ce), I(!0);
  }, X = (ce) => {
    a && J(O), C?.(ce), I(!1);
  }, K = (ce) => {
    w?.(ce), I(!0);
  };
  return h.useEffect(() => {
    (Go(W) || W.trim() === "") && U(W);
  }, [W]), Rn(() => {
    Go(W) && J($t(N, zn(W)));
  }, [N]), /* @__PURE__ */ c.jsx(Pt.Wrapper, {
    ...T,
    classNames: D,
    styles: M,
    __staticSelector: "ColorInput",
    children: /* @__PURE__ */ c.jsxs(qe, {
      __staticSelector: "ColorInput",
      position: "bottom-start",
      offset: 5,
      opened: F,
      width: B ? "target" : void 0,
      ...i,
      classNames: D,
      styles: M,
      unstyled: r,
      withRoles: !1,
      disabled: A || v === !1 && (!Array.isArray(P) || P.length === 0),
      children: [/* @__PURE__ */ c.jsx(qe.Target, { children: /* @__PURE__ */ c.jsx(Pt, {
        autoComplete: "off",
        ...V,
        ...j,
        classNames: D,
        styles: M,
        disabled: L,
        __staticSelector: "ColorInput",
        onFocus: de,
        onBlur: X,
        onClick: K,
        spellCheck: !1,
        value: W,
        onChange: (ce) => {
          const xe = ce.currentTarget.value;
          J(xe), Go(xe) && x?.($t(N, zn(xe)));
        },
        leftSection: $ || (l ? /* @__PURE__ */ c.jsx(_o, {
          color: Go(W) ? W : "#fff",
          size: "var(--ci-preview-size)",
          ...E("colorPreview")
        }) : null),
        readOnly: s || A,
        pointer: s,
        unstyled: r,
        rightSection: z || (u && !L && !A && fe ? ne : null)
      }) }), /* @__PURE__ */ c.jsx(qe.Dropdown, {
        onMouseDown: (ce) => ce.preventDefault(),
        className: Nl.dropdown,
        children: /* @__PURE__ */ c.jsx(Fs, {
          __staticSelector: "ColorInput",
          value: W,
          onChange: J,
          onChangeEnd: x,
          format: N,
          swatches: P,
          swatchesPerRow: _,
          withPicker: v,
          size: j.size,
          focusable: !1,
          unstyled: r,
          styles: M,
          classNames: D,
          onColorSwatchClick: () => p && I(!1),
          attributes: T.attributes,
          fullWidth: B
        })
      })]
    })
  });
});
Nr.classes = jt.classes;
Nr.varsResolver = kf;
Nr.displayName = "@mantine/core/ColorInput";
var Ef = {
  root: "m_3eebeb36",
  label: "m_9e365f20"
};
const Gy = { orientation: "horizontal" }, Rf = ze((e, { color: t, variant: n, size: o }) => ({ root: {
  "--divider-color": t ? it(t, e) : void 0,
  "--divider-border-style": n,
  "--divider-size": Fe(o, "divider-size")
} })), Bs = ie((e) => {
  const t = Q("Divider", Gy, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, color: l, orientation: u, label: f, labelPosition: p, mod: d, attributes: m, ...g } = t, b = De({
    name: "Divider",
    classes: Ef,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: m,
    vars: i,
    varsResolver: Rf
  });
  return /* @__PURE__ */ c.jsx(ee, {
    mod: [{
      orientation: u,
      withLabel: !!f
    }, d],
    role: "separator",
    ...b("root"),
    ...g,
    children: f && /* @__PURE__ */ c.jsx(ee, {
      component: "span",
      mod: { position: p },
      ...b("label"),
      children: f
    })
  });
});
Bs.classes = Ef;
Bs.varsResolver = Rf;
Bs.displayName = "@mantine/core/Divider";
const Nf = Mn((e) => {
  const { onChange: t, children: n, multiple: o, accept: r, name: s, form: a, resetRef: i, disabled: l, capture: u, inputProps: f, ref: p, ...d } = Q("FileButton", null, e), m = h.useRef(null), g = () => {
    !l && m.current?.click();
  }, b = (w) => {
    if (w.currentTarget.files === null) return t(o ? [] : null);
    t(o ? Array.from(w.currentTarget.files) : w.currentTarget.files[0] || null);
  };
  return Mu(i, () => {
    m.current && (m.current.value = "");
  }), /* @__PURE__ */ c.jsxs(c.Fragment, { children: [/* @__PURE__ */ c.jsx("input", {
    style: { display: "none" },
    type: "file",
    accept: r,
    multiple: o,
    onChange: b,
    ref: We(p, m),
    name: s,
    form: a,
    capture: u,
    ...f
  }), n({
    onClick: g,
    ...d
  })] });
});
Nf.displayName = "@mantine/core/FileButton";
const Jy = ({ value: e }) => /* @__PURE__ */ c.jsx("div", {
  style: {
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap"
  },
  children: Array.isArray(e) ? e.map((t) => t.name).join(", ") : e?.name
}), Zy = {
  valueComponent: Jy,
  size: "sm"
}, Vs = Mn((e) => {
  const t = Q([
    "Input",
    "InputWrapper",
    "FileInput"
  ], Zy, e), { unstyled: n, vars: o, onChange: r, value: s, defaultValue: a, multiple: i, accept: l, name: u, form: f, valueComponent: p, clearable: d, clearSectionMode: m, clearButtonProps: g, readOnly: b, capture: x, fileInputProps: w, rightSection: k, size: C, placeholder: j, component: N, resetRef: T, classNames: A, styles: v, attributes: P, ...L } = t, $ = h.useRef(null), { resolvedClassNames: z, resolvedStyles: _ } = Cr({
    classNames: A,
    styles: v,
    props: t
  }), [B, V] = et({
    value: s,
    defaultValue: a,
    onChange: r,
    finalValue: i ? [] : null
  }), E = Array.isArray(B) ? B.length !== 0 : B !== null, D = /* @__PURE__ */ c.jsx(Cs, {
    ...g,
    variant: "subtle",
    onClick: () => V(i ? [] : null),
    size: C,
    unstyled: n
  }), M = d && E && !b;
  return h.useEffect(() => {
    (Array.isArray(B) && B.length === 0 || B === null) && $.current?.();
  }, [B]), /* @__PURE__ */ c.jsx(Nf, {
    onChange: V,
    multiple: i,
    accept: l,
    name: u,
    form: f,
    resetRef: We($, T),
    disabled: b,
    capture: x,
    inputProps: w,
    children: (F) => /* @__PURE__ */ c.jsx(jt, {
      component: N || "button",
      rightSection: k,
      __clearSection: D,
      __clearable: M,
      __clearSectionMode: m,
      ...F,
      ...L,
      __staticSelector: "FileInput",
      multiline: !0,
      type: "button",
      pointer: !0,
      __stylesApiProps: t,
      unstyled: n,
      size: C,
      classNames: A,
      styles: v,
      attributes: P,
      children: E ? /* @__PURE__ */ c.jsx(p, { value: B }) : /* @__PURE__ */ c.jsx(Pt.Placeholder, {
        __staticSelector: "FileInput",
        classNames: z,
        styles: _,
        attributes: P,
        children: j
      })
    })
  });
});
Vs.classes = jt.classes;
Vs.displayName = "@mantine/core/FileInput";
const Qy = [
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
], Pl = {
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
function Al(e) {
  Object.keys(Pl).forEach((t) => {
    e.style.setProperty(t, Pl[t], "important");
  });
}
function eb(e) {
  const t = window.getComputedStyle(e);
  if (t === null) return null;
  const n = {};
  for (const o of Qy) n[o] = t[o];
  return n.boxSizing === "" ? null : {
    sizingStyle: n,
    paddingSize: parseFloat(n.paddingBottom) + parseFloat(n.paddingTop),
    borderSize: parseFloat(n.borderBottomWidth) + parseFloat(n.borderTopWidth)
  };
}
let Ge = null;
function tb(e, t, n = 1, o = 1 / 0) {
  Ge || (Ge = document.createElement("textarea"), Ge.setAttribute("tabindex", "-1"), Ge.setAttribute("aria-hidden", "true"), Ge.setAttribute("aria-label", "autosize measurement"), Al(Ge)), Ge.parentNode === null && document.body.appendChild(Ge);
  const { paddingSize: r, borderSize: s, sizingStyle: a } = e, { boxSizing: i } = a;
  Object.keys(a).forEach((d) => {
    Ge.style[d] = a[d];
  }), Al(Ge), Ge.value = t;
  let l = i === "border-box" ? Ge.scrollHeight + s : Ge.scrollHeight - r;
  Ge.value = t, l = i === "border-box" ? Ge.scrollHeight + s : Ge.scrollHeight - r, Ge.value = "x";
  const u = Ge.scrollHeight - r;
  let f = u * n;
  i === "border-box" && (f = f + r + s), l = Math.max(f, l);
  let p = u * o;
  return i === "border-box" && (p = p + r + s), l = Math.min(p, l), [l, u];
}
function nb({ maxRows: e, minRows: t, onChange: n, ref: o, ...r }) {
  const s = r.value !== void 0, a = h.useRef(null), i = We(a, o), l = h.useRef(0), u = h.useRef(0), f = () => {
    const m = a.current;
    if (!m) return;
    const g = eb(m);
    if (!g) return;
    const [b] = tb(g, m.value || m.placeholder || "x", t, e);
    l.current !== b && (l.current = b, m.style.setProperty("height", `${b}px`, "important"));
  }, p = h.useEffectEvent(f), d = (m) => {
    s || f(), n?.(m);
  };
  return h.useLayoutEffect(f), h.useEffect(() => {
    const m = () => f();
    return window.addEventListener("resize", m), () => window.removeEventListener("resize", m);
  }, []), h.useEffect(() => {
    const m = a.current;
    if (!m || typeof ResizeObserver > "u") return;
    u.current = m.offsetWidth;
    let g = 0;
    const b = new ResizeObserver(() => {
      a.current && a.current.offsetWidth !== u.current && (u.current = a.current.offsetWidth, cancelAnimationFrame(g), g = requestAnimationFrame(p));
    });
    return b.observe(m), () => {
      cancelAnimationFrame(g), b.disconnect();
    };
  }, []), h.useEffect(() => {
    const m = () => f();
    return document.fonts.addEventListener("loadingdone", m), () => document.fonts.removeEventListener("loadingdone", m);
  }, []), h.useEffect(() => {
    const m = (g) => {
      if (a.current?.form === g.target && !s) {
        const b = a.current.value;
        requestAnimationFrame(() => {
          a.current && b !== a.current.value && f();
        });
      }
    };
    return document.body.addEventListener("reset", m), () => document.body.removeEventListener("reset", m);
  }, [s]), /* @__PURE__ */ c.jsx("textarea", {
    rows: t,
    ...r,
    onChange: d,
    ref: i
  });
}
const Gn = ie((e) => {
  const { autosize: t, maxRows: n, minRows: o, __staticSelector: r, resize: s, bottomSection: a, bottomSectionProps: i, ...l } = Q([
    "Input",
    "InputWrapper",
    "Textarea"
  ], null, e), u = t && Hu() !== "test", f = u ? {
    maxRows: n,
    minRows: o
  } : {};
  return /* @__PURE__ */ c.jsx(jt, {
    component: u ? nb : "textarea",
    ...l,
    __staticSelector: r || "Textarea",
    __bottomSection: a,
    __bottomSectionProps: i,
    multiline: !0,
    "data-no-overflow": t && n === void 0 || void 0,
    __vars: { "--input-resize": s },
    ...f
  });
});
Gn.classes = jt.classes;
Gn.displayName = "@mantine/core/Textarea";
function Tf({ size: e, style: t, ...n }) {
  return /* @__PURE__ */ c.jsx("svg", {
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
    children: /* @__PURE__ */ c.jsx("circle", {
      cx: "2.5",
      cy: "2.5",
      r: "2.5",
      fill: "currentColor"
    })
  });
}
const [ob, Bo] = en("Modal component was not found in tree");
var pn = {
  root: "m_9df02822",
  content: "m_54c44539",
  inner: "m_1f958f16",
  header: "m_d0e2b9cd"
};
const Hs = ie((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = Q("ModalBody", null, e), i = Bo();
  return /* @__PURE__ */ c.jsx(Dd, {
    ...i.getStyles("body", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
Hs.classes = pn;
Hs.displayName = "@mantine/core/ModalBody";
const Us = ie((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = Q("ModalCloseButton", null, e), i = Bo();
  return /* @__PURE__ */ c.jsx(Ld, {
    ...i.getStyles("close", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
Us.classes = pn;
Us.displayName = "@mantine/core/ModalCloseButton";
const Ws = ie((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: a, __hidden: i, ...l } = Q("ModalContent", null, e), u = Bo(), f = u.scrollAreaComponent || dy;
  return /* @__PURE__ */ c.jsx(Od, {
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
    ...l,
    children: /* @__PURE__ */ c.jsx(f, {
      style: { maxHeight: u.fullScreen ? "100dvh" : `calc(100dvh - (${Ie(u.yOffset)} * 2))` },
      children: a
    })
  });
});
Ws.classes = pn;
Ws.displayName = "@mantine/core/ModalContent";
const qs = ie((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = Q("ModalHeader", null, e), i = Bo();
  return /* @__PURE__ */ c.jsx($d, {
    ...i.getStyles("header", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
qs.classes = pn;
qs.displayName = "@mantine/core/ModalHeader";
const Ks = ie((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = Q("ModalOverlay", null, e), i = Bo();
  return /* @__PURE__ */ c.jsx(zd, {
    ...i.getStyles("overlay", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
Ks.classes = pn;
Ks.displayName = "@mantine/core/ModalOverlay";
const rb = {
  __staticSelector: "Modal",
  closeOnClickOutside: !0,
  withinPortal: !0,
  lockScroll: !0,
  trapFocus: !0,
  returnFocus: !0,
  closeOnEscape: !0,
  keepMounted: !1,
  zIndex: Lo("modal"),
  transitionProps: {
    duration: 200,
    transition: "fade-down"
  },
  yOffset: "5dvh"
}, Pf = ze((e, { radius: t, size: n, yOffset: o, xOffset: r }) => ({ root: {
  "--modal-radius": t === void 0 ? void 0 : Ct(t),
  "--modal-size": Fe(n, "modal-size"),
  "--modal-y-offset": Ie(o),
  "--modal-x-offset": Ie(r)
} })), Tr = ie((e) => {
  const t = Q("ModalRoot", rb, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, yOffset: l, scrollAreaComponent: u, radius: f, fullScreen: p, centered: d, xOffset: m, __staticSelector: g, attributes: b, ...x } = t, w = De({
    name: g,
    classes: pn,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: b,
    vars: i,
    varsResolver: Pf
  });
  return /* @__PURE__ */ c.jsx(ob, {
    value: {
      yOffset: l,
      scrollAreaComponent: u,
      getStyles: w,
      fullScreen: p
    },
    children: /* @__PURE__ */ c.jsx(Id, {
      ...w("root"),
      "data-full-screen": p || void 0,
      "data-centered": d || void 0,
      "data-offset-scrollbars": u === Dn.Autosize || void 0,
      unstyled: a,
      ...x
    })
  });
});
Tr.classes = pn;
Tr.varsResolver = Pf;
Tr.displayName = "@mantine/core/ModalRoot";
const Af = h.createContext(null);
function Mf({ children: e }) {
  const [t, n] = h.useState([]), [o, r] = h.useState(Lo("modal")), [s] = h.useState(() => /* @__PURE__ */ new WeakSet());
  return /* @__PURE__ */ c.jsx(Af, {
    value: {
      stack: t,
      addModal: (a, i) => {
        n((l) => [.../* @__PURE__ */ new Set([...l, a])]), r((l) => typeof i == "number" && typeof l == "number" ? Math.max(l, i) : l);
      },
      removeModal: (a) => n((i) => i.filter((l) => l !== a)),
      getZIndex: (a) => `calc(${o} + ${t.indexOf(a)} + 1)`,
      currentId: t[t.length - 1],
      maxZIndex: o,
      handledEscapeEvents: s
    },
    children: e
  });
}
Mf.displayName = "@mantine/core/ModalStack";
const Xs = ie((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = Q("ModalTitle", null, e), i = Bo();
  return /* @__PURE__ */ c.jsx(_d, {
    ...i.getStyles("title", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
Xs.classes = pn;
Xs.displayName = "@mantine/core/ModalTitle";
const sb = {
  closeOnClickOutside: !0,
  withinPortal: !0,
  lockScroll: !0,
  trapFocus: !0,
  returnFocus: !0,
  closeOnEscape: !0,
  keepMounted: !1,
  zIndex: Lo("modal"),
  transitionProps: {
    duration: 200,
    transition: "fade-down"
  },
  withOverlay: !0,
  withCloseButton: !0
}, ct = ie((e) => {
  const { title: t, withOverlay: n, overlayProps: o, withCloseButton: r, closeButtonProps: s, children: a, radius: i, opened: l, stackId: u, zIndex: f, ...p } = Q("Modal", sb, e), d = h.use(Af), m = !!t || r, g = d && u ? {
    closeOnEscape: d.currentId === u,
    trapFocus: d.currentId === u,
    zIndex: d.getZIndex(u),
    __handledEscapeEvents: d.handledEscapeEvents
  } : {}, b = n === !1 ? !1 : u && d ? d.currentId === u : l;
  return h.useEffect(() => {
    d && u && (l ? d.addModal(u, f || Lo("modal")) : d.removeModal(u));
  }, [
    l,
    u,
    f
  ]), /* @__PURE__ */ c.jsxs(Tr, {
    radius: i,
    opened: l,
    zIndex: d && u ? d.getZIndex(u) : f,
    ...p,
    ...g,
    children: [n && /* @__PURE__ */ c.jsx(Ks, {
      visible: b,
      transitionProps: d && u ? { duration: 0 } : void 0,
      ...o
    }), /* @__PURE__ */ c.jsxs(Ws, {
      radius: i,
      __hidden: d && u && l ? u !== d.currentId : !1,
      children: [m && /* @__PURE__ */ c.jsxs(qs, { children: [t && /* @__PURE__ */ c.jsx(Xs, { children: t }), r && /* @__PURE__ */ c.jsx(Us, { ...s })] }), /* @__PURE__ */ c.jsx(Hs, { children: a })]
    })]
  });
});
ct.classes = pn;
ct.displayName = "@mantine/core/Modal";
ct.Root = Tr;
ct.Overlay = Ks;
ct.Content = Ws;
ct.Body = Hs;
ct.Header = qs;
ct.Title = Xs;
ct.CloseButton = Us;
ct.Stack = Mf;
function ab(e, t) {
  const n = t.trim().toLowerCase();
  if (n === "") return;
  const o = Object.values(e).filter((r) => !r.disabled && r.label.trim().toLowerCase() === n);
  return o.length === 1 ? o[0] : void 0;
}
function ib(e) {
  return "group" in e;
}
function lc({ data: e }) {
  if (ib(e)) {
    const r = e.items.map((s) => /* @__PURE__ */ c.jsx(lc, { data: s }, s.value));
    return /* @__PURE__ */ c.jsx("optgroup", {
      label: e.group,
      children: r
    });
  }
  const { value: t, label: n, ...o } = e;
  return /* @__PURE__ */ c.jsx("option", {
    value: e.value,
    ...o,
    children: e.label
  });
}
lc.displayName = "@mantine/core/NativeSelectOption";
const cb = {
  size: "sm",
  rightSectionPointerEvents: "none"
}, Jn = ie((e) => {
  const { data: t, children: n, size: o, error: r, rightSection: s, unstyled: a, ...i } = Q([
    "Input",
    "InputWrapper",
    "NativeSelect"
  ], cb, e), l = Xd(t).map((u, f) => /* @__PURE__ */ c.jsx(lc, { data: u }, f));
  return /* @__PURE__ */ c.jsx(jt, {
    component: "select",
    ...i,
    __staticSelector: "NativeSelect",
    size: o,
    pointer: !0,
    error: r,
    unstyled: a,
    rightSection: s || /* @__PURE__ */ c.jsx(Rr, {
      size: o,
      error: r,
      unstyled: a
    }),
    children: n || l
  });
});
Jn.classes = jt.classes;
Jn.displayName = "@mantine/core/NativeSelect";
function If(e, t) {
  var n = {};
  for (var o in e)
    Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++)
      t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
  return n;
}
var No;
(function(e) {
  e.event = "event", e.props = "prop";
})(No || (No = {}));
function wn() {
}
function lb(e) {
  var t, n = void 0;
  return function() {
    for (var o = [], r = arguments.length; r--; ) o[r] = arguments[r];
    return t && o.length === t.length && o.every(function(s, a) {
      return s === t[a];
    }) || (t = o, n = e.apply(void 0, o)), n;
  };
}
function ur(e) {
  return !!(e || "").match(/\d/);
}
function Sn(e) {
  return e == null;
}
function ub(e) {
  return typeof e == "number" && isNaN(e);
}
function Df(e) {
  return Sn(e) || ub(e) || typeof e == "number" && !isFinite(e);
}
function Lf(e) {
  return e.replace(/[-[\]/{}()*+?.\\^$|]/g, "\\$&");
}
function db(e) {
  switch (e) {
    case "lakh":
      return /(\d+?)(?=(\d\d)+(\d)(?!\d))(\.\d+)?/g;
    case "wan":
      return /(\d)(?=(\d{4})+(?!\d))/g;
    default:
      return /(\d)(?=(\d{3})+(?!\d))/g;
  }
}
function fb(e, t, n) {
  var o = db(n), r = e.search(/[1-9]/);
  return r = r === -1 ? e.length : r, e.substring(0, r) + e.substring(r, e.length).replace(o, "$1" + t);
}
function Ml(e) {
  var t = h.useRef(e);
  t.current = e;
  var n = h.useRef(function() {
    for (var o = [], r = arguments.length; r--; ) o[r] = arguments[r];
    return t.current.apply(t, o);
  });
  return n.current;
}
function uc(e, t) {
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
function pb(e) {
  if (!e)
    return e;
  var t = e[0] === "-";
  t && (e = e.substring(1, e.length));
  var n = e.split("."), o = n[0].replace(/^0+/, "") || "0", r = n[1] || "";
  return (t ? "-" : "") + o + (r ? "." + r : "");
}
function Of(e, t, n) {
  for (var o = "", r = n ? "0" : "", s = 0; s <= t - 1; s++)
    o += e[s] || r;
  return o;
}
function Il(e, t) {
  return Array(t + 1).join(e);
}
function $f(e) {
  var t = e + "", n = t[0] === "-" ? "-" : "";
  n && (t = t.substring(1));
  var o = t.split(/[eE]/g), r = o[0], s = o[1];
  if (s = Number(s), !s)
    return n + r;
  r = r.replace(".", "");
  var a = 1 + s, i = r.length;
  return a < 0 ? r = "0." + Il("0", Math.abs(a)) + r : a >= i ? r = r + Il("0", a - i) : r = (r.substring(0, a) || "0") + "." + r.substring(a), n + r;
}
function Dl(e, t, n) {
  if (["", "-"].indexOf(e) !== -1)
    return e;
  var o = (e.indexOf(".") !== -1 || n) && t, r = uc(e), s = r.beforeDecimal, a = r.afterDecimal, i = r.hasNegation, l = parseFloat("0." + (a || "0")), u = a.length <= t ? "0." + a : l.toFixed(t), f = u.split("."), p = s;
  s && Number(f[0]) && (p = s.split("").reverse().reduce(function(b, x, w) {
    return b.length > w ? (Number(b[0]) + Number(x)).toString() + b.substring(1, b.length) : x + b;
  }, f[0]));
  var d = Of(f[1] || "", t, n), m = i ? "-" : "", g = o ? "." : "";
  return "" + m + p + g + d;
}
function $n(e, t) {
  if (e.value = e.value, e !== null) {
    if (e.createTextRange) {
      var n = e.createTextRange();
      return n.move("character", t), n.select(), !0;
    }
    return e.selectionStart || e.selectionStart === 0 ? (e.focus(), e.setSelectionRange(t, t), !0) : (e.focus(), !1);
  }
}
var zf = lb(function(e, t) {
  for (var n = 0, o = 0, r = e.length, s = t.length; e[n] === t[n] && n < r; )
    n++;
  for (; e[r - 1 - o] === t[s - 1 - o] && s - o > n && r - o > n; )
    o++;
  return {
    from: { start: n, end: r - o },
    to: { start: n, end: s - o }
  };
}), hb = function(e, t) {
  var n = Math.min(e.selectionStart, t);
  return {
    from: { start: n, end: e.selectionEnd },
    to: { start: n, end: t }
  };
};
function mb(e, t, n) {
  return Math.min(Math.max(e, t), n);
}
function Sa(e) {
  return Math.max(e.selectionStart, e.selectionEnd);
}
function gb() {
  return typeof navigator < "u" && !(navigator.platform && /iPhone|iPod/.test(navigator.platform));
}
function vb(e) {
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
function yb(e) {
  var t = e.currentValue, n = e.formattedValue, o = e.currentValueIndex, r = e.formattedValueIndex;
  return t[o] === n[r];
}
function bb(e, t, n, o, r, s, a) {
  a === void 0 && (a = yb);
  var i = r.findIndex(function(j) {
    return j;
  }), l = e.slice(0, i);
  !t && !n.startsWith(l) && (t = l, n = l + n, o = o + l.length);
  for (var u = n.length, f = e.length, p = {}, d = new Array(u), m = 0; m < u; m++) {
    d[m] = -1;
    for (var g = 0, b = f; g < b; g++) {
      var x = a({
        currentValue: n,
        lastValue: t,
        formattedValue: e,
        currentValueIndex: m,
        formattedValueIndex: g
      });
      if (x && p[g] !== !0) {
        d[m] = g, p[g] = !0;
        break;
      }
    }
  }
  for (var w = o; w < u && (d[w] === -1 || !s(n[w])); )
    w++;
  var k = w === u || d[w] === -1 ? f : d[w];
  for (w = o - 1; w > 0 && d[w] === -1; )
    w--;
  var C = w === -1 || d[w] === -1 ? 0 : d[w] + 1;
  return C > k ? k : o - C < k - o ? C : k;
}
function Ll(e, t, n, o) {
  var r = e.length;
  if (t = mb(t, 0, r), o === "left") {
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
function wb(e) {
  for (var t = Array.from({ length: e.length + 1 }).map(function() {
    return !0;
  }), n = 0, o = t.length; n < o; n++)
    t[n] = !!(ur(e[n]) || ur(e[n - 1]));
  return t;
}
function _f(e, t, n, o, r, s) {
  s === void 0 && (s = wn);
  var a = Ml(function(g, b) {
    var x, w;
    return Df(g) ? (w = "", x = "") : typeof g == "number" || b ? (w = typeof g == "number" ? $f(g) : g, x = o(w)) : (w = r(g, void 0), x = o(w)), { formattedValue: x, numAsString: w };
  }), i = h.useState(function() {
    return a(Sn(e) ? t : e, n);
  }), l = i[0], u = i[1], f = Ml(function(g, b) {
    g.formattedValue !== l.formattedValue && u({
      formattedValue: g.formattedValue,
      numAsString: g.value
    }), s(g, b);
  }), p = e, d = n;
  Sn(e) && (p = l.numAsString, d = !0);
  var m = a(p, d);
  return h.useMemo(function() {
    u(m);
  }, [m.formattedValue]), h.useEffect(function() {
    if (!Sn(t) && Sn(e) && l.formattedValue !== "") {
      var g = parseFloat(l.numAsString);
      f({
        formattedValue: l.formattedValue,
        value: l.numAsString,
        floatValue: isNaN(g) ? void 0 : g
      }, { event: void 0, source: No.props });
    }
  }, []), [l, f];
}
function xb(e) {
  return e.replace(/[^0-9]/g, "");
}
function Sb(e) {
  return e;
}
function Cb(e) {
  var t = e.type;
  t === void 0 && (t = "text");
  var n = e.displayType;
  n === void 0 && (n = "input");
  var o = e.customInput, r = e.renderText, s = e.getInputRef, a = e.format;
  a === void 0 && (a = Sb);
  var i = e.removeFormatting;
  i === void 0 && (i = xb);
  var l = e.defaultValue, u = e.valueIsNumericString, f = e.onValueChange, p = e.isAllowed, d = e.onChange;
  d === void 0 && (d = wn);
  var m = e.onKeyDown;
  m === void 0 && (m = wn);
  var g = e.onMouseUp;
  g === void 0 && (g = wn);
  var b = e.onFocus;
  b === void 0 && (b = wn);
  var x = e.onBlur;
  x === void 0 && (x = wn);
  var w = e.value, k = e.getCaretBoundary;
  k === void 0 && (k = wb);
  var C = e.isValidInputCharacter;
  C === void 0 && (C = ur);
  var j = e.isCharacterSame, N = If(e, ["type", "displayType", "customInput", "renderText", "getInputRef", "format", "removeFormatting", "defaultValue", "valueIsNumericString", "onValueChange", "isAllowed", "onChange", "onKeyDown", "onMouseUp", "onFocus", "onBlur", "value", "getCaretBoundary", "isValidInputCharacter", "isCharacterSame"]), T = _f(w, l, !!u, a, i, f), A = T[0], v = A.formattedValue, P = A.numAsString, L = T[1], $ = h.useRef(), z = h.useRef({ formattedValue: v, numAsString: P }), _ = function(H, Y) {
    z.current = { formattedValue: H.formattedValue, numAsString: H.value }, L(H, Y);
  }, B = h.useState(!1), V = B[0], E = B[1], D = h.useRef(null), M = h.useRef({
    setCaretTimeout: null,
    focusTimeout: null
  });
  h.useEffect(function() {
    return E(!0), function() {
      clearTimeout(M.current.setCaretTimeout), clearTimeout(M.current.focusTimeout);
    };
  }, []);
  var F = a, I = function(H, Y) {
    var ue = parseFloat(Y);
    return {
      formattedValue: H,
      value: Y,
      floatValue: isNaN(ue) ? void 0 : ue
    };
  }, O = function(H, Y, ue) {
    H.selectionStart === 0 && H.selectionEnd === H.value.length || ($n(H, Y), M.current.setCaretTimeout = setTimeout(function() {
      H.value === ue && H.selectionStart !== Y && $n(H, Y);
    }, 0));
  }, U = function(H, Y, ue) {
    return Ll(H, Y, k(H), ue);
  }, W = function(H, Y, ue) {
    var Re = k(Y), Le = bb(Y, v, H, ue, Re, C, j);
    return Le = Ll(Y, Le, Re), Le;
  }, J = function(H) {
    var Y = H.formattedValue;
    Y === void 0 && (Y = "");
    var ue = H.input, Re = H.source, Le = H.event, ye = H.numAsString, be;
    if (ue) {
      var Ce = H.inputValue || ue.value, Oe = Sa(ue);
      ue.value = Y, be = W(Ce, Y, Oe), be !== void 0 && O(ue, be, Y);
    }
    Y !== v && _(I(Y, ye), { event: Le, source: Re });
  };
  h.useEffect(function() {
    var H = z.current, Y = H.formattedValue, ue = H.numAsString;
    (v !== Y || P !== ue) && _(I(v, P), {
      event: void 0,
      source: No.props
    });
  }, [v, P]);
  var fe = D.current ? Sa(D.current) : void 0, oe = typeof window < "u" ? h.useLayoutEffect : h.useEffect;
  oe(function() {
    var H = D.current;
    if (v !== z.current.formattedValue && H) {
      var Y = W(z.current.formattedValue, v, fe);
      H.value = v, O(H, Y, v);
    }
  }, [v]);
  var ne = function(H, Y, ue) {
    var Re = Y.target, Le = $.current ? hb($.current, Re.selectionEnd) : zf(v, H), ye = Object.assign(Object.assign({}, Le), { lastValue: v }), be = i(H, ye), Ce = F(be);
    if (be = i(Ce, void 0), p && !p(I(Ce, be))) {
      var Oe = Y.target, pe = Sa(Oe), yt = W(H, v, pe);
      return Oe.value = v, O(Oe, yt, v), !1;
    }
    return J({
      formattedValue: Ce,
      numAsString: be,
      inputValue: H,
      event: Y,
      source: ue,
      input: Y.target
    }), !0;
  }, de = function(H, Y) {
    Y === void 0 && (Y = 0);
    var ue = H.selectionStart, Re = H.selectionEnd;
    $.current = { selectionStart: ue, selectionEnd: Re + Y };
  }, X = function(H) {
    var Y = H.target, ue = Y.value, Re = ne(ue, H, No.event);
    Re && d(H), $.current = void 0;
  }, K = function(H) {
    var Y = H.target, ue = H.key, Re = Y.selectionStart, Le = Y.selectionEnd, ye = Y.value;
    ye === void 0 && (ye = "");
    var be;
    ue === "ArrowLeft" || ue === "Backspace" ? be = Math.max(Re - 1, 0) : ue === "ArrowRight" ? be = Math.min(Re + 1, ye.length) : ue === "Delete" && (be = Re);
    var Ce = 0;
    ue === "Delete" && Re === Le && (Ce = 1);
    var Oe = ue === "ArrowLeft" || ue === "ArrowRight";
    if (be === void 0 || Re !== Le && !Oe) {
      m(H), de(Y, Ce);
      return;
    }
    var pe = be;
    if (Oe) {
      var yt = ue === "ArrowLeft" ? "left" : "right";
      pe = U(ye, be, yt), pe !== be && H.preventDefault();
    } else ue === "Delete" && !C(ye[be]) ? pe = U(ye, be, "right") : ue === "Backspace" && !C(ye[be]) && (pe = U(ye, be, "left"));
    pe !== be && O(Y, pe, ye), m(H), de(Y, Ce);
  }, ce = function(H) {
    var Y = H.target, ue = function() {
      var Re = Y.selectionStart, Le = Y.selectionEnd, ye = Y.value;
      if (ye === void 0 && (ye = ""), Re === Le) {
        var be = U(ye, Re);
        be !== Re && O(Y, be, ye);
      }
    };
    ue(), requestAnimationFrame(function() {
      ue();
    }), g(H), de(Y);
  }, xe = function(H) {
    H.persist && H.persist();
    var Y = H.target, ue = H.currentTarget;
    D.current = Y, M.current.focusTimeout = setTimeout(function() {
      var Re = Y.selectionStart, Le = Y.selectionEnd, ye = Y.value;
      ye === void 0 && (ye = "");
      var be = U(ye, Re);
      be !== Re && !(Re === 0 && Le === ye.length) && O(Y, be, ye), b(Object.assign(Object.assign({}, H), { currentTarget: ue }));
    }, 0);
  }, he = function(H) {
    D.current = null, clearTimeout(M.current.focusTimeout), clearTimeout(M.current.setCaretTimeout), x(H);
  }, Ee = V && gb() ? "numeric" : void 0, re = Object.assign({ inputMode: Ee }, N, {
    type: t,
    value: v,
    onChange: X,
    onKeyDown: K,
    onMouseUp: ce,
    onFocus: xe,
    onBlur: he
  });
  if (n === "text")
    return r ? bn.createElement(bn.Fragment, null, r(v, N) || null) : bn.createElement("span", Object.assign({}, N, { ref: s }), v);
  if (o) {
    var q = o;
    return bn.createElement(q, Object.assign({}, re, { ref: s }));
  }
  return bn.createElement("input", Object.assign({}, re, { ref: s }));
}
function Ol(e, t) {
  var n = t.decimalScale, o = t.fixedDecimalScale, r = t.prefix;
  r === void 0 && (r = "");
  var s = t.suffix;
  s === void 0 && (s = "");
  var a = t.allowNegative, i = t.thousandsGroupStyle;
  if (i === void 0 && (i = "thousand"), e === "" || e === "-")
    return e;
  var l = Ys(t), u = l.thousandSeparator, f = l.decimalSeparator, p = n !== 0 && e.indexOf(".") !== -1 || n && o, d = uc(e, a), m = d.beforeDecimal, g = d.afterDecimal, b = d.addNegation;
  return n !== void 0 && (g = Of(g, n, !!o)), u && (m = fb(m, u, i)), r && (m = r + m), s && (g = g + s), b && (m = "-" + m), e = m + (p && f || "") + g, e;
}
function Ys(e) {
  var t = e.decimalSeparator;
  t === void 0 && (t = ".");
  var n = e.thousandSeparator, o = e.allowedDecimalSeparators;
  return n === !0 && (n = ","), o || (o = [t, "."]), {
    decimalSeparator: t,
    thousandSeparator: n,
    allowedDecimalSeparators: o
  };
}
function jb(e, t) {
  e === void 0 && (e = "");
  var n = new RegExp("(-)"), o = new RegExp("(-)(.)*(-)"), r = n.test(e), s = o.test(e);
  return e = e.replace(/-/g, ""), r && !s && t && (e = "-" + e), e;
}
function kb(e, t) {
  return new RegExp("(^-)|[0-9]|" + Lf(e), "g");
}
function Eb(e, t, n) {
  return e === "" ? !0 : !t?.match(/\d/) && !n?.match(/\d/) && typeof e == "string" && !isNaN(Number(e));
}
function Rb(e, t, n) {
  var o;
  t === void 0 && (t = vb(e));
  var r = n.allowNegative, s = n.prefix;
  s === void 0 && (s = "");
  var a = n.suffix;
  a === void 0 && (a = "");
  var i = n.decimalScale, l = t.from, u = t.to, f = u.start, p = u.end, d = Ys(n), m = d.allowedDecimalSeparators, g = d.decimalSeparator, b = e[p] === g;
  if (ur(e) && (e === s || e === a) && t.lastValue === "")
    return e;
  if (p - f === 1 && m.indexOf(e[f]) !== -1) {
    var x = i === 0 ? "" : g;
    e = e.substring(0, f) + x + e.substring(f + 1, e.length);
  }
  var w = function(D, M, F) {
    var I = !1, O = !1;
    s.startsWith("-") ? I = !1 : D.startsWith("--") ? (I = !1, O = !0) : a.startsWith("-") && D.length === a.length ? I = !1 : D[0] === "-" && (I = !0);
    var U = I ? 1 : 0;
    return O && (U = 2), U && (D = D.substring(U), M -= U, F -= U), { value: D, start: M, end: F, hasNegation: I };
  }, k = w(e, f, p), C = k.hasNegation;
  o = k, e = o.value, f = o.start, p = o.end;
  var j = w(t.lastValue, l.start, l.end), N = j.start, T = j.end, A = j.value, v = e.substring(f, p);
  e.length && A.length && (N > A.length - a.length || T < s.length) && !(v && a.startsWith(v)) && (e = A);
  var P = 0;
  e.startsWith(s) ? P += s.length : f < s.length && (P = f), e = e.substring(P), p -= P;
  var L = e.length, $ = e.length - a.length;
  e.endsWith(a) ? L = $ : (p > $ || p > e.length - a.length) && (L = p), e = e.substring(0, L), e = jb(C ? "-" + e : e, r), e = (e.match(kb(g)) || []).join("");
  var z = e.indexOf(g);
  e = e.replace(new RegExp(Lf(g), "g"), function(D, M) {
    return M === z ? "." : "";
  });
  var _ = uc(e, r), B = _.beforeDecimal, V = _.afterDecimal, E = _.addNegation;
  return u.end - u.start < l.end - l.start && B === "" && b && !parseFloat(V) && (e = E ? "-" : ""), e;
}
function Nb(e, t) {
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
function Tb(e) {
  var t = Ys(e), n = t.thousandSeparator, o = t.decimalSeparator, r = e.prefix;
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
function Pb(e) {
  e = Tb(e), e.decimalSeparator, e.allowedDecimalSeparators, e.thousandsGroupStyle;
  var t = e.suffix, n = e.allowNegative, o = e.allowLeadingZeros, r = e.onKeyDown;
  r === void 0 && (r = wn);
  var s = e.onBlur;
  s === void 0 && (s = wn);
  var a = e.thousandSeparator, i = e.decimalScale, l = e.fixedDecimalScale, u = e.prefix;
  u === void 0 && (u = "");
  var f = e.defaultValue, p = e.value, d = e.valueIsNumericString, m = e.onValueChange, g = If(e, ["decimalSeparator", "allowedDecimalSeparators", "thousandsGroupStyle", "suffix", "allowNegative", "allowLeadingZeros", "onKeyDown", "onBlur", "thousandSeparator", "decimalScale", "fixedDecimalScale", "prefix", "defaultValue", "value", "valueIsNumericString", "onValueChange"]), b = Ys(e), x = b.decimalSeparator, w = b.allowedDecimalSeparators, k = function(E) {
    return Ol(E, e);
  }, C = function(E, D) {
    return Rb(E, D, e);
  }, j = Sn(p) ? f : p, N = d ?? Eb(j, u, t);
  Sn(p) ? Sn(f) || (N = N || typeof f == "number") : N = N || typeof p == "number";
  var T = function(E) {
    return Df(E) ? E : (typeof E == "number" && (E = $f(E)), N && typeof i == "number" ? Dl(E, i, !!l) : E);
  }, A = _f(T(p), T(f), !!N, k, C, m), v = A[0], P = v.numAsString, L = v.formattedValue, $ = A[1], z = function(E) {
    var D = E.target, M = E.key, F = D.selectionStart, I = D.selectionEnd, O = D.value;
    if (O === void 0 && (O = ""), (M === "Backspace" || M === "Delete") && I < u.length && O !== "-") {
      E.preventDefault();
      return;
    }
    if (F !== I) {
      r(E);
      return;
    }
    M === "Backspace" && O[0] === "-" && F === u.length + 1 && n && $n(D, 1), i && l && (M === "Backspace" && O[F - 1] === x ? ($n(D, F - 1), E.preventDefault()) : M === "Delete" && O[F] === x && E.preventDefault()), w?.includes(M) && O[F] === x && $n(D, F + 1);
    var U = a === !0 ? "," : a;
    M === "Backspace" && O[F - 1] === U && $n(D, F - 1), M === "Delete" && O[F] === U && $n(D, F + 1), r(E);
  }, _ = function(E) {
    var D = P;
    if (D.match(/\d/g) || (D = ""), o || (D = pb(D)), l && i && (D = Dl(D, i, l)), D !== P) {
      var M = Ol(D, e);
      $({
        formattedValue: M,
        value: D,
        floatValue: parseFloat(D)
      }, {
        event: E,
        source: No.event
      });
    }
    s(E);
  }, B = function(E) {
    return E === x ? !0 : ur(E);
  }, V = function(E) {
    var D = E.currentValue, M = E.lastValue, F = E.formattedValue, I = E.currentValueIndex, O = E.formattedValueIndex, U = D[I], W = F[O], J = zf(M, D), fe = J.to, oe = function(ne) {
      return C(ne).indexOf(".") + u.length;
    };
    return p === 0 && l && i && D[fe.start] === x && oe(D) < I && oe(F) > O ? !1 : I >= fe.start && I < fe.end && w && w.includes(U) && W === x ? !0 : U === W;
  };
  return Object.assign(Object.assign({}, g), {
    value: L,
    valueIsNumericString: !1,
    isValidInputCharacter: B,
    isCharacterSame: V,
    onValueChange: $,
    format: k,
    removeFormatting: C,
    getCaretBoundary: function(E) {
      return Nb(E, e);
    },
    onKeyDown: z,
    onBlur: _
  });
}
function Ab(e) {
  var t = Pb(e);
  return bn.createElement(Cb, Object.assign({}, t));
}
function $l(e, t) {
  return /\d/.test(e) || e === t;
}
function Mb(e, t, n, o) {
  let r = 0;
  for (let s = 0; s < t && s < e.length; s += 1) $l(e[s], o) && (r += 1);
  if (r === 0) return Math.min(t, n.length);
  for (let s = 0; s < n.length; s += 1) if ($l(n[s], o) && (r -= 1, r === 0))
    return s + 1;
  return n.length;
}
function Ib(e, t) {
  let n = 0;
  for (; t + n < e.length && /\d/.test(e[t + n]); ) n += 1;
  return n;
}
function Db(e, { decimalSeparator: t, thousandSeparator: n, allowedDecimalSeparators: o, thousandsGroupStyle: r }) {
  const s = new Set([...o, t].filter((m) => m.length === 1)), a = e.split(""), i = a.reduce((m, g, b) => (s.has(g) && m.push(b), m), []);
  if (i.length === 0) return e;
  const l = i[i.length - 1], u = a[l], f = i.filter((m) => a[m] === u).length, p = r === "wan" ? 4 : 3;
  let d = -1;
  return f === 1 && (u === t ? d = l : u === n ? d = Ib(e, l + 1) === p ? -1 : l : d = l), a.map((m, g) => g === d ? t : s.has(m) && m !== n ? "" : m).join("");
}
function zl({ direction: e, style: t, ...n }) {
  return /* @__PURE__ */ c.jsx("svg", {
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
    children: /* @__PURE__ */ c.jsx("path", {
      d: "M3.13523 6.15803C3.3241 5.95657 3.64052 5.94637 3.84197 6.13523L7.5 9.56464L11.158 6.13523C11.3595 5.94637 11.6759 5.95657 11.8648 6.15803C12.0536 6.35949 12.0434 6.67591 11.842 6.86477L7.84197 10.6148C7.64964 10.7951 7.35036 10.7951 7.15803 10.6148L3.15803 6.86477C2.95657 6.67591 2.94637 6.35949 3.13523 6.15803Z",
      fill: "currentColor",
      fillRule: "evenodd",
      clipRule: "evenodd"
    })
  });
}
var Ja = {
  root: "m_e2f5cd4e",
  controls: "m_95e17d22",
  control: "m_80b4b171"
};
const Lb = /^(0\.0*|-0(\.0*)?)$/, _l = /^-?0\d+(\.\d+)?\.?$/, Ob = /\.\d*0$/, Ff = /^-?\d+\.$/;
function Za(e) {
  return typeof e == "string" && e !== "" && !Number.isNaN(Number(e));
}
function Ca(e) {
  return typeof e == "bigint";
}
function ja(e) {
  return typeof e == "number" ? e < Number.MAX_SAFE_INTEGER : e === "" || Za(e) && Number(e) < Number.MAX_SAFE_INTEGER;
}
function Bf(e, t) {
  return e === "" || e === "-" || !t && e.startsWith("-") ? !1 : /^-?\d+$/.test(e);
}
function ka(e, t) {
  return typeof e == "bigint" ? !0 : e === "" || Bf(e, t);
}
function Jo(e) {
  if (!/^-?\d+$/.test(e)) return null;
  try {
    return BigInt(e);
  } catch {
    return null;
  }
}
function qr(e) {
  if (typeof e == "bigint") return e;
  if (typeof e == "number" && Number.isFinite(e) && Number.isInteger(e)) return BigInt(e);
}
function Qr(e, t, n) {
  return t !== void 0 && e < t ? t : n !== void 0 && e > n ? n : e;
}
function $b(e) {
  return e.toString().replace(".", "").length;
}
function zb(e, t) {
  return (typeof e == "number" ? e < Number.MAX_SAFE_INTEGER : !Number.isNaN(Number(e))) && !Number.isNaN(e) && $b(t) < 14 && t !== "";
}
function _b(e, t, n) {
  return e === void 0 ? !0 : (t === void 0 || e >= t) && (n === void 0 || e <= n);
}
const Ea = {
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
}, Vf = ze((e, { size: t }) => ({ controls: { "--ni-chevron-size": Fe(t, "ni-chevron-size") } }));
function Fl(e, t) {
  return t ? `${e}.` : e;
}
function Fb(e, t) {
  const n = Ff.test(e), o = t.trim ? e.replace(/^0+(?=\d)/, "") : e, r = parseFloat(o);
  if (Number.isNaN(r)) return o;
  if (!t.clamp) return t.trim ? Fl(r, n) : e;
  const s = r > Number.MAX_SAFE_INTEGER && t.max !== void 0 ? t.max : kn(r, t.min, t.max);
  return !t.trim && s === r ? e : Fl(s, n);
}
function Bb(e, t) {
  if (e === "" || e === "-") return e;
  const n = Jo(e);
  return n === null ? e : t.clampBehavior === "blur" ? Qr(n, t.min, t.max) : n;
}
const To = Mn((e) => {
  const t = Q([
    "Input",
    "InputWrapper",
    "NumberInput"
  ], Ea, e), { className: n, classNames: o, styles: r, unstyled: s, vars: a, onChange: i, onValueChange: l, value: u, defaultValue: f, max: p, min: d, step: m, hideControls: g, rightSection: b, isAllowed: x, clampBehavior: w, onBlur: k, allowDecimal: C, decimalScale: j, onKeyDown: N, onKeyDownCapture: T, handlersRef: A, startValue: v, disabled: P, rightSectionPointerEvents: L, allowNegative: $, readOnly: z, size: _, rightSectionWidth: B, stepHoldInterval: V, stepHoldDelay: E, allowLeadingZeros: D, withKeyboardEvents: M, trimLeadingZeroesOnBlur: F, allowedDecimalSeparators: I, selectAllOnFocus: O, onMinReached: U, onMaxReached: W, onFocus: J, attributes: fe, ref: oe, ...ne } = t, de = $ ?? !0, X = D ?? !0, K = De({
    name: "NumberInput",
    classes: Ja,
    props: t,
    classNames: o,
    styles: r,
    unstyled: s,
    attributes: fe,
    vars: a,
    varsResolver: Vf
  }), { resolvedClassNames: ce, resolvedStyles: xe } = Cr({
    classNames: o,
    styles: r,
    props: t
  }), he = h.useRef(Ca(u) || Ca(f) ? "bigint" : "number");
  Ca(u) ? he.current = "bigint" : typeof u == "number" && (he.current = "number");
  const Ee = he.current === "bigint", [re, q] = et({
    value: u,
    defaultValue: f,
    finalValue: "",
    onChange: i
  }), H = E !== void 0 && V !== void 0, Y = h.useRef(null), ue = h.useRef(null), Re = h.useRef(0), Le = typeof d == "number" ? d : void 0, ye = typeof p == "number" ? p : void 0, be = typeof m == "number" ? m : Ea.step, Ce = typeof v == "number" ? v : Ea.startValue, Oe = qr(d), pe = qr(p), yt = qr(m) ?? BigInt(1), Te = qr(v) ?? BigInt(0), bt = (Z) => !Bf(Z, de) || X && _l.test(Z) ? Z : Jo(Z) ?? Z, ro = (Z) => {
    const le = Number(Z);
    return Number.isSafeInteger(le) ? le : void 0;
  }, Lt = (Z, le) => {
    le.source === "event" && q(Ee ? bt(Z.value) : zb(Z.floatValue, Z.value) && !Lb.test(Z.value) && !(X && _l.test(Z.value)) && !Ob.test(Z.value) && !Ff.test(Z.value) ? Z.floatValue : Z.value), l?.(Z, le);
  }, mn = (Z) => {
    const le = String(Z).match(/(?:\.(\d+))?(?:[eE]([+-]?\d+))?$/);
    return le ? Math.max(0, (le[1] ? le[1].length : 0) - (le[2] ? +le[2] : 0)) : 0;
  }, Ot = (Z) => {
    Y.current && typeof Z < "u" && Y.current.setSelectionRange(Z, Z);
  }, so = h.useRef(ss);
  so.current = () => {
    if (Ee) {
      if (!ka(re, de)) return;
      let Xe;
      const Ye = re;
      if (typeof Ye == "bigint") {
        const lt = Ye + yt;
        pe !== void 0 && lt > pe && W?.(), Xe = pe !== void 0 && lt > pe ? pe : lt;
      } else if (typeof Ye == "string" && Ye !== "") {
        const lt = Jo(Ye);
        if (lt === null) return;
        const vn = lt + yt;
        pe !== void 0 && vn > pe && W?.(), Xe = pe !== void 0 && vn > pe ? pe : vn;
      } else Xe = Qr(Te, Oe, pe);
      const Ze = Xe.toString();
      q(Xe), l?.({
        floatValue: ro(Xe),
        formattedValue: Ze,
        value: Ze
      }, { source: "increment" }), setTimeout(() => Ot(Y.current?.value.length), 0);
      return;
    }
    if (!ja(re)) return;
    let Z;
    const le = mn(re), io = mn(be), co = Math.max(le, io), wt = 10 ** co;
    if (!Za(re) && (typeof re != "number" || Number.isNaN(re))) Z = kn(Ce, Le, ye);
    else if (ye !== void 0) {
      const Xe = (Math.round(Number(re) * wt) + Math.round(be * wt)) / wt;
      Xe > ye && W?.(), Z = Xe <= ye ? Xe : ye;
    } else Z = (Math.round(Number(re) * wt) + Math.round(be * wt)) / wt;
    const rt = Z.toFixed(co);
    q(parseFloat(rt)), l?.({
      floatValue: parseFloat(rt),
      formattedValue: rt,
      value: rt
    }, { source: "increment" }), setTimeout(() => Ot(Y.current?.value.length), 0);
  };
  const ao = h.useRef(ss);
  ao.current = () => {
    if (Ee) {
      if (!ka(re, de)) return;
      let Ye;
      const Ze = Oe !== void 0 ? Oe : de ? void 0 : BigInt(0), lt = re;
      if (typeof lt == "bigint") {
        const lo = lt - yt;
        Ze !== void 0 && lo < Ze && U?.(), Ye = Ze !== void 0 && lo < Ze ? Ze : lo;
      } else if (typeof lt == "string" && lt !== "") {
        const lo = Jo(lt);
        if (lo === null) return;
        const fa = lo - yt;
        Ze !== void 0 && fa < Ze && U?.(), Ye = Ze !== void 0 && fa < Ze ? Ze : fa;
      } else Ye = Qr(Te, Ze, pe);
      const vn = Ye.toString();
      q(Ye), l?.({
        floatValue: ro(Ye),
        formattedValue: vn,
        value: vn
      }, { source: "decrement" }), setTimeout(() => Ot(Y.current?.value.length), 0);
      return;
    }
    if (!ja(re)) return;
    let Z;
    const le = Le !== void 0 ? Le : de ? Number.MIN_SAFE_INTEGER : 0, io = mn(re), co = mn(be), wt = Math.max(io, co), rt = 10 ** wt;
    if (!Za(re) && typeof re != "number" || Number.isNaN(re)) Z = kn(Ce, le, ye);
    else {
      const Ye = (Math.round(Number(re) * rt) - Math.round(be * rt)) / rt;
      le !== void 0 && Ye < le && U?.(), Z = le !== void 0 && Ye < le ? le : Ye;
    }
    const Xe = Z.toFixed(wt);
    q(parseFloat(Xe)), l?.({
      floatValue: parseFloat(Xe),
      formattedValue: Xe,
      value: Xe
    }, { source: "decrement" }), setTimeout(() => Ot(Y.current?.value.length), 0);
  };
  const nt = (Z) => {
    const le = Z.clipboardData.getData("text"), io = ne.decimalSeparator || ".", co = ne.thousandSeparator === !0 ? "," : ne.thousandSeparator === !1 ? void 0 : ne.thousandSeparator, wt = Db(le, {
      decimalSeparator: io,
      thousandSeparator: co,
      allowedDecimalSeparators: I || [".", ","],
      thousandsGroupStyle: ne.thousandsGroupStyle
    });
    if (wt !== le) {
      Z.preventDefault();
      const rt = Y.current;
      if (rt) {
        const Xe = rt.selectionStart ?? 0, Ye = rt.selectionEnd ?? 0, Ze = rt.value, lt = Ze.substring(0, Xe) + wt + Ze.substring(Ye);
        Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value")?.set?.call(rt, lt), rt.dispatchEvent(new Event("change", { bubbles: !0 }));
        const vn = Xe + wt.length;
        setTimeout(() => Ot(Mb(lt, vn, rt.value, io)), 0);
      }
    }
    ne.onPaste?.(Z);
  }, Wt = (Z) => {
    N?.(Z), !(z || !M) && (Z.key === "ArrowUp" && (Z.preventDefault(), so.current?.()), Z.key === "ArrowDown" && (Z.preventDefault(), ao.current?.()));
  }, Fr = (Z) => {
    if (T?.(Z), Z.key === "Backspace") {
      const le = Y.current;
      le && le.selectionStart === 0 && le.selectionStart === le.selectionEnd && (Z.preventDefault(), window.setTimeout(() => Ot(0), 0));
    }
  }, Br = (Z) => {
    O && window.setTimeout(() => Y.current?.select(), 0), J?.(Z);
  }, da = (Z) => {
    let le = re;
    Ee ? (w === "blur" && typeof le == "bigint" && (le = Qr(le, Oe, pe)), F && typeof le == "string" && (le = Bb(le, {
      min: Oe,
      max: pe,
      clampBehavior: w
    }))) : typeof le == "number" ? w === "blur" && (le = kn(le, Le, ye)) : typeof le == "string" && (le = Fb(le, {
      min: Le,
      max: ye,
      trim: !!F && mn(le) < 15,
      clamp: w === "blur"
    })), re !== le && q(le), k?.(Z);
  };
  Mu(A, {
    increment: so.current,
    decrement: ao.current
  });
  const Vr = (Z) => {
    Z ? so.current?.() : ao.current?.(), Re.current += 1;
  }, Ke = (Z) => {
    if (Vr(Z), H) {
      const le = typeof V == "number" ? V : V(Re.current);
      ue.current = window.setTimeout(() => Ke(Z), le);
    }
  }, ot = (Z, le) => {
    Z.preventDefault(), Y.current?.focus(), Vr(le), H && (ue.current = window.setTimeout(() => Ke(le), E));
  }, gn = () => {
    ue.current && window.clearTimeout(ue.current), ue.current = null, Re.current = 0;
  }, Rh = /* @__PURE__ */ c.jsxs("div", {
    ...K("controls"),
    children: [/* @__PURE__ */ c.jsx(Kn, {
      ...K("control"),
      tabIndex: -1,
      "aria-hidden": !0,
      disabled: P || typeof re == "number" && ye !== void 0 && re >= ye || typeof re == "bigint" && pe !== void 0 && re >= pe,
      mod: { direction: "up" },
      onMouseDown: (Z) => Z.preventDefault(),
      onPointerDown: (Z) => {
        ot(Z, !0);
      },
      onPointerUp: gn,
      onPointerLeave: gn,
      children: /* @__PURE__ */ c.jsx(zl, { direction: "up" })
    }), /* @__PURE__ */ c.jsx(Kn, {
      ...K("control"),
      tabIndex: -1,
      "aria-hidden": !0,
      disabled: P || typeof re == "number" && Le !== void 0 && re <= Le || typeof re == "bigint" && Oe !== void 0 && re <= Oe,
      mod: { direction: "down" },
      onMouseDown: (Z) => Z.preventDefault(),
      onPointerDown: (Z) => {
        ot(Z, !1);
      },
      onPointerUp: gn,
      onPointerLeave: gn,
      children: /* @__PURE__ */ c.jsx(zl, { direction: "down" })
    })]
  });
  return /* @__PURE__ */ c.jsx(jt, {
    component: Ab,
    allowNegative: $,
    className: un(Ja.root, n),
    size: _,
    ...ne,
    inputMode: Ee ? "numeric" : "decimal",
    readOnly: z,
    disabled: P,
    value: typeof re == "bigint" ? re.toString() : re,
    getInputRef: We(oe, Y),
    onValueChange: Lt,
    rightSection: g || z || !(Ee ? ka(re, de) : ja(re)) ? b : b || Rh,
    classNames: ce,
    styles: xe,
    unstyled: s,
    __staticSelector: "NumberInput",
    decimalScale: Ee ? 0 : C ? j : 0,
    onPaste: nt,
    onFocus: Br,
    onKeyDown: Wt,
    onKeyDownCapture: Fr,
    rightSectionPointerEvents: L ?? (P ? "none" : void 0),
    rightSectionWidth: B ?? `var(--ni-right-section-width-${_ || "sm"})`,
    allowLeadingZeros: D,
    allowedDecimalSeparators: I,
    onBlur: da,
    attributes: fe,
    isAllowed: (Z) => {
      if (!(!x || x(Z))) return !1;
      if (w !== "strict") return !0;
      if (!Ee) return _b(Z.floatValue, Le, ye);
      if (Z.value === "" || Z.value === "-") return !0;
      const le = Jo(Z.value);
      return le === null ? !0 : (Oe === void 0 || le >= Oe) && (pe === void 0 || le <= pe);
    }
  });
});
To.classes = {
  ...jt.classes,
  ...Ja
};
To.varsResolver = Vf;
To.displayName = "@mantine/core/NumberInput";
const dc = h.createContext(null), fc = Mn(((e) => {
  const { value: t, defaultValue: n, onChange: o, size: r, wrapperProps: s, children: a, name: i, readOnly: l, disabled: u, ...f } = Q("RadioGroup", null, e), p = Mt(i), [d, m] = et({
    value: t,
    defaultValue: n,
    finalValue: "",
    onChange: o
  }), g = (b) => !l && m(typeof b == "string" ? b : b.currentTarget.value);
  return /* @__PURE__ */ c.jsx(dc, {
    value: {
      value: d,
      onChange: g,
      size: r,
      name: p,
      disabled: u
    },
    children: /* @__PURE__ */ c.jsx(Pt.Wrapper, {
      size: r,
      ...s,
      ...f,
      labelElement: "div",
      __staticSelector: "RadioGroup",
      children: /* @__PURE__ */ c.jsx(of, {
        role: "radiogroup",
        children: a
      })
    })
  });
}));
fc.classes = Pt.Wrapper.classes;
fc.displayName = "@mantine/core/RadioGroup";
var Hf = { card: "m_9dc8ae12" };
const Uf = h.createContext(null), Vb = { withBorder: !0 }, Wf = ze((e, { radius: t }) => ({ card: { "--card-radius": Ct(t) } })), Gs = ie((e) => {
  const t = Q("RadioCard", Vb, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, checked: l, mod: u, withBorder: f, value: p, onClick: d, name: m, onKeyDown: g, attributes: b, ...x } = t, w = De({
    name: "RadioCard",
    classes: Hf,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: b,
    vars: i,
    varsResolver: Wf,
    rootSelector: "card"
  }), { dir: k } = Oo(), C = h.use(dc), j = typeof l == "boolean" ? l : C?.value === p || !1, N = m || C?.name, T = (A) => {
    if (g?.(A), !!N && [
      "ArrowDown",
      "ArrowUp",
      "ArrowLeft",
      "ArrowRight"
    ].includes(A.nativeEvent.code)) {
      A.preventDefault();
      const v = Array.from(document.querySelectorAll(`[role="radio"][name="${N}"]`)), P = v.findIndex((z) => z === A.target), L = P + 1 >= v.length ? 0 : P + 1, $ = P - 1 < 0 ? v.length - 1 : P - 1;
      A.nativeEvent.code === "ArrowDown" && (v[L].focus(), v[L].click()), A.nativeEvent.code === "ArrowUp" && (v[$].focus(), v[$].click()), A.nativeEvent.code === "ArrowLeft" && (v[k === "ltr" ? $ : L].focus(), v[k === "ltr" ? $ : L].click()), A.nativeEvent.code === "ArrowRight" && (v[k === "ltr" ? L : $].focus(), v[k === "ltr" ? L : $].click());
    }
  };
  return /* @__PURE__ */ c.jsx(Uf, {
    value: { checked: j },
    children: /* @__PURE__ */ c.jsx(Kn, {
      mod: [{
        "with-border": f,
        checked: j
      }, u],
      ...w("card"),
      ...x,
      role: "radio",
      "aria-checked": j,
      name: N,
      onClick: (A) => {
        d?.(A), C?.onChange(p || "");
      },
      onKeyDown: T
    })
  });
});
Gs.displayName = "@mantine/core/RadioCard";
Gs.classes = Hf;
Gs.varsResolver = Wf;
var qf = {
  indicator: "m_717d7ff6",
  icon: "m_3e4da632",
  "indicator--outline": "m_2980836c"
};
const Hb = { icon: Tf }, Kf = ze((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = xs({
    color: n || e.primaryColor,
    theme: e
  }), l = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { indicator: {
    "--radio-size": Fe(o, "radio-size"),
    "--radio-radius": t === void 0 ? void 0 : Ct(t),
    "--radio-color": s === "outline" ? l : it(n, e),
    "--radio-icon-size": typeof o == "number" ? `calc(${Fe(o, "radio-size")} * 0.4)` : Fe(o, "radio-icon-size"),
    "--radio-icon-color": r ? it(r, e) : kr(a, e) ? Do({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), Js = ie((e) => {
  const t = Q("RadioIndicator", Hb, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, icon: l, radius: u, color: f, iconColor: p, autoContrast: d, checked: m, mod: g, variant: b, disabled: x, attributes: w, ...k } = t, C = De({
    name: "RadioIndicator",
    classes: qf,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: w,
    vars: i,
    varsResolver: Kf,
    rootSelector: "indicator"
  }), j = h.use(Uf), N = typeof m == "boolean" ? m : j?.checked || !1;
  return /* @__PURE__ */ c.jsx(ee, {
    ...C("indicator", { variant: b }),
    variant: b,
    mod: [{
      checked: N,
      disabled: x
    }, g],
    ...k,
    children: /* @__PURE__ */ c.jsx(l, { ...C("icon") })
  });
});
Js.displayName = "@mantine/core/RadioIndicator";
Js.classes = qf;
Js.varsResolver = Kf;
var Xf = {
  root: "m_f3f1af94",
  inner: "m_89c4f5e4",
  icon: "m_f3ed6b2b",
  radio: "m_8a3dbb89",
  "radio--outline": "m_1bfe9d39"
};
const Ub = {
  labelPosition: "right",
  withErrorStyles: !0
}, Yf = ze((e, { size: t, radius: n, color: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = xs({
    color: o || e.primaryColor,
    theme: e
  }), l = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { root: {
    "--radio-size": Fe(t, "radio-size"),
    "--radio-radius": n === void 0 ? void 0 : Ct(n),
    "--radio-color": s === "outline" ? l : it(o, e),
    "--radio-icon-color": r ? it(r, e) : kr(a, e) ? Do({
      color: o,
      theme: e,
      autoContrast: a
    }) : void 0,
    "--radio-icon-size": Fe(t, "radio-icon-size")
  } };
}), Tn = ie((e) => {
  const t = Q("Radio", Ub, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, id: l, size: u, label: f, labelPosition: p, description: d, error: m, radius: g, color: b, variant: x, disabled: w, wrapperProps: k, icon: C = Tf, rootRef: j, iconColor: N, onChange: T, mod: A, attributes: v, withErrorStyles: P, checked: L, ...$ } = t, z = De({
    name: "Radio",
    classes: Xf,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: v,
    vars: i,
    varsResolver: Yf
  }), _ = h.use(dc), B = _?.size ?? u, V = t.size ? u : B, { styleProps: E, rest: D } = Nu($), M = Mt(l), F = [
    d ? `${M}-description` : void 0,
    m && typeof m != "boolean" ? `${M}-error` : void 0,
    D["aria-describedby"]
  ].filter(Boolean).join(" ") || void 0, I = _ ? _.value === D.value : void 0, O = {
    checked: I ?? L,
    name: D.name ?? _?.name,
    onChange: (U) => {
      _?.onChange(U), T?.(U);
    },
    disabled: _?.disabled ?? w
  };
  return /* @__PURE__ */ c.jsx(sc, {
    ...z("root"),
    __staticSelector: "Radio",
    __stylesApiProps: t,
    id: M,
    size: V,
    labelPosition: p,
    label: f,
    description: d,
    error: m,
    disabled: O.disabled,
    classNames: n,
    styles: s,
    unstyled: a,
    "data-checked": (I ?? L) || void 0,
    variant: x,
    ref: j,
    mod: A,
    attributes: v,
    ...E,
    ...k,
    children: /* @__PURE__ */ c.jsxs(ee, {
      ...z("inner"),
      mod: { "label-position": p },
      children: [/* @__PURE__ */ c.jsx(ee, {
        ...z("radio", {
          focusable: !0,
          variant: x
        }),
        ...D,
        ...O,
        component: "input",
        mod: {
          error: !!m,
          "with-error-styles": P
        },
        id: M,
        type: "radio",
        "aria-describedby": F
      }), /* @__PURE__ */ c.jsx(C, {
        ...z("icon"),
        "aria-hidden": !0
      })]
    })
  });
});
Tn.classes = Xf;
Tn.varsResolver = Yf;
Tn.displayName = "@mantine/core/Radio";
Tn.Group = fc;
Tn.Card = Gs;
Tn.Indicator = Js;
var Gf = {
  root: "m_cf365364",
  indicator: "m_9e182ccd",
  label: "m_1738fcb2",
  input: "m_1714d588",
  control: "m_69686b9b",
  innerLabel: "m_78882f40"
};
const Wb = { withItemsBorders: !0 }, Jf = ze((e, { radius: t, color: n, transitionDuration: o, size: r, transitionTimingFunction: s }) => ({ root: {
  "--sc-radius": t === void 0 ? void 0 : Ct(t),
  "--sc-color": n ? it(n, e) : void 0,
  "--sc-shadow": n ? void 0 : "var(--mantine-shadow-xs)",
  "--sc-transition-duration": o === void 0 ? void 0 : `${o}ms`,
  "--sc-transition-timing-function": s,
  "--sc-padding": Fe(r, "sc-padding"),
  "--sc-font-size": os(r)
} })), Zn = Mn((e) => {
  const t = Q("SegmentedControl", Wb, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, data: l, value: u, defaultValue: f, onChange: p, size: d, name: m, disabled: g, readOnly: b, fullWidth: x, orientation: w, radius: k, color: C, transitionDuration: j, transitionTimingFunction: N, variant: T, autoContrast: A, withItemsBorders: v, mod: P, attributes: L, ref: $, ...z } = t, _ = De({
    name: "SegmentedControl",
    props: t,
    classes: Gf,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: L,
    vars: i,
    varsResolver: Jf
  }), B = Sr(), V = l.map((K) => Em(K) ? {
    label: `${K}`,
    value: K
  } : K), E = ym(), [D, M] = h.useState(Kc()), [F, I] = h.useState(null), [O, U] = h.useState({}), W = (K, ce) => {
    K === null || O[ce] === K || (O[ce] = K, U({ ...O }));
  }, [J, fe] = et({
    value: u,
    defaultValue: f,
    finalValue: Array.isArray(l) ? V.find((K) => !K.disabled)?.value ?? l[0]?.value ?? null : null,
    onChange: p
  }), oe = Mt(m), ne = V.map((K) => `${K.value}`), de = V.map((K) => /* @__PURE__ */ h.createElement(ee, {
    ..._("control"),
    mod: {
      active: J === K.value,
      orientation: w
    },
    key: `${K.value}`
  }, /* @__PURE__ */ h.createElement("input", {
    ..._("input"),
    disabled: g || K.disabled,
    type: "radio",
    name: oe,
    value: `${K.value}`,
    id: `${oe}-${K.value}`,
    checked: J === K.value,
    onChange: () => !b && fe(K.value),
    "data-focus-ring": B.focusRing,
    key: `${K.value}-input`
  }), /* @__PURE__ */ h.createElement(ee, {
    component: "label",
    ..._("label"),
    mod: {
      active: J === K.value && !(g || K.disabled),
      disabled: g || K.disabled,
      "read-only": b
    },
    htmlFor: `${oe}-${K.value}`,
    ref: (ce) => W(ce, `${K.value}`),
    __vars: { "--sc-label-color": C !== void 0 ? Do({
      color: C,
      theme: B,
      autoContrast: A
    }) : void 0 },
    key: `${K.value}-label`
  }, /* @__PURE__ */ c.jsx("span", {
    ..._("innerLabel"),
    children: K.label
  })))), X = We($, I);
  return Jc(() => {
    M(Kc());
  }, [l.length]), Jc(() => {
    U((K) => {
      const ce = {};
      return ne.forEach((xe) => {
        xe in K && (ce[xe] = K[xe]);
      }), Object.keys(ce).length === Object.keys(K).length ? K : ce;
    });
  }, [ne]), l.length === 0 ? null : /* @__PURE__ */ c.jsxs(ee, {
    ..._("root"),
    variant: T,
    size: d,
    ref: X,
    mod: [{
      "full-width": x,
      orientation: w,
      initialized: E,
      "with-items-borders": v
    }, P],
    ...z,
    role: "radiogroup",
    "data-disabled": g,
    children: [typeof J < "u" && /* @__PURE__ */ c.jsx(Ds, {
      target: O[`${J}`],
      parent: F,
      component: "span",
      transitionDuration: "var(--sc-transition-duration)",
      ..._("indicator")
    }, D), de]
  });
});
Zn.classes = Gf;
Zn.varsResolver = Jf;
Zn.displayName = "@mantine/core/SegmentedControl";
const qb = {
  size: "sm",
  withCheckIcon: !0,
  allowDeselect: !0,
  checkIconPosition: "left",
  openOnFocus: !0
}, Co = Mn((e) => {
  const t = Q([
    "Input",
    "InputWrapper",
    "Select"
  ], qb, e), { classNames: n, styles: o, unstyled: r, vars: s, dropdownOpened: a, defaultDropdownOpened: i, onDropdownClose: l, onDropdownOpen: u, onFocus: f, onBlur: p, onClick: d, onChange: m, data: g, value: b, defaultValue: x, selectFirstOptionOnChange: w, selectFirstOptionOnDropdownOpen: k, onOptionSubmit: C, comboboxProps: j, readOnly: N, disabled: T, filter: A, limit: v, withScrollArea: P, maxDropdownHeight: L, floatingHeight: $, size: z, searchable: _, rightSection: B, checkIconPosition: V, withCheckIcon: E, withAlignedLabels: D, nothingFoundMessage: M, name: F, form: I, searchValue: O, defaultSearchValue: U, onSearchChange: W, allowDeselect: J, error: fe, rightSectionPointerEvents: oe, id: ne, clearable: de, clearSectionMode: X, clearButtonProps: K, hiddenInputProps: ce, renderOption: xe, onClear: he, autoComplete: Ee, scrollAreaProps: re, __defaultRightSection: q, __clearSection: H, __clearable: Y, chevronColor: ue, autoSelectOnBlur: Re, openOnFocus: Le, attributes: ye, ...be } = t, Ce = h.useMemo(() => Xd(g), [g]), Oe = h.useRef({}), pe = h.useMemo(() => Yd(Ce), [Ce]), yt = Mt(ne), [Te, bt, ro] = et({
    value: b,
    defaultValue: x,
    finalValue: null,
    onChange: m
  }), Lt = Te != null ? `${Te}` in pe ? pe[`${Te}`] : Oe.current[`${Te}`] : void 0, mn = hm(Lt), [Ot, so, ao] = et({
    value: O,
    defaultValue: U,
    finalValue: Lt ? Lt.label : "",
    onChange: W
  }), nt = tc({
    opened: a,
    defaultOpened: i,
    onDropdownOpen: () => {
      u?.(), k ? nt.selectFirstOption() : nt.updateSelectedOptionIndex("active", { scrollIntoView: !0 });
    },
    onDropdownClose: () => {
      l?.(), setTimeout(nt.resetSelectedOption, 0);
    }
  }), Wt = (Ke) => {
    so(Ke), nt.resetSelectedOption();
  }, { resolvedClassNames: Fr, resolvedStyles: Br } = Cr({
    props: t,
    styles: o,
    classNames: n
  });
  h.useEffect(() => {
    w && nt.selectFirstOption();
  }, [w, Ot]), h.useEffect(() => {
    b === null && Wt(""), b != null && Lt && (mn?.value !== Lt.value || mn?.label !== Lt.label) && Wt(Lt.label);
  }, [b, Lt]), h.useEffect(() => {
    !ro && !ao && Wt(Te != null ? `${Te}` in pe ? pe[`${Te}`]?.label : Oe.current[`${Te}`]?.label || "" : "");
  }, [pe, Te]), h.useEffect(() => {
    Te && `${Te}` in pe && (Oe.current[`${Te}`] = pe[`${Te}`]);
  }, [pe, Te]);
  const da = /* @__PURE__ */ c.jsx(ke.ClearButton, {
    ...K,
    onClear: () => {
      bt(null, null), Wt(""), he?.();
    }
  }), Vr = de && Te != null && !T && !N;
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [/* @__PURE__ */ c.jsxs(ke, {
    store: nt,
    __staticSelector: "Select",
    classNames: Fr,
    styles: Br,
    unstyled: r,
    readOnly: N,
    size: z,
    attributes: ye,
    floatingHeight: $,
    keepMounted: Re,
    onOptionSubmit: (Ke) => {
      C?.(Ke);
      const ot = J && `${pe[Ke].value}` == `${Te}` ? null : pe[Ke], gn = ot ? ot.value : null;
      gn !== Te && bt(gn, ot), !ro && Wt(gn != null && ot?.label || ""), nt.closeDropdown();
    },
    ...j,
    children: [/* @__PURE__ */ c.jsx(ke.Target, {
      targetType: _ ? "input" : "button",
      autoComplete: Ee,
      withExpandedAttribute: !0,
      children: /* @__PURE__ */ c.jsx(jt, {
        id: yt,
        __defaultRightSection: /* @__PURE__ */ c.jsx(ke.Chevron, {
          size: z,
          error: fe,
          unstyled: r,
          color: ue
        }),
        __clearSection: da,
        __clearable: Vr,
        __clearSectionMode: X,
        rightSection: B,
        rightSectionPointerEvents: oe || "none",
        ...be,
        size: z,
        __staticSelector: "Select",
        disabled: T,
        readOnly: N || !_,
        value: Ot,
        onChange: (Ke) => {
          if ($y(Ke)) {
            if (!N) {
              const ot = ab(pe, Ke.currentTarget.value);
              ot && `${ot.value}` != `${Te}` && (bt(ot.value, ot), !ro && Wt(ot.label));
            }
            return;
          }
          Wt(Ke.currentTarget.value), nt.openDropdown(), w && nt.selectFirstOption();
        },
        onFocus: (Ke) => {
          Le && _ && nt.openDropdown(), f?.(Ke);
        },
        onBlur: (Ke) => {
          Re && nt.clickSelectedOption(), nt.closeDropdown();
          const ot = Te != null && (`${Te}` in pe ? pe[`${Te}`] : Oe.current[`${Te}`]);
          Wt(ot && ot.label || ""), p?.(Ke);
        },
        onClick: (Ke) => {
          _ ? nt.openDropdown() : nt.toggleDropdown(), d?.(Ke);
        },
        classNames: Fr,
        styles: Br,
        unstyled: r,
        pointer: !_,
        error: fe,
        attributes: ye
      })
    }), /* @__PURE__ */ c.jsx(Oy, {
      data: Ce,
      hidden: N || T,
      filter: A,
      search: Ot,
      limit: v,
      hiddenWhenEmpty: !M,
      withScrollArea: P,
      maxDropdownHeight: L,
      filterOptions: !!_ && Lt?.label !== Ot,
      value: Te,
      checkIconPosition: V,
      withCheckIcon: E,
      withAlignedLabels: D,
      nothingFoundMessage: M,
      unstyled: r,
      labelId: be.label ? `${yt}-label` : void 0,
      "aria-label": be.label ? void 0 : be["aria-label"],
      renderOption: xe,
      scrollAreaProps: re
    })]
  }), /* @__PURE__ */ c.jsx(ke.HiddenInput, {
    value: Te,
    name: F,
    form: I,
    disabled: T,
    ...ce
  })] });
});
Co.classes = {
  ...jt.classes,
  ...ke.classes
};
Co.displayName = "@mantine/core/Select";
const [Kb, Xb] = en("Table component was not found in the tree");
var Pr = {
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
function Yb(e, t) {
  if (!t) return;
  const n = {};
  return t.columnBorder && e.withColumnBorders && (n["data-with-column-border"] = !0), t.rowBorder && e.withRowBorders && (n["data-with-row-border"] = !0), t.striped && e.striped && (n["data-striped"] = e.striped), t.highlightOnHover && e.highlightOnHover && (n["data-hover"] = !0), t.captionSide && e.captionSide && (n["data-side"] = e.captionSide), t.stickyHeader && e.stickyHeader && (n["data-sticky"] = !0), n;
}
function to(e, t) {
  const n = `Table${e.charAt(0).toUpperCase()}${e.slice(1)}`, o = ie((r) => {
    const s = Q(n, {}, r), { classNames: a, className: i, style: l, styles: u, ...f } = s, p = Xb();
    return /* @__PURE__ */ c.jsx(ee, {
      component: e,
      ...Yb(p, t),
      ...p.getStyles(e, {
        className: i,
        classNames: a,
        style: l,
        styles: u,
        props: s
      }),
      ...f
    });
  });
  return o.displayName = `@mantine/core/${n}`, o.classes = Pr, o;
}
const Qa = to("th", { columnBorder: !0 }), Zf = to("td", { columnBorder: !0 }), es = to("tr", {
  rowBorder: !0,
  striped: !0,
  highlightOnHover: !0
}), Qf = to("thead", { stickyHeader: !0 }), ep = to("tbody"), tp = to("tfoot"), np = to("caption", { captionSide: !0 }), Gb = { type: "scrollarea" }, op = ze((e, { minWidth: t, maxHeight: n, type: o }) => ({ scrollContainer: {
  "--table-min-width": Ie(t),
  "--table-max-height": Ie(n),
  "--table-overflow": o === "native" ? "auto" : void 0
} })), Zs = ie((e) => {
  const t = Q("TableScrollContainer", Gb, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, children: l, minWidth: u, maxHeight: f, type: p, scrollAreaProps: d, attributes: m, ...g } = t, b = De({
    name: "TableScrollContainer",
    classes: Pr,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: m,
    vars: i,
    varsResolver: op,
    rootSelector: "scrollContainer"
  });
  return /* @__PURE__ */ c.jsx(ee, {
    component: p === "scrollarea" ? Dn : "div",
    ...p === "scrollarea" ? f ? {
      offsetScrollbars: "xy",
      ...d
    } : {
      offsetScrollbars: "x",
      ...d
    } : {},
    ...b("scrollContainer"),
    ...g,
    children: /* @__PURE__ */ c.jsx("div", {
      ...b("scrollContainerInner"),
      children: l
    })
  });
});
Zs.classes = Pr;
Zs.varsResolver = op;
Zs.displayName = "@mantine/core/TableScrollContainer";
function pc({ data: e }) {
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    e.caption && /* @__PURE__ */ c.jsx(np, { children: e.caption }),
    e.head && /* @__PURE__ */ c.jsx(Qf, { children: /* @__PURE__ */ c.jsx(es, { children: e.head.map((t, n) => /* @__PURE__ */ c.jsx(Qa, { children: t }, n)) }) }),
    e.body && /* @__PURE__ */ c.jsx(ep, { children: e.body.map((t, n) => /* @__PURE__ */ c.jsx(es, { children: t.map((o, r) => /* @__PURE__ */ c.jsx(Zf, { children: o }, r)) }, n)) }),
    e.foot && /* @__PURE__ */ c.jsx(tp, { children: /* @__PURE__ */ c.jsx(es, { children: e.foot.map((t, n) => /* @__PURE__ */ c.jsx(Qa, { children: t }, n)) }) })
  ] });
}
pc.displayName = "@mantine/core/TableDataRenderer";
const Jb = {
  withRowBorders: !0,
  verticalSpacing: 7
}, rp = ze((e, { layout: t, captionSide: n, horizontalSpacing: o, verticalSpacing: r, borderColor: s, stripedColor: a, highlightOnHoverColor: i, striped: l, highlightOnHover: u, stickyHeaderOffset: f, stickyHeader: p }) => ({ table: {
  "--table-layout": t,
  "--table-caption-side": n,
  "--table-horizontal-spacing": sr(o),
  "--table-vertical-spacing": sr(r),
  "--table-border-color": s ? it(s, e) : void 0,
  "--table-striped-color": l && a ? it(a, e) : void 0,
  "--table-highlight-on-hover-color": u && i ? it(i, e) : void 0,
  "--table-sticky-header-offset": p ? Ie(f) : void 0
} })), at = ie((e) => {
  const t = Q("Table", Jb, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, horizontalSpacing: l, verticalSpacing: u, captionSide: f, stripedColor: p, highlightOnHoverColor: d, striped: m, highlightOnHover: g, withColumnBorders: b, withRowBorders: x, withTableBorder: w, borderColor: k, layout: C, data: j, children: N, stickyHeader: T, stickyHeaderOffset: A, mod: v, tabularNums: P, attributes: L, ...$ } = t, z = De({
    name: "Table",
    props: t,
    className: o,
    style: r,
    classes: Pr,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: L,
    rootSelector: "table",
    vars: i,
    varsResolver: rp,
    stable: !0
  }), _ = m === !0 ? "odd" : m || void 0, B = f || "bottom", V = h.useMemo(() => ({
    getStyles: z,
    stickyHeader: T,
    striped: _,
    highlightOnHover: g,
    withColumnBorders: b,
    withRowBorders: x,
    captionSide: B
  }), [
    z,
    T,
    _,
    g,
    b,
    x,
    B
  ]);
  return /* @__PURE__ */ c.jsx(Kb, {
    value: V,
    children: /* @__PURE__ */ c.jsx(ee, {
      component: "table",
      mod: [{
        withTableBorder: w,
        tabularNums: P
      }, v],
      ...z("table"),
      ...$,
      children: N || !!j && /* @__PURE__ */ c.jsx(pc, { data: j })
    })
  });
});
at.classes = Pr;
at.varsResolver = rp;
at.displayName = "@mantine/core/Table";
at.Td = Zf;
at.Th = Qa;
at.Tr = es;
at.Thead = Qf;
at.Tbody = ep;
at.Tfoot = tp;
at.Caption = np;
at.ScrollContainer = Zs;
at.DataRenderer = pc;
const [Zb, hc] = en("Tabs component was not found in the tree");
var Ar = {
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
const mc = ie((e) => {
  const t = Q("TabsList", null, e), { children: n, className: o, grow: r, justify: s, classNames: a, styles: i, style: l, mod: u, ...f } = t, p = hc();
  return /* @__PURE__ */ c.jsx(ee, {
    ...p.getStyles("list", {
      className: o,
      style: l,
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
    ...f,
    children: n
  });
});
mc.classes = Ar;
mc.displayName = "@mantine/core/TabsList";
const gc = ie((e) => {
  const t = Q("TabsPanel", null, e), { children: n, className: o, value: r, classNames: s, styles: a, style: i, mod: l, keepMounted: u, ...f } = t, p = xi(), d = hc();
  h.useEffect(() => (d.setMountedPanel(r, !0), () => {
    d.setMountedPanel(r, !1);
  }), [r]);
  const m = d.value === r, g = d.keepMounted || u, b = d.keepMountedMode !== "display-none", x = g && b && p !== "test" ? /* @__PURE__ */ c.jsx(h.Activity, {
    mode: m ? "visible" : "hidden",
    children: n
  }) : g || m ? n : null;
  return /* @__PURE__ */ c.jsx(ee, {
    ...d.getStyles("panel", {
      className: o,
      classNames: s,
      styles: a,
      style: [i, m ? void 0 : { display: "none" }],
      props: t
    }),
    mod: [{ orientation: d.orientation }, l],
    role: "tabpanel",
    id: d.getPanelId(r),
    "aria-labelledby": d.getTabId(r),
    ...f,
    children: x
  });
});
gc.classes = Ar;
gc.displayName = "@mantine/core/TabsPanel";
const vc = ie((e) => {
  const t = Q("TabsTab", null, e), { className: n, children: o, rightSection: r, leftSection: s, value: a, onClick: i, onKeyDown: l, disabled: u, color: f, style: p, classNames: d, styles: m, vars: g, mod: b, tabIndex: x, ...w } = t, k = Sr(), { dir: C } = Oo(), j = hc(), N = a === j.value, T = (v) => {
    j.onChange(j.allowTabDeactivation && a === j.value ? null : a), i?.(v);
  }, A = {
    classNames: d,
    styles: m,
    props: t
  };
  return /* @__PURE__ */ c.jsxs(Kn, {
    ...j.getStyles("tab", {
      className: n,
      style: p,
      variant: j.variant,
      ...A
    }),
    disabled: u,
    unstyled: j.unstyled,
    variant: j.variant,
    mod: [{
      active: N,
      disabled: u,
      orientation: j.orientation,
      inverted: j.inverted,
      placement: j.orientation === "vertical" && j.placement
    }, b],
    role: "tab",
    id: j.getTabId(a),
    "aria-selected": N,
    tabIndex: x !== void 0 ? x : N || j.value === null ? 0 : -1,
    "aria-controls": j.mountedPanels.current.has(a) ? j.getPanelId(a) : void 0,
    onClick: T,
    __vars: { "--tabs-color": f ? it(f, k) : void 0 },
    onKeyDown: Lu({
      siblingSelector: '[role="tab"]',
      parentSelector: '[role="tablist"]',
      activateOnFocus: j.activateTabWithKeyboard,
      loop: j.loop,
      orientation: j.orientation || "horizontal",
      dir: C,
      onKeyDown: l
    }),
    ...w,
    children: [
      s && /* @__PURE__ */ c.jsx("span", {
        ...j.getStyles("tabSection", A),
        "data-position": "left",
        children: s
      }),
      o && /* @__PURE__ */ c.jsx("span", {
        ...j.getStyles("tabLabel", A),
        children: o
      }),
      r && /* @__PURE__ */ c.jsx("span", {
        ...j.getStyles("tabSection", A),
        "data-position": "right",
        children: r
      })
    ]
  });
});
vc.classes = Ar;
vc.displayName = "@mantine/core/TabsTab";
const Bl = "Tabs.Tab or Tabs.Panel component was rendered with invalid value or without value", Qb = {
  keepMounted: !0,
  keepMountedMode: "activity",
  orientation: "horizontal",
  loop: !0,
  activateTabWithKeyboard: !0,
  variant: "default",
  placement: "left"
}, sp = ze((e, { radius: t, color: n, autoContrast: o }) => ({ root: {
  "--tabs-radius": Ct(t),
  "--tabs-color": it(n, e),
  "--tabs-text-color": kr(o, e) ? Do({
    color: n,
    theme: e,
    autoContrast: o
  }) : void 0
} })), ht = ie((e) => {
  const t = Q("Tabs", Qb, e), { defaultValue: n, value: o, onChange: r, orientation: s, children: a, loop: i, id: l, activateTabWithKeyboard: u, allowTabDeactivation: f, variant: p, color: d, radius: m, inverted: g, placement: b, keepMounted: x, keepMountedMode: w, classNames: k, styles: C, unstyled: j, className: N, style: T, vars: A, autoContrast: v, mod: P, attributes: L, ...$ } = t, z = Mt(l), _ = h.useRef(/* @__PURE__ */ new Set()), B = lm(), V = h.useCallback((F, I) => {
    const O = _.current;
    I && !O.has(F) ? (O.add(F), B()) : !I && O.has(F) && (O.delete(F), B());
  }, []), [E, D] = et({
    value: o,
    defaultValue: n,
    finalValue: null,
    onChange: r
  }), M = De({
    name: "Tabs",
    props: t,
    classes: Ar,
    className: N,
    style: T,
    classNames: k,
    styles: C,
    unstyled: j,
    attributes: L,
    vars: A,
    varsResolver: sp
  });
  return /* @__PURE__ */ c.jsx(Zb, {
    value: {
      placement: b,
      value: E,
      orientation: s,
      id: z,
      loop: i,
      activateTabWithKeyboard: u,
      getTabId: rs(`${z}-tab`, Bl),
      getPanelId: rs(`${z}-panel`, Bl),
      onChange: D,
      allowTabDeactivation: f,
      variant: p,
      color: d,
      radius: m,
      inverted: g,
      keepMounted: x,
      keepMountedMode: w,
      unstyled: j,
      getStyles: M,
      mountedPanels: _,
      setMountedPanel: V
    },
    children: /* @__PURE__ */ c.jsx(ee, {
      id: z,
      variant: p,
      mod: [{
        orientation: s,
        inverted: s === "horizontal" && g,
        placement: s === "vertical" && b
      }, P],
      ...M("root"),
      ...$,
      children: a
    })
  });
});
ht.classes = Ar;
ht.varsResolver = sp;
ht.displayName = "@mantine/core/Tabs";
ht.Tab = vc;
ht.Panel = gc;
ht.List = mc;
const tt = ie((e) => {
  const t = Q([
    "Input",
    "InputWrapper",
    "TextInput"
  ], null, e);
  return /* @__PURE__ */ c.jsx(jt, {
    component: "input",
    ...t,
    __staticSelector: "TextInput"
  });
});
tt.classes = jt.classes;
tt.displayName = "@mantine/core/TextInput";
function dr(e, t) {
  for (const n of t) {
    if (n.value === e) return n;
    if (Array.isArray(n.children)) {
      const o = dr(e, n.children);
      if (o) return o;
    }
  }
  return null;
}
function us(e, t, n = []) {
  const o = dr(e, t);
  return o ? !Array.isArray(o.children) || o.children.length === 0 ? [o.value] : (o.children.forEach((r) => {
    Array.isArray(r.children) && r.children.length > 0 ? us(r.value, t, n) : n.push(r.value);
  }), n) : n;
}
function ap(e) {
  return e.reduce((t, n) => (Array.isArray(n.children) && n.children.length > 0 ? t.push(...ap(n.children)) : t.push(n.value), t), []);
}
function Qs(e, t, n = []) {
  const o = [];
  for (const r of e) if (Array.isArray(r.children) && r.children.length > 0) {
    const s = Qs(r.children, t, n);
    if (s.currentTreeChecked.length === r.children.length) {
      const a = s.currentTreeChecked.every((l) => l.checked), i = {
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
function ew(e, t, n) {
  return n.length === 0 ? !1 : n.includes(e) ? !0 : Qs(t, n).result.some((o) => o.value === e && o.checked);
}
const tw = Uu(ew);
function nw(e, t, n) {
  return n.length === 0 ? !1 : Qs(t, n).result.some((o) => o.value === e && o.indeterminate);
}
const ow = Uu(nw);
function ip(e, t, n, o = {}) {
  return t.forEach((r) => {
    o[r.value] = r.value in e ? e[r.value] : r.value === n, Array.isArray(r.children) && ip(e, r.children, n, o);
  }), o;
}
function rw(e, t, n) {
  if (n) return e;
  const o = [];
  return e.forEach((r) => o.push(...us(r, t))), Array.from(new Set(o));
}
function cp(e) {
  const t = [];
  for (const n of e)
    t.push(n.value), Array.isArray(n.children) && n.children.length > 0 && t.push(...cp(n.children));
  return t;
}
function lp({ initialSelectedState: e = [], expandedState: t, initialCheckedState: n = [], checkedState: o, initialExpandedState: r = {}, selectedState: s, multiple: a = !1, onNodeCollapse: i, onNodeExpand: l, onCheckedStateChange: u, onSelectedStateChange: f, onExpandedStateChange: p, onLoadChildren: d, checkStrictly: m = !1 } = {}) {
  const [g, b] = h.useState([]), [x, w] = et({
    value: t,
    defaultValue: r,
    finalValue: {},
    onChange: p
  }), [k, C] = et({
    value: s,
    defaultValue: e,
    finalValue: [],
    onChange: f
  }), [j, N] = et({
    value: o,
    defaultValue: n,
    finalValue: [],
    onChange: u
  }), [T, A] = h.useState(null), v = h.useRef(/* @__PURE__ */ new Set()), P = h.useRef(/* @__PURE__ */ new Set()), [L, $] = h.useState([]), [z, _] = h.useState({}), B = h.useCallback((q) => {
    w(ip(x, q, k)), N(rw(j, q, m)), b(q);
  }, [
    k,
    j,
    x,
    m
  ]), V = h.useCallback(async (q) => {
    if (d && !(v.current.has(q) || P.current.has(q))) {
      v.current.add(q), $(Array.from(v.current)), _((H) => {
        if (!(q in H)) return H;
        const Y = { ...H };
        return delete Y[q], Y;
      });
      try {
        await d(q), P.current.add(q);
      } catch (H) {
        const Y = H instanceof Error ? H : new Error(String(H));
        _((ue) => ({
          ...ue,
          [q]: Y
        }));
      } finally {
        v.current.delete(q), $(Array.from(v.current));
      }
    }
  }, [d]), E = h.useCallback((q) => {
    if (!d) return;
    const H = dr(q, g);
    H && H.hasChildren && !Array.isArray(H.children) && V(q);
  }, [
    d,
    g,
    V
  ]), D = h.useCallback((q) => {
    const H = {
      ...x,
      [q]: !x[q]
    };
    H[q] ? l?.(q) : i?.(q), H[q] && E(q), w(H);
  }, [
    i,
    l,
    x,
    E
  ]), M = h.useCallback((q) => {
    x[q] !== !1 && i?.(q), w({
      ...x,
      [q]: !1
    });
  }, [i, x]), F = h.useCallback((q) => {
    x[q] !== !0 && l?.(q), E(q), w({
      ...x,
      [q]: !0
    });
  }, [
    l,
    x,
    E
  ]), I = h.useCallback(() => {
    const q = { ...x };
    Object.keys(q).forEach((H) => {
      q[H] = !0, E(H);
    }), w(q);
  }, [x, E]), O = h.useCallback(() => {
    const q = { ...x };
    Object.keys(q).forEach((H) => {
      q[H] = !1;
    }), w(q);
  }, [x]), U = h.useCallback((q) => {
    if (!a)
      return k.includes(q) ? (A(null), []) : (A(q), [q]);
    if (k.includes(q))
      return A(null), k.filter((H) => H !== q);
    A(q), C([...k, q]);
  }, [k]), W = h.useCallback((q) => {
    A(q), C(a ? k.includes(q) ? k : [...k, q] : [q]);
  }, [k]), J = h.useCallback((q) => {
    T === q && A(null), C(k.filter((H) => H !== q));
  }, [k]), fe = h.useCallback(() => {
    C([]), A(null);
  }, []), oe = h.useCallback((q) => {
    if (m)
      j.includes(q) || N([...j, q]);
    else {
      const H = us(q, g);
      N(Array.from(/* @__PURE__ */ new Set([...j, ...H])));
    }
  }, [
    g,
    j,
    m
  ]), ne = h.useCallback((q) => {
    if (m) N(j.filter((H) => H !== q));
    else {
      const H = us(q, g);
      N(j.filter((Y) => !H.includes(Y)));
    }
  }, [
    g,
    j,
    m
  ]), de = h.useCallback(() => {
    N(m ? cp(g) : ap(g));
  }, [g, m]), X = h.useCallback(() => {
    N([]);
  }, []), K = h.useCallback(() => m ? j.map((q) => {
    const H = dr(q, g);
    return {
      checked: !0,
      indeterminate: !1,
      value: q,
      hasChildren: H ? Array.isArray(H.children) && H.children.length > 0 || !!H.hasChildren : !1
    };
  }) : Qs(g, j).result, [
    m,
    j,
    g
  ]), ce = h.useCallback((q) => m ? j.includes(q) : tw(q, g, j), [
    m,
    j,
    g
  ]), xe = h.useCallback((q) => m ? !1 : ow(q, g, j), [
    m,
    j,
    g
  ]), he = h.useCallback((q) => L.includes(q), [L]), Ee = h.useCallback((q) => z[q] || null, [z]), re = h.useCallback((q) => {
    P.current.delete(q), _((H) => {
      if (!(q in H)) return H;
      const Y = { ...H };
      return delete Y[q], Y;
    });
  }, []);
  return h.useMemo(() => ({
    checkStrictly: m,
    multiple: a,
    expandedState: x,
    selectedState: k,
    checkedState: j,
    anchorNode: T,
    initialize: B,
    toggleExpanded: D,
    collapse: M,
    expand: F,
    expandAllNodes: I,
    collapseAllNodes: O,
    setExpandedState: w,
    checkNode: oe,
    uncheckNode: ne,
    checkAllNodes: de,
    uncheckAllNodes: X,
    setCheckedState: N,
    toggleSelected: U,
    select: W,
    deselect: J,
    clearSelected: fe,
    setSelectedState: C,
    getCheckedNodes: K,
    isNodeChecked: ce,
    isNodeIndeterminate: xe,
    isNodeLoading: he,
    getNodeLoadError: Ee,
    loadNode: V,
    invalidateNode: re
  }), [
    m,
    a,
    x,
    k,
    j,
    T,
    B,
    D,
    M,
    F,
    I,
    O,
    w,
    oe,
    ne,
    de,
    X,
    N,
    U,
    W,
    J,
    fe,
    C,
    K,
    ce,
    xe,
    he,
    Ee,
    V,
    re
  ]);
}
function sw(e, t, n) {
  const o = dr(t, e);
  if (!o || !o.children) return !1;
  function r(s) {
    for (const a of s)
      if (a.value === n || a.children && r(a.children)) return !0;
    return !1;
  }
  return r(o.children);
}
function aw(e, t, n, o) {
  const r = t.getBoundingClientRect(), s = e.clientY - r.top, a = r.height;
  return n ? o ? s < a * 0.5 ? "before" : "inside" : s < a * 0.25 ? "before" : s > a * 0.75 ? "after" : "inside" : s < a * 0.5 ? "before" : "after";
}
const iw = {
  elementProps: {},
  dragHandleProps: void 0
};
function cw({ nodeValue: e, hasChildren: t, isExpanded: n, data: o, onDragDrop: r, dragStateRef: s, allowDrop: a, withDragHandle: i }) {
  const [l, u] = h.useState(!1);
  return h.useEffect(() => {
    if (!i || !l) return;
    const b = () => u(!1);
    return window.addEventListener("mouseup", b), () => window.removeEventListener("mouseup", b);
  }, [i, l]), r ? {
    elementProps: {
      draggable: i ? l : !0,
      onDragStart: (b) => {
        if (i && !l) return;
        b.stopPropagation(), b.dataTransfer.effectAllowed = "move", b.dataTransfer.setData("text/plain", e), s.current.draggedValue = e;
        const x = b.currentTarget, w = x.closest("[role=treeitem]");
        w && w.setAttribute("data-dragging", "true"), requestAnimationFrame(() => {
          x.setAttribute("data-dragging", "true");
        });
      },
      onDragOver: (b) => {
        const x = s.current.draggedValue;
        if (!x || x === e || sw(o, x, e)) return;
        const w = b.currentTarget, k = aw(b, w, t, n);
        if (a && !a({
          draggedNode: x,
          targetNode: e,
          position: k
        })) {
          const j = s.current.currentDropTarget;
          j && j !== w && j.removeAttribute("data-drag-over"), w.removeAttribute("data-drag-over"), s.current.currentDropTarget = null;
          return;
        }
        b.preventDefault(), b.stopPropagation(), b.dataTransfer.dropEffect = "move";
        const C = s.current.currentDropTarget;
        C && C !== w && C.removeAttribute("data-drag-over"), w.setAttribute("data-drag-over", k), s.current.currentDropTarget = w;
      },
      onDragLeave: (b) => {
        const x = b.currentTarget, w = b.relatedTarget;
        w && x.contains(w) || (x.removeAttribute("data-drag-over"), s.current.currentDropTarget === x && (s.current.currentDropTarget = null));
      },
      onDrop: (b) => {
        b.preventDefault(), b.stopPropagation();
        const x = b.currentTarget, w = x.getAttribute("data-drag-over");
        x.removeAttribute("data-drag-over");
        const k = s.current.draggedValue;
        if (k && w && k !== e) {
          const C = {
            draggedNode: k,
            targetNode: e,
            position: w
          };
          (!a || a(C)) && r(C);
        }
        s.current.draggedValue = null, s.current.currentDropTarget = null;
      },
      onDragEnd: (b) => {
        const x = b.currentTarget;
        x.removeAttribute("data-dragging");
        const w = x.closest("[role=treeitem]");
        w && w.removeAttribute("data-dragging");
        const k = s.current.currentDropTarget;
        k && k.removeAttribute("data-drag-over"), s.current.draggedValue = null, s.current.currentDropTarget = null, i && u(!1);
      }
    },
    dragHandleProps: i ? { onMouseDown: () => u(!0) } : void 0
  } : iw;
}
function Vl(e, t, n) {
  if (!e || !t) return [];
  const o = n.indexOf(e), r = n.indexOf(t), s = Math.min(o, r), a = Math.max(o, r);
  return n.slice(s, a + 1);
}
function lw(e, t) {
  for (let n = e; n && n !== t; ) {
    if (n.style.display === "none") return !1;
    n = n.parentElement;
  }
  return !0;
}
function yc({ node: e, getStyles: t, rootIndex: n, controller: o, expandOnClick: r, selectOnClick: s, isSubtree: a, level: i = 1, renderNode: l, flatValues: u, allowRangeSelection: f, expandOnSpace: p, checkOnSpace: d, keepMounted: m, onDragDrop: g, allowDrop: b, withDragHandle: x, dragStateRef: w, data: k }) {
  const C = h.useRef(null), j = Array.isArray(e.children) && e.children.length > 0, N = !!e.hasChildren && !j, T = j || N, A = o.isNodeLoading(e.value), v = o.getNodeLoadError(e.value), P = o.expandedState[e.value] || !1, L = (e.children || []).map((M) => /* @__PURE__ */ c.jsx(yc, {
    node: M,
    flatValues: u,
    getStyles: t,
    rootIndex: void 0,
    level: i + 1,
    controller: o,
    expandOnClick: r,
    isSubtree: !0,
    renderNode: l,
    selectOnClick: s,
    allowRangeSelection: f,
    expandOnSpace: p,
    checkOnSpace: d,
    keepMounted: m,
    onDragDrop: g,
    allowDrop: b,
    withDragHandle: x,
    dragStateRef: w,
    data: k
  }, M.value)), { elementProps: $, dragHandleProps: z } = cw({
    nodeValue: e.value,
    hasChildren: T,
    isExpanded: P,
    data: k,
    onDragDrop: g,
    dragStateRef: w,
    allowDrop: b,
    withDragHandle: x
  }), _ = (M) => {
    if (M.nativeEvent.code === "ArrowRight")
      if (M.stopPropagation(), M.preventDefault(), P) {
        const F = M.currentTarget.querySelector("[role=treeitem]");
        F?.setAttribute("data-focus-ring", "true"), F?.focus();
      } else o.expand(e.value);
    if (M.nativeEvent.code === "ArrowLeft") {
      if (M.stopPropagation(), M.preventDefault(), P && T) o.collapse(e.value);
      else if (a) {
        const F = ar(M.currentTarget, "[role=treeitem]");
        F?.setAttribute("data-focus-ring", "true"), F?.focus();
      }
    }
    if (M.nativeEvent.code === "ArrowDown" || M.nativeEvent.code === "ArrowUp") {
      const F = ar(M.currentTarget, "[data-tree-root]");
      if (!F) return;
      M.stopPropagation(), M.preventDefault();
      const I = Array.from(F.querySelectorAll("[role=treeitem]")).filter((J) => lw(J, F)), O = I.indexOf(M.currentTarget);
      if (O === -1) return;
      const U = M.nativeEvent.code === "ArrowDown" ? O + 1 : O - 1, W = I[U];
      if (W?.setAttribute("data-focus-ring", "true"), W?.focus(), M.shiftKey) {
        const J = I[U];
        J && o.setSelectedState(Vl(o.anchorNode, J.dataset.value, u));
      }
    }
    M.nativeEvent.code === "Space" && (p && (M.stopPropagation(), M.preventDefault(), o.toggleExpanded(e.value)), d && (M.stopPropagation(), M.preventDefault(), o.isNodeChecked(e.value) ? o.uncheckNode(e.value) : o.checkNode(e.value)));
  }, B = (M) => {
    M.stopPropagation(), f && M.shiftKey && o.anchorNode ? (o.setSelectedState(Vl(o.anchorNode, e.value, u)), C.current?.focus()) : (r && o.toggleExpanded(e.value), s && o.select(e.value), C.current?.focus());
  }, V = o.selectedState.includes(e.value), E = {
    ...t("label"),
    onClick: B,
    "data-selected": V || void 0,
    "data-value": e.value,
    ...$
  }, D = P && A && L.length === 0;
  return /* @__PURE__ */ c.jsxs("li", {
    ...t("node", { style: { "--label-offset": `calc(var(--level-offset) * ${i - 1})` } }),
    role: "treeitem",
    "aria-selected": V,
    "data-value": e.value,
    "data-selected": V || void 0,
    "data-level": i,
    tabIndex: n === 0 ? 0 : -1,
    onKeyDown: _,
    onBlur: (M) => {
      M.currentTarget.contains(M.relatedTarget) || M.currentTarget.removeAttribute("data-focus-ring");
    },
    ref: C,
    children: [
      typeof l == "function" ? l({
        node: e,
        level: i,
        selected: V,
        isRoot: i === 1,
        tree: o,
        expanded: P,
        hasChildren: T,
        isLoading: A,
        loadError: v,
        elementProps: E,
        dragHandleProps: z
      }) : /* @__PURE__ */ c.jsx("div", {
        ...E,
        children: e.label
      }),
      D && /* @__PURE__ */ c.jsx(ee, {
        component: "ul",
        role: "group",
        ...t("subtree"),
        "data-level": i,
        children: /* @__PURE__ */ c.jsx("li", {
          ...t("node", { style: { "--label-offset": `calc(var(--level-offset) * ${i})` } }),
          children: /* @__PURE__ */ c.jsx("div", {
            ...t("label"),
            children: /* @__PURE__ */ c.jsx(zh, {
              size: 16,
              style: { marginInlineStart: 4 }
            })
          })
        })
      }),
      m && L.length > 0 ? /* @__PURE__ */ c.jsx(h.Activity, {
        mode: P ? "visible" : "hidden",
        children: /* @__PURE__ */ c.jsx(ee, {
          component: "ul",
          role: "group",
          ...t("subtree"),
          "data-level": i,
          children: L
        })
      }) : P && L.length > 0 && /* @__PURE__ */ c.jsx(ee, {
        component: "ul",
        role: "group",
        ...t("subtree"),
        "data-level": i,
        children: L
      })
    ]
  });
}
yc.displayName = "@mantine/core/TreeNode";
var up = {
  root: "m_f698e191",
  subtree: "m_75f3ecf",
  node: "m_f6970eb1",
  label: "m_dc283425",
  flatLine: "m_c03b303c",
  flatLineClosing: "m_bf7448d9"
};
function dp(e) {
  return e.reduce((t, n) => (t.push(n.value), n.children && t.push(...dp(n.children)), t), []);
}
const uw = {
  expandOnClick: !0,
  allowRangeSelection: !0,
  expandOnSpace: !0
}, fp = ze((e, { levelOffset: t }) => ({ root: { "--level-offset": sr(t) } })), ea = ie((e) => {
  const t = Q("Tree", uw, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, data: l, expandOnClick: u, tree: f, renderNode: p, selectOnClick: d, clearSelectionOnOutsideClick: m, allowRangeSelection: g, expandOnSpace: b, levelOffset: x, checkOnSpace: w, keepMounted: k, onDragDrop: C, allowDrop: j, withDragHandle: N, withLines: T, attributes: A, ref: v, ...P } = t, L = lp(), $ = f || L, z = h.useRef({
    draggedValue: null,
    currentDropTarget: null
  }), _ = De({
    name: "Tree",
    classes: up,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: A,
    vars: i,
    varsResolver: fp
  }), B = Ou(() => m && $.clearSelected()), V = We(v, B), E = h.useMemo(() => dp(l), [l]);
  h.useEffect(() => {
    $.initialize(l);
  }, [l]);
  const D = l.map((M, F) => /* @__PURE__ */ c.jsx(yc, {
    node: M,
    getStyles: _,
    rootIndex: F,
    expandOnClick: u,
    selectOnClick: d,
    controller: $,
    renderNode: p,
    flatValues: E,
    allowRangeSelection: g,
    expandOnSpace: b,
    checkOnSpace: w,
    keepMounted: k,
    onDragDrop: C,
    allowDrop: j,
    withDragHandle: N,
    dragStateRef: z,
    data: l
  }, M.value));
  return /* @__PURE__ */ c.jsx(ee, {
    component: "ul",
    ref: V,
    ..._("root"),
    ...P,
    role: "tree",
    "aria-multiselectable": $.multiple,
    "data-tree-root": !0,
    "data-with-lines": T || void 0,
    children: D
  });
});
ea.displayName = "@mantine/core/Tree";
ea.classes = up;
ea.varsResolver = fp;
function ta() {
  window.location.pathname !== "/login.html" && window.location.replace("/login.html");
}
function $e(e) {
  return e.layers ?? [];
}
function Pe(e) {
  return e.version ?? 0;
}
class Be extends Error {
  code;
  details;
  constructor(t, n, o) {
    super(n), this.name = "ApiError", this.code = t, this.details = o;
  }
}
async function Se(e, t) {
  const n = await fetch(e, t);
  if (n.status === 401)
    throw ta(), new Be("unauthorized", "this server needs an access token", null);
  if (!n.ok) {
    let o = `http${n.status}`, r = n.statusText, s = null;
    try {
      const a = await n.json();
      a?.error && (o = a.error.code ?? o, r = a.error.message ?? r, s = a.error.details ?? null);
    } catch {
    }
    throw new Be(o, r, s);
  }
  if (n.status !== 204)
    return await n.json();
}
async function pp(e = "", t = 200) {
  const n = new URLSearchParams({ limit: String(t) });
  e && n.set("query", e);
  const o = await Se(
    `/api/projects?${n.toString()}`
  );
  return { projects: o.projects, unreadable: o.unreadable ?? [] };
}
async function dw(e = 8) {
  return (await Se(
    `/api/projects/recent?limit=${e}`
  )).projects;
}
async function fw(e) {
  return Se(`/api/projects/${encodeURIComponent(e)}`);
}
function hp(e) {
  return `/api/projects/${encodeURIComponent(e)}/thumbnail.png`;
}
async function pw(e, t, n, o, r) {
  return Se("/api/projects", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ id: e, width: t, height: n, background: o, name: r })
  });
}
async function hw(e, t) {
  return Se(
    `/api/projects/${encodeURIComponent(e)}/rename`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ name: t })
    }
  );
}
async function mw(e, t) {
  return Se(
    `/api/projects/${encodeURIComponent(e)}/duplicate`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ id: t })
    }
  );
}
async function gw(e) {
  return Se(`/api/projects/${encodeURIComponent(e)}`, {
    method: "DELETE"
  });
}
async function Vo(e) {
  return Se(`/api/projects/${encodeURIComponent(e)}/document`);
}
async function vw(e, t) {
  return (await Se(
    `/api/projects/${encodeURIComponent(e)}/recover-lock`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ expectedPid: t })
    }
  )).unlocked;
}
async function na(e, t, n) {
  const o = await fetch(e, { ...t, method: t?.method ?? "GET" });
  if (o.status === 404 || o.status === 405) return n;
  if (o.status === 401)
    throw ta(), new Be("unauthorized", "this server needs an access token", null);
  if (!o.ok) {
    let r = `http${o.status}`, s = o.statusText, a = null;
    try {
      const i = await o.json();
      r = i?.error?.code ?? r, s = i?.error?.message ?? s, a = i?.error?.details ?? null;
    } catch {
    }
    throw new Be(r, s, a);
  }
  return await o.json();
}
async function yw() {
  return na("/api/open-tabs", void 0, { projects: [], active: null });
}
async function bw(e) {
  await na("/api/open-tabs", {
    method: "PUT",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(e)
  }, null);
}
async function mp(e) {
  return (await na(
    `/api/projects/${encodeURIComponent(e)}/close`,
    { method: "POST", headers: { "content-type": "application/json" }, body: "{}" },
    { closed: !1 }
  )).closed;
}
async function ww(e, t = 100) {
  const n = new URLSearchParams({ tail: String(t) });
  return Se(`/api/projects/${encodeURIComponent(e)}/history?${n.toString()}`);
}
async function no(e, t, n, o = !1) {
  return Se(
    `/api/projects/${encodeURIComponent(e)}/operations?includeDocument=true`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        operation: t,
        expectedVersion: n,
        dryRun: o,
        actor: { kind: "human", name: "reference UI" }
      })
    }
  );
}
async function xw(e, t, n, o) {
  return Se(
    `/api/projects/${encodeURIComponent(e)}/operation-batches?includeDocument=true`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        expectedVersion: o,
        label: t,
        commands: n,
        actor: { kind: "human", name: "reference UI" }
      })
    }
  );
}
const gp = ["bar", "column", "line", "area", "pie", "donut", "scatter"], Sw = ["chart", "table", "qr"], Cw = {
  chart: "assemblash.chart",
  table: "assemblash.table",
  qr: "assemblash.qr"
};
async function jw(e, t, n) {
  return Se(
    `/api/projects/${encodeURIComponent(e)}/generated-layers`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        ...t,
        centered: !0,
        expectedVersion: n,
        actor: { kind: "human", name: "reference UI" }
      })
    }
  );
}
async function Hl(e, t, n, o) {
  return Se(
    `/api/projects/${encodeURIComponent(e)}/generated-layers/${encodeURIComponent(t)}`,
    {
      method: "PUT",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        ...n,
        expectedVersion: o,
        actor: { kind: "human", name: "reference UI" }
      })
    }
  );
}
function kw(e) {
  if (e.type !== "svg") return null;
  const t = e;
  for (const n of Sw) {
    const o = t[Cw[n]];
    if (o && typeof o == "object" && !Array.isArray(o)) {
      const r = o.spec;
      if (r && typeof r == "object" && !Array.isArray(r))
        return { kind: n, spec: r };
    }
  }
  return null;
}
async function Ew(e) {
  return Se(`/api/projects/${encodeURIComponent(e)}/undo`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ actor: { kind: "human", name: "reference UI" } })
  });
}
async function Rw(e) {
  return Se(`/api/projects/${encodeURIComponent(e)}/redo`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ actor: { kind: "human", name: "reference UI" } })
  });
}
async function Nw(e, t, n, o = {}) {
  const r = { name: t, scale: n };
  for (const s of ["format", "quality", "pages", "print"])
    o[s] !== void 0 && (r[s] = o[s]);
  return Se(`/api/projects/${encodeURIComponent(e)}/export`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(r)
  });
}
async function Tw() {
  const e = await na("/api/page-sets", void 0, { pageSets: [] });
  return Array.isArray(e.pageSets) ? e.pageSets.filter((t) => typeof t == "string") : [];
}
async function Pw(e) {
  return Se(`/api/page-sets/${encodeURIComponent(e)}`);
}
async function Aw() {
  await Se("/api/shutdown", { method: "POST" });
}
async function Mw() {
  return Se("/api/version");
}
async function Iw() {
  return Se("/api/agent-access");
}
async function Dw() {
  return Se("/api/agent-sessions");
}
async function Lw() {
  return Se("/api/update-status");
}
async function Ow(e) {
  return Se("/api/update-consent", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ updateCheck: e })
  });
}
async function bc(e, t) {
  const n = await fetch(
    `/api/projects/${encodeURIComponent(e)}/assets?filename=${encodeURIComponent(t.name)}`,
    {
      method: "POST",
      headers: { "content-type": t.type || "application/octet-stream" },
      body: t
    }
  );
  if (n.status === 401)
    throw ta(), new Be("unauthorized", "this server needs an access token", null);
  if (!n.ok) {
    let o = `http${n.status}`, r = n.statusText;
    try {
      const s = await n.json();
      o = s?.error?.code ?? o, r = s?.error?.message ?? r;
    } catch {
    }
    throw new Be(o, r, null);
  }
  return await n.json();
}
const $w = ["fill", "contain", "cover"], Ul = 8;
function vp(e) {
  if (e.type !== "shape") return null;
  const t = e.shape;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t.kind;
    if (typeof n == "string") return n;
  }
  return null;
}
function zw(e) {
  if (e.type !== "shape") return 0;
  const t = e.shape;
  if (t && typeof t == "object") {
    const n = t.cornerRadius;
    if (typeof n == "number") return n;
  }
  return 0;
}
const _w = [
  "normal",
  "multiply",
  "screen",
  "overlay",
  "darken",
  "lighten",
  "hard-light",
  "soft-light",
  "difference",
  "exclusion",
  "hue",
  "saturation",
  "color",
  "luminosity"
], Wl = [
  "brightness",
  "contrast",
  "saturation",
  "blur",
  "grain",
  "dropShadow",
  "hueRotate",
  "invert"
];
function Fw(e) {
  const t = (n) => {
    const o = e[n];
    return typeof o == "number" ? [{ name: n, value: o, kind: "number" }] : [];
  };
  switch (e.type) {
    case "hueRotate":
      return t("degrees");
    case "brightness":
    case "invert":
    case "contrast":
    case "saturation":
    case "grain":
      return t("amount");
    case "blur":
      return t("radius");
    case "dropShadow": {
      const n = e.color;
      return [
        ...t("dx"),
        ...t("dy"),
        ...t("blur"),
        // A colour input cannot hold the alpha this effect's default carries
        // (`#00000080`), and silently dropping it would change the picture
        // on the first edit, so the colour is typed as text.
        ...typeof n == "string" ? [{ name: "color", value: n, kind: "color" }] : []
      ];
    }
    default:
      return [];
  }
}
function Bw(e) {
  switch (e) {
    case "invert":
      return { type: "invert", amount: 0 };
    case "hueRotate":
      return { type: "hueRotate", degrees: 0 };
    case "blur":
      return { type: "blur", radius: 0 };
    case "grain":
      return { type: "grain", amount: 0, seed: 1, scale: 1 };
    case "dropShadow":
      return { type: "dropShadow", dx: 4, dy: 4, blur: 6, color: "#00000080" };
    default:
      return { type: e, amount: 1 };
  }
}
async function Vw(e) {
  return (await Se(
    `/api/projects/${encodeURIComponent(e)}/presets`
  )).presets;
}
function Hw(e) {
  const t = {
    opacity: e.opacity ?? 1,
    blendMode: e.blendMode ?? "normal",
    effects: e.effects ?? []
  };
  return e.type === "text" && (t.fontFamily = e.fontFamily, t.fontSize = e.fontSize, t.color = e.color ?? "#000000", t.align = e.align ?? "left", t.lineHeight = e.lineHeight ?? 1.2, t.paragraphSpacing = e.paragraphSpacing ?? 0), e.type === "shape" && (e.fill && (t.fill = e.fill), e.stroke && (t.stroke = e.stroke)), t;
}
async function Uw(e, t) {
  return (await Se(
    `/api/projects/${encodeURIComponent(e)}/variants/csv`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ csv: t })
    }
  )).variants;
}
async function Ww(e) {
  return Se(`/api/projects/${encodeURIComponent(e)}/slots`);
}
async function qw(e, t, n = 1, o) {
  return Se(
    `/api/projects/${encodeURIComponent(e)}/variants`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ variants: t, scale: n, preview: o })
    }
  );
}
function ei(e, t, n = "png") {
  return `/api/projects/${encodeURIComponent(e)}/exports/${encodeURIComponent(t)}.${n}`;
}
async function Kw() {
  return (await Se("/api/fonts")).families;
}
function ti(e, t = "Aa Bb 0123") {
  return `/api/fonts/specimen.png?${new URLSearchParams({
    family: e.family,
    weight: String(e.weight),
    style: e.style,
    hash: e.hash,
    sample: t
  }).toString()}`;
}
async function Xw() {
  return (await Se(
    "/catalogue-specimens/manifest.json"
  )).families;
}
async function Yw() {
  const e = await Se("/api/fonts");
  return { families: e.families ?? [], faces: e.faces ?? [] };
}
async function Gw(e) {
  return Se(
    `/api/fonts?filename=${encodeURIComponent(e.name)}`,
    {
      method: "POST",
      headers: { "content-type": e.type || "application/octet-stream" },
      body: e
    }
  );
}
async function Jw(e) {
  return Se(
    `/api/fonts/${encodeURIComponent(e)}`,
    { method: "DELETE" }
  );
}
async function Zw() {
  return Se("/api/fonts/catalogue");
}
async function ql(e) {
  return Se("/api/fonts/install", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ pack: e })
  });
}
function Qw(e, t) {
  return `/api/projects/${encodeURIComponent(e)}/preview.svg?v=${t}`;
}
async function Pn(e, t) {
  return URL.createObjectURL(await Mr(e, t));
}
function yp(e) {
  return typeof e == "object" && e !== null && e.name === "AbortError";
}
async function Mr(e, t) {
  const n = t ? await fetch(e, { signal: t }) : await fetch(e);
  if (n.status === 401)
    throw ta(), new Be("unauthorized", "this server needs an access token", null);
  if (!n.ok) {
    let o = `http${n.status}`, r = n.statusText, s = null;
    try {
      const a = await n.json();
      a?.error && (o = a.error.code ?? o, r = a.error.message ?? r, s = a.error.details ?? null);
    } catch {
    }
    throw new Be(o, r, s);
  }
  return await n.blob();
}
function fr(e, t, n = 1, o) {
  const r = new URLSearchParams({ scale: String(n), v: String(t) });
  return o?.only?.length && r.set("only", o.only.join(",")), o?.exclude?.length && r.set("exclude", o.exclude.join(",")), o?.region && (r.set("x", String(o.region.x)), r.set("y", String(o.region.y)), r.set("w", String(o.region.w)), r.set("h", String(o.region.h))), o?.encode && r.set("encode", o.encode), `/api/projects/${encodeURIComponent(e)}/preview.png?${r.toString()}`;
}
async function bp(e, t, n) {
  const o = new URLSearchParams({ id: t, width: String(n) });
  return Se(
    `/api/projects/${encodeURIComponent(e)}/text-layout?${o.toString()}`
  );
}
function Ve(e, t = null, n = 0, o = []) {
  for (const r of e)
    o.push({ layer: r, parent: t, depth: n }), r.type === "group" && Ve(r.children ?? [], r.id, n + 1, o);
  return o;
}
function pr(e) {
  return !e.protected && !e.readOnly && !e.locked;
}
function ds(e) {
  return e.protected ? "protected — no tool can change this layer" : e.readOnly ? "read-only — inspectable but never mutable" : e.locked ? "locked — unlock it to make changes" : null;
}
function Kl(e) {
  return !e.includes("'") && !/[\r\n]/.test(e) ? `'${e}'` : JSON.stringify(e);
}
function ex(e) {
  const t = ["mcp", "--workspace", e.workspace], n = JSON.stringify(
    { mcpServers: { assemblash: { command: e.executable, args: t } } },
    null,
    2
  ), o = [
    "[mcp_servers.assemblash]",
    `command = ${Kl(e.executable)}`,
    `args = [${t.map(Kl).join(", ")}]`
  ].join(`
`);
  return [
    { id: "json", title: y("agents.jsonTitle"), hint: y("agents.jsonHint"), text: n },
    { id: "codex", title: y("agents.codexTitle"), hint: y("agents.codexHint"), text: o },
    { id: "url", title: y("agents.urlTitle"), hint: y("agents.urlHint"), text: e.mcpUrl }
  ];
}
async function tx(e) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(e);
    return;
  }
  const t = document.createElement("textarea");
  t.value = e, t.setAttribute("readonly", ""), t.style.position = "fixed", t.style.opacity = "0", document.body.append(t), t.select();
  const n = document.execCommand("copy");
  if (t.remove(), !n) throw new Error(y("agents.copyRefused"));
}
const Xl = "assemblash-agent-hint-v1";
function nx({
  host: e,
  controller: t
}) {
  _e();
  const [n, o] = h.useState(null), [r, s] = h.useState(!1), a = h.useRef(e);
  a.current = e, h.useEffect(() => (t.current = (l) => {
    o(l), s(!0);
  }, () => {
    t.current = null;
  }), [t]);
  const i = n === null ? [] : ex(n);
  return /* @__PURE__ */ c.jsxs(
    ct,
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
        /* @__PURE__ */ c.jsx(Hn, { align: "center", justify: "between", gap: "3", mb: "md", children: /* @__PURE__ */ c.jsxs("div", { children: [
          /* @__PURE__ */ c.jsx(te, { component: "p", size: "xs", fw: 600, mb: 4, style: { letterSpacing: "0.08em" }, children: y("agents.protocol") }),
          /* @__PURE__ */ c.jsx(Xc, { order: 2, size: "h2", m: 0, children: y("agents.dialogTitle") })
        ] }) }),
        /* @__PURE__ */ c.jsx(te, { component: "p", size: "sm", c: "dimmed", mb: "sm", children: y("agents.introLocal") }),
        /* @__PURE__ */ c.jsx(te, { component: "p", size: "sm", c: "dimmed", mb: "md", children: y("agents.introConfig") }),
        /* @__PURE__ */ c.jsxs("p", { id: "agents-token", hidden: n?.tokenRequired !== !0, children: [
          y("agents.tokenBeforeCommand"),
          " ",
          /* @__PURE__ */ c.jsx("code", { children: "assemblash token show" }),
          " ",
          y("agents.tokenBetweenCommands"),
          " ",
          /* @__PURE__ */ c.jsx("code", { children: "Authorization: Bearer <token>" }),
          y("agents.tokenAfterCommand")
        ] }),
        /* @__PURE__ */ c.jsx(me, { id: "agents-blocks", gap: "md", children: i.map((l) => /* @__PURE__ */ c.jsxs(me, { component: "section", className: "agent-block", "data-block": l.id, gap: "xs", children: [
          /* @__PURE__ */ c.jsxs(Hn, { align: "center", justify: "between", gap: "md", my: "sm", children: [
            /* @__PURE__ */ c.jsx(Xc, { order: 3, size: "h4", m: 0, children: l.title }),
            /* @__PURE__ */ c.jsxs(
              ae,
              {
                size: "xs",
                variant: "light",
                className: "agent-copy",
                onClick: () => {
                  tx(l.text).then(
                    () => a.current.say(y("agents.copied", { title: l.title })),
                    (u) => a.current.say(
                      y("agents.copyError", { error: String(u) }),
                      "error"
                    )
                  );
                },
                children: [
                  /* @__PURE__ */ c.jsx("i", { className: "ph ph-copy", "aria-hidden": "true" }),
                  " ",
                  y("agents.copyButton")
                ]
              }
            )
          ] }),
          /* @__PURE__ */ c.jsx(te, { component: "p", size: "xs", c: "dimmed", mb: "xs", children: l.hint }),
          /* @__PURE__ */ c.jsx("pre", { className: "agents-config", children: /* @__PURE__ */ c.jsx("code", { children: l.text }) })
        ] }, l.id)) }),
        /* @__PURE__ */ c.jsx(Hn, { justify: "flex-end", gap: "md", mt: "lg", children: /* @__PURE__ */ c.jsx(ae, { id: "agents-done", onClick: () => s(!1), children: y("common.done") }) })
      ]
    }
  );
}
function ox(e) {
  const t = document.createElement("div");
  t.dataset.island = "agents", document.body.append(t);
  const n = { current: null };
  Ue("agents", t, /* @__PURE__ */ c.jsx(nx, { host: e, controller: n }));
  async function o() {
    try {
      const s = await Iw();
      n.current?.(s);
    } catch (s) {
      const a = s instanceof Be ? s.message : String(s);
      e.say(y("agents.openError", { error: a }), "error");
      return;
    }
  }
  function r() {
    let s = !1;
    try {
      s = window.localStorage.getItem(Xl) !== null, window.localStorage.setItem(Xl, "shown");
    } catch {
    }
    s || o();
  }
  return { open: o, offerOnFirstRun: r };
}
const wp = [
  { id: "png", label: "PNG", detail: "export.pngDetail", icon: "ph-image" },
  { id: "svg", label: "SVG", detail: "export.svgDetail", icon: "ph-file-svg" },
  { id: "pdf", label: "PDF", detail: "export.pdfDetail", icon: "ph-file-pdf" },
  { id: "jpeg", label: "JPEG", detail: "export.jpegDetail", icon: "ph-file-jpg" },
  { id: "webp", label: "WebP", detail: "export.webpDetail", icon: "ph-file-image" }
];
function rx(e) {
  return e === "jpeg" ? "jpg" : e;
}
const Ra = 90;
function xp(e) {
  const t = e.canvas.bleed;
  return t ? [t.top, t.right, t.bottom, t.left].some((n) => typeof n == "number" && n > 0) : !1;
}
function sx(e, t) {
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
      return e.pageSet && (n.pages = e.pageSet), e.print && xp(t) && (n.print = !0), n;
    }
  }
}
function ax(e, t, n, o) {
  if (e === "svg")
    return {
      url: Qw(t, Pe(n)),
      filename: `${o}.svg`
    };
  const r = rx(e);
  return { url: ei(t, o, r), filename: `${o}.${r}` };
}
const Na = [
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
function Xo(e, t) {
  const n = e.canvas.width, o = e.canvas.height, r = t.longEdge === null ? 1 : t.longEdge / Math.max(n, o);
  return {
    width: Math.max(1, Math.round(n * r)),
    height: Math.max(1, Math.round(o * r)),
    scale: r
  };
}
const ix = {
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
function Yl(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function On(e, t = "?") {
  return typeof e == "string" && e.length > 0 ? e : t;
}
function Sp(e) {
  const t = ix[e.code];
  if (t) return y(t);
  const n = Yl(e.details);
  switch (e.code) {
    case "pageSetNotFound":
      return y("refusals.pageSetNotFound", { set: On(n.name) });
    case "pageSetMalformed":
      return y("refusals.pageSetMalformed", { set: On(n.set) });
    case "pageSetMemberMissing": {
      const r = (Array.isArray(n.missing) ? n.missing : []).map((s) => On(Yl(s).name)).join(", ");
      return y("refusals.pageSetMemberMissing", { set: On(n.set), names: r || "?" });
    }
    case "pageSetLoop": {
      const o = Array.isArray(n.chain) ? n.chain.map((r) => On(r)) : [];
      return y("refusals.pageSetLoop", { set: o[0] ?? "?", chain: o.join(" → ") || "?" });
    }
    case "pageSetDuplicatePage": {
      const o = (r) => typeof r == "number" ? String(r + 1) : "?";
      return y("refusals.pageSetDuplicatePage", {
        set: On(n.set),
        project: On(n.project),
        first: o(n.first),
        second: o(n.second)
      });
    }
    default:
      return null;
  }
}
function cx(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function Gl(e) {
  return e.trim().toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "assemblash-export";
}
function Jl(e) {
  return e < 1024 ? y("export.bytes", { count: je(e) }) : e < 1024 * 1024 ? `${je(Math.round(e / 102.4) / 10)} KB` : `${je(Math.round(e / (1024 * 1024) * 10) / 10)} MB`;
}
function Ta(e) {
  return wp.find((t) => t.id === e)?.label ?? e.toUpperCase();
}
function lx(e) {
  return e instanceof Be ? Sp(e) ?? `${e.message} (${e.code})` : y("errors.unexpected", { message: String(e) });
}
function ux({ host: e, controller: t }) {
  const [n, o] = h.useState("png"), [r, s] = h.useState("8k"), [a, i] = h.useState(Ra), [l, u] = h.useState(!1), [f, p] = h.useState(!1), [d, m] = h.useState("assemblash-export"), [g, b] = h.useState(null), [x, w] = h.useState(null), [k, C] = h.useState(!1), [j, N] = h.useState(!1), [T, A] = h.useState(null);
  _e();
  const v = h.useRef(null), P = e.document(), L = e.pageSet(), $ = n === "svg", z = P ? xp(P) : !1, _ = n === "pdf" && f && L !== null, B = Na.find((O) => O.id === r) ?? Na[0];
  function V() {
    v.current && URL.revokeObjectURL(v.current), v.current = null, A(null), w(null), b(null);
  }
  function E() {
    const O = e.document();
    if (!O) return y("export.noProject");
    if (_ && L) return y("export.pageSetSummary", { count: je(L.count), set: L.set });
    const U = $ ? { width: O.canvas.width, height: O.canvas.height } : Xo(O, B), W = `${je(U.width)} × ${je(U.height)}`;
    return n === "svg" ? `${W} ${y("export.svgSummary")}` : n === "png" ? `${W} ${y("export.pngSummary")}` : `${W} ${y("export.rasterSummary", { format: Ta(n) })}`;
  }
  h.useEffect(() => {
    const O = () => {
      const U = e.document(), W = e.project();
      if (!U || !W) {
        e.say(y("export.projectRequired"), "error");
        return;
      }
      V(), m(Gl(U.name ?? W)), o("png"), s("8k"), i(Ra), u(!1), p(!1), N(!0);
    };
    return t.current = O, window.addEventListener("assemblash:export-open", O), () => {
      window.removeEventListener("assemblash:export-open", O), t.current = null, v.current && URL.revokeObjectURL(v.current);
    };
  }, [t, e]);
  function D(O) {
    O !== n && (V(), o(O), O === "pdf" && s("original"));
  }
  async function M(O) {
    if (O.preventDefault(), !O.currentTarget.reportValidity()) return;
    const U = e.project(), W = e.document();
    if (!U || !W) return;
    const J = n, fe = J === "svg" ? { width: W.canvas.width, height: W.canvas.height, scale: 1 } : Xo(W, B), oe = Gl(d);
    m(oe);
    const ne = ax(J, U, W, oe), de = sx({
      format: J,
      quality: a,
      print: l,
      pageSet: _ && L ? L.set : null
    }, W), X = Ta(J);
    await e.guard(y("export.openButton"), async () => {
      V(), C(!0);
      try {
        const K = J === "svg" ? { width: fe.width, height: fe.height, bytes: 0, pages: void 0 } : await Nw(U, oe, fe.scale, de), ce = await Mr(ne.url);
        v.current = URL.createObjectURL(ce), A({ url: v.current, filename: ne.filename });
        const xe = J === "svg" ? ce.size : K.bytes;
        K.pages !== void 0 ? (w(y("export.readyPages", { format: X, pages: je(K.pages), size: Jl(xe) })), e.say(y("export.exportedPages", { pages: je(K.pages), format: X }))) : (w(`${je(K.width)} × ${je(K.height)} ${y("export.ready", { format: X, size: Jl(xe) })}`), e.say(y("export.exported", { width: je(K.width), height: je(K.height), format: X })));
      } catch (K) {
        throw b({ code: K instanceof Be ? K.code : "unexpected", text: lx(K) }), K;
      } finally {
        C(!1);
      }
    });
  }
  const F = k ? _ && L ? y("export.pageSetSummary", { count: je(L.count), set: L.set }) : y("export.renderingSize", {
    width: je($ || !P ? P?.canvas.width ?? 0 : Xo(P, B).width),
    height: je($ || !P ? P?.canvas.height ?? 0 : Xo(P, B).height)
  }) : x ?? (g ? "" : E()), I = () => {
    N(!1), V();
  };
  return /* @__PURE__ */ c.jsx(ct, { id: "export-dialog", "data-state": j ? "open" : "closed", opened: j, onClose: I, title: null, withCloseButton: !1, centered: !0, size: "lg", withinPortal: !1, keepMounted: !0, children: /* @__PURE__ */ c.jsx("div", { className: "export-mantine-root", children: /* @__PURE__ */ c.jsx("form", { id: "export-form", onSubmit: (O) => {
    M(O);
  }, children: /* @__PURE__ */ c.jsxs(me, { gap: "md", children: [
    /* @__PURE__ */ c.jsxs(Ne, { justify: "space-between", align: "flex-start", children: [
      /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsx(te, { size: "xs", c: "dimmed", children: y("export.eyebrow") }),
        /* @__PURE__ */ c.jsx(te, { component: "h2", fw: 700, size: "lg", children: y("export.title") })
      ] }),
      /* @__PURE__ */ c.jsx(ae, { type: "button", variant: "subtle", "aria-label": y("common.close"), onClick: I, children: "×" })
    ] }),
    /* @__PURE__ */ c.jsxs(me, { gap: "xs", children: [
      /* @__PURE__ */ c.jsx(te, { fw: 600, children: y("export.format") }),
      /* @__PURE__ */ c.jsx(Ss, { id: "export-formats", role: "radiogroup", "aria-label": y("export.format"), cols: { base: 2, xs: 3 }, spacing: "xs", children: wp.map((O) => /* @__PURE__ */ c.jsx(Bn, { component: "button", type: "button", "data-format": O.id, role: "radio", "aria-checked": n === O.id, withBorder: !0, p: "sm", bg: n === O.id ? "red.0" : void 0, style: { cursor: "pointer", textAlign: "left" }, onClick: () => D(O.id), children: /* @__PURE__ */ c.jsxs(me, { gap: 4, children: [
        /* @__PURE__ */ c.jsxs(Ne, { gap: "xs", children: [
          /* @__PURE__ */ c.jsx("i", { className: `ph ${O.icon}`, "aria-hidden": "true" }),
          /* @__PURE__ */ c.jsx("b", { children: O.label })
        ] }),
        /* @__PURE__ */ c.jsx(te, { size: "sm", children: y(O.detail) })
      ] }) }, O.id)) })
    ] }),
    n === "pdf" && L ? /* @__PURE__ */ c.jsxs(me, { gap: "xs", children: [
      /* @__PURE__ */ c.jsx(te, { fw: 600, children: y("export.pages") }),
      /* @__PURE__ */ c.jsx(Ne, { id: "export-pages", role: "radiogroup", "aria-label": y("export.pages"), grow: !0, children: [["this", y("export.pagesThis")], ["set", y("export.pagesSet", { count: je(L.count), set: L.set })]].map(([O, U]) => {
        const W = O === "set" === f;
        return /* @__PURE__ */ c.jsx(Bn, { component: "button", type: "button", "data-pages": O, role: "radio", "aria-checked": W, withBorder: !0, p: "sm", bg: W ? "red.0" : void 0, style: { cursor: "pointer", textAlign: "left" }, onClick: () => {
          V(), p(O === "set");
        }, children: /* @__PURE__ */ c.jsxs(Ne, { gap: "xs", children: [
          /* @__PURE__ */ c.jsx("i", { className: `ph ${O === "set" ? "ph-files" : "ph-file"}`, "aria-hidden": "true" }),
          /* @__PURE__ */ c.jsx("b", { children: U })
        ] }) }, O);
      }) })
    ] }) : null,
    /* @__PURE__ */ c.jsxs(me, { id: "export-resolution-row", "aria-disabled": $, gap: "xs", children: [
      /* @__PURE__ */ c.jsx(te, { fw: 600, children: y("export.resolution") }),
      /* @__PURE__ */ c.jsx(Ne, { id: "export-options", role: "radiogroup", "aria-label": y("export.resolution"), "aria-disabled": $, grow: !0, children: Na.map((O) => {
        const U = P ? Xo(P, O) : null;
        return /* @__PURE__ */ c.jsx(Bn, { component: "button", type: "button", "data-resolution": O.id, disabled: $, role: "radio", "aria-checked": r === O.id && !$, withBorder: !0, p: "sm", bg: r === O.id && !$ ? "red.0" : void 0, style: { cursor: $ ? "not-allowed" : "pointer", textAlign: "left" }, onClick: () => {
          s(O.id), V();
        }, children: /* @__PURE__ */ c.jsxs(me, { gap: 4, children: [
          /* @__PURE__ */ c.jsxs(Ne, { gap: "xs", children: [
            /* @__PURE__ */ c.jsx("i", { className: `ph ${O.icon}`, "aria-hidden": "true" }),
            /* @__PURE__ */ c.jsx("b", { children: O.id === "original" ? y("export.original") : O.id === "8k" ? y("export.resolution8k") : O.label })
          ] }),
          /* @__PURE__ */ c.jsx(te, { size: "sm", children: U ? `${je(U.width)} × ${je(U.height)}` : y(O.id === "original" ? "export.documentSize" : `export.longEdge${O.id}`) })
        ] }) }, O.id);
      }) })
    ] }),
    n === "jpeg" ? /* @__PURE__ */ c.jsx(To, { id: "export-quality", label: y("export.quality"), description: y("export.qualityHint"), value: a, min: 1, max: 100, step: 1, clampBehavior: "strict", allowDecimal: !1, required: !0, onChange: (O) => {
      V(), i(typeof O == "number" ? O : Number(O) || Ra);
    } }) : null,
    n === "pdf" && z ? /* @__PURE__ */ c.jsx(Zt, { id: "export-print", label: y("export.print"), description: y("export.printHint"), checked: l, onChange: (O) => {
      V(), u(O.currentTarget.checked);
    } }) : null,
    /* @__PURE__ */ c.jsx(tt, { id: "export-name", label: y("export.fileName"), value: d, onChange: (O) => m(O.currentTarget.value), pattern: "[A-Za-z0-9_-]+", maxLength: 60, required: !0 }),
    /* @__PURE__ */ c.jsx(te, { id: "export-summary", "aria-live": "polite", fw: 500, children: F }),
    g ? /* @__PURE__ */ c.jsx(te, { id: "export-error", role: "alert", c: "red", fw: 500, "data-error-code": g.code, children: g.text }) : null,
    /* @__PURE__ */ c.jsxs(Ne, { justify: "flex-end", children: [
      /* @__PURE__ */ c.jsxs(ae, { id: "export-download", component: "a", href: T?.url ?? "#", download: T?.filename, hidden: !T, variant: "default", children: [
        /* @__PURE__ */ c.jsx("i", { className: "ph ph-download-simple", "aria-hidden": "true" }),
        " ",
        y("common.download")
      ] }),
      /* @__PURE__ */ c.jsx(ae, { id: "export-cancel", type: "button", variant: "default", onClick: I, children: y("common.cancel") }),
      /* @__PURE__ */ c.jsxs(ae, { id: "export-confirm", type: "submit", loading: k, value: "default", children: [
        /* @__PURE__ */ c.jsx("i", { className: `ph ${k ? "ph-circle-notch" : "ph-export"}`, "aria-hidden": "true" }),
        " ",
        k ? y("export.rendering") : y("export.confirm", { format: Ta(n) })
      ] })
    ] })
  ] }) }) }) });
}
function dx(e) {
  const t = cx("export-dialog-mount"), n = { current: null };
  return Ue("export", t, /* @__PURE__ */ c.jsx(ux, { host: e, controller: n })), { open: () => {
    n.current ? n.current() : queueMicrotask(() => n.current?.());
  } };
}
function Zl(e, t, n) {
  const o = n * Math.PI / 180, r = Math.sin(o), s = Math.cos(o);
  return { x: e * s - t * r, y: e * r + t * s };
}
function fs(e) {
  const t = e.rotation * Math.PI / 180, n = Math.abs(Math.sin(t)), o = Math.abs(Math.cos(t)), r = e.width * o + e.height * n, s = e.width * n + e.height * o, a = e.x + e.width / 2, i = e.y + e.height / 2;
  return {
    x: a - r / 2,
    y: i - s / 2,
    width: r,
    height: s
  };
}
function wc(e) {
  if (e.length === 0) return { x: 0, y: 0, width: 0, height: 0 };
  const t = e.map(fs), n = Math.min(...t.map((a) => a.x)), o = Math.min(...t.map((a) => a.y)), r = Math.max(...t.map((a) => a.x + a.width)), s = Math.max(...t.map((a) => a.y + a.height));
  return { x: n, y: o, width: r - n, height: s - o };
}
function fx(e, t) {
  const n = e.width ?? 0, o = e.height ?? 0;
  if (!(n > 0) || !(o > 0)) return { width: 300, height: 200 };
  const r = Math.min(t.width / n, t.height / o, 1);
  return {
    width: Math.max(1, Math.round(n * r)),
    height: Math.max(1, Math.round(o * r))
  };
}
function Cp(e, t, n, o = !1) {
  const r = n.width / (o ? t.width : Math.max(1, t.width)), s = n.height / (o ? t.height : Math.max(1, t.height)), a = n.x + (e.x + e.width / 2 - t.x) * r, i = n.y + (e.y + e.height / 2 - t.y) * s, l = o ? e.width * r : Math.max(1, e.width * r), u = o ? e.height * s : Math.max(1, e.height * s);
  return {
    x: a - l / 2,
    y: i - u / 2,
    width: l,
    height: u
  };
}
function Pa(e) {
  const t = new DataView(new ArrayBuffer(8));
  return t.setFloat64(0, e), t.setBigUint64(0, t.getBigUint64(0) + 1n), t.getFloat64(0);
}
function px(e, t, n, o, r, s, a = [e]) {
  if (![e.x, e.y, e.width, e.height, t, o, r].every(Number.isFinite)) return null;
  const i = n.includes("e") ? 1 : n.includes("w") ? -1 : 0, l = n.includes("s") ? 1 : n.includes("n") ? -1 : 0, u = Zl(o, r, -t), f = i * u.x * (s.centre ? 2 : 1), p = l * u.y * (s.centre ? 2 : 1);
  if (f === 0 && p === 0) return { ...e };
  if (!(e.width > 0 && e.height > 0) || a.length === 0 || a.some((v) => !Number.isFinite(v.width) || !Number.isFinite(v.height) || v.width <= 0 || v.height <= 0)) return null;
  const d = 1 + f / e.width, m = 1 + p / e.height;
  if (![d, m].every(Number.isFinite)) return null;
  const g = Math.max(...a.map((v) => Math.min(1, v.width) / v.width)), b = Math.max(...a.map((v) => Math.min(1, v.height) / v.height));
  let x, w;
  if (s.ratio) {
    const v = i && l ? Math.abs(d - 1) >= Math.abs(m - 1) ? d : m : i ? d : m;
    x = w = Math.max(v, g, b);
  } else
    x = i ? Math.max(d, g) : 1, w = l ? Math.max(m, b) : 1;
  for (let v = 0; v < 4; v += 1) {
    const P = a.some(($) => $.width * x < Math.min(1, $.width)), L = a.some(($) => $.height * w < Math.min(1, $.height));
    if (!P && !L) break;
    s.ratio ? x = w = Pa(x) : (P && (x = Pa(x)), L && (w = Pa(w)));
  }
  if (x === 1 && w === 1) return { ...e };
  const k = e.width * x, C = e.height * w, j = Zl(
    s.centre ? 0 : i * (k - e.width) / 2,
    s.centre ? 0 : l * (C - e.height) / 2,
    t
  ), N = {
    x: e.x + e.width / 2 + j.x - k / 2,
    y: e.y + e.height / 2 + j.y - C / 2,
    width: k,
    height: C
  };
  if (t === 0 && (N.x = s.centre || i === 0 ? e.x + (e.width - k) / 2 : i > 0 ? e.x : e.x + e.width - k, N.y = s.centre || l === 0 ? e.y + (e.height - C) / 2 : l > 0 ? e.y : e.y + e.height - C), !Object.values(N).every(Number.isFinite) || k <= 0 || C <= 0) return null;
  const T = N.width / e.width, A = N.height / e.height;
  return a.some((v) => {
    const P = v.width * T, L = v.height * A;
    return !Number.isFinite(P) || !Number.isFinite(L) || P < Math.min(1, v.width) || L < Math.min(1, v.height);
  }) ? null : N;
}
function hx(e, t) {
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
function mx(e, t, n) {
  const o = (e.transform.rotation ?? 0) * Math.PI / 180, r = Math.cos(o), s = Math.sin(o), a = e.transform.flipHorizontal ? -1 : 1, i = e.transform.flipVertical ? -1 : 1, l = (n.width - t.width) / 2, u = (n.height - t.height) / 2, f = n.x - t.x, p = n.y - t.y;
  if (e.type === "text" || e.type === "group") {
    const j = r * a * l - s * i * u, N = s * a * l + r * i * u, T = e.type === "group" && (a < 0 || i < 0), A = [1, 0, 0, 1, f + (T ? 0 : l) - j, p + (T ? 0 : u) - N];
    return A.every(Number.isFinite) ? A : null;
  }
  const d = n.width / t.width, m = n.height / t.height, g = r * r * d + s * s * m, b = r * s * (d - m), x = s * s * d + r * r * m, w = t.x + t.width / 2, k = t.y + t.height / 2, C = [g, b, b, x, n.x + n.width / 2 - g * w - b * k, n.y + n.height / 2 - b * w - x * k];
  return C.every(Number.isFinite) ? C : null;
}
class jp {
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
const gx = 0.1, vx = 8, yx = [0.125, 0.1768, 0.25, 0.3536, 0.5, 0.7071, 1], bx = 4096, wx = 4096, xx = 32;
function ni(e) {
  return Number.isFinite(e) ? Math.min(vx, Math.max(gx, e)) : 1;
}
function Sx(e, t, n = bx) {
  const o = Math.max(e.width, e.height), r = yx, s = Number.isFinite(t) && t > 0 ? Math.min(1, t) : 1;
  let a = r.find((i) => i >= s - 1e-9) ?? 1;
  if (Number.isFinite(o) && o > 0 && o * a > n) {
    const i = r.filter((l) => o * l <= n);
    a = i.length > 0 ? i[i.length - 1] : Math.max(1e-4, Math.floor(n / o * 1e4) / 1e4);
  }
  return a;
}
function Cx(e, t) {
  return Number.isFinite(t) && t > e * 1.001;
}
function jx(e, t, n) {
  if (t.width <= 0 || t.height <= 0) return null;
  const o = Math.max(t.left, n.left), r = Math.max(t.top, n.top), s = Math.min(t.left + t.width, n.left + n.width), a = Math.min(t.top + t.height, n.top + n.height);
  if (s <= o || a <= r) return null;
  const i = e.width / t.width, l = e.height / t.height;
  return {
    x: (o - t.left) * i,
    y: (r - t.top) * l,
    width: (s - o) * i,
    height: (a - r) * l
  };
}
function kx(e, t, n, o = 0, r = wx) {
  if (![e.width, e.height, t.x, t.y, t.width, t.height, n].every(Number.isFinite) || e.width <= 0 || e.height <= 0 || t.width <= 0 || t.height <= 0 || n <= 0) return null;
  let s = Math.min(n, xx);
  const a = Math.min(e.width, t.x + t.width) - Math.max(0, t.x), i = Math.min(e.height, t.y + t.height) - Math.max(0, t.y);
  if (a <= 0 || i <= 0) return null;
  const l = Math.max(a, i) * s;
  l > r - 2 && (s *= (r - 2) / l);
  const u = (b, x, w) => {
    const k = Math.floor(w * s + 1e-9);
    if (k < 1) return null;
    const C = Math.min(k, Math.max(0, Math.floor(b * s + 1e-9))), j = Math.min(k, Math.max(0, Math.ceil((b + x) * s - 1e-9)));
    if (j <= C) return null;
    const N = Math.max(0, Math.floor((r - (j - C)) / 2)), T = Math.max(0, Math.min(Math.round(o), N));
    return { from: Math.max(0, C - T), to: Math.min(k, j + T) };
  }, f = u(t.x, t.width, e.width), p = u(t.y, t.height, e.height);
  if (!f || !p) return null;
  const d = (b, x, w) => {
    const k = b / s;
    let C = (x - b) / s;
    for (let j = 0; j < 8 && k + C > w; j += 1) C *= 1 - 2 ** -52;
    return k + C > w && (C = Math.max(0, w - k) * (1 - 2 ** -40)), { start: k, length: C };
  }, m = d(f.from, f.to, e.width), g = d(p.from, p.to, e.height);
  return m.length <= 0 || g.length <= 0 ? null : {
    x: m.start,
    y: g.start,
    w: m.length,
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
function Ex(e, t, n, o = 0) {
  const r = Math.max(0, t.x), s = Math.max(0, t.y), a = Math.min(n.width, t.x + t.width), i = Math.min(n.height, t.y + t.height);
  return e.x <= r + o && e.y <= s + o && e.x + e.w >= a - o && e.y + e.h >= i - o;
}
function kp(e, t) {
  const n = e.width >= e.height, o = n ? e.width : e.height, r = Math.max(1, Math.round(o * t)), s = r / o;
  return {
    width: n ? r : e.width * s,
    height: n ? e.height * s : r,
    scale: s
  };
}
function Rx(e, t, n, o) {
  const r = (s, a, i, l) => {
    const u = Math.max(0, Math.min(o, l / 2)), f = i + u - a, p = i + l - u;
    return f > p ? (f + p) / 2 : Math.min(p, Math.max(f, s));
  };
  return {
    left: r(e.left, t.width, n.left, n.width),
    top: r(e.top, t.height, n.top, n.height)
  };
}
const Nx = "Aa Bb 0123", ho = /* @__PURE__ */ new Map(), oi = /* @__PURE__ */ new WeakMap(), ri = /* @__PURE__ */ new WeakSet();
function Tx(e) {
  let t = ho.get(e);
  if (!t && (t = Mr(e).catch((n) => {
    throw ho.delete(e), n;
  }), ho.set(e, t), ho.size > 64)) {
    const n = ho.keys().next().value;
    n && ho.delete(n);
  }
  return t;
}
function si(e) {
  for (const t of e.querySelectorAll("img[data-font-specimen]")) {
    const n = oi.get(t);
    n && URL.revokeObjectURL(n), oi.delete(t), ri.add(t), t.removeAttribute("src");
  }
}
function Px(e, t, n) {
  const o = window.document.createElement("span");
  o.className = "font-specimen";
  const r = window.document.createElement("img");
  r.className = "font-specimen-image", r.dataset.fontSpecimen = "", r.alt = "", r.setAttribute("aria-hidden", "true");
  const s = window.document.createElement("span");
  s.className = "font-specimen-status", s.hidden = !0, o.append(r, s), e.append(o), Tx(t).then((a) => {
    if (!r.isConnected || ri.has(r)) return;
    const i = URL.createObjectURL(a);
    oi.set(r, i), r.src = i, s.hidden = !0;
  }).catch(() => {
    !r.isConnected || ri.has(r) || (s.textContent = y(n), s.hidden = !1);
  });
}
function Ax(e) {
  return e.find((t) => t.weight === 400 && t.style === "normal") ?? e.find((t) => t.style === "normal") ?? e[0] ?? null;
}
function Ep(e, t, n = Nx) {
  Px(e, ti(t, n), "fonts.previewUnavailable");
}
function Rp(e, t) {
  return t.filter((n) => n.family === e).sort((n, o) => n.weight - o.weight);
}
let Mx = 0;
function Ix({ host: e, value: t, disabled: n, label: o, onCommit: r }) {
  const s = h.useMemo(() => ({ initialFamily: t, initialDisabled: n }), []);
  return h.useEffect(() => {
    s.setFamily?.(t), s.setDisabled?.(n);
  }, [s, t, n]), s.label = o, /* @__PURE__ */ c.jsx("span", { className: "font-selector", children: /* @__PURE__ */ c.jsx(Np, { host: e, actions: s, onCommit: r }) });
}
let Dx = 0;
function Lx(e, t) {
  const n = e.trim().toLowerCase();
  return n ? t.families.find((o) => o.toLowerCase() === n) ?? null : null;
}
function Ox({
  family: e,
  face: t,
  active: n,
  selected: o,
  id: r,
  onMouseDown: s
}) {
  const a = h.useRef(null);
  return h.useLayoutEffect(() => {
    const i = a.current;
    if (i)
      return t && Ep(i, t), () => si(i);
  }, [t]), /* @__PURE__ */ c.jsx("li", { ref: a, id: r, "data-family": e, className: n ? "active" : void 0, "aria-selected": o, onMouseDown: s, children: /* @__PURE__ */ c.jsxs(ke.Option, { value: e, active: n, selected: o, children: [
    /* @__PURE__ */ c.jsx("span", { className: "font-selector-family", children: e }),
    /* @__PURE__ */ c.jsx(te, { component: "span", size: "xs", c: "dimmed", className: "font-selector-faces", children: t ? `${t.style === "italic" ? y("fonts.styleItalic") : y("fonts.styleNormal")} ${je(t.weight)}` : y("fonts.facesUnknown") }),
    !t && /* @__PURE__ */ c.jsx("span", { className: "font-specimen-status", children: y("fonts.previewUnavailable") })
  ] }) });
}
function Np({
  host: e,
  onCommit: t,
  actions: n
}) {
  _e();
  const [o, r] = h.useState(n.initialFamily), [s, a] = h.useState(!1), [i, l] = h.useState(n.initialDisabled), [u, f] = h.useState(-1), p = h.useRef(null), d = h.useRef(""), m = h.useMemo(() => `font-selector-options-${++Dx}`, []), g = tc({
    loop: !0,
    onDropdownClose: () => f(-1)
  }), b = e.store(), x = o.trim().toLowerCase(), w = x ? b.families.filter((v) => v.toLowerCase().includes(x)) : b.families, k = h.useCallback(() => {
    g.closeDropdown(), f(-1);
  }, [g]), C = h.useCallback((v) => {
    d.current = v, r(v), a(!1), k(), p.current?.blur(), t(v);
  }, [k, t]), j = h.useCallback(() => {
    k();
    const v = p.current?.value.trim() ?? "";
    if (!v || v.toLowerCase() === d.current.toLowerCase()) return;
    const P = Lx(v, e.store());
    if (!P) {
      a(!0);
      return;
    }
    d.current = P, r(P), a(!1), t(P);
  }, [k, e, t]), N = h.useCallback(() => {
    r(p.current?.value ?? ""), a(!1), f(-1), g.openDropdown();
  }, [g]), T = h.useCallback((v) => {
    p.current = v, v && (v.onfocus = () => Xt.flushSync(() => N()), v.onblur = j, v.oninput = () => {
      Xt.flushSync(() => {
        r(v.value), a(!1), f(-1), g.openDropdown();
      });
    }, v.onkeydown = (P) => Xt.flushSync(() => A(P)));
  }, [n, j, N, A]);
  n.setFamily = (v) => {
    d.current = v, r(v), a(!1);
  }, n.setDisabled = (v) => {
    l(v), v && k();
  };
  function A(v) {
    if (v.key === "ArrowDown" || v.key === "ArrowUp") {
      v.preventDefault(), g.dropdownOpened || g.openDropdown(), w.length && f((P) => {
        const L = v.key === "ArrowDown" ? 1 : -1;
        return (P + L + w.length) % w.length;
      });
      return;
    }
    if (v.key === "Enter" && g.dropdownOpened && u >= 0) {
      const P = w[u];
      P && (v.preventDefault(), C(P));
      return;
    }
    v.key === "Escape" && g.dropdownOpened && (v.preventDefault(), v.stopPropagation(), k());
  }
  return h.useLayoutEffect(() => {
    u < 0 || document.getElementById(`${m}-${u}`)?.scrollIntoView({ block: "nearest" });
  }, [u, m]), /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsxs(
      ke,
      {
        store: g,
        onOptionSubmit: C,
        position: "bottom-start",
        offset: 4,
        withinPortal: !1,
        floatingStrategy: "fixed",
        shadow: "md",
        onDismiss: () => k(),
        children: [
          /* @__PURE__ */ c.jsx(ke.Target, { withKeyboardNavigation: !1, withAriaAttributes: !1, children: /* @__PURE__ */ c.jsx(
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
              "aria-controls": m,
              "aria-activedescendant": u >= 0 ? `${m}-${u}` : void 0,
              onChange: (v) => {
                r(v.currentTarget.value), a(!1), f(-1), g.openDropdown();
              }
            }
          ) }),
          /* @__PURE__ */ c.jsxs(
            ke.Dropdown,
            {
              className: "font-selector-list",
              hidden: !g.dropdownOpened,
              "aria-labelledby": `${m}-heading`,
              children: [
                /* @__PURE__ */ c.jsx(te, { component: "p", size: "xs", fw: 700, c: "dimmed", id: `${m}-heading`, className: "font-selector-heading", "data-i18n": "fonts.selectorHeading", children: y("fonts.selectorHeading") }),
                /* @__PURE__ */ c.jsxs(ke.Options, { id: m, role: "listbox", children: [
                  w.map((v, P) => {
                    const L = Rp(v, b.faces);
                    return /* @__PURE__ */ c.jsx(
                      Ox,
                      {
                        id: `${m}-${P}`,
                        family: v,
                        face: Ax(L),
                        active: P === u,
                        selected: P === u,
                        onMouseDown: ($) => {
                          $.preventDefault(), C(v);
                        }
                      },
                      v
                    );
                  }),
                  w.length === 0 && /* @__PURE__ */ c.jsx(ke.Empty, { className: "font-selector-none", children: /* @__PURE__ */ c.jsx(te, { component: "span", size: "xs", c: "dimmed", "data-i18n": "fonts.noFamilyMatches", children: y("fonts.noFamilyMatches") }) })
                ] })
              ]
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ c.jsx(te, { component: "p", size: "xs", c: "dimmed", className: "font-selector-message", "data-i18n": "fonts.notInstalled", hidden: !s, children: y("fonts.notInstalled") })
  ] });
}
function $x(e, t) {
  const n = window.document.createElement("span");
  n.className = "font-selector";
  const o = {
    initialFamily: "",
    initialDisabled: !1
  }, r = Ue(
    `font-selector-${++Mx}`,
    n,
    /* @__PURE__ */ c.jsx(Np, { host: e, onCommit: t, actions: o })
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
const Ql = "Aa Bb 0123";
function Yo(e) {
  if (e.length <= 1) return e[0] ?? "";
  const t = Ri();
  return new Intl.ListFormat(t === "pseudo" ? "en" : t, {
    style: "long",
    type: "conjunction"
  }).format(e);
}
function eu(e) {
  const t = e / 1048576;
  return t >= 10 ? `${je(Math.round(t))} MB` : `${je(Math.max(0.1, Math.round(t * 10) / 10))} MB`;
}
const mo = /* @__PURE__ */ new Map();
function zx(e) {
  let t = mo.get(e);
  if (!t && (t = Mr(e).catch((n) => {
    throw mo.delete(e), n;
  }), mo.set(e, t), mo.size > 64)) {
    const n = mo.keys().next().value;
    n && mo.delete(n);
  }
  return t;
}
function tu({
  url: e,
  unavailable: t,
  generation: n
}) {
  const [o, r] = h.useState(""), [s, a] = h.useState(!1);
  return h.useEffect(() => {
    let i = !0, l = "";
    return r(""), a(!1), zx(e).then((u) => {
      i && (l = URL.createObjectURL(u), r(l));
    }).catch(() => {
      i && a(!0);
    }), () => {
      i = !1, l && URL.revokeObjectURL(l);
    };
  }, [e, n]), /* @__PURE__ */ c.jsxs("span", { className: "font-specimen", children: [
    /* @__PURE__ */ c.jsx(
      "img",
      {
        className: "font-specimen-image",
        "data-font-specimen": "",
        src: o || void 0,
        alt: "",
        "aria-hidden": "true"
      }
    ),
    /* @__PURE__ */ c.jsx("span", { className: "font-specimen-status", hidden: !s, children: y(t) })
  ] });
}
function _x({ host: e, controller: t }) {
  const [n, o] = h.useState([]), [r, s] = h.useState([]), [a, i] = h.useState(Ql), [l, u] = h.useState(Ql), [f, p] = h.useState([]), [d, m] = h.useState(null), [g, b] = h.useState({}), [x, w] = h.useState(!1), [k, C] = h.useState(""), [j, N] = h.useState(!1), [T, A] = h.useState(0), [v, P] = h.useState(null), L = _e(), [$, z] = h.useState(!0), _ = h.useRef(n), B = h.useRef(null), V = h.useRef(null), E = h.useRef(void 0);
  _.current = n;
  const D = h.useCallback((X, K) => {
    _.current = X, o(X), s(K), e.fontsChanged({ families: X, faces: K });
  }, [e]), M = h.useCallback(async () => {
    z(!0);
    const X = await Yw();
    D([...X.families], [...X.faces]);
  }, [D]);
  h.useLayoutEffect(() => (t.reload = M, t.focusInstall = () => B.current?.focus(), t.hasFamilies = () => _.current.length > 0, t.releaseSamples = () => {
    z(!1), A((X) => X + 1);
  }, M(), () => {
    window.clearTimeout(E.current), t.reload = async () => {
    }, t.focusInstall = () => {
    }, t.hasFamilies = () => !1, t.releaseSamples = () => {
    };
  }), [t, M]);
  const F = h.useCallback(async () => {
    if (d) return d;
    const X = await Zw();
    return m(X), X;
  }, [d]);
  h.useEffect(() => {
    F().catch(() => m(null));
  }, [F]);
  const I = h.useCallback(async () => {
    try {
      const X = await F(), K = X.packs.default ?? [], ce = X.families.filter((xe) => K.includes(xe.family)).reduce((xe, he) => xe + he.bytes, 0);
      C(K.length ? y("fonts.defaultPackDescription", { names: Yo(K), bytes: eu(ce) }) : y("fonts.noDefaultPack")), N(!1);
    } catch (X) {
      C(X instanceof Be ? y("fonts.packDescribeErrorCode", { error: X.message, code: X.code }) : y("fonts.packDescribeError")), N(!0);
    }
  }, [F]);
  h.useEffect(() => {
    n.length || I();
  }, [n.length, I]), h.useEffect(() => {
    let X = !0;
    return Xw().then((K) => {
      X && b(K);
    }).catch(() => {
      X && b({});
    }), () => {
      X = !1;
    };
  }, []);
  const O = h.useCallback(async () => {
    e.project() && await e.refresh();
  }, [e]), U = async () => {
    await e.guard(y("fonts.installFonts"), async () => {
      w(!0), e.say(y("fonts.downloadingDefault"));
      try {
        const X = await ql("default");
        await M(), await O(), e.say(y("fonts.installedFamilies", { names: Yo(X.families) }));
      } finally {
        w(!1);
      }
    });
  }, W = (X) => {
    e.guard(y("fonts.installNamedPack", { pack: X }), async () => {
      try {
        await ql(X), await M(), await O(), e.say(y("fonts.installedNamedPack", { pack: X }));
      } finally {
        A((K) => K + 1);
      }
    });
  }, J = (X) => {
    const K = [...X ?? []];
    V.current && (V.current.value = ""), K.length && e.guard(y("fonts.importFont"), async () => {
      p([]);
      let ce = 0;
      const xe = [];
      for (const Ee of K)
        try {
          const re = await Gw(Ee);
          ce += 1;
          const q = [...new Set(re.imported.map((H) => H.family))];
          xe.push(q.length ? `${Ee.name} → ${Yo(q)}` : y("fonts.importedFile", { file: Ee.name }));
        } catch (re) {
          xe.push(re instanceof Be ? `${Ee.name}: ${re.message} (${re.code})` : `${Ee.name}: ${String(re)}`);
        }
      p(xe), await M(), ce && await O();
      const he = K.length - ce;
      ce ? e.say(Et("fonts.importResult", ce, {
        refused: he ? Et("fonts.refusedCount", he) : ""
      })) : e.say(y("fonts.noneImported", { refused: Et("fonts.refusedCount", he) }), "error");
    });
  }, fe = (X) => {
    window.confirm(y("fonts.confirmRemove", { family: X })) && e.guard(y("fonts.removeAction", { family: X }), async () => {
      p([]);
      const K = await Jw(X);
      p([Et("fonts.removedFiles", K.removed, { family: X })]), await M(), await O(), e.say(y("fonts.removedFromStore", { family: X }));
    });
  }, oe = (X) => {
    u(X), window.clearTimeout(E.current), E.current = window.setTimeout(() => {
      const K = X.trim();
      !K || [...K].some((ce) => /[\u0000-\u001f\u007f]/u.test(ce)) || i(K);
    }, 180);
  }, ne = d ? ["text", "display", "mono", ...Object.keys(d.packs).filter((X) => !["default", "text", "display", "mono"].includes(X)).sort()] : [], de = n.length === 0;
  return /* @__PURE__ */ c.jsxs(me, { gap: "md", "data-testid": "font-manager", children: [
    /* @__PURE__ */ c.jsx(ee, { id: "font-empty", "data-testid": "font-empty", hidden: !de, children: /* @__PURE__ */ c.jsxs(me, { gap: "sm", children: [
      /* @__PURE__ */ c.jsx(te, { component: "p", size: "sm", children: y("fonts.noneInstalled") }),
      /* @__PURE__ */ c.jsx(te, { component: "p", className: "font-install-copy", size: "sm", c: "dimmed", children: y("fonts.defaultPackCopy") }),
      /* @__PURE__ */ c.jsx(
        ae,
        {
          id: "install-default",
          "data-testid": "install-default",
          ref: B,
          disabled: x || d !== null && (d.packs.default ?? []).length === 0,
          onClick: () => {
            U();
          },
          children: /* @__PURE__ */ c.jsxs(me, { gap: 2, children: [
            /* @__PURE__ */ c.jsx("span", { id: "install-default-label", children: x ? y("fonts.installingDefault") : y("fonts.installDefaultPack") }),
            /* @__PURE__ */ c.jsx(te, { id: "install-default-detail", component: "span", size: "xs", c: j ? "red" : void 0, children: k })
          ] })
        }
      )
    ] }) }),
    /* @__PURE__ */ c.jsx(
      tt,
      {
        className: "font-sample-field",
        ref: (X) => {
          X && (X.oninput = () => oe(X.value));
        },
        "data-testid": "font-sample",
        label: y("fonts.customSample"),
        "aria-label": y("fonts.customSample"),
        value: l,
        maxLength: 64,
        hidden: de,
        onChange: (X) => oe(X.currentTarget.value)
      }
    ),
    /* @__PURE__ */ c.jsx("ul", { id: "font-list", "data-testid": "font-list", className: "font-list", hidden: de, children: n.map((X) => {
      const K = r.filter((he) => he.family === X), ce = K.map(
        (he) => `${he.style === "italic" ? y("fonts.styleItalic") : y("fonts.styleNormal")} ${je(he.weight)}`
      ).join(", "), xe = K.find((he) => he.weight === 400 && he.style === "normal") ?? K.find((he) => he.style === "normal") ?? K[0];
      return /* @__PURE__ */ c.jsxs("li", { className: "font-family", "data-family": X, children: [
        /* @__PURE__ */ c.jsxs(Ne, { justify: "space-between", align: "center", wrap: "nowrap", children: [
          /* @__PURE__ */ c.jsxs("div", { className: "font-family-text", children: [
            /* @__PURE__ */ c.jsx("strong", { children: X }),
            /* @__PURE__ */ c.jsx("span", { className: "font-faces", children: Et("fonts.faceCount", K.length, { described: ce }) })
          ] }),
          /* @__PURE__ */ c.jsx(
            ae,
            {
              size: "xs",
              color: "red",
              variant: "light",
              className: "small danger-action",
              "data-remove-family": X,
              "data-testid": `remove-font-${X}`,
              "aria-label": y("fonts.removeFamily", { family: X }),
              onClick: () => fe(X),
              children: y("fonts.removeButton")
            }
          )
        ] }),
        $ && xe ? /* @__PURE__ */ c.jsx(
          tu,
          {
            url: ti(xe, a),
            unavailable: "fonts.previewUnavailable",
            generation: T + L
          }
        ) : $ ? /* @__PURE__ */ c.jsx("span", { className: "font-specimen-status", children: y("fonts.previewUnavailable") }) : null
      ] }, X);
    }) }),
    /* @__PURE__ */ c.jsx(
      Me,
      {
        id: "font-pack-section",
        "data-testid": "font-pack-section",
        className: "font-pack-section",
        hidden: ne.length === 0,
        value: v,
        onChange: P,
        keepMounted: !0,
        keepMountedMode: "display-none",
        children: /* @__PURE__ */ c.jsxs(Me.Item, { value: "packs", children: [
          /* @__PURE__ */ c.jsx(Me.Control, { children: y("fonts.morePacks") }),
          /* @__PURE__ */ c.jsx(Me.Panel, { children: /* @__PURE__ */ c.jsx(me, { id: "font-pack-options", "data-testid": "font-pack-options", className: "font-pack-options", gap: "sm", children: ne.map((X) => {
            const K = d?.packs[X] ?? [], ce = K.filter((he) => !n.includes(he)), xe = d?.families.filter((he) => ce.includes(he.family)).reduce((he, Ee) => he + Ee.bytes, 0) ?? 0;
            return /* @__PURE__ */ c.jsx(
              ae,
              {
                "data-pack": X,
                "data-testid": `font-pack-${X}`,
                className: "font-pack-button",
                variant: "default",
                disabled: ce.length === 0,
                onClick: () => W(X),
                children: /* @__PURE__ */ c.jsxs(me, { gap: "xs", align: "stretch", children: [
                  /* @__PURE__ */ c.jsx("strong", { children: y("fonts.namedPackTitle", { pack: X }) }),
                  /* @__PURE__ */ c.jsx(te, { component: "span", size: "xs", c: "dimmed", children: ce.length ? y("fonts.namedPackDownload", { names: Yo(K), bytes: eu(xe) }) : y("fonts.namedPackInstalled", { names: Yo(K) }) }),
                  /* @__PURE__ */ c.jsx(Ne, { gap: "xs", wrap: "wrap", className: "font-pack-samples", children: K.map((he) => {
                    const Ee = r.filter((H) => H.family === he).find((H) => H.weight === 400 && H.style === "normal") ?? r.find((H) => H.family === he), re = g[he], q = Ee ? ti(Ee) : re ? `/catalogue-specimens/${re.src.replace(/^\.\//u, "")}` : null;
                    return /* @__PURE__ */ c.jsxs("span", { className: "font-pack-family", children: [
                      /* @__PURE__ */ c.jsx(te, { component: "span", size: "xs", fw: 700, className: "font-pack-family-name", children: he }),
                      $ && q ? /* @__PURE__ */ c.jsx(
                        tu,
                        {
                          url: q,
                          unavailable: Ee ? "fonts.previewUnavailable" : "fonts.cataloguePreviewUnavailable",
                          generation: T + L
                        }
                      ) : q ? null : /* @__PURE__ */ c.jsx("span", { className: "font-specimen-status", children: y("fonts.cataloguePreviewUnavailable") })
                    ] }, he);
                  }) })
                ] })
              },
              X
            );
          }) }) })
        ] })
      }
    ),
    /* @__PURE__ */ c.jsx(
      ae,
      {
        id: "import-font",
        "data-testid": "import-font",
        variant: "default",
        leftSection: /* @__PURE__ */ c.jsx("i", { className: "ph ph-upload-simple", "aria-hidden": "true" }),
        onClick: () => V.current?.click(),
        children: y("fonts.importFile")
      }
    ),
    /* @__PURE__ */ c.jsx(
      "input",
      {
        id: "font-file",
        ref: V,
        type: "file",
        accept: ".ttf,.otf,.ttc,.otc,.woff,.woff2",
        multiple: !0,
        hidden: !0,
        onChange: (X) => J(X.currentTarget.files)
      }
    ),
    /* @__PURE__ */ c.jsx("div", { id: "font-feedback", "data-testid": "font-feedback", className: "font-feedback", "aria-live": "polite", children: f.map((X, K) => /* @__PURE__ */ c.jsx("p", { children: X }, `${K}-${X}`)) })
  ] });
}
function Fx(e, t) {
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
  return Ue("font-manager", t, /* @__PURE__ */ c.jsx(_x, { host: e, controller: n })), {
    reload: () => n.reload(),
    focusInstall: () => n.focusInstall(),
    hasFamilies: () => n.hasFamilies(),
    releaseSamples: () => n.releaseSamples()
  };
}
class Bx {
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
const Vx = [
  { size: "1080x1080", width: 1080, height: 1080, label: "common.square" },
  { size: "1920x1080", width: 1920, height: 1080, label: "common.landscape" },
  { size: "1080x1350", width: 1080, height: 1350, label: "common.portrait" },
  { size: "1080x1920", width: 1080, height: 1920, label: "common.story" }
];
function Hx({
  host: e,
  controller: t
}) {
  const [n, o] = h.useState(!1), [r, s] = h.useState(""), [a, i] = h.useState(1080), [l, u] = h.useState(1080), [f, p] = h.useState("#ffffff"), [d, m] = h.useState("1080x1080"), [g, b] = h.useState(!1);
  _e(), h.useEffect(() => (t.current = () => {
    s(""), i(1080), u(1080), p("#ffffff"), m("1080x1080"), o(!0);
  }, () => {
    t.current = null;
  }), [t]);
  async function x(w) {
    w.preventDefault();
    const k = r.trim(), C = Number(a), j = Number(l);
    if (!(!k || !Number.isFinite(C) || !Number.isFinite(j)) && !(C <= 0 || j <= 0 || g)) {
      b(!0);
      try {
        await e.create(k, C, j, f) && o(!1);
      } finally {
        b(!1);
      }
    }
  }
  return /* @__PURE__ */ c.jsx(
    ct,
    {
      id: "new-project-dialog",
      "data-state": n ? "open" : "closed",
      opened: n,
      onClose: () => o(!1),
      title: y("dialogs.newProjectTitle"),
      centered: !0,
      size: "lg",
      children: /* @__PURE__ */ c.jsx("form", { id: "new-project-form", onSubmit: (w) => {
        x(w);
      }, children: /* @__PURE__ */ c.jsxs(me, { gap: "md", children: [
        /* @__PURE__ */ c.jsx(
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
        /* @__PURE__ */ c.jsxs(me, { gap: "xs", children: [
          /* @__PURE__ */ c.jsx(te, { fw: 600, children: y("canvas.label") }),
          /* @__PURE__ */ c.jsx(Ss, { id: "canvas-presets", cols: { base: 2, sm: 4 }, children: Vx.map((w) => /* @__PURE__ */ c.jsx(
            ae,
            {
              type: "button",
              "data-size": w.size,
              variant: d === w.size ? "light" : "default",
              onClick: () => {
                i(w.width), u(w.height), m(w.size);
              },
              children: y(w.label)
            },
            w.size
          )) })
        ] }),
        /* @__PURE__ */ c.jsxs(Ne, { grow: !0, align: "start", children: [
          /* @__PURE__ */ c.jsx(
            To,
            {
              id: "new-project-width",
              label: y("common.width"),
              value: a,
              onChange: (w) => {
                i(w), m("");
              },
              min: 1,
              allowDecimal: !1,
              required: !0
            }
          ),
          /* @__PURE__ */ c.jsx(
            To,
            {
              id: "new-project-height",
              label: y("common.height"),
              value: l,
              onChange: (w) => {
                u(w), m("");
              },
              min: 1,
              allowDecimal: !1,
              required: !0
            }
          ),
          /* @__PURE__ */ c.jsx(
            Nr,
            {
              id: "new-project-background",
              label: y("common.background"),
              value: f,
              onChange: p,
              format: "hex",
              required: !0
            }
          )
        ] }),
        /* @__PURE__ */ c.jsxs(Ne, { justify: "flex-end", children: [
          /* @__PURE__ */ c.jsx(ae, { id: "new-project-cancel", type: "button", variant: "default", onClick: () => o(!1), children: y("common.cancel") }),
          /* @__PURE__ */ c.jsx(ae, { id: "create-project-confirm", type: "submit", loading: g, children: y("dialogs.createProject") })
        ] })
      ] }) })
    }
  );
}
function Ux(e) {
  const t = document.getElementById("new-project-dialog-mount");
  if (!t) throw new Error("missing element #new-project-dialog-mount");
  const n = { current: null };
  return Ue("project-create", t, /* @__PURE__ */ c.jsx(Hx, { host: e, controller: n })), { open: () => n.current?.() };
}
function Wx({ controller: e }) {
  const [t, n] = h.useState(null), [o, r] = h.useState(!1);
  _e();
  const [s, a] = h.useState(""), i = h.useRef(null), l = h.useRef(null), u = h.useRef(null), f = h.useCallback(() => {
    r(!1), n(null), a("");
  }, []), p = h.useCallback((m) => {
    m.preventDefault();
    const g = i.current;
    if (!g?.reportValidity()) return;
    const b = g.value.trim();
    if (!b) return;
    const x = t?.submit;
    f(), x?.(b);
  }, [f, t]), d = h.useCallback((m) => {
    n(m), a(""), r(!0);
  }, []);
  return e.open = d, /* @__PURE__ */ c.jsxs(
    ct,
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
      ref: (m) => {
        m && Object.defineProperty(m, "open", {
          configurable: !0,
          get: () => o
        });
      },
      children: [
        /* @__PURE__ */ c.jsx(te, { component: "p", size: "xs", fw: 600, mb: "xs", style: { letterSpacing: "0.08em" }, children: y("dialogs.documentSetup") }),
        /* @__PURE__ */ c.jsxs(
          "form",
          {
            ref: l,
            onSubmit: p,
            onKeyDown: (m) => {
              m.key === "Enter" && (m.preventDefault(), l.current && u.current && l.current.requestSubmit(u.current));
            },
            children: [
              /* @__PURE__ */ c.jsx(
                tt,
                {
                  id: "name-dialog-input",
                  ref: i,
                  label: /* @__PURE__ */ c.jsx("span", { id: "name-dialog-label", children: t ? y(t.labelKey) : y("common.name") }),
                  value: s,
                  onChange: (m) => a(m.currentTarget.value),
                  autoComplete: "off",
                  maxLength: 80,
                  required: !0,
                  autoFocus: !0
                }
              ),
              /* @__PURE__ */ c.jsxs(Hn, { justify: "flex-end", gap: "sm", mt: "lg", children: [
                /* @__PURE__ */ c.jsx(ae, { type: "button", variant: "default", onClick: f, children: y("common.cancel") }),
                /* @__PURE__ */ c.jsx(ae, { id: "name-dialog-confirm", ref: u, type: "submit", children: t ? y(t.confirmKey) : y("common.save") })
              ] })
            ]
          }
        )
      ]
    }
  );
}
function qx() {
  const e = window.document.createElement("div");
  e.dataset.island = "name-prompt", window.document.body.append(e);
  const t = {};
  Ue("name-prompt", e, /* @__PURE__ */ c.jsx(Wx, { controller: t }));
  const n = t.open;
  if (!n) throw new Error("Mantine name prompt failed to mount");
  return {
    request(o, r, s, a) {
      n({ titleKey: o, labelKey: r, confirmKey: s, submit: a });
    }
  };
}
const Kx = {
  chart: "generated.kindChart",
  table: "generated.kindTable",
  qr: "generated.kindQr"
}, Tp = {
  bar: "generated.typeBar",
  column: "generated.typeColumn",
  line: "generated.typeLine",
  area: "generated.typeArea",
  pie: "generated.typePie",
  donut: "generated.typeDonut",
  scatter: "generated.typeScatter"
};
function nu(e) {
  return e === "qr" ? "data" : "csv";
}
function Xx({ controller: e }) {
  _e();
  const [t, n] = h.useState(null), [o, r] = h.useState(!1), [s, a] = h.useState("chart"), [i, l] = h.useState("csv"), [u, f] = h.useState("bar"), [p, d] = h.useState(""), [m, g] = h.useState(null), [b, x] = h.useState(""), [w, k] = h.useState(""), [C, j] = h.useState(null), [N, T] = h.useState(!1), A = h.useCallback(() => {
    r(!1), n(null), j(null), T(!1);
  }, []);
  e.open = (z) => {
    n(z), a(z.kind), l(z.mode === "replace" ? "json" : nu(z.kind)), f("bar"), d(""), g(null), x(z.spec), k(""), j(null), T(!1), r(!0);
  };
  const v = async () => {
    if (i === "json") {
      let _;
      try {
        _ = JSON.parse(b);
      } catch {
        throw new Error(y("generated.invalidJson"));
      }
      if (!_ || typeof _ != "object" || Array.isArray(_))
        throw new Error(y("generated.invalidJson"));
      return { spec: { ..._, kind: s } };
    }
    if (i === "data") {
      if (!w) throw new Error(y("generated.dataRequired"));
      return { spec: { kind: "qr", data: w } };
    }
    if (!m) throw new Error(y("generated.fileRequired"));
    const z = await m.text();
    return s === "chart" ? { csv: { kind: "chart", chartType: u, text: z, ...p.trim() ? { title: p.trim() } : {} } } : { csv: { kind: "table", text: z } };
  }, P = async (z) => {
    if (z.preventDefault(), !t || N) return;
    j(null);
    let _;
    try {
      _ = await v();
    } catch (B) {
      j(B instanceof Error ? B.message : String(B));
      return;
    }
    T(!0);
    try {
      await t.submit(_), A();
    } catch (B) {
      T(!1), j(B instanceof Error ? B.message : String(B));
    }
  }, L = t?.mode === "replace", $ = s === "qr" ? [{ value: "data", label: y("generated.sourceData") }, { value: "json", label: y("generated.sourceJson") }] : [{ value: "csv", label: y("generated.sourceCsv") }, { value: "json", label: y("generated.sourceJson") }];
  return /* @__PURE__ */ c.jsx(
    ct,
    {
      id: "generated-dialog",
      "data-state": o ? "open" : "closed",
      opened: o,
      onClose: A,
      title: y(L ? "generated.replaceTitle" : "generated.insertTitle"),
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
      children: /* @__PURE__ */ c.jsx("form", { onSubmit: (z) => {
        P(z);
      }, children: /* @__PURE__ */ c.jsxs(me, { gap: "sm", children: [
        L ? null : /* @__PURE__ */ c.jsx(
          Zn,
          {
            id: "generated-kind",
            fullWidth: !0,
            value: s,
            onChange: (z) => {
              const _ = z;
              a(_), l(nu(_)), j(null);
            },
            data: ["chart", "table", "qr"].map((z) => ({ value: z, label: y(Kx[z]) }))
          }
        ),
        L ? null : /* @__PURE__ */ c.jsx(
          Zn,
          {
            id: "generated-source",
            fullWidth: !0,
            size: "xs",
            value: i,
            onChange: (z) => {
              l(z), j(null);
            },
            data: $
          }
        ),
        i === "csv" ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
          /* @__PURE__ */ c.jsx(
            Vs,
            {
              id: "generated-csv",
              label: y("generated.csvFile"),
              description: y(s === "chart" ? "generated.csvChartHint" : "generated.csvTableHint"),
              accept: ".csv,text/csv",
              value: m,
              onChange: g,
              clearable: !0
            }
          ),
          s === "chart" ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
            /* @__PURE__ */ c.jsx(
              Jn,
              {
                id: "generated-chart-type",
                label: y("generated.chartType"),
                value: u,
                onChange: (z) => f(z.currentTarget.value),
                data: gp.map((z) => ({ value: z, label: y(Tp[z]) }))
              }
            ),
            /* @__PURE__ */ c.jsx(
              tt,
              {
                id: "generated-title",
                label: y("generated.chartTitle"),
                value: p,
                onChange: (z) => d(z.currentTarget.value),
                maxLength: 200
              }
            )
          ] }) : null
        ] }) : null,
        i === "data" ? /* @__PURE__ */ c.jsx(
          tt,
          {
            id: "generated-qr-data",
            label: y("generated.qrData"),
            description: y("generated.qrDataHint"),
            value: w,
            onChange: (z) => k(z.currentTarget.value),
            autoComplete: "off"
          }
        ) : null,
        i === "json" ? /* @__PURE__ */ c.jsx(
          Gn,
          {
            id: "generated-spec",
            label: y("generated.specJson"),
            description: y("generated.specJsonHint"),
            value: b,
            onChange: (z) => x(z.currentTarget.value),
            autosize: !0,
            minRows: 8,
            maxRows: 18,
            styles: { input: { fontFamily: "var(--mantine-font-family-monospace)", fontSize: "0.8rem" } }
          }
        ) : null,
        C ? /* @__PURE__ */ c.jsx(Ls, { id: "generated-error", color: "red", variant: "light", children: C }) : null,
        /* @__PURE__ */ c.jsxs(Hn, { justify: "flex-end", gap: "sm", mt: "sm", children: [
          /* @__PURE__ */ c.jsx(ae, { type: "button", variant: "default", onClick: A, children: y("common.cancel") }),
          /* @__PURE__ */ c.jsx(ae, { id: "generated-confirm", type: "submit", loading: N, children: y(L ? "generated.replaceConfirm" : "generated.insertConfirm") })
        ] })
      ] }) })
    }
  );
}
function Yx() {
  const e = window.document.createElement("div");
  e.dataset.island = "generated-dialog", window.document.body.append(e);
  const t = {};
  Ue("generated-dialog", e, /* @__PURE__ */ c.jsx(Xx, { controller: t }));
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
function Gx(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function Jx({ controller: e }) {
  const { colorScheme: t, setColorScheme: n } = Rm(), [o, r] = h.useState(!1), [s, a] = h.useState("settings-agents");
  _e();
  const i = h.useRef(null), l = h.useRef(null), u = h.useRef(null);
  function f(m = "settings-agents", g) {
    a(m), g && (i.current && (i.current.checked = g.follow), l.current && (l.current.value = g.language)), r(!0);
  }
  function p() {
    r(!1);
  }
  h.useLayoutEffect(() => {
    e.current = { open: f, close: p, isOpen: () => o };
  }), h.useLayoutEffect(() => {
    const m = u.current;
    if (m)
      return Object.defineProperty(m, "open", {
        configurable: !0,
        get: () => o
      }), Object.defineProperty(m, "close", {
        configurable: !0,
        value: (g) => p()
      }), () => {
        delete m.open, delete m.close;
      };
  }, [o]), h.useEffect(() => () => {
    e.current = null;
  }, [e]);
  function d(m) {
    m.preventDefault(), m.nativeEvent.submitter?.value === "cancel" && p();
  }
  return /* @__PURE__ */ c.jsx(ct, { ref: u, id: "settings-dialog", "data-state": o ? "open" : "closed", opened: o, onClose: p, title: null, withCloseButton: !1, centered: !0, size: "xl", withinPortal: !1, keepMounted: !0, keepMountedMode: "display-none", children: /* @__PURE__ */ c.jsx("form", { id: "settings-form", onSubmit: d, children: /* @__PURE__ */ c.jsxs(me, { gap: "md", children: [
    /* @__PURE__ */ c.jsxs(Ne, { justify: "space-between", align: "flex-start", children: [
      /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsx(te, { size: "xs", c: "dimmed", children: y("settings.preferences") }),
        /* @__PURE__ */ c.jsx(te, { component: "h2", fw: 700, children: y("settings.openButton") })
      ] }),
      /* @__PURE__ */ c.jsx(ae, { id: "settings-close", type: "submit", value: "cancel", variant: "subtle", title: y("common.close"), "aria-label": y("common.close"), children: "×" })
    ] }),
    /* @__PURE__ */ c.jsxs(Me, { value: s, onChange: (m) => a(m), variant: "separated", keepMounted: !0, keepMountedMode: "display-none", children: [
      /* @__PURE__ */ c.jsxs(Me.Item, { id: "settings-agents", className: "settings-section", value: "settings-agents", children: [
        /* @__PURE__ */ c.jsx(Me.Control, { children: /* @__PURE__ */ c.jsxs(Ne, { gap: "sm", children: [
          /* @__PURE__ */ c.jsx("i", { className: "ph ph-robot", "aria-hidden": "true" }),
          /* @__PURE__ */ c.jsxs(me, { gap: 0, children: [
            /* @__PURE__ */ c.jsx(te, { size: "xs", c: "dimmed", children: y("settings.collaboration") }),
            /* @__PURE__ */ c.jsx(te, { id: "settings-agents-heading", fw: 600, children: y("settings.aiAgents") })
          ] })
        ] }) }),
        /* @__PURE__ */ c.jsx(Me.Panel, { children: /* @__PURE__ */ c.jsxs(me, { gap: "sm", children: [
          /* @__PURE__ */ c.jsx(ae, { id: "agents", type: "button", leftSection: /* @__PURE__ */ c.jsx("i", { className: "ph ph-plugs-connected", "aria-hidden": "true" }), children: y("agents.dialogTitle") }),
          /* @__PURE__ */ c.jsx(Zt, { id: "setting-follow", ref: i, defaultChecked: !0, label: y("agents.followChanges") }),
          /* @__PURE__ */ c.jsx(te, { size: "sm", c: "dimmed", children: y("agents.followHint") })
        ] }) })
      ] }),
      /* @__PURE__ */ c.jsxs(Me.Item, { id: "settings-document", className: "settings-section", value: "settings-document", children: [
        /* @__PURE__ */ c.jsx(Me.Control, { children: /* @__PURE__ */ c.jsxs(Ne, { gap: "sm", children: [
          /* @__PURE__ */ c.jsx("i", { className: "ph ph-file", "aria-hidden": "true" }),
          /* @__PURE__ */ c.jsxs(me, { gap: 0, children: [
            /* @__PURE__ */ c.jsx(te, { size: "xs", c: "dimmed", children: y("settings.project") }),
            /* @__PURE__ */ c.jsx(te, { id: "settings-document-heading", fw: 600, children: y("settings.projectActions") })
          ] })
        ] }) }),
        /* @__PURE__ */ c.jsx(Me.Panel, { children: /* @__PURE__ */ c.jsxs(me, { gap: "sm", children: [
          /* @__PURE__ */ c.jsx(ae, { id: "rename-project", type: "button", variant: "default", disabled: !0, leftSection: /* @__PURE__ */ c.jsx("i", { className: "ph ph-pencil-simple", "aria-hidden": "true" }), children: y("projects.renameButton") }),
          /* @__PURE__ */ c.jsx(ae, { id: "duplicate-project", type: "button", variant: "default", disabled: !0, leftSection: /* @__PURE__ */ c.jsx("i", { className: "ph ph-copy", "aria-hidden": "true" }), children: y("projects.duplicateButton") }),
          /* @__PURE__ */ c.jsx(ae, { id: "reload", type: "button", variant: "default", disabled: !0, leftSection: /* @__PURE__ */ c.jsx("i", { className: "ph ph-arrows-clockwise", "aria-hidden": "true" }), children: y("projects.reloadButton") }),
          /* @__PURE__ */ c.jsx(ae, { id: "delete-project", type: "button", color: "red", variant: "light", disabled: !0, leftSection: /* @__PURE__ */ c.jsx("i", { className: "ph ph-trash", "aria-hidden": "true" }), children: y("projects.deleteButton") })
        ] }) })
      ] }),
      /* @__PURE__ */ c.jsxs(Me.Item, { id: "settings-fonts", className: "settings-section", value: "settings-fonts", children: [
        /* @__PURE__ */ c.jsx(Me.Control, { children: /* @__PURE__ */ c.jsxs(Ne, { gap: "sm", children: [
          /* @__PURE__ */ c.jsx("i", { className: "ph ph-text-aa", "aria-hidden": "true" }),
          /* @__PURE__ */ c.jsxs(me, { gap: 0, children: [
            /* @__PURE__ */ c.jsx(te, { size: "xs", c: "dimmed", children: y("settings.workspace") }),
            /* @__PURE__ */ c.jsx(te, { id: "settings-fonts-heading", fw: 600, children: y("toolbar.fontsButton") })
          ] })
        ] }) }),
        /* @__PURE__ */ c.jsx(Me.Panel, { children: /* @__PURE__ */ c.jsxs(me, { gap: "sm", children: [
          /* @__PURE__ */ c.jsx(te, { className: "hint", size: "sm", c: "dimmed", children: y("fonts.settingsHint") }),
          /* @__PURE__ */ c.jsx(ae, { id: "settings-fonts-open", type: "button", variant: "default", leftSection: /* @__PURE__ */ c.jsx("i", { className: "ph ph-arrow-square-out", "aria-hidden": "true" }), children: y("fonts.openTools") })
        ] }) })
      ] }),
      /* @__PURE__ */ c.jsxs(Me.Item, { id: "settings-application", className: "settings-section", value: "settings-application", children: [
        /* @__PURE__ */ c.jsx(Me.Control, { children: /* @__PURE__ */ c.jsxs(Ne, { gap: "sm", children: [
          /* @__PURE__ */ c.jsx("i", { className: "ph ph-gear-six", "aria-hidden": "true" }),
          /* @__PURE__ */ c.jsxs(me, { gap: 0, children: [
            /* @__PURE__ */ c.jsx(te, { size: "xs", c: "dimmed", children: y("settings.application") }),
            /* @__PURE__ */ c.jsx(te, { id: "settings-application-heading", fw: 600, children: y("settings.updatesControl") })
          ] })
        ] }) }),
        /* @__PURE__ */ c.jsx(Me.Panel, { children: /* @__PURE__ */ c.jsxs(me, { gap: "sm", children: [
          /* @__PURE__ */ c.jsx(Jn, { id: "setting-language", ref: l, label: /* @__PURE__ */ c.jsx("span", { "data-i18n": "settings.languageLabel", children: y("settings.languageLabel") }), defaultValue: "en", data: [
            { value: "en", label: y("settings.languageEnglish") },
            { value: "fr", label: y("settings.languageFrench") },
            { value: "de", label: y("settings.languageGerman") }
          ] }),
          /* @__PURE__ */ c.jsx(
            Pt.Wrapper,
            {
              id: "setting-appearance-wrapper",
              label: y("settings.appearance"),
              labelElement: "div",
              labelProps: { id: "setting-appearance-label" },
              children: /* @__PURE__ */ c.jsx(
                Zn,
                {
                  id: "setting-appearance",
                  name: "setting-appearance",
                  "aria-labelledby": "setting-appearance-label",
                  fullWidth: !0,
                  value: t === "auto" ? "system" : t,
                  onChange: (m) => {
                    m === "system" ? n("auto") : (m === "light" || m === "dark") && n(m);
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
          /* @__PURE__ */ c.jsx(Zt, { id: "setting-update-check", label: y("updates.dailyCheckSetting") }),
          /* @__PURE__ */ c.jsxs(te, { size: "sm", c: "dimmed", children: [
            y("updates.dailyCheckBeforeCommand"),
            " ",
            /* @__PURE__ */ c.jsx("code", { children: "assemblash upgrade" }),
            y("updates.dailyCheckAfterCommand")
          ] }),
          /* @__PURE__ */ c.jsx(te, { id: "update-note", component: "p", size: "sm", c: "dimmed", hidden: !0, "aria-live": "polite" }),
          /* @__PURE__ */ c.jsxs(me, { id: "setting-program", gap: 2, children: [
            /* @__PURE__ */ c.jsxs(te, { size: "sm", children: [
              /* @__PURE__ */ c.jsx("span", { "data-i18n": "settings.version", children: y("settings.version") }),
              " ",
              /* @__PURE__ */ c.jsx("code", { id: "setting-version" })
            ] }),
            /* @__PURE__ */ c.jsxs(te, { size: "sm", children: [
              /* @__PURE__ */ c.jsx("span", { "data-i18n": "settings.executable", children: y("settings.executable") }),
              " ",
              /* @__PURE__ */ c.jsx("code", { id: "setting-executable", style: { wordBreak: "break-all" } })
            ] })
          ] }),
          /* @__PURE__ */ c.jsx(ae, { id: "shutdown", type: "button", color: "red", variant: "light", hidden: !0, leftSection: /* @__PURE__ */ c.jsx("i", { className: "ph ph-power", "aria-hidden": "true" }), children: y("app.stop") })
        ] }) })
      ] })
    ] })
  ] }) }) });
}
function Zx() {
  const e = Gx("settings-dialog-mount"), t = { current: null };
  return Ue("settings", e, /* @__PURE__ */ c.jsx(Jx, { controller: t })), {
    open: (n, o) => t.current?.open(n, o),
    close: () => t.current?.close(),
    isOpen: () => t.current?.isOpen() ?? !1
  };
}
function Qx(e, t) {
  const n = new Set(t), o = e.filter((a) => !n.has(a)), r = e.findIndex((a) => n.has(a)), s = r < 0 ? o.length : e.slice(0, r).filter((a) => !n.has(a)).length;
  return [...o.slice(0, s), ...t, ...o.slice(s)];
}
const ps = 64;
class e0 {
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
    if (this.entries.length >= ps) throw new RangeError(`at most ${ps} tabs`);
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
function t0(e) {
  const t = { projects: [], active: null };
  if (!e || typeof e != "object" || Array.isArray(e)) return t;
  const n = e.projects;
  if (!Array.isArray(n)) return t;
  const o = [];
  for (const s of n)
    if (!(typeof s != "string" || s.length === 0 || o.includes(s)) && (o.push(s), o.length === ps))
      break;
  const r = e.active;
  return {
    projects: o,
    active: typeof r == "string" && o.includes(r) ? r : o[0] ?? null
  };
}
function n0(e, t) {
  const n = t.trim().toLocaleLowerCase();
  return e.filter((o) => !n || o.toLocaleLowerCase().includes(n));
}
function o0(e, t, n = ps) {
  if (e.length === 0) return { kind: "empty" };
  const o = e.filter((r) => !t.includes(r));
  return t.length + o.length > n ? { kind: "tooMany", count: e.length, max: n } : { kind: "open", pages: [...e], toOpen: o, order: Qx(t, e) };
}
const Aa = {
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
function r0({ host: e, controller: t, boundary: n }) {
  const [o, r] = h.useState({
    projects: [],
    query: "",
    currentProject: null,
    unreadable: []
  }), [s, a] = h.useState(""), i = h.useRef(""), [l, u] = h.useState(y("projects.searchPlaceholder")), [f, p] = h.useState(!1), [d, m] = h.useState(-1), [g, b] = h.useState(t.pageSets), x = _e(), w = h.useRef(null), k = h.useRef(void 0), C = h.useRef(o);
  C.current = o, h.useEffect(() => (t.setProjects = (E) => {
    if (C.current = E, r(E), m(-1), !E.query) {
      const D = E.currentProject ? E.projects.find((M) => M.id === E.currentProject) : void 0;
      u(D?.name ?? D?.id ?? (E.projects.length ? y("projects.searchPlaceholder") : y("projects.none")));
    }
  }, t.setCurrentProject = (E) => {
    const D = C.current, M = { ...D, currentProject: E };
    C.current = M, r(M);
    const F = E ? D.projects.find((I) => I.id === E) : void 0;
    u(F?.name ?? F?.id ?? (D.projects.length ? y("projects.searchPlaceholder") : y("projects.none")));
  }, t.setPageSets = (E) => b(E), b(t.pageSets), t.focus = () => w.current?.focus(), () => {
    window.clearTimeout(k.current), t.setProjects = () => {
    }, t.setCurrentProject = () => {
    }, t.setPageSets = () => {
    }, t.focus = () => {
    };
  }), [t]), h.useEffect(() => {
    if (s) return;
    const E = o.currentProject ? o.projects.find((D) => D.id === o.currentProject) : void 0;
    u(E?.name ?? E?.id ?? (o.projects.length ? y("projects.searchPlaceholder") : y("projects.none")));
  }, [x]), h.useEffect(() => {
    const E = (D) => {
      (!(D.target instanceof Node) || !n.contains(D.target)) && (p(!1), m(-1));
    };
    return document.addEventListener("pointerdown", E), () => document.removeEventListener("pointerdown", E);
  }, [n]);
  function j(E) {
    p(E), E || m(-1);
  }
  function N(E) {
    const D = { ...C.current, currentProject: E.id };
    C.current = D, r(D), u(E.name ?? E.id), i.current = "", a(""), w.current && (w.current.value = ""), w.current?.blur(), j(!1), e.openProject(E.id);
  }
  function T(E) {
    i.current = E, a(E), window.clearTimeout(k.current), k.current = window.setTimeout(() => e.search(E.trim()), 150);
  }
  function A(E) {
    i.current = "", a(""), w.current && (w.current.value = ""), w.current?.blur(), j(!1), e.openPageSet(E);
  }
  const v = n0(g, s), P = o.projects.length + v.length, L = (E) => E < o.projects.length ? `project-option-${E}` : `page-set-option-${E - o.projects.length}`;
  function $(E) {
    if (f || j(!0), P === 0) return;
    const D = E > 0 ? 0 : P - 1, M = d < 0 ? D : Math.max(0, Math.min(P - 1, d + E));
    m(M), window.requestAnimationFrame(() => {
      document.getElementById(L(M))?.scrollIntoView({ block: "nearest" });
    });
  }
  const z = s.trim().toLocaleLowerCase(), _ = o.unreadable.filter((E) => !z || E.id.toLocaleLowerCase().includes(z)), B = o.projects.length === 0 && v.length === 0 && _.length === 0 ? o.query ? y("projects.noMatching") : y("projects.none") : "", V = f && d >= 0 && d < P ? L(d) : void 0;
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx("i", { className: "ph ph-magnifying-glass", "aria-hidden": "true" }),
    /* @__PURE__ */ c.jsx(
      tt,
      {
        id: "project-search",
        "data-current-project": o.currentProject ?? "",
        ref: w,
        type: "search",
        autoComplete: "off",
        defaultValue: "",
        placeholder: l,
        "aria-label": y("projects.searchPlaceholder"),
        "aria-controls": "project-options",
        "aria-expanded": f,
        "aria-autocomplete": "list",
        "aria-activedescendant": V,
        role: "combobox",
        onChange: (E) => T(E.currentTarget.value),
        onFocus: () => j(!0),
        onKeyDown: (E) => {
          if (E.key === "ArrowDown" || E.key === "ArrowUp") {
            E.preventDefault(), $(E.key === "ArrowDown" ? 1 : -1);
            return;
          }
          if (E.key === "Escape") {
            j(!1);
            return;
          }
          if (E.key !== "Enter") return;
          const D = w.current?.value ?? i.current;
          D !== i.current && (i.current = D, a(D));
          const M = d >= o.projects.length ? v[d - o.projects.length] : void 0;
          if (M) {
            E.preventDefault(), A(M);
            return;
          }
          const F = o.projects[d], I = D.trim().toLocaleLowerCase(), U = o.projects.find(
            (W) => W.id.toLocaleLowerCase() === I || (W.name ?? W.id).toLocaleLowerCase() === I
          ) ?? F;
          U && (E.preventDefault(), N(U));
        }
      }
    ),
    /* @__PURE__ */ c.jsx(
      ae,
      {
        id: "project-picker-toggle",
        className: "project-picker-toggle",
        type: "button",
        variant: "subtle",
        "aria-label": y("projects.showButton"),
        "aria-controls": "project-options",
        "aria-expanded": f,
        onClick: () => {
          const E = !f;
          j(E), E && w.current?.focus();
        },
        children: /* @__PURE__ */ c.jsx("i", { className: "ph ph-caret-down", "aria-hidden": "true" })
      }
    ),
    /* @__PURE__ */ c.jsxs(
      "div",
      {
        id: "project-options",
        className: "project-options",
        role: "listbox",
        "aria-label": y("projects.optionsLabel"),
        hidden: !f,
        children: [
          o.projects.map((E, D) => /* @__PURE__ */ c.jsxs(
            ae,
            {
              id: `project-option-${D}`,
              className: `project-option${D === d ? " active" : ""}`,
              styles: Aa,
              type: "button",
              variant: "subtle",
              title: E.name ?? E.id,
              "data-project-id": E.id,
              role: "option",
              "aria-selected": E.id === o.currentProject,
              onClick: () => N(E),
              children: [
                /* @__PURE__ */ c.jsx("strong", { children: E.name ?? E.id }),
                /* @__PURE__ */ c.jsx(
                  "span",
                  {
                    className: "project-option-count",
                    "data-i18n-count": "projects.layerCount",
                    "data-count": String(E.layers),
                    children: Et("projects.layerCount", E.layers)
                  }
                )
              ]
            },
            E.id
          )),
          _.map((E) => /* @__PURE__ */ c.jsxs(
            ae,
            {
              className: "project-option project-option-unreadable",
              styles: Aa,
              type: "button",
              variant: "subtle",
              disabled: !0,
              title: E.reason,
              "data-unreadable-project": E.id,
              role: "option",
              "aria-disabled": "true",
              "aria-selected": !1,
              children: [
                /* @__PURE__ */ c.jsx("strong", { children: E.id }),
                /* @__PURE__ */ c.jsx("span", { className: "project-option-count", children: y("projects.unreadable") })
              ]
            },
            `unreadable:${E.id}`
          )),
          v.length > 0 ? /* @__PURE__ */ c.jsx("p", { className: "project-options-heading", role: "presentation", children: y("pageSets.heading") }) : null,
          v.map((E, D) => /* @__PURE__ */ c.jsxs(
            ae,
            {
              id: `page-set-option-${D}`,
              className: `project-option page-set-option${o.projects.length + D === d ? " active" : ""}`,
              styles: Aa,
              type: "button",
              variant: "subtle",
              title: y("pageSets.openLabel", { set: E }),
              "data-page-set": E,
              role: "option",
              "aria-selected": !1,
              onClick: () => A(E),
              children: [
                /* @__PURE__ */ c.jsxs("strong", { children: [
                  /* @__PURE__ */ c.jsx("i", { className: "ph ph-files", "aria-hidden": "true" }),
                  " ",
                  E
                ] }),
                /* @__PURE__ */ c.jsx("span", { className: "project-option-count", children: y("pageSets.option") })
              ]
            },
            `set:${E}`
          )),
          B ? /* @__PURE__ */ c.jsx("p", { className: "project-options-empty", children: B }) : null
        ]
      }
    )
  ] });
}
function s0(e, t) {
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
    }
  }, o = Ue(
    "project-picker",
    t,
    /* @__PURE__ */ c.jsx(r0, { host: e, controller: n, boundary: t })
  );
  function r(s, a, i, l = []) {
    n.setProjects({ projects: s, query: a, currentProject: i, unreadable: l });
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
    destroy: o
  };
}
function a0(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function ou(e) {
  return e.kind ?? "text";
}
const i0 = 384;
function c0({ host: e, projectController: t }) {
  const [n, o] = h.useState([]), [r, s] = h.useState(() => /* @__PURE__ */ new Map()), [a, i] = h.useState([]), [l, u] = h.useState(""), [f, p] = h.useState([]), [d, m] = h.useState(!1), [g, b] = h.useState(!1);
  _e();
  const [x, w] = h.useState(null), k = h.useRef([]), C = h.useRef(d);
  C.current = d;
  const j = h.useRef(null), N = h.useRef(null);
  function T() {
    for (const E of k.current) URL.revokeObjectURL(E);
    k.current = [];
  }
  function A() {
    const E = {};
    for (const D of n) {
      const M = r.get(D.name);
      M && (E[D.name] = M);
    }
    return E;
  }
  function v(E, D) {
    s((M) => new Map(M).set(E, D));
  }
  async function P(E, D) {
    T(), p([]);
    const M = D.previews;
    if (M && M.length === D.variants.length) {
      p(D.variants.map((I, O) => ({ variant: I, url: M[O] ?? "" })));
      return;
    }
    const F = await Promise.all(D.variants.map(async (I) => {
      const O = await Pn(ei(E, I.name));
      return k.current.push(O), { variant: I, url: O };
    }));
    p(F);
  }
  async function L(E) {
    await e.guard(y("templates.downloadButton"), async () => {
      const D = e.project();
      if (!D) return;
      const M = URL.createObjectURL(await Mr(ei(D, E))), F = document.createElement("a");
      F.href = M, F.download = `${E}.png`, F.click(), setTimeout(() => URL.revokeObjectURL(M), 1e3);
    });
  }
  async function $(E, D) {
    await e.guard(E, async () => {
      const M = e.project();
      if (!M) return;
      const F = await qw(M, D, 1, i0);
      await P(M, F), e.say(Et("templates.renderedCount", F.variants.length, {
        what: E,
        version: je(F.templateVersion)
      }));
    });
  }
  async function z(E = null) {
    const D = e.project();
    if (s(/* @__PURE__ */ new Map()), i([]), u(""), T(), p([]), !D) {
      o([]), C.current = !1, m(!1);
      return;
    }
    const M = await Ww(D), F = M.isTemplate ? M.slots : [];
    o(F), C.current = F.length > 0, m(F.length > 0);
    const I = /* @__PURE__ */ new Map();
    for (const O of F)
      ou(O) === "color" && I.set(O.name, "#000000");
    if (E) {
      for (const [O, U] of E.values)
        F.some((W) => W.name === O) && I.set(O, U);
      i([...E.batch]), u(E.variantName);
    }
    s(I);
  }
  h.useLayoutEffect(() => {
    t.current = {
      projectChanged: z,
      draft: () => ({ values: new Map(r), batch: [...a], variantName: l }),
      setOpen: b,
      isVisible: () => C.current
    };
  }), h.useEffect(() => () => {
    t.current = null, T();
  }, [t]);
  async function _(E) {
    const D = E.currentTarget.files?.[0];
    E.currentTarget.value = "", D && await e.guard(y("templates.loadValues"), async () => {
      if (D.name.toLowerCase().endsWith(".csv")) {
        const I = e.project();
        if (!I) return;
        const O = await Uw(I, await D.text());
        i(O), e.say(Et("templates.loadedVariants", O.length, { file: D.name }));
        return;
      }
      const M = JSON.parse(await D.text());
      if (!Array.isArray(M)) throw new Error(y("templates.expectedArray"));
      const F = [];
      for (const I of M) {
        const O = I;
        if (typeof O.name != "string") throw new Error(y("templates.missingName"));
        const U = {};
        for (const [W, J] of Object.entries(O.values ?? {})) U[W] = String(J);
        F.push({ name: O.name, values: U });
      }
      i(F), e.say(Et("templates.loadedVariants", F.length, { file: D.name }));
    });
  }
  async function B(E) {
    const D = E.currentTarget.files?.[0];
    E.currentTarget.value = "";
    const M = x;
    w(null), !(!D || !M) && await e.guard(y("templates.importImage"), async () => {
      const F = e.project();
      if (!F) return;
      const I = await bc(F, D);
      v(M, I.asset.id), await e.refresh(), s((O) => new Map(O)), e.say(y("templates.importedImage", { file: D.name, slot: M }));
    });
  }
  const V = e.document()?.assets ?? [];
  return /* @__PURE__ */ c.jsxs(me, { component: "section", id: "templates", className: g ? "templates open" : "templates", hidden: !d, gap: "md", "aria-label": y("templates.drawerLabel"), children: [
    /* @__PURE__ */ c.jsxs(Ne, { justify: "space-between", align: "flex-start", children: [
      /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsx(te, { size: "xs", c: "dimmed", children: y("templates.workspace") }),
        /* @__PURE__ */ c.jsx(te, { component: "h2", fw: 700, children: y("templates.buildVariants") })
      ] }),
      /* @__PURE__ */ c.jsx(ae, { id: "templates-close", type: "button", variant: "subtle", title: y("templates.close"), "aria-label": y("common.close"), children: "×" })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 18rem), 1fr))", gap: "var(--mantine-spacing-md)" }, children: [
      /* @__PURE__ */ c.jsxs(me, { gap: "sm", children: [
        /* @__PURE__ */ c.jsx(te, { component: "h3", fw: 600, children: y("templates.fillSlots") }),
        /* @__PURE__ */ c.jsx(me, { id: "slot-form", gap: "sm", children: n.map((E) => {
          const D = ou(E), M = r.get(E.name) ?? (D === "color" ? "#000000" : "");
          return /* @__PURE__ */ c.jsxs(me, { gap: 4, "data-slot": E.name, children: [
            D === "image" ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
              /* @__PURE__ */ c.jsx(Co, { label: `${E.name}${E.required ? " *" : ""}`, title: E.description ?? void 0, "data-slot": E.name, value: r.get(E.name) ?? "", onChange: (F) => v(E.name, F ?? ""), data: [{ value: "", label: y(V.length ? "templates.leaveAsIs" : "templates.noImages") }, ...V.map((F) => ({ value: F.id, label: F.path }))] }),
              /* @__PURE__ */ c.jsx(ae, { type: "button", size: "xs", variant: "default", onClick: () => {
                w(E.name), j.current?.click();
              }, children: y("templates.importButton") })
            ] }) : D === "color" ? /* @__PURE__ */ c.jsx(tt, { type: "color", label: `${E.name}${E.required ? " *" : ""}`, title: E.description ?? void 0, "data-slot": E.name, value: M, onChange: (F) => v(E.name, F.currentTarget.value) }) : /* @__PURE__ */ c.jsx(tt, { label: `${E.name}${E.required ? " *" : ""}`, title: E.description ?? void 0, "data-slot": E.name, value: M, onChange: (F) => v(E.name, F.currentTarget.value) }),
            E.description && /* @__PURE__ */ c.jsx(te, { size: "xs", c: "dimmed", children: E.description })
          ] }, E.name);
        }) }),
        /* @__PURE__ */ c.jsx("input", { ref: j, id: "slot-image-file", type: "file", accept: "image/*,.svg", hidden: !0, onChange: (E) => {
          B(E);
        } }),
        /* @__PURE__ */ c.jsxs(Ne, { align: "end", wrap: "wrap", children: [
          /* @__PURE__ */ c.jsx(ae, { id: "preview-variant", type: "button", onClick: () => {
            $(y("templates.preview"), [{ name: "preview", values: A() }]);
          }, children: y("templates.preview") }),
          /* @__PURE__ */ c.jsx(tt, { id: "variant-name", label: y("templates.variantName"), value: l, onChange: (E) => u(E.currentTarget.value) }),
          /* @__PURE__ */ c.jsx(ae, { id: "add-variant", type: "button", variant: "default", onClick: () => {
            const E = l.trim();
            if (!E) {
              e.say(y("templates.variantNameRequired"), "error");
              return;
            }
            i((D) => [...D, { name: E, values: A() }]), u(""), e.say(y("templates.addedToBatch", { name: E }));
          }, children: y("templates.addToBatch") })
        ] })
      ] }),
      /* @__PURE__ */ c.jsxs(me, { gap: "sm", children: [
        /* @__PURE__ */ c.jsx(te, { component: "h3", fw: 600, children: y("templates.batch") }),
        /* @__PURE__ */ c.jsx(me, { component: "ol", id: "variant-rows", gap: "xs", m: 0, p: 0, children: a.map((E, D) => /* @__PURE__ */ c.jsx(Bn, { component: "li", withBorder: !0, p: "xs", children: /* @__PURE__ */ c.jsxs(Ne, { justify: "space-between", align: "flex-start", wrap: "nowrap", children: [
          /* @__PURE__ */ c.jsxs(me, { gap: 2, style: { minWidth: 0 }, children: [
            /* @__PURE__ */ c.jsx(te, { fw: 600, children: E.name }),
            /* @__PURE__ */ c.jsx(te, { size: "xs", c: "dimmed", children: Object.entries(E.values).map(([M, F]) => `${M}=${F}`).join("  ") })
          ] }),
          /* @__PURE__ */ c.jsx(ae, { type: "button", size: "xs", variant: "subtle", onClick: () => i((M) => M.filter((F, I) => I !== D)), children: y("templates.removeButton") })
        ] }) }, `${D}-${E.name}`)) }),
        /* @__PURE__ */ c.jsx("input", { ref: N, id: "values-file", type: "file", accept: "application/json,.json,text/csv,.csv", hidden: !0, onChange: (E) => {
          _(E);
        } }),
        /* @__PURE__ */ c.jsxs(Ne, { wrap: "wrap", children: [
          /* @__PURE__ */ c.jsx(ae, { id: "load-values", type: "button", variant: "default", onClick: () => N.current?.click(), children: y("templates.loadJson") }),
          /* @__PURE__ */ c.jsx(ae, { id: "render-batch", type: "button", disabled: !a.length, onClick: () => {
            $(y("templates.renderBatch"), a);
          }, children: a.length ? Et("templates.renderVariants", a.length) : y("templates.renderBatch") }),
          /* @__PURE__ */ c.jsx(ae, { id: "clear-batch", type: "button", variant: "default", disabled: !a.length, onClick: () => i([]), children: y("templates.clear") })
        ] })
      ] }),
      /* @__PURE__ */ c.jsxs(me, { gap: "sm", children: [
        /* @__PURE__ */ c.jsx(te, { component: "h3", fw: 600, children: y("templates.renderedVariants") }),
        /* @__PURE__ */ c.jsx("div", { id: "gallery", style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(12rem, 1fr))", gap: "var(--mantine-spacing-sm)" }, children: f.map(({ variant: E, url: D }) => /* @__PURE__ */ c.jsxs(Bn, { component: "figure", withBorder: !0, p: "sm", m: 0, children: [
          /* @__PURE__ */ c.jsx("img", { src: D, alt: y("templates.variantAlt", { name: E.name }), decoding: "async", style: { display: "block", width: "100%", height: "auto" } }),
          /* @__PURE__ */ c.jsxs(me, { component: "figcaption", gap: 4, mt: "sm", children: [
            /* @__PURE__ */ c.jsx(te, { component: "strong", children: E.name }),
            /* @__PURE__ */ c.jsx(te, { size: "xs", children: y("templates.bytesSize", { width: je(E.width), height: je(E.height), bytes: je(E.bytes) }) }),
            /* @__PURE__ */ c.jsx(te, { component: "code", size: "xs", title: E.hash, children: E.hash.replace(/^sha256:/, "").slice(0, 12) }),
            /* @__PURE__ */ c.jsx(ae, { type: "button", variant: "default", size: "xs", onClick: () => {
              L(E.name);
            }, children: y("templates.downloadButton") })
          ] })
        ] }, `${E.name}-${E.hash}`)) })
      ] })
    ] })
  ] });
}
function l0(e) {
  const t = a0("templates-mantine-mount"), n = { current: null };
  return Ue("templates", t, /* @__PURE__ */ c.jsx(c0, { host: e, projectController: n })), {
    projectChanged: async (o) => {
      await n.current?.projectChanged(o);
    },
    draft: () => n.current?.draft() ?? { values: /* @__PURE__ */ new Map(), batch: [], variantName: "" },
    setOpen: (o) => n.current?.setOpen(o),
    isVisible: () => n.current?.isVisible() ?? !1
  };
}
function ru(e, t) {
  return !!(e?.group && t?.group && e.group.set === t.group.set);
}
const Ma = "application/x-assemblash-tab";
function u0({ host: e, bind: t }) {
  _e();
  const [n, o] = h.useState([]), [r, s] = h.useState(null), a = h.useRef(null), i = h.useRef(null);
  if (h.useEffect(() => {
    t(o);
  }, [t]), h.useEffect(() => {
    const d = a.current;
    d && (a.current = null, i.current?.querySelector(`[data-tab-id="${CSS.escape(d)}"]`)?.focus());
  }, [n]), n.length === 0) return null;
  const l = (d) => {
    const m = n[(d + n.length) % n.length];
    m && i.current?.querySelector(`[data-tab-id="${CSS.escape(m.id)}"]`)?.focus();
  }, u = (d, m, g) => {
    const b = d.key === "ArrowLeft" ? -1 : d.key === "ArrowRight" ? 1 : 0;
    if ((b !== 0 || ["Home", "End", "Delete"].includes(d.key)) && d.stopPropagation(), b !== 0 && d.altKey && d.shiftKey) {
      d.preventDefault(), a.current = g.id, e.move(g.id, m + b);
      return;
    }
    b !== 0 ? (d.preventDefault(), l(m + b)) : d.key === "Home" || d.key === "End" ? (d.preventDefault(), l(d.key === "Home" ? 0 : n.length - 1)) : d.key === "Delete" && (d.preventDefault(), e.close(g.id));
  }, f = (d, m) => {
    d.button === 1 && (d.preventDefault(), e.close(m));
  }, p = (d, m) => {
    const g = d.currentTarget.getBoundingClientRect();
    return d.clientX > g.left + g.width / 2 ? m + 1 : m;
  };
  return /* @__PURE__ */ c.jsx(
    "div",
    {
      ref: i,
      className: "project-tabs",
      role: "tablist",
      "aria-label": y("tabs.label"),
      title: y("tabs.reorderHint"),
      onDragLeave: (d) => {
        d.currentTarget.contains(d.relatedTarget) || s(null);
      },
      children: n.map((d, m) => {
        const g = d.group, b = !!g && !ru(n[m - 1], d), x = !!g && !ru(d, n[m + 1]), w = g ? y("tabs.page", { page: g.page, count: g.count, set: g.set }) : "", k = [d.name, w, d.changed ? y("tabs.changed") : ""].filter(Boolean).join(" — ");
        return /* @__PURE__ */ c.jsxs(
          "div",
          {
            className: "project-tab",
            "data-active": d.active || void 0,
            "data-changed": d.changed || void 0,
            "data-page-set": g?.set,
            "data-page-number": g?.page,
            "data-group-start": b || void 0,
            "data-group-end": x || void 0,
            "data-drop": r === m ? "before" : r === m + 1 && m === n.length - 1 ? "after" : void 0,
            draggable: !0,
            onDragStart: (C) => {
              C.dataTransfer.setData(Ma, d.id), C.dataTransfer.effectAllowed = "move";
            },
            onDragOver: (C) => {
              C.dataTransfer.types.includes(Ma) && (C.preventDefault(), C.dataTransfer.dropEffect = "move", s(p(C, m)));
            },
            onDrop: (C) => {
              const j = C.dataTransfer.getData(Ma);
              if (s(null), !j) return;
              C.preventDefault();
              const N = n.findIndex((A) => A.id === j);
              let T = p(C, m);
              N >= 0 && N < T && (T -= 1), e.move(j, T);
            },
            onDragEnd: () => s(null),
            children: [
              b && g ? /* @__PURE__ */ c.jsxs("span", { className: "project-tab-group-label", "data-group-label": g.set, title: y("tabs.groupLabel", { set: g.set }), children: [
                /* @__PURE__ */ c.jsx("i", { className: "ph ph-files", "aria-hidden": "true" }),
                g.set
              ] }) : null,
              /* @__PURE__ */ c.jsxs(
                Kn,
                {
                  className: "project-tab-button",
                  role: "tab",
                  id: `project-tab-${d.id}`,
                  "data-tab-id": d.id,
                  "aria-selected": d.active,
                  tabIndex: d.active ? 0 : -1,
                  title: k,
                  onClick: () => e.activate(d.id),
                  onAuxClick: (C) => f(C, d.id),
                  onMouseDown: (C) => {
                    C.button === 1 && C.preventDefault();
                  },
                  onKeyDown: (C) => u(C, m, d),
                  children: [
                    g ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
                      /* @__PURE__ */ c.jsx("span", { className: "project-tab-page", "data-tab-page": g.page, "aria-hidden": "true", children: g.page }),
                      /* @__PURE__ */ c.jsx("span", { className: "project-tab-thumb", "aria-hidden": "true", children: d.thumbnail ? /* @__PURE__ */ c.jsx("img", { src: d.thumbnail, alt: "", "data-tab-thumbnail": d.id, draggable: !1 }) : null })
                    ] }) : null,
                    /* @__PURE__ */ c.jsx("span", { className: "project-tab-name", children: d.name }),
                    w ? /* @__PURE__ */ c.jsx("span", { className: "sr-only", children: `, ${w}` }) : null,
                    d.changed ? /* @__PURE__ */ c.jsx("span", { className: "project-tab-marker", "data-tab-marker": d.id, role: "img", "aria-label": y("tabs.changed") }) : null
                  ]
                }
              ),
              /* @__PURE__ */ c.jsx(
                Cs,
                {
                  size: "sm",
                  className: "project-tab-close",
                  "data-tab-close": d.id,
                  tabIndex: -1,
                  "aria-label": y("tabs.close", { name: d.name }),
                  title: y("tabs.close", { name: d.name }),
                  onClick: () => e.close(d.id)
                }
              )
            ]
          },
          d.id
        );
      })
    }
  );
}
function d0(e, t) {
  let n = [], o = null;
  const r = (s) => {
    o = s, s(n);
  };
  return Ue("project-tabs", t, /* @__PURE__ */ c.jsx(u0, { host: e, bind: r })), {
    setTabs(s) {
      n = s, o?.(s);
    }
  };
}
const Zo = (e) => /* @__PURE__ */ c.jsx("i", { className: `ph ${e}`, "aria-hidden": "true" });
function hs(e) {
  return e.name ?? (e.type === "text" ? e.text : e.type) ?? e.type;
}
function f0(e) {
  return e.type === "shape" ? { rect: "ph-square", ellipse: "ph-circle", line: "ph-line-segment", path: "ph-bezier-curve" }[vp(e) ?? ""] ?? "ph-shapes" : { text: "ph-text-t", image: "ph-image", svg: "ph-pen-nib", group: "ph-stack" }[e.type] ?? "ph-square";
}
function p0({ layer: e, finish: t }) {
  const n = h.useRef(null), o = h.useRef(!1);
  h.useEffect(() => {
    n.current?.focus(), n.current?.select();
  }, []);
  const r = (s) => {
    o.current || (o.current = !0, t(s ? n.current?.value.trim() ?? "" : null));
  };
  return /* @__PURE__ */ c.jsx(
    tt,
    {
      ref: n,
      size: "xs",
      autoFocus: !0,
      defaultValue: hs(e),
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
function h0({ layer: e, depth: t, parent: n, inheritedGuard: o, snapshot: r, commands: s, elementProps: a, renaming: i, startRename: l, finishRename: u, expanded: f, hasChildren: p, toggleExpanded: d }) {
  const [m, g] = h.useState(!1), [b, x] = h.useState(!1), w = h.useRef(null);
  h.useEffect(() => () => {
    w.current && clearTimeout(w.current.timer);
  }, []);
  const k = r.selectedIds.includes(e.id), C = !o && pr(e), j = o || !!ds(e), N = !o && !e.protected && !e.readOnly, T = (v, P) => {
    k || s.select(e.id, !1), s.contextMenu?.(e.id, v, P);
  }, A = () => {
    w.current && clearTimeout(w.current.timer);
  };
  return /* @__PURE__ */ c.jsx(
    ee,
    {
      ...a,
      className: `${a.className} layer${k ? " selected" : ""}${j ? " guarded" : ""}${e.visible === !1 ? " hidden-layer" : ""}${m ? " dragging" : ""}${b ? " drop-target" : ""}`,
      "data-id": e.id,
      "data-type": e.type,
      "data-parent": n ?? "",
      style: { ...a.style, "--layer-depth": t, paddingInlineStart: 8 + t * 16 },
      draggable: C,
      onClick: (v) => {
        if (w.current?.fired) {
          w.current = null;
          return;
        }
        a.onClick(v), s.select(e.id, v.shiftKey || v.ctrlKey || v.metaKey);
      },
      onContextMenu: (v) => {
        v.preventDefault(), T(v.clientX, v.clientY);
      },
      onPointerDown: (v) => {
        if (v.pointerType !== "touch" || !s.contextMenu) return;
        A();
        const P = v.clientX, L = v.clientY;
        w.current = { x: P, y: L, fired: !1, timer: setTimeout(() => {
          w.current && (w.current.fired = !0), T(P, L);
        }, 450) };
      },
      onPointerMove: (v) => {
        w.current && Math.hypot(v.clientX - w.current.x, v.clientY - w.current.y) > 8 && A();
      },
      onPointerUp: A,
      onPointerCancel: A,
      onDragStart: (v) => {
        v.dataTransfer.setData("text/plain", e.id), g(!0);
      },
      onDragEnd: () => {
        g(!1), x(!1);
      },
      onDragOver: (v) => {
        v.preventDefault(), x(!0);
      },
      onDragLeave: () => x(!1),
      onDrop: (v) => {
        v.preventDefault(), x(!1);
        const P = v.dataTransfer.getData("text/plain");
        if (!P || P === e.id || !r.document) return;
        const L = Ve($e(r.document)), $ = n ? L.find((B) => B.layer.id === n)?.layer : null, z = $?.type === "group" ? $.children ?? [] : $e(r.document), _ = Math.max(0, z.findIndex((B) => B.id === e.id) + 1);
        s.reorder(P, e.id, e.type === "group" ? { at: "in", parent: e.id } : n ? { at: "in", parent: n, index: _ } : { at: "root", index: _ });
      },
      children: /* @__PURE__ */ c.jsxs(Ne, { gap: "xs", wrap: "nowrap", children: [
        p ? /* @__PURE__ */ c.jsx(
          tr,
          {
            className: "layer-control",
            size: "sm",
            variant: "subtle",
            "data-layer-toggle": e.id,
            title: y(f ? "layers.collapseGroup" : "layers.expandGroup"),
            "aria-label": y(f ? "layers.collapseGroup" : "layers.expandGroup"),
            "aria-expanded": f,
            onClick: (v) => {
              v.stopPropagation(), d();
            },
            children: Zo(f ? "ph-caret-down" : "ph-caret-right")
          }
        ) : null,
        /* @__PURE__ */ c.jsx(
          tr,
          {
            className: "layer-control",
            size: "sm",
            variant: "subtle",
            disabled: !C,
            title: y(e.visible === !1 ? "layers.show" : "layers.hide"),
            "aria-label": y(e.visible === !1 ? "layers.show" : "layers.hide"),
            onClick: (v) => {
              v.stopPropagation(), s.toggleVisibility(e.id);
            },
            children: Zo(e.visible === !1 ? "ph-eye-slash" : "ph-eye")
          }
        ),
        /* @__PURE__ */ c.jsx(ee, { className: "layer-icon", children: Zo(f0(e)) }),
        /* @__PURE__ */ c.jsx(ee, { style: { flex: 1, minWidth: 0 }, children: i ? /* @__PURE__ */ c.jsx(p0, { layer: e, finish: (v) => {
          u(), v !== null && v !== (e.name ?? "") && s.rename(e.id, v);
        } }) : /* @__PURE__ */ c.jsx(
          te,
          {
            component: "span",
            className: "name",
            size: "sm",
            truncate: !0,
            title: ds(e) ?? y("layers.renameHint"),
            onDoubleClick: (v) => {
              v.stopPropagation(), C && l();
            },
            children: hs(e)
          }
        ) }),
        /* @__PURE__ */ c.jsx(
          tr,
          {
            className: "layer-control",
            size: "sm",
            variant: "subtle",
            disabled: !N,
            title: y(e.locked ? "layers.unlock" : "layers.lock"),
            "aria-label": y(e.locked ? "layers.unlock" : "layers.lock"),
            onClick: (v) => {
              v.stopPropagation(), s.toggleLocked(e.id);
            },
            children: Zo(e.locked ? "ph-lock" : "ph-lock-open")
          }
        )
      ] })
    }
  );
}
function m0({ snapshot: e, commands: t }) {
  _e();
  const [n, o] = h.useState(null), [r, s] = h.useState({}), a = e.document ? $e(e.document) : [], i = h.useMemo(() => {
    const p = e.query.trim().toLowerCase(), d = (g) => hs(g).toLowerCase().includes(p) || g.type === "group" && (g.children ?? []).some(d), m = (g, b, x) => [...g].reverse().filter((w) => !p || d(w)).map((w) => ({
      value: w.id,
      label: hs(w),
      layer: w,
      parent: b,
      guarded: x,
      ...w.type === "group" ? { children: m(w.children ?? [], w.id, x || !pr(w)) } : {}
    }));
    return m(e.document ? $e(e.document) : [], null, !1);
  }, [e.document, e.query]), l = h.useMemo(() => {
    const p = /* @__PURE__ */ new Map(), d = (m) => {
      for (const g of m)
        p.set(g.value, g), g.children && d(g.children);
    };
    return d(i), p;
  }, [i]), u = h.useMemo(() => Object.fromEntries([...l.keys()].map((p) => [p, r[p] ?? !0])), [l, r]), f = lp({
    multiple: !0,
    selectedState: [...e.selectedIds],
    expandedState: u,
    onExpandedStateChange: s,
    onSelectedStateChange(p) {
      if (p.length) {
        t.select(p[0], !1);
        for (const d of p.slice(1)) t.select(d, !0);
      }
    }
  });
  return i.length ? /* @__PURE__ */ c.jsx(
    ea,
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
      onKeyDown: (p) => {
        const d = p.target;
        if (d.getAttribute("role") !== "treeitem" && !d.classList.contains("layer")) return;
        const m = l.get(d.dataset.value ?? "");
        if (m && (p.key === "F2" && (p.preventDefault(), p.stopPropagation(), !m.guarded && pr(m.layer) && o(m.value)), (p.key === "Enter" || p.key === " ") && (p.preventDefault(), p.stopPropagation(), t.select(m.value, p.shiftKey || p.ctrlKey || p.metaKey)), p.key === "F10" && p.shiftKey)) {
          p.preventDefault(), p.stopPropagation(), e.selectedIds.includes(m.value) || t.select(m.value, !1);
          const g = (d.classList.contains("layer") ? d : d.querySelector(".layer")).getBoundingClientRect();
          t.contextMenu?.(m.value, g.left + 24, g.top + 24);
        }
      },
      renderNode: ({ node: p, level: d, elementProps: m, expanded: g, hasChildren: b }) => {
        const { layer: x, parent: w, guarded: k } = p;
        return /* @__PURE__ */ c.jsx(
          h0,
          {
            layer: x,
            depth: d - 1,
            parent: w,
            inheritedGuard: k,
            snapshot: e,
            commands: t,
            elementProps: m,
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
  ) : /* @__PURE__ */ c.jsx(ee, { component: "ul", id: "layers", role: "tree", "aria-label": y("layers.tab"), m: 0, p: 0, style: { listStyle: "none" }, children: /* @__PURE__ */ c.jsx(ee, { component: "li", className: `layers-empty${a.length ? " compact" : ""}`, p: "md", children: /* @__PURE__ */ c.jsxs(me, { gap: "xs", align: "center", children: [
    /* @__PURE__ */ c.jsx(ee, { children: Zo(a.length ? "ph-magnifying-glass" : "ph-stack-simple") }),
    /* @__PURE__ */ c.jsx(te, { fw: 600, children: y(a.length ? "layers.noMatching" : "layers.none") }),
    /* @__PURE__ */ c.jsx(te, { size: "sm", c: "dimmed", children: y(a.length ? "layers.trySearch" : "layers.emptyHint") })
  ] }) }) });
}
function g0({ snapshot: e }) {
  return _e(), /* @__PURE__ */ c.jsx(ee, { component: "ol", id: "history", m: 0, p: "sm", children: [...e.history?.entries ?? []].reverse().map((t) => /* @__PURE__ */ c.jsx(
    ee,
    {
      component: "li",
      className: t.position > (e.history?.position ?? 0) ? "undone" : void 0,
      py: "xs",
      children: /* @__PURE__ */ c.jsx(te, { size: "sm", c: t.position > (e.history?.position ?? 0) ? "dimmed" : void 0, children: `${t.position}. ${t.kind} — ${t.actor.kind}${t.actor.detail ? ` (${t.actor.detail})` : ""}` })
    },
    t.transaction
  )) });
}
function v0({ snapshot: e, commands: t }) {
  _e();
  const [n, o] = h.useState(e.dock ?? "properties");
  h.useEffect(() => {
    e.dock && o(e.dock);
  }, [e.dock]);
  const r = e.document ? Ve($e(e.document)) : [], s = r.filter((l) => e.selectedIds.includes(l.layer.id)), a = s.length > 0 && s.every((l) => {
    if (!pr(l.layer)) return !1;
    let u = l.parent;
    for (; u; ) {
      const f = r.find((p) => p.layer.id === u);
      if (!f || !pr(f.layer)) return !1;
      u = f.parent;
    }
    return !0;
  }), i = (l) => {
    (l === "properties" || l === "layers" || l === "history") && (o(l), t.showDock(l));
  };
  return /* @__PURE__ */ c.jsxs(
    ht,
    {
      value: n,
      onChange: i,
      keepMounted: !0,
      keepMountedMode: "display-none",
      className: "structure-tabs",
      styles: {
        root: { display: "flex", width: "100%", height: "100%", minHeight: 0, flexDirection: "column" },
        list: {
          display: "flex",
          width: "100%",
          flex: "0 0 auto",
          borderBottom: "1px solid var(--color-line-strong)",
          backgroundColor: "var(--color-surface-subtle)"
        },
        tab: {
          minWidth: 0,
          minHeight: "var(--inspector-height)",
          flex: "1 1 0",
          paddingInline: "var(--space-2)",
          whiteSpace: "nowrap"
        },
        panel: { width: "100%", minHeight: 0, flex: "1 1 auto", overflow: "auto" }
      },
      children: [
        /* @__PURE__ */ c.jsxs(ht.List, { children: [
          /* @__PURE__ */ c.jsx(ht.Tab, { id: "properties-tab", value: "properties", children: y("properties.tab") }),
          /* @__PURE__ */ c.jsx(ht.Tab, { id: "layers-tab", value: "layers", children: y("layers.tab") }),
          /* @__PURE__ */ c.jsx(ht.Tab, { id: "history-tab", value: "history", children: y("history.tab") })
        ] }),
        /* @__PURE__ */ c.jsx(ht.Panel, { value: "properties", id: "properties-panel", className: "dock-view", children: /* @__PURE__ */ c.jsx("div", { id: "advanced-inspector" }) }),
        /* @__PURE__ */ c.jsx(ht.Panel, { value: "layers", id: "layers-view", className: "dock-view", children: /* @__PURE__ */ c.jsxs(me, { className: "layers-content", gap: "sm", p: "sm", children: [
          /* @__PURE__ */ c.jsx(
            tt,
            {
              id: "layer-search",
              value: e.query,
              disabled: su(e.document),
              placeholder: y(su(e.document) ? "layers.noSearch" : "layers.searchPlaceholder"),
              "aria-label": y("layers.searchPlaceholder"),
              onChange: (l) => t.setQuery(l.currentTarget.value)
            }
          ),
          /* @__PURE__ */ c.jsx(m0, { snapshot: e, commands: t }),
          /* @__PURE__ */ c.jsxs(Ne, { gap: "xs", children: [
            /* @__PURE__ */ c.jsx(ae, { id: "group-layers", variant: "default", size: "xs", disabled: !a || s.length < 2, onClick: t.groupSelection, children: y("layers.groupButton") }),
            /* @__PURE__ */ c.jsx(ae, { id: "delete-layer", variant: "light", color: "red", size: "xs", disabled: !a, onClick: t.deleteSelection, children: y("layers.deleteButton") })
          ] })
        ] }) }),
        /* @__PURE__ */ c.jsx(ht.Panel, { value: "history", id: "history-view", className: "dock-view", children: /* @__PURE__ */ c.jsx(g0, { snapshot: e }) })
      ]
    }
  );
}
function su(e) {
  return !e || $e(e).length === 0;
}
function y0(e, t, n) {
  let o = (a) => {
  };
  function r() {
    const [a, i] = h.useState(t);
    return h.useEffect(() => (o = (l) => i({ ...l }), () => {
      o = () => {
      };
    }), []), /* @__PURE__ */ c.jsx(v0, { snapshot: a, commands: n });
  }
  const s = Ue("structure", e, /* @__PURE__ */ c.jsx(r, {}));
  return { setSnapshot: (a) => o(a), destroy: s };
}
function b0(e) {
  return typeof e == "string" ? e : JSON.stringify(e, null, 2);
}
function ms(e) {
  return Array.isArray(e) ? `[${e.map(ms).join(",")}]` : e && typeof e == "object" ? `{${Object.keys(e).sort().map(
    (t) => `${JSON.stringify(t)}:${ms(e[t])}`
  ).join(",")}}` : JSON.stringify(e);
}
function au(e, t) {
  if (typeof e == "string" && typeof t == "string") {
    const n = (o) => {
      const r = /^#([\da-f]{6})([\da-f]{2})?$/i.exec(o);
      return r ? `${r[1].toLowerCase()}${(r[2] ?? "ff").toLowerCase()}` : o;
    };
    return n(e) === n(t);
  }
  return ms(e) === ms(t);
}
function Pp({ id: e, label: t, value: n, className: o, compact: r = !1, disabled: s = !1, onCommit: a, clear: i }) {
  _e();
  const l = typeof n == "string" ? n : "#000000", [u, f] = h.useState(typeof n == "string" ? "solid" : "json"), [p, d] = h.useState(l), [m, g] = h.useState(b0(n)), [b, x] = h.useState(""), [w, k] = h.useState(!1), C = h.useRef(n);
  function j(v) {
    let P = v.trim();
    /^#[\da-f]{6}(?:[\da-f]{2})?$/i.test(P) && (typeof C.current == "string" && /^#[\da-f]{6}$/i.test(C.current) && /^#([\da-f]{6})ff$/i.test(P) && (P = P.slice(0, 7)), x(""), !au(C.current, P) && (C.current = P, a(P)));
  }
  function N() {
    let v;
    try {
      v = JSON.parse(m);
    } catch {
      x(y("paint.jsonSyntaxError"));
      return;
    }
    if (!v || typeof v != "object" || Array.isArray(v) || !("kind" in v)) {
      x(y("paint.jsonObjectError"));
      return;
    }
    x("");
    const P = v;
    au(C.current, P) || (C.current = P, a(P));
  }
  const T = /* @__PURE__ */ c.jsxs(me, { gap: "xs", className: "paint-input", "data-paint-editor": e, children: [
    /* @__PURE__ */ c.jsx(
      Zn,
      {
        "aria-label": t,
        value: u,
        onChange: (v) => f(v),
        data: [
          { value: "solid", label: y("paint.solid") },
          { value: "json", label: y("paint.json") }
        ],
        disabled: s,
        size: "xs"
      }
    ),
    u === "solid" ? /* @__PURE__ */ c.jsxs(Ne, { align: "end", wrap: "nowrap", gap: "xs", children: [
      /* @__PURE__ */ c.jsx(
        Nr,
        {
          id: `${e}-solid`,
          classNames: o ? { input: o } : void 0,
          label: t,
          value: p,
          format: "hexa",
          fixOnBlur: !1,
          disabled: s,
          onChange: (v) => d(v),
          onChangeEnd: j,
          onBlur: (v) => j(v.currentTarget.value),
          "aria-label": t,
          "data-paint-solid": e,
          style: { flex: 1 }
        }
      ),
      i ? /* @__PURE__ */ c.jsx(
        ae,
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
    ] }) : /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
      /* @__PURE__ */ c.jsx(
        Gn,
        {
          id: `${e}-json`,
          classNames: { input: o ? `${o} paint-json` : "paint-json" },
          label: t,
          value: m,
          onChange: (v) => g(v.currentTarget.value),
          minRows: 4,
          autosize: !0,
          disabled: s,
          error: b || void 0,
          "aria-label": t,
          "data-paint-json": e
        }
      ),
      /* @__PURE__ */ c.jsxs(Ne, { justify: "space-between", align: "center", children: [
        /* @__PURE__ */ c.jsx(te, { size: "xs", c: "dimmed", children: y("paint.jsonHint") }),
        /* @__PURE__ */ c.jsxs(Ne, { gap: "xs", children: [
          /* @__PURE__ */ c.jsx(ae, { id: `${e}-apply-json`, type: "button", size: "xs", variant: "light", disabled: s, onClick: N, children: y("paint.applyJson") }),
          i ? /* @__PURE__ */ c.jsx(
            ae,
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
    b ? /* @__PURE__ */ c.jsx(te, { size: "xs", c: "red", role: "alert", children: b }) : null
  ] });
  if (!r) return T;
  const A = typeof n == "string" ? { backgroundColor: n } : { background: "linear-gradient(135deg, var(--color-accent) 0 50%, var(--color-surface-subtle) 50% 100%)" };
  return /* @__PURE__ */ c.jsxs(
    qe,
    {
      id: e,
      opened: w,
      onChange: k,
      position: "bottom-start",
      offset: 6,
      width: "min(20rem, calc(100vw - 1rem))",
      withinPortal: !0,
      trapFocus: !0,
      returnFocus: !0,
      zIndex: 400,
      shadow: "md",
      children: [
        /* @__PURE__ */ c.jsx(qe.Target, { children: /* @__PURE__ */ c.jsx(
          tr,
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
            onClick: () => k((v) => !v),
            children: /* @__PURE__ */ c.jsx("span", { className: "paint-swatch", "aria-hidden": "true", style: A })
          }
        ) }),
        /* @__PURE__ */ c.jsx(qe.Dropdown, { className: "paint-popover", "data-paint-popover": e, children: T })
      ]
    }
  );
}
let w0 = 0;
function x0(e, t) {
  return Ue(`paint-${++w0}`, e, /* @__PURE__ */ c.jsx(Pp, { ...t }));
}
let Ap = 0;
function xc(e) {
  return JSON.stringify([e.project, e.document, e.layer]);
}
function Mp(e) {
  const t = e.runs.every(ai) && e.runs.map((n) => n.text).join("") === e.text;
  return { capture: structuredClone(e), rows: e.runs.map((n) => ({ key: ++Ap, raw: structuredClone(n), legacy: !t || !ai(n) })), error: "", pending: !1 };
}
function iu(e = "") {
  return { key: ++Ap, raw: { text: e } };
}
function ts(e) {
  return !e.legacy && !!e.raw && typeof e.raw == "object" && !Array.isArray(e.raw) && typeof e.raw.text == "string";
}
function ai(e) {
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
  return !(n != null && !S0(n));
}
function S0(e) {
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
function C0(e, t, n) {
  const o = structuredClone(e);
  return n === void 0 ? delete o[t] : o[t] = structuredClone(n), o;
}
function yo(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function Ia(e, t) {
  return Object.fromEntries(Object.entries(structuredClone(e)).filter(([n]) => !t.includes(n)));
}
function cu(e) {
  const t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Set();
  for (const o of e) {
    if (!yo(o) || typeof o.offset != "number" || !Number.isFinite(o.offset)) continue;
    const r = o.offset;
    t.has(r) && n.add(r), t.set(r, o);
  }
  for (const o of n) t.delete(o);
  return t;
}
function j0(e, t) {
  if (!yo(e) || !yo(t) || e.kind !== t.kind || !["linear", "radial"].includes(String(t.kind))) return structuredClone(t);
  const n = t.kind === "radial", o = {
    ...Ia(e, n ? ["kind", "center", "radius", "stops"] : ["kind", "angle", "stops"]),
    ...structuredClone(t)
  };
  if (Array.isArray(e.stops) && Array.isArray(t.stops)) {
    const r = cu(e.stops), s = cu(t.stops);
    o.stops = t.stops.map((a) => {
      if (!yo(a) || typeof a.offset != "number" || !s.has(a.offset)) return structuredClone(a);
      const i = r.get(a.offset);
      return { ...i ? Ia(i, ["offset", "color", "alpha"]) : {}, ...structuredClone(a) };
    });
  }
  if (n && yo(e.center)) {
    const r = Ia(e.center, ["x", "y"]);
    yo(t.center) ? o.center = { ...r, ...structuredClone(t.center) } : !Object.hasOwn(t, "center") && Object.keys(r).length && (o.center = { ...r, x: 0.5, y: 0.5 });
  }
  return o;
}
function ii(e) {
  return JSON.stringify(e.rows.map((t) => t.raw)) !== JSON.stringify(e.capture.runs);
}
function k0(e) {
  if (!ii(e)) return null;
  const t = e.rows.map((o) => structuredClone(o.raw)), n = { op: "update", id: e.capture.layer, runs: t };
  if (t.length && e.rows.every(ts) && t.every(ai)) {
    const o = t.map((r) => r.text).join("");
    o !== e.capture.text && Object.assign(n, { text: o });
  }
  return n;
}
function E0(e) {
  _e();
  const [, t] = h.useState(0), n = h.useRef(null), o = xc(e.capture), r = e.drafts.get(o), s = e.disabled || !!r?.pending || !!r?.reconcile, a = () => t((g) => g + 1), i = (g) => requestAnimationFrame(() => {
    (n.current ?? [...document.querySelectorAll("[data-runs-editor]")].find((x) => x.dataset.runsIdentity === o))?.querySelector(g)?.focus();
  }), l = (g) => {
    e.drafts.set(o, g), a();
  }, u = () => {
    l(Mp(e.capture)), i("#runs-add");
  }, f = (g, b, x) => {
    if (!r || s) return;
    const w = r.rows[g];
    ts(w) && (w.raw = C0(w.raw, b, x), r.error = "", l(r));
  };
  async function p() {
    if (!r || s || !ii(r)) return;
    r.pending = !0, r.error = "", l(r);
    const g = await e.submit(r);
    r.pending = !1, g.status === "applied" ? e.drafts.delete(o) : (r.error = g.error, r.reconcile = g.status === "committed" || g.status === "unknown"), a(), i(g.status === "applied" ? "#runs-edit" : "#runs-error");
  }
  async function d() {
    if (!r || r.pending) return;
    r.pending = !0, l(r);
    const g = await e.reload();
    g ? (r.pending = !1, r.error = g, l(r), i("#runs-error")) : i("textarea[data-run-text], #runs-add");
  }
  function m(g, b, x, w, k) {
    const C = g[x], j = C != null, N = `run-${r.rows[b].key}-${x}`, T = `${y("runs.row", { number: b + 1 })}: ${y(w)}`;
    return /* @__PURE__ */ c.jsxs(me, { gap: 4, style: { minWidth: 0 }, children: [
      /* @__PURE__ */ c.jsx(
        Co,
        {
          "aria-label": `${T}: ${y("runs.mode")}`,
          label: y(w),
          size: "xs",
          value: j ? "value" : "inherit",
          data: [{ value: "inherit", label: y("runs.inherit") }, { value: "value", label: y("runs.override") }],
          disabled: s,
          onChange: (A) => f(b, x, A === "inherit" ? void 0 : k)
        }
      ),
      x === "fontFamily" ? /* @__PURE__ */ c.jsx(Ix, { host: e.fonts, label: T, value: String(j ? C : k), disabled: s || !j, onCommit: (A) => f(b, x, A) }) : x === "fontStyle" ? /* @__PURE__ */ c.jsx(
        Co,
        {
          id: N,
          "aria-label": T,
          size: "xs",
          value: String(j ? C : k),
          disabled: s || !j,
          data: [{ value: "normal", label: y("runs.normal") }, { value: "italic", label: y("runs.italic") }],
          onChange: (A) => f(b, x, A)
        }
      ) : /* @__PURE__ */ c.jsx(
        tt,
        {
          id: N,
          "aria-label": T,
          size: "xs",
          type: "number",
          value: String(j ? C : k),
          disabled: s || !j,
          onChange: (A) => {
            const v = A.currentTarget.value;
            f(b, x, v === "" ? "" : Number(v));
          }
        }
      )
    ] }, x);
  }
  return /* @__PURE__ */ c.jsx("div", { ref: n, className: "runs-editor", "data-runs-editor": !0, "data-runs-identity": o, onKeyDown: (g) => g.stopPropagation(), children: /* @__PURE__ */ c.jsxs(me, { gap: "xs", children: [
    /* @__PURE__ */ c.jsx(te, { fw: 600, children: y("runs.title") }),
    /* @__PURE__ */ c.jsx(te, { size: "xs", c: "dimmed", children: y("runs.help") }),
    r ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
      r.capture.version !== e.capture.version && /* @__PURE__ */ c.jsx(te, { size: "xs", c: "orange", role: "status", children: y("runs.conflict") }),
      /* @__PURE__ */ c.jsx(at, { "aria-label": y("runs.title"), style: { tableLayout: "fixed", width: "100%" }, children: /* @__PURE__ */ c.jsx(at.Tbody, { children: r.rows.map((g, b) => /* @__PURE__ */ c.jsx(at.Tr, { "data-run-row": g.key, children: /* @__PURE__ */ c.jsx(at.Td, { style: { padding: "8px 0" }, children: /* @__PURE__ */ c.jsxs(me, { gap: "xs", children: [
        /* @__PURE__ */ c.jsxs(Ne, { justify: "space-between", gap: 4, children: [
          /* @__PURE__ */ c.jsx(te, { size: "sm", fw: 600, children: y("runs.row", { number: b + 1 }) }),
          /* @__PURE__ */ c.jsxs(Ne, { gap: 4, wrap: "wrap", children: [
            [[-1, "runs.up"], [1, "runs.down"]].map(([x, w]) => /* @__PURE__ */ c.jsx(
              ae,
              {
                size: "compact-xs",
                variant: "subtle",
                "aria-label": `${y(w)}: ${b + 1}`,
                "data-run-move": x,
                disabled: s || b + x < 0 || b + x >= r.rows.length,
                onClick: () => {
                  [r.rows[b], r.rows[b + x]] = [r.rows[b + x], r.rows[b]], l(r), i(`[data-run-row="${g.key}"] textarea`);
                },
                children: y(w)
              },
              x
            )),
            /* @__PURE__ */ c.jsx(
              ae,
              {
                size: "compact-xs",
                variant: "subtle",
                color: "red",
                "aria-label": `${y("runs.delete")}: ${b + 1}`,
                "data-run-delete": !0,
                disabled: s,
                onClick: () => {
                  r.rows.splice(b, 1), l(r), i(r.rows.length ? `[data-run-row="${r.rows[Math.min(b, r.rows.length - 1)].key}"] textarea` : "#runs-add");
                },
                children: y("runs.delete")
              }
            )
          ] })
        ] }),
        ts(g) ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
          /* @__PURE__ */ c.jsx(
            Gn,
            {
              "data-run-text": !0,
              "aria-label": `${y("runs.text")}: ${b + 1}`,
              label: y("runs.text"),
              value: g.raw.text,
              autosize: !0,
              minRows: 2,
              disabled: s,
              onChange: (x) => f(b, "text", x.currentTarget.value)
            }
          ),
          /* @__PURE__ */ c.jsxs(Ss, { cols: 2, spacing: "xs", children: [
            m(g.raw, b, "fontFamily", "editor.fontFamily", e.layer.fontFamily),
            m(g.raw, b, "fontSize", "properties.fontSize", e.layer.fontSize),
            m(g.raw, b, "fontWeight", "properties.weight", e.layer.fontWeight ?? 400),
            m(g.raw, b, "fontStyle", "properties.style", e.layer.fontStyle ?? "normal"),
            m(g.raw, b, "letterSpacing", "properties.letterSpacing", e.layer.letterSpacing ?? 0)
          ] }),
          /* @__PURE__ */ c.jsx(
            Co,
            {
              size: "xs",
              label: y("properties.colour"),
              "aria-label": `${y("runs.fillMode")}: ${b + 1}`,
              "data-run-fill-mode": !0,
              value: Object.hasOwn(g.raw, "color") ? g.raw.color === null ? "none" : "value" : "inherit",
              disabled: s,
              data: [{ value: "inherit", label: y("runs.inherit") }, { value: "none", label: y("runs.noFill") }, { value: "value", label: y("runs.override") }],
              onChange: (x) => f(b, "color", x === "inherit" ? void 0 : x === "none" ? null : e.layer.color ?? "#000000")
            }
          ),
          Object.hasOwn(g.raw, "color") && g.raw.color !== null && /* @__PURE__ */ c.jsx(
            Pp,
            {
              id: `run-${g.key}-paint`,
              label: `${y("properties.colour")}: ${b + 1}`,
              value: g.raw.color,
              disabled: s,
              onCommit: (x) => f(b, "color", j0(r.rows[b].raw.color, x))
            },
            `${g.key}-${typeof g.raw.color}`
          )
        ] }) : /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
          /* @__PURE__ */ c.jsx(te, { size: "xs", c: "orange", children: y("runs.unsupported") }),
          /* @__PURE__ */ c.jsx(Gn, { "aria-label": `${y("runs.raw")}: ${b + 1}`, value: JSON.stringify(g.raw, null, 2), readOnly: !0, autosize: !0, maxRows: 6 })
        ] })
      ] }) }) }, g.key)) }) }),
      /* @__PURE__ */ c.jsxs(Ne, { gap: "xs", children: [
        /* @__PURE__ */ c.jsx(ae, { id: "runs-add", size: "xs", variant: "light", disabled: s, onClick: () => {
          const g = iu(r.rows.length === 0 && r.capture.runs.length === 0 ? r.capture.text : "");
          r.rows.push(g), l(r), i(`[data-run-row="${g.key}"] textarea`);
        }, children: y("runs.add") }),
        /* @__PURE__ */ c.jsx(ae, { id: "runs-clear", size: "xs", variant: "light", disabled: s || !r.rows.length, onClick: () => {
          r.rows = [], l(r), i("#runs-add");
        }, children: y("runs.clear") }),
        r.rows.some((g) => !ts(g)) && /* @__PURE__ */ c.jsx(ae, { id: "runs-replace", size: "xs", variant: "light", disabled: s, onClick: () => {
          const g = iu(r.capture.text);
          r.rows = [g], l(r), i(`[data-run-row="${g.key}"] textarea`);
        }, children: y("runs.replace") })
      ] }),
      r.error && /* @__PURE__ */ c.jsx(te, { id: "runs-error", role: "alert", tabIndex: -1, size: "xs", c: "red", children: r.error }),
      (r.error || r.capture.version !== e.capture.version) && /* @__PURE__ */ c.jsx(ae, { id: "runs-reload", size: "xs", variant: "light", disabled: r.pending, onClick: () => {
        d();
      }, children: y("runs.reload") }),
      /* @__PURE__ */ c.jsxs(Ne, { gap: "xs", children: [
        /* @__PURE__ */ c.jsx(ae, { id: "runs-apply", size: "xs", disabled: s || !ii(r), loading: r.pending, onClick: () => {
          p();
        }, children: y("runs.apply") }),
        /* @__PURE__ */ c.jsx(ae, { id: "runs-cancel", size: "xs", variant: "default", disabled: r.pending, onClick: () => {
          e.drafts.delete(o), a(), i("#runs-edit");
        }, children: y("runs.cancel") })
      ] })
    ] }) : /* @__PURE__ */ c.jsx(ae, { id: "runs-edit", size: "xs", variant: "light", disabled: e.disabled, onClick: u, children: y("runs.edit") })
  ] }) });
}
let R0 = 0;
function N0(e, t) {
  return Ue(`text-runs-${++R0}`, e, /* @__PURE__ */ c.jsx(E0, { ...t }));
}
function T0({ assets: e, value: t, disabled: n = !1, onChange: o, onUpload: r }) {
  _e();
  const [s, a] = h.useState(null), [i, l] = h.useState(t);
  h.useEffect(() => l(t), [t]);
  const u = e.filter((p) => p.mediaType.startsWith("image/")), f = [
    { value: "", label: y("canvas.backgroundImageNone") },
    ...u.map((p) => ({
      value: p.id,
      label: `${p.path.split("/").at(-1) ?? p.path} (${p.mediaType})`
    }))
  ];
  return /* @__PURE__ */ c.jsxs(me, { gap: "xs", className: "canvas-image-input", children: [
    /* @__PURE__ */ c.jsx(
      Jn,
      {
        id: "canvas-background-image",
        label: y("canvas.backgroundImage"),
        value: i?.asset ?? "",
        data: f,
        disabled: n,
        onChange: (p) => {
          const d = p.currentTarget.value, m = d ? { asset: d, fit: i?.fit ?? "fill" } : null;
          l(m), o(m);
        }
      }
    ),
    /* @__PURE__ */ c.jsx(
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
        onChange: (p) => {
          if (!i) return;
          const d = { ...i, fit: p.currentTarget.value };
          l(d), o(d);
        }
      }
    ),
    /* @__PURE__ */ c.jsxs(Ne, { align: "end", gap: "xs", children: [
      /* @__PURE__ */ c.jsx(
        Vs,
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
      i ? /* @__PURE__ */ c.jsx(
        ae,
        {
          id: "canvas-background-image-clear",
          type: "button",
          variant: "light",
          color: "red",
          disabled: n,
          onClick: () => {
            l(null), o(null);
          },
          children: y("canvas.removeBackgroundImage")
        }
      ) : null
    ] })
  ] });
}
let P0 = 0;
function A0(e, t) {
  return Ue(
    `canvas-image-${++P0}`,
    e,
    /* @__PURE__ */ c.jsx(T0, { ...t })
  );
}
const M0 = [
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
function I0({ value: e, disabled: t, onChange: n }) {
  return _e(), /* @__PURE__ */ c.jsx(
    Tn.Group,
    {
      id: "canvas-anchor-group",
      name: "canvas-anchor",
      value: e,
      onChange: (o) => n(o),
      children: /* @__PURE__ */ c.jsx(Ss, { cols: 3, className: "canvas-size-anchor-grid", children: M0.map((o) => /* @__PURE__ */ c.jsx(
        Tn,
        {
          value: o.value,
          label: /* @__PURE__ */ c.jsx("span", { title: y(o.key), children: o.glyph }),
          "aria-label": y(o.key),
          disabled: t,
          className: "canvas-anchor"
        },
        o.value
      )) })
    }
  );
}
function D0(e, t, n, o) {
  let r = (i, l) => {
  };
  function s() {
    const [i, l] = h.useState(t), [u, f] = h.useState(n);
    return h.useEffect(() => (r = (p, d) => {
      l(p), f(d);
    }, () => {
      r = () => {
      };
    }), []), /* @__PURE__ */ c.jsx(I0, { value: i, disabled: u, onChange: o });
  }
  const a = Ue("canvas-anchor-picker", e, /* @__PURE__ */ c.jsx(s, {}));
  return { setState: (i, l) => r(i, l), destroy: a };
}
const jo = (e) => typeof e == "function" ? e() : e;
function L0(e) {
  _e();
  const t = jo(e.label), n = e.title === void 0 ? void 0 : jo(e.title), o = h.useRef(e.value), r = (s) => {
    s !== o.current && (o.current = s, e.onCommit(s));
  };
  return e.options ? /* @__PURE__ */ c.jsx(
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
      data: e.options.map((s) => ({ value: s.value, label: jo(s.label) })),
      classNames: e.className ? { input: e.className } : void 0,
      onChange: (s) => r(s.currentTarget.value)
    }
  ) : e.type === "textarea" ? /* @__PURE__ */ c.jsx(
    Gn,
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
  ) : /* @__PURE__ */ c.jsx(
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
function O0(e) {
  _e();
  const t = jo(e.label), n = e.title === void 0 ? void 0 : jo(e.title);
  return /* @__PURE__ */ c.jsx(
    ae,
    {
      ref: (o) => {
        o && e.onMount?.(o);
      },
      id: e.id,
      type: e.type ?? "button",
      className: e.className,
      variant: e.variant ?? "default",
      color: e.color,
      disabled: e.disabled,
      title: n,
      "aria-label": t,
      leftSection: e.icon ? /* @__PURE__ */ c.jsx("i", { className: `ph ${e.icon}`, "aria-hidden": "true" }) : void 0,
      onClick: e.onClick,
      children: /* @__PURE__ */ c.jsx("span", { className: e.iconOnly ? "sr-only" : "toolbar-label", children: t })
    }
  );
}
let Sc = 0;
function $0(e) {
  _e();
  const [t, n] = h.useState(e.checked);
  return h.useEffect(() => {
    n(e.checked);
  }, [e.checked]), /* @__PURE__ */ c.jsx(
    Zt,
    {
      id: e.id,
      label: jo(e.label),
      checked: t,
      disabled: e.disabled,
      classNames: e.className ? { input: e.className } : void 0,
      onChange: (o) => {
        n(o.currentTarget.checked), e.onChange(o.currentTarget.checked);
      }
    }
  );
}
function nr(e, t) {
  return Ue(`inspector-checkbox-${++Sc}`, e, /* @__PURE__ */ c.jsx($0, { ...t }));
}
function ut(e, t) {
  return Ue(`inspector-field-${++Sc}`, e, /* @__PURE__ */ c.jsx(L0, { ...t }));
}
function Qe(e, t) {
  return Ue(`inspector-button-${++Sc}`, e, /* @__PURE__ */ c.jsx(O0, { ...t }));
}
function z0({ state: e, onClose: t }) {
  return _e(), h.useEffect(() => {
    e.open && document.querySelector("#context-menu button[role=menuitem]:not(:disabled)")?.focus();
  }, [e.open, e.items]), /* @__PURE__ */ c.jsx(
    Bn,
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
      children: /* @__PURE__ */ c.jsx(me, { gap: 4, children: e.items.map((n, o) => n.kind === "separator" ? /* @__PURE__ */ c.jsx(Bs, { role: "separator" }, `separator-${o}`) : /* @__PURE__ */ c.jsx(
        ae,
        {
          type: "button",
          role: "menuitem",
          className: "context-menu-item",
          variant: "subtle",
          disabled: n.disabled,
          leftSection: /* @__PURE__ */ c.jsx("i", { className: `ph ${n.icon}`, "aria-hidden": "true" }),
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
function _0(e) {
  const t = { open: !1, items: [], x: 8, y: 8 };
  let n = t, o = (a) => {
  };
  function r() {
    const [a, i] = h.useState(t);
    return h.useEffect(() => (o = (l) => {
      n = l, i(l);
    }, () => {
      o = () => {
      };
    }), []), /* @__PURE__ */ c.jsx(z0, { state: a, onClose: () => o({ ...n, open: !1 }) });
  }
  const s = Ue("context-menu", e, /* @__PURE__ */ c.jsx(r, {}));
  return {
    open(a, i, l) {
      const u = { open: !0, items: a, x: Math.min(window.innerWidth - 240, Math.max(8, i)), y: Math.min(window.innerHeight - 400, Math.max(8, l)) };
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
const F0 = {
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
}, B0 = {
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
function V0({ title: e, initiallyOpen: t, bodyElement: n }) {
  _e();
  const [o, r] = h.useState(t ? e : null), s = F0[e], a = s ? y(s) : e;
  return /* @__PURE__ */ c.jsx(
    Me,
    {
      value: o,
      onChange: r,
      keepMounted: !0,
      keepMountedMode: "display-none",
      className: "dock-accordion",
      classNames: { item: "dock-section", control: "dock-section-control", panel: "dock-section-panel", content: "dock-section-content" },
      children: /* @__PURE__ */ c.jsxs(Me.Item, { value: e, children: [
        /* @__PURE__ */ c.jsx(Me.Control, { children: /* @__PURE__ */ c.jsxs(Ne, { gap: "xs", wrap: "nowrap", children: [
          /* @__PURE__ */ c.jsx("span", { className: "dock-section-icon", children: /* @__PURE__ */ c.jsx("i", { className: `ph ${B0[e] ?? "ph-sliders-horizontal"}`, "aria-hidden": "true" }) }),
          /* @__PURE__ */ c.jsx(te, { component: "span", className: "dock-section-heading", children: a })
        ] }) }),
        /* @__PURE__ */ c.jsx(Me.Panel, { children: /* @__PURE__ */ c.jsx("div", { ref: (i) => {
          i && n.parentElement !== i && i.append(n);
        } }) })
      ] })
    }
  );
}
let H0 = 0;
function U0(e, t, n) {
  const o = document.createElement("div");
  o.className = "dock-section-host", e.append(o);
  const r = document.createElement("div");
  r.className = "dock-section-body";
  const s = `inspector-section-${++H0}`, a = Ue(
    s,
    o,
    /* @__PURE__ */ c.jsx(V0, { title: t, initiallyOpen: n, bodyElement: r })
  );
  return {
    body: r,
    destroy() {
      a(), o.remove();
    }
  };
}
function Cc(e) {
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
let S = Cc(null);
function jc(e) {
  return {
    state: Cc(e),
    layerQuery: "",
    historySnapshot: null,
    activeDock: "layers",
    templateDraft: null,
    thumbnail: null
  };
}
const ge = new e0(), hn = new Bx(), ci = /* @__PURE__ */ new Map(), sn = [];
hn.onSettled = (e) => {
  sn.push({
    label: e.label,
    ok: e.ok,
    superseded: e.superseded,
    at: performance.now() - e.waitedMs,
    waitedMs: e.waitedMs,
    ranMs: e.ranMs,
    previewSettledAt: null
  }), sn.length > 50 && sn.shift(), Dp();
};
function li(e, t) {
  Hh(e, t);
}
let Ip = !1;
hn.onActiveChange = (e) => {
  Ip = e, e ? (Fh("info"), li("ph-circle-notch", "save.working")) : Bh() !== "error" && li("ph-check-circle", "save.allChangesSaved");
};
function W0() {
  for (let e = sn.length - 1; e >= 0; e--) {
    const t = sn[e];
    if (t && t.previewSettledAt === null) {
      t.previewSettledAt = performance.now();
      break;
    }
  }
  Dp();
}
const q0 = new URLSearchParams(window.location.search).has("perf");
window.__assemblashPerf = sn;
function Dp() {
  if (!q0) return;
  let e = document.getElementById("assemblash-perf");
  e || (e = document.createElement("div"), e.id = "assemblash-perf", e.setAttribute(
    "style",
    "position:fixed;bottom:8px;left:8px;z-index:9999;font:11px/1.5 ui-monospace,monospace;background:rgba(0,0,0,.82);color:#eee;padding:6px 9px;border-radius:6px;pointer-events:none;white-space:pre"
  ), document.body.append(e));
  const t = sn[sn.length - 1], n = t && t.previewSettledAt !== null ? `${Math.round(t.previewSettledAt - t.at)}ms` : "…";
  e.textContent = t ? `${t.label}: waited ${t.waitedMs}ms, ran ${t.ranMs ?? "–"}ms, settled ${n}
queue ${hn.size}, records ${sn.length}` : "no interactions yet";
}
const kc = "#3366cc";
function K0(e) {
  return typeof e == "string" ? e : null;
}
const Lp = "#111111", Op = 2, X0 = ["rect", "ellipse"];
function Y0(e) {
  const t = e.clip;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t.shape;
    if (typeof n == "string") return n;
  }
  return null;
}
function lu(e) {
  const t = e.clip;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t.cornerRadius;
    if (typeof n == "number") return n;
  }
  return 0;
}
function G0(e) {
  if (e.type !== "image") return null;
  const t = e.crop;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t, o = n.x, r = n.y, s = n.width, a = n.height;
    if (typeof o == "number" && typeof r == "number" && typeof s == "number" && typeof a == "number")
      return { x: o, y: r, width: s, height: a };
  }
  return null;
}
function J0(e) {
  return e.type !== "image" && e.type !== "svg" ? null : (S.document?.assets ?? []).find((t) => t.id === e.asset) ?? null;
}
let xt = null, Ec = 0, Cn = null, Un = [], Vt = null, hr = null;
function G(e) {
  const t = document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function uu(e) {
  const t = document.createElement("span");
  return t.dataset.i18n = e, t.textContent = y(e), t;
}
const vt = Zx();
let mr = "", Ir = null, Dr = "layers";
const Z0 = y0(G("structure-panel"), {
  document: null,
  selectedIds: [],
  query: mr,
  history: Ir,
  dock: Dr
}, {
  setQuery(e) {
    mr = e, At();
  },
  select(e, t) {
    S.selection = t ? S.selection.includes(e) ? S.selection.filter((n) => n !== e) : [...S.selection, e] : [e], At(), pt(), dt(), window.matchMedia("(max-width: 720px)").matches && Rc()?.type !== "text" && (R.structure.classList.remove("mobile-open"), R.dockToggle.setAttribute("aria-expanded", "false"));
  },
  toggleVisibility(e) {
    const t = S.document && Ve($e(S.document)).find((n) => n.layer.id === e)?.layer;
    t && se(t.visible === !1 ? "show layer" : "hide layer", { op: "setVisible", id: e, visible: t.visible === !1 });
  },
  toggleLocked(e) {
    const t = S.document && Ve($e(S.document)).find((n) => n.layer.id === e)?.layer;
    t && se(t.locked ? "unlock layer" : "lock layer", { op: "setLocked", id: e, locked: !t.locked });
  },
  rename(e, t) {
    se("rename layer", { op: "rename", id: e, name: t || void 0 });
  },
  reorder(e, t, n) {
    const o = n.at === "root" ? { at: "root", index: n.index } : { at: "in", parent: n.parent, index: n.index };
    se("reorder layer", { op: "reorder", id: e, to: o });
  },
  groupSelection() {
    S.selection.length < 2 || se("group", { op: "group", ids: [...S.selection] });
  },
  deleteSelection() {
    wr();
  },
  undo() {
    R.undo.click();
  },
  redo() {
    R.redo.click();
  },
  showDock(e) {
    qo(e);
  },
  contextMenu(e, t, n) {
    pt(), dt(), xr(t, n);
  }
}), an = _0(G("context-menu-root")), R = {
  newProject: G("new-project"),
  renameProject: G("rename-project"),
  duplicateProject: G("duplicate-project"),
  deleteProject: G("delete-project"),
  reload: G("reload"),
  get search() {
    return G("project-search");
  },
  recents: G("recents-mount"),
  canvasEmpty: G("canvas-empty"),
  canvas: G("canvas"),
  canvasImage: G("canvas-image"),
  overlay: G("overlay"),
  structure: G("structure-panel"),
  layers: G("layers"),
  layerSearch: G("layer-search"),
  inspector: G("inspector"),
  advancedInspector: G("advanced-inspector"),
  propertiesPanel: G("properties-panel"),
  propertiesTab: G("properties-tab"),
  history: G("history"),
  layersTab: G("layers-tab"),
  historyTab: G("history-tab"),
  layersView: G("layers-view"),
  historyView: G("history-view"),
  historyShortcut: G("history-shortcut"),
  statusChromeRoot: G("status-chrome-root"),
  version: G("version"),
  selectTool: G("select-tool"),
  addPanel: G("add-panel"),
  addPanelTitle: G("add-panel-title"),
  addPanelClose: G("add-panel-close"),
  dockToggle: G("dock-toggle"),
  addText: G("add-text"),
  addShape: G("add-shape"),
  addImage: G("add-image"),
  uploadFeedback: G("upload-feedback"),
  openTemplates: G("open-templates"),
  deleteLayer: G("delete-layer"),
  groupLayers: G("group-layers"),
  undo: G("undo"),
  redo: G("redo"),
  exportButton: G("export"),
  shutdown: G("shutdown"),
  emptyCreate: G("empty-create"),
  agents: G("agents"),
  positionPopover: G("position-popover"),
  positionClose: G("position-close"),
  positionFields: G("position-fields"),
  contextMenu: G("context-menu"),
  stageViewport: G("stage-viewport"),
  canvasControlsRoot: G("canvas-controls-root"),
  stage: G("stage"),
  zoomOut: G("zoom-out"),
  zoomValue: G("zoom-value"),
  zoomIn: G("zoom-in"),
  zoom100: G("zoom-100"),
  get templatesPanel() {
    return G("templates");
  },
  templatesToggle: G("templates-toggle"),
  get templatesClose() {
    return G("templates-close");
  },
  settings: G("settings"),
  settingsForm: G("settings-form"),
  settingFollow: G("setting-follow"),
  settingLanguage: G("setting-language"),
  settingsFontsOpen: G("settings-fonts-open"),
  settingUpdateCheck: G("setting-update-check"),
  updateNote: G("update-note"),
  canvasHints: G("canvas-hints")
};
Vh(
  R.statusChromeRoot,
  (e) => {
    Bp(e);
  },
  (e) => {
    window.localStorage.setItem("assemblash-update-banner-v1", e), Du(null);
  }
);
const oa = s0({
  openProject: (e) => gh(e),
  search: () => {
    Ae("search", async () => {
      await Ko();
    });
  },
  openPageSet: (e) => {
    Je(), Ae("open page set", () => OS(e));
  }
}, document.querySelector(".project-combobox")), Q0 = qx(), $p = Yx();
function Lr(e, t, n, o) {
  Q0.request(e, t, n, o);
}
function ve(e, t = "info") {
  Uh(e, t);
}
const _n = { families: [], faces: [] }, yn = /* @__PURE__ */ new Map();
let du = "";
async function Ae(e, t) {
  await hn.enqueue({ label: e, coalesceKey: null, run: t, onError: (n) => Qt(e, n) });
}
const eS = {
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
function ra(e) {
  const t = Sp(e);
  if (t) return t;
  const n = eS[e.code];
  return n ? y(n) : `${e.message} (${e.code})`;
}
function Qt(e, t) {
  li("ph-warning-circle", "save.needsAttention"), t instanceof Be ? ve(ra(t), "error") : ve(y("errors.unexpected", { message: String(t) }), "error");
}
G("add-template-section").append(G("templates-mantine-mount"));
const _t = l0({
  project: () => S.project,
  document: () => S.document,
  say: ve,
  guard: Ae,
  refresh: () => He()
}), Po = Fx({
  project: () => S.project,
  document: () => S.document,
  say: ve,
  guard: Ae,
  refresh: () => He(),
  fontsChanged: (e) => {
    _n.families = [...e.families], _n.faces = [...e.faces], dt();
  }
}, G("fonts-mantine-mount")), tS = dx({
  project: () => S.project,
  document: () => S.document,
  pageSet: () => {
    const e = ge.active?.group;
    return e ? { set: e.set, count: e.count } : null;
  },
  say: ve,
  guard: Ae
}), nS = Ux({
  create: async (e, t, n, o) => {
    let r = !1;
    return await Ae("create", async () => {
      await pw(e, t, n, o, e), await Ko(e), ve(y("projects.created", { id: e })), r = !0;
    }), r;
  }
}), zp = ox({ say: ve });
R.agents.addEventListener("click", () => {
  vt.isOpen() && vt.close();
}, { capture: !0 });
const _p = "assemblash-follow-v1";
function ui() {
  return window.localStorage.getItem(_p) !== "off";
}
function oS(e = "settings-agents") {
  R.settingFollow.checked = ui();
  const t = Ri(), n = t === "pseudo" ? "en" : t;
  R.settingLanguage.value = n, vt.open(e, { follow: ui(), language: n });
}
R.settings.addEventListener("click", () => oS());
R.settingLanguage.value = Ri();
R.settingLanguage.addEventListener("change", () => {
  Gh(R.settingLanguage.value);
});
_h(() => {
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
  const e = R.canvasImage.dataset.previewName;
  e && (R.canvasImage.alt = y("canvas.previewAlt", { name: e })), S.document && (R.version.textContent = je(Pe(S.document)), Ei(
    `${je(Math.round(S.document.canvas.width))} × ${je(Math.round(S.document.canvas.height))}`
  ), br());
});
R.settingFollow.addEventListener("change", () => {
  window.localStorage.setItem(_p, R.settingFollow.checked ? "on" : "off");
});
R.settingsFontsOpen.addEventListener("click", () => {
  vt.close(), Ae("fonts", () => Uc(!0));
});
const rS = "assemblash-update-banner-v1";
async function Fp() {
  let e;
  try {
    e = await Lw();
  } catch {
    return;
  }
  R.settingUpdateCheck.checked = e.consent === "notify", Iu(e.consent === null);
  const t = window.localStorage.getItem(rS), n = e.newer && !!e.latest && t !== e.latest;
  Du(n && e.latest ? {
    version: e.latest,
    text: y("updates.versionAvailable", { latest: e.latest, current: e.current }),
    notesUrl: e.notesUrl ?? null
  } : null);
}
async function Bp(e) {
  try {
    const t = await Ow(e);
    Iu(t.consent === null), R.settingUpdateCheck.checked = t.consent === "notify", ve(t.consent === "notify" ? y("updates.checkOn") : y("updates.checkOff"));
  } catch (t) {
    Qt(y("updates.saveChoiceFailed"), t), Fp();
  }
}
R.settingUpdateCheck.addEventListener("change", () => {
  Bp(R.settingUpdateCheck.checked ? "notify" : "off");
});
R.settingsForm.addEventListener("submit", (e) => {
  e.submitter?.value === "cancel" && vt.close();
});
function Rc() {
  if (!S.document || S.selection.length !== 1) return null;
  const e = S.selection[0];
  return Ve($e(S.document)).find(({ layer: t }) => t.id === e)?.layer ?? null;
}
function Ft() {
  if (!S.document) return [];
  const e = new Set(S.selection);
  return Ve($e(S.document)).map(({ layer: t }) => t).filter((t) => e.has(t.id));
}
function Ao(e, t = !1) {
  const n = ds(e);
  if (n && (!t || e.protected || e.readOnly)) return n;
  if (!S.document) return null;
  const o = Ve($e(S.document));
  let r = o.find((s) => s.layer.id === e.id)?.parent;
  for (; r; ) {
    const s = o.find((i) => i.layer.id === r);
    if (!s) break;
    const a = ds(s.layer);
    if (a) return a;
    r = s.parent;
  }
  return null;
}
function st(e) {
  return Ao(e) === null;
}
function di() {
  if (!S.document || S.selection.length === 0) return !1;
  const e = Ve($e(S.document)), t = new Set(S.selection);
  return S.selection.every((n) => {
    const o = e.find((s) => s.layer.id === n);
    if (!o || !st(o.layer) || !Ac(e, o.parent) || o.layer.transform.width <= 0 || o.layer.transform.height <= 0) return !1;
    let r = o.parent;
    for (; r; ) {
      if (t.has(r)) return !1;
      r = e.find((s) => s.layer.id === r)?.parent ?? null;
    }
    return !0;
  });
}
function sS(e, t) {
  let n = 0, o = { x: 0, y: 0 };
  const r = () => {
    window.clearTimeout(n), n = 0;
  };
  e.addEventListener("pointerdown", (s) => {
    s.pointerType !== "touch" && s.pointerType !== "pen" || (o = { x: s.clientX, y: s.clientY }, n = window.setTimeout(() => {
      xr(o.x, o.y), navigator.vibrate?.(20);
    }, 550));
  }), e.addEventListener("pointermove", (s) => {
    Math.hypot(s.clientX - o.x, s.clientY - o.y) > 8 && r();
  }), e.addEventListener("pointerup", r), e.addEventListener("pointercancel", r);
}
let fu = null, pu;
function aS() {
  !S.project || fu === S.project || (fu = S.project, R.canvasHints.hidden = !1, window.clearTimeout(pu), pu = window.setTimeout(() => {
    R.canvasHints.hidden = !0;
  }, 5e3));
}
let fi = 0;
async function He() {
  if (Je(), !S.project) return;
  const e = ++fi, t = await Vo(S.project);
  e !== fi || !S.project || oo(t);
}
function oo(e) {
  const t = S.drag?.mode === "resize" ? S.drag : Cn;
  t && (e.id !== S.document?.id || Pe(e) !== t.version) && Je(), S.document = e, S.selection = S.selection.filter(
    (r) => Ve($e(e)).some(({ layer: s }) => s.id === r)
  ), R.version.textContent = je(Pe(e)), R.canvasEmpty.hidden = !0, R.canvas.hidden = !1, R.canvasControlsRoot.hidden = !1, aS(), Ei(
    `${je(Math.round(e.canvas.width))} × ${je(Math.round(e.canvas.height))}`
  ), S.slots = e.slots ?? [], Vt !== null && Pe(e) !== Vt && Tt();
  const n = `${S.project ?? ""}
${e.canvas.width}
${e.canvas.height}`, o = n !== hi;
  hi = n, br(), Hp(), o ? An() : Kp(), At(), pt(), dt(), iS().catch((r) => Qt("presets", r)), wS().catch((r) => Qt("history", r));
}
let pi = 0;
async function iS() {
  if (!S.project) return;
  const e = ++pi, t = await Vw(S.project);
  e === pi && (S.presets = t);
}
const cS = 110, hu = 96, lS = 96;
let Ht = null, cn = 0, ko = 0, Vp = 1, gr = { x: 0, y: 0 }, wo = null, hi = null;
function Bt() {
  R.canvas.dataset.view = Ht !== null || ko !== 0 ? "moving" : sa.pendingKey !== null || Fn.pendingKey !== null ? "loading" : "settled";
}
const sa = new jp({ onIdle: Bt }), Fn = new jp({ onIdle: Bt });
let mu = 0, Nc = null, Wn = null, qn = null;
async function uS() {
  await Promise.all([sa.idle(), Fn.idle()]);
}
function Hp() {
  if (!S.project || !S.document) return;
  const e = S.project, t = Pe(S.document), n = Ho();
  Nc = n, mu += 1, sa.request(`${e}
${t}
${n}
${mu}`, async (o) => {
    let r;
    try {
      r = await Pn(fr(e, t, n, { encode: "fast" }), o);
    } catch (i) {
      !o.aborted && !yp(i) && Qt("preview", i);
      return;
    }
    const s = S.document;
    if (o.aborted || S.project !== e || !s || Pe(s) !== t) {
      URL.revokeObjectURL(r);
      return;
    }
    const a = R.canvasImage.src;
    R.canvasImage.src = r, a.startsWith("blob:") && URL.revokeObjectURL(a), Wn = { project: e, version: t, scale: n }, !S.drag && (Vt === null || t >= Vt) && Tt(), R.canvasImage.dataset.previewName = s.name ?? e, R.canvasImage.alt = y("canvas.previewAlt", { name: s.name ?? e }), qn && !Wp() && Pc(), qp(), W0();
  }), Bt();
}
function dS() {
  !S.document || Ho() === Nc || Hp();
}
function Tc() {
  const e = window.getComputedStyle(R.stage), t = (n) => {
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
function Or(e = Tc()) {
  if (!S.document) return 1;
  const t = Math.max(1, R.stageViewport.clientWidth - e.left - e.right), n = Math.max(1, R.stageViewport.clientHeight - e.top - e.bottom);
  return Math.min(
    t / S.document.canvas.width,
    n / S.document.canvas.height,
    1
  );
}
function aa() {
  return S.zoom ?? Or();
}
function Ho() {
  if (!S.document) return 1;
  const e = Math.max(1, window.devicePixelRatio || 1);
  return Sx(S.document.canvas, aa() * e);
}
function Up() {
  return Vp * (window.devicePixelRatio || 1);
}
function Wp() {
  return !S.document || R.canvas.hidden ? !1 : Cx(Ho(), Up());
}
function Pc() {
  const e = qn;
  qn = null, e && (e.image.remove(), URL.revokeObjectURL(e.url));
}
function qp() {
  const e = qn;
  if (!e) return;
  const t = S.document !== null && e.project === S.project && e.version === Pe(S.document), n = Wn !== null && Wn.project === e.project && Wn.version === e.version;
  e.image.hidden = !(t || n);
}
function Kp() {
  if (!S.project || !S.document || R.canvas.hidden || !Wp()) {
    Fn.cancel();
    const u = S.document ? Ho() : 0;
    (!S.document || R.canvas.hidden || Wn !== null && Wn.scale >= u) && Pc(), Bt();
    return;
  }
  const e = S.project, t = { width: S.document.canvas.width, height: S.document.canvas.height }, n = Pe(S.document), o = window.devicePixelRatio || 1, r = Up(), s = jx(t, rh(R.canvas), ys()), a = s && kx(t, s, r, Math.round(lS * o));
  if (!s || !a) {
    Fn.cancel(), Bt();
    return;
  }
  const i = qn;
  if (i && i.project === e && i.version === n && Math.abs(i.region.scale - a.scale) <= a.scale * 1e-9 && Ex(i.region, s, t, 0.5 / a.scale)) {
    Fn.cancel(), Bt();
    return;
  }
  const l = [e, n, a.scale, a.x, a.y, a.w, a.h].join(`
`);
  Fn.request(l, async (u) => {
    let f;
    try {
      f = await Pn(
        fr(e, n, a.scale, { region: a, encode: "fast" }),
        u
      );
    } catch (w) {
      !u.aborted && !yp(w) && Qt("preview", w);
      return;
    }
    const p = document.createElement("img");
    p.id = "canvas-region", p.alt = "", p.draggable = !1, p.src = f;
    const d = await p.decode().then(() => !0, () => !1), m = S.document, g = u.aborted || S.project !== e || !m || Pe(m) !== n, b = d && Math.abs(p.naturalWidth - a.pixels.width) <= 1 && Math.abs(p.naturalHeight - a.pixels.height) <= 1;
    if (g || !b) {
      URL.revokeObjectURL(f);
      return;
    }
    p.style.left = `${a.x / t.width * 100}%`, p.style.top = `${a.y / t.height * 100}%`, p.style.width = `${a.w / t.width * 100}%`, p.style.height = `${a.h / t.height * 100}%`, p.dataset.version = String(n), p.dataset.scale = String(a.scale), p.dataset.region = [a.x, a.y, a.w, a.h].join(",");
    const x = qn;
    qn = { project: e, version: n, region: a, url: f, image: p }, qp(), R.canvasImage.after(p), x && (x.image.remove(), URL.revokeObjectURL(x.url));
  }), Bt();
}
function fS() {
  dS(), Kp();
}
function At() {
  Z0.setSnapshot({
    document: S.document,
    selectedIds: S.selection,
    query: mr,
    history: Ir,
    dock: Dr
  });
}
function vr(e, t) {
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
function Ac(e, t) {
  let n = t;
  for (; n; ) {
    const o = e.find((r) => r.layer.id === n);
    if (!o || o.layer.transform.flipHorizontal || o.layer.transform.flipVertical) return null;
    n = o.parent;
  }
  return vr(e, t);
}
function pt() {
  if (R.overlay.replaceChildren(), !S.document) return;
  const { width: e, height: t } = S.document.canvas, n = Ve($e(S.document)), o = n.flatMap(({ layer: l, parent: u }) => {
    const f = Ac(n, u);
    return f ? [{
      layer: l,
      x: l.transform.x + f.x,
      y: l.transform.y + f.y,
      width: l.transform.width,
      height: l.transform.height
    }] : [];
  });
  for (const l of o) {
    const u = document.createElement("div");
    u.className = "layer-hitbox", u.dataset.id = l.layer.id, u.style.left = `${l.x / e * 100}%`, u.style.top = `${l.y / t * 100}%`, u.style.width = `${l.width / e * 100}%`, u.style.height = `${l.height / t * 100}%`, u.style.transformOrigin = "center", u.style.transform = `rotate(${l.layer.transform.rotation ?? 0}deg)`, u.addEventListener("pointerdown", (f) => {
      f.shiftKey || f.ctrlKey || f.metaKey ? S.selection = S.selection.includes(l.layer.id) ? S.selection.filter((p) => p !== l.layer.id) : [...S.selection, l.layer.id] : S.selection.includes(l.layer.id) || (S.selection = [l.layer.id]), At(), dt(), pt();
    }), u.addEventListener("dblclick", (f) => {
      f.stopPropagation(), l.layer.type === "text" && Mo(l.layer);
    }), u.addEventListener("contextmenu", (f) => {
      f.preventDefault(), S.selection.includes(l.layer.id) || (S.selection = [l.layer.id]), At(), dt(), pt(), xr(f.clientX, f.clientY);
    }), sS(u), R.overlay.append(u);
  }
  const r = o.filter(({ layer: l }) => S.selection.includes(l.id));
  if (r.length === 0) return;
  Qp(r.map(({ layer: l }) => l.id));
  const s = r.length === 1 ? {
    x: r[0].x,
    y: r[0].y,
    width: r[0].width,
    height: r[0].height
  } : wc(r.map((l) => ({
    x: l.x,
    y: l.y,
    width: l.width,
    height: l.height,
    rotation: l.layer.transform.rotation ?? 0
  }))), a = document.createElement("div");
  if (a.className = "handle-box", a.style.left = `${s.x / e * 100}%`, a.style.top = `${s.y / t * 100}%`, a.style.width = `${s.width / e * 100}%`, a.style.height = `${s.height / t * 100}%`, a.style.transformOrigin = "center", r.length === 1 && (a.style.transform = `rotate(${r[0]?.layer.transform.rotation ?? 0}deg)`), a.dataset.ids = S.selection.join(","), a.addEventListener("contextmenu", (l) => {
    l.preventDefault(), l.stopPropagation(), xr(l.clientX, l.clientY);
  }), r.every(({ layer: l }) => st(l))) {
    a.addEventListener("pointerdown", (u) => La(u, r, s, "move")), a.addEventListener("dblclick", (u) => {
      u.stopPropagation();
      const f = r.length === 1 && r[0]?.layer.type === "text" ? r[0].layer : null;
      f && Mo(f);
    }), di() || (a.title = y("canvas.resizeUnavailable"));
    for (const u of di() ? ["nw", "n", "ne", "e", "se", "s", "sw", "w"] : []) {
      const f = document.createElement("button");
      f.type = "button", f.className = `resize-handle handle-${u}`, f.dataset.handle = u, f.dataset.resizeHandle = u, f.setAttribute("aria-label", y("canvas.resizeHandle", { handle: u })), f.title = y("canvas.resizeHelp"), f.setAttribute("aria-description", f.title), f.dataset.i18nAttr = "title:canvas.resizeHelp;aria-description:canvas.resizeHelp", f.addEventListener("pointerdown", (p) => {
        p.stopPropagation(), La(p, r, s, "resize", u);
      }), a.append(f);
    }
    const l = document.createElement("button");
    l.type = "button", l.className = "rotation-handle", l.setAttribute("aria-label", y("canvas.rotateSelection")), l.dataset.i18nAttr = "aria-label:canvas.rotateSelection", l.innerHTML = '<i class="ph ph-arrow-clockwise" aria-hidden="true"></i>', l.addEventListener("pointerdown", (u) => {
      u.stopPropagation(), La(u, r, s, "rotate");
    }), a.append(l);
  } else
    a.classList.add("guarded"), a.title = r.map(({ layer: l }) => Ao(l)).filter(Boolean).join("; ");
  R.overlay.append(a);
}
function pS(e) {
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
  we.push(ut(o, {
    id: "canvas-width",
    label: () => y("canvas.widthPx"),
    value: String(t.width),
    type: "number",
    min: 0,
    step: "any",
    onMount: (T) => {
      s = T, N();
    },
    onCommit: () => {
    }
  })), we.push(ut(r, {
    id: "canvas-height",
    label: () => y("canvas.heightPx"),
    value: String(t.height),
    type: "number",
    min: 0,
    step: "any",
    onMount: (T) => {
      a = T, N();
    },
    onCommit: () => {
    }
  }));
  const l = n.querySelector("#canvas-transparent-mount"), u = n.querySelector("#canvas-size-anchor-grid"), f = n.querySelector(".canvas-anchor-fieldset"), p = n.querySelector("#canvas-apply-mount");
  let d = t.background ?? "#ffffff", m = t.backgroundImage ?? null, g = t.background == null, b = "top-left";
  ns(
    n.querySelector("#canvas-background-paint"),
    "canvas-background",
    y("common.background"),
    d,
    !1,
    (T) => {
      d = T, g = !1, k(), N();
    }
  );
  const x = () => ({
    id: "canvas-transparent",
    label: () => y("canvas.transparentBackground"),
    checked: g,
    onChange(T) {
      g = T, N();
    }
  });
  let w = nr(l, x());
  we.push(() => w());
  function k() {
    Ci(() => {
      w(), w = nr(l, x());
    });
  }
  const C = D0(u, b, !0, (T) => {
    b = T, N();
  });
  we.push(C.destroy), we.push(A0(n.querySelector("#canvas-background-image-mount"), {
    assets: S.document.assets ?? [],
    value: m,
    onChange(T) {
      m = T, se(T ? "set canvas background image" : "clear canvas background image", T ? { op: "updateCanvas", backgroundImage: T } : { op: "updateCanvas", clearBackgroundImage: !0 });
    },
    onUpload(T) {
      const A = S.project;
      A && Ae("upload canvas background image", async () => {
        const v = await bc(A, T), P = {
          op: "updateCanvas",
          backgroundImage: { asset: v.asset.id, fit: m?.fit ?? "fill" }
        }, L = await no(A, P, v.version);
        ve(y("status.editDone", { version: L.version })), L.document ? oo(L.document) : await He();
      });
    }
  })), we.push(Qe(p, {
    id: "canvas-apply",
    type: "submit",
    label: () => y("canvas.applyChanges"),
    className: "primary",
    disabled: !0,
    onMount: (T) => {
      i = T, N();
    },
    onClick: () => {
    }
  }));
  const j = () => !!(s && a && (Number(s.value) !== t.width || Number(a.value) !== t.height));
  function N() {
    if (!(!s || !a || !i)) {
      for (const T of [s, a])
        T.setCustomValidity(Number.isFinite(T.valueAsNumber) && T.valueAsNumber > 0 ? "" : y("canvas.invalidDimension"));
      f.disabled = !j(), C.setState(b, !j()), i.disabled = !j() && gu(g ? null : d, t.background ?? null);
    }
  }
  n.addEventListener("input", N), n.addEventListener("change", N), n.addEventListener("submit", (T) => {
    if (T.preventDefault(), N(), !i || i.disabled || !n.reportValidity() || !s || !a) return;
    const A = g ? null : d, v = {
      op: "updateCanvas",
      ...j() ? { width: Number(s.value), height: Number(a.value), anchor: b } : {},
      ...gu(A, t.background ?? null) ? {} : { background: A }
    };
    i.disabled = !0, se("update canvas", v);
  }), N(), e.append(n);
}
function yr(e, t) {
  const n = U0(
    e,
    t,
    !["Clip and mirror", "Appearance", "Effects", "Presets", "Slots"].includes(t)
  );
  return Yp.push(n.destroy), n.body;
}
const Xp = [], we = [], Yp = [];
let jn = 0;
function ns(e, t, n, o, r, s, a, i, l = !1) {
  we.push(x0(e, { id: t, label: n, value: o, disabled: r, onCommit: s, className: a, clear: i, compact: l }));
}
function gu(e, t) {
  return JSON.stringify(e) === JSON.stringify(t);
}
function vu(e, t) {
  const n = $x({ store: () => _n }, (o) => {
    se("change font", { op: "update", id: e.id, fontFamily: o });
  });
  return Xp.push(n), n.setFamily(e.fontFamily), n.setDisabled(t), n;
}
let yu = "";
function hS(e) {
  const t = e.map((n) => n.id).join(",");
  t !== yu && e.length === 1 && e[0]?.type === "text" && (qo("properties"), window.matchMedia("(max-width: 720px)").matches && (R.structure.classList.add("mobile-open"), R.dockToggle.setAttribute("aria-expanded", "true"))), yu = t;
}
function dt() {
  Ci(mS);
}
function mS() {
  for (const v of Xp.splice(0)) v.destroy();
  for (const v of we.splice(0)) v();
  for (const v of Yp.splice(0)) v();
  si(R.inspector), si(R.advancedInspector), R.inspector.replaceChildren(), R.advancedInspector.replaceChildren();
  let e = R.advancedInspector;
  const t = (v) => (e = yr(R.advancedInspector, v), e), n = Ft(), o = n.length === 1 ? n[0] ?? null : null;
  hS(n);
  const r = n.map((v) => v.id).join(",");
  if (r !== du && (yn.clear(), du = r), R.deleteLayer.disabled = n.length === 0 || n.some((v) => !st(v)), R.groupLayers.disabled = n.length < 2 || n.some((v) => !st(v)), Oc(n), S.document) {
    const v = document.createElement("span");
    v.style.display = "contents", we.push(Qe(v, {
      id: "edit-canvas",
      label: () => y("editor.canvasSizeBackground"),
      icon: "ph-frame-corners",
      className: "toolbar-action",
      onClick() {
        an.close(), S.selection = [], At(), pt(), dt(), qo("properties");
      }
    })), R.inspector.append(v);
  }
  if (n.length === 0) {
    const v = document.createElement("div");
    v.className = "inspector-empty", v.innerHTML = '<i class="ph ph-cursor-click" aria-hidden="true"></i><span data-i18n="editor.selectLayerHint">Select a layer to edit it</span>', R.inspector.append(v);
    const P = document.createElement("p");
    if (P.className = "empty-panel-copy", P.dataset.i18n = S.document ? "editor.setCanvasHint" : "editor.openProjectHint", P.textContent = y(S.document ? "editor.setCanvasHint" : "editor.openProjectHint"), e.append(P), S.document) {
      const L = yr(R.advancedInspector, "Canvas");
      pS(L);
    }
    return;
  }
  const s = n.some((v) => !st(v));
  let a = 0;
  const i = (v, P, L, $ = s, z = "toolbar-action", _, B = !1) => {
    const V = document.createElement("span");
    return V.className = "inspector-button-host", V.style.display = "contents", we.push(Qe(V, {
      id: `inspector-action-${++a}`,
      label: () => y(v),
      icon: P,
      className: z,
      iconOnly: B,
      disabled: $,
      onMount(E) {
        E.title = y(v), _?.(E);
      },
      onClick: L
    })), V;
  };
  if (o?.type === "text") {
    const v = document.createElement("label");
    v.className = "toolbar-field toolbar-font", v.append(uu("editor.fontFamily")), v.firstElementChild?.classList.add("sr-only");
    const P = vu(o, s);
    v.append(P.root), R.inspector.append(v);
    const L = document.createElement("span");
    L.className = "toolbar-field toolbar-number", we.push(ut(L, {
      id: "toolbar-font-size",
      label: () => y("editor.fontSize"),
      value: String(o.fontSize),
      type: "number",
      size: "xs",
      min: 1,
      disabled: s,
      className: "toolbar-font-size",
      onCommit: (_) => {
        se("change font size", {
          op: "update",
          id: o.id,
          fontSize: Number(_)
        });
      }
    })), R.inspector.append(L);
    const $ = document.createElement("div");
    $.className = "toolbar-paint", ns(
      $,
      "text-color",
      y("editor.textColour"),
      o.color ?? "#000000",
      s,
      (_) => {
        se("change colour", { op: "update", id: o.id, color: _ });
      },
      "toolbar-colour",
      void 0,
      !0
    ), R.inspector.append($);
    for (const [_, B] of [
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
      }[_], E = i(V, B, () => {
        se(`align text ${_}`, { op: "update", id: o.id, align: _ });
      }, s, "icon-button toolbar-icon", (D) => {
        const M = (o.align ?? "left") === _;
        D.dataset.textAlign = _, D.classList.toggle("selected", M), D.setAttribute("aria-pressed", String(M));
      }, !0);
      R.inspector.append(E);
    }
    const z = document.createElement("span");
    z.className = "toolbar-divider", R.inspector.append(z);
  } else {
    const v = document.createElement("span");
    v.className = "selection-label", n.length === 1 ? v.textContent = o?.type ?? y("editor.layerGeneric") : (v.dataset.i18nCount = "editor.layerCount", v.dataset.count = String(n.length), v.textContent = Et("editor.layerCount", n.length)), R.inspector.append(v);
  }
  const l = n.map((v) => v.id);
  if (R.inspector.append(
    i("editor.centreHorizontally", "ph-align-center-horizontal", () => {
      se("centre horizontally", { op: "centerOnCanvas", ids: l, axis: "horizontal" });
    }),
    i("editor.centreVertically", "ph-align-center-vertical", () => {
      se("centre vertically", { op: "centerOnCanvas", ids: l, axis: "vertical" });
    }),
    i("position.title", "ph-bounding-box", () => eo(), !1, "toolbar-action position-button"),
    i("layers.groupButton", "ph-stack", () => {
      l.length > 1 && se("group", { op: "group", ids: l });
    }, s || l.length < 2),
    i("editor.duplicate", "ph-copy", () => {
      St("duplicate", l.map((v) => ({ op: "duplicate", id: v })));
    })
  ), !o) {
    const v = document.createElement("p");
    v.className = "empty-panel-copy";
    const P = n.filter(($) => $.type === "text"), L = P.length > 1 && new Set(P.map(($) => $.fontFamily)).size > 1;
    v.dataset.i18n = L ? "properties.mixedFonts" : "editor.selectionCountHint", v.textContent = L ? y("properties.mixedFonts") : y("editor.selectionCountHint", { count: n.length }), e.append(v);
    return;
  }
  const u = Ao(o);
  if (u) {
    const v = document.createElement("p");
    v.className = "guarded-note", v.textContent = u, e.append(v);
  }
  const f = (v, P, L, $ = "number", z, _, B = !1) => {
    const V = document.createElement("div");
    V.className = "field", we.push(ut(V, {
      id: _ ?? `field-${v.replaceAll(".", "-")}`,
      label: () => y(v),
      value: P,
      type: $,
      className: _,
      disabled: u !== null || B,
      list: z,
      onCommit(E) {
        if (E === P) return;
        const D = L(E);
        D && se(`change ${y(v)}`, D);
      }
    })), e.append(V);
  }, p = (v, P, L, $, z, _ = !1) => {
    const B = document.createElement("div");
    B.className = "field", we.push(ut(B, {
      id: P,
      label: () => y(v),
      value: L,
      className: P,
      disabled: u !== null || _,
      options: $,
      onCommit: z
    })), e.append(B);
  }, d = (v, P, L, $, z) => {
    const _ = document.createElement("div");
    _.className = "field paint-field", ns(
      _,
      P,
      y(v),
      L,
      u !== null,
      (B) => {
        se(`change ${y(v)}`, $(B));
      },
      P,
      z ? {
        label: y("canvas.none"),
        className: z.className,
        title: y("canvas.removeColor", { label: y(v).toLowerCase() }),
        disabled: z.disabled,
        onClear: z.onClear
      } : void 0
    ), e.append(_);
  };
  if (o.type === "text") {
    e = t("Typography");
    const v = document.createElement("span");
    v.style.display = "contents", we.push(Qe(v, {
      id: "edit-layer-text",
      label: () => y("canvas.editText"),
      icon: "ph-pencil-simple",
      className: "wide-action edit-text-button",
      disabled: u !== null,
      onClick: () => Mo(o)
    })), e.append(v);
    const P = _n.families.includes(o.fontFamily), L = document.createElement("div");
    L.className = "current-font-summary";
    const $ = document.createElement("strong");
    $.className = "current-font-family", $.textContent = o.fontFamily;
    const z = document.createElement("span");
    if (z.className = "current-font-face", z.textContent = `${o.fontWeight ?? 400} · ${o.fontStyle ?? "normal"} · ${o.fontSize} px`, L.append($, z), P) {
      const I = document.createElement("span");
      I.className = "current-font-specimen";
      const O = _n.faces.find(
        (U) => U.family === o.fontFamily && U.weight === (o.fontWeight ?? 400) && U.style === (o.fontStyle ?? "normal")
      );
      if (O)
        Ep(I, O);
      else {
        const U = document.createElement("span");
        U.className = "font-specimen-status", U.textContent = y("fonts.previewUnavailable"), I.append(U);
      }
      L.append(I);
    } else {
      const I = document.createElement("p");
      I.className = "current-font-status", I.dataset.i18n = "properties.fontMissing", I.textContent = y("properties.fontMissing");
      const O = document.createElement("span");
      O.style.display = "contents", we.push(Qe(O, {
        id: "install-fonts",
        label: () => y("fonts.installFonts"),
        className: "small",
        onClick: () => {
          Ae("fonts", () => Uc(!0));
        }
      })), L.append(I, O);
    }
    e.append(L);
    const _ = document.createElement("label");
    _.className = "field", _.append(uu("properties.font"));
    const B = vu(o, u !== null);
    _.append(B.root), e.append(_), f("properties.fontSize", String(o.fontSize), (I) => ({ op: "update", id: o.id, fontSize: Number(I) })), f("properties.lineHeight", String(o.lineHeight ?? 1.2), (I) => ({ op: "update", id: o.id, lineHeight: Number(I) })), f("properties.paragraphSpacing", String(o.paragraphSpacing ?? 0), (I) => ({ op: "update", id: o.id, paragraphSpacing: Number(I) }));
    const V = Rp(o.fontFamily, _n.faces);
    if (V.length) {
      const I = o.fontWeight ?? 400, O = o.fontStyle ?? "normal", U = [.../* @__PURE__ */ new Set([
        ...V.filter((W) => W.style === O).map((W) => W.weight),
        I
      ])].sort((W, J) => W - J);
      p(
        "properties.weight",
        "font-weight",
        String(I),
        U.map((W) => ({ value: String(W), label: String(W) })),
        (W) => {
          se("change Weight", { op: "update", id: o.id, fontWeight: Number(W) });
        }
      );
    } else
      f("properties.weight", String(o.fontWeight ?? 400), (I) => ({ op: "update", id: o.id, fontWeight: Number(I) }));
    f("properties.letterSpacing", String(o.letterSpacing ?? 0), (I) => ({ op: "update", id: o.id, letterSpacing: Number(I) }));
    const E = o.fontStyle ?? "normal", D = o.fontWeight ?? 400, M = V.filter((I) => I.weight === D).map((I) => I.style === "oblique" ? "italic" : I.style), F = V.length ? [.../* @__PURE__ */ new Set([...M, E])] : [E];
    if (p(
      "properties.style",
      "font-style",
      o.fontStyle ?? "normal",
      F.map((I) => ({ value: I, label: I })),
      (I) => {
        se("change font style", { op: "update", id: o.id, fontStyle: I });
      }
    ), p(
      "properties.verticalAlign",
      "vertical-align",
      o.verticalAlign ?? "top",
      ["top", "middle", "bottom"].map((I) => ({ value: I, label: I })),
      (I) => {
        se("change vertical align", { op: "update", id: o.id, verticalAlign: I });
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
        se("clear text stroke", { op: "update", id: o.id, stroke: null });
      } }
    ), f("properties.strokeWidth", String(o.stroke?.width ?? 1), (I) => ({ op: "update", id: o.id, stroke: { color: o.stroke?.color ?? "#000000", width: Number(I) } })), S.project && S.document) {
      const I = xu(S.project, S.document, o), O = document.createElement("div");
      e.append(O), we.push(N0(O, {
        capture: I,
        layer: o,
        drafts: ci,
        disabled: u !== null,
        fonts: { store: () => _n },
        submit: SS,
        reload: async () => {
          const U = await hn.outcome("reload runs", async () => {
            if (S.project !== I.project || S.document?.id !== I.document) throw new Error(y("runs.notSent"));
            const W = await Vo(I.project);
            if (S.project !== I.project || S.document?.id !== I.document) throw new Error(y("runs.notSent"));
            const J = Ve($e(W)).find((fe) => fe.layer.id === I.layer)?.layer;
            if (!J || J.type !== "text") throw new Error(y("runs.notSent"));
            ci.set(xc(I), Mp(xu(I.project, W, J))), oo(W);
          });
          return U.status === "refused" ? String(U.error) : null;
        }
      }));
    }
  }
  t("Transform");
  const m = document.createElement("div");
  m.className = "property-grid";
  const g = (v, P, L) => {
    const $ = `transform-${v.split(".").at(-1)}`, z = document.createElement("div");
    z.className = "field", we.push(ut(z, {
      id: $,
      label: () => y(v),
      value: P,
      type: "number",
      className: $,
      disabled: u !== null,
      onCommit(_) {
        const B = L(_);
        B && se(`change ${y(v)}`, B);
      }
    })), m.append(z);
  }, b = o.transform;
  if (g("properties.x", String(b.x), (v) => bu(o, Number(v), b.y)), g("properties.y", String(b.y), (v) => bu(o, b.x, Number(v))), g("properties.width", String(b.width), (v) => wu(o, Number(v), b.height)), g("properties.height", String(b.height), (v) => wu(o, b.width, Number(v))), g("properties.rotation", String(b.rotation ?? 0), (v) => ({ op: "rotate", id: o.id, degrees: Number(v) })), g("properties.opacity", String(o.opacity ?? 1), (v) => ({ op: "update", id: o.id, opacity: Number(v) })), e.append(m), (o.type === "image" || o.type === "svg") && (e = t("Media"), p(
    "properties.fit",
    "layer-fit",
    o.fit ?? "fill",
    $w.map((v) => ({ value: v, label: v })),
    (v) => {
      se("change fit", { op: "update", id: o.id, fit: v });
    }
  ), o.type === "image")) {
    const v = G0(o), P = J0(o), L = P?.width ?? null, $ = P?.height ?? null, z = typeof L == "number" && L > 0 && typeof $ == "number" && $ > 0, _ = document.createElement("p");
    _.className = "hint";
    const B = z ? "canvas.cropAvailableHint" : "canvas.cropUnavailableHint";
    _.dataset.i18n = B, _.textContent = y(B), e.append(_);
    const V = v ?? { x: 0, y: 0, width: L ?? 0, height: $ ?? 0 }, E = (I, O, U, W) => {
      f(I, String(U), (J) => W(Number(J)), "number", void 0, O, !z);
    }, D = (I) => !Number.isFinite(I.x) || !Number.isFinite(I.y) || !(I.width > 0) || !(I.height > 0) ? null : { op: "update", id: o.id, crop: I };
    E("canvas.cropX", "crop-x", V.x, (I) => D({ ...V, x: I })), E("canvas.cropY", "crop-y", V.y, (I) => D({ ...V, y: I })), E("canvas.cropWidth", "crop-width", V.width, (I) => D({ ...V, width: I })), E("canvas.cropHeight", "crop-height", V.height, (I) => D({ ...V, height: I }));
    const M = document.createElement("div");
    M.className = "field";
    const F = document.createElement("span");
    F.style.display = "contents", we.push(Qe(F, {
      id: "clear-image-crop",
      label: () => y("canvas.clearCrop"),
      title: () => y("canvas.wholeImage"),
      className: "small crop-clear",
      disabled: u !== null || v === null,
      onClick: () => {
        se("clear crop", { op: "update", id: o.id, crop: null });
      }
    })), M.append(F), e.append(M);
  }
  const x = kw(o);
  if (x) {
    e = t("Generated");
    const v = document.createElement("p");
    if (v.className = "hint", v.dataset.i18n = "generated.inspectorHint", v.textContent = y("generated.inspectorHint"), e.append(v), x.kind === "chart") {
      const $ = typeof x.spec.type == "string" ? x.spec.type : "bar";
      p(
        "generated.chartType",
        "generated-layer-chart-type",
        $,
        gp.map((z) => ({ value: z, label: y(Tp[z]) })),
        (z) => {
          z !== $ && Ae("change chart type", async () => {
            if (!S.project || !S.document) return;
            const _ = await Hl(
              S.project,
              o.id,
              { chartType: z },
              Pe(S.document)
            );
            ve(y("generated.regeneratedVersion", { version: _.version })), await He();
          });
        }
      );
    }
    const P = document.createElement("div");
    P.className = "field";
    const L = document.createElement("span");
    L.style.display = "contents", we.push(Qe(L, {
      id: "generated-layer-replace-spec",
      label: () => y("generated.replaceSpec"),
      title: () => y("generated.replaceSpecTitle"),
      className: "small",
      disabled: u !== null,
      onClick: () => $p.replace(x.kind, x.spec, ($) => bh("replace generated spec", async () => {
        if (!S.project || !S.document || !("spec" in $)) return;
        const z = await Hl(
          S.project,
          o.id,
          { spec: $.spec },
          Pe(S.document)
        );
        ve(y("generated.regeneratedVersion", { version: z.version })), await He();
      }))
    })), P.append(L), e.append(P);
  }
  if (o.type === "shape") {
    e = t("Shape");
    const v = vp(o), P = o.stroke?.color ?? Lp, L = o.stroke?.width ?? Op, $ = (I, O, U, W, J, fe) => {
      const oe = document.createElement("div");
      oe.className = "field shape-field";
      const ne = document.createElement("span");
      ne.dataset.i18n = I, ne.textContent = y(I);
      const de = document.createElement("span");
      de.className = "shape-paint", ns(
        de,
        O,
        y(I),
        U,
        u !== null,
        (X) => {
          se(`change ${y(I)}`, J(X));
        },
        O,
        {
          label: y("canvas.none"),
          className: `small ${O}-none`,
          title: y("canvas.removeColor", { label: y(I).toLowerCase() }),
          disabled: !W,
          onClear: () => {
            se(`clear ${y(I)}`, fe());
          }
        }
      ), W || (de.title = y("canvas.noColor", { label: y(I).toLowerCase() })), oe.append(ne, de), e.append(oe);
    };
    $(
      "properties.fill",
      "shape-fill",
      o.fill ?? kc,
      !!o.fill,
      (I) => ({ op: "update", id: o.id, fill: I }),
      () => ({ op: "update", id: o.id, fill: null })
    ), $(
      "properties.stroke",
      "shape-stroke",
      P,
      !!o.stroke,
      (I) => ({ op: "update", id: o.id, stroke: { color: I, width: L } }),
      () => ({ op: "update", id: o.id, stroke: null })
    ), f(
      "properties.strokeWidth",
      String(L),
      (I) => ({
        op: "update",
        id: o.id,
        stroke: { color: P, width: Number(I) }
      }),
      "number",
      void 0,
      "shape-stroke-width"
    ), v === "rect" && f(
      "properties.cornerRadius",
      String(zw(o)),
      (I) => ({ op: "update", id: o.id, cornerRadius: Number(I) }),
      "number",
      void 0,
      "shape-corner-radius"
    );
    const z = (I, O) => {
      const U = yn.get(O);
      if (!U) return;
      const W = document.createElement("span");
      W.className = `control-error ${O}-note`, W.textContent = U, I.append(W);
    }, _ = (I) => (O) => {
      yn.set(
        I,
        O instanceof Be ? ra(O) : String(O)
      ), dt();
    }, B = document.createElement("div");
    B.className = "field shape-field shape-path";
    const V = o.shape, E = v === "path" && typeof V.d == "string" ? V.d : "";
    we.push(ut(B, {
      id: "shape-path-d",
      label: () => y("canvas.pathData"),
      type: "textarea",
      value: E,
      className: "shape-path-d",
      rows: 3,
      maxLength: 2048,
      disabled: u !== null,
      onCommit: (I) => {
        const O = I.trim();
        !O || O === E || (yn.delete("path-d"), se("set path data", {
          op: "update",
          id: o.id,
          shape: { kind: "path", d: O }
        }, _("path-d")));
      }
    })), z(B, "path-d"), e.append(B);
    const D = document.createElement("div");
    D.className = "field shape-field shape-dash-row";
    const M = (o.stroke?.dashArray ?? []).join(", ");
    we.push(ut(D, {
      id: "shape-dash",
      label: () => y("canvas.dashPattern"),
      type: "text",
      value: M,
      className: "shape-dash",
      placeholder: y("canvas.dashExample"),
      disabled: u !== null,
      onCommit: (I) => {
        const O = I.trim();
        yn.delete("dash");
        const U = O ? O.split(",").map((J) => Number(J.trim())) : [];
        if (U.some((J) => !Number.isFinite(J) || J <= 0)) {
          yn.set("dash", y("canvas.dashPositiveError")), dt();
          return;
        }
        if (U.length > Ul) {
          yn.set("dash", y("canvas.dashMaxError", { count: Ul })), dt();
          return;
        }
        const W = {
          ...o.stroke ?? { color: P, width: L },
          dashArray: U.length ? U : null
        };
        se("change dash pattern", { op: "update", id: o.id, stroke: W }, _("dash"));
      }
    })), z(D, "dash"), e.append(D);
    const F = (I, O, U, W) => {
      const J = o.stroke?.[U], fe = typeof J == "string" ? J : null, oe = fe && !W.includes(fe) ? [...W, fe] : [...W];
      p(I, O, fe ?? W[0] ?? "", oe.map((ne) => ({ value: ne, label: ne })), (ne) => {
        const de = {
          ...o.stroke ?? { color: P, width: L },
          [U]: ne
        };
        se(`change ${y(I).toLowerCase()}`, { op: "update", id: o.id, stroke: de });
      });
    };
    if (F("properties.lineCap", "shape-stroke-cap", "lineCap", ["butt", "round", "square"]), F("properties.lineJoin", "shape-stroke-join", "lineJoin", ["miter", "round", "bevel"]), v === "line") {
      const I = (O, U, W) => {
        const J = V[W], fe = typeof J == "string" && J !== "none" && !["arrow", "circle"].includes(J) ? ["none", "arrow", "circle", J] : ["none", "arrow", "circle"];
        p(
          O,
          U,
          typeof J == "string" ? J : "none",
          fe.map((oe) => ({ value: oe, label: oe })),
          (oe) => {
            se(`change ${y(O).toLowerCase()}`, {
              op: "update",
              id: o.id,
              [W]: oe
            });
          }
        );
      };
      I("properties.markerStart", "shape-marker-start", "markerStart"), I("properties.markerEnd", "shape-marker-end", "markerEnd");
    }
  }
  e = t("Clip and mirror");
  const w = Y0(o), k = [...X0];
  w && !k.includes(w) && k.push(w), p("properties.clip", "clip-shape", w ?? "none", ["none", ...k].map((v) => ({ value: v, label: v })), (v) => {
    if (v === (w ?? "none")) return;
    const P = v === "none" ? null : v === "rect" ? { shape: "rect", cornerRadius: lu(o) } : { shape: v };
    se("change clip", { op: "update", id: o.id, clip: P });
  }), w === "rect" && f(
    "properties.clipRadius",
    String(lu(o)),
    (v) => ({
      op: "update",
      id: o.id,
      clip: { shape: "rect", cornerRadius: Number(v) }
    }),
    "number",
    void 0,
    "clip-radius"
  );
  const C = document.createElement("div");
  C.className = "property-flags";
  const j = (v, P, L, $) => {
    const z = document.createElement("div");
    z.className = "field checkbox", we.push(nr(z, {
      id: P,
      label: () => y(v),
      checked: $,
      disabled: u !== null,
      className: P,
      onChange: (_) => {
        se(y(v).toLowerCase(), { op: "update", id: o.id, [L]: _ });
      }
    })), C.append(z);
  };
  j("properties.flipHorizontal", "flip-horizontal", "flipHorizontal", o.transform.flipHorizontal ?? !1), j("properties.flipVertical", "flip-vertical", "flipVertical", o.transform.flipVertical ?? !1), e.append(C), e = t("Appearance"), p(
    "properties.blendMode",
    "blend-mode",
    o.blendMode ?? "normal",
    _w.map((v) => ({ value: v, label: v })),
    (v) => {
      se("change blend mode", { op: "update", id: o.id, blendMode: v });
    }
  ), gS(R.advancedInspector, o, u !== null), vS(R.advancedInspector, o, u !== null), yS(R.advancedInspector, o);
  const N = document.createElement("div");
  N.className = "property-flags";
  const T = document.createElement("div");
  T.className = "field checkbox", we.push(nr(T, {
    id: "layer-visible",
    label: () => y("properties.visible"),
    checked: o.visible ?? !0,
    disabled: u !== null,
    onChange: (v) => {
      se("show/hide", { op: "setVisible", id: o.id, visible: v });
    }
  }));
  const A = document.createElement("div");
  A.className = "field checkbox", we.push(nr(A, {
    id: "layer-locked",
    label: () => y("properties.locked"),
    checked: o.locked ?? !1,
    disabled: Ao(o, !0) !== null,
    onChange: (v) => {
      se(v ? "lock layer" : "unlock layer", { op: "setLocked", id: o.id, locked: v });
    }
  })), N.append(T, A), e.append(N);
}
function Da(e) {
  return e === "hueRotate" ? y("effects.hueRotate") : e === "invert" ? y("effects.invert") : e.replace(/([A-Z])/g, " $1").replace(/^./, (t) => t.toUpperCase());
}
function gS(e, t, n) {
  const o = t.effects ?? [], r = yr(e, "Effects"), s = (f) => {
    se("effects", { op: "update", id: t.id, effects: f });
  };
  for (const [f, p] of o.entries()) {
    const d = document.createElement("div");
    d.className = "effect-row", d.dataset.effect = p.type;
    const m = document.createElement("span");
    m.className = "effect-name", m.textContent = Da(p.type), (p.type === "hueRotate" || p.type === "invert") && (m.dataset.i18n = `effects.${p.type}`), d.append(m);
    const g = Fw(p);
    g.length > 1 && d.classList.add("multi");
    const b = (k) => {
      const C = document.createElement("span");
      C.className = "effect-input-host";
      const j = `effect-${t.id}-${f}-${k.name}`;
      return we.push(ut(C, {
        id: j,
        label: () => `${Da(p.type)} ${k.name === "degrees" ? y("effects.degrees") : p.type === "invert" && k.name === "amount" ? y("effects.amount") : k.name}`,
        value: String(k.value),
        type: k.kind === "color" ? "text" : "number",
        step: k.kind === "number" ? k.name === "degrees" ? "1" : "0.05" : void 0,
        disabled: n,
        onMount: (N) => {
          N.dataset.field = k.name;
        },
        onCommit: (N) => {
          const T = k.kind === "color" ? N.trim() : Number(N);
          typeof T == "number" && !Number.isFinite(T) || T !== k.value && s(o.map((A, v) => v === f ? { ...A, [k.name]: T } : A));
        }
      })), C;
    };
    if (g.length === 1 && g[0])
      d.append(b(g[0]));
    else if (g.length > 1) {
      const k = document.createElement("span");
      k.className = "effect-fields";
      for (const C of g) {
        const j = document.createElement("label");
        j.className = "effect-field";
        const N = document.createElement("span");
        N.textContent = C.name, j.append(N, b(C)), k.append(j);
      }
      d.append(k);
    }
    const x = (k) => {
      const C = [...o], j = C[f], N = C[k];
      !j || !N || (C[f] = N, C[k] = j, s(C));
    }, w = (k, C, j, N, T) => {
      const A = document.createElement("span");
      return A.style.display = "contents", we.push(Qe(A, {
        id: `effect-action-${t.id}-${f}-${k}`,
        className: k,
        label: C,
        title: C,
        icon: j,
        disabled: N,
        onClick: T
      })), A;
    };
    d.append(
      w("small effect-up", y("effects.moveUp", { effect: p.type }), "ph-arrow-up", n || f === 0, () => x(f - 1)),
      w("small effect-down", y("effects.moveDown", { effect: p.type }), "ph-arrow-down", n || f === o.length - 1, () => x(f + 1)),
      w("small effect-remove", y("effects.remove"), "ph-trash", n, () => s(o.filter((k, C) => C !== f)))
    ), r.append(d);
  }
  const a = document.createElement("div");
  a.className = "effect-add-row";
  let i = Wl[0] ?? "brightness";
  const l = document.createElement("span");
  we.push(ut(l, {
    id: `effect-chooser-${t.id}`,
    label: () => y("effects.choose"),
    value: i,
    className: "effect-chooser",
    disabled: n,
    options: Wl.map((f) => ({ value: f, label: () => Da(f) })),
    onCommit: (f) => {
      i = f;
    }
  }));
  const u = document.createElement("span");
  u.style.display = "contents", we.push(Qe(u, {
    id: `effect-add-${t.id}`,
    className: "effect-add",
    icon: "ph-plus",
    label: () => y("effects.add"),
    disabled: n,
    onClick: () => {
      const f = R.advancedInspector.querySelector(".effect-chooser");
      f && (i = f.value), s([...o, Bw(i)]);
    }
  })), a.append(l, u), r.append(a);
}
function vS(e, t, n) {
  const o = yr(e, "Presets");
  if (S.presets.length === 0) {
    const a = document.createElement("p");
    a.className = "hint", a.dataset.i18n = "presets.none", a.textContent = y("presets.none"), o.append(a);
  }
  for (const a of S.presets) {
    const i = document.createElement("div");
    i.className = "preset-row";
    const l = document.createElement("span");
    l.className = "effect-name", l.textContent = a.name, a.description && (l.title = a.description), i.append(l);
    const u = document.createElement("span");
    u.style.display = "contents", we.push(Qe(u, {
      id: `preset-apply-${++jn}`,
      label: () => y("common.apply"),
      className: "small",
      disabled: n,
      onClick: () => {
        se(`apply ${a.name}`, {
          op: "applyPreset",
          id: t.id,
          preset: a.name
        });
      }
    })), i.append(u);
    const f = document.createElement("span");
    f.style.display = "contents", we.push(Qe(f, {
      id: `preset-remove-${++jn}`,
      label: () => y("common.delete"),
      className: "small",
      onClick: () => {
        se(`delete ${a.name}`, {
          op: "deletePreset",
          name: a.name
        });
      }
    })), i.append(f), o.append(i);
  }
  const r = document.createElement("div");
  r.className = "inspector-add-row";
  const s = document.createElement("span");
  s.style.display = "contents", we.push(Qe(s, {
    id: `preset-save-${++jn}`,
    label: () => y("presets.saveStyle"),
    onClick: () => {
      Lr("presets.saveTitle", "presets.name", "presets.saveButton", (a) => {
        se(`define ${a}`, {
          op: "definePreset",
          preset: { name: a, properties: Hw(t) }
        });
      });
    }
  })), r.append(s), o.append(r);
}
function yS(e, t) {
  const n = yr(e, "Slots");
  for (const i of S.slots) {
    const l = document.createElement("div");
    l.className = "slot-row";
    const u = document.createElement("span");
    u.className = "effect-name", u.textContent = `${i.name}${i.required ? " *" : ""}`, u.title = i.description ?? `${i.kind ?? "text"} → ${i.layer}`, i.layer === t.id && u.classList.add("slot-on-this-layer"), l.append(u);
    const f = document.createElement("span");
    f.style.display = "contents", we.push(Qe(f, {
      id: `slot-edit-${++jn}`,
      label: () => y("common.edit"),
      className: "small slot-edit",
      title: () => y("slots.editHint", { name: i.name }),
      onMount(d) {
        d.dataset.slot = i.name, d.dataset.slotName = i.name;
      },
      onClick: () => bS(l, i)
    })), l.append(f);
    const p = document.createElement("span");
    p.style.display = "contents", we.push(Qe(p, {
      id: `slot-remove-${++jn}`,
      label: () => y("common.remove"),
      className: "small",
      onClick: () => {
        se(`remove slot ${i.name}`, {
          op: "removeSlot",
          name: i.name
        });
      }
    })), l.append(p), n.append(l);
  }
  const o = document.createElement("div");
  o.className = "inspector-add-row";
  let r = t.type === "image" ? "image" : "text";
  const s = document.createElement("span");
  s.style.display = "contents", we.push(ut(s, {
    id: `slot-kind-${++jn}`,
    label: () => y("slots.kind"),
    value: r,
    className: "slot-kind-select",
    options: ["text", "image", "color"].map((i) => ({ value: i, label: i })),
    onCommit: (i) => {
      r = i;
    }
  }));
  const a = document.createElement("span");
  a.style.display = "contents", we.push(Qe(a, {
    id: `slot-offer-${++jn}`,
    label: () => y("slots.offer"),
    onClick: () => {
      Lr("slots.createTitle", "slots.name", "slots.createButton", (i) => {
        se(`offer ${i}`, {
          op: "defineSlot",
          slot: { name: i, layer: t.id, kind: r }
        });
      });
    }
  })), o.append(s, a), n.append(o);
}
function bS(e, t) {
  e.replaceChildren();
  const n = document.createElement("span"), o = document.createElement("span"), r = document.createElement("span"), s = document.createElement("span"), a = document.createElement("span");
  for (const u of [n, o, r, s, a]) u.style.display = "contents";
  e.append(n, o, r, s, a);
  const i = ++jn;
  we.push(ut(n, {
    id: `slot-edit-name-${i}`,
    label: () => y("slots.name"),
    value: t.name,
    className: "slot-edit-name",
    onCommit: () => {
    }
  })), we.push(ut(o, {
    id: `slot-edit-kind-${i}`,
    label: () => y("slots.kind"),
    value: t.kind ?? "text",
    className: "slot-edit-kind",
    options: ["text", "image", "color"].map((u) => ({ value: u, label: u })),
    onCommit: () => {
    }
  })), we.push(ut(r, {
    id: `slot-edit-layer-${i}`,
    label: () => y("slots.layerId"),
    title: () => y("slots.layerIdHint"),
    value: t.layer,
    className: "slot-edit-layer",
    onCommit: () => {
    }
  }));
  const l = (u) => {
    if (!u) {
      dt();
      return;
    }
    const f = e.querySelector(".slot-edit-name")?.value.trim() ?? "";
    f && se(`update slot ${t.name}`, {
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
  we.push(Qe(s, {
    id: `slot-edit-save-${i}`,
    label: () => y("common.save"),
    className: "small slot-edit-save",
    onClick: () => l(!0)
  })), we.push(Qe(a, {
    id: `slot-edit-cancel-${i}`,
    label: () => y("common.cancel"),
    className: "small",
    onClick: () => l(!1)
  })), e.addEventListener("keydown", (u) => {
    u.key === "Enter" && (u.preventDefault(), l(!0)), u.key === "Escape" && (u.preventDefault(), u.stopPropagation(), l(!1));
  }), e.querySelector(".slot-edit-name")?.focus();
}
let mi = 0;
async function wS() {
  if (!S.project) return;
  const e = ++mi, t = await ww(S.project);
  e === mi && (Ir = { entries: t.entries, position: t.position, head: t.head }, At(), R.undo.disabled = t.position === 0, R.redo.disabled = t.position >= t.head);
}
function bu(e, t, n) {
  const o = t - e.transform.x, r = n - e.transform.y;
  return o === 0 && r === 0 ? null : { op: "move", id: e.id, dx: o, dy: r };
}
function wu(e, t, n) {
  return t === e.transform.width && n === e.transform.height ? null : { op: "resize", id: e.id, width: t, height: n };
}
function xS(e) {
  if (!("id" in e) || e.op !== "update") return null;
  const t = e.id;
  if (typeof t != "string") return null;
  const n = Object.keys(e).filter((o) => o !== "op" && o !== "id" && o !== "expectedVersion").sort();
  return n.length > 0 ? `update:${t}:${n.join(",")}` : null;
}
function Gp(e) {
  if (!S.document) return !1;
  let t = !1;
  for (const n of e)
    if (n.op === "move" || n.op === "resize" || n.op === "rotate") {
      const o = Ve($e(S.document)).find(({ layer: r }) => r.id === n.id)?.layer;
      if (!o) continue;
      n.op === "move" ? (o.transform.x += n.dx, o.transform.y += n.dy) : n.op === "resize" ? (o.transform.width = n.width, o.transform.height = n.height) : o.transform.rotation = n.degrees, t = !0;
    }
  return t && (pt(), ki() && Oc(Ft())), t;
}
function Jp() {
  const e = S.project, t = S.document ? structuredClone(S.document) : null;
  return () => {
    if (!t || S.project !== e) return;
    const n = S.document;
    if (n && Pe(n) === Pe(t)) {
      Tt(), S.document = t, At(), pt(), dt();
      return;
    }
    Ae("reload", He);
  };
}
function xu(e, t, n) {
  return { project: e, document: t.id, layer: n.id, version: Pe(t), text: n.text, runs: n.runs ?? [] };
}
async function SS(e) {
  const t = k0(e);
  if (!t) return { status: "applied" };
  let n = !1;
  const o = await hn.outcome("apply runs", async () => {
    const r = e.capture;
    if (S.project !== r.project || S.document?.id !== r.document || S.selection.length !== 1 || S.selection[0] !== r.layer) throw new Error(y("runs.notSent"));
    const s = Ve($e(S.document)).find((l) => l.layer.id === r.layer)?.layer;
    if (!s || Ao(s)) throw new Error(y("runs.notSent"));
    const a = await no(r.project, t, r.version);
    n = !0;
    const i = a.document ?? await Vo(r.project);
    if (S.project !== r.project || S.document?.id !== r.document) throw new Error(y("runs.notSent"));
    ci.delete(xc(r)), oo(i), ve(y("status.editDone", { version: a.version }));
  });
  return o.status === "applied" ? { status: "applied" } : (Qt("apply runs", o.error), { status: n ? "committed" : o.error instanceof Be ? "refused" : "unknown", error: n ? y("runs.committed") : o.error instanceof Be ? ra(o.error) : `${y("runs.failed")} ${String(o.error)}` });
}
async function se(e, t, n) {
  if (!S.project || !S.document) return;
  const o = S.project, r = Jp();
  let s = !1;
  Gp([t]), await hn.enqueue({
    label: e,
    coalesceKey: xS(t),
    run: async () => {
      if (S.project !== o || !S.document) {
        ve(y("status.editNotSent"), "error");
        return;
      }
      const a = await no(
        o,
        t,
        Pe(S.document)
      );
      s = !0, ve(y("status.editDone", { version: a.version })), a.created?.length && (S.selection = a.created), a.document ? oo(a.document) : await He();
    },
    onError: (a) => {
      s || r(), n && n(a), Qt(e, a);
    },
    onSuperseded: r
  });
}
async function CS(e, t) {
  await St(e, t);
}
async function St(e, t, n) {
  if (!S.project || !S.document || t.length === 0) return;
  const o = S.project, r = Jp();
  let s = !1;
  Gp(t), await hn.enqueue({
    label: e,
    coalesceKey: null,
    run: async () => {
      if (S.project !== o || !S.document || n && !$r(n)) {
        r(), Tt(), ve(y("status.editNotSent"), "error");
        return;
      }
      const a = await xw(
        o,
        e,
        t,
        n?.version ?? Pe(S.document)
      );
      s = !0, a.created?.length && (S.selection = a.created), ve(y("status.editDone", { version: a.version })), a.document ? oo(a.document) : await He();
    },
    onError: (a) => {
      s || r(), Qt(e, a);
    }
  });
}
function La(e, t, n, o, r) {
  if (e.preventDefault(), !S.document || R.canvas.getBoundingClientRect().width === 0 || S.drag && S.drag.pointerId !== e.pointerId || o === "resize" && !di()) return;
  Je();
  const s = R.canvas;
  if (S.drag = {
    ids: t.map(({ layer: a }) => a.id),
    mode: o,
    handle: r,
    startX: e.clientX,
    startY: e.clientY,
    pointerId: e.pointerId,
    capture: s,
    project: S.project,
    version: Pe(S.document),
    generation: ++Ec,
    shift: e.shiftKey,
    alt: e.altKey,
    epoch: 0,
    bounds: n,
    origins: t.map(({ layer: a, x: i, y: l, width: u, height: f }) => ({
      id: a.id,
      x: a.transform.x,
      y: a.transform.y,
      absoluteX: i,
      absoluteY: l,
      width: u,
      height: f,
      rotation: a.transform.rotation ?? 0,
      layer: structuredClone(a)
    })),
    preserveSelectionScale: o === "resize" && t.length === 1 && t[0]?.layer.type === "text"
  }, !jS(S.drag)) {
    Vt !== null && Tt(), Su(S.drag);
    const a = xt;
    !S.drag.previewActive && a && a.pending.then(() => {
      S.drag && xt === a && Su(S.drag);
    });
  }
  try {
    s.setPointerCapture?.(e.pointerId);
  } catch {
    e.isTrusted && Je();
  }
}
function jS(e) {
  return e.mode !== "move" || !S.document || hr === null || Vt !== Pe(S.document) ? !1 : (e.adoptedDelta = hr, e.previewActive = !0, Ic(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0), !0);
}
function Mc(e) {
  return !S.project || !S.document ? null : `${S.project}:${Pe(S.document)}:${[...e].sort().join(",")}`;
}
function Zp() {
  const e = xt;
  if (xt = null, !!e) {
    e.baseUrl && !Un.includes(e.baseUrl) && URL.revokeObjectURL(e.baseUrl), e.selectionUrl && !Un.includes(e.selectionUrl) && URL.revokeObjectURL(e.selectionUrl);
    for (const t of e.items ?? []) Un.includes(t.url) || URL.revokeObjectURL(t.url);
  }
}
async function Qp(e) {
  const t = Mc(e);
  if (!t || !S.project || !S.document) return;
  if (xt?.key === t) return xt.pending;
  Zp();
  const n = S.project, o = Pe(S.document), r = Ho(), s = {
    key: t,
    pending: Promise.resolve()
  };
  return xt = s, s.pending = Promise.all([
    Pn(fr(n, o, r, { exclude: e, encode: "fast" })),
    Pn(fr(n, o, r, { only: e, encode: "fast" }))
  ]).then(([a, i]) => {
    if (xt !== s) {
      URL.revokeObjectURL(a), URL.revokeObjectURL(i);
      return;
    }
    s.baseUrl = a, s.selectionUrl = i;
  }).catch(() => {
    xt === s && (xt = null);
  }), s.pending;
}
function Su(e) {
  if (e.mode === "resize") {
    vs(e);
    return;
  }
  const t = xt;
  if (e.previewActive || t?.key !== Mc(e.ids) || !t.baseUrl || !t.selectionUrl) return;
  const n = document.createElement("img");
  n.id = "drag-preview-base", n.className = "drag-preview-image", n.alt = "", n.src = t.baseUrl;
  const o = document.createElement("img");
  o.id = "drag-preview-selection", o.className = "drag-preview-image drag-preview-selection", o.alt = "", o.src = t.selectionUrl, R.overlay.before(n, o), R.canvasImage.classList.add("drag-preview-hidden"), Un = [t.baseUrl, t.selectionUrl], e.previewActive = !0, Ic(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0);
}
function Tt() {
  document.getElementById("drag-preview-base")?.remove(), document.getElementById("drag-preview-selection")?.remove(), document.querySelectorAll("[data-resize-preview-item]").forEach((e) => e.remove()), R.canvasImage.classList.remove("drag-preview-hidden");
  for (const e of Un) URL.revokeObjectURL(e);
  Un = [], Vt = null, hr = null, Zp();
}
function gs(e) {
  return e.handle?.length === 2 && e.origins.length === 1 && e.origins[0]?.layer.type === "image" ? !e.shift : e.shift;
}
function $r(e) {
  if (e.cancelled || e.generation !== Ec || S.project !== e.project || !S.document || Pe(S.document) !== e.version) return !1;
  const t = Ve($e(S.document));
  return e.ids.every((n) => {
    const o = t.find((r) => r.layer.id === n);
    return o && st(o.layer) && Ac(t, o.parent) !== null;
  });
}
function gi(e) {
  e.capture.hasPointerCapture?.(e.pointerId) && e.capture.releasePointerCapture(e.pointerId);
}
function Je() {
  const e = S.drag?.mode === "resize" ? S.drag : Cn;
  e && (e.cancelled = !0, Ec += 1, S.drag === e && (S.drag = null), Cn = null, gi(e), Tt(), delete R.canvas.dataset.resizePreview, pt());
}
function eh(e, t, n) {
  const o = px(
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
function th(e, t) {
  return e.origins.map((n) => ({ origin: n, next: e.origins.length === 1 ? t : Cp(
    { x: n.absoluteX, y: n.absoluteY, width: n.width, height: n.height },
    e.bounds,
    t,
    !0
  ) }));
}
function kS(e, t) {
  const n = e.origins[0];
  if (e.origins.length !== 1 || n?.layer.type !== "text" || gs(e) || e.handle !== "e" && e.handle !== "w" || t.width === e.bounds.width || e.measurement?.width === t.width && e.measurement.epoch === e.epoch) return;
  const o = { width: t.width, epoch: e.epoch, pending: Promise.resolve(), height: void 0 };
  e.measurement = o, o.pending = bp(e.project, n.id, t.width).then((r) => {
    if (!$r(e) || e.measurement !== o || e.epoch !== o.epoch || gs(e)) return;
    const s = Math.max(1, Math.ceil(r.height));
    Number.isFinite(s) && (o.height = s, S.drag === e && ia(e));
  }).catch(() => {
  });
}
function Qo(e) {
  (e.previewActive || Vt !== null || document.querySelector(".drag-preview-image")) && Tt(), e.previewActive = !1, R.canvas.dataset.resizePreview = "handles-only";
}
function vs(e) {
  if (!S.document || e.cancelled || !$r(e)) return;
  const t = e.next, n = hx(S.document, e.ids), o = t ? th(e, t) : [], r = o.some(({ origin: u, next: f }) => [
    { x: u.absoluteX, y: u.absoluteY, width: u.width, height: u.height },
    f
  ].some((p) => {
    const d = fs({ ...p, rotation: u.rotation });
    return d.x < 0 || d.y < 0 || d.x + d.width > S.document.canvas.width || d.y + d.height > S.document.canvas.height;
  })), s = R.canvasImage.getBoundingClientRect(), a = s.width === S.document.canvas.width && s.height === S.document.canvas.height;
  if (!t || !n || r || !a) {
    Qo(e);
    return;
  }
  const i = xt;
  if (!i || i.key !== Mc(e.ids) || !i.baseUrl) {
    Qo(e), Qp(e.ids).then(() => {
      S.drag === e && vs(e);
    });
    return;
  }
  if (!i.items) {
    Qo(e), i.itemsPending ??= (async () => {
      const u = [];
      try {
        for (const f of n) u.push({ id: f.id, url: await Pn(fr(e.project, e.version, Ho(), { only: [f.id], encode: "fast" })) });
        if (xt !== i) {
          for (const f of u) URL.revokeObjectURL(f.url);
          return;
        }
        i.items = u, S.drag === e && vs(e);
      } catch {
        for (const f of u) URL.revokeObjectURL(f.url);
      }
    })();
    return;
  }
  const l = i.items.map((u) => {
    const f = o.find(({ origin: p }) => p.id === u.id);
    return mx(
      f.origin.layer,
      { x: f.origin.absoluteX, y: f.origin.absoluteY, width: f.origin.width, height: f.origin.height },
      f.next
    );
  });
  if (l.some((u) => !u)) {
    Qo(e);
    return;
  }
  if (!e.previewActive) {
    const u = document.createElement("img");
    u.id = "drag-preview-base", u.className = "drag-preview-image", u.alt = "", u.src = i.baseUrl, u.style.objectFit = "contain", R.overlay.before(u);
    for (const f of i.items) {
      const p = document.createElement("img");
      p.className = "drag-preview-image drag-preview-selection", p.dataset.resizePreviewItem = f.id, p.alt = "", p.src = f.url, p.style.objectFit = "contain", R.overlay.before(p);
    }
    R.canvasImage.classList.add("drag-preview-hidden"), Un = [i.baseUrl, ...i.items.map((f) => f.url)], e.previewActive = !0;
  }
  for (let u = 0; u < i.items.length; u += 1) {
    const f = document.querySelector(`[data-resize-preview-item="${CSS.escape(i.items[u].id)}"]`), p = l[u];
    f.style.transformOrigin = "0 0", f.style.transform = `matrix(${p[0]},${p[1]},${p[2]},${p[3]},${p[4] * s.width / S.document.canvas.width},${p[5] * s.height / S.document.canvas.height})`;
  }
  R.canvas.dataset.resizePreview = "items";
}
function ia(e) {
  if (!$r(e)) {
    Je();
    return;
  }
  const t = eh(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0);
  if (e.invalid = t === null, e.next = t ?? void 0, !t) {
    Qo(e);
    return;
  }
  kS(e, t);
  const n = R.overlay.querySelector(".handle-box");
  n && S.document && (n.style.left = `${t.x / S.document.canvas.width * 100}%`, n.style.top = `${t.y / S.document.canvas.height * 100}%`, n.style.width = `${t.width / S.document.canvas.width * 100}%`, n.style.height = `${t.height / S.document.canvas.height * 100}%`), vs(e);
}
function Ic(e, t, n) {
  if (e.mode === "resize") {
    ia(e);
    return;
  }
  if (!S.document || !e.previewActive) return;
  const o = document.getElementById("drag-preview-selection");
  if (!o) return;
  const r = S.document.canvas;
  if (o.style.transformOrigin = "0 0", e.mode === "move")
    o.style.transform = `translate(${((e.adoptedDelta?.x ?? 0) + t) / r.width * 100}%, ${((e.adoptedDelta?.y ?? 0) + n) / r.height * 100}%)`;
  else {
    const s = R.canvas.getBoundingClientRect(), a = s.left + (e.bounds.x + e.bounds.width / 2) / r.width * s.width, i = s.top + (e.bounds.y + e.bounds.height / 2) / r.height * s.height, l = Math.atan2(e.startY - i, e.startX - a), u = Math.atan2(e.startY + n / nn() - i, e.startX + t / nn() - a);
    o.style.transformOrigin = `${(e.bounds.x + e.bounds.width / 2) / r.width * 100}% ${(e.bounds.y + e.bounds.height / 2) / r.height * 100}%`, o.style.transform = `rotate(${(u - l) * 180 / Math.PI}deg)`;
  }
}
function nn() {
  const e = R.canvas.getBoundingClientRect();
  return S.document && e.width !== 0 ? S.document.canvas.width / e.width : 1;
}
function nh(e) {
  const t = S.drag;
  if (t?.mode !== "resize") return !1;
  if (e.key === "Escape")
    return e.preventDefault(), Je(), !0;
  if (e.key !== "Shift" && e.key !== "Alt") return !1;
  const n = e.key === "Shift" ? e.type === "keydown" : e.shiftKey, o = e.key === "Alt" ? e.type === "keydown" : e.altKey;
  return (n !== t.shift || o !== t.alt) && (t.shift = n, t.alt = o, t.epoch += 1, t.measurement = void 0, ia(t)), !0;
}
window.addEventListener("pointermove", (e) => {
  const t = S.drag;
  if (!t || !S.document || e.pointerId !== t.pointerId) return;
  let n = (e.clientX - t.startX) * nn(), o = (e.clientY - t.startY) * nn();
  R.overlay.querySelectorAll(".smart-guide").forEach((s) => s.remove()), t.mode === "move" && ({ dx: n, dy: o } = ES(n, o, t.bounds, t.ids, nn())), t.mode === "resize" && (t.shift !== e.shiftKey || t.alt !== e.altKey) && (t.shift = e.shiftKey, t.alt = e.altKey, t.epoch += 1, t.measurement = void 0), t.lastDelta = { x: n, y: o }, Ic(t, n, o);
  const r = R.overlay.querySelector(".handle-box");
  if (r) {
    if (t.mode === "move")
      r.style.left = `${(t.bounds.x + n) / S.document.canvas.width * 100}%`, r.style.top = `${(t.bounds.y + o) / S.document.canvas.height * 100}%`;
    else if (t.mode === "rotate") {
      const s = R.canvas.getBoundingClientRect(), a = s.left + (t.bounds.x + t.bounds.width / 2) / S.document.canvas.width * s.width, i = s.top + (t.bounds.y + t.bounds.height / 2) / S.document.canvas.height * s.height, l = (Math.atan2(e.clientY - i, e.clientX - a) - Math.atan2(t.startY - i, t.startX - a)) * 180 / Math.PI;
      r.style.transform = `rotate(${(t.origins.length === 1 ? t.origins[0].rotation : 0) + l}deg)`;
    }
  }
});
window.addEventListener("pointerup", async (e) => {
  const t = S.drag;
  if (!t || e.pointerId !== t.pointerId) return;
  if (t.mode === "resize") {
    if ((t.shift !== e.shiftKey || t.alt !== e.altKey) && (t.shift = e.shiftKey, t.alt = e.altKey, t.epoch += 1, t.measurement = void 0), t.lastDelta = { x: (e.clientX - t.startX) * nn(), y: (e.clientY - t.startY) * nn() }, ia(t), S.drag = null, Cn = t, gi(t), await t.measurement?.pending, !$r(t) || t.invalid) {
      Cn === t && Je();
      return;
    }
    const r = eh(t, t.lastDelta.x, t.lastDelta.y);
    if (!r) {
      Je();
      return;
    }
    if (r.x === t.bounds.x && r.y === t.bounds.y && r.width === t.bounds.width && r.height === t.bounds.height) {
      Cn = null, Tt(), pt();
      return;
    }
    const s = [];
    for (const { origin: a, next: i } of th(t, r)) {
      const l = i.x - a.absoluteX, u = i.y - a.absoluteY;
      (l !== 0 || u !== 0) && s.push({ op: "move", id: a.id, dx: l, dy: u }), (i.width !== a.width || i.height !== a.height) && s.push({ op: "resize", id: a.id, width: i.width, height: i.height });
    }
    if (Cn = null, !s.length) {
      Tt(), pt();
      return;
    }
    Vt = t.previewActive ? t.version + 1 : null, hr = null, await St("resize selection", s, t), delete R.canvas.dataset.resizePreview;
    return;
  }
  S.drag = null, gi(t);
  const n = Math.round(t.lastDelta?.x ?? (e.clientX - t.startX) * nn()), o = Math.round(t.lastDelta?.y ?? (e.clientY - t.startY) * nn());
  if (n === 0 && o === 0) {
    Vt === null && Tt();
    return;
  }
  if (Vt = Pe(S.document) + 1, hr = t.mode === "move" ? { x: (t.adoptedDelta?.x ?? 0) + n, y: (t.adoptedDelta?.y ?? 0) + o } : null, t.mode === "move")
    St("move selection", t.ids.map((r) => ({ op: "move", id: r, dx: n, dy: o })));
  else {
    const r = R.canvas.getBoundingClientRect(), s = r.left + (t.bounds.x + t.bounds.width / 2) / S.document.canvas.width * r.width, a = r.top + (t.bounds.y + t.bounds.height / 2) / S.document.canvas.height * r.height, i = (Math.atan2(e.clientY - a, e.clientX - s) - Math.atan2(t.startY - a, t.startX - s)) * 180 / Math.PI;
    St("rotate selection", t.origins.map((l) => ({ op: "rotate", id: l.id, degrees: Math.round((l.rotation + i) * 10) / 10 })));
  }
});
window.addEventListener("pointercancel", (e) => {
  S.drag?.pointerId === e.pointerId && Je();
});
window.addEventListener("lostpointercapture", (e) => {
  S.drag?.pointerId === e.pointerId && Je();
}, !0);
window.addEventListener("blur", Je);
function ES(e, t, n, o, r) {
  if (!S.document) return { dx: e, dy: t };
  const s = 6 * r, a = Ve($e(S.document));
  let i = n;
  if (o.length === 1) {
    const v = a.find(({ layer: L }) => L.id === o[0]), P = v ? vr(a, v.parent) : null;
    v && P && (i = fs({
      x: v.layer.transform.x + P.x,
      y: v.layer.transform.y + P.y,
      width: v.layer.transform.width,
      height: v.layer.transform.height,
      rotation: v.layer.transform.rotation ?? 0
    }));
  }
  const l = [
    i.x + e,
    i.x + i.width / 2 + e,
    i.x + i.width + e
  ], u = [
    i.y + t,
    i.y + i.height / 2 + t,
    i.y + i.height + t
  ], f = [0, S.document.canvas.width / 2, S.document.canvas.width], p = [0, S.document.canvas.height / 2, S.document.canvas.height], d = [];
  for (const { layer: v, parent: P } of a) {
    if (o.includes(v.id)) continue;
    const L = vr(a, P);
    if (!L) continue;
    const $ = fs({
      x: v.transform.x + L.x,
      y: v.transform.y + L.y,
      width: v.transform.width,
      height: v.transform.height,
      rotation: v.transform.rotation ?? 0
    });
    d.push({
      left: $.x,
      right: $.x + $.width,
      top: $.y,
      bottom: $.y + $.height
    }), f.push($.x, $.x + $.width / 2, $.x + $.width), p.push($.y, $.y + $.height / 2, $.y + $.height);
  }
  const m = (v, P) => {
    let L = null;
    for (const $ of v) for (const z of P) {
      const _ = z - $;
      Math.abs(_) <= s && (!L || Math.abs(_) < Math.abs(L.delta)) && (L = { delta: _, target: z });
    }
    return L;
  }, g = m(l, f), b = m(u, p);
  g && (e += g.delta, go("vertical", g.target)), b && (t += b.delta, go("horizontal", b.target));
  const x = i.x + e, w = x + i.width, k = d.filter((v) => v.right <= x + s).sort((v, P) => P.right - v.right)[0], C = d.filter((v) => v.left >= w - s).sort((v, P) => v.left - P.left)[0];
  if (k && C) {
    const P = k.right + (C.left - k.right - i.width) / 2 - x;
    Math.abs(P) <= s && (e += P, go("vertical", k.right), go("vertical", C.left));
  }
  const j = i.y + t, N = j + i.height, T = d.filter((v) => v.bottom <= j + s).sort((v, P) => P.bottom - v.bottom)[0], A = d.filter((v) => v.top >= N - s).sort((v, P) => v.top - P.top)[0];
  if (T && A) {
    const P = T.bottom + (A.top - T.bottom - i.height) / 2 - j;
    Math.abs(P) <= s && (t += P, go("horizontal", T.bottom), go("horizontal", A.top));
  }
  return { dx: e, dy: t };
}
function go(e, t) {
  if (!S.document) return;
  const n = document.createElement("div");
  n.className = `smart-guide ${e}`, e === "vertical" ? n.style.left = `${t / S.document.canvas.width * 100}%` : n.style.top = `${t / S.document.canvas.height * 100}%`, R.overlay.append(n);
}
function zr() {
  if (!S.document) return [];
  const e = Ve($e(S.document));
  return e.flatMap(({ layer: t, parent: n }) => {
    if (!S.selection.includes(t.id)) return [];
    const o = vr(e, n);
    return o ? [{
      layer: t,
      x: t.transform.x + o.x,
      y: t.transform.y + o.y,
      width: t.transform.width,
      height: t.transform.height
    }] : [];
  });
}
function RS(e = zr()) {
  if (e.length === 0) return null;
  if (e.length === 1) {
    const t = e[0];
    return { x: t.x, y: t.y, width: t.width, height: t.height };
  }
  return wc(e.map((t) => ({
    x: t.x,
    y: t.y,
    width: t.width,
    height: t.height,
    rotation: t.layer.transform.rotation ?? 0
  })));
}
function oh(e = zr()) {
  return e.length === 0 ? null : wc(e.map((t) => ({
    x: t.x,
    y: t.y,
    width: t.width,
    height: t.height,
    rotation: t.layer.transform.rotation ?? 0
  })));
}
function rh(e) {
  const t = e.getBoundingClientRect();
  return { left: t.left, top: t.top, width: t.width, height: t.height };
}
function ys() {
  const e = R.stageViewport.getBoundingClientRect();
  return {
    left: e.left + R.stageViewport.clientLeft,
    top: e.top + R.stageViewport.clientTop,
    width: R.stageViewport.clientWidth,
    height: R.stageViewport.clientHeight
  };
}
function NS() {
  const e = ys();
  return { x: e.left + e.width / 2, y: e.top + e.height / 2 };
}
function sh(e, t) {
  return { x: Math.min(hu, e / 2), y: Math.min(hu, t / 2) };
}
function ah() {
  if (!S.document) return;
  R.stageViewport.classList.add("has-canvas"), R.stage.classList.add("has-canvas");
  const e = Tc(), t = kp(S.document.canvas, S.zoom ?? Or(e)), n = R.stageViewport.clientWidth, o = R.stageViewport.clientHeight, r = sh(n, o), s = (i, l, u) => Math.max(0, Math.floor((i - l - u) / 4) * 4), a = {
    left: s(n, r.x, e.left),
    right: s(n, r.x, e.right),
    top: s(o, r.y, e.top),
    bottom: s(o, r.y, e.bottom)
  };
  Vp = t.scale, gr = { x: e.left + a.left, y: e.top + a.top }, R.canvas.style.width = `${t.width}px`, R.canvas.style.height = `${t.height}px`, R.canvas.style.margin = `${a.top}px ${a.right}px ${a.bottom}px ${a.left}px`, R.canvas.style.setProperty("--canvas-scale", String(t.scale)), R.stage.style.width = `${e.left + a.left + t.width + a.right + e.right}px`, R.stage.style.height = `${e.top + a.top + t.height + a.bottom + e.bottom}px`;
}
function TS() {
  R.stageViewport.classList.remove("has-canvas"), R.stage.classList.remove("has-canvas"), R.stage.style.width = "", R.stage.style.height = "", R.canvas.style.margin = "";
}
function PS() {
  if (!S.document) return { x: 0, y: 0 };
  const e = Tc(), t = kp(S.document.canvas, S.zoom ?? Or(e));
  return {
    x: e.left + (R.stageViewport.clientWidth - e.left - e.right - t.width) / 2,
    y: e.top + (R.stageViewport.clientHeight - e.top - e.bottom - t.height) / 2
  };
}
function ih(e) {
  const t = window.devicePixelRatio || 1, n = (o) => Math.round(o * t) / t;
  R.stageViewport.scrollLeft = n(gr.x - e.x), R.stageViewport.scrollTop = n(gr.y - e.y), wo = { left: R.stageViewport.scrollLeft, top: R.stageViewport.scrollTop };
}
function Dc() {
  if (!S.document || !wo) return !1;
  const e = R.stageViewport.scrollLeft, t = R.stageViewport.scrollTop;
  return Math.abs(e - wo.left) < 0.75 && Math.abs(t - wo.top) < 0.75 ? !1 : (wo = { left: e, top: t }, S.pan = { x: gr.x - e, y: gr.y - t }, !0);
}
function Lc(e) {
  const t = e === null ? y("canvas.zoomFit") : `${je(Math.round(e * 100))}%`;
  R.zoomValue.textContent !== t && (R.zoomValue.textContent = t);
}
function br() {
  S.document && (Qn(), Dc(), ah(), ih(S.pan ?? PS()), Lc(S.zoom), R.zoomValue.title = S.zoom === null ? y("canvas.zoomFitPercent", { percent: je(Math.round(Or() * 100)) }) : y("canvas.zoomResetFit"));
}
function ch() {
  !S.document || R.canvas.hidden || (S.zoom === null && (S.pan = null), br(), An());
}
function lh() {
  cn !== 0 && window.cancelAnimationFrame(cn), cn = 0, Ht = null, R.canvas.style.transform = "", R.canvas.classList.remove("camera-moving"), window.clearTimeout(ko), ko = 0, sa.clearWaiting(), Fn.clearWaiting(), hi = null, wo = null, Bt();
}
function An() {
  window.clearTimeout(ko), ko = window.setTimeout(() => {
    ko = 0, Qn(), fS(), Bt();
  }, cS), Bt();
}
function ca() {
  if (!S.document || R.canvas.hidden) return null;
  const e = Ht;
  if (e) {
    if (e.stale) {
      const o = R.canvas.getBoundingClientRect();
      e.left = o.left - e.painted.x, e.top = o.top - e.painted.y, e.view = ys(), e.stale = !1;
    }
    return e;
  }
  const t = rh(R.canvas);
  if (t.width <= 0 || t.height <= 0) return null;
  const n = aa();
  return Ht = {
    left: t.left,
    top: t.top,
    width: t.width,
    height: t.height,
    view: ys(),
    from: n,
    zoom: n,
    x: 0,
    y: 0,
    painted: { x: 0, y: 0 },
    zoomed: !1,
    stale: !1
  }, R.canvas.classList.add("camera-moving"), Ht;
}
function uh(e) {
  const t = e.zoom / e.from, n = sh(e.view.width, e.view.height), o = Rx(
    { left: e.left + e.x, top: e.top + e.y },
    { width: e.width * t, height: e.height * t },
    e.view,
    Math.min(n.x, n.y)
  );
  e.x = o.left - e.left, e.y = o.top - e.top;
}
function dh() {
  cn === 0 && (cn = window.requestAnimationFrame(() => {
    cn = 0, AS();
  }));
}
function AS() {
  const e = Ht;
  e && (R.canvas.style.transform = `translate3d(${e.x}px, ${e.y}px, 0) scale(${e.zoom / e.from})`, e.painted = { x: e.x, y: e.y }, e.zoomed && Lc(e.zoom));
}
function MS(e, t, n) {
  const o = ca();
  o && (fh(o, o.zoom * e, t, n), dh(), An());
}
function fh(e, t, n, o) {
  const r = ni(t), s = r / e.zoom;
  s !== 1 && (e.x = n - e.left - (n - e.left - e.x) * s, e.y = o - e.top - (o - e.top - e.y) * s, e.zoom = r, e.zoomed = !0), uh(e);
}
function IS(e, t) {
  const n = ca();
  if (!n) {
    R.stageViewport.scrollLeft -= e, R.stageViewport.scrollTop -= t;
    return;
  }
  n.x += e, n.y += t, uh(n), dh(), An();
}
function Qn() {
  const e = Ht;
  e && (e.stale && ca(), Ht = null, cn !== 0 && window.cancelAnimationFrame(cn), cn = 0, R.canvas.style.transform = "", R.canvas.classList.remove("camera-moving"), S.document && (e.zoomed && (S.zoom = e.zoom), S.pan = {
    x: e.left + e.x - e.view.left,
    y: e.top + e.y - e.view.top
  }, ah(), ih(S.pan), Lc(S.zoom), R.zoomValue.title = S.zoom === null ? y("canvas.zoomFitPercent", { percent: je(Math.round(Or() * 100)) }) : y("canvas.zoomResetFit"), Bt()));
}
function la(e, t = NS()) {
  if (!S.document) return;
  if (Qn(), e === null) {
    S.zoom = null, S.pan = null, br(), An();
    return;
  }
  const n = ca();
  n ? (fh(n, e, t.x, t.y), n.zoomed = !0, n.zoom = ni(n.zoom), Qn()) : (S.zoom = ni(e), br()), An();
}
function Mo(e) {
  if (!S.document || !st(e)) return;
  R.overlay.querySelector(".inline-text-editor")?.remove();
  const t = Ve($e(S.document)), n = t.find(({ layer: i }) => i.id === e.id), o = vr(t, n?.parent ?? null);
  if (!o) return;
  const r = document.createElement("textarea");
  r.className = "inline-text-editor", r.value = e.text, r.setAttribute("aria-label", y("canvas.editText")), r.dataset.i18nAttr = "aria-label:canvas.editText", r.style.left = `${(e.transform.x + o.x) / S.document.canvas.width * 100}%`, r.style.top = `${(e.transform.y + o.y) / S.document.canvas.height * 100}%`, r.style.width = `${e.transform.width / S.document.canvas.width * 100}%`, r.style.height = `${e.transform.height / S.document.canvas.height * 100}%`, r.style.transformOrigin = "center", r.style.transform = `rotate(${e.transform.rotation ?? 0}deg)`, r.style.fontFamily = e.fontFamily, r.style.fontSize = `max(12px, calc(${e.fontSize}px * var(--canvas-scale, 1)))`, r.style.lineHeight = String(e.lineHeight ?? 1.2), r.style.textAlign = e.align ?? "left", r.style.color = K0(e.color) ?? "#000000", R.overlay.append(r), S.editingText = { id: e.id, original: e.text }, r.focus(), r.select();
  let s = !1;
  const a = (i) => {
    if (s) return;
    s = !0;
    const l = r.value;
    r.remove(), S.editingText = null, i && l !== e.text ? se("edit text", { op: "update", id: e.id, text: l }) : pt();
  };
  r.addEventListener("keydown", (i) => {
    i.key === "Escape" ? (i.preventDefault(), a(!1)) : i.key === "Enter" && (i.ctrlKey || i.metaKey) && (i.preventDefault(), a(!0));
  }), r.addEventListener("blur", () => a(!0));
}
function Oc(e) {
  Ci(() => DS(e));
}
function DS(e) {
  for (const r of Oa) r();
  Oa = [];
  const t = zr(), n = RS(t);
  if (!n || e.length === 0) return;
  const o = [
    ["X", n.x, "x"],
    ["Y", n.y, "y"],
    ["W", n.width, "width"],
    ["H", n.height, "height"],
    ["°", e.length === 1 ? e[0]?.transform.rotation ?? 0 : 0, "rotation"]
  ];
  for (const [r, s, a] of o) {
    const i = ut(R.positionFields, {
      id: `position-${a}`,
      label: r,
      type: "number",
      value: String(Math.round(s * 10) / 10),
      className: "position-field-input",
      disabled: e.some((l) => !st(l)) || a === "rotation" && e.length > 1,
      onCommit: async (l) => {
        const u = Number(l);
        if (Number.isFinite(u))
          if (a === "x" || a === "y") {
            const f = a === "x" ? u - n.x : 0, p = a === "y" ? u - n.y : 0;
            St("position selection", e.map((d) => ({ op: "move", id: d.id, dx: f, dy: p })));
          } else if (a === "rotation" && e[0])
            se("rotate layer", { op: "rotate", id: e[0].id, degrees: u });
          else {
            if (a === "width" && e.length === 1 && e[0]?.type === "text" && S.project)
              try {
                const d = await bp(S.project, e[0].id, u);
                St("resize text box", [{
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
            }, p = [];
            for (const d of t) {
              const m = t.length === 1 ? {
                x: d.x,
                y: d.y,
                width: a === "width" ? f.width : d.width,
                height: a === "height" ? f.height : d.height
              } : Cp(d, n, f), g = m.x - d.x, b = m.y - d.y;
              (g || b) && p.push({ op: "move", id: d.layer.id, dx: g, dy: b }), p.push({
                op: "resize",
                id: d.layer.id,
                width: m.width,
                height: m.height
              });
            }
            St("resize selection", p);
          }
      }
    });
    Oa.push(i);
  }
}
let Oa = [];
function eo(e) {
  const t = e ?? !ki();
  if (Wh(t), !t) return;
  Oc(Ft());
  const o = R.inspector.querySelector(".position-button")?.getBoundingClientRect(), r = R.inspector.getBoundingClientRect().left + 8, s = R.structure.getBoundingClientRect().left, a = (o?.right ?? r + 320) - 320;
  R.positionPopover.style.left = `${Math.max(r, Math.min(s - 332, a))}px`, R.positionPopover.style.top = `${Math.min(window.innerHeight - 520, (o?.bottom ?? 100) + 8)}px`, R.positionPopover.querySelector("[data-canvas-anchor]")?.focus();
}
const ph = "assemblash-layer-clipboard-v1";
function bs() {
  if (!S.project || !S.document || S.selection.length === 0) return !1;
  const e = Ve($e(S.document)), t = new Set(S.selection), n = e.filter(({ layer: o, parent: r }) => t.has(o.id) && (!r || !t.has(r))).map(({ layer: o }) => structuredClone(o));
  return sessionStorage.setItem(ph, JSON.stringify({ project: S.project, layers: n })), ve(Et("editor.copiedLayers", n.length)), n.length > 0;
}
function hh() {
  if (!S.project) return null;
  try {
    const e = JSON.parse(sessionStorage.getItem(ph) ?? "null");
    return e?.project === S.project && Array.isArray(e.layers) ? e.layers : null;
  } catch {
    return null;
  }
}
function mh() {
  const e = hh();
  if (!e || !S.project) {
    ve(y("editor.nothingToPaste"), "error");
    return;
  }
  St("paste layers", [{
    op: "insertLayerTree",
    sourceProject: S.project,
    layers: e,
    position: { at: "root" },
    offsetX: 20,
    offsetY: 20
  }]);
}
function wr(e = "delete selection") {
  const t = Ft();
  t.length === 0 || t.some((n) => !st(n)) || St(e, t.map((n) => ({ op: "delete", id: n.id })));
}
function Kr(e) {
  if (!S.document || S.selection.length !== 1) return;
  const t = S.selection[0], n = Ve($e(S.document)), o = n.find(({ layer: u }) => u.id === t);
  if (!o || !st(o.layer)) return;
  const r = o.parent ? n.find(({ layer: u }) => u.id === o.parent)?.layer : null, s = r?.type === "group" ? r.children ?? [] : $e(S.document), a = s.findIndex((u) => u.id === t);
  let i = a;
  if (e === "front" && (i = s.length - 1), e === "forward" && (i = Math.min(s.length - 1, a + 1)), e === "backward" && (i = Math.max(0, a - 1)), e === "back" && (i = 0), i === a) return;
  const l = o.parent ? { at: "in", parent: o.parent, index: i } : { at: "root", index: i };
  se(`send ${e}`, { op: "reorder", id: t, to: l });
}
function xr(e, t) {
  const n = Ft(), o = n.length > 0 && n.every(st), r = n.length === 1 ? n[0] : null, s = [], a = (l, u, f, p = !1) => {
    s.push({ kind: "item", key: l, icon: u, disabled: p, run: f });
  }, i = () => {
    s.push({ kind: "separator" });
  };
  r?.type === "text" && (a("context.editText", "ph-pencil-simple", () => Mo(r), !o), i()), a("context.cut", "ph-scissors", () => {
    bs() && wr("cut layers");
  }, !o), a("context.copy", "ph-copy", () => {
    bs();
  }, n.length === 0), a("context.paste", "ph-clipboard-text", mh, !hh()), a("context.duplicate", "ph-copy-simple", () => {
    St("duplicate", n.map((l) => ({ op: "duplicate", id: l.id })));
  }, !o), a("context.delete", "ph-trash", wr, !o), i(), a("context.bringFront", "ph-arrow-line-up", () => Kr("front"), !r || !o), a("context.bringForward", "ph-arrow-up", () => Kr("forward"), !r || !o), a("context.sendBackward", "ph-arrow-down", () => Kr("backward"), !r || !o), a("context.sendBack", "ph-arrow-line-down", () => Kr("back"), !r || !o), i(), a("context.group", "ph-stack", () => {
    se("group", { op: "group", ids: n.map((l) => l.id) });
  }, n.length < 2 || !o), a("context.ungroup", "ph-stack-minus", () => {
    r && se("ungroup", { op: "ungroup", id: r.id });
  }, r?.type !== "group" || !o), a(r?.locked ? "context.unlock" : "context.lock", r?.locked ? "ph-lock-open" : "ph-lock", () => {
    r && se(r.locked ? "unlock layer" : "lock layer", { op: "setLocked", id: r.id, locked: !r.locked });
  }, !r || Ao(r, !0) !== null), a(r?.visible === !1 ? "context.show" : "context.hide", r?.visible === !1 ? "ph-eye" : "ph-eye-slash", () => {
    r && se(r.visible === !1 ? "show layer" : "hide layer", { op: "setVisible", id: r.id, visible: r.visible === !1 });
  }, !r || !o), a("context.rename", "ph-pencil-simple", () => {
    if (!r) return;
    qo("layers");
    const l = R.layers.querySelector(`[data-id="${CSS.escape(r.id)}"]`);
    l && (l.focus(), l.dispatchEvent(new KeyboardEvent("keydown", { key: "F2", bubbles: !0 })));
  }, !r || !o), i(), a("context.alignLeft", "ph-align-left-simple", () => vo("left"), !o), a("context.alignHorizontalCenters", "ph-align-center-horizontal", () => vo("centerHorizontal"), !o), a("context.alignRight", "ph-align-right-simple", () => vo("right"), !o), a("context.alignTop", "ph-align-top-simple", () => vo("top"), !o), a("context.alignVerticalMiddles", "ph-align-center-vertical", () => vo("centerVertical"), !o), a("context.alignBottom", "ph-align-bottom-simple", () => vo("bottom"), !o), a("context.distributeHorizontally", "ph-columns", () => {
    se("distribute horizontally", { op: "distribute", ids: n.map((l) => l.id), axis: "horizontal" });
  }, !o || n.length < 3), a("context.distributeVertically", "ph-rows", () => {
    se("distribute vertically", { op: "distribute", ids: n.map((l) => l.id), axis: "vertical" });
  }, !o || n.length < 3), an.open(s, e, t);
}
function vo(e) {
  if (!S.document) return;
  const t = Ft(), n = t.map((a) => a.id);
  if (t.length !== 1) {
    se("align selection", { op: "align", ids: n, edge: e });
    return;
  }
  const o = oh(zr());
  if (!o) return;
  let r = 0, s = 0;
  e === "left" && (r = -o.x), e === "centerHorizontal" && (r = S.document.canvas.width / 2 - (o.x + o.width / 2)), e === "right" && (r = S.document.canvas.width - (o.x + o.width)), e === "top" && (s = -o.y), e === "centerVertical" && (s = S.document.canvas.height / 2 - (o.y + o.height / 2)), e === "bottom" && (s = S.document.canvas.height - (o.y + o.height)), (r !== 0 || s !== 0) && se("align layer to canvas", { op: "move", id: t[0].id, dx: r, dy: s });
}
function gh(e) {
  Je(), Ae("open", () => Bc(e));
}
const $c = /* @__PURE__ */ new Map();
function zc(e) {
  return e.record.state.document?.name ?? $c.get(e.id) ?? e.id;
}
const LS = d0({
  activate: (e) => {
    ge.active?.id !== e && (Je(), Ae("switch tab", () => Bc(e)));
  },
  close: (e) => {
    Je(), Ae("close tab", () => $S(e));
  },
  move: (e, t) => {
    ge.move(e, t) && (Dt(), ln());
  }
}, G("project-tabs-root"));
function Dt() {
  LS.setTabs(ge.all.map((e) => ({
    id: e.id,
    name: zc(e),
    active: e === ge.active,
    changed: e.changed,
    group: e.group,
    thumbnail: e.group ? e.record.thumbnail : null
  })));
}
function _c(e) {
  e.record.thumbnail && URL.revokeObjectURL(e.record.thumbnail), e.record.thumbnail = null;
}
function Fc(e) {
  e.group && Ae("tab thumbnail", async () => {
    if (!(!e.group || !ge.all.includes(e)))
      try {
        const t = await Pn(hp(e.id));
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
async function OS(e) {
  const n = (await Pw(e)).pages.map((s) => s.project), o = o0(n, ge.all.map((s) => s.id));
  if (o.kind === "empty") {
    ve(y("pageSets.empty", { set: e }), "error");
    return;
  }
  if (o.kind === "tooMany") {
    ve(y("pageSets.tooMany", { set: e, count: o.count, max: o.max }), "error");
    return;
  }
  const r = [];
  try {
    for (const s of o.toOpen) r.push([s, await Vo(s)]);
  } catch (s) {
    for (const [a] of r) await mp(a).catch(() => !1);
    throw s;
  }
  ua();
  for (const [s, a] of r) {
    const { entry: i } = ge.open(s, () => jc(s));
    i.record.state.document = a;
  }
  ge.arrange(o.order), ge.setGroup(e, o.pages), Dt(), ln(), await Io(ge.find(o.pages[0]));
  for (const s of o.pages) {
    const a = ge.find(s);
    a && Fc(a);
  }
  ve(y("pageSets.opened", { set: e, count: o.pages.length }));
}
function ln() {
  bw(ge.serialize()).catch((e) => {
    console.error("could not save the open tabs", e);
  });
}
function ua() {
  const e = ge.active;
  if (!e) return;
  const t = e.record;
  Je(), Qn(), Dc(), lh(), t.layerQuery = mr, t.historySnapshot = Ir, t.activeDock = Dr, t.addSection = R.addPanel.classList.contains("collapsed") ? null : Hc, t.templateDraft = _t.draft(), S.drag = null, an.close(), eo(!1), Tt(), vh(), fi++, pi++, mi++, yn.clear(), e.group && Fc(e);
}
function vh() {
  const e = R.canvasImage.src;
  R.canvasImage.removeAttribute("src"), delete R.canvasImage.dataset.previewName, e.startsWith("blob:") && URL.revokeObjectURL(e), Nc = null, Wn = null, Pc();
}
function Eo(e) {
  ge.activate(e?.id ?? null);
  const t = e?.record;
  if (S = t?.state ?? Cc(null), mr = t?.layerQuery ?? "", Ir = t?.historySnapshot ?? null, Dr = t?.activeDock ?? "layers", oa.setCurrentProject(e?.id ?? null), t && t.addSection !== void 0) {
    if (t.addSection === null) Wo();
    else if (t.addSection !== Hc || R.addPanel.classList.contains("collapsed")) {
      const n = yi.find(([o]) => o === t.addSection);
      n && Uo(n[0], n[2]);
    }
  }
  Dt();
}
async function Bc(e) {
  const t = ge.active;
  if (t && t.id === e) {
    S.selection = [], Tt(), await vi();
    return;
  }
  if (ua(), e === null) {
    Eo(null), or(), ln();
    return;
  }
  const n = ge.find(e);
  if (n) {
    await Io(n), ln();
    return;
  }
  const { entry: o } = ge.open(e, () => jc(e));
  try {
    Eo(o), await vi();
  } catch (r) {
    throw ge.close(o.id), Eo(null), t && ge.has(t.id) ? await Io(t).catch(() => or()) : or(), r;
  }
  Dt(), ln();
}
async function Io(e) {
  Eo(e);
  const t = e.record;
  if (!S.document) {
    await vi(t.templateDraft);
    return;
  }
  try {
    await He();
  } catch (n) {
    throw oo(S.document), n;
  }
  await _t.projectChanged(t.templateDraft), Vc(), Dt(), ve(y("projects.opened", { name: zc(e) }));
}
async function $S(e) {
  const t = ge.find(e);
  if (!t) return;
  const n = zc(t), o = ge.active === t;
  o && ua();
  const { next: r } = ge.close(e);
  _c(t), Dt(), ln(), o && await uS(), await mp(e), o && (r ? await Io(r) : (Eo(null), or())), ve(y("tabs.closed", { name: n }));
}
async function zS(e) {
  const t = ge.find(e);
  if (!t) return;
  const n = ge.active === t;
  n && ua();
  const { next: o } = ge.close(e);
  _c(t), n && (o ? await Io(o) : (Eo(null), or())), Dt(), ln();
}
async function _S(e) {
  let t;
  try {
    t = t0(await yw());
  } catch (o) {
    console.error("could not read the open tabs", o);
    return;
  }
  for (const o of t.projects)
    if (!(!e.has(o) || ge.has(o)))
      try {
        const r = await Vo(o), { entry: s } = ge.open(o, () => jc(o));
        s.record.state.document = r;
      } catch (r) {
        console.error(`could not restore the tab of ${o}`, r);
      }
  if (ge.size === 0) return;
  const n = ge.find(t.active) ?? ge.all[0];
  try {
    await Io(n);
  } catch (o) {
    Qt("open", o);
  }
  Dt(), ln();
}
function Vc() {
  R.renameProject.disabled = !S.project, R.duplicateProject.disabled = !S.project, R.deleteProject.disabled = !S.project, R.reload.disabled = !S.project;
}
async function vi(e = null) {
  try {
    await He();
  } catch (t) {
    const n = t instanceof Be ? t.details : null, o = n && typeof n.pid == "number" ? n.pid : null;
    if (!(t instanceof Be) || t.code !== "projectLocked" || o === null || !S.project)
      throw t;
    const r = $c.get(S.project) ?? S.project;
    if (!window.confirm(y("projects.recoverLockConfirm", { pid: o, tab: r }))) throw t;
    await vw(S.project, o), await He(), ve(y("projects.recovered"));
  }
  if (await _t.projectChanged(e), Vc(), Dt(), ve(y("projects.opened", { name: S.document?.name ?? S.project ?? "" })), S.project)
    try {
      const t = await fw(S.project);
      if (t.reclaimedLock) {
        const { pid: n, host: o } = t.reclaimedLock;
        ve(
          y("projects.reclaimedLock", { pid: n, host: o })
        );
      }
    } catch (t) {
      console.error("could not check for an automatically reclaimed lock", t);
    }
}
R.reload.addEventListener("click", () => {
  Ae("reload", async () => {
    await He(), ve(y("projects.refreshed"));
  });
});
R.newProject.addEventListener("click", () => nS.open());
R.emptyCreate.addEventListener("click", () => R.newProject.click());
R.agents.addEventListener("click", () => {
  zp.open();
});
const yi = [
  ["add-text-section", "toolbar.textButton", R.addText],
  ["add-shape-section", "toolbar.elementsButton", R.addShape],
  ["add-upload-section", "toolbar.uploadsButton", R.addImage],
  ["add-template-section", "toolbar.templatesButton", R.templatesToggle],
  ["add-fonts-section", "toolbar.fontsButton", R.selectTool]
];
function yh(e) {
  for (const t of [R.selectTool, R.addText, R.addShape, R.addImage, R.templatesToggle]) {
    const n = t === e;
    t.classList.toggle("active", n), t.setAttribute("aria-pressed", String(n));
  }
}
let Hc = null;
function Uo(e = "add-text-section", t = R.addText) {
  Hc = e, e !== "add-fonts-section" && Po.releaseSamples(), R.addPanel.classList.remove("collapsed"), R.structure.classList.remove("mobile-open"), R.dockToggle.setAttribute("aria-expanded", "false"), _t.setOpen(!1);
  const n = yi.find(([r]) => r === e)?.[1] ?? "toolbar.textButton";
  R.addPanelTitle.dataset.i18n = n, R.addPanelTitle.textContent = y(n);
  for (const [r] of yi) {
    const s = document.getElementById(r);
    s && (s.hidden = r !== e);
  }
  const o = e === "add-template-section";
  _t.setOpen(o && _t.isVisible()), R.openTemplates.hidden = o && _t.isVisible(), R.addPanel.scrollTop = 0, yh(t);
}
function Wo() {
  Po.releaseSamples(), R.addPanel.classList.add("collapsed"), yh(R.selectTool);
}
R.addPanelClose.addEventListener("click", Wo);
R.addText.addEventListener("click", () => Uo("add-text-section", R.addText));
R.addShape.addEventListener("click", () => Uo("add-shape-section", R.addShape));
R.addImage.addEventListener("click", () => Uo("add-upload-section", R.addImage));
R.templatesToggle.addEventListener("click", () => Uo("add-template-section", R.templatesToggle));
async function Uc(e = !1) {
  Uo("add-fonts-section", R.selectTool), await Po.reload(), e && Po.focusInstall();
}
async function FS(e) {
  const n = (await Kw())[0];
  if (!n) {
    ve(y("fonts.noneInstalled"), "error"), await Uc(!0);
    return;
  }
  if (!S.project || !S.document) return;
  const o = {
    plain: { text: "Add text", fontSize: 24, width: 460, height: 80 },
    heading: { text: "Add a heading", fontSize: 64, width: 600, height: 100 },
    subheading: { text: "Add a subheading", fontSize: 36, width: 520, height: 64 },
    body: { text: "Add body text", fontSize: 22, width: 460, height: 120 }
  }[e], r = {
    x: Math.round((S.document.canvas.width - o.width) / 2),
    y: Math.round((S.document.canvas.height - o.height) / 2),
    width: o.width,
    height: o.height
  }, a = (await no(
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
    Pe(S.document)
  )).created?.[0];
  a && (S.selection = [a]);
  const i = { plain: "text.plain", heading: "text.heading", subheading: "text.subheading", body: "text.body" }[e];
  ve(y("editor.addedText", { preset: y(i) })), await He();
  const l = Rc();
  l?.type === "text" && Mo(l);
}
async function BS(e) {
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
  }, o = e === "line" ? { stroke: { color: Lp, width: Op } } : { fill: kc }, r = e === "rect" ? { kind: "rect", cornerRadius: 0 } : { kind: e }, a = (await no(
    S.project,
    {
      op: "create",
      position: { at: "root" },
      transform: n,
      type: "shape",
      shape: r,
      ...o
    },
    Pe(S.document)
  )).created?.[0];
  a && (S.selection = [a]);
  const i = { rect: "shapes.rectangle", ellipse: "shapes.ellipse", line: "shapes.line" }[e];
  ve(y("editor.addedShape", { kind: y(i) })), await He();
}
async function VS(e) {
  if (!S.project || !S.document) return;
  const t = 320, n = 240, o = {
    x: Math.round((S.document.canvas.width - t) / 2),
    y: Math.round((S.document.canvas.height - n) / 2),
    width: t,
    height: n
  }, s = (await no(
    S.project,
    {
      op: "create",
      position: { at: "root" },
      transform: o,
      type: "shape",
      shape: { kind: "path", d: e },
      fill: kc
    },
    Pe(S.document)
  )).created?.[0];
  s && (S.selection = [s]), ve(y("editor.addedPath")), await He();
}
R.addPanel.addEventListener("click", (e) => {
  const t = e.target, o = t.closest("[data-text-preset]")?.dataset.textPreset;
  o && Ae(`add ${o}`, () => FS(o));
  const r = t.closest("[data-shape]")?.dataset.shape;
  (r === "rect" || r === "ellipse" || r === "line") && Ae(`add ${r}`, () => BS(r)), r === "path" && Lr("editor.addPathTitle", "editor.pathDataLabel", "editor.addPathButton", (s) => {
    Ae("add path", () => VS(s));
  });
});
R.undo.addEventListener("click", () => {
  Ae("undo", async () => {
    if (!S.project) return;
    const e = await Ew(S.project);
    ve(y("status.undoDone", { version: e.version })), await He();
  });
});
R.redo.addEventListener("click", () => {
  Ae("redo", async () => {
    if (!S.project) return;
    const e = await Rw(S.project);
    ve(y("status.redoDone", { version: e.version })), await He();
  });
});
R.exportButton.addEventListener("click", () => tS.open());
Kh((e) => bi(
  e,
  e.type === "image/svg+xml" || e.name.toLowerCase().endsWith(".svg") ? "svg" : "image"
));
function bh(e, t) {
  return new Promise((n, o) => {
    hn.enqueue({
      label: e,
      coalesceKey: null,
      run: async () => {
        try {
          await t(), n();
        } catch (r) {
          const s = r instanceof Be ? r.code === "malformedRequest" ? r.message : ra(r) : String(r);
          o(new Error(s));
        }
      },
      onError: (r) => o(r instanceof Error ? r : new Error(String(r)))
    });
  });
}
G("open-generated").addEventListener("click", () => {
  if (!S.project) {
    ve(y("generated.needsProject"), "error");
    return;
  }
  $p.insert((e) => bh("insert generated layer", async () => {
    if (!S.project || !S.document) return;
    const t = await jw(S.project, e, Pe(S.document));
    S.selection = [t.layer], ve(y("generated.addedVersion", { version: t.version })), await He();
  }));
});
function bi(e, t, n) {
  e && Ae(t === "svg" ? "add vector" : "add image", async () => {
    if (!(!S.project || !S.document)) {
      R.uploadFeedback.textContent = y("uploads.uploading", { name: e.name });
      try {
        const o = await bc(S.project, e), r = o.asset.mediaType === "image/svg+xml" || t === "svg", { width: s, height: a } = fx(
          o.asset,
          S.document.canvas
        ), i = Math.round(n?.x ?? (S.document.canvas.width - s) / 2), l = Math.round(n?.y ?? (S.document.canvas.height - a) / 2), u = r ? {
          op: "create",
          position: { at: "root" },
          transform: { x: i, y: l, width: s, height: a },
          type: "svg",
          asset: o.asset.id
        } : {
          op: "create",
          position: { at: "root" },
          transform: { x: i, y: l, width: s, height: a },
          type: "image",
          asset: o.asset.id,
          fit: "contain"
        }, f = await no(
          S.project,
          u,
          o.version
        );
        f.created?.length && (S.selection = f.created), ve(y("uploads.addedVersion", { name: e.name, version: f.version })), R.uploadFeedback.textContent = y("uploads.added", { name: e.name }), await He();
      } catch (o) {
        throw R.uploadFeedback.textContent = y("uploads.failed", { name: e.name }), o;
      }
    }
  });
}
for (const e of ["dragenter", "dragover"])
  R.stageViewport.addEventListener(e, (t) => t.preventDefault());
R.stageViewport.addEventListener("drop", (e) => {
  e.preventDefault();
  const t = e.dataTransfer?.files[0];
  if (!t || !S.document) return;
  const n = R.canvas.getBoundingClientRect();
  if (e.clientX < n.left || e.clientX > n.right || e.clientY < n.top || e.clientY > n.bottom) {
    bi(t, t.type === "image/svg+xml" ? "svg" : "image");
    return;
  }
  const o = {
    x: (e.clientX - n.left) / n.width * S.document.canvas.width - 150,
    y: (e.clientY - n.top) / n.height * S.document.canvas.height - 100
  };
  bi(t, t.type === "image/svg+xml" ? "svg" : "image", o);
});
function qo(e) {
  Dr = e, At();
}
R.historyShortcut.addEventListener("click", () => qo("history"));
R.dockToggle.addEventListener("click", () => {
  const e = R.structure.classList.toggle("mobile-open");
  R.dockToggle.setAttribute("aria-expanded", String(e)), e && (Wo(), R.layersTab.focus());
});
R.selectTool.addEventListener("click", () => {
  S.document && (Wo(), _t.setOpen(!1), R.structure.classList.remove("mobile-open"), R.dockToggle.setAttribute("aria-expanded", "false"), R.canvas.focus());
});
R.positionClose.addEventListener("click", () => eo(!1));
R.positionPopover.addEventListener("click", (e) => {
  const t = e.target.closest(
    "[data-canvas-anchor], [data-layout]"
  ), n = t?.dataset.canvasAnchor;
  if (n && !t.disabled && S.selection.length > 0 && S.document) {
    const a = zr(), i = oh(a);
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
    const f = [], p = u.horizontal === "left" ? 0 : u.horizontal === "right" ? S.document.canvas.width - i.width : (S.document.canvas.width - i.width) / 2, d = u.vertical === "top" ? 0 : u.vertical === "bottom" ? S.document.canvas.height - i.height : (S.document.canvas.height - i.height) / 2;
    for (const m of Ft())
      f.push({ op: "move", id: m.id, dx: p - i.x, dy: d - i.y });
    eo(!1), CS(`place layer ${t.title.toLowerCase()}`, f);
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
  s && (eo(!1), se("arrange layers", s));
});
document.addEventListener("pointerdown", (e) => {
  const t = e.target;
  ki() && !R.positionPopover.contains(t) && !R.inspector.contains(t) && eo(!1), an.isOpen() && !R.contextMenu.contains(t) && an.close();
});
R.openTemplates.addEventListener("click", () => {
  if (!_t.isVisible()) {
    ve(y("editor.noSlotsHint")), Wo(), qo("properties"), window.matchMedia("(max-width: 1024px)").matches && (R.structure.classList.add("mobile-open"), R.dockToggle.setAttribute("aria-expanded", "true"));
    return;
  }
  _t.setOpen(!0), R.openTemplates.hidden = !0, R.templatesPanel.scrollIntoView({ block: "nearest" });
});
R.templatesClose.addEventListener("click", () => {
  _t.setOpen(!1), R.openTemplates.hidden = !1;
});
R.zoomOut.addEventListener("click", () => la(aa() / 1.2));
R.zoomIn.addEventListener("click", () => la(aa() * 1.2));
R.zoomValue.addEventListener("click", () => la(null));
R.zoom100.addEventListener("click", () => la(1));
R.stageViewport.addEventListener("wheel", (e) => {
  if (!(e.ctrlKey || e.metaKey) || (e.preventDefault(), S.drag || R.overlay.querySelector(".selection-marquee"))) return;
  const t = e.deltaMode === WheelEvent.DOM_DELTA_LINE ? e.deltaY * 16 : e.deltaMode === WheelEvent.DOM_DELTA_PAGE ? e.deltaY * R.stageViewport.clientHeight : e.deltaY, n = Math.exp(-t * Math.log(1.1) / 100);
  MS(n, e.clientX, e.clientY);
}, { passive: !1 });
R.stageViewport.addEventListener("scroll", () => {
  !S.document || R.canvas.hidden || !Dc() || (Ht && (Ht.stale = !0), An());
}, { passive: !0 });
function wh() {
  window.matchMedia("(max-width: 1024px)").matches ? (R.structure.classList.remove("mobile-open"), R.dockToggle.setAttribute("aria-expanded", "false"), Po.releaseSamples(), R.addPanel.classList.add("collapsed")) : (R.structure.classList.remove("mobile-open"), R.dockToggle.setAttribute("aria-expanded", "true"));
}
window.addEventListener("resize", () => {
  ch(), wh();
});
const HS = new ResizeObserver(ch);
HS.observe(R.stageViewport);
wh();
let _r = !1, er = null;
window.addEventListener("keyup", (e) => {
  nh(e) || e.code === "Space" && (_r = !1, R.stageViewport.classList.remove("pan-ready"));
});
window.addEventListener("blur", () => {
  _r = !1, R.stageViewport.classList.remove("pan-ready"), er?.();
});
R.stageViewport.addEventListener("pointerdown", (e) => {
  if (e.button !== 1 && !(_r && e.button === 0)) {
    Qn();
    return;
  }
  e.preventDefault(), e.stopPropagation(), er?.();
  let t = { x: e.clientX, y: e.clientY };
  R.stageViewport.classList.add("panning");
  const n = (s) => {
    s.pointerId === e.pointerId && (IS(s.clientX - t.x, s.clientY - t.y), t = { x: s.clientX, y: s.clientY });
  }, o = () => {
    window.removeEventListener("pointermove", n), window.removeEventListener("pointerup", r), window.removeEventListener("pointercancel", r), window.removeEventListener("blur", o), R.stageViewport.classList.remove("panning"), er === o && (er = null), Ht && (Qn(), An());
  }, r = (s) => {
    s.pointerId === e.pointerId && o();
  };
  er = o, window.addEventListener("pointermove", n), window.addEventListener("pointerup", r), window.addEventListener("pointercancel", r), window.addEventListener("blur", o, { once: !0 });
}, { capture: !0 });
R.overlay.addEventListener("pointerdown", (e) => {
  if (_r || e.target !== R.overlay || e.button !== 0 || !S.document) return;
  e.preventDefault();
  const t = R.canvas.getBoundingClientRect(), n = (l) => Math.min(t.right, Math.max(t.left, l)), o = (l) => Math.min(t.bottom, Math.max(t.top, l)), r = { x: n(e.clientX), y: o(e.clientY) }, s = document.createElement("div");
  s.className = "selection-marquee", R.overlay.append(s);
  const a = (l) => {
    const u = n(l.clientX), f = o(l.clientY), p = Math.min(r.x, u), d = Math.min(r.y, f), m = Math.max(r.x, u), g = Math.max(r.y, f);
    s.style.left = `${(p - t.left) / t.width * 100}%`, s.style.top = `${(d - t.top) / t.height * 100}%`, s.style.width = `${(m - p) / t.width * 100}%`, s.style.height = `${(g - d) / t.height * 100}%`;
  }, i = (l) => {
    window.removeEventListener("pointermove", a), window.removeEventListener("pointerup", i);
    const u = n(l.clientX), f = o(l.clientY), p = {
      left: Math.min(r.x, u),
      top: Math.min(r.y, f),
      right: Math.max(r.x, u),
      bottom: Math.max(r.y, f)
    }, d = [...R.overlay.querySelectorAll(".layer-hitbox")].filter((m) => {
      const g = m.getBoundingClientRect();
      return g.right >= p.left && g.left <= p.right && g.bottom >= p.top && g.top <= p.bottom;
    }).map((m) => m.dataset.id).filter((m) => !!m);
    S.selection = e.shiftKey ? [.../* @__PURE__ */ new Set([...S.selection, ...d])] : d, At(), dt(), pt();
  };
  window.addEventListener("pointermove", a), window.addEventListener("pointerup", i);
});
function US(e) {
  if (S.editingText || vt.isOpen() || an.isOpen()) return !1;
  const t = e instanceof Element ? e : null;
  return !t || t === document.body || t === document.documentElement ? !0 : R.stageViewport.contains(t) && !xh(t);
}
function xh(e) {
  const t = e;
  return t ? t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable : !1;
}
window.addEventListener("keydown", (e) => {
  if (nh(e)) return;
  if (e.key === "Escape" && Cn) {
    e.preventDefault(), Je();
    return;
  }
  if (xh(e.target) || e.target instanceof Element && e.target.closest("button[data-text-align]") && (e.key === "Enter" || e.code === "Space")) return;
  const t = e.ctrlKey || e.metaKey;
  if (e.code === "Space") {
    if (!US(e.target)) return;
    _r = !0, R.stageViewport.classList.add("pan-ready"), e.preventDefault();
    return;
  }
  if (t && e.key.toLowerCase() === "z") {
    e.preventDefault(), (e.shiftKey ? R.redo : R.undo).click();
    return;
  }
  const n = e.key.toLowerCase();
  if (t && n === "c") {
    e.preventDefault(), bs();
    return;
  }
  if (t && n === "x") {
    e.preventDefault(), Ft().every(st) && bs() && wr("cut layers");
    return;
  }
  if (t && n === "v") {
    e.preventDefault(), mh();
    return;
  }
  if (t && n === "d") {
    e.preventDefault();
    const l = Ft();
    l.length && l.every(st) && St("duplicate", l.map((u) => ({ op: "duplicate", id: u.id })));
    return;
  }
  if (t && n === "g") {
    e.preventDefault();
    const l = Ft();
    if (e.shiftKey) {
      const u = l.length === 1 && l[0]?.type === "group" ? l[0] : null;
      u && se("ungroup", { op: "ungroup", id: u.id });
    } else l.length > 1 && l.every(st) && se("group", { op: "group", ids: l.map((u) => u.id) });
    return;
  }
  if (e.key === "F10" && e.shiftKey) {
    e.preventDefault();
    const l = R.canvas.getBoundingClientRect();
    xr(l.left + l.width / 2, l.top + l.height / 2);
    return;
  }
  if (e.key === "Escape") {
    if (an.isOpen()) {
      an.close(), R.canvas.focus();
      return;
    }
    if (vt.isOpen()) {
      vt.close();
      return;
    }
    if (!R.addPanel.classList.contains("collapsed")) {
      e.preventDefault(), Wo();
      return;
    }
    S.selection = [], an.close(), eo(!1), At(), pt(), dt();
    return;
  }
  const o = Rc(), r = Ft();
  if ((e.key === "Enter" || e.key === "F2") && o?.type === "text" && st(o)) {
    e.preventDefault(), Mo(o);
    return;
  }
  if (r.length === 0 || r.some((l) => !st(l))) return;
  if (e.key === "Delete" || e.key === "Backspace") {
    e.preventDefault(), wr();
    return;
  }
  const s = e.shiftKey ? 10 : 1, i = {
    ArrowLeft: [-s, 0],
    ArrowRight: [s, 0],
    ArrowUp: [0, -s],
    ArrowDown: [0, s]
  }[e.key];
  i && (e.preventDefault(), St("nudge selection", r.map((l) => ({
    op: "move",
    id: l.id,
    dx: i[0],
    dy: i[1]
  }))));
});
function or() {
  Je(), Ei(null), R.canvas.hidden = !0, R.canvasControlsRoot.hidden = !0, R.canvasHints.hidden = !0, lh(), TS(), vh(), R.canvasEmpty.hidden = !1, Vc(), R.undo.disabled = !0, R.redo.disabled = !0, R.version.textContent = "–", At(), pt(), dt();
}
function Sh(e, t) {
  Lr("projects.renameTitle", "common.name", "projects.rename", (n) => {
    Ae("rename project", async () => {
      const o = await hw(e, n);
      ve(y("projects.renamed", { oldName: t ?? e, newName: n }));
      const r = ge.find(e);
      r && ge.rename(e, o.project) && (r.record.state.project = o.project, ln()), await Ko(), r && ge.active === r && (oa.setCurrentProject(o.project), await He()), Dt();
    });
  });
}
function WS(e, t) {
  Lr("projects.duplicateTitle", "common.name", "projects.duplicate", (n) => {
    Ae("copy project", async () => {
      const o = await mw(e, n);
      await Ko(o.id), ve(y("projects.duplicated", { name: t ?? e, newName: o.id }));
    });
  });
}
function Ch(e, t) {
  const n = t ?? e, o = y("projects.deleteConfirm", { name: n });
  window.confirm(o) && Ae("delete project", async () => {
    await gw(e), await zS(e), ve(y("projects.deleted", { name: n })), await Ko();
  });
}
R.renameProject.addEventListener("click", () => {
  const e = S.project;
  e && (vt.isOpen() && vt.close(), Sh(e, S.document?.name ?? null));
});
R.duplicateProject.addEventListener("click", () => {
  const e = S.project;
  e && (vt.isOpen() && vt.close(), WS(e, S.document?.name ?? null));
});
R.deleteProject.addEventListener("click", () => {
  const e = S.project;
  e && (vt.isOpen() && vt.close(), Ch(e, S.document?.name ?? null));
});
async function Ko(e) {
  e && (R.search.value = "");
  const t = R.search.value.trim(), { projects: n, unreadable: o } = await pp(t);
  jh(n, t, o);
  try {
    oa.setPageSets(await Tw());
  } catch (r) {
    console.error("could not read the page sets", r);
  }
  return e && await Bc(e), await Eh(), n;
}
function jh(e, t, n = []) {
  Wc = kh(e);
  for (const o of e) o.name && $c.set(o.id, o.name);
  oa.setProjects(e, t, S.project, n);
}
const qS = 1500;
let Wc = "";
function kh(e) {
  return e.map((t) => `${t.id}\0${t.name ?? ""}\0${t.layers}`).join(`
`);
}
let Cu = !0;
async function wi() {
  if (Cu)
    try {
      const { count: e } = await Dw();
      qc(e);
    } catch (e) {
      e instanceof Be && e.code.startsWith("http4") && (Cu = !1, qc(null));
    }
}
let on = null;
function KS(e) {
  return e instanceof HTMLInputElement || e instanceof HTMLTextAreaElement || e instanceof HTMLElement && e.isContentEditable;
}
document.addEventListener("input", (e) => {
  e.target !== R.search && KS(e.target) && (on = e.target);
}, !0);
document.addEventListener("change", (e) => {
  e.target === on && (on = null);
}, !0);
document.addEventListener("focusout", (e) => {
  e.target === on && (on = null);
}, !0);
function XS() {
  return on instanceof Node && !on.isConnected && (on = null), on !== null;
}
function ju() {
  return document.visibilityState === "visible" && !Ip && !S.drag && !S.editingText && !XS() && !document.body.classList.contains("stopped");
}
let $a = !1;
async function YS() {
  if (!($a || !ju())) {
    if (!ui()) {
      wi();
      return;
    }
    $a = !0;
    try {
      const e = R.search.value.trim(), { projects: t, unreadable: n } = await pp(e);
      if (!ju()) return;
      wi(), kh(t) !== Wc && document.activeElement !== document.getElementById("project-search") && (jh(t, e, n), S.project || Eh().catch(() => {
      })), GS(t);
      const o = S.project, r = t.find((a) => a.id === o), s = S.document;
      if (!o || !r || !s || r.documentId !== s.id || r.version === Pe(s)) return;
      Ae("follow", async () => {
        S.project !== o || S.drag || S.editingText || await He();
      });
    } catch {
    } finally {
      $a = !1;
    }
  }
}
function GS(e) {
  for (const t of ge.all) {
    if (t === ge.active) continue;
    const n = t.record.state.document, o = e.find((r) => r.id === t.id);
    !n || !o || o.documentId !== n.id || o.version === Pe(n) || Ae("follow tab", async () => {
      if (ge.active === t || !ge.all.includes(t)) return;
      const r = await Vo(t.id);
      if (ge.active === t || !ge.all.includes(t)) return;
      const s = t.record;
      s.state.document = r, s.state.selection = s.state.selection.filter(
        (a) => Ve($e(r)).some(({ layer: i }) => i.id === a)
      ), s.historySnapshot = null, ge.markChanged(t.id), Dt(), Fc(t);
    });
  }
}
window.setInterval(() => {
  YS();
}, qS);
let za = [], _a = 0;
async function Eh() {
  const e = ++_a;
  for (const o of za) URL.revokeObjectURL(o);
  za = [];
  const t = await dw(8);
  if (e !== _a) return;
  const n = await Promise.all(t.map(async (o) => {
    try {
      return { project: o, thumbnail: await Pn(hp(o.id)) };
    } catch {
      return { project: o, thumbnail: null };
    }
  }));
  if (e !== _a) {
    for (const { thumbnail: o } of n) o && URL.revokeObjectURL(o);
    return;
  }
  za = n.flatMap(({ thumbnail: o }) => o ? [o] : []), qh(
    R.recents,
    n,
    (o) => gh(o),
    (o, r) => Sh(o, r),
    (o, r) => Ch(o, r)
  );
}
R.shutdown.addEventListener("click", () => {
  window.confirm(y("projects.stopConfirm")) && Ae("stop", async () => {
    await Aw(), R.shutdown.disabled = !0, document.body.classList.add("stopped"), ve(y("app.stopped"));
  });
});
Ae("start", async () => {
  const e = await Mw();
  R.shutdown.hidden = !e.canShutdown, G("setting-version").textContent = e.version, G("setting-executable").textContent = e.executable ?? "—";
  try {
    await Po.reload();
  } catch {
  }
  const t = await Ko();
  await _S(new Set(t.map((n) => n.id))), wi(), Fp(), ve(y("status.ready", { version: e.version })), !Wc && !R.search.value.trim() && zp.offerOnFirstRun();
});
