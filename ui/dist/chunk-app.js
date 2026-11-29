import { r as p, F as Wp, H as jn, t as Xo, v as qt, R as mn, M as qp, J as Kp, f as ie, u as Q, w as si, y as dr, K as ai, j as c, B as ee, N as su, a as Me, c as _e, o as Ie, z as ls, d as rn, b as fr, O as au, n as Ct, x as Go, P as On, l as iu, E as Yp, Q as Xp, V as Gp, W as Jp, I as Zp, C as Qp, U as zn, X as Rn, g as it, h as Fe, Y as qr, Z as us, _ as jo, e as cu, $ as eh, A as qo, L as th, m as Ue, i as ze, T as te, S as me, k as ae, G as Ne, a0 as nh, a1 as ii } from "./chunk-mantine-root.js";
import { m as lu, i as uu, c as Jt, u as We, O as ci, a as du, g as ko, b as fu, S as ds, s as oh, d as rh, e as sh, p as li, f as ah, h as pu, j as ih, k as ch, l as hu, n as Nc, o as lh, q as ui, r as uh } from "./chunk-main.js";
import { a as et, u as It, C as fs, I as Pt, b as dh, d as fh, c as jt, r as Tc, T as Pc } from "./chunk-Title.js";
import { t as y, formatNumber as ke, formatCount as Et, getLocale as di, setLocale as ph } from "./i18n.js";
function Kr(e, t) {
  return (n) => {
    if (typeof n != "string" || n.trim().length === 0) throw new Error(t);
    return `${e}-${n}`;
  };
}
function Jo(e, t) {
  let n = e;
  for (; (n = n.parentElement) && !n.matches(t); ) ;
  return n;
}
function Ac(e, t, n) {
  for (let o = e - 1; o >= 0; o -= 1) if (!t[o].disabled) return o;
  if (n) {
    for (let o = t.length - 1; o > -1; o -= 1) if (!t[o].disabled) return o;
  }
  return e;
}
function Ic(e, t, n) {
  for (let o = e + 1; o < t.length; o += 1) if (!t[o].disabled) return o;
  if (n) {
    for (let o = 0; o < t.length; o += 1) if (!t[o].disabled) return o;
  }
  return e;
}
function hh(e, t, n) {
  return Jo(e, n) === Jo(t, n);
}
function mu({ parentSelector: e, siblingSelector: t, onKeyDown: n, loop: o = !0, activateOnFocus: r = !1, dir: s = "rtl", orientation: a }) {
  return (i) => {
    n?.(i);
    const l = Array.from(Jo(i.currentTarget, e)?.querySelectorAll(t) || []).filter((g) => hh(i.currentTarget, g, e)), u = l.findIndex((g) => i.currentTarget === g), f = Ic(u, l, o), h = Ac(u, l, o), d = s === "rtl" ? h : f, m = s === "rtl" ? f : h;
    switch (i.key) {
      case "ArrowRight":
        a === "horizontal" && (i.stopPropagation(), i.preventDefault(), l[d].focus(), r && l[d].click());
        break;
      case "ArrowLeft":
        a === "horizontal" && (i.stopPropagation(), i.preventDefault(), l[m].focus(), r && l[m].click());
        break;
      case "ArrowUp":
        a === "vertical" && (i.stopPropagation(), i.preventDefault(), l[h].focus(), r && l[h].click());
        break;
      case "ArrowDown":
        a === "vertical" && (i.stopPropagation(), i.preventDefault(), l[f].focus(), r && l[f].click());
        break;
      case "Home":
        i.stopPropagation(), i.preventDefault(), l[Ic(-1, l, !1)]?.focus();
        break;
      case "End":
        i.stopPropagation(), i.preventDefault(), l[Ac(l.length, l, !1)]?.focus();
    }
  };
}
const Yr = () => {
};
function mh(e, t = { active: !0 }) {
  return typeof e != "function" || !t.active ? t.onKeyDown || Yr : (n) => {
    n.key === "Escape" && (e(n), t.onTrigger?.());
  };
}
function no(e, t) {
  return (n) => {
    e?.(n), t?.(n);
  };
}
function xn(e, t, n) {
  return t === void 0 && n === void 0 ? e : t !== void 0 && n === void 0 ? Math.max(e, t) : Math.min(t === void 0 && n !== void 0 ? e : Math.max(e, t), n);
}
function gh(e, t) {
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
function uo(e) {
  const t = p.useRef(e);
  return p.useEffect(() => {
    t.current = e;
  }), p.useMemo(() => ((...n) => t.current?.(...n)), []);
}
function ps(e, t) {
  const { delay: n, flushOnUnmount: o, leading: r, maxWait: s } = typeof t == "number" ? {
    delay: t,
    flushOnUnmount: !1,
    leading: !1,
    maxWait: void 0
  } : t, a = uo(e), i = p.useRef(0), l = p.useRef(0), u = p.useRef(null), f = p.useMemo(() => {
    const h = Object.assign((...d) => {
      window.clearTimeout(i.current), u.current = d;
      const m = h._isFirstCall;
      h._isFirstCall = !1;
      function g() {
        window.clearTimeout(i.current), window.clearTimeout(l.current), i.current = 0, l.current = 0, h._isFirstCall = !0, h._hasPendingCallback = !1;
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
        }, S = () => {
          i.current !== 0 && (g(), a(...d));
        }, j = () => {
          g();
        };
        h.flush = S, h.cancel = j, i.current = window.setTimeout(k, n), b();
        return;
      }
      if (r && !m) {
        h._hasPendingCallback = !0;
        const k = () => {
          i.current !== 0 && (g(), a(...d));
        }, S = () => {
          g();
        };
        h.flush = k, h.cancel = S;
        const j = () => {
          g();
        };
        i.current = window.setTimeout(j, n), b();
        return;
      }
      h._hasPendingCallback = !0;
      const x = () => {
        i.current !== 0 && (g(), a(...d));
      }, w = () => {
        g();
      };
      h.flush = x, h.cancel = w, i.current = window.setTimeout(x, n), b();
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
    a,
    n,
    r,
    s
  ]);
  return p.useEffect(() => () => {
    o ? f.flush() : f.cancel();
  }, [f, o]), f;
}
const vh = ["mousedown", "touchstart"];
function gu(e, t, n, o = !0, r = !1) {
  const s = p.useRef(null), a = t || vh, i = p.useEffectEvent((u) => {
    const { target: f } = u ?? {};
    if (!document.body.contains(f) && f?.tagName !== "HTML") return;
    const h = u.composedPath();
    Array.isArray(n) ? n.every((d) => !!d && !h.includes(d)) && e(u) : s.current && !h.includes(s.current) && e(u);
  }), l = a.join(",");
  return p.useEffect(() => {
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
function yh(e, t) {
  return Wp("(prefers-color-scheme: dark)", e === "dark", t) ? "dark" : "light";
}
function vu({ opened: e, shouldReturnFocus: t = !0 }) {
  const n = p.useRef(null), o = () => {
    n.current && "focus" in n.current && typeof n.current.focus == "function" && n.current?.focus({ preventScroll: !0 });
  };
  return jn(() => {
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
const bh = /input|select|textarea|button|object/, yu = "a, input, select, textarea, button, object, [tabindex]";
function wh(e) {
  return e.style.display === "none";
}
function xh(e) {
  if (e.getAttribute("aria-hidden") || e.getAttribute("hidden") || e.getAttribute("type") === "hidden") return !1;
  let t = e;
  for (; t && !(t === document.body || t.nodeType === 11); ) {
    if (wh(t)) return !1;
    t = t.parentNode;
  }
  return !0;
}
function bu(e) {
  let t = e.getAttribute("tabindex");
  return t === null && (t = void 0), parseInt(t, 10);
}
function Ra(e) {
  const t = e.nodeName.toLowerCase(), n = !Number.isNaN(bu(e));
  return (bh.test(t) && !e.disabled || e instanceof HTMLAnchorElement && e.href || n) && xh(e);
}
function wu(e) {
  const t = bu(e);
  return (Number.isNaN(t) || t >= 0) && Ra(e);
}
function Sh(e) {
  return Array.from(e.querySelectorAll(yu)).filter(wu);
}
function Ch(e, t) {
  const n = Sh(e);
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
function jh(e = !0) {
  const t = p.useRef(null), n = (r) => {
    let s = r.querySelector("[data-autofocus]");
    if (!s) {
      const a = Array.from(r.querySelectorAll(yu));
      s = a.find(wu) || a.find(Ra) || null, !s && Ra(r) && (s = r);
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
      s.key === "Tab" && t.current && Ch(t.current, s);
    };
    return document.addEventListener("keydown", r), () => document.removeEventListener("keydown", r);
  }, [e]), o;
}
const kh = (e) => (e + 1) % 1e6;
function Eh() {
  const [, e] = p.useReducer(kh, 0);
  return e;
}
function Rh(e, t, n) {
  const o = p.useEffectEvent(t);
  p.useEffect(() => (window.addEventListener(e, o, n), () => window.removeEventListener(e, o, n)), [e]);
}
function xu(e) {
  return {
    x: xn(e.x, 0, 1),
    y: xn(e.y, 0, 1)
  };
}
function Su(e, t, n = "ltr") {
  const o = p.useRef(!1), r = p.useRef(!1), s = p.useRef(0), a = p.useRef(null), [i, l] = p.useState(!1);
  return p.useEffect(() => (o.current = !0, () => {
    a.current?.();
  }), []), {
    ref: p.useCallback((u) => {
      const f = ({ x: S, y: j }) => {
        cancelAnimationFrame(s.current), s.current = requestAnimationFrame(() => {
          if (o.current && u) {
            u.style.userSelect = "none";
            const R = u.getBoundingClientRect();
            if (R.width && R.height) {
              const N = xn((S - R.left) / R.width, 0, 1);
              e({
                x: n === "ltr" ? N : 1 - N,
                y: xn((j - R.top) / R.height, 0, 1)
              });
            }
          }
        });
      }, h = () => {
        document.addEventListener("mousemove", x), document.addEventListener("mouseup", g), document.addEventListener("touchmove", k, { passive: !1 }), document.addEventListener("touchend", g);
      }, d = () => {
        document.removeEventListener("mousemove", x), document.removeEventListener("mouseup", g), document.removeEventListener("touchmove", k), document.removeEventListener("touchend", g);
      }, m = () => {
        !r.current && o.current && (r.current = !0, typeof t?.onScrubStart == "function" && t.onScrubStart(), l(!0), h());
      }, g = () => {
        r.current && o.current && (r.current = !1, l(!1), d(), setTimeout(() => {
          typeof t?.onScrubEnd == "function" && t.onScrubEnd();
        }, 0));
      }, b = (S) => {
        m(), S.preventDefault(), x(S);
      }, x = (S) => f({
        x: S.clientX,
        y: S.clientY
      }), w = (S) => {
        S.cancelable && S.preventDefault(), m(), k(S);
      }, k = (S) => {
        S.cancelable && S.preventDefault(), f({
          x: S.changedTouches[0].clientX,
          y: S.changedTouches[0].clientY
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
function Nh(e, t) {
  if (!e || !t) return !1;
  if (e === t) return !0;
  if (e.length !== t.length) return !1;
  for (let n = 0; n < e.length; n += 1) if (!gh(e[n], t[n])) return !1;
  return !0;
}
function Th(e) {
  const t = p.useRef([]), n = p.useRef(0);
  return Nh(t.current, e) || (t.current = e, n.current += 1), [n.current];
}
function Mc(e, t) {
  p.useEffect(e, Th(t));
}
function Ph(e, t, n = { autoInvoke: !1 }) {
  const o = p.useRef(null), r = uo(e), s = p.useCallback((...i) => {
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
function Ah(e) {
  const t = p.useRef(void 0);
  return p.useEffect(() => {
    t.current = e;
  }, [e]), t.current;
}
function Ih() {
  const [e, t] = p.useState(!1);
  return Xo(() => {
    t(typeof window < "u" && !Mh() && "EyeDropper" in window);
  }, []), {
    supported: e,
    open: p.useCallback((n = {}) => e ? new window.EyeDropper().open(n) : Promise.resolve(void 0), [e])
  };
}
function Mh() {
  return navigator.userAgent.includes("OPR");
}
function Dh(e, t, n) {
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
function Oh() {
  const [e, t] = p.useState(!1);
  return p.useEffect(() => t(!0), []), e;
}
const Lh = ["mouse", "touch"], $h = 10;
function _h(e, t = {}) {
  const { threshold: n = 400, events: o = Lh, cancelOnMove: r = !1, onStart: s, onFinish: a, onCancel: i } = t, l = p.useRef(!1), u = p.useRef(!1), f = p.useRef(-1), h = p.useRef(null);
  p.useEffect(() => () => window.clearTimeout(f.current), []);
  const d = o.join(",");
  return p.useMemo(() => {
    if (typeof e != "function") return {};
    const m = r !== !1, g = r === !0 ? $h : r === !1 ? 0 : r, b = (S) => {
      !Oc(S) && !Na(S) || (s && s(S), h.current = Dc(S), u.current = !0, f.current = window.setTimeout(() => {
        e(S), l.current = !0;
      }, n));
    }, x = (S) => {
      !Oc(S) && !Na(S) || (l.current ? a && a(S) : u.current && i && i(S), l.current = !1, u.current = !1, h.current = null, f.current !== -1 && (window.clearTimeout(f.current), f.current = -1));
    }, w = (S) => {
      if (!m || !u.current || l.current) return;
      const j = Dc(S);
      if (!j || !h.current) return;
      const R = j.x - h.current.x, N = j.y - h.current.y;
      Math.sqrt(R * R + N * N) > g && x(S);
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
function Dc(e) {
  if (Na(e)) {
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
function Na(e) {
  return window.TouchEvent ? e.nativeEvent instanceof TouchEvent : "touches" in e.nativeEvent;
}
function Oc(e) {
  return e.nativeEvent instanceof MouseEvent;
}
function zh(e) {
  if (!e || typeof e == "string") return 0;
  const t = e / 36;
  return Math.round((4 + 15 * t ** 0.25 + t / 5) * 10);
}
function ea(e) {
  return e.current ? e.current.scrollHeight : "auto";
}
function Xr(e) {
  return typeof e == "number" && e > 0;
}
function Fh({ transitionDuration: e, transitionTimingFunction: t = "ease", onTransitionEnd: n, onTransitionStart: o, expanded: r, keepMounted: s }) {
  const a = {
    height: 0,
    overflow: "hidden",
    ...s ? {} : { display: "none" }
  }, i = p.useEffectEvent(() => o?.()), l = p.useEffectEvent(() => n?.()), u = p.useRef(null), [f, h] = p.useState(r ? {} : a), [d, m] = p.useState(r ? "entered" : "exited"), g = (S) => {
    qt.flushSync(() => h(S));
  }, b = (S) => {
    g((j) => ({
      ...j,
      ...S
    }));
  }, x = (S) => {
    const j = e ?? zh(S);
    return { transition: `height ${j}ms ${t}, opacity ${j}ms ${t}` };
  }, w = p.useRef(0);
  jn(() => {
    w.current += 1;
    const S = w.current, j = () => w.current === S;
    e !== 0 && i(), r ? window.requestAnimationFrame(() => {
      !j() || !u.current || (qt.flushSync(() => m("entering")), b({
        willChange: "height",
        display: "block",
        overflow: "hidden"
      }), window.requestAnimationFrame(() => {
        if (!j() || !u.current) return;
        const R = ea(u);
        if (!Xr(R)) {
          g({}), m("entered"), l();
          return;
        }
        b({
          ...x(R),
          height: R
        });
      }));
    }) : window.requestAnimationFrame(() => {
      if (!j() || !u.current) return;
      qt.flushSync(() => m("exiting"));
      const R = ea(u);
      if (!Xr(R)) {
        g(a), m("exited"), l();
        return;
      }
      b({
        ...x(R),
        willChange: "height",
        height: R
      }), window.requestAnimationFrame(() => {
        !j() || !u.current || b({
          height: 0,
          overflow: "hidden"
        });
      });
    });
  }, [r]);
  const k = (S) => {
    if (!(S.target !== u.current || S.propertyName !== "height"))
      if (r) {
        const j = ea(u);
        j === f.height ? g({}) : b({ height: j }), m("entered"), l();
      } else f.height === 0 && (g(a), m("exited"), l());
  };
  return {
    state: d,
    getCollapseProps: (S) => ({
      "aria-hidden": !r,
      inert: !r,
      ref: lu(u, S?.ref),
      onTransitionEnd: k,
      style: {
        boxSizing: "border-box",
        ...S?.style,
        ...f
      }
    })
  };
}
function Bh(e) {
  if (!e || typeof e == "string") return 0;
  const t = e / 36;
  return Math.round((4 + 15 * t ** 0.25 + t / 5) * 10);
}
function ta(e) {
  return e.current ? e.current.scrollWidth : "auto";
}
function Vh({ transitionDuration: e, transitionTimingFunction: t = "ease", onTransitionEnd: n, onTransitionStart: o, expanded: r, keepMounted: s }) {
  const a = {
    width: 0,
    overflow: "hidden",
    ...s ? {} : { display: "none" }
  }, i = p.useEffectEvent(() => o?.()), l = p.useEffectEvent(() => n?.()), u = p.useRef(null), [f, h] = p.useState(r ? {} : a), [d, m] = p.useState(r ? "entered" : "exited"), g = (S) => {
    qt.flushSync(() => h(S));
  }, b = (S) => {
    g((j) => ({
      ...j,
      ...S
    }));
  }, x = (S) => {
    const j = e ?? Bh(S);
    return { transition: `width ${j}ms ${t}, opacity ${j}ms ${t}` };
  }, w = p.useRef(0);
  jn(() => {
    w.current += 1;
    const S = w.current, j = () => w.current === S;
    e !== 0 && i(), r ? window.requestAnimationFrame(() => {
      !j() || !u.current || (qt.flushSync(() => m("entering")), b({
        willChange: "width",
        display: "block",
        overflow: "hidden"
      }), window.requestAnimationFrame(() => {
        if (!j() || !u.current) return;
        const R = ta(u);
        if (!Xr(R)) {
          g({}), m("entered"), l();
          return;
        }
        b({
          ...x(R),
          width: R
        });
      }));
    }) : window.requestAnimationFrame(() => {
      if (!j() || !u.current) return;
      qt.flushSync(() => m("exiting"));
      const R = ta(u);
      if (!Xr(R)) {
        g(a), m("exited"), l();
        return;
      }
      b({
        ...x(R),
        willChange: "width",
        width: R
      }), window.requestAnimationFrame(() => {
        !j() || !u.current || b({
          width: 0,
          overflow: "hidden"
        });
      });
    });
  }, [r]);
  const k = (S) => {
    if (!(S.target !== u.current || S.propertyName !== "width"))
      if (r) {
        const j = ta(u);
        j === f.width ? g({}) : b({ width: j }), m("entered"), l();
      } else f.width === 0 && (g(a), m("exited"), l());
  };
  return {
    state: d,
    getCollapseProps: (S) => ({
      "aria-hidden": !r,
      inert: !r,
      ref: lu(u, S?.ref),
      onTransitionEnd: k,
      style: {
        boxSizing: "border-box",
        ...S?.style,
        ...f
      }
    })
  };
}
function Cu() {
  return typeof process < "u" && process.env, "development";
}
function ju(e) {
  const t = /* @__PURE__ */ new Map();
  return (...n) => {
    const o = JSON.stringify(n);
    if (t.has(o)) return t.get(o);
    const r = e(...n);
    return t.set(o, r), r;
  };
}
function ku(e) {
  const t = mn.version;
  return typeof mn.version != "string" || t.startsWith("18.") ? e?.ref : e?.props?.ref;
}
function Hh(e) {
  return typeof e == "string" || typeof e == "number" || typeof e == "boolean" || typeof e == "bigint";
}
function Lr(e, t = document) {
  const n = t.querySelector(e);
  if (n) return n;
  const o = t.querySelectorAll("*");
  for (let r = 0; r < o.length; r += 1) {
    const s = o[r];
    if (s.shadowRoot) {
      const a = Lr(e, s.shadowRoot);
      if (a) return a;
    }
  }
  return null;
}
function Zt(e, t = document) {
  const n = [], o = t.querySelectorAll(e);
  n.push(...Array.from(o));
  const r = t.querySelectorAll("*");
  for (let s = 0; s < r.length; s += 1) {
    const a = r[s];
    if (a.shadowRoot) {
      const i = Zt(e, a.shadowRoot);
      n.push(...i);
    }
  }
  return n;
}
function Ut(e) {
  if (!e) return document;
  const t = e.getRootNode();
  return t instanceof ShadowRoot || t instanceof Document ? t : document;
}
function pr(e) {
  const t = p.Children.toArray(e);
  return t.length !== 1 || !uu(t[0]) ? null : t[0];
}
function hr(e, t) {
  return typeof e == "boolean" ? e : t.autoContrast;
}
function Lc(e) {
  const t = document.createElement("style");
  return t.setAttribute("data-mantine-styles", "inline"), t.innerHTML = "*, *::before, *::after {transition: none !important;}", t.setAttribute("data-mantine-disable-transition", "true"), e && t.setAttribute("nonce", e), document.head.appendChild(t), () => document.querySelectorAll("[data-mantine-disable-transition]").forEach((o) => o.remove());
}
function Uh({ keepTransitions: e } = {}) {
  const t = p.useRef(Yr), n = p.useRef(-1), o = p.use(qp), r = Kp(), s = p.useRef(r?.());
  if (!o) throw new Error("[@mantine/core] MantineProvider was not found in tree");
  const a = (h) => {
    o.setColorScheme(h), t.current = e ? () => {
    } : Lc(s.current), window.clearTimeout(n.current), n.current = window.setTimeout(() => {
      t.current?.();
    }, 10);
  }, i = () => {
    o.clearColorScheme(), t.current = e ? () => {
    } : Lc(s.current), window.clearTimeout(n.current), n.current = window.setTimeout(() => {
      t.current?.();
    }, 10);
  }, l = yh("light", { getInitialValueInEffect: !1 }), u = o.colorScheme === "auto" ? l : o.colorScheme, f = p.useCallback(() => a(u === "light" ? "dark" : "light"), [a, u]);
  return p.useEffect(() => () => {
    t.current?.(), window.clearTimeout(n.current);
  }, []), {
    colorScheme: o.colorScheme,
    setColorScheme: a,
    clearColorScheme: i,
    toggleColorScheme: f
  };
}
function Ta(e, t) {
  return Array.isArray(e) ? [...e].reduce((n, o) => ({
    ...n,
    ...Ta(o, t)
  }), {}) : typeof e == "function" ? e(t) : e ?? {};
}
const Wh = p.createContext({
  dir: "ltr",
  toggleDirection: () => {
  },
  setDirection: () => {
  }
});
function Eo() {
  return p.use(Wh);
}
const qh = {
  transitionDuration: 200,
  transitionTimingFunction: "ease",
  animateOpacity: !0,
  orientation: "vertical",
  keepMounted: !0,
  keepMountedMode: "activity"
}, Eu = ie((e) => {
  const { children: t, expanded: n, transitionDuration: o, transitionTimingFunction: r, style: s, onTransitionEnd: a, onTransitionStart: i, animateOpacity: l, keepMounted: u, keepMountedMode: f, ref: h, orientation: d, ...m } = Q("Collapse", qh, e), g = si(), b = dr(), x = ai(), w = b.respectReducedMotion && x ? 0 : o, k = (d === "horizontal" ? Vh : Fh)({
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
        ...Ta(s, b),
        ...n ? {} : { display: "none" }
      },
      ref: h,
      children: t
    }) : /* @__PURE__ */ c.jsx(p.Activity, {
      mode: n ? "visible" : "hidden",
      children: /* @__PURE__ */ c.jsx(ee, {
        ...m,
        style: s,
        ref: h,
        children: t
      })
    }) : n ? /* @__PURE__ */ c.jsx(ee, {
      ...m,
      style: s,
      ref: h,
      children: t
    }) : null;
  const S = k.state === "exited";
  let j;
  return u === !1 ? j = S ? null : t : u === !0 ? j = f === "display-none" ? t : /* @__PURE__ */ c.jsx(p.Activity, {
    mode: S ? "hidden" : "visible",
    children: t
  }) : j = t, /* @__PURE__ */ c.jsx(ee, {
    ...m,
    ...k.getCollapseProps({
      style: {
        opacity: n || !l ? 1 : 0,
        transition: l ? `opacity ${w}ms ${r}` : "none",
        ...Ta(s, b),
        ...u && f === "display-none" && S ? { display: "none" } : {}
      },
      ref: h
    }),
    children: j
  });
});
Eu.displayName = "@mantine/core/Collapse";
const [Kh, Mt] = Jt("ScrollArea.Root component was not found in tree");
function kn(e, t) {
  const n = p.useEffectEvent(t);
  Xo(() => {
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
function Yh(e) {
  const { style: t, ...n } = e, o = Mt(), [r, s] = p.useState(0), [a, i] = p.useState(0), l = !!(r && a);
  return kn(o.scrollbarX, () => {
    const u = o.scrollbarX?.offsetHeight || 0;
    o.onCornerHeightChange(u), i(u);
  }), kn(o.scrollbarY, () => {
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
function Xh(e) {
  const t = Mt(), n = !!(t.scrollbarX && t.scrollbarY);
  return t.type !== "scroll" && n ? /* @__PURE__ */ c.jsx(Yh, { ...e }) : null;
}
const Gh = {
  scrollHideDelay: 1e3,
  type: "hover"
};
function Ru(e) {
  const { type: t, scrollHideDelay: n, scrollbars: o, getStyles: r, ref: s, ...a } = Q("ScrollAreaRoot", Gh, e), [i, l] = p.useState(null), [u, f] = p.useState(null), [h, d] = p.useState(null), [m, g] = p.useState(null), [b, x] = p.useState(null), [w, k] = p.useState(0), [S, j] = p.useState(0), [R, N] = p.useState(!1), [A, v] = p.useState(!1), P = We(s, l);
  return /* @__PURE__ */ c.jsx(Kh, {
    value: {
      type: t,
      scrollHideDelay: n,
      scrollArea: i,
      viewport: u,
      onViewportChange: f,
      content: h,
      onContentChange: d,
      scrollbarX: m,
      onScrollbarXChange: g,
      scrollbarXEnabled: R,
      onScrollbarXEnabledChange: N,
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
        "--sa-corner-height": o !== "xy" ? "0px" : `${S}px`
      }
    })
  });
}
Ru.displayName = "@mantine/core/ScrollAreaRoot";
function Nu(e, t) {
  const n = e / t;
  return Number.isNaN(n) ? 0 : n;
}
function hs(e) {
  const t = Nu(e.viewport, e.content), n = e.scrollbar.paddingStart + e.scrollbar.paddingEnd, o = (e.scrollbar.size - n) * t;
  return Math.max(o, 18);
}
function Tu(e, t) {
  return (n) => {
    if (e[0] === e[1] || t[0] === t[1]) return t[0];
    const o = (t[1] - t[0]) / (e[1] - e[0]);
    return t[0] + o * (n - e[0]);
  };
}
function Jh(e, [t, n]) {
  return Math.min(n, Math.max(t, e));
}
function $c(e, t, n = "ltr") {
  const o = hs(t), r = t.scrollbar.paddingStart + t.scrollbar.paddingEnd, s = t.scrollbar.size - r, a = t.content - t.viewport, i = s - o, l = Jh(e, n === "ltr" ? [0, a] : [a * -1, 0]);
  return Tu([0, a], [0, i])(l);
}
function Zh(e, t, n, o = "ltr") {
  const r = hs(n), s = r / 2, a = t || s, i = r - a, l = n.scrollbar.paddingStart + a, u = n.scrollbar.size - n.scrollbar.paddingEnd - i, f = n.content - n.viewport, h = o === "ltr" ? [0, f] : [f * -1, 0];
  return Tu([l, u], h)(e);
}
function Pu(e, t) {
  return e > 0 && e < t;
}
function vn(e) {
  return e ? parseInt(e, 10) : 0;
}
function Ln(e, t, { checkForDefaultPrevented: n = !0 } = {}) {
  return (o) => {
    e?.(o), (n === !1 || !o.defaultPrevented) && t?.(o);
  };
}
const [Qh, Au] = Jt("ScrollAreaScrollbar was not found in tree");
function Iu(e) {
  const { sizes: t, hasThumb: n, onThumbChange: o, onThumbPointerUp: r, onThumbPointerDown: s, onThumbPositionChange: a, onDragScroll: i, onWheelScroll: l, onResize: u, ref: f, ...h } = e, d = Mt(), [m, g] = p.useState(null), b = We(f, g), x = p.useRef(null), w = p.useRef(""), { viewport: k } = d, S = t.content - t.viewport, j = p.useEffectEvent(l), R = uo(a), N = ps(u, 10), A = (v) => {
    if (x.current) {
      const P = v.clientX - x.current.left, O = v.clientY - x.current.top;
      i({
        x: P,
        y: O
      });
    }
  };
  return p.useEffect(() => {
    const v = (P) => {
      const O = P.target;
      m?.contains(O) && j(P, S);
    };
    return document.addEventListener("wheel", v, { passive: !1 }), () => document.removeEventListener("wheel", v, { passive: !1 });
  }, [
    k,
    m,
    S
  ]), p.useEffect(R, [t, R]), kn(m, N), kn(d.content, N), /* @__PURE__ */ c.jsx(Qh, {
    value: {
      scrollbar: m,
      hasThumb: n,
      onThumbChange: uo(o),
      onThumbPointerUp: uo(r),
      onThumbPositionChange: R,
      onThumbPointerDown: uo(s)
    },
    children: /* @__PURE__ */ c.jsx("div", {
      ...h,
      ref: b,
      "data-mantine-scrollbar": !0,
      style: {
        position: "absolute",
        ...h.style
      },
      onPointerDown: Ln(e.onPointerDown, (v) => {
        v.preventDefault(), v.button === 0 && (v.target.setPointerCapture(v.pointerId), x.current = m.getBoundingClientRect(), w.current = document.body.style.webkitUserSelect, document.body.style.webkitUserSelect = "none", A(v));
      }),
      onPointerMove: Ln(e.onPointerMove, A),
      onPointerUp: Ln(e.onPointerUp, (v) => {
        const P = v.target;
        P.hasPointerCapture(v.pointerId) && (v.preventDefault(), P.releasePointerCapture(v.pointerId));
      }),
      onLostPointerCapture: () => {
        document.body.style.webkitUserSelect = w.current, x.current = null;
      }
    })
  });
}
const Mu = (e) => {
  const { sizes: t, onSizesChange: n, style: o, ref: r, ...s } = e, a = Mt(), [i, l] = p.useState(), u = p.useRef(null), f = We(r, u, a.onScrollbarXChange);
  return p.useEffect(() => {
    u.current && l(getComputedStyle(u.current));
  }, [u]), /* @__PURE__ */ c.jsx(Iu, {
    "data-orientation": "horizontal",
    ...s,
    ref: f,
    sizes: t,
    style: {
      ...o,
      "--sa-thumb-width": `${hs(t)}px`
    },
    onThumbPointerDown: (h) => e.onThumbPointerDown(h.x),
    onDragScroll: (h) => e.onDragScroll(h.x),
    onWheelScroll: (h, d) => {
      if (a.viewport) {
        const m = a.viewport.scrollLeft + h.deltaX;
        e.onWheelScroll(m), Pu(m, d) && h.preventDefault();
      }
    },
    onResize: () => {
      u.current && a.viewport && i && n({
        content: a.viewport.scrollWidth,
        viewport: a.viewport.offsetWidth,
        scrollbar: {
          size: u.current.clientWidth,
          paddingStart: vn(i.paddingLeft),
          paddingEnd: vn(i.paddingRight)
        }
      });
    }
  });
};
Mu.displayName = "@mantine/core/ScrollAreaScrollbarX";
function Du(e) {
  const { sizes: t, onSizesChange: n, style: o, ref: r, ...s } = e, a = Mt(), [i, l] = p.useState(), u = p.useRef(null), f = We(r, u, a.onScrollbarYChange);
  return p.useEffect(() => {
    u.current && l(window.getComputedStyle(u.current));
  }, []), /* @__PURE__ */ c.jsx(Iu, {
    ...s,
    "data-orientation": "vertical",
    ref: f,
    sizes: t,
    style: {
      "--sa-thumb-height": `${hs(t)}px`,
      ...o
    },
    onThumbPointerDown: (h) => e.onThumbPointerDown(h.y),
    onDragScroll: (h) => e.onDragScroll(h.y),
    onWheelScroll: (h, d) => {
      if (a.viewport) {
        const m = a.viewport.scrollTop + h.deltaY;
        e.onWheelScroll(m), Pu(m, d) && h.preventDefault();
      }
    },
    onResize: () => {
      u.current && a.viewport && i && n({
        content: a.viewport.scrollHeight,
        viewport: a.viewport.offsetHeight,
        scrollbar: {
          size: u.current.clientHeight,
          paddingStart: vn(i.paddingTop),
          paddingEnd: vn(i.paddingBottom)
        }
      });
    }
  });
}
Du.displayName = "@mantine/core/ScrollAreaScrollbarY";
function ms(e) {
  const { orientation: t = "vertical", ...n } = e, { dir: o } = Eo(), r = Mt(), s = p.useRef(null), a = p.useRef(0), [i, l] = p.useState({
    content: 0,
    viewport: 0,
    scrollbar: {
      size: 0,
      paddingStart: 0,
      paddingEnd: 0
    }
  }), u = Nu(i.viewport, i.content), f = {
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
  }, h = (d, m) => Zh(d, a.current, i, m);
  return t === "horizontal" ? /* @__PURE__ */ c.jsx(Mu, {
    ...f,
    onThumbPositionChange: () => {
      if (r.viewport && s.current) {
        const d = r.viewport.scrollLeft, m = $c(d, i, o);
        s.current.style.transform = `translate3d(${m}px, 0, 0)`;
      }
    },
    onWheelScroll: (d) => {
      r.viewport && (r.viewport.scrollLeft = d);
    },
    onDragScroll: (d) => {
      r.viewport && (r.viewport.scrollLeft = h(d, o));
    }
  }) : t === "vertical" ? /* @__PURE__ */ c.jsx(Du, {
    ...f,
    onThumbPositionChange: () => {
      if (r.viewport && s.current) {
        const d = r.viewport.scrollTop, m = $c(d, i);
        i.scrollbar.size === 0 ? s.current.style.setProperty("--thumb-opacity", "0") : s.current.style.setProperty("--thumb-opacity", "1"), s.current.style.transform = `translate3d(0, ${m}px, 0)`;
      }
    },
    onWheelScroll: (d) => {
      r.viewport && (r.viewport.scrollTop = d);
    },
    onDragScroll: (d) => {
      r.viewport && (r.viewport.scrollTop = h(d));
    }
  }) : null;
}
ms.displayName = "@mantine/core/ScrollAreaScrollbarVisible";
function fi(e) {
  const t = Mt(), { forceMount: n, ...o } = e, [r, s] = p.useState(!1), a = e.orientation === "horizontal", i = ps(() => {
    if (t.viewport) {
      const l = t.viewport.offsetWidth < t.viewport.scrollWidth, u = t.viewport.offsetHeight < t.viewport.scrollHeight;
      s(a ? l : u);
    }
  }, 10);
  return kn(t.viewport, i), kn(t.content, i), n || r ? /* @__PURE__ */ c.jsx(ms, {
    "data-state": r ? "visible" : "hidden",
    ...o
  }) : null;
}
fi.displayName = "@mantine/core/ScrollAreaScrollbarAuto";
function Ou(e) {
  const { forceMount: t, ...n } = e, o = Mt(), [r, s] = p.useState(!1);
  return p.useEffect(() => {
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
  }, [o.scrollArea, o.scrollHideDelay]), t || r ? /* @__PURE__ */ c.jsx(fi, {
    "data-state": r ? "visible" : "hidden",
    ...n
  }) : null;
}
Ou.displayName = "@mantine/core/ScrollAreaScrollbarHover";
function em(e) {
  const { forceMount: t, ...n } = e, o = Mt(), r = e.orientation === "horizontal", [s, a] = p.useState("hidden"), i = ps(() => a("idle"), 100);
  return p.useEffect(() => {
    if (s === "idle") {
      const l = window.setTimeout(() => a("hidden"), o.scrollHideDelay);
      return () => window.clearTimeout(l);
    }
  }, [s, o.scrollHideDelay]), p.useEffect(() => {
    const { viewport: l } = o, u = r ? "scrollLeft" : "scrollTop";
    if (l) {
      let f = l[u];
      const h = () => {
        const d = l[u];
        f !== d && (a("scrolling"), i()), f = d;
      };
      return l.addEventListener("scroll", h), () => l.removeEventListener("scroll", h);
    }
  }, [
    o.viewport,
    r,
    i
  ]), t || s !== "hidden" ? /* @__PURE__ */ c.jsx(ms, {
    "data-state": s === "hidden" ? "hidden" : "visible",
    ...n,
    onPointerEnter: Ln(e.onPointerEnter, () => a("interacting")),
    onPointerLeave: Ln(e.onPointerLeave, () => a("idle"))
  }) : null;
}
function Pa(e) {
  const { forceMount: t, ...n } = e, o = Mt(), { onScrollbarXEnabledChange: r, onScrollbarYEnabledChange: s } = o, a = e.orientation === "horizontal";
  return p.useEffect(() => (a ? r(!0) : s(!0), () => {
    a ? r(!1) : s(!1);
  }), [
    a,
    r,
    s
  ]), o.type === "hover" ? /* @__PURE__ */ c.jsx(Ou, {
    ...n,
    forceMount: t
  }) : o.type === "scroll" ? /* @__PURE__ */ c.jsx(em, {
    ...n,
    forceMount: t
  }) : o.type === "auto" ? /* @__PURE__ */ c.jsx(fi, {
    ...n,
    forceMount: t
  }) : o.type === "always" ? /* @__PURE__ */ c.jsx(ms, { ...n }) : null;
}
Pa.displayName = "@mantine/core/ScrollAreaScrollbar";
function tm(e, t = () => {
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
function Lu(e) {
  const { style: t, ref: n, ...o } = e, r = Mt(), s = Au(), { onThumbPositionChange: a } = s, i = We(n, s.onThumbChange), l = p.useRef(void 0), u = ps(() => {
    l.current && (l.current(), l.current = void 0);
  }, 100);
  return p.useEffect(() => {
    const { viewport: f } = r;
    if (f) {
      const h = () => {
        if (u(), !l.current) {
          const d = tm(f, a);
          l.current = d, a();
        }
      };
      return a(), f.addEventListener("scroll", h), () => f.removeEventListener("scroll", h);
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
    onPointerDownCapture: Ln(e.onPointerDownCapture, (f) => {
      const h = f.target.getBoundingClientRect(), d = f.clientX - h.left, m = f.clientY - h.top;
      s.onThumbPointerDown({
        x: d,
        y: m
      });
    }),
    onPointerUp: Ln(e.onPointerUp, s.onThumbPointerUp)
  });
}
Lu.displayName = "@mantine/core/ScrollAreaThumb";
function Aa(e) {
  const { forceMount: t, ...n } = e, o = Au();
  return t || o.hasThumb ? /* @__PURE__ */ c.jsx(Lu, { ...n }) : null;
}
Aa.displayName = "@mantine/core/ScrollAreaThumb";
function $u({ children: e, style: t, ref: n, onWheel: o, ...r }) {
  const s = Mt(), a = We(n, s.onViewportChange), i = (l) => {
    if (o?.(l), s.scrollbarXEnabled && s.viewport && l.shiftKey) {
      const { scrollTop: u, scrollHeight: f, clientHeight: h, scrollWidth: d, clientWidth: m } = s.viewport, g = u < 1, b = u >= f - h - 1;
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
$u.displayName = "@mantine/core/ScrollAreaViewport";
var pi = {
  root: "m_d57069b5",
  content: "m_b1336c6",
  viewport: "m_c0783ff9",
  viewportInner: "m_f8f631dd",
  scrollbar: "m_c44ba933",
  thumb: "m_d8b5e363",
  corner: "m_21657268"
};
function gs() {
  return typeof window < "u";
}
function Ro(e) {
  return _u(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function gt(e) {
  var t;
  return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function an(e) {
  var t;
  return (t = (_u(e) ? e.ownerDocument : e.document) || window.document) == null ? void 0 : t.documentElement;
}
function _u(e) {
  return gs() ? e instanceof Node || e instanceof gt(e).Node : !1;
}
function mt(e) {
  return gs() ? e instanceof Element || e instanceof gt(e).Element : !1;
}
function Nn(e) {
  return gs() ? e instanceof HTMLElement || e instanceof gt(e).HTMLElement : !1;
}
function _c(e) {
  return !gs() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof gt(e).ShadowRoot;
}
function vs(e) {
  const {
    overflow: t,
    overflowX: n,
    overflowY: o,
    display: r
  } = Kt(e);
  return /auto|scroll|overlay|hidden|clip/.test(t + o + n) && r !== "inline" && r !== "contents";
}
function nm(e) {
  return /^(table|td|th)$/.test(Ro(e));
}
function ys(e) {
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
const om = /transform|translate|scale|rotate|perspective|filter/, rm = /paint|layout|strict|content/, Pn = (e) => !!e && e !== "none";
let na;
function hi(e) {
  const t = mt(e) ? Kt(e) : e;
  return Pn(t.transform) || Pn(t.translate) || Pn(t.scale) || Pn(t.rotate) || Pn(t.perspective) || !mi() && (Pn(t.backdropFilter) || Pn(t.filter)) || om.test(t.willChange || "") || rm.test(t.contain || "");
}
function sm(e) {
  let t = Fn(e);
  for (; Nn(t) && !Zo(t); ) {
    if (hi(t))
      return t;
    if (ys(t))
      return null;
    t = Fn(t);
  }
  return null;
}
function mi() {
  return na == null && (na = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), na;
}
function Zo(e) {
  return /^(html|body|#document)$/.test(Ro(e));
}
function Kt(e) {
  return gt(e).getComputedStyle(e);
}
function bs(e) {
  return mt(e) ? {
    scrollLeft: e.scrollLeft,
    scrollTop: e.scrollTop
  } : {
    scrollLeft: e.scrollX,
    scrollTop: e.scrollY
  };
}
function Fn(e) {
  if (Ro(e) === "html")
    return e;
  const t = (
    // Step into the shadow DOM of the parent of a slotted node.
    e.assignedSlot || // DOM Element detected.
    e.parentNode || // ShadowRoot detected.
    _c(e) && e.host || // Fallback.
    an(e)
  );
  return _c(t) ? t.host : t;
}
function zu(e) {
  const t = Fn(e);
  return Zo(t) ? (e.ownerDocument || e).body : Nn(t) && vs(t) ? t : zu(t);
}
function Qo(e, t, n) {
  var o;
  t === void 0 && (t = []), n === void 0 && (n = !0);
  const r = zu(e), s = r === ((o = e.ownerDocument) == null ? void 0 : o.body), a = gt(r);
  if (s) {
    const i = Ia(a);
    return t.concat(a, a.visualViewport || [], vs(r) ? r : [], i && n ? Qo(i) : []);
  } else
    return t.concat(r, Qo(r, [], n));
}
function Ia(e) {
  return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
const am = ["top", "right", "bottom", "left"], Vt = Math.min, Nt = Math.max, Gr = Math.round, Ar = Math.floor, tn = (e) => ({
  x: e,
  y: e
}), im = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function Fu(e, t, n) {
  return Nt(e, Vt(t, n));
}
function Yt(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function Xt(e) {
  return e.split("-")[0];
}
function No(e) {
  return e.split("-")[1];
}
function gi(e) {
  return e === "x" ? "y" : "x";
}
function vi(e) {
  return e === "y" ? "height" : "width";
}
function _t(e) {
  const t = e[0];
  return t === "t" || t === "b" ? "y" : "x";
}
function yi(e) {
  return gi(_t(e));
}
function cm(e, t, n) {
  n === void 0 && (n = !1);
  const o = No(e), r = yi(e), s = vi(r);
  let a = r === "x" ? o === (n ? "end" : "start") ? "right" : "left" : o === "start" ? "bottom" : "top";
  return t.reference[s] > t.floating[s] && (a = Jr(a)), [a, Jr(a)];
}
function lm(e) {
  const t = Jr(e);
  return [Ma(e), t, Ma(t)];
}
function Ma(e) {
  return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
const zc = ["left", "right"], Fc = ["right", "left"], um = ["top", "bottom"], dm = ["bottom", "top"];
function fm(e, t, n) {
  switch (e) {
    case "top":
    case "bottom":
      return n ? t ? Fc : zc : t ? zc : Fc;
    case "left":
    case "right":
      return t ? um : dm;
    default:
      return [];
  }
}
function pm(e, t, n, o) {
  const r = No(e);
  let s = fm(Xt(e), n === "start", o);
  return r && (s = s.map((a) => a + "-" + r), t && (s = s.concat(s.map(Ma)))), s;
}
function Jr(e) {
  const t = Xt(e);
  return im[t] + e.slice(t.length);
}
function hm(e) {
  var t, n, o, r;
  return {
    top: (t = e.top) != null ? t : 0,
    right: (n = e.right) != null ? n : 0,
    bottom: (o = e.bottom) != null ? o : 0,
    left: (r = e.left) != null ? r : 0
  };
}
function bi(e) {
  return typeof e != "number" ? hm(e) : {
    top: e,
    right: e,
    bottom: e,
    left: e
  };
}
function Sn(e) {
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
var mm = typeof document < "u", gm = function() {
}, Da = mm ? p.useLayoutEffect : gm;
const vm = {
  ...su
}, ym = vm.useInsertionEffect, bm = ym || ((e) => e());
function wm(e) {
  const t = p.useRef(() => {
  });
  return bm(() => {
    t.current = e;
  }), p.useCallback(function() {
    for (var n = arguments.length, o = new Array(n), r = 0; r < n; r++)
      o[r] = arguments[r];
    return t.current == null ? void 0 : t.current(...o);
  }, []);
}
function Bc(e, t, n) {
  let {
    reference: o,
    floating: r
  } = e;
  const s = _t(t), a = yi(t), i = vi(a), l = Xt(t), u = s === "y", f = o.x + o.width / 2 - r.width / 2, h = o.y + o.height / 2 - r.height / 2, d = o[i] / 2 - r[i] / 2;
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
        y: h
      };
      break;
    case "left":
      m = {
        x: o.x - r.width,
        y: h
      };
      break;
    default:
      m = {
        x: o.x,
        y: o.y
      };
  }
  const g = No(t);
  return g && (m[a] += d * (g === "end" ? 1 : -1) * (n && u ? -1 : 1)), m;
}
async function xm(e, t) {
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
    elementContext: h = "floating",
    altBoundary: d = !1,
    padding: m = 0
  } = Yt(t, e), g = bi(m), x = i[d ? h === "floating" ? "reference" : "floating" : h], w = Sn(await s.getClippingRect({
    element: (n = await (s.isElement == null ? void 0 : s.isElement(x))) == null || n ? x : x.contextElement || await (s.getDocumentElement == null ? void 0 : s.getDocumentElement(i.floating)),
    boundary: u,
    rootBoundary: f,
    strategy: l
  })), k = h === "floating" ? {
    x: o,
    y: r,
    width: a.floating.width,
    height: a.floating.height
  } : a.reference, S = await (s.getOffsetParent == null ? void 0 : s.getOffsetParent(i.floating)), j = await (s.isElement == null ? void 0 : s.isElement(S)) && await (s.getScale == null ? void 0 : s.getScale(S)) || {
    x: 1,
    y: 1
  }, R = Sn(s.convertOffsetParentRelativeRectToViewportRelativeRect ? await s.convertOffsetParentRelativeRectToViewportRelativeRect({
    elements: i,
    rect: k,
    offsetParent: S,
    strategy: l
  }) : k);
  return {
    top: (w.top - R.top + g.top) / j.y,
    bottom: (R.bottom - w.bottom + g.bottom) / j.y,
    left: (w.left - R.left + g.left) / j.x,
    right: (R.right - w.right + g.right) / j.x
  };
}
const Sm = 50, Cm = async (e, t, n) => {
  const {
    placement: o = "bottom",
    strategy: r = "absolute",
    middleware: s = [],
    platform: a
  } = n, i = a.detectOverflow ? a : {
    ...a,
    detectOverflow: xm
  }, l = await (a.isRTL == null ? void 0 : a.isRTL(t));
  let u = await a.getElementRects({
    reference: e,
    floating: t,
    strategy: r
  }), {
    x: f,
    y: h
  } = Bc(u, o, l), d = o, m = 0;
  const g = {};
  for (let b = 0; b < s.length; b++) {
    const x = s[b];
    if (!x)
      continue;
    const {
      name: w,
      fn: k
    } = x, {
      x: S,
      y: j,
      data: R,
      reset: N
    } = await k({
      x: f,
      y: h,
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
    f = S ?? f, h = j ?? h, g[w] = {
      ...g[w],
      ...R
    }, N && m < Sm && (m++, typeof N == "object" && (N.placement && (d = N.placement), N.rects && (u = N.rects === !0 ? await a.getElementRects({
      reference: e,
      floating: t,
      strategy: r
    }) : N.rects), {
      x: f,
      y: h
    } = Bc(u, d, l)), b = -1);
  }
  return {
    x: f,
    y: h,
    placement: d,
    strategy: r,
    middlewareData: g
  };
}, jm = (e) => ({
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
    } = Yt(e, t) || {};
    if (u == null)
      return {};
    const h = bi(f), d = {
      x: n,
      y: o
    }, m = yi(r), g = vi(m), b = await a.getDimensions(u), x = m === "y", w = x ? "top" : "left", k = x ? "bottom" : "right", S = x ? "clientHeight" : "clientWidth", j = s.reference[g] + s.reference[m] - d[m] - s.floating[g], R = d[m] - s.reference[m], N = await (a.getOffsetParent == null ? void 0 : a.getOffsetParent(u));
    let A = N ? N[S] : 0;
    (!A || !await (a.isElement == null ? void 0 : a.isElement(N))) && (A = i.floating[S] || s.floating[g]);
    const v = j / 2 - R / 2, P = A / 2 - b[g] / 2 - 1, O = Vt(h[w], P), $ = Vt(h[k], P), _ = A - b[g] - $, z = A / 2 - b[g] / 2 + v, V = Fu(O, z, _), L = !l.arrow && No(r) != null && z !== V && s.reference[g] / 2 - (z < O ? O : $) - b[g] / 2 < 0, E = L ? z < O ? z - O : z - _ : 0;
    return {
      [m]: d[m] + E,
      data: {
        [m]: V,
        centerOffset: z - V - E,
        ...L && {
          alignmentOffset: E
        }
      },
      reset: L
    };
  }
}), km = function(e) {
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
        crossAxis: h = !0,
        fallbackPlacements: d,
        fallbackStrategy: m = "bestFit",
        fallbackAxisSideDirection: g = "none",
        flipAlignment: b = !0,
        ...x
      } = Yt(e, t);
      if ((n = s.arrow) != null && n.alignmentOffset)
        return {};
      const w = Xt(r), k = _t(i), S = Xt(i) === i, j = await (l.isRTL == null ? void 0 : l.isRTL(u.floating)), R = d || (S || !b ? [Jr(i)] : lm(i)), N = g !== "none";
      !d && N && R.push(...pm(i, b, g, j));
      const A = [i, ...R], v = await l.detectOverflow(t, x), P = [];
      let O = ((o = s.flip) == null ? void 0 : o.overflows) || [];
      if (f && P.push(v[w]), h) {
        const V = cm(r, a, j);
        P.push(v[V[0]], v[V[1]]);
      }
      if (O = [...O, {
        placement: r,
        overflows: P
      }], !P.every((V) => V <= 0)) {
        var $, _;
        const V = ((($ = s.flip) == null ? void 0 : $.index) || 0) + 1, L = A[V];
        if (L && (!(h === "alignment" ? k !== _t(L) : !1) || // We leave the current main axis only if every placement on that axis
        // overflows the main axis.
        O.every((I) => _t(I.placement) === k ? I.overflows[0] > 0 : !0)))
          return {
            data: {
              index: V,
              overflows: O
            },
            reset: {
              placement: L
            }
          };
        let E = (_ = O.filter((D) => D.overflows[0] <= 0).sort((D, I) => D.overflows[1] - I.overflows[1])[0]) == null ? void 0 : _.placement;
        if (!E)
          switch (m) {
            case "bestFit": {
              var z;
              const D = (z = O.filter((I) => {
                if (N) {
                  const B = _t(I.placement);
                  return B === k || // Create a bias to the `y` side axis due to horizontal
                  // reading directions favoring greater width.
                  B === "y";
                }
                return !0;
              }).map((I) => [I.placement, I.overflows.filter((B) => B > 0).reduce((B, M) => B + M, 0)]).sort((I, B) => I[1] - B[1])[0]) == null ? void 0 : z[0];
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
function Vc(e, t) {
  return {
    top: e.top - t.height,
    right: e.right - t.width,
    bottom: e.bottom - t.height,
    left: e.left - t.width
  };
}
function Hc(e) {
  return am.some((t) => e[t] >= 0);
}
const Em = function(e) {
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
      } = Yt(e, t);
      switch (r) {
        case "referenceHidden": {
          const a = await o.detectOverflow(t, {
            ...s,
            elementContext: "reference"
          }), i = Vc(a, n.reference);
          return {
            data: {
              referenceHiddenOffsets: i,
              referenceHidden: Hc(i)
            }
          };
        }
        case "escaped": {
          const a = await o.detectOverflow(t, {
            ...s,
            altBoundary: !0
          }), i = Vc(a, n.floating);
          return {
            data: {
              escapedOffsets: i,
              escaped: Hc(i)
            }
          };
        }
        default:
          return {};
      }
    }
  };
};
function Bu(e) {
  const t = Vt(...e.map((s) => s.left)), n = Vt(...e.map((s) => s.top)), o = Nt(...e.map((s) => s.right)), r = Nt(...e.map((s) => s.bottom));
  return {
    x: t,
    y: n,
    width: o - t,
    height: r - n
  };
}
function Rm(e) {
  const t = e.slice().sort((r, s) => r.y - s.y), n = [];
  let o = null;
  for (let r = 0; r < t.length; r++) {
    const s = t[r];
    !o || s.y - o.y > o.height / 2 ? n.push([s]) : n[n.length - 1].push(s), o = s;
  }
  return n.map((r) => Sn(Bu(r)));
}
const Nm = function(e) {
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
      } = Yt(e, t), f = Array.from(await (s.getClientRects == null ? void 0 : s.getClientRects(o.reference)) || []);
      if (!f.length)
        return {};
      const h = Rm(f), d = Sn(Bu(f)), m = bi(i);
      function g() {
        if (h.length === 2 && (h[0].left > h[1].right || h[1].left > h[0].right) && l != null && u != null)
          return h.find((x) => l > x.left - m.left && l < x.right + m.right && u > x.top - m.top && u < x.bottom + m.bottom) || d;
        if (h.length >= 2) {
          if (_t(n) === "y") {
            const N = h[0], A = h[h.length - 1], v = Xt(n) === "top", P = N.top, O = A.bottom, $ = v ? N.left : A.left, _ = v ? N.right : A.right;
            return Sn({
              x: $,
              y: P,
              width: _ - $,
              height: O - P
            });
          }
          const x = Xt(n) === "left", w = Nt(...h.map((N) => N.right)), k = Vt(...h.map((N) => N.left)), S = h.filter((N) => x ? N.left === k : N.right === w), j = S[0].top, R = S[S.length - 1].bottom;
          return Sn({
            x: k,
            y: j,
            width: w - k,
            height: R - j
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
}, Vu = /* @__PURE__ */ new Set(["left", "top"]);
async function Tm(e, t) {
  const {
    placement: n,
    platform: o,
    elements: r
  } = e, s = await (o.isRTL == null ? void 0 : o.isRTL(r.floating)), a = Xt(n), i = No(n), l = _t(n) === "y", u = Vu.has(a) ? -1 : 1, f = s && l ? -1 : 1, h = Yt(t, e);
  let {
    mainAxis: d,
    crossAxis: m,
    alignmentAxis: g
  } = typeof h == "number" ? {
    mainAxis: h,
    crossAxis: 0,
    alignmentAxis: null
  } : {
    mainAxis: h.mainAxis || 0,
    crossAxis: h.crossAxis || 0,
    alignmentAxis: h.alignmentAxis
  };
  return i && typeof g == "number" && (m = i === "end" ? g * -1 : g), l ? {
    x: m * f,
    y: d * u
  } : {
    x: d * u,
    y: m * f
  };
}
const Pm = function(e) {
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
      } = t, l = await Tm(t, e);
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
}, Am = function(e) {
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
              x: S,
              y: j
            } = k;
            return {
              x: S,
              y: j
            };
          }
        },
        ...u
      } = Yt(e, t), f = {
        x: n,
        y: o
      }, h = await s.detectOverflow(t, u), d = _t(r), m = gi(d);
      let g = f[m], b = f[d];
      const x = (k, S) => Fu(S + h[k === "y" ? "top" : "left"], S, S - h[k === "y" ? "bottom" : "right"]);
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
}, Im = function(e) {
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
        crossAxis: h = !0
      } = Yt(e, t), d = {
        x: r,
        y: s
      }, m = _t(a), g = gi(m);
      let b = d[g], x = d[m];
      const w = Yt(u, t), k = typeof w == "number" ? {
        mainAxis: w,
        crossAxis: 0
      } : {
        mainAxis: (n = w.mainAxis) != null ? n : 0,
        crossAxis: (o = w.crossAxis) != null ? o : 0
      };
      if (f) {
        const R = g === "y" ? "height" : "width", N = i.reference[g] - i.floating[R] + k.mainAxis, A = i.reference[g] + i.reference[R] - k.mainAxis;
        b < N ? b = N : b > A && (b = A);
      }
      if (h) {
        var S, j;
        const R = g === "y" ? "width" : "height", N = Vu.has(Xt(a)), A = i.reference[m] - i.floating[R] + (N && ((S = l.offset) == null ? void 0 : S[m]) || 0) + (N ? 0 : k.crossAxis), v = i.reference[m] + i.reference[R] + (N ? 0 : ((j = l.offset) == null ? void 0 : j[m]) || 0) - (N ? k.crossAxis : 0);
        x < A ? x = A : x > v && (x = v);
      }
      return {
        [g]: b,
        [m]: x
      };
    }
  };
}, Mm = function(e) {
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
      } = Yt(e, t), l = await r.detectOverflow(t, i), u = Xt(n), f = No(n), h = _t(n) === "y", {
        width: d,
        height: m
      } = o.floating;
      let g, b;
      u === "top" || u === "bottom" ? (g = u, b = f === (await (r.isRTL == null ? void 0 : r.isRTL(s.floating)) ? "start" : "end") ? "left" : "right") : (b = u, g = f === "end" ? "top" : "bottom");
      const x = m - l.top - l.bottom, w = d - l.left - l.right, k = Vt(m - l[g], x), S = Vt(d - l[b], w), j = t.middlewareData.shift, R = !j;
      let N = k, A = S;
      j != null && j.enabled.x && (A = w), j != null && j.enabled.y && (N = x), R && !f && (h ? A = d - 2 * Nt(l.left, l.right) : N = m - 2 * Nt(l.top, l.bottom)), await a({
        ...t,
        availableWidth: A,
        availableHeight: N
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
function Hu(e) {
  const t = Kt(e);
  let n = parseFloat(t.width) || 0, o = parseFloat(t.height) || 0;
  const r = Nn(e), s = r ? e.offsetWidth : n, a = r ? e.offsetHeight : o, i = Gr(n) !== s || Gr(o) !== a;
  return i && (n = s, o = a), {
    width: n,
    height: o,
    $: i
  };
}
function wi(e) {
  return mt(e) ? e : e.contextElement;
}
function fo(e) {
  const t = wi(e);
  if (!Nn(t))
    return tn(1);
  const n = t.getBoundingClientRect(), {
    width: o,
    height: r,
    $: s
  } = Hu(t);
  let a = (s ? Gr(n.width) : n.width) / o, i = (s ? Gr(n.height) : n.height) / r;
  return (!a || !Number.isFinite(a)) && (a = 1), (!i || !Number.isFinite(i)) && (i = 1), {
    x: a,
    y: i
  };
}
const Dm = /* @__PURE__ */ tn(0);
function Uu(e) {
  const t = gt(e);
  return !mi() || !t.visualViewport ? Dm : {
    x: t.visualViewport.offsetLeft,
    y: t.visualViewport.offsetTop
  };
}
function Om(e, t, n) {
  return t === void 0 && (t = !1), !!n && t && n === gt(e);
}
function Bn(e, t, n, o) {
  t === void 0 && (t = !1), n === void 0 && (n = !1);
  const r = e.getBoundingClientRect(), s = wi(e);
  let a = tn(1);
  t && (o ? mt(o) && (a = fo(o)) : a = fo(e));
  const i = Om(s, n, o) ? Uu(s) : tn(0);
  let l = (r.left + i.x) / a.x, u = (r.top + i.y) / a.y, f = r.width / a.x, h = r.height / a.y;
  if (s && o) {
    const d = gt(s), m = mt(o) ? gt(o) : o;
    let g = d, b = Ia(g);
    for (; b && m !== g; ) {
      const x = fo(b), w = b.getBoundingClientRect(), k = Kt(b), S = w.left + (b.clientLeft + parseFloat(k.paddingLeft)) * x.x, j = w.top + (b.clientTop + parseFloat(k.paddingTop)) * x.y;
      l *= x.x, u *= x.y, f *= x.x, h *= x.y, l += S, u += j, g = gt(b), b = Ia(g);
    }
  }
  return Sn({
    width: f,
    height: h,
    x: l,
    y: u
  });
}
function ws(e, t) {
  const n = bs(e).scrollLeft;
  return t ? t.left + n : Bn(an(e)).left + n;
}
function Wu(e, t) {
  const n = e.getBoundingClientRect(), o = n.left + t.scrollLeft - ws(e, n), r = n.top + t.scrollTop;
  return {
    x: o,
    y: r
  };
}
function Lm(e) {
  let {
    elements: t,
    rect: n,
    offsetParent: o,
    strategy: r
  } = e;
  const s = r === "fixed", a = an(o), i = t ? ys(t.floating) : !1;
  if (o === a || i && s)
    return n;
  let l = {
    scrollLeft: 0,
    scrollTop: 0
  }, u = tn(1);
  const f = tn(0), h = Nn(o);
  if ((h || !s) && ((Ro(o) !== "body" || vs(a)) && (l = bs(o)), h)) {
    const m = Bn(o);
    u = fo(o), f.x = m.x + o.clientLeft, f.y = m.y + o.clientTop;
  }
  const d = a && !h && !s ? Wu(a, l) : tn(0);
  return {
    width: n.width * u.x,
    height: n.height * u.y,
    x: n.x * u.x - l.scrollLeft * u.x + f.x + d.x,
    y: n.y * u.y - l.scrollTop * u.y + f.y + d.y
  };
}
function $m(e) {
  return e.getClientRects ? Array.from(e.getClientRects()) : [];
}
function _m(e) {
  const t = bs(e), n = e.ownerDocument.body, o = Nt(e.scrollWidth, e.clientWidth, n.scrollWidth, n.clientWidth), r = Nt(e.scrollHeight, e.clientHeight, n.scrollHeight, n.clientHeight);
  let s = -t.scrollLeft + ws(e);
  const a = -t.scrollTop;
  return Kt(n).direction === "rtl" && (s += Nt(e.clientWidth, n.clientWidth) - o), {
    width: o,
    height: r,
    x: s,
    y: a
  };
}
const zm = 25;
function Fm(e, t, n) {
  n === void 0 && (n = "viewport");
  const o = n === "layoutViewport", r = gt(e), s = an(e), a = r.visualViewport;
  let i = s.clientWidth, l = s.clientHeight, u = 0, f = 0;
  if (a) {
    const d = !mi() || t === "fixed";
    o ? d || (u = -a.offsetLeft, f = -a.offsetTop) : (i = a.width, l = a.height, d && (u = a.offsetLeft, f = a.offsetTop));
  }
  if (ws(s) <= 0) {
    const d = s.ownerDocument, m = d.body, g = getComputedStyle(m), b = d.compatMode === "CSS1Compat" && parseFloat(g.marginLeft) + parseFloat(g.marginRight) || 0, x = Math.abs(s.clientWidth - m.clientWidth - b), w = getComputedStyle(s).scrollbarGutter === "stable both-edges" ? x / 2 : x;
    w <= zm && (i -= w);
  }
  return {
    width: i,
    height: l,
    x: u,
    y: f
  };
}
function Bm(e, t) {
  const n = Bn(e, !0, t === "fixed"), o = n.top + e.clientTop, r = n.left + e.clientLeft, s = fo(e), a = e.clientWidth * s.x, i = e.clientHeight * s.y, l = r * s.x, u = o * s.y;
  return {
    width: a,
    height: i,
    x: l,
    y: u
  };
}
function Uc(e, t, n) {
  let o;
  if (t === "viewport" || t === "layoutViewport")
    o = Fm(e, n, t);
  else if (t === "document")
    o = _m(an(e));
  else if (mt(t))
    o = Bm(t, n);
  else {
    const r = Uu(e);
    o = {
      x: t.x - r.x,
      y: t.y - r.y,
      width: t.width,
      height: t.height
    };
  }
  return Sn(o);
}
function Vm(e, t) {
  const n = t.get(e);
  if (n)
    return n;
  let o = Qo(e, [], !1).filter((i) => mt(i) && Ro(i) !== "body"), r = null;
  const s = Kt(e).position === "fixed";
  let a = s ? Fn(e) : e;
  for (; mt(a) && !Zo(a); ) {
    const i = Kt(a), l = hi(a), u = r ? r.position : s ? "fixed" : "";
    !l && (u === "fixed" || u === "absolute" && i.position === "static") ? o = o.filter((h) => h !== a) : r = i, a = Fn(a);
  }
  return t.set(e, o), o;
}
function Hm(e) {
  let {
    element: t,
    boundary: n,
    rootBoundary: o,
    strategy: r
  } = e;
  const a = [...n === "clippingAncestors" ? ys(t) ? [] : Vm(t, this._c) : [].concat(n), o], i = Uc(t, a[0], r);
  let l = i.top, u = i.right, f = i.bottom, h = i.left;
  for (let d = 1; d < a.length; d++) {
    const m = Uc(t, a[d], r);
    l = Nt(m.top, l), u = Vt(m.right, u), f = Vt(m.bottom, f), h = Nt(m.left, h);
  }
  return {
    width: u - h,
    height: f - l,
    x: h,
    y: l
  };
}
function Um(e) {
  const {
    width: t,
    height: n
  } = Hu(e);
  return {
    width: t,
    height: n
  };
}
function Wm(e, t, n) {
  const o = Nn(t), r = an(t), s = n === "fixed", a = Bn(e, !0, s, t);
  let i = {
    scrollLeft: 0,
    scrollTop: 0
  };
  const l = tn(0);
  if ((o || !s) && ((Ro(t) !== "body" || vs(r)) && (i = bs(t)), o)) {
    const d = Bn(t, !0, s, t);
    l.x = d.x + t.clientLeft, l.y = d.y + t.clientTop;
  }
  !o && r && (l.x = ws(r));
  const u = r && !o && !s ? Wu(r, i) : tn(0), f = a.left + i.scrollLeft - l.x - u.x, h = a.top + i.scrollTop - l.y - u.y;
  return {
    x: f,
    y: h,
    width: a.width,
    height: a.height
  };
}
function oa(e) {
  return Kt(e).position === "static";
}
function Wc(e, t) {
  if (!Nn(e) || Kt(e).position === "fixed")
    return null;
  if (t)
    return t(e);
  let n = e.offsetParent;
  return an(e) === n && (n = n.ownerDocument.body), n;
}
function qu(e, t) {
  const n = gt(e);
  if (ys(e))
    return n;
  if (!Nn(e)) {
    let r = Fn(e);
    for (; r && !Zo(r); ) {
      if (mt(r) && !oa(r))
        return r;
      r = Fn(r);
    }
    return n;
  }
  let o = Wc(e, t);
  for (; o && nm(o) && oa(o); )
    o = Wc(o, t);
  return o && Zo(o) && oa(o) && !hi(o) ? n : o || sm(e) || n;
}
const qm = async function(e) {
  const t = this.getOffsetParent || qu, n = this.getDimensions, o = await n(e.floating);
  return {
    reference: Wm(e.reference, await t(e.floating), e.strategy),
    floating: {
      x: 0,
      y: 0,
      width: o.width,
      height: o.height
    }
  };
};
function Km(e) {
  return Kt(e).direction === "rtl";
}
const Ym = {
  convertOffsetParentRelativeRectToViewportRelativeRect: Lm,
  getDocumentElement: an,
  getClippingRect: Hm,
  getOffsetParent: qu,
  getElementRects: qm,
  getClientRects: $m,
  getDimensions: Um,
  getScale: fo,
  isElement: mt,
  isRTL: Km
};
function Ku(e, t) {
  return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function Xm(e, t, n) {
  let o = null, r;
  const s = an(e);
  function a() {
    var f;
    clearTimeout(r), (f = o) == null || f.disconnect(), o = null;
  }
  function i(f, h) {
    f === void 0 && (f = !1), h === void 0 && (h = 1), a();
    const d = e.getBoundingClientRect(), {
      left: m,
      top: g,
      width: b,
      height: x
    } = d;
    if (f || t(), !b || !x)
      return;
    const w = Ar(g), k = Ar(s.clientWidth - (m + b)), S = Ar(s.clientHeight - (g + x)), j = Ar(m), N = {
      rootMargin: -w + "px " + -k + "px " + -S + "px " + -j + "px",
      threshold: Nt(0, Vt(1, h)) || 1
    };
    let A = !0;
    function v(P) {
      const O = P[0].intersectionRatio;
      if (!Ku(d, e.getBoundingClientRect()))
        return i();
      if (O !== h) {
        if (!A)
          return i();
        O ? i(!1, O) : r = setTimeout(() => {
          i(!1, 1e-7);
        }, 1e3);
      }
      A = !1;
    }
    try {
      o = new IntersectionObserver(v, {
        ...N,
        // Handle <iframe>s
        root: s.ownerDocument
      });
    } catch {
      o = new IntersectionObserver(v, N);
    }
    o.observe(e);
  }
  const l = gt(e), u = () => i(n);
  return l.addEventListener("resize", u), i(!0), () => {
    l.removeEventListener("resize", u), a();
  };
}
function qc(e, t, n, o) {
  o === void 0 && (o = {});
  const {
    ancestorScroll: r = !0,
    ancestorResize: s = !0,
    elementResize: a = typeof ResizeObserver == "function",
    layoutShift: i = typeof IntersectionObserver == "function",
    animationFrame: l = !1
  } = o, u = wi(e), f = r || s ? [...u ? Qo(u) : [], ...t ? Qo(t) : []] : [];
  f.forEach((w) => {
    r && w.addEventListener("scroll", n), s && w.addEventListener("resize", n);
  });
  const h = u && i ? Xm(u, n, s) : null;
  let d = -1, m = null;
  a && (m = new ResizeObserver((w) => {
    let [k] = w;
    k && k.target === u && m && t && (m.unobserve(t), cancelAnimationFrame(d), d = requestAnimationFrame(() => {
      var S;
      (S = m) == null || S.observe(t);
    })), n();
  }), u && !l && m.observe(u), t && m.observe(t));
  let g, b = l ? Bn(e) : null;
  l && x();
  function x() {
    const w = Bn(e);
    b && !Ku(b, w) && n(), b = w, g = requestAnimationFrame(x);
  }
  return n(), () => {
    var w;
    f.forEach((k) => {
      r && k.removeEventListener("scroll", n), s && k.removeEventListener("resize", n);
    }), h?.(), (w = m) == null || w.disconnect(), m = null, l && cancelAnimationFrame(g);
  };
}
const Gm = Pm, Jm = Am, Zm = km, Qm = Mm, eg = Em, Kc = jm, tg = Nm, ng = Im, og = (e, t, n) => {
  const o = /* @__PURE__ */ new Map(), r = n ?? {}, s = {
    ...Ym,
    ...r.platform,
    _c: o
  };
  return Cm(e, t, {
    ...r,
    platform: s
  });
};
var rg = typeof document < "u", sg = function() {
}, $r = rg ? p.useLayoutEffect : sg;
function Zr(e, t) {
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
        if (!Zr(e[o], t[o]))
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
      if (!(s === "_owner" && e.$$typeof) && !Zr(e[s], t[s]))
        return !1;
    }
    return !0;
  }
  return e !== e && t !== t;
}
function Yu(e) {
  return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function Yc(e, t) {
  const n = Yu(e);
  return Math.round(t * n) / n;
}
function ra(e) {
  const t = p.useRef(e);
  return $r(() => {
    t.current = e;
  }), t;
}
function ag(e) {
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
  } = e, [f, h] = p.useState({
    x: 0,
    y: 0,
    strategy: n,
    placement: t,
    middlewareData: {},
    isPositioned: !1
  }), [d, m] = p.useState(o);
  Zr(d, o) || m(o);
  const [g, b] = p.useState(null), [x, w] = p.useState(null), k = p.useCallback((I) => {
    I !== N.current && (N.current = I, b(I));
  }, []), S = p.useCallback((I) => {
    I !== A.current && (A.current = I, w(I));
  }, []), j = s || g, R = a || x, N = p.useRef(null), A = p.useRef(null), v = p.useRef(f), P = l != null, O = ra(l), $ = ra(r), _ = ra(u), z = p.useCallback(() => {
    if (!N.current || !A.current)
      return;
    const I = {
      placement: t,
      strategy: n,
      middleware: d
    };
    $.current && (I.platform = $.current), og(N.current, A.current, I).then((B) => {
      const M = {
        ...B,
        // The floating element's position may be recomputed while it's closed
        // but still mounted (such as when transitioning out). To ensure
        // `isPositioned` will be `false` initially on the next open, avoid
        // setting it to `true` when `open === false` (must be specified).
        isPositioned: _.current !== !1
      };
      V.current && !Zr(v.current, M) && (v.current = M, qt.flushSync(() => {
        h(M);
      }));
    });
  }, [d, t, n, $, _]);
  $r(() => {
    u === !1 && v.current.isPositioned && (v.current.isPositioned = !1, h((I) => ({
      ...I,
      isPositioned: !1
    })));
  }, [u]);
  const V = p.useRef(!1);
  $r(() => (V.current = !0, () => {
    V.current = !1;
  }), []), $r(() => {
    if (j && (N.current = j), R && (A.current = R), j && R) {
      if (O.current)
        return O.current(j, R, z);
      z();
    }
  }, [j, R, z, O, P]);
  const L = p.useMemo(() => ({
    reference: N,
    floating: A,
    setReference: k,
    setFloating: S
  }), [k, S]), E = p.useMemo(() => ({
    reference: j,
    floating: R
  }), [j, R]), D = p.useMemo(() => {
    const I = {
      position: n,
      left: 0,
      top: 0
    };
    if (!E.floating)
      return I;
    const B = Yc(E.floating, f.x), M = Yc(E.floating, f.y);
    return i ? {
      ...I,
      transform: "translate(" + B + "px, " + M + "px)",
      ...Yu(E.floating) >= 1.5 && {
        willChange: "transform"
      }
    } : {
      position: n,
      left: B,
      top: M
    };
  }, [n, i, E.floating, f.x, f.y]);
  return p.useMemo(() => ({
    ...f,
    update: z,
    refs: L,
    elements: E,
    floatingStyles: D
  }), [f, z, L, E, D]);
}
const ig = (e) => {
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
      return o && t(o) ? o.current != null ? Kc({
        element: o.current,
        padding: r
      }).fn(n) : {} : o ? Kc({
        element: o,
        padding: r
      }).fn(n) : {};
    }
  };
}, cg = (e, t) => {
  const n = Gm(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, lg = (e, t) => {
  const n = Jm(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, ug = (e, t) => ({
  fn: ng(e).fn,
  options: [e, t]
}), dg = (e, t) => {
  const n = Zm(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, fg = (e, t) => {
  const n = Qm(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, pg = (e, t) => {
  const n = eg(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, Xc = (e, t) => {
  const n = tg(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, hg = (e, t) => {
  const n = ig(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
};
function Xu(e) {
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
const mg = {
  ...su
};
let Gc = !1, gg = 0;
const Jc = () => (
  // Ensure the id is unique with multiple independent versions of Floating UI
  // on <React 18
  "floating-ui-" + Math.random().toString(36).slice(2, 6) + gg++
);
function vg() {
  const [e, t] = p.useState(() => Gc ? Jc() : void 0);
  return Da(() => {
    e == null && t(Jc());
  }, []), p.useEffect(() => {
    Gc = !0;
  }, []), e;
}
const yg = mg.useId, bg = yg || vg;
function wg() {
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
const xg = /* @__PURE__ */ p.createContext(null), Sg = /* @__PURE__ */ p.createContext(null), Cg = () => {
  var e;
  return ((e = p.useContext(xg)) == null ? void 0 : e.id) || null;
}, jg = () => p.useContext(Sg);
function kg(e) {
  const {
    open: t = !1,
    onOpenChange: n,
    elements: o
  } = e, r = bg(), s = p.useRef({}), [a] = p.useState(() => wg()), i = Cg() != null, [l, u] = p.useState(o.reference), f = wm((m, g, b) => {
    s.current.openEvent = m ? g : void 0, a.emit("openchange", {
      open: m,
      event: g,
      reason: b,
      nested: i
    }), n?.(m, g, b);
  }), h = p.useMemo(() => ({
    setPositionReference: u
  }), []), d = p.useMemo(() => ({
    reference: l || o.reference || null,
    floating: o.floating || null,
    domReference: o.reference
  }), [l, o.reference, o.floating]);
  return p.useMemo(() => ({
    dataRef: s,
    open: t,
    onOpenChange: f,
    elements: d,
    events: a,
    floatingId: r,
    refs: h
  }), [t, f, d, a, r, h]);
}
function Eg(e) {
  var t, n;
  let {
    elements: o,
    ...r
  } = e === void 0 ? {} : e;
  const {
    nodeId: s
  } = r, a = kg({
    ...r,
    elements: {
      reference: (t = o?.reference) != null ? t : null,
      floating: (n = o?.floating) != null ? n : null
    }
  }), i = r.rootContext || a, l = i.elements, [u, f] = p.useState(null), [h, d] = p.useState(null), g = l?.domReference || u, b = p.useRef(null), x = jg();
  Da(() => {
    g && (b.current = g);
  }, [g]);
  const w = ag({
    ...r,
    elements: {
      ...l,
      ...h && {
        reference: h
      }
    }
  }), k = p.useCallback((A) => {
    const v = mt(A) ? {
      getBoundingClientRect: () => A.getBoundingClientRect(),
      getClientRects: () => A.getClientRects(),
      contextElement: A
    } : A;
    d(v), w.refs.setReference(v);
  }, [w.refs]), S = p.useCallback((A) => {
    (mt(A) || A === null) && (b.current = A, f(A)), (mt(w.refs.reference.current) || w.refs.reference.current === null || // Don't allow setting virtual elements using the old technique back to
    // `null` to support `positionReference` + an unstable `reference`
    // callback ref.
    A !== null && !mt(A)) && w.refs.setReference(A);
  }, [w.refs]), j = p.useMemo(() => ({
    ...w.refs,
    setReference: S,
    setPositionReference: k,
    domReference: b
  }), [w.refs, S, k]), R = p.useMemo(() => ({
    ...w.elements,
    domReference: g
  }), [w.elements, g]), N = p.useMemo(() => ({
    ...w,
    ...i,
    refs: j,
    elements: R,
    nodeId: s
  }), [w, j, R, s, i]);
  return Da(() => {
    i.dataRef.current.floatingContext = N;
    const A = x?.nodesRef.current.find((v) => v.id === s);
    A && (A.context = N);
  }), p.useMemo(() => ({
    ...w,
    context: N,
    refs: j,
    elements: R
  }), [w, j, R, N]);
}
const Gu = {
  scrollHideDelay: 1e3,
  type: "hover",
  scrollbars: "xy"
}, Ju = _e((e, { scrollbarSize: t, overscrollBehavior: n, scrollbars: o }) => {
  let r = n;
  return n && o && (o === "x" ? r = `${n} auto` : o === "y" && (r = `auto ${n}`)), { root: {
    "--scrollarea-scrollbar-size": Ie(t),
    "--scrollarea-over-scroll-behavior": r
  } };
}), Tn = ie((e) => {
  const t = Q("ScrollArea", Gu, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, scrollbarSize: i, vars: l, type: u, scrollHideDelay: f, viewportProps: h, viewportRef: d, onScrollPositionChange: m, children: g, offsetScrollbars: b, scrollbars: x, onBottomReached: w, onTopReached: k, onLeftReached: S, onRightReached: j, overscrollBehavior: R, startScrollPosition: N, verticalScrollbarPosition: A, attributes: v, ...P } = t, [O, $] = p.useState(!1), [_, z] = p.useState(!1), [V, L] = p.useState(!1), E = p.useRef(!0), D = p.useRef(!1), I = p.useRef(!0), B = p.useRef(!1), M = Me({
    name: "ScrollArea",
    props: t,
    classes: pi,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: v,
    vars: l,
    varsResolver: Ju
  }), F = p.useRef(null), [U, q] = p.useState(null), J = p.useCallback((oe) => {
    q((ne) => ne === oe ? ne : oe);
  }, []), fe = Xu([
    d,
    F,
    J
  ]);
  return kn(b === "present" ? U : null, () => {
    const oe = F.current;
    oe && (z(oe.scrollHeight > oe.clientHeight), L(oe.scrollWidth > oe.clientWidth));
  }), Xo(() => {
    N && F.current && F.current.scrollTo({
      left: N.x ?? 0,
      top: N.y ?? 0
    });
  }, []), /* @__PURE__ */ c.jsxs(Ru, {
    getStyles: M,
    type: u === "never" ? "always" : u,
    scrollHideDelay: f,
    scrollbars: x,
    ...M("root"),
    ...P,
    children: [
      /* @__PURE__ */ c.jsx($u, {
        ...h,
        ...M("viewport", { style: h?.style }),
        ref: fe,
        "data-offset-scrollbars": b === !0 ? "xy" : b || void 0,
        "data-scrollbars": x || void 0,
        "data-vertical-scrollbar-position": A || void 0,
        "data-horizontal-hidden": b === "present" && !V ? "true" : void 0,
        "data-vertical-hidden": b === "present" && !_ ? "true" : void 0,
        onScroll: (oe) => {
          h?.onScroll?.(oe), m?.({
            x: oe.currentTarget.scrollLeft,
            y: oe.currentTarget.scrollTop
          });
          const { scrollTop: ne, scrollHeight: de, clientHeight: Y, scrollLeft: K, scrollWidth: ce, clientWidth: xe } = oe.currentTarget, he = ne - (de - Y) >= -0.8, Ee = ne === 0;
          he && !D.current && w?.(), Ee && !E.current && k?.(), D.current = he, E.current = Ee;
          const re = K - (ce - xe) >= -0.8, W = K === 0;
          re && !B.current && j?.(), W && !I.current && S?.(), B.current = re, I.current = W;
        },
        children: g
      }),
      (x === "xy" || x === "x") && /* @__PURE__ */ c.jsx(Pa, {
        ...M("scrollbar"),
        orientation: "horizontal",
        "data-vertical-scrollbar-position": A || void 0,
        "data-hidden": u === "never" || b === "present" && !V ? !0 : void 0,
        forceMount: !0,
        onMouseEnter: () => $(!0),
        onMouseLeave: () => $(!1),
        children: /* @__PURE__ */ c.jsx(Aa, { ...M("thumb") })
      }),
      (x === "xy" || x === "y") && /* @__PURE__ */ c.jsx(Pa, {
        ...M("scrollbar"),
        orientation: "vertical",
        "data-vertical-scrollbar-position": A || void 0,
        "data-hidden": u === "never" || b === "present" && !_ ? !0 : void 0,
        forceMount: !0,
        onMouseEnter: () => $(!0),
        onMouseLeave: () => $(!1),
        children: /* @__PURE__ */ c.jsx(Aa, { ...M("thumb") })
      }),
      /* @__PURE__ */ c.jsx(Xh, {
        ...M("corner"),
        "data-vertical-scrollbar-position": A || void 0,
        "data-hovered": O || void 0,
        "data-hidden": u === "never" || void 0
      })
    ]
  });
});
Tn.displayName = "@mantine/core/ScrollArea";
const xi = ie((e) => {
  const { children: t, classNames: n, styles: o, scrollbarSize: r, scrollHideDelay: s, type: a, dir: i, offsetScrollbars: l, overscrollBehavior: u, viewportRef: f, onScrollPositionChange: h, unstyled: d, variant: m, viewportProps: g, scrollbars: b, style: x, vars: w, onBottomReached: k, onTopReached: S, startScrollPosition: j, verticalScrollbarPosition: R, onOverflowChange: N, ...A } = Q("ScrollAreaAutosize", Gu, e), v = p.useRef(null), [P, O] = p.useState(null), $ = p.useCallback((E) => {
    O((D) => D === E ? D : E);
  }, []), _ = Xu([
    f,
    v,
    $
  ]), z = p.useRef(!1), V = p.useRef(!1), L = p.useEffectEvent(() => {
    const E = v.current;
    if (!E || !N) return;
    const D = E.scrollHeight > E.clientHeight;
    D !== z.current && (V.current ? N(D) : (V.current = !0, D && N(!0)), z.current = D);
  });
  return kn(N ? P : null, L), /* @__PURE__ */ c.jsx(ee, {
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
      children: /* @__PURE__ */ c.jsx(Tn, {
        classNames: n,
        styles: o,
        scrollHideDelay: s,
        scrollbarSize: r,
        type: a,
        dir: i,
        offsetScrollbars: l,
        overscrollBehavior: u,
        viewportRef: _,
        onScrollPositionChange: h,
        unstyled: d,
        variant: m,
        viewportProps: g,
        vars: w,
        scrollbars: b,
        onBottomReached: k,
        onTopReached: S,
        startScrollPosition: j,
        verticalScrollbarPosition: R,
        "data-autosize": "true",
        children: t
      })
    })
  });
});
Tn.classes = pi;
Tn.varsResolver = Ju;
xi.displayName = "@mantine/core/ScrollAreaAutosize";
xi.classes = pi;
Tn.Autosize = xi;
var Zu = { root: "m_515a97f8" };
const Si = ie((e) => {
  const t = Q("VisuallyHidden", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, attributes: l, ...u } = t, f = Me({
    name: "VisuallyHidden",
    classes: Zu,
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
Si.classes = Zu;
Si.displayName = "@mantine/core/VisuallyHidden";
function Zc(e, t, n, o) {
  return e === "center" || o === "center" ? { top: t } : e === "end" ? { bottom: n } : e === "start" ? { top: n } : {};
}
function Qc(e, t, n, o, r) {
  return e === "center" || o === "center" ? { left: t } : e === "end" ? { [r === "ltr" ? "right" : "left"]: n } : e === "start" ? { [r === "ltr" ? "left" : "right"]: n } : {};
}
const Rg = {
  bottom: "borderTopLeftRadius",
  left: "borderTopRightRadius",
  right: "borderBottomLeftRadius",
  top: "borderBottomRightRadius"
};
function Ng({ position: e, arrowSize: t, dir: n }) {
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
function Tg({ position: e, arrowSize: t, arrowOffset: n, arrowRadius: o, arrowPosition: r, arrowX: s, arrowY: a, dir: i }) {
  if (r === "merge") {
    const d = Ng({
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
    [Rg[l]]: o
  }, h = -t / 2;
  return l === "left" ? {
    ...f,
    ...Zc(u, a, n, r),
    right: h,
    borderLeftColor: "transparent",
    borderBottomColor: "transparent",
    clipPath: "polygon(100% 0, 0 0, 100% 100%)"
  } : l === "right" ? {
    ...f,
    ...Zc(u, a, n, r),
    left: h,
    borderRightColor: "transparent",
    borderTopColor: "transparent",
    clipPath: "polygon(0 100%, 0 0, 100% 100%)"
  } : l === "top" ? {
    ...f,
    ...Qc(u, s, n, r, i),
    bottom: h,
    borderTopColor: "transparent",
    borderLeftColor: "transparent",
    clipPath: "polygon(0 100%, 100% 100%, 100% 0)"
  } : l === "bottom" ? {
    ...f,
    ...Qc(u, s, n, r, i),
    top: h,
    borderBottomColor: "transparent",
    borderRightColor: "transparent",
    clipPath: "polygon(0 100%, 0 0, 100% 0)"
  } : {};
}
function Pg({ position: e, dir: t }) {
  const [n, o] = e.split("-");
  if (!o) return;
  const r = o === "start" && t === "ltr" || o === "end" && t === "rtl";
  if (n === "bottom") return r ? { borderTopLeftRadius: 0 } : { borderTopRightRadius: 0 };
  if (n === "top") return r ? { borderBottomLeftRadius: 0 } : { borderBottomRightRadius: 0 };
  if (n === "left") return o === "start" ? { borderTopRightRadius: 0 } : { borderBottomRightRadius: 0 };
  if (n === "right") return o === "start" ? { borderTopLeftRadius: 0 } : { borderBottomLeftRadius: 0 };
}
function Qu({ position: e, arrowSize: t, arrowOffset: n, arrowRadius: o, arrowPosition: r, visible: s, arrowX: a, arrowY: i, style: l, ...u }) {
  const { dir: f } = Eo();
  return s ? /* @__PURE__ */ c.jsx("div", {
    role: "presentation",
    ...u,
    style: {
      ...l,
      ...Tg({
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
Qu.displayName = "@mantine/core/FloatingArrow";
function Ag(e, t) {
  if (e === "rtl" && (t.includes("right") || t.includes("left"))) {
    const [n, o] = t.split("-"), r = n === "right" ? "left" : "right";
    return o === void 0 ? r : `${r}-${o}`;
  }
  return t;
}
const [Ig, Ci] = Jt("Popover component was not found in the tree");
function Mg({ childProps: e, disabled: t, opened: n, longPressDelay: o = 500, setReference: r, open: s }) {
  const a = p.useRef(!1), i = p.useRef(!1), l = p.useRef(null), u = p.useRef(t);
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
  }, h = no(e.onMouseDown, (g) => {
    t || g.button === 2 && g.stopPropagation();
  }), d = no(e.onContextMenu, (g) => {
    t || g.defaultPrevented || (g.preventDefault(), !i.current && (f(g.clientX, g.clientY, g.currentTarget), a.current && (i.current = !0)));
  }), m = _h((g) => {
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
    onMouseDown: h,
    onTouchStart: no(e.onTouchStart, m.onTouchStart),
    onTouchEnd: no(e.onTouchEnd, m.onTouchEnd),
    onTouchCancel: no(e.onTouchCancel, m.onTouchCancel),
    onTouchMove: no(e.onTouchMove, m.onTouchMove),
    style: t ? e.style : {
      ...e.style,
      WebkitTouchCallout: "none",
      WebkitUserSelect: "none",
      userSelect: "none"
    },
    "data-expanded": n ? !0 : void 0
  };
}
function ed(e) {
  const { children: t, disabled: n, longPressDelay: o } = Q("PopoverContextMenu", null, e), r = pr(t);
  if (!r) throw new Error("Popover.ContextMenu component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const s = Ci(), a = Mg({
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
ed.displayName = "@mantine/core/PopoverContextMenu";
function xs({ children: e, active: t = !0, refProp: n = "ref", innerRef: o }) {
  const r = jh(t), s = We(r, o), a = pr(e);
  return a ? p.cloneElement(a, { [n]: s }) : e;
}
function td(e) {
  return /* @__PURE__ */ c.jsx(Si, {
    tabIndex: -1,
    "data-autofocus": !0,
    ...e
  });
}
xs.displayName = "@mantine/core/FocusTrap";
td.displayName = "@mantine/core/FocusTrapInitialFocus";
xs.InitialFocus = td;
var nd = {
  dropdown: "m_38a85659",
  arrow: "m_a31dc6c1",
  overlay: "m_3d7bc908"
};
const ji = ie((e) => {
  const t = Q("PopoverDropdown", null, e), { className: n, style: o, vars: r, children: s, onKeyDownCapture: a, variant: i, classNames: l, styles: u, ref: f, ...h } = t, d = Ci(), { dir: m } = Eo(), g = d.arrowPosition === "merge" && d.withArrow ? Pg({
    position: d.placement,
    dir: m
  }) : void 0, b = vu({
    opened: d.opened,
    shouldReturnFocus: d.returnFocus
  }), x = d.withRoles ? {
    "aria-labelledby": d.getTargetId(),
    id: d.getDropdownId(),
    role: "dialog",
    tabIndex: -1
  } : {}, w = We(f, d.floating);
  return d.disabled ? null : /* @__PURE__ */ c.jsx(ci, {
    ...d.portalProps,
    withinPortal: d.withinPortal,
    children: /* @__PURE__ */ c.jsx(ls, {
      mounted: d.opened,
      ...d.transitionProps,
      transition: d.transitionProps?.transition || "fade",
      duration: d.transitionProps?.duration ?? 150,
      keepMounted: d.keepMounted,
      keepMountedMode: d.keepMountedMode,
      exitDuration: typeof d.transitionProps?.exitDuration == "number" ? d.transitionProps.exitDuration : d.transitionProps?.duration,
      children: (k) => /* @__PURE__ */ c.jsx(xs, {
        active: d.trapFocus && d.opened,
        innerRef: w,
        children: /* @__PURE__ */ c.jsxs(ee, {
          ...x,
          ...h,
          variant: i,
          onKeyDownCapture: mh(() => {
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
          children: [s, /* @__PURE__ */ c.jsx(Qu, {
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
ji.classes = nd;
ji.displayName = "@mantine/core/PopoverDropdown";
const Dg = {
  refProp: "ref",
  popupType: "dialog"
}, od = ie((e) => {
  const { children: t, refProp: n, popupType: o, ref: r, ...s } = Q("PopoverTarget", Dg, e), a = pr(t);
  if (!a) throw new Error("Popover.Target component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const i = s, l = Ci(), u = We(l.reference, ku(a), r), f = l.withRoles ? {
    "aria-haspopup": o,
    "aria-expanded": l.opened,
    "aria-controls": l.opened ? l.getDropdownId() : void 0,
    id: l.getTargetId()
  } : {}, h = a.props;
  return p.cloneElement(a, {
    ...i,
    ...f,
    ...l.targetProps,
    className: rn(l.targetProps.className, i.className, h.className),
    [n]: u,
    ...l.controlled ? null : { onClick: (d) => {
      l.onToggle(), h.onClick?.(d);
    } }
  });
});
od.displayName = "@mantine/core/PopoverTarget";
function Og(e) {
  if (e === void 0) return {
    shift: !0,
    flip: !0
  };
  const t = { ...e };
  return e.shift === void 0 && (t.shift = !0), e.flip === void 0 && (t.flip = !0), t;
}
function Lg(e, t, n, o) {
  const r = Og(e.middlewares), s = [cg(e.offset), pg()];
  if (r.flip && !n) {
    const a = typeof r.flip == "boolean" ? {} : r.flip, i = o ? {
      fallbackStrategy: "initialPlacement",
      ...a
    } : a;
    s.push(dg(i));
  }
  if (r.shift) {
    const a = typeof r.shift == "boolean" ? {} : r.shift;
    s.push(lg((i) => {
      const l = i.placement.startsWith("top") || i.placement.startsWith("bottom");
      return {
        limiter: ug(),
        padding: 5,
        ...e.width === "target" && l ? { mainAxis: !1 } : null,
        ...a
      };
    }));
  }
  return r.inline && s.push(typeof r.inline == "boolean" ? Xc() : Xc(r.inline)), s.push(hg({
    element: e.arrowRef,
    padding: e.arrowOffset
  })), (r.size || e.width === "target") && s.push(fg({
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
function $g(e) {
  const [t, n] = et({
    value: e.opened,
    defaultValue: e.defaultOpened,
    finalValue: !1,
    onChange: e.onChange
  }), o = p.useRef(t), r = p.useRef(!1), [s, a] = p.useState(null), i = e.preventPositionChangeWhenVisible !== !1, l = p.useRef(t);
  t !== l.current && (l.current = t, t && s !== null && a(null));
  const u = p.useRef(e.position);
  e.position !== u.current && (u.current = e.position, r.current = !1, s !== null && a(null));
  const f = p.useCallback(() => a(null), []), h = () => {
    t && !e.disabled && n(!1);
  }, d = () => {
    e.disabled || n(!t);
  }, m = Eg({
    open: t,
    strategy: e.strategy,
    placement: i ? s ?? e.position : e.position,
    middleware: Lg(e, () => m, i && s !== null, i),
    whileElementsMounted: e.keepMounted ? void 0 : qc
  });
  p.useEffect(() => {
    if (!e.keepMounted) return;
    const b = m.refs.reference.current, x = m.refs.floating.current;
    if (t && b && x) return qc(b, x, m.update);
  }, [
    e.keepMounted,
    t,
    m.update,
    m.elements.reference,
    m.elements.floating
  ]), Xo(() => {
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
  const g = p.useRef(m.placement);
  return Xo(() => {
    g.current !== m.placement && (g.current = m.placement, e.onPositionChange?.(m.placement));
  }, [m.placement]), jn(() => {
    t !== o.current && (t ? e.onOpen?.() : e.onClose?.()), o.current = t;
  }, [
    t,
    e.onClose,
    e.onOpen
  ]), {
    floating: m,
    controlled: typeof e.opened == "boolean",
    opened: t,
    onClose: h,
    onToggle: d,
    resetLockedPlacement: f
  };
}
const _g = {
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
  zIndex: ko("popover"),
  __staticSelector: "Popover",
  width: "max-content"
}, rd = _e((e, { radius: t, shadow: n }) => ({ dropdown: {
  "--popover-radius": t === void 0 ? void 0 : Ct(t),
  "--popover-shadow": au(n)
} }));
function qe(e) {
  const t = Q("Popover", _g, e), { children: n, position: o, offset: r, onPositionChange: s, opened: a, transitionProps: i, onExitTransitionEnd: l, onEnterTransitionEnd: u, width: f, middlewares: h, withArrow: d, arrowSize: m, arrowOffset: g, arrowRadius: b, arrowPosition: x, unstyled: w, classNames: k, styles: S, closeOnClickOutside: j, withinPortal: R, portalProps: N, closeOnEscape: A, clickOutsideEvents: v, trapFocus: P, onClose: O, onDismiss: $, onOpen: _, onChange: z, zIndex: V, radius: L, shadow: E, id: D, defaultOpened: I, __staticSelector: B, withRoles: M, disabled: F, returnFocus: U, variant: q, keepMounted: J, keepMountedMode: fe, vars: oe, floatingStrategy: ne, withOverlay: de, overlayProps: Y, hideDetached: K, attributes: ce, preventPositionChangeWhenVisible: xe, ...he } = t, Ee = Me({
    name: B,
    props: t,
    classes: nd,
    classNames: k,
    styles: S,
    unstyled: w,
    attributes: ce,
    rootSelector: "dropdown",
    vars: oe,
    varsResolver: rd
  }), { resolvedStyles: re } = fr({
    classNames: k,
    styles: S,
    props: t
  }), W = p.useRef(null), [H, X] = p.useState(null), [ue, Re] = p.useState(null), { dir: De } = Eo(), ye = si(), be = It(D), Ce = $g({
    middlewares: h,
    width: f,
    position: Ag(De, o),
    offset: typeof r == "number" ? r + (d ? m / 2 : 0) : r,
    arrowRef: W,
    arrowOffset: g,
    onPositionChange: s,
    opened: a,
    defaultOpened: I,
    onChange: z,
    onOpen: _,
    onClose: O,
    onDismiss: $,
    strategy: ne,
    disabled: F,
    preventPositionChangeWhenVisible: xe,
    keepMounted: J
  });
  gu(() => {
    j && (Ce.onClose(), $?.());
  }, v, [H, ue]);
  const Le = p.useCallback((yt) => {
    X(yt), Ce.floating.refs.setReference(yt);
  }, [Ce.floating.refs.setReference]), pe = p.useCallback((yt) => {
    Re(yt), Ce.floating.refs.setFloating(yt);
  }, [Ce.floating.refs.setFloating]), vt = p.useCallback(() => {
    i?.onExited?.(), l?.(), Ce.resetLockedPlacement();
  }, [
    i?.onExited,
    l,
    Ce.resetLockedPlacement
  ]), Te = p.useCallback(() => {
    i?.onEntered?.(), u?.();
  }, [i?.onEntered, u]);
  return /* @__PURE__ */ c.jsxs(Ig, {
    value: {
      returnFocus: U,
      disabled: F,
      controlled: Ce.controlled,
      reference: Le,
      floating: pe,
      x: Ce.floating.x,
      y: Ce.floating.y,
      arrowX: Ce.floating?.middlewareData?.arrow?.x,
      arrowY: Ce.floating?.middlewareData?.arrow?.y,
      opened: Ce.opened,
      arrowRef: W,
      transitionProps: {
        ...i,
        onExited: vt,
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
      withinPortal: R,
      portalProps: N,
      zIndex: V,
      radius: L,
      shadow: E,
      closeOnEscape: A,
      onDismiss: $,
      onClose: Ce.onClose,
      onToggle: Ce.onToggle,
      getTargetId: () => be,
      getDropdownId: () => `${be}-dropdown`,
      withRoles: M,
      targetProps: he,
      __staticSelector: B,
      classNames: k,
      styles: S,
      unstyled: w,
      variant: q,
      keepMounted: J,
      keepMountedMode: fe,
      getStyles: Ee,
      resolvedStyles: re,
      floatingStrategy: ne,
      referenceHidden: K && ye !== "test" ? Ce.floating.middlewareData.hide?.referenceHidden : !1
    },
    children: [n, de && /* @__PURE__ */ c.jsx(ls, {
      transition: "fade",
      mounted: Ce.opened,
      duration: i?.duration || 250,
      exitDuration: i?.exitDuration || 250,
      children: (yt) => /* @__PURE__ */ c.jsx(ci, {
        withinPortal: R,
        children: /* @__PURE__ */ c.jsx(du, {
          ...Y,
          ...Ee("overlay", {
            className: Y?.className,
            style: [yt, Y?.style]
          })
        })
      })
    })]
  });
}
qe.Target = od;
qe.Dropdown = ji;
qe.ContextMenu = ed;
qe.varsResolver = rd;
qe.displayName = "@mantine/core/Popover";
qe.extend = (e) => e;
qe.withProps = (e) => {
  const t = (n) => /* @__PURE__ */ c.jsx(qe, {
    ...e,
    ...n
  });
  return t.extend = qe.extend, t.displayName = `WithProps(${qe.displayName})`, t;
};
const [zg, cn] = Jt("ModalBase component was not found in tree");
function Fg({ opened: e, transitionDuration: t }) {
  const [n, o] = p.useState(e), r = p.useRef(-1), s = ai() ? 0 : t;
  return p.useEffect(() => (e ? (o(!0), window.clearTimeout(r.current)) : s === 0 ? o(!1) : r.current = window.setTimeout(() => o(!1), s), () => window.clearTimeout(r.current)), [e, s]), n;
}
function Bg({ id: e, transitionProps: t, opened: n, trapFocus: o, closeOnEscape: r, onClose: s, returnFocus: a, handledEscapeEvents: i }) {
  const l = It(e), [u, f] = p.useState(!1), [h, d] = p.useState(!1), m = typeof t?.duration == "number" ? t?.duration : 200, g = Fg({
    opened: n,
    transitionDuration: m
  });
  return Rh("keydown", (b) => {
    b.key === "Escape" && r && !b.isComposing && n && !i?.has(b) && b.target?.getAttribute("data-mantine-stop-propagation") !== "true" && (i?.add(b), s());
  }, { capture: !0 }), vu({
    opened: n,
    shouldReturnFocus: o && a
  }), {
    _id: l,
    titleMounted: u,
    bodyMounted: h,
    shouldLockScroll: g,
    setTitleMounted: f,
    setBodyMounted: d
  };
}
var Wt = function() {
  return Wt = Object.assign || function(t) {
    for (var n, o = 1, r = arguments.length; o < r; o++) {
      n = arguments[o];
      for (var s in n) Object.prototype.hasOwnProperty.call(n, s) && (t[s] = n[s]);
    }
    return t;
  }, Wt.apply(this, arguments);
};
function sd(e, t) {
  var n = {};
  for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++)
      t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
  return n;
}
function Vg(e, t, n) {
  if (n || arguments.length === 2) for (var o = 0, r = t.length, s; o < r; o++)
    (s || !(o in t)) && (s || (s = Array.prototype.slice.call(t, 0, o)), s[o] = t[o]);
  return e.concat(s || Array.prototype.slice.call(t));
}
var _r = "right-scroll-bar-position", zr = "width-before-scroll-bar", Hg = "with-scroll-bars-hidden", Ug = "--removed-body-scroll-bar-size";
function sa(e, t) {
  return typeof e == "function" ? e(t) : e && (e.current = t), e;
}
function Wg(e, t) {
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
var qg = typeof window < "u" ? p.useLayoutEffect : p.useEffect, el = /* @__PURE__ */ new WeakMap();
function Kg(e, t) {
  var n = Wg(null, function(o) {
    return e.forEach(function(r) {
      return sa(r, o);
    });
  });
  return qg(function() {
    var o = el.get(n);
    if (o) {
      var r = new Set(o), s = new Set(e), a = n.current;
      r.forEach(function(i) {
        s.has(i) || sa(i, null);
      }), s.forEach(function(i) {
        r.has(i) || sa(i, a);
      });
    }
    el.set(n, e);
  }, [e]), n;
}
function Yg(e) {
  return e;
}
function Xg(e, t) {
  t === void 0 && (t = Yg);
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
function Gg(e) {
  e === void 0 && (e = {});
  var t = Xg(null);
  return t.options = Wt({ async: !0, ssr: !1 }, e), t;
}
var ad = function(e) {
  var t = e.sideCar, n = sd(e, ["sideCar"]);
  if (!t)
    throw new Error("Sidecar: please provide `sideCar` property to import the right car");
  var o = t.read();
  if (!o)
    throw new Error("Sidecar medium not found");
  return p.createElement(o, Wt({}, n));
};
ad.isSideCarExport = !0;
function Jg(e, t) {
  return e.useMedium(t), ad;
}
var id = Gg(), aa = function() {
}, Ss = p.forwardRef(function(e, t) {
  var n = p.useRef(null), o = p.useState({
    onScrollCapture: aa,
    onWheelCapture: aa,
    onTouchMoveCapture: aa
  }), r = o[0], s = o[1], a = e.forwardProps, i = e.children, l = e.className, u = e.removeScrollBar, f = e.enabled, h = e.shards, d = e.sideCar, m = e.noRelative, g = e.noIsolation, b = e.inert, x = e.allowPinchZoom, w = e.as, k = w === void 0 ? "div" : w, S = e.gapMode, j = sd(e, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noRelative", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]), R = d, N = Kg([n, t]), A = Wt(Wt({}, j), r);
  return p.createElement(
    p.Fragment,
    null,
    f && p.createElement(R, { sideCar: id, removeScrollBar: u, shards: h, noRelative: m, noIsolation: g, inert: b, setCallbacks: s, allowPinchZoom: !!x, lockRef: n, gapMode: S }),
    a ? p.cloneElement(p.Children.only(i), Wt(Wt({}, A), { ref: N })) : p.createElement(k, Wt({}, A, { className: l, ref: N }), i)
  );
});
Ss.defaultProps = {
  enabled: !0,
  removeScrollBar: !0,
  inert: !1
};
Ss.classNames = {
  fullWidth: zr,
  zeroRight: _r
};
var Zg = function() {
  if (typeof __webpack_nonce__ < "u")
    return __webpack_nonce__;
};
function Qg() {
  if (!document)
    return null;
  var e = document.createElement("style");
  e.type = "text/css";
  var t = Zg();
  return t && e.setAttribute("nonce", t), e;
}
function ev(e, t) {
  e.styleSheet ? e.styleSheet.cssText = t : e.appendChild(document.createTextNode(t));
}
function tv(e) {
  var t = document.head || document.getElementsByTagName("head")[0];
  t.appendChild(e);
}
var nv = function() {
  var e = 0, t = null;
  return {
    add: function(n) {
      e == 0 && (t = Qg()) && (ev(t, n), tv(t)), e++;
    },
    remove: function() {
      e--, !e && t && (t.parentNode && t.parentNode.removeChild(t), t = null);
    }
  };
}, ov = function() {
  var e = nv();
  return function(t, n) {
    p.useEffect(function() {
      return e.add(t), function() {
        e.remove();
      };
    }, [t && n]);
  };
}, cd = function() {
  var e = ov(), t = function(n) {
    var o = n.styles, r = n.dynamic;
    return e(o, r), null;
  };
  return t;
}, rv = {
  left: 0,
  top: 0,
  right: 0,
  gap: 0
}, ia = function(e) {
  return parseInt(e || "", 10) || 0;
}, sv = function(e) {
  var t = window.getComputedStyle(document.body), n = t[e === "padding" ? "paddingLeft" : "marginLeft"], o = t[e === "padding" ? "paddingTop" : "marginTop"], r = t[e === "padding" ? "paddingRight" : "marginRight"];
  return [ia(n), ia(o), ia(r)];
}, av = function(e) {
  if (e === void 0 && (e = "margin"), typeof window > "u")
    return rv;
  var t = sv(e), n = document.documentElement.clientWidth, o = window.innerWidth;
  return {
    left: t[0],
    top: t[1],
    right: t[2],
    gap: Math.max(0, o - n + t[2] - t[0])
  };
}, iv = cd(), po = "data-scroll-locked", cv = function(e, t, n, o) {
  var r = e.left, s = e.top, a = e.right, i = e.gap;
  return n === void 0 && (n = "margin"), `
  .`.concat(Hg, ` {
   overflow: hidden `).concat(o, `;
   padding-right: `).concat(i, "px ").concat(o, `;
  }
  body[`).concat(po, `] {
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
  
  .`).concat(_r, ` {
    right: `).concat(i, "px ").concat(o, `;
  }
  
  .`).concat(zr, ` {
    margin-right: `).concat(i, "px ").concat(o, `;
  }
  
  .`).concat(_r, " .").concat(_r, ` {
    right: 0 `).concat(o, `;
  }
  
  .`).concat(zr, " .").concat(zr, ` {
    margin-right: 0 `).concat(o, `;
  }
  
  body[`).concat(po, `] {
    `).concat(Ug, ": ").concat(i, `px;
  }
`);
}, tl = function() {
  var e = parseInt(document.body.getAttribute(po) || "0", 10);
  return isFinite(e) ? e : 0;
}, lv = function() {
  p.useEffect(function() {
    return document.body.setAttribute(po, (tl() + 1).toString()), function() {
      var e = tl() - 1;
      e <= 0 ? document.body.removeAttribute(po) : document.body.setAttribute(po, e.toString());
    };
  }, []);
}, uv = function(e) {
  var t = e.noRelative, n = e.noImportant, o = e.gapMode, r = o === void 0 ? "margin" : o;
  lv();
  var s = p.useMemo(function() {
    return av(r);
  }, [r]);
  return p.createElement(iv, { styles: cv(s, !t, r, n ? "" : "!important") });
}, Oa = !1;
if (typeof window < "u")
  try {
    var Ir = Object.defineProperty({}, "passive", {
      get: function() {
        return Oa = !0, !0;
      }
    });
    window.addEventListener("test", Ir, Ir), window.removeEventListener("test", Ir, Ir);
  } catch {
    Oa = !1;
  }
var oo = Oa ? { passive: !1 } : !1, dv = function(e) {
  return e.tagName === "TEXTAREA";
}, ld = function(e, t) {
  if (!(e instanceof Element))
    return !1;
  var n = window.getComputedStyle(e);
  return (
    // not-not-scrollable
    n[t] !== "hidden" && // contains scroll inside self
    !(n.overflowY === n.overflowX && !dv(e) && n[t] === "visible")
  );
}, fv = function(e) {
  return ld(e, "overflowY");
}, pv = function(e) {
  return ld(e, "overflowX");
}, nl = function(e, t) {
  var n = t.ownerDocument, o = t;
  do {
    typeof ShadowRoot < "u" && o instanceof ShadowRoot && (o = o.host);
    var r = ud(e, o);
    if (r) {
      var s = dd(e, o), a = s[1], i = s[2];
      if (a > i)
        return !0;
    }
    o = o.parentNode;
  } while (o && o !== n.body);
  return !1;
}, hv = function(e) {
  var t = e.scrollTop, n = e.scrollHeight, o = e.clientHeight;
  return [
    t,
    n,
    o
  ];
}, mv = function(e) {
  var t = e.scrollLeft, n = e.scrollWidth, o = e.clientWidth;
  return [
    t,
    n,
    o
  ];
}, ud = function(e, t) {
  return e === "v" ? fv(t) : pv(t);
}, dd = function(e, t) {
  return e === "v" ? hv(t) : mv(t);
}, gv = function(e, t) {
  return e === "h" && t === "rtl" ? -1 : 1;
}, vv = function(e, t, n, o, r) {
  var s = gv(e, window.getComputedStyle(t).direction), a = s * o, i = n.target, l = t.contains(i), u = !1, f = a > 0, h = 0, d = 0;
  do {
    if (!i)
      break;
    var m = dd(e, i), g = m[0], b = m[1], x = m[2], w = b - x - s * g;
    (g || w) && ud(e, i) && (h += w, d += g);
    var k = i.parentNode;
    i = k && k.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? k.host : k;
  } while (
    // portaled content
    !l && i !== document.body || // self content
    l && (t.contains(i) || t === i)
  );
  return (f && Math.abs(h) < 1 || !f && Math.abs(d) < 1) && (u = !0), u;
}, Mr = function(e) {
  return "changedTouches" in e ? [e.changedTouches[0].clientX, e.changedTouches[0].clientY] : [0, 0];
}, ol = function(e) {
  return [e.deltaX, e.deltaY];
}, rl = function(e) {
  return e && "current" in e ? e.current : e;
}, yv = function(e, t) {
  return e[0] === t[0] && e[1] === t[1];
}, bv = function(e) {
  return `
  .block-interactivity-`.concat(e, ` {pointer-events: none;}
  .allow-interactivity-`).concat(e, ` {pointer-events: all;}
`);
}, wv = 0, ro = [];
function xv(e) {
  var t = p.useRef([]), n = p.useRef([0, 0]), o = p.useRef(), r = p.useState(wv++)[0], s = p.useState(cd)[0], a = p.useRef(e);
  p.useEffect(function() {
    a.current = e;
  }, [e]), p.useEffect(function() {
    if (e.inert) {
      document.body.classList.add("block-interactivity-".concat(r));
      var b = Vg([e.lockRef.current], (e.shards || []).map(rl), !0).filter(Boolean);
      return b.forEach(function(x) {
        return x.classList.add("allow-interactivity-".concat(r));
      }), function() {
        document.body.classList.remove("block-interactivity-".concat(r)), b.forEach(function(x) {
          return x.classList.remove("allow-interactivity-".concat(r));
        });
      };
    }
  }, [e.inert, e.lockRef.current, e.shards]);
  var i = p.useCallback(function(b, x) {
    if ("touches" in b && b.touches.length === 2 || b.type === "wheel" && b.ctrlKey)
      return !a.current.allowPinchZoom;
    var w = Mr(b), k = n.current, S = "deltaX" in b ? b.deltaX : k[0] - w[0], j = "deltaY" in b ? b.deltaY : k[1] - w[1], R, N = b.target, A = Math.abs(S) > Math.abs(j) ? "h" : "v";
    if ("touches" in b && A === "h" && N.type === "range")
      return !1;
    var v = window.getSelection(), P = v && v.anchorNode, O = P ? P === N || P.contains(N) : !1;
    if (O)
      return !1;
    var $ = nl(A, N);
    if (!$)
      return !0;
    if ($ ? R = A : (R = A === "v" ? "h" : "v", $ = nl(A, N)), !$)
      return !1;
    if (!o.current && "changedTouches" in b && (S || j) && (o.current = R), !R)
      return !0;
    var _ = o.current || R;
    return vv(_, x, b, _ === "h" ? S : j);
  }, []), l = p.useCallback(function(b) {
    var x = b;
    if (!(!ro.length || ro[ro.length - 1] !== s)) {
      var w = "deltaY" in x ? ol(x) : Mr(x), k = t.current.filter(function(R) {
        return R.name === x.type && (R.target === x.target || x.target === R.shadowParent) && yv(R.delta, w);
      })[0];
      if (k && k.should) {
        x.cancelable && x.preventDefault();
        return;
      }
      if (!k) {
        var S = (a.current.shards || []).map(rl).filter(Boolean).filter(function(R) {
          return R.contains(x.target);
        }), j = S.length > 0 ? i(x, S[0]) : !a.current.noIsolation;
        j && x.cancelable && x.preventDefault();
      }
    }
  }, []), u = p.useCallback(function(b, x, w, k) {
    var S = { name: b, delta: x, target: w, should: k, shadowParent: Sv(w) };
    t.current.push(S), setTimeout(function() {
      t.current = t.current.filter(function(j) {
        return j !== S;
      });
    }, 1);
  }, []), f = p.useCallback(function(b) {
    n.current = Mr(b), o.current = void 0;
  }, []), h = p.useCallback(function(b) {
    u(b.type, ol(b), b.target, i(b, e.lockRef.current));
  }, []), d = p.useCallback(function(b) {
    u(b.type, Mr(b), b.target, i(b, e.lockRef.current));
  }, []);
  p.useEffect(function() {
    return ro.push(s), e.setCallbacks({
      onScrollCapture: h,
      onWheelCapture: h,
      onTouchMoveCapture: d
    }), document.addEventListener("wheel", l, oo), document.addEventListener("touchmove", l, oo), document.addEventListener("touchstart", f, oo), function() {
      ro = ro.filter(function(b) {
        return b !== s;
      }), document.removeEventListener("wheel", l, oo), document.removeEventListener("touchmove", l, oo), document.removeEventListener("touchstart", f, oo);
    };
  }, []);
  var m = e.removeScrollBar, g = e.inert;
  return p.createElement(
    p.Fragment,
    null,
    g ? p.createElement(s, { styles: bv(r) }) : null,
    m ? p.createElement(uv, { noRelative: e.noRelative, gapMode: e.gapMode }) : null
  );
}
function Sv(e) {
  for (var t = null; e !== null; )
    e instanceof ShadowRoot && (t = e.host, e = e.host), e = e.parentNode;
  return t;
}
const Cv = Jg(id, xv);
var fd = p.forwardRef(function(e, t) {
  return p.createElement(Ss, Wt({}, e, { ref: t, sideCar: Cv }));
});
fd.classNames = Ss.classNames;
function pd({ keepMounted: e, keepMountedMode: t = "activity", opened: n, onClose: o, id: r, transitionProps: s, onExitTransitionEnd: a, onEnterTransitionEnd: i, trapFocus: l, closeOnEscape: u, returnFocus: f, closeOnClickOutside: h, withinPortal: d, portalProps: m, lockScroll: g, children: b, zIndex: x, shadow: w, padding: k, __vars: S, unstyled: j, removeScrollProps: R, __handledEscapeEvents: N, ...A }) {
  const { _id: v, titleMounted: P, bodyMounted: O, shouldLockScroll: $, setTitleMounted: _, setBodyMounted: z } = Bg({
    id: r,
    transitionProps: s,
    opened: n,
    trapFocus: l,
    closeOnEscape: u,
    onClose: o,
    returnFocus: f,
    handledEscapeEvents: N
  }), { key: V, ...L } = R || {};
  return /* @__PURE__ */ c.jsx(ci, {
    ...m,
    withinPortal: d,
    children: /* @__PURE__ */ c.jsx(zg, {
      value: {
        opened: n,
        onClose: o,
        closeOnClickOutside: h,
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
        bodyMounted: O,
        setTitleMounted: _,
        setBodyMounted: z,
        trapFocus: l,
        closeOnEscape: u,
        zIndex: x,
        unstyled: j
      },
      children: /* @__PURE__ */ c.jsx(fd, {
        enabled: $ && g,
        ...L,
        children: /* @__PURE__ */ c.jsx(ee, {
          ...A,
          id: v,
          __vars: {
            ...S,
            "--mb-z-index": (x || ko("modal")).toString(),
            "--mb-shadow": au(w),
            "--mb-padding": Go(k)
          },
          children: b
        })
      }, V)
    })
  });
}
pd.displayName = "@mantine/core/ModalBase";
function jv() {
  const e = cn();
  return p.useEffect(() => (e.setBodyMounted(!0), () => e.setBodyMounted(!1)), []), e.getBodyId();
}
var vo = {
  title: "m_615af6c9",
  header: "m_b5489c3c",
  inner: "m_60c222c7",
  content: "m_fd1ab0aa",
  close: "m_606cb269",
  body: "m_5df29311"
};
function hd({ className: e, ...t }) {
  const n = jv(), o = cn();
  return /* @__PURE__ */ c.jsx(ee, {
    id: n,
    className: rn({ [vo.body]: !o.unstyled }, e),
    ...t
  });
}
hd.displayName = "@mantine/core/ModalBaseBody";
function md({ className: e, onClick: t, ...n }) {
  const o = cn();
  return /* @__PURE__ */ c.jsx(fs, {
    ...n,
    onClick: (r) => {
      o.onClose(), t?.(r);
    },
    className: rn({ [vo.close]: !o.unstyled }, e),
    unstyled: o.unstyled
  });
}
md.displayName = "@mantine/core/ModalBaseCloseButton";
function gd({ transitionProps: e, className: t, innerProps: n, onKeyDown: o, style: r, ref: s, ...a }) {
  const i = cn();
  return /* @__PURE__ */ c.jsx(ls, {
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
      className: rn({ [vo.inner]: !i.unstyled }, n.className),
      children: /* @__PURE__ */ c.jsx(xs, {
        active: i.opened && i.trapFocus,
        innerRef: s,
        children: /* @__PURE__ */ c.jsx(On, {
          ...a,
          component: "section",
          role: "dialog",
          tabIndex: -1,
          "aria-modal": !0,
          "aria-describedby": i.bodyMounted ? i.getBodyId() : void 0,
          "aria-labelledby": i.titleMounted ? i.getTitleId() : void 0,
          style: [r, l],
          className: rn({ [vo.content]: !i.unstyled }, t),
          unstyled: i.unstyled,
          children: a.children
        })
      })
    })
  });
}
gd.displayName = "@mantine/core/ModalBaseContent";
function vd({ className: e, ...t }) {
  const n = cn();
  return /* @__PURE__ */ c.jsx(ee, {
    component: "header",
    className: rn({ [vo.header]: !n.unstyled }, e),
    ...t
  });
}
vd.displayName = "@mantine/core/ModalBaseHeader";
const kv = {
  duration: 200,
  timingFunction: "ease",
  transition: "fade"
};
function Ev(e) {
  const t = cn();
  return {
    ...kv,
    ...t.transitionProps,
    ...e
  };
}
function yd({ onClick: e, transitionProps: t, style: n, visible: o, ...r }) {
  const s = cn(), a = Ev(t);
  return /* @__PURE__ */ c.jsx(ls, {
    mounted: o !== void 0 ? o : s.opened,
    ...a,
    transition: "fade",
    children: (i) => /* @__PURE__ */ c.jsx(du, {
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
yd.displayName = "@mantine/core/ModalBaseOverlay";
function Rv() {
  const e = cn();
  return p.useEffect(() => (e.setTitleMounted(!0), () => e.setTitleMounted(!1)), []), e.getTitleId();
}
function bd({ className: e, ...t }) {
  const n = Rv(), o = cn();
  return /* @__PURE__ */ c.jsx(ee, {
    component: "h2",
    className: rn({ [vo.title]: !o.unstyled }, e),
    id: n,
    ...t
  });
}
bd.displayName = "@mantine/core/ModalBaseTitle";
function Nv({ children: e }) {
  return /* @__PURE__ */ c.jsx(c.Fragment, { children: e });
}
const Tv = {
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
var wd = { root: "m_8bffd616" };
const $n = iu((e) => {
  const t = Q("Flex", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, gap: l, rowGap: u, columnGap: f, align: h, justify: d, wrap: m, direction: g, attributes: b, ...x } = t, w = Me({
    name: "Flex",
    classes: wd,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: b,
    vars: i
  }), k = dr(), S = Yp(), j = Xp({
    styleProps: {
      gap: l,
      rowGap: u,
      columnGap: f,
      align: h,
      justify: d,
      wrap: m,
      direction: g
    },
    theme: k,
    data: Tv
  }), R = Gp(), N = R && j.hasResponsiveStyles ? Jp(j.styles, j.media) : S;
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [j.hasResponsiveStyles && /* @__PURE__ */ c.jsx(Zp, {
    selector: `.${N}`,
    styles: j.styles,
    media: j.media,
    deduplicate: R
  }), /* @__PURE__ */ c.jsx(ee, {
    ...w("root", {
      className: N,
      style: Qp(j.inlineStyles)
    }),
    ...x
  })] });
});
$n.classes = wd;
$n.displayName = "@mantine/core/Flex";
function Pv(e, t) {
  if (!t || !e) return !1;
  let n = t.parentNode;
  for (; n != null; ) {
    if (n === e) return !0;
    n = n.parentNode;
  }
  return !1;
}
function Av({ target: e, parent: t, ref: n, displayAfterTransitionEnd: o, onTransitionStart: r, onTransitionEnd: s }) {
  const a = p.useRef(-1), i = p.useRef(e), [l, u] = p.useState(!1), [f, h] = p.useState(typeof o == "boolean" ? o : !1), d = () => {
    if (!e || !t || !n.current) return;
    const x = e.getBoundingClientRect(), w = t.getBoundingClientRect(), k = t.offsetWidth === 0 ? 1 : w.width / t.offsetWidth, S = t.offsetHeight === 0 ? 1 : w.height / t.offsetHeight, j = window.getComputedStyle(e), R = window.getComputedStyle(t), N = vn(j.borderTopWidth) + vn(R.borderTopWidth), A = vn(j.borderLeftWidth) + vn(R.borderLeftWidth), v = {
      top: (x.top - w.top) / S - N,
      left: (x.left - w.left) / k - A,
      width: x.width / k,
      height: x.height / S
    };
    n.current.style.transform = `translateY(${v.top}px) translateX(${v.left}px)`, n.current.style.width = `${v.width}px`, n.current.style.height = `${v.height}px`;
  }, m = () => {
    window.clearTimeout(a.current), n.current && (n.current.style.transitionDuration = "0ms"), d(), a.current = window.setTimeout(() => {
      n.current && (n.current.style.transitionDuration = "");
    }, 30);
  }, g = p.useRef(null), b = p.useRef(null);
  return p.useEffect(() => {
    if (l && i.current !== e && r && r(), i.current = e, d(), e)
      return g.current = new ResizeObserver(m), g.current.observe(e), t && (b.current = new ResizeObserver(m), b.current.observe(t)), () => {
        g.current?.disconnect(), b.current?.disconnect();
      };
  }, [t, e]), p.useEffect(() => {
    if (t) {
      const x = (w) => {
        Pv(w.target, t) && (m(), h(!1));
      };
      return t.addEventListener("transitionend", x), () => {
        t.removeEventListener("transitionend", x);
      };
    }
  }, [t]), p.useEffect(() => {
    if (n.current && s) {
      const x = (w) => {
        w.propertyName === "transform" && s();
      };
      return n.current.addEventListener("transitionend", x), () => {
        n.current?.removeEventListener("transitionend", x);
      };
    }
  }, [s]), Ph(() => {
    Cu() !== "test" && u(!0);
  }, 20, { autoInvoke: !0 }), Dh((x) => {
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
var xd = { root: "m_96b553a6" };
const Sd = _e((e, { transitionDuration: t }, { shouldReduceMotion: n }) => ({ root: { "--transition-duration": e.respectReducedMotion && n ? "0ms" : typeof t == "number" ? `${t}ms` : t || "150ms" } })), Cs = ie((e) => {
  const t = Q("FloatingIndicator", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, target: l, parent: u, transitionDuration: f, mod: h, displayAfterTransitionEnd: d, onTransitionStart: m, onTransitionEnd: g, attributes: b, ref: x, ...w } = t, k = ai(), S = Me({
    name: "FloatingIndicator",
    classes: xd,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: b,
    vars: i,
    varsResolver: Sd,
    stylesCtx: { shouldReduceMotion: k }
  }), j = p.useRef(null), { initialized: R, hidden: N } = Av({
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
      initialized: R,
      hidden: N
    }, h],
    ...S("root"),
    ...w
  });
});
Cs.displayName = "@mantine/core/FloatingIndicator";
Cs.classes = xd;
Cs.varsResolver = Sd;
const [Iv, ki] = Jt("Accordion component was not found in the tree");
function Ei({ style: e, size: t = 16, ...n }) {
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
Ei.displayName = "@mantine/core/AccordionChevron";
const [Mv, Cd] = Jt("Accordion.Item component was not found in the tree");
var mr = {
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
const Ri = ie((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, chevron: a, icon: i, onClick: l, onKeyDown: u, children: f, disabled: h, mod: d, ...m } = Q("AccordionControl", null, e), { value: g } = Cd(), b = ki(), x = b.isItemActive(g), w = typeof b.order == "number", k = `h${b.order}`, S = /* @__PURE__ */ c.jsxs(zn, {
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
        disabled: h
      },
      d
    ],
    onClick: (j) => {
      l?.(j), b.onChange(g);
    },
    type: "button",
    disabled: h,
    "aria-expanded": x,
    "aria-controls": b.getRegionId(g),
    id: b.getControlId(g),
    onKeyDown: mu({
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
    children: S
  }) : S;
});
Ri.displayName = "@mantine/core/AccordionControl";
Ri.classes = mr;
const Ni = ie((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, value: a, mod: i, ...l } = Q("AccordionItem", null, e), u = ki();
  return /* @__PURE__ */ c.jsx(Mv, {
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
Ni.displayName = "@mantine/core/AccordionItem";
Ni.classes = mr;
const Ti = ie((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: a, keepMounted: i, keepMountedMode: l, ...u } = Q("AccordionPanel", null, e), { value: f } = Cd(), h = ki();
  return /* @__PURE__ */ c.jsx(Eu, {
    ...h.getStyles("panel", {
      className: n,
      classNames: t,
      style: o,
      styles: r
    }),
    expanded: h.isItemActive(f),
    transitionDuration: h.transitionDuration ?? 200,
    role: "region",
    id: h.getRegionId(f),
    "aria-labelledby": h.getControlId(f),
    keepMounted: i ?? h.keepMounted,
    keepMountedMode: l ?? h.keepMountedMode,
    ...u,
    children: /* @__PURE__ */ c.jsx("div", {
      ...h.getStyles("content", {
        classNames: t,
        styles: r
      }),
      children: a
    })
  });
});
Ti.displayName = "@mantine/core/AccordionPanel";
Ti.classes = mr;
const Dv = {
  multiple: !1,
  loop: !0,
  disableChevronRotation: !1,
  disableCollapse: !1,
  chevronPosition: "right",
  variant: "default",
  chevronSize: "auto",
  chevronIconSize: 16,
  keepMountedMode: "activity"
}, jd = _e((e, { transitionDuration: t, chevronSize: n, radius: o }) => ({ root: {
  "--accordion-transition-duration": t === void 0 ? void 0 : `${t}ms`,
  "--accordion-chevron-size": n === void 0 ? void 0 : Ie(n),
  "--accordion-radius": o === void 0 ? void 0 : Ct(o)
} })), Ae = Rn((e) => {
  const t = Q("Accordion", Dv, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, children: l, multiple: u, value: f, defaultValue: h, onChange: d, id: m, loop: g, transitionDuration: b, disableChevronRotation: x, disableCollapse: w, chevronPosition: k, chevronSize: S, order: j, chevron: R, variant: N, radius: A, chevronIconSize: v, attributes: P, keepMounted: O, keepMountedMode: $, ..._ } = t, z = It(m), [V, L] = et({
    value: f,
    defaultValue: h,
    finalValue: u ? [] : null,
    onChange: d
  }), E = (B) => Array.isArray(V) ? V.includes(B) : B === V, D = (B) => {
    if (!Array.isArray(V) && w && B === V) return;
    const M = Array.isArray(V) ? V.includes(B) ? V.filter((F) => F !== B) : [...V, B] : B === V ? null : B;
    L(M);
  }, I = Me({
    name: "Accordion",
    classes: mr,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: P,
    vars: i,
    varsResolver: jd
  });
  return /* @__PURE__ */ c.jsx(Iv, {
    value: {
      isItemActive: E,
      onChange: D,
      getControlId: Kr(`${z}-control`, "Accordion.Item component was rendered with invalid value or without value"),
      getRegionId: Kr(`${z}-panel`, "Accordion.Item component was rendered with invalid value or without value"),
      chevron: R === null ? null : R || /* @__PURE__ */ c.jsx(Ei, { size: v }),
      transitionDuration: b,
      disableChevronRotation: x,
      chevronPosition: k,
      order: j,
      loop: g,
      getStyles: I,
      variant: N,
      unstyled: a,
      keepMounted: O,
      keepMountedMode: $
    },
    children: /* @__PURE__ */ c.jsx(ee, {
      ...I("root"),
      id: z,
      ..._,
      variant: N,
      "data-accordion": !0,
      children: l
    })
  });
});
Ae.classes = mr;
Ae.varsResolver = jd;
Ae.displayName = "@mantine/core/Accordion";
Ae.Item = Ni;
Ae.Panel = Ti;
Ae.Control = Ri;
Ae.Chevron = Ei;
var kd = {
  root: "m_66836ed3",
  wrapper: "m_a5d60502",
  body: "m_667c2793",
  title: "m_6a03f287",
  label: "m_698f4f23",
  icon: "m_667f2a6a",
  message: "m_7fa78076",
  closeButton: "m_87f54839"
};
const Ed = _e((e, { radius: t, color: n, variant: o, autoContrast: r }) => {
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
}), js = ie((e) => {
  const t = Q("Alert", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, radius: l, color: u, title: f, children: h, id: d, icon: m, withCloseButton: g, onClose: b, closeButtonLabel: x, variant: w, autoContrast: k, role: S, attributes: j, ...R } = t, N = Me({
    name: "Alert",
    classes: kd,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: j,
    vars: i,
    varsResolver: Ed
  }), A = It(d), v = f && `${A}-title` || void 0, P = `${A}-body`;
  return /* @__PURE__ */ c.jsx(ee, {
    id: A,
    ...N("root", { variant: w }),
    variant: w,
    ...R,
    role: S || "alert",
    "aria-describedby": h ? P : void 0,
    "aria-labelledby": f ? v : void 0,
    children: /* @__PURE__ */ c.jsxs("div", {
      ...N("wrapper"),
      children: [
        m && /* @__PURE__ */ c.jsx("div", {
          ...N("icon"),
          children: m
        }),
        /* @__PURE__ */ c.jsxs("div", {
          ...N("body"),
          children: [f && /* @__PURE__ */ c.jsx("div", {
            ...N("title"),
            "data-with-close-button": g || void 0,
            children: /* @__PURE__ */ c.jsx("span", {
              id: v,
              ...N("label"),
              children: f
            })
          }), h && /* @__PURE__ */ c.jsx("div", {
            id: P,
            ...N("message"),
            "data-variant": w,
            children: h
          })]
        }),
        g && /* @__PURE__ */ c.jsx(fs, {
          ...N("closeButton"),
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
js.classes = kd;
js.varsResolver = Ed;
js.displayName = "@mantine/core/Alert";
function Rd(e) {
  return typeof e == "string" ? {
    value: e,
    label: e
  } : typeof e == "object" && "value" in e && !("label" in e) ? {
    value: e.value,
    label: `${e.value}`,
    disabled: e.disabled
  } : typeof e == "object" && "group" in e ? {
    group: e.group,
    items: e.items.map((t) => Rd(t))
  } : typeof e == "number" || typeof e == "bigint" || typeof e == "boolean" ? {
    value: e,
    label: `${e}`
  } : e;
}
function Nd(e) {
  return e ? e.map((t) => Rd(t)) : [];
}
function Td(e) {
  return e.reduce((t, n) => "group" in n ? {
    ...t,
    ...Td(n.items)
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
const Ov = { error: null }, Pd = _e((e, { size: t, color: n }) => ({ chevron: {
  "--combobox-chevron-size": Fe(t, "combobox-chevron-size"),
  "--combobox-chevron-color": n ? it(n, e) : void 0
} })), gr = ie((e) => {
  const t = Q("ComboboxChevron", Ov, e), { size: n, error: o, style: r, className: s, classNames: a, styles: i, unstyled: l, vars: u, attributes: f, mod: h, ...d } = t, m = Me({
    name: "ComboboxChevron",
    classes: ft,
    props: t,
    style: r,
    className: s,
    classNames: a,
    styles: i,
    unstyled: l,
    vars: u,
    varsResolver: Pd,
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
      h
    ],
    children: /* @__PURE__ */ c.jsx("path", {
      d: "M4.93179 5.43179C4.75605 5.60753 4.75605 5.89245 4.93179 6.06819C5.10753 6.24392 5.39245 6.24392 5.56819 6.06819L7.49999 4.13638L9.43179 6.06819C9.60753 6.24392 9.89245 6.24392 10.0682 6.06819C10.2439 5.89245 10.2439 5.60753 10.0682 5.43179L7.81819 3.18179C7.73379 3.0974 7.61933 3.04999 7.49999 3.04999C7.38064 3.04999 7.26618 3.0974 7.18179 3.18179L4.93179 5.43179ZM10.0682 9.56819C10.2439 9.39245 10.2439 9.10753 10.0682 8.93179C9.89245 8.75606 9.60753 8.75606 9.43179 8.93179L7.49999 10.8636L5.56819 8.93179C5.39245 8.75606 5.10753 8.75606 4.93179 8.93179C4.75605 9.10753 4.75605 9.39245 4.93179 9.56819L7.18179 11.8182C7.35753 11.9939 7.64245 11.9939 7.81819 11.8182L10.0682 9.56819Z",
      fill: "currentColor",
      fillRule: "evenodd",
      clipRule: "evenodd"
    })
  });
});
gr.classes = ft;
gr.varsResolver = Pd;
gr.displayName = "@mantine/core/ComboboxChevron";
const [Lv, kt] = Jt("Combobox component was not found in tree");
function Ad({ onMouseDown: e, onClick: t, onClear: n, ...o }) {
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
Ad.displayName = "@mantine/core/ComboboxClearButton";
const Pi = ie((e) => {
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
Pi.classes = ft;
Pi.displayName = "@mantine/core/ComboboxDropdown";
const $v = { refProp: "ref" }, Id = ie((e) => {
  const { children: t, refProp: n, ref: o } = Q("ComboboxDropdownTarget", $v, e);
  if (kt(), !uu(t)) throw new Error("Combobox.DropdownTarget component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  return /* @__PURE__ */ c.jsx(qe.Target, {
    ref: o,
    refProp: n,
    children: t
  });
});
Id.displayName = "@mantine/core/ComboboxDropdownTarget";
const Ai = ie((e) => {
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
Ai.classes = ft;
Ai.displayName = "@mantine/core/ComboboxEmpty";
function Ii({ onKeyDown: e, onClick: t, withKeyboardNavigation: n, withAriaAttributes: o, withExpandedAttribute: r, targetType: s, autoComplete: a }) {
  const i = kt(), [l, u] = p.useState(null), f = (m) => {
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
const _v = {
  refProp: "ref",
  targetType: "input",
  withKeyboardNavigation: !0,
  withAriaAttributes: !0,
  withExpandedAttribute: !1,
  autoComplete: "off"
}, Md = ie((e) => {
  const { children: t, refProp: n, withKeyboardNavigation: o, withAriaAttributes: r, withExpandedAttribute: s, targetType: a, autoComplete: i, ref: l, ...u } = Q("ComboboxEventsTarget", _v, e), f = pr(t);
  if (!f) throw new Error("Combobox.EventsTarget component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const h = kt(), d = Ii({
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
    [n]: We(l, h.store.targetRef, ku(f))
  });
});
Md.displayName = "@mantine/core/ComboboxEventsTarget";
const Mi = ie((e) => {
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
Mi.classes = ft;
Mi.displayName = "@mantine/core/ComboboxFooter";
const Di = ie((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: a, label: i, id: l, ...u } = Q("ComboboxGroup", null, e), f = kt(), h = It(l), d = i != null && i !== !1 && i !== "";
  return /* @__PURE__ */ c.jsxs(ee, {
    role: "group",
    "aria-labelledby": d ? h : void 0,
    ...f.getStyles("group", {
      className: n,
      classNames: t,
      style: o,
      styles: r
    }),
    ...u,
    children: [d && /* @__PURE__ */ c.jsx("div", {
      id: h,
      ...f.getStyles("groupLabel", {
        classNames: t,
        styles: r
      }),
      children: i
    }), a]
  });
});
Di.classes = ft;
Di.displayName = "@mantine/core/ComboboxGroup";
const Oi = ie((e) => {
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
Oi.classes = ft;
Oi.displayName = "@mantine/core/ComboboxHeader";
function Dd({ value: e, valuesDivider: t = ",", ...n }) {
  return /* @__PURE__ */ c.jsx("input", {
    type: "hidden",
    value: Array.isArray(e) ? e.join(t) : e ? `${e}` : "",
    ...n
  });
}
Dd.displayName = "@mantine/core/ComboboxHiddenInput";
const Li = ie((e) => {
  const t = Q("ComboboxOption", null, e), { classNames: n, className: o, style: r, styles: s, vars: a, onClick: i, id: l, active: u, onMouseDown: f, onMouseOver: h, disabled: d, selected: m, mod: g, ...b } = t, x = kt(), w = p.useId(), k = l || w;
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
    onClick: (S) => {
      d ? S.preventDefault() : (x.onOptionSubmit?.(t.value, t), i?.(S));
    },
    onMouseDown: (S) => {
      S.preventDefault(), f?.(S);
    },
    onMouseOver: (S) => {
      x.resetSelectionOnOptionHover && x.store.resetSelectedOption(), h?.(S);
    }
  });
});
Li.classes = ft;
Li.displayName = "@mantine/core/ComboboxOption";
const $i = ie((e) => {
  const { classNames: t, className: n, style: o, styles: r, id: s, onMouseDown: a, labelledBy: i, ...l } = Q("ComboboxOptions", null, e), u = kt(), f = It(s);
  return p.useEffect(() => {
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
    onMouseDown: (h) => {
      h.preventDefault(), a?.(h);
    }
  });
});
$i.classes = ft;
$i.displayName = "@mantine/core/ComboboxOptions";
const zv = {
  withAriaAttributes: !0,
  withKeyboardNavigation: !0
}, _i = ie((e) => {
  const { classNames: t, styles: n, unstyled: o, vars: r, withAriaAttributes: s, onKeyDown: a, onClick: i, withKeyboardNavigation: l, size: u, ref: f, ...h } = Q("ComboboxSearch", zv, e), d = kt(), m = d.getStyles("search"), g = Ii({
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
    ...h,
    __staticSelector: "Combobox"
  });
});
_i.classes = ft;
_i.displayName = "@mantine/core/ComboboxSearch";
const Fv = {
  refProp: "ref",
  targetType: "input",
  withKeyboardNavigation: !0,
  withAriaAttributes: !0,
  withExpandedAttribute: !1,
  autoComplete: "off"
}, Od = ie((e) => {
  const { children: t, refProp: n, withKeyboardNavigation: o, withAriaAttributes: r, withExpandedAttribute: s, targetType: a, autoComplete: i, ref: l, ...u } = Q("ComboboxTarget", Fv, e), f = pr(t);
  if (!f) throw new Error("Combobox.Target component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const h = kt(), d = Ii({
    targetType: a,
    withAriaAttributes: r,
    withKeyboardNavigation: o,
    withExpandedAttribute: s,
    onKeyDown: f.props.onKeyDown,
    onClick: f.props.onClick,
    autoComplete: i
  }), m = p.cloneElement(f, {
    ...d,
    ...u
  });
  return /* @__PURE__ */ c.jsx(qe.Target, {
    refProp: n,
    ref: We(l, h.store.targetRef),
    children: m
  });
});
Od.displayName = "@mantine/core/ComboboxTarget";
function Bv(e, t, n) {
  for (let o = e - 1; o >= 0; o -= 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  if (n) {
    for (let o = t.length - 1; o > -1; o -= 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  }
  return e;
}
function Vv(e, t, n) {
  for (let o = e + 1; o < t.length; o += 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  if (n) {
    for (let o = 0; o < t.length; o += 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  }
  return e;
}
function Hv(e) {
  for (let t = 0; t < e.length; t += 1) if (!e[t].hasAttribute("data-combobox-disabled")) return t;
  return -1;
}
function zi({ defaultOpened: e, opened: t, onOpenedChange: n, onDropdownClose: o, onDropdownOpen: r, loop: s = !0, scrollBehavior: a = "instant" } = {}) {
  const [i, l] = et({
    value: t,
    defaultValue: e,
    finalValue: !1,
    onChange: n
  }), u = p.useRef(null), f = p.useRef(-1), h = p.useRef(null), d = p.useRef(null), m = p.useRef(-1), g = p.useRef(-1), b = p.useRef(-1), x = p.useCallback((E = "unknown") => {
    i || (l(!0), r?.(E));
  }, [
    l,
    r,
    i
  ]), w = p.useCallback((E = "unknown") => {
    i && (l(!1), o?.(E));
  }, [
    l,
    o,
    i
  ]), k = p.useCallback((E = "unknown") => {
    i ? w(E) : x(E);
  }, [
    w,
    x,
    i
  ]), S = p.useCallback(() => {
    const E = Ut(d.current);
    Lr(`#${u.current} [data-combobox-selected]`, E)?.removeAttribute("data-combobox-selected");
  }, []), j = p.useCallback((E) => {
    const D = Ut(d.current), I = Lr(`#${u.current}`, D), B = I ? Zt("[data-combobox-option]", I) : null;
    if (!B) return null;
    const M = E >= B.length ? 0 : E < 0 ? B.length - 1 : E;
    return f.current = M, B?.[M] && !B[M].hasAttribute("data-combobox-disabled") ? (S(), B[M].setAttribute("data-combobox-selected", "true"), B[M].scrollIntoView({
      block: "nearest",
      behavior: a
    }), B[M].id) : null;
  }, [a, S]), R = p.useCallback(() => {
    const E = Ut(d.current), D = Lr(`#${u.current} [data-combobox-active]`, E);
    if (D) {
      const I = Zt(`#${u.current} [data-combobox-option]`, E).findIndex((B) => B === D);
      return j(I);
    }
    return j(0);
  }, [j]), N = p.useCallback(() => {
    const E = Ut(d.current), D = Zt(`#${u.current} [data-combobox-option]`, E);
    return j(Vv(f.current, D, s));
  }, [j, s]), A = p.useCallback(() => {
    const E = Ut(d.current), D = Zt(`#${u.current} [data-combobox-option]`, E);
    return j(Bv(f.current, D, s));
  }, [j, s]), v = p.useCallback(() => {
    const E = Ut(d.current), D = Zt(`#${u.current} [data-combobox-option]`, E);
    return j(Hv(D));
  }, [j]), P = p.useCallback((E = "selected", D) => {
    if (typeof E == "number") {
      f.current = E;
      const I = Ut(d.current), B = Zt(`#${u.current} [data-combobox-option]`, I);
      D?.scrollIntoView && B[E]?.scrollIntoView({
        block: "nearest",
        behavior: a
      });
      return;
    }
    b.current = window.setTimeout(() => {
      const I = Ut(d.current), B = Zt(`#${u.current} [data-combobox-option]`, I), M = B.findIndex((F) => F.hasAttribute(`data-combobox-${E}`));
      f.current = M, D?.scrollIntoView && B[M]?.scrollIntoView({
        block: "nearest",
        behavior: a
      });
    }, 0);
  }, []), O = p.useCallback(() => {
    f.current = -1, S();
  }, [S]), $ = p.useCallback(() => {
    const E = Ut(d.current);
    Zt(`#${u.current} [data-combobox-option]`, E)?.[f.current]?.click();
  }, []), _ = p.useCallback((E) => {
    u.current = E;
  }, []), z = p.useCallback(() => {
    m.current = window.setTimeout(() => h.current?.focus(), 0);
  }, []), V = p.useCallback(() => {
    g.current = window.setTimeout(() => d.current?.focus(), 0);
  }, []), L = p.useCallback(() => f.current, []);
  return p.useEffect(() => () => {
    window.clearTimeout(m.current), window.clearTimeout(g.current), window.clearTimeout(b.current);
  }, []), {
    dropdownOpened: i,
    openDropdown: x,
    closeDropdown: w,
    toggleDropdown: k,
    selectedOptionIndex: f.current,
    getSelectedOptionIndex: L,
    selectOption: j,
    selectFirstOption: v,
    selectActiveOption: R,
    selectNextOption: N,
    selectPreviousOption: A,
    resetSelectedOption: O,
    updateSelectedOptionIndex: P,
    listId: u.current,
    setListId: _,
    clickSelectedOption: $,
    searchRef: h,
    focusSearchInput: z,
    targetRef: d,
    focusTarget: V
  };
}
const Uv = {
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
}, Ld = _e((e, { size: t, dropdownPadding: n }) => ({
  options: {
    "--combobox-option-fz": qr(t),
    "--combobox-option-padding": Fe(t, "combobox-option-padding")
  },
  dropdown: {
    "--combobox-padding": n === void 0 ? void 0 : Ie(n),
    "--combobox-option-fz": qr(t),
    "--combobox-option-padding": Fe(t, "combobox-option-padding")
  }
})), je = (e) => {
  const t = Q("Combobox", Uv, e), { classNames: n, styles: o, unstyled: r, children: s, store: a, vars: i, onOptionSubmit: l, onClose: u, size: f, dropdownPadding: h, resetSelectionOnOptionHover: d, __staticSelector: m, readOnly: g, attributes: b, floatingHeight: x, middlewares: w, ...k } = t, S = x === "viewport" ? {
    ...w,
    flip: !1,
    size: {
      ...typeof w?.size == "object" ? w.size : {},
      padding: typeof w?.size == "object" && w.size.padding !== void 0 ? w.size.padding : 10,
      apply: ({ availableHeight: v, availableWidth: P, elements: O, ...$ }) => {
        O.floating.style.setProperty("--combobox-floating-max-height", `${v}px`);
        const _ = w?.size;
        typeof _ == "object" && _.apply ? _.apply({
          availableHeight: v,
          availableWidth: P,
          elements: O,
          ...$
        }) : _ && Object.assign(O.floating.style, {
          maxWidth: `${P}px`,
          maxHeight: `${v}px`
        });
      }
    }
  } : w, j = zi(), R = a || j, N = Me({
    name: m || "Combobox",
    classes: ft,
    props: t,
    classNames: n,
    styles: o,
    unstyled: r,
    attributes: b,
    vars: i,
    varsResolver: Ld
  }), A = () => {
    u?.(), R.closeDropdown();
  };
  return /* @__PURE__ */ c.jsx(Lv, {
    value: {
      getStyles: N,
      store: R,
      onOptionSubmit: l,
      size: f,
      resetSelectionOnOptionHover: d,
      readOnly: g,
      floatingHeight: x
    },
    children: /* @__PURE__ */ c.jsx(qe, {
      opened: R.dropdownOpened,
      ...k,
      middlewares: S,
      onChange: (v) => !v && A(),
      withRoles: !1,
      unstyled: r,
      children: s
    })
  });
}, Wv = (e) => e;
je.extend = Wv;
je.classes = ft;
je.varsResolver = Ld;
je.displayName = "@mantine/core/Combobox";
je.Target = Od;
je.Dropdown = Pi;
je.Options = $i;
je.Option = Li;
je.Search = _i;
je.Empty = Ai;
je.Chevron = gr;
je.Footer = Mi;
je.Header = Oi;
je.EventsTarget = Md;
je.DropdownTarget = Id;
je.Group = Di;
je.ClearButton = Ad;
je.HiddenInput = Dd;
function $d({ children: e, role: t }) {
  const n = p.use(dh);
  return n ? /* @__PURE__ */ c.jsx("div", {
    role: t,
    "aria-labelledby": n.labelId,
    "aria-describedby": n.describedBy,
    children: e
  }) : /* @__PURE__ */ c.jsx(c.Fragment, { children: e });
}
const Fi = p.createContext(null), qv = { hiddenInputValuesSeparator: "," }, Bi = Rn(((e) => {
  const { value: t, defaultValue: n, onChange: o, size: r, wrapperProps: s, children: a, readOnly: i, name: l, hiddenInputValuesSeparator: u, hiddenInputProps: f, maxSelectedValues: h, disabled: d, ...m } = Q("CheckboxGroup", qv, e), [g, b] = et({
    value: t,
    defaultValue: n,
    finalValue: [],
    onChange: o
  }), x = (S) => {
    const j = typeof S == "string" ? S : S.currentTarget.value;
    if (i) return;
    const R = g.includes(j);
    !R && h && g.length >= h || b(R ? g.filter((N) => N !== j) : [...g, j]);
  }, w = (S) => {
    if (d) return !0;
    if (!h) return !1;
    const j = g.includes(S), R = g.length >= h;
    return !j && R;
  }, k = g.join(u);
  return /* @__PURE__ */ c.jsx(Fi, {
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
      children: [/* @__PURE__ */ c.jsx($d, {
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
Bi.classes = Pt.Wrapper.classes;
Bi.displayName = "@mantine/core/CheckboxGroup";
var _d = { card: "m_26775b0a" };
const zd = p.createContext(null), Kv = { withBorder: !0 }, Fd = _e((e, { radius: t }) => ({ card: { "--card-radius": Ct(t) } })), ks = ie((e) => {
  const t = Q("CheckboxCard", Kv, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, checked: l, mod: u, withBorder: f, value: h, onClick: d, defaultChecked: m, onChange: g, indeterminate: b, attributes: x, ...w } = t, k = Me({
    name: "CheckboxCard",
    classes: _d,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: x,
    vars: i,
    varsResolver: Fd,
    rootSelector: "card"
  }), S = p.use(Fi), j = typeof l == "boolean" ? l : S ? S.value.includes(h || "") : void 0, [R, N] = et({
    value: j,
    defaultValue: m,
    finalValue: !1,
    onChange: g
  });
  return /* @__PURE__ */ c.jsx(zd, {
    value: {
      checked: R,
      indeterminate: b
    },
    children: /* @__PURE__ */ c.jsx(zn, {
      mod: [{
        "with-border": f,
        checked: R,
        indeterminate: b
      }, u],
      ...k("card"),
      ...w,
      role: "checkbox",
      "aria-checked": b ? "mixed" : R,
      onClick: (A) => {
        d?.(A), S?.onChange(h || ""), N(!R);
      }
    })
  });
});
ks.displayName = "@mantine/core/CheckboxCard";
ks.classes = _d;
ks.varsResolver = Fd;
function Vi({ size: e, style: t, ...n }) {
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
function Bd({ indeterminate: e, ...t }) {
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
  }) : /* @__PURE__ */ c.jsx(Vi, { ...t });
}
var Vd = {
  indicator: "m_5e5256ee",
  icon: "m_1b1c543a",
  "indicator--outline": "m_76e20374"
};
const Yv = {
  icon: Bd,
  variant: "filled",
  radius: "sm"
}, Hd = _e((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = us({
    color: n || e.primaryColor,
    theme: e
  }), l = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { indicator: {
    "--checkbox-size": Fe(o, "checkbox-size"),
    "--checkbox-radius": t === void 0 ? void 0 : Ct(t),
    "--checkbox-color": s === "outline" ? l : it(n, e),
    "--checkbox-icon-color": r ? it(r, e) : hr(a, e) ? jo({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), Es = ie((e) => {
  const t = Q("CheckboxIndicator", Yv, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, icon: l, indeterminate: u, radius: f, color: h, iconColor: d, autoContrast: m, checked: g, mod: b, variant: x, disabled: w, attributes: k, ...S } = t, j = Me({
    name: "CheckboxIndicator",
    classes: Vd,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: k,
    vars: i,
    varsResolver: Hd,
    rootSelector: "indicator"
  }), R = p.use(zd), N = typeof u == "boolean" ? u : R?.indeterminate, A = typeof g == "boolean" || typeof u == "boolean" ? g || u : R?.checked || R?.indeterminate || !1;
  return /* @__PURE__ */ c.jsx(ee, {
    ...j("indicator", { variant: x }),
    variant: x,
    mod: [{
      checked: A,
      disabled: w
    }, b],
    ...S,
    children: /* @__PURE__ */ c.jsx(l, {
      indeterminate: N,
      ...j("icon")
    })
  });
});
Es.displayName = "@mantine/core/CheckboxIndicator";
Es.classes = Vd;
Es.varsResolver = Hd;
var Ud = {
  root: "m_5f75b09e",
  body: "m_5f6e695e",
  labelWrapper: "m_d3ea56bb",
  label: "m_8ee546b8",
  description: "m_328f68c0",
  error: "m_8e8a99cc"
};
const Xv = Ud;
function Hi({ __staticSelector: e, __stylesApiProps: t, className: n, classNames: o, styles: r, unstyled: s, children: a, label: i, description: l, id: u, disabled: f, error: h, size: d, labelPosition: m = "left", bodyElement: g = "div", labelElement: b = "label", variant: x, style: w, vars: k, mod: S, attributes: j, ...R }) {
  const N = Me({
    name: e,
    props: t,
    className: n,
    style: w,
    classes: Ud,
    classNames: o,
    styles: r,
    unstyled: s,
    attributes: j
  }), A = l ? `${u}-description` : void 0, v = h && typeof h != "boolean" ? `${u}-error` : void 0;
  return /* @__PURE__ */ c.jsx(ee, {
    ...N("root"),
    __vars: {
      "--label-fz": qr(d),
      "--label-lh": Fe(d, "label-lh")
    },
    mod: [{ "label-position": m }, S],
    variant: x,
    size: d,
    ...R,
    children: /* @__PURE__ */ c.jsxs(ee, {
      component: g,
      htmlFor: g === "label" ? u : void 0,
      ...N("body"),
      children: [a, /* @__PURE__ */ c.jsxs("div", {
        ...N("labelWrapper"),
        "data-disabled": f || void 0,
        children: [
          i && /* @__PURE__ */ c.jsx(ee, {
            component: b,
            htmlFor: b === "label" ? u : void 0,
            ...N("label"),
            "data-disabled": f || void 0,
            children: i
          }),
          l && /* @__PURE__ */ c.jsx(Pt.Description, {
            id: A,
            size: d,
            __inheritStyles: !1,
            ...N("description"),
            children: l
          }),
          h && typeof h != "boolean" && /* @__PURE__ */ c.jsx(Pt.Error, {
            id: v,
            size: d,
            __inheritStyles: !1,
            ...N("error"),
            children: h
          })
        ]
      })]
    })
  });
}
Hi.displayName = "@mantine/core/InlineInput";
var Wd = {
  root: "m_bf2d988c",
  inner: "m_26062bec",
  input: "m_26063560",
  icon: "m_bf295423",
  "input--outline": "m_215c4542"
};
const Gv = {
  labelPosition: "right",
  icon: Bd,
  withErrorStyles: !0,
  variant: "filled",
  radius: "sm"
}, qd = _e((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = us({
    color: n || e.primaryColor,
    theme: e
  }), l = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { root: {
    "--checkbox-size": Fe(o, "checkbox-size"),
    "--checkbox-radius": t === void 0 ? void 0 : Ct(t),
    "--checkbox-color": s === "outline" ? l : it(n, e),
    "--checkbox-icon-color": r ? it(r, e) : hr(a, e) ? jo({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), Gt = ie((e) => {
  const t = Q("Checkbox", Gv, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, color: l, label: u, id: f, size: h, radius: d, wrapperProps: m, checked: g, labelPosition: b, description: x, error: w, disabled: k, variant: S, indeterminate: j, icon: R, rootRef: N, iconColor: A, onChange: v, autoContrast: P, mod: O, attributes: $, readOnly: _, onClick: z, withErrorStyles: V, ref: L, ...E } = t, D = p.useRef(null), I = p.use(Fi), B = h || I?.size, M = Me({
    name: "Checkbox",
    props: t,
    classes: Wd,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: $,
    vars: i,
    varsResolver: qd
  }), { styleProps: F, rest: U } = cu(E), q = It(f), J = [
    x ? `${q}-description` : void 0,
    w && typeof w != "boolean" ? `${q}-error` : void 0,
    U["aria-describedby"]
  ].filter(Boolean).join(" ") || void 0, fe = {
    checked: I?.value.includes(U.value) ?? g,
    onChange: (de) => {
      _ || (I?.onChange(de), v?.(de));
    }
  }, oe = I?.isDisabled?.(U.value) ?? !1, ne = k || oe;
  return p.useEffect(() => {
    D.current && (D.current.indeterminate = j || !1, j ? D.current.setAttribute("data-indeterminate", "true") : D.current.removeAttribute("data-indeterminate"));
  }, [j]), /* @__PURE__ */ c.jsx(Hi, {
    ...M("root"),
    __staticSelector: "Checkbox",
    __stylesApiProps: t,
    id: q,
    size: B,
    labelPosition: b,
    label: u,
    description: x,
    error: w,
    disabled: ne,
    classNames: n,
    styles: s,
    unstyled: a,
    "data-checked": fe.checked || g || void 0,
    variant: S,
    ref: N,
    mod: O,
    attributes: $,
    inert: U.inert,
    ...F,
    ...m,
    children: /* @__PURE__ */ c.jsxs(ee, {
      ...M("inner"),
      mod: { labelPosition: b },
      children: [/* @__PURE__ */ c.jsx(ee, {
        component: "input",
        id: q,
        ref: We(D, L),
        mod: {
          error: !!w,
          "with-error-styles": V
        },
        ...M("input", {
          focusable: !0,
          variant: S
        }),
        ...U,
        ...fe,
        "aria-describedby": J,
        disabled: ne,
        inert: U.inert,
        type: "checkbox",
        onClick: (de) => {
          _ && fe.checked === void 0 && de.preventDefault(), z?.(de);
        }
      }), /* @__PURE__ */ c.jsx(R, {
        indeterminate: j,
        ...M("icon")
      })]
    })
  });
});
Gt.classes = {
  ...Wd,
  ...Xv
};
Gt.varsResolver = qd;
Gt.displayName = "@mantine/core/Checkbox";
Gt.Group = Bi;
Gt.Indicator = Es;
Gt.Card = ks;
function er(e) {
  return "group" in e;
}
function Kd({ options: e, search: t, limit: n }) {
  const o = t.trim().toLowerCase(), r = [];
  for (let s = 0; s < e.length; s += 1) {
    const a = e[s];
    if (r.length === n) return r;
    er(a) && r.push({
      group: a.group,
      items: Kd({
        options: a.items,
        search: t,
        limit: n - r.length
      })
    }), er(a) || a.label.toLowerCase().includes(o) && r.push(a);
  }
  return r;
}
function Jv(e) {
  if (e.length === 0) return !0;
  for (const t of e)
    if (!("group" in t) || t.items.length > 0) return !1;
  return !0;
}
function Yd(e, t = /* @__PURE__ */ new Set()) {
  if (Array.isArray(e))
    for (const n of e) if (er(n)) Yd(n.items, t);
    else {
      if (typeof n.value > "u") throw new Error("[@mantine/core] Each option must have value property");
      if (t.has(n.value)) throw new Error(`[@mantine/core] Duplicate options are not supported. Option with value "${n.value}" was provided more than once`);
      t.add(n.value);
    }
}
function Zv(e, t) {
  return Array.isArray(e) ? e.includes(t) : e === t;
}
function Xd({ data: e, withCheckIcon: t, withAlignedLabels: n, value: o, checkIconPosition: r, unstyled: s, renderOption: a }) {
  if (!er(e)) {
    const l = Zv(o, e.value), u = t && (l ? /* @__PURE__ */ c.jsx(Vi, { className: ft.optionsDropdownCheckIcon }) : n ? /* @__PURE__ */ c.jsx("div", { className: ft.optionsDropdownCheckPlaceholder }) : null), f = /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
      r === "left" && u,
      /* @__PURE__ */ c.jsx("span", { children: e.label }),
      r === "right" && u
    ] });
    return /* @__PURE__ */ c.jsx(je.Option, {
      value: e.value,
      disabled: e.disabled,
      className: rn({ [ft.optionsDropdownOption]: !s }),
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
  const i = e.items.map((l) => /* @__PURE__ */ c.jsx(Xd, {
    data: l,
    value: o,
    unstyled: s,
    withCheckIcon: t,
    withAlignedLabels: n,
    checkIconPosition: r,
    renderOption: a
  }, `${l.value}`));
  return /* @__PURE__ */ c.jsx(je.Group, {
    label: e.group,
    children: i
  });
}
function Qv({ data: e, hidden: t, hiddenWhenEmpty: n, filter: o, search: r, limit: s, maxDropdownHeight: a, floatingHeight: i, withScrollArea: l = !0, filterOptions: u = !0, withCheckIcon: f = !1, withAlignedLabels: h = !1, value: d, checkIconPosition: m, nothingFoundMessage: g, unstyled: b, labelId: x, renderOption: w, scrollAreaProps: k, "aria-label": S }) {
  const j = kt();
  Yd(e);
  const R = typeof r == "string" ? (o || Kd)({
    options: e,
    search: u ? r : "",
    limit: s ?? 1 / 0
  }) : e, N = Jv(R), A = R.map((v, P) => /* @__PURE__ */ c.jsx(Xd, {
    data: v,
    withCheckIcon: f,
    withAlignedLabels: h,
    value: d,
    checkIconPosition: m,
    unstyled: b,
    renderOption: w
  }, er(v) ? `group-${typeof v.group == "string" ? v.group : P}` : `${v.value}`));
  return /* @__PURE__ */ c.jsx(je.Dropdown, {
    hidden: t || n && N,
    "data-composed": !0,
    children: /* @__PURE__ */ c.jsxs(je.Options, {
      labelledBy: x,
      "aria-label": S,
      children: [l ? /* @__PURE__ */ c.jsx(Tn.Autosize, {
        mah: (i ?? j.floatingHeight) === "viewport" ? "var(--combobox-floating-options-max-height)" : a ?? 220,
        type: "scroll",
        scrollbarSize: "var(--combobox-padding)",
        offsetScrollbars: "y",
        ...k,
        children: A
      }) : A, N && g && /* @__PURE__ */ c.jsx(je.Empty, { children: g })]
    })
  });
}
function ey(e) {
  const t = e.currentTarget;
  return Ut(t).activeElement !== t;
}
var Gd = {
  root: "m_de3d2490",
  colorOverlay: "m_862f3d1b",
  shadowOverlay: "m_98ae7f22",
  alphaOverlay: "m_95709ac0",
  childrenOverlay: "m_93e74e3"
};
const sl = { withShadow: !0 }, Jd = _e((e, { radius: t, size: n }) => ({ root: {
  "--cs-radius": t === void 0 ? void 0 : Ct(t),
  "--cs-size": Ie(n)
} })), To = iu((e) => {
  const t = Q("ColorSwatch", sl, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, color: l, radius: u, withShadow: f, children: h, attributes: d, ...m } = Q("ColorSwatch", sl, t), g = Me({
    name: "ColorSwatch",
    props: t,
    classes: Gd,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: d,
    vars: i,
    varsResolver: Jd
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
        children: h
      })
    ]
  });
});
To.classes = Gd;
To.varsResolver = Jd;
To.displayName = "@mantine/core/ColorSwatch";
function Rt(e, t = 0, n = 10 ** t) {
  return Math.round(n * e) / n;
}
function ty({ h: e, s: t, l: n, a: o }) {
  const r = t * ((n < 50 ? n : 100 - n) / 100);
  return {
    h: e,
    s: r > 0 ? 2 * r / (n + r) * 100 : 0,
    v: n + r,
    a: o
  };
}
const ny = {
  grad: 360 / 400,
  turn: 360,
  rad: 360 / (Math.PI * 2)
};
function oy(e, t = "deg") {
  return Number(e) * (ny[t] || 1);
}
const ry = /hsla?\(?\s*(-?\d*\.?\d+)(deg|rad|grad|turn)?[,\s]+(-?\d*\.?\d+)%?[,\s]+(-?\d*\.?\d+)%?,?\s*[/\s]*(-?\d*\.?\d+)?(%)?\s*\)?/i;
function al(e) {
  const t = ry.exec(e);
  return t ? ty({
    h: oy(t[1], t[2]),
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
function La({ r: e, g: t, b: n, a: o }) {
  const r = Math.max(e, t, n), s = r - Math.min(e, t, n), a = s ? r === e ? (t - n) / s : r === t ? 2 + (n - e) / s : 4 + (e - t) / s : 0;
  return {
    h: Rt(60 * (a < 0 ? a + 6 : a), 3),
    s: Rt(r ? s / r * 100 : 0, 3),
    v: Rt(r / 255 * 100, 3),
    a: o
  };
}
function $a(e) {
  const t = e[0] === "#" ? e.slice(1) : e;
  return t.length === 3 ? La({
    r: parseInt(t[0] + t[0], 16),
    g: parseInt(t[1] + t[1], 16),
    b: parseInt(t[2] + t[2], 16),
    a: 1
  }) : La({
    r: parseInt(t.slice(0, 2), 16),
    g: parseInt(t.slice(2, 4), 16),
    b: parseInt(t.slice(4, 6), 16),
    a: 1
  });
}
function sy(e) {
  const t = e[0] === "#" ? e.slice(1) : e, n = (s) => Rt(parseInt(s, 16) / 255, 3);
  if (t.length === 4) {
    const s = t.slice(0, 3), a = n(t[3] + t[3]);
    return {
      ...$a(s),
      a
    };
  }
  const o = t.slice(0, 6), r = n(t.slice(6, 8));
  return {
    ...$a(o),
    a: r
  };
}
const ay = /rgba?\(?\s*(-?\d*\.?\d+)(%)?[,\s]+(-?\d*\.?\d+)(%)?[,\s]+(-?\d*\.?\d+)(%)?,?\s*[/\s]*(-?\d*\.?\d+)?(%)?\s*\)?/i;
function il(e) {
  const t = ay.exec(e);
  return t ? La({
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
const Zd = {
  hex: /^#?([0-9A-F]{3}){1,2}$/i,
  hexa: /^#?([0-9A-F]{4}){1,2}$/i,
  rgb: /^rgb\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d+(?:\.\d+)?))?\)$/i,
  rgba: /^rgba\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d+(?:\.\d+)?))?\)$/i,
  hsl: /hsl\(\s*(\d+)\s*,\s*(\d+(?:\.\d+)?%)\s*,\s*(\d+(?:\.\d+)?%)\)/i,
  hsla: /^hsla\((\d+),\s*([\d.]+)%,\s*([\d.]+)%,\s*(\d*(?:\.\d+)?)\)$/i
}, iy = {
  hex: $a,
  hexa: sy,
  rgb: il,
  rgba: il,
  hsl: al,
  hsla: al
};
function Bo(e) {
  for (const [, t] of Object.entries(Zd)) if (t.test(e)) return !0;
  return !1;
}
function Mn(e) {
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
  for (const [n, o] of Object.entries(Zd)) if (o.test(t)) return iy[n](t);
  return {
    h: 0,
    s: 0,
    v: 0,
    a: 1
  };
}
const Rs = p.createContext(null);
function Ui({ position: e, ...t }) {
  return /* @__PURE__ */ c.jsx(ee, {
    __vars: {
      "--thumb-y-offset": `${e.y * 100}%`,
      "--thumb-x-offset": `${e.x * 100}%`
    },
    ...t
  });
}
Ui.displayName = "@mantine/core/ColorPickerThumb";
var Ns = {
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
const Po = ie((e) => {
  const t = Q("ColorSlider", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, onChange: l, onChangeEnd: u, maxValue: f, round: h, size: d = "md", focusable: m = !0, value: g, overlays: b, thumbColor: x = "transparent", onScrubStart: w, onScrubEnd: k, __staticSelector: S = "ColorPicker", attributes: j, ref: R, ...N } = t, A = Me({
    name: S,
    classes: Ns,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: j,
    rootSelector: "slider"
  }), v = p.use(Rs)?.getStyles || A, P = dr(), [O, $] = p.useState({
    y: 0,
    x: g / f
  }), _ = p.useRef(O), z = (I) => h ? Math.round(I * f) : I * f, { ref: V } = Su(({ x: I, y: B }) => {
    _.current = {
      x: I,
      y: B
    }, l?.(z(I));
  }, {
    onScrubEnd: () => {
      const { x: I } = _.current;
      u?.(z(I)), k?.();
    },
    onScrubStart: w
  });
  jn(() => {
    $({
      y: 0,
      x: g / f
    });
  }, [g]);
  const L = (I, B) => {
    I.preventDefault();
    const M = xu(B);
    l?.(z(M.x)), u?.(z(M.x));
  }, E = (I) => {
    switch (I.key) {
      case "ArrowRight":
        L(I, {
          x: O.x + 0.05,
          y: O.y
        });
        break;
      case "ArrowLeft":
        L(I, {
          x: O.x - 0.05,
          y: O.y
        });
    }
  }, D = b.map((I, B) => /* @__PURE__ */ p.createElement("div", {
    ...v("sliderOverlay"),
    style: I,
    key: B
  }));
  return /* @__PURE__ */ c.jsxs(ee, {
    ...N,
    ref: We(V, R),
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
    children: [D, /* @__PURE__ */ c.jsx(Ui, {
      position: O,
      ...v("thumb", { style: {
        top: Ie(1),
        background: x
      } })
    })]
  });
});
Po.displayName = "@mantine/core/ColorSlider";
Po.classes = Ns;
const cy = { __staticSelector: "AlphaSlider" }, Wi = ie((e) => {
  const { value: t, onChange: n, onChangeEnd: o, color: r, ...s } = Q("AlphaSlider", cy, e);
  return /* @__PURE__ */ c.jsx(Po, {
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
Wi.displayName = "@mantine/core/AlphaSlider";
Wi.classes = Po.classes;
function Qd({ h: e, s: t, v: n, a: o }) {
  const r = e / 360 * 6, s = t / 100, a = n / 100, i = Math.floor(r), l = a * (1 - s), u = a * (1 - (r - i) * s), f = a * (1 - (1 - r + i) * s), h = i % 6;
  return {
    r: Rt([
      a,
      u,
      l,
      l,
      f,
      a
    ][h] * 255),
    g: Rt([
      f,
      a,
      a,
      u,
      l,
      l
    ][h] * 255),
    b: Rt([
      l,
      l,
      f,
      a,
      a,
      u
    ][h] * 255),
    a: Rt(o, 2)
  };
}
function cl(e, t) {
  const { r: n, g: o, b: r, a: s } = Qd(e);
  return t ? `rgba(${n}, ${o}, ${r}, ${Rt(s, 2)})` : `rgb(${n}, ${o}, ${r})`;
}
function ll({ h: e, s: t, v: n, a: o }, r) {
  const s = (200 - t) * n / 100, a = {
    h: Math.round(e),
    s: Math.round(s > 0 && s < 200 ? t * n / 100 / (s <= 100 ? s : 200 - s) * 100 : 0),
    l: Math.round(s / 2)
  };
  return r ? `hsla(${a.h}, ${a.s}%, ${a.l}%, ${Rt(o, 2)})` : `hsl(${a.h}, ${a.s}%, ${a.l}%)`;
}
function Fr(e) {
  const t = e.toString(16);
  return t.length < 2 ? `0${t}` : t;
}
function ef(e) {
  const { r: t, g: n, b: o } = Qd(e);
  return `#${Fr(t)}${Fr(n)}${Fr(o)}`;
}
function ly(e) {
  const t = Math.round(e.a * 255);
  return `${ef(e)}${Fr(t)}`;
}
const ca = {
  hex: ef,
  hexa: (e) => ly(e),
  rgb: (e) => cl(e, !1),
  rgba: (e) => cl(e, !0),
  hsl: (e) => ll(e, !1),
  hsla: (e) => ll(e, !0)
};
function $t(e, t) {
  return t ? e in ca ? ca[e](t) : ca.hex(t) : "#000000";
}
const uy = { __staticSelector: "HueSlider" }, qi = ie((e) => {
  const { value: t, onChange: n, onChangeEnd: o, color: r, ...s } = Q("HueSlider", uy, e);
  return /* @__PURE__ */ c.jsx(Po, {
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
qi.displayName = "@mantine/core/HueSlider";
qi.classes = Po.classes;
function tf({ className: e, onChange: t, onChangeEnd: n, value: o, saturationLabel: r, focusable: s = !0, size: a, color: i, onScrubStart: l, onScrubEnd: u, ...f }) {
  const { getStyles: h } = p.use(Rs), [d, m] = p.useState({
    x: o.s / 100,
    y: 1 - o.v / 100
  }), g = p.useRef(d), { ref: b } = Su(({ x: k, y: S }) => {
    g.current = {
      x: k,
      y: S
    }, t({
      s: Math.round(k * 100),
      v: Math.round((1 - S) * 100)
    });
  }, {
    onScrubEnd: () => {
      const { x: k, y: S } = g.current;
      n({
        s: Math.round(k * 100),
        v: Math.round((1 - S) * 100)
      }), u?.();
    },
    onScrubStart: l
  });
  p.useEffect(() => {
    m({
      x: o.s / 100,
      y: 1 - o.v / 100
    });
  }, [o.s, o.v]);
  const x = (k, S) => {
    k.preventDefault();
    const j = xu(S);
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
    ...h("saturation"),
    ref: b,
    ...f,
    role: "slider",
    "aria-label": r,
    "aria-valuenow": d.x,
    "aria-valuetext": $t("rgba", o),
    tabIndex: s ? 0 : -1,
    onKeyDown: w,
    children: [
      /* @__PURE__ */ c.jsx("div", { ...h("saturationOverlay", { style: { backgroundColor: `hsl(${o.h}, 100%, 50%)` } }) }),
      /* @__PURE__ */ c.jsx("div", { ...h("saturationOverlay", { style: { backgroundImage: "linear-gradient(90deg, #fff, transparent)" } }) }),
      /* @__PURE__ */ c.jsx("div", { ...h("saturationOverlay", { style: { backgroundImage: "linear-gradient(0deg, #000, transparent)" } }) }),
      /* @__PURE__ */ c.jsx(Ui, {
        position: d,
        ...h("thumb", { style: { backgroundColor: i } })
      })
    ]
  });
}
tf.displayName = "@mantine/core/Saturation";
function nf({ className: e, datatype: t, setValue: n, onChangeEnd: o, size: r, focusable: s, data: a, swatchesPerRow: i, value: l, ...u }) {
  const f = p.use(Rs), h = a.map((d, m) => /* @__PURE__ */ p.createElement(To, {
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
  }, l === d && /* @__PURE__ */ c.jsx(Vi, {
    size: "35%",
    color: eh(d) < 0.5 ? "white" : "black"
  })));
  return /* @__PURE__ */ c.jsx(ee, {
    ...f.getStyles("swatches"),
    ...u,
    children: h
  });
}
nf.displayName = "@mantine/core/Swatches";
const dy = {
  swatchesPerRow: 7,
  withPicker: !0,
  focusable: !0,
  size: "md",
  __staticSelector: "ColorPicker"
}, of = _e((e, { size: t, swatchesPerRow: n }) => ({ wrapper: {
  "--cp-preview-size": Fe(t, "cp-preview-size"),
  "--cp-width": Fe(t, "cp-width"),
  "--cp-body-spacing": Go(t),
  "--cp-swatch-size": `${100 / n}%`,
  "--cp-thumb-size": Fe(t, "cp-thumb-size"),
  "--cp-saturation-height": Fe(t, "cp-saturation-height")
} })), Ts = ie((e) => {
  const t = Q("ColorPicker", dy, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, format: l = "hex", value: u, defaultValue: f, onChange: h, onChangeEnd: d, withPicker: m, size: g, saturationLabel: b, hueLabel: x, alphaLabel: w, focusable: k, swatches: S, swatchesPerRow: j, fullWidth: R, onColorSwatchClick: N, __staticSelector: A, mod: v, attributes: P, name: O, hiddenInputProps: $, ..._ } = t, z = Me({
    name: A,
    props: t,
    classes: Ns,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: P,
    rootSelector: "wrapper",
    vars: i,
    varsResolver: of
  }), V = p.useRef(l || "hex"), L = p.useRef(""), E = p.useRef(-1), D = p.useRef(!1), I = l === "hexa" || l === "rgba" || l === "hsla", [B, M, F] = et({
    value: u,
    defaultValue: f,
    finalValue: "#FFFFFF",
    onChange: h
  }), [U, q] = p.useState(Mn(B)), J = () => {
    window.clearTimeout(E.current), D.current = !0;
  }, fe = () => {
    window.clearTimeout(E.current), E.current = window.setTimeout(() => {
      D.current = !1;
    }, 200);
  }, oe = (ne) => {
    q((de) => {
      const Y = {
        ...de,
        ...ne
      };
      return L.current = $t(V.current, Y), Y;
    }), M(L.current);
  };
  return jn(() => {
    typeof u == "string" && Bo(u) && !D.current && q(Mn(u));
  }, [u]), jn(() => {
    V.current = l || "hex", M($t(V.current, U));
  }, [l]), /* @__PURE__ */ c.jsx(Rs, {
    value: {
      getStyles: z,
      unstyled: a
    },
    children: /* @__PURE__ */ c.jsxs(ee, {
      ...z("wrapper"),
      size: g,
      mod: [{ "full-width": R }, v],
      ..._,
      children: [
        O && /* @__PURE__ */ c.jsx("input", {
          type: "hidden",
          name: O,
          value: B,
          ...$
        }),
        m && /* @__PURE__ */ c.jsxs(c.Fragment, { children: [/* @__PURE__ */ c.jsx(tf, {
          value: U,
          onChange: oe,
          onChangeEnd: ({ s: ne, v: de }) => d?.($t(V.current, {
            ...U,
            s: ne,
            v: de
          })),
          color: B,
          size: g,
          focusable: k,
          saturationLabel: b,
          onScrubStart: J,
          onScrubEnd: fe
        }), /* @__PURE__ */ c.jsxs("div", {
          ...z("body"),
          children: [/* @__PURE__ */ c.jsxs("div", {
            ...z("sliders"),
            children: [/* @__PURE__ */ c.jsx(qi, {
              value: U.h,
              onChange: (ne) => oe({ h: ne }),
              onChangeEnd: (ne) => d?.($t(V.current, {
                ...U,
                h: ne
              })),
              size: g,
              focusable: k,
              "aria-label": x,
              onScrubStart: J,
              onScrubEnd: fe
            }), I && /* @__PURE__ */ c.jsx(Wi, {
              value: U.a,
              onChange: (ne) => oe({ a: ne }),
              onChangeEnd: (ne) => {
                d?.($t(V.current, {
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
          }), I && /* @__PURE__ */ c.jsx(To, {
            color: B,
            radius: "sm",
            size: "var(--cp-preview-size)",
            ...z("preview")
          })]
        })] }),
        Array.isArray(S) && /* @__PURE__ */ c.jsx(nf, {
          data: S,
          swatchesPerRow: j,
          focusable: k,
          setValue: M,
          value: B,
          onChangeEnd: (ne) => {
            const de = $t(l, Mn(ne));
            N?.(de), d?.(de), F || q(Mn(ne));
          }
        })
      ]
    })
  });
});
Ts.classes = Ns;
Ts.varsResolver = of;
Ts.displayName = "@mantine/core/ColorPicker";
function fy({ style: e, ...t }) {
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
var ul = {
  eyeDropperIcon: "m_b077c2bc",
  eyeDropperButton: "m_66a028b5",
  colorPreview: "m_c5ccdcab",
  dropdown: "m_5ece2cd7"
};
const dl = {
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
}, rf = _e((e, { size: t }) => ({
  eyeDropperIcon: { "--ci-eye-dropper-icon-size": Fe(t, "ci-eye-dropper-icon-size") },
  eyeDropperButton: { "--ci-button-size": Fe(t, "ci-button-size") },
  colorPreview: { "--ci-preview-size": Fe(t, "ci-preview-size") }
})), vr = ie((e) => {
  const t = Q([
    "Input",
    "InputWrapper",
    "ColorInput"
  ], dl, e), { classNames: n, styles: o, unstyled: r, disallowInput: s, fixOnBlur: a, popoverProps: i, withPreview: l, withEyeDropper: u, eyeDropperIcon: f, closeOnColorSwatchClick: h, eyeDropperButtonProps: d, value: m, defaultValue: g, onChange: b, onChangeEnd: x, onClick: w, onFocus: k, onBlur: S, inputProps: j, format: R = "hex", wrapperProps: N, readOnly: A, withPicker: v, swatches: P, disabled: O, leftSection: $, rightSection: _, swatchesPerRow: z, fullWidth: V, ...L } = fh("ColorInput", dl, e), E = Me({
    name: "ColorInput",
    props: t,
    classes: ul,
    classNames: n,
    styles: o,
    unstyled: r,
    rootSelector: "wrapper",
    vars: t.vars,
    varsResolver: rf
  }), { resolvedClassNames: D, resolvedStyles: I } = fr({
    classNames: n,
    styles: o,
    props: t
  }), [B, M] = p.useState(!1), [F, U] = p.useState(""), [q, J] = et({
    value: m,
    defaultValue: g,
    finalValue: "",
    onChange: b
  }), { supported: fe, open: oe } = Ih(), ne = /* @__PURE__ */ c.jsx(qo, {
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
        const xe = $t(R, Mn(ce.sRGBHex));
        J(xe), x?.(xe);
      }
    }).catch(() => {
    }),
    children: f || /* @__PURE__ */ c.jsx(fy, { ...E("eyeDropperIcon") })
  }), de = (ce) => {
    k?.(ce), M(!0);
  }, Y = (ce) => {
    a && J(F), S?.(ce), M(!1);
  }, K = (ce) => {
    w?.(ce), M(!0);
  };
  return p.useEffect(() => {
    (Bo(q) || q.trim() === "") && U(q);
  }, [q]), jn(() => {
    Bo(q) && J($t(R, Mn(q)));
  }, [R]), /* @__PURE__ */ c.jsx(Pt.Wrapper, {
    ...N,
    classNames: D,
    styles: I,
    __staticSelector: "ColorInput",
    children: /* @__PURE__ */ c.jsxs(qe, {
      __staticSelector: "ColorInput",
      position: "bottom-start",
      offset: 5,
      opened: B,
      width: V ? "target" : void 0,
      ...i,
      classNames: D,
      styles: I,
      unstyled: r,
      withRoles: !1,
      disabled: A || v === !1 && (!Array.isArray(P) || P.length === 0),
      children: [/* @__PURE__ */ c.jsx(qe.Target, { children: /* @__PURE__ */ c.jsx(Pt, {
        autoComplete: "off",
        ...L,
        ...j,
        classNames: D,
        styles: I,
        disabled: O,
        __staticSelector: "ColorInput",
        onFocus: de,
        onBlur: Y,
        onClick: K,
        spellCheck: !1,
        value: q,
        onChange: (ce) => {
          const xe = ce.currentTarget.value;
          J(xe), Bo(xe) && x?.($t(R, Mn(xe)));
        },
        leftSection: $ || (l ? /* @__PURE__ */ c.jsx(To, {
          color: Bo(q) ? q : "#fff",
          size: "var(--ci-preview-size)",
          ...E("colorPreview")
        }) : null),
        readOnly: s || A,
        pointer: s,
        unstyled: r,
        rightSection: _ || (u && !O && !A && fe ? ne : null)
      }) }), /* @__PURE__ */ c.jsx(qe.Dropdown, {
        onMouseDown: (ce) => ce.preventDefault(),
        className: ul.dropdown,
        children: /* @__PURE__ */ c.jsx(Ts, {
          __staticSelector: "ColorInput",
          value: q,
          onChange: J,
          onChangeEnd: x,
          format: R,
          swatches: P,
          swatchesPerRow: z,
          withPicker: v,
          size: j.size,
          focusable: !1,
          unstyled: r,
          styles: I,
          classNames: D,
          onColorSwatchClick: () => h && M(!1),
          attributes: N.attributes,
          fullWidth: V
        })
      })]
    })
  });
});
vr.classes = jt.classes;
vr.varsResolver = rf;
vr.displayName = "@mantine/core/ColorInput";
var sf = {
  root: "m_3eebeb36",
  label: "m_9e365f20"
};
const py = { orientation: "horizontal" }, af = _e((e, { color: t, variant: n, size: o }) => ({ root: {
  "--divider-color": t ? it(t, e) : void 0,
  "--divider-border-style": n,
  "--divider-size": Fe(o, "divider-size")
} })), Ps = ie((e) => {
  const t = Q("Divider", py, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, color: l, orientation: u, label: f, labelPosition: h, mod: d, attributes: m, ...g } = t, b = Me({
    name: "Divider",
    classes: sf,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: m,
    vars: i,
    varsResolver: af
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
      mod: { position: h },
      ...b("label"),
      children: f
    })
  });
});
Ps.classes = sf;
Ps.varsResolver = af;
Ps.displayName = "@mantine/core/Divider";
const cf = Rn((e) => {
  const { onChange: t, children: n, multiple: o, accept: r, name: s, form: a, resetRef: i, disabled: l, capture: u, inputProps: f, ref: h, ...d } = Q("FileButton", null, e), m = p.useRef(null), g = () => {
    !l && m.current?.click();
  }, b = (w) => {
    if (w.currentTarget.files === null) return t(o ? [] : null);
    t(o ? Array.from(w.currentTarget.files) : w.currentTarget.files[0] || null);
  };
  return fu(i, () => {
    m.current && (m.current.value = "");
  }), /* @__PURE__ */ c.jsxs(c.Fragment, { children: [/* @__PURE__ */ c.jsx("input", {
    style: { display: "none" },
    type: "file",
    accept: r,
    multiple: o,
    onChange: b,
    ref: We(h, m),
    name: s,
    form: a,
    capture: u,
    ...f
  }), n({
    onClick: g,
    ...d
  })] });
});
cf.displayName = "@mantine/core/FileButton";
const hy = ({ value: e }) => /* @__PURE__ */ c.jsx("div", {
  style: {
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap"
  },
  children: Array.isArray(e) ? e.map((t) => t.name).join(", ") : e?.name
}), my = {
  valueComponent: hy,
  size: "sm"
}, As = Rn((e) => {
  const t = Q([
    "Input",
    "InputWrapper",
    "FileInput"
  ], my, e), { unstyled: n, vars: o, onChange: r, value: s, defaultValue: a, multiple: i, accept: l, name: u, form: f, valueComponent: h, clearable: d, clearSectionMode: m, clearButtonProps: g, readOnly: b, capture: x, fileInputProps: w, rightSection: k, size: S, placeholder: j, component: R, resetRef: N, classNames: A, styles: v, attributes: P, ...O } = t, $ = p.useRef(null), { resolvedClassNames: _, resolvedStyles: z } = fr({
    classNames: A,
    styles: v,
    props: t
  }), [V, L] = et({
    value: s,
    defaultValue: a,
    onChange: r,
    finalValue: i ? [] : null
  }), E = Array.isArray(V) ? V.length !== 0 : V !== null, D = /* @__PURE__ */ c.jsx(fs, {
    ...g,
    variant: "subtle",
    onClick: () => L(i ? [] : null),
    size: S,
    unstyled: n
  }), I = d && E && !b;
  return p.useEffect(() => {
    (Array.isArray(V) && V.length === 0 || V === null) && $.current?.();
  }, [V]), /* @__PURE__ */ c.jsx(cf, {
    onChange: L,
    multiple: i,
    accept: l,
    name: u,
    form: f,
    resetRef: We($, N),
    disabled: b,
    capture: x,
    inputProps: w,
    children: (B) => /* @__PURE__ */ c.jsx(jt, {
      component: R || "button",
      rightSection: k,
      __clearSection: D,
      __clearable: I,
      __clearSectionMode: m,
      ...B,
      ...O,
      __staticSelector: "FileInput",
      multiline: !0,
      type: "button",
      pointer: !0,
      __stylesApiProps: t,
      unstyled: n,
      size: S,
      classNames: A,
      styles: v,
      attributes: P,
      children: E ? /* @__PURE__ */ c.jsx(h, { value: V }) : /* @__PURE__ */ c.jsx(Pt.Placeholder, {
        __staticSelector: "FileInput",
        classNames: _,
        styles: z,
        attributes: P,
        children: j
      })
    })
  });
});
As.classes = jt.classes;
As.displayName = "@mantine/core/FileInput";
const gy = [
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
], fl = {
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
function pl(e) {
  Object.keys(fl).forEach((t) => {
    e.style.setProperty(t, fl[t], "important");
  });
}
function vy(e) {
  const t = window.getComputedStyle(e);
  if (t === null) return null;
  const n = {};
  for (const o of gy) n[o] = t[o];
  return n.boxSizing === "" ? null : {
    sizingStyle: n,
    paddingSize: parseFloat(n.paddingBottom) + parseFloat(n.paddingTop),
    borderSize: parseFloat(n.borderBottomWidth) + parseFloat(n.borderTopWidth)
  };
}
let Ge = null;
function yy(e, t, n = 1, o = 1 / 0) {
  Ge || (Ge = document.createElement("textarea"), Ge.setAttribute("tabindex", "-1"), Ge.setAttribute("aria-hidden", "true"), Ge.setAttribute("aria-label", "autosize measurement"), pl(Ge)), Ge.parentNode === null && document.body.appendChild(Ge);
  const { paddingSize: r, borderSize: s, sizingStyle: a } = e, { boxSizing: i } = a;
  Object.keys(a).forEach((d) => {
    Ge.style[d] = a[d];
  }), pl(Ge), Ge.value = t;
  let l = i === "border-box" ? Ge.scrollHeight + s : Ge.scrollHeight - r;
  Ge.value = t, l = i === "border-box" ? Ge.scrollHeight + s : Ge.scrollHeight - r, Ge.value = "x";
  const u = Ge.scrollHeight - r;
  let f = u * n;
  i === "border-box" && (f = f + r + s), l = Math.max(f, l);
  let h = u * o;
  return i === "border-box" && (h = h + r + s), l = Math.min(h, l), [l, u];
}
function by({ maxRows: e, minRows: t, onChange: n, ref: o, ...r }) {
  const s = r.value !== void 0, a = p.useRef(null), i = We(a, o), l = p.useRef(0), u = p.useRef(0), f = () => {
    const m = a.current;
    if (!m) return;
    const g = vy(m);
    if (!g) return;
    const [b] = yy(g, m.value || m.placeholder || "x", t, e);
    l.current !== b && (l.current = b, m.style.setProperty("height", `${b}px`, "important"));
  }, h = p.useEffectEvent(f), d = (m) => {
    s || f(), n?.(m);
  };
  return p.useLayoutEffect(f), p.useEffect(() => {
    const m = () => f();
    return window.addEventListener("resize", m), () => window.removeEventListener("resize", m);
  }, []), p.useEffect(() => {
    const m = a.current;
    if (!m || typeof ResizeObserver > "u") return;
    u.current = m.offsetWidth;
    let g = 0;
    const b = new ResizeObserver(() => {
      a.current && a.current.offsetWidth !== u.current && (u.current = a.current.offsetWidth, cancelAnimationFrame(g), g = requestAnimationFrame(h));
    });
    return b.observe(m), () => {
      cancelAnimationFrame(g), b.disconnect();
    };
  }, []), p.useEffect(() => {
    const m = () => f();
    return document.fonts.addEventListener("loadingdone", m), () => document.fonts.removeEventListener("loadingdone", m);
  }, []), p.useEffect(() => {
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
const Vn = ie((e) => {
  const { autosize: t, maxRows: n, minRows: o, __staticSelector: r, resize: s, bottomSection: a, bottomSectionProps: i, ...l } = Q([
    "Input",
    "InputWrapper",
    "Textarea"
  ], null, e), u = t && Cu() !== "test", f = u ? {
    maxRows: n,
    minRows: o
  } : {};
  return /* @__PURE__ */ c.jsx(jt, {
    component: u ? by : "textarea",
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
Vn.classes = jt.classes;
Vn.displayName = "@mantine/core/Textarea";
function lf({ size: e, style: t, ...n }) {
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
const [wy, Ao] = Jt("Modal component was not found in tree");
var ln = {
  root: "m_9df02822",
  content: "m_54c44539",
  inner: "m_1f958f16",
  header: "m_d0e2b9cd"
};
const Is = ie((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = Q("ModalBody", null, e), i = Ao();
  return /* @__PURE__ */ c.jsx(hd, {
    ...i.getStyles("body", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
Is.classes = ln;
Is.displayName = "@mantine/core/ModalBody";
const Ms = ie((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = Q("ModalCloseButton", null, e), i = Ao();
  return /* @__PURE__ */ c.jsx(md, {
    ...i.getStyles("close", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
Ms.classes = ln;
Ms.displayName = "@mantine/core/ModalCloseButton";
const Ds = ie((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: a, __hidden: i, ...l } = Q("ModalContent", null, e), u = Ao(), f = u.scrollAreaComponent || Nv;
  return /* @__PURE__ */ c.jsx(gd, {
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
Ds.classes = ln;
Ds.displayName = "@mantine/core/ModalContent";
const Os = ie((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = Q("ModalHeader", null, e), i = Ao();
  return /* @__PURE__ */ c.jsx(vd, {
    ...i.getStyles("header", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
Os.classes = ln;
Os.displayName = "@mantine/core/ModalHeader";
const Ls = ie((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = Q("ModalOverlay", null, e), i = Ao();
  return /* @__PURE__ */ c.jsx(yd, {
    ...i.getStyles("overlay", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
Ls.classes = ln;
Ls.displayName = "@mantine/core/ModalOverlay";
const xy = {
  __staticSelector: "Modal",
  closeOnClickOutside: !0,
  withinPortal: !0,
  lockScroll: !0,
  trapFocus: !0,
  returnFocus: !0,
  closeOnEscape: !0,
  keepMounted: !1,
  zIndex: ko("modal"),
  transitionProps: {
    duration: 200,
    transition: "fade-down"
  },
  yOffset: "5dvh"
}, uf = _e((e, { radius: t, size: n, yOffset: o, xOffset: r }) => ({ root: {
  "--modal-radius": t === void 0 ? void 0 : Ct(t),
  "--modal-size": Fe(n, "modal-size"),
  "--modal-y-offset": Ie(o),
  "--modal-x-offset": Ie(r)
} })), yr = ie((e) => {
  const t = Q("ModalRoot", xy, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, yOffset: l, scrollAreaComponent: u, radius: f, fullScreen: h, centered: d, xOffset: m, __staticSelector: g, attributes: b, ...x } = t, w = Me({
    name: g,
    classes: ln,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: b,
    vars: i,
    varsResolver: uf
  });
  return /* @__PURE__ */ c.jsx(wy, {
    value: {
      yOffset: l,
      scrollAreaComponent: u,
      getStyles: w,
      fullScreen: h
    },
    children: /* @__PURE__ */ c.jsx(pd, {
      ...w("root"),
      "data-full-screen": h || void 0,
      "data-centered": d || void 0,
      "data-offset-scrollbars": u === Tn.Autosize || void 0,
      unstyled: a,
      ...x
    })
  });
});
yr.classes = ln;
yr.varsResolver = uf;
yr.displayName = "@mantine/core/ModalRoot";
const df = p.createContext(null);
function ff({ children: e }) {
  const [t, n] = p.useState([]), [o, r] = p.useState(ko("modal")), [s] = p.useState(() => /* @__PURE__ */ new WeakSet());
  return /* @__PURE__ */ c.jsx(df, {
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
ff.displayName = "@mantine/core/ModalStack";
const $s = ie((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = Q("ModalTitle", null, e), i = Ao();
  return /* @__PURE__ */ c.jsx(bd, {
    ...i.getStyles("title", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
$s.classes = ln;
$s.displayName = "@mantine/core/ModalTitle";
const Sy = {
  closeOnClickOutside: !0,
  withinPortal: !0,
  lockScroll: !0,
  trapFocus: !0,
  returnFocus: !0,
  closeOnEscape: !0,
  keepMounted: !1,
  zIndex: ko("modal"),
  transitionProps: {
    duration: 200,
    transition: "fade-down"
  },
  withOverlay: !0,
  withCloseButton: !0
}, ct = ie((e) => {
  const { title: t, withOverlay: n, overlayProps: o, withCloseButton: r, closeButtonProps: s, children: a, radius: i, opened: l, stackId: u, zIndex: f, ...h } = Q("Modal", Sy, e), d = p.use(df), m = !!t || r, g = d && u ? {
    closeOnEscape: d.currentId === u,
    trapFocus: d.currentId === u,
    zIndex: d.getZIndex(u),
    __handledEscapeEvents: d.handledEscapeEvents
  } : {}, b = n === !1 ? !1 : u && d ? d.currentId === u : l;
  return p.useEffect(() => {
    d && u && (l ? d.addModal(u, f || ko("modal")) : d.removeModal(u));
  }, [
    l,
    u,
    f
  ]), /* @__PURE__ */ c.jsxs(yr, {
    radius: i,
    opened: l,
    zIndex: d && u ? d.getZIndex(u) : f,
    ...h,
    ...g,
    children: [n && /* @__PURE__ */ c.jsx(Ls, {
      visible: b,
      transitionProps: d && u ? { duration: 0 } : void 0,
      ...o
    }), /* @__PURE__ */ c.jsxs(Ds, {
      radius: i,
      __hidden: d && u && l ? u !== d.currentId : !1,
      children: [m && /* @__PURE__ */ c.jsxs(Os, { children: [t && /* @__PURE__ */ c.jsx($s, { children: t }), r && /* @__PURE__ */ c.jsx(Ms, { ...s })] }), /* @__PURE__ */ c.jsx(Is, { children: a })]
    })]
  });
});
ct.classes = ln;
ct.displayName = "@mantine/core/Modal";
ct.Root = yr;
ct.Overlay = Ls;
ct.Content = Ds;
ct.Body = Is;
ct.Header = Os;
ct.Title = $s;
ct.CloseButton = Ms;
ct.Stack = ff;
function Cy(e, t) {
  const n = t.trim().toLowerCase();
  if (n === "") return;
  const o = Object.values(e).filter((r) => !r.disabled && r.label.trim().toLowerCase() === n);
  return o.length === 1 ? o[0] : void 0;
}
function jy(e) {
  return "group" in e;
}
function Ki({ data: e }) {
  if (jy(e)) {
    const r = e.items.map((s) => /* @__PURE__ */ c.jsx(Ki, { data: s }, s.value));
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
Ki.displayName = "@mantine/core/NativeSelectOption";
const ky = {
  size: "sm",
  rightSectionPointerEvents: "none"
}, Hn = ie((e) => {
  const { data: t, children: n, size: o, error: r, rightSection: s, unstyled: a, ...i } = Q([
    "Input",
    "InputWrapper",
    "NativeSelect"
  ], ky, e), l = Nd(t).map((u, f) => /* @__PURE__ */ c.jsx(Ki, { data: u }, f));
  return /* @__PURE__ */ c.jsx(jt, {
    component: "select",
    ...i,
    __staticSelector: "NativeSelect",
    size: o,
    pointer: !0,
    error: r,
    unstyled: a,
    rightSection: s || /* @__PURE__ */ c.jsx(gr, {
      size: o,
      error: r,
      unstyled: a
    }),
    children: n || l
  });
});
Hn.classes = jt.classes;
Hn.displayName = "@mantine/core/NativeSelect";
function pf(e, t) {
  var n = {};
  for (var o in e)
    Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++)
      t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
  return n;
}
var yo;
(function(e) {
  e.event = "event", e.props = "prop";
})(yo || (yo = {}));
function gn() {
}
function Ey(e) {
  var t, n = void 0;
  return function() {
    for (var o = [], r = arguments.length; r--; ) o[r] = arguments[r];
    return t && o.length === t.length && o.every(function(s, a) {
      return s === t[a];
    }) || (t = o, n = e.apply(void 0, o)), n;
  };
}
function tr(e) {
  return !!(e || "").match(/\d/);
}
function yn(e) {
  return e == null;
}
function Ry(e) {
  return typeof e == "number" && isNaN(e);
}
function hf(e) {
  return yn(e) || Ry(e) || typeof e == "number" && !isFinite(e);
}
function mf(e) {
  return e.replace(/[-[\]/{}()*+?.\\^$|]/g, "\\$&");
}
function Ny(e) {
  switch (e) {
    case "lakh":
      return /(\d+?)(?=(\d\d)+(\d)(?!\d))(\.\d+)?/g;
    case "wan":
      return /(\d)(?=(\d{4})+(?!\d))/g;
    default:
      return /(\d)(?=(\d{3})+(?!\d))/g;
  }
}
function Ty(e, t, n) {
  var o = Ny(n), r = e.search(/[1-9]/);
  return r = r === -1 ? e.length : r, e.substring(0, r) + e.substring(r, e.length).replace(o, "$1" + t);
}
function hl(e) {
  var t = p.useRef(e);
  t.current = e;
  var n = p.useRef(function() {
    for (var o = [], r = arguments.length; r--; ) o[r] = arguments[r];
    return t.current.apply(t, o);
  });
  return n.current;
}
function Yi(e, t) {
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
function Py(e) {
  if (!e)
    return e;
  var t = e[0] === "-";
  t && (e = e.substring(1, e.length));
  var n = e.split("."), o = n[0].replace(/^0+/, "") || "0", r = n[1] || "";
  return (t ? "-" : "") + o + (r ? "." + r : "");
}
function gf(e, t, n) {
  for (var o = "", r = n ? "0" : "", s = 0; s <= t - 1; s++)
    o += e[s] || r;
  return o;
}
function ml(e, t) {
  return Array(t + 1).join(e);
}
function vf(e) {
  var t = e + "", n = t[0] === "-" ? "-" : "";
  n && (t = t.substring(1));
  var o = t.split(/[eE]/g), r = o[0], s = o[1];
  if (s = Number(s), !s)
    return n + r;
  r = r.replace(".", "");
  var a = 1 + s, i = r.length;
  return a < 0 ? r = "0." + ml("0", Math.abs(a)) + r : a >= i ? r = r + ml("0", a - i) : r = (r.substring(0, a) || "0") + "." + r.substring(a), n + r;
}
function gl(e, t, n) {
  if (["", "-"].indexOf(e) !== -1)
    return e;
  var o = (e.indexOf(".") !== -1 || n) && t, r = Yi(e), s = r.beforeDecimal, a = r.afterDecimal, i = r.hasNegation, l = parseFloat("0." + (a || "0")), u = a.length <= t ? "0." + a : l.toFixed(t), f = u.split("."), h = s;
  s && Number(f[0]) && (h = s.split("").reverse().reduce(function(b, x, w) {
    return b.length > w ? (Number(b[0]) + Number(x)).toString() + b.substring(1, b.length) : x + b;
  }, f[0]));
  var d = gf(f[1] || "", t, n), m = i ? "-" : "", g = o ? "." : "";
  return "" + m + h + g + d;
}
function In(e, t) {
  if (e.value = e.value, e !== null) {
    if (e.createTextRange) {
      var n = e.createTextRange();
      return n.move("character", t), n.select(), !0;
    }
    return e.selectionStart || e.selectionStart === 0 ? (e.focus(), e.setSelectionRange(t, t), !0) : (e.focus(), !1);
  }
}
var yf = Ey(function(e, t) {
  for (var n = 0, o = 0, r = e.length, s = t.length; e[n] === t[n] && n < r; )
    n++;
  for (; e[r - 1 - o] === t[s - 1 - o] && s - o > n && r - o > n; )
    o++;
  return {
    from: { start: n, end: r - o },
    to: { start: n, end: s - o }
  };
}), Ay = function(e, t) {
  var n = Math.min(e.selectionStart, t);
  return {
    from: { start: n, end: e.selectionEnd },
    to: { start: n, end: t }
  };
};
function Iy(e, t, n) {
  return Math.min(Math.max(e, t), n);
}
function la(e) {
  return Math.max(e.selectionStart, e.selectionEnd);
}
function My() {
  return typeof navigator < "u" && !(navigator.platform && /iPhone|iPod/.test(navigator.platform));
}
function Dy(e) {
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
function Oy(e) {
  var t = e.currentValue, n = e.formattedValue, o = e.currentValueIndex, r = e.formattedValueIndex;
  return t[o] === n[r];
}
function Ly(e, t, n, o, r, s, a) {
  a === void 0 && (a = Oy);
  var i = r.findIndex(function(j) {
    return j;
  }), l = e.slice(0, i);
  !t && !n.startsWith(l) && (t = l, n = l + n, o = o + l.length);
  for (var u = n.length, f = e.length, h = {}, d = new Array(u), m = 0; m < u; m++) {
    d[m] = -1;
    for (var g = 0, b = f; g < b; g++) {
      var x = a({
        currentValue: n,
        lastValue: t,
        formattedValue: e,
        currentValueIndex: m,
        formattedValueIndex: g
      });
      if (x && h[g] !== !0) {
        d[m] = g, h[g] = !0;
        break;
      }
    }
  }
  for (var w = o; w < u && (d[w] === -1 || !s(n[w])); )
    w++;
  var k = w === u || d[w] === -1 ? f : d[w];
  for (w = o - 1; w > 0 && d[w] === -1; )
    w--;
  var S = w === -1 || d[w] === -1 ? 0 : d[w] + 1;
  return S > k ? k : o - S < k - o ? S : k;
}
function vl(e, t, n, o) {
  var r = e.length;
  if (t = Iy(t, 0, r), o === "left") {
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
function $y(e) {
  for (var t = Array.from({ length: e.length + 1 }).map(function() {
    return !0;
  }), n = 0, o = t.length; n < o; n++)
    t[n] = !!(tr(e[n]) || tr(e[n - 1]));
  return t;
}
function bf(e, t, n, o, r, s) {
  s === void 0 && (s = gn);
  var a = hl(function(g, b) {
    var x, w;
    return hf(g) ? (w = "", x = "") : typeof g == "number" || b ? (w = typeof g == "number" ? vf(g) : g, x = o(w)) : (w = r(g, void 0), x = o(w)), { formattedValue: x, numAsString: w };
  }), i = p.useState(function() {
    return a(yn(e) ? t : e, n);
  }), l = i[0], u = i[1], f = hl(function(g, b) {
    g.formattedValue !== l.formattedValue && u({
      formattedValue: g.formattedValue,
      numAsString: g.value
    }), s(g, b);
  }), h = e, d = n;
  yn(e) && (h = l.numAsString, d = !0);
  var m = a(h, d);
  return p.useMemo(function() {
    u(m);
  }, [m.formattedValue]), p.useEffect(function() {
    if (!yn(t) && yn(e) && l.formattedValue !== "") {
      var g = parseFloat(l.numAsString);
      f({
        formattedValue: l.formattedValue,
        value: l.numAsString,
        floatValue: isNaN(g) ? void 0 : g
      }, { event: void 0, source: yo.props });
    }
  }, []), [l, f];
}
function _y(e) {
  return e.replace(/[^0-9]/g, "");
}
function zy(e) {
  return e;
}
function Fy(e) {
  var t = e.type;
  t === void 0 && (t = "text");
  var n = e.displayType;
  n === void 0 && (n = "input");
  var o = e.customInput, r = e.renderText, s = e.getInputRef, a = e.format;
  a === void 0 && (a = zy);
  var i = e.removeFormatting;
  i === void 0 && (i = _y);
  var l = e.defaultValue, u = e.valueIsNumericString, f = e.onValueChange, h = e.isAllowed, d = e.onChange;
  d === void 0 && (d = gn);
  var m = e.onKeyDown;
  m === void 0 && (m = gn);
  var g = e.onMouseUp;
  g === void 0 && (g = gn);
  var b = e.onFocus;
  b === void 0 && (b = gn);
  var x = e.onBlur;
  x === void 0 && (x = gn);
  var w = e.value, k = e.getCaretBoundary;
  k === void 0 && (k = $y);
  var S = e.isValidInputCharacter;
  S === void 0 && (S = tr);
  var j = e.isCharacterSame, R = pf(e, ["type", "displayType", "customInput", "renderText", "getInputRef", "format", "removeFormatting", "defaultValue", "valueIsNumericString", "onValueChange", "isAllowed", "onChange", "onKeyDown", "onMouseUp", "onFocus", "onBlur", "value", "getCaretBoundary", "isValidInputCharacter", "isCharacterSame"]), N = bf(w, l, !!u, a, i, f), A = N[0], v = A.formattedValue, P = A.numAsString, O = N[1], $ = p.useRef(), _ = p.useRef({ formattedValue: v, numAsString: P }), z = function(H, X) {
    _.current = { formattedValue: H.formattedValue, numAsString: H.value }, O(H, X);
  }, V = p.useState(!1), L = V[0], E = V[1], D = p.useRef(null), I = p.useRef({
    setCaretTimeout: null,
    focusTimeout: null
  });
  p.useEffect(function() {
    return E(!0), function() {
      clearTimeout(I.current.setCaretTimeout), clearTimeout(I.current.focusTimeout);
    };
  }, []);
  var B = a, M = function(H, X) {
    var ue = parseFloat(X);
    return {
      formattedValue: H,
      value: X,
      floatValue: isNaN(ue) ? void 0 : ue
    };
  }, F = function(H, X, ue) {
    H.selectionStart === 0 && H.selectionEnd === H.value.length || (In(H, X), I.current.setCaretTimeout = setTimeout(function() {
      H.value === ue && H.selectionStart !== X && In(H, X);
    }, 0));
  }, U = function(H, X, ue) {
    return vl(H, X, k(H), ue);
  }, q = function(H, X, ue) {
    var Re = k(X), De = Ly(X, v, H, ue, Re, S, j);
    return De = vl(X, De, Re), De;
  }, J = function(H) {
    var X = H.formattedValue;
    X === void 0 && (X = "");
    var ue = H.input, Re = H.source, De = H.event, ye = H.numAsString, be;
    if (ue) {
      var Ce = H.inputValue || ue.value, Le = la(ue);
      ue.value = X, be = q(Ce, X, Le), be !== void 0 && F(ue, be, X);
    }
    X !== v && z(M(X, ye), { event: De, source: Re });
  };
  p.useEffect(function() {
    var H = _.current, X = H.formattedValue, ue = H.numAsString;
    (v !== X || P !== ue) && z(M(v, P), {
      event: void 0,
      source: yo.props
    });
  }, [v, P]);
  var fe = D.current ? la(D.current) : void 0, oe = typeof window < "u" ? p.useLayoutEffect : p.useEffect;
  oe(function() {
    var H = D.current;
    if (v !== _.current.formattedValue && H) {
      var X = q(_.current.formattedValue, v, fe);
      H.value = v, F(H, X, v);
    }
  }, [v]);
  var ne = function(H, X, ue) {
    var Re = X.target, De = $.current ? Ay($.current, Re.selectionEnd) : yf(v, H), ye = Object.assign(Object.assign({}, De), { lastValue: v }), be = i(H, ye), Ce = B(be);
    if (be = i(Ce, void 0), h && !h(M(Ce, be))) {
      var Le = X.target, pe = la(Le), vt = q(H, v, pe);
      return Le.value = v, F(Le, vt, v), !1;
    }
    return J({
      formattedValue: Ce,
      numAsString: be,
      inputValue: H,
      event: X,
      source: ue,
      input: X.target
    }), !0;
  }, de = function(H, X) {
    X === void 0 && (X = 0);
    var ue = H.selectionStart, Re = H.selectionEnd;
    $.current = { selectionStart: ue, selectionEnd: Re + X };
  }, Y = function(H) {
    var X = H.target, ue = X.value, Re = ne(ue, H, yo.event);
    Re && d(H), $.current = void 0;
  }, K = function(H) {
    var X = H.target, ue = H.key, Re = X.selectionStart, De = X.selectionEnd, ye = X.value;
    ye === void 0 && (ye = "");
    var be;
    ue === "ArrowLeft" || ue === "Backspace" ? be = Math.max(Re - 1, 0) : ue === "ArrowRight" ? be = Math.min(Re + 1, ye.length) : ue === "Delete" && (be = Re);
    var Ce = 0;
    ue === "Delete" && Re === De && (Ce = 1);
    var Le = ue === "ArrowLeft" || ue === "ArrowRight";
    if (be === void 0 || Re !== De && !Le) {
      m(H), de(X, Ce);
      return;
    }
    var pe = be;
    if (Le) {
      var vt = ue === "ArrowLeft" ? "left" : "right";
      pe = U(ye, be, vt), pe !== be && H.preventDefault();
    } else ue === "Delete" && !S(ye[be]) ? pe = U(ye, be, "right") : ue === "Backspace" && !S(ye[be]) && (pe = U(ye, be, "left"));
    pe !== be && F(X, pe, ye), m(H), de(X, Ce);
  }, ce = function(H) {
    var X = H.target, ue = function() {
      var Re = X.selectionStart, De = X.selectionEnd, ye = X.value;
      if (ye === void 0 && (ye = ""), Re === De) {
        var be = U(ye, Re);
        be !== Re && F(X, be, ye);
      }
    };
    ue(), requestAnimationFrame(function() {
      ue();
    }), g(H), de(X);
  }, xe = function(H) {
    H.persist && H.persist();
    var X = H.target, ue = H.currentTarget;
    D.current = X, I.current.focusTimeout = setTimeout(function() {
      var Re = X.selectionStart, De = X.selectionEnd, ye = X.value;
      ye === void 0 && (ye = "");
      var be = U(ye, Re);
      be !== Re && !(Re === 0 && De === ye.length) && F(X, be, ye), b(Object.assign(Object.assign({}, H), { currentTarget: ue }));
    }, 0);
  }, he = function(H) {
    D.current = null, clearTimeout(I.current.focusTimeout), clearTimeout(I.current.setCaretTimeout), x(H);
  }, Ee = L && My() ? "numeric" : void 0, re = Object.assign({ inputMode: Ee }, R, {
    type: t,
    value: v,
    onChange: Y,
    onKeyDown: K,
    onMouseUp: ce,
    onFocus: xe,
    onBlur: he
  });
  if (n === "text")
    return r ? mn.createElement(mn.Fragment, null, r(v, R) || null) : mn.createElement("span", Object.assign({}, R, { ref: s }), v);
  if (o) {
    var W = o;
    return mn.createElement(W, Object.assign({}, re, { ref: s }));
  }
  return mn.createElement("input", Object.assign({}, re, { ref: s }));
}
function yl(e, t) {
  var n = t.decimalScale, o = t.fixedDecimalScale, r = t.prefix;
  r === void 0 && (r = "");
  var s = t.suffix;
  s === void 0 && (s = "");
  var a = t.allowNegative, i = t.thousandsGroupStyle;
  if (i === void 0 && (i = "thousand"), e === "" || e === "-")
    return e;
  var l = _s(t), u = l.thousandSeparator, f = l.decimalSeparator, h = n !== 0 && e.indexOf(".") !== -1 || n && o, d = Yi(e, a), m = d.beforeDecimal, g = d.afterDecimal, b = d.addNegation;
  return n !== void 0 && (g = gf(g, n, !!o)), u && (m = Ty(m, u, i)), r && (m = r + m), s && (g = g + s), b && (m = "-" + m), e = m + (h && f || "") + g, e;
}
function _s(e) {
  var t = e.decimalSeparator;
  t === void 0 && (t = ".");
  var n = e.thousandSeparator, o = e.allowedDecimalSeparators;
  return n === !0 && (n = ","), o || (o = [t, "."]), {
    decimalSeparator: t,
    thousandSeparator: n,
    allowedDecimalSeparators: o
  };
}
function By(e, t) {
  e === void 0 && (e = "");
  var n = new RegExp("(-)"), o = new RegExp("(-)(.)*(-)"), r = n.test(e), s = o.test(e);
  return e = e.replace(/-/g, ""), r && !s && t && (e = "-" + e), e;
}
function Vy(e, t) {
  return new RegExp("(^-)|[0-9]|" + mf(e), "g");
}
function Hy(e, t, n) {
  return e === "" ? !0 : !t?.match(/\d/) && !n?.match(/\d/) && typeof e == "string" && !isNaN(Number(e));
}
function Uy(e, t, n) {
  var o;
  t === void 0 && (t = Dy(e));
  var r = n.allowNegative, s = n.prefix;
  s === void 0 && (s = "");
  var a = n.suffix;
  a === void 0 && (a = "");
  var i = n.decimalScale, l = t.from, u = t.to, f = u.start, h = u.end, d = _s(n), m = d.allowedDecimalSeparators, g = d.decimalSeparator, b = e[h] === g;
  if (tr(e) && (e === s || e === a) && t.lastValue === "")
    return e;
  if (h - f === 1 && m.indexOf(e[f]) !== -1) {
    var x = i === 0 ? "" : g;
    e = e.substring(0, f) + x + e.substring(f + 1, e.length);
  }
  var w = function(D, I, B) {
    var M = !1, F = !1;
    s.startsWith("-") ? M = !1 : D.startsWith("--") ? (M = !1, F = !0) : a.startsWith("-") && D.length === a.length ? M = !1 : D[0] === "-" && (M = !0);
    var U = M ? 1 : 0;
    return F && (U = 2), U && (D = D.substring(U), I -= U, B -= U), { value: D, start: I, end: B, hasNegation: M };
  }, k = w(e, f, h), S = k.hasNegation;
  o = k, e = o.value, f = o.start, h = o.end;
  var j = w(t.lastValue, l.start, l.end), R = j.start, N = j.end, A = j.value, v = e.substring(f, h);
  e.length && A.length && (R > A.length - a.length || N < s.length) && !(v && a.startsWith(v)) && (e = A);
  var P = 0;
  e.startsWith(s) ? P += s.length : f < s.length && (P = f), e = e.substring(P), h -= P;
  var O = e.length, $ = e.length - a.length;
  e.endsWith(a) ? O = $ : (h > $ || h > e.length - a.length) && (O = h), e = e.substring(0, O), e = By(S ? "-" + e : e, r), e = (e.match(Vy(g)) || []).join("");
  var _ = e.indexOf(g);
  e = e.replace(new RegExp(mf(g), "g"), function(D, I) {
    return I === _ ? "." : "";
  });
  var z = Yi(e, r), V = z.beforeDecimal, L = z.afterDecimal, E = z.addNegation;
  return u.end - u.start < l.end - l.start && V === "" && b && !parseFloat(L) && (e = E ? "-" : ""), e;
}
function Wy(e, t) {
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
function qy(e) {
  var t = _s(e), n = t.thousandSeparator, o = t.decimalSeparator, r = e.prefix;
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
function Ky(e) {
  e = qy(e), e.decimalSeparator, e.allowedDecimalSeparators, e.thousandsGroupStyle;
  var t = e.suffix, n = e.allowNegative, o = e.allowLeadingZeros, r = e.onKeyDown;
  r === void 0 && (r = gn);
  var s = e.onBlur;
  s === void 0 && (s = gn);
  var a = e.thousandSeparator, i = e.decimalScale, l = e.fixedDecimalScale, u = e.prefix;
  u === void 0 && (u = "");
  var f = e.defaultValue, h = e.value, d = e.valueIsNumericString, m = e.onValueChange, g = pf(e, ["decimalSeparator", "allowedDecimalSeparators", "thousandsGroupStyle", "suffix", "allowNegative", "allowLeadingZeros", "onKeyDown", "onBlur", "thousandSeparator", "decimalScale", "fixedDecimalScale", "prefix", "defaultValue", "value", "valueIsNumericString", "onValueChange"]), b = _s(e), x = b.decimalSeparator, w = b.allowedDecimalSeparators, k = function(E) {
    return yl(E, e);
  }, S = function(E, D) {
    return Uy(E, D, e);
  }, j = yn(h) ? f : h, R = d ?? Hy(j, u, t);
  yn(h) ? yn(f) || (R = R || typeof f == "number") : R = R || typeof h == "number";
  var N = function(E) {
    return hf(E) ? E : (typeof E == "number" && (E = vf(E)), R && typeof i == "number" ? gl(E, i, !!l) : E);
  }, A = bf(N(h), N(f), !!R, k, S, m), v = A[0], P = v.numAsString, O = v.formattedValue, $ = A[1], _ = function(E) {
    var D = E.target, I = E.key, B = D.selectionStart, M = D.selectionEnd, F = D.value;
    if (F === void 0 && (F = ""), (I === "Backspace" || I === "Delete") && M < u.length && F !== "-") {
      E.preventDefault();
      return;
    }
    if (B !== M) {
      r(E);
      return;
    }
    I === "Backspace" && F[0] === "-" && B === u.length + 1 && n && In(D, 1), i && l && (I === "Backspace" && F[B - 1] === x ? (In(D, B - 1), E.preventDefault()) : I === "Delete" && F[B] === x && E.preventDefault()), w?.includes(I) && F[B] === x && In(D, B + 1);
    var U = a === !0 ? "," : a;
    I === "Backspace" && F[B - 1] === U && In(D, B - 1), I === "Delete" && F[B] === U && In(D, B + 1), r(E);
  }, z = function(E) {
    var D = P;
    if (D.match(/\d/g) || (D = ""), o || (D = Py(D)), l && i && (D = gl(D, i, l)), D !== P) {
      var I = yl(D, e);
      $({
        formattedValue: I,
        value: D,
        floatValue: parseFloat(D)
      }, {
        event: E,
        source: yo.event
      });
    }
    s(E);
  }, V = function(E) {
    return E === x ? !0 : tr(E);
  }, L = function(E) {
    var D = E.currentValue, I = E.lastValue, B = E.formattedValue, M = E.currentValueIndex, F = E.formattedValueIndex, U = D[M], q = B[F], J = yf(I, D), fe = J.to, oe = function(ne) {
      return S(ne).indexOf(".") + u.length;
    };
    return h === 0 && l && i && D[fe.start] === x && oe(D) < M && oe(B) > F ? !1 : M >= fe.start && M < fe.end && w && w.includes(U) && q === x ? !0 : U === q;
  };
  return Object.assign(Object.assign({}, g), {
    value: O,
    valueIsNumericString: !1,
    isValidInputCharacter: V,
    isCharacterSame: L,
    onValueChange: $,
    format: k,
    removeFormatting: S,
    getCaretBoundary: function(E) {
      return Wy(E, e);
    },
    onKeyDown: _,
    onBlur: z
  });
}
function Yy(e) {
  var t = Ky(e);
  return mn.createElement(Fy, Object.assign({}, t));
}
function bl(e, t) {
  return /\d/.test(e) || e === t;
}
function Xy(e, t, n, o) {
  let r = 0;
  for (let s = 0; s < t && s < e.length; s += 1) bl(e[s], o) && (r += 1);
  if (r === 0) return Math.min(t, n.length);
  for (let s = 0; s < n.length; s += 1) if (bl(n[s], o) && (r -= 1, r === 0))
    return s + 1;
  return n.length;
}
function Gy(e, t) {
  let n = 0;
  for (; t + n < e.length && /\d/.test(e[t + n]); ) n += 1;
  return n;
}
function Jy(e, { decimalSeparator: t, thousandSeparator: n, allowedDecimalSeparators: o, thousandsGroupStyle: r }) {
  const s = new Set([...o, t].filter((m) => m.length === 1)), a = e.split(""), i = a.reduce((m, g, b) => (s.has(g) && m.push(b), m), []);
  if (i.length === 0) return e;
  const l = i[i.length - 1], u = a[l], f = i.filter((m) => a[m] === u).length, h = r === "wan" ? 4 : 3;
  let d = -1;
  return f === 1 && (u === t ? d = l : u === n ? d = Gy(e, l + 1) === h ? -1 : l : d = l), a.map((m, g) => g === d ? t : s.has(m) && m !== n ? "" : m).join("");
}
function wl({ direction: e, style: t, ...n }) {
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
var _a = {
  root: "m_e2f5cd4e",
  controls: "m_95e17d22",
  control: "m_80b4b171"
};
const Zy = /^(0\.0*|-0(\.0*)?)$/, xl = /^-?0\d+(\.\d+)?\.?$/, Qy = /\.\d*0$/, wf = /^-?\d+\.$/;
function za(e) {
  return typeof e == "string" && e !== "" && !Number.isNaN(Number(e));
}
function ua(e) {
  return typeof e == "bigint";
}
function da(e) {
  return typeof e == "number" ? e < Number.MAX_SAFE_INTEGER : e === "" || za(e) && Number(e) < Number.MAX_SAFE_INTEGER;
}
function xf(e, t) {
  return e === "" || e === "-" || !t && e.startsWith("-") ? !1 : /^-?\d+$/.test(e);
}
function fa(e, t) {
  return typeof e == "bigint" ? !0 : e === "" || xf(e, t);
}
function Vo(e) {
  if (!/^-?\d+$/.test(e)) return null;
  try {
    return BigInt(e);
  } catch {
    return null;
  }
}
function Dr(e) {
  if (typeof e == "bigint") return e;
  if (typeof e == "number" && Number.isFinite(e) && Number.isInteger(e)) return BigInt(e);
}
function Br(e, t, n) {
  return t !== void 0 && e < t ? t : n !== void 0 && e > n ? n : e;
}
function eb(e) {
  return e.toString().replace(".", "").length;
}
function tb(e, t) {
  return (typeof e == "number" ? e < Number.MAX_SAFE_INTEGER : !Number.isNaN(Number(e))) && !Number.isNaN(e) && eb(t) < 14 && t !== "";
}
function nb(e, t, n) {
  return e === void 0 ? !0 : (t === void 0 || e >= t) && (n === void 0 || e <= n);
}
const pa = {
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
}, Sf = _e((e, { size: t }) => ({ controls: { "--ni-chevron-size": Fe(t, "ni-chevron-size") } }));
function Sl(e, t) {
  return t ? `${e}.` : e;
}
function ob(e, t) {
  const n = wf.test(e), o = t.trim ? e.replace(/^0+(?=\d)/, "") : e, r = parseFloat(o);
  if (Number.isNaN(r)) return o;
  if (!t.clamp) return t.trim ? Sl(r, n) : e;
  const s = r > Number.MAX_SAFE_INTEGER && t.max !== void 0 ? t.max : xn(r, t.min, t.max);
  return !t.trim && s === r ? e : Sl(s, n);
}
function rb(e, t) {
  if (e === "" || e === "-") return e;
  const n = Vo(e);
  return n === null ? e : t.clampBehavior === "blur" ? Br(n, t.min, t.max) : n;
}
const bo = Rn((e) => {
  const t = Q([
    "Input",
    "InputWrapper",
    "NumberInput"
  ], pa, e), { className: n, classNames: o, styles: r, unstyled: s, vars: a, onChange: i, onValueChange: l, value: u, defaultValue: f, max: h, min: d, step: m, hideControls: g, rightSection: b, isAllowed: x, clampBehavior: w, onBlur: k, allowDecimal: S, decimalScale: j, onKeyDown: R, onKeyDownCapture: N, handlersRef: A, startValue: v, disabled: P, rightSectionPointerEvents: O, allowNegative: $, readOnly: _, size: z, rightSectionWidth: V, stepHoldInterval: L, stepHoldDelay: E, allowLeadingZeros: D, withKeyboardEvents: I, trimLeadingZeroesOnBlur: B, allowedDecimalSeparators: M, selectAllOnFocus: F, onMinReached: U, onMaxReached: q, onFocus: J, attributes: fe, ref: oe, ...ne } = t, de = $ ?? !0, Y = D ?? !0, K = Me({
    name: "NumberInput",
    classes: _a,
    props: t,
    classNames: o,
    styles: r,
    unstyled: s,
    attributes: fe,
    vars: a,
    varsResolver: Sf
  }), { resolvedClassNames: ce, resolvedStyles: xe } = fr({
    classNames: o,
    styles: r,
    props: t
  }), he = p.useRef(ua(u) || ua(f) ? "bigint" : "number");
  ua(u) ? he.current = "bigint" : typeof u == "number" && (he.current = "number");
  const Ee = he.current === "bigint", [re, W] = et({
    value: u,
    defaultValue: f,
    finalValue: "",
    onChange: i
  }), H = E !== void 0 && L !== void 0, X = p.useRef(null), ue = p.useRef(null), Re = p.useRef(0), De = typeof d == "number" ? d : void 0, ye = typeof h == "number" ? h : void 0, be = typeof m == "number" ? m : pa.step, Ce = typeof v == "number" ? v : pa.startValue, Le = Dr(d), pe = Dr(h), vt = Dr(m) ?? BigInt(1), Te = Dr(v) ?? BigInt(0), yt = (Z) => !xf(Z, de) || Y && xl.test(Z) ? Z : Vo(Z) ?? Z, Gn = (Z) => {
    const le = Number(Z);
    return Number.isSafeInteger(le) ? le : void 0;
  }, Ot = (Z, le) => {
    le.source === "event" && W(Ee ? yt(Z.value) : tb(Z.floatValue, Z.value) && !Zy.test(Z.value) && !(Y && xl.test(Z.value)) && !Qy.test(Z.value) && !wf.test(Z.value) ? Z.floatValue : Z.value), l?.(Z, le);
  }, dn = (Z) => {
    const le = String(Z).match(/(?:\.(\d+))?(?:[eE]([+-]?\d+))?$/);
    return le ? Math.max(0, (le[1] ? le[1].length : 0) - (le[2] ? +le[2] : 0)) : 0;
  }, Lt = (Z) => {
    X.current && typeof Z < "u" && X.current.setSelectionRange(Z, Z);
  }, Jn = p.useRef(Yr);
  Jn.current = () => {
    if (Ee) {
      if (!fa(re, de)) return;
      let Ye;
      const Xe = re;
      if (typeof Xe == "bigint") {
        const lt = Xe + vt;
        pe !== void 0 && lt > pe && q?.(), Ye = pe !== void 0 && lt > pe ? pe : lt;
      } else if (typeof Xe == "string" && Xe !== "") {
        const lt = Vo(Xe);
        if (lt === null) return;
        const pn = lt + vt;
        pe !== void 0 && pn > pe && q?.(), Ye = pe !== void 0 && pn > pe ? pe : pn;
      } else Ye = Br(Te, Le, pe);
      const Ze = Ye.toString();
      W(Ye), l?.({
        floatValue: Gn(Ye),
        formattedValue: Ze,
        value: Ze
      }, { source: "increment" }), setTimeout(() => Lt(X.current?.value.length), 0);
      return;
    }
    if (!da(re)) return;
    let Z;
    const le = dn(re), Qn = dn(be), eo = Math.max(le, Qn), bt = 10 ** eo;
    if (!za(re) && (typeof re != "number" || Number.isNaN(re))) Z = xn(Ce, De, ye);
    else if (ye !== void 0) {
      const Ye = (Math.round(Number(re) * bt) + Math.round(be * bt)) / bt;
      Ye > ye && q?.(), Z = Ye <= ye ? Ye : ye;
    } else Z = (Math.round(Number(re) * bt) + Math.round(be * bt)) / bt;
    const rt = Z.toFixed(eo);
    W(parseFloat(rt)), l?.({
      floatValue: parseFloat(rt),
      formattedValue: rt,
      value: rt
    }, { source: "increment" }), setTimeout(() => Lt(X.current?.value.length), 0);
  };
  const Zn = p.useRef(Yr);
  Zn.current = () => {
    if (Ee) {
      if (!fa(re, de)) return;
      let Xe;
      const Ze = Le !== void 0 ? Le : de ? void 0 : BigInt(0), lt = re;
      if (typeof lt == "bigint") {
        const to = lt - vt;
        Ze !== void 0 && to < Ze && U?.(), Xe = Ze !== void 0 && to < Ze ? Ze : to;
      } else if (typeof lt == "string" && lt !== "") {
        const to = Vo(lt);
        if (to === null) return;
        const Qs = to - vt;
        Ze !== void 0 && Qs < Ze && U?.(), Xe = Ze !== void 0 && Qs < Ze ? Ze : Qs;
      } else Xe = Br(Te, Ze, pe);
      const pn = Xe.toString();
      W(Xe), l?.({
        floatValue: Gn(Xe),
        formattedValue: pn,
        value: pn
      }, { source: "decrement" }), setTimeout(() => Lt(X.current?.value.length), 0);
      return;
    }
    if (!da(re)) return;
    let Z;
    const le = De !== void 0 ? De : de ? Number.MIN_SAFE_INTEGER : 0, Qn = dn(re), eo = dn(be), bt = Math.max(Qn, eo), rt = 10 ** bt;
    if (!za(re) && typeof re != "number" || Number.isNaN(re)) Z = xn(Ce, le, ye);
    else {
      const Xe = (Math.round(Number(re) * rt) - Math.round(be * rt)) / rt;
      le !== void 0 && Xe < le && U?.(), Z = le !== void 0 && Xe < le ? le : Xe;
    }
    const Ye = Z.toFixed(bt);
    W(parseFloat(Ye)), l?.({
      floatValue: parseFloat(Ye),
      formattedValue: Ye,
      value: Ye
    }, { source: "decrement" }), setTimeout(() => Lt(X.current?.value.length), 0);
  };
  const nt = (Z) => {
    const le = Z.clipboardData.getData("text"), Qn = ne.decimalSeparator || ".", eo = ne.thousandSeparator === !0 ? "," : ne.thousandSeparator === !1 ? void 0 : ne.thousandSeparator, bt = Jy(le, {
      decimalSeparator: Qn,
      thousandSeparator: eo,
      allowedDecimalSeparators: M || [".", ","],
      thousandsGroupStyle: ne.thousandsGroupStyle
    });
    if (bt !== le) {
      Z.preventDefault();
      const rt = X.current;
      if (rt) {
        const Ye = rt.selectionStart ?? 0, Xe = rt.selectionEnd ?? 0, Ze = rt.value, lt = Ze.substring(0, Ye) + bt + Ze.substring(Xe);
        Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value")?.set?.call(rt, lt), rt.dispatchEvent(new Event("change", { bubbles: !0 }));
        const pn = Ye + bt.length;
        setTimeout(() => Lt(Xy(lt, pn, rt.value, Qn)), 0);
      }
    }
    ne.onPaste?.(Z);
  }, Ht = (Z) => {
    R?.(Z), !(_ || !I) && (Z.key === "ArrowUp" && (Z.preventDefault(), Jn.current?.()), Z.key === "ArrowDown" && (Z.preventDefault(), Zn.current?.()));
  }, Nr = (Z) => {
    if (N?.(Z), Z.key === "Backspace") {
      const le = X.current;
      le && le.selectionStart === 0 && le.selectionStart === le.selectionEnd && (Z.preventDefault(), window.setTimeout(() => Lt(0), 0));
    }
  }, Tr = (Z) => {
    F && window.setTimeout(() => X.current?.select(), 0), J?.(Z);
  }, Zs = (Z) => {
    let le = re;
    Ee ? (w === "blur" && typeof le == "bigint" && (le = Br(le, Le, pe)), B && typeof le == "string" && (le = rb(le, {
      min: Le,
      max: pe,
      clampBehavior: w
    }))) : typeof le == "number" ? w === "blur" && (le = xn(le, De, ye)) : typeof le == "string" && (le = ob(le, {
      min: De,
      max: ye,
      trim: !!B && dn(le) < 15,
      clamp: w === "blur"
    })), re !== le && W(le), k?.(Z);
  };
  fu(A, {
    increment: Jn.current,
    decrement: Zn.current
  });
  const Pr = (Z) => {
    Z ? Jn.current?.() : Zn.current?.(), Re.current += 1;
  }, Ke = (Z) => {
    if (Pr(Z), H) {
      const le = typeof L == "number" ? L : L(Re.current);
      ue.current = window.setTimeout(() => Ke(Z), le);
    }
  }, ot = (Z, le) => {
    Z.preventDefault(), X.current?.focus(), Pr(le), H && (ue.current = window.setTimeout(() => Ke(le), E));
  }, fn = () => {
    ue.current && window.clearTimeout(ue.current), ue.current = null, Re.current = 0;
  }, Up = /* @__PURE__ */ c.jsxs("div", {
    ...K("controls"),
    children: [/* @__PURE__ */ c.jsx(zn, {
      ...K("control"),
      tabIndex: -1,
      "aria-hidden": !0,
      disabled: P || typeof re == "number" && ye !== void 0 && re >= ye || typeof re == "bigint" && pe !== void 0 && re >= pe,
      mod: { direction: "up" },
      onMouseDown: (Z) => Z.preventDefault(),
      onPointerDown: (Z) => {
        ot(Z, !0);
      },
      onPointerUp: fn,
      onPointerLeave: fn,
      children: /* @__PURE__ */ c.jsx(wl, { direction: "up" })
    }), /* @__PURE__ */ c.jsx(zn, {
      ...K("control"),
      tabIndex: -1,
      "aria-hidden": !0,
      disabled: P || typeof re == "number" && De !== void 0 && re <= De || typeof re == "bigint" && Le !== void 0 && re <= Le,
      mod: { direction: "down" },
      onMouseDown: (Z) => Z.preventDefault(),
      onPointerDown: (Z) => {
        ot(Z, !1);
      },
      onPointerUp: fn,
      onPointerLeave: fn,
      children: /* @__PURE__ */ c.jsx(wl, { direction: "down" })
    })]
  });
  return /* @__PURE__ */ c.jsx(jt, {
    component: Yy,
    allowNegative: $,
    className: rn(_a.root, n),
    size: z,
    ...ne,
    inputMode: Ee ? "numeric" : "decimal",
    readOnly: _,
    disabled: P,
    value: typeof re == "bigint" ? re.toString() : re,
    getInputRef: We(oe, X),
    onValueChange: Ot,
    rightSection: g || _ || !(Ee ? fa(re, de) : da(re)) ? b : b || Up,
    classNames: ce,
    styles: xe,
    unstyled: s,
    __staticSelector: "NumberInput",
    decimalScale: Ee ? 0 : S ? j : 0,
    onPaste: nt,
    onFocus: Tr,
    onKeyDown: Ht,
    onKeyDownCapture: Nr,
    rightSectionPointerEvents: O ?? (P ? "none" : void 0),
    rightSectionWidth: V ?? `var(--ni-right-section-width-${z || "sm"})`,
    allowLeadingZeros: D,
    allowedDecimalSeparators: M,
    onBlur: Zs,
    attributes: fe,
    isAllowed: (Z) => {
      if (!(!x || x(Z))) return !1;
      if (w !== "strict") return !0;
      if (!Ee) return nb(Z.floatValue, De, ye);
      if (Z.value === "" || Z.value === "-") return !0;
      const le = Vo(Z.value);
      return le === null ? !0 : (Le === void 0 || le >= Le) && (pe === void 0 || le <= pe);
    }
  });
});
bo.classes = {
  ...jt.classes,
  ..._a
};
bo.varsResolver = Sf;
bo.displayName = "@mantine/core/NumberInput";
const Xi = p.createContext(null), Gi = Rn(((e) => {
  const { value: t, defaultValue: n, onChange: o, size: r, wrapperProps: s, children: a, name: i, readOnly: l, disabled: u, ...f } = Q("RadioGroup", null, e), h = It(i), [d, m] = et({
    value: t,
    defaultValue: n,
    finalValue: "",
    onChange: o
  }), g = (b) => !l && m(typeof b == "string" ? b : b.currentTarget.value);
  return /* @__PURE__ */ c.jsx(Xi, {
    value: {
      value: d,
      onChange: g,
      size: r,
      name: h,
      disabled: u
    },
    children: /* @__PURE__ */ c.jsx(Pt.Wrapper, {
      size: r,
      ...s,
      ...f,
      labelElement: "div",
      __staticSelector: "RadioGroup",
      children: /* @__PURE__ */ c.jsx($d, {
        role: "radiogroup",
        children: a
      })
    })
  });
}));
Gi.classes = Pt.Wrapper.classes;
Gi.displayName = "@mantine/core/RadioGroup";
var Cf = { card: "m_9dc8ae12" };
const jf = p.createContext(null), sb = { withBorder: !0 }, kf = _e((e, { radius: t }) => ({ card: { "--card-radius": Ct(t) } })), zs = ie((e) => {
  const t = Q("RadioCard", sb, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, checked: l, mod: u, withBorder: f, value: h, onClick: d, name: m, onKeyDown: g, attributes: b, ...x } = t, w = Me({
    name: "RadioCard",
    classes: Cf,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: b,
    vars: i,
    varsResolver: kf,
    rootSelector: "card"
  }), { dir: k } = Eo(), S = p.use(Xi), j = typeof l == "boolean" ? l : S?.value === h || !1, R = m || S?.name, N = (A) => {
    if (g?.(A), !!R && [
      "ArrowDown",
      "ArrowUp",
      "ArrowLeft",
      "ArrowRight"
    ].includes(A.nativeEvent.code)) {
      A.preventDefault();
      const v = Array.from(document.querySelectorAll(`[role="radio"][name="${R}"]`)), P = v.findIndex((_) => _ === A.target), O = P + 1 >= v.length ? 0 : P + 1, $ = P - 1 < 0 ? v.length - 1 : P - 1;
      A.nativeEvent.code === "ArrowDown" && (v[O].focus(), v[O].click()), A.nativeEvent.code === "ArrowUp" && (v[$].focus(), v[$].click()), A.nativeEvent.code === "ArrowLeft" && (v[k === "ltr" ? $ : O].focus(), v[k === "ltr" ? $ : O].click()), A.nativeEvent.code === "ArrowRight" && (v[k === "ltr" ? O : $].focus(), v[k === "ltr" ? O : $].click());
    }
  };
  return /* @__PURE__ */ c.jsx(jf, {
    value: { checked: j },
    children: /* @__PURE__ */ c.jsx(zn, {
      mod: [{
        "with-border": f,
        checked: j
      }, u],
      ...w("card"),
      ...x,
      role: "radio",
      "aria-checked": j,
      name: R,
      onClick: (A) => {
        d?.(A), S?.onChange(h || "");
      },
      onKeyDown: N
    })
  });
});
zs.displayName = "@mantine/core/RadioCard";
zs.classes = Cf;
zs.varsResolver = kf;
var Ef = {
  indicator: "m_717d7ff6",
  icon: "m_3e4da632",
  "indicator--outline": "m_2980836c"
};
const ab = { icon: lf }, Rf = _e((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = us({
    color: n || e.primaryColor,
    theme: e
  }), l = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { indicator: {
    "--radio-size": Fe(o, "radio-size"),
    "--radio-radius": t === void 0 ? void 0 : Ct(t),
    "--radio-color": s === "outline" ? l : it(n, e),
    "--radio-icon-size": typeof o == "number" ? `calc(${Fe(o, "radio-size")} * 0.4)` : Fe(o, "radio-icon-size"),
    "--radio-icon-color": r ? it(r, e) : hr(a, e) ? jo({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), Fs = ie((e) => {
  const t = Q("RadioIndicator", ab, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, icon: l, radius: u, color: f, iconColor: h, autoContrast: d, checked: m, mod: g, variant: b, disabled: x, attributes: w, ...k } = t, S = Me({
    name: "RadioIndicator",
    classes: Ef,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: w,
    vars: i,
    varsResolver: Rf,
    rootSelector: "indicator"
  }), j = p.use(jf), R = typeof m == "boolean" ? m : j?.checked || !1;
  return /* @__PURE__ */ c.jsx(ee, {
    ...S("indicator", { variant: b }),
    variant: b,
    mod: [{
      checked: R,
      disabled: x
    }, g],
    ...k,
    children: /* @__PURE__ */ c.jsx(l, { ...S("icon") })
  });
});
Fs.displayName = "@mantine/core/RadioIndicator";
Fs.classes = Ef;
Fs.varsResolver = Rf;
var Nf = {
  root: "m_f3f1af94",
  inner: "m_89c4f5e4",
  icon: "m_f3ed6b2b",
  radio: "m_8a3dbb89",
  "radio--outline": "m_1bfe9d39"
};
const ib = {
  labelPosition: "right",
  withErrorStyles: !0
}, Tf = _e((e, { size: t, radius: n, color: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = us({
    color: o || e.primaryColor,
    theme: e
  }), l = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { root: {
    "--radio-size": Fe(t, "radio-size"),
    "--radio-radius": n === void 0 ? void 0 : Ct(n),
    "--radio-color": s === "outline" ? l : it(o, e),
    "--radio-icon-color": r ? it(r, e) : hr(a, e) ? jo({
      color: o,
      theme: e,
      autoContrast: a
    }) : void 0,
    "--radio-icon-size": Fe(t, "radio-icon-size")
  } };
}), En = ie((e) => {
  const t = Q("Radio", ib, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, id: l, size: u, label: f, labelPosition: h, description: d, error: m, radius: g, color: b, variant: x, disabled: w, wrapperProps: k, icon: S = lf, rootRef: j, iconColor: R, onChange: N, mod: A, attributes: v, withErrorStyles: P, checked: O, ...$ } = t, _ = Me({
    name: "Radio",
    classes: Nf,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: v,
    vars: i,
    varsResolver: Tf
  }), z = p.use(Xi), V = z?.size ?? u, L = t.size ? u : V, { styleProps: E, rest: D } = cu($), I = It(l), B = [
    d ? `${I}-description` : void 0,
    m && typeof m != "boolean" ? `${I}-error` : void 0,
    D["aria-describedby"]
  ].filter(Boolean).join(" ") || void 0, M = z ? z.value === D.value : void 0, F = {
    checked: M ?? O,
    name: D.name ?? z?.name,
    onChange: (U) => {
      z?.onChange(U), N?.(U);
    },
    disabled: z?.disabled ?? w
  };
  return /* @__PURE__ */ c.jsx(Hi, {
    ..._("root"),
    __staticSelector: "Radio",
    __stylesApiProps: t,
    id: I,
    size: L,
    labelPosition: h,
    label: f,
    description: d,
    error: m,
    disabled: F.disabled,
    classNames: n,
    styles: s,
    unstyled: a,
    "data-checked": (M ?? O) || void 0,
    variant: x,
    ref: j,
    mod: A,
    attributes: v,
    ...E,
    ...k,
    children: /* @__PURE__ */ c.jsxs(ee, {
      ..._("inner"),
      mod: { "label-position": h },
      children: [/* @__PURE__ */ c.jsx(ee, {
        ..._("radio", {
          focusable: !0,
          variant: x
        }),
        ...D,
        ...F,
        component: "input",
        mod: {
          error: !!m,
          "with-error-styles": P
        },
        id: I,
        type: "radio",
        "aria-describedby": B
      }), /* @__PURE__ */ c.jsx(S, {
        ..._("icon"),
        "aria-hidden": !0
      })]
    })
  });
});
En.classes = Nf;
En.varsResolver = Tf;
En.displayName = "@mantine/core/Radio";
En.Group = Gi;
En.Card = zs;
En.Indicator = Fs;
var Pf = {
  root: "m_cf365364",
  indicator: "m_9e182ccd",
  label: "m_1738fcb2",
  input: "m_1714d588",
  control: "m_69686b9b",
  innerLabel: "m_78882f40"
};
const cb = { withItemsBorders: !0 }, Af = _e((e, { radius: t, color: n, transitionDuration: o, size: r, transitionTimingFunction: s }) => ({ root: {
  "--sc-radius": t === void 0 ? void 0 : Ct(t),
  "--sc-color": n ? it(n, e) : void 0,
  "--sc-shadow": n ? void 0 : "var(--mantine-shadow-xs)",
  "--sc-transition-duration": o === void 0 ? void 0 : `${o}ms`,
  "--sc-transition-timing-function": s,
  "--sc-padding": Fe(r, "sc-padding"),
  "--sc-font-size": qr(r)
} })), Un = Rn((e) => {
  const t = Q("SegmentedControl", cb, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, data: l, value: u, defaultValue: f, onChange: h, size: d, name: m, disabled: g, readOnly: b, fullWidth: x, orientation: w, radius: k, color: S, transitionDuration: j, transitionTimingFunction: R, variant: N, autoContrast: A, withItemsBorders: v, mod: P, attributes: O, ref: $, ..._ } = t, z = Me({
    name: "SegmentedControl",
    props: t,
    classes: Pf,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: O,
    vars: i,
    varsResolver: Af
  }), V = dr(), L = l.map((K) => Hh(K) ? {
    label: `${K}`,
    value: K
  } : K), E = Oh(), [D, I] = p.useState(Tc()), [B, M] = p.useState(null), [F, U] = p.useState({}), q = (K, ce) => {
    K === null || F[ce] === K || (F[ce] = K, U({ ...F }));
  }, [J, fe] = et({
    value: u,
    defaultValue: f,
    finalValue: Array.isArray(l) ? L.find((K) => !K.disabled)?.value ?? l[0]?.value ?? null : null,
    onChange: h
  }), oe = It(m), ne = L.map((K) => `${K.value}`), de = L.map((K) => /* @__PURE__ */ p.createElement(ee, {
    ...z("control"),
    mod: {
      active: J === K.value,
      orientation: w
    },
    key: `${K.value}`
  }, /* @__PURE__ */ p.createElement("input", {
    ...z("input"),
    disabled: g || K.disabled,
    type: "radio",
    name: oe,
    value: `${K.value}`,
    id: `${oe}-${K.value}`,
    checked: J === K.value,
    onChange: () => !b && fe(K.value),
    "data-focus-ring": V.focusRing,
    key: `${K.value}-input`
  }), /* @__PURE__ */ p.createElement(ee, {
    component: "label",
    ...z("label"),
    mod: {
      active: J === K.value && !(g || K.disabled),
      disabled: g || K.disabled,
      "read-only": b
    },
    htmlFor: `${oe}-${K.value}`,
    ref: (ce) => q(ce, `${K.value}`),
    __vars: { "--sc-label-color": S !== void 0 ? jo({
      color: S,
      theme: V,
      autoContrast: A
    }) : void 0 },
    key: `${K.value}-label`
  }, /* @__PURE__ */ c.jsx("span", {
    ...z("innerLabel"),
    children: K.label
  })))), Y = We($, M);
  return Mc(() => {
    I(Tc());
  }, [l.length]), Mc(() => {
    U((K) => {
      const ce = {};
      return ne.forEach((xe) => {
        xe in K && (ce[xe] = K[xe]);
      }), Object.keys(ce).length === Object.keys(K).length ? K : ce;
    });
  }, [ne]), l.length === 0 ? null : /* @__PURE__ */ c.jsxs(ee, {
    ...z("root"),
    variant: N,
    size: d,
    ref: Y,
    mod: [{
      "full-width": x,
      orientation: w,
      initialized: E,
      "with-items-borders": v
    }, P],
    ..._,
    role: "radiogroup",
    "data-disabled": g,
    children: [typeof J < "u" && /* @__PURE__ */ c.jsx(Cs, {
      target: F[`${J}`],
      parent: B,
      component: "span",
      transitionDuration: "var(--sc-transition-duration)",
      ...z("indicator")
    }, D), de]
  });
});
Un.classes = Pf;
Un.varsResolver = Af;
Un.displayName = "@mantine/core/SegmentedControl";
const lb = {
  size: "sm",
  withCheckIcon: !0,
  allowDeselect: !0,
  checkIconPosition: "left",
  openOnFocus: !0
}, ho = Rn((e) => {
  const t = Q([
    "Input",
    "InputWrapper",
    "Select"
  ], lb, e), { classNames: n, styles: o, unstyled: r, vars: s, dropdownOpened: a, defaultDropdownOpened: i, onDropdownClose: l, onDropdownOpen: u, onFocus: f, onBlur: h, onClick: d, onChange: m, data: g, value: b, defaultValue: x, selectFirstOptionOnChange: w, selectFirstOptionOnDropdownOpen: k, onOptionSubmit: S, comboboxProps: j, readOnly: R, disabled: N, filter: A, limit: v, withScrollArea: P, maxDropdownHeight: O, floatingHeight: $, size: _, searchable: z, rightSection: V, checkIconPosition: L, withCheckIcon: E, withAlignedLabels: D, nothingFoundMessage: I, name: B, form: M, searchValue: F, defaultSearchValue: U, onSearchChange: q, allowDeselect: J, error: fe, rightSectionPointerEvents: oe, id: ne, clearable: de, clearSectionMode: Y, clearButtonProps: K, hiddenInputProps: ce, renderOption: xe, onClear: he, autoComplete: Ee, scrollAreaProps: re, __defaultRightSection: W, __clearSection: H, __clearable: X, chevronColor: ue, autoSelectOnBlur: Re, openOnFocus: De, attributes: ye, ...be } = t, Ce = p.useMemo(() => Nd(g), [g]), Le = p.useRef({}), pe = p.useMemo(() => Td(Ce), [Ce]), vt = It(ne), [Te, yt, Gn] = et({
    value: b,
    defaultValue: x,
    finalValue: null,
    onChange: m
  }), Ot = Te != null ? `${Te}` in pe ? pe[`${Te}`] : Le.current[`${Te}`] : void 0, dn = Ah(Ot), [Lt, Jn, Zn] = et({
    value: F,
    defaultValue: U,
    finalValue: Ot ? Ot.label : "",
    onChange: q
  }), nt = zi({
    opened: a,
    defaultOpened: i,
    onDropdownOpen: () => {
      u?.(), k ? nt.selectFirstOption() : nt.updateSelectedOptionIndex("active", { scrollIntoView: !0 });
    },
    onDropdownClose: () => {
      l?.(), setTimeout(nt.resetSelectedOption, 0);
    }
  }), Ht = (Ke) => {
    Jn(Ke), nt.resetSelectedOption();
  }, { resolvedClassNames: Nr, resolvedStyles: Tr } = fr({
    props: t,
    styles: o,
    classNames: n
  });
  p.useEffect(() => {
    w && nt.selectFirstOption();
  }, [w, Lt]), p.useEffect(() => {
    b === null && Ht(""), b != null && Ot && (dn?.value !== Ot.value || dn?.label !== Ot.label) && Ht(Ot.label);
  }, [b, Ot]), p.useEffect(() => {
    !Gn && !Zn && Ht(Te != null ? `${Te}` in pe ? pe[`${Te}`]?.label : Le.current[`${Te}`]?.label || "" : "");
  }, [pe, Te]), p.useEffect(() => {
    Te && `${Te}` in pe && (Le.current[`${Te}`] = pe[`${Te}`]);
  }, [pe, Te]);
  const Zs = /* @__PURE__ */ c.jsx(je.ClearButton, {
    ...K,
    onClear: () => {
      yt(null, null), Ht(""), he?.();
    }
  }), Pr = de && Te != null && !N && !R;
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [/* @__PURE__ */ c.jsxs(je, {
    store: nt,
    __staticSelector: "Select",
    classNames: Nr,
    styles: Tr,
    unstyled: r,
    readOnly: R,
    size: _,
    attributes: ye,
    floatingHeight: $,
    keepMounted: Re,
    onOptionSubmit: (Ke) => {
      S?.(Ke);
      const ot = J && `${pe[Ke].value}` == `${Te}` ? null : pe[Ke], fn = ot ? ot.value : null;
      fn !== Te && yt(fn, ot), !Gn && Ht(fn != null && ot?.label || ""), nt.closeDropdown();
    },
    ...j,
    children: [/* @__PURE__ */ c.jsx(je.Target, {
      targetType: z ? "input" : "button",
      autoComplete: Ee,
      withExpandedAttribute: !0,
      children: /* @__PURE__ */ c.jsx(jt, {
        id: vt,
        __defaultRightSection: /* @__PURE__ */ c.jsx(je.Chevron, {
          size: _,
          error: fe,
          unstyled: r,
          color: ue
        }),
        __clearSection: Zs,
        __clearable: Pr,
        __clearSectionMode: Y,
        rightSection: V,
        rightSectionPointerEvents: oe || "none",
        ...be,
        size: _,
        __staticSelector: "Select",
        disabled: N,
        readOnly: R || !z,
        value: Lt,
        onChange: (Ke) => {
          if (ey(Ke)) {
            if (!R) {
              const ot = Cy(pe, Ke.currentTarget.value);
              ot && `${ot.value}` != `${Te}` && (yt(ot.value, ot), !Gn && Ht(ot.label));
            }
            return;
          }
          Ht(Ke.currentTarget.value), nt.openDropdown(), w && nt.selectFirstOption();
        },
        onFocus: (Ke) => {
          De && z && nt.openDropdown(), f?.(Ke);
        },
        onBlur: (Ke) => {
          Re && nt.clickSelectedOption(), nt.closeDropdown();
          const ot = Te != null && (`${Te}` in pe ? pe[`${Te}`] : Le.current[`${Te}`]);
          Ht(ot && ot.label || ""), h?.(Ke);
        },
        onClick: (Ke) => {
          z ? nt.openDropdown() : nt.toggleDropdown(), d?.(Ke);
        },
        classNames: Nr,
        styles: Tr,
        unstyled: r,
        pointer: !z,
        error: fe,
        attributes: ye
      })
    }), /* @__PURE__ */ c.jsx(Qv, {
      data: Ce,
      hidden: R || N,
      filter: A,
      search: Lt,
      limit: v,
      hiddenWhenEmpty: !I,
      withScrollArea: P,
      maxDropdownHeight: O,
      filterOptions: !!z && Ot?.label !== Lt,
      value: Te,
      checkIconPosition: L,
      withCheckIcon: E,
      withAlignedLabels: D,
      nothingFoundMessage: I,
      unstyled: r,
      labelId: be.label ? `${vt}-label` : void 0,
      "aria-label": be.label ? void 0 : be["aria-label"],
      renderOption: xe,
      scrollAreaProps: re
    })]
  }), /* @__PURE__ */ c.jsx(je.HiddenInput, {
    value: Te,
    name: B,
    form: M,
    disabled: N,
    ...ce
  })] });
});
ho.classes = {
  ...jt.classes,
  ...je.classes
};
ho.displayName = "@mantine/core/Select";
const [ub, db] = Jt("Table component was not found in the tree");
var br = {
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
function fb(e, t) {
  if (!t) return;
  const n = {};
  return t.columnBorder && e.withColumnBorders && (n["data-with-column-border"] = !0), t.rowBorder && e.withRowBorders && (n["data-with-row-border"] = !0), t.striped && e.striped && (n["data-striped"] = e.striped), t.highlightOnHover && e.highlightOnHover && (n["data-hover"] = !0), t.captionSide && e.captionSide && (n["data-side"] = e.captionSide), t.stickyHeader && e.stickyHeader && (n["data-sticky"] = !0), n;
}
function Kn(e, t) {
  const n = `Table${e.charAt(0).toUpperCase()}${e.slice(1)}`, o = ie((r) => {
    const s = Q(n, {}, r), { classNames: a, className: i, style: l, styles: u, ...f } = s, h = db();
    return /* @__PURE__ */ c.jsx(ee, {
      component: e,
      ...fb(h, t),
      ...h.getStyles(e, {
        className: i,
        classNames: a,
        style: l,
        styles: u,
        props: s
      }),
      ...f
    });
  });
  return o.displayName = `@mantine/core/${n}`, o.classes = br, o;
}
const Fa = Kn("th", { columnBorder: !0 }), If = Kn("td", { columnBorder: !0 }), Vr = Kn("tr", {
  rowBorder: !0,
  striped: !0,
  highlightOnHover: !0
}), Mf = Kn("thead", { stickyHeader: !0 }), Df = Kn("tbody"), Of = Kn("tfoot"), Lf = Kn("caption", { captionSide: !0 }), pb = { type: "scrollarea" }, $f = _e((e, { minWidth: t, maxHeight: n, type: o }) => ({ scrollContainer: {
  "--table-min-width": Ie(t),
  "--table-max-height": Ie(n),
  "--table-overflow": o === "native" ? "auto" : void 0
} })), Bs = ie((e) => {
  const t = Q("TableScrollContainer", pb, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, children: l, minWidth: u, maxHeight: f, type: h, scrollAreaProps: d, attributes: m, ...g } = t, b = Me({
    name: "TableScrollContainer",
    classes: br,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: m,
    vars: i,
    varsResolver: $f,
    rootSelector: "scrollContainer"
  });
  return /* @__PURE__ */ c.jsx(ee, {
    component: h === "scrollarea" ? Tn : "div",
    ...h === "scrollarea" ? f ? {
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
Bs.classes = br;
Bs.varsResolver = $f;
Bs.displayName = "@mantine/core/TableScrollContainer";
function Ji({ data: e }) {
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    e.caption && /* @__PURE__ */ c.jsx(Lf, { children: e.caption }),
    e.head && /* @__PURE__ */ c.jsx(Mf, { children: /* @__PURE__ */ c.jsx(Vr, { children: e.head.map((t, n) => /* @__PURE__ */ c.jsx(Fa, { children: t }, n)) }) }),
    e.body && /* @__PURE__ */ c.jsx(Df, { children: e.body.map((t, n) => /* @__PURE__ */ c.jsx(Vr, { children: t.map((o, r) => /* @__PURE__ */ c.jsx(If, { children: o }, r)) }, n)) }),
    e.foot && /* @__PURE__ */ c.jsx(Of, { children: /* @__PURE__ */ c.jsx(Vr, { children: e.foot.map((t, n) => /* @__PURE__ */ c.jsx(Fa, { children: t }, n)) }) })
  ] });
}
Ji.displayName = "@mantine/core/TableDataRenderer";
const hb = {
  withRowBorders: !0,
  verticalSpacing: 7
}, _f = _e((e, { layout: t, captionSide: n, horizontalSpacing: o, verticalSpacing: r, borderColor: s, stripedColor: a, highlightOnHoverColor: i, striped: l, highlightOnHover: u, stickyHeaderOffset: f, stickyHeader: h }) => ({ table: {
  "--table-layout": t,
  "--table-caption-side": n,
  "--table-horizontal-spacing": Go(o),
  "--table-vertical-spacing": Go(r),
  "--table-border-color": s ? it(s, e) : void 0,
  "--table-striped-color": l && a ? it(a, e) : void 0,
  "--table-highlight-on-hover-color": u && i ? it(i, e) : void 0,
  "--table-sticky-header-offset": h ? Ie(f) : void 0
} })), at = ie((e) => {
  const t = Q("Table", hb, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, horizontalSpacing: l, verticalSpacing: u, captionSide: f, stripedColor: h, highlightOnHoverColor: d, striped: m, highlightOnHover: g, withColumnBorders: b, withRowBorders: x, withTableBorder: w, borderColor: k, layout: S, data: j, children: R, stickyHeader: N, stickyHeaderOffset: A, mod: v, tabularNums: P, attributes: O, ...$ } = t, _ = Me({
    name: "Table",
    props: t,
    className: o,
    style: r,
    classes: br,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: O,
    rootSelector: "table",
    vars: i,
    varsResolver: _f,
    stable: !0
  }), z = m === !0 ? "odd" : m || void 0, V = f || "bottom", L = p.useMemo(() => ({
    getStyles: _,
    stickyHeader: N,
    striped: z,
    highlightOnHover: g,
    withColumnBorders: b,
    withRowBorders: x,
    captionSide: V
  }), [
    _,
    N,
    z,
    g,
    b,
    x,
    V
  ]);
  return /* @__PURE__ */ c.jsx(ub, {
    value: L,
    children: /* @__PURE__ */ c.jsx(ee, {
      component: "table",
      mod: [{
        withTableBorder: w,
        tabularNums: P
      }, v],
      ..._("table"),
      ...$,
      children: R || !!j && /* @__PURE__ */ c.jsx(Ji, { data: j })
    })
  });
});
at.classes = br;
at.varsResolver = _f;
at.displayName = "@mantine/core/Table";
at.Td = If;
at.Th = Fa;
at.Tr = Vr;
at.Thead = Mf;
at.Tbody = Df;
at.Tfoot = Of;
at.Caption = Lf;
at.ScrollContainer = Bs;
at.DataRenderer = Ji;
const [mb, Zi] = Jt("Tabs component was not found in the tree");
var wr = {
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
const Qi = ie((e) => {
  const t = Q("TabsList", null, e), { children: n, className: o, grow: r, justify: s, classNames: a, styles: i, style: l, mod: u, ...f } = t, h = Zi();
  return /* @__PURE__ */ c.jsx(ee, {
    ...h.getStyles("list", {
      className: o,
      style: l,
      classNames: a,
      styles: i,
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
    }, u],
    "aria-orientation": h.orientation,
    __vars: { "--tabs-justify": s },
    ...f,
    children: n
  });
});
Qi.classes = wr;
Qi.displayName = "@mantine/core/TabsList";
const ec = ie((e) => {
  const t = Q("TabsPanel", null, e), { children: n, className: o, value: r, classNames: s, styles: a, style: i, mod: l, keepMounted: u, ...f } = t, h = si(), d = Zi();
  p.useEffect(() => (d.setMountedPanel(r, !0), () => {
    d.setMountedPanel(r, !1);
  }), [r]);
  const m = d.value === r, g = d.keepMounted || u, b = d.keepMountedMode !== "display-none", x = g && b && h !== "test" ? /* @__PURE__ */ c.jsx(p.Activity, {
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
ec.classes = wr;
ec.displayName = "@mantine/core/TabsPanel";
const tc = ie((e) => {
  const t = Q("TabsTab", null, e), { className: n, children: o, rightSection: r, leftSection: s, value: a, onClick: i, onKeyDown: l, disabled: u, color: f, style: h, classNames: d, styles: m, vars: g, mod: b, tabIndex: x, ...w } = t, k = dr(), { dir: S } = Eo(), j = Zi(), R = a === j.value, N = (v) => {
    j.onChange(j.allowTabDeactivation && a === j.value ? null : a), i?.(v);
  }, A = {
    classNames: d,
    styles: m,
    props: t
  };
  return /* @__PURE__ */ c.jsxs(zn, {
    ...j.getStyles("tab", {
      className: n,
      style: h,
      variant: j.variant,
      ...A
    }),
    disabled: u,
    unstyled: j.unstyled,
    variant: j.variant,
    mod: [{
      active: R,
      disabled: u,
      orientation: j.orientation,
      inverted: j.inverted,
      placement: j.orientation === "vertical" && j.placement
    }, b],
    role: "tab",
    id: j.getTabId(a),
    "aria-selected": R,
    tabIndex: x !== void 0 ? x : R || j.value === null ? 0 : -1,
    "aria-controls": j.mountedPanels.current.has(a) ? j.getPanelId(a) : void 0,
    onClick: N,
    __vars: { "--tabs-color": f ? it(f, k) : void 0 },
    onKeyDown: mu({
      siblingSelector: '[role="tab"]',
      parentSelector: '[role="tablist"]',
      activateOnFocus: j.activateTabWithKeyboard,
      loop: j.loop,
      orientation: j.orientation || "horizontal",
      dir: S,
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
tc.classes = wr;
tc.displayName = "@mantine/core/TabsTab";
const Cl = "Tabs.Tab or Tabs.Panel component was rendered with invalid value or without value", gb = {
  keepMounted: !0,
  keepMountedMode: "activity",
  orientation: "horizontal",
  loop: !0,
  activateTabWithKeyboard: !0,
  variant: "default",
  placement: "left"
}, zf = _e((e, { radius: t, color: n, autoContrast: o }) => ({ root: {
  "--tabs-radius": Ct(t),
  "--tabs-color": it(n, e),
  "--tabs-text-color": hr(o, e) ? jo({
    color: n,
    theme: e,
    autoContrast: o
  }) : void 0
} })), ht = ie((e) => {
  const t = Q("Tabs", gb, e), { defaultValue: n, value: o, onChange: r, orientation: s, children: a, loop: i, id: l, activateTabWithKeyboard: u, allowTabDeactivation: f, variant: h, color: d, radius: m, inverted: g, placement: b, keepMounted: x, keepMountedMode: w, classNames: k, styles: S, unstyled: j, className: R, style: N, vars: A, autoContrast: v, mod: P, attributes: O, ...$ } = t, _ = It(l), z = p.useRef(/* @__PURE__ */ new Set()), V = Eh(), L = p.useCallback((B, M) => {
    const F = z.current;
    M && !F.has(B) ? (F.add(B), V()) : !M && F.has(B) && (F.delete(B), V());
  }, []), [E, D] = et({
    value: o,
    defaultValue: n,
    finalValue: null,
    onChange: r
  }), I = Me({
    name: "Tabs",
    props: t,
    classes: wr,
    className: R,
    style: N,
    classNames: k,
    styles: S,
    unstyled: j,
    attributes: O,
    vars: A,
    varsResolver: zf
  });
  return /* @__PURE__ */ c.jsx(mb, {
    value: {
      placement: b,
      value: E,
      orientation: s,
      id: _,
      loop: i,
      activateTabWithKeyboard: u,
      getTabId: Kr(`${_}-tab`, Cl),
      getPanelId: Kr(`${_}-panel`, Cl),
      onChange: D,
      allowTabDeactivation: f,
      variant: h,
      color: d,
      radius: m,
      inverted: g,
      keepMounted: x,
      keepMountedMode: w,
      unstyled: j,
      getStyles: I,
      mountedPanels: z,
      setMountedPanel: L
    },
    children: /* @__PURE__ */ c.jsx(ee, {
      id: _,
      variant: h,
      mod: [{
        orientation: s,
        inverted: s === "horizontal" && g,
        placement: s === "vertical" && b
      }, P],
      ...I("root"),
      ...$,
      children: a
    })
  });
});
ht.classes = wr;
ht.varsResolver = zf;
ht.displayName = "@mantine/core/Tabs";
ht.Tab = tc;
ht.Panel = ec;
ht.List = Qi;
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
function nr(e, t) {
  for (const n of t) {
    if (n.value === e) return n;
    if (Array.isArray(n.children)) {
      const o = nr(e, n.children);
      if (o) return o;
    }
  }
  return null;
}
function Qr(e, t, n = []) {
  const o = nr(e, t);
  return o ? !Array.isArray(o.children) || o.children.length === 0 ? [o.value] : (o.children.forEach((r) => {
    Array.isArray(r.children) && r.children.length > 0 ? Qr(r.value, t, n) : n.push(r.value);
  }), n) : n;
}
function Ff(e) {
  return e.reduce((t, n) => (Array.isArray(n.children) && n.children.length > 0 ? t.push(...Ff(n.children)) : t.push(n.value), t), []);
}
function Vs(e, t, n = []) {
  const o = [];
  for (const r of e) if (Array.isArray(r.children) && r.children.length > 0) {
    const s = Vs(r.children, t, n);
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
function vb(e, t, n) {
  return n.length === 0 ? !1 : n.includes(e) ? !0 : Vs(t, n).result.some((o) => o.value === e && o.checked);
}
const yb = ju(vb);
function bb(e, t, n) {
  return n.length === 0 ? !1 : Vs(t, n).result.some((o) => o.value === e && o.indeterminate);
}
const wb = ju(bb);
function Bf(e, t, n, o = {}) {
  return t.forEach((r) => {
    o[r.value] = r.value in e ? e[r.value] : r.value === n, Array.isArray(r.children) && Bf(e, r.children, n, o);
  }), o;
}
function xb(e, t, n) {
  if (n) return e;
  const o = [];
  return e.forEach((r) => o.push(...Qr(r, t))), Array.from(new Set(o));
}
function Vf(e) {
  const t = [];
  for (const n of e)
    t.push(n.value), Array.isArray(n.children) && n.children.length > 0 && t.push(...Vf(n.children));
  return t;
}
function Hf({ initialSelectedState: e = [], expandedState: t, initialCheckedState: n = [], checkedState: o, initialExpandedState: r = {}, selectedState: s, multiple: a = !1, onNodeCollapse: i, onNodeExpand: l, onCheckedStateChange: u, onSelectedStateChange: f, onExpandedStateChange: h, onLoadChildren: d, checkStrictly: m = !1 } = {}) {
  const [g, b] = p.useState([]), [x, w] = et({
    value: t,
    defaultValue: r,
    finalValue: {},
    onChange: h
  }), [k, S] = et({
    value: s,
    defaultValue: e,
    finalValue: [],
    onChange: f
  }), [j, R] = et({
    value: o,
    defaultValue: n,
    finalValue: [],
    onChange: u
  }), [N, A] = p.useState(null), v = p.useRef(/* @__PURE__ */ new Set()), P = p.useRef(/* @__PURE__ */ new Set()), [O, $] = p.useState([]), [_, z] = p.useState({}), V = p.useCallback((W) => {
    w(Bf(x, W, k)), R(xb(j, W, m)), b(W);
  }, [
    k,
    j,
    x,
    m
  ]), L = p.useCallback(async (W) => {
    if (d && !(v.current.has(W) || P.current.has(W))) {
      v.current.add(W), $(Array.from(v.current)), z((H) => {
        if (!(W in H)) return H;
        const X = { ...H };
        return delete X[W], X;
      });
      try {
        await d(W), P.current.add(W);
      } catch (H) {
        const X = H instanceof Error ? H : new Error(String(H));
        z((ue) => ({
          ...ue,
          [W]: X
        }));
      } finally {
        v.current.delete(W), $(Array.from(v.current));
      }
    }
  }, [d]), E = p.useCallback((W) => {
    if (!d) return;
    const H = nr(W, g);
    H && H.hasChildren && !Array.isArray(H.children) && L(W);
  }, [
    d,
    g,
    L
  ]), D = p.useCallback((W) => {
    const H = {
      ...x,
      [W]: !x[W]
    };
    H[W] ? l?.(W) : i?.(W), H[W] && E(W), w(H);
  }, [
    i,
    l,
    x,
    E
  ]), I = p.useCallback((W) => {
    x[W] !== !1 && i?.(W), w({
      ...x,
      [W]: !1
    });
  }, [i, x]), B = p.useCallback((W) => {
    x[W] !== !0 && l?.(W), E(W), w({
      ...x,
      [W]: !0
    });
  }, [
    l,
    x,
    E
  ]), M = p.useCallback(() => {
    const W = { ...x };
    Object.keys(W).forEach((H) => {
      W[H] = !0, E(H);
    }), w(W);
  }, [x, E]), F = p.useCallback(() => {
    const W = { ...x };
    Object.keys(W).forEach((H) => {
      W[H] = !1;
    }), w(W);
  }, [x]), U = p.useCallback((W) => {
    if (!a)
      return k.includes(W) ? (A(null), []) : (A(W), [W]);
    if (k.includes(W))
      return A(null), k.filter((H) => H !== W);
    A(W), S([...k, W]);
  }, [k]), q = p.useCallback((W) => {
    A(W), S(a ? k.includes(W) ? k : [...k, W] : [W]);
  }, [k]), J = p.useCallback((W) => {
    N === W && A(null), S(k.filter((H) => H !== W));
  }, [k]), fe = p.useCallback(() => {
    S([]), A(null);
  }, []), oe = p.useCallback((W) => {
    if (m)
      j.includes(W) || R([...j, W]);
    else {
      const H = Qr(W, g);
      R(Array.from(/* @__PURE__ */ new Set([...j, ...H])));
    }
  }, [
    g,
    j,
    m
  ]), ne = p.useCallback((W) => {
    if (m) R(j.filter((H) => H !== W));
    else {
      const H = Qr(W, g);
      R(j.filter((X) => !H.includes(X)));
    }
  }, [
    g,
    j,
    m
  ]), de = p.useCallback(() => {
    R(m ? Vf(g) : Ff(g));
  }, [g, m]), Y = p.useCallback(() => {
    R([]);
  }, []), K = p.useCallback(() => m ? j.map((W) => {
    const H = nr(W, g);
    return {
      checked: !0,
      indeterminate: !1,
      value: W,
      hasChildren: H ? Array.isArray(H.children) && H.children.length > 0 || !!H.hasChildren : !1
    };
  }) : Vs(g, j).result, [
    m,
    j,
    g
  ]), ce = p.useCallback((W) => m ? j.includes(W) : yb(W, g, j), [
    m,
    j,
    g
  ]), xe = p.useCallback((W) => m ? !1 : wb(W, g, j), [
    m,
    j,
    g
  ]), he = p.useCallback((W) => O.includes(W), [O]), Ee = p.useCallback((W) => _[W] || null, [_]), re = p.useCallback((W) => {
    P.current.delete(W), z((H) => {
      if (!(W in H)) return H;
      const X = { ...H };
      return delete X[W], X;
    });
  }, []);
  return p.useMemo(() => ({
    checkStrictly: m,
    multiple: a,
    expandedState: x,
    selectedState: k,
    checkedState: j,
    anchorNode: N,
    initialize: V,
    toggleExpanded: D,
    collapse: I,
    expand: B,
    expandAllNodes: M,
    collapseAllNodes: F,
    setExpandedState: w,
    checkNode: oe,
    uncheckNode: ne,
    checkAllNodes: de,
    uncheckAllNodes: Y,
    setCheckedState: R,
    toggleSelected: U,
    select: q,
    deselect: J,
    clearSelected: fe,
    setSelectedState: S,
    getCheckedNodes: K,
    isNodeChecked: ce,
    isNodeIndeterminate: xe,
    isNodeLoading: he,
    getNodeLoadError: Ee,
    loadNode: L,
    invalidateNode: re
  }), [
    m,
    a,
    x,
    k,
    j,
    N,
    V,
    D,
    I,
    B,
    M,
    F,
    w,
    oe,
    ne,
    de,
    Y,
    R,
    U,
    q,
    J,
    fe,
    S,
    K,
    ce,
    xe,
    he,
    Ee,
    L,
    re
  ]);
}
function Sb(e, t, n) {
  const o = nr(t, e);
  if (!o || !o.children) return !1;
  function r(s) {
    for (const a of s)
      if (a.value === n || a.children && r(a.children)) return !0;
    return !1;
  }
  return r(o.children);
}
function Cb(e, t, n, o) {
  const r = t.getBoundingClientRect(), s = e.clientY - r.top, a = r.height;
  return n ? o ? s < a * 0.5 ? "before" : "inside" : s < a * 0.25 ? "before" : s > a * 0.75 ? "after" : "inside" : s < a * 0.5 ? "before" : "after";
}
const jb = {
  elementProps: {},
  dragHandleProps: void 0
};
function kb({ nodeValue: e, hasChildren: t, isExpanded: n, data: o, onDragDrop: r, dragStateRef: s, allowDrop: a, withDragHandle: i }) {
  const [l, u] = p.useState(!1);
  return p.useEffect(() => {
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
        if (!x || x === e || Sb(o, x, e)) return;
        const w = b.currentTarget, k = Cb(b, w, t, n);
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
        const S = s.current.currentDropTarget;
        S && S !== w && S.removeAttribute("data-drag-over"), w.setAttribute("data-drag-over", k), s.current.currentDropTarget = w;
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
          const S = {
            draggedNode: k,
            targetNode: e,
            position: w
          };
          (!a || a(S)) && r(S);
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
  } : jb;
}
function jl(e, t, n) {
  if (!e || !t) return [];
  const o = n.indexOf(e), r = n.indexOf(t), s = Math.min(o, r), a = Math.max(o, r);
  return n.slice(s, a + 1);
}
function Eb(e, t) {
  for (let n = e; n && n !== t; ) {
    if (n.style.display === "none") return !1;
    n = n.parentElement;
  }
  return !0;
}
function nc({ node: e, getStyles: t, rootIndex: n, controller: o, expandOnClick: r, selectOnClick: s, isSubtree: a, level: i = 1, renderNode: l, flatValues: u, allowRangeSelection: f, expandOnSpace: h, checkOnSpace: d, keepMounted: m, onDragDrop: g, allowDrop: b, withDragHandle: x, dragStateRef: w, data: k }) {
  const S = p.useRef(null), j = Array.isArray(e.children) && e.children.length > 0, R = !!e.hasChildren && !j, N = j || R, A = o.isNodeLoading(e.value), v = o.getNodeLoadError(e.value), P = o.expandedState[e.value] || !1, O = (e.children || []).map((I) => /* @__PURE__ */ c.jsx(nc, {
    node: I,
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
    expandOnSpace: h,
    checkOnSpace: d,
    keepMounted: m,
    onDragDrop: g,
    allowDrop: b,
    withDragHandle: x,
    dragStateRef: w,
    data: k
  }, I.value)), { elementProps: $, dragHandleProps: _ } = kb({
    nodeValue: e.value,
    hasChildren: N,
    isExpanded: P,
    data: k,
    onDragDrop: g,
    dragStateRef: w,
    allowDrop: b,
    withDragHandle: x
  }), z = (I) => {
    if (I.nativeEvent.code === "ArrowRight")
      if (I.stopPropagation(), I.preventDefault(), P) {
        const B = I.currentTarget.querySelector("[role=treeitem]");
        B?.setAttribute("data-focus-ring", "true"), B?.focus();
      } else o.expand(e.value);
    if (I.nativeEvent.code === "ArrowLeft") {
      if (I.stopPropagation(), I.preventDefault(), P && N) o.collapse(e.value);
      else if (a) {
        const B = Jo(I.currentTarget, "[role=treeitem]");
        B?.setAttribute("data-focus-ring", "true"), B?.focus();
      }
    }
    if (I.nativeEvent.code === "ArrowDown" || I.nativeEvent.code === "ArrowUp") {
      const B = Jo(I.currentTarget, "[data-tree-root]");
      if (!B) return;
      I.stopPropagation(), I.preventDefault();
      const M = Array.from(B.querySelectorAll("[role=treeitem]")).filter((J) => Eb(J, B)), F = M.indexOf(I.currentTarget);
      if (F === -1) return;
      const U = I.nativeEvent.code === "ArrowDown" ? F + 1 : F - 1, q = M[U];
      if (q?.setAttribute("data-focus-ring", "true"), q?.focus(), I.shiftKey) {
        const J = M[U];
        J && o.setSelectedState(jl(o.anchorNode, J.dataset.value, u));
      }
    }
    I.nativeEvent.code === "Space" && (h && (I.stopPropagation(), I.preventDefault(), o.toggleExpanded(e.value)), d && (I.stopPropagation(), I.preventDefault(), o.isNodeChecked(e.value) ? o.uncheckNode(e.value) : o.checkNode(e.value)));
  }, V = (I) => {
    I.stopPropagation(), f && I.shiftKey && o.anchorNode ? (o.setSelectedState(jl(o.anchorNode, e.value, u)), S.current?.focus()) : (r && o.toggleExpanded(e.value), s && o.select(e.value), S.current?.focus());
  }, L = o.selectedState.includes(e.value), E = {
    ...t("label"),
    onClick: V,
    "data-selected": L || void 0,
    "data-value": e.value,
    ...$
  }, D = P && A && O.length === 0;
  return /* @__PURE__ */ c.jsxs("li", {
    ...t("node", { style: { "--label-offset": `calc(var(--level-offset) * ${i - 1})` } }),
    role: "treeitem",
    "aria-selected": L,
    "data-value": e.value,
    "data-selected": L || void 0,
    "data-level": i,
    tabIndex: n === 0 ? 0 : -1,
    onKeyDown: z,
    onBlur: (I) => {
      I.currentTarget.contains(I.relatedTarget) || I.currentTarget.removeAttribute("data-focus-ring");
    },
    ref: S,
    children: [
      typeof l == "function" ? l({
        node: e,
        level: i,
        selected: L,
        isRoot: i === 1,
        tree: o,
        expanded: P,
        hasChildren: N,
        isLoading: A,
        loadError: v,
        elementProps: E,
        dragHandleProps: _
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
            children: /* @__PURE__ */ c.jsx(th, {
              size: 16,
              style: { marginInlineStart: 4 }
            })
          })
        })
      }),
      m && O.length > 0 ? /* @__PURE__ */ c.jsx(p.Activity, {
        mode: P ? "visible" : "hidden",
        children: /* @__PURE__ */ c.jsx(ee, {
          component: "ul",
          role: "group",
          ...t("subtree"),
          "data-level": i,
          children: O
        })
      }) : P && O.length > 0 && /* @__PURE__ */ c.jsx(ee, {
        component: "ul",
        role: "group",
        ...t("subtree"),
        "data-level": i,
        children: O
      })
    ]
  });
}
nc.displayName = "@mantine/core/TreeNode";
var Uf = {
  root: "m_f698e191",
  subtree: "m_75f3ecf",
  node: "m_f6970eb1",
  label: "m_dc283425",
  flatLine: "m_c03b303c",
  flatLineClosing: "m_bf7448d9"
};
function Wf(e) {
  return e.reduce((t, n) => (t.push(n.value), n.children && t.push(...Wf(n.children)), t), []);
}
const Rb = {
  expandOnClick: !0,
  allowRangeSelection: !0,
  expandOnSpace: !0
}, qf = _e((e, { levelOffset: t }) => ({ root: { "--level-offset": Go(t) } })), Hs = ie((e) => {
  const t = Q("Tree", Rb, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, data: l, expandOnClick: u, tree: f, renderNode: h, selectOnClick: d, clearSelectionOnOutsideClick: m, allowRangeSelection: g, expandOnSpace: b, levelOffset: x, checkOnSpace: w, keepMounted: k, onDragDrop: S, allowDrop: j, withDragHandle: R, withLines: N, attributes: A, ref: v, ...P } = t, O = Hf(), $ = f || O, _ = p.useRef({
    draggedValue: null,
    currentDropTarget: null
  }), z = Me({
    name: "Tree",
    classes: Uf,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: A,
    vars: i,
    varsResolver: qf
  }), V = gu(() => m && $.clearSelected()), L = We(v, V), E = p.useMemo(() => Wf(l), [l]);
  p.useEffect(() => {
    $.initialize(l);
  }, [l]);
  const D = l.map((I, B) => /* @__PURE__ */ c.jsx(nc, {
    node: I,
    getStyles: z,
    rootIndex: B,
    expandOnClick: u,
    selectOnClick: d,
    controller: $,
    renderNode: h,
    flatValues: E,
    allowRangeSelection: g,
    expandOnSpace: b,
    checkOnSpace: w,
    keepMounted: k,
    onDragDrop: S,
    allowDrop: j,
    withDragHandle: R,
    dragStateRef: _,
    data: l
  }, I.value));
  return /* @__PURE__ */ c.jsx(ee, {
    component: "ul",
    ref: L,
    ...z("root"),
    ...P,
    role: "tree",
    "aria-multiselectable": $.multiple,
    "data-tree-root": !0,
    "data-with-lines": N || void 0,
    children: D
  });
});
Hs.displayName = "@mantine/core/Tree";
Hs.classes = Uf;
Hs.varsResolver = qf;
function Us() {
  window.location.pathname !== "/login.html" && window.location.replace("/login.html");
}
function $e(e) {
  return e.layers ?? [];
}
function Oe(e) {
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
    throw Us(), new Be("unauthorized", "this server needs an access token", null);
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
async function Kf(e = "", t = 200) {
  const n = new URLSearchParams({ limit: String(t) });
  e && n.set("query", e);
  const o = await Se(
    `/api/projects?${n.toString()}`
  );
  return { projects: o.projects, unreadable: o.unreadable ?? [] };
}
async function Nb(e = 8) {
  return (await Se(
    `/api/projects/recent?limit=${e}`
  )).projects;
}
async function Tb(e) {
  return Se(`/api/projects/${encodeURIComponent(e)}`);
}
function Yf(e) {
  return `/api/projects/${encodeURIComponent(e)}/thumbnail.png`;
}
async function Pb(e, t, n, o, r) {
  return Se("/api/projects", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ id: e, width: t, height: n, background: o, name: r })
  });
}
async function Ab(e, t) {
  return Se(
    `/api/projects/${encodeURIComponent(e)}/rename`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ name: t })
    }
  );
}
async function Ib(e, t) {
  return Se(
    `/api/projects/${encodeURIComponent(e)}/duplicate`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ id: t })
    }
  );
}
async function Mb(e) {
  return Se(`/api/projects/${encodeURIComponent(e)}`, {
    method: "DELETE"
  });
}
async function Io(e) {
  return Se(`/api/projects/${encodeURIComponent(e)}/document`);
}
async function Db(e, t) {
  return (await Se(
    `/api/projects/${encodeURIComponent(e)}/recover-lock`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ expectedPid: t })
    }
  )).unlocked;
}
async function Ws(e, t, n) {
  const o = await fetch(e, { ...t, method: t?.method ?? "GET" });
  if (o.status === 404 || o.status === 405) return n;
  if (o.status === 401)
    throw Us(), new Be("unauthorized", "this server needs an access token", null);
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
async function Ob() {
  return Ws("/api/open-tabs", void 0, { projects: [], active: null });
}
async function Lb(e) {
  await Ws("/api/open-tabs", {
    method: "PUT",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(e)
  }, null);
}
async function Xf(e) {
  return (await Ws(
    `/api/projects/${encodeURIComponent(e)}/close`,
    { method: "POST", headers: { "content-type": "application/json" }, body: "{}" },
    { closed: !1 }
  )).closed;
}
async function $b(e, t = 100) {
  const n = new URLSearchParams({ tail: String(t) });
  return Se(`/api/projects/${encodeURIComponent(e)}/history?${n.toString()}`);
}
async function Yn(e, t, n, o = !1) {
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
async function _b(e, t, n, o) {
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
const Gf = ["bar", "column", "line", "area", "pie", "donut", "scatter"], zb = ["chart", "table", "qr"], Fb = {
  chart: "assemblash.chart",
  table: "assemblash.table",
  qr: "assemblash.qr"
};
async function Bb(e, t, n) {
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
async function kl(e, t, n, o) {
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
function Vb(e) {
  if (e.type !== "svg") return null;
  const t = e;
  for (const n of zb) {
    const o = t[Fb[n]];
    if (o && typeof o == "object" && !Array.isArray(o)) {
      const r = o.spec;
      if (r && typeof r == "object" && !Array.isArray(r))
        return { kind: n, spec: r };
    }
  }
  return null;
}
async function Hb(e) {
  return Se(`/api/projects/${encodeURIComponent(e)}/undo`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ actor: { kind: "human", name: "reference UI" } })
  });
}
async function Ub(e) {
  return Se(`/api/projects/${encodeURIComponent(e)}/redo`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ actor: { kind: "human", name: "reference UI" } })
  });
}
async function Wb(e, t, n, o = {}) {
  const r = { name: t, scale: n };
  for (const s of ["format", "quality", "pages", "print"])
    o[s] !== void 0 && (r[s] = o[s]);
  return Se(`/api/projects/${encodeURIComponent(e)}/export`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(r)
  });
}
async function qb() {
  const e = await Ws("/api/page-sets", void 0, { pageSets: [] });
  return Array.isArray(e.pageSets) ? e.pageSets.filter((t) => typeof t == "string") : [];
}
async function Kb(e) {
  return Se(`/api/page-sets/${encodeURIComponent(e)}`);
}
async function Yb() {
  await Se("/api/shutdown", { method: "POST" });
}
async function Xb() {
  return Se("/api/version");
}
async function Gb() {
  return Se("/api/agent-access");
}
async function Jb() {
  return Se("/api/agent-sessions");
}
async function Zb() {
  return Se("/api/update-status");
}
async function Qb(e) {
  return Se("/api/update-consent", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ updateCheck: e })
  });
}
async function oc(e, t) {
  const n = await fetch(
    `/api/projects/${encodeURIComponent(e)}/assets?filename=${encodeURIComponent(t.name)}`,
    {
      method: "POST",
      headers: { "content-type": t.type || "application/octet-stream" },
      body: t
    }
  );
  if (n.status === 401)
    throw Us(), new Be("unauthorized", "this server needs an access token", null);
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
const ew = ["fill", "contain", "cover"], El = 8;
function Jf(e) {
  if (e.type !== "shape") return null;
  const t = e.shape;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t.kind;
    if (typeof n == "string") return n;
  }
  return null;
}
function tw(e) {
  if (e.type !== "shape") return 0;
  const t = e.shape;
  if (t && typeof t == "object") {
    const n = t.cornerRadius;
    if (typeof n == "number") return n;
  }
  return 0;
}
const nw = [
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
], Rl = [
  "brightness",
  "contrast",
  "saturation",
  "blur",
  "grain",
  "dropShadow",
  "hueRotate",
  "invert"
];
function ow(e) {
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
function rw(e) {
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
async function sw(e) {
  return (await Se(
    `/api/projects/${encodeURIComponent(e)}/presets`
  )).presets;
}
function aw(e) {
  const t = {
    opacity: e.opacity ?? 1,
    blendMode: e.blendMode ?? "normal",
    effects: e.effects ?? []
  };
  return e.type === "text" && (t.fontFamily = e.fontFamily, t.fontSize = e.fontSize, t.color = e.color ?? "#000000", t.align = e.align ?? "left", t.lineHeight = e.lineHeight ?? 1.2, t.paragraphSpacing = e.paragraphSpacing ?? 0), e.type === "shape" && (e.fill && (t.fill = e.fill), e.stroke && (t.stroke = e.stroke)), t;
}
async function iw(e, t) {
  return (await Se(
    `/api/projects/${encodeURIComponent(e)}/variants/csv`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ csv: t })
    }
  )).variants;
}
async function cw(e) {
  return Se(`/api/projects/${encodeURIComponent(e)}/slots`);
}
async function lw(e, t, n = 1) {
  return Se(
    `/api/projects/${encodeURIComponent(e)}/variants`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ variants: t, scale: n })
    }
  );
}
function Zf(e, t, n = "png") {
  return `/api/projects/${encodeURIComponent(e)}/exports/${encodeURIComponent(t)}.${n}`;
}
async function uw() {
  return (await Se("/api/fonts")).families;
}
function Ba(e, t = "Aa Bb 0123") {
  return `/api/fonts/specimen.png?${new URLSearchParams({
    family: e.family,
    weight: String(e.weight),
    style: e.style,
    hash: e.hash,
    sample: t
  }).toString()}`;
}
async function dw() {
  return (await Se(
    "/catalogue-specimens/manifest.json"
  )).families;
}
async function fw() {
  const e = await Se("/api/fonts");
  return { families: e.families ?? [], faces: e.faces ?? [] };
}
async function pw(e) {
  return Se(
    `/api/fonts?filename=${encodeURIComponent(e.name)}`,
    {
      method: "POST",
      headers: { "content-type": e.type || "application/octet-stream" },
      body: e
    }
  );
}
async function hw(e) {
  return Se(
    `/api/fonts/${encodeURIComponent(e)}`,
    { method: "DELETE" }
  );
}
async function mw() {
  return Se("/api/fonts/catalogue");
}
async function Nl(e) {
  return Se("/api/fonts/install", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ pack: e })
  });
}
function gw(e, t) {
  return `/api/projects/${encodeURIComponent(e)}/preview.svg?v=${t}`;
}
async function Wn(e) {
  return URL.createObjectURL(await qs(e));
}
async function qs(e) {
  const t = await fetch(e);
  if (t.status === 401)
    throw Us(), new Be("unauthorized", "this server needs an access token", null);
  if (!t.ok) {
    let n = `http${t.status}`, o = t.statusText, r = null;
    try {
      const s = await t.json();
      s?.error && (n = s.error.code ?? n, o = s.error.message ?? o, r = s.error.details ?? null);
    } catch {
    }
    throw new Be(n, o, r);
  }
  return await t.blob();
}
function es(e, t, n = 1, o) {
  const r = new URLSearchParams({ scale: String(n), v: String(t) });
  return o?.only?.length && r.set("only", o.only.join(",")), o?.exclude?.length && r.set("exclude", o.exclude.join(",")), `/api/projects/${encodeURIComponent(e)}/preview.png?${r.toString()}`;
}
async function Qf(e, t, n) {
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
function or(e) {
  return !e.protected && !e.readOnly && !e.locked;
}
function ts(e) {
  return e.protected ? "protected — no tool can change this layer" : e.readOnly ? "read-only — inspectable but never mutable" : e.locked ? "locked — unlock it to make changes" : null;
}
function Tl(e) {
  return !e.includes("'") && !/[\r\n]/.test(e) ? `'${e}'` : JSON.stringify(e);
}
function vw(e) {
  const t = ["mcp", "--workspace", e.workspace], n = JSON.stringify(
    { mcpServers: { assemblash: { command: e.executable, args: t } } },
    null,
    2
  ), o = [
    "[mcp_servers.assemblash]",
    `command = ${Tl(e.executable)}`,
    `args = [${t.map(Tl).join(", ")}]`
  ].join(`
`);
  return [
    { id: "json", title: y("agents.jsonTitle"), hint: y("agents.jsonHint"), text: n },
    { id: "codex", title: y("agents.codexTitle"), hint: y("agents.codexHint"), text: o },
    { id: "url", title: y("agents.urlTitle"), hint: y("agents.urlHint"), text: e.mcpUrl }
  ];
}
async function yw(e) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(e);
    return;
  }
  const t = document.createElement("textarea");
  t.value = e, t.setAttribute("readonly", ""), t.style.position = "fixed", t.style.opacity = "0", document.body.append(t), t.select();
  const n = document.execCommand("copy");
  if (t.remove(), !n) throw new Error(y("agents.copyRefused"));
}
const Pl = "assemblash-agent-hint-v1";
function bw({
  host: e,
  controller: t
}) {
  ze();
  const [n, o] = p.useState(null), [r, s] = p.useState(!1), a = p.useRef(e);
  a.current = e, p.useEffect(() => (t.current = (l) => {
    o(l), s(!0);
  }, () => {
    t.current = null;
  }), [t]);
  const i = n === null ? [] : vw(n);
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
        /* @__PURE__ */ c.jsx($n, { align: "center", justify: "between", gap: "3", mb: "md", children: /* @__PURE__ */ c.jsxs("div", { children: [
          /* @__PURE__ */ c.jsx(te, { component: "p", size: "xs", fw: 600, mb: 4, style: { letterSpacing: "0.08em" }, children: y("agents.protocol") }),
          /* @__PURE__ */ c.jsx(Pc, { order: 2, size: "h2", m: 0, children: y("agents.dialogTitle") })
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
          /* @__PURE__ */ c.jsxs($n, { align: "center", justify: "between", gap: "md", my: "sm", children: [
            /* @__PURE__ */ c.jsx(Pc, { order: 3, size: "h4", m: 0, children: l.title }),
            /* @__PURE__ */ c.jsxs(
              ae,
              {
                size: "xs",
                variant: "light",
                className: "agent-copy",
                onClick: () => {
                  yw(l.text).then(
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
        /* @__PURE__ */ c.jsx($n, { justify: "flex-end", gap: "md", mt: "lg", children: /* @__PURE__ */ c.jsx(ae, { id: "agents-done", onClick: () => s(!1), children: y("common.done") }) })
      ]
    }
  );
}
function ww(e) {
  const t = document.createElement("div");
  t.dataset.island = "agents", document.body.append(t);
  const n = { current: null };
  Ue("agents", t, /* @__PURE__ */ c.jsx(bw, { host: e, controller: n }));
  async function o() {
    try {
      const s = await Gb();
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
      s = window.localStorage.getItem(Pl) !== null, window.localStorage.setItem(Pl, "shown");
    } catch {
    }
    s || o();
  }
  return { open: o, offerOnFirstRun: r };
}
const ep = [
  { id: "png", label: "PNG", detail: "export.pngDetail", icon: "ph-image" },
  { id: "svg", label: "SVG", detail: "export.svgDetail", icon: "ph-file-svg" },
  { id: "pdf", label: "PDF", detail: "export.pdfDetail", icon: "ph-file-pdf" },
  { id: "jpeg", label: "JPEG", detail: "export.jpegDetail", icon: "ph-file-jpg" },
  { id: "webp", label: "WebP", detail: "export.webpDetail", icon: "ph-file-image" }
];
function xw(e) {
  return e === "jpeg" ? "jpg" : e;
}
const ha = 90;
function tp(e) {
  const t = e.canvas.bleed;
  return t ? [t.top, t.right, t.bottom, t.left].some((n) => typeof n == "number" && n > 0) : !1;
}
function Sw(e, t) {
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
      return e.pageSet && (n.pages = e.pageSet), e.print && tp(t) && (n.print = !0), n;
    }
  }
}
function Cw(e, t, n, o) {
  if (e === "svg")
    return {
      url: gw(t, Oe(n)),
      filename: `${o}.svg`
    };
  const r = xw(e);
  return { url: Zf(t, o, r), filename: `${o}.${r}` };
}
const ma = [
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
function _o(e, t) {
  const n = e.canvas.width, o = e.canvas.height, r = t.longEdge === null ? 1 : t.longEdge / Math.max(n, o);
  return {
    width: Math.max(1, Math.round(n * r)),
    height: Math.max(1, Math.round(o * r)),
    scale: r
  };
}
const jw = {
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
function Al(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function An(e, t = "?") {
  return typeof e == "string" && e.length > 0 ? e : t;
}
function np(e) {
  const t = jw[e.code];
  if (t) return y(t);
  const n = Al(e.details);
  switch (e.code) {
    case "pageSetNotFound":
      return y("refusals.pageSetNotFound", { set: An(n.name) });
    case "pageSetMalformed":
      return y("refusals.pageSetMalformed", { set: An(n.set) });
    case "pageSetMemberMissing": {
      const r = (Array.isArray(n.missing) ? n.missing : []).map((s) => An(Al(s).name)).join(", ");
      return y("refusals.pageSetMemberMissing", { set: An(n.set), names: r || "?" });
    }
    case "pageSetLoop": {
      const o = Array.isArray(n.chain) ? n.chain.map((r) => An(r)) : [];
      return y("refusals.pageSetLoop", { set: o[0] ?? "?", chain: o.join(" → ") || "?" });
    }
    case "pageSetDuplicatePage": {
      const o = (r) => typeof r == "number" ? String(r + 1) : "?";
      return y("refusals.pageSetDuplicatePage", {
        set: An(n.set),
        project: An(n.project),
        first: o(n.first),
        second: o(n.second)
      });
    }
    default:
      return null;
  }
}
function kw(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function Il(e) {
  return e.trim().toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "assemblash-export";
}
function Ml(e) {
  return e < 1024 ? y("export.bytes", { count: ke(e) }) : e < 1024 * 1024 ? `${ke(Math.round(e / 102.4) / 10)} KB` : `${ke(Math.round(e / (1024 * 1024) * 10) / 10)} MB`;
}
function ga(e) {
  return ep.find((t) => t.id === e)?.label ?? e.toUpperCase();
}
function Ew(e) {
  return e instanceof Be ? np(e) ?? `${e.message} (${e.code})` : y("errors.unexpected", { message: String(e) });
}
function Rw({ host: e, controller: t }) {
  const [n, o] = p.useState("png"), [r, s] = p.useState("8k"), [a, i] = p.useState(ha), [l, u] = p.useState(!1), [f, h] = p.useState(!1), [d, m] = p.useState("assemblash-export"), [g, b] = p.useState(null), [x, w] = p.useState(null), [k, S] = p.useState(!1), [j, R] = p.useState(!1), [N, A] = p.useState(null);
  ze();
  const v = p.useRef(null), P = e.document(), O = e.pageSet(), $ = n === "svg", _ = P ? tp(P) : !1, z = n === "pdf" && f && O !== null, V = ma.find((F) => F.id === r) ?? ma[0];
  function L() {
    v.current && URL.revokeObjectURL(v.current), v.current = null, A(null), w(null), b(null);
  }
  function E() {
    const F = e.document();
    if (!F) return y("export.noProject");
    if (z && O) return y("export.pageSetSummary", { count: ke(O.count), set: O.set });
    const U = $ ? { width: F.canvas.width, height: F.canvas.height } : _o(F, V), q = `${ke(U.width)} × ${ke(U.height)}`;
    return n === "svg" ? `${q} ${y("export.svgSummary")}` : n === "png" ? `${q} ${y("export.pngSummary")}` : `${q} ${y("export.rasterSummary", { format: ga(n) })}`;
  }
  p.useEffect(() => {
    const F = () => {
      const U = e.document(), q = e.project();
      if (!U || !q) {
        e.say(y("export.projectRequired"), "error");
        return;
      }
      L(), m(Il(U.name ?? q)), o("png"), s("8k"), i(ha), u(!1), h(!1), R(!0);
    };
    return t.current = F, window.addEventListener("assemblash:export-open", F), () => {
      window.removeEventListener("assemblash:export-open", F), t.current = null, v.current && URL.revokeObjectURL(v.current);
    };
  }, [t, e]);
  function D(F) {
    F !== n && (L(), o(F), F === "pdf" && s("original"));
  }
  async function I(F) {
    if (F.preventDefault(), !F.currentTarget.reportValidity()) return;
    const U = e.project(), q = e.document();
    if (!U || !q) return;
    const J = n, fe = J === "svg" ? { width: q.canvas.width, height: q.canvas.height, scale: 1 } : _o(q, V), oe = Il(d);
    m(oe);
    const ne = Cw(J, U, q, oe), de = Sw({
      format: J,
      quality: a,
      print: l,
      pageSet: z && O ? O.set : null
    }, q), Y = ga(J);
    await e.guard(y("export.openButton"), async () => {
      L(), S(!0);
      try {
        const K = J === "svg" ? { width: fe.width, height: fe.height, bytes: 0, pages: void 0 } : await Wb(U, oe, fe.scale, de), ce = await qs(ne.url);
        v.current = URL.createObjectURL(ce), A({ url: v.current, filename: ne.filename });
        const xe = J === "svg" ? ce.size : K.bytes;
        K.pages !== void 0 ? (w(y("export.readyPages", { format: Y, pages: ke(K.pages), size: Ml(xe) })), e.say(y("export.exportedPages", { pages: ke(K.pages), format: Y }))) : (w(`${ke(K.width)} × ${ke(K.height)} ${y("export.ready", { format: Y, size: Ml(xe) })}`), e.say(y("export.exported", { width: ke(K.width), height: ke(K.height), format: Y })));
      } catch (K) {
        throw b({ code: K instanceof Be ? K.code : "unexpected", text: Ew(K) }), K;
      } finally {
        S(!1);
      }
    });
  }
  const B = k ? z && O ? y("export.pageSetSummary", { count: ke(O.count), set: O.set }) : y("export.renderingSize", {
    width: ke($ || !P ? P?.canvas.width ?? 0 : _o(P, V).width),
    height: ke($ || !P ? P?.canvas.height ?? 0 : _o(P, V).height)
  }) : x ?? (g ? "" : E()), M = () => {
    R(!1), L();
  };
  return /* @__PURE__ */ c.jsx(ct, { id: "export-dialog", "data-state": j ? "open" : "closed", opened: j, onClose: M, title: null, withCloseButton: !1, centered: !0, size: "lg", withinPortal: !1, keepMounted: !0, children: /* @__PURE__ */ c.jsx("div", { className: "export-mantine-root", children: /* @__PURE__ */ c.jsx("form", { id: "export-form", onSubmit: (F) => {
    I(F);
  }, children: /* @__PURE__ */ c.jsxs(me, { gap: "md", children: [
    /* @__PURE__ */ c.jsxs(Ne, { justify: "space-between", align: "flex-start", children: [
      /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsx(te, { size: "xs", c: "dimmed", children: y("export.eyebrow") }),
        /* @__PURE__ */ c.jsx(te, { component: "h2", fw: 700, size: "lg", children: y("export.title") })
      ] }),
      /* @__PURE__ */ c.jsx(ae, { type: "button", variant: "subtle", "aria-label": y("common.close"), onClick: M, children: "×" })
    ] }),
    /* @__PURE__ */ c.jsxs(me, { gap: "xs", children: [
      /* @__PURE__ */ c.jsx(te, { fw: 600, children: y("export.format") }),
      /* @__PURE__ */ c.jsx(ds, { id: "export-formats", role: "radiogroup", "aria-label": y("export.format"), cols: { base: 2, xs: 3 }, spacing: "xs", children: ep.map((F) => /* @__PURE__ */ c.jsx(On, { component: "button", type: "button", "data-format": F.id, role: "radio", "aria-checked": n === F.id, withBorder: !0, p: "sm", bg: n === F.id ? "red.0" : void 0, style: { cursor: "pointer", textAlign: "left" }, onClick: () => D(F.id), children: /* @__PURE__ */ c.jsxs(me, { gap: 4, children: [
        /* @__PURE__ */ c.jsxs(Ne, { gap: "xs", children: [
          /* @__PURE__ */ c.jsx("i", { className: `ph ${F.icon}`, "aria-hidden": "true" }),
          /* @__PURE__ */ c.jsx("b", { children: F.label })
        ] }),
        /* @__PURE__ */ c.jsx(te, { size: "sm", children: y(F.detail) })
      ] }) }, F.id)) })
    ] }),
    n === "pdf" && O ? /* @__PURE__ */ c.jsxs(me, { gap: "xs", children: [
      /* @__PURE__ */ c.jsx(te, { fw: 600, children: y("export.pages") }),
      /* @__PURE__ */ c.jsx(Ne, { id: "export-pages", role: "radiogroup", "aria-label": y("export.pages"), grow: !0, children: [["this", y("export.pagesThis")], ["set", y("export.pagesSet", { count: ke(O.count), set: O.set })]].map(([F, U]) => {
        const q = F === "set" === f;
        return /* @__PURE__ */ c.jsx(On, { component: "button", type: "button", "data-pages": F, role: "radio", "aria-checked": q, withBorder: !0, p: "sm", bg: q ? "red.0" : void 0, style: { cursor: "pointer", textAlign: "left" }, onClick: () => {
          L(), h(F === "set");
        }, children: /* @__PURE__ */ c.jsxs(Ne, { gap: "xs", children: [
          /* @__PURE__ */ c.jsx("i", { className: `ph ${F === "set" ? "ph-files" : "ph-file"}`, "aria-hidden": "true" }),
          /* @__PURE__ */ c.jsx("b", { children: U })
        ] }) }, F);
      }) })
    ] }) : null,
    /* @__PURE__ */ c.jsxs(me, { id: "export-resolution-row", "aria-disabled": $, gap: "xs", children: [
      /* @__PURE__ */ c.jsx(te, { fw: 600, children: y("export.resolution") }),
      /* @__PURE__ */ c.jsx(Ne, { id: "export-options", role: "radiogroup", "aria-label": y("export.resolution"), "aria-disabled": $, grow: !0, children: ma.map((F) => {
        const U = P ? _o(P, F) : null;
        return /* @__PURE__ */ c.jsx(On, { component: "button", type: "button", "data-resolution": F.id, disabled: $, role: "radio", "aria-checked": r === F.id && !$, withBorder: !0, p: "sm", bg: r === F.id && !$ ? "red.0" : void 0, style: { cursor: $ ? "not-allowed" : "pointer", textAlign: "left" }, onClick: () => {
          s(F.id), L();
        }, children: /* @__PURE__ */ c.jsxs(me, { gap: 4, children: [
          /* @__PURE__ */ c.jsxs(Ne, { gap: "xs", children: [
            /* @__PURE__ */ c.jsx("i", { className: `ph ${F.icon}`, "aria-hidden": "true" }),
            /* @__PURE__ */ c.jsx("b", { children: F.id === "original" ? y("export.original") : F.id === "8k" ? y("export.resolution8k") : F.label })
          ] }),
          /* @__PURE__ */ c.jsx(te, { size: "sm", children: U ? `${ke(U.width)} × ${ke(U.height)}` : y(F.id === "original" ? "export.documentSize" : `export.longEdge${F.id}`) })
        ] }) }, F.id);
      }) })
    ] }),
    n === "jpeg" ? /* @__PURE__ */ c.jsx(bo, { id: "export-quality", label: y("export.quality"), description: y("export.qualityHint"), value: a, min: 1, max: 100, step: 1, clampBehavior: "strict", allowDecimal: !1, required: !0, onChange: (F) => {
      L(), i(typeof F == "number" ? F : Number(F) || ha);
    } }) : null,
    n === "pdf" && _ ? /* @__PURE__ */ c.jsx(Gt, { id: "export-print", label: y("export.print"), description: y("export.printHint"), checked: l, onChange: (F) => {
      L(), u(F.currentTarget.checked);
    } }) : null,
    /* @__PURE__ */ c.jsx(tt, { id: "export-name", label: y("export.fileName"), value: d, onChange: (F) => m(F.currentTarget.value), pattern: "[A-Za-z0-9_-]+", maxLength: 60, required: !0 }),
    /* @__PURE__ */ c.jsx(te, { id: "export-summary", "aria-live": "polite", fw: 500, children: B }),
    g ? /* @__PURE__ */ c.jsx(te, { id: "export-error", role: "alert", c: "red", fw: 500, "data-error-code": g.code, children: g.text }) : null,
    /* @__PURE__ */ c.jsxs(Ne, { justify: "flex-end", children: [
      /* @__PURE__ */ c.jsxs(ae, { id: "export-download", component: "a", href: N?.url ?? "#", download: N?.filename, hidden: !N, variant: "default", children: [
        /* @__PURE__ */ c.jsx("i", { className: "ph ph-download-simple", "aria-hidden": "true" }),
        " ",
        y("common.download")
      ] }),
      /* @__PURE__ */ c.jsx(ae, { id: "export-cancel", type: "button", variant: "default", onClick: M, children: y("common.cancel") }),
      /* @__PURE__ */ c.jsxs(ae, { id: "export-confirm", type: "submit", loading: k, value: "default", children: [
        /* @__PURE__ */ c.jsx("i", { className: `ph ${k ? "ph-circle-notch" : "ph-export"}`, "aria-hidden": "true" }),
        " ",
        k ? y("export.rendering") : y("export.confirm", { format: ga(n) })
      ] })
    ] })
  ] }) }) }) });
}
function Nw(e) {
  const t = kw("export-dialog-mount"), n = { current: null };
  return Ue("export", t, /* @__PURE__ */ c.jsx(Rw, { host: e, controller: n })), { open: () => {
    n.current ? n.current() : queueMicrotask(() => n.current?.());
  } };
}
function Dl(e, t, n) {
  const o = n * Math.PI / 180, r = Math.sin(o), s = Math.cos(o);
  return { x: e * s - t * r, y: e * r + t * s };
}
function ns(e) {
  const t = e.rotation * Math.PI / 180, n = Math.abs(Math.sin(t)), o = Math.abs(Math.cos(t)), r = e.width * o + e.height * n, s = e.width * n + e.height * o, a = e.x + e.width / 2, i = e.y + e.height / 2;
  return {
    x: a - r / 2,
    y: i - s / 2,
    width: r,
    height: s
  };
}
function rc(e) {
  if (e.length === 0) return { x: 0, y: 0, width: 0, height: 0 };
  const t = e.map(ns), n = Math.min(...t.map((a) => a.x)), o = Math.min(...t.map((a) => a.y)), r = Math.max(...t.map((a) => a.x + a.width)), s = Math.max(...t.map((a) => a.y + a.height));
  return { x: n, y: o, width: r - n, height: s - o };
}
function Tw(e, t) {
  const n = e.width ?? 0, o = e.height ?? 0;
  if (!(n > 0) || !(o > 0)) return { width: 300, height: 200 };
  const r = Math.min(t.width / n, t.height / o, 1);
  return {
    width: Math.max(1, Math.round(n * r)),
    height: Math.max(1, Math.round(o * r))
  };
}
function op(e, t, n, o = !1) {
  const r = n.width / (o ? t.width : Math.max(1, t.width)), s = n.height / (o ? t.height : Math.max(1, t.height)), a = n.x + (e.x + e.width / 2 - t.x) * r, i = n.y + (e.y + e.height / 2 - t.y) * s, l = o ? e.width * r : Math.max(1, e.width * r), u = o ? e.height * s : Math.max(1, e.height * s);
  return {
    x: a - l / 2,
    y: i - u / 2,
    width: l,
    height: u
  };
}
function va(e) {
  const t = new DataView(new ArrayBuffer(8));
  return t.setFloat64(0, e), t.setBigUint64(0, t.getBigUint64(0) + 1n), t.getFloat64(0);
}
function Pw(e, t, n, o, r, s, a = [e]) {
  if (![e.x, e.y, e.width, e.height, t, o, r].every(Number.isFinite)) return null;
  const i = n.includes("e") ? 1 : n.includes("w") ? -1 : 0, l = n.includes("s") ? 1 : n.includes("n") ? -1 : 0, u = Dl(o, r, -t), f = i * u.x * (s.centre ? 2 : 1), h = l * u.y * (s.centre ? 2 : 1);
  if (f === 0 && h === 0) return { ...e };
  if (!(e.width > 0 && e.height > 0) || a.length === 0 || a.some((v) => !Number.isFinite(v.width) || !Number.isFinite(v.height) || v.width <= 0 || v.height <= 0)) return null;
  const d = 1 + f / e.width, m = 1 + h / e.height;
  if (![d, m].every(Number.isFinite)) return null;
  const g = Math.max(...a.map((v) => Math.min(1, v.width) / v.width)), b = Math.max(...a.map((v) => Math.min(1, v.height) / v.height));
  let x, w;
  if (s.ratio) {
    const v = i && l ? Math.abs(d - 1) >= Math.abs(m - 1) ? d : m : i ? d : m;
    x = w = Math.max(v, g, b);
  } else
    x = i ? Math.max(d, g) : 1, w = l ? Math.max(m, b) : 1;
  for (let v = 0; v < 4; v += 1) {
    const P = a.some(($) => $.width * x < Math.min(1, $.width)), O = a.some(($) => $.height * w < Math.min(1, $.height));
    if (!P && !O) break;
    s.ratio ? x = w = va(x) : (P && (x = va(x)), O && (w = va(w)));
  }
  if (x === 1 && w === 1) return { ...e };
  const k = e.width * x, S = e.height * w, j = Dl(
    s.centre ? 0 : i * (k - e.width) / 2,
    s.centre ? 0 : l * (S - e.height) / 2,
    t
  ), R = {
    x: e.x + e.width / 2 + j.x - k / 2,
    y: e.y + e.height / 2 + j.y - S / 2,
    width: k,
    height: S
  };
  if (t === 0 && (R.x = s.centre || i === 0 ? e.x + (e.width - k) / 2 : i > 0 ? e.x : e.x + e.width - k, R.y = s.centre || l === 0 ? e.y + (e.height - S) / 2 : l > 0 ? e.y : e.y + e.height - S), !Object.values(R).every(Number.isFinite) || k <= 0 || S <= 0) return null;
  const N = R.width / e.width, A = R.height / e.height;
  return a.some((v) => {
    const P = v.width * N, O = v.height * A;
    return !Number.isFinite(P) || !Number.isFinite(O) || P < Math.min(1, v.width) || O < Math.min(1, v.height);
  }) ? null : R;
}
function Aw(e, t) {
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
function Iw(e, t, n) {
  const o = (e.transform.rotation ?? 0) * Math.PI / 180, r = Math.cos(o), s = Math.sin(o), a = e.transform.flipHorizontal ? -1 : 1, i = e.transform.flipVertical ? -1 : 1, l = (n.width - t.width) / 2, u = (n.height - t.height) / 2, f = n.x - t.x, h = n.y - t.y;
  if (e.type === "text" || e.type === "group") {
    const j = r * a * l - s * i * u, R = s * a * l + r * i * u, N = e.type === "group" && (a < 0 || i < 0), A = [1, 0, 0, 1, f + (N ? 0 : l) - j, h + (N ? 0 : u) - R];
    return A.every(Number.isFinite) ? A : null;
  }
  const d = n.width / t.width, m = n.height / t.height, g = r * r * d + s * s * m, b = r * s * (d - m), x = s * s * d + r * r * m, w = t.x + t.width / 2, k = t.y + t.height / 2, S = [g, b, b, x, n.x + n.width / 2 - g * w - b * k, n.y + n.height / 2 - b * w - x * k];
  return S.every(Number.isFinite) ? S : null;
}
const Mw = "Aa Bb 0123", so = /* @__PURE__ */ new Map(), Va = /* @__PURE__ */ new WeakMap(), Ha = /* @__PURE__ */ new WeakSet();
function Dw(e) {
  let t = so.get(e);
  if (!t && (t = qs(e).catch((n) => {
    throw so.delete(e), n;
  }), so.set(e, t), so.size > 64)) {
    const n = so.keys().next().value;
    n && so.delete(n);
  }
  return t;
}
function Ua(e) {
  for (const t of e.querySelectorAll("img[data-font-specimen]")) {
    const n = Va.get(t);
    n && URL.revokeObjectURL(n), Va.delete(t), Ha.add(t), t.removeAttribute("src");
  }
}
function Ow(e, t, n) {
  const o = window.document.createElement("span");
  o.className = "font-specimen";
  const r = window.document.createElement("img");
  r.className = "font-specimen-image", r.dataset.fontSpecimen = "", r.alt = "", r.setAttribute("aria-hidden", "true");
  const s = window.document.createElement("span");
  s.className = "font-specimen-status", s.hidden = !0, o.append(r, s), e.append(o), Dw(t).then((a) => {
    if (!r.isConnected || Ha.has(r)) return;
    const i = URL.createObjectURL(a);
    Va.set(r, i), r.src = i, s.hidden = !0;
  }).catch(() => {
    !r.isConnected || Ha.has(r) || (s.textContent = y(n), s.hidden = !1);
  });
}
function Lw(e) {
  return e.find((t) => t.weight === 400 && t.style === "normal") ?? e.find((t) => t.style === "normal") ?? e[0] ?? null;
}
function rp(e, t, n = Mw) {
  Ow(e, Ba(t, n), "fonts.previewUnavailable");
}
function sp(e, t) {
  return t.filter((n) => n.family === e).sort((n, o) => n.weight - o.weight);
}
let $w = 0;
function _w({ host: e, value: t, disabled: n, label: o, onCommit: r }) {
  const s = p.useMemo(() => ({ initialFamily: t, initialDisabled: n }), []);
  return p.useEffect(() => {
    s.setFamily?.(t), s.setDisabled?.(n);
  }, [s, t, n]), s.label = o, /* @__PURE__ */ c.jsx("span", { className: "font-selector", children: /* @__PURE__ */ c.jsx(ap, { host: e, actions: s, onCommit: r }) });
}
let zw = 0;
function Fw(e, t) {
  const n = e.trim().toLowerCase();
  return n ? t.families.find((o) => o.toLowerCase() === n) ?? null : null;
}
function Bw({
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
      return t && rp(i, t), () => Ua(i);
  }, [t]), /* @__PURE__ */ c.jsx("li", { ref: a, id: r, "data-family": e, className: n ? "active" : void 0, "aria-selected": o, onMouseDown: s, children: /* @__PURE__ */ c.jsxs(je.Option, { value: e, active: n, selected: o, children: [
    /* @__PURE__ */ c.jsx("span", { className: "font-selector-family", children: e }),
    /* @__PURE__ */ c.jsx(te, { component: "span", size: "xs", c: "dimmed", className: "font-selector-faces", children: t ? `${t.style === "italic" ? y("fonts.styleItalic") : y("fonts.styleNormal")} ${ke(t.weight)}` : y("fonts.facesUnknown") }),
    !t && /* @__PURE__ */ c.jsx("span", { className: "font-specimen-status", children: y("fonts.previewUnavailable") })
  ] }) });
}
function ap({
  host: e,
  onCommit: t,
  actions: n
}) {
  ze();
  const [o, r] = p.useState(n.initialFamily), [s, a] = p.useState(!1), [i, l] = p.useState(n.initialDisabled), [u, f] = p.useState(-1), h = p.useRef(null), d = p.useRef(""), m = p.useMemo(() => `font-selector-options-${++zw}`, []), g = zi({
    loop: !0,
    onDropdownClose: () => f(-1)
  }), b = e.store(), x = o.trim().toLowerCase(), w = x ? b.families.filter((v) => v.toLowerCase().includes(x)) : b.families, k = p.useCallback(() => {
    g.closeDropdown(), f(-1);
  }, [g]), S = p.useCallback((v) => {
    d.current = v, r(v), a(!1), k(), h.current?.blur(), t(v);
  }, [k, t]), j = p.useCallback(() => {
    k();
    const v = h.current?.value.trim() ?? "";
    if (!v || v.toLowerCase() === d.current.toLowerCase()) return;
    const P = Fw(v, e.store());
    if (!P) {
      a(!0);
      return;
    }
    d.current = P, r(P), a(!1), t(P);
  }, [k, e, t]), R = p.useCallback(() => {
    r(h.current?.value ?? ""), a(!1), f(-1), g.openDropdown();
  }, [g]), N = p.useCallback((v) => {
    h.current = v, v && (v.onfocus = () => qt.flushSync(() => R()), v.onblur = j, v.oninput = () => {
      qt.flushSync(() => {
        r(v.value), a(!1), f(-1), g.openDropdown();
      });
    }, v.onkeydown = (P) => qt.flushSync(() => A(P)));
  }, [n, j, R, A]);
  n.setFamily = (v) => {
    d.current = v, r(v), a(!1);
  }, n.setDisabled = (v) => {
    l(v), v && k();
  };
  function A(v) {
    if (v.key === "ArrowDown" || v.key === "ArrowUp") {
      v.preventDefault(), g.dropdownOpened || g.openDropdown(), w.length && f((P) => {
        const O = v.key === "ArrowDown" ? 1 : -1;
        return (P + O + w.length) % w.length;
      });
      return;
    }
    if (v.key === "Enter" && g.dropdownOpened && u >= 0) {
      const P = w[u];
      P && (v.preventDefault(), S(P));
      return;
    }
    v.key === "Escape" && g.dropdownOpened && (v.preventDefault(), v.stopPropagation(), k());
  }
  return p.useLayoutEffect(() => {
    u < 0 || document.getElementById(`${m}-${u}`)?.scrollIntoView({ block: "nearest" });
  }, [u, m]), /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsxs(
      je,
      {
        store: g,
        onOptionSubmit: S,
        position: "bottom-start",
        offset: 4,
        withinPortal: !1,
        floatingStrategy: "fixed",
        shadow: "md",
        onDismiss: () => k(),
        children: [
          /* @__PURE__ */ c.jsx(je.Target, { withKeyboardNavigation: !1, withAriaAttributes: !1, children: /* @__PURE__ */ c.jsx(
            tt,
            {
              ref: N,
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
            je.Dropdown,
            {
              className: "font-selector-list",
              hidden: !g.dropdownOpened,
              "aria-labelledby": `${m}-heading`,
              children: [
                /* @__PURE__ */ c.jsx(te, { component: "p", size: "xs", fw: 700, c: "dimmed", id: `${m}-heading`, className: "font-selector-heading", "data-i18n": "fonts.selectorHeading", children: y("fonts.selectorHeading") }),
                /* @__PURE__ */ c.jsxs(je.Options, { id: m, role: "listbox", children: [
                  w.map((v, P) => {
                    const O = sp(v, b.faces);
                    return /* @__PURE__ */ c.jsx(
                      Bw,
                      {
                        id: `${m}-${P}`,
                        family: v,
                        face: Lw(O),
                        active: P === u,
                        selected: P === u,
                        onMouseDown: ($) => {
                          $.preventDefault(), S(v);
                        }
                      },
                      v
                    );
                  }),
                  w.length === 0 && /* @__PURE__ */ c.jsx(je.Empty, { className: "font-selector-none", children: /* @__PURE__ */ c.jsx(te, { component: "span", size: "xs", c: "dimmed", "data-i18n": "fonts.noFamilyMatches", children: y("fonts.noFamilyMatches") }) })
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
function Vw(e, t) {
  const n = window.document.createElement("span");
  n.className = "font-selector";
  const o = {
    initialFamily: "",
    initialDisabled: !1
  }, r = Ue(
    `font-selector-${++$w}`,
    n,
    /* @__PURE__ */ c.jsx(ap, { host: e, onCommit: t, actions: o })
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
const Ol = "Aa Bb 0123";
function zo(e) {
  if (e.length <= 1) return e[0] ?? "";
  const t = di();
  return new Intl.ListFormat(t === "pseudo" ? "en" : t, {
    style: "long",
    type: "conjunction"
  }).format(e);
}
function Ll(e) {
  const t = e / 1048576;
  return t >= 10 ? `${ke(Math.round(t))} MB` : `${ke(Math.max(0.1, Math.round(t * 10) / 10))} MB`;
}
const ao = /* @__PURE__ */ new Map();
function Hw(e) {
  let t = ao.get(e);
  if (!t && (t = qs(e).catch((n) => {
    throw ao.delete(e), n;
  }), ao.set(e, t), ao.size > 64)) {
    const n = ao.keys().next().value;
    n && ao.delete(n);
  }
  return t;
}
function $l({
  url: e,
  unavailable: t,
  generation: n
}) {
  const [o, r] = p.useState(""), [s, a] = p.useState(!1);
  return p.useEffect(() => {
    let i = !0, l = "";
    return r(""), a(!1), Hw(e).then((u) => {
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
function Uw({ host: e, controller: t }) {
  const [n, o] = p.useState([]), [r, s] = p.useState([]), [a, i] = p.useState(Ol), [l, u] = p.useState(Ol), [f, h] = p.useState([]), [d, m] = p.useState(null), [g, b] = p.useState({}), [x, w] = p.useState(!1), [k, S] = p.useState(""), [j, R] = p.useState(!1), [N, A] = p.useState(0), [v, P] = p.useState(null), O = ze(), [$, _] = p.useState(!0), z = p.useRef(n), V = p.useRef(null), L = p.useRef(null), E = p.useRef(void 0);
  z.current = n;
  const D = p.useCallback((Y, K) => {
    z.current = Y, o(Y), s(K), e.fontsChanged({ families: Y, faces: K });
  }, [e]), I = p.useCallback(async () => {
    _(!0);
    const Y = await fw();
    D([...Y.families], [...Y.faces]);
  }, [D]);
  p.useLayoutEffect(() => (t.reload = I, t.focusInstall = () => V.current?.focus(), t.hasFamilies = () => z.current.length > 0, t.releaseSamples = () => {
    _(!1), A((Y) => Y + 1);
  }, I(), () => {
    window.clearTimeout(E.current), t.reload = async () => {
    }, t.focusInstall = () => {
    }, t.hasFamilies = () => !1, t.releaseSamples = () => {
    };
  }), [t, I]);
  const B = p.useCallback(async () => {
    if (d) return d;
    const Y = await mw();
    return m(Y), Y;
  }, [d]);
  p.useEffect(() => {
    B().catch(() => m(null));
  }, [B]);
  const M = p.useCallback(async () => {
    try {
      const Y = await B(), K = Y.packs.default ?? [], ce = Y.families.filter((xe) => K.includes(xe.family)).reduce((xe, he) => xe + he.bytes, 0);
      S(K.length ? y("fonts.defaultPackDescription", { names: zo(K), bytes: Ll(ce) }) : y("fonts.noDefaultPack")), R(!1);
    } catch (Y) {
      S(Y instanceof Be ? y("fonts.packDescribeErrorCode", { error: Y.message, code: Y.code }) : y("fonts.packDescribeError")), R(!0);
    }
  }, [B]);
  p.useEffect(() => {
    n.length || M();
  }, [n.length, M]), p.useEffect(() => {
    let Y = !0;
    return dw().then((K) => {
      Y && b(K);
    }).catch(() => {
      Y && b({});
    }), () => {
      Y = !1;
    };
  }, []);
  const F = p.useCallback(async () => {
    e.project() && await e.refresh();
  }, [e]), U = async () => {
    await e.guard(y("fonts.installFonts"), async () => {
      w(!0), e.say(y("fonts.downloadingDefault"));
      try {
        const Y = await Nl("default");
        await I(), await F(), e.say(y("fonts.installedFamilies", { names: zo(Y.families) }));
      } finally {
        w(!1);
      }
    });
  }, q = (Y) => {
    e.guard(y("fonts.installNamedPack", { pack: Y }), async () => {
      try {
        await Nl(Y), await I(), await F(), e.say(y("fonts.installedNamedPack", { pack: Y }));
      } finally {
        A((K) => K + 1);
      }
    });
  }, J = (Y) => {
    const K = [...Y ?? []];
    L.current && (L.current.value = ""), K.length && e.guard(y("fonts.importFont"), async () => {
      h([]);
      let ce = 0;
      const xe = [];
      for (const Ee of K)
        try {
          const re = await pw(Ee);
          ce += 1;
          const W = [...new Set(re.imported.map((H) => H.family))];
          xe.push(W.length ? `${Ee.name} → ${zo(W)}` : y("fonts.importedFile", { file: Ee.name }));
        } catch (re) {
          xe.push(re instanceof Be ? `${Ee.name}: ${re.message} (${re.code})` : `${Ee.name}: ${String(re)}`);
        }
      h(xe), await I(), ce && await F();
      const he = K.length - ce;
      ce ? e.say(Et("fonts.importResult", ce, {
        refused: he ? Et("fonts.refusedCount", he) : ""
      })) : e.say(y("fonts.noneImported", { refused: Et("fonts.refusedCount", he) }), "error");
    });
  }, fe = (Y) => {
    window.confirm(y("fonts.confirmRemove", { family: Y })) && e.guard(y("fonts.removeAction", { family: Y }), async () => {
      h([]);
      const K = await hw(Y);
      h([Et("fonts.removedFiles", K.removed, { family: Y })]), await I(), await F(), e.say(y("fonts.removedFromStore", { family: Y }));
    });
  }, oe = (Y) => {
    u(Y), window.clearTimeout(E.current), E.current = window.setTimeout(() => {
      const K = Y.trim();
      !K || [...K].some((ce) => /[\u0000-\u001f\u007f]/u.test(ce)) || i(K);
    }, 180);
  }, ne = d ? ["text", "display", "mono", ...Object.keys(d.packs).filter((Y) => !["default", "text", "display", "mono"].includes(Y)).sort()] : [], de = n.length === 0;
  return /* @__PURE__ */ c.jsxs(me, { gap: "md", "data-testid": "font-manager", children: [
    /* @__PURE__ */ c.jsx(ee, { id: "font-empty", "data-testid": "font-empty", hidden: !de, children: /* @__PURE__ */ c.jsxs(me, { gap: "sm", children: [
      /* @__PURE__ */ c.jsx(te, { component: "p", size: "sm", children: y("fonts.noneInstalled") }),
      /* @__PURE__ */ c.jsx(te, { component: "p", className: "font-install-copy", size: "sm", c: "dimmed", children: y("fonts.defaultPackCopy") }),
      /* @__PURE__ */ c.jsx(
        ae,
        {
          id: "install-default",
          "data-testid": "install-default",
          ref: V,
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
        ref: (Y) => {
          Y && (Y.oninput = () => oe(Y.value));
        },
        "data-testid": "font-sample",
        label: y("fonts.customSample"),
        "aria-label": y("fonts.customSample"),
        value: l,
        maxLength: 64,
        hidden: de,
        onChange: (Y) => oe(Y.currentTarget.value)
      }
    ),
    /* @__PURE__ */ c.jsx("ul", { id: "font-list", "data-testid": "font-list", className: "font-list", hidden: de, children: n.map((Y) => {
      const K = r.filter((he) => he.family === Y), ce = K.map(
        (he) => `${he.style === "italic" ? y("fonts.styleItalic") : y("fonts.styleNormal")} ${ke(he.weight)}`
      ).join(", "), xe = K.find((he) => he.weight === 400 && he.style === "normal") ?? K.find((he) => he.style === "normal") ?? K[0];
      return /* @__PURE__ */ c.jsxs("li", { className: "font-family", "data-family": Y, children: [
        /* @__PURE__ */ c.jsxs(Ne, { justify: "space-between", align: "center", wrap: "nowrap", children: [
          /* @__PURE__ */ c.jsxs("div", { className: "font-family-text", children: [
            /* @__PURE__ */ c.jsx("strong", { children: Y }),
            /* @__PURE__ */ c.jsx("span", { className: "font-faces", children: Et("fonts.faceCount", K.length, { described: ce }) })
          ] }),
          /* @__PURE__ */ c.jsx(
            ae,
            {
              size: "xs",
              color: "red",
              variant: "light",
              className: "small danger-action",
              "data-remove-family": Y,
              "data-testid": `remove-font-${Y}`,
              "aria-label": y("fonts.removeFamily", { family: Y }),
              onClick: () => fe(Y),
              children: y("fonts.removeButton")
            }
          )
        ] }),
        $ && xe ? /* @__PURE__ */ c.jsx(
          $l,
          {
            url: Ba(xe, a),
            unavailable: "fonts.previewUnavailable",
            generation: N + O
          }
        ) : $ ? /* @__PURE__ */ c.jsx("span", { className: "font-specimen-status", children: y("fonts.previewUnavailable") }) : null
      ] }, Y);
    }) }),
    /* @__PURE__ */ c.jsx(
      Ae,
      {
        id: "font-pack-section",
        "data-testid": "font-pack-section",
        className: "font-pack-section",
        hidden: ne.length === 0,
        value: v,
        onChange: P,
        keepMounted: !0,
        keepMountedMode: "display-none",
        children: /* @__PURE__ */ c.jsxs(Ae.Item, { value: "packs", children: [
          /* @__PURE__ */ c.jsx(Ae.Control, { children: y("fonts.morePacks") }),
          /* @__PURE__ */ c.jsx(Ae.Panel, { children: /* @__PURE__ */ c.jsx(me, { id: "font-pack-options", "data-testid": "font-pack-options", className: "font-pack-options", gap: "sm", children: ne.map((Y) => {
            const K = d?.packs[Y] ?? [], ce = K.filter((he) => !n.includes(he)), xe = d?.families.filter((he) => ce.includes(he.family)).reduce((he, Ee) => he + Ee.bytes, 0) ?? 0;
            return /* @__PURE__ */ c.jsx(
              ae,
              {
                "data-pack": Y,
                "data-testid": `font-pack-${Y}`,
                className: "font-pack-button",
                variant: "default",
                disabled: ce.length === 0,
                onClick: () => q(Y),
                children: /* @__PURE__ */ c.jsxs(me, { gap: "xs", align: "stretch", children: [
                  /* @__PURE__ */ c.jsx("strong", { children: y("fonts.namedPackTitle", { pack: Y }) }),
                  /* @__PURE__ */ c.jsx(te, { component: "span", size: "xs", c: "dimmed", children: ce.length ? y("fonts.namedPackDownload", { names: zo(K), bytes: Ll(xe) }) : y("fonts.namedPackInstalled", { names: zo(K) }) }),
                  /* @__PURE__ */ c.jsx(Ne, { gap: "xs", wrap: "wrap", className: "font-pack-samples", children: K.map((he) => {
                    const Ee = r.filter((H) => H.family === he).find((H) => H.weight === 400 && H.style === "normal") ?? r.find((H) => H.family === he), re = g[he], W = Ee ? Ba(Ee) : re ? `/catalogue-specimens/${re.src.replace(/^\.\//u, "")}` : null;
                    return /* @__PURE__ */ c.jsxs("span", { className: "font-pack-family", children: [
                      /* @__PURE__ */ c.jsx(te, { component: "span", size: "xs", fw: 700, className: "font-pack-family-name", children: he }),
                      $ && W ? /* @__PURE__ */ c.jsx(
                        $l,
                        {
                          url: W,
                          unavailable: Ee ? "fonts.previewUnavailable" : "fonts.cataloguePreviewUnavailable",
                          generation: N + O
                        }
                      ) : W ? null : /* @__PURE__ */ c.jsx("span", { className: "font-specimen-status", children: y("fonts.cataloguePreviewUnavailable") })
                    ] }, he);
                  }) })
                ] })
              },
              Y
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
        onClick: () => L.current?.click(),
        children: y("fonts.importFile")
      }
    ),
    /* @__PURE__ */ c.jsx(
      "input",
      {
        id: "font-file",
        ref: L,
        type: "file",
        accept: ".ttf,.otf,.ttc,.otc,.woff,.woff2",
        multiple: !0,
        hidden: !0,
        onChange: (Y) => J(Y.currentTarget.files)
      }
    ),
    /* @__PURE__ */ c.jsx("div", { id: "font-feedback", "data-testid": "font-feedback", className: "font-feedback", "aria-live": "polite", children: f.map((Y, K) => /* @__PURE__ */ c.jsx("p", { children: Y }, `${K}-${Y}`)) })
  ] });
}
function Ww(e, t) {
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
  return Ue("font-manager", t, /* @__PURE__ */ c.jsx(Uw, { host: e, controller: n })), {
    reload: () => n.reload(),
    focusInstall: () => n.focusInstall(),
    hasFamilies: () => n.hasFamilies(),
    releaseSamples: () => n.releaseSamples()
  };
}
class qw {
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
const Kw = [
  { size: "1080x1080", width: 1080, height: 1080, label: "common.square" },
  { size: "1920x1080", width: 1920, height: 1080, label: "common.landscape" },
  { size: "1080x1350", width: 1080, height: 1350, label: "common.portrait" },
  { size: "1080x1920", width: 1080, height: 1920, label: "common.story" }
];
function Yw({
  host: e,
  controller: t
}) {
  const [n, o] = p.useState(!1), [r, s] = p.useState(""), [a, i] = p.useState(1080), [l, u] = p.useState(1080), [f, h] = p.useState("#ffffff"), [d, m] = p.useState("1080x1080"), [g, b] = p.useState(!1);
  ze(), p.useEffect(() => (t.current = () => {
    s(""), i(1080), u(1080), h("#ffffff"), m("1080x1080"), o(!0);
  }, () => {
    t.current = null;
  }), [t]);
  async function x(w) {
    w.preventDefault();
    const k = r.trim(), S = Number(a), j = Number(l);
    if (!(!k || !Number.isFinite(S) || !Number.isFinite(j)) && !(S <= 0 || j <= 0 || g)) {
      b(!0);
      try {
        await e.create(k, S, j, f) && o(!1);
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
          /* @__PURE__ */ c.jsx(ds, { id: "canvas-presets", cols: { base: 2, sm: 4 }, children: Kw.map((w) => /* @__PURE__ */ c.jsx(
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
            bo,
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
            bo,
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
            vr,
            {
              id: "new-project-background",
              label: y("common.background"),
              value: f,
              onChange: h,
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
function Xw(e) {
  const t = document.getElementById("new-project-dialog-mount");
  if (!t) throw new Error("missing element #new-project-dialog-mount");
  const n = { current: null };
  return Ue("project-create", t, /* @__PURE__ */ c.jsx(Yw, { host: e, controller: n })), { open: () => n.current?.() };
}
function Gw({ controller: e }) {
  const [t, n] = p.useState(null), [o, r] = p.useState(!1);
  ze();
  const [s, a] = p.useState(""), i = p.useRef(null), l = p.useRef(null), u = p.useRef(null), f = p.useCallback(() => {
    r(!1), n(null), a("");
  }, []), h = p.useCallback((m) => {
    m.preventDefault();
    const g = i.current;
    if (!g?.reportValidity()) return;
    const b = g.value.trim();
    if (!b) return;
    const x = t?.submit;
    f(), x?.(b);
  }, [f, t]), d = p.useCallback((m) => {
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
            onSubmit: h,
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
              /* @__PURE__ */ c.jsxs($n, { justify: "flex-end", gap: "sm", mt: "lg", children: [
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
function Jw() {
  const e = window.document.createElement("div");
  e.dataset.island = "name-prompt", window.document.body.append(e);
  const t = {};
  Ue("name-prompt", e, /* @__PURE__ */ c.jsx(Gw, { controller: t }));
  const n = t.open;
  if (!n) throw new Error("Mantine name prompt failed to mount");
  return {
    request(o, r, s, a) {
      n({ titleKey: o, labelKey: r, confirmKey: s, submit: a });
    }
  };
}
const Zw = {
  chart: "generated.kindChart",
  table: "generated.kindTable",
  qr: "generated.kindQr"
}, ip = {
  bar: "generated.typeBar",
  column: "generated.typeColumn",
  line: "generated.typeLine",
  area: "generated.typeArea",
  pie: "generated.typePie",
  donut: "generated.typeDonut",
  scatter: "generated.typeScatter"
};
function _l(e) {
  return e === "qr" ? "data" : "csv";
}
function Qw({ controller: e }) {
  ze();
  const [t, n] = p.useState(null), [o, r] = p.useState(!1), [s, a] = p.useState("chart"), [i, l] = p.useState("csv"), [u, f] = p.useState("bar"), [h, d] = p.useState(""), [m, g] = p.useState(null), [b, x] = p.useState(""), [w, k] = p.useState(""), [S, j] = p.useState(null), [R, N] = p.useState(!1), A = p.useCallback(() => {
    r(!1), n(null), j(null), N(!1);
  }, []);
  e.open = (_) => {
    n(_), a(_.kind), l(_.mode === "replace" ? "json" : _l(_.kind)), f("bar"), d(""), g(null), x(_.spec), k(""), j(null), N(!1), r(!0);
  };
  const v = async () => {
    if (i === "json") {
      let z;
      try {
        z = JSON.parse(b);
      } catch {
        throw new Error(y("generated.invalidJson"));
      }
      if (!z || typeof z != "object" || Array.isArray(z))
        throw new Error(y("generated.invalidJson"));
      return { spec: { ...z, kind: s } };
    }
    if (i === "data") {
      if (!w) throw new Error(y("generated.dataRequired"));
      return { spec: { kind: "qr", data: w } };
    }
    if (!m) throw new Error(y("generated.fileRequired"));
    const _ = await m.text();
    return s === "chart" ? { csv: { kind: "chart", chartType: u, text: _, ...h.trim() ? { title: h.trim() } : {} } } : { csv: { kind: "table", text: _ } };
  }, P = async (_) => {
    if (_.preventDefault(), !t || R) return;
    j(null);
    let z;
    try {
      z = await v();
    } catch (V) {
      j(V instanceof Error ? V.message : String(V));
      return;
    }
    N(!0);
    try {
      await t.submit(z), A();
    } catch (V) {
      N(!1), j(V instanceof Error ? V.message : String(V));
    }
  }, O = t?.mode === "replace", $ = s === "qr" ? [{ value: "data", label: y("generated.sourceData") }, { value: "json", label: y("generated.sourceJson") }] : [{ value: "csv", label: y("generated.sourceCsv") }, { value: "json", label: y("generated.sourceJson") }];
  return /* @__PURE__ */ c.jsx(
    ct,
    {
      id: "generated-dialog",
      "data-state": o ? "open" : "closed",
      opened: o,
      onClose: A,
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
      children: /* @__PURE__ */ c.jsx("form", { onSubmit: (_) => {
        P(_);
      }, children: /* @__PURE__ */ c.jsxs(me, { gap: "sm", children: [
        O ? null : /* @__PURE__ */ c.jsx(
          Un,
          {
            id: "generated-kind",
            fullWidth: !0,
            value: s,
            onChange: (_) => {
              const z = _;
              a(z), l(_l(z)), j(null);
            },
            data: ["chart", "table", "qr"].map((_) => ({ value: _, label: y(Zw[_]) }))
          }
        ),
        O ? null : /* @__PURE__ */ c.jsx(
          Un,
          {
            id: "generated-source",
            fullWidth: !0,
            size: "xs",
            value: i,
            onChange: (_) => {
              l(_), j(null);
            },
            data: $
          }
        ),
        i === "csv" ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
          /* @__PURE__ */ c.jsx(
            As,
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
              Hn,
              {
                id: "generated-chart-type",
                label: y("generated.chartType"),
                value: u,
                onChange: (_) => f(_.currentTarget.value),
                data: Gf.map((_) => ({ value: _, label: y(ip[_]) }))
              }
            ),
            /* @__PURE__ */ c.jsx(
              tt,
              {
                id: "generated-title",
                label: y("generated.chartTitle"),
                value: h,
                onChange: (_) => d(_.currentTarget.value),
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
            onChange: (_) => k(_.currentTarget.value),
            autoComplete: "off"
          }
        ) : null,
        i === "json" ? /* @__PURE__ */ c.jsx(
          Vn,
          {
            id: "generated-spec",
            label: y("generated.specJson"),
            description: y("generated.specJsonHint"),
            value: b,
            onChange: (_) => x(_.currentTarget.value),
            autosize: !0,
            minRows: 8,
            maxRows: 18,
            styles: { input: { fontFamily: "var(--mantine-font-family-monospace)", fontSize: "0.8rem" } }
          }
        ) : null,
        S ? /* @__PURE__ */ c.jsx(js, { id: "generated-error", color: "red", variant: "light", children: S }) : null,
        /* @__PURE__ */ c.jsxs($n, { justify: "flex-end", gap: "sm", mt: "sm", children: [
          /* @__PURE__ */ c.jsx(ae, { type: "button", variant: "default", onClick: A, children: y("common.cancel") }),
          /* @__PURE__ */ c.jsx(ae, { id: "generated-confirm", type: "submit", loading: R, children: y(O ? "generated.replaceConfirm" : "generated.insertConfirm") })
        ] })
      ] }) })
    }
  );
}
function ex() {
  const e = window.document.createElement("div");
  e.dataset.island = "generated-dialog", window.document.body.append(e);
  const t = {};
  Ue("generated-dialog", e, /* @__PURE__ */ c.jsx(Qw, { controller: t }));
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
function tx(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function nx({ controller: e }) {
  const { colorScheme: t, setColorScheme: n } = Uh(), [o, r] = p.useState(!1), [s, a] = p.useState("settings-agents");
  ze();
  const i = p.useRef(null), l = p.useRef(null), u = p.useRef(null);
  function f(m = "settings-agents", g) {
    a(m), g && (i.current && (i.current.checked = g.follow), l.current && (l.current.value = g.language)), r(!0);
  }
  function h() {
    r(!1);
  }
  p.useLayoutEffect(() => {
    e.current = { open: f, close: h, isOpen: () => o };
  }), p.useLayoutEffect(() => {
    const m = u.current;
    if (m)
      return Object.defineProperty(m, "open", {
        configurable: !0,
        get: () => o
      }), Object.defineProperty(m, "close", {
        configurable: !0,
        value: (g) => h()
      }), () => {
        delete m.open, delete m.close;
      };
  }, [o]), p.useEffect(() => () => {
    e.current = null;
  }, [e]);
  function d(m) {
    m.preventDefault(), m.nativeEvent.submitter?.value === "cancel" && h();
  }
  return /* @__PURE__ */ c.jsx(ct, { ref: u, id: "settings-dialog", "data-state": o ? "open" : "closed", opened: o, onClose: h, title: null, withCloseButton: !1, centered: !0, size: "xl", withinPortal: !1, keepMounted: !0, keepMountedMode: "display-none", children: /* @__PURE__ */ c.jsx("form", { id: "settings-form", onSubmit: d, children: /* @__PURE__ */ c.jsxs(me, { gap: "md", children: [
    /* @__PURE__ */ c.jsxs(Ne, { justify: "space-between", align: "flex-start", children: [
      /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsx(te, { size: "xs", c: "dimmed", children: y("settings.preferences") }),
        /* @__PURE__ */ c.jsx(te, { component: "h2", fw: 700, children: y("settings.openButton") })
      ] }),
      /* @__PURE__ */ c.jsx(ae, { id: "settings-close", type: "submit", value: "cancel", variant: "subtle", title: y("common.close"), "aria-label": y("common.close"), children: "×" })
    ] }),
    /* @__PURE__ */ c.jsxs(Ae, { value: s, onChange: (m) => a(m), variant: "separated", keepMounted: !0, keepMountedMode: "display-none", children: [
      /* @__PURE__ */ c.jsxs(Ae.Item, { id: "settings-agents", className: "settings-section", value: "settings-agents", children: [
        /* @__PURE__ */ c.jsx(Ae.Control, { children: /* @__PURE__ */ c.jsxs(Ne, { gap: "sm", children: [
          /* @__PURE__ */ c.jsx("i", { className: "ph ph-robot", "aria-hidden": "true" }),
          /* @__PURE__ */ c.jsxs(me, { gap: 0, children: [
            /* @__PURE__ */ c.jsx(te, { size: "xs", c: "dimmed", children: y("settings.collaboration") }),
            /* @__PURE__ */ c.jsx(te, { id: "settings-agents-heading", fw: 600, children: y("settings.aiAgents") })
          ] })
        ] }) }),
        /* @__PURE__ */ c.jsx(Ae.Panel, { children: /* @__PURE__ */ c.jsxs(me, { gap: "sm", children: [
          /* @__PURE__ */ c.jsx(ae, { id: "agents", type: "button", leftSection: /* @__PURE__ */ c.jsx("i", { className: "ph ph-plugs-connected", "aria-hidden": "true" }), children: y("agents.dialogTitle") }),
          /* @__PURE__ */ c.jsx(Gt, { id: "setting-follow", ref: i, defaultChecked: !0, label: y("agents.followChanges") }),
          /* @__PURE__ */ c.jsx(te, { size: "sm", c: "dimmed", children: y("agents.followHint") })
        ] }) })
      ] }),
      /* @__PURE__ */ c.jsxs(Ae.Item, { id: "settings-document", className: "settings-section", value: "settings-document", children: [
        /* @__PURE__ */ c.jsx(Ae.Control, { children: /* @__PURE__ */ c.jsxs(Ne, { gap: "sm", children: [
          /* @__PURE__ */ c.jsx("i", { className: "ph ph-file", "aria-hidden": "true" }),
          /* @__PURE__ */ c.jsxs(me, { gap: 0, children: [
            /* @__PURE__ */ c.jsx(te, { size: "xs", c: "dimmed", children: y("settings.project") }),
            /* @__PURE__ */ c.jsx(te, { id: "settings-document-heading", fw: 600, children: y("settings.projectActions") })
          ] })
        ] }) }),
        /* @__PURE__ */ c.jsx(Ae.Panel, { children: /* @__PURE__ */ c.jsxs(me, { gap: "sm", children: [
          /* @__PURE__ */ c.jsx(ae, { id: "rename-project", type: "button", variant: "default", disabled: !0, leftSection: /* @__PURE__ */ c.jsx("i", { className: "ph ph-pencil-simple", "aria-hidden": "true" }), children: y("projects.renameButton") }),
          /* @__PURE__ */ c.jsx(ae, { id: "duplicate-project", type: "button", variant: "default", disabled: !0, leftSection: /* @__PURE__ */ c.jsx("i", { className: "ph ph-copy", "aria-hidden": "true" }), children: y("projects.duplicateButton") }),
          /* @__PURE__ */ c.jsx(ae, { id: "reload", type: "button", variant: "default", disabled: !0, leftSection: /* @__PURE__ */ c.jsx("i", { className: "ph ph-arrows-clockwise", "aria-hidden": "true" }), children: y("projects.reloadButton") }),
          /* @__PURE__ */ c.jsx(ae, { id: "delete-project", type: "button", color: "red", variant: "light", disabled: !0, leftSection: /* @__PURE__ */ c.jsx("i", { className: "ph ph-trash", "aria-hidden": "true" }), children: y("projects.deleteButton") })
        ] }) })
      ] }),
      /* @__PURE__ */ c.jsxs(Ae.Item, { id: "settings-fonts", className: "settings-section", value: "settings-fonts", children: [
        /* @__PURE__ */ c.jsx(Ae.Control, { children: /* @__PURE__ */ c.jsxs(Ne, { gap: "sm", children: [
          /* @__PURE__ */ c.jsx("i", { className: "ph ph-text-aa", "aria-hidden": "true" }),
          /* @__PURE__ */ c.jsxs(me, { gap: 0, children: [
            /* @__PURE__ */ c.jsx(te, { size: "xs", c: "dimmed", children: y("settings.workspace") }),
            /* @__PURE__ */ c.jsx(te, { id: "settings-fonts-heading", fw: 600, children: y("toolbar.fontsButton") })
          ] })
        ] }) }),
        /* @__PURE__ */ c.jsx(Ae.Panel, { children: /* @__PURE__ */ c.jsxs(me, { gap: "sm", children: [
          /* @__PURE__ */ c.jsx(te, { className: "hint", size: "sm", c: "dimmed", children: y("fonts.settingsHint") }),
          /* @__PURE__ */ c.jsx(ae, { id: "settings-fonts-open", type: "button", variant: "default", leftSection: /* @__PURE__ */ c.jsx("i", { className: "ph ph-arrow-square-out", "aria-hidden": "true" }), children: y("fonts.openTools") })
        ] }) })
      ] }),
      /* @__PURE__ */ c.jsxs(Ae.Item, { id: "settings-application", className: "settings-section", value: "settings-application", children: [
        /* @__PURE__ */ c.jsx(Ae.Control, { children: /* @__PURE__ */ c.jsxs(Ne, { gap: "sm", children: [
          /* @__PURE__ */ c.jsx("i", { className: "ph ph-gear-six", "aria-hidden": "true" }),
          /* @__PURE__ */ c.jsxs(me, { gap: 0, children: [
            /* @__PURE__ */ c.jsx(te, { size: "xs", c: "dimmed", children: y("settings.application") }),
            /* @__PURE__ */ c.jsx(te, { id: "settings-application-heading", fw: 600, children: y("settings.updatesControl") })
          ] })
        ] }) }),
        /* @__PURE__ */ c.jsx(Ae.Panel, { children: /* @__PURE__ */ c.jsxs(me, { gap: "sm", children: [
          /* @__PURE__ */ c.jsx(Hn, { id: "setting-language", ref: l, label: /* @__PURE__ */ c.jsx("span", { "data-i18n": "settings.languageLabel", children: y("settings.languageLabel") }), defaultValue: "en", data: [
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
                Un,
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
          /* @__PURE__ */ c.jsx(Gt, { id: "setting-update-check", label: y("updates.dailyCheckSetting") }),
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
function ox() {
  const e = tx("settings-dialog-mount"), t = { current: null };
  return Ue("settings", e, /* @__PURE__ */ c.jsx(nx, { controller: t })), {
    open: (n, o) => t.current?.open(n, o),
    close: () => t.current?.close(),
    isOpen: () => t.current?.isOpen() ?? !1
  };
}
function rx(e, t) {
  const n = new Set(t), o = e.filter((a) => !n.has(a)), r = e.findIndex((a) => n.has(a)), s = r < 0 ? o.length : e.slice(0, r).filter((a) => !n.has(a)).length;
  return [...o.slice(0, s), ...t, ...o.slice(s)];
}
const os = 64;
class sx {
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
    if (this.entries.length >= os) throw new RangeError(`at most ${os} tabs`);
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
function ax(e) {
  const t = { projects: [], active: null };
  if (!e || typeof e != "object" || Array.isArray(e)) return t;
  const n = e.projects;
  if (!Array.isArray(n)) return t;
  const o = [];
  for (const s of n)
    if (!(typeof s != "string" || s.length === 0 || o.includes(s)) && (o.push(s), o.length === os))
      break;
  const r = e.active;
  return {
    projects: o,
    active: typeof r == "string" && o.includes(r) ? r : o[0] ?? null
  };
}
function ix(e, t) {
  const n = t.trim().toLocaleLowerCase();
  return e.filter((o) => !n || o.toLocaleLowerCase().includes(n));
}
function cx(e, t, n = os) {
  if (e.length === 0) return { kind: "empty" };
  const o = e.filter((r) => !t.includes(r));
  return t.length + o.length > n ? { kind: "tooMany", count: e.length, max: n } : { kind: "open", pages: [...e], toOpen: o, order: rx(t, e) };
}
const ya = {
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
function lx({ host: e, controller: t, boundary: n }) {
  const [o, r] = p.useState({
    projects: [],
    query: "",
    currentProject: null,
    unreadable: []
  }), [s, a] = p.useState(""), i = p.useRef(""), [l, u] = p.useState(y("projects.searchPlaceholder")), [f, h] = p.useState(!1), [d, m] = p.useState(-1), [g, b] = p.useState(t.pageSets), x = ze(), w = p.useRef(null), k = p.useRef(void 0), S = p.useRef(o);
  S.current = o, p.useEffect(() => (t.setProjects = (E) => {
    if (S.current = E, r(E), m(-1), !E.query) {
      const D = E.currentProject ? E.projects.find((I) => I.id === E.currentProject) : void 0;
      u(D?.name ?? D?.id ?? (E.projects.length ? y("projects.searchPlaceholder") : y("projects.none")));
    }
  }, t.setCurrentProject = (E) => {
    const D = S.current, I = { ...D, currentProject: E };
    S.current = I, r(I);
    const B = E ? D.projects.find((M) => M.id === E) : void 0;
    u(B?.name ?? B?.id ?? (D.projects.length ? y("projects.searchPlaceholder") : y("projects.none")));
  }, t.setPageSets = (E) => b(E), b(t.pageSets), t.focus = () => w.current?.focus(), () => {
    window.clearTimeout(k.current), t.setProjects = () => {
    }, t.setCurrentProject = () => {
    }, t.setPageSets = () => {
    }, t.focus = () => {
    };
  }), [t]), p.useEffect(() => {
    if (s) return;
    const E = o.currentProject ? o.projects.find((D) => D.id === o.currentProject) : void 0;
    u(E?.name ?? E?.id ?? (o.projects.length ? y("projects.searchPlaceholder") : y("projects.none")));
  }, [x]), p.useEffect(() => {
    const E = (D) => {
      (!(D.target instanceof Node) || !n.contains(D.target)) && (h(!1), m(-1));
    };
    return document.addEventListener("pointerdown", E), () => document.removeEventListener("pointerdown", E);
  }, [n]);
  function j(E) {
    h(E), E || m(-1);
  }
  function R(E) {
    const D = { ...S.current, currentProject: E.id };
    S.current = D, r(D), u(E.name ?? E.id), i.current = "", a(""), w.current && (w.current.value = ""), w.current?.blur(), j(!1), e.openProject(E.id);
  }
  function N(E) {
    i.current = E, a(E), window.clearTimeout(k.current), k.current = window.setTimeout(() => e.search(E.trim()), 150);
  }
  function A(E) {
    i.current = "", a(""), w.current && (w.current.value = ""), w.current?.blur(), j(!1), e.openPageSet(E);
  }
  const v = ix(g, s), P = o.projects.length + v.length, O = (E) => E < o.projects.length ? `project-option-${E}` : `page-set-option-${E - o.projects.length}`;
  function $(E) {
    if (f || j(!0), P === 0) return;
    const D = E > 0 ? 0 : P - 1, I = d < 0 ? D : Math.max(0, Math.min(P - 1, d + E));
    m(I), window.requestAnimationFrame(() => {
      document.getElementById(O(I))?.scrollIntoView({ block: "nearest" });
    });
  }
  const _ = s.trim().toLocaleLowerCase(), z = o.unreadable.filter((E) => !_ || E.id.toLocaleLowerCase().includes(_)), V = o.projects.length === 0 && v.length === 0 && z.length === 0 ? o.query ? y("projects.noMatching") : y("projects.none") : "", L = f && d >= 0 && d < P ? O(d) : void 0;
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
        "aria-activedescendant": L,
        role: "combobox",
        onChange: (E) => N(E.currentTarget.value),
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
          const I = d >= o.projects.length ? v[d - o.projects.length] : void 0;
          if (I) {
            E.preventDefault(), A(I);
            return;
          }
          const B = o.projects[d], M = D.trim().toLocaleLowerCase(), U = o.projects.find(
            (q) => q.id.toLocaleLowerCase() === M || (q.name ?? q.id).toLocaleLowerCase() === M
          ) ?? B;
          U && (E.preventDefault(), R(U));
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
              styles: ya,
              type: "button",
              variant: "subtle",
              title: E.name ?? E.id,
              "data-project-id": E.id,
              role: "option",
              "aria-selected": E.id === o.currentProject,
              onClick: () => R(E),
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
          z.map((E) => /* @__PURE__ */ c.jsxs(
            ae,
            {
              className: "project-option project-option-unreadable",
              styles: ya,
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
              styles: ya,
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
          V ? /* @__PURE__ */ c.jsx("p", { className: "project-options-empty", children: V }) : null
        ]
      }
    )
  ] });
}
function ux(e, t) {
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
    /* @__PURE__ */ c.jsx(lx, { host: e, controller: n, boundary: t })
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
function dx(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function zl(e) {
  return e.kind ?? "text";
}
function fx({ host: e, projectController: t }) {
  const [n, o] = p.useState([]), [r, s] = p.useState(() => /* @__PURE__ */ new Map()), [a, i] = p.useState([]), [l, u] = p.useState(""), [f, h] = p.useState([]), [d, m] = p.useState(!1), [g, b] = p.useState(!1);
  ze();
  const [x, w] = p.useState(null), k = p.useRef([]), S = p.useRef(d);
  S.current = d;
  const j = p.useRef(null), R = p.useRef(null);
  function N() {
    for (const L of k.current) URL.revokeObjectURL(L);
    k.current = [];
  }
  function A() {
    const L = {};
    for (const E of n) {
      const D = r.get(E.name);
      D && (L[E.name] = D);
    }
    return L;
  }
  function v(L, E) {
    s((D) => new Map(D).set(L, E));
  }
  async function P(L, E) {
    N(), h([]);
    const D = await Promise.all(E.variants.map(async (I) => {
      const B = await Wn(Zf(L, I.name));
      return k.current.push(B), { variant: I, url: B };
    }));
    h(D);
  }
  async function O(L, E) {
    await e.guard(L, async () => {
      const D = e.project();
      if (!D) return;
      const I = await lw(D, E);
      await P(D, I), e.say(Et("templates.renderedCount", I.variants.length, {
        what: L,
        version: ke(I.templateVersion)
      }));
    });
  }
  async function $(L = null) {
    const E = e.project();
    if (s(/* @__PURE__ */ new Map()), i([]), u(""), N(), h([]), !E) {
      o([]), S.current = !1, m(!1);
      return;
    }
    const D = await cw(E), I = D.isTemplate ? D.slots : [];
    o(I), S.current = I.length > 0, m(I.length > 0);
    const B = /* @__PURE__ */ new Map();
    for (const M of I)
      zl(M) === "color" && B.set(M.name, "#000000");
    if (L) {
      for (const [M, F] of L.values)
        I.some((U) => U.name === M) && B.set(M, F);
      i([...L.batch]), u(L.variantName);
    }
    s(B);
  }
  p.useLayoutEffect(() => {
    t.current = {
      projectChanged: $,
      draft: () => ({ values: new Map(r), batch: [...a], variantName: l }),
      setOpen: b,
      isVisible: () => S.current
    };
  }), p.useEffect(() => () => {
    t.current = null, N();
  }, [t]);
  async function _(L) {
    const E = L.currentTarget.files?.[0];
    L.currentTarget.value = "", E && await e.guard(y("templates.loadValues"), async () => {
      if (E.name.toLowerCase().endsWith(".csv")) {
        const B = e.project();
        if (!B) return;
        const M = await iw(B, await E.text());
        i(M), e.say(Et("templates.loadedVariants", M.length, { file: E.name }));
        return;
      }
      const D = JSON.parse(await E.text());
      if (!Array.isArray(D)) throw new Error(y("templates.expectedArray"));
      const I = [];
      for (const B of D) {
        const M = B;
        if (typeof M.name != "string") throw new Error(y("templates.missingName"));
        const F = {};
        for (const [U, q] of Object.entries(M.values ?? {})) F[U] = String(q);
        I.push({ name: M.name, values: F });
      }
      i(I), e.say(Et("templates.loadedVariants", I.length, { file: E.name }));
    });
  }
  async function z(L) {
    const E = L.currentTarget.files?.[0];
    L.currentTarget.value = "";
    const D = x;
    w(null), !(!E || !D) && await e.guard(y("templates.importImage"), async () => {
      const I = e.project();
      if (!I) return;
      const B = await oc(I, E);
      v(D, B.asset.id), await e.refresh(), s((M) => new Map(M)), e.say(y("templates.importedImage", { file: E.name, slot: D }));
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
        /* @__PURE__ */ c.jsx(me, { id: "slot-form", gap: "sm", children: n.map((L) => {
          const E = zl(L), D = r.get(L.name) ?? (E === "color" ? "#000000" : "");
          return /* @__PURE__ */ c.jsxs(me, { gap: 4, "data-slot": L.name, children: [
            E === "image" ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
              /* @__PURE__ */ c.jsx(ho, { label: `${L.name}${L.required ? " *" : ""}`, title: L.description ?? void 0, "data-slot": L.name, value: r.get(L.name) ?? "", onChange: (I) => v(L.name, I ?? ""), data: [{ value: "", label: y(V.length ? "templates.leaveAsIs" : "templates.noImages") }, ...V.map((I) => ({ value: I.id, label: I.path }))] }),
              /* @__PURE__ */ c.jsx(ae, { type: "button", size: "xs", variant: "default", onClick: () => {
                w(L.name), j.current?.click();
              }, children: y("templates.importButton") })
            ] }) : E === "color" ? /* @__PURE__ */ c.jsx(tt, { type: "color", label: `${L.name}${L.required ? " *" : ""}`, title: L.description ?? void 0, "data-slot": L.name, value: D, onChange: (I) => v(L.name, I.currentTarget.value) }) : /* @__PURE__ */ c.jsx(tt, { label: `${L.name}${L.required ? " *" : ""}`, title: L.description ?? void 0, "data-slot": L.name, value: D, onChange: (I) => v(L.name, I.currentTarget.value) }),
            L.description && /* @__PURE__ */ c.jsx(te, { size: "xs", c: "dimmed", children: L.description })
          ] }, L.name);
        }) }),
        /* @__PURE__ */ c.jsx("input", { ref: j, id: "slot-image-file", type: "file", accept: "image/*,.svg", hidden: !0, onChange: (L) => {
          z(L);
        } }),
        /* @__PURE__ */ c.jsxs(Ne, { align: "end", wrap: "wrap", children: [
          /* @__PURE__ */ c.jsx(ae, { id: "preview-variant", type: "button", onClick: () => {
            O(y("templates.preview"), [{ name: "preview", values: A() }]);
          }, children: y("templates.preview") }),
          /* @__PURE__ */ c.jsx(tt, { id: "variant-name", label: y("templates.variantName"), value: l, onChange: (L) => u(L.currentTarget.value) }),
          /* @__PURE__ */ c.jsx(ae, { id: "add-variant", type: "button", variant: "default", onClick: () => {
            const L = l.trim();
            if (!L) {
              e.say(y("templates.variantNameRequired"), "error");
              return;
            }
            i((E) => [...E, { name: L, values: A() }]), u(""), e.say(y("templates.addedToBatch", { name: L }));
          }, children: y("templates.addToBatch") })
        ] })
      ] }),
      /* @__PURE__ */ c.jsxs(me, { gap: "sm", children: [
        /* @__PURE__ */ c.jsx(te, { component: "h3", fw: 600, children: y("templates.batch") }),
        /* @__PURE__ */ c.jsx(me, { component: "ol", id: "variant-rows", gap: "xs", m: 0, p: 0, children: a.map((L, E) => /* @__PURE__ */ c.jsx(On, { component: "li", withBorder: !0, p: "xs", children: /* @__PURE__ */ c.jsxs(Ne, { justify: "space-between", align: "flex-start", wrap: "nowrap", children: [
          /* @__PURE__ */ c.jsxs(me, { gap: 2, style: { minWidth: 0 }, children: [
            /* @__PURE__ */ c.jsx(te, { fw: 600, children: L.name }),
            /* @__PURE__ */ c.jsx(te, { size: "xs", c: "dimmed", children: Object.entries(L.values).map(([D, I]) => `${D}=${I}`).join("  ") })
          ] }),
          /* @__PURE__ */ c.jsx(ae, { type: "button", size: "xs", variant: "subtle", onClick: () => i((D) => D.filter((I, B) => B !== E)), children: y("templates.removeButton") })
        ] }) }, `${E}-${L.name}`)) }),
        /* @__PURE__ */ c.jsx("input", { ref: R, id: "values-file", type: "file", accept: "application/json,.json,text/csv,.csv", hidden: !0, onChange: (L) => {
          _(L);
        } }),
        /* @__PURE__ */ c.jsxs(Ne, { wrap: "wrap", children: [
          /* @__PURE__ */ c.jsx(ae, { id: "load-values", type: "button", variant: "default", onClick: () => R.current?.click(), children: y("templates.loadJson") }),
          /* @__PURE__ */ c.jsx(ae, { id: "render-batch", type: "button", disabled: !a.length, onClick: () => {
            O(y("templates.renderBatch"), a);
          }, children: a.length ? Et("templates.renderVariants", a.length) : y("templates.renderBatch") }),
          /* @__PURE__ */ c.jsx(ae, { id: "clear-batch", type: "button", variant: "default", disabled: !a.length, onClick: () => i([]), children: y("templates.clear") })
        ] })
      ] }),
      /* @__PURE__ */ c.jsxs(me, { gap: "sm", children: [
        /* @__PURE__ */ c.jsx(te, { component: "h3", fw: 600, children: y("templates.renderedVariants") }),
        /* @__PURE__ */ c.jsx("div", { id: "gallery", style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(12rem, 1fr))", gap: "var(--mantine-spacing-sm)" }, children: f.map(({ variant: L, url: E }) => /* @__PURE__ */ c.jsxs(On, { component: "figure", withBorder: !0, p: "sm", m: 0, children: [
          /* @__PURE__ */ c.jsx("img", { src: E, alt: y("templates.variantAlt", { name: L.name }), style: { display: "block", width: "100%", height: "auto" } }),
          /* @__PURE__ */ c.jsxs(me, { component: "figcaption", gap: 4, mt: "sm", children: [
            /* @__PURE__ */ c.jsx(te, { component: "strong", children: L.name }),
            /* @__PURE__ */ c.jsx(te, { size: "xs", children: y("templates.bytesSize", { width: ke(L.width), height: ke(L.height), bytes: ke(L.bytes) }) }),
            /* @__PURE__ */ c.jsx(te, { component: "code", size: "xs", title: L.hash, children: L.hash.replace(/^sha256:/, "").slice(0, 12) }),
            /* @__PURE__ */ c.jsx(ae, { component: "a", href: E, download: `${L.name}.png`, variant: "default", size: "xs", children: y("templates.downloadButton") })
          ] })
        ] }, `${L.name}-${L.hash}`)) })
      ] })
    ] })
  ] });
}
function px(e) {
  const t = dx("templates-mantine-mount"), n = { current: null };
  return Ue("templates", t, /* @__PURE__ */ c.jsx(fx, { host: e, projectController: n })), {
    projectChanged: async (o) => {
      await n.current?.projectChanged(o);
    },
    draft: () => n.current?.draft() ?? { values: /* @__PURE__ */ new Map(), batch: [], variantName: "" },
    setOpen: (o) => n.current?.setOpen(o),
    isVisible: () => n.current?.isVisible() ?? !1
  };
}
function Fl(e, t) {
  return !!(e?.group && t?.group && e.group.set === t.group.set);
}
const ba = "application/x-assemblash-tab";
function hx({ host: e, bind: t }) {
  ze();
  const [n, o] = p.useState([]), [r, s] = p.useState(null), a = p.useRef(null), i = p.useRef(null);
  if (p.useEffect(() => {
    t(o);
  }, [t]), p.useEffect(() => {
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
  }, h = (d, m) => {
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
        const g = d.group, b = !!g && !Fl(n[m - 1], d), x = !!g && !Fl(d, n[m + 1]), w = g ? y("tabs.page", { page: g.page, count: g.count, set: g.set }) : "", k = [d.name, w, d.changed ? y("tabs.changed") : ""].filter(Boolean).join(" — ");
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
            onDragStart: (S) => {
              S.dataTransfer.setData(ba, d.id), S.dataTransfer.effectAllowed = "move";
            },
            onDragOver: (S) => {
              S.dataTransfer.types.includes(ba) && (S.preventDefault(), S.dataTransfer.dropEffect = "move", s(h(S, m)));
            },
            onDrop: (S) => {
              const j = S.dataTransfer.getData(ba);
              if (s(null), !j) return;
              S.preventDefault();
              const R = n.findIndex((A) => A.id === j);
              let N = h(S, m);
              R >= 0 && R < N && (N -= 1), e.move(j, N);
            },
            onDragEnd: () => s(null),
            children: [
              b && g ? /* @__PURE__ */ c.jsxs("span", { className: "project-tab-group-label", "data-group-label": g.set, title: y("tabs.groupLabel", { set: g.set }), children: [
                /* @__PURE__ */ c.jsx("i", { className: "ph ph-files", "aria-hidden": "true" }),
                g.set
              ] }) : null,
              /* @__PURE__ */ c.jsxs(
                zn,
                {
                  className: "project-tab-button",
                  role: "tab",
                  id: `project-tab-${d.id}`,
                  "data-tab-id": d.id,
                  "aria-selected": d.active,
                  tabIndex: d.active ? 0 : -1,
                  title: k,
                  onClick: () => e.activate(d.id),
                  onAuxClick: (S) => f(S, d.id),
                  onMouseDown: (S) => {
                    S.button === 1 && S.preventDefault();
                  },
                  onKeyDown: (S) => u(S, m, d),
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
                fs,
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
function mx(e, t) {
  let n = [], o = null;
  const r = (s) => {
    o = s, s(n);
  };
  return Ue("project-tabs", t, /* @__PURE__ */ c.jsx(hx, { host: e, bind: r })), {
    setTabs(s) {
      n = s, o?.(s);
    }
  };
}
const Ho = (e) => /* @__PURE__ */ c.jsx("i", { className: `ph ${e}`, "aria-hidden": "true" });
function rs(e) {
  return e.name ?? (e.type === "text" ? e.text : e.type) ?? e.type;
}
function gx(e) {
  return e.type === "shape" ? { rect: "ph-square", ellipse: "ph-circle", line: "ph-line-segment", path: "ph-bezier-curve" }[Jf(e) ?? ""] ?? "ph-shapes" : { text: "ph-text-t", image: "ph-image", svg: "ph-pen-nib", group: "ph-stack" }[e.type] ?? "ph-square";
}
function vx({ layer: e, finish: t }) {
  const n = p.useRef(null), o = p.useRef(!1);
  p.useEffect(() => {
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
      defaultValue: rs(e),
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
function yx({ layer: e, depth: t, parent: n, inheritedGuard: o, snapshot: r, commands: s, elementProps: a, renaming: i, startRename: l, finishRename: u, expanded: f, hasChildren: h, toggleExpanded: d }) {
  const [m, g] = p.useState(!1), [b, x] = p.useState(!1), w = p.useRef(null);
  p.useEffect(() => () => {
    w.current && clearTimeout(w.current.timer);
  }, []);
  const k = r.selectedIds.includes(e.id), S = !o && or(e), j = o || !!ts(e), R = !o && !e.protected && !e.readOnly, N = (v, P) => {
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
      draggable: S,
      onClick: (v) => {
        if (w.current?.fired) {
          w.current = null;
          return;
        }
        a.onClick(v), s.select(e.id, v.shiftKey || v.ctrlKey || v.metaKey);
      },
      onContextMenu: (v) => {
        v.preventDefault(), N(v.clientX, v.clientY);
      },
      onPointerDown: (v) => {
        if (v.pointerType !== "touch" || !s.contextMenu) return;
        A();
        const P = v.clientX, O = v.clientY;
        w.current = { x: P, y: O, fired: !1, timer: setTimeout(() => {
          w.current && (w.current.fired = !0), N(P, O);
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
        const O = Ve($e(r.document)), $ = n ? O.find((V) => V.layer.id === n)?.layer : null, _ = $?.type === "group" ? $.children ?? [] : $e(r.document), z = Math.max(0, _.findIndex((V) => V.id === e.id) + 1);
        s.reorder(P, e.id, e.type === "group" ? { at: "in", parent: e.id } : n ? { at: "in", parent: n, index: z } : { at: "root", index: z });
      },
      children: /* @__PURE__ */ c.jsxs(Ne, { gap: "xs", wrap: "nowrap", children: [
        h ? /* @__PURE__ */ c.jsx(
          qo,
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
            children: Ho(f ? "ph-caret-down" : "ph-caret-right")
          }
        ) : null,
        /* @__PURE__ */ c.jsx(
          qo,
          {
            className: "layer-control",
            size: "sm",
            variant: "subtle",
            disabled: !S,
            title: y(e.visible === !1 ? "layers.show" : "layers.hide"),
            "aria-label": y(e.visible === !1 ? "layers.show" : "layers.hide"),
            onClick: (v) => {
              v.stopPropagation(), s.toggleVisibility(e.id);
            },
            children: Ho(e.visible === !1 ? "ph-eye-slash" : "ph-eye")
          }
        ),
        /* @__PURE__ */ c.jsx(ee, { className: "layer-icon", children: Ho(gx(e)) }),
        /* @__PURE__ */ c.jsx(ee, { style: { flex: 1, minWidth: 0 }, children: i ? /* @__PURE__ */ c.jsx(vx, { layer: e, finish: (v) => {
          u(), v !== null && v !== (e.name ?? "") && s.rename(e.id, v);
        } }) : /* @__PURE__ */ c.jsx(
          te,
          {
            component: "span",
            className: "name",
            size: "sm",
            truncate: !0,
            title: ts(e) ?? y("layers.renameHint"),
            onDoubleClick: (v) => {
              v.stopPropagation(), S && l();
            },
            children: rs(e)
          }
        ) }),
        /* @__PURE__ */ c.jsx(
          qo,
          {
            className: "layer-control",
            size: "sm",
            variant: "subtle",
            disabled: !R,
            title: y(e.locked ? "layers.unlock" : "layers.lock"),
            "aria-label": y(e.locked ? "layers.unlock" : "layers.lock"),
            onClick: (v) => {
              v.stopPropagation(), s.toggleLocked(e.id);
            },
            children: Ho(e.locked ? "ph-lock" : "ph-lock-open")
          }
        )
      ] })
    }
  );
}
function bx({ snapshot: e, commands: t }) {
  ze();
  const [n, o] = p.useState(null), [r, s] = p.useState({}), a = e.document ? $e(e.document) : [], i = p.useMemo(() => {
    const h = e.query.trim().toLowerCase(), d = (g) => rs(g).toLowerCase().includes(h) || g.type === "group" && (g.children ?? []).some(d), m = (g, b, x) => [...g].reverse().filter((w) => !h || d(w)).map((w) => ({
      value: w.id,
      label: rs(w),
      layer: w,
      parent: b,
      guarded: x,
      ...w.type === "group" ? { children: m(w.children ?? [], w.id, x || !or(w)) } : {}
    }));
    return m(e.document ? $e(e.document) : [], null, !1);
  }, [e.document, e.query]), l = p.useMemo(() => {
    const h = /* @__PURE__ */ new Map(), d = (m) => {
      for (const g of m)
        h.set(g.value, g), g.children && d(g.children);
    };
    return d(i), h;
  }, [i]), u = p.useMemo(() => Object.fromEntries([...l.keys()].map((h) => [h, r[h] ?? !0])), [l, r]), f = Hf({
    multiple: !0,
    selectedState: [...e.selectedIds],
    expandedState: u,
    onExpandedStateChange: s,
    onSelectedStateChange(h) {
      if (h.length) {
        t.select(h[0], !1);
        for (const d of h.slice(1)) t.select(d, !0);
      }
    }
  });
  return i.length ? /* @__PURE__ */ c.jsx(
    Hs,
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
      onKeyDown: (h) => {
        const d = h.target;
        if (d.getAttribute("role") !== "treeitem" && !d.classList.contains("layer")) return;
        const m = l.get(d.dataset.value ?? "");
        if (m && (h.key === "F2" && (h.preventDefault(), h.stopPropagation(), !m.guarded && or(m.layer) && o(m.value)), (h.key === "Enter" || h.key === " ") && (h.preventDefault(), h.stopPropagation(), t.select(m.value, h.shiftKey || h.ctrlKey || h.metaKey)), h.key === "F10" && h.shiftKey)) {
          h.preventDefault(), h.stopPropagation(), e.selectedIds.includes(m.value) || t.select(m.value, !1);
          const g = (d.classList.contains("layer") ? d : d.querySelector(".layer")).getBoundingClientRect();
          t.contextMenu?.(m.value, g.left + 24, g.top + 24);
        }
      },
      renderNode: ({ node: h, level: d, elementProps: m, expanded: g, hasChildren: b }) => {
        const { layer: x, parent: w, guarded: k } = h;
        return /* @__PURE__ */ c.jsx(
          yx,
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
    /* @__PURE__ */ c.jsx(ee, { children: Ho(a.length ? "ph-magnifying-glass" : "ph-stack-simple") }),
    /* @__PURE__ */ c.jsx(te, { fw: 600, children: y(a.length ? "layers.noMatching" : "layers.none") }),
    /* @__PURE__ */ c.jsx(te, { size: "sm", c: "dimmed", children: y(a.length ? "layers.trySearch" : "layers.emptyHint") })
  ] }) }) });
}
function wx({ snapshot: e }) {
  return ze(), /* @__PURE__ */ c.jsx(ee, { component: "ol", id: "history", m: 0, p: "sm", children: [...e.history?.entries ?? []].reverse().map((t) => /* @__PURE__ */ c.jsx(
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
function xx({ snapshot: e, commands: t }) {
  ze();
  const [n, o] = p.useState(e.dock ?? "properties");
  p.useEffect(() => {
    e.dock && o(e.dock);
  }, [e.dock]);
  const r = e.document ? Ve($e(e.document)) : [], s = r.filter((l) => e.selectedIds.includes(l.layer.id)), a = s.length > 0 && s.every((l) => {
    if (!or(l.layer)) return !1;
    let u = l.parent;
    for (; u; ) {
      const f = r.find((h) => h.layer.id === u);
      if (!f || !or(f.layer)) return !1;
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
              disabled: Bl(e.document),
              placeholder: y(Bl(e.document) ? "layers.noSearch" : "layers.searchPlaceholder"),
              "aria-label": y("layers.searchPlaceholder"),
              onChange: (l) => t.setQuery(l.currentTarget.value)
            }
          ),
          /* @__PURE__ */ c.jsx(bx, { snapshot: e, commands: t }),
          /* @__PURE__ */ c.jsxs(Ne, { gap: "xs", children: [
            /* @__PURE__ */ c.jsx(ae, { id: "group-layers", variant: "default", size: "xs", disabled: !a || s.length < 2, onClick: t.groupSelection, children: y("layers.groupButton") }),
            /* @__PURE__ */ c.jsx(ae, { id: "delete-layer", variant: "light", color: "red", size: "xs", disabled: !a, onClick: t.deleteSelection, children: y("layers.deleteButton") })
          ] })
        ] }) }),
        /* @__PURE__ */ c.jsx(ht.Panel, { value: "history", id: "history-view", className: "dock-view", children: /* @__PURE__ */ c.jsx(wx, { snapshot: e }) })
      ]
    }
  );
}
function Bl(e) {
  return !e || $e(e).length === 0;
}
function Sx(e, t, n) {
  let o = (a) => {
  };
  function r() {
    const [a, i] = p.useState(t);
    return p.useEffect(() => (o = (l) => i({ ...l }), () => {
      o = () => {
      };
    }), []), /* @__PURE__ */ c.jsx(xx, { snapshot: a, commands: n });
  }
  const s = Ue("structure", e, /* @__PURE__ */ c.jsx(r, {}));
  return { setSnapshot: (a) => o(a), destroy: s };
}
function Cx(e) {
  return typeof e == "string" ? e : JSON.stringify(e, null, 2);
}
function ss(e) {
  return Array.isArray(e) ? `[${e.map(ss).join(",")}]` : e && typeof e == "object" ? `{${Object.keys(e).sort().map(
    (t) => `${JSON.stringify(t)}:${ss(e[t])}`
  ).join(",")}}` : JSON.stringify(e);
}
function Vl(e, t) {
  if (typeof e == "string" && typeof t == "string") {
    const n = (o) => {
      const r = /^#([\da-f]{6})([\da-f]{2})?$/i.exec(o);
      return r ? `${r[1].toLowerCase()}${(r[2] ?? "ff").toLowerCase()}` : o;
    };
    return n(e) === n(t);
  }
  return ss(e) === ss(t);
}
function cp({ id: e, label: t, value: n, className: o, compact: r = !1, disabled: s = !1, onCommit: a, clear: i }) {
  ze();
  const l = typeof n == "string" ? n : "#000000", [u, f] = p.useState(typeof n == "string" ? "solid" : "json"), [h, d] = p.useState(l), [m, g] = p.useState(Cx(n)), [b, x] = p.useState(""), [w, k] = p.useState(!1), S = p.useRef(n);
  function j(v) {
    let P = v.trim();
    /^#[\da-f]{6}(?:[\da-f]{2})?$/i.test(P) && (typeof S.current == "string" && /^#[\da-f]{6}$/i.test(S.current) && /^#([\da-f]{6})ff$/i.test(P) && (P = P.slice(0, 7)), x(""), !Vl(S.current, P) && (S.current = P, a(P)));
  }
  function R() {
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
    Vl(S.current, P) || (S.current = P, a(P));
  }
  const N = /* @__PURE__ */ c.jsxs(me, { gap: "xs", className: "paint-input", "data-paint-editor": e, children: [
    /* @__PURE__ */ c.jsx(
      Un,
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
        vr,
        {
          id: `${e}-solid`,
          classNames: o ? { input: o } : void 0,
          label: t,
          value: h,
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
        Vn,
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
          /* @__PURE__ */ c.jsx(ae, { id: `${e}-apply-json`, type: "button", size: "xs", variant: "light", disabled: s, onClick: R, children: y("paint.applyJson") }),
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
  if (!r) return N;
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
          qo,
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
        /* @__PURE__ */ c.jsx(qe.Dropdown, { className: "paint-popover", "data-paint-popover": e, children: N })
      ]
    }
  );
}
let jx = 0;
function kx(e, t) {
  return Ue(`paint-${++jx}`, e, /* @__PURE__ */ c.jsx(cp, { ...t }));
}
let lp = 0;
function sc(e) {
  return JSON.stringify([e.project, e.document, e.layer]);
}
function up(e) {
  const t = e.runs.every(Wa) && e.runs.map((n) => n.text).join("") === e.text;
  return { capture: structuredClone(e), rows: e.runs.map((n) => ({ key: ++lp, raw: structuredClone(n), legacy: !t || !Wa(n) })), error: "", pending: !1 };
}
function Hl(e = "") {
  return { key: ++lp, raw: { text: e } };
}
function Hr(e) {
  return !e.legacy && !!e.raw && typeof e.raw == "object" && !Array.isArray(e.raw) && typeof e.raw.text == "string";
}
function Wa(e) {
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
  return !(n != null && !Ex(n));
}
function Ex(e) {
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
function Rx(e, t, n) {
  const o = structuredClone(e);
  return n === void 0 ? delete o[t] : o[t] = structuredClone(n), o;
}
function lo(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function wa(e, t) {
  return Object.fromEntries(Object.entries(structuredClone(e)).filter(([n]) => !t.includes(n)));
}
function Ul(e) {
  const t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Set();
  for (const o of e) {
    if (!lo(o) || typeof o.offset != "number" || !Number.isFinite(o.offset)) continue;
    const r = o.offset;
    t.has(r) && n.add(r), t.set(r, o);
  }
  for (const o of n) t.delete(o);
  return t;
}
function Nx(e, t) {
  if (!lo(e) || !lo(t) || e.kind !== t.kind || !["linear", "radial"].includes(String(t.kind))) return structuredClone(t);
  const n = t.kind === "radial", o = {
    ...wa(e, n ? ["kind", "center", "radius", "stops"] : ["kind", "angle", "stops"]),
    ...structuredClone(t)
  };
  if (Array.isArray(e.stops) && Array.isArray(t.stops)) {
    const r = Ul(e.stops), s = Ul(t.stops);
    o.stops = t.stops.map((a) => {
      if (!lo(a) || typeof a.offset != "number" || !s.has(a.offset)) return structuredClone(a);
      const i = r.get(a.offset);
      return { ...i ? wa(i, ["offset", "color", "alpha"]) : {}, ...structuredClone(a) };
    });
  }
  if (n && lo(e.center)) {
    const r = wa(e.center, ["x", "y"]);
    lo(t.center) ? o.center = { ...r, ...structuredClone(t.center) } : !Object.hasOwn(t, "center") && Object.keys(r).length && (o.center = { ...r, x: 0.5, y: 0.5 });
  }
  return o;
}
function qa(e) {
  return JSON.stringify(e.rows.map((t) => t.raw)) !== JSON.stringify(e.capture.runs);
}
function Tx(e) {
  if (!qa(e)) return null;
  const t = e.rows.map((o) => structuredClone(o.raw)), n = { op: "update", id: e.capture.layer, runs: t };
  if (t.length && e.rows.every(Hr) && t.every(Wa)) {
    const o = t.map((r) => r.text).join("");
    o !== e.capture.text && Object.assign(n, { text: o });
  }
  return n;
}
function Px(e) {
  ze();
  const [, t] = p.useState(0), n = p.useRef(null), o = sc(e.capture), r = e.drafts.get(o), s = e.disabled || !!r?.pending || !!r?.reconcile, a = () => t((g) => g + 1), i = (g) => requestAnimationFrame(() => {
    (n.current ?? [...document.querySelectorAll("[data-runs-editor]")].find((x) => x.dataset.runsIdentity === o))?.querySelector(g)?.focus();
  }), l = (g) => {
    e.drafts.set(o, g), a();
  }, u = () => {
    l(up(e.capture)), i("#runs-add");
  }, f = (g, b, x) => {
    if (!r || s) return;
    const w = r.rows[g];
    Hr(w) && (w.raw = Rx(w.raw, b, x), r.error = "", l(r));
  };
  async function h() {
    if (!r || s || !qa(r)) return;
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
    const S = g[x], j = S != null, R = `run-${r.rows[b].key}-${x}`, N = `${y("runs.row", { number: b + 1 })}: ${y(w)}`;
    return /* @__PURE__ */ c.jsxs(me, { gap: 4, style: { minWidth: 0 }, children: [
      /* @__PURE__ */ c.jsx(
        ho,
        {
          "aria-label": `${N}: ${y("runs.mode")}`,
          label: y(w),
          size: "xs",
          value: j ? "value" : "inherit",
          data: [{ value: "inherit", label: y("runs.inherit") }, { value: "value", label: y("runs.override") }],
          disabled: s,
          onChange: (A) => f(b, x, A === "inherit" ? void 0 : k)
        }
      ),
      x === "fontFamily" ? /* @__PURE__ */ c.jsx(_w, { host: e.fonts, label: N, value: String(j ? S : k), disabled: s || !j, onCommit: (A) => f(b, x, A) }) : x === "fontStyle" ? /* @__PURE__ */ c.jsx(
        ho,
        {
          id: R,
          "aria-label": N,
          size: "xs",
          value: String(j ? S : k),
          disabled: s || !j,
          data: [{ value: "normal", label: y("runs.normal") }, { value: "italic", label: y("runs.italic") }],
          onChange: (A) => f(b, x, A)
        }
      ) : /* @__PURE__ */ c.jsx(
        tt,
        {
          id: R,
          "aria-label": N,
          size: "xs",
          type: "number",
          value: String(j ? S : k),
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
        Hr(g) ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
          /* @__PURE__ */ c.jsx(
            Vn,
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
          /* @__PURE__ */ c.jsxs(ds, { cols: 2, spacing: "xs", children: [
            m(g.raw, b, "fontFamily", "editor.fontFamily", e.layer.fontFamily),
            m(g.raw, b, "fontSize", "properties.fontSize", e.layer.fontSize),
            m(g.raw, b, "fontWeight", "properties.weight", e.layer.fontWeight ?? 400),
            m(g.raw, b, "fontStyle", "properties.style", e.layer.fontStyle ?? "normal"),
            m(g.raw, b, "letterSpacing", "properties.letterSpacing", e.layer.letterSpacing ?? 0)
          ] }),
          /* @__PURE__ */ c.jsx(
            ho,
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
            cp,
            {
              id: `run-${g.key}-paint`,
              label: `${y("properties.colour")}: ${b + 1}`,
              value: g.raw.color,
              disabled: s,
              onCommit: (x) => f(b, "color", Nx(r.rows[b].raw.color, x))
            },
            `${g.key}-${typeof g.raw.color}`
          )
        ] }) : /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
          /* @__PURE__ */ c.jsx(te, { size: "xs", c: "orange", children: y("runs.unsupported") }),
          /* @__PURE__ */ c.jsx(Vn, { "aria-label": `${y("runs.raw")}: ${b + 1}`, value: JSON.stringify(g.raw, null, 2), readOnly: !0, autosize: !0, maxRows: 6 })
        ] })
      ] }) }) }, g.key)) }) }),
      /* @__PURE__ */ c.jsxs(Ne, { gap: "xs", children: [
        /* @__PURE__ */ c.jsx(ae, { id: "runs-add", size: "xs", variant: "light", disabled: s, onClick: () => {
          const g = Hl(r.rows.length === 0 && r.capture.runs.length === 0 ? r.capture.text : "");
          r.rows.push(g), l(r), i(`[data-run-row="${g.key}"] textarea`);
        }, children: y("runs.add") }),
        /* @__PURE__ */ c.jsx(ae, { id: "runs-clear", size: "xs", variant: "light", disabled: s || !r.rows.length, onClick: () => {
          r.rows = [], l(r), i("#runs-add");
        }, children: y("runs.clear") }),
        r.rows.some((g) => !Hr(g)) && /* @__PURE__ */ c.jsx(ae, { id: "runs-replace", size: "xs", variant: "light", disabled: s, onClick: () => {
          const g = Hl(r.capture.text);
          r.rows = [g], l(r), i(`[data-run-row="${g.key}"] textarea`);
        }, children: y("runs.replace") })
      ] }),
      r.error && /* @__PURE__ */ c.jsx(te, { id: "runs-error", role: "alert", tabIndex: -1, size: "xs", c: "red", children: r.error }),
      (r.error || r.capture.version !== e.capture.version) && /* @__PURE__ */ c.jsx(ae, { id: "runs-reload", size: "xs", variant: "light", disabled: r.pending, onClick: () => {
        d();
      }, children: y("runs.reload") }),
      /* @__PURE__ */ c.jsxs(Ne, { gap: "xs", children: [
        /* @__PURE__ */ c.jsx(ae, { id: "runs-apply", size: "xs", disabled: s || !qa(r), loading: r.pending, onClick: () => {
          h();
        }, children: y("runs.apply") }),
        /* @__PURE__ */ c.jsx(ae, { id: "runs-cancel", size: "xs", variant: "default", disabled: r.pending, onClick: () => {
          e.drafts.delete(o), a(), i("#runs-edit");
        }, children: y("runs.cancel") })
      ] })
    ] }) : /* @__PURE__ */ c.jsx(ae, { id: "runs-edit", size: "xs", variant: "light", disabled: e.disabled, onClick: u, children: y("runs.edit") })
  ] }) });
}
let Ax = 0;
function Ix(e, t) {
  return Ue(`text-runs-${++Ax}`, e, /* @__PURE__ */ c.jsx(Px, { ...t }));
}
function Mx({ assets: e, value: t, disabled: n = !1, onChange: o, onUpload: r }) {
  ze();
  const [s, a] = p.useState(null), [i, l] = p.useState(t);
  p.useEffect(() => l(t), [t]);
  const u = e.filter((h) => h.mediaType.startsWith("image/")), f = [
    { value: "", label: y("canvas.backgroundImageNone") },
    ...u.map((h) => ({
      value: h.id,
      label: `${h.path.split("/").at(-1) ?? h.path} (${h.mediaType})`
    }))
  ];
  return /* @__PURE__ */ c.jsxs(me, { gap: "xs", className: "canvas-image-input", children: [
    /* @__PURE__ */ c.jsx(
      Hn,
      {
        id: "canvas-background-image",
        label: y("canvas.backgroundImage"),
        value: i?.asset ?? "",
        data: f,
        disabled: n,
        onChange: (h) => {
          const d = h.currentTarget.value, m = d ? { asset: d, fit: i?.fit ?? "fill" } : null;
          l(m), o(m);
        }
      }
    ),
    /* @__PURE__ */ c.jsx(
      Hn,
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
        onChange: (h) => {
          if (!i) return;
          const d = { ...i, fit: h.currentTarget.value };
          l(d), o(d);
        }
      }
    ),
    /* @__PURE__ */ c.jsxs(Ne, { align: "end", gap: "xs", children: [
      /* @__PURE__ */ c.jsx(
        As,
        {
          id: "canvas-background-upload",
          label: y("canvas.backgroundImageUpload"),
          accept: "image/png,image/jpeg,image/webp,image/gif,image/svg+xml,.svg",
          fileInputProps: { id: "canvas-background-upload-input" },
          value: s,
          onChange: (h) => {
            a(h), h && r(h);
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
let Dx = 0;
function Ox(e, t) {
  return Ue(
    `canvas-image-${++Dx}`,
    e,
    /* @__PURE__ */ c.jsx(Mx, { ...t })
  );
}
const Lx = [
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
function $x({ value: e, disabled: t, onChange: n }) {
  return ze(), /* @__PURE__ */ c.jsx(
    En.Group,
    {
      id: "canvas-anchor-group",
      name: "canvas-anchor",
      value: e,
      onChange: (o) => n(o),
      children: /* @__PURE__ */ c.jsx(ds, { cols: 3, className: "canvas-size-anchor-grid", children: Lx.map((o) => /* @__PURE__ */ c.jsx(
        En,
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
function _x(e, t, n, o) {
  let r = (i, l) => {
  };
  function s() {
    const [i, l] = p.useState(t), [u, f] = p.useState(n);
    return p.useEffect(() => (r = (h, d) => {
      l(h), f(d);
    }, () => {
      r = () => {
      };
    }), []), /* @__PURE__ */ c.jsx($x, { value: i, disabled: u, onChange: o });
  }
  const a = Ue("canvas-anchor-picker", e, /* @__PURE__ */ c.jsx(s, {}));
  return { setState: (i, l) => r(i, l), destroy: a };
}
const mo = (e) => typeof e == "function" ? e() : e;
function zx(e) {
  ze();
  const t = mo(e.label), n = e.title === void 0 ? void 0 : mo(e.title), o = p.useRef(e.value), r = (s) => {
    s !== o.current && (o.current = s, e.onCommit(s));
  };
  return e.options ? /* @__PURE__ */ c.jsx(
    Hn,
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
      data: e.options.map((s) => ({ value: s.value, label: mo(s.label) })),
      classNames: e.className ? { input: e.className } : void 0,
      onChange: (s) => r(s.currentTarget.value)
    }
  ) : e.type === "textarea" ? /* @__PURE__ */ c.jsx(
    Vn,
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
function Fx(e) {
  ze();
  const t = mo(e.label), n = e.title === void 0 ? void 0 : mo(e.title);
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
let ac = 0;
function Bx(e) {
  ze();
  const [t, n] = p.useState(e.checked);
  return p.useEffect(() => {
    n(e.checked);
  }, [e.checked]), /* @__PURE__ */ c.jsx(
    Gt,
    {
      id: e.id,
      label: mo(e.label),
      checked: t,
      disabled: e.disabled,
      classNames: e.className ? { input: e.className } : void 0,
      onChange: (o) => {
        n(o.currentTarget.checked), e.onChange(o.currentTarget.checked);
      }
    }
  );
}
function Ko(e, t) {
  return Ue(`inspector-checkbox-${++ac}`, e, /* @__PURE__ */ c.jsx(Bx, { ...t }));
}
function ut(e, t) {
  return Ue(`inspector-field-${++ac}`, e, /* @__PURE__ */ c.jsx(zx, { ...t }));
}
function Qe(e, t) {
  return Ue(`inspector-button-${++ac}`, e, /* @__PURE__ */ c.jsx(Fx, { ...t }));
}
function Vx({ state: e, onClose: t }) {
  return ze(), p.useEffect(() => {
    e.open && document.querySelector("#context-menu button[role=menuitem]:not(:disabled)")?.focus();
  }, [e.open, e.items]), /* @__PURE__ */ c.jsx(
    On,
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
      children: /* @__PURE__ */ c.jsx(me, { gap: 4, children: e.items.map((n, o) => n.kind === "separator" ? /* @__PURE__ */ c.jsx(Ps, { role: "separator" }, `separator-${o}`) : /* @__PURE__ */ c.jsx(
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
function Hx(e) {
  const t = { open: !1, items: [], x: 8, y: 8 };
  let n = t, o = (a) => {
  };
  function r() {
    const [a, i] = p.useState(t);
    return p.useEffect(() => (o = (l) => {
      n = l, i(l);
    }, () => {
      o = () => {
      };
    }), []), /* @__PURE__ */ c.jsx(Vx, { state: a, onClose: () => o({ ...n, open: !1 }) });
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
const Ux = {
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
}, Wx = {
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
function qx({ title: e, initiallyOpen: t, bodyElement: n }) {
  ze();
  const [o, r] = p.useState(t ? e : null), s = Ux[e], a = s ? y(s) : e;
  return /* @__PURE__ */ c.jsx(
    Ae,
    {
      value: o,
      onChange: r,
      keepMounted: !0,
      keepMountedMode: "display-none",
      className: "dock-accordion",
      classNames: { item: "dock-section", control: "dock-section-control", panel: "dock-section-panel", content: "dock-section-content" },
      children: /* @__PURE__ */ c.jsxs(Ae.Item, { value: e, children: [
        /* @__PURE__ */ c.jsx(Ae.Control, { children: /* @__PURE__ */ c.jsxs(Ne, { gap: "xs", wrap: "nowrap", children: [
          /* @__PURE__ */ c.jsx("span", { className: "dock-section-icon", children: /* @__PURE__ */ c.jsx("i", { className: `ph ${Wx[e] ?? "ph-sliders-horizontal"}`, "aria-hidden": "true" }) }),
          /* @__PURE__ */ c.jsx(te, { component: "span", className: "dock-section-heading", children: a })
        ] }) }),
        /* @__PURE__ */ c.jsx(Ae.Panel, { children: /* @__PURE__ */ c.jsx("div", { ref: (i) => {
          i && n.parentElement !== i && i.append(n);
        } }) })
      ] })
    }
  );
}
let Kx = 0;
function Yx(e, t, n) {
  const o = document.createElement("div");
  o.className = "dock-section-host", e.append(o);
  const r = document.createElement("div");
  r.className = "dock-section-body";
  const s = `inspector-section-${++Kx}`, a = Ue(
    s,
    o,
    /* @__PURE__ */ c.jsx(qx, { title: t, initiallyOpen: n, bodyElement: r })
  );
  return {
    body: r,
    destroy() {
      a(), o.remove();
    }
  };
}
function ic(e) {
  return {
    project: e,
    document: null,
    presets: [],
    slots: [],
    selection: [],
    drag: null,
    zoom: null,
    pan: { x: 0, y: 0 },
    editingText: null
  };
}
let C = ic(null);
function cc(e) {
  return {
    state: ic(e),
    scroll: { left: 0, top: 0 },
    layerQuery: "",
    historySnapshot: null,
    activeDock: "layers",
    templateDraft: null,
    thumbnail: null
  };
}
const ge = new sx(), un = new qw(), Ka = /* @__PURE__ */ new Map(), nn = [];
un.onSettled = (e) => {
  nn.push({
    label: e.label,
    ok: e.ok,
    superseded: e.superseded,
    at: performance.now() - e.waitedMs,
    waitedMs: e.waitedMs,
    ranMs: e.ranMs,
    previewSettledAt: null
  }), nn.length > 50 && nn.shift(), fp();
};
function Ya(e, t) {
  ah(e, t);
}
let dp = !1;
un.onActiveChange = (e) => {
  dp = e, e ? (oh("info"), Ya("ph-circle-notch", "save.working")) : rh() !== "error" && Ya("ph-check-circle", "save.allChangesSaved");
};
function Xx() {
  for (let e = nn.length - 1; e >= 0; e--) {
    const t = nn[e];
    if (t && t.previewSettledAt === null) {
      t.previewSettledAt = performance.now();
      break;
    }
  }
  fp();
}
const Gx = new URLSearchParams(window.location.search).has("perf");
window.__assemblashPerf = nn;
function fp() {
  if (!Gx) return;
  let e = document.getElementById("assemblash-perf");
  e || (e = document.createElement("div"), e.id = "assemblash-perf", e.setAttribute(
    "style",
    "position:fixed;bottom:8px;left:8px;z-index:9999;font:11px/1.5 ui-monospace,monospace;background:rgba(0,0,0,.82);color:#eee;padding:6px 9px;border-radius:6px;pointer-events:none;white-space:pre"
  ), document.body.append(e));
  const t = nn[nn.length - 1], n = t && t.previewSettledAt !== null ? `${Math.round(t.previewSettledAt - t.at)}ms` : "…";
  e.textContent = t ? `${t.label}: waited ${t.waitedMs}ms, ran ${t.ranMs ?? "–"}ms, settled ${n}
queue ${un.size}, records ${nn.length}` : "no interactions yet";
}
const lc = "#3366cc";
function Jx(e) {
  return typeof e == "string" ? e : null;
}
const pp = "#111111", hp = 2, Zx = ["rect", "ellipse"];
function Qx(e) {
  const t = e.clip;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t.shape;
    if (typeof n == "string") return n;
  }
  return null;
}
function Wl(e) {
  const t = e.clip;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t.cornerRadius;
    if (typeof n == "number") return n;
  }
  return 0;
}
function e0(e) {
  if (e.type !== "image") return null;
  const t = e.crop;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t, o = n.x, r = n.y, s = n.width, a = n.height;
    if (typeof o == "number" && typeof r == "number" && typeof s == "number" && typeof a == "number")
      return { x: o, y: r, width: s, height: a };
  }
  return null;
}
function t0(e) {
  return e.type !== "image" && e.type !== "svg" ? null : (C.document?.assets ?? []).find((t) => t.id === e.asset) ?? null;
}
let wt = null, uc = 0, bn = null, _n = [], Bt = null, rr = null;
function G(e) {
  const t = document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function ql(e) {
  const t = document.createElement("span");
  return t.dataset.i18n = e, t.textContent = y(e), t;
}
const St = ox();
let sr = "", xr = null, Sr = "layers";
const n0 = Sx(G("structure-panel"), {
  document: null,
  selectedIds: [],
  query: sr,
  history: xr,
  dock: Sr
}, {
  setQuery(e) {
    sr = e, At();
  },
  select(e, t) {
    C.selection = t ? C.selection.includes(e) ? C.selection.filter((n) => n !== e) : [...C.selection, e] : [e], At(), pt(), dt(), window.matchMedia("(max-width: 720px)").matches && dc()?.type !== "text" && (T.structure.classList.remove("mobile-open"), T.dockToggle.setAttribute("aria-expanded", "false"));
  },
  toggleVisibility(e) {
    const t = C.document && Ve($e(C.document)).find((n) => n.layer.id === e)?.layer;
    t && se(t.visible === !1 ? "show layer" : "hide layer", { op: "setVisible", id: e, visible: t.visible === !1 });
  },
  toggleLocked(e) {
    const t = C.document && Ve($e(C.document)).find((n) => n.layer.id === e)?.layer;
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
    C.selection.length < 2 || se("group", { op: "group", ids: [...C.selection] });
  },
  deleteSelection() {
    lr();
  },
  undo() {
    T.undo.click();
  },
  redo() {
    T.redo.click();
  },
  showDock(e) {
    Lo(e);
  },
  contextMenu(e, t, n) {
    pt(), dt(), ur(t, n);
  }
}), Cn = Hx(G("context-menu-root")), T = {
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
sh(
  T.statusChromeRoot,
  (e) => {
    bp(e);
  },
  (e) => {
    window.localStorage.setItem("assemblash-update-banner-v1", e), hu(null);
  }
);
const Ks = ux({
  openProject: (e) => Dp(e),
  search: () => {
    Pe("search", async () => {
      await $o();
    });
  },
  openPageSet: (e) => {
    Je(), Pe("open page set", () => A0(e));
  }
}, document.querySelector(".project-combobox")), o0 = Jw(), mp = ex();
function Cr(e, t, n, o) {
  o0.request(e, t, n, o);
}
function ve(e, t = "info") {
  ih(e, t);
}
const Dn = { families: [], faces: [] }, hn = /* @__PURE__ */ new Map();
let Kl = "";
async function Pe(e, t) {
  await un.enqueue({ label: e, coalesceKey: null, run: t, onError: (n) => sn(e, n) });
}
const r0 = {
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
function Ys(e) {
  const t = np(e);
  if (t) return t;
  const n = r0[e.code];
  return n ? y(n) : `${e.message} (${e.code})`;
}
function sn(e, t) {
  Ya("ph-warning-circle", "save.needsAttention"), t instanceof Be ? ve(Ys(t), "error") : ve(y("errors.unexpected", { message: String(t) }), "error");
}
G("add-template-section").append(G("templates-mantine-mount"));
const zt = px({
  project: () => C.project,
  document: () => C.document,
  say: ve,
  guard: Pe,
  refresh: () => He()
}), wo = Ww({
  project: () => C.project,
  document: () => C.document,
  say: ve,
  guard: Pe,
  refresh: () => He(),
  fontsChanged: (e) => {
    Dn.families = [...e.families], Dn.faces = [...e.faces], dt();
  }
}, G("fonts-mantine-mount")), s0 = Nw({
  project: () => C.project,
  document: () => C.document,
  pageSet: () => {
    const e = ge.active?.group;
    return e ? { set: e.set, count: e.count } : null;
  },
  say: ve,
  guard: Pe
}), a0 = Xw({
  create: async (e, t, n, o) => {
    let r = !1;
    return await Pe("create", async () => {
      await Pb(e, t, n, o, e), await $o(e), ve(y("projects.created", { id: e })), r = !0;
    }), r;
  }
}), gp = ww({ say: ve });
T.agents.addEventListener("click", () => {
  St.isOpen() && St.close();
}, { capture: !0 });
const vp = "assemblash-follow-v1";
function Xa() {
  return window.localStorage.getItem(vp) !== "off";
}
function i0(e = "settings-agents") {
  T.settingFollow.checked = Xa();
  const t = di(), n = t === "pseudo" ? "en" : t;
  T.settingLanguage.value = n, St.open(e, { follow: Xa(), language: n });
}
T.settings.addEventListener("click", () => i0());
T.settingLanguage.value = di();
T.settingLanguage.addEventListener("change", () => {
  ph(T.settingLanguage.value);
});
nh(() => {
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
  const e = T.canvasImage.dataset.previewName;
  e && (T.canvasImage.alt = y("canvas.previewAlt", { name: e })), C.document && (T.version.textContent = ke(Oe(C.document)), ui(
    `${ke(Math.round(C.document.canvas.width))} × ${ke(Math.round(C.document.canvas.height))}`
  ), Mo());
});
T.settingFollow.addEventListener("change", () => {
  window.localStorage.setItem(vp, T.settingFollow.checked ? "on" : "off");
});
T.settingsFontsOpen.addEventListener("click", () => {
  St.close(), Pe("fonts", () => Ec(!0));
});
const c0 = "assemblash-update-banner-v1";
async function yp() {
  let e;
  try {
    e = await Zb();
  } catch {
    return;
  }
  T.settingUpdateCheck.checked = e.consent === "notify", pu(e.consent === null);
  const t = window.localStorage.getItem(c0), n = e.newer && !!e.latest && t !== e.latest;
  hu(n && e.latest ? {
    version: e.latest,
    text: y("updates.versionAvailable", { latest: e.latest, current: e.current }),
    notesUrl: e.notesUrl ?? null
  } : null);
}
async function bp(e) {
  try {
    const t = await Qb(e);
    pu(t.consent === null), T.settingUpdateCheck.checked = t.consent === "notify", ve(t.consent === "notify" ? y("updates.checkOn") : y("updates.checkOff"));
  } catch (t) {
    sn(y("updates.saveChoiceFailed"), t), yp();
  }
}
T.settingUpdateCheck.addEventListener("change", () => {
  bp(T.settingUpdateCheck.checked ? "notify" : "off");
});
T.settingsForm.addEventListener("submit", (e) => {
  e.submitter?.value === "cancel" && St.close();
});
function dc() {
  if (!C.document || C.selection.length !== 1) return null;
  const e = C.selection[0];
  return Ve($e(C.document)).find(({ layer: t }) => t.id === e)?.layer ?? null;
}
function Ft() {
  if (!C.document) return [];
  const e = new Set(C.selection);
  return Ve($e(C.document)).map(({ layer: t }) => t).filter((t) => e.has(t.id));
}
function xo(e, t = !1) {
  const n = ts(e);
  if (n && (!t || e.protected || e.readOnly)) return n;
  if (!C.document) return null;
  const o = Ve($e(C.document));
  let r = o.find((s) => s.layer.id === e.id)?.parent;
  for (; r; ) {
    const s = o.find((i) => i.layer.id === r);
    if (!s) break;
    const a = ts(s.layer);
    if (a) return a;
    r = s.parent;
  }
  return null;
}
function st(e) {
  return xo(e) === null;
}
function Ga() {
  if (!C.document || C.selection.length === 0) return !1;
  const e = Ve($e(C.document)), t = new Set(C.selection);
  return C.selection.every((n) => {
    const o = e.find((s) => s.layer.id === n);
    if (!o || !st(o.layer) || !mc(e, o.parent) || o.layer.transform.width <= 0 || o.layer.transform.height <= 0) return !1;
    let r = o.parent;
    for (; r; ) {
      if (t.has(r)) return !1;
      r = e.find((s) => s.layer.id === r)?.parent ?? null;
    }
    return !0;
  });
}
function l0(e, t) {
  let n = 0, o = { x: 0, y: 0 };
  const r = () => {
    window.clearTimeout(n), n = 0;
  };
  e.addEventListener("pointerdown", (s) => {
    s.pointerType !== "touch" && s.pointerType !== "pen" || (o = { x: s.clientX, y: s.clientY }, n = window.setTimeout(() => {
      ur(o.x, o.y), navigator.vibrate?.(20);
    }, 550));
  }), e.addEventListener("pointermove", (s) => {
    Math.hypot(s.clientX - o.x, s.clientY - o.y) > 8 && r();
  }), e.addEventListener("pointerup", r), e.addEventListener("pointercancel", r);
}
let Yl = null, Xl;
function u0() {
  !C.project || Yl === C.project || (Yl = C.project, T.canvasHints.hidden = !1, window.clearTimeout(Xl), Xl = window.setTimeout(() => {
    T.canvasHints.hidden = !0;
  }, 5e3));
}
let Ja = 0;
async function He() {
  if (Je(), !C.project) return;
  const e = ++Ja, t = await Io(C.project);
  e !== Ja || !C.project || Xn(t);
}
function Xn(e) {
  const t = C.drag?.mode === "resize" ? C.drag : bn;
  t && (e.id !== C.document?.id || Oe(e) !== t.version) && Je(), C.document = e, C.selection = C.selection.filter(
    (n) => Ve($e(e)).some(({ layer: o }) => o.id === n)
  ), T.version.textContent = ke(Oe(e)), T.canvasEmpty.hidden = !0, T.canvas.hidden = !1, T.canvasControlsRoot.hidden = !1, u0(), ui(
    `${ke(Math.round(e.canvas.width))} × ${ke(Math.round(e.canvas.height))}`
  ), C.slots = e.slots ?? [], Bt !== null && Oe(e) !== Bt && Tt(), pc(), At(), pt(), dt(), d0().catch((n) => sn("presets", n)), w0().catch((n) => sn("history", n));
}
let Za = 0;
async function d0() {
  if (!C.project) return;
  const e = ++Za, t = await sw(C.project);
  e === Za && (C.presets = t);
}
let Ur = null, Fo = null, fc = null;
function pc() {
  if (!C.project || !C.document || (fc = ar(), Fo = Oe(C.document), Ur)) return;
  const e = C.project;
  Ur = (async () => {
    try {
      for (; Fo !== null; ) {
        const t = Fo;
        Fo = null;
        const n = await Wn(es(e, t, ar())), o = C.document;
        if (C.project !== e || !o || Oe(o) !== t) {
          URL.revokeObjectURL(n);
          continue;
        }
        const r = T.canvasImage.src;
        T.canvasImage.src = n, r.startsWith("blob:") && URL.revokeObjectURL(r), !C.drag && (Bt === null || t >= Bt) && Tt(), T.canvasImage.dataset.previewName = o.name ?? e, T.canvasImage.alt = y("canvas.previewAlt", { name: o.name ?? e }), T.canvas.style.aspectRatio = `${o.canvas.width} / ${o.canvas.height}`, Mo(), Xx();
      }
    } catch (t) {
      sn("preview", t);
    } finally {
      Ur = null, Fo !== null && pc();
    }
  })();
}
function hc() {
  !C.document || ar() === fc || pc();
}
function f0() {
  const e = window.getComputedStyle(T.stage), t = (n) => {
    const o = Number.parseFloat(n);
    return Number.isFinite(o) ? Math.max(0, o) : 0;
  };
  return {
    horizontal: t(e.paddingLeft) + t(e.paddingRight),
    vertical: t(e.paddingTop) + t(e.paddingBottom)
  };
}
function wp() {
  if (!C.document) return 1;
  const e = f0(), t = Math.max(1, T.stageViewport.clientWidth - e.horizontal), n = Math.max(1, T.stageViewport.clientHeight - e.vertical);
  return Math.min(
    t / C.document.canvas.width,
    n / C.document.canvas.height,
    1
  );
}
function Xs() {
  return C.zoom ?? wp();
}
function ar() {
  if (!C.document) return 1;
  const e = Math.max(1, window.devicePixelRatio || 1);
  return Math.min(1, Math.max(0.1, Xs() * e));
}
function At() {
  n0.setSnapshot({
    document: C.document,
    selectedIds: C.selection,
    query: sr,
    history: xr,
    dock: Sr
  });
}
function ir(e, t) {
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
function mc(e, t) {
  let n = t;
  for (; n; ) {
    const o = e.find((r) => r.layer.id === n);
    if (!o || o.layer.transform.flipHorizontal || o.layer.transform.flipVertical) return null;
    n = o.parent;
  }
  return ir(e, t);
}
function pt() {
  if (T.overlay.replaceChildren(), !C.document) return;
  const { width: e, height: t } = C.document.canvas, n = Ve($e(C.document)), o = n.flatMap(({ layer: l, parent: u }) => {
    const f = mc(n, u);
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
      f.shiftKey || f.ctrlKey || f.metaKey ? C.selection = C.selection.includes(l.layer.id) ? C.selection.filter((h) => h !== l.layer.id) : [...C.selection, l.layer.id] : C.selection.includes(l.layer.id) || (C.selection = [l.layer.id]), At(), dt(), pt();
    }), u.addEventListener("dblclick", (f) => {
      f.stopPropagation(), l.layer.type === "text" && So(l.layer);
    }), u.addEventListener("contextmenu", (f) => {
      f.preventDefault(), C.selection.includes(l.layer.id) || (C.selection = [l.layer.id]), At(), dt(), pt(), ur(f.clientX, f.clientY);
    }), l0(u), T.overlay.append(u);
  }
  const r = o.filter(({ layer: l }) => C.selection.includes(l.id));
  if (r.length === 0) return;
  Ep(r.map(({ layer: l }) => l.id));
  const s = r.length === 1 ? {
    x: r[0].x,
    y: r[0].y,
    width: r[0].width,
    height: r[0].height
  } : rc(r.map((l) => ({
    x: l.x,
    y: l.y,
    width: l.width,
    height: l.height,
    rotation: l.layer.transform.rotation ?? 0
  }))), a = document.createElement("div");
  if (a.className = "handle-box", a.style.left = `${s.x / e * 100}%`, a.style.top = `${s.y / t * 100}%`, a.style.width = `${s.width / e * 100}%`, a.style.height = `${s.height / t * 100}%`, a.style.transformOrigin = "center", r.length === 1 && (a.style.transform = `rotate(${r[0]?.layer.transform.rotation ?? 0}deg)`), a.dataset.ids = C.selection.join(","), a.addEventListener("contextmenu", (l) => {
    l.preventDefault(), l.stopPropagation(), ur(l.clientX, l.clientY);
  }), r.every(({ layer: l }) => st(l))) {
    a.addEventListener("pointerdown", (u) => Sa(u, r, s, "move")), a.addEventListener("dblclick", (u) => {
      u.stopPropagation();
      const f = r.length === 1 && r[0]?.layer.type === "text" ? r[0].layer : null;
      f && So(f);
    }), Ga() || (a.title = y("canvas.resizeUnavailable"));
    for (const u of Ga() ? ["nw", "n", "ne", "e", "se", "s", "sw", "w"] : []) {
      const f = document.createElement("button");
      f.type = "button", f.className = `resize-handle handle-${u}`, f.dataset.handle = u, f.dataset.resizeHandle = u, f.setAttribute("aria-label", y("canvas.resizeHandle", { handle: u })), f.title = y("canvas.resizeHelp"), f.setAttribute("aria-description", f.title), f.dataset.i18nAttr = "title:canvas.resizeHelp;aria-description:canvas.resizeHelp", f.addEventListener("pointerdown", (h) => {
        h.stopPropagation(), Sa(h, r, s, "resize", u);
      }), a.append(f);
    }
    const l = document.createElement("button");
    l.type = "button", l.className = "rotation-handle", l.setAttribute("aria-label", y("canvas.rotateSelection")), l.dataset.i18nAttr = "aria-label:canvas.rotateSelection", l.innerHTML = '<i class="ph ph-arrow-clockwise" aria-hidden="true"></i>', l.addEventListener("pointerdown", (u) => {
      u.stopPropagation(), Sa(u, r, s, "rotate");
    }), a.append(l);
  } else
    a.classList.add("guarded"), a.title = r.map(({ layer: l }) => xo(l)).filter(Boolean).join("; ");
  T.overlay.append(a);
}
function p0(e) {
  if (!C.document) return;
  const t = C.document.canvas, n = document.createElement("form");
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
    onMount: (N) => {
      s = N, R();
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
    onMount: (N) => {
      a = N, R();
    },
    onCommit: () => {
    }
  }));
  const l = n.querySelector("#canvas-transparent-mount"), u = n.querySelector("#canvas-size-anchor-grid"), f = n.querySelector(".canvas-anchor-fieldset"), h = n.querySelector("#canvas-apply-mount");
  let d = t.background ?? "#ffffff", m = t.backgroundImage ?? null, g = t.background == null, b = "top-left";
  Wr(
    n.querySelector("#canvas-background-paint"),
    "canvas-background",
    y("common.background"),
    d,
    !1,
    (N) => {
      d = N, g = !1, k(), R();
    }
  );
  const x = () => ({
    id: "canvas-transparent",
    label: () => y("canvas.transparentBackground"),
    checked: g,
    onChange(N) {
      g = N, R();
    }
  });
  let w = Ko(l, x());
  we.push(() => w());
  function k() {
    ii(() => {
      w(), w = Ko(l, x());
    });
  }
  const S = _x(u, b, !0, (N) => {
    b = N, R();
  });
  we.push(S.destroy), we.push(Ox(n.querySelector("#canvas-background-image-mount"), {
    assets: C.document.assets ?? [],
    value: m,
    onChange(N) {
      m = N, se(N ? "set canvas background image" : "clear canvas background image", N ? { op: "updateCanvas", backgroundImage: N } : { op: "updateCanvas", clearBackgroundImage: !0 });
    },
    onUpload(N) {
      const A = C.project;
      A && Pe("upload canvas background image", async () => {
        const v = await oc(A, N), P = {
          op: "updateCanvas",
          backgroundImage: { asset: v.asset.id, fit: m?.fit ?? "fill" }
        }, O = await Yn(A, P, v.version);
        ve(y("status.editDone", { version: O.version })), O.document ? Xn(O.document) : await He();
      });
    }
  })), we.push(Qe(h, {
    id: "canvas-apply",
    type: "submit",
    label: () => y("canvas.applyChanges"),
    className: "primary",
    disabled: !0,
    onMount: (N) => {
      i = N, R();
    },
    onClick: () => {
    }
  }));
  const j = () => !!(s && a && (Number(s.value) !== t.width || Number(a.value) !== t.height));
  function R() {
    if (!(!s || !a || !i)) {
      for (const N of [s, a])
        N.setCustomValidity(Number.isFinite(N.valueAsNumber) && N.valueAsNumber > 0 ? "" : y("canvas.invalidDimension"));
      f.disabled = !j(), S.setState(b, !j()), i.disabled = !j() && Gl(g ? null : d, t.background ?? null);
    }
  }
  n.addEventListener("input", R), n.addEventListener("change", R), n.addEventListener("submit", (N) => {
    if (N.preventDefault(), R(), !i || i.disabled || !n.reportValidity() || !s || !a) return;
    const A = g ? null : d, v = {
      op: "updateCanvas",
      ...j() ? { width: Number(s.value), height: Number(a.value), anchor: b } : {},
      ...Gl(A, t.background ?? null) ? {} : { background: A }
    };
    i.disabled = !0, se("update canvas", v);
  }), R(), e.append(n);
}
function cr(e, t) {
  const n = Yx(
    e,
    t,
    !["Clip and mirror", "Appearance", "Effects", "Presets", "Slots"].includes(t)
  );
  return Sp.push(n.destroy), n.body;
}
const xp = [], we = [], Sp = [];
let wn = 0;
function Wr(e, t, n, o, r, s, a, i, l = !1) {
  we.push(kx(e, { id: t, label: n, value: o, disabled: r, onCommit: s, className: a, clear: i, compact: l }));
}
function Gl(e, t) {
  return JSON.stringify(e) === JSON.stringify(t);
}
function Jl(e, t) {
  const n = Vw({ store: () => Dn }, (o) => {
    se("change font", { op: "update", id: e.id, fontFamily: o });
  });
  return xp.push(n), n.setFamily(e.fontFamily), n.setDisabled(t), n;
}
let Zl = "";
function h0(e) {
  const t = e.map((n) => n.id).join(",");
  t !== Zl && e.length === 1 && e[0]?.type === "text" && (Lo("properties"), window.matchMedia("(max-width: 720px)").matches && (T.structure.classList.add("mobile-open"), T.dockToggle.setAttribute("aria-expanded", "true"))), Zl = t;
}
function dt() {
  ii(m0);
}
function m0() {
  for (const v of xp.splice(0)) v.destroy();
  for (const v of we.splice(0)) v();
  for (const v of Sp.splice(0)) v();
  Ua(T.inspector), Ua(T.advancedInspector), T.inspector.replaceChildren(), T.advancedInspector.replaceChildren();
  let e = T.advancedInspector;
  const t = (v) => (e = cr(T.advancedInspector, v), e), n = Ft(), o = n.length === 1 ? n[0] ?? null : null;
  h0(n);
  const r = n.map((v) => v.id).join(",");
  if (r !== Kl && (hn.clear(), Kl = r), T.deleteLayer.disabled = n.length === 0 || n.some((v) => !st(v)), T.groupLayers.disabled = n.length < 2 || n.some((v) => !st(v)), yc(n), C.document) {
    const v = document.createElement("span");
    v.style.display = "contents", we.push(Qe(v, {
      id: "edit-canvas",
      label: () => y("editor.canvasSizeBackground"),
      icon: "ph-frame-corners",
      className: "toolbar-action",
      onClick() {
        Cn.close(), C.selection = [], At(), pt(), dt(), Lo("properties");
      }
    })), T.inspector.append(v);
  }
  if (n.length === 0) {
    const v = document.createElement("div");
    v.className = "inspector-empty", v.innerHTML = '<i class="ph ph-cursor-click" aria-hidden="true"></i><span data-i18n="editor.selectLayerHint">Select a layer to edit it</span>', T.inspector.append(v);
    const P = document.createElement("p");
    if (P.className = "empty-panel-copy", P.dataset.i18n = C.document ? "editor.setCanvasHint" : "editor.openProjectHint", P.textContent = y(C.document ? "editor.setCanvasHint" : "editor.openProjectHint"), e.append(P), C.document) {
      const O = cr(T.advancedInspector, "Canvas");
      p0(O);
    }
    return;
  }
  const s = n.some((v) => !st(v));
  let a = 0;
  const i = (v, P, O, $ = s, _ = "toolbar-action", z, V = !1) => {
    const L = document.createElement("span");
    return L.className = "inspector-button-host", L.style.display = "contents", we.push(Qe(L, {
      id: `inspector-action-${++a}`,
      label: () => y(v),
      icon: P,
      className: _,
      iconOnly: V,
      disabled: $,
      onMount(E) {
        E.title = y(v), z?.(E);
      },
      onClick: O
    })), L;
  };
  if (o?.type === "text") {
    const v = document.createElement("label");
    v.className = "toolbar-field toolbar-font", v.append(ql("editor.fontFamily")), v.firstElementChild?.classList.add("sr-only");
    const P = Jl(o, s);
    v.append(P.root), T.inspector.append(v);
    const O = document.createElement("span");
    O.className = "toolbar-field toolbar-number", we.push(ut(O, {
      id: "toolbar-font-size",
      label: () => y("editor.fontSize"),
      value: String(o.fontSize),
      type: "number",
      size: "xs",
      min: 1,
      disabled: s,
      className: "toolbar-font-size",
      onCommit: (z) => {
        se("change font size", {
          op: "update",
          id: o.id,
          fontSize: Number(z)
        });
      }
    })), T.inspector.append(O);
    const $ = document.createElement("div");
    $.className = "toolbar-paint", Wr(
      $,
      "text-color",
      y("editor.textColour"),
      o.color ?? "#000000",
      s,
      (z) => {
        se("change colour", { op: "update", id: o.id, color: z });
      },
      "toolbar-colour",
      void 0,
      !0
    ), T.inspector.append($);
    for (const [z, V] of [
      ["left", "ph-text-align-left"],
      ["center", "ph-text-align-center"],
      ["right", "ph-text-align-right"],
      ["justify", "ph-text-align-justify"]
    ]) {
      const L = {
        left: "editor.alignLeft",
        center: "editor.alignCenter",
        right: "editor.alignRight",
        justify: "editor.alignJustify"
      }[z], E = i(L, V, () => {
        se(`align text ${z}`, { op: "update", id: o.id, align: z });
      }, s, "icon-button toolbar-icon", (D) => {
        const I = (o.align ?? "left") === z;
        D.dataset.textAlign = z, D.classList.toggle("selected", I), D.setAttribute("aria-pressed", String(I));
      }, !0);
      T.inspector.append(E);
    }
    const _ = document.createElement("span");
    _.className = "toolbar-divider", T.inspector.append(_);
  } else {
    const v = document.createElement("span");
    v.className = "selection-label", n.length === 1 ? v.textContent = o?.type ?? y("editor.layerGeneric") : (v.dataset.i18nCount = "editor.layerCount", v.dataset.count = String(n.length), v.textContent = Et("editor.layerCount", n.length)), T.inspector.append(v);
  }
  const l = n.map((v) => v.id);
  if (T.inspector.append(
    i("editor.centreHorizontally", "ph-align-center-horizontal", () => {
      se("centre horizontally", { op: "centerOnCanvas", ids: l, axis: "horizontal" });
    }),
    i("editor.centreVertically", "ph-align-center-vertical", () => {
      se("centre vertically", { op: "centerOnCanvas", ids: l, axis: "vertical" });
    }),
    i("position.title", "ph-bounding-box", () => qn(), !1, "toolbar-action position-button"),
    i("layers.groupButton", "ph-stack", () => {
      l.length > 1 && se("group", { op: "group", ids: l });
    }, s || l.length < 2),
    i("editor.duplicate", "ph-copy", () => {
      xt("duplicate", l.map((v) => ({ op: "duplicate", id: v })));
    })
  ), !o) {
    const v = document.createElement("p");
    v.className = "empty-panel-copy";
    const P = n.filter(($) => $.type === "text"), O = P.length > 1 && new Set(P.map(($) => $.fontFamily)).size > 1;
    v.dataset.i18n = O ? "properties.mixedFonts" : "editor.selectionCountHint", v.textContent = O ? y("properties.mixedFonts") : y("editor.selectionCountHint", { count: n.length }), e.append(v);
    return;
  }
  const u = xo(o);
  if (u) {
    const v = document.createElement("p");
    v.className = "guarded-note", v.textContent = u, e.append(v);
  }
  const f = (v, P, O, $ = "number", _, z, V = !1) => {
    const L = document.createElement("div");
    L.className = "field", we.push(ut(L, {
      id: z ?? `field-${v.replaceAll(".", "-")}`,
      label: () => y(v),
      value: P,
      type: $,
      className: z,
      disabled: u !== null || V,
      list: _,
      onCommit(E) {
        if (E === P) return;
        const D = O(E);
        D && se(`change ${y(v)}`, D);
      }
    })), e.append(L);
  }, h = (v, P, O, $, _, z = !1) => {
    const V = document.createElement("div");
    V.className = "field", we.push(ut(V, {
      id: P,
      label: () => y(v),
      value: O,
      className: P,
      disabled: u !== null || z,
      options: $,
      onCommit: _
    })), e.append(V);
  }, d = (v, P, O, $, _) => {
    const z = document.createElement("div");
    z.className = "field paint-field", Wr(
      z,
      P,
      y(v),
      O,
      u !== null,
      (V) => {
        se(`change ${y(v)}`, $(V));
      },
      P,
      _ ? {
        label: y("canvas.none"),
        className: _.className,
        title: y("canvas.removeColor", { label: y(v).toLowerCase() }),
        disabled: _.disabled,
        onClear: _.onClear
      } : void 0
    ), e.append(z);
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
      onClick: () => So(o)
    })), e.append(v);
    const P = Dn.families.includes(o.fontFamily), O = document.createElement("div");
    O.className = "current-font-summary";
    const $ = document.createElement("strong");
    $.className = "current-font-family", $.textContent = o.fontFamily;
    const _ = document.createElement("span");
    if (_.className = "current-font-face", _.textContent = `${o.fontWeight ?? 400} · ${o.fontStyle ?? "normal"} · ${o.fontSize} px`, O.append($, _), P) {
      const M = document.createElement("span");
      M.className = "current-font-specimen";
      const F = Dn.faces.find(
        (U) => U.family === o.fontFamily && U.weight === (o.fontWeight ?? 400) && U.style === (o.fontStyle ?? "normal")
      );
      if (F)
        rp(M, F);
      else {
        const U = document.createElement("span");
        U.className = "font-specimen-status", U.textContent = y("fonts.previewUnavailable"), M.append(U);
      }
      O.append(M);
    } else {
      const M = document.createElement("p");
      M.className = "current-font-status", M.dataset.i18n = "properties.fontMissing", M.textContent = y("properties.fontMissing");
      const F = document.createElement("span");
      F.style.display = "contents", we.push(Qe(F, {
        id: "install-fonts",
        label: () => y("fonts.installFonts"),
        className: "small",
        onClick: () => {
          Pe("fonts", () => Ec(!0));
        }
      })), O.append(M, F);
    }
    e.append(O);
    const z = document.createElement("label");
    z.className = "field", z.append(ql("properties.font"));
    const V = Jl(o, u !== null);
    z.append(V.root), e.append(z), f("properties.fontSize", String(o.fontSize), (M) => ({ op: "update", id: o.id, fontSize: Number(M) })), f("properties.lineHeight", String(o.lineHeight ?? 1.2), (M) => ({ op: "update", id: o.id, lineHeight: Number(M) })), f("properties.paragraphSpacing", String(o.paragraphSpacing ?? 0), (M) => ({ op: "update", id: o.id, paragraphSpacing: Number(M) }));
    const L = sp(o.fontFamily, Dn.faces);
    if (L.length) {
      const M = o.fontWeight ?? 400, F = o.fontStyle ?? "normal", U = [.../* @__PURE__ */ new Set([
        ...L.filter((q) => q.style === F).map((q) => q.weight),
        M
      ])].sort((q, J) => q - J);
      h(
        "properties.weight",
        "font-weight",
        String(M),
        U.map((q) => ({ value: String(q), label: String(q) })),
        (q) => {
          se("change Weight", { op: "update", id: o.id, fontWeight: Number(q) });
        }
      );
    } else
      f("properties.weight", String(o.fontWeight ?? 400), (M) => ({ op: "update", id: o.id, fontWeight: Number(M) }));
    f("properties.letterSpacing", String(o.letterSpacing ?? 0), (M) => ({ op: "update", id: o.id, letterSpacing: Number(M) }));
    const E = o.fontStyle ?? "normal", D = o.fontWeight ?? 400, I = L.filter((M) => M.weight === D).map((M) => M.style === "oblique" ? "italic" : M.style), B = L.length ? [.../* @__PURE__ */ new Set([...I, E])] : [E];
    if (h(
      "properties.style",
      "font-style",
      o.fontStyle ?? "normal",
      B.map((M) => ({ value: M, label: M })),
      (M) => {
        se("change font style", { op: "update", id: o.id, fontStyle: M });
      }
    ), h(
      "properties.verticalAlign",
      "vertical-align",
      o.verticalAlign ?? "top",
      ["top", "middle", "bottom"].map((M) => ({ value: M, label: M })),
      (M) => {
        se("change vertical align", { op: "update", id: o.id, verticalAlign: M });
      }
    ), d(
      "properties.colour",
      "text-fill",
      o.color ?? "#000000",
      (M) => ({ op: "update", id: o.id, color: M })
    ), d(
      "properties.strokeColour",
      "text-stroke",
      o.stroke?.color ?? "#000000",
      (M) => ({ op: "update", id: o.id, stroke: { color: M, width: o.stroke?.width ?? 1 } }),
      { className: "text-stroke-none", disabled: !o.stroke, onClear: () => {
        se("clear text stroke", { op: "update", id: o.id, stroke: null });
      } }
    ), f("properties.strokeWidth", String(o.stroke?.width ?? 1), (M) => ({ op: "update", id: o.id, stroke: { color: o.stroke?.color ?? "#000000", width: Number(M) } })), C.project && C.document) {
      const M = tu(C.project, C.document, o), F = document.createElement("div");
      e.append(F), we.push(Ix(F, {
        capture: M,
        layer: o,
        drafts: Ka,
        disabled: u !== null,
        fonts: { store: () => Dn },
        submit: S0,
        reload: async () => {
          const U = await un.outcome("reload runs", async () => {
            if (C.project !== M.project || C.document?.id !== M.document) throw new Error(y("runs.notSent"));
            const q = await Io(M.project);
            if (C.project !== M.project || C.document?.id !== M.document) throw new Error(y("runs.notSent"));
            const J = Ve($e(q)).find((fe) => fe.layer.id === M.layer)?.layer;
            if (!J || J.type !== "text") throw new Error(y("runs.notSent"));
            Ka.set(sc(M), up(tu(M.project, q, J))), Xn(q);
          });
          return U.status === "refused" ? String(U.error) : null;
        }
      }));
    }
  }
  t("Transform");
  const m = document.createElement("div");
  m.className = "property-grid";
  const g = (v, P, O) => {
    const $ = `transform-${v.split(".").at(-1)}`, _ = document.createElement("div");
    _.className = "field", we.push(ut(_, {
      id: $,
      label: () => y(v),
      value: P,
      type: "number",
      className: $,
      disabled: u !== null,
      onCommit(z) {
        const V = O(z);
        V && se(`change ${y(v)}`, V);
      }
    })), m.append(_);
  }, b = o.transform;
  if (g("properties.x", String(b.x), (v) => Ql(o, Number(v), b.y)), g("properties.y", String(b.y), (v) => Ql(o, b.x, Number(v))), g("properties.width", String(b.width), (v) => eu(o, Number(v), b.height)), g("properties.height", String(b.height), (v) => eu(o, b.width, Number(v))), g("properties.rotation", String(b.rotation ?? 0), (v) => ({ op: "rotate", id: o.id, degrees: Number(v) })), g("properties.opacity", String(o.opacity ?? 1), (v) => ({ op: "update", id: o.id, opacity: Number(v) })), e.append(m), (o.type === "image" || o.type === "svg") && (e = t("Media"), h(
    "properties.fit",
    "layer-fit",
    o.fit ?? "fill",
    ew.map((v) => ({ value: v, label: v })),
    (v) => {
      se("change fit", { op: "update", id: o.id, fit: v });
    }
  ), o.type === "image")) {
    const v = e0(o), P = t0(o), O = P?.width ?? null, $ = P?.height ?? null, _ = typeof O == "number" && O > 0 && typeof $ == "number" && $ > 0, z = document.createElement("p");
    z.className = "hint";
    const V = _ ? "canvas.cropAvailableHint" : "canvas.cropUnavailableHint";
    z.dataset.i18n = V, z.textContent = y(V), e.append(z);
    const L = v ?? { x: 0, y: 0, width: O ?? 0, height: $ ?? 0 }, E = (M, F, U, q) => {
      f(M, String(U), (J) => q(Number(J)), "number", void 0, F, !_);
    }, D = (M) => !Number.isFinite(M.x) || !Number.isFinite(M.y) || !(M.width > 0) || !(M.height > 0) ? null : { op: "update", id: o.id, crop: M };
    E("canvas.cropX", "crop-x", L.x, (M) => D({ ...L, x: M })), E("canvas.cropY", "crop-y", L.y, (M) => D({ ...L, y: M })), E("canvas.cropWidth", "crop-width", L.width, (M) => D({ ...L, width: M })), E("canvas.cropHeight", "crop-height", L.height, (M) => D({ ...L, height: M }));
    const I = document.createElement("div");
    I.className = "field";
    const B = document.createElement("span");
    B.style.display = "contents", we.push(Qe(B, {
      id: "clear-image-crop",
      label: () => y("canvas.clearCrop"),
      title: () => y("canvas.wholeImage"),
      className: "small crop-clear",
      disabled: u !== null || v === null,
      onClick: () => {
        se("clear crop", { op: "update", id: o.id, crop: null });
      }
    })), I.append(B), e.append(I);
  }
  const x = Vb(o);
  if (x) {
    e = t("Generated");
    const v = document.createElement("p");
    if (v.className = "hint", v.dataset.i18n = "generated.inspectorHint", v.textContent = y("generated.inspectorHint"), e.append(v), x.kind === "chart") {
      const $ = typeof x.spec.type == "string" ? x.spec.type : "bar";
      h(
        "generated.chartType",
        "generated-layer-chart-type",
        $,
        Gf.map((_) => ({ value: _, label: y(ip[_]) })),
        (_) => {
          _ !== $ && Pe("change chart type", async () => {
            if (!C.project || !C.document) return;
            const z = await kl(
              C.project,
              o.id,
              { chartType: _ },
              Oe(C.document)
            );
            ve(y("generated.regeneratedVersion", { version: z.version })), await He();
          });
        }
      );
    }
    const P = document.createElement("div");
    P.className = "field";
    const O = document.createElement("span");
    O.style.display = "contents", we.push(Qe(O, {
      id: "generated-layer-replace-spec",
      label: () => y("generated.replaceSpec"),
      title: () => y("generated.replaceSpecTitle"),
      className: "small",
      disabled: u !== null,
      onClick: () => mp.replace(x.kind, x.spec, ($) => $p("replace generated spec", async () => {
        if (!C.project || !C.document || !("spec" in $)) return;
        const _ = await kl(
          C.project,
          o.id,
          { spec: $.spec },
          Oe(C.document)
        );
        ve(y("generated.regeneratedVersion", { version: _.version })), await He();
      }))
    })), P.append(O), e.append(P);
  }
  if (o.type === "shape") {
    e = t("Shape");
    const v = Jf(o), P = o.stroke?.color ?? pp, O = o.stroke?.width ?? hp, $ = (M, F, U, q, J, fe) => {
      const oe = document.createElement("div");
      oe.className = "field shape-field";
      const ne = document.createElement("span");
      ne.dataset.i18n = M, ne.textContent = y(M);
      const de = document.createElement("span");
      de.className = "shape-paint", Wr(
        de,
        F,
        y(M),
        U,
        u !== null,
        (Y) => {
          se(`change ${y(M)}`, J(Y));
        },
        F,
        {
          label: y("canvas.none"),
          className: `small ${F}-none`,
          title: y("canvas.removeColor", { label: y(M).toLowerCase() }),
          disabled: !q,
          onClear: () => {
            se(`clear ${y(M)}`, fe());
          }
        }
      ), q || (de.title = y("canvas.noColor", { label: y(M).toLowerCase() })), oe.append(ne, de), e.append(oe);
    };
    $(
      "properties.fill",
      "shape-fill",
      o.fill ?? lc,
      !!o.fill,
      (M) => ({ op: "update", id: o.id, fill: M }),
      () => ({ op: "update", id: o.id, fill: null })
    ), $(
      "properties.stroke",
      "shape-stroke",
      P,
      !!o.stroke,
      (M) => ({ op: "update", id: o.id, stroke: { color: M, width: O } }),
      () => ({ op: "update", id: o.id, stroke: null })
    ), f(
      "properties.strokeWidth",
      String(O),
      (M) => ({
        op: "update",
        id: o.id,
        stroke: { color: P, width: Number(M) }
      }),
      "number",
      void 0,
      "shape-stroke-width"
    ), v === "rect" && f(
      "properties.cornerRadius",
      String(tw(o)),
      (M) => ({ op: "update", id: o.id, cornerRadius: Number(M) }),
      "number",
      void 0,
      "shape-corner-radius"
    );
    const _ = (M, F) => {
      const U = hn.get(F);
      if (!U) return;
      const q = document.createElement("span");
      q.className = `control-error ${F}-note`, q.textContent = U, M.append(q);
    }, z = (M) => (F) => {
      hn.set(
        M,
        F instanceof Be ? Ys(F) : String(F)
      ), dt();
    }, V = document.createElement("div");
    V.className = "field shape-field shape-path";
    const L = o.shape, E = v === "path" && typeof L.d == "string" ? L.d : "";
    we.push(ut(V, {
      id: "shape-path-d",
      label: () => y("canvas.pathData"),
      type: "textarea",
      value: E,
      className: "shape-path-d",
      rows: 3,
      maxLength: 2048,
      disabled: u !== null,
      onCommit: (M) => {
        const F = M.trim();
        !F || F === E || (hn.delete("path-d"), se("set path data", {
          op: "update",
          id: o.id,
          shape: { kind: "path", d: F }
        }, z("path-d")));
      }
    })), _(V, "path-d"), e.append(V);
    const D = document.createElement("div");
    D.className = "field shape-field shape-dash-row";
    const I = (o.stroke?.dashArray ?? []).join(", ");
    we.push(ut(D, {
      id: "shape-dash",
      label: () => y("canvas.dashPattern"),
      type: "text",
      value: I,
      className: "shape-dash",
      placeholder: y("canvas.dashExample"),
      disabled: u !== null,
      onCommit: (M) => {
        const F = M.trim();
        hn.delete("dash");
        const U = F ? F.split(",").map((J) => Number(J.trim())) : [];
        if (U.some((J) => !Number.isFinite(J) || J <= 0)) {
          hn.set("dash", y("canvas.dashPositiveError")), dt();
          return;
        }
        if (U.length > El) {
          hn.set("dash", y("canvas.dashMaxError", { count: El })), dt();
          return;
        }
        const q = {
          ...o.stroke ?? { color: P, width: O },
          dashArray: U.length ? U : null
        };
        se("change dash pattern", { op: "update", id: o.id, stroke: q }, z("dash"));
      }
    })), _(D, "dash"), e.append(D);
    const B = (M, F, U, q) => {
      const J = o.stroke?.[U], fe = typeof J == "string" ? J : null, oe = fe && !q.includes(fe) ? [...q, fe] : [...q];
      h(M, F, fe ?? q[0] ?? "", oe.map((ne) => ({ value: ne, label: ne })), (ne) => {
        const de = {
          ...o.stroke ?? { color: P, width: O },
          [U]: ne
        };
        se(`change ${y(M).toLowerCase()}`, { op: "update", id: o.id, stroke: de });
      });
    };
    if (B("properties.lineCap", "shape-stroke-cap", "lineCap", ["butt", "round", "square"]), B("properties.lineJoin", "shape-stroke-join", "lineJoin", ["miter", "round", "bevel"]), v === "line") {
      const M = (F, U, q) => {
        const J = L[q], fe = typeof J == "string" && J !== "none" && !["arrow", "circle"].includes(J) ? ["none", "arrow", "circle", J] : ["none", "arrow", "circle"];
        h(
          F,
          U,
          typeof J == "string" ? J : "none",
          fe.map((oe) => ({ value: oe, label: oe })),
          (oe) => {
            se(`change ${y(F).toLowerCase()}`, {
              op: "update",
              id: o.id,
              [q]: oe
            });
          }
        );
      };
      M("properties.markerStart", "shape-marker-start", "markerStart"), M("properties.markerEnd", "shape-marker-end", "markerEnd");
    }
  }
  e = t("Clip and mirror");
  const w = Qx(o), k = [...Zx];
  w && !k.includes(w) && k.push(w), h("properties.clip", "clip-shape", w ?? "none", ["none", ...k].map((v) => ({ value: v, label: v })), (v) => {
    if (v === (w ?? "none")) return;
    const P = v === "none" ? null : v === "rect" ? { shape: "rect", cornerRadius: Wl(o) } : { shape: v };
    se("change clip", { op: "update", id: o.id, clip: P });
  }), w === "rect" && f(
    "properties.clipRadius",
    String(Wl(o)),
    (v) => ({
      op: "update",
      id: o.id,
      clip: { shape: "rect", cornerRadius: Number(v) }
    }),
    "number",
    void 0,
    "clip-radius"
  );
  const S = document.createElement("div");
  S.className = "property-flags";
  const j = (v, P, O, $) => {
    const _ = document.createElement("div");
    _.className = "field checkbox", we.push(Ko(_, {
      id: P,
      label: () => y(v),
      checked: $,
      disabled: u !== null,
      className: P,
      onChange: (z) => {
        se(y(v).toLowerCase(), { op: "update", id: o.id, [O]: z });
      }
    })), S.append(_);
  };
  j("properties.flipHorizontal", "flip-horizontal", "flipHorizontal", o.transform.flipHorizontal ?? !1), j("properties.flipVertical", "flip-vertical", "flipVertical", o.transform.flipVertical ?? !1), e.append(S), e = t("Appearance"), h(
    "properties.blendMode",
    "blend-mode",
    o.blendMode ?? "normal",
    nw.map((v) => ({ value: v, label: v })),
    (v) => {
      se("change blend mode", { op: "update", id: o.id, blendMode: v });
    }
  ), g0(T.advancedInspector, o, u !== null), v0(T.advancedInspector, o, u !== null), y0(T.advancedInspector, o);
  const R = document.createElement("div");
  R.className = "property-flags";
  const N = document.createElement("div");
  N.className = "field checkbox", we.push(Ko(N, {
    id: "layer-visible",
    label: () => y("properties.visible"),
    checked: o.visible ?? !0,
    disabled: u !== null,
    onChange: (v) => {
      se("show/hide", { op: "setVisible", id: o.id, visible: v });
    }
  }));
  const A = document.createElement("div");
  A.className = "field checkbox", we.push(Ko(A, {
    id: "layer-locked",
    label: () => y("properties.locked"),
    checked: o.locked ?? !1,
    disabled: xo(o, !0) !== null,
    onChange: (v) => {
      se(v ? "lock layer" : "unlock layer", { op: "setLocked", id: o.id, locked: v });
    }
  })), R.append(N, A), e.append(R);
}
function xa(e) {
  return e === "hueRotate" ? y("effects.hueRotate") : e === "invert" ? y("effects.invert") : e.replace(/([A-Z])/g, " $1").replace(/^./, (t) => t.toUpperCase());
}
function g0(e, t, n) {
  const o = t.effects ?? [], r = cr(e, "Effects"), s = (f) => {
    se("effects", { op: "update", id: t.id, effects: f });
  };
  for (const [f, h] of o.entries()) {
    const d = document.createElement("div");
    d.className = "effect-row", d.dataset.effect = h.type;
    const m = document.createElement("span");
    m.className = "effect-name", m.textContent = xa(h.type), (h.type === "hueRotate" || h.type === "invert") && (m.dataset.i18n = `effects.${h.type}`), d.append(m);
    const g = ow(h);
    g.length > 1 && d.classList.add("multi");
    const b = (k) => {
      const S = document.createElement("span");
      S.className = "effect-input-host";
      const j = `effect-${t.id}-${f}-${k.name}`;
      return we.push(ut(S, {
        id: j,
        label: () => `${xa(h.type)} ${k.name === "degrees" ? y("effects.degrees") : h.type === "invert" && k.name === "amount" ? y("effects.amount") : k.name}`,
        value: String(k.value),
        type: k.kind === "color" ? "text" : "number",
        step: k.kind === "number" ? k.name === "degrees" ? "1" : "0.05" : void 0,
        disabled: n,
        onMount: (R) => {
          R.dataset.field = k.name;
        },
        onCommit: (R) => {
          const N = k.kind === "color" ? R.trim() : Number(R);
          typeof N == "number" && !Number.isFinite(N) || N !== k.value && s(o.map((A, v) => v === f ? { ...A, [k.name]: N } : A));
        }
      })), S;
    };
    if (g.length === 1 && g[0])
      d.append(b(g[0]));
    else if (g.length > 1) {
      const k = document.createElement("span");
      k.className = "effect-fields";
      for (const S of g) {
        const j = document.createElement("label");
        j.className = "effect-field";
        const R = document.createElement("span");
        R.textContent = S.name, j.append(R, b(S)), k.append(j);
      }
      d.append(k);
    }
    const x = (k) => {
      const S = [...o], j = S[f], R = S[k];
      !j || !R || (S[f] = R, S[k] = j, s(S));
    }, w = (k, S, j, R, N) => {
      const A = document.createElement("span");
      return A.style.display = "contents", we.push(Qe(A, {
        id: `effect-action-${t.id}-${f}-${k}`,
        className: k,
        label: S,
        title: S,
        icon: j,
        disabled: R,
        onClick: N
      })), A;
    };
    d.append(
      w("small effect-up", y("effects.moveUp", { effect: h.type }), "ph-arrow-up", n || f === 0, () => x(f - 1)),
      w("small effect-down", y("effects.moveDown", { effect: h.type }), "ph-arrow-down", n || f === o.length - 1, () => x(f + 1)),
      w("small effect-remove", y("effects.remove"), "ph-trash", n, () => s(o.filter((k, S) => S !== f)))
    ), r.append(d);
  }
  const a = document.createElement("div");
  a.className = "effect-add-row";
  let i = Rl[0] ?? "brightness";
  const l = document.createElement("span");
  we.push(ut(l, {
    id: `effect-chooser-${t.id}`,
    label: () => y("effects.choose"),
    value: i,
    className: "effect-chooser",
    disabled: n,
    options: Rl.map((f) => ({ value: f, label: () => xa(f) })),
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
      const f = T.advancedInspector.querySelector(".effect-chooser");
      f && (i = f.value), s([...o, rw(i)]);
    }
  })), a.append(l, u), r.append(a);
}
function v0(e, t, n) {
  const o = cr(e, "Presets");
  if (C.presets.length === 0) {
    const a = document.createElement("p");
    a.className = "hint", a.dataset.i18n = "presets.none", a.textContent = y("presets.none"), o.append(a);
  }
  for (const a of C.presets) {
    const i = document.createElement("div");
    i.className = "preset-row";
    const l = document.createElement("span");
    l.className = "effect-name", l.textContent = a.name, a.description && (l.title = a.description), i.append(l);
    const u = document.createElement("span");
    u.style.display = "contents", we.push(Qe(u, {
      id: `preset-apply-${++wn}`,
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
      id: `preset-remove-${++wn}`,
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
    id: `preset-save-${++wn}`,
    label: () => y("presets.saveStyle"),
    onClick: () => {
      Cr("presets.saveTitle", "presets.name", "presets.saveButton", (a) => {
        se(`define ${a}`, {
          op: "definePreset",
          preset: { name: a, properties: aw(t) }
        });
      });
    }
  })), r.append(s), o.append(r);
}
function y0(e, t) {
  const n = cr(e, "Slots");
  for (const i of C.slots) {
    const l = document.createElement("div");
    l.className = "slot-row";
    const u = document.createElement("span");
    u.className = "effect-name", u.textContent = `${i.name}${i.required ? " *" : ""}`, u.title = i.description ?? `${i.kind ?? "text"} → ${i.layer}`, i.layer === t.id && u.classList.add("slot-on-this-layer"), l.append(u);
    const f = document.createElement("span");
    f.style.display = "contents", we.push(Qe(f, {
      id: `slot-edit-${++wn}`,
      label: () => y("common.edit"),
      className: "small slot-edit",
      title: () => y("slots.editHint", { name: i.name }),
      onMount(d) {
        d.dataset.slot = i.name, d.dataset.slotName = i.name;
      },
      onClick: () => b0(l, i)
    })), l.append(f);
    const h = document.createElement("span");
    h.style.display = "contents", we.push(Qe(h, {
      id: `slot-remove-${++wn}`,
      label: () => y("common.remove"),
      className: "small",
      onClick: () => {
        se(`remove slot ${i.name}`, {
          op: "removeSlot",
          name: i.name
        });
      }
    })), l.append(h), n.append(l);
  }
  const o = document.createElement("div");
  o.className = "inspector-add-row";
  let r = t.type === "image" ? "image" : "text";
  const s = document.createElement("span");
  s.style.display = "contents", we.push(ut(s, {
    id: `slot-kind-${++wn}`,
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
    id: `slot-offer-${++wn}`,
    label: () => y("slots.offer"),
    onClick: () => {
      Cr("slots.createTitle", "slots.name", "slots.createButton", (i) => {
        se(`offer ${i}`, {
          op: "defineSlot",
          slot: { name: i, layer: t.id, kind: r }
        });
      });
    }
  })), o.append(s, a), n.append(o);
}
function b0(e, t) {
  e.replaceChildren();
  const n = document.createElement("span"), o = document.createElement("span"), r = document.createElement("span"), s = document.createElement("span"), a = document.createElement("span");
  for (const u of [n, o, r, s, a]) u.style.display = "contents";
  e.append(n, o, r, s, a);
  const i = ++wn;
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
let Qa = 0;
async function w0() {
  if (!C.project) return;
  const e = ++Qa, t = await $b(C.project);
  e === Qa && (xr = { entries: t.entries, position: t.position, head: t.head }, At(), T.undo.disabled = t.position === 0, T.redo.disabled = t.position >= t.head);
}
function Ql(e, t, n) {
  const o = t - e.transform.x, r = n - e.transform.y;
  return o === 0 && r === 0 ? null : { op: "move", id: e.id, dx: o, dy: r };
}
function eu(e, t, n) {
  return t === e.transform.width && n === e.transform.height ? null : { op: "resize", id: e.id, width: t, height: n };
}
function x0(e) {
  if (!("id" in e) || e.op !== "update") return null;
  const t = e.id;
  if (typeof t != "string") return null;
  const n = Object.keys(e).filter((o) => o !== "op" && o !== "id" && o !== "expectedVersion").sort();
  return n.length > 0 ? `update:${t}:${n.join(",")}` : null;
}
function Cp(e) {
  if (!C.document) return !1;
  let t = !1;
  for (const n of e)
    if (n.op === "move" || n.op === "resize" || n.op === "rotate") {
      const o = Ve($e(C.document)).find(({ layer: r }) => r.id === n.id)?.layer;
      if (!o) continue;
      n.op === "move" ? (o.transform.x += n.dx, o.transform.y += n.dy) : n.op === "resize" ? (o.transform.width = n.width, o.transform.height = n.height) : o.transform.rotation = n.degrees, t = !0;
    }
  return t && (pt(), li() && yc(Ft())), t;
}
function jp() {
  const e = C.project, t = C.document ? structuredClone(C.document) : null;
  return () => {
    if (!t || C.project !== e) return;
    const n = C.document;
    if (n && Oe(n) === Oe(t)) {
      Tt(), C.document = t, At(), pt(), dt();
      return;
    }
    Pe("reload", He);
  };
}
function tu(e, t, n) {
  return { project: e, document: t.id, layer: n.id, version: Oe(t), text: n.text, runs: n.runs ?? [] };
}
async function S0(e) {
  const t = Tx(e);
  if (!t) return { status: "applied" };
  let n = !1;
  const o = await un.outcome("apply runs", async () => {
    const r = e.capture;
    if (C.project !== r.project || C.document?.id !== r.document || C.selection.length !== 1 || C.selection[0] !== r.layer) throw new Error(y("runs.notSent"));
    const s = Ve($e(C.document)).find((l) => l.layer.id === r.layer)?.layer;
    if (!s || xo(s)) throw new Error(y("runs.notSent"));
    const a = await Yn(r.project, t, r.version);
    n = !0;
    const i = a.document ?? await Io(r.project);
    if (C.project !== r.project || C.document?.id !== r.document) throw new Error(y("runs.notSent"));
    Ka.delete(sc(r)), Xn(i), ve(y("status.editDone", { version: a.version }));
  });
  return o.status === "applied" ? { status: "applied" } : (sn("apply runs", o.error), { status: n ? "committed" : o.error instanceof Be ? "refused" : "unknown", error: n ? y("runs.committed") : o.error instanceof Be ? Ys(o.error) : `${y("runs.failed")} ${String(o.error)}` });
}
async function se(e, t, n) {
  if (!C.project || !C.document) return;
  const o = C.project, r = jp();
  let s = !1;
  Cp([t]), await un.enqueue({
    label: e,
    coalesceKey: x0(t),
    run: async () => {
      if (C.project !== o || !C.document) {
        ve(y("status.editNotSent"), "error");
        return;
      }
      const a = await Yn(
        o,
        t,
        Oe(C.document)
      );
      s = !0, ve(y("status.editDone", { version: a.version })), a.created?.length && (C.selection = a.created), a.document ? Xn(a.document) : await He();
    },
    onError: (a) => {
      s || r(), n && n(a), sn(e, a);
    },
    onSuperseded: r
  });
}
async function C0(e, t) {
  await xt(e, t);
}
async function xt(e, t, n) {
  if (!C.project || !C.document || t.length === 0) return;
  const o = C.project, r = jp();
  let s = !1;
  Cp(t), await un.enqueue({
    label: e,
    coalesceKey: null,
    run: async () => {
      if (C.project !== o || !C.document || n && !jr(n)) {
        r(), Tt(), ve(y("status.editNotSent"), "error");
        return;
      }
      const a = await _b(
        o,
        e,
        t,
        n?.version ?? Oe(C.document)
      );
      s = !0, a.created?.length && (C.selection = a.created), ve(y("status.editDone", { version: a.version })), a.document ? Xn(a.document) : await He();
    },
    onError: (a) => {
      s || r(), sn(e, a);
    }
  });
}
function Sa(e, t, n, o, r) {
  if (e.preventDefault(), !C.document || T.canvas.getBoundingClientRect().width === 0 || C.drag && C.drag.pointerId !== e.pointerId || o === "resize" && !Ga()) return;
  Je();
  const s = T.canvas;
  if (C.drag = {
    ids: t.map(({ layer: a }) => a.id),
    mode: o,
    handle: r,
    startX: e.clientX,
    startY: e.clientY,
    pointerId: e.pointerId,
    capture: s,
    project: C.project,
    version: Oe(C.document),
    generation: ++uc,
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
  }, !j0(C.drag)) {
    Bt !== null && Tt(), nu(C.drag);
    const a = wt;
    !C.drag.previewActive && a && a.pending.then(() => {
      C.drag && wt === a && nu(C.drag);
    });
  }
  try {
    s.setPointerCapture?.(e.pointerId);
  } catch {
    e.isTrusted && Je();
  }
}
function j0(e) {
  return e.mode !== "move" || !C.document || rr === null || Bt !== Oe(C.document) ? !1 : (e.adoptedDelta = rr, e.previewActive = !0, vc(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0), !0);
}
function gc(e) {
  return !C.project || !C.document ? null : `${C.project}:${Oe(C.document)}:${[...e].sort().join(",")}`;
}
function kp() {
  const e = wt;
  if (wt = null, !!e) {
    e.baseUrl && !_n.includes(e.baseUrl) && URL.revokeObjectURL(e.baseUrl), e.selectionUrl && !_n.includes(e.selectionUrl) && URL.revokeObjectURL(e.selectionUrl);
    for (const t of e.items ?? []) _n.includes(t.url) || URL.revokeObjectURL(t.url);
  }
}
async function Ep(e) {
  const t = gc(e);
  if (!t || !C.project || !C.document) return;
  if (wt?.key === t) return wt.pending;
  kp();
  const n = C.project, o = Oe(C.document), r = ar(), s = {
    key: t,
    pending: Promise.resolve()
  };
  return wt = s, s.pending = Promise.all([
    Wn(es(n, o, r, { exclude: e })),
    Wn(es(n, o, r, { only: e }))
  ]).then(([a, i]) => {
    if (wt !== s) {
      URL.revokeObjectURL(a), URL.revokeObjectURL(i);
      return;
    }
    s.baseUrl = a, s.selectionUrl = i;
  }).catch(() => {
    wt === s && (wt = null);
  }), s.pending;
}
function nu(e) {
  if (e.mode === "resize") {
    is(e);
    return;
  }
  const t = wt;
  if (e.previewActive || t?.key !== gc(e.ids) || !t.baseUrl || !t.selectionUrl) return;
  const n = document.createElement("img");
  n.id = "drag-preview-base", n.className = "drag-preview-image", n.alt = "", n.src = t.baseUrl;
  const o = document.createElement("img");
  o.id = "drag-preview-selection", o.className = "drag-preview-image drag-preview-selection", o.alt = "", o.src = t.selectionUrl, T.overlay.before(n, o), T.canvasImage.classList.add("drag-preview-hidden"), _n = [t.baseUrl, t.selectionUrl], e.previewActive = !0, vc(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0);
}
function Tt() {
  document.getElementById("drag-preview-base")?.remove(), document.getElementById("drag-preview-selection")?.remove(), document.querySelectorAll("[data-resize-preview-item]").forEach((e) => e.remove()), T.canvasImage.classList.remove("drag-preview-hidden");
  for (const e of _n) URL.revokeObjectURL(e);
  _n = [], Bt = null, rr = null, kp();
}
function as(e) {
  return e.handle?.length === 2 && e.origins.length === 1 && e.origins[0]?.layer.type === "image" ? !e.shift : e.shift;
}
function jr(e) {
  if (e.cancelled || e.generation !== uc || C.project !== e.project || !C.document || Oe(C.document) !== e.version) return !1;
  const t = Ve($e(C.document));
  return e.ids.every((n) => {
    const o = t.find((r) => r.layer.id === n);
    return o && st(o.layer) && mc(t, o.parent) !== null;
  });
}
function ei(e) {
  e.capture.hasPointerCapture?.(e.pointerId) && e.capture.releasePointerCapture(e.pointerId);
}
function Je() {
  const e = C.drag?.mode === "resize" ? C.drag : bn;
  e && (e.cancelled = !0, uc += 1, C.drag === e && (C.drag = null), bn = null, ei(e), Tt(), delete T.canvas.dataset.resizePreview, pt());
}
function Rp(e, t, n) {
  const o = Pw(
    e.bounds,
    e.origins.length === 1 ? e.origins[0].rotation : 0,
    e.handle ?? "se",
    t,
    n,
    { ratio: as(e), centre: e.alt },
    e.origins
  ), r = e.measurement;
  return o && r?.height !== void 0 && r.width === o.width && r.epoch === e.epoch && !as(e) && (o.y += (o.height - r.height) / 2, o.height = r.height), o && Object.values(o).every(Number.isFinite) ? o : null;
}
function Np(e, t) {
  return e.origins.map((n) => ({ origin: n, next: e.origins.length === 1 ? t : op(
    { x: n.absoluteX, y: n.absoluteY, width: n.width, height: n.height },
    e.bounds,
    t,
    !0
  ) }));
}
function k0(e, t) {
  const n = e.origins[0];
  if (e.origins.length !== 1 || n?.layer.type !== "text" || as(e) || e.handle !== "e" && e.handle !== "w" || t.width === e.bounds.width || e.measurement?.width === t.width && e.measurement.epoch === e.epoch) return;
  const o = { width: t.width, epoch: e.epoch, pending: Promise.resolve(), height: void 0 };
  e.measurement = o, o.pending = Qf(e.project, n.id, t.width).then((r) => {
    if (!jr(e) || e.measurement !== o || e.epoch !== o.epoch || as(e)) return;
    const s = Math.max(1, Math.ceil(r.height));
    Number.isFinite(s) && (o.height = s, C.drag === e && Gs(e));
  }).catch(() => {
  });
}
function Uo(e) {
  (e.previewActive || Bt !== null || document.querySelector(".drag-preview-image")) && Tt(), e.previewActive = !1, T.canvas.dataset.resizePreview = "handles-only";
}
function is(e) {
  if (!C.document || e.cancelled || !jr(e)) return;
  const t = e.next, n = Aw(C.document, e.ids), o = t ? Np(e, t) : [], r = o.some(({ origin: u, next: f }) => [
    { x: u.absoluteX, y: u.absoluteY, width: u.width, height: u.height },
    f
  ].some((h) => {
    const d = ns({ ...h, rotation: u.rotation });
    return d.x < 0 || d.y < 0 || d.x + d.width > C.document.canvas.width || d.y + d.height > C.document.canvas.height;
  })), s = T.canvasImage.getBoundingClientRect(), a = s.width === C.document.canvas.width && s.height === C.document.canvas.height;
  if (!t || !n || r || !a) {
    Uo(e);
    return;
  }
  const i = wt;
  if (!i || i.key !== gc(e.ids) || !i.baseUrl) {
    Uo(e), Ep(e.ids).then(() => {
      C.drag === e && is(e);
    });
    return;
  }
  if (!i.items) {
    Uo(e), i.itemsPending ??= (async () => {
      const u = [];
      try {
        for (const f of n) u.push({ id: f.id, url: await Wn(es(e.project, e.version, ar(), { only: [f.id] })) });
        if (wt !== i) {
          for (const f of u) URL.revokeObjectURL(f.url);
          return;
        }
        i.items = u, C.drag === e && is(e);
      } catch {
        for (const f of u) URL.revokeObjectURL(f.url);
      }
    })();
    return;
  }
  const l = i.items.map((u) => {
    const f = o.find(({ origin: h }) => h.id === u.id);
    return Iw(
      f.origin.layer,
      { x: f.origin.absoluteX, y: f.origin.absoluteY, width: f.origin.width, height: f.origin.height },
      f.next
    );
  });
  if (l.some((u) => !u)) {
    Uo(e);
    return;
  }
  if (!e.previewActive) {
    const u = document.createElement("img");
    u.id = "drag-preview-base", u.className = "drag-preview-image", u.alt = "", u.src = i.baseUrl, u.style.objectFit = "contain", T.overlay.before(u);
    for (const f of i.items) {
      const h = document.createElement("img");
      h.className = "drag-preview-image drag-preview-selection", h.dataset.resizePreviewItem = f.id, h.alt = "", h.src = f.url, h.style.objectFit = "contain", T.overlay.before(h);
    }
    T.canvasImage.classList.add("drag-preview-hidden"), _n = [i.baseUrl, ...i.items.map((f) => f.url)], e.previewActive = !0;
  }
  for (let u = 0; u < i.items.length; u += 1) {
    const f = document.querySelector(`[data-resize-preview-item="${CSS.escape(i.items[u].id)}"]`), h = l[u];
    f.style.transformOrigin = "0 0", f.style.transform = `matrix(${h[0]},${h[1]},${h[2]},${h[3]},${h[4] * s.width / C.document.canvas.width},${h[5] * s.height / C.document.canvas.height})`;
  }
  T.canvas.dataset.resizePreview = "items";
}
function Gs(e) {
  if (!jr(e)) {
    Je();
    return;
  }
  const t = Rp(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0);
  if (e.invalid = t === null, e.next = t ?? void 0, !t) {
    Uo(e);
    return;
  }
  k0(e, t);
  const n = T.overlay.querySelector(".handle-box");
  n && C.document && (n.style.left = `${t.x / C.document.canvas.width * 100}%`, n.style.top = `${t.y / C.document.canvas.height * 100}%`, n.style.width = `${t.width / C.document.canvas.width * 100}%`, n.style.height = `${t.height / C.document.canvas.height * 100}%`), is(e);
}
function vc(e, t, n) {
  if (e.mode === "resize") {
    Gs(e);
    return;
  }
  if (!C.document || !e.previewActive) return;
  const o = document.getElementById("drag-preview-selection");
  if (!o) return;
  const r = C.document.canvas;
  if (o.style.transformOrigin = "0 0", e.mode === "move")
    o.style.transform = `translate(${((e.adoptedDelta?.x ?? 0) + t) / r.width * 100}%, ${((e.adoptedDelta?.y ?? 0) + n) / r.height * 100}%)`;
  else {
    const s = T.canvas.getBoundingClientRect(), a = s.left + (e.bounds.x + e.bounds.width / 2) / r.width * s.width, i = s.top + (e.bounds.y + e.bounds.height / 2) / r.height * s.height, l = Math.atan2(e.startY - i, e.startX - a), u = Math.atan2(e.startY + n / Qt() - i, e.startX + t / Qt() - a);
    o.style.transformOrigin = `${(e.bounds.x + e.bounds.width / 2) / r.width * 100}% ${(e.bounds.y + e.bounds.height / 2) / r.height * 100}%`, o.style.transform = `rotate(${(u - l) * 180 / Math.PI}deg)`;
  }
}
function Qt() {
  const e = T.canvas.getBoundingClientRect();
  return C.document && e.width !== 0 ? C.document.canvas.width / e.width : 1;
}
function Tp(e) {
  const t = C.drag;
  if (t?.mode !== "resize") return !1;
  if (e.key === "Escape")
    return e.preventDefault(), Je(), !0;
  if (e.key !== "Shift" && e.key !== "Alt") return !1;
  const n = e.key === "Shift" ? e.type === "keydown" : e.shiftKey, o = e.key === "Alt" ? e.type === "keydown" : e.altKey;
  return (n !== t.shift || o !== t.alt) && (t.shift = n, t.alt = o, t.epoch += 1, t.measurement = void 0, Gs(t)), !0;
}
window.addEventListener("pointermove", (e) => {
  const t = C.drag;
  if (!t || !C.document || e.pointerId !== t.pointerId) return;
  let n = (e.clientX - t.startX) * Qt(), o = (e.clientY - t.startY) * Qt();
  T.overlay.querySelectorAll(".smart-guide").forEach((s) => s.remove()), t.mode === "move" && ({ dx: n, dy: o } = E0(n, o, t.bounds, t.ids, Qt())), t.mode === "resize" && (t.shift !== e.shiftKey || t.alt !== e.altKey) && (t.shift = e.shiftKey, t.alt = e.altKey, t.epoch += 1, t.measurement = void 0), t.lastDelta = { x: n, y: o }, vc(t, n, o);
  const r = T.overlay.querySelector(".handle-box");
  if (r) {
    if (t.mode === "move")
      r.style.left = `${(t.bounds.x + n) / C.document.canvas.width * 100}%`, r.style.top = `${(t.bounds.y + o) / C.document.canvas.height * 100}%`;
    else if (t.mode === "rotate") {
      const s = T.canvas.getBoundingClientRect(), a = s.left + (t.bounds.x + t.bounds.width / 2) / C.document.canvas.width * s.width, i = s.top + (t.bounds.y + t.bounds.height / 2) / C.document.canvas.height * s.height, l = (Math.atan2(e.clientY - i, e.clientX - a) - Math.atan2(t.startY - i, t.startX - a)) * 180 / Math.PI;
      r.style.transform = `rotate(${(t.origins.length === 1 ? t.origins[0].rotation : 0) + l}deg)`;
    }
  }
});
window.addEventListener("pointerup", async (e) => {
  const t = C.drag;
  if (!t || e.pointerId !== t.pointerId) return;
  if (t.mode === "resize") {
    if ((t.shift !== e.shiftKey || t.alt !== e.altKey) && (t.shift = e.shiftKey, t.alt = e.altKey, t.epoch += 1, t.measurement = void 0), t.lastDelta = { x: (e.clientX - t.startX) * Qt(), y: (e.clientY - t.startY) * Qt() }, Gs(t), C.drag = null, bn = t, ei(t), await t.measurement?.pending, !jr(t) || t.invalid) {
      bn === t && Je();
      return;
    }
    const r = Rp(t, t.lastDelta.x, t.lastDelta.y);
    if (!r) {
      Je();
      return;
    }
    if (r.x === t.bounds.x && r.y === t.bounds.y && r.width === t.bounds.width && r.height === t.bounds.height) {
      bn = null, Tt(), pt();
      return;
    }
    const s = [];
    for (const { origin: a, next: i } of Np(t, r)) {
      const l = i.x - a.absoluteX, u = i.y - a.absoluteY;
      (l !== 0 || u !== 0) && s.push({ op: "move", id: a.id, dx: l, dy: u }), (i.width !== a.width || i.height !== a.height) && s.push({ op: "resize", id: a.id, width: i.width, height: i.height });
    }
    if (bn = null, !s.length) {
      Tt(), pt();
      return;
    }
    Bt = t.previewActive ? t.version + 1 : null, rr = null, await xt("resize selection", s, t), delete T.canvas.dataset.resizePreview;
    return;
  }
  C.drag = null, ei(t);
  const n = Math.round(t.lastDelta?.x ?? (e.clientX - t.startX) * Qt()), o = Math.round(t.lastDelta?.y ?? (e.clientY - t.startY) * Qt());
  if (n === 0 && o === 0) {
    Bt === null && Tt();
    return;
  }
  if (Bt = Oe(C.document) + 1, rr = t.mode === "move" ? { x: (t.adoptedDelta?.x ?? 0) + n, y: (t.adoptedDelta?.y ?? 0) + o } : null, t.mode === "move")
    xt("move selection", t.ids.map((r) => ({ op: "move", id: r, dx: n, dy: o })));
  else {
    const r = T.canvas.getBoundingClientRect(), s = r.left + (t.bounds.x + t.bounds.width / 2) / C.document.canvas.width * r.width, a = r.top + (t.bounds.y + t.bounds.height / 2) / C.document.canvas.height * r.height, i = (Math.atan2(e.clientY - a, e.clientX - s) - Math.atan2(t.startY - a, t.startX - s)) * 180 / Math.PI;
    xt("rotate selection", t.origins.map((l) => ({ op: "rotate", id: l.id, degrees: Math.round((l.rotation + i) * 10) / 10 })));
  }
});
window.addEventListener("pointercancel", (e) => {
  C.drag?.pointerId === e.pointerId && Je();
});
window.addEventListener("lostpointercapture", (e) => {
  C.drag?.pointerId === e.pointerId && Je();
}, !0);
window.addEventListener("blur", Je);
function E0(e, t, n, o, r) {
  if (!C.document) return { dx: e, dy: t };
  const s = 6 * r, a = Ve($e(C.document));
  let i = n;
  if (o.length === 1) {
    const v = a.find(({ layer: O }) => O.id === o[0]), P = v ? ir(a, v.parent) : null;
    v && P && (i = ns({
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
  ], f = [0, C.document.canvas.width / 2, C.document.canvas.width], h = [0, C.document.canvas.height / 2, C.document.canvas.height], d = [];
  for (const { layer: v, parent: P } of a) {
    if (o.includes(v.id)) continue;
    const O = ir(a, P);
    if (!O) continue;
    const $ = ns({
      x: v.transform.x + O.x,
      y: v.transform.y + O.y,
      width: v.transform.width,
      height: v.transform.height,
      rotation: v.transform.rotation ?? 0
    });
    d.push({
      left: $.x,
      right: $.x + $.width,
      top: $.y,
      bottom: $.y + $.height
    }), f.push($.x, $.x + $.width / 2, $.x + $.width), h.push($.y, $.y + $.height / 2, $.y + $.height);
  }
  const m = (v, P) => {
    let O = null;
    for (const $ of v) for (const _ of P) {
      const z = _ - $;
      Math.abs(z) <= s && (!O || Math.abs(z) < Math.abs(O.delta)) && (O = { delta: z, target: _ });
    }
    return O;
  }, g = m(l, f), b = m(u, h);
  g && (e += g.delta, io("vertical", g.target)), b && (t += b.delta, io("horizontal", b.target));
  const x = i.x + e, w = x + i.width, k = d.filter((v) => v.right <= x + s).sort((v, P) => P.right - v.right)[0], S = d.filter((v) => v.left >= w - s).sort((v, P) => v.left - P.left)[0];
  if (k && S) {
    const P = k.right + (S.left - k.right - i.width) / 2 - x;
    Math.abs(P) <= s && (e += P, io("vertical", k.right), io("vertical", S.left));
  }
  const j = i.y + t, R = j + i.height, N = d.filter((v) => v.bottom <= j + s).sort((v, P) => P.bottom - v.bottom)[0], A = d.filter((v) => v.top >= R - s).sort((v, P) => v.top - P.top)[0];
  if (N && A) {
    const P = N.bottom + (A.top - N.bottom - i.height) / 2 - j;
    Math.abs(P) <= s && (t += P, io("horizontal", N.bottom), io("horizontal", A.top));
  }
  return { dx: e, dy: t };
}
function io(e, t) {
  if (!C.document) return;
  const n = document.createElement("div");
  n.className = `smart-guide ${e}`, e === "vertical" ? n.style.left = `${t / C.document.canvas.width * 100}%` : n.style.top = `${t / C.document.canvas.height * 100}%`, T.overlay.append(n);
}
function kr() {
  if (!C.document) return [];
  const e = Ve($e(C.document));
  return e.flatMap(({ layer: t, parent: n }) => {
    if (!C.selection.includes(t.id)) return [];
    const o = ir(e, n);
    return o ? [{
      layer: t,
      x: t.transform.x + o.x,
      y: t.transform.y + o.y,
      width: t.transform.width,
      height: t.transform.height
    }] : [];
  });
}
function R0(e = kr()) {
  if (e.length === 0) return null;
  if (e.length === 1) {
    const t = e[0];
    return { x: t.x, y: t.y, width: t.width, height: t.height };
  }
  return rc(e.map((t) => ({
    x: t.x,
    y: t.y,
    width: t.width,
    height: t.height,
    rotation: t.layer.transform.rotation ?? 0
  })));
}
function Pp(e = kr()) {
  return e.length === 0 ? null : rc(e.map((t) => ({
    x: t.x,
    y: t.y,
    width: t.width,
    height: t.height,
    rotation: t.layer.transform.rotation ?? 0
  })));
}
function Mo() {
  if (!C.document) return;
  const e = wp(), t = C.zoom ?? e;
  T.canvas.style.width = `${Math.max(1, Math.round(C.document.canvas.width * t))}px`, T.canvas.style.height = `${Math.max(1, Math.round(C.document.canvas.height * t))}px`, T.zoomValue.textContent = C.zoom === null ? y("canvas.zoomFit") : `${ke(Math.round(t * 100))}%`, T.zoomValue.title = C.zoom === null ? y("canvas.zoomFitPercent", { percent: ke(Math.round(e * 100)) }) : y("canvas.zoomResetFit");
}
function N0() {
  const e = T.stageViewport.getBoundingClientRect();
  return {
    x: e.left + T.stageViewport.clientLeft + T.stageViewport.clientWidth / 2,
    y: e.top + T.stageViewport.clientTop + T.stageViewport.clientHeight / 2
  };
}
function Er(e, t = N0()) {
  const n = T.canvas.getBoundingClientRect(), o = n.width > 0 ? (t.x - n.left) / n.width : 0.5, r = n.height > 0 ? (t.y - n.top) / n.height : 0.5;
  if (C.zoom = e === null ? null : Math.min(4, Math.max(0.1, e)), Mo(), hc(), C.zoom === null) {
    T.stageViewport.scrollLeft = 0, T.stageViewport.scrollTop = 0;
    return;
  }
  if (n.width <= 0 || n.height <= 0) return;
  const s = T.canvas.getBoundingClientRect();
  T.stageViewport.scrollLeft += s.left + o * s.width - t.x, T.stageViewport.scrollTop += s.top + r * s.height - t.y;
}
function So(e) {
  if (!C.document || !st(e)) return;
  T.overlay.querySelector(".inline-text-editor")?.remove();
  const t = Ve($e(C.document)), n = t.find(({ layer: i }) => i.id === e.id), o = ir(t, n?.parent ?? null);
  if (!o) return;
  const r = document.createElement("textarea");
  r.className = "inline-text-editor", r.value = e.text, r.setAttribute("aria-label", y("canvas.editText")), r.dataset.i18nAttr = "aria-label:canvas.editText", r.style.left = `${(e.transform.x + o.x) / C.document.canvas.width * 100}%`, r.style.top = `${(e.transform.y + o.y) / C.document.canvas.height * 100}%`, r.style.width = `${e.transform.width / C.document.canvas.width * 100}%`, r.style.height = `${e.transform.height / C.document.canvas.height * 100}%`, r.style.transformOrigin = "center", r.style.transform = `rotate(${e.transform.rotation ?? 0}deg)`, r.style.fontFamily = e.fontFamily, r.style.fontSize = `${Math.max(12, e.fontSize * (T.canvas.getBoundingClientRect().width / C.document.canvas.width))}px`, r.style.lineHeight = String(e.lineHeight ?? 1.2), r.style.textAlign = e.align ?? "left", r.style.color = Jx(e.color) ?? "#000000", T.overlay.append(r), C.editingText = { id: e.id, original: e.text }, r.focus(), r.select();
  let s = !1;
  const a = (i) => {
    if (s) return;
    s = !0;
    const l = r.value;
    r.remove(), C.editingText = null, i && l !== e.text ? se("edit text", { op: "update", id: e.id, text: l }) : pt();
  };
  r.addEventListener("keydown", (i) => {
    i.key === "Escape" ? (i.preventDefault(), a(!1)) : i.key === "Enter" && (i.ctrlKey || i.metaKey) && (i.preventDefault(), a(!0));
  }), r.addEventListener("blur", () => a(!0));
}
function yc(e) {
  ii(() => T0(e));
}
function T0(e) {
  for (const r of Ca) r();
  Ca = [];
  const t = kr(), n = R0(t);
  if (!n || e.length === 0) return;
  const o = [
    ["X", n.x, "x"],
    ["Y", n.y, "y"],
    ["W", n.width, "width"],
    ["H", n.height, "height"],
    ["°", e.length === 1 ? e[0]?.transform.rotation ?? 0 : 0, "rotation"]
  ];
  for (const [r, s, a] of o) {
    const i = ut(T.positionFields, {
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
            const f = a === "x" ? u - n.x : 0, h = a === "y" ? u - n.y : 0;
            xt("position selection", e.map((d) => ({ op: "move", id: d.id, dx: f, dy: h })));
          } else if (a === "rotation" && e[0])
            se("rotate layer", { op: "rotate", id: e[0].id, degrees: u });
          else {
            if (a === "width" && e.length === 1 && e[0]?.type === "text" && C.project)
              try {
                const d = await Qf(C.project, e[0].id, u);
                xt("resize text box", [{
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
            }, h = [];
            for (const d of t) {
              const m = t.length === 1 ? {
                x: d.x,
                y: d.y,
                width: a === "width" ? f.width : d.width,
                height: a === "height" ? f.height : d.height
              } : op(d, n, f), g = m.x - d.x, b = m.y - d.y;
              (g || b) && h.push({ op: "move", id: d.layer.id, dx: g, dy: b }), h.push({
                op: "resize",
                id: d.layer.id,
                width: m.width,
                height: m.height
              });
            }
            xt("resize selection", h);
          }
      }
    });
    Ca.push(i);
  }
}
let Ca = [];
function qn(e) {
  const t = e ?? !li();
  if (ch(t), !t) return;
  yc(Ft());
  const o = T.inspector.querySelector(".position-button")?.getBoundingClientRect(), r = T.inspector.getBoundingClientRect().left + 8, s = T.structure.getBoundingClientRect().left, a = (o?.right ?? r + 320) - 320;
  T.positionPopover.style.left = `${Math.max(r, Math.min(s - 332, a))}px`, T.positionPopover.style.top = `${Math.min(window.innerHeight - 520, (o?.bottom ?? 100) + 8)}px`, T.positionPopover.querySelector("[data-canvas-anchor]")?.focus();
}
const Ap = "assemblash-layer-clipboard-v1";
function cs() {
  if (!C.project || !C.document || C.selection.length === 0) return !1;
  const e = Ve($e(C.document)), t = new Set(C.selection), n = e.filter(({ layer: o, parent: r }) => t.has(o.id) && (!r || !t.has(r))).map(({ layer: o }) => structuredClone(o));
  return sessionStorage.setItem(Ap, JSON.stringify({ project: C.project, layers: n })), ve(Et("editor.copiedLayers", n.length)), n.length > 0;
}
function Ip() {
  if (!C.project) return null;
  try {
    const e = JSON.parse(sessionStorage.getItem(Ap) ?? "null");
    return e?.project === C.project && Array.isArray(e.layers) ? e.layers : null;
  } catch {
    return null;
  }
}
function Mp() {
  const e = Ip();
  if (!e || !C.project) {
    ve(y("editor.nothingToPaste"), "error");
    return;
  }
  xt("paste layers", [{
    op: "insertLayerTree",
    sourceProject: C.project,
    layers: e,
    position: { at: "root" },
    offsetX: 20,
    offsetY: 20
  }]);
}
function lr(e = "delete selection") {
  const t = Ft();
  t.length === 0 || t.some((n) => !st(n)) || xt(e, t.map((n) => ({ op: "delete", id: n.id })));
}
function Or(e) {
  if (!C.document || C.selection.length !== 1) return;
  const t = C.selection[0], n = Ve($e(C.document)), o = n.find(({ layer: u }) => u.id === t);
  if (!o || !st(o.layer)) return;
  const r = o.parent ? n.find(({ layer: u }) => u.id === o.parent)?.layer : null, s = r?.type === "group" ? r.children ?? [] : $e(C.document), a = s.findIndex((u) => u.id === t);
  let i = a;
  if (e === "front" && (i = s.length - 1), e === "forward" && (i = Math.min(s.length - 1, a + 1)), e === "backward" && (i = Math.max(0, a - 1)), e === "back" && (i = 0), i === a) return;
  const l = o.parent ? { at: "in", parent: o.parent, index: i } : { at: "root", index: i };
  se(`send ${e}`, { op: "reorder", id: t, to: l });
}
function ur(e, t) {
  const n = Ft(), o = n.length > 0 && n.every(st), r = n.length === 1 ? n[0] : null, s = [], a = (l, u, f, h = !1) => {
    s.push({ kind: "item", key: l, icon: u, disabled: h, run: f });
  }, i = () => {
    s.push({ kind: "separator" });
  };
  r?.type === "text" && (a("context.editText", "ph-pencil-simple", () => So(r), !o), i()), a("context.cut", "ph-scissors", () => {
    cs() && lr("cut layers");
  }, !o), a("context.copy", "ph-copy", () => {
    cs();
  }, n.length === 0), a("context.paste", "ph-clipboard-text", Mp, !Ip()), a("context.duplicate", "ph-copy-simple", () => {
    xt("duplicate", n.map((l) => ({ op: "duplicate", id: l.id })));
  }, !o), a("context.delete", "ph-trash", lr, !o), i(), a("context.bringFront", "ph-arrow-line-up", () => Or("front"), !r || !o), a("context.bringForward", "ph-arrow-up", () => Or("forward"), !r || !o), a("context.sendBackward", "ph-arrow-down", () => Or("backward"), !r || !o), a("context.sendBack", "ph-arrow-line-down", () => Or("back"), !r || !o), i(), a("context.group", "ph-stack", () => {
    se("group", { op: "group", ids: n.map((l) => l.id) });
  }, n.length < 2 || !o), a("context.ungroup", "ph-stack-minus", () => {
    r && se("ungroup", { op: "ungroup", id: r.id });
  }, r?.type !== "group" || !o), a(r?.locked ? "context.unlock" : "context.lock", r?.locked ? "ph-lock-open" : "ph-lock", () => {
    r && se(r.locked ? "unlock layer" : "lock layer", { op: "setLocked", id: r.id, locked: !r.locked });
  }, !r || xo(r, !0) !== null), a(r?.visible === !1 ? "context.show" : "context.hide", r?.visible === !1 ? "ph-eye" : "ph-eye-slash", () => {
    r && se(r.visible === !1 ? "show layer" : "hide layer", { op: "setVisible", id: r.id, visible: r.visible === !1 });
  }, !r || !o), a("context.rename", "ph-pencil-simple", () => {
    if (!r) return;
    Lo("layers");
    const l = T.layers.querySelector(`[data-id="${CSS.escape(r.id)}"]`);
    l && (l.focus(), l.dispatchEvent(new KeyboardEvent("keydown", { key: "F2", bubbles: !0 })));
  }, !r || !o), i(), a("context.alignLeft", "ph-align-left-simple", () => co("left"), !o), a("context.alignHorizontalCenters", "ph-align-center-horizontal", () => co("centerHorizontal"), !o), a("context.alignRight", "ph-align-right-simple", () => co("right"), !o), a("context.alignTop", "ph-align-top-simple", () => co("top"), !o), a("context.alignVerticalMiddles", "ph-align-center-vertical", () => co("centerVertical"), !o), a("context.alignBottom", "ph-align-bottom-simple", () => co("bottom"), !o), a("context.distributeHorizontally", "ph-columns", () => {
    se("distribute horizontally", { op: "distribute", ids: n.map((l) => l.id), axis: "horizontal" });
  }, !o || n.length < 3), a("context.distributeVertically", "ph-rows", () => {
    se("distribute vertically", { op: "distribute", ids: n.map((l) => l.id), axis: "vertical" });
  }, !o || n.length < 3), Cn.open(s, e, t);
}
function co(e) {
  if (!C.document) return;
  const t = Ft(), n = t.map((a) => a.id);
  if (t.length !== 1) {
    se("align selection", { op: "align", ids: n, edge: e });
    return;
  }
  const o = Pp(kr());
  if (!o) return;
  let r = 0, s = 0;
  e === "left" && (r = -o.x), e === "centerHorizontal" && (r = C.document.canvas.width / 2 - (o.x + o.width / 2)), e === "right" && (r = C.document.canvas.width - (o.x + o.width)), e === "top" && (s = -o.y), e === "centerVertical" && (s = C.document.canvas.height / 2 - (o.y + o.height / 2)), e === "bottom" && (s = C.document.canvas.height - (o.y + o.height)), (r !== 0 || s !== 0) && se("align layer to canvas", { op: "move", id: t[0].id, dx: r, dy: s });
}
function Dp(e) {
  Je(), Pe("open", () => Cc(e));
}
const bc = /* @__PURE__ */ new Map();
function wc(e) {
  return e.record.state.document?.name ?? bc.get(e.id) ?? e.id;
}
const P0 = mx({
  activate: (e) => {
    ge.active?.id !== e && (Je(), Pe("switch tab", () => Cc(e)));
  },
  close: (e) => {
    Je(), Pe("close tab", () => I0(e));
  },
  move: (e, t) => {
    ge.move(e, t) && (Dt(), on());
  }
}, G("project-tabs-root"));
function Dt() {
  P0.setTabs(ge.all.map((e) => ({
    id: e.id,
    name: wc(e),
    active: e === ge.active,
    changed: e.changed,
    group: e.group,
    thumbnail: e.group ? e.record.thumbnail : null
  })));
}
function xc(e) {
  e.record.thumbnail && URL.revokeObjectURL(e.record.thumbnail), e.record.thumbnail = null;
}
function Sc(e) {
  e.group && Pe("tab thumbnail", async () => {
    if (!(!e.group || !ge.all.includes(e)))
      try {
        const t = await Wn(Yf(e.id));
        if (!e.group || !ge.all.includes(e)) {
          URL.revokeObjectURL(t);
          return;
        }
        xc(e), e.record.thumbnail = t, Dt();
      } catch (t) {
        console.error(`could not read the thumbnail of ${e.id}`, t);
      }
  });
}
async function A0(e) {
  const n = (await Kb(e)).pages.map((s) => s.project), o = cx(n, ge.all.map((s) => s.id));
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
    for (const s of o.toOpen) r.push([s, await Io(s)]);
  } catch (s) {
    for (const [a] of r) await Xf(a).catch(() => !1);
    throw s;
  }
  Js();
  for (const [s, a] of r) {
    const { entry: i } = ge.open(s, () => cc(s));
    i.record.state.document = a;
  }
  ge.arrange(o.order), ge.setGroup(e, o.pages), Dt(), on(), await Co(ge.find(o.pages[0]));
  for (const s of o.pages) {
    const a = ge.find(s);
    a && Sc(a);
  }
  ve(y("pageSets.opened", { set: e, count: o.pages.length }));
}
function on() {
  Lb(ge.serialize()).catch((e) => {
    console.error("could not save the open tabs", e);
  });
}
function Js() {
  const e = ge.active;
  if (!e) return;
  const t = e.record;
  Je(), t.scroll = { left: T.stageViewport.scrollLeft, top: T.stageViewport.scrollTop }, t.layerQuery = sr, t.historySnapshot = xr, t.activeDock = Sr, t.addSection = T.addPanel.classList.contains("collapsed") ? null : kc, t.templateDraft = zt.draft(), C.drag = null, Cn.close(), qn(!1), Tt(), Op(), Ja++, Za++, Qa++, hn.clear(), e.group && Sc(e);
}
function Op() {
  const e = T.canvasImage.src;
  T.canvasImage.removeAttribute("src"), delete T.canvasImage.dataset.previewName, e.startsWith("blob:") && URL.revokeObjectURL(e), fc = null;
}
function go(e) {
  ge.activate(e?.id ?? null);
  const t = e?.record;
  if (C = t?.state ?? ic(null), sr = t?.layerQuery ?? "", xr = t?.historySnapshot ?? null, Sr = t?.activeDock ?? "layers", Ks.setCurrentProject(e?.id ?? null), t && t.addSection !== void 0) {
    if (t.addSection === null) Oo();
    else if (t.addSection !== kc || T.addPanel.classList.contains("collapsed")) {
      const n = ni.find(([o]) => o === t.addSection);
      n && Do(n[0], n[2]);
    }
  }
  Dt();
}
async function Cc(e) {
  const t = ge.active;
  if (t && t.id === e) {
    C.selection = [], Tt(), await ti();
    return;
  }
  if (Js(), e === null) {
    go(null), Yo(), on();
    return;
  }
  const n = ge.find(e);
  if (n) {
    await Co(n), on();
    return;
  }
  const { entry: o } = ge.open(e, () => cc(e));
  try {
    go(o), await ti();
  } catch (r) {
    throw ge.close(o.id), go(null), t && ge.has(t.id) ? await Co(t).catch(() => Yo()) : Yo(), r;
  }
  Dt(), on();
}
async function Co(e) {
  go(e);
  const t = e.record;
  if (!C.document) {
    await ti(t.templateDraft);
    return;
  }
  try {
    await He();
  } catch (n) {
    throw Xn(C.document), n;
  }
  Mo(), T.stageViewport.scrollLeft = t.scroll.left, T.stageViewport.scrollTop = t.scroll.top, await zt.projectChanged(t.templateDraft), jc(), Dt(), ve(y("projects.opened", { name: wc(e) }));
}
async function I0(e) {
  const t = ge.find(e);
  if (!t) return;
  const n = wc(t), o = ge.active === t;
  o && Js();
  const { next: r } = ge.close(e);
  xc(t), Dt(), on(), o && await Ur?.catch(() => {
  }), await Xf(e), o && (r ? await Co(r) : (go(null), Yo())), ve(y("tabs.closed", { name: n }));
}
async function M0(e) {
  const t = ge.find(e);
  if (!t) return;
  const n = ge.active === t;
  n && Js();
  const { next: o } = ge.close(e);
  xc(t), n && (o ? await Co(o) : (go(null), Yo())), Dt(), on();
}
async function D0(e) {
  let t;
  try {
    t = ax(await Ob());
  } catch (o) {
    console.error("could not read the open tabs", o);
    return;
  }
  for (const o of t.projects)
    if (!(!e.has(o) || ge.has(o)))
      try {
        const r = await Io(o), { entry: s } = ge.open(o, () => cc(o));
        s.record.state.document = r;
      } catch (r) {
        console.error(`could not restore the tab of ${o}`, r);
      }
  if (ge.size === 0) return;
  const n = ge.find(t.active) ?? ge.all[0];
  try {
    await Co(n);
  } catch (o) {
    sn("open", o);
  }
  Dt(), on();
}
function jc() {
  T.renameProject.disabled = !C.project, T.duplicateProject.disabled = !C.project, T.deleteProject.disabled = !C.project, T.reload.disabled = !C.project;
}
async function ti(e = null) {
  try {
    await He();
  } catch (t) {
    const n = t instanceof Be ? t.details : null, o = n && typeof n.pid == "number" ? n.pid : null;
    if (!(t instanceof Be) || t.code !== "projectLocked" || o === null || !C.project)
      throw t;
    const r = bc.get(C.project) ?? C.project;
    if (!window.confirm(y("projects.recoverLockConfirm", { pid: o, tab: r }))) throw t;
    await Db(C.project, o), await He(), ve(y("projects.recovered"));
  }
  if (await zt.projectChanged(e), jc(), Dt(), ve(y("projects.opened", { name: C.document?.name ?? C.project ?? "" })), C.project)
    try {
      const t = await Tb(C.project);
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
T.reload.addEventListener("click", () => {
  Pe("reload", async () => {
    await He(), ve(y("projects.refreshed"));
  });
});
T.newProject.addEventListener("click", () => a0.open());
T.emptyCreate.addEventListener("click", () => T.newProject.click());
T.agents.addEventListener("click", () => {
  gp.open();
});
const ni = [
  ["add-text-section", "toolbar.textButton", T.addText],
  ["add-shape-section", "toolbar.elementsButton", T.addShape],
  ["add-upload-section", "toolbar.uploadsButton", T.addImage],
  ["add-template-section", "toolbar.templatesButton", T.templatesToggle],
  ["add-fonts-section", "toolbar.fontsButton", T.selectTool]
];
function Lp(e) {
  for (const t of [T.selectTool, T.addText, T.addShape, T.addImage, T.templatesToggle]) {
    const n = t === e;
    t.classList.toggle("active", n), t.setAttribute("aria-pressed", String(n));
  }
}
let kc = null;
function Do(e = "add-text-section", t = T.addText) {
  kc = e, e !== "add-fonts-section" && wo.releaseSamples(), T.addPanel.classList.remove("collapsed"), T.structure.classList.remove("mobile-open"), T.dockToggle.setAttribute("aria-expanded", "false"), zt.setOpen(!1);
  const n = ni.find(([r]) => r === e)?.[1] ?? "toolbar.textButton";
  T.addPanelTitle.dataset.i18n = n, T.addPanelTitle.textContent = y(n);
  for (const [r] of ni) {
    const s = document.getElementById(r);
    s && (s.hidden = r !== e);
  }
  const o = e === "add-template-section";
  zt.setOpen(o && zt.isVisible()), T.openTemplates.hidden = o && zt.isVisible(), T.addPanel.scrollTop = 0, Lp(t);
}
function Oo() {
  wo.releaseSamples(), T.addPanel.classList.add("collapsed"), Lp(T.selectTool);
}
T.addPanelClose.addEventListener("click", Oo);
T.addText.addEventListener("click", () => Do("add-text-section", T.addText));
T.addShape.addEventListener("click", () => Do("add-shape-section", T.addShape));
T.addImage.addEventListener("click", () => Do("add-upload-section", T.addImage));
T.templatesToggle.addEventListener("click", () => Do("add-template-section", T.templatesToggle));
async function Ec(e = !1) {
  Do("add-fonts-section", T.selectTool), await wo.reload(), e && wo.focusInstall();
}
async function O0(e) {
  const n = (await uw())[0];
  if (!n) {
    ve(y("fonts.noneInstalled"), "error"), await Ec(!0);
    return;
  }
  if (!C.project || !C.document) return;
  const o = {
    plain: { text: "Add text", fontSize: 24, width: 460, height: 80 },
    heading: { text: "Add a heading", fontSize: 64, width: 600, height: 100 },
    subheading: { text: "Add a subheading", fontSize: 36, width: 520, height: 64 },
    body: { text: "Add body text", fontSize: 22, width: 460, height: 120 }
  }[e], r = {
    x: Math.round((C.document.canvas.width - o.width) / 2),
    y: Math.round((C.document.canvas.height - o.height) / 2),
    width: o.width,
    height: o.height
  }, a = (await Yn(
    C.project,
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
    Oe(C.document)
  )).created?.[0];
  a && (C.selection = [a]);
  const i = { plain: "text.plain", heading: "text.heading", subheading: "text.subheading", body: "text.body" }[e];
  ve(y("editor.addedText", { preset: y(i) })), await He();
  const l = dc();
  l?.type === "text" && So(l);
}
async function L0(e) {
  if (!C.project || !C.document) return;
  const t = {
    rect: { width: 320, height: 240 },
    ellipse: { width: 320, height: 240 },
    line: { width: 400, height: 24 }
  }[e], n = {
    x: Math.round((C.document.canvas.width - t.width) / 2),
    y: Math.round((C.document.canvas.height - t.height) / 2),
    width: t.width,
    height: t.height
  }, o = e === "line" ? { stroke: { color: pp, width: hp } } : { fill: lc }, r = e === "rect" ? { kind: "rect", cornerRadius: 0 } : { kind: e }, a = (await Yn(
    C.project,
    {
      op: "create",
      position: { at: "root" },
      transform: n,
      type: "shape",
      shape: r,
      ...o
    },
    Oe(C.document)
  )).created?.[0];
  a && (C.selection = [a]);
  const i = { rect: "shapes.rectangle", ellipse: "shapes.ellipse", line: "shapes.line" }[e];
  ve(y("editor.addedShape", { kind: y(i) })), await He();
}
async function $0(e) {
  if (!C.project || !C.document) return;
  const t = 320, n = 240, o = {
    x: Math.round((C.document.canvas.width - t) / 2),
    y: Math.round((C.document.canvas.height - n) / 2),
    width: t,
    height: n
  }, s = (await Yn(
    C.project,
    {
      op: "create",
      position: { at: "root" },
      transform: o,
      type: "shape",
      shape: { kind: "path", d: e },
      fill: lc
    },
    Oe(C.document)
  )).created?.[0];
  s && (C.selection = [s]), ve(y("editor.addedPath")), await He();
}
T.addPanel.addEventListener("click", (e) => {
  const t = e.target, o = t.closest("[data-text-preset]")?.dataset.textPreset;
  o && Pe(`add ${o}`, () => O0(o));
  const r = t.closest("[data-shape]")?.dataset.shape;
  (r === "rect" || r === "ellipse" || r === "line") && Pe(`add ${r}`, () => L0(r)), r === "path" && Cr("editor.addPathTitle", "editor.pathDataLabel", "editor.addPathButton", (s) => {
    Pe("add path", () => $0(s));
  });
});
T.undo.addEventListener("click", () => {
  Pe("undo", async () => {
    if (!C.project) return;
    const e = await Hb(C.project);
    ve(y("status.undoDone", { version: e.version })), await He();
  });
});
T.redo.addEventListener("click", () => {
  Pe("redo", async () => {
    if (!C.project) return;
    const e = await Ub(C.project);
    ve(y("status.redoDone", { version: e.version })), await He();
  });
});
T.exportButton.addEventListener("click", () => s0.open());
uh((e) => oi(
  e,
  e.type === "image/svg+xml" || e.name.toLowerCase().endsWith(".svg") ? "svg" : "image"
));
function $p(e, t) {
  return new Promise((n, o) => {
    un.enqueue({
      label: e,
      coalesceKey: null,
      run: async () => {
        try {
          await t(), n();
        } catch (r) {
          const s = r instanceof Be ? r.code === "malformedRequest" ? r.message : Ys(r) : String(r);
          o(new Error(s));
        }
      },
      onError: (r) => o(r instanceof Error ? r : new Error(String(r)))
    });
  });
}
G("open-generated").addEventListener("click", () => {
  if (!C.project) {
    ve(y("generated.needsProject"), "error");
    return;
  }
  mp.insert((e) => $p("insert generated layer", async () => {
    if (!C.project || !C.document) return;
    const t = await Bb(C.project, e, Oe(C.document));
    C.selection = [t.layer], ve(y("generated.addedVersion", { version: t.version })), await He();
  }));
});
function oi(e, t, n) {
  e && Pe(t === "svg" ? "add vector" : "add image", async () => {
    if (!(!C.project || !C.document)) {
      T.uploadFeedback.textContent = y("uploads.uploading", { name: e.name });
      try {
        const o = await oc(C.project, e), r = o.asset.mediaType === "image/svg+xml" || t === "svg", { width: s, height: a } = Tw(
          o.asset,
          C.document.canvas
        ), i = Math.round(n?.x ?? (C.document.canvas.width - s) / 2), l = Math.round(n?.y ?? (C.document.canvas.height - a) / 2), u = r ? {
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
        }, f = await Yn(
          C.project,
          u,
          o.version
        );
        f.created?.length && (C.selection = f.created), ve(y("uploads.addedVersion", { name: e.name, version: f.version })), T.uploadFeedback.textContent = y("uploads.added", { name: e.name }), await He();
      } catch (o) {
        throw T.uploadFeedback.textContent = y("uploads.failed", { name: e.name }), o;
      }
    }
  });
}
for (const e of ["dragenter", "dragover"])
  T.stageViewport.addEventListener(e, (t) => t.preventDefault());
T.stageViewport.addEventListener("drop", (e) => {
  e.preventDefault();
  const t = e.dataTransfer?.files[0];
  if (!t || !C.document) return;
  const n = T.canvas.getBoundingClientRect();
  if (e.clientX < n.left || e.clientX > n.right || e.clientY < n.top || e.clientY > n.bottom) {
    oi(t, t.type === "image/svg+xml" ? "svg" : "image");
    return;
  }
  const o = {
    x: (e.clientX - n.left) / n.width * C.document.canvas.width - 150,
    y: (e.clientY - n.top) / n.height * C.document.canvas.height - 100
  };
  oi(t, t.type === "image/svg+xml" ? "svg" : "image", o);
});
function Lo(e) {
  Sr = e, At();
}
T.historyShortcut.addEventListener("click", () => Lo("history"));
T.dockToggle.addEventListener("click", () => {
  const e = T.structure.classList.toggle("mobile-open");
  T.dockToggle.setAttribute("aria-expanded", String(e)), e && (Oo(), T.layersTab.focus());
});
T.selectTool.addEventListener("click", () => {
  C.document && (Oo(), zt.setOpen(!1), T.structure.classList.remove("mobile-open"), T.dockToggle.setAttribute("aria-expanded", "false"), T.canvas.focus());
});
T.positionClose.addEventListener("click", () => qn(!1));
T.positionPopover.addEventListener("click", (e) => {
  const t = e.target.closest(
    "[data-canvas-anchor], [data-layout]"
  ), n = t?.dataset.canvasAnchor;
  if (n && !t.disabled && C.selection.length > 0 && C.document) {
    const a = kr(), i = Pp(a);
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
    const f = [], h = u.horizontal === "left" ? 0 : u.horizontal === "right" ? C.document.canvas.width - i.width : (C.document.canvas.width - i.width) / 2, d = u.vertical === "top" ? 0 : u.vertical === "bottom" ? C.document.canvas.height - i.height : (C.document.canvas.height - i.height) / 2;
    for (const m of Ft())
      f.push({ op: "move", id: m.id, dx: h - i.x, dy: d - i.y });
    qn(!1), C0(`place layer ${t.title.toLowerCase()}`, f);
    return;
  }
  const o = t?.dataset.layout;
  if (!o || t.disabled || C.selection.length === 0) return;
  const r = [...C.selection];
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
  s && (qn(!1), se("arrange layers", s));
});
document.addEventListener("pointerdown", (e) => {
  const t = e.target;
  li() && !T.positionPopover.contains(t) && !T.inspector.contains(t) && qn(!1), Cn.isOpen() && !T.contextMenu.contains(t) && Cn.close();
});
T.openTemplates.addEventListener("click", () => {
  if (!zt.isVisible()) {
    ve(y("editor.noSlotsHint")), Oo(), Lo("properties"), window.matchMedia("(max-width: 1024px)").matches && (T.structure.classList.add("mobile-open"), T.dockToggle.setAttribute("aria-expanded", "true"));
    return;
  }
  zt.setOpen(!0), T.openTemplates.hidden = !0, T.templatesPanel.scrollIntoView({ block: "nearest" });
});
T.templatesClose.addEventListener("click", () => {
  zt.setOpen(!1), T.openTemplates.hidden = !1;
});
T.zoomOut.addEventListener("click", () => Er(Xs() / 1.2));
T.zoomIn.addEventListener("click", () => Er(Xs() * 1.2));
T.zoomValue.addEventListener("click", () => Er(null));
T.zoom100.addEventListener("click", () => Er(1));
T.stageViewport.addEventListener("wheel", (e) => {
  if (!(e.ctrlKey || e.metaKey)) return;
  e.preventDefault();
  const t = e.deltaMode === WheelEvent.DOM_DELTA_LINE ? e.deltaY * 16 : e.deltaMode === WheelEvent.DOM_DELTA_PAGE ? e.deltaY * T.stageViewport.clientHeight : e.deltaY, n = Math.exp(-t * Math.log(1.1) / 100);
  Er(Xs() * n, { x: e.clientX, y: e.clientY });
}, { passive: !1 });
function _p() {
  window.matchMedia("(max-width: 1024px)").matches ? (T.structure.classList.remove("mobile-open"), T.dockToggle.setAttribute("aria-expanded", "false"), wo.releaseSamples(), T.addPanel.classList.add("collapsed")) : (T.structure.classList.remove("mobile-open"), T.dockToggle.setAttribute("aria-expanded", "true"));
}
window.addEventListener("resize", () => {
  C.zoom === null && Mo(), hc(), _p();
});
const _0 = new ResizeObserver(() => {
  C.zoom === null && Mo(), hc();
});
_0.observe(T.stageViewport);
_p();
let Rr = !1, Wo = null;
window.addEventListener("keyup", (e) => {
  Tp(e) || e.code === "Space" && (Rr = !1, T.stageViewport.classList.remove("pan-ready"));
});
window.addEventListener("blur", () => {
  Rr = !1, T.stageViewport.classList.remove("pan-ready"), Wo?.();
});
T.stageViewport.addEventListener("pointerdown", (e) => {
  if (e.button !== 1 && !(Rr && e.button === 0)) return;
  e.preventDefault(), e.stopPropagation(), Wo?.();
  const t = { x: e.clientX, y: e.clientY }, n = { x: T.stageViewport.scrollLeft, y: T.stageViewport.scrollTop };
  T.stageViewport.classList.add("panning");
  const o = (a) => {
    a.pointerId === e.pointerId && (T.stageViewport.scrollLeft = n.x - (a.clientX - t.x), T.stageViewport.scrollTop = n.y - (a.clientY - t.y));
  }, r = () => {
    window.removeEventListener("pointermove", o), window.removeEventListener("pointerup", s), window.removeEventListener("pointercancel", s), window.removeEventListener("blur", r), T.stageViewport.classList.remove("panning"), Wo === r && (Wo = null);
  }, s = (a) => {
    a.pointerId === e.pointerId && r();
  };
  Wo = r, window.addEventListener("pointermove", o), window.addEventListener("pointerup", s), window.addEventListener("pointercancel", s), window.addEventListener("blur", r, { once: !0 });
}, { capture: !0 });
T.overlay.addEventListener("pointerdown", (e) => {
  if (Rr || e.target !== T.overlay || e.button !== 0 || !C.document) return;
  e.preventDefault();
  const t = T.canvas.getBoundingClientRect(), n = (l) => Math.min(t.right, Math.max(t.left, l)), o = (l) => Math.min(t.bottom, Math.max(t.top, l)), r = { x: n(e.clientX), y: o(e.clientY) }, s = document.createElement("div");
  s.className = "selection-marquee", T.overlay.append(s);
  const a = (l) => {
    const u = n(l.clientX), f = o(l.clientY), h = Math.min(r.x, u), d = Math.min(r.y, f), m = Math.max(r.x, u), g = Math.max(r.y, f);
    s.style.left = `${(h - t.left) / t.width * 100}%`, s.style.top = `${(d - t.top) / t.height * 100}%`, s.style.width = `${(m - h) / t.width * 100}%`, s.style.height = `${(g - d) / t.height * 100}%`;
  }, i = (l) => {
    window.removeEventListener("pointermove", a), window.removeEventListener("pointerup", i);
    const u = n(l.clientX), f = o(l.clientY), h = {
      left: Math.min(r.x, u),
      top: Math.min(r.y, f),
      right: Math.max(r.x, u),
      bottom: Math.max(r.y, f)
    }, d = [...T.overlay.querySelectorAll(".layer-hitbox")].filter((m) => {
      const g = m.getBoundingClientRect();
      return g.right >= h.left && g.left <= h.right && g.bottom >= h.top && g.top <= h.bottom;
    }).map((m) => m.dataset.id).filter((m) => !!m);
    C.selection = e.shiftKey ? [.../* @__PURE__ */ new Set([...C.selection, ...d])] : d, At(), dt(), pt();
  };
  window.addEventListener("pointermove", a), window.addEventListener("pointerup", i);
});
function z0(e) {
  const t = e;
  return t ? t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable : !1;
}
window.addEventListener("keydown", (e) => {
  if (Tp(e)) return;
  if (e.key === "Escape" && bn) {
    e.preventDefault(), Je();
    return;
  }
  if (z0(e.target) || e.target instanceof Element && e.target.closest("button[data-text-align]") && (e.key === "Enter" || e.code === "Space")) return;
  const t = e.ctrlKey || e.metaKey;
  if (e.code === "Space") {
    Rr = !0, T.stageViewport.classList.add("pan-ready"), e.preventDefault();
    return;
  }
  if (t && e.key.toLowerCase() === "z") {
    e.preventDefault(), (e.shiftKey ? T.redo : T.undo).click();
    return;
  }
  const n = e.key.toLowerCase();
  if (t && n === "c") {
    e.preventDefault(), cs();
    return;
  }
  if (t && n === "x") {
    e.preventDefault(), Ft().every(st) && cs() && lr("cut layers");
    return;
  }
  if (t && n === "v") {
    e.preventDefault(), Mp();
    return;
  }
  if (t && n === "d") {
    e.preventDefault();
    const l = Ft();
    l.length && l.every(st) && xt("duplicate", l.map((u) => ({ op: "duplicate", id: u.id })));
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
    const l = T.canvas.getBoundingClientRect();
    ur(l.left + l.width / 2, l.top + l.height / 2);
    return;
  }
  if (e.key === "Escape") {
    if (Cn.isOpen()) {
      Cn.close(), T.canvas.focus();
      return;
    }
    if (St.isOpen()) {
      St.close();
      return;
    }
    if (!T.addPanel.classList.contains("collapsed")) {
      e.preventDefault(), Oo();
      return;
    }
    C.selection = [], Cn.close(), qn(!1), At(), pt(), dt();
    return;
  }
  const o = dc(), r = Ft();
  if ((e.key === "Enter" || e.key === "F2") && o?.type === "text" && st(o)) {
    e.preventDefault(), So(o);
    return;
  }
  if (r.length === 0 || r.some((l) => !st(l))) return;
  if (e.key === "Delete" || e.key === "Backspace") {
    e.preventDefault(), lr();
    return;
  }
  const s = e.shiftKey ? 10 : 1, i = {
    ArrowLeft: [-s, 0],
    ArrowRight: [s, 0],
    ArrowUp: [0, -s],
    ArrowDown: [0, s]
  }[e.key];
  i && (e.preventDefault(), xt("nudge selection", r.map((l) => ({
    op: "move",
    id: l.id,
    dx: i[0],
    dy: i[1]
  }))));
});
function Yo() {
  Je(), ui(null), T.canvas.hidden = !0, T.canvasControlsRoot.hidden = !0, T.canvasHints.hidden = !0, Op(), T.canvasEmpty.hidden = !1, jc(), T.undo.disabled = !0, T.redo.disabled = !0, T.version.textContent = "–", At(), pt(), dt();
}
function zp(e, t) {
  Cr("projects.renameTitle", "common.name", "projects.rename", (n) => {
    Pe("rename project", async () => {
      const o = await Ab(e, n);
      ve(y("projects.renamed", { oldName: t ?? e, newName: n }));
      const r = ge.find(e);
      r && ge.rename(e, o.project) && (r.record.state.project = o.project, on()), await $o(), r && ge.active === r && (Ks.setCurrentProject(o.project), await He()), Dt();
    });
  });
}
function F0(e, t) {
  Cr("projects.duplicateTitle", "common.name", "projects.duplicate", (n) => {
    Pe("copy project", async () => {
      const o = await Ib(e, n);
      ve(y("projects.duplicated", { name: t ?? e, newName: o.id })), await $o(o.id);
    });
  });
}
function Fp(e, t) {
  const n = t ?? e, o = y("projects.deleteConfirm", { name: n });
  window.confirm(o) && Pe("delete project", async () => {
    await Mb(e), await M0(e), ve(y("projects.deleted", { name: n })), await $o();
  });
}
T.renameProject.addEventListener("click", () => {
  const e = C.project;
  e && (St.isOpen() && St.close(), zp(e, C.document?.name ?? null));
});
T.duplicateProject.addEventListener("click", () => {
  const e = C.project;
  e && (St.isOpen() && St.close(), F0(e, C.document?.name ?? null));
});
T.deleteProject.addEventListener("click", () => {
  const e = C.project;
  e && (St.isOpen() && St.close(), Fp(e, C.document?.name ?? null));
});
async function $o(e) {
  e && (T.search.value = "");
  const t = T.search.value.trim(), { projects: n, unreadable: o } = await Kf(t);
  Bp(n, t, o);
  try {
    Ks.setPageSets(await qb());
  } catch (r) {
    console.error("could not read the page sets", r);
  }
  return e && await Cc(e), await Hp(), n;
}
function Bp(e, t, n = []) {
  Rc = Vp(e);
  for (const o of e) o.name && bc.set(o.id, o.name);
  Ks.setProjects(e, t, C.project, n);
}
const B0 = 1500;
let Rc = "";
function Vp(e) {
  return e.map((t) => `${t.id}\0${t.name ?? ""}\0${t.layers}`).join(`
`);
}
let ou = !0;
async function ri() {
  if (ou)
    try {
      const { count: e } = await Jb();
      Nc(e);
    } catch (e) {
      e instanceof Be && e.code.startsWith("http4") && (ou = !1, Nc(null));
    }
}
let en = null;
function V0(e) {
  return e instanceof HTMLInputElement || e instanceof HTMLTextAreaElement || e instanceof HTMLElement && e.isContentEditable;
}
document.addEventListener("input", (e) => {
  e.target !== T.search && V0(e.target) && (en = e.target);
}, !0);
document.addEventListener("change", (e) => {
  e.target === en && (en = null);
}, !0);
document.addEventListener("focusout", (e) => {
  e.target === en && (en = null);
}, !0);
function H0() {
  return en instanceof Node && !en.isConnected && (en = null), en !== null;
}
function ru() {
  return document.visibilityState === "visible" && !dp && !C.drag && !C.editingText && !H0() && !document.body.classList.contains("stopped");
}
let ja = !1;
async function U0() {
  if (!(ja || !ru())) {
    if (!Xa()) {
      ri();
      return;
    }
    ja = !0;
    try {
      const e = T.search.value.trim(), { projects: t, unreadable: n } = await Kf(e);
      if (!ru()) return;
      ri(), Vp(t) !== Rc && document.activeElement !== document.getElementById("project-search") && (Bp(t, e, n), C.project || Hp().catch(() => {
      })), W0(t);
      const o = C.project, r = t.find((a) => a.id === o), s = C.document;
      if (!o || !r || !s || r.documentId !== s.id || r.version === Oe(s)) return;
      Pe("follow", async () => {
        C.project !== o || C.drag || C.editingText || await He();
      });
    } catch {
    } finally {
      ja = !1;
    }
  }
}
function W0(e) {
  for (const t of ge.all) {
    if (t === ge.active) continue;
    const n = t.record.state.document, o = e.find((r) => r.id === t.id);
    !n || !o || o.documentId !== n.id || o.version === Oe(n) || Pe("follow tab", async () => {
      if (ge.active === t || !ge.all.includes(t)) return;
      const r = await Io(t.id);
      if (ge.active === t || !ge.all.includes(t)) return;
      const s = t.record;
      s.state.document = r, s.state.selection = s.state.selection.filter(
        (a) => Ve($e(r)).some(({ layer: i }) => i.id === a)
      ), s.historySnapshot = null, ge.markChanged(t.id), Dt(), Sc(t);
    });
  }
}
window.setInterval(() => {
  U0();
}, B0);
let ka = [], Ea = 0;
async function Hp() {
  const e = ++Ea;
  for (const o of ka) URL.revokeObjectURL(o);
  ka = [];
  const t = await Nb(8);
  if (e !== Ea) return;
  const n = await Promise.all(t.map(async (o) => {
    try {
      return { project: o, thumbnail: await Wn(Yf(o.id)) };
    } catch {
      return { project: o, thumbnail: null };
    }
  }));
  if (e !== Ea) {
    for (const { thumbnail: o } of n) o && URL.revokeObjectURL(o);
    return;
  }
  ka = n.flatMap(({ thumbnail: o }) => o ? [o] : []), lh(
    T.recents,
    n,
    (o) => Dp(o),
    (o, r) => zp(o, r),
    (o, r) => Fp(o, r)
  );
}
T.shutdown.addEventListener("click", () => {
  window.confirm(y("projects.stopConfirm")) && Pe("stop", async () => {
    await Yb(), T.shutdown.disabled = !0, document.body.classList.add("stopped"), ve(y("app.stopped"));
  });
});
Pe("start", async () => {
  const e = await Xb();
  T.shutdown.hidden = !e.canShutdown, G("setting-version").textContent = e.version, G("setting-executable").textContent = e.executable ?? "—";
  try {
    await wo.reload();
  } catch {
  }
  const t = await $o();
  await D0(new Set(t.map((n) => n.id))), ri(), yp(), ve(y("status.ready", { version: e.version })), !Rc && !T.search.value.trim() && gp.offerOnFirstRun();
});
