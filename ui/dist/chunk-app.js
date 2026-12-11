import { r as f, F as Kh, H as Nn, t as hr, v as Yt, R as bn, M as Xh, J as Yh, f as ie, u as Q, w as Di, y as Or, K as Oi, j as c, B as ee, N as qu, a as Ie, c as ze, o as Me, z as Ms, d as un, b as Lr, O as Ku, n as Ct, x as mr, P as Fn, l as Xu, E as Gh, Q as Jh, V as Zh, W as Qh, I as em, C as tm, U as Kn, X as Mn, g as it, h as Fe, Y as gs, Z as Is, _ as _o, e as Yu, $ as nm, A as lr, L as om, m as Ue, i as _e, T as te, S as ge, k as ae, G as Ne, a0 as rm, a1 as Li } from "./chunk-mantine-root.js";
import { m as Gu, i as Ju, c as tn, u as We, O as $i, a as Zu, g as Fo, b as Qu, S as Ds, s as sm, d as am, e as im, f as cm, p as zi, h as lm, j as um, k as ed, l as dm, n as fm, o as pm, q as hm, r as td, t as ul, v as mm, w as _i, x as gm } from "./chunk-main.js";
import { a as Qe, u as It, C as Os, I as At, b as vm, d as ym, c as jt, r as dl, T as fl } from "./chunk-Title.js";
import { t as b, formatNumber as je, formatCount as Et, getLocale as Fi, setLocale as bm } from "./i18n.js";
function vs(e, t) {
  return (n) => {
    if (typeof n != "string" || n.trim().length === 0) throw new Error(t);
    return `${e}-${n}`;
  };
}
function gr(e, t) {
  let n = e;
  for (; (n = n.parentElement) && !n.matches(t); ) ;
  return n;
}
function pl(e, t, n) {
  for (let o = e - 1; o >= 0; o -= 1) if (!t[o].disabled) return o;
  if (n) {
    for (let o = t.length - 1; o > -1; o -= 1) if (!t[o].disabled) return o;
  }
  return e;
}
function hl(e, t, n) {
  for (let o = e + 1; o < t.length; o += 1) if (!t[o].disabled) return o;
  if (n) {
    for (let o = 0; o < t.length; o += 1) if (!t[o].disabled) return o;
  }
  return e;
}
function wm(e, t, n) {
  return gr(e, n) === gr(t, n);
}
function nd({ parentSelector: e, siblingSelector: t, onKeyDown: n, loop: o = !0, activateOnFocus: r = !1, dir: s = "rtl", orientation: a }) {
  return (i) => {
    n?.(i);
    const l = Array.from(gr(i.currentTarget, e)?.querySelectorAll(t) || []).filter((h) => wm(i.currentTarget, h, e)), u = l.findIndex((h) => i.currentTarget === h), d = hl(u, l, o), m = pl(u, l, o), p = s === "rtl" ? m : d, g = s === "rtl" ? d : m;
    switch (i.key) {
      case "ArrowRight":
        a === "horizontal" && (i.stopPropagation(), i.preventDefault(), l[p].focus(), r && l[p].click());
        break;
      case "ArrowLeft":
        a === "horizontal" && (i.stopPropagation(), i.preventDefault(), l[g].focus(), r && l[g].click());
        break;
      case "ArrowUp":
        a === "vertical" && (i.stopPropagation(), i.preventDefault(), l[m].focus(), r && l[m].click());
        break;
      case "ArrowDown":
        a === "vertical" && (i.stopPropagation(), i.preventDefault(), l[d].focus(), r && l[d].click());
        break;
      case "Home":
        i.stopPropagation(), i.preventDefault(), l[hl(-1, l, !1)]?.focus();
        break;
      case "End":
        i.stopPropagation(), i.preventDefault(), l[pl(l.length, l, !1)]?.focus();
    }
  };
}
const ys = () => {
};
function xm(e, t = { active: !0 }) {
  return typeof e != "function" || !t.active ? t.onKeyDown || ys : (n) => {
    n.key === "Escape" && (e(n), t.onTrigger?.());
  };
}
function ho(e, t) {
  return (n) => {
    e?.(n), t?.(n);
  };
}
function En(e, t, n) {
  return t === void 0 && n === void 0 ? e : t !== void 0 && n === void 0 ? Math.max(e, t) : Math.min(t === void 0 && n !== void 0 ? e : Math.max(e, t), n);
}
function Sm(e, t) {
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
function So(e) {
  const t = f.useRef(e);
  return f.useEffect(() => {
    t.current = e;
  }), f.useMemo(() => ((...n) => t.current?.(...n)), []);
}
function Ls(e, t) {
  const { delay: n, flushOnUnmount: o, leading: r, maxWait: s } = typeof t == "number" ? {
    delay: t,
    flushOnUnmount: !1,
    leading: !1,
    maxWait: void 0
  } : t, a = So(e), i = f.useRef(0), l = f.useRef(0), u = f.useRef(null), d = f.useMemo(() => {
    const m = Object.assign((...p) => {
      window.clearTimeout(i.current), u.current = p;
      const g = m._isFirstCall;
      m._isFirstCall = !1;
      function h() {
        window.clearTimeout(i.current), window.clearTimeout(l.current), i.current = 0, l.current = 0, m._isFirstCall = !0, m._hasPendingCallback = !1;
      }
      function v() {
        s !== void 0 && l.current === 0 && (l.current = window.setTimeout(() => {
          if (i.current !== 0) {
            const k = u.current;
            h(), a(...k);
          }
        }, s));
      }
      if (r && g) {
        a(...p);
        const k = () => {
          h();
        }, C = () => {
          i.current !== 0 && (h(), a(...p));
        }, j = () => {
          h();
        };
        m.flush = C, m.cancel = j, i.current = window.setTimeout(k, n), v();
        return;
      }
      if (r && !g) {
        m._hasPendingCallback = !0;
        const k = () => {
          i.current !== 0 && (h(), a(...p));
        }, C = () => {
          h();
        };
        m.flush = k, m.cancel = C;
        const j = () => {
          h();
        };
        i.current = window.setTimeout(j, n), v();
        return;
      }
      m._hasPendingCallback = !0;
      const x = () => {
        i.current !== 0 && (h(), a(...p));
      }, w = () => {
        h();
      };
      m.flush = x, m.cancel = w, i.current = window.setTimeout(x, n), v();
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
const Cm = ["mousedown", "touchstart"];
function od(e, t, n, o = !0, r = !1) {
  const s = f.useRef(null), a = t || Cm, i = f.useEffectEvent((u) => {
    const { target: d } = u ?? {};
    if (!document.body.contains(d) && d?.tagName !== "HTML") return;
    const m = u.composedPath();
    Array.isArray(n) ? n.every((p) => !!p && !m.includes(p)) && e(u) : s.current && !m.includes(s.current) && e(u);
  }), l = a.join(",");
  return f.useEffect(() => {
    if (!o) return;
    const u = l.split(",");
    return u.forEach((d) => document.addEventListener(d, i, r)), () => {
      u.forEach((d) => document.removeEventListener(d, i, r));
    };
  }, [
    l,
    o,
    r
  ]), s;
}
function jm(e, t) {
  return Kh("(prefers-color-scheme: dark)", e === "dark", t) ? "dark" : "light";
}
function rd({ opened: e, shouldReturnFocus: t = !0 }) {
  const n = f.useRef(null), o = () => {
    n.current && "focus" in n.current && typeof n.current.focus == "function" && n.current?.focus({ preventScroll: !0 });
  };
  return Nn(() => {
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
const km = /input|select|textarea|button|object/, sd = "a, input, select, textarea, button, object, [tabindex]";
function Em(e) {
  return e.style.display === "none";
}
function Rm(e) {
  if (e.getAttribute("aria-hidden") || e.getAttribute("hidden") || e.getAttribute("type") === "hidden") return !1;
  let t = e;
  for (; t && !(t === document.body || t.nodeType === 11); ) {
    if (Em(t)) return !1;
    t = t.parentNode;
  }
  return !0;
}
function ad(e) {
  let t = e.getAttribute("tabindex");
  return t === null && (t = void 0), parseInt(t, 10);
}
function Qa(e) {
  const t = e.nodeName.toLowerCase(), n = !Number.isNaN(ad(e));
  return (km.test(t) && !e.disabled || e instanceof HTMLAnchorElement && e.href || n) && Rm(e);
}
function id(e) {
  const t = ad(e);
  return (Number.isNaN(t) || t >= 0) && Qa(e);
}
function Nm(e) {
  return Array.from(e.querySelectorAll(sd)).filter(id);
}
function Pm(e, t) {
  const n = Nm(e);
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
function Tm(e = !0) {
  const t = f.useRef(null), n = (r) => {
    let s = r.querySelector("[data-autofocus]");
    if (!s) {
      const a = Array.from(r.querySelectorAll(sd));
      s = a.find(id) || a.find(Qa) || null, !s && Qa(r) && (s = r);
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
      s.key === "Tab" && t.current && Pm(t.current, s);
    };
    return document.addEventListener("keydown", r), () => document.removeEventListener("keydown", r);
  }, [e]), o;
}
const Am = (e) => (e + 1) % 1e6;
function Mm() {
  const [, e] = f.useReducer(Am, 0);
  return e;
}
function Im(e, t, n) {
  const o = f.useEffectEvent(t);
  f.useEffect(() => (window.addEventListener(e, o, n), () => window.removeEventListener(e, o, n)), [e]);
}
function cd(e) {
  return {
    x: En(e.x, 0, 1),
    y: En(e.y, 0, 1)
  };
}
function ld(e, t, n = "ltr") {
  const o = f.useRef(!1), r = f.useRef(!1), s = f.useRef(0), a = f.useRef(null), [i, l] = f.useState(!1);
  return f.useEffect(() => (o.current = !0, () => {
    a.current?.();
  }), []), {
    ref: f.useCallback((u) => {
      const d = ({ x: C, y: j }) => {
        cancelAnimationFrame(s.current), s.current = requestAnimationFrame(() => {
          if (o.current && u) {
            u.style.userSelect = "none";
            const R = u.getBoundingClientRect();
            if (R.width && R.height) {
              const P = En((C - R.left) / R.width, 0, 1);
              e({
                x: n === "ltr" ? P : 1 - P,
                y: En((j - R.top) / R.height, 0, 1)
              });
            }
          }
        });
      }, m = () => {
        document.addEventListener("mousemove", x), document.addEventListener("mouseup", h), document.addEventListener("touchmove", k, { passive: !1 }), document.addEventListener("touchend", h);
      }, p = () => {
        document.removeEventListener("mousemove", x), document.removeEventListener("mouseup", h), document.removeEventListener("touchmove", k), document.removeEventListener("touchend", h);
      }, g = () => {
        !r.current && o.current && (r.current = !0, typeof t?.onScrubStart == "function" && t.onScrubStart(), l(!0), m());
      }, h = () => {
        r.current && o.current && (r.current = !1, l(!1), p(), setTimeout(() => {
          typeof t?.onScrubEnd == "function" && t.onScrubEnd();
        }, 0));
      }, v = (C) => {
        g(), C.preventDefault(), x(C);
      }, x = (C) => d({
        x: C.clientX,
        y: C.clientY
      }), w = (C) => {
        C.cancelable && C.preventDefault(), g(), k(C);
      }, k = (C) => {
        C.cancelable && C.preventDefault(), d({
          x: C.changedTouches[0].clientX,
          y: C.changedTouches[0].clientY
        });
      };
      return u?.addEventListener("mousedown", v), u?.addEventListener("touchstart", w, { passive: !1 }), a.current = () => {
        p(), cancelAnimationFrame(s.current);
      }, () => {
        u && (u.removeEventListener("mousedown", v), u.removeEventListener("touchstart", w));
      };
    }, [n, e]),
    active: i
  };
}
function Dm(e, t) {
  if (!e || !t) return !1;
  if (e === t) return !0;
  if (e.length !== t.length) return !1;
  for (let n = 0; n < e.length; n += 1) if (!Sm(e[n], t[n])) return !1;
  return !0;
}
function Om(e) {
  const t = f.useRef([]), n = f.useRef(0);
  return Dm(t.current, e) || (t.current = e, n.current += 1), [n.current];
}
function ml(e, t) {
  f.useEffect(e, Om(t));
}
function Lm(e, t, n = { autoInvoke: !1 }) {
  const o = f.useRef(null), r = So(e), s = f.useCallback((...i) => {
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
function $m(e) {
  const t = f.useRef(void 0);
  return f.useEffect(() => {
    t.current = e;
  }, [e]), t.current;
}
function zm() {
  const [e, t] = f.useState(!1);
  return hr(() => {
    t(typeof window < "u" && !_m() && "EyeDropper" in window);
  }, []), {
    supported: e,
    open: f.useCallback((n = {}) => e ? new window.EyeDropper().open(n) : Promise.resolve(void 0), [e])
  };
}
function _m() {
  return navigator.userAgent.includes("OPR");
}
function Fm(e, t, n) {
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
function Bm() {
  const [e, t] = f.useState(!1);
  return f.useEffect(() => t(!0), []), e;
}
const Vm = ["mouse", "touch"], Hm = 10;
function Um(e, t = {}) {
  const { threshold: n = 400, events: o = Vm, cancelOnMove: r = !1, onStart: s, onFinish: a, onCancel: i } = t, l = f.useRef(!1), u = f.useRef(!1), d = f.useRef(-1), m = f.useRef(null);
  f.useEffect(() => () => window.clearTimeout(d.current), []);
  const p = o.join(",");
  return f.useMemo(() => {
    if (typeof e != "function") return {};
    const g = r !== !1, h = r === !0 ? Hm : r === !1 ? 0 : r, v = (C) => {
      !vl(C) && !ei(C) || (s && s(C), m.current = gl(C), u.current = !0, d.current = window.setTimeout(() => {
        e(C), l.current = !0;
      }, n));
    }, x = (C) => {
      !vl(C) && !ei(C) || (l.current ? a && a(C) : u.current && i && i(C), l.current = !1, u.current = !1, m.current = null, d.current !== -1 && (window.clearTimeout(d.current), d.current = -1));
    }, w = (C) => {
      if (!g || !u.current || l.current) return;
      const j = gl(C);
      if (!j || !m.current) return;
      const R = j.x - m.current.x, P = j.y - m.current.y;
      Math.sqrt(R * R + P * P) > h && x(C);
    }, k = {};
    return o.includes("mouse") && (k.onMouseDown = v, k.onMouseUp = x, k.onMouseLeave = x, g && (k.onMouseMove = w)), o.includes("touch") && (k.onTouchStart = v, k.onTouchEnd = x, k.onTouchCancel = x, g && (k.onTouchMove = w)), k;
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
function gl(e) {
  if (ei(e)) {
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
function ei(e) {
  return window.TouchEvent ? e.nativeEvent instanceof TouchEvent : "touches" in e.nativeEvent;
}
function vl(e) {
  return e.nativeEvent instanceof MouseEvent;
}
function Wm(e) {
  if (!e || typeof e == "string") return 0;
  const t = e / 36;
  return Math.round((4 + 15 * t ** 0.25 + t / 5) * 10);
}
function ja(e) {
  return e.current ? e.current.scrollHeight : "auto";
}
function bs(e) {
  return typeof e == "number" && e > 0;
}
function qm({ transitionDuration: e, transitionTimingFunction: t = "ease", onTransitionEnd: n, onTransitionStart: o, expanded: r, keepMounted: s }) {
  const a = {
    height: 0,
    overflow: "hidden",
    ...s ? {} : { display: "none" }
  }, i = f.useEffectEvent(() => o?.()), l = f.useEffectEvent(() => n?.()), u = f.useRef(null), [d, m] = f.useState(r ? {} : a), [p, g] = f.useState(r ? "entered" : "exited"), h = (C) => {
    Yt.flushSync(() => m(C));
  }, v = (C) => {
    h((j) => ({
      ...j,
      ...C
    }));
  }, x = (C) => {
    const j = e ?? Wm(C);
    return { transition: `height ${j}ms ${t}, opacity ${j}ms ${t}` };
  }, w = f.useRef(0);
  Nn(() => {
    w.current += 1;
    const C = w.current, j = () => w.current === C;
    e !== 0 && i(), r ? window.requestAnimationFrame(() => {
      !j() || !u.current || (Yt.flushSync(() => g("entering")), v({
        willChange: "height",
        display: "block",
        overflow: "hidden"
      }), window.requestAnimationFrame(() => {
        if (!j() || !u.current) return;
        const R = ja(u);
        if (!bs(R)) {
          h({}), g("entered"), l();
          return;
        }
        v({
          ...x(R),
          height: R
        });
      }));
    }) : window.requestAnimationFrame(() => {
      if (!j() || !u.current) return;
      Yt.flushSync(() => g("exiting"));
      const R = ja(u);
      if (!bs(R)) {
        h(a), g("exited"), l();
        return;
      }
      v({
        ...x(R),
        willChange: "height",
        height: R
      }), window.requestAnimationFrame(() => {
        !j() || !u.current || v({
          height: 0,
          overflow: "hidden"
        });
      });
    });
  }, [r]);
  const k = (C) => {
    if (!(C.target !== u.current || C.propertyName !== "height"))
      if (r) {
        const j = ja(u);
        j === d.height ? h({}) : v({ height: j }), g("entered"), l();
      } else d.height === 0 && (h(a), g("exited"), l());
  };
  return {
    state: p,
    getCollapseProps: (C) => ({
      "aria-hidden": !r,
      inert: !r,
      ref: Gu(u, C?.ref),
      onTransitionEnd: k,
      style: {
        boxSizing: "border-box",
        ...C?.style,
        ...d
      }
    })
  };
}
function Km(e) {
  if (!e || typeof e == "string") return 0;
  const t = e / 36;
  return Math.round((4 + 15 * t ** 0.25 + t / 5) * 10);
}
function ka(e) {
  return e.current ? e.current.scrollWidth : "auto";
}
function Xm({ transitionDuration: e, transitionTimingFunction: t = "ease", onTransitionEnd: n, onTransitionStart: o, expanded: r, keepMounted: s }) {
  const a = {
    width: 0,
    overflow: "hidden",
    ...s ? {} : { display: "none" }
  }, i = f.useEffectEvent(() => o?.()), l = f.useEffectEvent(() => n?.()), u = f.useRef(null), [d, m] = f.useState(r ? {} : a), [p, g] = f.useState(r ? "entered" : "exited"), h = (C) => {
    Yt.flushSync(() => m(C));
  }, v = (C) => {
    h((j) => ({
      ...j,
      ...C
    }));
  }, x = (C) => {
    const j = e ?? Km(C);
    return { transition: `width ${j}ms ${t}, opacity ${j}ms ${t}` };
  }, w = f.useRef(0);
  Nn(() => {
    w.current += 1;
    const C = w.current, j = () => w.current === C;
    e !== 0 && i(), r ? window.requestAnimationFrame(() => {
      !j() || !u.current || (Yt.flushSync(() => g("entering")), v({
        willChange: "width",
        display: "block",
        overflow: "hidden"
      }), window.requestAnimationFrame(() => {
        if (!j() || !u.current) return;
        const R = ka(u);
        if (!bs(R)) {
          h({}), g("entered"), l();
          return;
        }
        v({
          ...x(R),
          width: R
        });
      }));
    }) : window.requestAnimationFrame(() => {
      if (!j() || !u.current) return;
      Yt.flushSync(() => g("exiting"));
      const R = ka(u);
      if (!bs(R)) {
        h(a), g("exited"), l();
        return;
      }
      v({
        ...x(R),
        willChange: "width",
        width: R
      }), window.requestAnimationFrame(() => {
        !j() || !u.current || v({
          width: 0,
          overflow: "hidden"
        });
      });
    });
  }, [r]);
  const k = (C) => {
    if (!(C.target !== u.current || C.propertyName !== "width"))
      if (r) {
        const j = ka(u);
        j === d.width ? h({}) : v({ width: j }), g("entered"), l();
      } else d.width === 0 && (h(a), g("exited"), l());
  };
  return {
    state: p,
    getCollapseProps: (C) => ({
      "aria-hidden": !r,
      inert: !r,
      ref: Gu(u, C?.ref),
      onTransitionEnd: k,
      style: {
        boxSizing: "border-box",
        ...C?.style,
        ...d
      }
    })
  };
}
function ud() {
  return typeof process < "u" && process.env, "development";
}
function dd(e) {
  const t = /* @__PURE__ */ new Map();
  return (...n) => {
    const o = JSON.stringify(n);
    if (t.has(o)) return t.get(o);
    const r = e(...n);
    return t.set(o, r), r;
  };
}
function fd(e) {
  const t = bn.version;
  return typeof bn.version != "string" || t.startsWith("18.") ? e?.ref : e?.props?.ref;
}
function Ym(e) {
  return typeof e == "string" || typeof e == "number" || typeof e == "boolean" || typeof e == "bigint";
}
function is(e, t = document) {
  const n = t.querySelector(e);
  if (n) return n;
  const o = t.querySelectorAll("*");
  for (let r = 0; r < o.length; r += 1) {
    const s = o[r];
    if (s.shadowRoot) {
      const a = is(e, s.shadowRoot);
      if (a) return a;
    }
  }
  return null;
}
function nn(e, t = document) {
  const n = [], o = t.querySelectorAll(e);
  n.push(...Array.from(o));
  const r = t.querySelectorAll("*");
  for (let s = 0; s < r.length; s += 1) {
    const a = r[s];
    if (a.shadowRoot) {
      const i = nn(e, a.shadowRoot);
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
function $r(e) {
  const t = f.Children.toArray(e);
  return t.length !== 1 || !Ju(t[0]) ? null : t[0];
}
function zr(e, t) {
  return typeof e == "boolean" ? e : t.autoContrast;
}
function yl(e) {
  const t = document.createElement("style");
  return t.setAttribute("data-mantine-styles", "inline"), t.innerHTML = "*, *::before, *::after {transition: none !important;}", t.setAttribute("data-mantine-disable-transition", "true"), e && t.setAttribute("nonce", e), document.head.appendChild(t), () => document.querySelectorAll("[data-mantine-disable-transition]").forEach((o) => o.remove());
}
function Gm({ keepTransitions: e } = {}) {
  const t = f.useRef(ys), n = f.useRef(-1), o = f.use(Xh), r = Yh(), s = f.useRef(r?.());
  if (!o) throw new Error("[@mantine/core] MantineProvider was not found in tree");
  const a = (m) => {
    o.setColorScheme(m), t.current = e ? () => {
    } : yl(s.current), window.clearTimeout(n.current), n.current = window.setTimeout(() => {
      t.current?.();
    }, 10);
  }, i = () => {
    o.clearColorScheme(), t.current = e ? () => {
    } : yl(s.current), window.clearTimeout(n.current), n.current = window.setTimeout(() => {
      t.current?.();
    }, 10);
  }, l = jm("light", { getInitialValueInEffect: !1 }), u = o.colorScheme === "auto" ? l : o.colorScheme, d = f.useCallback(() => a(u === "light" ? "dark" : "light"), [a, u]);
  return f.useEffect(() => () => {
    t.current?.(), window.clearTimeout(n.current);
  }, []), {
    colorScheme: o.colorScheme,
    setColorScheme: a,
    clearColorScheme: i,
    toggleColorScheme: d
  };
}
function ti(e, t) {
  return Array.isArray(e) ? [...e].reduce((n, o) => ({
    ...n,
    ...ti(o, t)
  }), {}) : typeof e == "function" ? e(t) : e ?? {};
}
const Jm = f.createContext({
  dir: "ltr",
  toggleDirection: () => {
  },
  setDirection: () => {
  }
});
function Bo() {
  return f.use(Jm);
}
const Zm = {
  transitionDuration: 200,
  transitionTimingFunction: "ease",
  animateOpacity: !0,
  orientation: "vertical",
  keepMounted: !0,
  keepMountedMode: "activity"
}, pd = ie((e) => {
  const { children: t, expanded: n, transitionDuration: o, transitionTimingFunction: r, style: s, onTransitionEnd: a, onTransitionStart: i, animateOpacity: l, keepMounted: u, keepMountedMode: d, ref: m, orientation: p, ...g } = Q("Collapse", Zm, e), h = Di(), v = Or(), x = Oi(), w = v.respectReducedMotion && x ? 0 : o, k = (p === "horizontal" ? Xm : qm)({
    expanded: n,
    transitionDuration: w,
    transitionTimingFunction: r,
    onTransitionEnd: a,
    onTransitionStart: i,
    keepMounted: !1
  });
  if (w === 0)
    return u === !0 && (d === "display-none" || h !== "test") ? d === "display-none" ? /* @__PURE__ */ c.jsx(ee, {
      ...g,
      style: {
        ...ti(s, v),
        ...n ? {} : { display: "none" }
      },
      ref: m,
      children: t
    }) : /* @__PURE__ */ c.jsx(f.Activity, {
      mode: n ? "visible" : "hidden",
      children: /* @__PURE__ */ c.jsx(ee, {
        ...g,
        style: s,
        ref: m,
        children: t
      })
    }) : n ? /* @__PURE__ */ c.jsx(ee, {
      ...g,
      style: s,
      ref: m,
      children: t
    }) : null;
  const C = k.state === "exited";
  let j;
  return u === !1 ? j = C ? null : t : u === !0 ? j = d === "display-none" ? t : /* @__PURE__ */ c.jsx(f.Activity, {
    mode: C ? "hidden" : "visible",
    children: t
  }) : j = t, /* @__PURE__ */ c.jsx(ee, {
    ...g,
    ...k.getCollapseProps({
      style: {
        opacity: n || !l ? 1 : 0,
        transition: l ? `opacity ${w}ms ${r}` : "none",
        ...ti(s, v),
        ...u && d === "display-none" && C ? { display: "none" } : {}
      },
      ref: m
    }),
    children: j
  });
});
pd.displayName = "@mantine/core/Collapse";
const [Qm, Dt] = tn("ScrollArea.Root component was not found in tree");
function Pn(e, t) {
  const n = f.useEffectEvent(t);
  hr(() => {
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
function eg(e) {
  const { style: t, ...n } = e, o = Dt(), [r, s] = f.useState(0), [a, i] = f.useState(0), l = !!(r && a);
  return Pn(o.scrollbarX, () => {
    const u = o.scrollbarX?.offsetHeight || 0;
    o.onCornerHeightChange(u), i(u);
  }), Pn(o.scrollbarY, () => {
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
function tg(e) {
  const t = Dt(), n = !!(t.scrollbarX && t.scrollbarY);
  return t.type !== "scroll" && n ? /* @__PURE__ */ c.jsx(eg, { ...e }) : null;
}
const ng = {
  scrollHideDelay: 1e3,
  type: "hover"
};
function hd(e) {
  const { type: t, scrollHideDelay: n, scrollbars: o, getStyles: r, ref: s, ...a } = Q("ScrollAreaRoot", ng, e), [i, l] = f.useState(null), [u, d] = f.useState(null), [m, p] = f.useState(null), [g, h] = f.useState(null), [v, x] = f.useState(null), [w, k] = f.useState(0), [C, j] = f.useState(0), [R, P] = f.useState(!1), [I, y] = f.useState(!1), A = We(s, l);
  return /* @__PURE__ */ c.jsx(Qm, {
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
      scrollbarXEnabled: R,
      onScrollbarXEnabledChange: P,
      scrollbarY: v,
      onScrollbarYChange: x,
      scrollbarYEnabled: I,
      onScrollbarYEnabledChange: y,
      onCornerWidthChange: k,
      onCornerHeightChange: j,
      getStyles: r
    },
    children: /* @__PURE__ */ c.jsx(ee, {
      ...a,
      ref: A,
      __vars: {
        "--sa-corner-width": o !== "xy" ? "0px" : `${w}px`,
        "--sa-corner-height": o !== "xy" ? "0px" : `${C}px`
      }
    })
  });
}
hd.displayName = "@mantine/core/ScrollAreaRoot";
function md(e, t) {
  const n = e / t;
  return Number.isNaN(n) ? 0 : n;
}
function $s(e) {
  const t = md(e.viewport, e.content), n = e.scrollbar.paddingStart + e.scrollbar.paddingEnd, o = (e.scrollbar.size - n) * t;
  return Math.max(o, 18);
}
function gd(e, t) {
  return (n) => {
    if (e[0] === e[1] || t[0] === t[1]) return t[0];
    const o = (t[1] - t[0]) / (e[1] - e[0]);
    return t[0] + o * (n - e[0]);
  };
}
function og(e, [t, n]) {
  return Math.min(n, Math.max(t, e));
}
function bl(e, t, n = "ltr") {
  const o = $s(t), r = t.scrollbar.paddingStart + t.scrollbar.paddingEnd, s = t.scrollbar.size - r, a = t.content - t.viewport, i = s - o, l = og(e, n === "ltr" ? [0, a] : [a * -1, 0]);
  return gd([0, a], [0, i])(l);
}
function rg(e, t, n, o = "ltr") {
  const r = $s(n), s = r / 2, a = t || s, i = r - a, l = n.scrollbar.paddingStart + a, u = n.scrollbar.size - n.scrollbar.paddingEnd - i, d = n.content - n.viewport, m = o === "ltr" ? [0, d] : [d * -1, 0];
  return gd([l, u], m)(e);
}
function vd(e, t) {
  return e > 0 && e < t;
}
function Sn(e) {
  return e ? parseInt(e, 10) : 0;
}
function Bn(e, t, { checkForDefaultPrevented: n = !0 } = {}) {
  return (o) => {
    e?.(o), (n === !1 || !o.defaultPrevented) && t?.(o);
  };
}
const [sg, yd] = tn("ScrollAreaScrollbar was not found in tree");
function bd(e) {
  const { sizes: t, hasThumb: n, onThumbChange: o, onThumbPointerUp: r, onThumbPointerDown: s, onThumbPositionChange: a, onDragScroll: i, onWheelScroll: l, onResize: u, ref: d, ...m } = e, p = Dt(), [g, h] = f.useState(null), v = We(d, h), x = f.useRef(null), w = f.useRef(""), { viewport: k } = p, C = t.content - t.viewport, j = f.useEffectEvent(l), R = So(a), P = Ls(u, 10), I = (y) => {
    if (x.current) {
      const A = y.clientX - x.current.left, O = y.clientY - x.current.top;
      i({
        x: A,
        y: O
      });
    }
  };
  return f.useEffect(() => {
    const y = (A) => {
      const O = A.target;
      g?.contains(O) && j(A, C);
    };
    return document.addEventListener("wheel", y, { passive: !1 }), () => document.removeEventListener("wheel", y, { passive: !1 });
  }, [
    k,
    g,
    C
  ]), f.useEffect(R, [t, R]), Pn(g, P), Pn(p.content, P), /* @__PURE__ */ c.jsx(sg, {
    value: {
      scrollbar: g,
      hasThumb: n,
      onThumbChange: So(o),
      onThumbPointerUp: So(r),
      onThumbPositionChange: R,
      onThumbPointerDown: So(s)
    },
    children: /* @__PURE__ */ c.jsx("div", {
      ...m,
      ref: v,
      "data-mantine-scrollbar": !0,
      style: {
        position: "absolute",
        ...m.style
      },
      onPointerDown: Bn(e.onPointerDown, (y) => {
        y.preventDefault(), y.button === 0 && (y.target.setPointerCapture(y.pointerId), x.current = g.getBoundingClientRect(), w.current = document.body.style.webkitUserSelect, document.body.style.webkitUserSelect = "none", I(y));
      }),
      onPointerMove: Bn(e.onPointerMove, I),
      onPointerUp: Bn(e.onPointerUp, (y) => {
        const A = y.target;
        A.hasPointerCapture(y.pointerId) && (y.preventDefault(), A.releasePointerCapture(y.pointerId));
      }),
      onLostPointerCapture: () => {
        document.body.style.webkitUserSelect = w.current, x.current = null;
      }
    })
  });
}
const wd = (e) => {
  const { sizes: t, onSizesChange: n, style: o, ref: r, ...s } = e, a = Dt(), [i, l] = f.useState(), u = f.useRef(null), d = We(r, u, a.onScrollbarXChange);
  return f.useEffect(() => {
    u.current && l(getComputedStyle(u.current));
  }, [u]), /* @__PURE__ */ c.jsx(bd, {
    "data-orientation": "horizontal",
    ...s,
    ref: d,
    sizes: t,
    style: {
      ...o,
      "--sa-thumb-width": `${$s(t)}px`
    },
    onThumbPointerDown: (m) => e.onThumbPointerDown(m.x),
    onDragScroll: (m) => e.onDragScroll(m.x),
    onWheelScroll: (m, p) => {
      if (a.viewport) {
        const g = a.viewport.scrollLeft + m.deltaX;
        e.onWheelScroll(g), vd(g, p) && m.preventDefault();
      }
    },
    onResize: () => {
      u.current && a.viewport && i && n({
        content: a.viewport.scrollWidth,
        viewport: a.viewport.offsetWidth,
        scrollbar: {
          size: u.current.clientWidth,
          paddingStart: Sn(i.paddingLeft),
          paddingEnd: Sn(i.paddingRight)
        }
      });
    }
  });
};
wd.displayName = "@mantine/core/ScrollAreaScrollbarX";
function xd(e) {
  const { sizes: t, onSizesChange: n, style: o, ref: r, ...s } = e, a = Dt(), [i, l] = f.useState(), u = f.useRef(null), d = We(r, u, a.onScrollbarYChange);
  return f.useEffect(() => {
    u.current && l(window.getComputedStyle(u.current));
  }, []), /* @__PURE__ */ c.jsx(bd, {
    ...s,
    "data-orientation": "vertical",
    ref: d,
    sizes: t,
    style: {
      "--sa-thumb-height": `${$s(t)}px`,
      ...o
    },
    onThumbPointerDown: (m) => e.onThumbPointerDown(m.y),
    onDragScroll: (m) => e.onDragScroll(m.y),
    onWheelScroll: (m, p) => {
      if (a.viewport) {
        const g = a.viewport.scrollTop + m.deltaY;
        e.onWheelScroll(g), vd(g, p) && m.preventDefault();
      }
    },
    onResize: () => {
      u.current && a.viewport && i && n({
        content: a.viewport.scrollHeight,
        viewport: a.viewport.offsetHeight,
        scrollbar: {
          size: u.current.clientHeight,
          paddingStart: Sn(i.paddingTop),
          paddingEnd: Sn(i.paddingBottom)
        }
      });
    }
  });
}
xd.displayName = "@mantine/core/ScrollAreaScrollbarY";
function zs(e) {
  const { orientation: t = "vertical", ...n } = e, { dir: o } = Bo(), r = Dt(), s = f.useRef(null), a = f.useRef(0), [i, l] = f.useState({
    content: 0,
    viewport: 0,
    scrollbar: {
      size: 0,
      paddingStart: 0,
      paddingEnd: 0
    }
  }), u = md(i.viewport, i.content), d = {
    ...n,
    sizes: i,
    onSizesChange: l,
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
  }, m = (p, g) => rg(p, a.current, i, g);
  return t === "horizontal" ? /* @__PURE__ */ c.jsx(wd, {
    ...d,
    onThumbPositionChange: () => {
      if (r.viewport && s.current) {
        const p = r.viewport.scrollLeft, g = bl(p, i, o);
        s.current.style.transform = `translate3d(${g}px, 0, 0)`;
      }
    },
    onWheelScroll: (p) => {
      r.viewport && (r.viewport.scrollLeft = p);
    },
    onDragScroll: (p) => {
      r.viewport && (r.viewport.scrollLeft = m(p, o));
    }
  }) : t === "vertical" ? /* @__PURE__ */ c.jsx(xd, {
    ...d,
    onThumbPositionChange: () => {
      if (r.viewport && s.current) {
        const p = r.viewport.scrollTop, g = bl(p, i);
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
zs.displayName = "@mantine/core/ScrollAreaScrollbarVisible";
function Bi(e) {
  const t = Dt(), { forceMount: n, ...o } = e, [r, s] = f.useState(!1), a = e.orientation === "horizontal", i = Ls(() => {
    if (t.viewport) {
      const l = t.viewport.offsetWidth < t.viewport.scrollWidth, u = t.viewport.offsetHeight < t.viewport.scrollHeight;
      s(a ? l : u);
    }
  }, 10);
  return Pn(t.viewport, i), Pn(t.content, i), n || r ? /* @__PURE__ */ c.jsx(zs, {
    "data-state": r ? "visible" : "hidden",
    ...o
  }) : null;
}
Bi.displayName = "@mantine/core/ScrollAreaScrollbarAuto";
function Sd(e) {
  const { forceMount: t, ...n } = e, o = Dt(), [r, s] = f.useState(!1);
  return f.useEffect(() => {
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
  }, [o.scrollArea, o.scrollHideDelay]), t || r ? /* @__PURE__ */ c.jsx(Bi, {
    "data-state": r ? "visible" : "hidden",
    ...n
  }) : null;
}
Sd.displayName = "@mantine/core/ScrollAreaScrollbarHover";
function ag(e) {
  const { forceMount: t, ...n } = e, o = Dt(), r = e.orientation === "horizontal", [s, a] = f.useState("hidden"), i = Ls(() => a("idle"), 100);
  return f.useEffect(() => {
    if (s === "idle") {
      const l = window.setTimeout(() => a("hidden"), o.scrollHideDelay);
      return () => window.clearTimeout(l);
    }
  }, [s, o.scrollHideDelay]), f.useEffect(() => {
    const { viewport: l } = o, u = r ? "scrollLeft" : "scrollTop";
    if (l) {
      let d = l[u];
      const m = () => {
        const p = l[u];
        d !== p && (a("scrolling"), i()), d = p;
      };
      return l.addEventListener("scroll", m), () => l.removeEventListener("scroll", m);
    }
  }, [
    o.viewport,
    r,
    i
  ]), t || s !== "hidden" ? /* @__PURE__ */ c.jsx(zs, {
    "data-state": s === "hidden" ? "hidden" : "visible",
    ...n,
    onPointerEnter: Bn(e.onPointerEnter, () => a("interacting")),
    onPointerLeave: Bn(e.onPointerLeave, () => a("idle"))
  }) : null;
}
function ni(e) {
  const { forceMount: t, ...n } = e, o = Dt(), { onScrollbarXEnabledChange: r, onScrollbarYEnabledChange: s } = o, a = e.orientation === "horizontal";
  return f.useEffect(() => (a ? r(!0) : s(!0), () => {
    a ? r(!1) : s(!1);
  }), [
    a,
    r,
    s
  ]), o.type === "hover" ? /* @__PURE__ */ c.jsx(Sd, {
    ...n,
    forceMount: t
  }) : o.type === "scroll" ? /* @__PURE__ */ c.jsx(ag, {
    ...n,
    forceMount: t
  }) : o.type === "auto" ? /* @__PURE__ */ c.jsx(Bi, {
    ...n,
    forceMount: t
  }) : o.type === "always" ? /* @__PURE__ */ c.jsx(zs, { ...n }) : null;
}
ni.displayName = "@mantine/core/ScrollAreaScrollbar";
function ig(e, t = () => {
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
function Cd(e) {
  const { style: t, ref: n, ...o } = e, r = Dt(), s = yd(), { onThumbPositionChange: a } = s, i = We(n, s.onThumbChange), l = f.useRef(void 0), u = Ls(() => {
    l.current && (l.current(), l.current = void 0);
  }, 100);
  return f.useEffect(() => {
    const { viewport: d } = r;
    if (d) {
      const m = () => {
        if (u(), !l.current) {
          const p = ig(d, a);
          l.current = p, a();
        }
      };
      return a(), d.addEventListener("scroll", m), () => d.removeEventListener("scroll", m);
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
    onPointerDownCapture: Bn(e.onPointerDownCapture, (d) => {
      const m = d.target.getBoundingClientRect(), p = d.clientX - m.left, g = d.clientY - m.top;
      s.onThumbPointerDown({
        x: p,
        y: g
      });
    }),
    onPointerUp: Bn(e.onPointerUp, s.onThumbPointerUp)
  });
}
Cd.displayName = "@mantine/core/ScrollAreaThumb";
function oi(e) {
  const { forceMount: t, ...n } = e, o = yd();
  return t || o.hasThumb ? /* @__PURE__ */ c.jsx(Cd, { ...n }) : null;
}
oi.displayName = "@mantine/core/ScrollAreaThumb";
function jd({ children: e, style: t, ref: n, onWheel: o, ...r }) {
  const s = Dt(), a = We(n, s.onViewportChange), i = (l) => {
    if (o?.(l), s.scrollbarXEnabled && s.viewport && l.shiftKey) {
      const { scrollTop: u, scrollHeight: d, clientHeight: m, scrollWidth: p, clientWidth: g } = s.viewport, h = u < 1, v = u >= d - m - 1;
      p > g && (h || v) && l.stopPropagation();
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
jd.displayName = "@mantine/core/ScrollAreaViewport";
var Vi = {
  root: "m_d57069b5",
  content: "m_b1336c6",
  viewport: "m_c0783ff9",
  viewportInner: "m_f8f631dd",
  scrollbar: "m_c44ba933",
  thumb: "m_d8b5e363",
  corner: "m_21657268"
};
function _s() {
  return typeof window < "u";
}
function Vo(e) {
  return kd(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function vt(e) {
  var t;
  return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function dn(e) {
  var t;
  return (t = (kd(e) ? e.ownerDocument : e.document) || window.document) == null ? void 0 : t.documentElement;
}
function kd(e) {
  return _s() ? e instanceof Node || e instanceof vt(e).Node : !1;
}
function gt(e) {
  return _s() ? e instanceof Element || e instanceof vt(e).Element : !1;
}
function In(e) {
  return _s() ? e instanceof HTMLElement || e instanceof vt(e).HTMLElement : !1;
}
function wl(e) {
  return !_s() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof vt(e).ShadowRoot;
}
function Fs(e) {
  const {
    overflow: t,
    overflowX: n,
    overflowY: o,
    display: r
  } = Gt(e);
  return /auto|scroll|overlay|hidden|clip/.test(t + o + n) && r !== "inline" && r !== "contents";
}
function cg(e) {
  return /^(table|td|th)$/.test(Vo(e));
}
function Bs(e) {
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
const lg = /transform|translate|scale|rotate|perspective|filter/, ug = /paint|layout|strict|content/, On = (e) => !!e && e !== "none";
let Ea;
function Hi(e) {
  const t = gt(e) ? Gt(e) : e;
  return On(t.transform) || On(t.translate) || On(t.scale) || On(t.rotate) || On(t.perspective) || !Ui() && (On(t.backdropFilter) || On(t.filter)) || lg.test(t.willChange || "") || ug.test(t.contain || "");
}
function dg(e) {
  let t = Xn(e);
  for (; In(t) && !vr(t); ) {
    if (Hi(t))
      return t;
    if (Bs(t))
      return null;
    t = Xn(t);
  }
  return null;
}
function Ui() {
  return Ea == null && (Ea = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), Ea;
}
function vr(e) {
  return /^(html|body|#document)$/.test(Vo(e));
}
function Gt(e) {
  return vt(e).getComputedStyle(e);
}
function Vs(e) {
  return gt(e) ? {
    scrollLeft: e.scrollLeft,
    scrollTop: e.scrollTop
  } : {
    scrollLeft: e.scrollX,
    scrollTop: e.scrollY
  };
}
function Xn(e) {
  if (Vo(e) === "html")
    return e;
  const t = (
    // Step into the shadow DOM of the parent of a slotted node.
    e.assignedSlot || // DOM Element detected.
    e.parentNode || // ShadowRoot detected.
    wl(e) && e.host || // Fallback.
    dn(e)
  );
  return wl(t) ? t.host : t;
}
function Ed(e) {
  const t = Xn(e);
  return vr(t) ? (e.ownerDocument || e).body : In(t) && Fs(t) ? t : Ed(t);
}
function yr(e, t, n) {
  var o;
  t === void 0 && (t = []), n === void 0 && (n = !0);
  const r = Ed(e), s = r === ((o = e.ownerDocument) == null ? void 0 : o.body), a = vt(r);
  if (s) {
    const i = ri(a);
    return t.concat(a, a.visualViewport || [], Fs(r) ? r : [], i && n ? yr(i) : []);
  } else
    return t.concat(r, yr(r, [], n));
}
function ri(e) {
  return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
const fg = ["top", "right", "bottom", "left"], Ut = Math.min, Pt = Math.max, ws = Math.round, ns = Math.floor, sn = (e) => ({
  x: e,
  y: e
}), pg = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function Rd(e, t, n) {
  return Pt(e, Ut(t, n));
}
function Jt(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function Zt(e) {
  return e.split("-")[0];
}
function Ho(e) {
  return e.split("-")[1];
}
function Wi(e) {
  return e === "x" ? "y" : "x";
}
function qi(e) {
  return e === "y" ? "height" : "width";
}
function _t(e) {
  const t = e[0];
  return t === "t" || t === "b" ? "y" : "x";
}
function Ki(e) {
  return Wi(_t(e));
}
function hg(e, t, n) {
  n === void 0 && (n = !1);
  const o = Ho(e), r = Ki(e), s = qi(r);
  let a = r === "x" ? o === (n ? "end" : "start") ? "right" : "left" : o === "start" ? "bottom" : "top";
  return t.reference[s] > t.floating[s] && (a = xs(a)), [a, xs(a)];
}
function mg(e) {
  const t = xs(e);
  return [si(e), t, si(t)];
}
function si(e) {
  return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
const xl = ["left", "right"], Sl = ["right", "left"], gg = ["top", "bottom"], vg = ["bottom", "top"];
function yg(e, t, n) {
  switch (e) {
    case "top":
    case "bottom":
      return n ? t ? Sl : xl : t ? xl : Sl;
    case "left":
    case "right":
      return t ? gg : vg;
    default:
      return [];
  }
}
function bg(e, t, n, o) {
  const r = Ho(e);
  let s = yg(Zt(e), n === "start", o);
  return r && (s = s.map((a) => a + "-" + r), t && (s = s.concat(s.map(si)))), s;
}
function xs(e) {
  const t = Zt(e);
  return pg[t] + e.slice(t.length);
}
function wg(e) {
  var t, n, o, r;
  return {
    top: (t = e.top) != null ? t : 0,
    right: (n = e.right) != null ? n : 0,
    bottom: (o = e.bottom) != null ? o : 0,
    left: (r = e.left) != null ? r : 0
  };
}
function Xi(e) {
  return typeof e != "number" ? wg(e) : {
    top: e,
    right: e,
    bottom: e,
    left: e
  };
}
function Rn(e) {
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
var xg = typeof document < "u", Sg = function() {
}, ai = xg ? f.useLayoutEffect : Sg;
const Cg = {
  ...qu
}, jg = Cg.useInsertionEffect, kg = jg || ((e) => e());
function Eg(e) {
  const t = f.useRef(() => {
  });
  return kg(() => {
    t.current = e;
  }), f.useCallback(function() {
    for (var n = arguments.length, o = new Array(n), r = 0; r < n; r++)
      o[r] = arguments[r];
    return t.current == null ? void 0 : t.current(...o);
  }, []);
}
function Cl(e, t, n) {
  let {
    reference: o,
    floating: r
  } = e;
  const s = _t(t), a = Ki(t), i = qi(a), l = Zt(t), u = s === "y", d = o.x + o.width / 2 - r.width / 2, m = o.y + o.height / 2 - r.height / 2, p = o[i] / 2 - r[i] / 2;
  let g;
  switch (l) {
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
  const h = Ho(t);
  return h && (g[a] += p * (h === "end" ? 1 : -1) * (n && u ? -1 : 1)), g;
}
async function Rg(e, t) {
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
    rootBoundary: d = "viewport",
    elementContext: m = "floating",
    altBoundary: p = !1,
    padding: g = 0
  } = Jt(t, e), h = Xi(g), x = i[p ? m === "floating" ? "reference" : "floating" : m], w = Rn(await s.getClippingRect({
    element: (n = await (s.isElement == null ? void 0 : s.isElement(x))) == null || n ? x : x.contextElement || await (s.getDocumentElement == null ? void 0 : s.getDocumentElement(i.floating)),
    boundary: u,
    rootBoundary: d,
    strategy: l
  })), k = m === "floating" ? {
    x: o,
    y: r,
    width: a.floating.width,
    height: a.floating.height
  } : a.reference, C = await (s.getOffsetParent == null ? void 0 : s.getOffsetParent(i.floating)), j = await (s.isElement == null ? void 0 : s.isElement(C)) && await (s.getScale == null ? void 0 : s.getScale(C)) || {
    x: 1,
    y: 1
  }, R = Rn(s.convertOffsetParentRelativeRectToViewportRelativeRect ? await s.convertOffsetParentRelativeRectToViewportRelativeRect({
    elements: i,
    rect: k,
    offsetParent: C,
    strategy: l
  }) : k);
  return {
    top: (w.top - R.top + h.top) / j.y,
    bottom: (R.bottom - w.bottom + h.bottom) / j.y,
    left: (w.left - R.left + h.left) / j.x,
    right: (R.right - w.right + h.right) / j.x
  };
}
const Ng = 50, Pg = async (e, t, n) => {
  const {
    placement: o = "bottom",
    strategy: r = "absolute",
    middleware: s = [],
    platform: a
  } = n, i = a.detectOverflow ? a : {
    ...a,
    detectOverflow: Rg
  }, l = await (a.isRTL == null ? void 0 : a.isRTL(t));
  let u = await a.getElementRects({
    reference: e,
    floating: t,
    strategy: r
  }), {
    x: d,
    y: m
  } = Cl(u, o, l), p = o, g = 0;
  const h = {};
  for (let v = 0; v < s.length; v++) {
    const x = s[v];
    if (!x)
      continue;
    const {
      name: w,
      fn: k
    } = x, {
      x: C,
      y: j,
      data: R,
      reset: P
    } = await k({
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
    d = C ?? d, m = j ?? m, h[w] = {
      ...h[w],
      ...R
    }, P && g < Ng && (g++, typeof P == "object" && (P.placement && (p = P.placement), P.rects && (u = P.rects === !0 ? await a.getElementRects({
      reference: e,
      floating: t,
      strategy: r
    }) : P.rects), {
      x: d,
      y: m
    } = Cl(u, p, l)), v = -1);
  }
  return {
    x: d,
    y: m,
    placement: p,
    strategy: r,
    middlewareData: h
  };
}, Tg = (e) => ({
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
      padding: d = 0
    } = Jt(e, t) || {};
    if (u == null)
      return {};
    const m = Xi(d), p = {
      x: n,
      y: o
    }, g = Ki(r), h = qi(g), v = await a.getDimensions(u), x = g === "y", w = x ? "top" : "left", k = x ? "bottom" : "right", C = x ? "clientHeight" : "clientWidth", j = s.reference[h] + s.reference[g] - p[g] - s.floating[h], R = p[g] - s.reference[g], P = await (a.getOffsetParent == null ? void 0 : a.getOffsetParent(u));
    let I = P ? P[C] : 0;
    (!I || !await (a.isElement == null ? void 0 : a.isElement(P))) && (I = i.floating[C] || s.floating[h]);
    const y = j / 2 - R / 2, A = I / 2 - v[h] / 2 - 1, O = Ut(m[w], A), $ = Ut(m[k], A), _ = I - v[h] - $, F = I / 2 - v[h] / 2 + y, B = Rd(O, F, _), V = !l.arrow && Ho(r) != null && F !== B && s.reference[h] / 2 - (F < O ? O : $) - v[h] / 2 < 0, T = V ? F < O ? F - O : F - _ : 0;
    return {
      [g]: p[g] + T,
      data: {
        [g]: B,
        centerOffset: F - B - T,
        ...V && {
          alignmentOffset: T
        }
      },
      reset: V
    };
  }
}), Ag = function(e) {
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
        mainAxis: d = !0,
        crossAxis: m = !0,
        fallbackPlacements: p,
        fallbackStrategy: g = "bestFit",
        fallbackAxisSideDirection: h = "none",
        flipAlignment: v = !0,
        ...x
      } = Jt(e, t);
      if ((n = s.arrow) != null && n.alignmentOffset)
        return {};
      const w = Zt(r), k = _t(i), C = Zt(i) === i, j = await (l.isRTL == null ? void 0 : l.isRTL(u.floating)), R = p || (C || !v ? [xs(i)] : mg(i)), P = h !== "none";
      !p && P && R.push(...bg(i, v, h, j));
      const I = [i, ...R], y = await l.detectOverflow(t, x), A = [];
      let O = ((o = s.flip) == null ? void 0 : o.overflows) || [];
      if (d && A.push(y[w]), m) {
        const B = hg(r, a, j);
        A.push(y[B[0]], y[B[1]]);
      }
      if (O = [...O, {
        placement: r,
        overflows: A
      }], !A.every((B) => B <= 0)) {
        var $, _;
        const B = ((($ = s.flip) == null ? void 0 : $.index) || 0) + 1, V = I[B];
        if (V && (!(m === "alignment" ? k !== _t(V) : !1) || // We leave the current main axis only if every placement on that axis
        // overflows the main axis.
        O.every((M) => _t(M.placement) === k ? M.overflows[0] > 0 : !0)))
          return {
            data: {
              index: B,
              overflows: O
            },
            reset: {
              placement: V
            }
          };
        let T = (_ = O.filter((N) => N.overflows[0] <= 0).sort((N, M) => N.overflows[1] - M.overflows[1])[0]) == null ? void 0 : _.placement;
        if (!T)
          switch (g) {
            case "bestFit": {
              var F;
              const N = (F = O.filter((M) => {
                if (P) {
                  const z = _t(M.placement);
                  return z === k || // Create a bias to the `y` side axis due to horizontal
                  // reading directions favoring greater width.
                  z === "y";
                }
                return !0;
              }).map((M) => [M.placement, M.overflows.filter((z) => z > 0).reduce((z, D) => z + D, 0)]).sort((M, z) => M[1] - z[1])[0]) == null ? void 0 : F[0];
              N && (T = N);
              break;
            }
            case "initialPlacement":
              T = i;
              break;
          }
        if (r !== T)
          return {
            reset: {
              placement: T
            }
          };
      }
      return {};
    }
  };
};
function jl(e, t) {
  return {
    top: e.top - t.height,
    right: e.right - t.width,
    bottom: e.bottom - t.height,
    left: e.left - t.width
  };
}
function kl(e) {
  return fg.some((t) => e[t] >= 0);
}
const Mg = function(e) {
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
      } = Jt(e, t);
      switch (r) {
        case "referenceHidden": {
          const a = await o.detectOverflow(t, {
            ...s,
            elementContext: "reference"
          }), i = jl(a, n.reference);
          return {
            data: {
              referenceHiddenOffsets: i,
              referenceHidden: kl(i)
            }
          };
        }
        case "escaped": {
          const a = await o.detectOverflow(t, {
            ...s,
            altBoundary: !0
          }), i = jl(a, n.floating);
          return {
            data: {
              escapedOffsets: i,
              escaped: kl(i)
            }
          };
        }
        default:
          return {};
      }
    }
  };
};
function Nd(e) {
  const t = Ut(...e.map((s) => s.left)), n = Ut(...e.map((s) => s.top)), o = Pt(...e.map((s) => s.right)), r = Pt(...e.map((s) => s.bottom));
  return {
    x: t,
    y: n,
    width: o - t,
    height: r - n
  };
}
function Ig(e) {
  const t = e.slice().sort((r, s) => r.y - s.y), n = [];
  let o = null;
  for (let r = 0; r < t.length; r++) {
    const s = t[r];
    !o || s.y - o.y > o.height / 2 ? n.push([s]) : n[n.length - 1].push(s), o = s;
  }
  return n.map((r) => Rn(Nd(r)));
}
const Dg = function(e) {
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
      } = Jt(e, t), d = Array.from(await (s.getClientRects == null ? void 0 : s.getClientRects(o.reference)) || []);
      if (!d.length)
        return {};
      const m = Ig(d), p = Rn(Nd(d)), g = Xi(i);
      function h() {
        if (m.length === 2 && (m[0].left > m[1].right || m[1].left > m[0].right) && l != null && u != null)
          return m.find((x) => l > x.left - g.left && l < x.right + g.right && u > x.top - g.top && u < x.bottom + g.bottom) || p;
        if (m.length >= 2) {
          if (_t(n) === "y") {
            const P = m[0], I = m[m.length - 1], y = Zt(n) === "top", A = P.top, O = I.bottom, $ = y ? P.left : I.left, _ = y ? P.right : I.right;
            return Rn({
              x: $,
              y: A,
              width: _ - $,
              height: O - A
            });
          }
          const x = Zt(n) === "left", w = Pt(...m.map((P) => P.right)), k = Ut(...m.map((P) => P.left)), C = m.filter((P) => x ? P.left === k : P.right === w), j = C[0].top, R = C[C.length - 1].bottom;
          return Rn({
            x: k,
            y: j,
            width: w - k,
            height: R - j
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
}, Pd = /* @__PURE__ */ new Set(["left", "top"]);
async function Og(e, t) {
  const {
    placement: n,
    platform: o,
    elements: r
  } = e, s = await (o.isRTL == null ? void 0 : o.isRTL(r.floating)), a = Zt(n), i = Ho(n), l = _t(n) === "y", u = Pd.has(a) ? -1 : 1, d = s && l ? -1 : 1, m = Jt(t, e);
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
  return i && typeof h == "number" && (g = i === "end" ? h * -1 : h), l ? {
    x: g * d,
    y: p * u
  } : {
    x: p * u,
    y: g * d
  };
}
const Lg = function(e) {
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
      } = t, l = await Og(t, e);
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
}, $g = function(e) {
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
      } = Jt(e, t), d = {
        x: n,
        y: o
      }, m = await s.detectOverflow(t, u), p = _t(r), g = Wi(p);
      let h = d[g], v = d[p];
      const x = (k, C) => Rd(C + m[k === "y" ? "top" : "left"], C, C - m[k === "y" ? "bottom" : "right"]);
      a && (h = x(g, h)), i && (v = x(p, v));
      const w = l.fn({
        ...t,
        [g]: h,
        [p]: v
      });
      return {
        ...w,
        data: {
          x: w.x - n,
          y: w.y - o,
          enabled: {
            [g]: a,
            [p]: i
          }
        }
      };
    }
  };
}, zg = function(e) {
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
        mainAxis: d = !0,
        crossAxis: m = !0
      } = Jt(e, t), p = {
        x: r,
        y: s
      }, g = _t(a), h = Wi(g);
      let v = p[h], x = p[g];
      const w = Jt(u, t), k = typeof w == "number" ? {
        mainAxis: w,
        crossAxis: 0
      } : {
        mainAxis: (n = w.mainAxis) != null ? n : 0,
        crossAxis: (o = w.crossAxis) != null ? o : 0
      };
      if (d) {
        const R = h === "y" ? "height" : "width", P = i.reference[h] - i.floating[R] + k.mainAxis, I = i.reference[h] + i.reference[R] - k.mainAxis;
        v < P ? v = P : v > I && (v = I);
      }
      if (m) {
        var C, j;
        const R = h === "y" ? "width" : "height", P = Pd.has(Zt(a)), I = i.reference[g] - i.floating[R] + (P && ((C = l.offset) == null ? void 0 : C[g]) || 0) + (P ? 0 : k.crossAxis), y = i.reference[g] + i.reference[R] + (P ? 0 : ((j = l.offset) == null ? void 0 : j[g]) || 0) - (P ? k.crossAxis : 0);
        x < I ? x = I : x > y && (x = y);
      }
      return {
        [h]: v,
        [g]: x
      };
    }
  };
}, _g = function(e) {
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
      } = Jt(e, t), l = await r.detectOverflow(t, i), u = Zt(n), d = Ho(n), m = _t(n) === "y", {
        width: p,
        height: g
      } = o.floating;
      let h, v;
      u === "top" || u === "bottom" ? (h = u, v = d === (await (r.isRTL == null ? void 0 : r.isRTL(s.floating)) ? "start" : "end") ? "left" : "right") : (v = u, h = d === "end" ? "top" : "bottom");
      const x = g - l.top - l.bottom, w = p - l.left - l.right, k = Ut(g - l[h], x), C = Ut(p - l[v], w), j = t.middlewareData.shift, R = !j;
      let P = k, I = C;
      j != null && j.enabled.x && (I = w), j != null && j.enabled.y && (P = x), R && !d && (m ? I = p - 2 * Pt(l.left, l.right) : P = g - 2 * Pt(l.top, l.bottom)), await a({
        ...t,
        availableWidth: I,
        availableHeight: P
      });
      const y = await r.getDimensions(s.floating);
      return p !== y.width || g !== y.height ? {
        reset: {
          rects: !0
        }
      } : {};
    }
  };
};
function Td(e) {
  const t = Gt(e);
  let n = parseFloat(t.width) || 0, o = parseFloat(t.height) || 0;
  const r = In(e), s = r ? e.offsetWidth : n, a = r ? e.offsetHeight : o, i = ws(n) !== s || ws(o) !== a;
  return i && (n = s, o = a), {
    width: n,
    height: o,
    $: i
  };
}
function Yi(e) {
  return gt(e) ? e : e.contextElement;
}
function jo(e) {
  const t = Yi(e);
  if (!In(t))
    return sn(1);
  const n = t.getBoundingClientRect(), {
    width: o,
    height: r,
    $: s
  } = Td(t);
  let a = (s ? ws(n.width) : n.width) / o, i = (s ? ws(n.height) : n.height) / r;
  return (!a || !Number.isFinite(a)) && (a = 1), (!i || !Number.isFinite(i)) && (i = 1), {
    x: a,
    y: i
  };
}
const Fg = /* @__PURE__ */ sn(0);
function Ad(e) {
  const t = vt(e);
  return !Ui() || !t.visualViewport ? Fg : {
    x: t.visualViewport.offsetLeft,
    y: t.visualViewport.offsetTop
  };
}
function Bg(e, t, n) {
  return t === void 0 && (t = !1), !!n && t && n === vt(e);
}
function Yn(e, t, n, o) {
  t === void 0 && (t = !1), n === void 0 && (n = !1);
  const r = e.getBoundingClientRect(), s = Yi(e);
  let a = sn(1);
  t && (o ? gt(o) && (a = jo(o)) : a = jo(e));
  const i = Bg(s, n, o) ? Ad(s) : sn(0);
  let l = (r.left + i.x) / a.x, u = (r.top + i.y) / a.y, d = r.width / a.x, m = r.height / a.y;
  if (s && o) {
    const p = vt(s), g = gt(o) ? vt(o) : o;
    let h = p, v = ri(h);
    for (; v && g !== h; ) {
      const x = jo(v), w = v.getBoundingClientRect(), k = Gt(v), C = w.left + (v.clientLeft + parseFloat(k.paddingLeft)) * x.x, j = w.top + (v.clientTop + parseFloat(k.paddingTop)) * x.y;
      l *= x.x, u *= x.y, d *= x.x, m *= x.y, l += C, u += j, h = vt(v), v = ri(h);
    }
  }
  return Rn({
    width: d,
    height: m,
    x: l,
    y: u
  });
}
function Hs(e, t) {
  const n = Vs(e).scrollLeft;
  return t ? t.left + n : Yn(dn(e)).left + n;
}
function Md(e, t) {
  const n = e.getBoundingClientRect(), o = n.left + t.scrollLeft - Hs(e, n), r = n.top + t.scrollTop;
  return {
    x: o,
    y: r
  };
}
function Vg(e) {
  let {
    elements: t,
    rect: n,
    offsetParent: o,
    strategy: r
  } = e;
  const s = r === "fixed", a = dn(o), i = t ? Bs(t.floating) : !1;
  if (o === a || i && s)
    return n;
  let l = {
    scrollLeft: 0,
    scrollTop: 0
  }, u = sn(1);
  const d = sn(0), m = In(o);
  if ((m || !s) && ((Vo(o) !== "body" || Fs(a)) && (l = Vs(o)), m)) {
    const g = Yn(o);
    u = jo(o), d.x = g.x + o.clientLeft, d.y = g.y + o.clientTop;
  }
  const p = a && !m && !s ? Md(a, l) : sn(0);
  return {
    width: n.width * u.x,
    height: n.height * u.y,
    x: n.x * u.x - l.scrollLeft * u.x + d.x + p.x,
    y: n.y * u.y - l.scrollTop * u.y + d.y + p.y
  };
}
function Hg(e) {
  return e.getClientRects ? Array.from(e.getClientRects()) : [];
}
function Ug(e) {
  const t = Vs(e), n = e.ownerDocument.body, o = Pt(e.scrollWidth, e.clientWidth, n.scrollWidth, n.clientWidth), r = Pt(e.scrollHeight, e.clientHeight, n.scrollHeight, n.clientHeight);
  let s = -t.scrollLeft + Hs(e);
  const a = -t.scrollTop;
  return Gt(n).direction === "rtl" && (s += Pt(e.clientWidth, n.clientWidth) - o), {
    width: o,
    height: r,
    x: s,
    y: a
  };
}
const Wg = 25;
function qg(e, t, n) {
  n === void 0 && (n = "viewport");
  const o = n === "layoutViewport", r = vt(e), s = dn(e), a = r.visualViewport;
  let i = s.clientWidth, l = s.clientHeight, u = 0, d = 0;
  if (a) {
    const p = !Ui() || t === "fixed";
    o ? p || (u = -a.offsetLeft, d = -a.offsetTop) : (i = a.width, l = a.height, p && (u = a.offsetLeft, d = a.offsetTop));
  }
  if (Hs(s) <= 0) {
    const p = s.ownerDocument, g = p.body, h = getComputedStyle(g), v = p.compatMode === "CSS1Compat" && parseFloat(h.marginLeft) + parseFloat(h.marginRight) || 0, x = Math.abs(s.clientWidth - g.clientWidth - v), w = getComputedStyle(s).scrollbarGutter === "stable both-edges" ? x / 2 : x;
    w <= Wg && (i -= w);
  }
  return {
    width: i,
    height: l,
    x: u,
    y: d
  };
}
function Kg(e, t) {
  const n = Yn(e, !0, t === "fixed"), o = n.top + e.clientTop, r = n.left + e.clientLeft, s = jo(e), a = e.clientWidth * s.x, i = e.clientHeight * s.y, l = r * s.x, u = o * s.y;
  return {
    width: a,
    height: i,
    x: l,
    y: u
  };
}
function El(e, t, n) {
  let o;
  if (t === "viewport" || t === "layoutViewport")
    o = qg(e, n, t);
  else if (t === "document")
    o = Ug(dn(e));
  else if (gt(t))
    o = Kg(t, n);
  else {
    const r = Ad(e);
    o = {
      x: t.x - r.x,
      y: t.y - r.y,
      width: t.width,
      height: t.height
    };
  }
  return Rn(o);
}
function Xg(e, t) {
  const n = t.get(e);
  if (n)
    return n;
  let o = yr(e, [], !1).filter((i) => gt(i) && Vo(i) !== "body"), r = null;
  const s = Gt(e).position === "fixed";
  let a = s ? Xn(e) : e;
  for (; gt(a) && !vr(a); ) {
    const i = Gt(a), l = Hi(a), u = r ? r.position : s ? "fixed" : "";
    !l && (u === "fixed" || u === "absolute" && i.position === "static") ? o = o.filter((m) => m !== a) : r = i, a = Xn(a);
  }
  return t.set(e, o), o;
}
function Yg(e) {
  let {
    element: t,
    boundary: n,
    rootBoundary: o,
    strategy: r
  } = e;
  const a = [...n === "clippingAncestors" ? Bs(t) ? [] : Xg(t, this._c) : [].concat(n), o], i = El(t, a[0], r);
  let l = i.top, u = i.right, d = i.bottom, m = i.left;
  for (let p = 1; p < a.length; p++) {
    const g = El(t, a[p], r);
    l = Pt(g.top, l), u = Ut(g.right, u), d = Ut(g.bottom, d), m = Pt(g.left, m);
  }
  return {
    width: u - m,
    height: d - l,
    x: m,
    y: l
  };
}
function Gg(e) {
  const {
    width: t,
    height: n
  } = Td(e);
  return {
    width: t,
    height: n
  };
}
function Jg(e, t, n) {
  const o = In(t), r = dn(t), s = n === "fixed", a = Yn(e, !0, s, t);
  let i = {
    scrollLeft: 0,
    scrollTop: 0
  };
  const l = sn(0);
  if ((o || !s) && ((Vo(t) !== "body" || Fs(r)) && (i = Vs(t)), o)) {
    const p = Yn(t, !0, s, t);
    l.x = p.x + t.clientLeft, l.y = p.y + t.clientTop;
  }
  !o && r && (l.x = Hs(r));
  const u = r && !o && !s ? Md(r, i) : sn(0), d = a.left + i.scrollLeft - l.x - u.x, m = a.top + i.scrollTop - l.y - u.y;
  return {
    x: d,
    y: m,
    width: a.width,
    height: a.height
  };
}
function Ra(e) {
  return Gt(e).position === "static";
}
function Rl(e, t) {
  if (!In(e) || Gt(e).position === "fixed")
    return null;
  if (t)
    return t(e);
  let n = e.offsetParent;
  return dn(e) === n && (n = n.ownerDocument.body), n;
}
function Id(e, t) {
  const n = vt(e);
  if (Bs(e))
    return n;
  if (!In(e)) {
    let r = Xn(e);
    for (; r && !vr(r); ) {
      if (gt(r) && !Ra(r))
        return r;
      r = Xn(r);
    }
    return n;
  }
  let o = Rl(e, t);
  for (; o && cg(o) && Ra(o); )
    o = Rl(o, t);
  return o && vr(o) && Ra(o) && !Hi(o) ? n : o || dg(e) || n;
}
const Zg = async function(e) {
  const t = this.getOffsetParent || Id, n = this.getDimensions, o = await n(e.floating);
  return {
    reference: Jg(e.reference, await t(e.floating), e.strategy),
    floating: {
      x: 0,
      y: 0,
      width: o.width,
      height: o.height
    }
  };
};
function Qg(e) {
  return Gt(e).direction === "rtl";
}
const ev = {
  convertOffsetParentRelativeRectToViewportRelativeRect: Vg,
  getDocumentElement: dn,
  getClippingRect: Yg,
  getOffsetParent: Id,
  getElementRects: Zg,
  getClientRects: Hg,
  getDimensions: Gg,
  getScale: jo,
  isElement: gt,
  isRTL: Qg
};
function Dd(e, t) {
  return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function tv(e, t, n) {
  let o = null, r;
  const s = dn(e);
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
      height: x
    } = p;
    if (d || t(), !v || !x)
      return;
    const w = ns(h), k = ns(s.clientWidth - (g + v)), C = ns(s.clientHeight - (h + x)), j = ns(g), P = {
      rootMargin: -w + "px " + -k + "px " + -C + "px " + -j + "px",
      threshold: Pt(0, Ut(1, m)) || 1
    };
    let I = !0;
    function y(A) {
      const O = A[0].intersectionRatio;
      if (!Dd(p, e.getBoundingClientRect()))
        return i();
      if (O !== m) {
        if (!I)
          return i();
        O ? i(!1, O) : r = setTimeout(() => {
          i(!1, 1e-7);
        }, 1e3);
      }
      I = !1;
    }
    try {
      o = new IntersectionObserver(y, {
        ...P,
        // Handle <iframe>s
        root: s.ownerDocument
      });
    } catch {
      o = new IntersectionObserver(y, P);
    }
    o.observe(e);
  }
  const l = vt(e), u = () => i(n);
  return l.addEventListener("resize", u), i(!0), () => {
    l.removeEventListener("resize", u), a();
  };
}
function Nl(e, t, n, o) {
  o === void 0 && (o = {});
  const {
    ancestorScroll: r = !0,
    ancestorResize: s = !0,
    elementResize: a = typeof ResizeObserver == "function",
    layoutShift: i = typeof IntersectionObserver == "function",
    animationFrame: l = !1
  } = o, u = Yi(e), d = r || s ? [...u ? yr(u) : [], ...t ? yr(t) : []] : [];
  d.forEach((w) => {
    r && w.addEventListener("scroll", n), s && w.addEventListener("resize", n);
  });
  const m = u && i ? tv(u, n, s) : null;
  let p = -1, g = null;
  a && (g = new ResizeObserver((w) => {
    let [k] = w;
    k && k.target === u && g && t && (g.unobserve(t), cancelAnimationFrame(p), p = requestAnimationFrame(() => {
      var C;
      (C = g) == null || C.observe(t);
    })), n();
  }), u && !l && g.observe(u), t && g.observe(t));
  let h, v = l ? Yn(e) : null;
  l && x();
  function x() {
    const w = Yn(e);
    v && !Dd(v, w) && n(), v = w, h = requestAnimationFrame(x);
  }
  return n(), () => {
    var w;
    d.forEach((k) => {
      r && k.removeEventListener("scroll", n), s && k.removeEventListener("resize", n);
    }), m?.(), (w = g) == null || w.disconnect(), g = null, l && cancelAnimationFrame(h);
  };
}
const nv = Lg, ov = $g, rv = Ag, sv = _g, av = Mg, Pl = Tg, iv = Dg, cv = zg, lv = (e, t, n) => {
  const o = /* @__PURE__ */ new Map(), r = n ?? {}, s = {
    ...ev,
    ...r.platform,
    _c: o
  };
  return Pg(e, t, {
    ...r,
    platform: s
  });
};
var uv = typeof document < "u", dv = function() {
}, cs = uv ? f.useLayoutEffect : dv;
function Ss(e, t) {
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
        if (!Ss(e[o], t[o]))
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
      if (!(s === "_owner" && e.$$typeof) && !Ss(e[s], t[s]))
        return !1;
    }
    return !0;
  }
  return e !== e && t !== t;
}
function Od(e) {
  return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function Tl(e, t) {
  const n = Od(e);
  return Math.round(t * n) / n;
}
function Na(e) {
  const t = f.useRef(e);
  return cs(() => {
    t.current = e;
  }), t;
}
function fv(e) {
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
  } = e, [d, m] = f.useState({
    x: 0,
    y: 0,
    strategy: n,
    placement: t,
    middlewareData: {},
    isPositioned: !1
  }), [p, g] = f.useState(o);
  Ss(p, o) || g(o);
  const [h, v] = f.useState(null), [x, w] = f.useState(null), k = f.useCallback((M) => {
    M !== P.current && (P.current = M, v(M));
  }, []), C = f.useCallback((M) => {
    M !== I.current && (I.current = M, w(M));
  }, []), j = s || h, R = a || x, P = f.useRef(null), I = f.useRef(null), y = f.useRef(d), A = l != null, O = Na(l), $ = Na(r), _ = Na(u), F = f.useCallback(() => {
    if (!P.current || !I.current)
      return;
    const M = {
      placement: t,
      strategy: n,
      middleware: p
    };
    $.current && (M.platform = $.current), lv(P.current, I.current, M).then((z) => {
      const D = {
        ...z,
        // The floating element's position may be recomputed while it's closed
        // but still mounted (such as when transitioning out). To ensure
        // `isPositioned` will be `false` initially on the next open, avoid
        // setting it to `true` when `open === false` (must be specified).
        isPositioned: _.current !== !1
      };
      B.current && !Ss(y.current, D) && (y.current = D, Yt.flushSync(() => {
        m(D);
      }));
    });
  }, [p, t, n, $, _]);
  cs(() => {
    u === !1 && y.current.isPositioned && (y.current.isPositioned = !1, m((M) => ({
      ...M,
      isPositioned: !1
    })));
  }, [u]);
  const B = f.useRef(!1);
  cs(() => (B.current = !0, () => {
    B.current = !1;
  }), []), cs(() => {
    if (j && (P.current = j), R && (I.current = R), j && R) {
      if (O.current)
        return O.current(j, R, F);
      F();
    }
  }, [j, R, F, O, A]);
  const V = f.useMemo(() => ({
    reference: P,
    floating: I,
    setReference: k,
    setFloating: C
  }), [k, C]), T = f.useMemo(() => ({
    reference: j,
    floating: R
  }), [j, R]), N = f.useMemo(() => {
    const M = {
      position: n,
      left: 0,
      top: 0
    };
    if (!T.floating)
      return M;
    const z = Tl(T.floating, d.x), D = Tl(T.floating, d.y);
    return i ? {
      ...M,
      transform: "translate(" + z + "px, " + D + "px)",
      ...Od(T.floating) >= 1.5 && {
        willChange: "transform"
      }
    } : {
      position: n,
      left: z,
      top: D
    };
  }, [n, i, T.floating, d.x, d.y]);
  return f.useMemo(() => ({
    ...d,
    update: F,
    refs: V,
    elements: T,
    floatingStyles: N
  }), [d, F, V, T, N]);
}
const pv = (e) => {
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
      return o && t(o) ? o.current != null ? Pl({
        element: o.current,
        padding: r
      }).fn(n) : {} : o ? Pl({
        element: o,
        padding: r
      }).fn(n) : {};
    }
  };
}, hv = (e, t) => {
  const n = nv(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, mv = (e, t) => {
  const n = ov(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, gv = (e, t) => ({
  fn: cv(e).fn,
  options: [e, t]
}), vv = (e, t) => {
  const n = rv(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, yv = (e, t) => {
  const n = sv(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, bv = (e, t) => {
  const n = av(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, Al = (e, t) => {
  const n = iv(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, wv = (e, t) => {
  const n = pv(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
};
function Ld(e) {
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
const xv = {
  ...qu
};
let Ml = !1, Sv = 0;
const Il = () => (
  // Ensure the id is unique with multiple independent versions of Floating UI
  // on <React 18
  "floating-ui-" + Math.random().toString(36).slice(2, 6) + Sv++
);
function Cv() {
  const [e, t] = f.useState(() => Ml ? Il() : void 0);
  return ai(() => {
    e == null && t(Il());
  }, []), f.useEffect(() => {
    Ml = !0;
  }, []), e;
}
const jv = xv.useId, kv = jv || Cv;
function Ev() {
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
const Rv = /* @__PURE__ */ f.createContext(null), Nv = /* @__PURE__ */ f.createContext(null), Pv = () => {
  var e;
  return ((e = f.useContext(Rv)) == null ? void 0 : e.id) || null;
}, Tv = () => f.useContext(Nv);
function Av(e) {
  const {
    open: t = !1,
    onOpenChange: n,
    elements: o
  } = e, r = kv(), s = f.useRef({}), [a] = f.useState(() => Ev()), i = Pv() != null, [l, u] = f.useState(o.reference), d = Eg((g, h, v) => {
    s.current.openEvent = g ? h : void 0, a.emit("openchange", {
      open: g,
      event: h,
      reason: v,
      nested: i
    }), n?.(g, h, v);
  }), m = f.useMemo(() => ({
    setPositionReference: u
  }), []), p = f.useMemo(() => ({
    reference: l || o.reference || null,
    floating: o.floating || null,
    domReference: o.reference
  }), [l, o.reference, o.floating]);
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
function Mv(e) {
  var t, n;
  let {
    elements: o,
    ...r
  } = e === void 0 ? {} : e;
  const {
    nodeId: s
  } = r, a = Av({
    ...r,
    elements: {
      reference: (t = o?.reference) != null ? t : null,
      floating: (n = o?.floating) != null ? n : null
    }
  }), i = r.rootContext || a, l = i.elements, [u, d] = f.useState(null), [m, p] = f.useState(null), h = l?.domReference || u, v = f.useRef(null), x = Tv();
  ai(() => {
    h && (v.current = h);
  }, [h]);
  const w = fv({
    ...r,
    elements: {
      ...l,
      ...m && {
        reference: m
      }
    }
  }), k = f.useCallback((I) => {
    const y = gt(I) ? {
      getBoundingClientRect: () => I.getBoundingClientRect(),
      getClientRects: () => I.getClientRects(),
      contextElement: I
    } : I;
    p(y), w.refs.setReference(y);
  }, [w.refs]), C = f.useCallback((I) => {
    (gt(I) || I === null) && (v.current = I, d(I)), (gt(w.refs.reference.current) || w.refs.reference.current === null || // Don't allow setting virtual elements using the old technique back to
    // `null` to support `positionReference` + an unstable `reference`
    // callback ref.
    I !== null && !gt(I)) && w.refs.setReference(I);
  }, [w.refs]), j = f.useMemo(() => ({
    ...w.refs,
    setReference: C,
    setPositionReference: k,
    domReference: v
  }), [w.refs, C, k]), R = f.useMemo(() => ({
    ...w.elements,
    domReference: h
  }), [w.elements, h]), P = f.useMemo(() => ({
    ...w,
    ...i,
    refs: j,
    elements: R,
    nodeId: s
  }), [w, j, R, s, i]);
  return ai(() => {
    i.dataRef.current.floatingContext = P;
    const I = x?.nodesRef.current.find((y) => y.id === s);
    I && (I.context = P);
  }), f.useMemo(() => ({
    ...w,
    context: P,
    refs: j,
    elements: R
  }), [w, j, R, P]);
}
const $d = {
  scrollHideDelay: 1e3,
  type: "hover",
  scrollbars: "xy"
}, zd = ze((e, { scrollbarSize: t, overscrollBehavior: n, scrollbars: o }) => {
  let r = n;
  return n && o && (o === "x" ? r = `${n} auto` : o === "y" && (r = `auto ${n}`)), { root: {
    "--scrollarea-scrollbar-size": Me(t),
    "--scrollarea-over-scroll-behavior": r
  } };
}), Dn = ie((e) => {
  const t = Q("ScrollArea", $d, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, scrollbarSize: i, vars: l, type: u, scrollHideDelay: d, viewportProps: m, viewportRef: p, onScrollPositionChange: g, children: h, offsetScrollbars: v, scrollbars: x, onBottomReached: w, onTopReached: k, onLeftReached: C, onRightReached: j, overscrollBehavior: R, startScrollPosition: P, verticalScrollbarPosition: I, attributes: y, ...A } = t, [O, $] = f.useState(!1), [_, F] = f.useState(!1), [B, V] = f.useState(!1), T = f.useRef(!0), N = f.useRef(!1), M = f.useRef(!0), z = f.useRef(!1), D = Ie({
    name: "ScrollArea",
    props: t,
    classes: Vi,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: y,
    vars: l,
    varsResolver: zd
  }), L = f.useRef(null), [U, W] = f.useState(null), J = f.useCallback((oe) => {
    W((ne) => ne === oe ? ne : oe);
  }, []), fe = Ld([
    p,
    L,
    J
  ]);
  return Pn(v === "present" ? U : null, () => {
    const oe = L.current;
    oe && (F(oe.scrollHeight > oe.clientHeight), V(oe.scrollWidth > oe.clientWidth));
  }), hr(() => {
    P && L.current && L.current.scrollTo({
      left: P.x ?? 0,
      top: P.y ?? 0
    });
  }, []), /* @__PURE__ */ c.jsxs(hd, {
    getStyles: D,
    type: u === "never" ? "always" : u,
    scrollHideDelay: d,
    scrollbars: x,
    ...D("root"),
    ...A,
    children: [
      /* @__PURE__ */ c.jsx(jd, {
        ...m,
        ...D("viewport", { style: m?.style }),
        ref: fe,
        "data-offset-scrollbars": v === !0 ? "xy" : v || void 0,
        "data-scrollbars": x || void 0,
        "data-vertical-scrollbar-position": I || void 0,
        "data-horizontal-hidden": v === "present" && !B ? "true" : void 0,
        "data-vertical-hidden": v === "present" && !_ ? "true" : void 0,
        onScroll: (oe) => {
          m?.onScroll?.(oe), g?.({
            x: oe.currentTarget.scrollLeft,
            y: oe.currentTarget.scrollTop
          });
          const { scrollTop: ne, scrollHeight: de, clientHeight: X, scrollLeft: K, scrollWidth: ce, clientWidth: we } = oe.currentTarget, me = ne - (de - X) >= -0.8, Ee = ne === 0;
          me && !N.current && w?.(), Ee && !T.current && k?.(), N.current = me, T.current = Ee;
          const re = K - (ce - we) >= -0.8, q = K === 0;
          re && !z.current && j?.(), q && !M.current && C?.(), z.current = re, M.current = q;
        },
        children: h
      }),
      (x === "xy" || x === "x") && /* @__PURE__ */ c.jsx(ni, {
        ...D("scrollbar"),
        orientation: "horizontal",
        "data-vertical-scrollbar-position": I || void 0,
        "data-hidden": u === "never" || v === "present" && !B ? !0 : void 0,
        forceMount: !0,
        onMouseEnter: () => $(!0),
        onMouseLeave: () => $(!1),
        children: /* @__PURE__ */ c.jsx(oi, { ...D("thumb") })
      }),
      (x === "xy" || x === "y") && /* @__PURE__ */ c.jsx(ni, {
        ...D("scrollbar"),
        orientation: "vertical",
        "data-vertical-scrollbar-position": I || void 0,
        "data-hidden": u === "never" || v === "present" && !_ ? !0 : void 0,
        forceMount: !0,
        onMouseEnter: () => $(!0),
        onMouseLeave: () => $(!1),
        children: /* @__PURE__ */ c.jsx(oi, { ...D("thumb") })
      }),
      /* @__PURE__ */ c.jsx(tg, {
        ...D("corner"),
        "data-vertical-scrollbar-position": I || void 0,
        "data-hovered": O || void 0,
        "data-hidden": u === "never" || void 0
      })
    ]
  });
});
Dn.displayName = "@mantine/core/ScrollArea";
const Gi = ie((e) => {
  const { children: t, classNames: n, styles: o, scrollbarSize: r, scrollHideDelay: s, type: a, dir: i, offsetScrollbars: l, overscrollBehavior: u, viewportRef: d, onScrollPositionChange: m, unstyled: p, variant: g, viewportProps: h, scrollbars: v, style: x, vars: w, onBottomReached: k, onTopReached: C, startScrollPosition: j, verticalScrollbarPosition: R, onOverflowChange: P, ...I } = Q("ScrollAreaAutosize", $d, e), y = f.useRef(null), [A, O] = f.useState(null), $ = f.useCallback((T) => {
    O((N) => N === T ? N : T);
  }, []), _ = Ld([
    d,
    y,
    $
  ]), F = f.useRef(!1), B = f.useRef(!1), V = f.useEffectEvent(() => {
    const T = y.current;
    if (!T || !P) return;
    const N = T.scrollHeight > T.clientHeight;
    N !== F.current && (B.current ? P(N) : (B.current = !0, N && P(!0)), F.current = N);
  });
  return Pn(P ? A : null, V), /* @__PURE__ */ c.jsx(ee, {
    ...I,
    variant: g,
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
      children: /* @__PURE__ */ c.jsx(Dn, {
        classNames: n,
        styles: o,
        scrollHideDelay: s,
        scrollbarSize: r,
        type: a,
        dir: i,
        offsetScrollbars: l,
        overscrollBehavior: u,
        viewportRef: _,
        onScrollPositionChange: m,
        unstyled: p,
        variant: g,
        viewportProps: h,
        vars: w,
        scrollbars: v,
        onBottomReached: k,
        onTopReached: C,
        startScrollPosition: j,
        verticalScrollbarPosition: R,
        "data-autosize": "true",
        children: t
      })
    })
  });
});
Dn.classes = Vi;
Dn.varsResolver = zd;
Gi.displayName = "@mantine/core/ScrollAreaAutosize";
Gi.classes = Vi;
Dn.Autosize = Gi;
var _d = { root: "m_515a97f8" };
const Ji = ie((e) => {
  const t = Q("VisuallyHidden", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, attributes: l, ...u } = t, d = Ie({
    name: "VisuallyHidden",
    classes: _d,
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
    ...d("root"),
    ...u
  });
});
Ji.classes = _d;
Ji.displayName = "@mantine/core/VisuallyHidden";
function Dl(e, t, n, o) {
  return e === "center" || o === "center" ? { top: t } : e === "end" ? { bottom: n } : e === "start" ? { top: n } : {};
}
function Ol(e, t, n, o, r) {
  return e === "center" || o === "center" ? { left: t } : e === "end" ? { [r === "ltr" ? "right" : "left"]: n } : e === "start" ? { [r === "ltr" ? "left" : "right"]: n } : {};
}
const Iv = {
  bottom: "borderTopLeftRadius",
  left: "borderTopRightRadius",
  right: "borderBottomLeftRadius",
  top: "borderBottomRightRadius"
};
function Dv({ position: e, arrowSize: t, dir: n }) {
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
function Ov({ position: e, arrowSize: t, arrowOffset: n, arrowRadius: o, arrowPosition: r, arrowX: s, arrowY: a, dir: i }) {
  if (r === "merge") {
    const p = Dv({
      position: e,
      arrowSize: t,
      dir: i
    });
    if (p) return p;
  }
  const [l, u = "center"] = e.split("-"), d = {
    width: t,
    height: t,
    transform: "rotate(45deg)",
    position: "absolute",
    [Iv[l]]: o
  }, m = -t / 2;
  return l === "left" ? {
    ...d,
    ...Dl(u, a, n, r),
    right: m,
    borderLeftColor: "transparent",
    borderBottomColor: "transparent",
    clipPath: "polygon(100% 0, 0 0, 100% 100%)"
  } : l === "right" ? {
    ...d,
    ...Dl(u, a, n, r),
    left: m,
    borderRightColor: "transparent",
    borderTopColor: "transparent",
    clipPath: "polygon(0 100%, 0 0, 100% 100%)"
  } : l === "top" ? {
    ...d,
    ...Ol(u, s, n, r, i),
    bottom: m,
    borderTopColor: "transparent",
    borderLeftColor: "transparent",
    clipPath: "polygon(0 100%, 100% 100%, 100% 0)"
  } : l === "bottom" ? {
    ...d,
    ...Ol(u, s, n, r, i),
    top: m,
    borderBottomColor: "transparent",
    borderRightColor: "transparent",
    clipPath: "polygon(0 100%, 0 0, 100% 0)"
  } : {};
}
function Lv({ position: e, dir: t }) {
  const [n, o] = e.split("-");
  if (!o) return;
  const r = o === "start" && t === "ltr" || o === "end" && t === "rtl";
  if (n === "bottom") return r ? { borderTopLeftRadius: 0 } : { borderTopRightRadius: 0 };
  if (n === "top") return r ? { borderBottomLeftRadius: 0 } : { borderBottomRightRadius: 0 };
  if (n === "left") return o === "start" ? { borderTopRightRadius: 0 } : { borderBottomRightRadius: 0 };
  if (n === "right") return o === "start" ? { borderTopLeftRadius: 0 } : { borderBottomLeftRadius: 0 };
}
function Fd({ position: e, arrowSize: t, arrowOffset: n, arrowRadius: o, arrowPosition: r, visible: s, arrowX: a, arrowY: i, style: l, ...u }) {
  const { dir: d } = Bo();
  return s ? /* @__PURE__ */ c.jsx("div", {
    role: "presentation",
    ...u,
    style: {
      ...l,
      ...Ov({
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
Fd.displayName = "@mantine/core/FloatingArrow";
function $v(e, t) {
  if (e === "rtl" && (t.includes("right") || t.includes("left"))) {
    const [n, o] = t.split("-"), r = n === "right" ? "left" : "right";
    return o === void 0 ? r : `${r}-${o}`;
  }
  return t;
}
const [zv, Zi] = tn("Popover component was not found in the tree");
function _v({ childProps: e, disabled: t, opened: n, longPressDelay: o = 500, setReference: r, open: s }) {
  const a = f.useRef(!1), i = f.useRef(!1), l = f.useRef(null), u = f.useRef(t);
  u.current = t;
  const d = (h, v, x) => {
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
      contextElement: x
    }), s();
  }, m = ho(e.onMouseDown, (h) => {
    t || h.button === 2 && h.stopPropagation();
  }), p = ho(e.onContextMenu, (h) => {
    t || h.defaultPrevented || (h.preventDefault(), !i.current && (d(h.clientX, h.clientY, h.currentTarget), a.current && (i.current = !0)));
  }), g = Um((h) => {
    if (u.current || i.current) return;
    const v = h, x = v.touches[0] ?? v.changedTouches[0];
    x && (d(x.clientX, x.clientY, l.current), i.current = !0);
  }, {
    threshold: o,
    events: ["touch"],
    cancelOnMove: !0,
    onStart: (h) => {
      a.current = !0, i.current = !1, l.current = h.currentTarget;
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
    onTouchStart: ho(e.onTouchStart, g.onTouchStart),
    onTouchEnd: ho(e.onTouchEnd, g.onTouchEnd),
    onTouchCancel: ho(e.onTouchCancel, g.onTouchCancel),
    onTouchMove: ho(e.onTouchMove, g.onTouchMove),
    style: t ? e.style : {
      ...e.style,
      WebkitTouchCallout: "none",
      WebkitUserSelect: "none",
      userSelect: "none"
    },
    "data-expanded": n ? !0 : void 0
  };
}
function Bd(e) {
  const { children: t, disabled: n, longPressDelay: o } = Q("PopoverContextMenu", null, e), r = $r(t);
  if (!r) throw new Error("Popover.ContextMenu component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const s = Zi(), a = _v({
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
Bd.displayName = "@mantine/core/PopoverContextMenu";
function Us({ children: e, active: t = !0, refProp: n = "ref", innerRef: o }) {
  const r = Tm(t), s = We(r, o), a = $r(e);
  return a ? f.cloneElement(a, { [n]: s }) : e;
}
function Vd(e) {
  return /* @__PURE__ */ c.jsx(Ji, {
    tabIndex: -1,
    "data-autofocus": !0,
    ...e
  });
}
Us.displayName = "@mantine/core/FocusTrap";
Vd.displayName = "@mantine/core/FocusTrapInitialFocus";
Us.InitialFocus = Vd;
var Hd = {
  dropdown: "m_38a85659",
  arrow: "m_a31dc6c1",
  overlay: "m_3d7bc908"
};
const Qi = ie((e) => {
  const t = Q("PopoverDropdown", null, e), { className: n, style: o, vars: r, children: s, onKeyDownCapture: a, variant: i, classNames: l, styles: u, ref: d, ...m } = t, p = Zi(), { dir: g } = Bo(), h = p.arrowPosition === "merge" && p.withArrow ? Lv({
    position: p.placement,
    dir: g
  }) : void 0, v = rd({
    opened: p.opened,
    shouldReturnFocus: p.returnFocus
  }), x = p.withRoles ? {
    "aria-labelledby": p.getTargetId(),
    id: p.getDropdownId(),
    role: "dialog",
    tabIndex: -1
  } : {}, w = We(d, p.floating);
  return p.disabled ? null : /* @__PURE__ */ c.jsx($i, {
    ...p.portalProps,
    withinPortal: p.withinPortal,
    children: /* @__PURE__ */ c.jsx(Ms, {
      mounted: p.opened,
      ...p.transitionProps,
      transition: p.transitionProps?.transition || "fade",
      duration: p.transitionProps?.duration ?? 150,
      keepMounted: p.keepMounted,
      keepMountedMode: p.keepMountedMode,
      exitDuration: typeof p.transitionProps?.exitDuration == "number" ? p.transitionProps.exitDuration : p.transitionProps?.duration,
      children: (k) => /* @__PURE__ */ c.jsx(Us, {
        active: p.trapFocus && p.opened,
        innerRef: w,
        children: /* @__PURE__ */ c.jsxs(ee, {
          ...x,
          ...m,
          variant: i,
          onKeyDownCapture: xm(() => {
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
            classNames: l,
            styles: u,
            style: [
              {
                ...k,
                ...h,
                zIndex: p.zIndex,
                top: p.y ?? 0,
                left: p.x ?? 0,
                width: p.width === "target" ? void 0 : Me(p.width),
                ...p.referenceHidden ? { display: "none" } : null
              },
              p.resolvedStyles?.dropdown,
              u?.dropdown,
              o
            ]
          }),
          children: [s, /* @__PURE__ */ c.jsx(Fd, {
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
              classNames: l,
              styles: u
            })
          })]
        })
      })
    })
  });
});
Qi.classes = Hd;
Qi.displayName = "@mantine/core/PopoverDropdown";
const Fv = {
  refProp: "ref",
  popupType: "dialog"
}, Ud = ie((e) => {
  const { children: t, refProp: n, popupType: o, ref: r, ...s } = Q("PopoverTarget", Fv, e), a = $r(t);
  if (!a) throw new Error("Popover.Target component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const i = s, l = Zi(), u = We(l.reference, fd(a), r), d = l.withRoles ? {
    "aria-haspopup": o,
    "aria-expanded": l.opened,
    "aria-controls": l.opened ? l.getDropdownId() : void 0,
    id: l.getTargetId()
  } : {}, m = a.props;
  return f.cloneElement(a, {
    ...i,
    ...d,
    ...l.targetProps,
    className: un(l.targetProps.className, i.className, m.className),
    [n]: u,
    ...l.controlled ? null : { onClick: (p) => {
      l.onToggle(), m.onClick?.(p);
    } }
  });
});
Ud.displayName = "@mantine/core/PopoverTarget";
function Bv(e) {
  if (e === void 0) return {
    shift: !0,
    flip: !0
  };
  const t = { ...e };
  return e.shift === void 0 && (t.shift = !0), e.flip === void 0 && (t.flip = !0), t;
}
function Vv(e, t, n, o) {
  const r = Bv(e.middlewares), s = [hv(e.offset), bv()];
  if (r.flip && !n) {
    const a = typeof r.flip == "boolean" ? {} : r.flip, i = o ? {
      fallbackStrategy: "initialPlacement",
      ...a
    } : a;
    s.push(vv(i));
  }
  if (r.shift) {
    const a = typeof r.shift == "boolean" ? {} : r.shift;
    s.push(mv((i) => {
      const l = i.placement.startsWith("top") || i.placement.startsWith("bottom");
      return {
        limiter: gv(),
        padding: 5,
        ...e.width === "target" && l ? { mainAxis: !1 } : null,
        ...a
      };
    }));
  }
  return r.inline && s.push(typeof r.inline == "boolean" ? Al() : Al(r.inline)), s.push(wv({
    element: e.arrowRef,
    padding: e.arrowOffset
  })), (r.size || e.width === "target") && s.push(yv({
    ...typeof r.size == "boolean" ? {} : r.size,
    apply({ rects: a, availableWidth: i, availableHeight: l, ...u }) {
      const d = t().refs.floating.current?.style ?? {};
      r.size && (typeof r.size == "object" && r.size.apply ? r.size.apply({
        rects: a,
        availableWidth: i,
        availableHeight: l,
        ...u
      }) : Object.assign(d, {
        maxWidth: `${i}px`,
        maxHeight: `${l}px`
      })), e.width === "target" && Object.assign(d, { width: `${a.reference.width}px` });
    }
  })), s;
}
function Hv(e) {
  const [t, n] = Qe({
    value: e.opened,
    defaultValue: e.defaultOpened,
    finalValue: !1,
    onChange: e.onChange
  }), o = f.useRef(t), r = f.useRef(!1), [s, a] = f.useState(null), i = e.preventPositionChangeWhenVisible !== !1, l = f.useRef(t);
  t !== l.current && (l.current = t, t && s !== null && a(null));
  const u = f.useRef(e.position);
  e.position !== u.current && (u.current = e.position, r.current = !1, s !== null && a(null));
  const d = f.useCallback(() => a(null), []), m = () => {
    t && !e.disabled && n(!1);
  }, p = () => {
    e.disabled || n(!t);
  }, g = Mv({
    open: t,
    strategy: e.strategy,
    placement: i ? s ?? e.position : e.position,
    middleware: Vv(e, () => g, i && s !== null, i),
    whileElementsMounted: e.keepMounted ? void 0 : Nl
  });
  f.useEffect(() => {
    if (!e.keepMounted) return;
    const v = g.refs.reference.current, x = g.refs.floating.current;
    if (t && v && x) return Nl(v, x, g.update);
  }, [
    e.keepMounted,
    t,
    g.update,
    g.elements.reference,
    g.elements.floating
  ]), hr(() => {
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
  return hr(() => {
    h.current !== g.placement && (h.current = g.placement, e.onPositionChange?.(g.placement));
  }, [g.placement]), Nn(() => {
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
const Uv = {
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
  zIndex: Fo("popover"),
  __staticSelector: "Popover",
  width: "max-content"
}, Wd = ze((e, { radius: t, shadow: n }) => ({ dropdown: {
  "--popover-radius": t === void 0 ? void 0 : Ct(t),
  "--popover-shadow": Ku(n)
} }));
function qe(e) {
  const t = Q("Popover", Uv, e), { children: n, position: o, offset: r, onPositionChange: s, opened: a, transitionProps: i, onExitTransitionEnd: l, onEnterTransitionEnd: u, width: d, middlewares: m, withArrow: p, arrowSize: g, arrowOffset: h, arrowRadius: v, arrowPosition: x, unstyled: w, classNames: k, styles: C, closeOnClickOutside: j, withinPortal: R, portalProps: P, closeOnEscape: I, clickOutsideEvents: y, trapFocus: A, onClose: O, onDismiss: $, onOpen: _, onChange: F, zIndex: B, radius: V, shadow: T, id: N, defaultOpened: M, __staticSelector: z, withRoles: D, disabled: L, returnFocus: U, variant: W, keepMounted: J, keepMountedMode: fe, vars: oe, floatingStrategy: ne, withOverlay: de, overlayProps: X, hideDetached: K, attributes: ce, preventPositionChangeWhenVisible: we, ...me } = t, Ee = Ie({
    name: z,
    props: t,
    classes: Hd,
    classNames: k,
    styles: C,
    unstyled: w,
    attributes: ce,
    rootSelector: "dropdown",
    vars: oe,
    varsResolver: Wd
  }), { resolvedStyles: re } = Lr({
    classNames: k,
    styles: C,
    props: t
  }), q = f.useRef(null), [H, G] = f.useState(null), [ue, Re] = f.useState(null), { dir: De } = Bo(), ye = Di(), be = It(N), Ce = Hv({
    middlewares: m,
    width: d,
    position: $v(De, o),
    offset: typeof r == "number" ? r + (p ? g / 2 : 0) : r,
    arrowRef: q,
    arrowOffset: h,
    onPositionChange: s,
    opened: a,
    defaultOpened: M,
    onChange: F,
    onOpen: _,
    onClose: O,
    onDismiss: $,
    strategy: ne,
    disabled: L,
    preventPositionChangeWhenVisible: we,
    keepMounted: J
  });
  od(() => {
    j && (Ce.onClose(), $?.());
  }, y, [H, ue]);
  const Oe = f.useCallback((bt) => {
    G(bt), Ce.floating.refs.setReference(bt);
  }, [Ce.floating.refs.setReference]), he = f.useCallback((bt) => {
    Re(bt), Ce.floating.refs.setFloating(bt);
  }, [Ce.floating.refs.setFloating]), yt = f.useCallback(() => {
    i?.onExited?.(), l?.(), Ce.resetLockedPlacement();
  }, [
    i?.onExited,
    l,
    Ce.resetLockedPlacement
  ]), Te = f.useCallback(() => {
    i?.onEntered?.(), u?.();
  }, [i?.onEntered, u]);
  return /* @__PURE__ */ c.jsxs(zv, {
    value: {
      returnFocus: U,
      disabled: L,
      controlled: Ce.controlled,
      reference: Oe,
      floating: he,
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
      width: d,
      withArrow: p,
      arrowSize: g,
      arrowOffset: h,
      arrowRadius: v,
      arrowPosition: x,
      placement: Ce.floating.placement,
      trapFocus: A,
      withinPortal: R,
      portalProps: P,
      zIndex: B,
      radius: V,
      shadow: T,
      closeOnEscape: I,
      onDismiss: $,
      onClose: Ce.onClose,
      onToggle: Ce.onToggle,
      getTargetId: () => be,
      getDropdownId: () => `${be}-dropdown`,
      withRoles: D,
      targetProps: me,
      __staticSelector: z,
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
    children: [n, de && /* @__PURE__ */ c.jsx(Ms, {
      transition: "fade",
      mounted: Ce.opened,
      duration: i?.duration || 250,
      exitDuration: i?.exitDuration || 250,
      children: (bt) => /* @__PURE__ */ c.jsx($i, {
        withinPortal: R,
        children: /* @__PURE__ */ c.jsx(Zu, {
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
qe.Target = Ud;
qe.Dropdown = Qi;
qe.ContextMenu = Bd;
qe.varsResolver = Wd;
qe.displayName = "@mantine/core/Popover";
qe.extend = (e) => e;
qe.withProps = (e) => {
  const t = (n) => /* @__PURE__ */ c.jsx(qe, {
    ...e,
    ...n
  });
  return t.extend = qe.extend, t.displayName = `WithProps(${qe.displayName})`, t;
};
const [Wv, fn] = tn("ModalBase component was not found in tree");
function qv({ opened: e, transitionDuration: t }) {
  const [n, o] = f.useState(e), r = f.useRef(-1), s = Oi() ? 0 : t;
  return f.useEffect(() => (e ? (o(!0), window.clearTimeout(r.current)) : s === 0 ? o(!1) : r.current = window.setTimeout(() => o(!1), s), () => window.clearTimeout(r.current)), [e, s]), n;
}
function Kv({ id: e, transitionProps: t, opened: n, trapFocus: o, closeOnEscape: r, onClose: s, returnFocus: a, handledEscapeEvents: i }) {
  const l = It(e), [u, d] = f.useState(!1), [m, p] = f.useState(!1), g = typeof t?.duration == "number" ? t?.duration : 200, h = qv({
    opened: n,
    transitionDuration: g
  });
  return Im("keydown", (v) => {
    v.key === "Escape" && r && !v.isComposing && n && !i?.has(v) && v.target?.getAttribute("data-mantine-stop-propagation") !== "true" && (i?.add(v), s());
  }, { capture: !0 }), rd({
    opened: n,
    shouldReturnFocus: o && a
  }), {
    _id: l,
    titleMounted: u,
    bodyMounted: m,
    shouldLockScroll: h,
    setTitleMounted: d,
    setBodyMounted: p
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
function qd(e, t) {
  var n = {};
  for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++)
      t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
  return n;
}
function Xv(e, t, n) {
  if (n || arguments.length === 2) for (var o = 0, r = t.length, s; o < r; o++)
    (s || !(o in t)) && (s || (s = Array.prototype.slice.call(t, 0, o)), s[o] = t[o]);
  return e.concat(s || Array.prototype.slice.call(t));
}
var ls = "right-scroll-bar-position", us = "width-before-scroll-bar", Yv = "with-scroll-bars-hidden", Gv = "--removed-body-scroll-bar-size";
function Pa(e, t) {
  return typeof e == "function" ? e(t) : e && (e.current = t), e;
}
function Jv(e, t) {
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
var Zv = typeof window < "u" ? f.useLayoutEffect : f.useEffect, Ll = /* @__PURE__ */ new WeakMap();
function Qv(e, t) {
  var n = Jv(null, function(o) {
    return e.forEach(function(r) {
      return Pa(r, o);
    });
  });
  return Zv(function() {
    var o = Ll.get(n);
    if (o) {
      var r = new Set(o), s = new Set(e), a = n.current;
      r.forEach(function(i) {
        s.has(i) || Pa(i, null);
      }), s.forEach(function(i) {
        r.has(i) || Pa(i, a);
      });
    }
    Ll.set(n, e);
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
        var d = a;
        a = [], d.forEach(s);
      }, u = function() {
        return Promise.resolve().then(l);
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
function ny(e) {
  e === void 0 && (e = {});
  var t = ty(null);
  return t.options = Kt({ async: !0, ssr: !1 }, e), t;
}
var Kd = function(e) {
  var t = e.sideCar, n = qd(e, ["sideCar"]);
  if (!t)
    throw new Error("Sidecar: please provide `sideCar` property to import the right car");
  var o = t.read();
  if (!o)
    throw new Error("Sidecar medium not found");
  return f.createElement(o, Kt({}, n));
};
Kd.isSideCarExport = !0;
function oy(e, t) {
  return e.useMedium(t), Kd;
}
var Xd = ny(), Ta = function() {
}, Ws = f.forwardRef(function(e, t) {
  var n = f.useRef(null), o = f.useState({
    onScrollCapture: Ta,
    onWheelCapture: Ta,
    onTouchMoveCapture: Ta
  }), r = o[0], s = o[1], a = e.forwardProps, i = e.children, l = e.className, u = e.removeScrollBar, d = e.enabled, m = e.shards, p = e.sideCar, g = e.noRelative, h = e.noIsolation, v = e.inert, x = e.allowPinchZoom, w = e.as, k = w === void 0 ? "div" : w, C = e.gapMode, j = qd(e, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noRelative", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]), R = p, P = Qv([n, t]), I = Kt(Kt({}, j), r);
  return f.createElement(
    f.Fragment,
    null,
    d && f.createElement(R, { sideCar: Xd, removeScrollBar: u, shards: m, noRelative: g, noIsolation: h, inert: v, setCallbacks: s, allowPinchZoom: !!x, lockRef: n, gapMode: C }),
    a ? f.cloneElement(f.Children.only(i), Kt(Kt({}, I), { ref: P })) : f.createElement(k, Kt({}, I, { className: l, ref: P }), i)
  );
});
Ws.defaultProps = {
  enabled: !0,
  removeScrollBar: !0,
  inert: !1
};
Ws.classNames = {
  fullWidth: us,
  zeroRight: ls
};
var ry = function() {
  if (typeof __webpack_nonce__ < "u")
    return __webpack_nonce__;
};
function sy() {
  if (!document)
    return null;
  var e = document.createElement("style");
  e.type = "text/css";
  var t = ry();
  return t && e.setAttribute("nonce", t), e;
}
function ay(e, t) {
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
      e == 0 && (t = sy()) && (ay(t, n), iy(t)), e++;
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
}, Yd = function() {
  var e = ly(), t = function(n) {
    var o = n.styles, r = n.dynamic;
    return e(o, r), null;
  };
  return t;
}, uy = {
  left: 0,
  top: 0,
  right: 0,
  gap: 0
}, Aa = function(e) {
  return parseInt(e || "", 10) || 0;
}, dy = function(e) {
  var t = window.getComputedStyle(document.body), n = t[e === "padding" ? "paddingLeft" : "marginLeft"], o = t[e === "padding" ? "paddingTop" : "marginTop"], r = t[e === "padding" ? "paddingRight" : "marginRight"];
  return [Aa(n), Aa(o), Aa(r)];
}, fy = function(e) {
  if (e === void 0 && (e = "margin"), typeof window > "u")
    return uy;
  var t = dy(e), n = document.documentElement.clientWidth, o = window.innerWidth;
  return {
    left: t[0],
    top: t[1],
    right: t[2],
    gap: Math.max(0, o - n + t[2] - t[0])
  };
}, py = Yd(), ko = "data-scroll-locked", hy = function(e, t, n, o) {
  var r = e.left, s = e.top, a = e.right, i = e.gap;
  return n === void 0 && (n = "margin"), `
  .`.concat(Yv, ` {
   overflow: hidden `).concat(o, `;
   padding-right: `).concat(i, "px ").concat(o, `;
  }
  body[`).concat(ko, `] {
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
  
  .`).concat(ls, ` {
    right: `).concat(i, "px ").concat(o, `;
  }
  
  .`).concat(us, ` {
    margin-right: `).concat(i, "px ").concat(o, `;
  }
  
  .`).concat(ls, " .").concat(ls, ` {
    right: 0 `).concat(o, `;
  }
  
  .`).concat(us, " .").concat(us, ` {
    margin-right: 0 `).concat(o, `;
  }
  
  body[`).concat(ko, `] {
    `).concat(Gv, ": ").concat(i, `px;
  }
`);
}, $l = function() {
  var e = parseInt(document.body.getAttribute(ko) || "0", 10);
  return isFinite(e) ? e : 0;
}, my = function() {
  f.useEffect(function() {
    return document.body.setAttribute(ko, ($l() + 1).toString()), function() {
      var e = $l() - 1;
      e <= 0 ? document.body.removeAttribute(ko) : document.body.setAttribute(ko, e.toString());
    };
  }, []);
}, gy = function(e) {
  var t = e.noRelative, n = e.noImportant, o = e.gapMode, r = o === void 0 ? "margin" : o;
  my();
  var s = f.useMemo(function() {
    return fy(r);
  }, [r]);
  return f.createElement(py, { styles: hy(s, !t, r, n ? "" : "!important") });
}, ii = !1;
if (typeof window < "u")
  try {
    var os = Object.defineProperty({}, "passive", {
      get: function() {
        return ii = !0, !0;
      }
    });
    window.addEventListener("test", os, os), window.removeEventListener("test", os, os);
  } catch {
    ii = !1;
  }
var mo = ii ? { passive: !1 } : !1, vy = function(e) {
  return e.tagName === "TEXTAREA";
}, Gd = function(e, t) {
  if (!(e instanceof Element))
    return !1;
  var n = window.getComputedStyle(e);
  return (
    // not-not-scrollable
    n[t] !== "hidden" && // contains scroll inside self
    !(n.overflowY === n.overflowX && !vy(e) && n[t] === "visible")
  );
}, yy = function(e) {
  return Gd(e, "overflowY");
}, by = function(e) {
  return Gd(e, "overflowX");
}, zl = function(e, t) {
  var n = t.ownerDocument, o = t;
  do {
    typeof ShadowRoot < "u" && o instanceof ShadowRoot && (o = o.host);
    var r = Jd(e, o);
    if (r) {
      var s = Zd(e, o), a = s[1], i = s[2];
      if (a > i)
        return !0;
    }
    o = o.parentNode;
  } while (o && o !== n.body);
  return !1;
}, wy = function(e) {
  var t = e.scrollTop, n = e.scrollHeight, o = e.clientHeight;
  return [
    t,
    n,
    o
  ];
}, xy = function(e) {
  var t = e.scrollLeft, n = e.scrollWidth, o = e.clientWidth;
  return [
    t,
    n,
    o
  ];
}, Jd = function(e, t) {
  return e === "v" ? yy(t) : by(t);
}, Zd = function(e, t) {
  return e === "v" ? wy(t) : xy(t);
}, Sy = function(e, t) {
  return e === "h" && t === "rtl" ? -1 : 1;
}, Cy = function(e, t, n, o, r) {
  var s = Sy(e, window.getComputedStyle(t).direction), a = s * o, i = n.target, l = t.contains(i), u = !1, d = a > 0, m = 0, p = 0;
  do {
    if (!i)
      break;
    var g = Zd(e, i), h = g[0], v = g[1], x = g[2], w = v - x - s * h;
    (h || w) && Jd(e, i) && (m += w, p += h);
    var k = i.parentNode;
    i = k && k.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? k.host : k;
  } while (
    // portaled content
    !l && i !== document.body || // self content
    l && (t.contains(i) || t === i)
  );
  return (d && Math.abs(m) < 1 || !d && Math.abs(p) < 1) && (u = !0), u;
}, rs = function(e) {
  return "changedTouches" in e ? [e.changedTouches[0].clientX, e.changedTouches[0].clientY] : [0, 0];
}, _l = function(e) {
  return [e.deltaX, e.deltaY];
}, Fl = function(e) {
  return e && "current" in e ? e.current : e;
}, jy = function(e, t) {
  return e[0] === t[0] && e[1] === t[1];
}, ky = function(e) {
  return `
  .block-interactivity-`.concat(e, ` {pointer-events: none;}
  .allow-interactivity-`).concat(e, ` {pointer-events: all;}
`);
}, Ey = 0, go = [];
function Ry(e) {
  var t = f.useRef([]), n = f.useRef([0, 0]), o = f.useRef(), r = f.useState(Ey++)[0], s = f.useState(Yd)[0], a = f.useRef(e);
  f.useEffect(function() {
    a.current = e;
  }, [e]), f.useEffect(function() {
    if (e.inert) {
      document.body.classList.add("block-interactivity-".concat(r));
      var v = Xv([e.lockRef.current], (e.shards || []).map(Fl), !0).filter(Boolean);
      return v.forEach(function(x) {
        return x.classList.add("allow-interactivity-".concat(r));
      }), function() {
        document.body.classList.remove("block-interactivity-".concat(r)), v.forEach(function(x) {
          return x.classList.remove("allow-interactivity-".concat(r));
        });
      };
    }
  }, [e.inert, e.lockRef.current, e.shards]);
  var i = f.useCallback(function(v, x) {
    if ("touches" in v && v.touches.length === 2 || v.type === "wheel" && v.ctrlKey)
      return !a.current.allowPinchZoom;
    var w = rs(v), k = n.current, C = "deltaX" in v ? v.deltaX : k[0] - w[0], j = "deltaY" in v ? v.deltaY : k[1] - w[1], R, P = v.target, I = Math.abs(C) > Math.abs(j) ? "h" : "v";
    if ("touches" in v && I === "h" && P.type === "range")
      return !1;
    var y = window.getSelection(), A = y && y.anchorNode, O = A ? A === P || A.contains(P) : !1;
    if (O)
      return !1;
    var $ = zl(I, P);
    if (!$)
      return !0;
    if ($ ? R = I : (R = I === "v" ? "h" : "v", $ = zl(I, P)), !$)
      return !1;
    if (!o.current && "changedTouches" in v && (C || j) && (o.current = R), !R)
      return !0;
    var _ = o.current || R;
    return Cy(_, x, v, _ === "h" ? C : j);
  }, []), l = f.useCallback(function(v) {
    var x = v;
    if (!(!go.length || go[go.length - 1] !== s)) {
      var w = "deltaY" in x ? _l(x) : rs(x), k = t.current.filter(function(R) {
        return R.name === x.type && (R.target === x.target || x.target === R.shadowParent) && jy(R.delta, w);
      })[0];
      if (k && k.should) {
        x.cancelable && x.preventDefault();
        return;
      }
      if (!k) {
        var C = (a.current.shards || []).map(Fl).filter(Boolean).filter(function(R) {
          return R.contains(x.target);
        }), j = C.length > 0 ? i(x, C[0]) : !a.current.noIsolation;
        j && x.cancelable && x.preventDefault();
      }
    }
  }, []), u = f.useCallback(function(v, x, w, k) {
    var C = { name: v, delta: x, target: w, should: k, shadowParent: Ny(w) };
    t.current.push(C), setTimeout(function() {
      t.current = t.current.filter(function(j) {
        return j !== C;
      });
    }, 1);
  }, []), d = f.useCallback(function(v) {
    n.current = rs(v), o.current = void 0;
  }, []), m = f.useCallback(function(v) {
    u(v.type, _l(v), v.target, i(v, e.lockRef.current));
  }, []), p = f.useCallback(function(v) {
    u(v.type, rs(v), v.target, i(v, e.lockRef.current));
  }, []);
  f.useEffect(function() {
    return go.push(s), e.setCallbacks({
      onScrollCapture: m,
      onWheelCapture: m,
      onTouchMoveCapture: p
    }), document.addEventListener("wheel", l, mo), document.addEventListener("touchmove", l, mo), document.addEventListener("touchstart", d, mo), function() {
      go = go.filter(function(v) {
        return v !== s;
      }), document.removeEventListener("wheel", l, mo), document.removeEventListener("touchmove", l, mo), document.removeEventListener("touchstart", d, mo);
    };
  }, []);
  var g = e.removeScrollBar, h = e.inert;
  return f.createElement(
    f.Fragment,
    null,
    h ? f.createElement(s, { styles: ky(r) }) : null,
    g ? f.createElement(gy, { noRelative: e.noRelative, gapMode: e.gapMode }) : null
  );
}
function Ny(e) {
  for (var t = null; e !== null; )
    e instanceof ShadowRoot && (t = e.host, e = e.host), e = e.parentNode;
  return t;
}
const Py = oy(Xd, Ry);
var Qd = f.forwardRef(function(e, t) {
  return f.createElement(Ws, Kt({}, e, { ref: t, sideCar: Py }));
});
Qd.classNames = Ws.classNames;
function ef({ keepMounted: e, keepMountedMode: t = "activity", opened: n, onClose: o, id: r, transitionProps: s, onExitTransitionEnd: a, onEnterTransitionEnd: i, trapFocus: l, closeOnEscape: u, returnFocus: d, closeOnClickOutside: m, withinPortal: p, portalProps: g, lockScroll: h, children: v, zIndex: x, shadow: w, padding: k, __vars: C, unstyled: j, removeScrollProps: R, __handledEscapeEvents: P, ...I }) {
  const { _id: y, titleMounted: A, bodyMounted: O, shouldLockScroll: $, setTitleMounted: _, setBodyMounted: F } = Kv({
    id: r,
    transitionProps: s,
    opened: n,
    trapFocus: l,
    closeOnEscape: u,
    onClose: o,
    returnFocus: d,
    handledEscapeEvents: P
  }), { key: B, ...V } = R || {};
  return /* @__PURE__ */ c.jsx($i, {
    ...g,
    withinPortal: p,
    children: /* @__PURE__ */ c.jsx(Wv, {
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
        getTitleId: () => `${y}-title`,
        getBodyId: () => `${y}-body`,
        titleMounted: A,
        bodyMounted: O,
        setTitleMounted: _,
        setBodyMounted: F,
        trapFocus: l,
        closeOnEscape: u,
        zIndex: x,
        unstyled: j
      },
      children: /* @__PURE__ */ c.jsx(Qd, {
        enabled: $ && h,
        ...V,
        children: /* @__PURE__ */ c.jsx(ee, {
          ...I,
          id: y,
          __vars: {
            ...C,
            "--mb-z-index": (x || Fo("modal")).toString(),
            "--mb-shadow": Ku(w),
            "--mb-padding": mr(k)
          },
          children: v
        })
      }, B)
    })
  });
}
ef.displayName = "@mantine/core/ModalBase";
function Ty() {
  const e = fn();
  return f.useEffect(() => (e.setBodyMounted(!0), () => e.setBodyMounted(!1)), []), e.getBodyId();
}
var Ao = {
  title: "m_615af6c9",
  header: "m_b5489c3c",
  inner: "m_60c222c7",
  content: "m_fd1ab0aa",
  close: "m_606cb269",
  body: "m_5df29311"
};
function tf({ className: e, ...t }) {
  const n = Ty(), o = fn();
  return /* @__PURE__ */ c.jsx(ee, {
    id: n,
    className: un({ [Ao.body]: !o.unstyled }, e),
    ...t
  });
}
tf.displayName = "@mantine/core/ModalBaseBody";
function nf({ className: e, onClick: t, ...n }) {
  const o = fn();
  return /* @__PURE__ */ c.jsx(Os, {
    ...n,
    onClick: (r) => {
      o.onClose(), t?.(r);
    },
    className: un({ [Ao.close]: !o.unstyled }, e),
    unstyled: o.unstyled
  });
}
nf.displayName = "@mantine/core/ModalBaseCloseButton";
function of({ transitionProps: e, className: t, innerProps: n, onKeyDown: o, style: r, ref: s, ...a }) {
  const i = fn();
  return /* @__PURE__ */ c.jsx(Ms, {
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
      className: un({ [Ao.inner]: !i.unstyled }, n.className),
      children: /* @__PURE__ */ c.jsx(Us, {
        active: i.opened && i.trapFocus,
        innerRef: s,
        children: /* @__PURE__ */ c.jsx(Fn, {
          ...a,
          component: "section",
          role: "dialog",
          tabIndex: -1,
          "aria-modal": !0,
          "aria-describedby": i.bodyMounted ? i.getBodyId() : void 0,
          "aria-labelledby": i.titleMounted ? i.getTitleId() : void 0,
          style: [r, l],
          className: un({ [Ao.content]: !i.unstyled }, t),
          unstyled: i.unstyled,
          children: a.children
        })
      })
    })
  });
}
of.displayName = "@mantine/core/ModalBaseContent";
function rf({ className: e, ...t }) {
  const n = fn();
  return /* @__PURE__ */ c.jsx(ee, {
    component: "header",
    className: un({ [Ao.header]: !n.unstyled }, e),
    ...t
  });
}
rf.displayName = "@mantine/core/ModalBaseHeader";
const Ay = {
  duration: 200,
  timingFunction: "ease",
  transition: "fade"
};
function My(e) {
  const t = fn();
  return {
    ...Ay,
    ...t.transitionProps,
    ...e
  };
}
function sf({ onClick: e, transitionProps: t, style: n, visible: o, ...r }) {
  const s = fn(), a = My(t);
  return /* @__PURE__ */ c.jsx(Ms, {
    mounted: o !== void 0 ? o : s.opened,
    ...a,
    transition: "fade",
    children: (i) => /* @__PURE__ */ c.jsx(Zu, {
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
sf.displayName = "@mantine/core/ModalBaseOverlay";
function Iy() {
  const e = fn();
  return f.useEffect(() => (e.setTitleMounted(!0), () => e.setTitleMounted(!1)), []), e.getTitleId();
}
function af({ className: e, ...t }) {
  const n = Iy(), o = fn();
  return /* @__PURE__ */ c.jsx(ee, {
    component: "h2",
    className: un({ [Ao.title]: !o.unstyled }, e),
    id: n,
    ...t
  });
}
af.displayName = "@mantine/core/ModalBaseTitle";
function Dy({ children: e }) {
  return /* @__PURE__ */ c.jsx(c.Fragment, { children: e });
}
const Oy = {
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
var cf = { root: "m_8bffd616" };
const Vn = Xu((e) => {
  const t = Q("Flex", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, gap: l, rowGap: u, columnGap: d, align: m, justify: p, wrap: g, direction: h, attributes: v, ...x } = t, w = Ie({
    name: "Flex",
    classes: cf,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: v,
    vars: i
  }), k = Or(), C = Gh(), j = Jh({
    styleProps: {
      gap: l,
      rowGap: u,
      columnGap: d,
      align: m,
      justify: p,
      wrap: g,
      direction: h
    },
    theme: k,
    data: Oy
  }), R = Zh(), P = R && j.hasResponsiveStyles ? Qh(j.styles, j.media) : C;
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [j.hasResponsiveStyles && /* @__PURE__ */ c.jsx(em, {
    selector: `.${P}`,
    styles: j.styles,
    media: j.media,
    deduplicate: R
  }), /* @__PURE__ */ c.jsx(ee, {
    ...w("root", {
      className: P,
      style: tm(j.inlineStyles)
    }),
    ...x
  })] });
});
Vn.classes = cf;
Vn.displayName = "@mantine/core/Flex";
function Ly(e, t) {
  if (!t || !e) return !1;
  let n = t.parentNode;
  for (; n != null; ) {
    if (n === e) return !0;
    n = n.parentNode;
  }
  return !1;
}
function $y({ target: e, parent: t, ref: n, displayAfterTransitionEnd: o, onTransitionStart: r, onTransitionEnd: s }) {
  const a = f.useRef(-1), i = f.useRef(e), [l, u] = f.useState(!1), [d, m] = f.useState(typeof o == "boolean" ? o : !1), p = () => {
    if (!e || !t || !n.current) return;
    const x = e.getBoundingClientRect(), w = t.getBoundingClientRect(), k = t.offsetWidth === 0 ? 1 : w.width / t.offsetWidth, C = t.offsetHeight === 0 ? 1 : w.height / t.offsetHeight, j = window.getComputedStyle(e), R = window.getComputedStyle(t), P = Sn(j.borderTopWidth) + Sn(R.borderTopWidth), I = Sn(j.borderLeftWidth) + Sn(R.borderLeftWidth), y = {
      top: (x.top - w.top) / C - P,
      left: (x.left - w.left) / k - I,
      width: x.width / k,
      height: x.height / C
    };
    n.current.style.transform = `translateY(${y.top}px) translateX(${y.left}px)`, n.current.style.width = `${y.width}px`, n.current.style.height = `${y.height}px`;
  }, g = () => {
    window.clearTimeout(a.current), n.current && (n.current.style.transitionDuration = "0ms"), p(), a.current = window.setTimeout(() => {
      n.current && (n.current.style.transitionDuration = "");
    }, 30);
  }, h = f.useRef(null), v = f.useRef(null);
  return f.useEffect(() => {
    if (l && i.current !== e && r && r(), i.current = e, p(), e)
      return h.current = new ResizeObserver(g), h.current.observe(e), t && (v.current = new ResizeObserver(g), v.current.observe(t)), () => {
        h.current?.disconnect(), v.current?.disconnect();
      };
  }, [t, e]), f.useEffect(() => {
    if (t) {
      const x = (w) => {
        Ly(w.target, t) && (g(), m(!1));
      };
      return t.addEventListener("transitionend", x), () => {
        t.removeEventListener("transitionend", x);
      };
    }
  }, [t]), f.useEffect(() => {
    if (n.current && s) {
      const x = (w) => {
        w.propertyName === "transform" && s();
      };
      return n.current.addEventListener("transitionend", x), () => {
        n.current?.removeEventListener("transitionend", x);
      };
    }
  }, [s]), Lm(() => {
    ud() !== "test" && u(!0);
  }, 20, { autoInvoke: !0 }), Fm((x) => {
    x.forEach((w) => {
      w.type === "attributes" && w.attributeName === "dir" && g();
    });
  }, {
    attributes: !0,
    attributeFilter: ["dir"]
  }, () => document.documentElement), {
    initialized: l,
    hidden: d
  };
}
var lf = { root: "m_96b553a6" };
const uf = ze((e, { transitionDuration: t }, { shouldReduceMotion: n }) => ({ root: { "--transition-duration": e.respectReducedMotion && n ? "0ms" : typeof t == "number" ? `${t}ms` : t || "150ms" } })), qs = ie((e) => {
  const t = Q("FloatingIndicator", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, target: l, parent: u, transitionDuration: d, mod: m, displayAfterTransitionEnd: p, onTransitionStart: g, onTransitionEnd: h, attributes: v, ref: x, ...w } = t, k = Oi(), C = Ie({
    name: "FloatingIndicator",
    classes: lf,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: v,
    vars: i,
    varsResolver: uf,
    stylesCtx: { shouldReduceMotion: k }
  }), j = f.useRef(null), { initialized: R, hidden: P } = $y({
    target: l,
    parent: u,
    ref: j,
    displayAfterTransitionEnd: p,
    onTransitionStart: g,
    onTransitionEnd: h
  }), I = We(x, j);
  return !l || !u ? null : /* @__PURE__ */ c.jsx(ee, {
    ref: I,
    mod: [{
      initialized: R,
      hidden: P
    }, m],
    ...C("root"),
    ...w
  });
});
qs.displayName = "@mantine/core/FloatingIndicator";
qs.classes = lf;
qs.varsResolver = uf;
const [zy, ec] = tn("Accordion component was not found in the tree");
function tc({ style: e, size: t = 16, ...n }) {
  return /* @__PURE__ */ c.jsx("svg", {
    viewBox: "0 0 15 15",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    style: {
      ...e,
      width: Me(t),
      height: Me(t),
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
tc.displayName = "@mantine/core/AccordionChevron";
const [_y, df] = tn("Accordion.Item component was not found in the tree");
var _r = {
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
const nc = ie((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, chevron: a, icon: i, onClick: l, onKeyDown: u, children: d, disabled: m, mod: p, ...g } = Q("AccordionControl", null, e), { value: h } = df(), v = ec(), x = v.isItemActive(h), w = typeof v.order == "number", k = `h${v.order}`, C = /* @__PURE__ */ c.jsxs(Kn, {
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
        active: x,
        "chevron-position": v.chevronPosition,
        disabled: m
      },
      p
    ],
    onClick: (j) => {
      l?.(j), v.onChange(h);
    },
    type: "button",
    disabled: m,
    "aria-expanded": x,
    "aria-controls": v.getRegionId(h),
    id: v.getControlId(h),
    onKeyDown: nd({
      siblingSelector: "[data-accordion-control]",
      parentSelector: "[data-accordion]",
      activateOnFocus: !1,
      loop: v.loop,
      orientation: "vertical",
      onKeyDown: u
    }),
    ...g,
    children: [
      /* @__PURE__ */ c.jsx(ee, {
        component: "span",
        mod: {
          rotate: !v.disableChevronRotation && x,
          position: v.chevronPosition
        },
        ...v.getStyles("chevron", {
          classNames: t,
          styles: r
        }),
        children: a || v.chevron
      }),
      /* @__PURE__ */ c.jsx("span", {
        ...v.getStyles("label", {
          classNames: t,
          styles: r
        }),
        children: d
      }),
      i && /* @__PURE__ */ c.jsx(ee, {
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
  return w ? /* @__PURE__ */ c.jsx(k, {
    ...v.getStyles("itemTitle", {
      classNames: t,
      styles: r
    }),
    children: C
  }) : C;
});
nc.displayName = "@mantine/core/AccordionControl";
nc.classes = _r;
const oc = ie((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, value: a, mod: i, ...l } = Q("AccordionItem", null, e), u = ec();
  return /* @__PURE__ */ c.jsx(_y, {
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
oc.displayName = "@mantine/core/AccordionItem";
oc.classes = _r;
const rc = ie((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: a, keepMounted: i, keepMountedMode: l, ...u } = Q("AccordionPanel", null, e), { value: d } = df(), m = ec();
  return /* @__PURE__ */ c.jsx(pd, {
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
    keepMountedMode: l ?? m.keepMountedMode,
    ...u,
    children: /* @__PURE__ */ c.jsx("div", {
      ...m.getStyles("content", {
        classNames: t,
        styles: r
      }),
      children: a
    })
  });
});
rc.displayName = "@mantine/core/AccordionPanel";
rc.classes = _r;
const Fy = {
  multiple: !1,
  loop: !0,
  disableChevronRotation: !1,
  disableCollapse: !1,
  chevronPosition: "right",
  variant: "default",
  chevronSize: "auto",
  chevronIconSize: 16,
  keepMountedMode: "activity"
}, ff = ze((e, { transitionDuration: t, chevronSize: n, radius: o }) => ({ root: {
  "--accordion-transition-duration": t === void 0 ? void 0 : `${t}ms`,
  "--accordion-chevron-size": n === void 0 ? void 0 : Me(n),
  "--accordion-radius": o === void 0 ? void 0 : Ct(o)
} })), Ae = Mn((e) => {
  const t = Q("Accordion", Fy, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, children: l, multiple: u, value: d, defaultValue: m, onChange: p, id: g, loop: h, transitionDuration: v, disableChevronRotation: x, disableCollapse: w, chevronPosition: k, chevronSize: C, order: j, chevron: R, variant: P, radius: I, chevronIconSize: y, attributes: A, keepMounted: O, keepMountedMode: $, ..._ } = t, F = It(g), [B, V] = Qe({
    value: d,
    defaultValue: m,
    finalValue: u ? [] : null,
    onChange: p
  }), T = (z) => Array.isArray(B) ? B.includes(z) : z === B, N = (z) => {
    if (!Array.isArray(B) && w && z === B) return;
    const D = Array.isArray(B) ? B.includes(z) ? B.filter((L) => L !== z) : [...B, z] : z === B ? null : z;
    V(D);
  }, M = Ie({
    name: "Accordion",
    classes: _r,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: A,
    vars: i,
    varsResolver: ff
  });
  return /* @__PURE__ */ c.jsx(zy, {
    value: {
      isItemActive: T,
      onChange: N,
      getControlId: vs(`${F}-control`, "Accordion.Item component was rendered with invalid value or without value"),
      getRegionId: vs(`${F}-panel`, "Accordion.Item component was rendered with invalid value or without value"),
      chevron: R === null ? null : R || /* @__PURE__ */ c.jsx(tc, { size: y }),
      transitionDuration: v,
      disableChevronRotation: x,
      chevronPosition: k,
      order: j,
      loop: h,
      getStyles: M,
      variant: P,
      unstyled: a,
      keepMounted: O,
      keepMountedMode: $
    },
    children: /* @__PURE__ */ c.jsx(ee, {
      ...M("root"),
      id: F,
      ..._,
      variant: P,
      "data-accordion": !0,
      children: l
    })
  });
});
Ae.classes = _r;
Ae.varsResolver = ff;
Ae.displayName = "@mantine/core/Accordion";
Ae.Item = oc;
Ae.Panel = rc;
Ae.Control = nc;
Ae.Chevron = tc;
var pf = {
  root: "m_66836ed3",
  wrapper: "m_a5d60502",
  body: "m_667c2793",
  title: "m_6a03f287",
  label: "m_698f4f23",
  icon: "m_667f2a6a",
  message: "m_7fa78076",
  closeButton: "m_87f54839"
};
const hf = ze((e, { radius: t, color: n, variant: o, autoContrast: r }) => {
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
}), Ks = ie((e) => {
  const t = Q("Alert", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, radius: l, color: u, title: d, children: m, id: p, icon: g, withCloseButton: h, onClose: v, closeButtonLabel: x, variant: w, autoContrast: k, role: C, attributes: j, ...R } = t, P = Ie({
    name: "Alert",
    classes: pf,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: j,
    vars: i,
    varsResolver: hf
  }), I = It(p), y = d && `${I}-title` || void 0, A = `${I}-body`;
  return /* @__PURE__ */ c.jsx(ee, {
    id: I,
    ...P("root", { variant: w }),
    variant: w,
    ...R,
    role: C || "alert",
    "aria-describedby": m ? A : void 0,
    "aria-labelledby": d ? y : void 0,
    children: /* @__PURE__ */ c.jsxs("div", {
      ...P("wrapper"),
      children: [
        g && /* @__PURE__ */ c.jsx("div", {
          ...P("icon"),
          children: g
        }),
        /* @__PURE__ */ c.jsxs("div", {
          ...P("body"),
          children: [d && /* @__PURE__ */ c.jsx("div", {
            ...P("title"),
            "data-with-close-button": h || void 0,
            children: /* @__PURE__ */ c.jsx("span", {
              id: y,
              ...P("label"),
              children: d
            })
          }), m && /* @__PURE__ */ c.jsx("div", {
            id: A,
            ...P("message"),
            "data-variant": w,
            children: m
          })]
        }),
        h && /* @__PURE__ */ c.jsx(Os, {
          ...P("closeButton"),
          onClick: v,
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
Ks.classes = pf;
Ks.varsResolver = hf;
Ks.displayName = "@mantine/core/Alert";
function mf(e) {
  return typeof e == "string" ? {
    value: e,
    label: e
  } : typeof e == "object" && "value" in e && !("label" in e) ? {
    value: e.value,
    label: `${e.value}`,
    disabled: e.disabled
  } : typeof e == "object" && "group" in e ? {
    group: e.group,
    items: e.items.map((t) => mf(t))
  } : typeof e == "number" || typeof e == "bigint" || typeof e == "boolean" ? {
    value: e,
    label: `${e}`
  } : e;
}
function gf(e) {
  return e ? e.map((t) => mf(t)) : [];
}
function vf(e) {
  return e.reduce((t, n) => "group" in n ? {
    ...t,
    ...vf(n.items)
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
const By = { error: null }, yf = ze((e, { size: t, color: n }) => ({ chevron: {
  "--combobox-chevron-size": Fe(t, "combobox-chevron-size"),
  "--combobox-chevron-color": n ? it(n, e) : void 0
} })), Fr = ie((e) => {
  const t = Q("ComboboxChevron", By, e), { size: n, error: o, style: r, className: s, classNames: a, styles: i, unstyled: l, vars: u, attributes: d, mod: m, ...p } = t, g = Ie({
    name: "ComboboxChevron",
    classes: dt,
    props: t,
    style: r,
    className: s,
    classNames: a,
    styles: i,
    unstyled: l,
    vars: u,
    varsResolver: yf,
    attributes: d,
    rootSelector: "chevron"
  });
  return /* @__PURE__ */ c.jsx(ee, {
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
    children: /* @__PURE__ */ c.jsx("path", {
      d: "M4.93179 5.43179C4.75605 5.60753 4.75605 5.89245 4.93179 6.06819C5.10753 6.24392 5.39245 6.24392 5.56819 6.06819L7.49999 4.13638L9.43179 6.06819C9.60753 6.24392 9.89245 6.24392 10.0682 6.06819C10.2439 5.89245 10.2439 5.60753 10.0682 5.43179L7.81819 3.18179C7.73379 3.0974 7.61933 3.04999 7.49999 3.04999C7.38064 3.04999 7.26618 3.0974 7.18179 3.18179L4.93179 5.43179ZM10.0682 9.56819C10.2439 9.39245 10.2439 9.10753 10.0682 8.93179C9.89245 8.75606 9.60753 8.75606 9.43179 8.93179L7.49999 10.8636L5.56819 8.93179C5.39245 8.75606 5.10753 8.75606 4.93179 8.93179C4.75605 9.10753 4.75605 9.39245 4.93179 9.56819L7.18179 11.8182C7.35753 11.9939 7.64245 11.9939 7.81819 11.8182L10.0682 9.56819Z",
      fill: "currentColor",
      fillRule: "evenodd",
      clipRule: "evenodd"
    })
  });
});
Fr.classes = dt;
Fr.varsResolver = yf;
Fr.displayName = "@mantine/core/ComboboxChevron";
const [Vy, kt] = tn("Combobox component was not found in tree");
function bf({ onMouseDown: e, onClick: t, onClear: n, ...o }) {
  return /* @__PURE__ */ c.jsx(At.ClearButton, {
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
bf.displayName = "@mantine/core/ComboboxClearButton";
const sc = ie((e) => {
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
sc.classes = dt;
sc.displayName = "@mantine/core/ComboboxDropdown";
const Hy = { refProp: "ref" }, wf = ie((e) => {
  const { children: t, refProp: n, ref: o } = Q("ComboboxDropdownTarget", Hy, e);
  if (kt(), !Ju(t)) throw new Error("Combobox.DropdownTarget component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  return /* @__PURE__ */ c.jsx(qe.Target, {
    ref: o,
    refProp: n,
    children: t
  });
});
wf.displayName = "@mantine/core/ComboboxDropdownTarget";
const ac = ie((e) => {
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
ac.classes = dt;
ac.displayName = "@mantine/core/ComboboxEmpty";
function ic({ onKeyDown: e, onClick: t, withKeyboardNavigation: n, withAriaAttributes: o, withExpandedAttribute: r, targetType: s, autoComplete: a }) {
  const i = kt(), [l, u] = f.useState(null), d = (g) => {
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
      "aria-activedescendant": i.store.dropdownOpened && l || void 0,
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
const Uy = {
  refProp: "ref",
  targetType: "input",
  withKeyboardNavigation: !0,
  withAriaAttributes: !0,
  withExpandedAttribute: !1,
  autoComplete: "off"
}, xf = ie((e) => {
  const { children: t, refProp: n, withKeyboardNavigation: o, withAriaAttributes: r, withExpandedAttribute: s, targetType: a, autoComplete: i, ref: l, ...u } = Q("ComboboxEventsTarget", Uy, e), d = $r(t);
  if (!d) throw new Error("Combobox.EventsTarget component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const m = kt(), p = ic({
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
    [n]: We(l, m.store.targetRef, fd(d))
  });
});
xf.displayName = "@mantine/core/ComboboxEventsTarget";
const cc = ie((e) => {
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
cc.classes = dt;
cc.displayName = "@mantine/core/ComboboxFooter";
const lc = ie((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: a, label: i, id: l, ...u } = Q("ComboboxGroup", null, e), d = kt(), m = It(l), p = i != null && i !== !1 && i !== "";
  return /* @__PURE__ */ c.jsxs(ee, {
    role: "group",
    "aria-labelledby": p ? m : void 0,
    ...d.getStyles("group", {
      className: n,
      classNames: t,
      style: o,
      styles: r
    }),
    ...u,
    children: [p && /* @__PURE__ */ c.jsx("div", {
      id: m,
      ...d.getStyles("groupLabel", {
        classNames: t,
        styles: r
      }),
      children: i
    }), a]
  });
});
lc.classes = dt;
lc.displayName = "@mantine/core/ComboboxGroup";
const uc = ie((e) => {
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
uc.classes = dt;
uc.displayName = "@mantine/core/ComboboxHeader";
function Sf({ value: e, valuesDivider: t = ",", ...n }) {
  return /* @__PURE__ */ c.jsx("input", {
    type: "hidden",
    value: Array.isArray(e) ? e.join(t) : e ? `${e}` : "",
    ...n
  });
}
Sf.displayName = "@mantine/core/ComboboxHiddenInput";
const dc = ie((e) => {
  const t = Q("ComboboxOption", null, e), { classNames: n, className: o, style: r, styles: s, vars: a, onClick: i, id: l, active: u, onMouseDown: d, onMouseOver: m, disabled: p, selected: g, mod: h, ...v } = t, x = kt(), w = f.useId(), k = l || w;
  return /* @__PURE__ */ c.jsx(ee, {
    ...x.getStyles("option", {
      className: o,
      classNames: n,
      styles: s,
      style: r
    }),
    ...v,
    id: k,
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
      p ? C.preventDefault() : (x.onOptionSubmit?.(t.value, t), i?.(C));
    },
    onMouseDown: (C) => {
      C.preventDefault(), d?.(C);
    },
    onMouseOver: (C) => {
      x.resetSelectionOnOptionHover && x.store.resetSelectedOption(), m?.(C);
    }
  });
});
dc.classes = dt;
dc.displayName = "@mantine/core/ComboboxOption";
const fc = ie((e) => {
  const { classNames: t, className: n, style: o, styles: r, id: s, onMouseDown: a, labelledBy: i, ...l } = Q("ComboboxOptions", null, e), u = kt(), d = It(s);
  return f.useEffect(() => {
    u.store.setListId(d);
  }, [d]), /* @__PURE__ */ c.jsx(ee, {
    ...u.getStyles("options", {
      className: n,
      style: o,
      classNames: t,
      styles: r
    }),
    ...l,
    id: d,
    role: "listbox",
    "aria-labelledby": i,
    onMouseDown: (m) => {
      m.preventDefault(), a?.(m);
    }
  });
});
fc.classes = dt;
fc.displayName = "@mantine/core/ComboboxOptions";
const Wy = {
  withAriaAttributes: !0,
  withKeyboardNavigation: !0
}, pc = ie((e) => {
  const { classNames: t, styles: n, unstyled: o, vars: r, withAriaAttributes: s, onKeyDown: a, onClick: i, withKeyboardNavigation: l, size: u, ref: d, ...m } = Q("ComboboxSearch", Wy, e), p = kt(), g = p.getStyles("search"), h = ic({
    targetType: "input",
    withAriaAttributes: s,
    withKeyboardNavigation: l,
    withExpandedAttribute: !1,
    onKeyDown: a,
    onClick: i,
    autoComplete: "off"
  });
  return /* @__PURE__ */ c.jsx(At, {
    ref: We(d, p.store.searchRef),
    classNames: [{ input: g.className }, t],
    styles: [{ input: g.style }, n],
    size: u || p.size,
    ...h,
    ...m,
    __staticSelector: "Combobox"
  });
});
pc.classes = dt;
pc.displayName = "@mantine/core/ComboboxSearch";
const qy = {
  refProp: "ref",
  targetType: "input",
  withKeyboardNavigation: !0,
  withAriaAttributes: !0,
  withExpandedAttribute: !1,
  autoComplete: "off"
}, Cf = ie((e) => {
  const { children: t, refProp: n, withKeyboardNavigation: o, withAriaAttributes: r, withExpandedAttribute: s, targetType: a, autoComplete: i, ref: l, ...u } = Q("ComboboxTarget", qy, e), d = $r(t);
  if (!d) throw new Error("Combobox.Target component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const m = kt(), p = ic({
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
  return /* @__PURE__ */ c.jsx(qe.Target, {
    refProp: n,
    ref: We(l, m.store.targetRef),
    children: g
  });
});
Cf.displayName = "@mantine/core/ComboboxTarget";
function Ky(e, t, n) {
  for (let o = e - 1; o >= 0; o -= 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  if (n) {
    for (let o = t.length - 1; o > -1; o -= 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  }
  return e;
}
function Xy(e, t, n) {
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
function hc({ defaultOpened: e, opened: t, onOpenedChange: n, onDropdownClose: o, onDropdownOpen: r, loop: s = !0, scrollBehavior: a = "instant" } = {}) {
  const [i, l] = Qe({
    value: t,
    defaultValue: e,
    finalValue: !1,
    onChange: n
  }), u = f.useRef(null), d = f.useRef(-1), m = f.useRef(null), p = f.useRef(null), g = f.useRef(-1), h = f.useRef(-1), v = f.useRef(-1), x = f.useCallback((T = "unknown") => {
    i || (l(!0), r?.(T));
  }, [
    l,
    r,
    i
  ]), w = f.useCallback((T = "unknown") => {
    i && (l(!1), o?.(T));
  }, [
    l,
    o,
    i
  ]), k = f.useCallback((T = "unknown") => {
    i ? w(T) : x(T);
  }, [
    w,
    x,
    i
  ]), C = f.useCallback(() => {
    const T = qt(p.current);
    is(`#${u.current} [data-combobox-selected]`, T)?.removeAttribute("data-combobox-selected");
  }, []), j = f.useCallback((T) => {
    const N = qt(p.current), M = is(`#${u.current}`, N), z = M ? nn("[data-combobox-option]", M) : null;
    if (!z) return null;
    const D = T >= z.length ? 0 : T < 0 ? z.length - 1 : T;
    return d.current = D, z?.[D] && !z[D].hasAttribute("data-combobox-disabled") ? (C(), z[D].setAttribute("data-combobox-selected", "true"), z[D].scrollIntoView({
      block: "nearest",
      behavior: a
    }), z[D].id) : null;
  }, [a, C]), R = f.useCallback(() => {
    const T = qt(p.current), N = is(`#${u.current} [data-combobox-active]`, T);
    if (N) {
      const M = nn(`#${u.current} [data-combobox-option]`, T).findIndex((z) => z === N);
      return j(M);
    }
    return j(0);
  }, [j]), P = f.useCallback(() => {
    const T = qt(p.current), N = nn(`#${u.current} [data-combobox-option]`, T);
    return j(Xy(d.current, N, s));
  }, [j, s]), I = f.useCallback(() => {
    const T = qt(p.current), N = nn(`#${u.current} [data-combobox-option]`, T);
    return j(Ky(d.current, N, s));
  }, [j, s]), y = f.useCallback(() => {
    const T = qt(p.current), N = nn(`#${u.current} [data-combobox-option]`, T);
    return j(Yy(N));
  }, [j]), A = f.useCallback((T = "selected", N) => {
    if (typeof T == "number") {
      d.current = T;
      const M = qt(p.current), z = nn(`#${u.current} [data-combobox-option]`, M);
      N?.scrollIntoView && z[T]?.scrollIntoView({
        block: "nearest",
        behavior: a
      });
      return;
    }
    v.current = window.setTimeout(() => {
      const M = qt(p.current), z = nn(`#${u.current} [data-combobox-option]`, M), D = z.findIndex((L) => L.hasAttribute(`data-combobox-${T}`));
      d.current = D, N?.scrollIntoView && z[D]?.scrollIntoView({
        block: "nearest",
        behavior: a
      });
    }, 0);
  }, []), O = f.useCallback(() => {
    d.current = -1, C();
  }, [C]), $ = f.useCallback(() => {
    const T = qt(p.current);
    nn(`#${u.current} [data-combobox-option]`, T)?.[d.current]?.click();
  }, []), _ = f.useCallback((T) => {
    u.current = T;
  }, []), F = f.useCallback(() => {
    g.current = window.setTimeout(() => m.current?.focus(), 0);
  }, []), B = f.useCallback(() => {
    h.current = window.setTimeout(() => p.current?.focus(), 0);
  }, []), V = f.useCallback(() => d.current, []);
  return f.useEffect(() => () => {
    window.clearTimeout(g.current), window.clearTimeout(h.current), window.clearTimeout(v.current);
  }, []), {
    dropdownOpened: i,
    openDropdown: x,
    closeDropdown: w,
    toggleDropdown: k,
    selectedOptionIndex: d.current,
    getSelectedOptionIndex: V,
    selectOption: j,
    selectFirstOption: y,
    selectActiveOption: R,
    selectNextOption: P,
    selectPreviousOption: I,
    resetSelectedOption: O,
    updateSelectedOptionIndex: A,
    listId: u.current,
    setListId: _,
    clickSelectedOption: $,
    searchRef: m,
    focusSearchInput: F,
    targetRef: p,
    focusTarget: B
  };
}
const Gy = {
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
}, jf = ze((e, { size: t, dropdownPadding: n }) => ({
  options: {
    "--combobox-option-fz": gs(t),
    "--combobox-option-padding": Fe(t, "combobox-option-padding")
  },
  dropdown: {
    "--combobox-padding": n === void 0 ? void 0 : Me(n),
    "--combobox-option-fz": gs(t),
    "--combobox-option-padding": Fe(t, "combobox-option-padding")
  }
})), ke = (e) => {
  const t = Q("Combobox", Gy, e), { classNames: n, styles: o, unstyled: r, children: s, store: a, vars: i, onOptionSubmit: l, onClose: u, size: d, dropdownPadding: m, resetSelectionOnOptionHover: p, __staticSelector: g, readOnly: h, attributes: v, floatingHeight: x, middlewares: w, ...k } = t, C = x === "viewport" ? {
    ...w,
    flip: !1,
    size: {
      ...typeof w?.size == "object" ? w.size : {},
      padding: typeof w?.size == "object" && w.size.padding !== void 0 ? w.size.padding : 10,
      apply: ({ availableHeight: y, availableWidth: A, elements: O, ...$ }) => {
        O.floating.style.setProperty("--combobox-floating-max-height", `${y}px`);
        const _ = w?.size;
        typeof _ == "object" && _.apply ? _.apply({
          availableHeight: y,
          availableWidth: A,
          elements: O,
          ...$
        }) : _ && Object.assign(O.floating.style, {
          maxWidth: `${A}px`,
          maxHeight: `${y}px`
        });
      }
    }
  } : w, j = hc(), R = a || j, P = Ie({
    name: g || "Combobox",
    classes: dt,
    props: t,
    classNames: n,
    styles: o,
    unstyled: r,
    attributes: v,
    vars: i,
    varsResolver: jf
  }), I = () => {
    u?.(), R.closeDropdown();
  };
  return /* @__PURE__ */ c.jsx(Vy, {
    value: {
      getStyles: P,
      store: R,
      onOptionSubmit: l,
      size: d,
      resetSelectionOnOptionHover: p,
      readOnly: h,
      floatingHeight: x
    },
    children: /* @__PURE__ */ c.jsx(qe, {
      opened: R.dropdownOpened,
      ...k,
      middlewares: C,
      onChange: (y) => !y && I(),
      withRoles: !1,
      unstyled: r,
      children: s
    })
  });
}, Jy = (e) => e;
ke.extend = Jy;
ke.classes = dt;
ke.varsResolver = jf;
ke.displayName = "@mantine/core/Combobox";
ke.Target = Cf;
ke.Dropdown = sc;
ke.Options = fc;
ke.Option = dc;
ke.Search = pc;
ke.Empty = ac;
ke.Chevron = Fr;
ke.Footer = cc;
ke.Header = uc;
ke.EventsTarget = xf;
ke.DropdownTarget = wf;
ke.Group = lc;
ke.ClearButton = bf;
ke.HiddenInput = Sf;
function kf({ children: e, role: t }) {
  const n = f.use(vm);
  return n ? /* @__PURE__ */ c.jsx("div", {
    role: t,
    "aria-labelledby": n.labelId,
    "aria-describedby": n.describedBy,
    children: e
  }) : /* @__PURE__ */ c.jsx(c.Fragment, { children: e });
}
const mc = f.createContext(null), Zy = { hiddenInputValuesSeparator: "," }, gc = Mn(((e) => {
  const { value: t, defaultValue: n, onChange: o, size: r, wrapperProps: s, children: a, readOnly: i, name: l, hiddenInputValuesSeparator: u, hiddenInputProps: d, maxSelectedValues: m, disabled: p, ...g } = Q("CheckboxGroup", Zy, e), [h, v] = Qe({
    value: t,
    defaultValue: n,
    finalValue: [],
    onChange: o
  }), x = (C) => {
    const j = typeof C == "string" ? C : C.currentTarget.value;
    if (i) return;
    const R = h.includes(j);
    !R && m && h.length >= m || v(R ? h.filter((P) => P !== j) : [...h, j]);
  }, w = (C) => {
    if (p) return !0;
    if (!m) return !1;
    const j = h.includes(C), R = h.length >= m;
    return !j && R;
  }, k = h.join(u);
  return /* @__PURE__ */ c.jsx(mc, {
    value: {
      value: h,
      onChange: x,
      size: r,
      isDisabled: w
    },
    children: /* @__PURE__ */ c.jsxs(At.Wrapper, {
      size: r,
      ...s,
      ...g,
      labelElement: "div",
      __staticSelector: "CheckboxGroup",
      children: [/* @__PURE__ */ c.jsx(kf, {
        role: "group",
        children: a
      }), /* @__PURE__ */ c.jsx("input", {
        type: "hidden",
        name: l,
        value: k,
        ...d
      })]
    })
  });
}));
gc.classes = At.Wrapper.classes;
gc.displayName = "@mantine/core/CheckboxGroup";
var Ef = { card: "m_26775b0a" };
const Rf = f.createContext(null), Qy = { withBorder: !0 }, Nf = ze((e, { radius: t }) => ({ card: { "--card-radius": Ct(t) } })), Xs = ie((e) => {
  const t = Q("CheckboxCard", Qy, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, checked: l, mod: u, withBorder: d, value: m, onClick: p, defaultChecked: g, onChange: h, indeterminate: v, attributes: x, ...w } = t, k = Ie({
    name: "CheckboxCard",
    classes: Ef,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: x,
    vars: i,
    varsResolver: Nf,
    rootSelector: "card"
  }), C = f.use(mc), j = typeof l == "boolean" ? l : C ? C.value.includes(m || "") : void 0, [R, P] = Qe({
    value: j,
    defaultValue: g,
    finalValue: !1,
    onChange: h
  });
  return /* @__PURE__ */ c.jsx(Rf, {
    value: {
      checked: R,
      indeterminate: v
    },
    children: /* @__PURE__ */ c.jsx(Kn, {
      mod: [{
        "with-border": d,
        checked: R,
        indeterminate: v
      }, u],
      ...k("card"),
      ...w,
      role: "checkbox",
      "aria-checked": v ? "mixed" : R,
      onClick: (I) => {
        p?.(I), C?.onChange(m || ""), P(!R);
      }
    })
  });
});
Xs.displayName = "@mantine/core/CheckboxCard";
Xs.classes = Ef;
Xs.varsResolver = Nf;
function vc({ size: e, style: t, ...n }) {
  const o = e !== void 0 ? {
    width: Me(e),
    height: Me(e),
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
function Pf({ indeterminate: e, ...t }) {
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
  }) : /* @__PURE__ */ c.jsx(vc, { ...t });
}
var Tf = {
  indicator: "m_5e5256ee",
  icon: "m_1b1c543a",
  "indicator--outline": "m_76e20374"
};
const eb = {
  icon: Pf,
  variant: "filled",
  radius: "sm"
}, Af = ze((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = Is({
    color: n || e.primaryColor,
    theme: e
  }), l = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { indicator: {
    "--checkbox-size": Fe(o, "checkbox-size"),
    "--checkbox-radius": t === void 0 ? void 0 : Ct(t),
    "--checkbox-color": s === "outline" ? l : it(n, e),
    "--checkbox-icon-color": r ? it(r, e) : zr(a, e) ? _o({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), Ys = ie((e) => {
  const t = Q("CheckboxIndicator", eb, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, icon: l, indeterminate: u, radius: d, color: m, iconColor: p, autoContrast: g, checked: h, mod: v, variant: x, disabled: w, attributes: k, ...C } = t, j = Ie({
    name: "CheckboxIndicator",
    classes: Tf,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: k,
    vars: i,
    varsResolver: Af,
    rootSelector: "indicator"
  }), R = f.use(Rf), P = typeof u == "boolean" ? u : R?.indeterminate, I = typeof h == "boolean" || typeof u == "boolean" ? h || u : R?.checked || R?.indeterminate || !1;
  return /* @__PURE__ */ c.jsx(ee, {
    ...j("indicator", { variant: x }),
    variant: x,
    mod: [{
      checked: I,
      disabled: w
    }, v],
    ...C,
    children: /* @__PURE__ */ c.jsx(l, {
      indeterminate: P,
      ...j("icon")
    })
  });
});
Ys.displayName = "@mantine/core/CheckboxIndicator";
Ys.classes = Tf;
Ys.varsResolver = Af;
var Mf = {
  root: "m_5f75b09e",
  body: "m_5f6e695e",
  labelWrapper: "m_d3ea56bb",
  label: "m_8ee546b8",
  description: "m_328f68c0",
  error: "m_8e8a99cc"
};
const tb = Mf;
function yc({ __staticSelector: e, __stylesApiProps: t, className: n, classNames: o, styles: r, unstyled: s, children: a, label: i, description: l, id: u, disabled: d, error: m, size: p, labelPosition: g = "left", bodyElement: h = "div", labelElement: v = "label", variant: x, style: w, vars: k, mod: C, attributes: j, ...R }) {
  const P = Ie({
    name: e,
    props: t,
    className: n,
    style: w,
    classes: Mf,
    classNames: o,
    styles: r,
    unstyled: s,
    attributes: j
  }), I = l ? `${u}-description` : void 0, y = m && typeof m != "boolean" ? `${u}-error` : void 0;
  return /* @__PURE__ */ c.jsx(ee, {
    ...P("root"),
    __vars: {
      "--label-fz": gs(p),
      "--label-lh": Fe(p, "label-lh")
    },
    mod: [{ "label-position": g }, C],
    variant: x,
    size: p,
    ...R,
    children: /* @__PURE__ */ c.jsxs(ee, {
      component: h,
      htmlFor: h === "label" ? u : void 0,
      ...P("body"),
      children: [a, /* @__PURE__ */ c.jsxs("div", {
        ...P("labelWrapper"),
        "data-disabled": d || void 0,
        children: [
          i && /* @__PURE__ */ c.jsx(ee, {
            component: v,
            htmlFor: v === "label" ? u : void 0,
            ...P("label"),
            "data-disabled": d || void 0,
            children: i
          }),
          l && /* @__PURE__ */ c.jsx(At.Description, {
            id: I,
            size: p,
            __inheritStyles: !1,
            ...P("description"),
            children: l
          }),
          m && typeof m != "boolean" && /* @__PURE__ */ c.jsx(At.Error, {
            id: y,
            size: p,
            __inheritStyles: !1,
            ...P("error"),
            children: m
          })
        ]
      })]
    })
  });
}
yc.displayName = "@mantine/core/InlineInput";
var If = {
  root: "m_bf2d988c",
  inner: "m_26062bec",
  input: "m_26063560",
  icon: "m_bf295423",
  "input--outline": "m_215c4542"
};
const nb = {
  labelPosition: "right",
  icon: Pf,
  withErrorStyles: !0,
  variant: "filled",
  radius: "sm"
}, Df = ze((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = Is({
    color: n || e.primaryColor,
    theme: e
  }), l = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { root: {
    "--checkbox-size": Fe(o, "checkbox-size"),
    "--checkbox-radius": t === void 0 ? void 0 : Ct(t),
    "--checkbox-color": s === "outline" ? l : it(n, e),
    "--checkbox-icon-color": r ? it(r, e) : zr(a, e) ? _o({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), Qt = ie((e) => {
  const t = Q("Checkbox", nb, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, color: l, label: u, id: d, size: m, radius: p, wrapperProps: g, checked: h, labelPosition: v, description: x, error: w, disabled: k, variant: C, indeterminate: j, icon: R, rootRef: P, iconColor: I, onChange: y, autoContrast: A, mod: O, attributes: $, readOnly: _, onClick: F, withErrorStyles: B, ref: V, ...T } = t, N = f.useRef(null), M = f.use(mc), z = m || M?.size, D = Ie({
    name: "Checkbox",
    props: t,
    classes: If,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: $,
    vars: i,
    varsResolver: Df
  }), { styleProps: L, rest: U } = Yu(T), W = It(d), J = [
    x ? `${W}-description` : void 0,
    w && typeof w != "boolean" ? `${W}-error` : void 0,
    U["aria-describedby"]
  ].filter(Boolean).join(" ") || void 0, fe = {
    checked: M?.value.includes(U.value) ?? h,
    onChange: (de) => {
      _ || (M?.onChange(de), y?.(de));
    }
  }, oe = M?.isDisabled?.(U.value) ?? !1, ne = k || oe;
  return f.useEffect(() => {
    N.current && (N.current.indeterminate = j || !1, j ? N.current.setAttribute("data-indeterminate", "true") : N.current.removeAttribute("data-indeterminate"));
  }, [j]), /* @__PURE__ */ c.jsx(yc, {
    ...D("root"),
    __staticSelector: "Checkbox",
    __stylesApiProps: t,
    id: W,
    size: z,
    labelPosition: v,
    label: u,
    description: x,
    error: w,
    disabled: ne,
    classNames: n,
    styles: s,
    unstyled: a,
    "data-checked": fe.checked || h || void 0,
    variant: C,
    ref: P,
    mod: O,
    attributes: $,
    inert: U.inert,
    ...L,
    ...g,
    children: /* @__PURE__ */ c.jsxs(ee, {
      ...D("inner"),
      mod: { labelPosition: v },
      children: [/* @__PURE__ */ c.jsx(ee, {
        component: "input",
        id: W,
        ref: We(N, V),
        mod: {
          error: !!w,
          "with-error-styles": B
        },
        ...D("input", {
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
          _ && fe.checked === void 0 && de.preventDefault(), F?.(de);
        }
      }), /* @__PURE__ */ c.jsx(R, {
        indeterminate: j,
        ...D("icon")
      })]
    })
  });
});
Qt.classes = {
  ...If,
  ...tb
};
Qt.varsResolver = Df;
Qt.displayName = "@mantine/core/Checkbox";
Qt.Group = gc;
Qt.Indicator = Ys;
Qt.Card = Xs;
function br(e) {
  return "group" in e;
}
function Of({ options: e, search: t, limit: n }) {
  const o = t.trim().toLowerCase(), r = [];
  for (let s = 0; s < e.length; s += 1) {
    const a = e[s];
    if (r.length === n) return r;
    br(a) && r.push({
      group: a.group,
      items: Of({
        options: a.items,
        search: t,
        limit: n - r.length
      })
    }), br(a) || a.label.toLowerCase().includes(o) && r.push(a);
  }
  return r;
}
function ob(e) {
  if (e.length === 0) return !0;
  for (const t of e)
    if (!("group" in t) || t.items.length > 0) return !1;
  return !0;
}
function Lf(e, t = /* @__PURE__ */ new Set()) {
  if (Array.isArray(e))
    for (const n of e) if (br(n)) Lf(n.items, t);
    else {
      if (typeof n.value > "u") throw new Error("[@mantine/core] Each option must have value property");
      if (t.has(n.value)) throw new Error(`[@mantine/core] Duplicate options are not supported. Option with value "${n.value}" was provided more than once`);
      t.add(n.value);
    }
}
function rb(e, t) {
  return Array.isArray(e) ? e.includes(t) : e === t;
}
function $f({ data: e, withCheckIcon: t, withAlignedLabels: n, value: o, checkIconPosition: r, unstyled: s, renderOption: a }) {
  if (!br(e)) {
    const l = rb(o, e.value), u = t && (l ? /* @__PURE__ */ c.jsx(vc, { className: dt.optionsDropdownCheckIcon }) : n ? /* @__PURE__ */ c.jsx("div", { className: dt.optionsDropdownCheckPlaceholder }) : null), d = /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
      r === "left" && u,
      /* @__PURE__ */ c.jsx("span", { children: e.label }),
      r === "right" && u
    ] });
    return /* @__PURE__ */ c.jsx(ke.Option, {
      value: e.value,
      disabled: e.disabled,
      className: un({ [dt.optionsDropdownOption]: !s }),
      "data-reverse": r === "right" || void 0,
      "data-checked": l || void 0,
      "aria-selected": l,
      active: l,
      children: typeof a == "function" ? a({
        option: e,
        checked: l
      }) : d
    });
  }
  const i = e.items.map((l) => /* @__PURE__ */ c.jsx($f, {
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
function sb({ data: e, hidden: t, hiddenWhenEmpty: n, filter: o, search: r, limit: s, maxDropdownHeight: a, floatingHeight: i, withScrollArea: l = !0, filterOptions: u = !0, withCheckIcon: d = !1, withAlignedLabels: m = !1, value: p, checkIconPosition: g, nothingFoundMessage: h, unstyled: v, labelId: x, renderOption: w, scrollAreaProps: k, "aria-label": C }) {
  const j = kt();
  Lf(e);
  const R = typeof r == "string" ? (o || Of)({
    options: e,
    search: u ? r : "",
    limit: s ?? 1 / 0
  }) : e, P = ob(R), I = R.map((y, A) => /* @__PURE__ */ c.jsx($f, {
    data: y,
    withCheckIcon: d,
    withAlignedLabels: m,
    value: p,
    checkIconPosition: g,
    unstyled: v,
    renderOption: w
  }, br(y) ? `group-${typeof y.group == "string" ? y.group : A}` : `${y.value}`));
  return /* @__PURE__ */ c.jsx(ke.Dropdown, {
    hidden: t || n && P,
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
        children: I
      }) : I, P && h && /* @__PURE__ */ c.jsx(ke.Empty, { children: h })]
    })
  });
}
function ab(e) {
  const t = e.currentTarget;
  return qt(t).activeElement !== t;
}
var zf = {
  root: "m_de3d2490",
  colorOverlay: "m_862f3d1b",
  shadowOverlay: "m_98ae7f22",
  alphaOverlay: "m_95709ac0",
  childrenOverlay: "m_93e74e3"
};
const Bl = { withShadow: !0 }, _f = ze((e, { radius: t, size: n }) => ({ root: {
  "--cs-radius": t === void 0 ? void 0 : Ct(t),
  "--cs-size": Me(n)
} })), Uo = Xu((e) => {
  const t = Q("ColorSwatch", Bl, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, color: l, radius: u, withShadow: d, children: m, attributes: p, ...g } = Q("ColorSwatch", Bl, t), h = Ie({
    name: "ColorSwatch",
    props: t,
    classes: zf,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: p,
    vars: i,
    varsResolver: _f
  });
  return /* @__PURE__ */ c.jsxs(ee, {
    ...h("root", { focusable: !0 }),
    ...g,
    children: [
      /* @__PURE__ */ c.jsx("span", { ...h("alphaOverlay") }),
      d && /* @__PURE__ */ c.jsx("span", { ...h("shadowOverlay") }),
      /* @__PURE__ */ c.jsx("span", { ...h("colorOverlay", { style: { backgroundColor: l } }) }),
      /* @__PURE__ */ c.jsx("span", {
        ...h("childrenOverlay"),
        children: m
      })
    ]
  });
});
Uo.classes = zf;
Uo.varsResolver = _f;
Uo.displayName = "@mantine/core/ColorSwatch";
function Nt(e, t = 0, n = 10 ** t) {
  return Math.round(n * e) / n;
}
function ib({ h: e, s: t, l: n, a: o }) {
  const r = t * ((n < 50 ? n : 100 - n) / 100);
  return {
    h: e,
    s: r > 0 ? 2 * r / (n + r) * 100 : 0,
    v: n + r,
    a: o
  };
}
const cb = {
  grad: 360 / 400,
  turn: 360,
  rad: 360 / (Math.PI * 2)
};
function lb(e, t = "deg") {
  return Number(e) * (cb[t] || 1);
}
const ub = /hsla?\(?\s*(-?\d*\.?\d+)(deg|rad|grad|turn)?[,\s]+(-?\d*\.?\d+)%?[,\s]+(-?\d*\.?\d+)%?,?\s*[/\s]*(-?\d*\.?\d+)?(%)?\s*\)?/i;
function Vl(e) {
  const t = ub.exec(e);
  return t ? ib({
    h: lb(t[1], t[2]),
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
function ci({ r: e, g: t, b: n, a: o }) {
  const r = Math.max(e, t, n), s = r - Math.min(e, t, n), a = s ? r === e ? (t - n) / s : r === t ? 2 + (n - e) / s : 4 + (e - t) / s : 0;
  return {
    h: Nt(60 * (a < 0 ? a + 6 : a), 3),
    s: Nt(r ? s / r * 100 : 0, 3),
    v: Nt(r / 255 * 100, 3),
    a: o
  };
}
function li(e) {
  const t = e[0] === "#" ? e.slice(1) : e;
  return t.length === 3 ? ci({
    r: parseInt(t[0] + t[0], 16),
    g: parseInt(t[1] + t[1], 16),
    b: parseInt(t[2] + t[2], 16),
    a: 1
  }) : ci({
    r: parseInt(t.slice(0, 2), 16),
    g: parseInt(t.slice(2, 4), 16),
    b: parseInt(t.slice(4, 6), 16),
    a: 1
  });
}
function db(e) {
  const t = e[0] === "#" ? e.slice(1) : e, n = (s) => Nt(parseInt(s, 16) / 255, 3);
  if (t.length === 4) {
    const s = t.slice(0, 3), a = n(t[3] + t[3]);
    return {
      ...li(s),
      a
    };
  }
  const o = t.slice(0, 6), r = n(t.slice(6, 8));
  return {
    ...li(o),
    a: r
  };
}
const fb = /rgba?\(?\s*(-?\d*\.?\d+)(%)?[,\s]+(-?\d*\.?\d+)(%)?[,\s]+(-?\d*\.?\d+)(%)?,?\s*[/\s]*(-?\d*\.?\d+)?(%)?\s*\)?/i;
function Hl(e) {
  const t = fb.exec(e);
  return t ? ci({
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
const Ff = {
  hex: /^#?([0-9A-F]{3}){1,2}$/i,
  hexa: /^#?([0-9A-F]{4}){1,2}$/i,
  rgb: /^rgb\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d+(?:\.\d+)?))?\)$/i,
  rgba: /^rgba\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d+(?:\.\d+)?))?\)$/i,
  hsl: /hsl\(\s*(\d+)\s*,\s*(\d+(?:\.\d+)?%)\s*,\s*(\d+(?:\.\d+)?%)\)/i,
  hsla: /^hsla\((\d+),\s*([\d.]+)%,\s*([\d.]+)%,\s*(\d*(?:\.\d+)?)\)$/i
}, pb = {
  hex: li,
  hexa: db,
  rgb: Hl,
  rgba: Hl,
  hsl: Vl,
  hsla: Vl
};
function rr(e) {
  for (const [, t] of Object.entries(Ff)) if (t.test(e)) return !0;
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
  for (const [n, o] of Object.entries(Ff)) if (o.test(t)) return pb[n](t);
  return {
    h: 0,
    s: 0,
    v: 0,
    a: 1
  };
}
const Gs = f.createContext(null);
function bc({ position: e, ...t }) {
  return /* @__PURE__ */ c.jsx(ee, {
    __vars: {
      "--thumb-y-offset": `${e.y * 100}%`,
      "--thumb-x-offset": `${e.x * 100}%`
    },
    ...t
  });
}
bc.displayName = "@mantine/core/ColorPickerThumb";
var Js = {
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
const Wo = ie((e) => {
  const t = Q("ColorSlider", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, onChange: l, onChangeEnd: u, maxValue: d, round: m, size: p = "md", focusable: g = !0, value: h, overlays: v, thumbColor: x = "transparent", onScrubStart: w, onScrubEnd: k, __staticSelector: C = "ColorPicker", attributes: j, ref: R, ...P } = t, I = Ie({
    name: C,
    classes: Js,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: j,
    rootSelector: "slider"
  }), y = f.use(Gs)?.getStyles || I, A = Or(), [O, $] = f.useState({
    y: 0,
    x: h / d
  }), _ = f.useRef(O), F = (M) => m ? Math.round(M * d) : M * d, { ref: B } = ld(({ x: M, y: z }) => {
    _.current = {
      x: M,
      y: z
    }, l?.(F(M));
  }, {
    onScrubEnd: () => {
      const { x: M } = _.current;
      u?.(F(M)), k?.();
    },
    onScrubStart: w
  });
  Nn(() => {
    $({
      y: 0,
      x: h / d
    });
  }, [h]);
  const V = (M, z) => {
    M.preventDefault();
    const D = cd(z);
    l?.(F(D.x)), u?.(F(D.x));
  }, T = (M) => {
    switch (M.key) {
      case "ArrowRight":
        V(M, {
          x: O.x + 0.05,
          y: O.y
        });
        break;
      case "ArrowLeft":
        V(M, {
          x: O.x - 0.05,
          y: O.y
        });
    }
  }, N = v.map((M, z) => /* @__PURE__ */ f.createElement("div", {
    ...y("sliderOverlay"),
    style: M,
    key: z
  }));
  return /* @__PURE__ */ c.jsxs(ee, {
    ...P,
    ref: We(B, R),
    ...y("slider"),
    size: p,
    role: "slider",
    "aria-valuenow": h,
    "aria-valuemax": d,
    "aria-valuemin": 0,
    tabIndex: g ? 0 : -1,
    onKeyDown: T,
    "data-focus-ring": A.focusRing,
    __vars: { "--cp-thumb-size": `var(--cp-thumb-size-${p})` },
    children: [N, /* @__PURE__ */ c.jsx(bc, {
      position: O,
      ...y("thumb", { style: {
        top: Me(1),
        background: x
      } })
    })]
  });
});
Wo.displayName = "@mantine/core/ColorSlider";
Wo.classes = Js;
const hb = { __staticSelector: "AlphaSlider" }, wc = ie((e) => {
  const { value: t, onChange: n, onChangeEnd: o, color: r, ...s } = Q("AlphaSlider", hb, e);
  return /* @__PURE__ */ c.jsx(Wo, {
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
        backgroundSize: `${Me(8)} ${Me(8)}`,
        backgroundPosition: `0 0, 0 ${Me(4)}, ${Me(4)} ${Me(-4)}, ${Me(-4)} 0`
      },
      { backgroundImage: `linear-gradient(90deg, transparent, ${r})` },
      { boxShadow: `rgba(0, 0, 0, .1) 0 0 0 ${Me(1)} inset, rgb(0, 0, 0, .15) 0 0 ${Me(4)} inset` }
    ]
  });
});
wc.displayName = "@mantine/core/AlphaSlider";
wc.classes = Wo.classes;
function Bf({ h: e, s: t, v: n, a: o }) {
  const r = e / 360 * 6, s = t / 100, a = n / 100, i = Math.floor(r), l = a * (1 - s), u = a * (1 - (r - i) * s), d = a * (1 - (1 - r + i) * s), m = i % 6;
  return {
    r: Nt([
      a,
      u,
      l,
      l,
      d,
      a
    ][m] * 255),
    g: Nt([
      d,
      a,
      a,
      u,
      l,
      l
    ][m] * 255),
    b: Nt([
      l,
      l,
      d,
      a,
      a,
      u
    ][m] * 255),
    a: Nt(o, 2)
  };
}
function Ul(e, t) {
  const { r: n, g: o, b: r, a: s } = Bf(e);
  return t ? `rgba(${n}, ${o}, ${r}, ${Nt(s, 2)})` : `rgb(${n}, ${o}, ${r})`;
}
function Wl({ h: e, s: t, v: n, a: o }, r) {
  const s = (200 - t) * n / 100, a = {
    h: Math.round(e),
    s: Math.round(s > 0 && s < 200 ? t * n / 100 / (s <= 100 ? s : 200 - s) * 100 : 0),
    l: Math.round(s / 2)
  };
  return r ? `hsla(${a.h}, ${a.s}%, ${a.l}%, ${Nt(o, 2)})` : `hsl(${a.h}, ${a.s}%, ${a.l}%)`;
}
function ds(e) {
  const t = e.toString(16);
  return t.length < 2 ? `0${t}` : t;
}
function Vf(e) {
  const { r: t, g: n, b: o } = Bf(e);
  return `#${ds(t)}${ds(n)}${ds(o)}`;
}
function mb(e) {
  const t = Math.round(e.a * 255);
  return `${Vf(e)}${ds(t)}`;
}
const Ma = {
  hex: Vf,
  hexa: (e) => mb(e),
  rgb: (e) => Ul(e, !1),
  rgba: (e) => Ul(e, !0),
  hsl: (e) => Wl(e, !1),
  hsla: (e) => Wl(e, !0)
};
function zt(e, t) {
  return t ? e in Ma ? Ma[e](t) : Ma.hex(t) : "#000000";
}
const gb = { __staticSelector: "HueSlider" }, xc = ie((e) => {
  const { value: t, onChange: n, onChangeEnd: o, color: r, ...s } = Q("HueSlider", gb, e);
  return /* @__PURE__ */ c.jsx(Wo, {
    ...s,
    value: t,
    onChange: n,
    onChangeEnd: o,
    maxValue: 360,
    thumbColor: `hsl(${t}, 100%, 50%)`,
    round: !0,
    "data-hue": !0,
    overlays: [{ backgroundImage: "linear-gradient(to right,hsl(0,100%,50%),hsl(60,100%,50%),hsl(120,100%,50%),hsl(170,100%,50%),hsl(240,100%,50%),hsl(300,100%,50%),hsl(360,100%,50%))" }, { boxShadow: `rgba(0, 0, 0, .1) 0 0 0 ${Me(1)} inset, rgb(0, 0, 0, .15) 0 0 ${Me(4)} inset` }]
  });
});
xc.displayName = "@mantine/core/HueSlider";
xc.classes = Wo.classes;
function Hf({ className: e, onChange: t, onChangeEnd: n, value: o, saturationLabel: r, focusable: s = !0, size: a, color: i, onScrubStart: l, onScrubEnd: u, ...d }) {
  const { getStyles: m } = f.use(Gs), [p, g] = f.useState({
    x: o.s / 100,
    y: 1 - o.v / 100
  }), h = f.useRef(p), { ref: v } = ld(({ x: k, y: C }) => {
    h.current = {
      x: k,
      y: C
    }, t({
      s: Math.round(k * 100),
      v: Math.round((1 - C) * 100)
    });
  }, {
    onScrubEnd: () => {
      const { x: k, y: C } = h.current;
      n({
        s: Math.round(k * 100),
        v: Math.round((1 - C) * 100)
      }), u?.();
    },
    onScrubStart: l
  });
  f.useEffect(() => {
    g({
      x: o.s / 100,
      y: 1 - o.v / 100
    });
  }, [o.s, o.v]);
  const x = (k, C) => {
    k.preventDefault();
    const j = cd(C);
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
          y: p.y - 0.05,
          x: p.x
        });
        break;
      case "ArrowDown":
        x(k, {
          y: p.y + 0.05,
          x: p.x
        });
        break;
      case "ArrowRight":
        x(k, {
          x: p.x + 0.05,
          y: p.y
        });
        break;
      case "ArrowLeft":
        x(k, {
          x: p.x - 0.05,
          y: p.y
        });
    }
  };
  return /* @__PURE__ */ c.jsxs(ee, {
    ...m("saturation"),
    ref: v,
    ...d,
    role: "slider",
    "aria-label": r,
    "aria-valuenow": p.x,
    "aria-valuetext": zt("rgba", o),
    tabIndex: s ? 0 : -1,
    onKeyDown: w,
    children: [
      /* @__PURE__ */ c.jsx("div", { ...m("saturationOverlay", { style: { backgroundColor: `hsl(${o.h}, 100%, 50%)` } }) }),
      /* @__PURE__ */ c.jsx("div", { ...m("saturationOverlay", { style: { backgroundImage: "linear-gradient(90deg, #fff, transparent)" } }) }),
      /* @__PURE__ */ c.jsx("div", { ...m("saturationOverlay", { style: { backgroundImage: "linear-gradient(0deg, #000, transparent)" } }) }),
      /* @__PURE__ */ c.jsx(bc, {
        position: p,
        ...m("thumb", { style: { backgroundColor: i } })
      })
    ]
  });
}
Hf.displayName = "@mantine/core/Saturation";
function Uf({ className: e, datatype: t, setValue: n, onChangeEnd: o, size: r, focusable: s, data: a, swatchesPerRow: i, value: l, ...u }) {
  const d = f.use(Gs), m = a.map((p, g) => /* @__PURE__ */ f.createElement(Uo, {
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
  }, l === p && /* @__PURE__ */ c.jsx(vc, {
    size: "35%",
    color: nm(p) < 0.5 ? "white" : "black"
  })));
  return /* @__PURE__ */ c.jsx(ee, {
    ...d.getStyles("swatches"),
    ...u,
    children: m
  });
}
Uf.displayName = "@mantine/core/Swatches";
const vb = {
  swatchesPerRow: 7,
  withPicker: !0,
  focusable: !0,
  size: "md",
  __staticSelector: "ColorPicker"
}, Wf = ze((e, { size: t, swatchesPerRow: n }) => ({ wrapper: {
  "--cp-preview-size": Fe(t, "cp-preview-size"),
  "--cp-width": Fe(t, "cp-width"),
  "--cp-body-spacing": mr(t),
  "--cp-swatch-size": `${100 / n}%`,
  "--cp-thumb-size": Fe(t, "cp-thumb-size"),
  "--cp-saturation-height": Fe(t, "cp-saturation-height")
} })), Zs = ie((e) => {
  const t = Q("ColorPicker", vb, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, format: l = "hex", value: u, defaultValue: d, onChange: m, onChangeEnd: p, withPicker: g, size: h, saturationLabel: v, hueLabel: x, alphaLabel: w, focusable: k, swatches: C, swatchesPerRow: j, fullWidth: R, onColorSwatchClick: P, __staticSelector: I, mod: y, attributes: A, name: O, hiddenInputProps: $, ..._ } = t, F = Ie({
    name: I,
    props: t,
    classes: Js,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: A,
    rootSelector: "wrapper",
    vars: i,
    varsResolver: Wf
  }), B = f.useRef(l || "hex"), V = f.useRef(""), T = f.useRef(-1), N = f.useRef(!1), M = l === "hexa" || l === "rgba" || l === "hsla", [z, D, L] = Qe({
    value: u,
    defaultValue: d,
    finalValue: "#FFFFFF",
    onChange: m
  }), [U, W] = f.useState(zn(z)), J = () => {
    window.clearTimeout(T.current), N.current = !0;
  }, fe = () => {
    window.clearTimeout(T.current), T.current = window.setTimeout(() => {
      N.current = !1;
    }, 200);
  }, oe = (ne) => {
    W((de) => {
      const X = {
        ...de,
        ...ne
      };
      return V.current = zt(B.current, X), X;
    }), D(V.current);
  };
  return Nn(() => {
    typeof u == "string" && rr(u) && !N.current && W(zn(u));
  }, [u]), Nn(() => {
    B.current = l || "hex", D(zt(B.current, U));
  }, [l]), /* @__PURE__ */ c.jsx(Gs, {
    value: {
      getStyles: F,
      unstyled: a
    },
    children: /* @__PURE__ */ c.jsxs(ee, {
      ...F("wrapper"),
      size: h,
      mod: [{ "full-width": R }, y],
      ..._,
      children: [
        O && /* @__PURE__ */ c.jsx("input", {
          type: "hidden",
          name: O,
          value: z,
          ...$
        }),
        g && /* @__PURE__ */ c.jsxs(c.Fragment, { children: [/* @__PURE__ */ c.jsx(Hf, {
          value: U,
          onChange: oe,
          onChangeEnd: ({ s: ne, v: de }) => p?.(zt(B.current, {
            ...U,
            s: ne,
            v: de
          })),
          color: z,
          size: h,
          focusable: k,
          saturationLabel: v,
          onScrubStart: J,
          onScrubEnd: fe
        }), /* @__PURE__ */ c.jsxs("div", {
          ...F("body"),
          children: [/* @__PURE__ */ c.jsxs("div", {
            ...F("sliders"),
            children: [/* @__PURE__ */ c.jsx(xc, {
              value: U.h,
              onChange: (ne) => oe({ h: ne }),
              onChangeEnd: (ne) => p?.(zt(B.current, {
                ...U,
                h: ne
              })),
              size: h,
              focusable: k,
              "aria-label": x,
              onScrubStart: J,
              onScrubEnd: fe
            }), M && /* @__PURE__ */ c.jsx(wc, {
              value: U.a,
              onChange: (ne) => oe({ a: ne }),
              onChangeEnd: (ne) => {
                p?.(zt(B.current, {
                  ...U,
                  a: ne
                }));
              },
              size: h,
              color: zt("hex", U),
              focusable: k,
              "aria-label": w,
              onScrubStart: J,
              onScrubEnd: fe
            })]
          }), M && /* @__PURE__ */ c.jsx(Uo, {
            color: z,
            radius: "sm",
            size: "var(--cp-preview-size)",
            ...F("preview")
          })]
        })] }),
        Array.isArray(C) && /* @__PURE__ */ c.jsx(Uf, {
          data: C,
          swatchesPerRow: j,
          focusable: k,
          setValue: D,
          value: z,
          onChangeEnd: (ne) => {
            const de = zt(l, zn(ne));
            P?.(de), p?.(de), L || W(zn(ne));
          }
        })
      ]
    })
  });
});
Zs.classes = Js;
Zs.varsResolver = Wf;
Zs.displayName = "@mantine/core/ColorPicker";
function yb({ style: e, ...t }) {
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
var ql = {
  eyeDropperIcon: "m_b077c2bc",
  eyeDropperButton: "m_66a028b5",
  colorPreview: "m_c5ccdcab",
  dropdown: "m_5ece2cd7"
};
const Kl = {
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
}, qf = ze((e, { size: t }) => ({
  eyeDropperIcon: { "--ci-eye-dropper-icon-size": Fe(t, "ci-eye-dropper-icon-size") },
  eyeDropperButton: { "--ci-button-size": Fe(t, "ci-button-size") },
  colorPreview: { "--ci-preview-size": Fe(t, "ci-preview-size") }
})), Br = ie((e) => {
  const t = Q([
    "Input",
    "InputWrapper",
    "ColorInput"
  ], Kl, e), { classNames: n, styles: o, unstyled: r, disallowInput: s, fixOnBlur: a, popoverProps: i, withPreview: l, withEyeDropper: u, eyeDropperIcon: d, closeOnColorSwatchClick: m, eyeDropperButtonProps: p, value: g, defaultValue: h, onChange: v, onChangeEnd: x, onClick: w, onFocus: k, onBlur: C, inputProps: j, format: R = "hex", wrapperProps: P, readOnly: I, withPicker: y, swatches: A, disabled: O, leftSection: $, rightSection: _, swatchesPerRow: F, fullWidth: B, ...V } = ym("ColorInput", Kl, e), T = Ie({
    name: "ColorInput",
    props: t,
    classes: ql,
    classNames: n,
    styles: o,
    unstyled: r,
    rootSelector: "wrapper",
    vars: t.vars,
    varsResolver: qf
  }), { resolvedClassNames: N, resolvedStyles: M } = Lr({
    classNames: n,
    styles: o,
    props: t
  }), [z, D] = f.useState(!1), [L, U] = f.useState(""), [W, J] = Qe({
    value: g,
    defaultValue: h,
    finalValue: "",
    onChange: v
  }), { supported: fe, open: oe } = zm(), ne = /* @__PURE__ */ c.jsx(lr, {
    ...p,
    ...T("eyeDropperButton", {
      className: p?.className,
      style: p?.style
    }),
    variant: "subtle",
    color: "gray",
    unstyled: r,
    onClick: () => oe().then((ce) => {
      if (ce?.sRGBHex) {
        const we = zt(R, zn(ce.sRGBHex));
        J(we), x?.(we);
      }
    }).catch(() => {
    }),
    children: d || /* @__PURE__ */ c.jsx(yb, { ...T("eyeDropperIcon") })
  }), de = (ce) => {
    k?.(ce), D(!0);
  }, X = (ce) => {
    a && J(L), C?.(ce), D(!1);
  }, K = (ce) => {
    w?.(ce), D(!0);
  };
  return f.useEffect(() => {
    (rr(W) || W.trim() === "") && U(W);
  }, [W]), Nn(() => {
    rr(W) && J(zt(R, zn(W)));
  }, [R]), /* @__PURE__ */ c.jsx(At.Wrapper, {
    ...P,
    classNames: N,
    styles: M,
    __staticSelector: "ColorInput",
    children: /* @__PURE__ */ c.jsxs(qe, {
      __staticSelector: "ColorInput",
      position: "bottom-start",
      offset: 5,
      opened: z,
      width: B ? "target" : void 0,
      ...i,
      classNames: N,
      styles: M,
      unstyled: r,
      withRoles: !1,
      disabled: I || y === !1 && (!Array.isArray(A) || A.length === 0),
      children: [/* @__PURE__ */ c.jsx(qe.Target, { children: /* @__PURE__ */ c.jsx(At, {
        autoComplete: "off",
        ...V,
        ...j,
        classNames: N,
        styles: M,
        disabled: O,
        __staticSelector: "ColorInput",
        onFocus: de,
        onBlur: X,
        onClick: K,
        spellCheck: !1,
        value: W,
        onChange: (ce) => {
          const we = ce.currentTarget.value;
          J(we), rr(we) && x?.(zt(R, zn(we)));
        },
        leftSection: $ || (l ? /* @__PURE__ */ c.jsx(Uo, {
          color: rr(W) ? W : "#fff",
          size: "var(--ci-preview-size)",
          ...T("colorPreview")
        }) : null),
        readOnly: s || I,
        pointer: s,
        unstyled: r,
        rightSection: _ || (u && !O && !I && fe ? ne : null)
      }) }), /* @__PURE__ */ c.jsx(qe.Dropdown, {
        onMouseDown: (ce) => ce.preventDefault(),
        className: ql.dropdown,
        children: /* @__PURE__ */ c.jsx(Zs, {
          __staticSelector: "ColorInput",
          value: W,
          onChange: J,
          onChangeEnd: x,
          format: R,
          swatches: A,
          swatchesPerRow: F,
          withPicker: y,
          size: j.size,
          focusable: !1,
          unstyled: r,
          styles: M,
          classNames: N,
          onColorSwatchClick: () => m && D(!1),
          attributes: P.attributes,
          fullWidth: B
        })
      })]
    })
  });
});
Br.classes = jt.classes;
Br.varsResolver = qf;
Br.displayName = "@mantine/core/ColorInput";
var Kf = {
  root: "m_3eebeb36",
  label: "m_9e365f20"
};
const bb = { orientation: "horizontal" }, Xf = ze((e, { color: t, variant: n, size: o }) => ({ root: {
  "--divider-color": t ? it(t, e) : void 0,
  "--divider-border-style": n,
  "--divider-size": Fe(o, "divider-size")
} })), Qs = ie((e) => {
  const t = Q("Divider", bb, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, color: l, orientation: u, label: d, labelPosition: m, mod: p, attributes: g, ...h } = t, v = Ie({
    name: "Divider",
    classes: Kf,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: g,
    vars: i,
    varsResolver: Xf
  });
  return /* @__PURE__ */ c.jsx(ee, {
    mod: [{
      orientation: u,
      withLabel: !!d
    }, p],
    role: "separator",
    ...v("root"),
    ...h,
    children: d && /* @__PURE__ */ c.jsx(ee, {
      component: "span",
      mod: { position: m },
      ...v("label"),
      children: d
    })
  });
});
Qs.classes = Kf;
Qs.varsResolver = Xf;
Qs.displayName = "@mantine/core/Divider";
const Yf = Mn((e) => {
  const { onChange: t, children: n, multiple: o, accept: r, name: s, form: a, resetRef: i, disabled: l, capture: u, inputProps: d, ref: m, ...p } = Q("FileButton", null, e), g = f.useRef(null), h = () => {
    !l && g.current?.click();
  }, v = (w) => {
    if (w.currentTarget.files === null) return t(o ? [] : null);
    t(o ? Array.from(w.currentTarget.files) : w.currentTarget.files[0] || null);
  };
  return Qu(i, () => {
    g.current && (g.current.value = "");
  }), /* @__PURE__ */ c.jsxs(c.Fragment, { children: [/* @__PURE__ */ c.jsx("input", {
    style: { display: "none" },
    type: "file",
    accept: r,
    multiple: o,
    onChange: v,
    ref: We(m, g),
    name: s,
    form: a,
    capture: u,
    ...d
  }), n({
    onClick: h,
    ...p
  })] });
});
Yf.displayName = "@mantine/core/FileButton";
const wb = ({ value: e }) => /* @__PURE__ */ c.jsx("div", {
  style: {
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap"
  },
  children: Array.isArray(e) ? e.map((t) => t.name).join(", ") : e?.name
}), xb = {
  valueComponent: wb,
  size: "sm"
}, ea = Mn((e) => {
  const t = Q([
    "Input",
    "InputWrapper",
    "FileInput"
  ], xb, e), { unstyled: n, vars: o, onChange: r, value: s, defaultValue: a, multiple: i, accept: l, name: u, form: d, valueComponent: m, clearable: p, clearSectionMode: g, clearButtonProps: h, readOnly: v, capture: x, fileInputProps: w, rightSection: k, size: C, placeholder: j, component: R, resetRef: P, classNames: I, styles: y, attributes: A, ...O } = t, $ = f.useRef(null), { resolvedClassNames: _, resolvedStyles: F } = Lr({
    classNames: I,
    styles: y,
    props: t
  }), [B, V] = Qe({
    value: s,
    defaultValue: a,
    onChange: r,
    finalValue: i ? [] : null
  }), T = Array.isArray(B) ? B.length !== 0 : B !== null, N = /* @__PURE__ */ c.jsx(Os, {
    ...h,
    variant: "subtle",
    onClick: () => V(i ? [] : null),
    size: C,
    unstyled: n
  }), M = p && T && !v;
  return f.useEffect(() => {
    (Array.isArray(B) && B.length === 0 || B === null) && $.current?.();
  }, [B]), /* @__PURE__ */ c.jsx(Yf, {
    onChange: V,
    multiple: i,
    accept: l,
    name: u,
    form: d,
    resetRef: We($, P),
    disabled: v,
    capture: x,
    inputProps: w,
    children: (z) => /* @__PURE__ */ c.jsx(jt, {
      component: R || "button",
      rightSection: k,
      __clearSection: N,
      __clearable: M,
      __clearSectionMode: g,
      ...z,
      ...O,
      __staticSelector: "FileInput",
      multiline: !0,
      type: "button",
      pointer: !0,
      __stylesApiProps: t,
      unstyled: n,
      size: C,
      classNames: I,
      styles: y,
      attributes: A,
      children: T ? /* @__PURE__ */ c.jsx(m, { value: B }) : /* @__PURE__ */ c.jsx(At.Placeholder, {
        __staticSelector: "FileInput",
        classNames: _,
        styles: F,
        attributes: A,
        children: j
      })
    })
  });
});
ea.classes = jt.classes;
ea.displayName = "@mantine/core/FileInput";
const Sb = [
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
], Xl = {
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
function Yl(e) {
  Object.keys(Xl).forEach((t) => {
    e.style.setProperty(t, Xl[t], "important");
  });
}
function Cb(e) {
  const t = window.getComputedStyle(e);
  if (t === null) return null;
  const n = {};
  for (const o of Sb) n[o] = t[o];
  return n.boxSizing === "" ? null : {
    sizingStyle: n,
    paddingSize: parseFloat(n.paddingBottom) + parseFloat(n.paddingTop),
    borderSize: parseFloat(n.borderBottomWidth) + parseFloat(n.borderTopWidth)
  };
}
let Je = null;
function jb(e, t, n = 1, o = 1 / 0) {
  Je || (Je = document.createElement("textarea"), Je.setAttribute("tabindex", "-1"), Je.setAttribute("aria-hidden", "true"), Je.setAttribute("aria-label", "autosize measurement"), Yl(Je)), Je.parentNode === null && document.body.appendChild(Je);
  const { paddingSize: r, borderSize: s, sizingStyle: a } = e, { boxSizing: i } = a;
  Object.keys(a).forEach((p) => {
    Je.style[p] = a[p];
  }), Yl(Je), Je.value = t;
  let l = i === "border-box" ? Je.scrollHeight + s : Je.scrollHeight - r;
  Je.value = t, l = i === "border-box" ? Je.scrollHeight + s : Je.scrollHeight - r, Je.value = "x";
  const u = Je.scrollHeight - r;
  let d = u * n;
  i === "border-box" && (d = d + r + s), l = Math.max(d, l);
  let m = u * o;
  return i === "border-box" && (m = m + r + s), l = Math.min(m, l), [l, u];
}
function kb({ maxRows: e, minRows: t, onChange: n, ref: o, ...r }) {
  const s = r.value !== void 0, a = f.useRef(null), i = We(a, o), l = f.useRef(0), u = f.useRef(0), d = () => {
    const g = a.current;
    if (!g) return;
    const h = Cb(g);
    if (!h) return;
    const [v] = jb(h, g.value || g.placeholder || "x", t, e);
    l.current !== v && (l.current = v, g.style.setProperty("height", `${v}px`, "important"));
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
  }, [s]), /* @__PURE__ */ c.jsx("textarea", {
    rows: t,
    ...r,
    onChange: p,
    ref: i
  });
}
const Gn = ie((e) => {
  const { autosize: t, maxRows: n, minRows: o, __staticSelector: r, resize: s, bottomSection: a, bottomSectionProps: i, ...l } = Q([
    "Input",
    "InputWrapper",
    "Textarea"
  ], null, e), u = t && ud() !== "test", d = u ? {
    maxRows: n,
    minRows: o
  } : {};
  return /* @__PURE__ */ c.jsx(jt, {
    component: u ? kb : "textarea",
    ...l,
    __staticSelector: r || "Textarea",
    __bottomSection: a,
    __bottomSectionProps: i,
    multiline: !0,
    "data-no-overflow": t && n === void 0 || void 0,
    __vars: { "--input-resize": s },
    ...d
  });
});
Gn.classes = jt.classes;
Gn.displayName = "@mantine/core/Textarea";
function Gf({ size: e, style: t, ...n }) {
  return /* @__PURE__ */ c.jsx("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 5 5",
    style: {
      width: Me(e),
      height: Me(e),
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
const [Eb, qo] = tn("Modal component was not found in tree");
var pn = {
  root: "m_9df02822",
  content: "m_54c44539",
  inner: "m_1f958f16",
  header: "m_d0e2b9cd"
};
const ta = ie((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = Q("ModalBody", null, e), i = qo();
  return /* @__PURE__ */ c.jsx(tf, {
    ...i.getStyles("body", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
ta.classes = pn;
ta.displayName = "@mantine/core/ModalBody";
const na = ie((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = Q("ModalCloseButton", null, e), i = qo();
  return /* @__PURE__ */ c.jsx(nf, {
    ...i.getStyles("close", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
na.classes = pn;
na.displayName = "@mantine/core/ModalCloseButton";
const oa = ie((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: a, __hidden: i, ...l } = Q("ModalContent", null, e), u = qo(), d = u.scrollAreaComponent || Dy;
  return /* @__PURE__ */ c.jsx(of, {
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
    children: /* @__PURE__ */ c.jsx(d, {
      style: { maxHeight: u.fullScreen ? "100dvh" : `calc(100dvh - (${Me(u.yOffset)} * 2))` },
      children: a
    })
  });
});
oa.classes = pn;
oa.displayName = "@mantine/core/ModalContent";
const ra = ie((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = Q("ModalHeader", null, e), i = qo();
  return /* @__PURE__ */ c.jsx(rf, {
    ...i.getStyles("header", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
ra.classes = pn;
ra.displayName = "@mantine/core/ModalHeader";
const sa = ie((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = Q("ModalOverlay", null, e), i = qo();
  return /* @__PURE__ */ c.jsx(sf, {
    ...i.getStyles("overlay", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
sa.classes = pn;
sa.displayName = "@mantine/core/ModalOverlay";
const Rb = {
  __staticSelector: "Modal",
  closeOnClickOutside: !0,
  withinPortal: !0,
  lockScroll: !0,
  trapFocus: !0,
  returnFocus: !0,
  closeOnEscape: !0,
  keepMounted: !1,
  zIndex: Fo("modal"),
  transitionProps: {
    duration: 200,
    transition: "fade-down"
  },
  yOffset: "5dvh"
}, Jf = ze((e, { radius: t, size: n, yOffset: o, xOffset: r }) => ({ root: {
  "--modal-radius": t === void 0 ? void 0 : Ct(t),
  "--modal-size": Fe(n, "modal-size"),
  "--modal-y-offset": Me(o),
  "--modal-x-offset": Me(r)
} })), Vr = ie((e) => {
  const t = Q("ModalRoot", Rb, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, yOffset: l, scrollAreaComponent: u, radius: d, fullScreen: m, centered: p, xOffset: g, __staticSelector: h, attributes: v, ...x } = t, w = Ie({
    name: h,
    classes: pn,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: v,
    vars: i,
    varsResolver: Jf
  });
  return /* @__PURE__ */ c.jsx(Eb, {
    value: {
      yOffset: l,
      scrollAreaComponent: u,
      getStyles: w,
      fullScreen: m
    },
    children: /* @__PURE__ */ c.jsx(ef, {
      ...w("root"),
      "data-full-screen": m || void 0,
      "data-centered": p || void 0,
      "data-offset-scrollbars": u === Dn.Autosize || void 0,
      unstyled: a,
      ...x
    })
  });
});
Vr.classes = pn;
Vr.varsResolver = Jf;
Vr.displayName = "@mantine/core/ModalRoot";
const Zf = f.createContext(null);
function Qf({ children: e }) {
  const [t, n] = f.useState([]), [o, r] = f.useState(Fo("modal")), [s] = f.useState(() => /* @__PURE__ */ new WeakSet());
  return /* @__PURE__ */ c.jsx(Zf, {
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
Qf.displayName = "@mantine/core/ModalStack";
const aa = ie((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = Q("ModalTitle", null, e), i = qo();
  return /* @__PURE__ */ c.jsx(af, {
    ...i.getStyles("title", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
aa.classes = pn;
aa.displayName = "@mantine/core/ModalTitle";
const Nb = {
  closeOnClickOutside: !0,
  withinPortal: !0,
  lockScroll: !0,
  trapFocus: !0,
  returnFocus: !0,
  closeOnEscape: !0,
  keepMounted: !1,
  zIndex: Fo("modal"),
  transitionProps: {
    duration: 200,
    transition: "fade-down"
  },
  withOverlay: !0,
  withCloseButton: !0
}, ct = ie((e) => {
  const { title: t, withOverlay: n, overlayProps: o, withCloseButton: r, closeButtonProps: s, children: a, radius: i, opened: l, stackId: u, zIndex: d, ...m } = Q("Modal", Nb, e), p = f.use(Zf), g = !!t || r, h = p && u ? {
    closeOnEscape: p.currentId === u,
    trapFocus: p.currentId === u,
    zIndex: p.getZIndex(u),
    __handledEscapeEvents: p.handledEscapeEvents
  } : {}, v = n === !1 ? !1 : u && p ? p.currentId === u : l;
  return f.useEffect(() => {
    p && u && (l ? p.addModal(u, d || Fo("modal")) : p.removeModal(u));
  }, [
    l,
    u,
    d
  ]), /* @__PURE__ */ c.jsxs(Vr, {
    radius: i,
    opened: l,
    zIndex: p && u ? p.getZIndex(u) : d,
    ...m,
    ...h,
    children: [n && /* @__PURE__ */ c.jsx(sa, {
      visible: v,
      transitionProps: p && u ? { duration: 0 } : void 0,
      ...o
    }), /* @__PURE__ */ c.jsxs(oa, {
      radius: i,
      __hidden: p && u && l ? u !== p.currentId : !1,
      children: [g && /* @__PURE__ */ c.jsxs(ra, { children: [t && /* @__PURE__ */ c.jsx(aa, { children: t }), r && /* @__PURE__ */ c.jsx(na, { ...s })] }), /* @__PURE__ */ c.jsx(ta, { children: a })]
    })]
  });
});
ct.classes = pn;
ct.displayName = "@mantine/core/Modal";
ct.Root = Vr;
ct.Overlay = sa;
ct.Content = oa;
ct.Body = ta;
ct.Header = ra;
ct.Title = aa;
ct.CloseButton = na;
ct.Stack = Qf;
function Pb(e, t) {
  const n = t.trim().toLowerCase();
  if (n === "") return;
  const o = Object.values(e).filter((r) => !r.disabled && r.label.trim().toLowerCase() === n);
  return o.length === 1 ? o[0] : void 0;
}
function Tb(e) {
  return "group" in e;
}
function Sc({ data: e }) {
  if (Tb(e)) {
    const r = e.items.map((s) => /* @__PURE__ */ c.jsx(Sc, { data: s }, s.value));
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
Sc.displayName = "@mantine/core/NativeSelectOption";
const Ab = {
  size: "sm",
  rightSectionPointerEvents: "none"
}, Jn = ie((e) => {
  const { data: t, children: n, size: o, error: r, rightSection: s, unstyled: a, ...i } = Q([
    "Input",
    "InputWrapper",
    "NativeSelect"
  ], Ab, e), l = gf(t).map((u, d) => /* @__PURE__ */ c.jsx(Sc, { data: u }, d));
  return /* @__PURE__ */ c.jsx(jt, {
    component: "select",
    ...i,
    __staticSelector: "NativeSelect",
    size: o,
    pointer: !0,
    error: r,
    unstyled: a,
    rightSection: s || /* @__PURE__ */ c.jsx(Fr, {
      size: o,
      error: r,
      unstyled: a
    }),
    children: n || l
  });
});
Jn.classes = jt.classes;
Jn.displayName = "@mantine/core/NativeSelect";
function ep(e, t) {
  var n = {};
  for (var o in e)
    Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++)
      t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
  return n;
}
var Mo;
(function(e) {
  e.event = "event", e.props = "prop";
})(Mo || (Mo = {}));
function wn() {
}
function Mb(e) {
  var t, n = void 0;
  return function() {
    for (var o = [], r = arguments.length; r--; ) o[r] = arguments[r];
    return t && o.length === t.length && o.every(function(s, a) {
      return s === t[a];
    }) || (t = o, n = e.apply(void 0, o)), n;
  };
}
function wr(e) {
  return !!(e || "").match(/\d/);
}
function Cn(e) {
  return e == null;
}
function Ib(e) {
  return typeof e == "number" && isNaN(e);
}
function tp(e) {
  return Cn(e) || Ib(e) || typeof e == "number" && !isFinite(e);
}
function np(e) {
  return e.replace(/[-[\]/{}()*+?.\\^$|]/g, "\\$&");
}
function Db(e) {
  switch (e) {
    case "lakh":
      return /(\d+?)(?=(\d\d)+(\d)(?!\d))(\.\d+)?/g;
    case "wan":
      return /(\d)(?=(\d{4})+(?!\d))/g;
    default:
      return /(\d)(?=(\d{3})+(?!\d))/g;
  }
}
function Ob(e, t, n) {
  var o = Db(n), r = e.search(/[1-9]/);
  return r = r === -1 ? e.length : r, e.substring(0, r) + e.substring(r, e.length).replace(o, "$1" + t);
}
function Gl(e) {
  var t = f.useRef(e);
  t.current = e;
  var n = f.useRef(function() {
    for (var o = [], r = arguments.length; r--; ) o[r] = arguments[r];
    return t.current.apply(t, o);
  });
  return n.current;
}
function Cc(e, t) {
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
function Lb(e) {
  if (!e)
    return e;
  var t = e[0] === "-";
  t && (e = e.substring(1, e.length));
  var n = e.split("."), o = n[0].replace(/^0+/, "") || "0", r = n[1] || "";
  return (t ? "-" : "") + o + (r ? "." + r : "");
}
function op(e, t, n) {
  for (var o = "", r = n ? "0" : "", s = 0; s <= t - 1; s++)
    o += e[s] || r;
  return o;
}
function Jl(e, t) {
  return Array(t + 1).join(e);
}
function rp(e) {
  var t = e + "", n = t[0] === "-" ? "-" : "";
  n && (t = t.substring(1));
  var o = t.split(/[eE]/g), r = o[0], s = o[1];
  if (s = Number(s), !s)
    return n + r;
  r = r.replace(".", "");
  var a = 1 + s, i = r.length;
  return a < 0 ? r = "0." + Jl("0", Math.abs(a)) + r : a >= i ? r = r + Jl("0", a - i) : r = (r.substring(0, a) || "0") + "." + r.substring(a), n + r;
}
function Zl(e, t, n) {
  if (["", "-"].indexOf(e) !== -1)
    return e;
  var o = (e.indexOf(".") !== -1 || n) && t, r = Cc(e), s = r.beforeDecimal, a = r.afterDecimal, i = r.hasNegation, l = parseFloat("0." + (a || "0")), u = a.length <= t ? "0." + a : l.toFixed(t), d = u.split("."), m = s;
  s && Number(d[0]) && (m = s.split("").reverse().reduce(function(v, x, w) {
    return v.length > w ? (Number(v[0]) + Number(x)).toString() + v.substring(1, v.length) : x + v;
  }, d[0]));
  var p = op(d[1] || "", t, n), g = i ? "-" : "", h = o ? "." : "";
  return "" + g + m + h + p;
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
var sp = Mb(function(e, t) {
  for (var n = 0, o = 0, r = e.length, s = t.length; e[n] === t[n] && n < r; )
    n++;
  for (; e[r - 1 - o] === t[s - 1 - o] && s - o > n && r - o > n; )
    o++;
  return {
    from: { start: n, end: r - o },
    to: { start: n, end: s - o }
  };
}), $b = function(e, t) {
  var n = Math.min(e.selectionStart, t);
  return {
    from: { start: n, end: e.selectionEnd },
    to: { start: n, end: t }
  };
};
function zb(e, t, n) {
  return Math.min(Math.max(e, t), n);
}
function Ia(e) {
  return Math.max(e.selectionStart, e.selectionEnd);
}
function _b() {
  return typeof navigator < "u" && !(navigator.platform && /iPhone|iPod/.test(navigator.platform));
}
function Fb(e) {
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
function Bb(e) {
  var t = e.currentValue, n = e.formattedValue, o = e.currentValueIndex, r = e.formattedValueIndex;
  return t[o] === n[r];
}
function Vb(e, t, n, o, r, s, a) {
  a === void 0 && (a = Bb);
  var i = r.findIndex(function(j) {
    return j;
  }), l = e.slice(0, i);
  !t && !n.startsWith(l) && (t = l, n = l + n, o = o + l.length);
  for (var u = n.length, d = e.length, m = {}, p = new Array(u), g = 0; g < u; g++) {
    p[g] = -1;
    for (var h = 0, v = d; h < v; h++) {
      var x = a({
        currentValue: n,
        lastValue: t,
        formattedValue: e,
        currentValueIndex: g,
        formattedValueIndex: h
      });
      if (x && m[h] !== !0) {
        p[g] = h, m[h] = !0;
        break;
      }
    }
  }
  for (var w = o; w < u && (p[w] === -1 || !s(n[w])); )
    w++;
  var k = w === u || p[w] === -1 ? d : p[w];
  for (w = o - 1; w > 0 && p[w] === -1; )
    w--;
  var C = w === -1 || p[w] === -1 ? 0 : p[w] + 1;
  return C > k ? k : o - C < k - o ? C : k;
}
function Ql(e, t, n, o) {
  var r = e.length;
  if (t = zb(t, 0, r), o === "left") {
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
function Hb(e) {
  for (var t = Array.from({ length: e.length + 1 }).map(function() {
    return !0;
  }), n = 0, o = t.length; n < o; n++)
    t[n] = !!(wr(e[n]) || wr(e[n - 1]));
  return t;
}
function ap(e, t, n, o, r, s) {
  s === void 0 && (s = wn);
  var a = Gl(function(h, v) {
    var x, w;
    return tp(h) ? (w = "", x = "") : typeof h == "number" || v ? (w = typeof h == "number" ? rp(h) : h, x = o(w)) : (w = r(h, void 0), x = o(w)), { formattedValue: x, numAsString: w };
  }), i = f.useState(function() {
    return a(Cn(e) ? t : e, n);
  }), l = i[0], u = i[1], d = Gl(function(h, v) {
    h.formattedValue !== l.formattedValue && u({
      formattedValue: h.formattedValue,
      numAsString: h.value
    }), s(h, v);
  }), m = e, p = n;
  Cn(e) && (m = l.numAsString, p = !0);
  var g = a(m, p);
  return f.useMemo(function() {
    u(g);
  }, [g.formattedValue]), f.useEffect(function() {
    if (!Cn(t) && Cn(e) && l.formattedValue !== "") {
      var h = parseFloat(l.numAsString);
      d({
        formattedValue: l.formattedValue,
        value: l.numAsString,
        floatValue: isNaN(h) ? void 0 : h
      }, { event: void 0, source: Mo.props });
    }
  }, []), [l, d];
}
function Ub(e) {
  return e.replace(/[^0-9]/g, "");
}
function Wb(e) {
  return e;
}
function qb(e) {
  var t = e.type;
  t === void 0 && (t = "text");
  var n = e.displayType;
  n === void 0 && (n = "input");
  var o = e.customInput, r = e.renderText, s = e.getInputRef, a = e.format;
  a === void 0 && (a = Wb);
  var i = e.removeFormatting;
  i === void 0 && (i = Ub);
  var l = e.defaultValue, u = e.valueIsNumericString, d = e.onValueChange, m = e.isAllowed, p = e.onChange;
  p === void 0 && (p = wn);
  var g = e.onKeyDown;
  g === void 0 && (g = wn);
  var h = e.onMouseUp;
  h === void 0 && (h = wn);
  var v = e.onFocus;
  v === void 0 && (v = wn);
  var x = e.onBlur;
  x === void 0 && (x = wn);
  var w = e.value, k = e.getCaretBoundary;
  k === void 0 && (k = Hb);
  var C = e.isValidInputCharacter;
  C === void 0 && (C = wr);
  var j = e.isCharacterSame, R = ep(e, ["type", "displayType", "customInput", "renderText", "getInputRef", "format", "removeFormatting", "defaultValue", "valueIsNumericString", "onValueChange", "isAllowed", "onChange", "onKeyDown", "onMouseUp", "onFocus", "onBlur", "value", "getCaretBoundary", "isValidInputCharacter", "isCharacterSame"]), P = ap(w, l, !!u, a, i, d), I = P[0], y = I.formattedValue, A = I.numAsString, O = P[1], $ = f.useRef(), _ = f.useRef({ formattedValue: y, numAsString: A }), F = function(H, G) {
    _.current = { formattedValue: H.formattedValue, numAsString: H.value }, O(H, G);
  }, B = f.useState(!1), V = B[0], T = B[1], N = f.useRef(null), M = f.useRef({
    setCaretTimeout: null,
    focusTimeout: null
  });
  f.useEffect(function() {
    return T(!0), function() {
      clearTimeout(M.current.setCaretTimeout), clearTimeout(M.current.focusTimeout);
    };
  }, []);
  var z = a, D = function(H, G) {
    var ue = parseFloat(G);
    return {
      formattedValue: H,
      value: G,
      floatValue: isNaN(ue) ? void 0 : ue
    };
  }, L = function(H, G, ue) {
    H.selectionStart === 0 && H.selectionEnd === H.value.length || ($n(H, G), M.current.setCaretTimeout = setTimeout(function() {
      H.value === ue && H.selectionStart !== G && $n(H, G);
    }, 0));
  }, U = function(H, G, ue) {
    return Ql(H, G, k(H), ue);
  }, W = function(H, G, ue) {
    var Re = k(G), De = Vb(G, y, H, ue, Re, C, j);
    return De = Ql(G, De, Re), De;
  }, J = function(H) {
    var G = H.formattedValue;
    G === void 0 && (G = "");
    var ue = H.input, Re = H.source, De = H.event, ye = H.numAsString, be;
    if (ue) {
      var Ce = H.inputValue || ue.value, Oe = Ia(ue);
      ue.value = G, be = W(Ce, G, Oe), be !== void 0 && L(ue, be, G);
    }
    G !== y && F(D(G, ye), { event: De, source: Re });
  };
  f.useEffect(function() {
    var H = _.current, G = H.formattedValue, ue = H.numAsString;
    (y !== G || A !== ue) && F(D(y, A), {
      event: void 0,
      source: Mo.props
    });
  }, [y, A]);
  var fe = N.current ? Ia(N.current) : void 0, oe = typeof window < "u" ? f.useLayoutEffect : f.useEffect;
  oe(function() {
    var H = N.current;
    if (y !== _.current.formattedValue && H) {
      var G = W(_.current.formattedValue, y, fe);
      H.value = y, L(H, G, y);
    }
  }, [y]);
  var ne = function(H, G, ue) {
    var Re = G.target, De = $.current ? $b($.current, Re.selectionEnd) : sp(y, H), ye = Object.assign(Object.assign({}, De), { lastValue: y }), be = i(H, ye), Ce = z(be);
    if (be = i(Ce, void 0), m && !m(D(Ce, be))) {
      var Oe = G.target, he = Ia(Oe), yt = W(H, y, he);
      return Oe.value = y, L(Oe, yt, y), !1;
    }
    return J({
      formattedValue: Ce,
      numAsString: be,
      inputValue: H,
      event: G,
      source: ue,
      input: G.target
    }), !0;
  }, de = function(H, G) {
    G === void 0 && (G = 0);
    var ue = H.selectionStart, Re = H.selectionEnd;
    $.current = { selectionStart: ue, selectionEnd: Re + G };
  }, X = function(H) {
    var G = H.target, ue = G.value, Re = ne(ue, H, Mo.event);
    Re && p(H), $.current = void 0;
  }, K = function(H) {
    var G = H.target, ue = H.key, Re = G.selectionStart, De = G.selectionEnd, ye = G.value;
    ye === void 0 && (ye = "");
    var be;
    ue === "ArrowLeft" || ue === "Backspace" ? be = Math.max(Re - 1, 0) : ue === "ArrowRight" ? be = Math.min(Re + 1, ye.length) : ue === "Delete" && (be = Re);
    var Ce = 0;
    ue === "Delete" && Re === De && (Ce = 1);
    var Oe = ue === "ArrowLeft" || ue === "ArrowRight";
    if (be === void 0 || Re !== De && !Oe) {
      g(H), de(G, Ce);
      return;
    }
    var he = be;
    if (Oe) {
      var yt = ue === "ArrowLeft" ? "left" : "right";
      he = U(ye, be, yt), he !== be && H.preventDefault();
    } else ue === "Delete" && !C(ye[be]) ? he = U(ye, be, "right") : ue === "Backspace" && !C(ye[be]) && (he = U(ye, be, "left"));
    he !== be && L(G, he, ye), g(H), de(G, Ce);
  }, ce = function(H) {
    var G = H.target, ue = function() {
      var Re = G.selectionStart, De = G.selectionEnd, ye = G.value;
      if (ye === void 0 && (ye = ""), Re === De) {
        var be = U(ye, Re);
        be !== Re && L(G, be, ye);
      }
    };
    ue(), requestAnimationFrame(function() {
      ue();
    }), h(H), de(G);
  }, we = function(H) {
    H.persist && H.persist();
    var G = H.target, ue = H.currentTarget;
    N.current = G, M.current.focusTimeout = setTimeout(function() {
      var Re = G.selectionStart, De = G.selectionEnd, ye = G.value;
      ye === void 0 && (ye = "");
      var be = U(ye, Re);
      be !== Re && !(Re === 0 && De === ye.length) && L(G, be, ye), v(Object.assign(Object.assign({}, H), { currentTarget: ue }));
    }, 0);
  }, me = function(H) {
    N.current = null, clearTimeout(M.current.focusTimeout), clearTimeout(M.current.setCaretTimeout), x(H);
  }, Ee = V && _b() ? "numeric" : void 0, re = Object.assign({ inputMode: Ee }, R, {
    type: t,
    value: y,
    onChange: X,
    onKeyDown: K,
    onMouseUp: ce,
    onFocus: we,
    onBlur: me
  });
  if (n === "text")
    return r ? bn.createElement(bn.Fragment, null, r(y, R) || null) : bn.createElement("span", Object.assign({}, R, { ref: s }), y);
  if (o) {
    var q = o;
    return bn.createElement(q, Object.assign({}, re, { ref: s }));
  }
  return bn.createElement("input", Object.assign({}, re, { ref: s }));
}
function eu(e, t) {
  var n = t.decimalScale, o = t.fixedDecimalScale, r = t.prefix;
  r === void 0 && (r = "");
  var s = t.suffix;
  s === void 0 && (s = "");
  var a = t.allowNegative, i = t.thousandsGroupStyle;
  if (i === void 0 && (i = "thousand"), e === "" || e === "-")
    return e;
  var l = ia(t), u = l.thousandSeparator, d = l.decimalSeparator, m = n !== 0 && e.indexOf(".") !== -1 || n && o, p = Cc(e, a), g = p.beforeDecimal, h = p.afterDecimal, v = p.addNegation;
  return n !== void 0 && (h = op(h, n, !!o)), u && (g = Ob(g, u, i)), r && (g = r + g), s && (h = h + s), v && (g = "-" + g), e = g + (m && d || "") + h, e;
}
function ia(e) {
  var t = e.decimalSeparator;
  t === void 0 && (t = ".");
  var n = e.thousandSeparator, o = e.allowedDecimalSeparators;
  return n === !0 && (n = ","), o || (o = [t, "."]), {
    decimalSeparator: t,
    thousandSeparator: n,
    allowedDecimalSeparators: o
  };
}
function Kb(e, t) {
  e === void 0 && (e = "");
  var n = new RegExp("(-)"), o = new RegExp("(-)(.)*(-)"), r = n.test(e), s = o.test(e);
  return e = e.replace(/-/g, ""), r && !s && t && (e = "-" + e), e;
}
function Xb(e, t) {
  return new RegExp("(^-)|[0-9]|" + np(e), "g");
}
function Yb(e, t, n) {
  return e === "" ? !0 : !t?.match(/\d/) && !n?.match(/\d/) && typeof e == "string" && !isNaN(Number(e));
}
function Gb(e, t, n) {
  var o;
  t === void 0 && (t = Fb(e));
  var r = n.allowNegative, s = n.prefix;
  s === void 0 && (s = "");
  var a = n.suffix;
  a === void 0 && (a = "");
  var i = n.decimalScale, l = t.from, u = t.to, d = u.start, m = u.end, p = ia(n), g = p.allowedDecimalSeparators, h = p.decimalSeparator, v = e[m] === h;
  if (wr(e) && (e === s || e === a) && t.lastValue === "")
    return e;
  if (m - d === 1 && g.indexOf(e[d]) !== -1) {
    var x = i === 0 ? "" : h;
    e = e.substring(0, d) + x + e.substring(d + 1, e.length);
  }
  var w = function(N, M, z) {
    var D = !1, L = !1;
    s.startsWith("-") ? D = !1 : N.startsWith("--") ? (D = !1, L = !0) : a.startsWith("-") && N.length === a.length ? D = !1 : N[0] === "-" && (D = !0);
    var U = D ? 1 : 0;
    return L && (U = 2), U && (N = N.substring(U), M -= U, z -= U), { value: N, start: M, end: z, hasNegation: D };
  }, k = w(e, d, m), C = k.hasNegation;
  o = k, e = o.value, d = o.start, m = o.end;
  var j = w(t.lastValue, l.start, l.end), R = j.start, P = j.end, I = j.value, y = e.substring(d, m);
  e.length && I.length && (R > I.length - a.length || P < s.length) && !(y && a.startsWith(y)) && (e = I);
  var A = 0;
  e.startsWith(s) ? A += s.length : d < s.length && (A = d), e = e.substring(A), m -= A;
  var O = e.length, $ = e.length - a.length;
  e.endsWith(a) ? O = $ : (m > $ || m > e.length - a.length) && (O = m), e = e.substring(0, O), e = Kb(C ? "-" + e : e, r), e = (e.match(Xb(h)) || []).join("");
  var _ = e.indexOf(h);
  e = e.replace(new RegExp(np(h), "g"), function(N, M) {
    return M === _ ? "." : "";
  });
  var F = Cc(e, r), B = F.beforeDecimal, V = F.afterDecimal, T = F.addNegation;
  return u.end - u.start < l.end - l.start && B === "" && v && !parseFloat(V) && (e = T ? "-" : ""), e;
}
function Jb(e, t) {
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
function Zb(e) {
  var t = ia(e), n = t.thousandSeparator, o = t.decimalSeparator, r = e.prefix;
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
function Qb(e) {
  e = Zb(e), e.decimalSeparator, e.allowedDecimalSeparators, e.thousandsGroupStyle;
  var t = e.suffix, n = e.allowNegative, o = e.allowLeadingZeros, r = e.onKeyDown;
  r === void 0 && (r = wn);
  var s = e.onBlur;
  s === void 0 && (s = wn);
  var a = e.thousandSeparator, i = e.decimalScale, l = e.fixedDecimalScale, u = e.prefix;
  u === void 0 && (u = "");
  var d = e.defaultValue, m = e.value, p = e.valueIsNumericString, g = e.onValueChange, h = ep(e, ["decimalSeparator", "allowedDecimalSeparators", "thousandsGroupStyle", "suffix", "allowNegative", "allowLeadingZeros", "onKeyDown", "onBlur", "thousandSeparator", "decimalScale", "fixedDecimalScale", "prefix", "defaultValue", "value", "valueIsNumericString", "onValueChange"]), v = ia(e), x = v.decimalSeparator, w = v.allowedDecimalSeparators, k = function(T) {
    return eu(T, e);
  }, C = function(T, N) {
    return Gb(T, N, e);
  }, j = Cn(m) ? d : m, R = p ?? Yb(j, u, t);
  Cn(m) ? Cn(d) || (R = R || typeof d == "number") : R = R || typeof m == "number";
  var P = function(T) {
    return tp(T) ? T : (typeof T == "number" && (T = rp(T)), R && typeof i == "number" ? Zl(T, i, !!l) : T);
  }, I = ap(P(m), P(d), !!R, k, C, g), y = I[0], A = y.numAsString, O = y.formattedValue, $ = I[1], _ = function(T) {
    var N = T.target, M = T.key, z = N.selectionStart, D = N.selectionEnd, L = N.value;
    if (L === void 0 && (L = ""), (M === "Backspace" || M === "Delete") && D < u.length && L !== "-") {
      T.preventDefault();
      return;
    }
    if (z !== D) {
      r(T);
      return;
    }
    M === "Backspace" && L[0] === "-" && z === u.length + 1 && n && $n(N, 1), i && l && (M === "Backspace" && L[z - 1] === x ? ($n(N, z - 1), T.preventDefault()) : M === "Delete" && L[z] === x && T.preventDefault()), w?.includes(M) && L[z] === x && $n(N, z + 1);
    var U = a === !0 ? "," : a;
    M === "Backspace" && L[z - 1] === U && $n(N, z - 1), M === "Delete" && L[z] === U && $n(N, z + 1), r(T);
  }, F = function(T) {
    var N = A;
    if (N.match(/\d/g) || (N = ""), o || (N = Lb(N)), l && i && (N = Zl(N, i, l)), N !== A) {
      var M = eu(N, e);
      $({
        formattedValue: M,
        value: N,
        floatValue: parseFloat(N)
      }, {
        event: T,
        source: Mo.event
      });
    }
    s(T);
  }, B = function(T) {
    return T === x ? !0 : wr(T);
  }, V = function(T) {
    var N = T.currentValue, M = T.lastValue, z = T.formattedValue, D = T.currentValueIndex, L = T.formattedValueIndex, U = N[D], W = z[L], J = sp(M, N), fe = J.to, oe = function(ne) {
      return C(ne).indexOf(".") + u.length;
    };
    return m === 0 && l && i && N[fe.start] === x && oe(N) < D && oe(z) > L ? !1 : D >= fe.start && D < fe.end && w && w.includes(U) && W === x ? !0 : U === W;
  };
  return Object.assign(Object.assign({}, h), {
    value: O,
    valueIsNumericString: !1,
    isValidInputCharacter: B,
    isCharacterSame: V,
    onValueChange: $,
    format: k,
    removeFormatting: C,
    getCaretBoundary: function(T) {
      return Jb(T, e);
    },
    onKeyDown: _,
    onBlur: F
  });
}
function ew(e) {
  var t = Qb(e);
  return bn.createElement(qb, Object.assign({}, t));
}
function tu(e, t) {
  return /\d/.test(e) || e === t;
}
function tw(e, t, n, o) {
  let r = 0;
  for (let s = 0; s < t && s < e.length; s += 1) tu(e[s], o) && (r += 1);
  if (r === 0) return Math.min(t, n.length);
  for (let s = 0; s < n.length; s += 1) if (tu(n[s], o) && (r -= 1, r === 0))
    return s + 1;
  return n.length;
}
function nw(e, t) {
  let n = 0;
  for (; t + n < e.length && /\d/.test(e[t + n]); ) n += 1;
  return n;
}
function ow(e, { decimalSeparator: t, thousandSeparator: n, allowedDecimalSeparators: o, thousandsGroupStyle: r }) {
  const s = new Set([...o, t].filter((g) => g.length === 1)), a = e.split(""), i = a.reduce((g, h, v) => (s.has(h) && g.push(v), g), []);
  if (i.length === 0) return e;
  const l = i[i.length - 1], u = a[l], d = i.filter((g) => a[g] === u).length, m = r === "wan" ? 4 : 3;
  let p = -1;
  return d === 1 && (u === t ? p = l : u === n ? p = nw(e, l + 1) === m ? -1 : l : p = l), a.map((g, h) => h === p ? t : s.has(g) && g !== n ? "" : g).join("");
}
function nu({ direction: e, style: t, ...n }) {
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
var ui = {
  root: "m_e2f5cd4e",
  controls: "m_95e17d22",
  control: "m_80b4b171"
};
const rw = /^(0\.0*|-0(\.0*)?)$/, ou = /^-?0\d+(\.\d+)?\.?$/, sw = /\.\d*0$/, ip = /^-?\d+\.$/;
function di(e) {
  return typeof e == "string" && e !== "" && !Number.isNaN(Number(e));
}
function Da(e) {
  return typeof e == "bigint";
}
function Oa(e) {
  return typeof e == "number" ? e < Number.MAX_SAFE_INTEGER : e === "" || di(e) && Number(e) < Number.MAX_SAFE_INTEGER;
}
function cp(e, t) {
  return e === "" || e === "-" || !t && e.startsWith("-") ? !1 : /^-?\d+$/.test(e);
}
function La(e, t) {
  return typeof e == "bigint" ? !0 : e === "" || cp(e, t);
}
function sr(e) {
  if (!/^-?\d+$/.test(e)) return null;
  try {
    return BigInt(e);
  } catch {
    return null;
  }
}
function ss(e) {
  if (typeof e == "bigint") return e;
  if (typeof e == "number" && Number.isFinite(e) && Number.isInteger(e)) return BigInt(e);
}
function fs(e, t, n) {
  return t !== void 0 && e < t ? t : n !== void 0 && e > n ? n : e;
}
function aw(e) {
  return e.toString().replace(".", "").length;
}
function iw(e, t) {
  return (typeof e == "number" ? e < Number.MAX_SAFE_INTEGER : !Number.isNaN(Number(e))) && !Number.isNaN(e) && aw(t) < 14 && t !== "";
}
function cw(e, t, n) {
  return e === void 0 ? !0 : (t === void 0 || e >= t) && (n === void 0 || e <= n);
}
const $a = {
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
}, lp = ze((e, { size: t }) => ({ controls: { "--ni-chevron-size": Fe(t, "ni-chevron-size") } }));
function ru(e, t) {
  return t ? `${e}.` : e;
}
function lw(e, t) {
  const n = ip.test(e), o = t.trim ? e.replace(/^0+(?=\d)/, "") : e, r = parseFloat(o);
  if (Number.isNaN(r)) return o;
  if (!t.clamp) return t.trim ? ru(r, n) : e;
  const s = r > Number.MAX_SAFE_INTEGER && t.max !== void 0 ? t.max : En(r, t.min, t.max);
  return !t.trim && s === r ? e : ru(s, n);
}
function uw(e, t) {
  if (e === "" || e === "-") return e;
  const n = sr(e);
  return n === null ? e : t.clampBehavior === "blur" ? fs(n, t.min, t.max) : n;
}
const Io = Mn((e) => {
  const t = Q([
    "Input",
    "InputWrapper",
    "NumberInput"
  ], $a, e), { className: n, classNames: o, styles: r, unstyled: s, vars: a, onChange: i, onValueChange: l, value: u, defaultValue: d, max: m, min: p, step: g, hideControls: h, rightSection: v, isAllowed: x, clampBehavior: w, onBlur: k, allowDecimal: C, decimalScale: j, onKeyDown: R, onKeyDownCapture: P, handlersRef: I, startValue: y, disabled: A, rightSectionPointerEvents: O, allowNegative: $, readOnly: _, size: F, rightSectionWidth: B, stepHoldInterval: V, stepHoldDelay: T, allowLeadingZeros: N, withKeyboardEvents: M, trimLeadingZeroesOnBlur: z, allowedDecimalSeparators: D, selectAllOnFocus: L, onMinReached: U, onMaxReached: W, onFocus: J, attributes: fe, ref: oe, ...ne } = t, de = $ ?? !0, X = N ?? !0, K = Ie({
    name: "NumberInput",
    classes: ui,
    props: t,
    classNames: o,
    styles: r,
    unstyled: s,
    attributes: fe,
    vars: a,
    varsResolver: lp
  }), { resolvedClassNames: ce, resolvedStyles: we } = Lr({
    classNames: o,
    styles: r,
    props: t
  }), me = f.useRef(Da(u) || Da(d) ? "bigint" : "number");
  Da(u) ? me.current = "bigint" : typeof u == "number" && (me.current = "number");
  const Ee = me.current === "bigint", [re, q] = Qe({
    value: u,
    defaultValue: d,
    finalValue: "",
    onChange: i
  }), H = T !== void 0 && V !== void 0, G = f.useRef(null), ue = f.useRef(null), Re = f.useRef(0), De = typeof p == "number" ? p : void 0, ye = typeof m == "number" ? m : void 0, be = typeof g == "number" ? g : $a.step, Ce = typeof y == "number" ? y : $a.startValue, Oe = ss(p), he = ss(m), yt = ss(g) ?? BigInt(1), Te = ss(y) ?? BigInt(0), bt = (Z) => !cp(Z, de) || X && ou.test(Z) ? Z : sr(Z) ?? Z, io = (Z) => {
    const le = Number(Z);
    return Number.isSafeInteger(le) ? le : void 0;
  }, Lt = (Z, le) => {
    le.source === "event" && q(Ee ? bt(Z.value) : iw(Z.floatValue, Z.value) && !rw.test(Z.value) && !(X && ou.test(Z.value)) && !sw.test(Z.value) && !ip.test(Z.value) ? Z.floatValue : Z.value), l?.(Z, le);
  }, mn = (Z) => {
    const le = String(Z).match(/(?:\.(\d+))?(?:[eE]([+-]?\d+))?$/);
    return le ? Math.max(0, (le[1] ? le[1].length : 0) - (le[2] ? +le[2] : 0)) : 0;
  }, $t = (Z) => {
    G.current && typeof Z < "u" && G.current.setSelectionRange(Z, Z);
  }, co = f.useRef(ys);
  co.current = () => {
    if (Ee) {
      if (!La(re, de)) return;
      let Ye;
      const Ge = re;
      if (typeof Ge == "bigint") {
        const lt = Ge + yt;
        he !== void 0 && lt > he && W?.(), Ye = he !== void 0 && lt > he ? he : lt;
      } else if (typeof Ge == "string" && Ge !== "") {
        const lt = sr(Ge);
        if (lt === null) return;
        const vn = lt + yt;
        he !== void 0 && vn > he && W?.(), Ye = he !== void 0 && vn > he ? he : vn;
      } else Ye = fs(Te, Oe, he);
      const Ze = Ye.toString();
      q(Ye), l?.({
        floatValue: io(Ye),
        formattedValue: Ze,
        value: Ze
      }, { source: "increment" }), setTimeout(() => $t(G.current?.value.length), 0);
      return;
    }
    if (!Oa(re)) return;
    let Z;
    const le = mn(re), uo = mn(be), fo = Math.max(le, uo), wt = 10 ** fo;
    if (!di(re) && (typeof re != "number" || Number.isNaN(re))) Z = En(Ce, De, ye);
    else if (ye !== void 0) {
      const Ye = (Math.round(Number(re) * wt) + Math.round(be * wt)) / wt;
      Ye > ye && W?.(), Z = Ye <= ye ? Ye : ye;
    } else Z = (Math.round(Number(re) * wt) + Math.round(be * wt)) / wt;
    const ot = Z.toFixed(fo);
    q(parseFloat(ot)), l?.({
      floatValue: parseFloat(ot),
      formattedValue: ot,
      value: ot
    }, { source: "increment" }), setTimeout(() => $t(G.current?.value.length), 0);
  };
  const lo = f.useRef(ys);
  lo.current = () => {
    if (Ee) {
      if (!La(re, de)) return;
      let Ge;
      const Ze = Oe !== void 0 ? Oe : de ? void 0 : BigInt(0), lt = re;
      if (typeof lt == "bigint") {
        const po = lt - yt;
        Ze !== void 0 && po < Ze && U?.(), Ge = Ze !== void 0 && po < Ze ? Ze : po;
      } else if (typeof lt == "string" && lt !== "") {
        const po = sr(lt);
        if (po === null) return;
        const Ca = po - yt;
        Ze !== void 0 && Ca < Ze && U?.(), Ge = Ze !== void 0 && Ca < Ze ? Ze : Ca;
      } else Ge = fs(Te, Ze, he);
      const vn = Ge.toString();
      q(Ge), l?.({
        floatValue: io(Ge),
        formattedValue: vn,
        value: vn
      }, { source: "decrement" }), setTimeout(() => $t(G.current?.value.length), 0);
      return;
    }
    if (!Oa(re)) return;
    let Z;
    const le = De !== void 0 ? De : de ? Number.MIN_SAFE_INTEGER : 0, uo = mn(re), fo = mn(be), wt = Math.max(uo, fo), ot = 10 ** wt;
    if (!di(re) && typeof re != "number" || Number.isNaN(re)) Z = En(Ce, le, ye);
    else {
      const Ge = (Math.round(Number(re) * ot) - Math.round(be * ot)) / ot;
      le !== void 0 && Ge < le && U?.(), Z = le !== void 0 && Ge < le ? le : Ge;
    }
    const Ye = Z.toFixed(wt);
    q(parseFloat(Ye)), l?.({
      floatValue: parseFloat(Ye),
      formattedValue: Ye,
      value: Ye
    }, { source: "decrement" }), setTimeout(() => $t(G.current?.value.length), 0);
  };
  const tt = (Z) => {
    const le = Z.clipboardData.getData("text"), uo = ne.decimalSeparator || ".", fo = ne.thousandSeparator === !0 ? "," : ne.thousandSeparator === !1 ? void 0 : ne.thousandSeparator, wt = ow(le, {
      decimalSeparator: uo,
      thousandSeparator: fo,
      allowedDecimalSeparators: D || [".", ","],
      thousandsGroupStyle: ne.thousandsGroupStyle
    });
    if (wt !== le) {
      Z.preventDefault();
      const ot = G.current;
      if (ot) {
        const Ye = ot.selectionStart ?? 0, Ge = ot.selectionEnd ?? 0, Ze = ot.value, lt = Ze.substring(0, Ye) + wt + Ze.substring(Ge);
        Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value")?.set?.call(ot, lt), ot.dispatchEvent(new Event("change", { bubbles: !0 }));
        const vn = Ye + wt.length;
        setTimeout(() => $t(tw(lt, vn, ot.value, uo)), 0);
      }
    }
    ne.onPaste?.(Z);
  }, Wt = (Z) => {
    R?.(Z), !(_ || !M) && (Z.key === "ArrowUp" && (Z.preventDefault(), co.current?.()), Z.key === "ArrowDown" && (Z.preventDefault(), lo.current?.()));
  }, Qr = (Z) => {
    if (P?.(Z), Z.key === "Backspace") {
      const le = G.current;
      le && le.selectionStart === 0 && le.selectionStart === le.selectionEnd && (Z.preventDefault(), window.setTimeout(() => $t(0), 0));
    }
  }, es = (Z) => {
    L && window.setTimeout(() => G.current?.select(), 0), J?.(Z);
  }, Sa = (Z) => {
    let le = re;
    Ee ? (w === "blur" && typeof le == "bigint" && (le = fs(le, Oe, he)), z && typeof le == "string" && (le = uw(le, {
      min: Oe,
      max: he,
      clampBehavior: w
    }))) : typeof le == "number" ? w === "blur" && (le = En(le, De, ye)) : typeof le == "string" && (le = lw(le, {
      min: De,
      max: ye,
      trim: !!z && mn(le) < 15,
      clamp: w === "blur"
    })), re !== le && q(le), k?.(Z);
  };
  Qu(I, {
    increment: co.current,
    decrement: lo.current
  });
  const ts = (Z) => {
    Z ? co.current?.() : lo.current?.(), Re.current += 1;
  }, Ke = (Z) => {
    if (ts(Z), H) {
      const le = typeof V == "number" ? V : V(Re.current);
      ue.current = window.setTimeout(() => Ke(Z), le);
    }
  }, nt = (Z, le) => {
    Z.preventDefault(), G.current?.focus(), ts(le), H && (ue.current = window.setTimeout(() => Ke(le), T));
  }, gn = () => {
    ue.current && window.clearTimeout(ue.current), ue.current = null, Re.current = 0;
  }, qh = /* @__PURE__ */ c.jsxs("div", {
    ...K("controls"),
    children: [/* @__PURE__ */ c.jsx(Kn, {
      ...K("control"),
      tabIndex: -1,
      "aria-hidden": !0,
      disabled: A || typeof re == "number" && ye !== void 0 && re >= ye || typeof re == "bigint" && he !== void 0 && re >= he,
      mod: { direction: "up" },
      onMouseDown: (Z) => Z.preventDefault(),
      onPointerDown: (Z) => {
        nt(Z, !0);
      },
      onPointerUp: gn,
      onPointerLeave: gn,
      children: /* @__PURE__ */ c.jsx(nu, { direction: "up" })
    }), /* @__PURE__ */ c.jsx(Kn, {
      ...K("control"),
      tabIndex: -1,
      "aria-hidden": !0,
      disabled: A || typeof re == "number" && De !== void 0 && re <= De || typeof re == "bigint" && Oe !== void 0 && re <= Oe,
      mod: { direction: "down" },
      onMouseDown: (Z) => Z.preventDefault(),
      onPointerDown: (Z) => {
        nt(Z, !1);
      },
      onPointerUp: gn,
      onPointerLeave: gn,
      children: /* @__PURE__ */ c.jsx(nu, { direction: "down" })
    })]
  });
  return /* @__PURE__ */ c.jsx(jt, {
    component: ew,
    allowNegative: $,
    className: un(ui.root, n),
    size: F,
    ...ne,
    inputMode: Ee ? "numeric" : "decimal",
    readOnly: _,
    disabled: A,
    value: typeof re == "bigint" ? re.toString() : re,
    getInputRef: We(oe, G),
    onValueChange: Lt,
    rightSection: h || _ || !(Ee ? La(re, de) : Oa(re)) ? v : v || qh,
    classNames: ce,
    styles: we,
    unstyled: s,
    __staticSelector: "NumberInput",
    decimalScale: Ee ? 0 : C ? j : 0,
    onPaste: tt,
    onFocus: es,
    onKeyDown: Wt,
    onKeyDownCapture: Qr,
    rightSectionPointerEvents: O ?? (A ? "none" : void 0),
    rightSectionWidth: B ?? `var(--ni-right-section-width-${F || "sm"})`,
    allowLeadingZeros: N,
    allowedDecimalSeparators: D,
    onBlur: Sa,
    attributes: fe,
    isAllowed: (Z) => {
      if (!(!x || x(Z))) return !1;
      if (w !== "strict") return !0;
      if (!Ee) return cw(Z.floatValue, De, ye);
      if (Z.value === "" || Z.value === "-") return !0;
      const le = sr(Z.value);
      return le === null ? !0 : (Oe === void 0 || le >= Oe) && (he === void 0 || le <= he);
    }
  });
});
Io.classes = {
  ...jt.classes,
  ...ui
};
Io.varsResolver = lp;
Io.displayName = "@mantine/core/NumberInput";
const jc = f.createContext(null), kc = Mn(((e) => {
  const { value: t, defaultValue: n, onChange: o, size: r, wrapperProps: s, children: a, name: i, readOnly: l, disabled: u, ...d } = Q("RadioGroup", null, e), m = It(i), [p, g] = Qe({
    value: t,
    defaultValue: n,
    finalValue: "",
    onChange: o
  }), h = (v) => !l && g(typeof v == "string" ? v : v.currentTarget.value);
  return /* @__PURE__ */ c.jsx(jc, {
    value: {
      value: p,
      onChange: h,
      size: r,
      name: m,
      disabled: u
    },
    children: /* @__PURE__ */ c.jsx(At.Wrapper, {
      size: r,
      ...s,
      ...d,
      labelElement: "div",
      __staticSelector: "RadioGroup",
      children: /* @__PURE__ */ c.jsx(kf, {
        role: "radiogroup",
        children: a
      })
    })
  });
}));
kc.classes = At.Wrapper.classes;
kc.displayName = "@mantine/core/RadioGroup";
var up = { card: "m_9dc8ae12" };
const dp = f.createContext(null), dw = { withBorder: !0 }, fp = ze((e, { radius: t }) => ({ card: { "--card-radius": Ct(t) } })), ca = ie((e) => {
  const t = Q("RadioCard", dw, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, checked: l, mod: u, withBorder: d, value: m, onClick: p, name: g, onKeyDown: h, attributes: v, ...x } = t, w = Ie({
    name: "RadioCard",
    classes: up,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: v,
    vars: i,
    varsResolver: fp,
    rootSelector: "card"
  }), { dir: k } = Bo(), C = f.use(jc), j = typeof l == "boolean" ? l : C?.value === m || !1, R = g || C?.name, P = (I) => {
    if (h?.(I), !!R && [
      "ArrowDown",
      "ArrowUp",
      "ArrowLeft",
      "ArrowRight"
    ].includes(I.nativeEvent.code)) {
      I.preventDefault();
      const y = Array.from(document.querySelectorAll(`[role="radio"][name="${R}"]`)), A = y.findIndex((_) => _ === I.target), O = A + 1 >= y.length ? 0 : A + 1, $ = A - 1 < 0 ? y.length - 1 : A - 1;
      I.nativeEvent.code === "ArrowDown" && (y[O].focus(), y[O].click()), I.nativeEvent.code === "ArrowUp" && (y[$].focus(), y[$].click()), I.nativeEvent.code === "ArrowLeft" && (y[k === "ltr" ? $ : O].focus(), y[k === "ltr" ? $ : O].click()), I.nativeEvent.code === "ArrowRight" && (y[k === "ltr" ? O : $].focus(), y[k === "ltr" ? O : $].click());
    }
  };
  return /* @__PURE__ */ c.jsx(dp, {
    value: { checked: j },
    children: /* @__PURE__ */ c.jsx(Kn, {
      mod: [{
        "with-border": d,
        checked: j
      }, u],
      ...w("card"),
      ...x,
      role: "radio",
      "aria-checked": j,
      name: R,
      onClick: (I) => {
        p?.(I), C?.onChange(m || "");
      },
      onKeyDown: P
    })
  });
});
ca.displayName = "@mantine/core/RadioCard";
ca.classes = up;
ca.varsResolver = fp;
var pp = {
  indicator: "m_717d7ff6",
  icon: "m_3e4da632",
  "indicator--outline": "m_2980836c"
};
const fw = { icon: Gf }, hp = ze((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = Is({
    color: n || e.primaryColor,
    theme: e
  }), l = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { indicator: {
    "--radio-size": Fe(o, "radio-size"),
    "--radio-radius": t === void 0 ? void 0 : Ct(t),
    "--radio-color": s === "outline" ? l : it(n, e),
    "--radio-icon-size": typeof o == "number" ? `calc(${Fe(o, "radio-size")} * 0.4)` : Fe(o, "radio-icon-size"),
    "--radio-icon-color": r ? it(r, e) : zr(a, e) ? _o({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), la = ie((e) => {
  const t = Q("RadioIndicator", fw, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, icon: l, radius: u, color: d, iconColor: m, autoContrast: p, checked: g, mod: h, variant: v, disabled: x, attributes: w, ...k } = t, C = Ie({
    name: "RadioIndicator",
    classes: pp,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: w,
    vars: i,
    varsResolver: hp,
    rootSelector: "indicator"
  }), j = f.use(dp), R = typeof g == "boolean" ? g : j?.checked || !1;
  return /* @__PURE__ */ c.jsx(ee, {
    ...C("indicator", { variant: v }),
    variant: v,
    mod: [{
      checked: R,
      disabled: x
    }, h],
    ...k,
    children: /* @__PURE__ */ c.jsx(l, { ...C("icon") })
  });
});
la.displayName = "@mantine/core/RadioIndicator";
la.classes = pp;
la.varsResolver = hp;
var mp = {
  root: "m_f3f1af94",
  inner: "m_89c4f5e4",
  icon: "m_f3ed6b2b",
  radio: "m_8a3dbb89",
  "radio--outline": "m_1bfe9d39"
};
const pw = {
  labelPosition: "right",
  withErrorStyles: !0
}, gp = ze((e, { size: t, radius: n, color: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = Is({
    color: o || e.primaryColor,
    theme: e
  }), l = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { root: {
    "--radio-size": Fe(t, "radio-size"),
    "--radio-radius": n === void 0 ? void 0 : Ct(n),
    "--radio-color": s === "outline" ? l : it(o, e),
    "--radio-icon-color": r ? it(r, e) : zr(a, e) ? _o({
      color: o,
      theme: e,
      autoContrast: a
    }) : void 0,
    "--radio-icon-size": Fe(t, "radio-icon-size")
  } };
}), Tn = ie((e) => {
  const t = Q("Radio", pw, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, id: l, size: u, label: d, labelPosition: m, description: p, error: g, radius: h, color: v, variant: x, disabled: w, wrapperProps: k, icon: C = Gf, rootRef: j, iconColor: R, onChange: P, mod: I, attributes: y, withErrorStyles: A, checked: O, ...$ } = t, _ = Ie({
    name: "Radio",
    classes: mp,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: y,
    vars: i,
    varsResolver: gp
  }), F = f.use(jc), B = F?.size ?? u, V = t.size ? u : B, { styleProps: T, rest: N } = Yu($), M = It(l), z = [
    p ? `${M}-description` : void 0,
    g && typeof g != "boolean" ? `${M}-error` : void 0,
    N["aria-describedby"]
  ].filter(Boolean).join(" ") || void 0, D = F ? F.value === N.value : void 0, L = {
    checked: D ?? O,
    name: N.name ?? F?.name,
    onChange: (U) => {
      F?.onChange(U), P?.(U);
    },
    disabled: F?.disabled ?? w
  };
  return /* @__PURE__ */ c.jsx(yc, {
    ..._("root"),
    __staticSelector: "Radio",
    __stylesApiProps: t,
    id: M,
    size: V,
    labelPosition: m,
    label: d,
    description: p,
    error: g,
    disabled: L.disabled,
    classNames: n,
    styles: s,
    unstyled: a,
    "data-checked": (D ?? O) || void 0,
    variant: x,
    ref: j,
    mod: I,
    attributes: y,
    ...T,
    ...k,
    children: /* @__PURE__ */ c.jsxs(ee, {
      ..._("inner"),
      mod: { "label-position": m },
      children: [/* @__PURE__ */ c.jsx(ee, {
        ..._("radio", {
          focusable: !0,
          variant: x
        }),
        ...N,
        ...L,
        component: "input",
        mod: {
          error: !!g,
          "with-error-styles": A
        },
        id: M,
        type: "radio",
        "aria-describedby": z
      }), /* @__PURE__ */ c.jsx(C, {
        ..._("icon"),
        "aria-hidden": !0
      })]
    })
  });
});
Tn.classes = mp;
Tn.varsResolver = gp;
Tn.displayName = "@mantine/core/Radio";
Tn.Group = kc;
Tn.Card = ca;
Tn.Indicator = la;
var vp = {
  root: "m_cf365364",
  indicator: "m_9e182ccd",
  label: "m_1738fcb2",
  input: "m_1714d588",
  control: "m_69686b9b",
  innerLabel: "m_78882f40"
};
const hw = { withItemsBorders: !0 }, yp = ze((e, { radius: t, color: n, transitionDuration: o, size: r, transitionTimingFunction: s }) => ({ root: {
  "--sc-radius": t === void 0 ? void 0 : Ct(t),
  "--sc-color": n ? it(n, e) : void 0,
  "--sc-shadow": n ? void 0 : "var(--mantine-shadow-xs)",
  "--sc-transition-duration": o === void 0 ? void 0 : `${o}ms`,
  "--sc-transition-timing-function": s,
  "--sc-padding": Fe(r, "sc-padding"),
  "--sc-font-size": gs(r)
} })), Zn = Mn((e) => {
  const t = Q("SegmentedControl", hw, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, data: l, value: u, defaultValue: d, onChange: m, size: p, name: g, disabled: h, readOnly: v, fullWidth: x, orientation: w, radius: k, color: C, transitionDuration: j, transitionTimingFunction: R, variant: P, autoContrast: I, withItemsBorders: y, mod: A, attributes: O, ref: $, ..._ } = t, F = Ie({
    name: "SegmentedControl",
    props: t,
    classes: vp,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: O,
    vars: i,
    varsResolver: yp
  }), B = Or(), V = l.map((K) => Ym(K) ? {
    label: `${K}`,
    value: K
  } : K), T = Bm(), [N, M] = f.useState(dl()), [z, D] = f.useState(null), [L, U] = f.useState({}), W = (K, ce) => {
    K === null || L[ce] === K || (L[ce] = K, U({ ...L }));
  }, [J, fe] = Qe({
    value: u,
    defaultValue: d,
    finalValue: Array.isArray(l) ? V.find((K) => !K.disabled)?.value ?? l[0]?.value ?? null : null,
    onChange: m
  }), oe = It(g), ne = V.map((K) => `${K.value}`), de = V.map((K) => /* @__PURE__ */ f.createElement(ee, {
    ...F("control"),
    mod: {
      active: J === K.value,
      orientation: w
    },
    key: `${K.value}`
  }, /* @__PURE__ */ f.createElement("input", {
    ...F("input"),
    disabled: h || K.disabled,
    type: "radio",
    name: oe,
    value: `${K.value}`,
    id: `${oe}-${K.value}`,
    checked: J === K.value,
    onChange: () => !v && fe(K.value),
    "data-focus-ring": B.focusRing,
    key: `${K.value}-input`
  }), /* @__PURE__ */ f.createElement(ee, {
    component: "label",
    ...F("label"),
    mod: {
      active: J === K.value && !(h || K.disabled),
      disabled: h || K.disabled,
      "read-only": v
    },
    htmlFor: `${oe}-${K.value}`,
    ref: (ce) => W(ce, `${K.value}`),
    __vars: { "--sc-label-color": C !== void 0 ? _o({
      color: C,
      theme: B,
      autoContrast: I
    }) : void 0 },
    key: `${K.value}-label`
  }, /* @__PURE__ */ c.jsx("span", {
    ...F("innerLabel"),
    children: K.label
  })))), X = We($, D);
  return ml(() => {
    M(dl());
  }, [l.length]), ml(() => {
    U((K) => {
      const ce = {};
      return ne.forEach((we) => {
        we in K && (ce[we] = K[we]);
      }), Object.keys(ce).length === Object.keys(K).length ? K : ce;
    });
  }, [ne]), l.length === 0 ? null : /* @__PURE__ */ c.jsxs(ee, {
    ...F("root"),
    variant: P,
    size: p,
    ref: X,
    mod: [{
      "full-width": x,
      orientation: w,
      initialized: T,
      "with-items-borders": y
    }, A],
    ..._,
    role: "radiogroup",
    "data-disabled": h,
    children: [typeof J < "u" && /* @__PURE__ */ c.jsx(qs, {
      target: L[`${J}`],
      parent: z,
      component: "span",
      transitionDuration: "var(--sc-transition-duration)",
      ...F("indicator")
    }, N), de]
  });
});
Zn.classes = vp;
Zn.varsResolver = yp;
Zn.displayName = "@mantine/core/SegmentedControl";
const mw = {
  size: "sm",
  withCheckIcon: !0,
  allowDeselect: !0,
  checkIconPosition: "left",
  openOnFocus: !0
}, Eo = Mn((e) => {
  const t = Q([
    "Input",
    "InputWrapper",
    "Select"
  ], mw, e), { classNames: n, styles: o, unstyled: r, vars: s, dropdownOpened: a, defaultDropdownOpened: i, onDropdownClose: l, onDropdownOpen: u, onFocus: d, onBlur: m, onClick: p, onChange: g, data: h, value: v, defaultValue: x, selectFirstOptionOnChange: w, selectFirstOptionOnDropdownOpen: k, onOptionSubmit: C, comboboxProps: j, readOnly: R, disabled: P, filter: I, limit: y, withScrollArea: A, maxDropdownHeight: O, floatingHeight: $, size: _, searchable: F, rightSection: B, checkIconPosition: V, withCheckIcon: T, withAlignedLabels: N, nothingFoundMessage: M, name: z, form: D, searchValue: L, defaultSearchValue: U, onSearchChange: W, allowDeselect: J, error: fe, rightSectionPointerEvents: oe, id: ne, clearable: de, clearSectionMode: X, clearButtonProps: K, hiddenInputProps: ce, renderOption: we, onClear: me, autoComplete: Ee, scrollAreaProps: re, __defaultRightSection: q, __clearSection: H, __clearable: G, chevronColor: ue, autoSelectOnBlur: Re, openOnFocus: De, attributes: ye, ...be } = t, Ce = f.useMemo(() => gf(h), [h]), Oe = f.useRef({}), he = f.useMemo(() => vf(Ce), [Ce]), yt = It(ne), [Te, bt, io] = Qe({
    value: v,
    defaultValue: x,
    finalValue: null,
    onChange: g
  }), Lt = Te != null ? `${Te}` in he ? he[`${Te}`] : Oe.current[`${Te}`] : void 0, mn = $m(Lt), [$t, co, lo] = Qe({
    value: L,
    defaultValue: U,
    finalValue: Lt ? Lt.label : "",
    onChange: W
  }), tt = hc({
    opened: a,
    defaultOpened: i,
    onDropdownOpen: () => {
      u?.(), k ? tt.selectFirstOption() : tt.updateSelectedOptionIndex("active", { scrollIntoView: !0 });
    },
    onDropdownClose: () => {
      l?.(), setTimeout(tt.resetSelectedOption, 0);
    }
  }), Wt = (Ke) => {
    co(Ke), tt.resetSelectedOption();
  }, { resolvedClassNames: Qr, resolvedStyles: es } = Lr({
    props: t,
    styles: o,
    classNames: n
  });
  f.useEffect(() => {
    w && tt.selectFirstOption();
  }, [w, $t]), f.useEffect(() => {
    v === null && Wt(""), v != null && Lt && (mn?.value !== Lt.value || mn?.label !== Lt.label) && Wt(Lt.label);
  }, [v, Lt]), f.useEffect(() => {
    !io && !lo && Wt(Te != null ? `${Te}` in he ? he[`${Te}`]?.label : Oe.current[`${Te}`]?.label || "" : "");
  }, [he, Te]), f.useEffect(() => {
    Te && `${Te}` in he && (Oe.current[`${Te}`] = he[`${Te}`]);
  }, [he, Te]);
  const Sa = /* @__PURE__ */ c.jsx(ke.ClearButton, {
    ...K,
    onClear: () => {
      bt(null, null), Wt(""), me?.();
    }
  }), ts = de && Te != null && !P && !R;
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [/* @__PURE__ */ c.jsxs(ke, {
    store: tt,
    __staticSelector: "Select",
    classNames: Qr,
    styles: es,
    unstyled: r,
    readOnly: R,
    size: _,
    attributes: ye,
    floatingHeight: $,
    keepMounted: Re,
    onOptionSubmit: (Ke) => {
      C?.(Ke);
      const nt = J && `${he[Ke].value}` == `${Te}` ? null : he[Ke], gn = nt ? nt.value : null;
      gn !== Te && bt(gn, nt), !io && Wt(gn != null && nt?.label || ""), tt.closeDropdown();
    },
    ...j,
    children: [/* @__PURE__ */ c.jsx(ke.Target, {
      targetType: F ? "input" : "button",
      autoComplete: Ee,
      withExpandedAttribute: !0,
      children: /* @__PURE__ */ c.jsx(jt, {
        id: yt,
        __defaultRightSection: /* @__PURE__ */ c.jsx(ke.Chevron, {
          size: _,
          error: fe,
          unstyled: r,
          color: ue
        }),
        __clearSection: Sa,
        __clearable: ts,
        __clearSectionMode: X,
        rightSection: B,
        rightSectionPointerEvents: oe || "none",
        ...be,
        size: _,
        __staticSelector: "Select",
        disabled: P,
        readOnly: R || !F,
        value: $t,
        onChange: (Ke) => {
          if (ab(Ke)) {
            if (!R) {
              const nt = Pb(he, Ke.currentTarget.value);
              nt && `${nt.value}` != `${Te}` && (bt(nt.value, nt), !io && Wt(nt.label));
            }
            return;
          }
          Wt(Ke.currentTarget.value), tt.openDropdown(), w && tt.selectFirstOption();
        },
        onFocus: (Ke) => {
          De && F && tt.openDropdown(), d?.(Ke);
        },
        onBlur: (Ke) => {
          Re && tt.clickSelectedOption(), tt.closeDropdown();
          const nt = Te != null && (`${Te}` in he ? he[`${Te}`] : Oe.current[`${Te}`]);
          Wt(nt && nt.label || ""), m?.(Ke);
        },
        onClick: (Ke) => {
          F ? tt.openDropdown() : tt.toggleDropdown(), p?.(Ke);
        },
        classNames: Qr,
        styles: es,
        unstyled: r,
        pointer: !F,
        error: fe,
        attributes: ye
      })
    }), /* @__PURE__ */ c.jsx(sb, {
      data: Ce,
      hidden: R || P,
      filter: I,
      search: $t,
      limit: y,
      hiddenWhenEmpty: !M,
      withScrollArea: A,
      maxDropdownHeight: O,
      filterOptions: !!F && Lt?.label !== $t,
      value: Te,
      checkIconPosition: V,
      withCheckIcon: T,
      withAlignedLabels: N,
      nothingFoundMessage: M,
      unstyled: r,
      labelId: be.label ? `${yt}-label` : void 0,
      "aria-label": be.label ? void 0 : be["aria-label"],
      renderOption: we,
      scrollAreaProps: re
    })]
  }), /* @__PURE__ */ c.jsx(ke.HiddenInput, {
    value: Te,
    name: z,
    form: D,
    disabled: P,
    ...ce
  })] });
});
Eo.classes = {
  ...jt.classes,
  ...ke.classes
};
Eo.displayName = "@mantine/core/Select";
const [gw, vw] = tn("Table component was not found in the tree");
var Hr = {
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
function yw(e, t) {
  if (!t) return;
  const n = {};
  return t.columnBorder && e.withColumnBorders && (n["data-with-column-border"] = !0), t.rowBorder && e.withRowBorders && (n["data-with-row-border"] = !0), t.striped && e.striped && (n["data-striped"] = e.striped), t.highlightOnHover && e.highlightOnHover && (n["data-hover"] = !0), t.captionSide && e.captionSide && (n["data-side"] = e.captionSide), t.stickyHeader && e.stickyHeader && (n["data-sticky"] = !0), n;
}
function oo(e, t) {
  const n = `Table${e.charAt(0).toUpperCase()}${e.slice(1)}`, o = ie((r) => {
    const s = Q(n, {}, r), { classNames: a, className: i, style: l, styles: u, ...d } = s, m = vw();
    return /* @__PURE__ */ c.jsx(ee, {
      component: e,
      ...yw(m, t),
      ...m.getStyles(e, {
        className: i,
        classNames: a,
        style: l,
        styles: u,
        props: s
      }),
      ...d
    });
  });
  return o.displayName = `@mantine/core/${n}`, o.classes = Hr, o;
}
const fi = oo("th", { columnBorder: !0 }), bp = oo("td", { columnBorder: !0 }), ps = oo("tr", {
  rowBorder: !0,
  striped: !0,
  highlightOnHover: !0
}), wp = oo("thead", { stickyHeader: !0 }), xp = oo("tbody"), Sp = oo("tfoot"), Cp = oo("caption", { captionSide: !0 }), bw = { type: "scrollarea" }, jp = ze((e, { minWidth: t, maxHeight: n, type: o }) => ({ scrollContainer: {
  "--table-min-width": Me(t),
  "--table-max-height": Me(n),
  "--table-overflow": o === "native" ? "auto" : void 0
} })), ua = ie((e) => {
  const t = Q("TableScrollContainer", bw, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, children: l, minWidth: u, maxHeight: d, type: m, scrollAreaProps: p, attributes: g, ...h } = t, v = Ie({
    name: "TableScrollContainer",
    classes: Hr,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: g,
    vars: i,
    varsResolver: jp,
    rootSelector: "scrollContainer"
  });
  return /* @__PURE__ */ c.jsx(ee, {
    component: m === "scrollarea" ? Dn : "div",
    ...m === "scrollarea" ? d ? {
      offsetScrollbars: "xy",
      ...p
    } : {
      offsetScrollbars: "x",
      ...p
    } : {},
    ...v("scrollContainer"),
    ...h,
    children: /* @__PURE__ */ c.jsx("div", {
      ...v("scrollContainerInner"),
      children: l
    })
  });
});
ua.classes = Hr;
ua.varsResolver = jp;
ua.displayName = "@mantine/core/TableScrollContainer";
function Ec({ data: e }) {
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    e.caption && /* @__PURE__ */ c.jsx(Cp, { children: e.caption }),
    e.head && /* @__PURE__ */ c.jsx(wp, { children: /* @__PURE__ */ c.jsx(ps, { children: e.head.map((t, n) => /* @__PURE__ */ c.jsx(fi, { children: t }, n)) }) }),
    e.body && /* @__PURE__ */ c.jsx(xp, { children: e.body.map((t, n) => /* @__PURE__ */ c.jsx(ps, { children: t.map((o, r) => /* @__PURE__ */ c.jsx(bp, { children: o }, r)) }, n)) }),
    e.foot && /* @__PURE__ */ c.jsx(Sp, { children: /* @__PURE__ */ c.jsx(ps, { children: e.foot.map((t, n) => /* @__PURE__ */ c.jsx(fi, { children: t }, n)) }) })
  ] });
}
Ec.displayName = "@mantine/core/TableDataRenderer";
const ww = {
  withRowBorders: !0,
  verticalSpacing: 7
}, kp = ze((e, { layout: t, captionSide: n, horizontalSpacing: o, verticalSpacing: r, borderColor: s, stripedColor: a, highlightOnHoverColor: i, striped: l, highlightOnHover: u, stickyHeaderOffset: d, stickyHeader: m }) => ({ table: {
  "--table-layout": t,
  "--table-caption-side": n,
  "--table-horizontal-spacing": mr(o),
  "--table-vertical-spacing": mr(r),
  "--table-border-color": s ? it(s, e) : void 0,
  "--table-striped-color": l && a ? it(a, e) : void 0,
  "--table-highlight-on-hover-color": u && i ? it(i, e) : void 0,
  "--table-sticky-header-offset": m ? Me(d) : void 0
} })), at = ie((e) => {
  const t = Q("Table", ww, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, horizontalSpacing: l, verticalSpacing: u, captionSide: d, stripedColor: m, highlightOnHoverColor: p, striped: g, highlightOnHover: h, withColumnBorders: v, withRowBorders: x, withTableBorder: w, borderColor: k, layout: C, data: j, children: R, stickyHeader: P, stickyHeaderOffset: I, mod: y, tabularNums: A, attributes: O, ...$ } = t, _ = Ie({
    name: "Table",
    props: t,
    className: o,
    style: r,
    classes: Hr,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: O,
    rootSelector: "table",
    vars: i,
    varsResolver: kp,
    stable: !0
  }), F = g === !0 ? "odd" : g || void 0, B = d || "bottom", V = f.useMemo(() => ({
    getStyles: _,
    stickyHeader: P,
    striped: F,
    highlightOnHover: h,
    withColumnBorders: v,
    withRowBorders: x,
    captionSide: B
  }), [
    _,
    P,
    F,
    h,
    v,
    x,
    B
  ]);
  return /* @__PURE__ */ c.jsx(gw, {
    value: V,
    children: /* @__PURE__ */ c.jsx(ee, {
      component: "table",
      mod: [{
        withTableBorder: w,
        tabularNums: A
      }, y],
      ..._("table"),
      ...$,
      children: R || !!j && /* @__PURE__ */ c.jsx(Ec, { data: j })
    })
  });
});
at.classes = Hr;
at.varsResolver = kp;
at.displayName = "@mantine/core/Table";
at.Td = bp;
at.Th = fi;
at.Tr = ps;
at.Thead = wp;
at.Tbody = xp;
at.Tfoot = Sp;
at.Caption = Cp;
at.ScrollContainer = ua;
at.DataRenderer = Ec;
const [xw, Rc] = tn("Tabs component was not found in the tree");
var Ur = {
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
const Nc = ie((e) => {
  const t = Q("TabsList", null, e), { children: n, className: o, grow: r, justify: s, classNames: a, styles: i, style: l, mod: u, ...d } = t, m = Rc();
  return /* @__PURE__ */ c.jsx(ee, {
    ...m.getStyles("list", {
      className: o,
      style: l,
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
Nc.classes = Ur;
Nc.displayName = "@mantine/core/TabsList";
const Pc = ie((e) => {
  const t = Q("TabsPanel", null, e), { children: n, className: o, value: r, classNames: s, styles: a, style: i, mod: l, keepMounted: u, ...d } = t, m = Di(), p = Rc();
  f.useEffect(() => (p.setMountedPanel(r, !0), () => {
    p.setMountedPanel(r, !1);
  }), [r]);
  const g = p.value === r, h = p.keepMounted || u, v = p.keepMountedMode !== "display-none", x = h && v && m !== "test" ? /* @__PURE__ */ c.jsx(f.Activity, {
    mode: g ? "visible" : "hidden",
    children: n
  }) : h || g ? n : null;
  return /* @__PURE__ */ c.jsx(ee, {
    ...p.getStyles("panel", {
      className: o,
      classNames: s,
      styles: a,
      style: [i, g ? void 0 : { display: "none" }],
      props: t
    }),
    mod: [{ orientation: p.orientation }, l],
    role: "tabpanel",
    id: p.getPanelId(r),
    "aria-labelledby": p.getTabId(r),
    ...d,
    children: x
  });
});
Pc.classes = Ur;
Pc.displayName = "@mantine/core/TabsPanel";
const Tc = ie((e) => {
  const t = Q("TabsTab", null, e), { className: n, children: o, rightSection: r, leftSection: s, value: a, onClick: i, onKeyDown: l, disabled: u, color: d, style: m, classNames: p, styles: g, vars: h, mod: v, tabIndex: x, ...w } = t, k = Or(), { dir: C } = Bo(), j = Rc(), R = a === j.value, P = (y) => {
    j.onChange(j.allowTabDeactivation && a === j.value ? null : a), i?.(y);
  }, I = {
    classNames: p,
    styles: g,
    props: t
  };
  return /* @__PURE__ */ c.jsxs(Kn, {
    ...j.getStyles("tab", {
      className: n,
      style: m,
      variant: j.variant,
      ...I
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
    }, v],
    role: "tab",
    id: j.getTabId(a),
    "aria-selected": R,
    tabIndex: x !== void 0 ? x : R || j.value === null ? 0 : -1,
    "aria-controls": j.mountedPanels.current.has(a) ? j.getPanelId(a) : void 0,
    onClick: P,
    __vars: { "--tabs-color": d ? it(d, k) : void 0 },
    onKeyDown: nd({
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
        ...j.getStyles("tabSection", I),
        "data-position": "left",
        children: s
      }),
      o && /* @__PURE__ */ c.jsx("span", {
        ...j.getStyles("tabLabel", I),
        children: o
      }),
      r && /* @__PURE__ */ c.jsx("span", {
        ...j.getStyles("tabSection", I),
        "data-position": "right",
        children: r
      })
    ]
  });
});
Tc.classes = Ur;
Tc.displayName = "@mantine/core/TabsTab";
const su = "Tabs.Tab or Tabs.Panel component was rendered with invalid value or without value", Sw = {
  keepMounted: !0,
  keepMountedMode: "activity",
  orientation: "horizontal",
  loop: !0,
  activateTabWithKeyboard: !0,
  variant: "default",
  placement: "left"
}, Ep = ze((e, { radius: t, color: n, autoContrast: o }) => ({ root: {
  "--tabs-radius": Ct(t),
  "--tabs-color": it(n, e),
  "--tabs-text-color": zr(o, e) ? _o({
    color: n,
    theme: e,
    autoContrast: o
  }) : void 0
} })), mt = ie((e) => {
  const t = Q("Tabs", Sw, e), { defaultValue: n, value: o, onChange: r, orientation: s, children: a, loop: i, id: l, activateTabWithKeyboard: u, allowTabDeactivation: d, variant: m, color: p, radius: g, inverted: h, placement: v, keepMounted: x, keepMountedMode: w, classNames: k, styles: C, unstyled: j, className: R, style: P, vars: I, autoContrast: y, mod: A, attributes: O, ...$ } = t, _ = It(l), F = f.useRef(/* @__PURE__ */ new Set()), B = Mm(), V = f.useCallback((z, D) => {
    const L = F.current;
    D && !L.has(z) ? (L.add(z), B()) : !D && L.has(z) && (L.delete(z), B());
  }, []), [T, N] = Qe({
    value: o,
    defaultValue: n,
    finalValue: null,
    onChange: r
  }), M = Ie({
    name: "Tabs",
    props: t,
    classes: Ur,
    className: R,
    style: P,
    classNames: k,
    styles: C,
    unstyled: j,
    attributes: O,
    vars: I,
    varsResolver: Ep
  });
  return /* @__PURE__ */ c.jsx(xw, {
    value: {
      placement: v,
      value: T,
      orientation: s,
      id: _,
      loop: i,
      activateTabWithKeyboard: u,
      getTabId: vs(`${_}-tab`, su),
      getPanelId: vs(`${_}-panel`, su),
      onChange: N,
      allowTabDeactivation: d,
      variant: m,
      color: p,
      radius: g,
      inverted: h,
      keepMounted: x,
      keepMountedMode: w,
      unstyled: j,
      getStyles: M,
      mountedPanels: F,
      setMountedPanel: V
    },
    children: /* @__PURE__ */ c.jsx(ee, {
      id: _,
      variant: m,
      mod: [{
        orientation: s,
        inverted: s === "horizontal" && h,
        placement: s === "vertical" && v
      }, A],
      ...M("root"),
      ...$,
      children: a
    })
  });
});
mt.classes = Ur;
mt.varsResolver = Ep;
mt.displayName = "@mantine/core/Tabs";
mt.Tab = Tc;
mt.Panel = Pc;
mt.List = Nc;
const et = ie((e) => {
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
et.classes = jt.classes;
et.displayName = "@mantine/core/TextInput";
function xr(e, t) {
  for (const n of t) {
    if (n.value === e) return n;
    if (Array.isArray(n.children)) {
      const o = xr(e, n.children);
      if (o) return o;
    }
  }
  return null;
}
function Cs(e, t, n = []) {
  const o = xr(e, t);
  return o ? !Array.isArray(o.children) || o.children.length === 0 ? [o.value] : (o.children.forEach((r) => {
    Array.isArray(r.children) && r.children.length > 0 ? Cs(r.value, t, n) : n.push(r.value);
  }), n) : n;
}
function Rp(e) {
  return e.reduce((t, n) => (Array.isArray(n.children) && n.children.length > 0 ? t.push(...Rp(n.children)) : t.push(n.value), t), []);
}
function da(e, t, n = []) {
  const o = [];
  for (const r of e) if (Array.isArray(r.children) && r.children.length > 0) {
    const s = da(r.children, t, n);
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
function Cw(e, t, n) {
  return n.length === 0 ? !1 : n.includes(e) ? !0 : da(t, n).result.some((o) => o.value === e && o.checked);
}
const jw = dd(Cw);
function kw(e, t, n) {
  return n.length === 0 ? !1 : da(t, n).result.some((o) => o.value === e && o.indeterminate);
}
const Ew = dd(kw);
function Np(e, t, n, o = {}) {
  return t.forEach((r) => {
    o[r.value] = r.value in e ? e[r.value] : r.value === n, Array.isArray(r.children) && Np(e, r.children, n, o);
  }), o;
}
function Rw(e, t, n) {
  if (n) return e;
  const o = [];
  return e.forEach((r) => o.push(...Cs(r, t))), Array.from(new Set(o));
}
function Pp(e) {
  const t = [];
  for (const n of e)
    t.push(n.value), Array.isArray(n.children) && n.children.length > 0 && t.push(...Pp(n.children));
  return t;
}
function Tp({ initialSelectedState: e = [], expandedState: t, initialCheckedState: n = [], checkedState: o, initialExpandedState: r = {}, selectedState: s, multiple: a = !1, onNodeCollapse: i, onNodeExpand: l, onCheckedStateChange: u, onSelectedStateChange: d, onExpandedStateChange: m, onLoadChildren: p, checkStrictly: g = !1 } = {}) {
  const [h, v] = f.useState([]), [x, w] = Qe({
    value: t,
    defaultValue: r,
    finalValue: {},
    onChange: m
  }), [k, C] = Qe({
    value: s,
    defaultValue: e,
    finalValue: [],
    onChange: d
  }), [j, R] = Qe({
    value: o,
    defaultValue: n,
    finalValue: [],
    onChange: u
  }), [P, I] = f.useState(null), y = f.useRef(/* @__PURE__ */ new Set()), A = f.useRef(/* @__PURE__ */ new Set()), [O, $] = f.useState([]), [_, F] = f.useState({}), B = f.useCallback((q) => {
    w(Np(x, q, k)), R(Rw(j, q, g)), v(q);
  }, [
    k,
    j,
    x,
    g
  ]), V = f.useCallback(async (q) => {
    if (p && !(y.current.has(q) || A.current.has(q))) {
      y.current.add(q), $(Array.from(y.current)), F((H) => {
        if (!(q in H)) return H;
        const G = { ...H };
        return delete G[q], G;
      });
      try {
        await p(q), A.current.add(q);
      } catch (H) {
        const G = H instanceof Error ? H : new Error(String(H));
        F((ue) => ({
          ...ue,
          [q]: G
        }));
      } finally {
        y.current.delete(q), $(Array.from(y.current));
      }
    }
  }, [p]), T = f.useCallback((q) => {
    if (!p) return;
    const H = xr(q, h);
    H && H.hasChildren && !Array.isArray(H.children) && V(q);
  }, [
    p,
    h,
    V
  ]), N = f.useCallback((q) => {
    const H = {
      ...x,
      [q]: !x[q]
    };
    H[q] ? l?.(q) : i?.(q), H[q] && T(q), w(H);
  }, [
    i,
    l,
    x,
    T
  ]), M = f.useCallback((q) => {
    x[q] !== !1 && i?.(q), w({
      ...x,
      [q]: !1
    });
  }, [i, x]), z = f.useCallback((q) => {
    x[q] !== !0 && l?.(q), T(q), w({
      ...x,
      [q]: !0
    });
  }, [
    l,
    x,
    T
  ]), D = f.useCallback(() => {
    const q = { ...x };
    Object.keys(q).forEach((H) => {
      q[H] = !0, T(H);
    }), w(q);
  }, [x, T]), L = f.useCallback(() => {
    const q = { ...x };
    Object.keys(q).forEach((H) => {
      q[H] = !1;
    }), w(q);
  }, [x]), U = f.useCallback((q) => {
    if (!a)
      return k.includes(q) ? (I(null), []) : (I(q), [q]);
    if (k.includes(q))
      return I(null), k.filter((H) => H !== q);
    I(q), C([...k, q]);
  }, [k]), W = f.useCallback((q) => {
    I(q), C(a ? k.includes(q) ? k : [...k, q] : [q]);
  }, [k]), J = f.useCallback((q) => {
    P === q && I(null), C(k.filter((H) => H !== q));
  }, [k]), fe = f.useCallback(() => {
    C([]), I(null);
  }, []), oe = f.useCallback((q) => {
    if (g)
      j.includes(q) || R([...j, q]);
    else {
      const H = Cs(q, h);
      R(Array.from(/* @__PURE__ */ new Set([...j, ...H])));
    }
  }, [
    h,
    j,
    g
  ]), ne = f.useCallback((q) => {
    if (g) R(j.filter((H) => H !== q));
    else {
      const H = Cs(q, h);
      R(j.filter((G) => !H.includes(G)));
    }
  }, [
    h,
    j,
    g
  ]), de = f.useCallback(() => {
    R(g ? Pp(h) : Rp(h));
  }, [h, g]), X = f.useCallback(() => {
    R([]);
  }, []), K = f.useCallback(() => g ? j.map((q) => {
    const H = xr(q, h);
    return {
      checked: !0,
      indeterminate: !1,
      value: q,
      hasChildren: H ? Array.isArray(H.children) && H.children.length > 0 || !!H.hasChildren : !1
    };
  }) : da(h, j).result, [
    g,
    j,
    h
  ]), ce = f.useCallback((q) => g ? j.includes(q) : jw(q, h, j), [
    g,
    j,
    h
  ]), we = f.useCallback((q) => g ? !1 : Ew(q, h, j), [
    g,
    j,
    h
  ]), me = f.useCallback((q) => O.includes(q), [O]), Ee = f.useCallback((q) => _[q] || null, [_]), re = f.useCallback((q) => {
    A.current.delete(q), F((H) => {
      if (!(q in H)) return H;
      const G = { ...H };
      return delete G[q], G;
    });
  }, []);
  return f.useMemo(() => ({
    checkStrictly: g,
    multiple: a,
    expandedState: x,
    selectedState: k,
    checkedState: j,
    anchorNode: P,
    initialize: B,
    toggleExpanded: N,
    collapse: M,
    expand: z,
    expandAllNodes: D,
    collapseAllNodes: L,
    setExpandedState: w,
    checkNode: oe,
    uncheckNode: ne,
    checkAllNodes: de,
    uncheckAllNodes: X,
    setCheckedState: R,
    toggleSelected: U,
    select: W,
    deselect: J,
    clearSelected: fe,
    setSelectedState: C,
    getCheckedNodes: K,
    isNodeChecked: ce,
    isNodeIndeterminate: we,
    isNodeLoading: me,
    getNodeLoadError: Ee,
    loadNode: V,
    invalidateNode: re
  }), [
    g,
    a,
    x,
    k,
    j,
    P,
    B,
    N,
    M,
    z,
    D,
    L,
    w,
    oe,
    ne,
    de,
    X,
    R,
    U,
    W,
    J,
    fe,
    C,
    K,
    ce,
    we,
    me,
    Ee,
    V,
    re
  ]);
}
function Nw(e, t, n) {
  const o = xr(t, e);
  if (!o || !o.children) return !1;
  function r(s) {
    for (const a of s)
      if (a.value === n || a.children && r(a.children)) return !0;
    return !1;
  }
  return r(o.children);
}
function Pw(e, t, n, o) {
  const r = t.getBoundingClientRect(), s = e.clientY - r.top, a = r.height;
  return n ? o ? s < a * 0.5 ? "before" : "inside" : s < a * 0.25 ? "before" : s > a * 0.75 ? "after" : "inside" : s < a * 0.5 ? "before" : "after";
}
const Tw = {
  elementProps: {},
  dragHandleProps: void 0
};
function Aw({ nodeValue: e, hasChildren: t, isExpanded: n, data: o, onDragDrop: r, dragStateRef: s, allowDrop: a, withDragHandle: i }) {
  const [l, u] = f.useState(!1);
  return f.useEffect(() => {
    if (!i || !l) return;
    const v = () => u(!1);
    return window.addEventListener("mouseup", v), () => window.removeEventListener("mouseup", v);
  }, [i, l]), r ? {
    elementProps: {
      draggable: i ? l : !0,
      onDragStart: (v) => {
        if (i && !l) return;
        v.stopPropagation(), v.dataTransfer.effectAllowed = "move", v.dataTransfer.setData("text/plain", e), s.current.draggedValue = e;
        const x = v.currentTarget, w = x.closest("[role=treeitem]");
        w && w.setAttribute("data-dragging", "true"), requestAnimationFrame(() => {
          x.setAttribute("data-dragging", "true");
        });
      },
      onDragOver: (v) => {
        const x = s.current.draggedValue;
        if (!x || x === e || Nw(o, x, e)) return;
        const w = v.currentTarget, k = Pw(v, w, t, n);
        if (a && !a({
          draggedNode: x,
          targetNode: e,
          position: k
        })) {
          const j = s.current.currentDropTarget;
          j && j !== w && j.removeAttribute("data-drag-over"), w.removeAttribute("data-drag-over"), s.current.currentDropTarget = null;
          return;
        }
        v.preventDefault(), v.stopPropagation(), v.dataTransfer.dropEffect = "move";
        const C = s.current.currentDropTarget;
        C && C !== w && C.removeAttribute("data-drag-over"), w.setAttribute("data-drag-over", k), s.current.currentDropTarget = w;
      },
      onDragLeave: (v) => {
        const x = v.currentTarget, w = v.relatedTarget;
        w && x.contains(w) || (x.removeAttribute("data-drag-over"), s.current.currentDropTarget === x && (s.current.currentDropTarget = null));
      },
      onDrop: (v) => {
        v.preventDefault(), v.stopPropagation();
        const x = v.currentTarget, w = x.getAttribute("data-drag-over");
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
      onDragEnd: (v) => {
        const x = v.currentTarget;
        x.removeAttribute("data-dragging");
        const w = x.closest("[role=treeitem]");
        w && w.removeAttribute("data-dragging");
        const k = s.current.currentDropTarget;
        k && k.removeAttribute("data-drag-over"), s.current.draggedValue = null, s.current.currentDropTarget = null, i && u(!1);
      }
    },
    dragHandleProps: i ? { onMouseDown: () => u(!0) } : void 0
  } : Tw;
}
function au(e, t, n) {
  if (!e || !t) return [];
  const o = n.indexOf(e), r = n.indexOf(t), s = Math.min(o, r), a = Math.max(o, r);
  return n.slice(s, a + 1);
}
function Mw(e, t) {
  for (let n = e; n && n !== t; ) {
    if (n.style.display === "none") return !1;
    n = n.parentElement;
  }
  return !0;
}
function Ac({ node: e, getStyles: t, rootIndex: n, controller: o, expandOnClick: r, selectOnClick: s, isSubtree: a, level: i = 1, renderNode: l, flatValues: u, allowRangeSelection: d, expandOnSpace: m, checkOnSpace: p, keepMounted: g, onDragDrop: h, allowDrop: v, withDragHandle: x, dragStateRef: w, data: k }) {
  const C = f.useRef(null), j = Array.isArray(e.children) && e.children.length > 0, R = !!e.hasChildren && !j, P = j || R, I = o.isNodeLoading(e.value), y = o.getNodeLoadError(e.value), A = o.expandedState[e.value] || !1, O = (e.children || []).map((M) => /* @__PURE__ */ c.jsx(Ac, {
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
    allowRangeSelection: d,
    expandOnSpace: m,
    checkOnSpace: p,
    keepMounted: g,
    onDragDrop: h,
    allowDrop: v,
    withDragHandle: x,
    dragStateRef: w,
    data: k
  }, M.value)), { elementProps: $, dragHandleProps: _ } = Aw({
    nodeValue: e.value,
    hasChildren: P,
    isExpanded: A,
    data: k,
    onDragDrop: h,
    dragStateRef: w,
    allowDrop: v,
    withDragHandle: x
  }), F = (M) => {
    if (M.nativeEvent.code === "ArrowRight")
      if (M.stopPropagation(), M.preventDefault(), A) {
        const z = M.currentTarget.querySelector("[role=treeitem]");
        z?.setAttribute("data-focus-ring", "true"), z?.focus();
      } else o.expand(e.value);
    if (M.nativeEvent.code === "ArrowLeft") {
      if (M.stopPropagation(), M.preventDefault(), A && P) o.collapse(e.value);
      else if (a) {
        const z = gr(M.currentTarget, "[role=treeitem]");
        z?.setAttribute("data-focus-ring", "true"), z?.focus();
      }
    }
    if (M.nativeEvent.code === "ArrowDown" || M.nativeEvent.code === "ArrowUp") {
      const z = gr(M.currentTarget, "[data-tree-root]");
      if (!z) return;
      M.stopPropagation(), M.preventDefault();
      const D = Array.from(z.querySelectorAll("[role=treeitem]")).filter((J) => Mw(J, z)), L = D.indexOf(M.currentTarget);
      if (L === -1) return;
      const U = M.nativeEvent.code === "ArrowDown" ? L + 1 : L - 1, W = D[U];
      if (W?.setAttribute("data-focus-ring", "true"), W?.focus(), M.shiftKey) {
        const J = D[U];
        J && o.setSelectedState(au(o.anchorNode, J.dataset.value, u));
      }
    }
    M.nativeEvent.code === "Space" && (m && (M.stopPropagation(), M.preventDefault(), o.toggleExpanded(e.value)), p && (M.stopPropagation(), M.preventDefault(), o.isNodeChecked(e.value) ? o.uncheckNode(e.value) : o.checkNode(e.value)));
  }, B = (M) => {
    M.stopPropagation(), d && M.shiftKey && o.anchorNode ? (o.setSelectedState(au(o.anchorNode, e.value, u)), C.current?.focus()) : (r && o.toggleExpanded(e.value), s && o.select(e.value), C.current?.focus());
  }, V = o.selectedState.includes(e.value), T = {
    ...t("label"),
    onClick: B,
    "data-selected": V || void 0,
    "data-value": e.value,
    ...$
  }, N = A && I && O.length === 0;
  return /* @__PURE__ */ c.jsxs("li", {
    ...t("node", { style: { "--label-offset": `calc(var(--level-offset) * ${i - 1})` } }),
    role: "treeitem",
    "aria-selected": V,
    "data-value": e.value,
    "data-selected": V || void 0,
    "data-level": i,
    tabIndex: n === 0 ? 0 : -1,
    onKeyDown: F,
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
        expanded: A,
        hasChildren: P,
        isLoading: I,
        loadError: y,
        elementProps: T,
        dragHandleProps: _
      }) : /* @__PURE__ */ c.jsx("div", {
        ...T,
        children: e.label
      }),
      N && /* @__PURE__ */ c.jsx(ee, {
        component: "ul",
        role: "group",
        ...t("subtree"),
        "data-level": i,
        children: /* @__PURE__ */ c.jsx("li", {
          ...t("node", { style: { "--label-offset": `calc(var(--level-offset) * ${i})` } }),
          children: /* @__PURE__ */ c.jsx("div", {
            ...t("label"),
            children: /* @__PURE__ */ c.jsx(om, {
              size: 16,
              style: { marginInlineStart: 4 }
            })
          })
        })
      }),
      g && O.length > 0 ? /* @__PURE__ */ c.jsx(f.Activity, {
        mode: A ? "visible" : "hidden",
        children: /* @__PURE__ */ c.jsx(ee, {
          component: "ul",
          role: "group",
          ...t("subtree"),
          "data-level": i,
          children: O
        })
      }) : A && O.length > 0 && /* @__PURE__ */ c.jsx(ee, {
        component: "ul",
        role: "group",
        ...t("subtree"),
        "data-level": i,
        children: O
      })
    ]
  });
}
Ac.displayName = "@mantine/core/TreeNode";
var Ap = {
  root: "m_f698e191",
  subtree: "m_75f3ecf",
  node: "m_f6970eb1",
  label: "m_dc283425",
  flatLine: "m_c03b303c",
  flatLineClosing: "m_bf7448d9"
};
function Mp(e) {
  return e.reduce((t, n) => (t.push(n.value), n.children && t.push(...Mp(n.children)), t), []);
}
const Iw = {
  expandOnClick: !0,
  allowRangeSelection: !0,
  expandOnSpace: !0
}, Ip = ze((e, { levelOffset: t }) => ({ root: { "--level-offset": mr(t) } })), fa = ie((e) => {
  const t = Q("Tree", Iw, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, data: l, expandOnClick: u, tree: d, renderNode: m, selectOnClick: p, clearSelectionOnOutsideClick: g, allowRangeSelection: h, expandOnSpace: v, levelOffset: x, checkOnSpace: w, keepMounted: k, onDragDrop: C, allowDrop: j, withDragHandle: R, withLines: P, attributes: I, ref: y, ...A } = t, O = Tp(), $ = d || O, _ = f.useRef({
    draggedValue: null,
    currentDropTarget: null
  }), F = Ie({
    name: "Tree",
    classes: Ap,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: I,
    vars: i,
    varsResolver: Ip
  }), B = od(() => g && $.clearSelected()), V = We(y, B), T = f.useMemo(() => Mp(l), [l]);
  f.useEffect(() => {
    $.initialize(l);
  }, [l]);
  const N = l.map((M, z) => /* @__PURE__ */ c.jsx(Ac, {
    node: M,
    getStyles: F,
    rootIndex: z,
    expandOnClick: u,
    selectOnClick: p,
    controller: $,
    renderNode: m,
    flatValues: T,
    allowRangeSelection: h,
    expandOnSpace: v,
    checkOnSpace: w,
    keepMounted: k,
    onDragDrop: C,
    allowDrop: j,
    withDragHandle: R,
    dragStateRef: _,
    data: l
  }, M.value));
  return /* @__PURE__ */ c.jsx(ee, {
    component: "ul",
    ref: V,
    ...F("root"),
    ...A,
    role: "tree",
    "aria-multiselectable": $.multiple,
    "data-tree-root": !0,
    "data-with-lines": P || void 0,
    children: N
  });
});
fa.displayName = "@mantine/core/Tree";
fa.classes = Ap;
fa.varsResolver = Ip;
function pa() {
  window.location.pathname !== "/login.html" && window.location.replace("/login.html");
}
function $e(e) {
  return e.layers ?? [];
}
function Le(e) {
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
    throw pa(), new Be("unauthorized", "this server needs an access token", null);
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
async function Dp(e = "", t = 200) {
  const n = new URLSearchParams({ limit: String(t) });
  e && n.set("query", e);
  const o = await Se(
    `/api/projects?${n.toString()}`
  );
  return { projects: o.projects, unreadable: o.unreadable ?? [] };
}
async function Dw(e = 8) {
  return (await Se(
    `/api/projects/recent?limit=${e}`
  )).projects;
}
async function Ow(e) {
  return Se(`/api/projects/${encodeURIComponent(e)}`);
}
function Op(e) {
  return `/api/projects/${encodeURIComponent(e)}/thumbnail.png`;
}
async function Lw(e, t, n, o, r) {
  return Se("/api/projects", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ id: e, width: t, height: n, background: o, name: r })
  });
}
async function $w(e, t) {
  return Se(
    `/api/projects/${encodeURIComponent(e)}/rename`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ name: t })
    }
  );
}
async function zw(e, t) {
  return Se(
    `/api/projects/${encodeURIComponent(e)}/duplicate`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ id: t })
    }
  );
}
async function _w(e) {
  return Se(`/api/projects/${encodeURIComponent(e)}`, {
    method: "DELETE"
  });
}
async function Ko(e) {
  return Se(`/api/projects/${encodeURIComponent(e)}/document`);
}
async function Fw(e, t) {
  return (await Se(
    `/api/projects/${encodeURIComponent(e)}/recover-lock`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ expectedPid: t })
    }
  )).unlocked;
}
async function ha(e, t, n) {
  const o = await fetch(e, { ...t, method: t?.method ?? "GET" });
  if (o.status === 404 || o.status === 405) return n;
  if (o.status === 401)
    throw pa(), new Be("unauthorized", "this server needs an access token", null);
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
async function Bw() {
  return ha("/api/open-tabs", void 0, { projects: [], active: null });
}
async function Vw(e) {
  await ha("/api/open-tabs", {
    method: "PUT",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(e)
  }, null);
}
async function Lp(e) {
  return (await ha(
    `/api/projects/${encodeURIComponent(e)}/close`,
    { method: "POST", headers: { "content-type": "application/json" }, body: "{}" },
    { closed: !1 }
  )).closed;
}
async function Hw(e, t = 100) {
  const n = new URLSearchParams({ tail: String(t) });
  return Se(`/api/projects/${encodeURIComponent(e)}/history?${n.toString()}`);
}
async function ro(e, t, n, o = !1) {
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
async function Uw(e, t, n, o) {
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
const $p = ["bar", "column", "line", "area", "pie", "donut", "scatter"], Ww = ["chart", "table", "qr"], qw = {
  chart: "assemblash.chart",
  table: "assemblash.table",
  qr: "assemblash.qr"
};
async function Kw(e, t, n) {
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
async function iu(e, t, n, o) {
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
function Xw(e) {
  if (e.type !== "svg") return null;
  const t = e;
  for (const n of Ww) {
    const o = t[qw[n]];
    if (o && typeof o == "object" && !Array.isArray(o)) {
      const r = o.spec;
      if (r && typeof r == "object" && !Array.isArray(r))
        return { kind: n, spec: r };
    }
  }
  return null;
}
async function Yw(e) {
  return Se(`/api/projects/${encodeURIComponent(e)}/undo`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ actor: { kind: "human", name: "reference UI" } })
  });
}
async function Gw(e) {
  return Se(`/api/projects/${encodeURIComponent(e)}/redo`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ actor: { kind: "human", name: "reference UI" } })
  });
}
async function Jw(e, t, n, o = {}) {
  const r = { name: t, scale: n };
  for (const s of ["format", "quality", "pages", "print"])
    o[s] !== void 0 && (r[s] = o[s]);
  return Se(`/api/projects/${encodeURIComponent(e)}/export`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(r)
  });
}
async function Zw() {
  const e = await ha("/api/page-sets", void 0, { pageSets: [] });
  return Array.isArray(e.pageSets) ? e.pageSets.filter((t) => typeof t == "string") : [];
}
async function Qw(e) {
  return Se(`/api/page-sets/${encodeURIComponent(e)}`);
}
async function ex() {
  await Se("/api/shutdown", { method: "POST" });
}
async function tx() {
  return Se("/api/version");
}
async function nx() {
  return Se("/api/agent-access");
}
async function ox() {
  return Se("/api/agent-sessions");
}
async function rx() {
  return Se("/api/update-status");
}
async function sx(e) {
  return Se("/api/update-consent", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ updateCheck: e })
  });
}
async function Mc(e, t) {
  const n = await fetch(
    `/api/projects/${encodeURIComponent(e)}/assets?filename=${encodeURIComponent(t.name)}`,
    {
      method: "POST",
      headers: { "content-type": t.type || "application/octet-stream" },
      body: t
    }
  );
  if (n.status === 401)
    throw pa(), new Be("unauthorized", "this server needs an access token", null);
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
const ax = ["fill", "contain", "cover"], cu = 8;
function zp(e) {
  if (e.type !== "shape") return null;
  const t = e.shape;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t.kind;
    if (typeof n == "string") return n;
  }
  return null;
}
function ix(e) {
  if (e.type !== "shape") return 0;
  const t = e.shape;
  if (t && typeof t == "object") {
    const n = t.cornerRadius;
    if (typeof n == "number") return n;
  }
  return 0;
}
const cx = [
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
], lu = [
  "brightness",
  "contrast",
  "saturation",
  "blur",
  "grain",
  "dropShadow",
  "hueRotate",
  "invert"
];
function lx(e) {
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
function ux(e) {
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
async function dx(e) {
  return (await Se(
    `/api/projects/${encodeURIComponent(e)}/presets`
  )).presets;
}
function fx(e) {
  const t = {
    opacity: e.opacity ?? 1,
    blendMode: e.blendMode ?? "normal",
    effects: e.effects ?? []
  };
  return e.type === "text" && (t.fontFamily = e.fontFamily, t.fontSize = e.fontSize, t.color = e.color ?? "#000000", t.align = e.align ?? "left", t.lineHeight = e.lineHeight ?? 1.2, t.paragraphSpacing = e.paragraphSpacing ?? 0), e.type === "shape" && (e.fill && (t.fill = e.fill), e.stroke && (t.stroke = e.stroke)), t;
}
async function px(e, t) {
  return (await Se(
    `/api/projects/${encodeURIComponent(e)}/variants/csv`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ csv: t })
    }
  )).variants;
}
async function hx(e) {
  return Se(`/api/projects/${encodeURIComponent(e)}/slots`);
}
async function mx(e, t, n = 1, o) {
  return Se(
    `/api/projects/${encodeURIComponent(e)}/variants`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ variants: t, scale: n, preview: o })
    }
  );
}
function pi(e, t, n = "png") {
  return `/api/projects/${encodeURIComponent(e)}/exports/${encodeURIComponent(t)}.${n}`;
}
async function gx() {
  return (await Se("/api/fonts")).families;
}
function hi(e, t = "Aa Bb 0123") {
  return `/api/fonts/specimen.png?${new URLSearchParams({
    family: e.family,
    weight: String(e.weight),
    style: e.style,
    hash: e.hash,
    sample: t
  }).toString()}`;
}
async function vx() {
  return (await Se(
    "/catalogue-specimens/manifest.json"
  )).families;
}
async function yx() {
  const e = await Se("/api/fonts");
  return { families: e.families ?? [], faces: e.faces ?? [] };
}
async function bx(e) {
  return Se(
    `/api/fonts?filename=${encodeURIComponent(e.name)}`,
    {
      method: "POST",
      headers: { "content-type": e.type || "application/octet-stream" },
      body: e
    }
  );
}
async function wx(e) {
  return Se(
    `/api/fonts/${encodeURIComponent(e)}`,
    { method: "DELETE" }
  );
}
async function xx() {
  return Se("/api/fonts/catalogue");
}
async function uu(e) {
  return Se("/api/fonts/install", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ pack: e })
  });
}
function Sx(e, t) {
  return `/api/projects/${encodeURIComponent(e)}/preview.svg?v=${t}`;
}
async function Qn(e, t) {
  return URL.createObjectURL(await Xo(e, t));
}
function _p(e) {
  return typeof e == "object" && e !== null && e.name === "AbortError";
}
async function Xo(e, t) {
  const n = await fetch(e, t ? { signal: t, cache: "no-store" } : { cache: "no-store" });
  if (n.status === 401)
    throw pa(), new Be("unauthorized", "this server needs an access token", null);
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
function Sr(e, t, n = 1, o) {
  const r = new URLSearchParams({ scale: String(n), v: String(t) });
  return o?.only?.length && r.set("only", o.only.join(",")), o?.exclude?.length && r.set("exclude", o.exclude.join(",")), o?.region && (r.set("x", String(o.region.x)), r.set("y", String(o.region.y)), r.set("w", String(o.region.w)), r.set("h", String(o.region.h))), o?.encode && r.set("encode", o.encode), `/api/projects/${encodeURIComponent(e)}/preview.png?${r.toString()}`;
}
async function Fp(e, t, n) {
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
function Cr(e) {
  return !e.protected && !e.readOnly && !e.locked;
}
function js(e) {
  return e.protected ? "protected — no tool can change this layer" : e.readOnly ? "read-only — inspectable but never mutable" : e.locked ? "locked — unlock it to make changes" : null;
}
function du(e) {
  return !e.includes("'") && !/[\r\n]/.test(e) ? `'${e}'` : JSON.stringify(e);
}
function Cx(e) {
  const t = ["mcp", "--workspace", e.workspace], n = JSON.stringify(
    { mcpServers: { assemblash: { command: e.executable, args: t } } },
    null,
    2
  ), o = [
    "[mcp_servers.assemblash]",
    `command = ${du(e.executable)}`,
    `args = [${t.map(du).join(", ")}]`
  ].join(`
`);
  return [
    { id: "json", title: b("agents.jsonTitle"), hint: b("agents.jsonHint"), text: n },
    { id: "codex", title: b("agents.codexTitle"), hint: b("agents.codexHint"), text: o },
    { id: "url", title: b("agents.urlTitle"), hint: b("agents.urlHint"), text: e.mcpUrl }
  ];
}
async function jx(e) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(e);
    return;
  }
  const t = document.createElement("textarea");
  t.value = e, t.setAttribute("readonly", ""), t.style.position = "fixed", t.style.opacity = "0", document.body.append(t), t.select();
  const n = document.execCommand("copy");
  if (t.remove(), !n) throw new Error(b("agents.copyRefused"));
}
const fu = "assemblash-agent-hint-v1";
function kx({
  host: e,
  controller: t
}) {
  _e();
  const [n, o] = f.useState(null), [r, s] = f.useState(!1), a = f.useRef(e);
  a.current = e, f.useEffect(() => (t.current = (l) => {
    o(l), s(!0);
  }, () => {
    t.current = null;
  }), [t]);
  const i = n === null ? [] : Cx(n);
  return /* @__PURE__ */ c.jsxs(
    ct,
    {
      id: "agents-dialog",
      "data-state": r ? "open" : "closed",
      opened: r,
      onClose: () => s(!1),
      title: b("agents.dialogTitle"),
      centered: !0,
      size: "min(720px, calc(100vw - 2rem))",
      padding: "lg",
      trapFocus: !0,
      closeOnEscape: !0,
      returnFocus: !0,
      children: [
        /* @__PURE__ */ c.jsx(Vn, { align: "center", justify: "between", gap: "3", mb: "md", children: /* @__PURE__ */ c.jsxs("div", { children: [
          /* @__PURE__ */ c.jsx(te, { component: "p", size: "xs", fw: 600, mb: 4, style: { letterSpacing: "0.08em" }, children: b("agents.protocol") }),
          /* @__PURE__ */ c.jsx(fl, { order: 2, size: "h2", m: 0, children: b("agents.dialogTitle") })
        ] }) }),
        /* @__PURE__ */ c.jsx(te, { component: "p", size: "sm", c: "dimmed", mb: "sm", children: b("agents.introLocal") }),
        /* @__PURE__ */ c.jsx(te, { component: "p", size: "sm", c: "dimmed", mb: "md", children: b("agents.introConfig") }),
        /* @__PURE__ */ c.jsxs("p", { id: "agents-token", hidden: n?.tokenRequired !== !0, children: [
          b("agents.tokenBeforeCommand"),
          " ",
          /* @__PURE__ */ c.jsx("code", { children: "assemblash token show" }),
          " ",
          b("agents.tokenBetweenCommands"),
          " ",
          /* @__PURE__ */ c.jsx("code", { children: "Authorization: Bearer <token>" }),
          b("agents.tokenAfterCommand")
        ] }),
        /* @__PURE__ */ c.jsx(ge, { id: "agents-blocks", gap: "md", children: i.map((l) => /* @__PURE__ */ c.jsxs(ge, { component: "section", className: "agent-block", "data-block": l.id, gap: "xs", children: [
          /* @__PURE__ */ c.jsxs(Vn, { align: "center", justify: "between", gap: "md", my: "sm", children: [
            /* @__PURE__ */ c.jsx(fl, { order: 3, size: "h4", m: 0, children: l.title }),
            /* @__PURE__ */ c.jsxs(
              ae,
              {
                size: "xs",
                variant: "light",
                className: "agent-copy",
                onClick: () => {
                  jx(l.text).then(
                    () => a.current.say(b("agents.copied", { title: l.title })),
                    (u) => a.current.say(
                      b("agents.copyError", { error: String(u) }),
                      "error"
                    )
                  );
                },
                children: [
                  /* @__PURE__ */ c.jsx("i", { className: "ph ph-copy", "aria-hidden": "true" }),
                  " ",
                  b("agents.copyButton")
                ]
              }
            )
          ] }),
          /* @__PURE__ */ c.jsx(te, { component: "p", size: "xs", c: "dimmed", mb: "xs", children: l.hint }),
          /* @__PURE__ */ c.jsx("pre", { className: "agents-config", children: /* @__PURE__ */ c.jsx("code", { children: l.text }) })
        ] }, l.id)) }),
        /* @__PURE__ */ c.jsx(Vn, { justify: "flex-end", gap: "md", mt: "lg", children: /* @__PURE__ */ c.jsx(ae, { id: "agents-done", onClick: () => s(!1), children: b("common.done") }) })
      ]
    }
  );
}
function Ex(e) {
  const t = document.createElement("div");
  t.dataset.island = "agents", document.body.append(t);
  const n = { current: null };
  Ue("agents", t, /* @__PURE__ */ c.jsx(kx, { host: e, controller: n }));
  async function o() {
    try {
      const s = await nx();
      n.current?.(s);
    } catch (s) {
      const a = s instanceof Be ? s.message : String(s);
      e.say(b("agents.openError", { error: a }), "error");
      return;
    }
  }
  function r() {
    let s = !1;
    try {
      s = window.localStorage.getItem(fu) !== null, window.localStorage.setItem(fu, "shown");
    } catch {
    }
    s || o();
  }
  return { open: o, offerOnFirstRun: r };
}
const Bp = [
  { id: "png", label: "PNG", detail: "export.pngDetail", icon: "ph-image" },
  { id: "svg", label: "SVG", detail: "export.svgDetail", icon: "ph-file-svg" },
  { id: "pdf", label: "PDF", detail: "export.pdfDetail", icon: "ph-file-pdf" },
  { id: "jpeg", label: "JPEG", detail: "export.jpegDetail", icon: "ph-file-jpg" },
  { id: "webp", label: "WebP", detail: "export.webpDetail", icon: "ph-file-image" }
];
function Rx(e) {
  return e === "jpeg" ? "jpg" : e;
}
const za = 90;
function Vp(e) {
  const t = e.canvas.bleed;
  return t ? [t.top, t.right, t.bottom, t.left].some((n) => typeof n == "number" && n > 0) : !1;
}
function Nx(e, t) {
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
      return e.pageSet && (n.pages = e.pageSet), e.print && Vp(t) && (n.print = !0), n;
    }
  }
}
function Px(e, t, n, o) {
  if (e === "svg")
    return {
      url: Sx(t, Le(n)),
      filename: `${o}.svg`
    };
  const r = Rx(e);
  return { url: pi(t, o, r), filename: `${o}.${r}` };
}
const _a = [
  {
    id: "original",
    label: b("export.original"),
    detail: b("export.documentSize"),
    longEdge: null,
    icon: "ph-frame-corners"
  },
  { id: "2k", label: "2K", detail: b("export.longEdge2k"), longEdge: 2048, icon: "ph-image" },
  { id: "4k", label: "4K", detail: b("export.longEdge4k"), longEdge: 3840, icon: "ph-image-square" },
  { id: "8k", label: b("export.resolution8k"), detail: b("export.longEdge8k"), longEdge: 7680, icon: "ph-sparkle" }
];
function nr(e, t) {
  const n = e.canvas.width, o = e.canvas.height, r = t.longEdge === null ? 1 : t.longEdge / Math.max(n, o);
  return {
    width: Math.max(1, Math.round(n * r)),
    height: Math.max(1, Math.round(o * r)),
    scale: r
  };
}
const Tx = {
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
function pu(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function Ln(e, t = "?") {
  return typeof e == "string" && e.length > 0 ? e : t;
}
function Hp(e) {
  const t = Tx[e.code];
  if (t) return b(t);
  const n = pu(e.details);
  switch (e.code) {
    case "pageSetNotFound":
      return b("refusals.pageSetNotFound", { set: Ln(n.name) });
    case "pageSetMalformed":
      return b("refusals.pageSetMalformed", { set: Ln(n.set) });
    case "pageSetMemberMissing": {
      const r = (Array.isArray(n.missing) ? n.missing : []).map((s) => Ln(pu(s).name)).join(", ");
      return b("refusals.pageSetMemberMissing", { set: Ln(n.set), names: r || "?" });
    }
    case "pageSetLoop": {
      const o = Array.isArray(n.chain) ? n.chain.map((r) => Ln(r)) : [];
      return b("refusals.pageSetLoop", { set: o[0] ?? "?", chain: o.join(" → ") || "?" });
    }
    case "pageSetDuplicatePage": {
      const o = (r) => typeof r == "number" ? String(r + 1) : "?";
      return b("refusals.pageSetDuplicatePage", {
        set: Ln(n.set),
        project: Ln(n.project),
        first: o(n.first),
        second: o(n.second)
      });
    }
    default:
      return null;
  }
}
function Ax(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function hu(e) {
  return e.trim().toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "assemblash-export";
}
function mu(e) {
  return e < 1024 ? b("export.bytes", { count: je(e) }) : e < 1024 * 1024 ? `${je(Math.round(e / 102.4) / 10)} KB` : `${je(Math.round(e / (1024 * 1024) * 10) / 10)} MB`;
}
function Fa(e) {
  return Bp.find((t) => t.id === e)?.label ?? e.toUpperCase();
}
function Mx(e) {
  return e instanceof Be ? Hp(e) ?? `${e.message} (${e.code})` : b("errors.unexpected", { message: String(e) });
}
function Ix({ host: e, controller: t }) {
  const [n, o] = f.useState("png"), [r, s] = f.useState("8k"), [a, i] = f.useState(za), [l, u] = f.useState(!1), [d, m] = f.useState(!1), [p, g] = f.useState("assemblash-export"), [h, v] = f.useState(null), [x, w] = f.useState(null), [k, C] = f.useState(!1), [j, R] = f.useState(!1), [P, I] = f.useState(null);
  _e();
  const y = f.useRef(null), A = e.document(), O = e.pageSet(), $ = n === "svg", _ = A ? Vp(A) : !1, F = n === "pdf" && d && O !== null, B = _a.find((L) => L.id === r) ?? _a[0];
  function V() {
    y.current && URL.revokeObjectURL(y.current), y.current = null, I(null), w(null), v(null);
  }
  function T() {
    const L = e.document();
    if (!L) return b("export.noProject");
    if (F && O) return b("export.pageSetSummary", { count: je(O.count), set: O.set });
    const U = $ ? { width: L.canvas.width, height: L.canvas.height } : nr(L, B), W = `${je(U.width)} × ${je(U.height)}`;
    return n === "svg" ? `${W} ${b("export.svgSummary")}` : n === "png" ? `${W} ${b("export.pngSummary")}` : `${W} ${b("export.rasterSummary", { format: Fa(n) })}`;
  }
  f.useEffect(() => {
    const L = () => {
      const U = e.document(), W = e.project();
      if (!U || !W) {
        e.say(b("export.projectRequired"), "error");
        return;
      }
      V(), g(hu(U.name ?? W)), o("png"), s("8k"), i(za), u(!1), m(!1), R(!0);
    };
    return t.current = L, window.addEventListener("assemblash:export-open", L), () => {
      window.removeEventListener("assemblash:export-open", L), t.current = null, y.current && URL.revokeObjectURL(y.current);
    };
  }, [t, e]);
  function N(L) {
    L !== n && (V(), o(L), L === "pdf" && s("original"));
  }
  async function M(L) {
    if (L.preventDefault(), !L.currentTarget.reportValidity()) return;
    const U = e.project(), W = e.document();
    if (!U || !W) return;
    const J = n, fe = J === "svg" ? { width: W.canvas.width, height: W.canvas.height, scale: 1 } : nr(W, B), oe = hu(p);
    g(oe);
    const ne = Px(J, U, W, oe), de = Nx({
      format: J,
      quality: a,
      print: l,
      pageSet: F && O ? O.set : null
    }, W), X = Fa(J);
    await e.guard(b("export.openButton"), async () => {
      V(), C(!0);
      try {
        const K = J === "svg" ? { width: fe.width, height: fe.height, bytes: 0, pages: void 0 } : await Jw(U, oe, fe.scale, de), ce = await Xo(ne.url);
        y.current = URL.createObjectURL(ce), I({ url: y.current, filename: ne.filename });
        const we = J === "svg" ? ce.size : K.bytes;
        K.pages !== void 0 ? (w(b("export.readyPages", { format: X, pages: je(K.pages), size: mu(we) })), e.say(b("export.exportedPages", { pages: je(K.pages), format: X }))) : (w(`${je(K.width)} × ${je(K.height)} ${b("export.ready", { format: X, size: mu(we) })}`), e.say(b("export.exported", { width: je(K.width), height: je(K.height), format: X })));
      } catch (K) {
        throw v({ code: K instanceof Be ? K.code : "unexpected", text: Mx(K) }), K;
      } finally {
        C(!1);
      }
    });
  }
  const z = k ? F && O ? b("export.pageSetSummary", { count: je(O.count), set: O.set }) : b("export.renderingSize", {
    width: je($ || !A ? A?.canvas.width ?? 0 : nr(A, B).width),
    height: je($ || !A ? A?.canvas.height ?? 0 : nr(A, B).height)
  }) : x ?? (h ? "" : T()), D = () => {
    R(!1), V();
  };
  return /* @__PURE__ */ c.jsx(ct, { id: "export-dialog", "data-state": j ? "open" : "closed", opened: j, onClose: D, title: null, withCloseButton: !1, centered: !0, size: "lg", withinPortal: !1, keepMounted: !0, children: /* @__PURE__ */ c.jsx("div", { className: "export-mantine-root", children: /* @__PURE__ */ c.jsx("form", { id: "export-form", onSubmit: (L) => {
    M(L);
  }, children: /* @__PURE__ */ c.jsxs(ge, { gap: "md", children: [
    /* @__PURE__ */ c.jsxs(Ne, { justify: "space-between", align: "flex-start", children: [
      /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsx(te, { size: "xs", c: "dimmed", children: b("export.eyebrow") }),
        /* @__PURE__ */ c.jsx(te, { component: "h2", fw: 700, size: "lg", children: b("export.title") })
      ] }),
      /* @__PURE__ */ c.jsx(ae, { type: "button", variant: "subtle", "aria-label": b("common.close"), onClick: D, children: "×" })
    ] }),
    /* @__PURE__ */ c.jsxs(ge, { gap: "xs", children: [
      /* @__PURE__ */ c.jsx(te, { fw: 600, children: b("export.format") }),
      /* @__PURE__ */ c.jsx(Ds, { id: "export-formats", role: "radiogroup", "aria-label": b("export.format"), cols: { base: 2, xs: 3 }, spacing: "xs", children: Bp.map((L) => /* @__PURE__ */ c.jsx(Fn, { component: "button", type: "button", "data-format": L.id, role: "radio", "aria-checked": n === L.id, withBorder: !0, p: "sm", bg: n === L.id ? "red.0" : void 0, style: { cursor: "pointer", textAlign: "left" }, onClick: () => N(L.id), children: /* @__PURE__ */ c.jsxs(ge, { gap: 4, children: [
        /* @__PURE__ */ c.jsxs(Ne, { gap: "xs", children: [
          /* @__PURE__ */ c.jsx("i", { className: `ph ${L.icon}`, "aria-hidden": "true" }),
          /* @__PURE__ */ c.jsx("b", { children: L.label })
        ] }),
        /* @__PURE__ */ c.jsx(te, { size: "sm", children: b(L.detail) })
      ] }) }, L.id)) })
    ] }),
    n === "pdf" && O ? /* @__PURE__ */ c.jsxs(ge, { gap: "xs", children: [
      /* @__PURE__ */ c.jsx(te, { fw: 600, children: b("export.pages") }),
      /* @__PURE__ */ c.jsx(Ne, { id: "export-pages", role: "radiogroup", "aria-label": b("export.pages"), grow: !0, children: [["this", b("export.pagesThis")], ["set", b("export.pagesSet", { count: je(O.count), set: O.set })]].map(([L, U]) => {
        const W = L === "set" === d;
        return /* @__PURE__ */ c.jsx(Fn, { component: "button", type: "button", "data-pages": L, role: "radio", "aria-checked": W, withBorder: !0, p: "sm", bg: W ? "red.0" : void 0, style: { cursor: "pointer", textAlign: "left" }, onClick: () => {
          V(), m(L === "set");
        }, children: /* @__PURE__ */ c.jsxs(Ne, { gap: "xs", children: [
          /* @__PURE__ */ c.jsx("i", { className: `ph ${L === "set" ? "ph-files" : "ph-file"}`, "aria-hidden": "true" }),
          /* @__PURE__ */ c.jsx("b", { children: U })
        ] }) }, L);
      }) })
    ] }) : null,
    /* @__PURE__ */ c.jsxs(ge, { id: "export-resolution-row", "aria-disabled": $, gap: "xs", children: [
      /* @__PURE__ */ c.jsx(te, { fw: 600, children: b("export.resolution") }),
      /* @__PURE__ */ c.jsx(Ne, { id: "export-options", role: "radiogroup", "aria-label": b("export.resolution"), "aria-disabled": $, grow: !0, children: _a.map((L) => {
        const U = A ? nr(A, L) : null;
        return /* @__PURE__ */ c.jsx(Fn, { component: "button", type: "button", "data-resolution": L.id, disabled: $, role: "radio", "aria-checked": r === L.id && !$, withBorder: !0, p: "sm", bg: r === L.id && !$ ? "red.0" : void 0, style: { cursor: $ ? "not-allowed" : "pointer", textAlign: "left" }, onClick: () => {
          s(L.id), V();
        }, children: /* @__PURE__ */ c.jsxs(ge, { gap: 4, children: [
          /* @__PURE__ */ c.jsxs(Ne, { gap: "xs", children: [
            /* @__PURE__ */ c.jsx("i", { className: `ph ${L.icon}`, "aria-hidden": "true" }),
            /* @__PURE__ */ c.jsx("b", { children: L.id === "original" ? b("export.original") : L.id === "8k" ? b("export.resolution8k") : L.label })
          ] }),
          /* @__PURE__ */ c.jsx(te, { size: "sm", children: U ? `${je(U.width)} × ${je(U.height)}` : b(L.id === "original" ? "export.documentSize" : `export.longEdge${L.id}`) })
        ] }) }, L.id);
      }) })
    ] }),
    n === "jpeg" ? /* @__PURE__ */ c.jsx(Io, { id: "export-quality", label: b("export.quality"), description: b("export.qualityHint"), value: a, min: 1, max: 100, step: 1, clampBehavior: "strict", allowDecimal: !1, required: !0, onChange: (L) => {
      V(), i(typeof L == "number" ? L : Number(L) || za);
    } }) : null,
    n === "pdf" && _ ? /* @__PURE__ */ c.jsx(Qt, { id: "export-print", label: b("export.print"), description: b("export.printHint"), checked: l, onChange: (L) => {
      V(), u(L.currentTarget.checked);
    } }) : null,
    /* @__PURE__ */ c.jsx(et, { id: "export-name", label: b("export.fileName"), value: p, onChange: (L) => g(L.currentTarget.value), pattern: "[A-Za-z0-9_-]+", maxLength: 60, required: !0 }),
    /* @__PURE__ */ c.jsx(te, { id: "export-summary", "aria-live": "polite", fw: 500, children: z }),
    h ? /* @__PURE__ */ c.jsx(te, { id: "export-error", role: "alert", c: "red", fw: 500, "data-error-code": h.code, children: h.text }) : null,
    /* @__PURE__ */ c.jsxs(Ne, { justify: "flex-end", children: [
      /* @__PURE__ */ c.jsxs(ae, { id: "export-download", component: "a", href: P?.url ?? "#", download: P?.filename, hidden: !P, variant: "default", children: [
        /* @__PURE__ */ c.jsx("i", { className: "ph ph-download-simple", "aria-hidden": "true" }),
        " ",
        b("common.download")
      ] }),
      /* @__PURE__ */ c.jsx(ae, { id: "export-cancel", type: "button", variant: "default", onClick: D, children: b("common.cancel") }),
      /* @__PURE__ */ c.jsxs(ae, { id: "export-confirm", type: "submit", loading: k, value: "default", children: [
        /* @__PURE__ */ c.jsx("i", { className: `ph ${k ? "ph-circle-notch" : "ph-export"}`, "aria-hidden": "true" }),
        " ",
        k ? b("export.rendering") : b("export.confirm", { format: Fa(n) })
      ] })
    ] })
  ] }) }) }) });
}
function Dx(e) {
  const t = Ax("export-dialog-mount"), n = { current: null };
  return Ue("export", t, /* @__PURE__ */ c.jsx(Ix, { host: e, controller: n })), { open: () => {
    n.current ? n.current() : queueMicrotask(() => n.current?.());
  } };
}
function gu(e, t, n) {
  const o = n * Math.PI / 180, r = Math.sin(o), s = Math.cos(o);
  return { x: e * s - t * r, y: e * r + t * s };
}
function ks(e) {
  const t = e.rotation * Math.PI / 180, n = Math.abs(Math.sin(t)), o = Math.abs(Math.cos(t)), r = e.width * o + e.height * n, s = e.width * n + e.height * o, a = e.x + e.width / 2, i = e.y + e.height / 2;
  return {
    x: a - r / 2,
    y: i - s / 2,
    width: r,
    height: s
  };
}
function Ic(e) {
  if (e.length === 0) return { x: 0, y: 0, width: 0, height: 0 };
  const t = e.map(ks), n = Math.min(...t.map((a) => a.x)), o = Math.min(...t.map((a) => a.y)), r = Math.max(...t.map((a) => a.x + a.width)), s = Math.max(...t.map((a) => a.y + a.height));
  return { x: n, y: o, width: r - n, height: s - o };
}
function Ox(e, t) {
  const n = e.width ?? 0, o = e.height ?? 0;
  if (!(n > 0) || !(o > 0)) return { width: 300, height: 200 };
  const r = Math.min(t.width / n, t.height / o, 1);
  return {
    width: Math.max(1, Math.round(n * r)),
    height: Math.max(1, Math.round(o * r))
  };
}
function Up(e, t, n, o = !1) {
  const r = n.width / (o ? t.width : Math.max(1, t.width)), s = n.height / (o ? t.height : Math.max(1, t.height)), a = n.x + (e.x + e.width / 2 - t.x) * r, i = n.y + (e.y + e.height / 2 - t.y) * s, l = o ? e.width * r : Math.max(1, e.width * r), u = o ? e.height * s : Math.max(1, e.height * s);
  return {
    x: a - l / 2,
    y: i - u / 2,
    width: l,
    height: u
  };
}
function Ba(e) {
  const t = new DataView(new ArrayBuffer(8));
  return t.setFloat64(0, e), t.setBigUint64(0, t.getBigUint64(0) + 1n), t.getFloat64(0);
}
function Lx(e, t, n, o, r, s, a = [e]) {
  if (![e.x, e.y, e.width, e.height, t, o, r].every(Number.isFinite)) return null;
  const i = n.includes("e") ? 1 : n.includes("w") ? -1 : 0, l = n.includes("s") ? 1 : n.includes("n") ? -1 : 0, u = gu(o, r, -t), d = i * u.x * (s.centre ? 2 : 1), m = l * u.y * (s.centre ? 2 : 1);
  if (d === 0 && m === 0) return { ...e };
  if (!(e.width > 0 && e.height > 0) || a.length === 0 || a.some((y) => !Number.isFinite(y.width) || !Number.isFinite(y.height) || y.width <= 0 || y.height <= 0)) return null;
  const p = 1 + d / e.width, g = 1 + m / e.height;
  if (![p, g].every(Number.isFinite)) return null;
  const h = Math.max(...a.map((y) => Math.min(1, y.width) / y.width)), v = Math.max(...a.map((y) => Math.min(1, y.height) / y.height));
  let x, w;
  if (s.ratio) {
    const y = i && l ? Math.abs(p - 1) >= Math.abs(g - 1) ? p : g : i ? p : g;
    x = w = Math.max(y, h, v);
  } else
    x = i ? Math.max(p, h) : 1, w = l ? Math.max(g, v) : 1;
  for (let y = 0; y < 4; y += 1) {
    const A = a.some(($) => $.width * x < Math.min(1, $.width)), O = a.some(($) => $.height * w < Math.min(1, $.height));
    if (!A && !O) break;
    s.ratio ? x = w = Ba(x) : (A && (x = Ba(x)), O && (w = Ba(w)));
  }
  if (x === 1 && w === 1) return { ...e };
  const k = e.width * x, C = e.height * w, j = gu(
    s.centre ? 0 : i * (k - e.width) / 2,
    s.centre ? 0 : l * (C - e.height) / 2,
    t
  ), R = {
    x: e.x + e.width / 2 + j.x - k / 2,
    y: e.y + e.height / 2 + j.y - C / 2,
    width: k,
    height: C
  };
  if (t === 0 && (R.x = s.centre || i === 0 ? e.x + (e.width - k) / 2 : i > 0 ? e.x : e.x + e.width - k, R.y = s.centre || l === 0 ? e.y + (e.height - C) / 2 : l > 0 ? e.y : e.y + e.height - C), !Object.values(R).every(Number.isFinite) || k <= 0 || C <= 0) return null;
  const P = R.width / e.width, I = R.height / e.height;
  return a.some((y) => {
    const A = y.width * P, O = y.height * I;
    return !Number.isFinite(A) || !Number.isFinite(O) || A < Math.min(1, y.width) || O < Math.min(1, y.height);
  }) ? null : R;
}
function $x(e, t) {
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
function zx(e, t, n) {
  const o = (e.transform.rotation ?? 0) * Math.PI / 180, r = Math.cos(o), s = Math.sin(o), a = e.transform.flipHorizontal ? -1 : 1, i = e.transform.flipVertical ? -1 : 1, l = (n.width - t.width) / 2, u = (n.height - t.height) / 2, d = n.x - t.x, m = n.y - t.y;
  if (e.type === "text" || e.type === "group") {
    const j = r * a * l - s * i * u, R = s * a * l + r * i * u, P = e.type === "group" && (a < 0 || i < 0), I = [1, 0, 0, 1, d + (P ? 0 : l) - j, m + (P ? 0 : u) - R];
    return I.every(Number.isFinite) ? I : null;
  }
  const p = n.width / t.width, g = n.height / t.height, h = r * r * p + s * s * g, v = r * s * (p - g), x = s * s * p + r * r * g, w = t.x + t.width / 2, k = t.y + t.height / 2, C = [h, v, v, x, n.x + n.width / 2 - h * w - v * k, n.y + n.height / 2 - v * w - x * k];
  return C.every(Number.isFinite) ? C : null;
}
class Wp {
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
const _x = 0.1, Fx = 8, Bx = [0.125, 0.1768, 0.25, 0.3536, 0.5, 0.7071, 1], Vx = 2048, Hx = 4096, Ux = 32;
function mi(e) {
  return Number.isFinite(e) ? Math.min(Fx, Math.max(_x, e)) : 1;
}
function Wx(e, t, n = Vx) {
  const o = Math.max(e.width, e.height), r = Bx, s = Number.isFinite(t) && t > 0 ? Math.min(1, t) : 1;
  let a = r.find((i) => i >= s - 1e-9) ?? 1;
  if (Number.isFinite(o) && o > 0 && o * a > n) {
    const i = r.filter((l) => o * l <= n);
    a = i.length > 0 ? i[i.length - 1] : Math.max(1e-4, Math.floor(n / o * 1e4) / 1e4);
  }
  return a;
}
function qx(e, t) {
  return Number.isFinite(t) && t > e * 1.001;
}
function Kx(e, t, n) {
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
function Xx(e, t, n, o = 0, r = Hx) {
  if (![e.width, e.height, t.x, t.y, t.width, t.height, n].every(Number.isFinite) || e.width <= 0 || e.height <= 0 || t.width <= 0 || t.height <= 0 || n <= 0) return null;
  let s = Math.fround(Math.min(n, Ux));
  const a = Math.min(e.width, t.x + t.width) - Math.max(0, t.x), i = Math.min(e.height, t.y + t.height) - Math.max(0, t.y);
  if (a <= 0 || i <= 0) return null;
  const l = Math.max(a, i) * s;
  if (l > r - 2 && (s = Math.fround(s * ((r - 2) / l))), !(s > 0)) return null;
  const u = (v, x, w) => {
    const k = Math.floor(w * s + 1e-9);
    if (k < 1) return null;
    const C = Math.min(k, Math.max(0, Math.floor(v * s + 1e-9))), j = Math.min(k, Math.max(0, Math.ceil((v + x) * s - 1e-9)));
    if (j <= C) return null;
    const R = Math.max(0, Math.floor((r - (j - C)) / 2)), P = Math.max(0, Math.min(Math.round(o), R));
    return { from: Math.max(0, C - P), to: Math.min(k, j + P) };
  }, d = u(t.x, t.width, e.width), m = u(t.y, t.height, e.height);
  if (!d || !m) return null;
  const p = (v, x, w) => {
    const k = v / s;
    let C = (x - v) / s;
    for (let j = 0; j < 8 && k + C > w; j += 1) C *= 1 - 2 ** -52;
    return k + C > w && (C = Math.max(0, w - k) * (1 - 2 ** -40)), { start: k, length: C };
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
function Yx(e, t, n, o = 0) {
  const r = Math.max(0, t.x), s = Math.max(0, t.y), a = Math.min(n.width, t.x + t.width), i = Math.min(n.height, t.y + t.height);
  return e.x <= r + o && e.y <= s + o && e.x + e.w >= a - o && e.y + e.h >= i - o;
}
function Dc(e, t) {
  const n = e.width >= e.height, o = n ? e.width : e.height, r = Math.max(1, Math.round(o * t)), s = r / o;
  return {
    width: n ? r : e.width * s,
    height: n ? e.height * s : r,
    scale: s
  };
}
function qp(e, t, n, o) {
  const r = Number.isFinite(o) && o > 0 ? o : 1, s = (u) => Math.floor(u * r + 1e-6) / r, a = (u) => Math.max(0, Math.min(n, u / 2)), i = (u, d, m) => {
    const p = u + m;
    return Math.max(0, s(p + Math.max(0, d - a(d) - m)) - p);
  }, l = (u, d) => s(Math.max(0, u - a(u) - d));
  return {
    left: i(e.left, e.width, t.left),
    right: l(e.width, t.right),
    top: i(e.top, e.height, t.top),
    bottom: l(e.height, t.bottom)
  };
}
function Gx(e, t, n, o) {
  const r = (s, a, i, l, u) => {
    const d = s + l;
    return { min: Math.min(d, s + a - u - i), max: d };
  };
  return {
    left: r(e.left, e.width, t.width, n.left + o.left, n.right + o.right),
    top: r(e.top, e.height, t.height, n.top + o.top, n.bottom + o.bottom)
  };
}
function Jx(e) {
  if (typeof e != "string") return !1;
  const t = /^v?(\d+)\.(\d+)\.(\d+)(?![\d.])/.exec(e.trim());
  if (!t) return !1;
  const [n, o, r] = [Number(t[1]), Number(t[2]), Number(t[3])];
  return n !== 1 ? n > 1 : o !== 16 ? o > 16 : r >= 1;
}
function Zx(e) {
  const t = [137, 80, 78, 71, 13, 10, 26, 10, 0, 0, 0, 13, 73, 72, 68, 82];
  if (e.length < 24 || t.some((o, r) => e[r] !== o)) return null;
  const n = (o) => (e[o] << 24 | e[o + 1] << 16 | e[o + 2] << 8 | e[o + 3]) >>> 0;
  return { width: n(16), height: n(20) };
}
function vu(e, t) {
  return Math.abs(e.width - t.width) <= 1 && Math.abs(e.height - t.height) <= 1;
}
const Qx = "Aa Bb 0123", vo = /* @__PURE__ */ new Map(), gi = /* @__PURE__ */ new WeakMap(), vi = /* @__PURE__ */ new WeakSet();
function e0(e) {
  let t = vo.get(e);
  if (!t && (t = Xo(e).catch((n) => {
    throw vo.delete(e), n;
  }), vo.set(e, t), vo.size > 64)) {
    const n = vo.keys().next().value;
    n && vo.delete(n);
  }
  return t;
}
function yi(e) {
  for (const t of e.querySelectorAll("img[data-font-specimen]")) {
    const n = gi.get(t);
    n && URL.revokeObjectURL(n), gi.delete(t), vi.add(t), t.removeAttribute("src");
  }
}
function t0(e, t, n) {
  const o = window.document.createElement("span");
  o.className = "font-specimen";
  const r = window.document.createElement("img");
  r.className = "font-specimen-image", r.dataset.fontSpecimen = "", r.alt = "", r.setAttribute("aria-hidden", "true");
  const s = window.document.createElement("span");
  s.className = "font-specimen-status", s.hidden = !0, o.append(r, s), e.append(o), e0(t).then((a) => {
    if (!r.isConnected || vi.has(r)) return;
    const i = URL.createObjectURL(a);
    gi.set(r, i), r.src = i, s.hidden = !0;
  }).catch(() => {
    !r.isConnected || vi.has(r) || (s.textContent = b(n), s.hidden = !1);
  });
}
function n0(e) {
  return e.find((t) => t.weight === 400 && t.style === "normal") ?? e.find((t) => t.style === "normal") ?? e[0] ?? null;
}
function Kp(e, t, n = Qx) {
  t0(e, hi(t, n), "fonts.previewUnavailable");
}
function Xp(e, t) {
  return t.filter((n) => n.family === e).sort((n, o) => n.weight - o.weight);
}
let o0 = 0;
function r0({ host: e, value: t, disabled: n, label: o, onCommit: r }) {
  const s = f.useMemo(() => ({ initialFamily: t, initialDisabled: n }), []);
  return f.useEffect(() => {
    s.setFamily?.(t), s.setDisabled?.(n);
  }, [s, t, n]), s.label = o, /* @__PURE__ */ c.jsx("span", { className: "font-selector", children: /* @__PURE__ */ c.jsx(Yp, { host: e, actions: s, onCommit: r }) });
}
let s0 = 0;
function a0(e, t) {
  const n = e.trim().toLowerCase();
  return n ? t.families.find((o) => o.toLowerCase() === n) ?? null : null;
}
function i0({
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
      return t && Kp(i, t), () => yi(i);
  }, [t]), /* @__PURE__ */ c.jsx("li", { ref: a, id: r, "data-family": e, className: n ? "active" : void 0, "aria-selected": o, onMouseDown: s, children: /* @__PURE__ */ c.jsxs(ke.Option, { value: e, active: n, selected: o, children: [
    /* @__PURE__ */ c.jsx("span", { className: "font-selector-family", children: e }),
    /* @__PURE__ */ c.jsx(te, { component: "span", size: "xs", c: "dimmed", className: "font-selector-faces", children: t ? `${t.style === "italic" ? b("fonts.styleItalic") : b("fonts.styleNormal")} ${je(t.weight)}` : b("fonts.facesUnknown") }),
    !t && /* @__PURE__ */ c.jsx("span", { className: "font-specimen-status", children: b("fonts.previewUnavailable") })
  ] }) });
}
function Yp({
  host: e,
  onCommit: t,
  actions: n
}) {
  _e();
  const [o, r] = f.useState(n.initialFamily), [s, a] = f.useState(!1), [i, l] = f.useState(n.initialDisabled), [u, d] = f.useState(-1), m = f.useRef(null), p = f.useRef(""), g = f.useMemo(() => `font-selector-options-${++s0}`, []), h = hc({
    loop: !0,
    onDropdownClose: () => d(-1)
  }), v = e.store(), x = o.trim().toLowerCase(), w = x ? v.families.filter((y) => y.toLowerCase().includes(x)) : v.families, k = f.useCallback(() => {
    h.closeDropdown(), d(-1);
  }, [h]), C = f.useCallback((y) => {
    p.current = y, r(y), a(!1), k(), m.current?.blur(), t(y);
  }, [k, t]), j = f.useCallback(() => {
    k();
    const y = m.current?.value.trim() ?? "";
    if (!y || y.toLowerCase() === p.current.toLowerCase()) return;
    const A = a0(y, e.store());
    if (!A) {
      a(!0);
      return;
    }
    p.current = A, r(A), a(!1), t(A);
  }, [k, e, t]), R = f.useCallback(() => {
    r(m.current?.value ?? ""), a(!1), d(-1), h.openDropdown();
  }, [h]), P = f.useCallback((y) => {
    m.current = y, y && (y.onfocus = () => Yt.flushSync(() => R()), y.onblur = j, y.oninput = () => {
      Yt.flushSync(() => {
        r(y.value), a(!1), d(-1), h.openDropdown();
      });
    }, y.onkeydown = (A) => Yt.flushSync(() => I(A)));
  }, [n, j, R, I]);
  n.setFamily = (y) => {
    p.current = y, r(y), a(!1);
  }, n.setDisabled = (y) => {
    l(y), y && k();
  };
  function I(y) {
    if (y.key === "ArrowDown" || y.key === "ArrowUp") {
      y.preventDefault(), h.dropdownOpened || h.openDropdown(), w.length && d((A) => {
        const O = y.key === "ArrowDown" ? 1 : -1;
        return (A + O + w.length) % w.length;
      });
      return;
    }
    if (y.key === "Enter" && h.dropdownOpened && u >= 0) {
      const A = w[u];
      A && (y.preventDefault(), C(A));
      return;
    }
    y.key === "Escape" && h.dropdownOpened && (y.preventDefault(), y.stopPropagation(), k());
  }
  return f.useLayoutEffect(() => {
    u < 0 || document.getElementById(`${g}-${u}`)?.scrollIntoView({ block: "nearest" });
  }, [u, g]), /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsxs(
      ke,
      {
        store: h,
        onOptionSubmit: C,
        position: "bottom-start",
        offset: 4,
        withinPortal: !1,
        floatingStrategy: "fixed",
        shadow: "md",
        onDismiss: () => k(),
        children: [
          /* @__PURE__ */ c.jsx(ke.Target, { withKeyboardNavigation: !1, withAriaAttributes: !1, children: /* @__PURE__ */ c.jsx(
            et,
            {
              ref: P,
              value: o,
              autoComplete: "off",
              disabled: i,
              role: "combobox",
              "aria-autocomplete": "list",
              "aria-label": n.label ?? b("editor.fontFamily"),
              "aria-expanded": h.dropdownOpened,
              "aria-controls": g,
              "aria-activedescendant": u >= 0 ? `${g}-${u}` : void 0,
              onChange: (y) => {
                r(y.currentTarget.value), a(!1), d(-1), h.openDropdown();
              }
            }
          ) }),
          /* @__PURE__ */ c.jsxs(
            ke.Dropdown,
            {
              className: "font-selector-list",
              hidden: !h.dropdownOpened,
              "aria-labelledby": `${g}-heading`,
              children: [
                /* @__PURE__ */ c.jsx(te, { component: "p", size: "xs", fw: 700, c: "dimmed", id: `${g}-heading`, className: "font-selector-heading", "data-i18n": "fonts.selectorHeading", children: b("fonts.selectorHeading") }),
                /* @__PURE__ */ c.jsxs(ke.Options, { id: g, role: "listbox", children: [
                  w.map((y, A) => {
                    const O = Xp(y, v.faces);
                    return /* @__PURE__ */ c.jsx(
                      i0,
                      {
                        id: `${g}-${A}`,
                        family: y,
                        face: n0(O),
                        active: A === u,
                        selected: A === u,
                        onMouseDown: ($) => {
                          $.preventDefault(), C(y);
                        }
                      },
                      y
                    );
                  }),
                  w.length === 0 && /* @__PURE__ */ c.jsx(ke.Empty, { className: "font-selector-none", children: /* @__PURE__ */ c.jsx(te, { component: "span", size: "xs", c: "dimmed", "data-i18n": "fonts.noFamilyMatches", children: b("fonts.noFamilyMatches") }) })
                ] })
              ]
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ c.jsx(te, { component: "p", size: "xs", c: "dimmed", className: "font-selector-message", "data-i18n": "fonts.notInstalled", hidden: !s, children: b("fonts.notInstalled") })
  ] });
}
function c0(e, t) {
  const n = window.document.createElement("span");
  n.className = "font-selector";
  const o = {
    initialFamily: "",
    initialDisabled: !1
  }, r = Ue(
    `font-selector-${++o0}`,
    n,
    /* @__PURE__ */ c.jsx(Yp, { host: e, onCommit: t, actions: o })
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
const yu = "Aa Bb 0123";
function or(e) {
  if (e.length <= 1) return e[0] ?? "";
  const t = Fi();
  return new Intl.ListFormat(t === "pseudo" ? "en" : t, {
    style: "long",
    type: "conjunction"
  }).format(e);
}
function bu(e) {
  const t = e / 1048576;
  return t >= 10 ? `${je(Math.round(t))} MB` : `${je(Math.max(0.1, Math.round(t * 10) / 10))} MB`;
}
const yo = /* @__PURE__ */ new Map();
function l0(e) {
  let t = yo.get(e);
  if (!t && (t = Xo(e).catch((n) => {
    throw yo.delete(e), n;
  }), yo.set(e, t), yo.size > 64)) {
    const n = yo.keys().next().value;
    n && yo.delete(n);
  }
  return t;
}
function wu({
  url: e,
  unavailable: t,
  generation: n
}) {
  const [o, r] = f.useState(""), [s, a] = f.useState(!1);
  return f.useEffect(() => {
    let i = !0, l = "";
    return r(""), a(!1), l0(e).then((u) => {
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
    /* @__PURE__ */ c.jsx("span", { className: "font-specimen-status", hidden: !s, children: b(t) })
  ] });
}
function u0({ host: e, controller: t }) {
  const [n, o] = f.useState([]), [r, s] = f.useState([]), [a, i] = f.useState(yu), [l, u] = f.useState(yu), [d, m] = f.useState([]), [p, g] = f.useState(null), [h, v] = f.useState({}), [x, w] = f.useState(!1), [k, C] = f.useState(""), [j, R] = f.useState(!1), [P, I] = f.useState(0), [y, A] = f.useState(null), O = _e(), [$, _] = f.useState(!0), F = f.useRef(n), B = f.useRef(null), V = f.useRef(null), T = f.useRef(void 0);
  F.current = n;
  const N = f.useCallback((X, K) => {
    F.current = X, o(X), s(K), e.fontsChanged({ families: X, faces: K });
  }, [e]), M = f.useCallback(async () => {
    _(!0);
    const X = await yx();
    N([...X.families], [...X.faces]);
  }, [N]);
  f.useLayoutEffect(() => (t.reload = M, t.focusInstall = () => B.current?.focus(), t.hasFamilies = () => F.current.length > 0, t.releaseSamples = () => {
    _(!1), I((X) => X + 1);
  }, M(), () => {
    window.clearTimeout(T.current), t.reload = async () => {
    }, t.focusInstall = () => {
    }, t.hasFamilies = () => !1, t.releaseSamples = () => {
    };
  }), [t, M]);
  const z = f.useCallback(async () => {
    if (p) return p;
    const X = await xx();
    return g(X), X;
  }, [p]);
  f.useEffect(() => {
    z().catch(() => g(null));
  }, [z]);
  const D = f.useCallback(async () => {
    try {
      const X = await z(), K = X.packs.default ?? [], ce = X.families.filter((we) => K.includes(we.family)).reduce((we, me) => we + me.bytes, 0);
      C(K.length ? b("fonts.defaultPackDescription", { names: or(K), bytes: bu(ce) }) : b("fonts.noDefaultPack")), R(!1);
    } catch (X) {
      C(X instanceof Be ? b("fonts.packDescribeErrorCode", { error: X.message, code: X.code }) : b("fonts.packDescribeError")), R(!0);
    }
  }, [z]);
  f.useEffect(() => {
    n.length || D();
  }, [n.length, D]), f.useEffect(() => {
    let X = !0;
    return vx().then((K) => {
      X && v(K);
    }).catch(() => {
      X && v({});
    }), () => {
      X = !1;
    };
  }, []);
  const L = f.useCallback(async () => {
    e.project() && await e.refresh();
  }, [e]), U = async () => {
    await e.guard(b("fonts.installFonts"), async () => {
      w(!0), e.say(b("fonts.downloadingDefault"));
      try {
        const X = await uu("default");
        await M(), await L(), e.say(b("fonts.installedFamilies", { names: or(X.families) }));
      } finally {
        w(!1);
      }
    });
  }, W = (X) => {
    e.guard(b("fonts.installNamedPack", { pack: X }), async () => {
      try {
        await uu(X), await M(), await L(), e.say(b("fonts.installedNamedPack", { pack: X }));
      } finally {
        I((K) => K + 1);
      }
    });
  }, J = (X) => {
    const K = [...X ?? []];
    V.current && (V.current.value = ""), K.length && e.guard(b("fonts.importFont"), async () => {
      m([]);
      let ce = 0;
      const we = [];
      for (const Ee of K)
        try {
          const re = await bx(Ee);
          ce += 1;
          const q = [...new Set(re.imported.map((H) => H.family))];
          we.push(q.length ? `${Ee.name} → ${or(q)}` : b("fonts.importedFile", { file: Ee.name }));
        } catch (re) {
          we.push(re instanceof Be ? `${Ee.name}: ${re.message} (${re.code})` : `${Ee.name}: ${String(re)}`);
        }
      m(we), await M(), ce && await L();
      const me = K.length - ce;
      ce ? e.say(Et("fonts.importResult", ce, {
        refused: me ? Et("fonts.refusedCount", me) : ""
      })) : e.say(b("fonts.noneImported", { refused: Et("fonts.refusedCount", me) }), "error");
    });
  }, fe = (X) => {
    window.confirm(b("fonts.confirmRemove", { family: X })) && e.guard(b("fonts.removeAction", { family: X }), async () => {
      m([]);
      const K = await wx(X);
      m([Et("fonts.removedFiles", K.removed, { family: X })]), await M(), await L(), e.say(b("fonts.removedFromStore", { family: X }));
    });
  }, oe = (X) => {
    u(X), window.clearTimeout(T.current), T.current = window.setTimeout(() => {
      const K = X.trim();
      !K || [...K].some((ce) => /[\u0000-\u001f\u007f]/u.test(ce)) || i(K);
    }, 180);
  }, ne = p ? ["text", "display", "mono", ...Object.keys(p.packs).filter((X) => !["default", "text", "display", "mono"].includes(X)).sort()] : [], de = n.length === 0;
  return /* @__PURE__ */ c.jsxs(ge, { gap: "md", "data-testid": "font-manager", children: [
    /* @__PURE__ */ c.jsx(ee, { id: "font-empty", "data-testid": "font-empty", hidden: !de, children: /* @__PURE__ */ c.jsxs(ge, { gap: "sm", children: [
      /* @__PURE__ */ c.jsx(te, { component: "p", size: "sm", children: b("fonts.noneInstalled") }),
      /* @__PURE__ */ c.jsx(te, { component: "p", className: "font-install-copy", size: "sm", c: "dimmed", children: b("fonts.defaultPackCopy") }),
      /* @__PURE__ */ c.jsx(
        ae,
        {
          id: "install-default",
          "data-testid": "install-default",
          ref: B,
          disabled: x || p !== null && (p.packs.default ?? []).length === 0,
          onClick: () => {
            U();
          },
          children: /* @__PURE__ */ c.jsxs(ge, { gap: 2, children: [
            /* @__PURE__ */ c.jsx("span", { id: "install-default-label", children: x ? b("fonts.installingDefault") : b("fonts.installDefaultPack") }),
            /* @__PURE__ */ c.jsx(te, { id: "install-default-detail", component: "span", size: "xs", c: j ? "red" : void 0, children: k })
          ] })
        }
      )
    ] }) }),
    /* @__PURE__ */ c.jsx(
      et,
      {
        className: "font-sample-field",
        ref: (X) => {
          X && (X.oninput = () => oe(X.value));
        },
        "data-testid": "font-sample",
        label: b("fonts.customSample"),
        "aria-label": b("fonts.customSample"),
        value: l,
        maxLength: 64,
        hidden: de,
        onChange: (X) => oe(X.currentTarget.value)
      }
    ),
    /* @__PURE__ */ c.jsx("ul", { id: "font-list", "data-testid": "font-list", className: "font-list", hidden: de, children: n.map((X) => {
      const K = r.filter((me) => me.family === X), ce = K.map(
        (me) => `${me.style === "italic" ? b("fonts.styleItalic") : b("fonts.styleNormal")} ${je(me.weight)}`
      ).join(", "), we = K.find((me) => me.weight === 400 && me.style === "normal") ?? K.find((me) => me.style === "normal") ?? K[0];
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
              "aria-label": b("fonts.removeFamily", { family: X }),
              onClick: () => fe(X),
              children: b("fonts.removeButton")
            }
          )
        ] }),
        $ && we ? /* @__PURE__ */ c.jsx(
          wu,
          {
            url: hi(we, a),
            unavailable: "fonts.previewUnavailable",
            generation: P + O
          }
        ) : $ ? /* @__PURE__ */ c.jsx("span", { className: "font-specimen-status", children: b("fonts.previewUnavailable") }) : null
      ] }, X);
    }) }),
    /* @__PURE__ */ c.jsx(
      Ae,
      {
        id: "font-pack-section",
        "data-testid": "font-pack-section",
        className: "font-pack-section",
        hidden: ne.length === 0,
        value: y,
        onChange: A,
        keepMounted: !0,
        keepMountedMode: "display-none",
        children: /* @__PURE__ */ c.jsxs(Ae.Item, { value: "packs", children: [
          /* @__PURE__ */ c.jsx(Ae.Control, { children: b("fonts.morePacks") }),
          /* @__PURE__ */ c.jsx(Ae.Panel, { children: /* @__PURE__ */ c.jsx(ge, { id: "font-pack-options", "data-testid": "font-pack-options", className: "font-pack-options", gap: "sm", children: ne.map((X) => {
            const K = p?.packs[X] ?? [], ce = K.filter((me) => !n.includes(me)), we = p?.families.filter((me) => ce.includes(me.family)).reduce((me, Ee) => me + Ee.bytes, 0) ?? 0;
            return /* @__PURE__ */ c.jsx(
              ae,
              {
                "data-pack": X,
                "data-testid": `font-pack-${X}`,
                className: "font-pack-button",
                variant: "default",
                disabled: ce.length === 0,
                onClick: () => W(X),
                children: /* @__PURE__ */ c.jsxs(ge, { gap: "xs", align: "stretch", children: [
                  /* @__PURE__ */ c.jsx("strong", { children: b("fonts.namedPackTitle", { pack: X }) }),
                  /* @__PURE__ */ c.jsx(te, { component: "span", size: "xs", c: "dimmed", children: ce.length ? b("fonts.namedPackDownload", { names: or(K), bytes: bu(we) }) : b("fonts.namedPackInstalled", { names: or(K) }) }),
                  /* @__PURE__ */ c.jsx(Ne, { gap: "xs", wrap: "wrap", className: "font-pack-samples", children: K.map((me) => {
                    const Ee = r.filter((H) => H.family === me).find((H) => H.weight === 400 && H.style === "normal") ?? r.find((H) => H.family === me), re = h[me], q = Ee ? hi(Ee) : re ? `/catalogue-specimens/${re.src.replace(/^\.\//u, "")}` : null;
                    return /* @__PURE__ */ c.jsxs("span", { className: "font-pack-family", children: [
                      /* @__PURE__ */ c.jsx(te, { component: "span", size: "xs", fw: 700, className: "font-pack-family-name", children: me }),
                      $ && q ? /* @__PURE__ */ c.jsx(
                        wu,
                        {
                          url: q,
                          unavailable: Ee ? "fonts.previewUnavailable" : "fonts.cataloguePreviewUnavailable",
                          generation: P + O
                        }
                      ) : q ? null : /* @__PURE__ */ c.jsx("span", { className: "font-specimen-status", children: b("fonts.cataloguePreviewUnavailable") })
                    ] }, me);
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
        children: b("fonts.importFile")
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
    /* @__PURE__ */ c.jsx("div", { id: "font-feedback", "data-testid": "font-feedback", className: "font-feedback", "aria-live": "polite", children: d.map((X, K) => /* @__PURE__ */ c.jsx("p", { children: X }, `${K}-${X}`)) })
  ] });
}
function d0(e, t) {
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
  return Ue("font-manager", t, /* @__PURE__ */ c.jsx(u0, { host: e, controller: n })), {
    reload: () => n.reload(),
    focusInstall: () => n.focusInstall(),
    hasFamilies: () => n.hasFamilies(),
    releaseSamples: () => n.releaseSamples()
  };
}
class f0 {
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
const p0 = [
  { size: "1080x1080", width: 1080, height: 1080, label: "common.square" },
  { size: "1920x1080", width: 1920, height: 1080, label: "common.landscape" },
  { size: "1080x1350", width: 1080, height: 1350, label: "common.portrait" },
  { size: "1080x1920", width: 1080, height: 1920, label: "common.story" }
];
function h0({
  host: e,
  controller: t
}) {
  const [n, o] = f.useState(!1), [r, s] = f.useState(""), [a, i] = f.useState(1080), [l, u] = f.useState(1080), [d, m] = f.useState("#ffffff"), [p, g] = f.useState("1080x1080"), [h, v] = f.useState(!1);
  _e(), f.useEffect(() => (t.current = () => {
    s(""), i(1080), u(1080), m("#ffffff"), g("1080x1080"), o(!0);
  }, () => {
    t.current = null;
  }), [t]);
  async function x(w) {
    w.preventDefault();
    const k = r.trim(), C = Number(a), j = Number(l);
    if (!(!k || !Number.isFinite(C) || !Number.isFinite(j)) && !(C <= 0 || j <= 0 || h)) {
      v(!0);
      try {
        await e.create(k, C, j, d) && o(!1);
      } finally {
        v(!1);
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
      title: b("dialogs.newProjectTitle"),
      centered: !0,
      size: "lg",
      children: /* @__PURE__ */ c.jsx("form", { id: "new-project-form", onSubmit: (w) => {
        x(w);
      }, children: /* @__PURE__ */ c.jsxs(ge, { gap: "md", children: [
        /* @__PURE__ */ c.jsx(
          et,
          {
            id: "new-project-name",
            label: b("common.name"),
            placeholder: b("dialogs.projectNamePlaceholder"),
            value: r,
            onChange: (w) => s(w.currentTarget.value),
            autoComplete: "off",
            required: !0,
            "data-autofocus": !0
          }
        ),
        /* @__PURE__ */ c.jsxs(ge, { gap: "xs", children: [
          /* @__PURE__ */ c.jsx(te, { fw: 600, children: b("canvas.label") }),
          /* @__PURE__ */ c.jsx(Ds, { id: "canvas-presets", cols: { base: 2, sm: 4 }, children: p0.map((w) => /* @__PURE__ */ c.jsx(
            ae,
            {
              type: "button",
              "data-size": w.size,
              variant: p === w.size ? "light" : "default",
              onClick: () => {
                i(w.width), u(w.height), g(w.size);
              },
              children: b(w.label)
            },
            w.size
          )) })
        ] }),
        /* @__PURE__ */ c.jsxs(Ne, { grow: !0, align: "start", children: [
          /* @__PURE__ */ c.jsx(
            Io,
            {
              id: "new-project-width",
              label: b("common.width"),
              value: a,
              onChange: (w) => {
                i(w), g("");
              },
              min: 1,
              allowDecimal: !1,
              required: !0
            }
          ),
          /* @__PURE__ */ c.jsx(
            Io,
            {
              id: "new-project-height",
              label: b("common.height"),
              value: l,
              onChange: (w) => {
                u(w), g("");
              },
              min: 1,
              allowDecimal: !1,
              required: !0
            }
          ),
          /* @__PURE__ */ c.jsx(
            Br,
            {
              id: "new-project-background",
              label: b("common.background"),
              value: d,
              onChange: m,
              format: "hex",
              required: !0
            }
          )
        ] }),
        /* @__PURE__ */ c.jsxs(Ne, { justify: "flex-end", children: [
          /* @__PURE__ */ c.jsx(ae, { id: "new-project-cancel", type: "button", variant: "default", onClick: () => o(!1), children: b("common.cancel") }),
          /* @__PURE__ */ c.jsx(ae, { id: "create-project-confirm", type: "submit", loading: h, children: b("dialogs.createProject") })
        ] })
      ] }) })
    }
  );
}
function m0(e) {
  const t = document.getElementById("new-project-dialog-mount");
  if (!t) throw new Error("missing element #new-project-dialog-mount");
  const n = { current: null };
  return Ue("project-create", t, /* @__PURE__ */ c.jsx(h0, { host: e, controller: n })), { open: () => n.current?.() };
}
function g0({ controller: e }) {
  const [t, n] = f.useState(null), [o, r] = f.useState(!1);
  _e();
  const [s, a] = f.useState(""), i = f.useRef(null), l = f.useRef(null), u = f.useRef(null), d = f.useCallback(() => {
    r(!1), n(null), a("");
  }, []), m = f.useCallback((g) => {
    g.preventDefault();
    const h = i.current;
    if (!h?.reportValidity()) return;
    const v = h.value.trim();
    if (!v) return;
    const x = t?.submit;
    d(), x?.(v);
  }, [d, t]), p = f.useCallback((g) => {
    n(g), a(""), r(!0);
  }, []);
  return e.open = p, /* @__PURE__ */ c.jsxs(
    ct,
    {
      id: "name-dialog",
      "data-state": o ? "open" : "closed",
      opened: o,
      onClose: d,
      title: t ? b(t.titleKey) : b("dialogs.nameItem"),
      centered: !0,
      size: "min(32rem, calc(100vw - 2rem))",
      padding: "lg",
      trapFocus: !0,
      closeOnEscape: !0,
      closeOnClickOutside: !1,
      returnFocus: !0,
      keepMounted: !0,
      keepMountedMode: "display-none",
      closeButtonProps: { "aria-label": b("common.close") },
      onEnterTransitionEnd: () => i.current?.focus(),
      ref: (g) => {
        g && Object.defineProperty(g, "open", {
          configurable: !0,
          get: () => o
        });
      },
      children: [
        /* @__PURE__ */ c.jsx(te, { component: "p", size: "xs", fw: 600, mb: "xs", style: { letterSpacing: "0.08em" }, children: b("dialogs.documentSetup") }),
        /* @__PURE__ */ c.jsxs(
          "form",
          {
            ref: l,
            onSubmit: m,
            onKeyDown: (g) => {
              g.key === "Enter" && (g.preventDefault(), l.current && u.current && l.current.requestSubmit(u.current));
            },
            children: [
              /* @__PURE__ */ c.jsx(
                et,
                {
                  id: "name-dialog-input",
                  ref: i,
                  label: /* @__PURE__ */ c.jsx("span", { id: "name-dialog-label", children: t ? b(t.labelKey) : b("common.name") }),
                  value: s,
                  onChange: (g) => a(g.currentTarget.value),
                  autoComplete: "off",
                  maxLength: 80,
                  required: !0,
                  autoFocus: !0
                }
              ),
              /* @__PURE__ */ c.jsxs(Vn, { justify: "flex-end", gap: "sm", mt: "lg", children: [
                /* @__PURE__ */ c.jsx(ae, { type: "button", variant: "default", onClick: d, children: b("common.cancel") }),
                /* @__PURE__ */ c.jsx(ae, { id: "name-dialog-confirm", ref: u, type: "submit", children: t ? b(t.confirmKey) : b("common.save") })
              ] })
            ]
          }
        )
      ]
    }
  );
}
function v0() {
  const e = window.document.createElement("div");
  e.dataset.island = "name-prompt", window.document.body.append(e);
  const t = {};
  Ue("name-prompt", e, /* @__PURE__ */ c.jsx(g0, { controller: t }));
  const n = t.open;
  if (!n) throw new Error("Mantine name prompt failed to mount");
  return {
    request(o, r, s, a) {
      n({ titleKey: o, labelKey: r, confirmKey: s, submit: a });
    }
  };
}
const y0 = {
  chart: "generated.kindChart",
  table: "generated.kindTable",
  qr: "generated.kindQr"
}, Gp = {
  bar: "generated.typeBar",
  column: "generated.typeColumn",
  line: "generated.typeLine",
  area: "generated.typeArea",
  pie: "generated.typePie",
  donut: "generated.typeDonut",
  scatter: "generated.typeScatter"
};
function xu(e) {
  return e === "qr" ? "data" : "csv";
}
function b0({ controller: e }) {
  _e();
  const [t, n] = f.useState(null), [o, r] = f.useState(!1), [s, a] = f.useState("chart"), [i, l] = f.useState("csv"), [u, d] = f.useState("bar"), [m, p] = f.useState(""), [g, h] = f.useState(null), [v, x] = f.useState(""), [w, k] = f.useState(""), [C, j] = f.useState(null), [R, P] = f.useState(!1), I = f.useCallback(() => {
    r(!1), n(null), j(null), P(!1);
  }, []);
  e.open = (_) => {
    n(_), a(_.kind), l(_.mode === "replace" ? "json" : xu(_.kind)), d("bar"), p(""), h(null), x(_.spec), k(""), j(null), P(!1), r(!0);
  };
  const y = async () => {
    if (i === "json") {
      let F;
      try {
        F = JSON.parse(v);
      } catch {
        throw new Error(b("generated.invalidJson"));
      }
      if (!F || typeof F != "object" || Array.isArray(F))
        throw new Error(b("generated.invalidJson"));
      return { spec: { ...F, kind: s } };
    }
    if (i === "data") {
      if (!w) throw new Error(b("generated.dataRequired"));
      return { spec: { kind: "qr", data: w } };
    }
    if (!g) throw new Error(b("generated.fileRequired"));
    const _ = await g.text();
    return s === "chart" ? { csv: { kind: "chart", chartType: u, text: _, ...m.trim() ? { title: m.trim() } : {} } } : { csv: { kind: "table", text: _ } };
  }, A = async (_) => {
    if (_.preventDefault(), !t || R) return;
    j(null);
    let F;
    try {
      F = await y();
    } catch (B) {
      j(B instanceof Error ? B.message : String(B));
      return;
    }
    P(!0);
    try {
      await t.submit(F), I();
    } catch (B) {
      P(!1), j(B instanceof Error ? B.message : String(B));
    }
  }, O = t?.mode === "replace", $ = s === "qr" ? [{ value: "data", label: b("generated.sourceData") }, { value: "json", label: b("generated.sourceJson") }] : [{ value: "csv", label: b("generated.sourceCsv") }, { value: "json", label: b("generated.sourceJson") }];
  return /* @__PURE__ */ c.jsx(
    ct,
    {
      id: "generated-dialog",
      "data-state": o ? "open" : "closed",
      opened: o,
      onClose: I,
      title: b(O ? "generated.replaceTitle" : "generated.insertTitle"),
      centered: !0,
      size: "min(36rem, calc(100vw - 2rem))",
      padding: "lg",
      trapFocus: !0,
      closeOnEscape: !0,
      closeOnClickOutside: !1,
      returnFocus: !0,
      keepMounted: !0,
      keepMountedMode: "display-none",
      closeButtonProps: { "aria-label": b("common.close") },
      children: /* @__PURE__ */ c.jsx("form", { onSubmit: (_) => {
        A(_);
      }, children: /* @__PURE__ */ c.jsxs(ge, { gap: "sm", children: [
        O ? null : /* @__PURE__ */ c.jsx(
          Zn,
          {
            id: "generated-kind",
            fullWidth: !0,
            value: s,
            onChange: (_) => {
              const F = _;
              a(F), l(xu(F)), j(null);
            },
            data: ["chart", "table", "qr"].map((_) => ({ value: _, label: b(y0[_]) }))
          }
        ),
        O ? null : /* @__PURE__ */ c.jsx(
          Zn,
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
            ea,
            {
              id: "generated-csv",
              label: b("generated.csvFile"),
              description: b(s === "chart" ? "generated.csvChartHint" : "generated.csvTableHint"),
              accept: ".csv,text/csv",
              value: g,
              onChange: h,
              clearable: !0
            }
          ),
          s === "chart" ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
            /* @__PURE__ */ c.jsx(
              Jn,
              {
                id: "generated-chart-type",
                label: b("generated.chartType"),
                value: u,
                onChange: (_) => d(_.currentTarget.value),
                data: $p.map((_) => ({ value: _, label: b(Gp[_]) }))
              }
            ),
            /* @__PURE__ */ c.jsx(
              et,
              {
                id: "generated-title",
                label: b("generated.chartTitle"),
                value: m,
                onChange: (_) => p(_.currentTarget.value),
                maxLength: 200
              }
            )
          ] }) : null
        ] }) : null,
        i === "data" ? /* @__PURE__ */ c.jsx(
          et,
          {
            id: "generated-qr-data",
            label: b("generated.qrData"),
            description: b("generated.qrDataHint"),
            value: w,
            onChange: (_) => k(_.currentTarget.value),
            autoComplete: "off"
          }
        ) : null,
        i === "json" ? /* @__PURE__ */ c.jsx(
          Gn,
          {
            id: "generated-spec",
            label: b("generated.specJson"),
            description: b("generated.specJsonHint"),
            value: v,
            onChange: (_) => x(_.currentTarget.value),
            autosize: !0,
            minRows: 8,
            maxRows: 18,
            styles: { input: { fontFamily: "var(--mantine-font-family-monospace)", fontSize: "0.8rem" } }
          }
        ) : null,
        C ? /* @__PURE__ */ c.jsx(Ks, { id: "generated-error", color: "red", variant: "light", children: C }) : null,
        /* @__PURE__ */ c.jsxs(Vn, { justify: "flex-end", gap: "sm", mt: "sm", children: [
          /* @__PURE__ */ c.jsx(ae, { type: "button", variant: "default", onClick: I, children: b("common.cancel") }),
          /* @__PURE__ */ c.jsx(ae, { id: "generated-confirm", type: "submit", loading: R, children: b(O ? "generated.replaceConfirm" : "generated.insertConfirm") })
        ] })
      ] }) })
    }
  );
}
function w0() {
  const e = window.document.createElement("div");
  e.dataset.island = "generated-dialog", window.document.body.append(e);
  const t = {};
  Ue("generated-dialog", e, /* @__PURE__ */ c.jsx(b0, { controller: t }));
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
function x0(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function S0({ controller: e }) {
  const { colorScheme: t, setColorScheme: n } = Gm(), [o, r] = f.useState(!1), [s, a] = f.useState("settings-agents");
  _e();
  const i = f.useRef(null), l = f.useRef(null), u = f.useRef(null);
  function d(g = "settings-agents", h) {
    a(g), h && (i.current && (i.current.checked = h.follow), l.current && (l.current.value = h.language)), r(!0);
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
  return /* @__PURE__ */ c.jsx(ct, { ref: u, id: "settings-dialog", "data-state": o ? "open" : "closed", opened: o, onClose: m, title: null, withCloseButton: !1, centered: !0, size: "xl", withinPortal: !1, keepMounted: !0, keepMountedMode: "display-none", children: /* @__PURE__ */ c.jsx("form", { id: "settings-form", onSubmit: p, children: /* @__PURE__ */ c.jsxs(ge, { gap: "md", children: [
    /* @__PURE__ */ c.jsxs(Ne, { justify: "space-between", align: "flex-start", children: [
      /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsx(te, { size: "xs", c: "dimmed", children: b("settings.preferences") }),
        /* @__PURE__ */ c.jsx(te, { component: "h2", fw: 700, children: b("settings.openButton") })
      ] }),
      /* @__PURE__ */ c.jsx(ae, { id: "settings-close", type: "submit", value: "cancel", variant: "subtle", title: b("common.close"), "aria-label": b("common.close"), children: "×" })
    ] }),
    /* @__PURE__ */ c.jsxs(Ae, { value: s, onChange: (g) => a(g), variant: "separated", keepMounted: !0, keepMountedMode: "display-none", children: [
      /* @__PURE__ */ c.jsxs(Ae.Item, { id: "settings-agents", className: "settings-section", value: "settings-agents", children: [
        /* @__PURE__ */ c.jsx(Ae.Control, { children: /* @__PURE__ */ c.jsxs(Ne, { gap: "sm", children: [
          /* @__PURE__ */ c.jsx("i", { className: "ph ph-robot", "aria-hidden": "true" }),
          /* @__PURE__ */ c.jsxs(ge, { gap: 0, children: [
            /* @__PURE__ */ c.jsx(te, { size: "xs", c: "dimmed", children: b("settings.collaboration") }),
            /* @__PURE__ */ c.jsx(te, { id: "settings-agents-heading", fw: 600, children: b("settings.aiAgents") })
          ] })
        ] }) }),
        /* @__PURE__ */ c.jsx(Ae.Panel, { children: /* @__PURE__ */ c.jsxs(ge, { gap: "sm", children: [
          /* @__PURE__ */ c.jsx(ae, { id: "agents", type: "button", leftSection: /* @__PURE__ */ c.jsx("i", { className: "ph ph-plugs-connected", "aria-hidden": "true" }), children: b("agents.dialogTitle") }),
          /* @__PURE__ */ c.jsx(Qt, { id: "setting-follow", ref: i, defaultChecked: !0, label: b("agents.followChanges") }),
          /* @__PURE__ */ c.jsx(te, { size: "sm", c: "dimmed", children: b("agents.followHint") })
        ] }) })
      ] }),
      /* @__PURE__ */ c.jsxs(Ae.Item, { id: "settings-document", className: "settings-section", value: "settings-document", children: [
        /* @__PURE__ */ c.jsx(Ae.Control, { children: /* @__PURE__ */ c.jsxs(Ne, { gap: "sm", children: [
          /* @__PURE__ */ c.jsx("i", { className: "ph ph-file", "aria-hidden": "true" }),
          /* @__PURE__ */ c.jsxs(ge, { gap: 0, children: [
            /* @__PURE__ */ c.jsx(te, { size: "xs", c: "dimmed", children: b("settings.project") }),
            /* @__PURE__ */ c.jsx(te, { id: "settings-document-heading", fw: 600, children: b("settings.projectActions") })
          ] })
        ] }) }),
        /* @__PURE__ */ c.jsx(Ae.Panel, { children: /* @__PURE__ */ c.jsxs(ge, { gap: "sm", children: [
          /* @__PURE__ */ c.jsx(ae, { id: "rename-project", type: "button", variant: "default", disabled: !0, leftSection: /* @__PURE__ */ c.jsx("i", { className: "ph ph-pencil-simple", "aria-hidden": "true" }), children: b("projects.renameButton") }),
          /* @__PURE__ */ c.jsx(ae, { id: "duplicate-project", type: "button", variant: "default", disabled: !0, leftSection: /* @__PURE__ */ c.jsx("i", { className: "ph ph-copy", "aria-hidden": "true" }), children: b("projects.duplicateButton") }),
          /* @__PURE__ */ c.jsx(ae, { id: "reload", type: "button", variant: "default", disabled: !0, leftSection: /* @__PURE__ */ c.jsx("i", { className: "ph ph-arrows-clockwise", "aria-hidden": "true" }), children: b("projects.reloadButton") }),
          /* @__PURE__ */ c.jsx(ae, { id: "delete-project", type: "button", color: "red", variant: "light", disabled: !0, leftSection: /* @__PURE__ */ c.jsx("i", { className: "ph ph-trash", "aria-hidden": "true" }), children: b("projects.deleteButton") })
        ] }) })
      ] }),
      /* @__PURE__ */ c.jsxs(Ae.Item, { id: "settings-fonts", className: "settings-section", value: "settings-fonts", children: [
        /* @__PURE__ */ c.jsx(Ae.Control, { children: /* @__PURE__ */ c.jsxs(Ne, { gap: "sm", children: [
          /* @__PURE__ */ c.jsx("i", { className: "ph ph-text-aa", "aria-hidden": "true" }),
          /* @__PURE__ */ c.jsxs(ge, { gap: 0, children: [
            /* @__PURE__ */ c.jsx(te, { size: "xs", c: "dimmed", children: b("settings.workspace") }),
            /* @__PURE__ */ c.jsx(te, { id: "settings-fonts-heading", fw: 600, children: b("toolbar.fontsButton") })
          ] })
        ] }) }),
        /* @__PURE__ */ c.jsx(Ae.Panel, { children: /* @__PURE__ */ c.jsxs(ge, { gap: "sm", children: [
          /* @__PURE__ */ c.jsx(te, { className: "hint", size: "sm", c: "dimmed", children: b("fonts.settingsHint") }),
          /* @__PURE__ */ c.jsx(ae, { id: "settings-fonts-open", type: "button", variant: "default", leftSection: /* @__PURE__ */ c.jsx("i", { className: "ph ph-arrow-square-out", "aria-hidden": "true" }), children: b("fonts.openTools") })
        ] }) })
      ] }),
      /* @__PURE__ */ c.jsxs(Ae.Item, { id: "settings-application", className: "settings-section", value: "settings-application", children: [
        /* @__PURE__ */ c.jsx(Ae.Control, { children: /* @__PURE__ */ c.jsxs(Ne, { gap: "sm", children: [
          /* @__PURE__ */ c.jsx("i", { className: "ph ph-gear-six", "aria-hidden": "true" }),
          /* @__PURE__ */ c.jsxs(ge, { gap: 0, children: [
            /* @__PURE__ */ c.jsx(te, { size: "xs", c: "dimmed", children: b("settings.application") }),
            /* @__PURE__ */ c.jsx(te, { id: "settings-application-heading", fw: 600, children: b("settings.updatesControl") })
          ] })
        ] }) }),
        /* @__PURE__ */ c.jsx(Ae.Panel, { children: /* @__PURE__ */ c.jsxs(ge, { gap: "sm", children: [
          /* @__PURE__ */ c.jsx(Jn, { id: "setting-language", ref: l, label: /* @__PURE__ */ c.jsx("span", { "data-i18n": "settings.languageLabel", children: b("settings.languageLabel") }), defaultValue: "en", data: [
            { value: "en", label: b("settings.languageEnglish") },
            { value: "fr", label: b("settings.languageFrench") },
            { value: "de", label: b("settings.languageGerman") }
          ] }),
          /* @__PURE__ */ c.jsx(
            At.Wrapper,
            {
              id: "setting-appearance-wrapper",
              label: b("settings.appearance"),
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
                  onChange: (g) => {
                    g === "system" ? n("auto") : (g === "light" || g === "dark") && n(g);
                  },
                  data: [
                    { value: "system", label: b("settings.appearanceSystem") },
                    { value: "light", label: b("settings.appearanceLight") },
                    { value: "dark", label: b("settings.appearanceDark") }
                  ]
                }
              )
            }
          ),
          /* @__PURE__ */ c.jsx(Qt, { id: "setting-update-check", label: b("updates.dailyCheckSetting") }),
          /* @__PURE__ */ c.jsxs(te, { size: "sm", c: "dimmed", children: [
            b("updates.dailyCheckBeforeCommand"),
            " ",
            /* @__PURE__ */ c.jsx("code", { children: "assemblash upgrade" }),
            b("updates.dailyCheckAfterCommand")
          ] }),
          /* @__PURE__ */ c.jsx(te, { id: "update-note", component: "p", size: "sm", c: "dimmed", hidden: !0, "aria-live": "polite" }),
          /* @__PURE__ */ c.jsxs(ge, { id: "setting-program", gap: 2, children: [
            /* @__PURE__ */ c.jsxs(te, { size: "sm", children: [
              /* @__PURE__ */ c.jsx("span", { "data-i18n": "settings.version", children: b("settings.version") }),
              " ",
              /* @__PURE__ */ c.jsx("code", { id: "setting-version" })
            ] }),
            /* @__PURE__ */ c.jsxs(te, { size: "sm", children: [
              /* @__PURE__ */ c.jsx("span", { "data-i18n": "settings.executable", children: b("settings.executable") }),
              " ",
              /* @__PURE__ */ c.jsx("code", { id: "setting-executable", style: { wordBreak: "break-all" } })
            ] })
          ] }),
          /* @__PURE__ */ c.jsx(ae, { id: "shutdown", type: "button", color: "red", variant: "light", hidden: !0, leftSection: /* @__PURE__ */ c.jsx("i", { className: "ph ph-power", "aria-hidden": "true" }), children: b("app.stop") })
        ] }) })
      ] })
    ] })
  ] }) }) });
}
function C0() {
  const e = x0("settings-dialog-mount"), t = { current: null };
  return Ue("settings", e, /* @__PURE__ */ c.jsx(S0, { controller: t })), {
    open: (n, o) => t.current?.open(n, o),
    close: () => t.current?.close(),
    isOpen: () => t.current?.isOpen() ?? !1
  };
}
function j0(e, t) {
  const n = new Set(t), o = e.filter((a) => !n.has(a)), r = e.findIndex((a) => n.has(a)), s = r < 0 ? o.length : e.slice(0, r).filter((a) => !n.has(a)).length;
  return [...o.slice(0, s), ...t, ...o.slice(s)];
}
const Es = 64;
class k0 {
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
    if (this.entries.length >= Es) throw new RangeError(`at most ${Es} tabs`);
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
function E0(e) {
  const t = { projects: [], active: null };
  if (!e || typeof e != "object" || Array.isArray(e)) return t;
  const n = e.projects;
  if (!Array.isArray(n)) return t;
  const o = [];
  for (const s of n)
    if (!(typeof s != "string" || s.length === 0 || o.includes(s)) && (o.push(s), o.length === Es))
      break;
  const r = e.active;
  return {
    projects: o,
    active: typeof r == "string" && o.includes(r) ? r : o[0] ?? null
  };
}
function R0(e, t) {
  const n = t.trim().toLocaleLowerCase();
  return e.filter((o) => !n || o.toLocaleLowerCase().includes(n));
}
function N0(e, t, n = Es) {
  if (e.length === 0) return { kind: "empty" };
  const o = e.filter((r) => !t.includes(r));
  return t.length + o.length > n ? { kind: "tooMany", count: e.length, max: n } : { kind: "open", pages: [...e], toOpen: o, order: j0(t, e) };
}
const Va = {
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
function P0({ host: e, controller: t, boundary: n }) {
  const [o, r] = f.useState({
    projects: [],
    query: "",
    currentProject: null,
    unreadable: []
  }), [s, a] = f.useState(""), i = f.useRef(""), [l, u] = f.useState(b("projects.searchPlaceholder")), [d, m] = f.useState(!1), [p, g] = f.useState(-1), [h, v] = f.useState(t.pageSets), x = _e(), w = f.useRef(null), k = f.useRef(!1), C = f.useRef(void 0), j = f.useRef(o);
  j.current = o, f.useEffect(() => (t.setProjects = (N) => {
    if (j.current = N, r(N), g(-1), !N.query) {
      const M = N.currentProject ? N.projects.find((z) => z.id === N.currentProject) : void 0;
      u(M?.name ?? M?.id ?? (N.projects.length ? b("projects.searchPlaceholder") : b("projects.none")));
    }
  }, t.setCurrentProject = (N) => {
    const M = j.current, z = { ...M, currentProject: N };
    j.current = z, r(z);
    const D = N ? M.projects.find((L) => L.id === N) : void 0;
    u(D?.name ?? D?.id ?? (M.projects.length ? b("projects.searchPlaceholder") : b("projects.none")));
  }, t.setPageSets = (N) => v(N), v(t.pageSets), t.focus = () => w.current?.focus(), t.setOpen = (N) => {
    m((M) => {
      const z = N ?? !M;
      return z && !M && (k.current = !0), z;
    }), N === !1 && g(-1);
  }, () => {
    window.clearTimeout(C.current), t.setProjects = () => {
    }, t.setCurrentProject = () => {
    }, t.setPageSets = () => {
    }, t.focus = () => {
    }, t.setOpen = () => {
    };
  }), [t]), f.useEffect(() => {
    e.openChanged?.(d), d && k.current && w.current?.focus(), k.current = !1;
  }, [d]), f.useEffect(() => {
    if (s) return;
    const N = o.currentProject ? o.projects.find((M) => M.id === o.currentProject) : void 0;
    u(N?.name ?? N?.id ?? (o.projects.length ? b("projects.searchPlaceholder") : b("projects.none")));
  }, [x]), f.useEffect(() => {
    const N = (M) => {
      (!(M.target instanceof Node) || !n.contains(M.target)) && (m(!1), g(-1));
    };
    return document.addEventListener("pointerdown", N), () => document.removeEventListener("pointerdown", N);
  }, [n]);
  function R(N) {
    m(N), N || g(-1);
  }
  function P(N) {
    const M = { ...j.current, currentProject: N.id };
    j.current = M, r(M), u(N.name ?? N.id), i.current = "", a(""), w.current && (w.current.value = ""), w.current?.blur(), R(!1), e.openProject(N.id);
  }
  function I(N) {
    i.current = N, a(N), window.clearTimeout(C.current), C.current = window.setTimeout(() => e.search(N.trim()), 150);
  }
  function y(N) {
    i.current = "", a(""), w.current && (w.current.value = ""), w.current?.blur(), R(!1), e.openPageSet(N);
  }
  const A = R0(h, s), O = o.projects.length + A.length, $ = (N) => N < o.projects.length ? `project-option-${N}` : `page-set-option-${N - o.projects.length}`;
  function _(N) {
    if (d || R(!0), O === 0) return;
    const M = N > 0 ? 0 : O - 1, z = p < 0 ? M : Math.max(0, Math.min(O - 1, p + N));
    g(z), window.requestAnimationFrame(() => {
      document.getElementById($(z))?.scrollIntoView({ block: "nearest" });
    });
  }
  const F = s.trim().toLocaleLowerCase(), B = o.unreadable.filter((N) => !F || N.id.toLocaleLowerCase().includes(F)), V = o.projects.length === 0 && A.length === 0 && B.length === 0 ? o.query ? b("projects.noMatching") : b("projects.none") : "", T = d && p >= 0 && p < O ? $(p) : void 0;
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx("i", { className: "ph ph-magnifying-glass", "aria-hidden": "true" }),
    /* @__PURE__ */ c.jsx(
      et,
      {
        id: "project-search",
        "data-current-project": o.currentProject ?? "",
        ref: w,
        type: "search",
        autoComplete: "off",
        defaultValue: "",
        placeholder: l,
        "aria-label": b("projects.searchPlaceholder"),
        "aria-controls": "project-options",
        "aria-expanded": d,
        "aria-autocomplete": "list",
        "aria-activedescendant": T,
        role: "combobox",
        onChange: (N) => I(N.currentTarget.value),
        onFocus: () => R(!0),
        onKeyDown: (N) => {
          if (N.key === "ArrowDown" || N.key === "ArrowUp") {
            N.preventDefault(), _(N.key === "ArrowDown" ? 1 : -1);
            return;
          }
          if (N.key === "Escape") {
            R(!1);
            return;
          }
          if (N.key !== "Enter") return;
          const M = w.current?.value ?? i.current;
          M !== i.current && (i.current = M, a(M));
          const z = p >= o.projects.length ? A[p - o.projects.length] : void 0;
          if (z) {
            N.preventDefault(), y(z);
            return;
          }
          const D = o.projects[p], L = M.trim().toLocaleLowerCase(), W = o.projects.find(
            (J) => J.id.toLocaleLowerCase() === L || (J.name ?? J.id).toLocaleLowerCase() === L
          ) ?? D;
          W && (N.preventDefault(), P(W));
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
        "aria-label": b("projects.showButton"),
        "aria-controls": "project-options",
        "aria-expanded": d,
        onClick: () => {
          const N = !d;
          N && (k.current = !0), R(N);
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
        "aria-label": b("projects.optionsLabel"),
        hidden: !d,
        children: [
          o.projects.map((N, M) => /* @__PURE__ */ c.jsxs(
            ae,
            {
              id: `project-option-${M}`,
              className: `project-option${M === p ? " active" : ""}`,
              styles: Va,
              type: "button",
              variant: "subtle",
              title: N.name ?? N.id,
              "data-project-id": N.id,
              role: "option",
              "aria-selected": N.id === o.currentProject,
              onClick: () => P(N),
              children: [
                /* @__PURE__ */ c.jsx("strong", { children: N.name ?? N.id }),
                /* @__PURE__ */ c.jsx(
                  "span",
                  {
                    className: "project-option-count",
                    "data-i18n-count": "projects.layerCount",
                    "data-count": String(N.layers),
                    children: Et("projects.layerCount", N.layers)
                  }
                )
              ]
            },
            N.id
          )),
          B.map((N) => /* @__PURE__ */ c.jsxs(
            ae,
            {
              className: "project-option project-option-unreadable",
              styles: Va,
              type: "button",
              variant: "subtle",
              disabled: !0,
              title: N.reason,
              "data-unreadable-project": N.id,
              role: "option",
              "aria-disabled": "true",
              "aria-selected": !1,
              children: [
                /* @__PURE__ */ c.jsx("strong", { children: N.id }),
                /* @__PURE__ */ c.jsx("span", { className: "project-option-count", children: b("projects.unreadable") })
              ]
            },
            `unreadable:${N.id}`
          )),
          A.length > 0 ? /* @__PURE__ */ c.jsx("p", { className: "project-options-heading", role: "presentation", children: b("pageSets.heading") }) : null,
          A.map((N, M) => /* @__PURE__ */ c.jsxs(
            ae,
            {
              id: `page-set-option-${M}`,
              className: `project-option page-set-option${o.projects.length + M === p ? " active" : ""}`,
              styles: Va,
              type: "button",
              variant: "subtle",
              title: b("pageSets.openLabel", { set: N }),
              "data-page-set": N,
              role: "option",
              "aria-selected": !1,
              onClick: () => y(N),
              children: [
                /* @__PURE__ */ c.jsxs("strong", { children: [
                  /* @__PURE__ */ c.jsx("i", { className: "ph ph-files", "aria-hidden": "true" }),
                  " ",
                  N
                ] }),
                /* @__PURE__ */ c.jsx("span", { className: "project-option-count", children: b("pageSets.option") })
              ]
            },
            `set:${N}`
          )),
          V ? /* @__PURE__ */ c.jsx("p", { className: "project-options-empty", children: V }) : null
        ]
      }
    )
  ] });
}
function T0(e, t) {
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
    /* @__PURE__ */ c.jsx(
      P0,
      {
        host: e,
        controller: n,
        boundary: t.closest(".project-control") ?? t
      }
    )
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
    setOpen: (s) => n.setOpen(s),
    destroy: o
  };
}
function A0(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function Su(e) {
  return e.kind ?? "text";
}
const M0 = 384;
function I0({ host: e, projectController: t }) {
  const [n, o] = f.useState([]), [r, s] = f.useState(() => /* @__PURE__ */ new Map()), [a, i] = f.useState([]), [l, u] = f.useState(""), [d, m] = f.useState([]), [p, g] = f.useState(!1), [h, v] = f.useState(!1);
  _e();
  const [x, w] = f.useState(null), k = f.useRef([]), C = f.useRef(p);
  C.current = p;
  const j = f.useRef(null), R = f.useRef(null);
  function P() {
    for (const T of k.current) URL.revokeObjectURL(T);
    k.current = [];
  }
  function I() {
    const T = {};
    for (const N of n) {
      const M = r.get(N.name);
      M && (T[N.name] = M);
    }
    return T;
  }
  function y(T, N) {
    s((M) => new Map(M).set(T, N));
  }
  async function A(T, N) {
    P(), m([]);
    const M = N.previews;
    if (M && M.length === N.variants.length) {
      m(N.variants.map((D, L) => ({ variant: D, url: M[L] ?? "" })));
      return;
    }
    const z = await Promise.all(N.variants.map(async (D) => {
      const L = await Qn(pi(T, D.name));
      return k.current.push(L), { variant: D, url: L };
    }));
    m(z);
  }
  async function O(T) {
    await e.guard(b("templates.downloadButton"), async () => {
      const N = e.project();
      if (!N) return;
      const M = URL.createObjectURL(await Xo(pi(N, T))), z = document.createElement("a");
      z.href = M, z.download = `${T}.png`, z.click(), setTimeout(() => URL.revokeObjectURL(M), 1e3);
    });
  }
  async function $(T, N) {
    await e.guard(T, async () => {
      const M = e.project();
      if (!M) return;
      const z = await mx(M, N, 1, M0);
      await A(M, z), e.say(Et("templates.renderedCount", z.variants.length, {
        what: T,
        version: je(z.templateVersion)
      }));
    });
  }
  async function _(T = null) {
    const N = e.project();
    if (s(/* @__PURE__ */ new Map()), i([]), u(""), P(), m([]), !N) {
      o([]), C.current = !1, g(!1);
      return;
    }
    const M = await hx(N), z = M.isTemplate ? M.slots : [];
    o(z), C.current = z.length > 0, g(z.length > 0);
    const D = /* @__PURE__ */ new Map();
    for (const L of z)
      Su(L) === "color" && D.set(L.name, "#000000");
    if (T) {
      for (const [L, U] of T.values)
        z.some((W) => W.name === L) && D.set(L, U);
      i([...T.batch]), u(T.variantName);
    }
    s(D);
  }
  f.useLayoutEffect(() => {
    t.current = {
      projectChanged: _,
      draft: () => ({ values: new Map(r), batch: [...a], variantName: l }),
      setOpen: v,
      isVisible: () => C.current
    };
  }), f.useEffect(() => () => {
    t.current = null, P();
  }, [t]);
  async function F(T) {
    const N = T.currentTarget.files?.[0];
    T.currentTarget.value = "", N && await e.guard(b("templates.loadValues"), async () => {
      if (N.name.toLowerCase().endsWith(".csv")) {
        const D = e.project();
        if (!D) return;
        const L = await px(D, await N.text());
        i(L), e.say(Et("templates.loadedVariants", L.length, { file: N.name }));
        return;
      }
      const M = JSON.parse(await N.text());
      if (!Array.isArray(M)) throw new Error(b("templates.expectedArray"));
      const z = [];
      for (const D of M) {
        const L = D;
        if (typeof L.name != "string") throw new Error(b("templates.missingName"));
        const U = {};
        for (const [W, J] of Object.entries(L.values ?? {})) U[W] = String(J);
        z.push({ name: L.name, values: U });
      }
      i(z), e.say(Et("templates.loadedVariants", z.length, { file: N.name }));
    });
  }
  async function B(T) {
    const N = T.currentTarget.files?.[0];
    T.currentTarget.value = "";
    const M = x;
    w(null), !(!N || !M) && await e.guard(b("templates.importImage"), async () => {
      const z = e.project();
      if (!z) return;
      const D = await Mc(z, N);
      y(M, D.asset.id), await e.refresh(), s((L) => new Map(L)), e.say(b("templates.importedImage", { file: N.name, slot: M }));
    });
  }
  const V = e.document()?.assets ?? [];
  return /* @__PURE__ */ c.jsxs(ge, { component: "section", id: "templates", className: h ? "templates open" : "templates", hidden: !p, gap: "md", "aria-label": b("templates.drawerLabel"), children: [
    /* @__PURE__ */ c.jsxs(Ne, { justify: "space-between", align: "flex-start", children: [
      /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsx(te, { size: "xs", c: "dimmed", children: b("templates.workspace") }),
        /* @__PURE__ */ c.jsx(te, { component: "h2", fw: 700, children: b("templates.buildVariants") })
      ] }),
      /* @__PURE__ */ c.jsx(ae, { id: "templates-close", type: "button", variant: "subtle", title: b("templates.close"), "aria-label": b("common.close"), children: "×" })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 18rem), 1fr))", gap: "var(--mantine-spacing-md)" }, children: [
      /* @__PURE__ */ c.jsxs(ge, { gap: "sm", children: [
        /* @__PURE__ */ c.jsx(te, { component: "h3", fw: 600, children: b("templates.fillSlots") }),
        /* @__PURE__ */ c.jsx(ge, { id: "slot-form", gap: "sm", children: n.map((T) => {
          const N = Su(T), M = r.get(T.name) ?? (N === "color" ? "#000000" : "");
          return /* @__PURE__ */ c.jsxs(ge, { gap: 4, "data-slot": T.name, children: [
            N === "image" ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
              /* @__PURE__ */ c.jsx(Eo, { label: `${T.name}${T.required ? " *" : ""}`, title: T.description ?? void 0, "data-slot": T.name, value: r.get(T.name) ?? "", onChange: (z) => y(T.name, z ?? ""), data: [{ value: "", label: b(V.length ? "templates.leaveAsIs" : "templates.noImages") }, ...V.map((z) => ({ value: z.id, label: z.path }))] }),
              /* @__PURE__ */ c.jsx(ae, { type: "button", size: "xs", variant: "default", onClick: () => {
                w(T.name), j.current?.click();
              }, children: b("templates.importButton") })
            ] }) : N === "color" ? /* @__PURE__ */ c.jsx(et, { type: "color", label: `${T.name}${T.required ? " *" : ""}`, title: T.description ?? void 0, "data-slot": T.name, value: M, onChange: (z) => y(T.name, z.currentTarget.value) }) : /* @__PURE__ */ c.jsx(et, { label: `${T.name}${T.required ? " *" : ""}`, title: T.description ?? void 0, "data-slot": T.name, value: M, onChange: (z) => y(T.name, z.currentTarget.value) }),
            T.description && /* @__PURE__ */ c.jsx(te, { size: "xs", c: "dimmed", children: T.description })
          ] }, T.name);
        }) }),
        /* @__PURE__ */ c.jsx("input", { ref: j, id: "slot-image-file", type: "file", accept: "image/*,.svg", hidden: !0, onChange: (T) => {
          B(T);
        } }),
        /* @__PURE__ */ c.jsxs(Ne, { align: "end", wrap: "wrap", children: [
          /* @__PURE__ */ c.jsx(ae, { id: "preview-variant", type: "button", onClick: () => {
            $(b("templates.preview"), [{ name: "preview", values: I() }]);
          }, children: b("templates.preview") }),
          /* @__PURE__ */ c.jsx(et, { id: "variant-name", label: b("templates.variantName"), value: l, onChange: (T) => u(T.currentTarget.value) }),
          /* @__PURE__ */ c.jsx(ae, { id: "add-variant", type: "button", variant: "default", onClick: () => {
            const T = l.trim();
            if (!T) {
              e.say(b("templates.variantNameRequired"), "error");
              return;
            }
            i((N) => [...N, { name: T, values: I() }]), u(""), e.say(b("templates.addedToBatch", { name: T }));
          }, children: b("templates.addToBatch") })
        ] })
      ] }),
      /* @__PURE__ */ c.jsxs(ge, { gap: "sm", children: [
        /* @__PURE__ */ c.jsx(te, { component: "h3", fw: 600, children: b("templates.batch") }),
        /* @__PURE__ */ c.jsx(ge, { component: "ol", id: "variant-rows", gap: "xs", m: 0, p: 0, children: a.map((T, N) => /* @__PURE__ */ c.jsx(Fn, { component: "li", withBorder: !0, p: "xs", children: /* @__PURE__ */ c.jsxs(Ne, { justify: "space-between", align: "flex-start", wrap: "nowrap", children: [
          /* @__PURE__ */ c.jsxs(ge, { gap: 2, style: { minWidth: 0 }, children: [
            /* @__PURE__ */ c.jsx(te, { fw: 600, children: T.name }),
            /* @__PURE__ */ c.jsx(te, { size: "xs", c: "dimmed", children: Object.entries(T.values).map(([M, z]) => `${M}=${z}`).join("  ") })
          ] }),
          /* @__PURE__ */ c.jsx(ae, { type: "button", size: "xs", variant: "subtle", onClick: () => i((M) => M.filter((z, D) => D !== N)), children: b("templates.removeButton") })
        ] }) }, `${N}-${T.name}`)) }),
        /* @__PURE__ */ c.jsx("input", { ref: R, id: "values-file", type: "file", accept: "application/json,.json,text/csv,.csv", hidden: !0, onChange: (T) => {
          F(T);
        } }),
        /* @__PURE__ */ c.jsxs(Ne, { wrap: "wrap", children: [
          /* @__PURE__ */ c.jsx(ae, { id: "load-values", type: "button", variant: "default", onClick: () => R.current?.click(), children: b("templates.loadJson") }),
          /* @__PURE__ */ c.jsx(ae, { id: "render-batch", type: "button", disabled: !a.length, onClick: () => {
            $(b("templates.renderBatch"), a);
          }, children: a.length ? Et("templates.renderVariants", a.length) : b("templates.renderBatch") }),
          /* @__PURE__ */ c.jsx(ae, { id: "clear-batch", type: "button", variant: "default", disabled: !a.length, onClick: () => i([]), children: b("templates.clear") })
        ] })
      ] }),
      /* @__PURE__ */ c.jsxs(ge, { gap: "sm", children: [
        /* @__PURE__ */ c.jsx(te, { component: "h3", fw: 600, children: b("templates.renderedVariants") }),
        /* @__PURE__ */ c.jsx("div", { id: "gallery", style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(12rem, 1fr))", gap: "var(--mantine-spacing-sm)" }, children: d.map(({ variant: T, url: N }) => /* @__PURE__ */ c.jsxs(Fn, { component: "figure", withBorder: !0, p: "sm", m: 0, children: [
          /* @__PURE__ */ c.jsx("img", { src: N, alt: b("templates.variantAlt", { name: T.name }), decoding: "async", style: { display: "block", width: "100%", height: "auto" } }),
          /* @__PURE__ */ c.jsxs(ge, { component: "figcaption", gap: 4, mt: "sm", children: [
            /* @__PURE__ */ c.jsx(te, { component: "strong", children: T.name }),
            /* @__PURE__ */ c.jsx(te, { size: "xs", children: b("templates.bytesSize", { width: je(T.width), height: je(T.height), bytes: je(T.bytes) }) }),
            /* @__PURE__ */ c.jsx(te, { component: "code", size: "xs", title: T.hash, children: T.hash.replace(/^sha256:/, "").slice(0, 12) }),
            /* @__PURE__ */ c.jsx(ae, { type: "button", variant: "default", size: "xs", onClick: () => {
              O(T.name);
            }, children: b("templates.downloadButton") })
          ] })
        ] }, `${T.name}-${T.hash}`)) })
      ] })
    ] })
  ] });
}
function D0(e) {
  const t = A0("templates-mantine-mount"), n = { current: null };
  return Ue("templates", t, /* @__PURE__ */ c.jsx(I0, { host: e, projectController: n })), {
    projectChanged: async (o) => {
      await n.current?.projectChanged(o);
    },
    draft: () => n.current?.draft() ?? { values: /* @__PURE__ */ new Map(), batch: [], variantName: "" },
    setOpen: (o) => n.current?.setOpen(o),
    isVisible: () => n.current?.isVisible() ?? !1
  };
}
function Cu(e, t) {
  return !!(e?.group && t?.group && e.group.set === t.group.set);
}
const Ha = "application/x-assemblash-tab";
function O0({ host: e, bind: t }) {
  _e();
  const [n, o] = f.useState([]), [r, s] = f.useState(null), a = f.useRef(null), i = f.useRef(null);
  f.useEffect(() => {
    t(o);
  }, [t]), f.useEffect(() => {
    const h = a.current;
    h && (a.current = null, i.current?.querySelector(`[data-tab-id="${CSS.escape(h)}"]`)?.focus());
  }, [n]);
  const l = n.find((h) => h.active)?.id ?? null;
  if (f.useEffect(() => {
    l !== null && i.current?.querySelector(`[data-tab-id="${CSS.escape(l)}"]`)?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [l, n.length]), n.length === 0) return null;
  const u = n.some((h) => h.active), d = (h) => {
    const v = n[(h + n.length) % n.length];
    v && i.current?.querySelector(`[data-tab-id="${CSS.escape(v.id)}"]`)?.focus();
  }, m = (h, v, x) => {
    const w = h.key === "ArrowLeft" ? -1 : h.key === "ArrowRight" ? 1 : 0;
    if ((w !== 0 || ["Home", "End", "Delete"].includes(h.key)) && h.stopPropagation(), w !== 0 && h.altKey && h.shiftKey) {
      h.preventDefault(), a.current = x.id, e.move(x.id, v + w);
      return;
    }
    w !== 0 ? (h.preventDefault(), d(v + w)) : h.key === "Home" || h.key === "End" ? (h.preventDefault(), d(h.key === "Home" ? 0 : n.length - 1)) : h.key === "Delete" && (h.preventDefault(), e.close(x.id));
  }, p = (h, v) => {
    h.button === 1 && (h.preventDefault(), e.close(v));
  }, g = (h, v) => {
    const x = h.currentTarget.getBoundingClientRect();
    return h.clientX > x.left + x.width / 2 ? v + 1 : v;
  };
  return /* @__PURE__ */ c.jsx(
    "div",
    {
      ref: i,
      className: "project-tabs",
      role: "tablist",
      "aria-label": b("tabs.label"),
      title: b("tabs.reorderHint"),
      onDragLeave: (h) => {
        h.currentTarget.contains(h.relatedTarget) || s(null);
      },
      children: n.map((h, v) => {
        const x = h.group, w = !!x && !Cu(n[v - 1], h), k = !!x && !Cu(h, n[v + 1]), C = x ? b("tabs.page", { page: x.page, count: x.count, set: x.set }) : "", j = [h.name, C, h.changed ? b("tabs.changed") : ""].filter(Boolean).join(" — ");
        return /* @__PURE__ */ c.jsxs(
          "div",
          {
            className: "project-tab",
            "data-active": h.active || void 0,
            "data-changed": h.changed || void 0,
            "data-page-set": x?.set,
            "data-page-number": x?.page,
            "data-group-start": w || void 0,
            "data-group-end": k || void 0,
            "data-drop": r === v ? "before" : r === v + 1 && v === n.length - 1 ? "after" : void 0,
            draggable: !0,
            onDragStart: (R) => {
              R.dataTransfer.setData(Ha, h.id), R.dataTransfer.effectAllowed = "move";
            },
            onDragOver: (R) => {
              R.dataTransfer.types.includes(Ha) && (R.preventDefault(), R.dataTransfer.dropEffect = "move", s(g(R, v)));
            },
            onDrop: (R) => {
              const P = R.dataTransfer.getData(Ha);
              if (s(null), !P) return;
              R.preventDefault();
              const I = n.findIndex((A) => A.id === P);
              let y = g(R, v);
              I >= 0 && I < y && (y -= 1), e.move(P, y);
            },
            onDragEnd: () => s(null),
            children: [
              w && x ? /* @__PURE__ */ c.jsxs("span", { className: "project-tab-group-label", "data-group-label": x.set, title: b("tabs.groupLabel", { set: x.set }), children: [
                /* @__PURE__ */ c.jsx("i", { className: "ph ph-files", "aria-hidden": "true" }),
                x.set
              ] }) : null,
              /* @__PURE__ */ c.jsxs(
                Kn,
                {
                  className: "project-tab-button",
                  role: "tab",
                  id: `project-tab-${h.id}`,
                  "data-tab-id": h.id,
                  "aria-selected": h.active,
                  tabIndex: h.active || !u && v === 0 ? 0 : -1,
                  title: j,
                  onClick: () => e.activate(h.id),
                  onAuxClick: (R) => p(R, h.id),
                  onMouseDown: (R) => {
                    R.button === 1 && R.preventDefault();
                  },
                  onKeyDown: (R) => m(R, v, h),
                  children: [
                    x ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
                      /* @__PURE__ */ c.jsx("span", { className: "project-tab-page", "data-tab-page": x.page, "aria-hidden": "true", children: x.page }),
                      /* @__PURE__ */ c.jsx("span", { className: "project-tab-thumb", "aria-hidden": "true", children: h.thumbnail ? /* @__PURE__ */ c.jsx("img", { src: h.thumbnail, alt: "", "data-tab-thumbnail": h.id, draggable: !1 }) : null })
                    ] }) : null,
                    /* @__PURE__ */ c.jsx("span", { className: "project-tab-name", children: h.name }),
                    C ? /* @__PURE__ */ c.jsx("span", { className: "sr-only", children: `, ${C}` }) : null,
                    h.changed ? /* @__PURE__ */ c.jsx("span", { className: "project-tab-marker", "data-tab-marker": h.id, role: "img", "aria-label": b("tabs.changed") }) : null
                  ]
                }
              ),
              /* @__PURE__ */ c.jsx(
                Os,
                {
                  size: "sm",
                  className: "project-tab-close",
                  "data-tab-close": h.id,
                  tabIndex: -1,
                  "aria-label": b("tabs.close", { name: h.name }),
                  title: b("tabs.close", { name: h.name }),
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
function L0(e, t) {
  let n = [], o = null;
  const r = (s) => {
    o = s, s(n);
  };
  return Ue("project-tabs", t, /* @__PURE__ */ c.jsx(O0, { host: e, bind: r })), {
    setTabs(s) {
      n = s, o?.(s);
    }
  };
}
const ar = (e) => /* @__PURE__ */ c.jsx("i", { className: `ph ${e}`, "aria-hidden": "true" });
function Rs(e) {
  return e.name ?? (e.type === "text" ? e.text : e.type) ?? e.type;
}
function $0(e) {
  return e.type === "shape" ? { rect: "ph-square", ellipse: "ph-circle", line: "ph-line-segment", path: "ph-bezier-curve" }[zp(e) ?? ""] ?? "ph-shapes" : { text: "ph-text-t", image: "ph-image", svg: "ph-pen-nib", group: "ph-stack" }[e.type] ?? "ph-square";
}
function z0({ layer: e, finish: t }) {
  const n = f.useRef(null), o = f.useRef(!1);
  f.useEffect(() => {
    n.current?.focus(), n.current?.select();
  }, []);
  const r = (s) => {
    o.current || (o.current = !0, t(s ? n.current?.value.trim() ?? "" : null));
  };
  return /* @__PURE__ */ c.jsx(
    et,
    {
      ref: n,
      size: "xs",
      autoFocus: !0,
      defaultValue: Rs(e),
      classNames: { input: "layer-rename" },
      "aria-label": b("layers.renameHint"),
      onClick: (s) => s.stopPropagation(),
      onBlur: () => r(!0),
      onKeyDown: (s) => {
        s.stopPropagation(), (s.key === "Enter" || s.key === "Escape") && (s.preventDefault(), r(s.key === "Enter"));
      }
    }
  );
}
function _0({ layer: e, depth: t, parent: n, inheritedGuard: o, snapshot: r, commands: s, elementProps: a, renaming: i, startRename: l, finishRename: u, expanded: d, hasChildren: m, toggleExpanded: p }) {
  const [g, h] = f.useState(!1), [v, x] = f.useState(!1), w = f.useRef(null);
  f.useEffect(() => () => {
    w.current && clearTimeout(w.current.timer);
  }, []);
  const k = r.selectedIds.includes(e.id), C = !o && Cr(e), j = o || !!js(e), R = !o && !e.protected && !e.readOnly, P = (y, A) => {
    k || s.select(e.id, !1), s.contextMenu?.(e.id, y, A);
  }, I = () => {
    w.current && clearTimeout(w.current.timer);
  };
  return /* @__PURE__ */ c.jsx(
    ee,
    {
      ...a,
      className: `${a.className} layer${k ? " selected" : ""}${j ? " guarded" : ""}${e.visible === !1 ? " hidden-layer" : ""}${g ? " dragging" : ""}${v ? " drop-target" : ""}`,
      "data-id": e.id,
      "data-type": e.type,
      "data-parent": n ?? "",
      style: { ...a.style, "--layer-depth": t, paddingInlineStart: 8 + t * 16 },
      draggable: C,
      onClick: (y) => {
        if (w.current?.fired) {
          w.current = null;
          return;
        }
        a.onClick(y), s.select(e.id, y.shiftKey || y.ctrlKey || y.metaKey);
      },
      onContextMenu: (y) => {
        y.preventDefault(), P(y.clientX, y.clientY);
      },
      onPointerDown: (y) => {
        if (y.pointerType !== "touch" || !s.contextMenu) return;
        I();
        const A = y.clientX, O = y.clientY;
        w.current = { x: A, y: O, fired: !1, timer: setTimeout(() => {
          w.current && (w.current.fired = !0), P(A, O);
        }, 450) };
      },
      onPointerMove: (y) => {
        w.current && Math.hypot(y.clientX - w.current.x, y.clientY - w.current.y) > 8 && I();
      },
      onPointerUp: I,
      onPointerCancel: I,
      onDragStart: (y) => {
        y.dataTransfer.setData("text/plain", e.id), h(!0);
      },
      onDragEnd: () => {
        h(!1), x(!1);
      },
      onDragOver: (y) => {
        y.preventDefault(), x(!0);
      },
      onDragLeave: () => x(!1),
      onDrop: (y) => {
        y.preventDefault(), x(!1);
        const A = y.dataTransfer.getData("text/plain");
        if (!A || A === e.id || !r.document) return;
        const O = Ve($e(r.document)), $ = n ? O.find((B) => B.layer.id === n)?.layer : null, _ = $?.type === "group" ? $.children ?? [] : $e(r.document), F = Math.max(0, _.findIndex((B) => B.id === e.id) + 1);
        s.reorder(A, e.id, e.type === "group" ? { at: "in", parent: e.id } : n ? { at: "in", parent: n, index: F } : { at: "root", index: F });
      },
      children: /* @__PURE__ */ c.jsxs(Ne, { gap: "xs", wrap: "nowrap", children: [
        m ? /* @__PURE__ */ c.jsx(
          lr,
          {
            className: "layer-control",
            size: "sm",
            variant: "subtle",
            "data-layer-toggle": e.id,
            title: b(d ? "layers.collapseGroup" : "layers.expandGroup"),
            "aria-label": b(d ? "layers.collapseGroup" : "layers.expandGroup"),
            "aria-expanded": d,
            onClick: (y) => {
              y.stopPropagation(), p();
            },
            children: ar(d ? "ph-caret-down" : "ph-caret-right")
          }
        ) : null,
        /* @__PURE__ */ c.jsx(
          lr,
          {
            className: "layer-control",
            size: "sm",
            variant: "subtle",
            disabled: !C,
            title: b(e.visible === !1 ? "layers.show" : "layers.hide"),
            "aria-label": b(e.visible === !1 ? "layers.show" : "layers.hide"),
            onClick: (y) => {
              y.stopPropagation(), s.toggleVisibility(e.id);
            },
            children: ar(e.visible === !1 ? "ph-eye-slash" : "ph-eye")
          }
        ),
        /* @__PURE__ */ c.jsx(ee, { className: "layer-icon", children: ar($0(e)) }),
        /* @__PURE__ */ c.jsx(ee, { style: { flex: 1, minWidth: 0 }, children: i ? /* @__PURE__ */ c.jsx(z0, { layer: e, finish: (y) => {
          u(), y !== null && y !== (e.name ?? "") && s.rename(e.id, y);
        } }) : /* @__PURE__ */ c.jsx(
          te,
          {
            component: "span",
            className: "name",
            size: "sm",
            truncate: !0,
            title: js(e) ?? b("layers.renameHint"),
            onDoubleClick: (y) => {
              y.stopPropagation(), C && l();
            },
            children: Rs(e)
          }
        ) }),
        /* @__PURE__ */ c.jsx(
          lr,
          {
            className: "layer-control",
            size: "sm",
            variant: "subtle",
            disabled: !R,
            title: b(e.locked ? "layers.unlock" : "layers.lock"),
            "aria-label": b(e.locked ? "layers.unlock" : "layers.lock"),
            onClick: (y) => {
              y.stopPropagation(), s.toggleLocked(e.id);
            },
            children: ar(e.locked ? "ph-lock" : "ph-lock-open")
          }
        )
      ] })
    }
  );
}
function F0({ snapshot: e, commands: t }) {
  _e();
  const [n, o] = f.useState(null), [r, s] = f.useState({}), a = e.document ? $e(e.document) : [], i = f.useMemo(() => {
    const m = e.query.trim().toLowerCase(), p = (h) => Rs(h).toLowerCase().includes(m) || h.type === "group" && (h.children ?? []).some(p), g = (h, v, x) => [...h].reverse().filter((w) => !m || p(w)).map((w) => ({
      value: w.id,
      label: Rs(w),
      layer: w,
      parent: v,
      guarded: x,
      ...w.type === "group" ? { children: g(w.children ?? [], w.id, x || !Cr(w)) } : {}
    }));
    return g(e.document ? $e(e.document) : [], null, !1);
  }, [e.document, e.query]), l = f.useMemo(() => {
    const m = /* @__PURE__ */ new Map(), p = (g) => {
      for (const h of g)
        m.set(h.value, h), h.children && p(h.children);
    };
    return p(i), m;
  }, [i]), u = f.useMemo(() => Object.fromEntries([...l.keys()].map((m) => [m, r[m] ?? !0])), [l, r]), d = Tp({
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
  return i.length ? /* @__PURE__ */ c.jsx(
    fa,
    {
      id: "layers",
      "aria-label": b("layers.tab"),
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
        const g = l.get(p.dataset.value ?? "");
        if (g && (m.key === "F2" && (m.preventDefault(), m.stopPropagation(), !g.guarded && Cr(g.layer) && o(g.value)), (m.key === "Enter" || m.key === " ") && (m.preventDefault(), m.stopPropagation(), t.select(g.value, m.shiftKey || m.ctrlKey || m.metaKey)), m.key === "F10" && m.shiftKey)) {
          m.preventDefault(), m.stopPropagation(), e.selectedIds.includes(g.value) || t.select(g.value, !1);
          const h = (p.classList.contains("layer") ? p : p.querySelector(".layer")).getBoundingClientRect();
          t.contextMenu?.(g.value, h.left + 24, h.top + 24);
        }
      },
      renderNode: ({ node: m, level: p, elementProps: g, expanded: h, hasChildren: v }) => {
        const { layer: x, parent: w, guarded: k } = m;
        return /* @__PURE__ */ c.jsx(
          _0,
          {
            layer: x,
            depth: p - 1,
            parent: w,
            inheritedGuard: k,
            snapshot: e,
            commands: t,
            elementProps: g,
            renaming: n === x.id,
            startRename: () => o(x.id),
            finishRename: () => o(null),
            expanded: h,
            hasChildren: v,
            toggleExpanded: () => d.toggleExpanded(x.id)
          }
        );
      }
    }
  ) : /* @__PURE__ */ c.jsx(ee, { component: "ul", id: "layers", role: "tree", "aria-label": b("layers.tab"), m: 0, p: 0, style: { listStyle: "none" }, children: /* @__PURE__ */ c.jsx(ee, { component: "li", className: `layers-empty${a.length ? " compact" : ""}`, p: "md", children: /* @__PURE__ */ c.jsxs(ge, { gap: "xs", align: "center", children: [
    /* @__PURE__ */ c.jsx(ee, { children: ar(a.length ? "ph-magnifying-glass" : "ph-stack-simple") }),
    /* @__PURE__ */ c.jsx(te, { fw: 600, children: b(a.length ? "layers.noMatching" : "layers.none") }),
    /* @__PURE__ */ c.jsx(te, { size: "sm", c: "dimmed", children: b(a.length ? "layers.trySearch" : "layers.emptyHint") })
  ] }) }) });
}
function B0({ snapshot: e }) {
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
function V0({ snapshot: e, commands: t }) {
  _e();
  const [n, o] = f.useState(e.dock ?? "properties");
  f.useEffect(() => {
    e.dock && o(e.dock);
  }, [e.dock]);
  const r = e.document ? Ve($e(e.document)) : [], s = r.filter((l) => e.selectedIds.includes(l.layer.id)), a = s.length > 0 && s.every((l) => {
    if (!Cr(l.layer)) return !1;
    let u = l.parent;
    for (; u; ) {
      const d = r.find((m) => m.layer.id === u);
      if (!d || !Cr(d.layer)) return !1;
      u = d.parent;
    }
    return !0;
  }), i = (l) => {
    (l === "properties" || l === "layers" || l === "history") && (o(l), t.showDock(l));
  };
  return /* @__PURE__ */ c.jsxs(
    mt,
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
        /* @__PURE__ */ c.jsxs(mt.List, { children: [
          /* @__PURE__ */ c.jsx(mt.Tab, { id: "properties-tab", value: "properties", children: b("properties.tab") }),
          /* @__PURE__ */ c.jsx(mt.Tab, { id: "layers-tab", value: "layers", children: b("layers.tab") }),
          /* @__PURE__ */ c.jsx(mt.Tab, { id: "history-tab", value: "history", children: b("history.tab") })
        ] }),
        /* @__PURE__ */ c.jsx(mt.Panel, { value: "properties", id: "properties-panel", className: "dock-view", children: /* @__PURE__ */ c.jsx("div", { id: "advanced-inspector" }) }),
        /* @__PURE__ */ c.jsx(mt.Panel, { value: "layers", id: "layers-view", className: "dock-view", children: /* @__PURE__ */ c.jsxs(ge, { className: "layers-content", gap: "sm", p: "sm", children: [
          /* @__PURE__ */ c.jsx(
            et,
            {
              id: "layer-search",
              value: e.query,
              disabled: ju(e.document),
              placeholder: b(ju(e.document) ? "layers.noSearch" : "layers.searchPlaceholder"),
              "aria-label": b("layers.searchPlaceholder"),
              onChange: (l) => t.setQuery(l.currentTarget.value)
            }
          ),
          /* @__PURE__ */ c.jsx(F0, { snapshot: e, commands: t }),
          /* @__PURE__ */ c.jsxs(Ne, { gap: "xs", children: [
            /* @__PURE__ */ c.jsx(ae, { id: "group-layers", variant: "default", size: "xs", disabled: !a || s.length < 2, onClick: t.groupSelection, children: b("layers.groupButton") }),
            /* @__PURE__ */ c.jsx(ae, { id: "delete-layer", variant: "light", color: "red", size: "xs", disabled: !a, onClick: t.deleteSelection, children: b("layers.deleteButton") })
          ] })
        ] }) }),
        /* @__PURE__ */ c.jsx(mt.Panel, { value: "history", id: "history-view", className: "dock-view", children: /* @__PURE__ */ c.jsx(B0, { snapshot: e }) })
      ]
    }
  );
}
function ju(e) {
  return !e || $e(e).length === 0;
}
function H0(e, t, n) {
  let o = (a) => {
  };
  function r() {
    const [a, i] = f.useState(t);
    return f.useEffect(() => (o = (l) => i({ ...l }), () => {
      o = () => {
      };
    }), []), /* @__PURE__ */ c.jsx(V0, { snapshot: a, commands: n });
  }
  const s = Ue("structure", e, /* @__PURE__ */ c.jsx(r, {}));
  return { setSnapshot: (a) => o(a), destroy: s };
}
function U0(e) {
  return typeof e == "string" ? e : JSON.stringify(e, null, 2);
}
function Ns(e) {
  return Array.isArray(e) ? `[${e.map(Ns).join(",")}]` : e && typeof e == "object" ? `{${Object.keys(e).sort().map(
    (t) => `${JSON.stringify(t)}:${Ns(e[t])}`
  ).join(",")}}` : JSON.stringify(e);
}
function ku(e, t) {
  if (typeof e == "string" && typeof t == "string") {
    const n = (o) => {
      const r = /^#([\da-f]{6})([\da-f]{2})?$/i.exec(o);
      return r ? `${r[1].toLowerCase()}${(r[2] ?? "ff").toLowerCase()}` : o;
    };
    return n(e) === n(t);
  }
  return Ns(e) === Ns(t);
}
function Jp({ id: e, label: t, value: n, className: o, compact: r = !1, disabled: s = !1, onCommit: a, clear: i }) {
  _e();
  const l = typeof n == "string" ? n : "#000000", [u, d] = f.useState(typeof n == "string" ? "solid" : "json"), [m, p] = f.useState(l), [g, h] = f.useState(U0(n)), [v, x] = f.useState(""), [w, k] = f.useState(!1), C = f.useRef(n);
  function j(y) {
    let A = y.trim();
    /^#[\da-f]{6}(?:[\da-f]{2})?$/i.test(A) && (typeof C.current == "string" && /^#[\da-f]{6}$/i.test(C.current) && /^#([\da-f]{6})ff$/i.test(A) && (A = A.slice(0, 7)), x(""), !ku(C.current, A) && (C.current = A, a(A)));
  }
  function R() {
    let y;
    try {
      y = JSON.parse(g);
    } catch {
      x(b("paint.jsonSyntaxError"));
      return;
    }
    if (!y || typeof y != "object" || Array.isArray(y) || !("kind" in y)) {
      x(b("paint.jsonObjectError"));
      return;
    }
    x("");
    const A = y;
    ku(C.current, A) || (C.current = A, a(A));
  }
  const P = /* @__PURE__ */ c.jsxs(ge, { gap: "xs", className: "paint-input", "data-paint-editor": e, children: [
    /* @__PURE__ */ c.jsx(
      Zn,
      {
        "aria-label": t,
        value: u,
        onChange: (y) => d(y),
        data: [
          { value: "solid", label: b("paint.solid") },
          { value: "json", label: b("paint.json") }
        ],
        disabled: s,
        size: "xs"
      }
    ),
    u === "solid" ? /* @__PURE__ */ c.jsxs(Ne, { align: "end", wrap: "nowrap", gap: "xs", children: [
      /* @__PURE__ */ c.jsx(
        Br,
        {
          id: `${e}-solid`,
          classNames: o ? { input: o } : void 0,
          label: t,
          value: m,
          format: "hexa",
          fixOnBlur: !1,
          disabled: s,
          onChange: (y) => p(y),
          onChangeEnd: j,
          onBlur: (y) => j(y.currentTarget.value),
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
          value: g,
          onChange: (y) => h(y.currentTarget.value),
          minRows: 4,
          autosize: !0,
          disabled: s,
          error: v || void 0,
          "aria-label": t,
          "data-paint-json": e
        }
      ),
      /* @__PURE__ */ c.jsxs(Ne, { justify: "space-between", align: "center", children: [
        /* @__PURE__ */ c.jsx(te, { size: "xs", c: "dimmed", children: b("paint.jsonHint") }),
        /* @__PURE__ */ c.jsxs(Ne, { gap: "xs", children: [
          /* @__PURE__ */ c.jsx(ae, { id: `${e}-apply-json`, type: "button", size: "xs", variant: "light", disabled: s, onClick: R, children: b("paint.applyJson") }),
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
    v ? /* @__PURE__ */ c.jsx(te, { size: "xs", c: "red", role: "alert", children: v }) : null
  ] });
  if (!r) return P;
  const I = typeof n == "string" ? { backgroundColor: n } : { background: "linear-gradient(135deg, var(--color-accent) 0 50%, var(--color-surface-subtle) 50% 100%)" };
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
          lr,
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
            onClick: () => k((y) => !y),
            children: /* @__PURE__ */ c.jsx("span", { className: "paint-swatch", "aria-hidden": "true", style: I })
          }
        ) }),
        /* @__PURE__ */ c.jsx(qe.Dropdown, { className: "paint-popover", "data-paint-popover": e, children: P })
      ]
    }
  );
}
let W0 = 0;
function q0(e, t) {
  return Ue(`paint-${++W0}`, e, /* @__PURE__ */ c.jsx(Jp, { ...t }));
}
let Zp = 0;
function Oc(e) {
  return JSON.stringify([e.project, e.document, e.layer]);
}
function Qp(e) {
  const t = e.runs.every(bi) && e.runs.map((n) => n.text).join("") === e.text;
  return { capture: structuredClone(e), rows: e.runs.map((n) => ({ key: ++Zp, raw: structuredClone(n), legacy: !t || !bi(n) })), error: "", pending: !1 };
}
function Eu(e = "") {
  return { key: ++Zp, raw: { text: e } };
}
function hs(e) {
  return !e.legacy && !!e.raw && typeof e.raw == "object" && !Array.isArray(e.raw) && typeof e.raw.text == "string";
}
function bi(e) {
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
  return !(n != null && !K0(n));
}
function K0(e) {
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
function X0(e, t, n) {
  const o = structuredClone(e);
  return n === void 0 ? delete o[t] : o[t] = structuredClone(n), o;
}
function xo(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function Ua(e, t) {
  return Object.fromEntries(Object.entries(structuredClone(e)).filter(([n]) => !t.includes(n)));
}
function Ru(e) {
  const t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Set();
  for (const o of e) {
    if (!xo(o) || typeof o.offset != "number" || !Number.isFinite(o.offset)) continue;
    const r = o.offset;
    t.has(r) && n.add(r), t.set(r, o);
  }
  for (const o of n) t.delete(o);
  return t;
}
function Y0(e, t) {
  if (!xo(e) || !xo(t) || e.kind !== t.kind || !["linear", "radial"].includes(String(t.kind))) return structuredClone(t);
  const n = t.kind === "radial", o = {
    ...Ua(e, n ? ["kind", "center", "radius", "stops"] : ["kind", "angle", "stops"]),
    ...structuredClone(t)
  };
  if (Array.isArray(e.stops) && Array.isArray(t.stops)) {
    const r = Ru(e.stops), s = Ru(t.stops);
    o.stops = t.stops.map((a) => {
      if (!xo(a) || typeof a.offset != "number" || !s.has(a.offset)) return structuredClone(a);
      const i = r.get(a.offset);
      return { ...i ? Ua(i, ["offset", "color", "alpha"]) : {}, ...structuredClone(a) };
    });
  }
  if (n && xo(e.center)) {
    const r = Ua(e.center, ["x", "y"]);
    xo(t.center) ? o.center = { ...r, ...structuredClone(t.center) } : !Object.hasOwn(t, "center") && Object.keys(r).length && (o.center = { ...r, x: 0.5, y: 0.5 });
  }
  return o;
}
function wi(e) {
  return JSON.stringify(e.rows.map((t) => t.raw)) !== JSON.stringify(e.capture.runs);
}
function G0(e) {
  if (!wi(e)) return null;
  const t = e.rows.map((o) => structuredClone(o.raw)), n = { op: "update", id: e.capture.layer, runs: t };
  if (t.length && e.rows.every(hs) && t.every(bi)) {
    const o = t.map((r) => r.text).join("");
    o !== e.capture.text && Object.assign(n, { text: o });
  }
  return n;
}
function J0(e) {
  _e();
  const [, t] = f.useState(0), n = f.useRef(null), o = Oc(e.capture), r = e.drafts.get(o), s = e.disabled || !!r?.pending || !!r?.reconcile, a = () => t((h) => h + 1), i = (h) => requestAnimationFrame(() => {
    (n.current ?? [...document.querySelectorAll("[data-runs-editor]")].find((x) => x.dataset.runsIdentity === o))?.querySelector(h)?.focus();
  }), l = (h) => {
    e.drafts.set(o, h), a();
  }, u = () => {
    l(Qp(e.capture)), i("#runs-add");
  }, d = (h, v, x) => {
    if (!r || s) return;
    const w = r.rows[h];
    hs(w) && (w.raw = X0(w.raw, v, x), r.error = "", l(r));
  };
  async function m() {
    if (!r || s || !wi(r)) return;
    r.pending = !0, r.error = "", l(r);
    const h = await e.submit(r);
    r.pending = !1, h.status === "applied" ? e.drafts.delete(o) : (r.error = h.error, r.reconcile = h.status === "committed" || h.status === "unknown"), a(), i(h.status === "applied" ? "#runs-edit" : "#runs-error");
  }
  async function p() {
    if (!r || r.pending) return;
    r.pending = !0, l(r);
    const h = await e.reload();
    h ? (r.pending = !1, r.error = h, l(r), i("#runs-error")) : i("textarea[data-run-text], #runs-add");
  }
  function g(h, v, x, w, k) {
    const C = h[x], j = C != null, R = `run-${r.rows[v].key}-${x}`, P = `${b("runs.row", { number: v + 1 })}: ${b(w)}`;
    return /* @__PURE__ */ c.jsxs(ge, { gap: 4, style: { minWidth: 0 }, children: [
      /* @__PURE__ */ c.jsx(
        Eo,
        {
          "aria-label": `${P}: ${b("runs.mode")}`,
          label: b(w),
          size: "xs",
          value: j ? "value" : "inherit",
          data: [{ value: "inherit", label: b("runs.inherit") }, { value: "value", label: b("runs.override") }],
          disabled: s,
          onChange: (I) => d(v, x, I === "inherit" ? void 0 : k)
        }
      ),
      x === "fontFamily" ? /* @__PURE__ */ c.jsx(r0, { host: e.fonts, label: P, value: String(j ? C : k), disabled: s || !j, onCommit: (I) => d(v, x, I) }) : x === "fontStyle" ? /* @__PURE__ */ c.jsx(
        Eo,
        {
          id: R,
          "aria-label": P,
          size: "xs",
          value: String(j ? C : k),
          disabled: s || !j,
          data: [{ value: "normal", label: b("runs.normal") }, { value: "italic", label: b("runs.italic") }],
          onChange: (I) => d(v, x, I)
        }
      ) : /* @__PURE__ */ c.jsx(
        et,
        {
          id: R,
          "aria-label": P,
          size: "xs",
          type: "number",
          value: String(j ? C : k),
          disabled: s || !j,
          onChange: (I) => {
            const y = I.currentTarget.value;
            d(v, x, y === "" ? "" : Number(y));
          }
        }
      )
    ] }, x);
  }
  return /* @__PURE__ */ c.jsx("div", { ref: n, className: "runs-editor", "data-runs-editor": !0, "data-runs-identity": o, onKeyDown: (h) => h.stopPropagation(), children: /* @__PURE__ */ c.jsxs(ge, { gap: "xs", children: [
    /* @__PURE__ */ c.jsx(te, { fw: 600, children: b("runs.title") }),
    /* @__PURE__ */ c.jsx(te, { size: "xs", c: "dimmed", children: b("runs.help") }),
    r ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
      r.capture.version !== e.capture.version && /* @__PURE__ */ c.jsx(te, { size: "xs", c: "orange", role: "status", children: b("runs.conflict") }),
      /* @__PURE__ */ c.jsx(at, { "aria-label": b("runs.title"), style: { tableLayout: "fixed", width: "100%" }, children: /* @__PURE__ */ c.jsx(at.Tbody, { children: r.rows.map((h, v) => /* @__PURE__ */ c.jsx(at.Tr, { "data-run-row": h.key, children: /* @__PURE__ */ c.jsx(at.Td, { style: { padding: "8px 0" }, children: /* @__PURE__ */ c.jsxs(ge, { gap: "xs", children: [
        /* @__PURE__ */ c.jsxs(Ne, { justify: "space-between", gap: 4, children: [
          /* @__PURE__ */ c.jsx(te, { size: "sm", fw: 600, children: b("runs.row", { number: v + 1 }) }),
          /* @__PURE__ */ c.jsxs(Ne, { gap: 4, wrap: "wrap", children: [
            [[-1, "runs.up"], [1, "runs.down"]].map(([x, w]) => /* @__PURE__ */ c.jsx(
              ae,
              {
                size: "compact-xs",
                variant: "subtle",
                "aria-label": `${b(w)}: ${v + 1}`,
                "data-run-move": x,
                disabled: s || v + x < 0 || v + x >= r.rows.length,
                onClick: () => {
                  [r.rows[v], r.rows[v + x]] = [r.rows[v + x], r.rows[v]], l(r), i(`[data-run-row="${h.key}"] textarea`);
                },
                children: b(w)
              },
              x
            )),
            /* @__PURE__ */ c.jsx(
              ae,
              {
                size: "compact-xs",
                variant: "subtle",
                color: "red",
                "aria-label": `${b("runs.delete")}: ${v + 1}`,
                "data-run-delete": !0,
                disabled: s,
                onClick: () => {
                  r.rows.splice(v, 1), l(r), i(r.rows.length ? `[data-run-row="${r.rows[Math.min(v, r.rows.length - 1)].key}"] textarea` : "#runs-add");
                },
                children: b("runs.delete")
              }
            )
          ] })
        ] }),
        hs(h) ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
          /* @__PURE__ */ c.jsx(
            Gn,
            {
              "data-run-text": !0,
              "aria-label": `${b("runs.text")}: ${v + 1}`,
              label: b("runs.text"),
              value: h.raw.text,
              autosize: !0,
              minRows: 2,
              disabled: s,
              onChange: (x) => d(v, "text", x.currentTarget.value)
            }
          ),
          /* @__PURE__ */ c.jsxs(Ds, { cols: 2, spacing: "xs", children: [
            g(h.raw, v, "fontFamily", "editor.fontFamily", e.layer.fontFamily),
            g(h.raw, v, "fontSize", "properties.fontSize", e.layer.fontSize),
            g(h.raw, v, "fontWeight", "properties.weight", e.layer.fontWeight ?? 400),
            g(h.raw, v, "fontStyle", "properties.style", e.layer.fontStyle ?? "normal"),
            g(h.raw, v, "letterSpacing", "properties.letterSpacing", e.layer.letterSpacing ?? 0)
          ] }),
          /* @__PURE__ */ c.jsx(
            Eo,
            {
              size: "xs",
              label: b("properties.colour"),
              "aria-label": `${b("runs.fillMode")}: ${v + 1}`,
              "data-run-fill-mode": !0,
              value: Object.hasOwn(h.raw, "color") ? h.raw.color === null ? "none" : "value" : "inherit",
              disabled: s,
              data: [{ value: "inherit", label: b("runs.inherit") }, { value: "none", label: b("runs.noFill") }, { value: "value", label: b("runs.override") }],
              onChange: (x) => d(v, "color", x === "inherit" ? void 0 : x === "none" ? null : e.layer.color ?? "#000000")
            }
          ),
          Object.hasOwn(h.raw, "color") && h.raw.color !== null && /* @__PURE__ */ c.jsx(
            Jp,
            {
              id: `run-${h.key}-paint`,
              label: `${b("properties.colour")}: ${v + 1}`,
              value: h.raw.color,
              disabled: s,
              onCommit: (x) => d(v, "color", Y0(r.rows[v].raw.color, x))
            },
            `${h.key}-${typeof h.raw.color}`
          )
        ] }) : /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
          /* @__PURE__ */ c.jsx(te, { size: "xs", c: "orange", children: b("runs.unsupported") }),
          /* @__PURE__ */ c.jsx(Gn, { "aria-label": `${b("runs.raw")}: ${v + 1}`, value: JSON.stringify(h.raw, null, 2), readOnly: !0, autosize: !0, maxRows: 6 })
        ] })
      ] }) }) }, h.key)) }) }),
      /* @__PURE__ */ c.jsxs(Ne, { gap: "xs", children: [
        /* @__PURE__ */ c.jsx(ae, { id: "runs-add", size: "xs", variant: "light", disabled: s, onClick: () => {
          const h = Eu(r.rows.length === 0 && r.capture.runs.length === 0 ? r.capture.text : "");
          r.rows.push(h), l(r), i(`[data-run-row="${h.key}"] textarea`);
        }, children: b("runs.add") }),
        /* @__PURE__ */ c.jsx(ae, { id: "runs-clear", size: "xs", variant: "light", disabled: s || !r.rows.length, onClick: () => {
          r.rows = [], l(r), i("#runs-add");
        }, children: b("runs.clear") }),
        r.rows.some((h) => !hs(h)) && /* @__PURE__ */ c.jsx(ae, { id: "runs-replace", size: "xs", variant: "light", disabled: s, onClick: () => {
          const h = Eu(r.capture.text);
          r.rows = [h], l(r), i(`[data-run-row="${h.key}"] textarea`);
        }, children: b("runs.replace") })
      ] }),
      r.error && /* @__PURE__ */ c.jsx(te, { id: "runs-error", role: "alert", tabIndex: -1, size: "xs", c: "red", children: r.error }),
      (r.error || r.capture.version !== e.capture.version) && /* @__PURE__ */ c.jsx(ae, { id: "runs-reload", size: "xs", variant: "light", disabled: r.pending, onClick: () => {
        p();
      }, children: b("runs.reload") }),
      /* @__PURE__ */ c.jsxs(Ne, { gap: "xs", children: [
        /* @__PURE__ */ c.jsx(ae, { id: "runs-apply", size: "xs", disabled: s || !wi(r), loading: r.pending, onClick: () => {
          m();
        }, children: b("runs.apply") }),
        /* @__PURE__ */ c.jsx(ae, { id: "runs-cancel", size: "xs", variant: "default", disabled: r.pending, onClick: () => {
          e.drafts.delete(o), a(), i("#runs-edit");
        }, children: b("runs.cancel") })
      ] })
    ] }) : /* @__PURE__ */ c.jsx(ae, { id: "runs-edit", size: "xs", variant: "light", disabled: e.disabled, onClick: u, children: b("runs.edit") })
  ] }) });
}
let Z0 = 0;
function Q0(e, t) {
  return Ue(`text-runs-${++Z0}`, e, /* @__PURE__ */ c.jsx(J0, { ...t }));
}
function eS({ assets: e, value: t, disabled: n = !1, onChange: o, onUpload: r }) {
  _e();
  const [s, a] = f.useState(null), [i, l] = f.useState(t);
  f.useEffect(() => l(t), [t]);
  const u = e.filter((m) => m.mediaType.startsWith("image/")), d = [
    { value: "", label: b("canvas.backgroundImageNone") },
    ...u.map((m) => ({
      value: m.id,
      label: `${m.path.split("/").at(-1) ?? m.path} (${m.mediaType})`
    }))
  ];
  return /* @__PURE__ */ c.jsxs(ge, { gap: "xs", className: "canvas-image-input", children: [
    /* @__PURE__ */ c.jsx(
      Jn,
      {
        id: "canvas-background-image",
        label: b("canvas.backgroundImage"),
        value: i?.asset ?? "",
        data: d,
        disabled: n,
        onChange: (m) => {
          const p = m.currentTarget.value, g = p ? { asset: p, fit: i?.fit ?? "fill" } : null;
          l(g), o(g);
        }
      }
    ),
    /* @__PURE__ */ c.jsx(
      Jn,
      {
        id: "canvas-background-image-fit",
        label: b("canvas.backgroundImageFit"),
        value: i?.fit ?? "fill",
        disabled: n || !i,
        data: [
          { value: "fill", label: b("canvas.imageFitFill") },
          { value: "contain", label: b("canvas.imageFitContain") },
          { value: "cover", label: b("canvas.imageFitCover") }
        ],
        onChange: (m) => {
          if (!i) return;
          const p = { ...i, fit: m.currentTarget.value };
          l(p), o(p);
        }
      }
    ),
    /* @__PURE__ */ c.jsxs(Ne, { align: "end", gap: "xs", children: [
      /* @__PURE__ */ c.jsx(
        ea,
        {
          id: "canvas-background-upload",
          label: b("canvas.backgroundImageUpload"),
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
          children: b("canvas.removeBackgroundImage")
        }
      ) : null
    ] })
  ] });
}
let tS = 0;
function nS(e, t) {
  return Ue(
    `canvas-image-${++tS}`,
    e,
    /* @__PURE__ */ c.jsx(eS, { ...t })
  );
}
const oS = [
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
function rS({ value: e, disabled: t, onChange: n }) {
  return _e(), /* @__PURE__ */ c.jsx(
    Tn.Group,
    {
      id: "canvas-anchor-group",
      name: "canvas-anchor",
      value: e,
      onChange: (o) => n(o),
      children: /* @__PURE__ */ c.jsx(Ds, { cols: 3, className: "canvas-size-anchor-grid", children: oS.map((o) => /* @__PURE__ */ c.jsx(
        Tn,
        {
          value: o.value,
          label: /* @__PURE__ */ c.jsx("span", { title: b(o.key), children: o.glyph }),
          "aria-label": b(o.key),
          disabled: t,
          className: "canvas-anchor"
        },
        o.value
      )) })
    }
  );
}
function sS(e, t, n, o) {
  let r = (i, l) => {
  };
  function s() {
    const [i, l] = f.useState(t), [u, d] = f.useState(n);
    return f.useEffect(() => (r = (m, p) => {
      l(m), d(p);
    }, () => {
      r = () => {
      };
    }), []), /* @__PURE__ */ c.jsx(rS, { value: i, disabled: u, onChange: o });
  }
  const a = Ue("canvas-anchor-picker", e, /* @__PURE__ */ c.jsx(s, {}));
  return { setState: (i, l) => r(i, l), destroy: a };
}
const Ro = (e) => typeof e == "function" ? e() : e;
function aS(e) {
  _e();
  const t = Ro(e.label), n = e.title === void 0 ? void 0 : Ro(e.title), o = f.useRef(e.value), r = (s) => {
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
      data: e.options.map((s) => ({ value: s.value, label: Ro(s.label) })),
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
function iS(e) {
  _e();
  const t = Ro(e.label), n = e.title === void 0 ? void 0 : Ro(e.title);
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
let Lc = 0;
function cS(e) {
  _e();
  const [t, n] = f.useState(e.checked);
  return f.useEffect(() => {
    n(e.checked);
  }, [e.checked]), /* @__PURE__ */ c.jsx(
    Qt,
    {
      id: e.id,
      label: Ro(e.label),
      checked: t,
      disabled: e.disabled,
      classNames: e.className ? { input: e.className } : void 0,
      onChange: (o) => {
        n(o.currentTarget.checked), e.onChange(o.currentTarget.checked);
      }
    }
  );
}
function ur(e, t) {
  return Ue(`inspector-checkbox-${++Lc}`, e, /* @__PURE__ */ c.jsx(cS, { ...t }));
}
function ut(e, t) {
  return Ue(`inspector-field-${++Lc}`, e, /* @__PURE__ */ c.jsx(aS, { ...t }));
}
function rt(e, t) {
  return Ue(`inspector-button-${++Lc}`, e, /* @__PURE__ */ c.jsx(iS, { ...t }));
}
function lS({ state: e, onClose: t }) {
  return _e(), f.useEffect(() => {
    e.open && document.querySelector("#context-menu button[role=menuitem]:not(:disabled)")?.focus();
  }, [e.open, e.items]), /* @__PURE__ */ c.jsx(
    Fn,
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
      children: /* @__PURE__ */ c.jsx(ge, { gap: 4, children: e.items.map((n, o) => n.kind === "separator" ? /* @__PURE__ */ c.jsx(Qs, { role: "separator" }, `separator-${o}`) : /* @__PURE__ */ c.jsx(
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
          children: b(n.key)
        },
        `${n.key}-${o}`
      )) })
    }
  );
}
function uS(e) {
  const t = { open: !1, items: [], x: 8, y: 8 };
  let n = t, o = (a) => {
  };
  function r() {
    const [a, i] = f.useState(t);
    return f.useEffect(() => (o = (l) => {
      n = l, i(l);
    }, () => {
      o = () => {
      };
    }), []), /* @__PURE__ */ c.jsx(lS, { state: a, onClose: () => o({ ...n, open: !1 }) });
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
const dS = {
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
}, fS = {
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
function pS({ title: e, initiallyOpen: t, bodyElement: n }) {
  _e();
  const [o, r] = f.useState(t ? e : null), s = dS[e], a = s ? b(s) : e;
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
          /* @__PURE__ */ c.jsx("span", { className: "dock-section-icon", children: /* @__PURE__ */ c.jsx("i", { className: `ph ${fS[e] ?? "ph-sliders-horizontal"}`, "aria-hidden": "true" }) }),
          /* @__PURE__ */ c.jsx(te, { component: "span", className: "dock-section-heading", children: a })
        ] }) }),
        /* @__PURE__ */ c.jsx(Ae.Panel, { children: /* @__PURE__ */ c.jsx("div", { ref: (i) => {
          i && n.parentElement !== i && i.append(n);
        } }) })
      ] })
    }
  );
}
let hS = 0;
function mS(e, t, n) {
  const o = document.createElement("div");
  o.className = "dock-section-host", e.append(o);
  const r = document.createElement("div");
  r.className = "dock-section-body";
  const s = `inspector-section-${++hS}`, a = Ue(
    s,
    o,
    /* @__PURE__ */ c.jsx(pS, { title: t, initiallyOpen: n, bodyElement: r })
  );
  return {
    body: r,
    destroy() {
      a(), o.remove();
    }
  };
}
function $c(e) {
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
let S = $c(null);
function zc(e) {
  return {
    state: $c(e),
    layerQuery: "",
    historySnapshot: null,
    activeDock: "layers",
    templateDraft: null,
    thumbnail: null
  };
}
const pe = new k0(), hn = new f0(), xi = /* @__PURE__ */ new Map(), an = [];
hn.onSettled = (e) => {
  an.push({
    label: e.label,
    ok: e.ok,
    superseded: e.superseded,
    at: performance.now() - e.waitedMs,
    waitedMs: e.waitedMs,
    ranMs: e.ranMs,
    previewSettledAt: null
  }), an.length > 50 && an.shift(), th();
};
function Si(e, t) {
  um(e, t);
}
let eh = !1;
hn.onActiveChange = (e) => {
  eh = e, e ? (sm("info"), Si("ph-circle-notch", "save.working")) : am() !== "error" && Si("ph-check-circle", "save.allChangesSaved");
};
function gS() {
  for (let e = an.length - 1; e >= 0; e--) {
    const t = an[e];
    if (t && t.previewSettledAt === null) {
      t.previewSettledAt = performance.now();
      break;
    }
  }
  th();
}
const vS = new URLSearchParams(window.location.search).has("perf");
window.__assemblashPerf = an;
function th() {
  if (!vS) return;
  let e = document.getElementById("assemblash-perf");
  e || (e = document.createElement("div"), e.id = "assemblash-perf", e.setAttribute(
    "style",
    "position:fixed;bottom:8px;left:8px;z-index:9999;font:11px/1.5 ui-monospace,monospace;background:rgba(0,0,0,.82);color:#eee;padding:6px 9px;border-radius:6px;pointer-events:none;white-space:pre"
  ), document.body.append(e));
  const t = an[an.length - 1], n = t && t.previewSettledAt !== null ? `${Math.round(t.previewSettledAt - t.at)}ms` : "…";
  e.textContent = t ? `${t.label}: waited ${t.waitedMs}ms, ran ${t.ranMs ?? "–"}ms, settled ${n}
queue ${hn.size}, records ${an.length}` : "no interactions yet";
}
const _c = "#3366cc";
function yS(e) {
  return typeof e == "string" ? e : null;
}
const nh = "#111111", oh = 2, bS = ["rect", "ellipse"];
function wS(e) {
  const t = e.clip;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t.shape;
    if (typeof n == "string") return n;
  }
  return null;
}
function Nu(e) {
  const t = e.clip;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t.cornerRadius;
    if (typeof n == "number") return n;
  }
  return 0;
}
function xS(e) {
  if (e.type !== "image") return null;
  const t = e.crop;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t, o = n.x, r = n.y, s = n.width, a = n.height;
    if (typeof o == "number" && typeof r == "number" && typeof s == "number" && typeof a == "number")
      return { x: o, y: r, width: s, height: a };
  }
  return null;
}
function SS(e) {
  return e.type !== "image" && e.type !== "svg" ? null : (S.document?.assets ?? []).find((t) => t.id === e.asset) ?? null;
}
let xt = null, Fc = 0, jn = null, Hn = [], Vt = null, jr = null;
function Y(e) {
  const t = document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function Pu(e) {
  const t = document.createElement("span");
  return t.dataset.i18n = e, t.textContent = b(e), t;
}
const ft = C0();
let kr = "", Wr = null, qr = "layers";
const CS = H0(Y("structure-panel"), {
  document: null,
  selectedIds: [],
  query: kr,
  history: Wr,
  dock: qr
}, {
  setQuery(e) {
    kr = e, Mt();
  },
  select(e, t) {
    S.selection = t ? S.selection.includes(e) ? S.selection.filter((n) => n !== e) : [...S.selection, e] : [e], Mt(), ht(), pt(), window.matchMedia("(max-width: 720px)").matches && Bc()?.type !== "text" && ao(!1);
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
    Mr();
  },
  undo() {
    E.undo.click();
  },
  redo() {
    E.redo.click();
  },
  showDock(e) {
    er(e);
  },
  contextMenu(e, t, n) {
    ht(), pt(), Ir(t, n);
  }
}), Xt = uS(Y("context-menu-root")), E = {
  newProject: Y("new-project"),
  home: Y("home-button"),
  projectAdd: Y("project-add"),
  projectMenu: Y("project-menu"),
  workspace: Y("workspace"),
  renameProject: Y("rename-project"),
  duplicateProject: Y("duplicate-project"),
  deleteProject: Y("delete-project"),
  reload: Y("reload"),
  get search() {
    return Y("project-search");
  },
  recents: Y("recents-mount"),
  canvasEmpty: Y("canvas-empty"),
  canvas: Y("canvas"),
  canvasImage: Y("canvas-image"),
  overlay: Y("overlay"),
  structure: Y("structure-panel"),
  layers: Y("layers"),
  layerSearch: Y("layer-search"),
  inspector: Y("inspector"),
  advancedInspector: Y("advanced-inspector"),
  propertiesPanel: Y("properties-panel"),
  propertiesTab: Y("properties-tab"),
  history: Y("history"),
  layersTab: Y("layers-tab"),
  historyTab: Y("history-tab"),
  layersView: Y("layers-view"),
  historyView: Y("history-view"),
  historyShortcut: Y("history-shortcut"),
  statusChromeRoot: Y("status-chrome-root"),
  version: Y("version"),
  selectTool: Y("select-tool"),
  addPanel: Y("add-panel"),
  addPanelTitle: Y("add-panel-title"),
  addPanelClose: Y("add-panel-close"),
  dockToggle: Y("dock-toggle"),
  addText: Y("add-text"),
  addShape: Y("add-shape"),
  addImage: Y("add-image"),
  uploadFeedback: Y("upload-feedback"),
  openTemplates: Y("open-templates"),
  deleteLayer: Y("delete-layer"),
  groupLayers: Y("group-layers"),
  undo: Y("undo"),
  redo: Y("redo"),
  exportButton: Y("export"),
  shutdown: Y("shutdown"),
  emptyCreate: Y("empty-create"),
  agents: Y("agents"),
  positionPopover: Y("position-popover"),
  positionClose: Y("position-close"),
  positionFields: Y("position-fields"),
  contextMenu: Y("context-menu"),
  stageViewport: Y("stage-viewport"),
  canvasControlsRoot: Y("canvas-controls-root"),
  stage: Y("stage"),
  zoomOut: Y("zoom-out"),
  zoomValue: Y("zoom-value"),
  zoomIn: Y("zoom-in"),
  zoom100: Y("zoom-100"),
  zoomFit: Y("zoom-fit"),
  editCanvas: Y("edit-canvas"),
  panelsToggle: Y("panels-toggle"),
  get templatesPanel() {
    return Y("templates");
  },
  templatesToggle: Y("templates-toggle"),
  get templatesClose() {
    return Y("templates-close");
  },
  settings: Y("settings"),
  settingsForm: Y("settings-form"),
  settingFollow: Y("setting-follow"),
  settingLanguage: Y("setting-language"),
  settingsFontsOpen: Y("settings-fonts-open"),
  settingUpdateCheck: Y("setting-update-check"),
  updateNote: Y("update-note"),
  canvasHints: Y("canvas-hints")
};
im(
  E.statusChromeRoot,
  (e) => {
    ch(e);
  },
  (e) => {
    window.localStorage.setItem("assemblash-update-banner-v1", e), td(null);
  }
);
cm(Y("agents-indicator-root"));
const Yo = T0({
  openProject: (e) => Lh(e),
  search: () => {
    Pe("search", async () => {
      await tr();
    });
  },
  openPageSet: (e) => {
    Xe(), Pe("open page set", () => cC(e));
  },
  openChanged: (e) => {
    const t = E.projectMenu.parentElement, n = E.projectMenu.contains(document.activeElement);
    t.toggleAttribute("data-open", e), E.projectAdd.setAttribute("aria-expanded", String(e)), !e && n && E.projectAdd.focus();
  }
}, document.querySelector(".project-combobox"));
E.projectAdd.addEventListener("click", () => Yo.setOpen());
const jS = v0(), rh = w0();
function Kr(e, t, n, o) {
  jS.request(e, t, n, o);
}
function ve(e, t = "info") {
  dm(e, t);
}
const _n = { families: [], faces: [] }, yn = /* @__PURE__ */ new Map();
let Tu = "";
async function Pe(e, t) {
  await hn.enqueue({ label: e, coalesceKey: null, run: t, onError: (n) => en(e, n) });
}
const kS = {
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
function ma(e) {
  const t = Hp(e);
  if (t) return t;
  const n = kS[e.code];
  return n ? b(n) : `${e.message} (${e.code})`;
}
function en(e, t) {
  Si("ph-warning-circle", "save.needsAttention"), t instanceof Be ? ve(ma(t), "error") : ve(b("errors.unexpected", { message: String(t) }), "error");
}
Y("add-template-section").append(Y("templates-mantine-mount"));
const Ft = D0({
  project: () => S.project,
  document: () => S.document,
  say: ve,
  guard: Pe,
  refresh: () => He()
}), Do = d0({
  project: () => S.project,
  document: () => S.document,
  say: ve,
  guard: Pe,
  refresh: () => He(),
  fontsChanged: (e) => {
    _n.families = [...e.families], _n.faces = [...e.faces], pt();
  }
}, Y("fonts-mantine-mount")), ES = Dx({
  project: () => S.project,
  document: () => S.document,
  pageSet: () => {
    const e = pe.active?.group;
    return e ? { set: e.set, count: e.count } : null;
  },
  say: ve,
  guard: Pe
}), RS = m0({
  create: async (e, t, n, o) => {
    let r = !1;
    return await Pe("create", async () => {
      await Lw(e, t, n, o, e), await tr(e), ve(b("projects.created", { id: e })), r = !0;
    }), r;
  }
}), sh = Ex({ say: ve });
E.agents.addEventListener("click", () => {
  ft.isOpen() && ft.close();
}, { capture: !0 });
const ah = "assemblash-follow-v1";
function Ci() {
  return window.localStorage.getItem(ah) !== "off";
}
function NS(e = "settings-agents") {
  E.settingFollow.checked = Ci();
  const t = Fi(), n = t === "pseudo" ? "en" : t;
  E.settingLanguage.value = n, ft.open(e, { follow: Ci(), language: n });
}
E.settings.addEventListener("click", () => NS());
E.settingLanguage.value = Fi();
E.settingLanguage.addEventListener("change", () => {
  bm(E.settingLanguage.value);
});
rm(() => {
  for (const t of document.querySelectorAll("[data-effect-action]")) {
    const n = t.dataset.effectAction, o = b(n, { effect: t.dataset.effectType ?? "" });
    t.title = o;
    const r = t.querySelector(".sr-only");
    r && (r.textContent = o);
  }
  for (const t of document.querySelectorAll("[data-paint-label-key]")) {
    const n = b(t.dataset.paintLabelKey).toLowerCase();
    t.title = t instanceof HTMLInputElement ? b("canvas.noColor", { label: n }) : b("canvas.removeColor", { label: n });
  }
  for (const t of document.querySelectorAll("[data-resize-handle]"))
    t.setAttribute("aria-label", b("canvas.resizeHandle", { handle: t.dataset.resizeHandle ?? "" }));
  for (const t of document.querySelectorAll("[data-slot-name]"))
    t.title = b("slots.editHint", { name: t.dataset.slotName ?? "" });
  const e = E.canvasImage.dataset.previewName;
  e && (E.canvasImage.alt = b("canvas.previewAlt", { name: e })), S.document && (E.version.textContent = je(Le(S.document)), _i(
    `${je(Math.round(S.document.canvas.width))} × ${je(Math.round(S.document.canvas.height))}`
  ), Ar());
});
E.settingFollow.addEventListener("change", () => {
  window.localStorage.setItem(ah, E.settingFollow.checked ? "on" : "off");
});
E.settingsFontsOpen.addEventListener("click", () => {
  ft.close(), Pe("fonts", () => sl(!0));
});
const PS = "assemblash-update-banner-v1";
async function ih() {
  let e;
  try {
    e = await rx();
  } catch {
    return;
  }
  E.settingUpdateCheck.checked = e.consent === "notify", ed(e.consent === null);
  const t = window.localStorage.getItem(PS), n = e.newer && !!e.latest && t !== e.latest;
  td(n && e.latest ? {
    version: e.latest,
    text: b("updates.versionAvailable", { latest: e.latest, current: e.current }),
    notesUrl: e.notesUrl ?? null
  } : null);
}
async function ch(e) {
  try {
    const t = await sx(e);
    ed(t.consent === null), E.settingUpdateCheck.checked = t.consent === "notify", ve(t.consent === "notify" ? b("updates.checkOn") : b("updates.checkOff"));
  } catch (t) {
    en(b("updates.saveChoiceFailed"), t), ih();
  }
}
E.settingUpdateCheck.addEventListener("change", () => {
  ch(E.settingUpdateCheck.checked ? "notify" : "off");
});
E.settingsForm.addEventListener("submit", (e) => {
  e.submitter?.value === "cancel" && ft.close();
});
function Bc() {
  if (!S.document || S.selection.length !== 1) return null;
  const e = S.selection[0];
  return Ve($e(S.document)).find(({ layer: t }) => t.id === e)?.layer ?? null;
}
function Bt() {
  if (!S.document) return [];
  const e = new Set(S.selection);
  return Ve($e(S.document)).map(({ layer: t }) => t).filter((t) => e.has(t.id));
}
function Oo(e, t = !1) {
  const n = js(e);
  if (n && (!t || e.protected || e.readOnly)) return n;
  if (!S.document) return null;
  const o = Ve($e(S.document));
  let r = o.find((s) => s.layer.id === e.id)?.parent;
  for (; r; ) {
    const s = o.find((i) => i.layer.id === r);
    if (!s) break;
    const a = js(s.layer);
    if (a) return a;
    r = s.parent;
  }
  return null;
}
function st(e) {
  return Oo(e) === null;
}
function ji() {
  if (!S.document || S.selection.length === 0) return !1;
  const e = Ve($e(S.document)), t = new Set(S.selection);
  return S.selection.every((n) => {
    const o = e.find((s) => s.layer.id === n);
    if (!o || !st(o.layer) || !Wc(e, o.parent) || o.layer.transform.width <= 0 || o.layer.transform.height <= 0) return !1;
    let r = o.parent;
    for (; r; ) {
      if (t.has(r)) return !1;
      r = e.find((s) => s.layer.id === r)?.parent ?? null;
    }
    return !0;
  });
}
function TS(e, t) {
  let n = 0, o = { x: 0, y: 0 };
  const r = () => {
    window.clearTimeout(n), n = 0;
  };
  e.addEventListener("pointerdown", (s) => {
    s.pointerType !== "touch" && s.pointerType !== "pen" || (o = { x: s.clientX, y: s.clientY }, n = window.setTimeout(() => {
      Ir(o.x, o.y), navigator.vibrate?.(20);
    }, 550));
  }), e.addEventListener("pointermove", (s) => {
    Math.hypot(s.clientX - o.x, s.clientY - o.y) > 8 && r();
  }), e.addEventListener("pointerup", r), e.addEventListener("pointercancel", r);
}
let Au = null, Mu;
function AS() {
  !S.project || Au === S.project || (Au = S.project, E.canvasHints.hidden = !1, window.clearTimeout(Mu), Mu = window.setTimeout(() => {
    E.canvasHints.hidden = !0;
  }, 5e3));
}
let ki = 0;
async function He() {
  if (Xe(), !S.project) return;
  const e = ++ki, t = await Ko(S.project);
  e !== ki || !S.project || so(t);
}
function so(e) {
  const t = S.drag?.mode === "resize" ? S.drag : jn;
  t && (e.id !== S.document?.id || Le(e) !== t.version) && Xe(), e !== Du && (Du = e, eo += 1), S.document = e, S.selection = S.selection.filter(
    (r) => Ve($e(e)).some(({ layer: s }) => s.id === r)
  ), E.version.textContent = je(Le(e)), E.canvasEmpty.hidden = !0, E.canvas.hidden = !1, E.canvasControlsRoot.hidden = !1, AS(), _i(
    `${je(Math.round(e.canvas.width))} × ${je(Math.round(e.canvas.height))}`
  ), S.slots = e.slots ?? [], Vt !== null && Le(e) !== Vt && Tt();
  const n = `${S.project ?? ""}
${e.canvas.width}
${e.canvas.height}`, o = n !== Ri;
  Ri = n, Ar(), dh(), o ? An() : mh(), Mt(), ht(), pt(), MS().catch((r) => en("presets", r)), WS().catch((r) => en("history", r));
}
let Ei = 0;
async function MS() {
  if (!S.project) return;
  const e = ++Ei, t = await dx(S.project);
  e === Ei && (S.presets = t);
}
const IS = 110, lh = 96, DS = 96;
let Ht = null, cn = 0, No = 0, uh = 1, Er = { x: 0, y: 0 }, Vc = null, Co = null, Ri = null;
function Rt() {
  E.canvas.dataset.view = Ht !== null || No !== 0 ? "moving" : ga.pendingKey !== null || xn.pendingKey !== null ? "loading" : "settled";
}
const ga = new Wp({ onIdle: Rt }), xn = new Wp({ onIdle: Rt });
let Iu = 0, Hc = null, eo = 0, Du = null, Rr = !1, Ou = null, Un = null, Wn = null;
async function OS() {
  await Promise.all([ga.idle(), xn.idle()]);
}
function dh() {
  if (!S.project || !S.document) return;
  const e = S.project, t = Le(S.document), n = eo, o = Go();
  Hc = o, Iu += 1, ga.request(`${e}
${t}
${o}
${Iu}`, async (r) => {
    let s;
    try {
      s = await Qn(Sr(e, t, o, { encode: "fast" }), r);
    } catch (l) {
      !r.aborted && !_p(l) && en("preview", l);
      return;
    }
    const a = S.document;
    if (r.aborted || S.project !== e || !a || eo !== n) {
      URL.revokeObjectURL(s);
      return;
    }
    const i = E.canvasImage.src;
    E.canvasImage.src = s, i.startsWith("blob:") && URL.revokeObjectURL(i), Un = { project: e, revision: n, scale: o }, !S.drag && (Vt === null || t >= Vt) && Tt(), E.canvasImage.dataset.previewName = a.name ?? e, E.canvasImage.alt = b("canvas.previewAlt", { name: a.name ?? e }), Wn && !ph() && ya(), hh(), gS();
  }), Rt();
}
function LS() {
  !S.document || Go() === Hc || dh();
}
function Uc() {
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
function Xr(e = Uc()) {
  if (!S.document) return 1;
  const t = Math.max(1, E.stageViewport.clientWidth - e.left - e.right), n = Math.max(1, E.stageViewport.clientHeight - e.top - e.bottom);
  return Math.min(
    t / S.document.canvas.width,
    n / S.document.canvas.height,
    1
  );
}
function va() {
  return S.zoom ?? Xr();
}
function Go() {
  if (!S.document) return 1;
  const e = Math.max(1, window.devicePixelRatio || 1);
  return Wx(S.document.canvas, va() * e);
}
function fh() {
  return uh * (window.devicePixelRatio || 1);
}
function ph() {
  return !Rr || !S.document || E.canvas.hidden ? !1 : qx(Go(), fh());
}
function ya() {
  const e = Wn;
  Wn = null, e && (e.image.remove(), URL.revokeObjectURL(e.url));
}
function hh() {
  const e = Wn;
  if (!e) return;
  const t = S.document !== null && e.project === S.project && e.revision === eo, n = Un !== null && Un.project === e.project && Un.revision === e.revision;
  e.image.hidden = !(t || n);
}
function Lu() {
  Rr && (Rr = !1, console.warn("the engine does not render preview regions; the editor shows the whole-canvas preview only"), ya());
}
function mh() {
  if (!S.project || !S.document || E.canvas.hidden || !ph()) {
    xn.cancel();
    const d = S.document ? Go() : 0;
    (!Rr || !S.document || E.canvas.hidden || Un !== null && Un.scale >= d) && ya(), Rt();
    return;
  }
  const e = S.project, t = { width: S.document.canvas.width, height: S.document.canvas.height }, n = Le(S.document), o = eo, r = window.devicePixelRatio || 1, s = fh(), a = Kx(t, Eh(E.canvas), Tr()), i = a && Xx(t, a, s, Math.round(DS * r));
  if (!a || !i) {
    xn.cancel(), Rt();
    return;
  }
  const l = Wn;
  if (l && l.project === e && l.revision === o && Math.abs(l.region.scale - i.scale) <= i.scale * 1e-9 && Yx(l.region, a, t, 0.5 / i.scale)) {
    xn.cancel(), Rt();
    return;
  }
  const u = [e, o, i.scale, i.x, i.y, i.w, i.h].join(`
`);
  if (u === Ou) {
    xn.cancel(), Rt();
    return;
  }
  xn.request(u, async (d) => {
    let m;
    try {
      const w = await Xo(
        Sr(e, n, i.scale, { region: i, encode: "fast" }),
        d
      ), k = Zx(new Uint8Array(await w.slice(0, 24).arrayBuffer()));
      if (k && !vu(k, i.pixels)) {
        Lu();
        return;
      }
      m = URL.createObjectURL(w);
    } catch (w) {
      if (d.aborted || _p(w)) return;
      w instanceof Be && w.code === "previewTooLarge" ? Ou = u : en("preview", w);
      return;
    }
    const p = document.createElement("img");
    p.id = "canvas-region", p.alt = "", p.draggable = !1, p.src = m;
    const g = await p.decode().then(() => !0, () => !1), h = d.aborted || S.project !== e || !S.document || eo !== o, v = g && vu({ width: p.naturalWidth, height: p.naturalHeight }, i.pixels);
    if (g && !v && Lu(), h || !v) {
      URL.revokeObjectURL(m);
      return;
    }
    p.style.left = `${i.x / t.width * 100}%`, p.style.top = `${i.y / t.height * 100}%`, p.style.width = `${i.w / t.width * 100}%`, p.style.height = `${i.h / t.height * 100}%`, p.dataset.version = String(n), p.dataset.scale = String(i.scale), p.dataset.region = [i.x, i.y, i.w, i.h].join(",");
    const x = Wn;
    Wn = { project: e, revision: o, region: i, url: m, image: p }, hh(), E.canvasImage.after(p), x && (x.image.remove(), URL.revokeObjectURL(x.url));
  }), Rt();
}
function $S() {
  LS(), mh();
}
function Mt() {
  CS.setSnapshot({
    document: S.document,
    selectedIds: S.selection,
    query: kr,
    history: Wr,
    dock: qr
  });
}
function Nr(e, t) {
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
function Wc(e, t) {
  let n = t;
  for (; n; ) {
    const o = e.find((r) => r.layer.id === n);
    if (!o || o.layer.transform.flipHorizontal || o.layer.transform.flipVertical) return null;
    n = o.parent;
  }
  return Nr(e, t);
}
function ht() {
  if (E.overlay.replaceChildren(), !S.document) return;
  const { width: e, height: t } = S.document.canvas, n = Ve($e(S.document)), o = n.flatMap(({ layer: l, parent: u }) => {
    const d = Wc(n, u);
    return d ? [{
      layer: l,
      x: l.transform.x + d.x,
      y: l.transform.y + d.y,
      width: l.transform.width,
      height: l.transform.height
    }] : [];
  });
  for (const l of o) {
    const u = document.createElement("div");
    u.className = "layer-hitbox", u.dataset.id = l.layer.id, u.style.left = `${l.x / e * 100}%`, u.style.top = `${l.y / t * 100}%`, u.style.width = `${l.width / e * 100}%`, u.style.height = `${l.height / t * 100}%`, u.style.transformOrigin = "center", u.style.transform = `rotate(${l.layer.transform.rotation ?? 0}deg)`, u.addEventListener("pointerdown", (d) => {
      d.shiftKey || d.ctrlKey || d.metaKey ? S.selection = S.selection.includes(l.layer.id) ? S.selection.filter((m) => m !== l.layer.id) : [...S.selection, l.layer.id] : S.selection.includes(l.layer.id) || (S.selection = [l.layer.id]), Mt(), pt(), ht();
    }), u.addEventListener("dblclick", (d) => {
      d.stopPropagation(), l.layer.type === "text" && Lo(l.layer);
    }), u.addEventListener("contextmenu", (d) => {
      d.preventDefault(), S.selection.includes(l.layer.id) || (S.selection = [l.layer.id]), Mt(), pt(), ht(), Ir(d.clientX, d.clientY);
    }), TS(u), E.overlay.append(u);
  }
  const r = o.filter(({ layer: l }) => S.selection.includes(l.id));
  if (r.length === 0) return;
  xh(r.map(({ layer: l }) => l.id));
  const s = r.length === 1 ? {
    x: r[0].x,
    y: r[0].y,
    width: r[0].width,
    height: r[0].height
  } : Ic(r.map((l) => ({
    x: l.x,
    y: l.y,
    width: l.width,
    height: l.height,
    rotation: l.layer.transform.rotation ?? 0
  }))), a = document.createElement("div");
  if (a.className = "handle-box", a.style.left = `${s.x / e * 100}%`, a.style.top = `${s.y / t * 100}%`, a.style.width = `${s.width / e * 100}%`, a.style.height = `${s.height / t * 100}%`, a.style.transformOrigin = "center", r.length === 1 && (a.style.transform = `rotate(${r[0]?.layer.transform.rotation ?? 0}deg)`), a.dataset.ids = S.selection.join(","), a.addEventListener("contextmenu", (l) => {
    l.preventDefault(), l.stopPropagation(), Ir(l.clientX, l.clientY);
  }), r.every(({ layer: l }) => st(l))) {
    a.addEventListener("pointerdown", (u) => qa(u, r, s, "move")), a.addEventListener("dblclick", (u) => {
      u.stopPropagation();
      const d = r.length === 1 && r[0]?.layer.type === "text" ? r[0].layer : null;
      d && Lo(d);
    }), ji() || (a.title = b("canvas.resizeUnavailable"));
    for (const u of ji() ? ["nw", "n", "ne", "e", "se", "s", "sw", "w"] : []) {
      const d = document.createElement("button");
      d.type = "button", d.className = `resize-handle handle-${u}`, d.dataset.handle = u, d.dataset.resizeHandle = u, d.setAttribute("aria-label", b("canvas.resizeHandle", { handle: u })), d.title = b("canvas.resizeHelp"), d.setAttribute("aria-description", d.title), d.dataset.i18nAttr = "title:canvas.resizeHelp;aria-description:canvas.resizeHelp", d.addEventListener("pointerdown", (m) => {
        m.stopPropagation(), qa(m, r, s, "resize", u);
      }), a.append(d);
    }
    const l = document.createElement("button");
    l.type = "button", l.className = "rotation-handle", l.setAttribute("aria-label", b("canvas.rotateSelection")), l.dataset.i18nAttr = "aria-label:canvas.rotateSelection", l.innerHTML = '<i class="ph ph-arrow-clockwise" aria-hidden="true"></i>', l.addEventListener("pointerdown", (u) => {
      u.stopPropagation(), qa(u, r, s, "rotate");
    }), a.append(l);
  } else
    a.classList.add("guarded"), a.title = r.map(({ layer: l }) => Oo(l)).filter(Boolean).join("; ");
  E.overlay.append(a);
}
function zS(e) {
  if (!S.document) return;
  const t = S.document.canvas, n = document.createElement("form");
  n.id = "canvas-settings", n.className = "canvas-settings", n.setAttribute("aria-label", b("canvas.settingsLabel")), n.innerHTML = [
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
  xe.push(ut(o, {
    id: "canvas-width",
    label: () => b("canvas.widthPx"),
    value: String(t.width),
    type: "number",
    min: 0,
    step: "any",
    onMount: (P) => {
      s = P, R();
    },
    onCommit: () => {
    }
  })), xe.push(ut(r, {
    id: "canvas-height",
    label: () => b("canvas.heightPx"),
    value: String(t.height),
    type: "number",
    min: 0,
    step: "any",
    onMount: (P) => {
      a = P, R();
    },
    onCommit: () => {
    }
  }));
  const l = n.querySelector("#canvas-transparent-mount"), u = n.querySelector("#canvas-size-anchor-grid"), d = n.querySelector(".canvas-anchor-fieldset"), m = n.querySelector("#canvas-apply-mount");
  let p = t.background ?? "#ffffff", g = t.backgroundImage ?? null, h = t.background == null, v = "top-left";
  ms(
    n.querySelector("#canvas-background-paint"),
    "canvas-background",
    b("common.background"),
    p,
    !1,
    (P) => {
      p = P, h = !1, k(), R();
    }
  );
  const x = () => ({
    id: "canvas-transparent",
    label: () => b("canvas.transparentBackground"),
    checked: h,
    onChange(P) {
      h = P, R();
    }
  });
  let w = ur(l, x());
  xe.push(() => w());
  function k() {
    Li(() => {
      w(), w = ur(l, x());
    });
  }
  const C = sS(u, v, !0, (P) => {
    v = P, R();
  });
  xe.push(C.destroy), xe.push(nS(n.querySelector("#canvas-background-image-mount"), {
    assets: S.document.assets ?? [],
    value: g,
    onChange(P) {
      g = P, se(P ? "set canvas background image" : "clear canvas background image", P ? { op: "updateCanvas", backgroundImage: P } : { op: "updateCanvas", clearBackgroundImage: !0 });
    },
    onUpload(P) {
      const I = S.project;
      I && Pe("upload canvas background image", async () => {
        const y = await Mc(I, P), A = {
          op: "updateCanvas",
          backgroundImage: { asset: y.asset.id, fit: g?.fit ?? "fill" }
        }, O = await ro(I, A, y.version);
        ve(b("status.editDone", { version: O.version })), O.document ? so(O.document) : await He();
      });
    }
  })), xe.push(rt(m, {
    id: "canvas-apply",
    type: "submit",
    label: () => b("canvas.applyChanges"),
    className: "primary",
    disabled: !0,
    onMount: (P) => {
      i = P, R();
    },
    onClick: () => {
    }
  }));
  const j = () => !!(s && a && (Number(s.value) !== t.width || Number(a.value) !== t.height));
  function R() {
    if (!(!s || !a || !i)) {
      for (const P of [s, a])
        P.setCustomValidity(Number.isFinite(P.valueAsNumber) && P.valueAsNumber > 0 ? "" : b("canvas.invalidDimension"));
      d.disabled = !j(), C.setState(v, !j()), i.disabled = !j() && $u(h ? null : p, t.background ?? null);
    }
  }
  n.addEventListener("input", R), n.addEventListener("change", R), n.addEventListener("submit", (P) => {
    if (P.preventDefault(), R(), !i || i.disabled || !n.reportValidity() || !s || !a) return;
    const I = h ? null : p, y = {
      op: "updateCanvas",
      ...j() ? { width: Number(s.value), height: Number(a.value), anchor: v } : {},
      ...$u(I, t.background ?? null) ? {} : { background: I }
    };
    i.disabled = !0, se("update canvas", y);
  }), R(), e.append(n);
}
function Pr(e, t) {
  const n = mS(
    e,
    t,
    !["Clip and mirror", "Appearance", "Effects", "Presets", "Slots"].includes(t)
  );
  return vh.push(n.destroy), n.body;
}
const gh = [], xe = [], vh = [];
let kn = 0;
function ms(e, t, n, o, r, s, a, i, l = !1) {
  xe.push(q0(e, { id: t, label: n, value: o, disabled: r, onCommit: s, className: a, clear: i, compact: l }));
}
function $u(e, t) {
  return JSON.stringify(e) === JSON.stringify(t);
}
function zu(e, t) {
  const n = c0({ store: () => _n }, (o) => {
    se("change font", { op: "update", id: e.id, fontFamily: o });
  });
  return gh.push(n), n.setFamily(e.fontFamily), n.setDisabled(t), n;
}
let _u = "";
function _S(e) {
  const t = e.map((n) => n.id).join(",");
  t !== _u && e.length === 1 && e[0]?.type === "text" && (er("properties"), window.matchMedia("(max-width: 720px)").matches && ao(!0)), _u = t;
}
function pt() {
  Li(FS);
}
function FS() {
  for (const y of gh.splice(0)) y.destroy();
  for (const y of xe.splice(0)) y();
  for (const y of vh.splice(0)) y();
  yi(E.inspector), yi(E.advancedInspector), E.inspector.replaceChildren(), E.advancedInspector.replaceChildren();
  let e = E.advancedInspector;
  const t = (y) => (e = Pr(E.advancedInspector, y), e), n = Bt(), o = n.length === 1 ? n[0] ?? null : null;
  _S(n);
  const r = n.map((y) => y.id).join(",");
  if (r !== Tu && (yn.clear(), Tu = r), E.deleteLayer.disabled = n.length === 0 || n.some((y) => !st(y)), E.groupLayers.disabled = n.length < 2 || n.some((y) => !st(y)), Gc(n), E.inspector.hidden = n.length === 0, n.length === 0) {
    const y = document.createElement("p");
    if (y.className = "empty-panel-copy", y.dataset.i18n = S.document ? "editor.setCanvasHint" : "editor.openProjectHint", y.textContent = b(S.document ? "editor.setCanvasHint" : "editor.openProjectHint"), e.append(y), S.document) {
      const A = Pr(E.advancedInspector, "Canvas");
      zS(A);
    }
    return;
  }
  const s = n.some((y) => !st(y));
  let a = 0;
  const i = (y, A, O, $ = s, _ = "toolbar-action", F, B = !1) => {
    const V = document.createElement("span");
    return V.className = "inspector-button-host", V.style.display = "contents", xe.push(rt(V, {
      id: `inspector-action-${++a}`,
      label: () => b(y),
      icon: A,
      className: _,
      iconOnly: B,
      disabled: $,
      onMount(T) {
        T.title = b(y), F?.(T);
      },
      onClick: O
    })), V;
  };
  if (o?.type === "text") {
    const y = document.createElement("label");
    y.className = "toolbar-field toolbar-font", y.append(Pu("editor.fontFamily")), y.firstElementChild?.classList.add("sr-only");
    const A = zu(o, s);
    y.append(A.root), E.inspector.append(y);
    const O = document.createElement("span");
    O.className = "toolbar-field toolbar-number", xe.push(ut(O, {
      id: "toolbar-font-size",
      label: () => b("editor.fontSize"),
      value: String(o.fontSize),
      type: "number",
      size: "xs",
      min: 1,
      disabled: s,
      className: "toolbar-font-size",
      onCommit: (F) => {
        se("change font size", {
          op: "update",
          id: o.id,
          fontSize: Number(F)
        });
      }
    })), E.inspector.append(O);
    const $ = document.createElement("div");
    $.className = "toolbar-paint", ms(
      $,
      "text-color",
      b("editor.textColour"),
      o.color ?? "#000000",
      s,
      (F) => {
        se("change colour", { op: "update", id: o.id, color: F });
      },
      "toolbar-colour",
      void 0,
      !0
    ), E.inspector.append($);
    for (const [F, B] of [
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
      }[F], T = i(V, B, () => {
        se(`align text ${F}`, { op: "update", id: o.id, align: F });
      }, s, "icon-button toolbar-icon", (N) => {
        const M = (o.align ?? "left") === F;
        N.dataset.textAlign = F, N.classList.toggle("selected", M), N.setAttribute("aria-pressed", String(M));
      }, !0);
      E.inspector.append(T);
    }
    const _ = document.createElement("span");
    _.className = "toolbar-divider", E.inspector.append(_);
  } else {
    const y = document.createElement("span");
    y.className = "selection-label", n.length === 1 ? y.textContent = o?.type ?? b("editor.layerGeneric") : (y.dataset.i18nCount = "editor.layerCount", y.dataset.count = String(n.length), y.textContent = Et("editor.layerCount", n.length)), E.inspector.append(y);
  }
  const l = n.map((y) => y.id);
  if (E.inspector.append(
    i("editor.centreHorizontally", "ph-align-center-horizontal", () => {
      se("centre horizontally", { op: "centerOnCanvas", ids: l, axis: "horizontal" });
    }),
    i("editor.centreVertically", "ph-align-center-vertical", () => {
      se("centre vertically", { op: "centerOnCanvas", ids: l, axis: "vertical" });
    }),
    i("position.title", "ph-bounding-box", () => no(), !1, "toolbar-action position-button"),
    i("layers.groupButton", "ph-stack", () => {
      l.length > 1 && se("group", { op: "group", ids: l });
    }, s || l.length < 2),
    i("editor.duplicate", "ph-copy", () => {
      St("duplicate", l.map((y) => ({ op: "duplicate", id: y })));
    })
  ), !o) {
    const y = document.createElement("p");
    y.className = "empty-panel-copy";
    const A = n.filter(($) => $.type === "text"), O = A.length > 1 && new Set(A.map(($) => $.fontFamily)).size > 1;
    y.dataset.i18n = O ? "properties.mixedFonts" : "editor.selectionCountHint", y.textContent = O ? b("properties.mixedFonts") : b("editor.selectionCountHint", { count: n.length }), e.append(y);
    return;
  }
  const u = Oo(o);
  if (u) {
    const y = document.createElement("p");
    y.className = "guarded-note", y.textContent = u, e.append(y);
  }
  const d = (y, A, O, $ = "number", _, F, B = !1) => {
    const V = document.createElement("div");
    V.className = "field", xe.push(ut(V, {
      id: F ?? `field-${y.replaceAll(".", "-")}`,
      label: () => b(y),
      value: A,
      type: $,
      className: F,
      disabled: u !== null || B,
      list: _,
      onCommit(T) {
        if (T === A) return;
        const N = O(T);
        N && se(`change ${b(y)}`, N);
      }
    })), e.append(V);
  }, m = (y, A, O, $, _, F = !1) => {
    const B = document.createElement("div");
    B.className = "field", xe.push(ut(B, {
      id: A,
      label: () => b(y),
      value: O,
      className: A,
      disabled: u !== null || F,
      options: $,
      onCommit: _
    })), e.append(B);
  }, p = (y, A, O, $, _) => {
    const F = document.createElement("div");
    F.className = "field paint-field", ms(
      F,
      A,
      b(y),
      O,
      u !== null,
      (B) => {
        se(`change ${b(y)}`, $(B));
      },
      A,
      _ ? {
        label: b("canvas.none"),
        className: _.className,
        title: b("canvas.removeColor", { label: b(y).toLowerCase() }),
        disabled: _.disabled,
        onClear: _.onClear
      } : void 0
    ), e.append(F);
  };
  if (o.type === "text") {
    e = t("Typography");
    const y = document.createElement("span");
    y.style.display = "contents", xe.push(rt(y, {
      id: "edit-layer-text",
      label: () => b("canvas.editText"),
      icon: "ph-pencil-simple",
      className: "wide-action edit-text-button",
      disabled: u !== null,
      onClick: () => Lo(o)
    })), e.append(y);
    const A = _n.families.includes(o.fontFamily), O = document.createElement("div");
    O.className = "current-font-summary";
    const $ = document.createElement("strong");
    $.className = "current-font-family", $.textContent = o.fontFamily;
    const _ = document.createElement("span");
    if (_.className = "current-font-face", _.textContent = `${o.fontWeight ?? 400} · ${o.fontStyle ?? "normal"} · ${o.fontSize} px`, O.append($, _), A) {
      const D = document.createElement("span");
      D.className = "current-font-specimen";
      const L = _n.faces.find(
        (U) => U.family === o.fontFamily && U.weight === (o.fontWeight ?? 400) && U.style === (o.fontStyle ?? "normal")
      );
      if (L)
        Kp(D, L);
      else {
        const U = document.createElement("span");
        U.className = "font-specimen-status", U.textContent = b("fonts.previewUnavailable"), D.append(U);
      }
      O.append(D);
    } else {
      const D = document.createElement("p");
      D.className = "current-font-status", D.dataset.i18n = "properties.fontMissing", D.textContent = b("properties.fontMissing");
      const L = document.createElement("span");
      L.style.display = "contents", xe.push(rt(L, {
        id: "install-fonts",
        label: () => b("fonts.installFonts"),
        className: "small",
        onClick: () => {
          Pe("fonts", () => sl(!0));
        }
      })), O.append(D, L);
    }
    e.append(O);
    const F = document.createElement("label");
    F.className = "field", F.append(Pu("properties.font"));
    const B = zu(o, u !== null);
    F.append(B.root), e.append(F), d("properties.fontSize", String(o.fontSize), (D) => ({ op: "update", id: o.id, fontSize: Number(D) })), d("properties.lineHeight", String(o.lineHeight ?? 1.2), (D) => ({ op: "update", id: o.id, lineHeight: Number(D) })), d("properties.paragraphSpacing", String(o.paragraphSpacing ?? 0), (D) => ({ op: "update", id: o.id, paragraphSpacing: Number(D) }));
    const V = Xp(o.fontFamily, _n.faces);
    if (V.length) {
      const D = o.fontWeight ?? 400, L = o.fontStyle ?? "normal", U = [.../* @__PURE__ */ new Set([
        ...V.filter((W) => W.style === L).map((W) => W.weight),
        D
      ])].sort((W, J) => W - J);
      m(
        "properties.weight",
        "font-weight",
        String(D),
        U.map((W) => ({ value: String(W), label: String(W) })),
        (W) => {
          se("change Weight", { op: "update", id: o.id, fontWeight: Number(W) });
        }
      );
    } else
      d("properties.weight", String(o.fontWeight ?? 400), (D) => ({ op: "update", id: o.id, fontWeight: Number(D) }));
    d("properties.letterSpacing", String(o.letterSpacing ?? 0), (D) => ({ op: "update", id: o.id, letterSpacing: Number(D) }));
    const T = o.fontStyle ?? "normal", N = o.fontWeight ?? 400, M = V.filter((D) => D.weight === N).map((D) => D.style === "oblique" ? "italic" : D.style), z = V.length ? [.../* @__PURE__ */ new Set([...M, T])] : [T];
    if (m(
      "properties.style",
      "font-style",
      o.fontStyle ?? "normal",
      z.map((D) => ({ value: D, label: D })),
      (D) => {
        se("change font style", { op: "update", id: o.id, fontStyle: D });
      }
    ), m(
      "properties.verticalAlign",
      "vertical-align",
      o.verticalAlign ?? "top",
      ["top", "middle", "bottom"].map((D) => ({ value: D, label: D })),
      (D) => {
        se("change vertical align", { op: "update", id: o.id, verticalAlign: D });
      }
    ), p(
      "properties.colour",
      "text-fill",
      o.color ?? "#000000",
      (D) => ({ op: "update", id: o.id, color: D })
    ), p(
      "properties.strokeColour",
      "text-stroke",
      o.stroke?.color ?? "#000000",
      (D) => ({ op: "update", id: o.id, stroke: { color: D, width: o.stroke?.width ?? 1 } }),
      { className: "text-stroke-none", disabled: !o.stroke, onClear: () => {
        se("clear text stroke", { op: "update", id: o.id, stroke: null });
      } }
    ), d("properties.strokeWidth", String(o.stroke?.width ?? 1), (D) => ({ op: "update", id: o.id, stroke: { color: o.stroke?.color ?? "#000000", width: Number(D) } })), S.project && S.document) {
      const D = Vu(S.project, S.document, o), L = document.createElement("div");
      e.append(L), xe.push(Q0(L, {
        capture: D,
        layer: o,
        drafts: xi,
        disabled: u !== null,
        fonts: { store: () => _n },
        submit: KS,
        reload: async () => {
          const U = await hn.outcome("reload runs", async () => {
            if (S.project !== D.project || S.document?.id !== D.document) throw new Error(b("runs.notSent"));
            const W = await Ko(D.project);
            if (S.project !== D.project || S.document?.id !== D.document) throw new Error(b("runs.notSent"));
            const J = Ve($e(W)).find((fe) => fe.layer.id === D.layer)?.layer;
            if (!J || J.type !== "text") throw new Error(b("runs.notSent"));
            xi.set(Oc(D), Qp(Vu(D.project, W, J))), so(W);
          });
          return U.status === "refused" ? String(U.error) : null;
        }
      }));
    }
  }
  t("Transform");
  const g = document.createElement("div");
  g.className = "property-grid";
  const h = (y, A, O) => {
    const $ = `transform-${y.split(".").at(-1)}`, _ = document.createElement("div");
    _.className = "field", xe.push(ut(_, {
      id: $,
      label: () => b(y),
      value: A,
      type: "number",
      className: $,
      disabled: u !== null,
      onCommit(F) {
        const B = O(F);
        B && se(`change ${b(y)}`, B);
      }
    })), g.append(_);
  }, v = o.transform;
  if (h("properties.x", String(v.x), (y) => Fu(o, Number(y), v.y)), h("properties.y", String(v.y), (y) => Fu(o, v.x, Number(y))), h("properties.width", String(v.width), (y) => Bu(o, Number(y), v.height)), h("properties.height", String(v.height), (y) => Bu(o, v.width, Number(y))), h("properties.rotation", String(v.rotation ?? 0), (y) => ({ op: "rotate", id: o.id, degrees: Number(y) })), h("properties.opacity", String(o.opacity ?? 1), (y) => ({ op: "update", id: o.id, opacity: Number(y) })), e.append(g), (o.type === "image" || o.type === "svg") && (e = t("Media"), m(
    "properties.fit",
    "layer-fit",
    o.fit ?? "fill",
    ax.map((y) => ({ value: y, label: y })),
    (y) => {
      se("change fit", { op: "update", id: o.id, fit: y });
    }
  ), o.type === "image")) {
    const y = xS(o), A = SS(o), O = A?.width ?? null, $ = A?.height ?? null, _ = typeof O == "number" && O > 0 && typeof $ == "number" && $ > 0, F = document.createElement("p");
    F.className = "hint";
    const B = _ ? "canvas.cropAvailableHint" : "canvas.cropUnavailableHint";
    F.dataset.i18n = B, F.textContent = b(B), e.append(F);
    const V = y ?? { x: 0, y: 0, width: O ?? 0, height: $ ?? 0 }, T = (D, L, U, W) => {
      d(D, String(U), (J) => W(Number(J)), "number", void 0, L, !_);
    }, N = (D) => !Number.isFinite(D.x) || !Number.isFinite(D.y) || !(D.width > 0) || !(D.height > 0) ? null : { op: "update", id: o.id, crop: D };
    T("canvas.cropX", "crop-x", V.x, (D) => N({ ...V, x: D })), T("canvas.cropY", "crop-y", V.y, (D) => N({ ...V, y: D })), T("canvas.cropWidth", "crop-width", V.width, (D) => N({ ...V, width: D })), T("canvas.cropHeight", "crop-height", V.height, (D) => N({ ...V, height: D }));
    const M = document.createElement("div");
    M.className = "field";
    const z = document.createElement("span");
    z.style.display = "contents", xe.push(rt(z, {
      id: "clear-image-crop",
      label: () => b("canvas.clearCrop"),
      title: () => b("canvas.wholeImage"),
      className: "small crop-clear",
      disabled: u !== null || y === null,
      onClick: () => {
        se("clear crop", { op: "update", id: o.id, crop: null });
      }
    })), M.append(z), e.append(M);
  }
  const x = Xw(o);
  if (x) {
    e = t("Generated");
    const y = document.createElement("p");
    if (y.className = "hint", y.dataset.i18n = "generated.inspectorHint", y.textContent = b("generated.inspectorHint"), e.append(y), x.kind === "chart") {
      const $ = typeof x.spec.type == "string" ? x.spec.type : "bar";
      m(
        "generated.chartType",
        "generated-layer-chart-type",
        $,
        $p.map((_) => ({ value: _, label: b(Gp[_]) })),
        (_) => {
          _ !== $ && Pe("change chart type", async () => {
            if (!S.project || !S.document) return;
            const F = await iu(
              S.project,
              o.id,
              { chartType: _ },
              Le(S.document)
            );
            ve(b("generated.regeneratedVersion", { version: F.version })), await He();
          });
        }
      );
    }
    const A = document.createElement("div");
    A.className = "field";
    const O = document.createElement("span");
    O.style.display = "contents", xe.push(rt(O, {
      id: "generated-layer-replace-spec",
      label: () => b("generated.replaceSpec"),
      title: () => b("generated.replaceSpecTitle"),
      className: "small",
      disabled: u !== null,
      onClick: () => rh.replace(x.kind, x.spec, ($) => _h("replace generated spec", async () => {
        if (!S.project || !S.document || !("spec" in $)) return;
        const _ = await iu(
          S.project,
          o.id,
          { spec: $.spec },
          Le(S.document)
        );
        ve(b("generated.regeneratedVersion", { version: _.version })), await He();
      }))
    })), A.append(O), e.append(A);
  }
  if (o.type === "shape") {
    e = t("Shape");
    const y = zp(o), A = o.stroke?.color ?? nh, O = o.stroke?.width ?? oh, $ = (D, L, U, W, J, fe) => {
      const oe = document.createElement("div");
      oe.className = "field shape-field";
      const ne = document.createElement("span");
      ne.dataset.i18n = D, ne.textContent = b(D);
      const de = document.createElement("span");
      de.className = "shape-paint", ms(
        de,
        L,
        b(D),
        U,
        u !== null,
        (X) => {
          se(`change ${b(D)}`, J(X));
        },
        L,
        {
          label: b("canvas.none"),
          className: `small ${L}-none`,
          title: b("canvas.removeColor", { label: b(D).toLowerCase() }),
          disabled: !W,
          onClear: () => {
            se(`clear ${b(D)}`, fe());
          }
        }
      ), W || (de.title = b("canvas.noColor", { label: b(D).toLowerCase() })), oe.append(ne, de), e.append(oe);
    };
    $(
      "properties.fill",
      "shape-fill",
      o.fill ?? _c,
      !!o.fill,
      (D) => ({ op: "update", id: o.id, fill: D }),
      () => ({ op: "update", id: o.id, fill: null })
    ), $(
      "properties.stroke",
      "shape-stroke",
      A,
      !!o.stroke,
      (D) => ({ op: "update", id: o.id, stroke: { color: D, width: O } }),
      () => ({ op: "update", id: o.id, stroke: null })
    ), d(
      "properties.strokeWidth",
      String(O),
      (D) => ({
        op: "update",
        id: o.id,
        stroke: { color: A, width: Number(D) }
      }),
      "number",
      void 0,
      "shape-stroke-width"
    ), y === "rect" && d(
      "properties.cornerRadius",
      String(ix(o)),
      (D) => ({ op: "update", id: o.id, cornerRadius: Number(D) }),
      "number",
      void 0,
      "shape-corner-radius"
    );
    const _ = (D, L) => {
      const U = yn.get(L);
      if (!U) return;
      const W = document.createElement("span");
      W.className = `control-error ${L}-note`, W.textContent = U, D.append(W);
    }, F = (D) => (L) => {
      yn.set(
        D,
        L instanceof Be ? ma(L) : String(L)
      ), pt();
    }, B = document.createElement("div");
    B.className = "field shape-field shape-path";
    const V = o.shape, T = y === "path" && typeof V.d == "string" ? V.d : "";
    xe.push(ut(B, {
      id: "shape-path-d",
      label: () => b("canvas.pathData"),
      type: "textarea",
      value: T,
      className: "shape-path-d",
      rows: 3,
      maxLength: 2048,
      disabled: u !== null,
      onCommit: (D) => {
        const L = D.trim();
        !L || L === T || (yn.delete("path-d"), se("set path data", {
          op: "update",
          id: o.id,
          shape: { kind: "path", d: L }
        }, F("path-d")));
      }
    })), _(B, "path-d"), e.append(B);
    const N = document.createElement("div");
    N.className = "field shape-field shape-dash-row";
    const M = (o.stroke?.dashArray ?? []).join(", ");
    xe.push(ut(N, {
      id: "shape-dash",
      label: () => b("canvas.dashPattern"),
      type: "text",
      value: M,
      className: "shape-dash",
      placeholder: b("canvas.dashExample"),
      disabled: u !== null,
      onCommit: (D) => {
        const L = D.trim();
        yn.delete("dash");
        const U = L ? L.split(",").map((J) => Number(J.trim())) : [];
        if (U.some((J) => !Number.isFinite(J) || J <= 0)) {
          yn.set("dash", b("canvas.dashPositiveError")), pt();
          return;
        }
        if (U.length > cu) {
          yn.set("dash", b("canvas.dashMaxError", { count: cu })), pt();
          return;
        }
        const W = {
          ...o.stroke ?? { color: A, width: O },
          dashArray: U.length ? U : null
        };
        se("change dash pattern", { op: "update", id: o.id, stroke: W }, F("dash"));
      }
    })), _(N, "dash"), e.append(N);
    const z = (D, L, U, W) => {
      const J = o.stroke?.[U], fe = typeof J == "string" ? J : null, oe = fe && !W.includes(fe) ? [...W, fe] : [...W];
      m(D, L, fe ?? W[0] ?? "", oe.map((ne) => ({ value: ne, label: ne })), (ne) => {
        const de = {
          ...o.stroke ?? { color: A, width: O },
          [U]: ne
        };
        se(`change ${b(D).toLowerCase()}`, { op: "update", id: o.id, stroke: de });
      });
    };
    if (z("properties.lineCap", "shape-stroke-cap", "lineCap", ["butt", "round", "square"]), z("properties.lineJoin", "shape-stroke-join", "lineJoin", ["miter", "round", "bevel"]), y === "line") {
      const D = (L, U, W) => {
        const J = V[W], fe = typeof J == "string" && J !== "none" && !["arrow", "circle"].includes(J) ? ["none", "arrow", "circle", J] : ["none", "arrow", "circle"];
        m(
          L,
          U,
          typeof J == "string" ? J : "none",
          fe.map((oe) => ({ value: oe, label: oe })),
          (oe) => {
            se(`change ${b(L).toLowerCase()}`, {
              op: "update",
              id: o.id,
              [W]: oe
            });
          }
        );
      };
      D("properties.markerStart", "shape-marker-start", "markerStart"), D("properties.markerEnd", "shape-marker-end", "markerEnd");
    }
  }
  e = t("Clip and mirror");
  const w = wS(o), k = [...bS];
  w && !k.includes(w) && k.push(w), m("properties.clip", "clip-shape", w ?? "none", ["none", ...k].map((y) => ({ value: y, label: y })), (y) => {
    if (y === (w ?? "none")) return;
    const A = y === "none" ? null : y === "rect" ? { shape: "rect", cornerRadius: Nu(o) } : { shape: y };
    se("change clip", { op: "update", id: o.id, clip: A });
  }), w === "rect" && d(
    "properties.clipRadius",
    String(Nu(o)),
    (y) => ({
      op: "update",
      id: o.id,
      clip: { shape: "rect", cornerRadius: Number(y) }
    }),
    "number",
    void 0,
    "clip-radius"
  );
  const C = document.createElement("div");
  C.className = "property-flags";
  const j = (y, A, O, $) => {
    const _ = document.createElement("div");
    _.className = "field checkbox", xe.push(ur(_, {
      id: A,
      label: () => b(y),
      checked: $,
      disabled: u !== null,
      className: A,
      onChange: (F) => {
        se(b(y).toLowerCase(), { op: "update", id: o.id, [O]: F });
      }
    })), C.append(_);
  };
  j("properties.flipHorizontal", "flip-horizontal", "flipHorizontal", o.transform.flipHorizontal ?? !1), j("properties.flipVertical", "flip-vertical", "flipVertical", o.transform.flipVertical ?? !1), e.append(C), e = t("Appearance"), m(
    "properties.blendMode",
    "blend-mode",
    o.blendMode ?? "normal",
    cx.map((y) => ({ value: y, label: y })),
    (y) => {
      se("change blend mode", { op: "update", id: o.id, blendMode: y });
    }
  ), BS(E.advancedInspector, o, u !== null), VS(E.advancedInspector, o, u !== null), HS(E.advancedInspector, o);
  const R = document.createElement("div");
  R.className = "property-flags";
  const P = document.createElement("div");
  P.className = "field checkbox", xe.push(ur(P, {
    id: "layer-visible",
    label: () => b("properties.visible"),
    checked: o.visible ?? !0,
    disabled: u !== null,
    onChange: (y) => {
      se("show/hide", { op: "setVisible", id: o.id, visible: y });
    }
  }));
  const I = document.createElement("div");
  I.className = "field checkbox", xe.push(ur(I, {
    id: "layer-locked",
    label: () => b("properties.locked"),
    checked: o.locked ?? !1,
    disabled: Oo(o, !0) !== null,
    onChange: (y) => {
      se(y ? "lock layer" : "unlock layer", { op: "setLocked", id: o.id, locked: y });
    }
  })), R.append(P, I), e.append(R);
}
function Wa(e) {
  return e === "hueRotate" ? b("effects.hueRotate") : e === "invert" ? b("effects.invert") : e.replace(/([A-Z])/g, " $1").replace(/^./, (t) => t.toUpperCase());
}
function BS(e, t, n) {
  const o = t.effects ?? [], r = Pr(e, "Effects"), s = (d) => {
    se("effects", { op: "update", id: t.id, effects: d });
  };
  for (const [d, m] of o.entries()) {
    const p = document.createElement("div");
    p.className = "effect-row", p.dataset.effect = m.type;
    const g = document.createElement("span");
    g.className = "effect-name", g.textContent = Wa(m.type), (m.type === "hueRotate" || m.type === "invert") && (g.dataset.i18n = `effects.${m.type}`), p.append(g);
    const h = lx(m);
    h.length > 1 && p.classList.add("multi");
    const v = (k) => {
      const C = document.createElement("span");
      C.className = "effect-input-host";
      const j = `effect-${t.id}-${d}-${k.name}`;
      return xe.push(ut(C, {
        id: j,
        label: () => `${Wa(m.type)} ${k.name === "degrees" ? b("effects.degrees") : m.type === "invert" && k.name === "amount" ? b("effects.amount") : k.name}`,
        value: String(k.value),
        type: k.kind === "color" ? "text" : "number",
        step: k.kind === "number" ? k.name === "degrees" ? "1" : "0.05" : void 0,
        disabled: n,
        onMount: (R) => {
          R.dataset.field = k.name;
        },
        onCommit: (R) => {
          const P = k.kind === "color" ? R.trim() : Number(R);
          typeof P == "number" && !Number.isFinite(P) || P !== k.value && s(o.map((I, y) => y === d ? { ...I, [k.name]: P } : I));
        }
      })), C;
    };
    if (h.length === 1 && h[0])
      p.append(v(h[0]));
    else if (h.length > 1) {
      const k = document.createElement("span");
      k.className = "effect-fields";
      for (const C of h) {
        const j = document.createElement("label");
        j.className = "effect-field";
        const R = document.createElement("span");
        R.textContent = C.name, j.append(R, v(C)), k.append(j);
      }
      p.append(k);
    }
    const x = (k) => {
      const C = [...o], j = C[d], R = C[k];
      !j || !R || (C[d] = R, C[k] = j, s(C));
    }, w = (k, C, j, R, P) => {
      const I = document.createElement("span");
      return I.style.display = "contents", xe.push(rt(I, {
        id: `effect-action-${t.id}-${d}-${k}`,
        className: k,
        label: C,
        title: C,
        icon: j,
        disabled: R,
        onClick: P
      })), I;
    };
    p.append(
      w("small effect-up", b("effects.moveUp", { effect: m.type }), "ph-arrow-up", n || d === 0, () => x(d - 1)),
      w("small effect-down", b("effects.moveDown", { effect: m.type }), "ph-arrow-down", n || d === o.length - 1, () => x(d + 1)),
      w("small effect-remove", b("effects.remove"), "ph-trash", n, () => s(o.filter((k, C) => C !== d)))
    ), r.append(p);
  }
  const a = document.createElement("div");
  a.className = "effect-add-row";
  let i = lu[0] ?? "brightness";
  const l = document.createElement("span");
  xe.push(ut(l, {
    id: `effect-chooser-${t.id}`,
    label: () => b("effects.choose"),
    value: i,
    className: "effect-chooser",
    disabled: n,
    options: lu.map((d) => ({ value: d, label: () => Wa(d) })),
    onCommit: (d) => {
      i = d;
    }
  }));
  const u = document.createElement("span");
  u.style.display = "contents", xe.push(rt(u, {
    id: `effect-add-${t.id}`,
    className: "effect-add",
    icon: "ph-plus",
    label: () => b("effects.add"),
    disabled: n,
    onClick: () => {
      const d = E.advancedInspector.querySelector(".effect-chooser");
      d && (i = d.value), s([...o, ux(i)]);
    }
  })), a.append(l, u), r.append(a);
}
function VS(e, t, n) {
  const o = Pr(e, "Presets");
  if (S.presets.length === 0) {
    const a = document.createElement("p");
    a.className = "hint", a.dataset.i18n = "presets.none", a.textContent = b("presets.none"), o.append(a);
  }
  for (const a of S.presets) {
    const i = document.createElement("div");
    i.className = "preset-row";
    const l = document.createElement("span");
    l.className = "effect-name", l.textContent = a.name, a.description && (l.title = a.description), i.append(l);
    const u = document.createElement("span");
    u.style.display = "contents", xe.push(rt(u, {
      id: `preset-apply-${++kn}`,
      label: () => b("common.apply"),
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
    const d = document.createElement("span");
    d.style.display = "contents", xe.push(rt(d, {
      id: `preset-remove-${++kn}`,
      label: () => b("common.delete"),
      className: "small",
      onClick: () => {
        se(`delete ${a.name}`, {
          op: "deletePreset",
          name: a.name
        });
      }
    })), i.append(d), o.append(i);
  }
  const r = document.createElement("div");
  r.className = "inspector-add-row";
  const s = document.createElement("span");
  s.style.display = "contents", xe.push(rt(s, {
    id: `preset-save-${++kn}`,
    label: () => b("presets.saveStyle"),
    onClick: () => {
      Kr("presets.saveTitle", "presets.name", "presets.saveButton", (a) => {
        se(`define ${a}`, {
          op: "definePreset",
          preset: { name: a, properties: fx(t) }
        });
      });
    }
  })), r.append(s), o.append(r);
}
function HS(e, t) {
  const n = Pr(e, "Slots");
  for (const i of S.slots) {
    const l = document.createElement("div");
    l.className = "slot-row";
    const u = document.createElement("span");
    u.className = "effect-name", u.textContent = `${i.name}${i.required ? " *" : ""}`, u.title = i.description ?? `${i.kind ?? "text"} → ${i.layer}`, i.layer === t.id && u.classList.add("slot-on-this-layer"), l.append(u);
    const d = document.createElement("span");
    d.style.display = "contents", xe.push(rt(d, {
      id: `slot-edit-${++kn}`,
      label: () => b("common.edit"),
      className: "small slot-edit",
      title: () => b("slots.editHint", { name: i.name }),
      onMount(p) {
        p.dataset.slot = i.name, p.dataset.slotName = i.name;
      },
      onClick: () => US(l, i)
    })), l.append(d);
    const m = document.createElement("span");
    m.style.display = "contents", xe.push(rt(m, {
      id: `slot-remove-${++kn}`,
      label: () => b("common.remove"),
      className: "small",
      onClick: () => {
        se(`remove slot ${i.name}`, {
          op: "removeSlot",
          name: i.name
        });
      }
    })), l.append(m), n.append(l);
  }
  const o = document.createElement("div");
  o.className = "inspector-add-row";
  let r = t.type === "image" ? "image" : "text";
  const s = document.createElement("span");
  s.style.display = "contents", xe.push(ut(s, {
    id: `slot-kind-${++kn}`,
    label: () => b("slots.kind"),
    value: r,
    className: "slot-kind-select",
    options: ["text", "image", "color"].map((i) => ({ value: i, label: i })),
    onCommit: (i) => {
      r = i;
    }
  }));
  const a = document.createElement("span");
  a.style.display = "contents", xe.push(rt(a, {
    id: `slot-offer-${++kn}`,
    label: () => b("slots.offer"),
    onClick: () => {
      Kr("slots.createTitle", "slots.name", "slots.createButton", (i) => {
        se(`offer ${i}`, {
          op: "defineSlot",
          slot: { name: i, layer: t.id, kind: r }
        });
      });
    }
  })), o.append(s, a), n.append(o);
}
function US(e, t) {
  e.replaceChildren();
  const n = document.createElement("span"), o = document.createElement("span"), r = document.createElement("span"), s = document.createElement("span"), a = document.createElement("span");
  for (const u of [n, o, r, s, a]) u.style.display = "contents";
  e.append(n, o, r, s, a);
  const i = ++kn;
  xe.push(ut(n, {
    id: `slot-edit-name-${i}`,
    label: () => b("slots.name"),
    value: t.name,
    className: "slot-edit-name",
    onCommit: () => {
    }
  })), xe.push(ut(o, {
    id: `slot-edit-kind-${i}`,
    label: () => b("slots.kind"),
    value: t.kind ?? "text",
    className: "slot-edit-kind",
    options: ["text", "image", "color"].map((u) => ({ value: u, label: u })),
    onCommit: () => {
    }
  })), xe.push(ut(r, {
    id: `slot-edit-layer-${i}`,
    label: () => b("slots.layerId"),
    title: () => b("slots.layerIdHint"),
    value: t.layer,
    className: "slot-edit-layer",
    onCommit: () => {
    }
  }));
  const l = (u) => {
    if (!u) {
      pt();
      return;
    }
    const d = e.querySelector(".slot-edit-name")?.value.trim() ?? "";
    d && se(`update slot ${t.name}`, {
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
  xe.push(rt(s, {
    id: `slot-edit-save-${i}`,
    label: () => b("common.save"),
    className: "small slot-edit-save",
    onClick: () => l(!0)
  })), xe.push(rt(a, {
    id: `slot-edit-cancel-${i}`,
    label: () => b("common.cancel"),
    className: "small",
    onClick: () => l(!1)
  })), e.addEventListener("keydown", (u) => {
    u.key === "Enter" && (u.preventDefault(), l(!0)), u.key === "Escape" && (u.preventDefault(), u.stopPropagation(), l(!1));
  }), e.querySelector(".slot-edit-name")?.focus();
}
let Ni = 0;
async function WS() {
  if (!S.project) return;
  const e = ++Ni, t = await Hw(S.project);
  e === Ni && (Wr = { entries: t.entries, position: t.position, head: t.head }, Mt(), E.undo.disabled = t.position === 0, E.redo.disabled = t.position >= t.head);
}
function Fu(e, t, n) {
  const o = t - e.transform.x, r = n - e.transform.y;
  return o === 0 && r === 0 ? null : { op: "move", id: e.id, dx: o, dy: r };
}
function Bu(e, t, n) {
  return t === e.transform.width && n === e.transform.height ? null : { op: "resize", id: e.id, width: t, height: n };
}
function qS(e) {
  if (!("id" in e) || e.op !== "update") return null;
  const t = e.id;
  if (typeof t != "string") return null;
  const n = Object.keys(e).filter((o) => o !== "op" && o !== "id" && o !== "expectedVersion").sort();
  return n.length > 0 ? `update:${t}:${n.join(",")}` : null;
}
function yh(e) {
  if (!S.document) return !1;
  let t = !1;
  for (const n of e)
    if (n.op === "move" || n.op === "resize" || n.op === "rotate") {
      const o = Ve($e(S.document)).find(({ layer: r }) => r.id === n.id)?.layer;
      if (!o) continue;
      n.op === "move" ? (o.transform.x += n.dx, o.transform.y += n.dy) : n.op === "resize" ? (o.transform.width = n.width, o.transform.height = n.height) : o.transform.rotation = n.degrees, t = !0;
    }
  return t && (ht(), zi() && Gc(Bt())), t;
}
function bh() {
  const e = S.project, t = S.document ? structuredClone(S.document) : null;
  return () => {
    if (!t || S.project !== e) return;
    const n = S.document;
    if (n && Le(n) === Le(t)) {
      Tt(), S.document = t, Mt(), ht(), pt();
      return;
    }
    Pe("reload", He);
  };
}
function Vu(e, t, n) {
  return { project: e, document: t.id, layer: n.id, version: Le(t), text: n.text, runs: n.runs ?? [] };
}
async function KS(e) {
  const t = G0(e);
  if (!t) return { status: "applied" };
  let n = !1;
  const o = await hn.outcome("apply runs", async () => {
    const r = e.capture;
    if (S.project !== r.project || S.document?.id !== r.document || S.selection.length !== 1 || S.selection[0] !== r.layer) throw new Error(b("runs.notSent"));
    const s = Ve($e(S.document)).find((l) => l.layer.id === r.layer)?.layer;
    if (!s || Oo(s)) throw new Error(b("runs.notSent"));
    const a = await ro(r.project, t, r.version);
    n = !0;
    const i = a.document ?? await Ko(r.project);
    if (S.project !== r.project || S.document?.id !== r.document) throw new Error(b("runs.notSent"));
    xi.delete(Oc(r)), so(i), ve(b("status.editDone", { version: a.version }));
  });
  return o.status === "applied" ? { status: "applied" } : (en("apply runs", o.error), { status: n ? "committed" : o.error instanceof Be ? "refused" : "unknown", error: n ? b("runs.committed") : o.error instanceof Be ? ma(o.error) : `${b("runs.failed")} ${String(o.error)}` });
}
async function se(e, t, n) {
  if (!S.project || !S.document) return;
  const o = S.project, r = bh();
  let s = !1;
  yh([t]), await hn.enqueue({
    label: e,
    coalesceKey: qS(t),
    run: async () => {
      if (S.project !== o || !S.document) {
        ve(b("status.editNotSent"), "error");
        return;
      }
      const a = await ro(
        o,
        t,
        Le(S.document)
      );
      s = !0, ve(b("status.editDone", { version: a.version })), a.created?.length && (S.selection = a.created), a.document ? so(a.document) : await He();
    },
    onError: (a) => {
      s || r(), n && n(a), en(e, a);
    },
    onSuperseded: r
  });
}
async function XS(e, t) {
  await St(e, t);
}
async function St(e, t, n) {
  if (!S.project || !S.document || t.length === 0) return;
  const o = S.project, r = bh();
  let s = !1;
  yh(t), await hn.enqueue({
    label: e,
    coalesceKey: null,
    run: async () => {
      if (S.project !== o || !S.document || n && !Yr(n)) {
        r(), Tt(), ve(b("status.editNotSent"), "error");
        return;
      }
      const a = await Uw(
        o,
        e,
        t,
        n?.version ?? Le(S.document)
      );
      s = !0, a.created?.length && (S.selection = a.created), ve(b("status.editDone", { version: a.version })), a.document ? so(a.document) : await He();
    },
    onError: (a) => {
      s || r(), en(e, a);
    }
  });
}
function qa(e, t, n, o, r) {
  if (e.preventDefault(), !S.document || E.canvas.getBoundingClientRect().width === 0 || S.drag && S.drag.pointerId !== e.pointerId || o === "resize" && !ji()) return;
  Xe();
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
    generation: ++Fc,
    shift: e.shiftKey,
    alt: e.altKey,
    epoch: 0,
    bounds: n,
    origins: t.map(({ layer: a, x: i, y: l, width: u, height: d }) => ({
      id: a.id,
      x: a.transform.x,
      y: a.transform.y,
      absoluteX: i,
      absoluteY: l,
      width: u,
      height: d,
      rotation: a.transform.rotation ?? 0,
      layer: structuredClone(a)
    })),
    preserveSelectionScale: o === "resize" && t.length === 1 && t[0]?.layer.type === "text"
  }, !YS(S.drag)) {
    Vt !== null && Tt(), Hu(S.drag);
    const a = xt;
    !S.drag.previewActive && a && a.pending.then(() => {
      S.drag && xt === a && Hu(S.drag);
    });
  }
  try {
    s.setPointerCapture?.(e.pointerId);
  } catch {
    e.isTrusted && Xe();
  }
}
function YS(e) {
  return e.mode !== "move" || !S.document || jr === null || Vt !== Le(S.document) ? !1 : (e.adoptedDelta = jr, e.previewActive = !0, Kc(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0), !0);
}
function qc(e) {
  return !S.project || !S.document ? null : `${S.project}:${eo}:${[...e].sort().join(",")}`;
}
function wh() {
  const e = xt;
  if (xt = null, !!e) {
    e.baseUrl && !Hn.includes(e.baseUrl) && URL.revokeObjectURL(e.baseUrl), e.selectionUrl && !Hn.includes(e.selectionUrl) && URL.revokeObjectURL(e.selectionUrl);
    for (const t of e.items ?? []) Hn.includes(t.url) || URL.revokeObjectURL(t.url);
  }
}
async function xh(e) {
  const t = qc(e);
  if (!t || !S.project || !S.document) return;
  if (xt?.key === t) return xt.pending;
  wh();
  const n = S.project, o = Le(S.document), r = Go(), s = {
    key: t,
    pending: Promise.resolve()
  };
  return xt = s, s.pending = Promise.all([
    Qn(Sr(n, o, r, { exclude: e, encode: "fast" })),
    Qn(Sr(n, o, r, { only: e, encode: "fast" }))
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
function Hu(e) {
  if (e.mode === "resize") {
    Ts(e);
    return;
  }
  const t = xt;
  if (e.previewActive || t?.key !== qc(e.ids) || !t.baseUrl || !t.selectionUrl) return;
  const n = document.createElement("img");
  n.id = "drag-preview-base", n.className = "drag-preview-image", n.alt = "", n.src = t.baseUrl;
  const o = document.createElement("img");
  o.id = "drag-preview-selection", o.className = "drag-preview-image drag-preview-selection", o.alt = "", o.src = t.selectionUrl, E.overlay.before(n, o), E.canvasImage.classList.add("drag-preview-hidden"), Hn = [t.baseUrl, t.selectionUrl], e.previewActive = !0, Kc(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0);
}
function Tt() {
  document.getElementById("drag-preview-base")?.remove(), document.getElementById("drag-preview-selection")?.remove(), document.querySelectorAll("[data-resize-preview-item]").forEach((e) => e.remove()), E.canvasImage.classList.remove("drag-preview-hidden");
  for (const e of Hn) URL.revokeObjectURL(e);
  Hn = [], Vt = null, jr = null, wh();
}
function Ps(e) {
  return e.handle?.length === 2 && e.origins.length === 1 && e.origins[0]?.layer.type === "image" ? !e.shift : e.shift;
}
function Yr(e) {
  if (e.cancelled || e.generation !== Fc || S.project !== e.project || !S.document || Le(S.document) !== e.version) return !1;
  const t = Ve($e(S.document));
  return e.ids.every((n) => {
    const o = t.find((r) => r.layer.id === n);
    return o && st(o.layer) && Wc(t, o.parent) !== null;
  });
}
function Pi(e) {
  e.capture.hasPointerCapture?.(e.pointerId) && e.capture.releasePointerCapture(e.pointerId);
}
function Xe() {
  const e = S.drag?.mode === "resize" ? S.drag : jn;
  e && (e.cancelled = !0, Fc += 1, S.drag === e && (S.drag = null), jn = null, Pi(e), Tt(), delete E.canvas.dataset.resizePreview, ht());
}
function Sh(e, t, n) {
  const o = Lx(
    e.bounds,
    e.origins.length === 1 ? e.origins[0].rotation : 0,
    e.handle ?? "se",
    t,
    n,
    { ratio: Ps(e), centre: e.alt },
    e.origins
  ), r = e.measurement;
  return o && r?.height !== void 0 && r.width === o.width && r.epoch === e.epoch && !Ps(e) && (o.y += (o.height - r.height) / 2, o.height = r.height), o && Object.values(o).every(Number.isFinite) ? o : null;
}
function Ch(e, t) {
  return e.origins.map((n) => ({ origin: n, next: e.origins.length === 1 ? t : Up(
    { x: n.absoluteX, y: n.absoluteY, width: n.width, height: n.height },
    e.bounds,
    t,
    !0
  ) }));
}
function GS(e, t) {
  const n = e.origins[0];
  if (e.origins.length !== 1 || n?.layer.type !== "text" || Ps(e) || e.handle !== "e" && e.handle !== "w" || t.width === e.bounds.width || e.measurement?.width === t.width && e.measurement.epoch === e.epoch) return;
  const o = { width: t.width, epoch: e.epoch, pending: Promise.resolve(), height: void 0 };
  e.measurement = o, o.pending = Fp(e.project, n.id, t.width).then((r) => {
    if (!Yr(e) || e.measurement !== o || e.epoch !== o.epoch || Ps(e)) return;
    const s = Math.max(1, Math.ceil(r.height));
    Number.isFinite(s) && (o.height = s, S.drag === e && ba(e));
  }).catch(() => {
  });
}
function ir(e) {
  (e.previewActive || Vt !== null || document.querySelector(".drag-preview-image")) && Tt(), e.previewActive = !1, E.canvas.dataset.resizePreview = "handles-only";
}
function Ts(e) {
  if (!S.document || e.cancelled || !Yr(e)) return;
  const t = e.next, n = $x(S.document, e.ids), o = t ? Ch(e, t) : [], r = o.some(({ origin: u, next: d }) => [
    { x: u.absoluteX, y: u.absoluteY, width: u.width, height: u.height },
    d
  ].some((m) => {
    const p = ks({ ...m, rotation: u.rotation });
    return p.x < 0 || p.y < 0 || p.x + p.width > S.document.canvas.width || p.y + p.height > S.document.canvas.height;
  })), s = E.canvasImage.getBoundingClientRect(), a = s.width === S.document.canvas.width && s.height === S.document.canvas.height;
  if (!t || !n || r || !a) {
    ir(e);
    return;
  }
  const i = xt;
  if (!i || i.key !== qc(e.ids) || !i.baseUrl) {
    ir(e), xh(e.ids).then(() => {
      S.drag === e && Ts(e);
    });
    return;
  }
  if (!i.items) {
    ir(e), i.itemsPending ??= (async () => {
      const u = [];
      try {
        for (const d of n) u.push({ id: d.id, url: await Qn(Sr(e.project, e.version, Go(), { only: [d.id], encode: "fast" })) });
        if (xt !== i) {
          for (const d of u) URL.revokeObjectURL(d.url);
          return;
        }
        i.items = u, S.drag === e && Ts(e);
      } catch {
        for (const d of u) URL.revokeObjectURL(d.url);
      }
    })();
    return;
  }
  const l = i.items.map((u) => {
    const d = o.find(({ origin: m }) => m.id === u.id);
    return zx(
      d.origin.layer,
      { x: d.origin.absoluteX, y: d.origin.absoluteY, width: d.origin.width, height: d.origin.height },
      d.next
    );
  });
  if (l.some((u) => !u)) {
    ir(e);
    return;
  }
  if (!e.previewActive) {
    const u = document.createElement("img");
    u.id = "drag-preview-base", u.className = "drag-preview-image", u.alt = "", u.src = i.baseUrl, u.style.objectFit = "contain", E.overlay.before(u);
    for (const d of i.items) {
      const m = document.createElement("img");
      m.className = "drag-preview-image drag-preview-selection", m.dataset.resizePreviewItem = d.id, m.alt = "", m.src = d.url, m.style.objectFit = "contain", E.overlay.before(m);
    }
    E.canvasImage.classList.add("drag-preview-hidden"), Hn = [i.baseUrl, ...i.items.map((d) => d.url)], e.previewActive = !0;
  }
  for (let u = 0; u < i.items.length; u += 1) {
    const d = document.querySelector(`[data-resize-preview-item="${CSS.escape(i.items[u].id)}"]`), m = l[u];
    d.style.transformOrigin = "0 0", d.style.transform = `matrix(${m[0]},${m[1]},${m[2]},${m[3]},${m[4] * s.width / S.document.canvas.width},${m[5] * s.height / S.document.canvas.height})`;
  }
  E.canvas.dataset.resizePreview = "items";
}
function ba(e) {
  if (!Yr(e)) {
    Xe();
    return;
  }
  const t = Sh(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0);
  if (e.invalid = t === null, e.next = t ?? void 0, !t) {
    ir(e);
    return;
  }
  GS(e, t);
  const n = E.overlay.querySelector(".handle-box");
  n && S.document && (n.style.left = `${t.x / S.document.canvas.width * 100}%`, n.style.top = `${t.y / S.document.canvas.height * 100}%`, n.style.width = `${t.width / S.document.canvas.width * 100}%`, n.style.height = `${t.height / S.document.canvas.height * 100}%`), Ts(e);
}
function Kc(e, t, n) {
  if (e.mode === "resize") {
    ba(e);
    return;
  }
  if (!S.document || !e.previewActive) return;
  const o = document.getElementById("drag-preview-selection");
  if (!o) return;
  const r = S.document.canvas;
  if (o.style.transformOrigin = "0 0", e.mode === "move")
    o.style.transform = `translate(${((e.adoptedDelta?.x ?? 0) + t) / r.width * 100}%, ${((e.adoptedDelta?.y ?? 0) + n) / r.height * 100}%)`;
  else {
    const s = E.canvas.getBoundingClientRect(), a = s.left + (e.bounds.x + e.bounds.width / 2) / r.width * s.width, i = s.top + (e.bounds.y + e.bounds.height / 2) / r.height * s.height, l = Math.atan2(e.startY - i, e.startX - a), u = Math.atan2(e.startY + n / on() - i, e.startX + t / on() - a);
    o.style.transformOrigin = `${(e.bounds.x + e.bounds.width / 2) / r.width * 100}% ${(e.bounds.y + e.bounds.height / 2) / r.height * 100}%`, o.style.transform = `rotate(${(u - l) * 180 / Math.PI}deg)`;
  }
}
function on() {
  const e = E.canvas.getBoundingClientRect();
  return S.document && e.width !== 0 ? S.document.canvas.width / e.width : 1;
}
function jh(e) {
  const t = S.drag;
  if (t?.mode !== "resize") return !1;
  if (e.key === "Escape")
    return e.preventDefault(), Xe(), !0;
  if (e.key !== "Shift" && e.key !== "Alt") return !1;
  const n = e.key === "Shift" ? e.type === "keydown" : e.shiftKey, o = e.key === "Alt" ? e.type === "keydown" : e.altKey;
  return (n !== t.shift || o !== t.alt) && (t.shift = n, t.alt = o, t.epoch += 1, t.measurement = void 0, ba(t)), !0;
}
window.addEventListener("pointermove", (e) => {
  const t = S.drag;
  if (!t || !S.document || e.pointerId !== t.pointerId) return;
  let n = (e.clientX - t.startX) * on(), o = (e.clientY - t.startY) * on();
  E.overlay.querySelectorAll(".smart-guide").forEach((s) => s.remove()), t.mode === "move" && ({ dx: n, dy: o } = JS(n, o, t.bounds, t.ids, on())), t.mode === "resize" && (t.shift !== e.shiftKey || t.alt !== e.altKey) && (t.shift = e.shiftKey, t.alt = e.altKey, t.epoch += 1, t.measurement = void 0), t.lastDelta = { x: n, y: o }, Kc(t, n, o);
  const r = E.overlay.querySelector(".handle-box");
  if (r) {
    if (t.mode === "move")
      r.style.left = `${(t.bounds.x + n) / S.document.canvas.width * 100}%`, r.style.top = `${(t.bounds.y + o) / S.document.canvas.height * 100}%`;
    else if (t.mode === "rotate") {
      const s = E.canvas.getBoundingClientRect(), a = s.left + (t.bounds.x + t.bounds.width / 2) / S.document.canvas.width * s.width, i = s.top + (t.bounds.y + t.bounds.height / 2) / S.document.canvas.height * s.height, l = (Math.atan2(e.clientY - i, e.clientX - a) - Math.atan2(t.startY - i, t.startX - a)) * 180 / Math.PI;
      r.style.transform = `rotate(${(t.origins.length === 1 ? t.origins[0].rotation : 0) + l}deg)`;
    }
  }
});
window.addEventListener("pointerup", async (e) => {
  const t = S.drag;
  if (!t || e.pointerId !== t.pointerId) return;
  if (t.mode === "resize") {
    if ((t.shift !== e.shiftKey || t.alt !== e.altKey) && (t.shift = e.shiftKey, t.alt = e.altKey, t.epoch += 1, t.measurement = void 0), t.lastDelta = { x: (e.clientX - t.startX) * on(), y: (e.clientY - t.startY) * on() }, ba(t), S.drag = null, jn = t, Pi(t), await t.measurement?.pending, !Yr(t) || t.invalid) {
      jn === t && Xe();
      return;
    }
    const r = Sh(t, t.lastDelta.x, t.lastDelta.y);
    if (!r) {
      Xe();
      return;
    }
    if (r.x === t.bounds.x && r.y === t.bounds.y && r.width === t.bounds.width && r.height === t.bounds.height) {
      jn = null, Tt(), ht();
      return;
    }
    const s = [];
    for (const { origin: a, next: i } of Ch(t, r)) {
      const l = i.x - a.absoluteX, u = i.y - a.absoluteY;
      (l !== 0 || u !== 0) && s.push({ op: "move", id: a.id, dx: l, dy: u }), (i.width !== a.width || i.height !== a.height) && s.push({ op: "resize", id: a.id, width: i.width, height: i.height });
    }
    if (jn = null, !s.length) {
      Tt(), ht();
      return;
    }
    Vt = t.previewActive ? t.version + 1 : null, jr = null, await St("resize selection", s, t), delete E.canvas.dataset.resizePreview;
    return;
  }
  S.drag = null, Pi(t);
  const n = Math.round(t.lastDelta?.x ?? (e.clientX - t.startX) * on()), o = Math.round(t.lastDelta?.y ?? (e.clientY - t.startY) * on());
  if (n === 0 && o === 0) {
    Vt === null && Tt();
    return;
  }
  if (Vt = Le(S.document) + 1, jr = t.mode === "move" ? { x: (t.adoptedDelta?.x ?? 0) + n, y: (t.adoptedDelta?.y ?? 0) + o } : null, t.mode === "move")
    St("move selection", t.ids.map((r) => ({ op: "move", id: r, dx: n, dy: o })));
  else {
    const r = E.canvas.getBoundingClientRect(), s = r.left + (t.bounds.x + t.bounds.width / 2) / S.document.canvas.width * r.width, a = r.top + (t.bounds.y + t.bounds.height / 2) / S.document.canvas.height * r.height, i = (Math.atan2(e.clientY - a, e.clientX - s) - Math.atan2(t.startY - a, t.startX - s)) * 180 / Math.PI;
    St("rotate selection", t.origins.map((l) => ({ op: "rotate", id: l.id, degrees: Math.round((l.rotation + i) * 10) / 10 })));
  }
});
window.addEventListener("pointercancel", (e) => {
  S.drag?.pointerId === e.pointerId && Xe();
});
window.addEventListener("lostpointercapture", (e) => {
  S.drag?.pointerId === e.pointerId && Xe();
}, !0);
window.addEventListener("blur", Xe);
function JS(e, t, n, o, r) {
  if (!S.document) return { dx: e, dy: t };
  const s = 6 * r, a = Ve($e(S.document));
  let i = n;
  if (o.length === 1) {
    const y = a.find(({ layer: O }) => O.id === o[0]), A = y ? Nr(a, y.parent) : null;
    y && A && (i = ks({
      x: y.layer.transform.x + A.x,
      y: y.layer.transform.y + A.y,
      width: y.layer.transform.width,
      height: y.layer.transform.height,
      rotation: y.layer.transform.rotation ?? 0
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
  ], d = [0, S.document.canvas.width / 2, S.document.canvas.width], m = [0, S.document.canvas.height / 2, S.document.canvas.height], p = [];
  for (const { layer: y, parent: A } of a) {
    if (o.includes(y.id)) continue;
    const O = Nr(a, A);
    if (!O) continue;
    const $ = ks({
      x: y.transform.x + O.x,
      y: y.transform.y + O.y,
      width: y.transform.width,
      height: y.transform.height,
      rotation: y.transform.rotation ?? 0
    });
    p.push({
      left: $.x,
      right: $.x + $.width,
      top: $.y,
      bottom: $.y + $.height
    }), d.push($.x, $.x + $.width / 2, $.x + $.width), m.push($.y, $.y + $.height / 2, $.y + $.height);
  }
  const g = (y, A) => {
    let O = null;
    for (const $ of y) for (const _ of A) {
      const F = _ - $;
      Math.abs(F) <= s && (!O || Math.abs(F) < Math.abs(O.delta)) && (O = { delta: F, target: _ });
    }
    return O;
  }, h = g(l, d), v = g(u, m);
  h && (e += h.delta, bo("vertical", h.target)), v && (t += v.delta, bo("horizontal", v.target));
  const x = i.x + e, w = x + i.width, k = p.filter((y) => y.right <= x + s).sort((y, A) => A.right - y.right)[0], C = p.filter((y) => y.left >= w - s).sort((y, A) => y.left - A.left)[0];
  if (k && C) {
    const A = k.right + (C.left - k.right - i.width) / 2 - x;
    Math.abs(A) <= s && (e += A, bo("vertical", k.right), bo("vertical", C.left));
  }
  const j = i.y + t, R = j + i.height, P = p.filter((y) => y.bottom <= j + s).sort((y, A) => A.bottom - y.bottom)[0], I = p.filter((y) => y.top >= R - s).sort((y, A) => y.top - A.top)[0];
  if (P && I) {
    const A = P.bottom + (I.top - P.bottom - i.height) / 2 - j;
    Math.abs(A) <= s && (t += A, bo("horizontal", P.bottom), bo("horizontal", I.top));
  }
  return { dx: e, dy: t };
}
function bo(e, t) {
  if (!S.document) return;
  const n = document.createElement("div");
  n.className = `smart-guide ${e}`, e === "vertical" ? n.style.left = `${t / S.document.canvas.width * 100}%` : n.style.top = `${t / S.document.canvas.height * 100}%`, E.overlay.append(n);
}
function Gr() {
  if (!S.document) return [];
  const e = Ve($e(S.document));
  return e.flatMap(({ layer: t, parent: n }) => {
    if (!S.selection.includes(t.id)) return [];
    const o = Nr(e, n);
    return o ? [{
      layer: t,
      x: t.transform.x + o.x,
      y: t.transform.y + o.y,
      width: t.transform.width,
      height: t.transform.height
    }] : [];
  });
}
function ZS(e = Gr()) {
  if (e.length === 0) return null;
  if (e.length === 1) {
    const t = e[0];
    return { x: t.x, y: t.y, width: t.width, height: t.height };
  }
  return Ic(e.map((t) => ({
    x: t.x,
    y: t.y,
    width: t.width,
    height: t.height,
    rotation: t.layer.transform.rotation ?? 0
  })));
}
function kh(e = Gr()) {
  return e.length === 0 ? null : Ic(e.map((t) => ({
    x: t.x,
    y: t.y,
    width: t.width,
    height: t.height,
    rotation: t.layer.transform.rotation ?? 0
  })));
}
function Eh(e) {
  const t = e.getBoundingClientRect();
  return { left: t.left, top: t.top, width: t.width, height: t.height };
}
function Tr() {
  const e = E.stageViewport.getBoundingClientRect();
  return {
    left: e.left + E.stageViewport.clientLeft,
    top: e.top + E.stageViewport.clientTop,
    width: E.stageViewport.clientWidth,
    height: E.stageViewport.clientHeight
  };
}
function QS() {
  const e = Tr();
  return { x: e.left + e.width / 2, y: e.top + e.height / 2 };
}
function Rh() {
  if (!S.document) return;
  E.stageViewport.classList.add("has-canvas"), E.stageViewport.classList.toggle("at-fit", S.zoom === null), E.stage.classList.add("has-canvas");
  const e = Uc(), t = Dc(S.document.canvas, S.zoom ?? Xr(e)), n = qp(Tr(), e, lh, window.devicePixelRatio || 1);
  Vc = { insets: e, margins: n }, uh = t.scale, Er = { x: e.left + n.left, y: e.top + n.top }, E.canvas.style.width = `${t.width}px`, E.canvas.style.height = `${t.height}px`, E.canvas.style.margin = `${n.top}px ${n.right}px ${n.bottom}px ${n.left}px`, E.canvas.style.setProperty("--canvas-scale", String(t.scale)), E.stage.style.width = `${e.left + n.left + t.width + n.right + e.right}px`, E.stage.style.height = `${e.top + n.top + t.height + n.bottom + e.bottom}px`;
}
function eC() {
  E.stageViewport.classList.remove("has-canvas", "at-fit"), E.stage.classList.remove("has-canvas"), E.stage.style.width = "", E.stage.style.height = "", E.canvas.style.margin = "";
}
let Ka = null;
function tC() {
  const e = window.devicePixelRatio || 1;
  if (Ka?.density !== e) {
    const t = document.createElement("div");
    t.style.cssText = "position:absolute;top:0;left:0;width:100px;height:100px;overflow:scroll;visibility:hidden;contain:strict", document.body.append(t), Ka = { density: e, x: t.offsetWidth - t.clientWidth, y: t.offsetHeight - t.clientHeight }, t.remove();
  }
  return Ka;
}
function nC() {
  if (!S.document) return { x: 0, y: 0 };
  const e = Uc(), t = Dc(S.document.canvas, S.zoom ?? Xr(e));
  return {
    x: e.left + (E.stageViewport.clientWidth - e.left - e.right - t.width) / 2,
    y: e.top + (E.stageViewport.clientHeight - e.top - e.bottom - t.height) / 2
  };
}
function Nh(e) {
  const t = window.devicePixelRatio || 1, n = (o) => Math.round(o * t) / t;
  E.stageViewport.scrollLeft = n(Er.x - e.x), E.stageViewport.scrollTop = n(Er.y - e.y), Co = { left: E.stageViewport.scrollLeft, top: E.stageViewport.scrollTop };
}
function Xc() {
  if (!S.document || !Co) return !1;
  const e = E.stageViewport.scrollLeft, t = E.stageViewport.scrollTop;
  return Math.abs(e - Co.left) < 0.75 && Math.abs(t - Co.top) < 0.75 ? !1 : (Co = { left: e, top: t }, S.pan = { x: Er.x - e, y: Er.y - t }, !0);
}
function Yc(e) {
  const t = e === null ? b("canvas.zoomFit") : `${je(Math.round(e * 100))}%`;
  E.zoomValue.textContent !== t && (E.zoomValue.textContent = t);
}
function Ar() {
  S.document && (to(), Xc(), Rh(), Nh(S.pan ?? nC()), Yc(S.zoom), E.zoomValue.title = S.zoom === null ? b("canvas.zoomFitPercent", { percent: je(Math.round(Xr() * 100)) }) : b("canvas.zoomResetFit"));
}
function wa() {
  !S.document || E.canvas.hidden || (S.zoom === null && (S.pan = null), Ar(), An());
}
function Ph() {
  cn !== 0 && window.cancelAnimationFrame(cn), cn = 0, Ht = null, E.canvas.style.transform = "", E.canvas.classList.remove("camera-moving"), window.clearTimeout(No), No = 0, ga.clearWaiting(), xn.clearWaiting(), Ri = null, Co = null, Vc = null, Rt();
}
function An() {
  window.clearTimeout(No), No = window.setTimeout(() => {
    No = 0, to(), $S(), Rt();
  }, IS), Rt();
}
function xa() {
  if (!S.document || E.canvas.hidden) return null;
  const e = Ht;
  if (e) {
    if (e.stale) {
      const o = E.canvas.getBoundingClientRect();
      e.left = o.left - e.painted.x, e.top = o.top - e.painted.y, e.view = Tr(), e.stale = !1;
    }
    return e;
  }
  const t = Eh(E.canvas);
  if (t.width <= 0 || t.height <= 0) return null;
  const n = va();
  return Ht = {
    left: t.left,
    top: t.top,
    width: t.width,
    height: t.height,
    view: Tr(),
    from: n,
    zoom: n,
    x: 0,
    y: 0,
    painted: { x: 0, y: 0 },
    zoomed: !1,
    stale: !1
  }, E.canvas.classList.add("camera-moving"), Ht;
}
function Th(e) {
  const t = Vc;
  if (!t || !S.document) return;
  const n = e.zoomed ? Dc(S.document.canvas, e.zoom) : { width: e.width, height: e.height };
  let o = e.view, r = t.margins;
  if (e.zoomed && S.zoom === null) {
    const i = tC();
    o = { ...o, width: Math.max(1, o.width - i.x), height: Math.max(1, o.height - i.y) }, r = qp(o, t.insets, lh, window.devicePixelRatio || 1);
  }
  const s = Gx(o, n, t.insets, r), a = (i, l) => Math.min(l.max, Math.max(l.min, i));
  e.x = a(e.left + e.x, s.left) - e.left, e.y = a(e.top + e.y, s.top) - e.top;
}
function Ah() {
  cn === 0 && (cn = window.requestAnimationFrame(() => {
    cn = 0, oC();
  }));
}
function oC() {
  const e = Ht;
  e && (E.canvas.style.transform = `translate3d(${e.x}px, ${e.y}px, 0) scale(${e.zoom / e.from})`, e.painted = { x: e.x, y: e.y }, e.zoomed && Yc(e.zoom));
}
function rC(e, t, n) {
  const o = xa();
  o && (Mh(o, o.zoom * e, t, n), Ah(), An());
}
function Mh(e, t, n, o) {
  const r = mi(t), s = r / e.zoom;
  s !== 1 && (e.x = n - e.left - (n - e.left - e.x) * s, e.y = o - e.top - (o - e.top - e.y) * s, e.zoom = r, e.zoomed = !0), Th(e);
}
function sC(e, t) {
  const n = xa();
  if (!n) {
    E.stageViewport.scrollLeft -= e, E.stageViewport.scrollTop -= t;
    return;
  }
  n.x += e, n.y += t, Th(n), Ah(), An();
}
function to() {
  const e = Ht;
  e && (e.stale && xa(), Ht = null, cn !== 0 && window.cancelAnimationFrame(cn), cn = 0, E.canvas.style.transform = "", E.canvas.classList.remove("camera-moving"), S.document && (e.zoomed && (S.zoom = e.zoom), S.pan = {
    x: e.left + e.x - e.view.left,
    y: e.top + e.y - e.view.top
  }, Rh(), Nh(S.pan), Yc(S.zoom), E.zoomValue.title = S.zoom === null ? b("canvas.zoomFitPercent", { percent: je(Math.round(Xr() * 100)) }) : b("canvas.zoomResetFit"), Rt()));
}
function Jr(e, t = QS()) {
  if (!S.document) return;
  if (to(), e === null) {
    S.zoom = null, S.pan = null, Ar(), An();
    return;
  }
  const n = xa();
  n ? (Mh(n, e, t.x, t.y), n.zoomed = !0, n.zoom = mi(n.zoom), to()) : (S.zoom = mi(e), Ar()), An();
}
function Lo(e) {
  if (!S.document || !st(e)) return;
  E.overlay.querySelector(".inline-text-editor")?.remove();
  const t = Ve($e(S.document)), n = t.find(({ layer: i }) => i.id === e.id), o = Nr(t, n?.parent ?? null);
  if (!o) return;
  const r = document.createElement("textarea");
  r.className = "inline-text-editor", r.value = e.text, r.setAttribute("aria-label", b("canvas.editText")), r.dataset.i18nAttr = "aria-label:canvas.editText", r.style.left = `${(e.transform.x + o.x) / S.document.canvas.width * 100}%`, r.style.top = `${(e.transform.y + o.y) / S.document.canvas.height * 100}%`, r.style.width = `${e.transform.width / S.document.canvas.width * 100}%`, r.style.height = `${e.transform.height / S.document.canvas.height * 100}%`, r.style.transformOrigin = "center", r.style.transform = `rotate(${e.transform.rotation ?? 0}deg)`, r.style.fontFamily = e.fontFamily, r.style.fontSize = `max(12px, calc(${e.fontSize}px * var(--canvas-scale, 1)))`, r.style.lineHeight = String(e.lineHeight ?? 1.2), r.style.textAlign = e.align ?? "left", r.style.color = yS(e.color) ?? "#000000", E.overlay.append(r), S.editingText = { id: e.id, original: e.text }, r.focus(), r.select();
  let s = !1;
  const a = (i) => {
    if (s) return;
    s = !0;
    const l = r.value;
    r.remove(), S.editingText = null, i && l !== e.text ? se("edit text", { op: "update", id: e.id, text: l }) : ht();
  };
  r.addEventListener("keydown", (i) => {
    i.key === "Escape" ? (i.preventDefault(), a(!1)) : i.key === "Enter" && (i.ctrlKey || i.metaKey) && (i.preventDefault(), a(!0));
  }), r.addEventListener("blur", () => a(!0));
}
function Gc(e) {
  Li(() => aC(e));
}
function aC(e) {
  for (const r of Xa) r();
  Xa = [];
  const t = Gr(), n = ZS(t);
  if (!n || e.length === 0) return;
  const o = [
    ["X", n.x, "x"],
    ["Y", n.y, "y"],
    ["W", n.width, "width"],
    ["H", n.height, "height"],
    ["°", e.length === 1 ? e[0]?.transform.rotation ?? 0 : 0, "rotation"]
  ];
  for (const [r, s, a] of o) {
    const i = ut(E.positionFields, {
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
            const d = a === "x" ? u - n.x : 0, m = a === "y" ? u - n.y : 0;
            St("position selection", e.map((p) => ({ op: "move", id: p.id, dx: d, dy: m })));
          } else if (a === "rotation" && e[0])
            se("rotate layer", { op: "rotate", id: e[0].id, degrees: u });
          else {
            if (a === "width" && e.length === 1 && e[0]?.type === "text" && S.project)
              try {
                const p = await Fp(S.project, e[0].id, u);
                St("resize text box", [{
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
              } : Up(p, n, d), h = g.x - p.x, v = g.y - p.y;
              (h || v) && m.push({ op: "move", id: p.layer.id, dx: h, dy: v }), m.push({
                op: "resize",
                id: p.layer.id,
                width: g.width,
                height: g.height
              });
            }
            St("resize selection", m);
          }
      }
    });
    Xa.push(i);
  }
}
let Xa = [];
function no(e) {
  const t = e ?? !zi();
  if (fm(t), !t) return;
  Gc(Bt());
  const o = E.inspector.querySelector(".position-button")?.getBoundingClientRect(), r = E.inspector.getBoundingClientRect().left + 8, s = E.structure.getBoundingClientRect().left, a = (o?.right ?? r + 320) - 320;
  E.positionPopover.style.left = `${Math.max(r, Math.min(s - 332, a))}px`, E.positionPopover.style.top = `${Math.min(window.innerHeight - 520, (o?.bottom ?? 100) + 8)}px`, E.positionPopover.querySelector("[data-canvas-anchor]")?.focus();
}
const Ih = "assemblash-layer-clipboard-v1";
function As() {
  if (!S.project || !S.document || S.selection.length === 0) return !1;
  const e = Ve($e(S.document)), t = new Set(S.selection), n = e.filter(({ layer: o, parent: r }) => t.has(o.id) && (!r || !t.has(r))).map(({ layer: o }) => structuredClone(o));
  return sessionStorage.setItem(Ih, JSON.stringify({ project: S.project, layers: n })), ve(Et("editor.copiedLayers", n.length)), n.length > 0;
}
function Dh() {
  if (!S.project) return null;
  try {
    const e = JSON.parse(sessionStorage.getItem(Ih) ?? "null");
    return e?.project === S.project && Array.isArray(e.layers) ? e.layers : null;
  } catch {
    return null;
  }
}
function Oh() {
  const e = Dh();
  if (!e || !S.project) {
    ve(b("editor.nothingToPaste"), "error");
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
function Mr(e = "delete selection") {
  const t = Bt();
  t.length === 0 || t.some((n) => !st(n)) || St(e, t.map((n) => ({ op: "delete", id: n.id })));
}
function as(e) {
  if (!S.document || S.selection.length !== 1) return;
  const t = S.selection[0], n = Ve($e(S.document)), o = n.find(({ layer: u }) => u.id === t);
  if (!o || !st(o.layer)) return;
  const r = o.parent ? n.find(({ layer: u }) => u.id === o.parent)?.layer : null, s = r?.type === "group" ? r.children ?? [] : $e(S.document), a = s.findIndex((u) => u.id === t);
  let i = a;
  if (e === "front" && (i = s.length - 1), e === "forward" && (i = Math.min(s.length - 1, a + 1)), e === "backward" && (i = Math.max(0, a - 1)), e === "back" && (i = 0), i === a) return;
  const l = o.parent ? { at: "in", parent: o.parent, index: i } : { at: "root", index: i };
  se(`send ${e}`, { op: "reorder", id: t, to: l });
}
function Ir(e, t) {
  const n = Bt(), o = n.length > 0 && n.every(st), r = n.length === 1 ? n[0] : null, s = [], a = (l, u, d, m = !1) => {
    s.push({ kind: "item", key: l, icon: u, disabled: m, run: d });
  }, i = () => {
    s.push({ kind: "separator" });
  };
  r?.type === "text" && (a("context.editText", "ph-pencil-simple", () => Lo(r), !o), i()), a("context.cut", "ph-scissors", () => {
    As() && Mr("cut layers");
  }, !o), a("context.copy", "ph-copy", () => {
    As();
  }, n.length === 0), a("context.paste", "ph-clipboard-text", Oh, !Dh()), a("context.duplicate", "ph-copy-simple", () => {
    St("duplicate", n.map((l) => ({ op: "duplicate", id: l.id })));
  }, !o), a("context.delete", "ph-trash", Mr, !o), i(), a("context.bringFront", "ph-arrow-line-up", () => as("front"), !r || !o), a("context.bringForward", "ph-arrow-up", () => as("forward"), !r || !o), a("context.sendBackward", "ph-arrow-down", () => as("backward"), !r || !o), a("context.sendBack", "ph-arrow-line-down", () => as("back"), !r || !o), i(), a("context.group", "ph-stack", () => {
    se("group", { op: "group", ids: n.map((l) => l.id) });
  }, n.length < 2 || !o), a("context.ungroup", "ph-stack-minus", () => {
    r && se("ungroup", { op: "ungroup", id: r.id });
  }, r?.type !== "group" || !o), a(r?.locked ? "context.unlock" : "context.lock", r?.locked ? "ph-lock-open" : "ph-lock", () => {
    r && se(r.locked ? "unlock layer" : "lock layer", { op: "setLocked", id: r.id, locked: !r.locked });
  }, !r || Oo(r, !0) !== null), a(r?.visible === !1 ? "context.show" : "context.hide", r?.visible === !1 ? "ph-eye" : "ph-eye-slash", () => {
    r && se(r.visible === !1 ? "show layer" : "hide layer", { op: "setVisible", id: r.id, visible: r.visible === !1 });
  }, !r || !o), a("context.rename", "ph-pencil-simple", () => {
    if (!r) return;
    er("layers");
    const l = E.layers.querySelector(`[data-id="${CSS.escape(r.id)}"]`);
    l && (l.focus(), l.dispatchEvent(new KeyboardEvent("keydown", { key: "F2", bubbles: !0 })));
  }, !r || !o), i(), a("context.alignLeft", "ph-align-left-simple", () => wo("left"), !o), a("context.alignHorizontalCenters", "ph-align-center-horizontal", () => wo("centerHorizontal"), !o), a("context.alignRight", "ph-align-right-simple", () => wo("right"), !o), a("context.alignTop", "ph-align-top-simple", () => wo("top"), !o), a("context.alignVerticalMiddles", "ph-align-center-vertical", () => wo("centerVertical"), !o), a("context.alignBottom", "ph-align-bottom-simple", () => wo("bottom"), !o), a("context.distributeHorizontally", "ph-columns", () => {
    se("distribute horizontally", { op: "distribute", ids: n.map((l) => l.id), axis: "horizontal" });
  }, !o || n.length < 3), a("context.distributeVertically", "ph-rows", () => {
    se("distribute vertically", { op: "distribute", ids: n.map((l) => l.id), axis: "vertical" });
  }, !o || n.length < 3), Xt.open(s, e, t);
}
function wo(e) {
  if (!S.document) return;
  const t = Bt(), n = t.map((a) => a.id);
  if (t.length !== 1) {
    se("align selection", { op: "align", ids: n, edge: e });
    return;
  }
  const o = kh(Gr());
  if (!o) return;
  let r = 0, s = 0;
  e === "left" && (r = -o.x), e === "centerHorizontal" && (r = S.document.canvas.width / 2 - (o.x + o.width / 2)), e === "right" && (r = S.document.canvas.width - (o.x + o.width)), e === "top" && (s = -o.y), e === "centerVertical" && (s = S.document.canvas.height / 2 - (o.y + o.height / 2)), e === "bottom" && (s = S.document.canvas.height - (o.y + o.height)), (r !== 0 || s !== 0) && se("align layer to canvas", { op: "move", id: t[0].id, dx: r, dy: s });
}
function Lh(e) {
  Xe(), Pe("open", () => tl(e));
}
const Jc = /* @__PURE__ */ new Map();
function Zc(e) {
  return e.record.state.document?.name ?? Jc.get(e.id) ?? e.id;
}
const iC = L0({
  activate: (e) => {
    pe.active?.id !== e && (Xe(), Pe("switch tab", () => tl(e)));
  },
  close: (e) => {
    Xe(), Pe("close tab", () => lC(e));
  },
  move: (e, t) => {
    pe.move(e, t) && (Ot(), ln());
  }
}, Y("project-tabs-root"));
function Ot() {
  iC.setTabs(pe.all.map((e) => ({
    id: e.id,
    name: Zc(e),
    active: e === pe.active,
    changed: e.changed,
    group: e.group,
    thumbnail: e.group ? e.record.thumbnail : null
  }))), E.home.setAttribute("aria-pressed", String(pe.active === null));
}
function Qc(e) {
  e.record.thumbnail && URL.revokeObjectURL(e.record.thumbnail), e.record.thumbnail = null;
}
function el(e) {
  e.group && Pe("tab thumbnail", async () => {
    if (!(!e.group || !pe.all.includes(e)))
      try {
        const t = await Qn(Op(e.id));
        if (!e.group || !pe.all.includes(e)) {
          URL.revokeObjectURL(t);
          return;
        }
        Qc(e), e.record.thumbnail = t, Ot();
      } catch (t) {
        console.error(`could not read the thumbnail of ${e.id}`, t);
      }
  });
}
async function cC(e) {
  const n = (await Qw(e)).pages.map((s) => s.project), o = N0(n, pe.all.map((s) => s.id));
  if (o.kind === "empty") {
    ve(b("pageSets.empty", { set: e }), "error");
    return;
  }
  if (o.kind === "tooMany") {
    ve(b("pageSets.tooMany", { set: e, count: o.count, max: o.max }), "error");
    return;
  }
  const r = [];
  try {
    for (const s of o.toOpen) r.push([s, await Ko(s)]);
  } catch (s) {
    for (const [a] of r) await Lp(a).catch(() => !1);
    throw s;
  }
  Zr();
  for (const [s, a] of r) {
    const { entry: i } = pe.open(s, () => zc(s));
    i.record.state.document = a;
  }
  pe.arrange(o.order), pe.setGroup(e, o.pages), Ot(), ln(), await $o(pe.find(o.pages[0]));
  for (const s of o.pages) {
    const a = pe.find(s);
    a && el(a);
  }
  ve(b("pageSets.opened", { set: e, count: o.pages.length }));
}
function ln() {
  const e = pe.serialize();
  e.active === null && dr !== null && pe.has(dr) && (e.active = dr), Vw(e).catch((t) => {
    console.error("could not save the open tabs", t);
  });
}
function Zr() {
  const e = pe.active;
  if (!e) return;
  const t = e.record;
  Xe(), to(), Xc(), Ph(), t.layerQuery = kr, t.historySnapshot = Wr, t.activeDock = qr, t.addSection = E.addPanel.classList.contains("collapsed") ? null : ol, t.templateDraft = Ft.draft(), S.drag = null, Xt.close(), no(!1), Tt(), $h(), ki++, Ei++, Ni++, yn.clear(), e.group && el(e);
}
function $h() {
  const e = E.canvasImage.src;
  E.canvasImage.removeAttribute("src"), delete E.canvasImage.dataset.previewName, e.startsWith("blob:") && URL.revokeObjectURL(e), Hc = null, Un = null, ya();
}
function qn(e) {
  pe.activate(e?.id ?? null), dr = null;
  const t = e?.record;
  if (S = t?.state ?? $c(null), kr = t?.layerQuery ?? "", Wr = t?.historySnapshot ?? null, qr = t?.activeDock ?? "layers", Yo.setCurrentProject(e?.id ?? null), t && t.addSection !== void 0) {
    if (t.addSection === null) Qo();
    else if (t.addSection !== ol || E.addPanel.classList.contains("collapsed")) {
      const n = Ai.find(([o]) => o === t.addSection);
      n && Zo(n[0], n[2]);
    }
  }
  Ot();
}
async function tl(e) {
  const t = pe.active;
  if (t && t.id === e) {
    S.selection = [], Tt(), await Ti();
    return;
  }
  if (Zr(), e === null) {
    qn(null), To(), ln();
    return;
  }
  const n = pe.find(e);
  if (n) {
    await $o(n), ln();
    return;
  }
  const { entry: o } = pe.open(e, () => zc(e));
  try {
    qn(o), await Ti();
  } catch (r) {
    throw pe.close(o.id), qn(null), t && pe.has(t.id) ? await $o(t).catch(() => To()) : To(), r;
  }
  Ot(), ln();
}
async function $o(e) {
  qn(e);
  const t = e.record;
  if (!S.document) {
    await Ti(t.templateDraft);
    return;
  }
  try {
    await He();
  } catch (n) {
    throw so(S.document), n;
  }
  await Ft.projectChanged(t.templateDraft), nl(), Ot(), ve(b("projects.opened", { name: Zc(e) }));
}
async function lC(e) {
  const t = pe.find(e);
  if (!t) return;
  const n = Zc(t), o = pe.active === t;
  o && Zr();
  const { next: r } = pe.close(e);
  Qc(t), Ot(), ln(), o && await OS(), await Lp(e), o && (r ? await $o(r) : (qn(null), To())), ve(b("tabs.closed", { name: n }));
}
async function uC(e) {
  const t = pe.find(e);
  if (!t) return;
  const n = pe.active === t;
  n && Zr();
  const { next: o } = pe.close(e);
  Qc(t), n && (o ? await $o(o) : (qn(null), To())), Ot(), ln();
}
async function dC(e) {
  let t;
  try {
    t = E0(await Bw());
  } catch (o) {
    console.error("could not read the open tabs", o);
    return;
  }
  for (const o of t.projects)
    if (!(!e.has(o) || pe.has(o)))
      try {
        const r = await Ko(o), { entry: s } = pe.open(o, () => zc(o));
        s.record.state.document = r;
      } catch (r) {
        console.error(`could not restore the tab of ${o}`, r);
      }
  if (pe.size === 0) return;
  const n = pe.find(t.active) ?? pe.all[0];
  try {
    await $o(n);
  } catch (o) {
    en("open", o);
  }
  Ot(), ln();
}
function nl() {
  E.renameProject.disabled = !S.project, E.duplicateProject.disabled = !S.project, E.deleteProject.disabled = !S.project, E.reload.disabled = !S.project;
}
async function Ti(e = null) {
  try {
    await He();
  } catch (t) {
    const n = t instanceof Be ? t.details : null, o = n && typeof n.pid == "number" ? n.pid : null;
    if (!(t instanceof Be) || t.code !== "projectLocked" || o === null || !S.project)
      throw t;
    const r = Jc.get(S.project) ?? S.project;
    if (!window.confirm(b("projects.recoverLockConfirm", { pid: o, tab: r }))) throw t;
    await Fw(S.project, o), await He(), ve(b("projects.recovered"));
  }
  if (await Ft.projectChanged(e), nl(), Ot(), ve(b("projects.opened", { name: S.document?.name ?? S.project ?? "" })), S.project)
    try {
      const t = await Ow(S.project);
      if (t.reclaimedLock) {
        const { pid: n, host: o } = t.reclaimedLock;
        ve(
          b("projects.reclaimedLock", { pid: n, host: o })
        );
      }
    } catch (t) {
      console.error("could not check for an automatically reclaimed lock", t);
    }
}
E.reload.addEventListener("click", () => {
  Pe("reload", async () => {
    await He(), ve(b("projects.refreshed"));
  });
});
E.newProject.addEventListener("click", () => {
  Yo.setOpen(!1), RS.open();
});
let dr = null;
async function fC() {
  const e = pe.active;
  e && (Zr(), qn(null), dr = e.id, To(), await ll());
}
E.home.addEventListener("click", () => {
  pe.active && (Xe(), Pe("home", fC));
});
E.emptyCreate.addEventListener("click", () => E.newProject.click());
E.agents.addEventListener("click", () => {
  sh.open();
});
const Ai = [
  ["add-text-section", "toolbar.textButton", E.addText],
  ["add-shape-section", "toolbar.elementsButton", E.addShape],
  ["add-upload-section", "toolbar.uploadsButton", E.addImage],
  ["add-template-section", "toolbar.templatesButton", E.templatesToggle],
  ["add-fonts-section", "toolbar.fontsButton", E.selectTool]
];
function zh(e) {
  for (const t of [E.selectTool, E.addText, E.addShape, E.addImage, E.templatesToggle]) {
    const n = t === e;
    t.classList.toggle("active", n), t.setAttribute("aria-pressed", String(n));
  }
}
let ol = null;
function Jo() {
  return window.matchMedia("(max-width: 900px)").matches;
}
function rl() {
  return Jo() ? E.structure.classList.contains("mobile-open") : !E.structure.classList.contains("dock-closed");
}
function ao(e) {
  Jo() ? E.structure.classList.toggle("mobile-open", e) : E.structure.classList.toggle("dock-closed", !e), E.dockToggle.setAttribute("aria-expanded", String(rl()));
}
function fr() {
  return E.workspace.classList.contains("panels-hidden");
}
function Dr(e, t = !0) {
  if (e === fr()) return;
  const n = document.activeElement, o = n instanceof HTMLElement && [E.addPanel, E.structure, E.inspector, E.selectTool.closest(".toolrail")].some((r) => r?.contains(n));
  E.workspace.classList.toggle("panels-hidden", e), pm(e), e && o && !E.canvas.hidden && E.canvas.focus(), t && ve(e ? b("panels.hiddenStatus", { keys: hm("panels.toggle") }) : b("panels.shownStatus"));
}
let pr = null;
function Zo(e = "add-text-section", t = E.addText) {
  ol = e, e !== "add-fonts-section" && Do.releaseSamples();
  const n = document.activeElement;
  n instanceof HTMLButtonElement && !E.addPanel.contains(n) ? pr = n : (E.addPanel.classList.contains("collapsed") || !pr) && (pr = t), E.addPanel.classList.remove("collapsed"), Jo() && ao(!1), Ft.setOpen(!1);
  const o = Ai.find(([s]) => s === e)?.[1] ?? "toolbar.textButton";
  E.addPanelTitle.dataset.i18n = o, E.addPanelTitle.textContent = b(o);
  for (const [s] of Ai) {
    const a = document.getElementById(s);
    a && (a.hidden = s !== e);
  }
  const r = e === "add-template-section";
  Ft.setOpen(r && Ft.isVisible()), E.openTemplates.hidden = r && Ft.isVisible(), E.addPanel.scrollTop = 0, zh(t);
}
function Qo() {
  Do.releaseSamples(), E.addPanel.classList.add("collapsed"), zh(E.selectTool);
}
function pC() {
  const e = pr;
  Qo(), pr = null, e && e.isConnected && e.getClientRects().length > 0 ? e.focus() : E.canvas.hidden || E.canvas.focus();
}
E.addPanelClose.addEventListener("click", Qo);
E.addText.addEventListener("click", () => Zo("add-text-section", E.addText));
E.addShape.addEventListener("click", () => Zo("add-shape-section", E.addShape));
E.addImage.addEventListener("click", () => Zo("add-upload-section", E.addImage));
E.templatesToggle.addEventListener("click", () => Zo("add-template-section", E.templatesToggle));
async function sl(e = !1) {
  Zo("add-fonts-section", E.selectTool), await Do.reload(), e && Do.focusInstall();
}
async function hC(e) {
  const n = (await gx())[0];
  if (!n) {
    ve(b("fonts.noneInstalled"), "error"), await sl(!0);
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
  }, a = (await ro(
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
  const i = { plain: "text.plain", heading: "text.heading", subheading: "text.subheading", body: "text.body" }[e];
  ve(b("editor.addedText", { preset: b(i) })), await He();
  const l = Bc();
  l?.type === "text" && Lo(l);
}
async function mC(e) {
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
  }, o = e === "line" ? { stroke: { color: nh, width: oh } } : { fill: _c }, r = e === "rect" ? { kind: "rect", cornerRadius: 0 } : { kind: e }, a = (await ro(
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
  ve(b("editor.addedShape", { kind: b(i) })), await He();
}
async function gC(e) {
  if (!S.project || !S.document) return;
  const t = 320, n = 240, o = {
    x: Math.round((S.document.canvas.width - t) / 2),
    y: Math.round((S.document.canvas.height - n) / 2),
    width: t,
    height: n
  }, s = (await ro(
    S.project,
    {
      op: "create",
      position: { at: "root" },
      transform: o,
      type: "shape",
      shape: { kind: "path", d: e },
      fill: _c
    },
    Le(S.document)
  )).created?.[0];
  s && (S.selection = [s]), ve(b("editor.addedPath")), await He();
}
E.addPanel.addEventListener("click", (e) => {
  const t = e.target, o = t.closest("[data-text-preset]")?.dataset.textPreset;
  o && Pe(`add ${o}`, () => hC(o));
  const r = t.closest("[data-shape]")?.dataset.shape;
  (r === "rect" || r === "ellipse" || r === "line") && Pe(`add ${r}`, () => mC(r)), r === "path" && Kr("editor.addPathTitle", "editor.pathDataLabel", "editor.addPathButton", (s) => {
    Pe("add path", () => gC(s));
  });
});
E.undo.addEventListener("click", () => {
  Pe("undo", async () => {
    if (!S.project) return;
    const e = await Yw(S.project);
    ve(b("status.undoDone", { version: e.version })), await He();
  });
});
E.redo.addEventListener("click", () => {
  Pe("redo", async () => {
    if (!S.project) return;
    const e = await Gw(S.project);
    ve(b("status.redoDone", { version: e.version })), await He();
  });
});
E.exportButton.addEventListener("click", () => ES.open());
gm((e) => Mi(
  e,
  e.type === "image/svg+xml" || e.name.toLowerCase().endsWith(".svg") ? "svg" : "image"
));
function _h(e, t) {
  return new Promise((n, o) => {
    hn.enqueue({
      label: e,
      coalesceKey: null,
      run: async () => {
        try {
          await t(), n();
        } catch (r) {
          const s = r instanceof Be ? r.code === "malformedRequest" ? r.message : ma(r) : String(r);
          o(new Error(s));
        }
      },
      onError: (r) => o(r instanceof Error ? r : new Error(String(r)))
    });
  });
}
Y("open-generated").addEventListener("click", () => {
  if (!S.project) {
    ve(b("generated.needsProject"), "error");
    return;
  }
  rh.insert((e) => _h("insert generated layer", async () => {
    if (!S.project || !S.document) return;
    const t = await Kw(S.project, e, Le(S.document));
    S.selection = [t.layer], ve(b("generated.addedVersion", { version: t.version })), await He();
  }));
});
function Mi(e, t, n) {
  e && Pe(t === "svg" ? "add vector" : "add image", async () => {
    if (!(!S.project || !S.document)) {
      E.uploadFeedback.textContent = b("uploads.uploading", { name: e.name });
      try {
        const o = await Mc(S.project, e), r = o.asset.mediaType === "image/svg+xml" || t === "svg", { width: s, height: a } = Ox(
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
        }, d = await ro(
          S.project,
          u,
          o.version
        );
        d.created?.length && (S.selection = d.created), ve(b("uploads.addedVersion", { name: e.name, version: d.version })), E.uploadFeedback.textContent = b("uploads.added", { name: e.name }), await He();
      } catch (o) {
        throw E.uploadFeedback.textContent = b("uploads.failed", { name: e.name }), o;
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
    Mi(t, t.type === "image/svg+xml" ? "svg" : "image");
    return;
  }
  const o = {
    x: (e.clientX - n.left) / n.width * S.document.canvas.width - 150,
    y: (e.clientY - n.top) / n.height * S.document.canvas.height - 100
  };
  Mi(t, t.type === "image/svg+xml" ? "svg" : "image", o);
});
function er(e) {
  qr = e, Mt();
}
E.historyShortcut.addEventListener("click", () => er("history"));
E.dockToggle.addEventListener("click", () => {
  const e = !rl();
  ao(e), e && (Jo() && Qo(), E.layersTab.focus());
});
E.selectTool.addEventListener("click", () => {
  S.document && (Qo(), Ft.setOpen(!1), Jo() && ao(!1), E.canvas.focus());
});
E.positionClose.addEventListener("click", () => no(!1));
E.positionPopover.addEventListener("click", (e) => {
  const t = e.target.closest(
    "[data-canvas-anchor], [data-layout]"
  ), n = t?.dataset.canvasAnchor;
  if (n && !t.disabled && S.selection.length > 0 && S.document) {
    const a = Gr(), i = kh(a);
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
    no(!1), XS(`place layer ${t.title.toLowerCase()}`, d);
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
  s && (no(!1), se("arrange layers", s));
});
document.addEventListener("pointerdown", (e) => {
  const t = e.target;
  zi() && !E.positionPopover.contains(t) && !E.inspector.contains(t) && no(!1), Xt.isOpen() && !E.contextMenu.contains(t) && Xt.close();
});
E.openTemplates.addEventListener("click", () => {
  if (!Ft.isVisible()) {
    ve(b("editor.noSlotsHint")), Qo(), er("properties"), ao(!0);
    return;
  }
  Ft.setOpen(!0), E.openTemplates.hidden = !0, E.templatesPanel.scrollIntoView({ block: "nearest" });
});
E.templatesClose.addEventListener("click", () => {
  Ft.setOpen(!1), E.openTemplates.hidden = !1;
});
E.zoomOut.addEventListener("click", () => Jr(va() / 1.2));
E.zoomIn.addEventListener("click", () => Jr(va() * 1.2));
E.zoomValue.addEventListener("click", () => Jr(null));
E.zoom100.addEventListener("click", () => Jr(1));
E.zoomFit.addEventListener("click", () => Jr(null));
E.panelsToggle.addEventListener("click", () => Dr(!fr()));
E.editCanvas.addEventListener("click", () => {
  Xt.close(), S.selection = [], Mt(), ht(), pt(), er("properties"), Dr(!1, !1), ao(!0);
});
E.stageViewport.addEventListener("wheel", (e) => {
  if (!(e.ctrlKey || e.metaKey) || (e.preventDefault(), S.drag || E.overlay.querySelector(".selection-marquee"))) return;
  const t = e.deltaMode === WheelEvent.DOM_DELTA_LINE ? e.deltaY * 16 : e.deltaMode === WheelEvent.DOM_DELTA_PAGE ? e.deltaY * E.stageViewport.clientHeight : e.deltaY, n = Math.exp(-t * Math.log(1.1) / 100);
  rC(n, e.clientX, e.clientY);
}, { passive: !1 });
E.stageViewport.addEventListener("scroll", () => {
  !S.document || E.canvas.hidden || !Xc() || (Ht && (Ht.stale = !0), An());
}, { passive: !0 });
function Fh() {
  E.structure.classList.remove("mobile-open"), Jo() && (Do.releaseSamples(), E.addPanel.classList.add("collapsed")), E.dockToggle.setAttribute("aria-expanded", String(rl()));
}
const vC = new MutationObserver(wa);
for (const e of [E.workspace, E.addPanel, E.structure])
  vC.observe(e, { attributes: !0, attributeFilter: ["class"] });
const Ya = E.statusChromeRoot.querySelector(".notice-stack");
Ya && new ResizeObserver(() => {
  const e = Ya.offsetHeight;
  E.workspace.style.setProperty("--notice-height", `${e}px`), E.workspace.toggleAttribute("data-notice", e > 0), wa();
}).observe(Ya);
window.addEventListener("resize", () => {
  wa(), Fh();
});
const yC = new ResizeObserver(wa);
yC.observe(E.stageViewport);
Fh();
let zo = !1, cr = null, al = !1, Bh = !1, Po = null;
window.addEventListener("keydown", (e) => {
  ["Shift", "Control", "Alt", "Meta"].includes(e.key) || (al = !0);
}, { capture: !0 });
window.addEventListener("pointerdown", () => {
  al = !1;
}, { capture: !0 });
window.addEventListener("focusin", () => {
  Bh = al;
}, { capture: !0 });
E.stageViewport.addEventListener("pointermove", (e) => {
  e.pointerType !== "touch" && (Po = { x: e.clientX, y: e.clientY });
}, { passive: !0 });
E.stageViewport.addEventListener("pointerleave", () => {
  Po = null;
});
E.canvas.addEventListener("blur", () => {
  delete E.canvas.dataset.pointerFocus;
});
function bC() {
  if (!Po) return !1;
  const e = document.elementFromPoint(Po.x, Po.y);
  return e !== null && E.stageViewport.contains(e);
}
function wC(e) {
  e.pointerType !== "touch" && (Po = { x: e.clientX, y: e.clientY }), !(!S.document || E.canvas.hidden) && (il(e.target) || (E.canvas.dataset.pointerFocus = "", document.activeElement !== E.canvas && E.canvas.focus({ preventScroll: !0 })));
}
window.addEventListener("keyup", (e) => {
  jh(e) || e.code === "Space" && (zo && e.preventDefault(), zo = !1, E.stageViewport.classList.remove("pan-ready"));
});
window.addEventListener("blur", () => {
  zo = !1, E.stageViewport.classList.remove("pan-ready"), cr?.();
});
E.stageViewport.addEventListener("pointerdown", (e) => {
  if (wC(e), e.button !== 1 && !(zo && e.button === 0)) {
    to();
    return;
  }
  e.preventDefault(), e.stopPropagation(), cr?.();
  let t = { x: e.clientX, y: e.clientY };
  E.stageViewport.classList.add("panning");
  const n = (s) => {
    s.pointerId === e.pointerId && (sC(s.clientX - t.x, s.clientY - t.y), t = { x: s.clientX, y: s.clientY });
  }, o = () => {
    window.removeEventListener("pointermove", n), window.removeEventListener("pointerup", r), window.removeEventListener("pointercancel", r), window.removeEventListener("blur", o), E.stageViewport.classList.remove("panning"), cr === o && (cr = null), Ht && (to(), An());
  }, r = (s) => {
    s.pointerId === e.pointerId && o();
  };
  cr = o, window.addEventListener("pointermove", n), window.addEventListener("pointerup", r), window.addEventListener("pointercancel", r), window.addEventListener("blur", o, { once: !0 });
}, { capture: !0 });
E.overlay.addEventListener("pointerdown", (e) => {
  if (zo || e.target !== E.overlay || e.button !== 0 || !S.document) return;
  e.preventDefault();
  const t = E.canvas.getBoundingClientRect(), n = (l) => Math.min(t.right, Math.max(t.left, l)), o = (l) => Math.min(t.bottom, Math.max(t.top, l)), r = { x: n(e.clientX), y: o(e.clientY) }, s = document.createElement("div");
  s.className = "selection-marquee", E.overlay.append(s);
  const a = (l) => {
    const u = n(l.clientX), d = o(l.clientY), m = Math.min(r.x, u), p = Math.min(r.y, d), g = Math.max(r.x, u), h = Math.max(r.y, d);
    s.style.left = `${(m - t.left) / t.width * 100}%`, s.style.top = `${(p - t.top) / t.height * 100}%`, s.style.width = `${(g - m) / t.width * 100}%`, s.style.height = `${(h - p) / t.height * 100}%`;
  }, i = (l) => {
    window.removeEventListener("pointermove", a), window.removeEventListener("pointerup", i);
    const u = n(l.clientX), d = o(l.clientY), m = {
      left: Math.min(r.x, u),
      top: Math.min(r.y, d),
      right: Math.max(r.x, u),
      bottom: Math.max(r.y, d)
    }, p = [...E.overlay.querySelectorAll(".layer-hitbox")].filter((g) => {
      const h = g.getBoundingClientRect();
      return h.right >= m.left && h.left <= m.right && h.bottom >= m.top && h.top <= m.bottom;
    }).map((g) => g.dataset.id).filter((g) => !!g);
    S.selection = e.shiftKey ? [.../* @__PURE__ */ new Set([...S.selection, ...p])] : p, Mt(), pt(), ht();
  };
  window.addEventListener("pointermove", a), window.addEventListener("pointerup", i);
});
const xC = 'button, a[href], summary, [role="button"], [role="link"], [role="menuitem"], [role="option"], [role="tab"], [role="treeitem"]', SC = 'dialog, [role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"]';
function CC(e) {
  if (!S.document || E.canvas.hidden || S.editingText || ft.isOpen() || Xt.isOpen()) return !1;
  const t = e instanceof Element ? e : null;
  return !t || t === document.body || t === document.documentElement ? !0 : il(t) || t.closest(SC) ? !1 : t === E.canvas || !Bh && bC() ? !0 : E.stageViewport.contains(t) && !t.closest(xC);
}
function il(e) {
  const t = e;
  return t ? t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable : !1;
}
window.addEventListener("keydown", (e) => {
  if (jh(e)) return;
  if (e.key === "Escape" && jn) {
    e.preventDefault(), Xe();
    return;
  }
  const t = lm("panels.toggle", e);
  if (t.includes("global")) {
    e.preventDefault(), Dr(!fr());
    return;
  }
  if (il(e.target)) return;
  if (t.includes("canvas") && e.target === E.canvas && !E.canvas.hidden && !S.editingText && !ft.isOpen() && !Xt.isOpen()) {
    e.preventDefault(), Dr(!fr());
    return;
  }
  if (e.target instanceof Element && e.target.closest("button[data-text-align]") && (e.key === "Enter" || e.code === "Space")) return;
  const n = e.ctrlKey || e.metaKey;
  if (e.code === "Space") {
    if (!CC(e.target)) return;
    zo = !0, E.stageViewport.classList.add("pan-ready"), e.preventDefault();
    return;
  }
  if (n && e.key.toLowerCase() === "z") {
    e.preventDefault(), (e.shiftKey ? E.redo : E.undo).click();
    return;
  }
  const o = e.key.toLowerCase();
  if (n && o === "c") {
    e.preventDefault(), As();
    return;
  }
  if (n && o === "x") {
    e.preventDefault(), Bt().every(st) && As() && Mr("cut layers");
    return;
  }
  if (n && o === "v") {
    e.preventDefault(), Oh();
    return;
  }
  if (n && o === "d") {
    e.preventDefault();
    const u = Bt();
    u.length && u.every(st) && St("duplicate", u.map((d) => ({ op: "duplicate", id: d.id })));
    return;
  }
  if (n && o === "g") {
    e.preventDefault();
    const u = Bt();
    if (e.shiftKey) {
      const d = u.length === 1 && u[0]?.type === "group" ? u[0] : null;
      d && se("ungroup", { op: "ungroup", id: d.id });
    } else u.length > 1 && u.every(st) && se("group", { op: "group", ids: u.map((d) => d.id) });
    return;
  }
  if (e.key === "F10" && e.shiftKey) {
    e.preventDefault();
    const u = E.canvas.getBoundingClientRect();
    Ir(u.left + u.width / 2, u.top + u.height / 2);
    return;
  }
  if (e.key === "Escape") {
    if (Xt.isOpen()) {
      Xt.close(), E.canvas.focus();
      return;
    }
    if (ft.isOpen()) {
      ft.close();
      return;
    }
    if (!E.addPanel.classList.contains("collapsed") && !fr()) {
      e.preventDefault(), pC();
      return;
    }
    S.selection = [], Xt.close(), no(!1), Mt(), ht(), pt();
    return;
  }
  const r = Bc(), s = Bt();
  if ((e.key === "Enter" || e.key === "F2") && r?.type === "text" && st(r)) {
    e.preventDefault(), Lo(r);
    return;
  }
  if (s.length === 0 || s.some((u) => !st(u))) return;
  if (e.key === "Delete" || e.key === "Backspace") {
    e.preventDefault(), Mr();
    return;
  }
  const a = e.shiftKey ? 10 : 1, l = {
    ArrowLeft: [-a, 0],
    ArrowRight: [a, 0],
    ArrowUp: [0, -a],
    ArrowDown: [0, a]
  }[e.key];
  l && (e.preventDefault(), St("nudge selection", s.map((u) => ({
    op: "move",
    id: u.id,
    dx: l[0],
    dy: l[1]
  }))));
});
function To() {
  Xe(), Dr(!1, !1), _i(null), E.canvas.hidden = !0, E.canvasControlsRoot.hidden = !0, E.canvasHints.hidden = !0, Ph(), eC(), $h(), E.canvasEmpty.hidden = !1, E.stageViewport.scrollTo(0, 0), nl(), E.undo.disabled = !0, E.redo.disabled = !0, E.version.textContent = "–", Mt(), ht(), pt();
}
function Vh(e, t) {
  Kr("projects.renameTitle", "common.name", "projects.rename", (n) => {
    Pe("rename project", async () => {
      const o = await $w(e, n);
      ve(b("projects.renamed", { oldName: t ?? e, newName: n }));
      const r = pe.find(e);
      r && pe.rename(e, o.project) && (r.record.state.project = o.project, ln()), await tr(), r && pe.active === r && (Yo.setCurrentProject(o.project), await He()), Ot();
    });
  });
}
function jC(e, t) {
  Kr("projects.duplicateTitle", "common.name", "projects.duplicate", (n) => {
    Pe("copy project", async () => {
      const o = await zw(e, n);
      await tr(o.id), ve(b("projects.duplicated", { name: t ?? e, newName: o.id }));
    });
  });
}
function Hh(e, t) {
  const n = t ?? e, o = b("projects.deleteConfirm", { name: n });
  window.confirm(o) && Pe("delete project", async () => {
    await _w(e), await uC(e), ve(b("projects.deleted", { name: n })), await tr();
  });
}
E.renameProject.addEventListener("click", () => {
  const e = S.project;
  e && (ft.isOpen() && ft.close(), Vh(e, S.document?.name ?? null));
});
E.duplicateProject.addEventListener("click", () => {
  const e = S.project;
  e && (ft.isOpen() && ft.close(), jC(e, S.document?.name ?? null));
});
E.deleteProject.addEventListener("click", () => {
  const e = S.project;
  e && (ft.isOpen() && ft.close(), Hh(e, S.document?.name ?? null));
});
async function tr(e) {
  e && (E.search.value = "");
  const t = E.search.value.trim(), { projects: n, unreadable: o } = await Dp(t);
  Uh(n, t, o);
  try {
    Yo.setPageSets(await Zw());
  } catch (r) {
    console.error("could not read the page sets", r);
  }
  return e && await tl(e), await ll(), n;
}
function Uh(e, t, n = []) {
  cl = Wh(e);
  for (const o of e) o.name && Jc.set(o.id, o.name);
  Yo.setProjects(e, t, S.project, n);
}
const kC = 1500;
let cl = "";
function Wh(e) {
  return e.map((t) => `${t.id}\0${t.name ?? ""}\0${t.layers}`).join(`
`);
}
let Uu = !0;
async function Ii() {
  if (Uu)
    try {
      const { count: e } = await ox();
      ul(e);
    } catch (e) {
      e instanceof Be && e.code.startsWith("http4") && (Uu = !1, ul(null));
    }
}
let rn = null;
function EC(e) {
  return e instanceof HTMLInputElement || e instanceof HTMLTextAreaElement || e instanceof HTMLElement && e.isContentEditable;
}
document.addEventListener("input", (e) => {
  e.target !== E.search && EC(e.target) && (rn = e.target);
}, !0);
document.addEventListener("change", (e) => {
  e.target === rn && (rn = null);
}, !0);
document.addEventListener("focusout", (e) => {
  e.target === rn && (rn = null);
}, !0);
function RC() {
  return rn instanceof Node && !rn.isConnected && (rn = null), rn !== null;
}
function Wu() {
  return document.visibilityState === "visible" && !eh && !S.drag && !S.editingText && !RC() && !document.body.classList.contains("stopped");
}
let Ga = !1;
async function NC() {
  if (!(Ga || !Wu())) {
    if (!Ci()) {
      Ii();
      return;
    }
    Ga = !0;
    try {
      const e = E.search.value.trim(), { projects: t, unreadable: n } = await Dp(e);
      if (!Wu()) return;
      Ii(), Wh(t) !== cl && document.activeElement !== document.getElementById("project-search") && (Uh(t, e, n), S.project || ll().catch(() => {
      })), PC(t);
      const o = S.project, r = t.find((a) => a.id === o), s = S.document;
      if (!o || !r || !s || r.documentId !== s.id || r.version === Le(s)) return;
      Pe("follow", async () => {
        S.project !== o || S.drag || S.editingText || await He();
      });
    } catch {
    } finally {
      Ga = !1;
    }
  }
}
function PC(e) {
  for (const t of pe.all) {
    if (t === pe.active) continue;
    const n = t.record.state.document, o = e.find((r) => r.id === t.id);
    !n || !o || o.documentId !== n.id || o.version === Le(n) || Pe("follow tab", async () => {
      if (pe.active === t || !pe.all.includes(t)) return;
      const r = await Ko(t.id);
      if (pe.active === t || !pe.all.includes(t)) return;
      const s = t.record;
      s.state.document = r, s.state.selection = s.state.selection.filter(
        (a) => Ve($e(r)).some(({ layer: i }) => i.id === a)
      ), s.historySnapshot = null, pe.markChanged(t.id), Ot(), el(t);
    });
  }
}
window.setInterval(() => {
  NC();
}, kC);
let Ja = [], Za = 0;
async function ll() {
  const e = ++Za;
  for (const o of Ja) URL.revokeObjectURL(o);
  Ja = [];
  const t = await Dw(8);
  if (e !== Za) return;
  const n = await Promise.all(t.map(async (o) => {
    try {
      return { project: o, thumbnail: await Qn(Op(o.id)) };
    } catch {
      return { project: o, thumbnail: null };
    }
  }));
  if (e !== Za) {
    for (const { thumbnail: o } of n) o && URL.revokeObjectURL(o);
    return;
  }
  Ja = n.flatMap(({ thumbnail: o }) => o ? [o] : []), mm(
    E.recents,
    n,
    (o) => Lh(o),
    (o, r) => Vh(o, r),
    (o, r) => Hh(o, r)
  );
}
E.shutdown.addEventListener("click", () => {
  window.confirm(b("projects.stopConfirm")) && Pe("stop", async () => {
    await ex(), E.shutdown.disabled = !0, document.body.classList.add("stopped"), ve(b("app.stopped"));
  });
});
Pe("start", async () => {
  const e = await tx();
  E.shutdown.hidden = !e.canShutdown, Rr = Jx(e.version), Y("setting-version").textContent = e.version, Y("setting-executable").textContent = e.executable ?? "—";
  try {
    await Do.reload();
  } catch {
  }
  const t = await tr();
  await dC(new Set(t.map((n) => n.id))), Ii(), ih(), ve(b("status.ready", { version: e.version })), !cl && !E.search.value.trim() && sh.offerOnFirstRun();
});
