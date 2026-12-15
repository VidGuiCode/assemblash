import { m as zf, i as ol, c as tn, u as Le, O as dr, a as Bf, g as uo, b as Vf, d as Uu, A as rt, s as Mv, v as Me, e as dc, f as Av, h as ms, j as fc, k as Iv, l as Hf, n as Dv, o as Ku, p as Lv, r as Ov, q as $v, C as qf, t as _v, w as rl, x as Fv, y as zv, z as To, B as Gu, D as Wf, E as Ke, F as $e, G as Yr, H as ca, I as Bv, J as Vv, K as Yu, L as Hv, M as sl, N as qv, P as pc, Q as Pa, R as Wv, S as Uv, T as Kv, U as Gv, V as Yv, W as Xv, X as Jv, Y as al, Z as Zv, _ as Qv, $ as ey, a0 as ty, a1 as ny, a2 as oy, a3 as ry, a4 as sy, a5 as ay, a6 as kr, a7 as iy, a8 as cy, a9 as ly, aa as Uf, ab as uy, ac as dy, ad as fy, ae as Kf, af as il, ag as py, ah as my, ai as cl, aj as hy, ak as Xu, al as gy, am as vy, an as yy, ao as by, ap as Xr, aq as Gf, ar as wy, as as xy, at as Sy, au as Cy, av as Yf, aw as ll, ax as Xf, ay as jy, az as ky, aA as Jf, aB as Ey, aC as Ry, aD as Ny, aE as Ju, aF as Zu, aG as Py, aH as fo, aI as Ty, aJ as My, aK as Ay, aL as Zf, aM as Iy, aN as Dy, aO as Ly, aP as Oy, aQ as $y, aR as _y, aS as Fy, aT as zy, aU as By, aV as mc, aW as Vy, aX as Hy, aY as qy, aZ as Wy, a_ as Uy, a$ as Ky } from "./chunk-main.js";
import { z as la, r as p, C as Gy, D as to, q as fr, t as fn, R as Bn, M as Yy, E as Xy, f as le, u as X, v as ul, w as bn, F as dl, j as c, B as oe, H as Qf, a as Ne, c as Fe, n as De, x as pr, d as mn, b as Er, I as ep, l as wt, J as Tt, P as Co, p as Ta, K as tp, N as Jy, O as Zy, Q as Qy, S as fl, V as pl, U as Vt, W as po, g as ot, h as We, X as ua, Y as Lo, Z as Rr, e as np, _ as eb, A as Yn, $ as Gs, L as tb, m as Ge, i as Ae, T as ce, k as ie, G as Pe, a0 as nb, y as ml } from "./chunk-mantine-root.js";
import { a as Ue, u as Ct, C as Ma, I as It, b as ob, d as rb, c as Lt, r as Qu, T as ed, S as xe } from "./chunk-Title.js";
import { t as y, formatNumber as Ce, formatCount as St, getLocale as hs, setLocale as sb } from "./i18n.js";
function da(e, t) {
  return (n) => {
    if (typeof n != "string" || n.trim().length === 0) throw new Error(t);
    return `${e}-${n}`;
  };
}
function mr(e, t) {
  let n = e;
  for (; (n = n.parentElement) && !n.matches(t); ) ;
  return n;
}
function td(e, t, n) {
  for (let o = e - 1; o >= 0; o -= 1) if (!t[o].disabled) return o;
  if (n) {
    for (let o = t.length - 1; o > -1; o -= 1) if (!t[o].disabled) return o;
  }
  return e;
}
function nd(e, t, n) {
  for (let o = e + 1; o < t.length; o += 1) if (!t[o].disabled) return o;
  if (n) {
    for (let o = 0; o < t.length; o += 1) if (!t[o].disabled) return o;
  }
  return e;
}
function ab(e, t, n) {
  return mr(e, n) === mr(t, n);
}
function gs({ parentSelector: e, siblingSelector: t, onKeyDown: n, loop: o = !0, activateOnFocus: r = !1, dir: s = "rtl", orientation: a }) {
  return (i) => {
    n?.(i);
    const l = Array.from(mr(i.currentTarget, e)?.querySelectorAll(t) || []).filter((g) => ab(i.currentTarget, g, e)), u = l.findIndex((g) => i.currentTarget === g), d = nd(u, l, o), m = td(u, l, o), f = s === "rtl" ? m : d, h = s === "rtl" ? d : m;
    switch (i.key) {
      case "ArrowRight":
        a === "horizontal" && (i.stopPropagation(), i.preventDefault(), l[f].focus(), r && l[f].click());
        break;
      case "ArrowLeft":
        a === "horizontal" && (i.stopPropagation(), i.preventDefault(), l[h].focus(), r && l[h].click());
        break;
      case "ArrowUp":
        a === "vertical" && (i.stopPropagation(), i.preventDefault(), l[m].focus(), r && l[m].click());
        break;
      case "ArrowDown":
        a === "vertical" && (i.stopPropagation(), i.preventDefault(), l[d].focus(), r && l[d].click());
        break;
      case "Home":
        i.stopPropagation(), i.preventDefault(), l[nd(-1, l, !1)]?.focus();
        break;
      case "End":
        i.stopPropagation(), i.preventDefault(), l[td(l.length, l, !1)]?.focus();
    }
  };
}
const fa = () => {
};
function ib(e, t = { active: !0 }) {
  return typeof e != "function" || !t.active ? t.onKeyDown || fa : (n) => {
    n.key === "Escape" && (e(n), t.onTrigger?.());
  };
}
function Ve(e, t) {
  return (n) => {
    e?.(n), t?.(n);
  };
}
function cb(e, t) {
  return e in t ? la(t[e]) : la(e);
}
function lb(e, t) {
  const n = e.map((o) => ({
    value: o,
    px: cb(o, t)
  }));
  return n.sort((o, r) => o.px - r.px), n;
}
function nr(e) {
  return typeof e == "object" && e !== null ? "base" in e ? e.base : void 0 : e;
}
function ub(e, t, n) {
  return n ? Array.from(mr(n, t)?.querySelectorAll(e) || []).findIndex((o) => o === n) : null;
}
function Xn(e, t, n) {
  return t === void 0 && n === void 0 ? e : t !== void 0 && n === void 0 ? Math.max(e, t) : Math.min(t === void 0 && n !== void 0 ? e : Math.max(e, t), n);
}
function db(e, t) {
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
function er(e) {
  const t = p.useRef(e);
  return p.useEffect(() => {
    t.current = e;
  }), p.useMemo(() => ((...n) => t.current?.(...n)), []);
}
function Aa(e, t) {
  const { delay: n, flushOnUnmount: o, leading: r, maxWait: s } = typeof t == "number" ? {
    delay: t,
    flushOnUnmount: !1,
    leading: !1,
    maxWait: void 0
  } : t, a = er(e), i = p.useRef(0), l = p.useRef(0), u = p.useRef(null), d = p.useMemo(() => {
    const m = Object.assign((...f) => {
      window.clearTimeout(i.current), u.current = f;
      const h = m._isFirstCall;
      m._isFirstCall = !1;
      function g() {
        window.clearTimeout(i.current), window.clearTimeout(l.current), i.current = 0, l.current = 0, m._isFirstCall = !0, m._hasPendingCallback = !1;
      }
      function v() {
        s !== void 0 && l.current === 0 && (l.current = window.setTimeout(() => {
          if (i.current !== 0) {
            const C = u.current;
            g(), a(...C);
          }
        }, s));
      }
      if (r && h) {
        a(...f);
        const C = () => {
          g();
        }, S = () => {
          i.current !== 0 && (g(), a(...f));
        }, k = () => {
          g();
        };
        m.flush = S, m.cancel = k, i.current = window.setTimeout(C, n), v();
        return;
      }
      if (r && !h) {
        m._hasPendingCallback = !0;
        const C = () => {
          i.current !== 0 && (g(), a(...f));
        }, S = () => {
          g();
        };
        m.flush = C, m.cancel = S;
        const k = () => {
          g();
        };
        i.current = window.setTimeout(k, n), v();
        return;
      }
      m._hasPendingCallback = !0;
      const b = () => {
        i.current !== 0 && (g(), a(...f));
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
    o ? d.flush() : d.cancel();
  }, [d, o]), d;
}
const fb = ["mousedown", "touchstart"];
function op(e, t, n, o = !0, r = !1) {
  const s = p.useRef(null), a = t || fb, i = p.useEffectEvent((u) => {
    const { target: d } = u ?? {};
    if (!document.body.contains(d) && d?.tagName !== "HTML") return;
    const m = u.composedPath();
    Array.isArray(n) ? n.every((f) => !!f && !m.includes(f)) && e(u) : s.current && !m.includes(s.current) && e(u);
  }), l = a.join(",");
  return p.useEffect(() => {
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
function pb(e, t) {
  return Gy("(prefers-color-scheme: dark)", e === "dark", t) ? "dark" : "light";
}
function rp({ opened: e, shouldReturnFocus: t = !0 }) {
  const n = p.useRef(null), o = () => {
    n.current && "focus" in n.current && typeof n.current.focus == "function" && n.current?.focus({ preventScroll: !0 });
  };
  return to(() => {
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
const mb = /input|select|textarea|button|object/, sp = "a, input, select, textarea, button, object, [tabindex]";
function hb(e) {
  return e.style.display === "none";
}
function gb(e) {
  if (e.getAttribute("aria-hidden") || e.getAttribute("hidden") || e.getAttribute("type") === "hidden") return !1;
  let t = e;
  for (; t && !(t === document.body || t.nodeType === 11); ) {
    if (hb(t)) return !1;
    t = t.parentNode;
  }
  return !0;
}
function ap(e) {
  let t = e.getAttribute("tabindex");
  return t === null && (t = void 0), parseInt(t, 10);
}
function hc(e) {
  const t = e.nodeName.toLowerCase(), n = !Number.isNaN(ap(e));
  return (mb.test(t) && !e.disabled || e instanceof HTMLAnchorElement && e.href || n) && gb(e);
}
function ip(e) {
  const t = ap(e);
  return (Number.isNaN(t) || t >= 0) && hc(e);
}
function vb(e) {
  return Array.from(e.querySelectorAll(sp)).filter(ip);
}
function yb(e, t) {
  const n = vb(e);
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
function bb(e = !0) {
  const t = p.useRef(null), n = (r) => {
    let s = r.querySelector("[data-autofocus]");
    if (!s) {
      const a = Array.from(r.querySelectorAll(sp));
      s = a.find(ip) || a.find(hc) || null, !s && hc(r) && (s = r);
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
      s.key === "Tab" && t.current && yb(t.current, s);
    };
    return document.addEventListener("keydown", r), () => document.removeEventListener("keydown", r);
  }, [e]), o;
}
const wb = (e) => (e + 1) % 1e6;
function xb() {
  const [, e] = p.useReducer(wb, 0);
  return e;
}
function Sb(e, t, n) {
  const o = p.useEffectEvent(t);
  p.useEffect(() => (window.addEventListener(e, o, n), () => window.removeEventListener(e, o, n)), [e]);
}
function cp(e) {
  return {
    x: Xn(e.x, 0, 1),
    y: Xn(e.y, 0, 1)
  };
}
function lp(e, t, n = "ltr") {
  const o = p.useRef(!1), r = p.useRef(!1), s = p.useRef(0), a = p.useRef(null), [i, l] = p.useState(!1);
  return p.useEffect(() => (o.current = !0, () => {
    a.current?.();
  }), []), {
    ref: p.useCallback((u) => {
      const d = ({ x: S, y: k }) => {
        cancelAnimationFrame(s.current), s.current = requestAnimationFrame(() => {
          if (o.current && u) {
            u.style.userSelect = "none";
            const E = u.getBoundingClientRect();
            if (E.width && E.height) {
              const T = Xn((S - E.left) / E.width, 0, 1);
              e({
                x: n === "ltr" ? T : 1 - T,
                y: Xn((k - E.top) / E.height, 0, 1)
              });
            }
          }
        });
      }, m = () => {
        document.addEventListener("mousemove", b), document.addEventListener("mouseup", g), document.addEventListener("touchmove", C, { passive: !1 }), document.addEventListener("touchend", g);
      }, f = () => {
        document.removeEventListener("mousemove", b), document.removeEventListener("mouseup", g), document.removeEventListener("touchmove", C), document.removeEventListener("touchend", g);
      }, h = () => {
        !r.current && o.current && (r.current = !0, typeof t?.onScrubStart == "function" && t.onScrubStart(), l(!0), m());
      }, g = () => {
        r.current && o.current && (r.current = !1, l(!1), f(), setTimeout(() => {
          typeof t?.onScrubEnd == "function" && t.onScrubEnd();
        }, 0));
      }, v = (S) => {
        h(), S.preventDefault(), b(S);
      }, b = (S) => d({
        x: S.clientX,
        y: S.clientY
      }), w = (S) => {
        S.cancelable && S.preventDefault(), h(), C(S);
      }, C = (S) => {
        S.cancelable && S.preventDefault(), d({
          x: S.changedTouches[0].clientX,
          y: S.changedTouches[0].clientY
        });
      };
      return u?.addEventListener("mousedown", v), u?.addEventListener("touchstart", w, { passive: !1 }), a.current = () => {
        f(), cancelAnimationFrame(s.current);
      }, () => {
        u && (u.removeEventListener("mousedown", v), u.removeEventListener("touchstart", w));
      };
    }, [n, e]),
    active: i
  };
}
function Cb(e, t) {
  if (!e || !t) return !1;
  if (e === t) return !0;
  if (e.length !== t.length) return !1;
  for (let n = 0; n < e.length; n += 1) if (!db(e[n], t[n])) return !1;
  return !0;
}
function jb(e) {
  const t = p.useRef([]), n = p.useRef(0);
  return Cb(t.current, e) || (t.current = e, n.current += 1), [n.current];
}
function od(e, t) {
  p.useEffect(e, jb(t));
}
function kb(e, t, n = { autoInvoke: !1 }) {
  const o = p.useRef(null), r = er(e), s = p.useCallback((...i) => {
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
function Eb(e) {
  const t = p.useRef(void 0);
  return p.useEffect(() => {
    t.current = e;
  }, [e]), t.current;
}
function Rb() {
  const [e, t] = p.useState(!1);
  return fr(() => {
    t(typeof window < "u" && !Nb() && "EyeDropper" in window);
  }, []), {
    supported: e,
    open: p.useCallback((n = {}) => e ? new window.EyeDropper().open(n) : Promise.resolve(void 0), [e])
  };
}
function Nb() {
  return navigator.userAgent.includes("OPR");
}
function Pb(e, t, n) {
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
function Tb() {
  const [e, t] = p.useState(!1);
  return p.useEffect(() => t(!0), []), e;
}
const Mb = ["mouse", "touch"], Ab = 10;
function Ib(e, t = {}) {
  const { threshold: n = 400, events: o = Mb, cancelOnMove: r = !1, onStart: s, onFinish: a, onCancel: i } = t, l = p.useRef(!1), u = p.useRef(!1), d = p.useRef(-1), m = p.useRef(null);
  p.useEffect(() => () => window.clearTimeout(d.current), []);
  const f = o.join(",");
  return p.useMemo(() => {
    if (typeof e != "function") return {};
    const h = r !== !1, g = r === !0 ? Ab : r === !1 ? 0 : r, v = (S) => {
      !sd(S) && !gc(S) || (s && s(S), m.current = rd(S), u.current = !0, d.current = window.setTimeout(() => {
        e(S), l.current = !0;
      }, n));
    }, b = (S) => {
      !sd(S) && !gc(S) || (l.current ? a && a(S) : u.current && i && i(S), l.current = !1, u.current = !1, m.current = null, d.current !== -1 && (window.clearTimeout(d.current), d.current = -1));
    }, w = (S) => {
      if (!h || !u.current || l.current) return;
      const k = rd(S);
      if (!k || !m.current) return;
      const E = k.x - m.current.x, T = k.y - m.current.y;
      Math.sqrt(E * E + T * T) > g && b(S);
    }, C = {};
    return o.includes("mouse") && (C.onMouseDown = v, C.onMouseUp = b, C.onMouseLeave = b, h && (C.onMouseMove = w)), o.includes("touch") && (C.onTouchStart = v, C.onTouchEnd = b, C.onTouchCancel = b, h && (C.onTouchMove = w)), C;
  }, [
    e,
    n,
    i,
    a,
    s,
    r,
    f
  ]);
}
function rd(e) {
  if (gc(e)) {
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
function gc(e) {
  return window.TouchEvent ? e.nativeEvent instanceof TouchEvent : "touches" in e.nativeEvent;
}
function sd(e) {
  return e.nativeEvent instanceof MouseEvent;
}
function Db(e) {
  if (!e || typeof e == "string") return 0;
  const t = e / 36;
  return Math.round((4 + 15 * t ** 0.25 + t / 5) * 10);
}
function Ti(e) {
  return e.current ? e.current.scrollHeight : "auto";
}
function pa(e) {
  return typeof e == "number" && e > 0;
}
function Lb({ transitionDuration: e, transitionTimingFunction: t = "ease", onTransitionEnd: n, onTransitionStart: o, expanded: r, keepMounted: s }) {
  const a = {
    height: 0,
    overflow: "hidden",
    ...s ? {} : { display: "none" }
  }, i = p.useEffectEvent(() => o?.()), l = p.useEffectEvent(() => n?.()), u = p.useRef(null), [d, m] = p.useState(r ? {} : a), [f, h] = p.useState(r ? "entered" : "exited"), g = (S) => {
    fn.flushSync(() => m(S));
  }, v = (S) => {
    g((k) => ({
      ...k,
      ...S
    }));
  }, b = (S) => {
    const k = e ?? Db(S);
    return { transition: `height ${k}ms ${t}, opacity ${k}ms ${t}` };
  }, w = p.useRef(0);
  to(() => {
    w.current += 1;
    const S = w.current, k = () => w.current === S;
    e !== 0 && i(), r ? window.requestAnimationFrame(() => {
      !k() || !u.current || (fn.flushSync(() => h("entering")), v({
        willChange: "height",
        display: "block",
        overflow: "hidden"
      }), window.requestAnimationFrame(() => {
        if (!k() || !u.current) return;
        const E = Ti(u);
        if (!pa(E)) {
          g({}), h("entered"), l();
          return;
        }
        v({
          ...b(E),
          height: E
        });
      }));
    }) : window.requestAnimationFrame(() => {
      if (!k() || !u.current) return;
      fn.flushSync(() => h("exiting"));
      const E = Ti(u);
      if (!pa(E)) {
        g(a), h("exited"), l();
        return;
      }
      v({
        ...b(E),
        willChange: "height",
        height: E
      }), window.requestAnimationFrame(() => {
        !k() || !u.current || v({
          height: 0,
          overflow: "hidden"
        });
      });
    });
  }, [r]);
  const C = (S) => {
    if (!(S.target !== u.current || S.propertyName !== "height"))
      if (r) {
        const k = Ti(u);
        k === d.height ? g({}) : v({ height: k }), h("entered"), l();
      } else d.height === 0 && (g(a), h("exited"), l());
  };
  return {
    state: f,
    getCollapseProps: (S) => ({
      "aria-hidden": !r,
      inert: !r,
      ref: zf(u, S?.ref),
      onTransitionEnd: C,
      style: {
        boxSizing: "border-box",
        ...S?.style,
        ...d
      }
    })
  };
}
function Ob(e) {
  if (!e || typeof e == "string") return 0;
  const t = e / 36;
  return Math.round((4 + 15 * t ** 0.25 + t / 5) * 10);
}
function Mi(e) {
  return e.current ? e.current.scrollWidth : "auto";
}
function $b({ transitionDuration: e, transitionTimingFunction: t = "ease", onTransitionEnd: n, onTransitionStart: o, expanded: r, keepMounted: s }) {
  const a = {
    width: 0,
    overflow: "hidden",
    ...s ? {} : { display: "none" }
  }, i = p.useEffectEvent(() => o?.()), l = p.useEffectEvent(() => n?.()), u = p.useRef(null), [d, m] = p.useState(r ? {} : a), [f, h] = p.useState(r ? "entered" : "exited"), g = (S) => {
    fn.flushSync(() => m(S));
  }, v = (S) => {
    g((k) => ({
      ...k,
      ...S
    }));
  }, b = (S) => {
    const k = e ?? Ob(S);
    return { transition: `width ${k}ms ${t}, opacity ${k}ms ${t}` };
  }, w = p.useRef(0);
  to(() => {
    w.current += 1;
    const S = w.current, k = () => w.current === S;
    e !== 0 && i(), r ? window.requestAnimationFrame(() => {
      !k() || !u.current || (fn.flushSync(() => h("entering")), v({
        willChange: "width",
        display: "block",
        overflow: "hidden"
      }), window.requestAnimationFrame(() => {
        if (!k() || !u.current) return;
        const E = Mi(u);
        if (!pa(E)) {
          g({}), h("entered"), l();
          return;
        }
        v({
          ...b(E),
          width: E
        });
      }));
    }) : window.requestAnimationFrame(() => {
      if (!k() || !u.current) return;
      fn.flushSync(() => h("exiting"));
      const E = Mi(u);
      if (!pa(E)) {
        g(a), h("exited"), l();
        return;
      }
      v({
        ...b(E),
        willChange: "width",
        width: E
      }), window.requestAnimationFrame(() => {
        !k() || !u.current || v({
          width: 0,
          overflow: "hidden"
        });
      });
    });
  }, [r]);
  const C = (S) => {
    if (!(S.target !== u.current || S.propertyName !== "width"))
      if (r) {
        const k = Mi(u);
        k === d.width ? g({}) : v({ width: k }), h("entered"), l();
      } else d.width === 0 && (g(a), h("exited"), l());
  };
  return {
    state: f,
    getCollapseProps: (S) => ({
      "aria-hidden": !r,
      inert: !r,
      ref: zf(u, S?.ref),
      onTransitionEnd: C,
      style: {
        boxSizing: "border-box",
        ...S?.style,
        ...d
      }
    })
  };
}
function up() {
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
function Ia(e) {
  const t = Bn.version;
  return typeof Bn.version != "string" || t.startsWith("18.") ? e?.ref : e?.props?.ref;
}
function _b(e) {
  return typeof e == "string" || typeof e == "number" || typeof e == "boolean" || typeof e == "bigint";
}
function Ys(e, t = document) {
  const n = t.querySelector(e);
  if (n) return n;
  const o = t.querySelectorAll("*");
  for (let r = 0; r < o.length; r += 1) {
    const s = o[r];
    if (s.shadowRoot) {
      const a = Ys(e, s.shadowRoot);
      if (a) return a;
    }
  }
  return null;
}
function wn(e, t = document) {
  const n = [], o = t.querySelectorAll(e);
  n.push(...Array.from(o));
  const r = t.querySelectorAll("*");
  for (let s = 0; s < r.length; s += 1) {
    const a = r[s];
    if (a.shadowRoot) {
      const i = wn(e, a.shadowRoot);
      n.push(...i);
    }
  }
  return n;
}
function an(e) {
  if (!e) return document;
  const t = e.getRootNode();
  return t instanceof ShadowRoot || t instanceof Document ? t : document;
}
function In(e) {
  const t = p.Children.toArray(e);
  return t.length !== 1 || !ol(t[0]) ? null : t[0];
}
function vs(e, t) {
  return typeof e == "boolean" ? e : t.autoContrast;
}
function ad(e) {
  const t = document.createElement("style");
  return t.setAttribute("data-mantine-styles", "inline"), t.innerHTML = "*, *::before, *::after {transition: none !important;}", t.setAttribute("data-mantine-disable-transition", "true"), e && t.setAttribute("nonce", e), document.head.appendChild(t), () => document.querySelectorAll("[data-mantine-disable-transition]").forEach((o) => o.remove());
}
function Fb({ keepTransitions: e } = {}) {
  const t = p.useRef(fa), n = p.useRef(-1), o = p.use(Yy), r = Xy(), s = p.useRef(r?.());
  if (!o) throw new Error("[@mantine/core] MantineProvider was not found in tree");
  const a = (m) => {
    o.setColorScheme(m), t.current = e ? () => {
    } : ad(s.current), window.clearTimeout(n.current), n.current = window.setTimeout(() => {
      t.current?.();
    }, 10);
  }, i = () => {
    o.clearColorScheme(), t.current = e ? () => {
    } : ad(s.current), window.clearTimeout(n.current), n.current = window.setTimeout(() => {
      t.current?.();
    }, 10);
  }, l = pb("light", { getInitialValueInEffect: !1 }), u = o.colorScheme === "auto" ? l : o.colorScheme, d = p.useCallback(() => a(u === "light" ? "dark" : "light"), [a, u]);
  return p.useEffect(() => () => {
    t.current?.(), window.clearTimeout(n.current);
  }, []), {
    colorScheme: o.colorScheme,
    setColorScheme: a,
    clearColorScheme: i,
    toggleColorScheme: d
  };
}
function ma(e, t) {
  return Array.isArray(e) ? [...e].reduce((n, o) => ({
    ...n,
    ...ma(o, t)
  }), {}) : typeof e == "function" ? e(t) : e ?? {};
}
const zb = p.createContext({
  dir: "ltr",
  toggleDirection: () => {
  },
  setDirection: () => {
  }
});
function nn() {
  return p.use(zb);
}
const Bb = {
  transitionDuration: 200,
  transitionTimingFunction: "ease",
  animateOpacity: !0,
  orientation: "vertical",
  keepMounted: !0,
  keepMountedMode: "activity"
}, fp = le((e) => {
  const { children: t, expanded: n, transitionDuration: o, transitionTimingFunction: r, style: s, onTransitionEnd: a, onTransitionStart: i, animateOpacity: l, keepMounted: u, keepMountedMode: d, ref: m, orientation: f, ...h } = X("Collapse", Bb, e), g = ul(), v = bn(), b = dl(), w = v.respectReducedMotion && b ? 0 : o, C = (f === "horizontal" ? $b : Lb)({
    expanded: n,
    transitionDuration: w,
    transitionTimingFunction: r,
    onTransitionEnd: a,
    onTransitionStart: i,
    keepMounted: !1
  });
  if (w === 0)
    return u === !0 && (d === "display-none" || g !== "test") ? d === "display-none" ? /* @__PURE__ */ c.jsx(oe, {
      ...h,
      style: {
        ...ma(s, v),
        ...n ? {} : { display: "none" }
      },
      ref: m,
      children: t
    }) : /* @__PURE__ */ c.jsx(p.Activity, {
      mode: n ? "visible" : "hidden",
      children: /* @__PURE__ */ c.jsx(oe, {
        ...h,
        style: s,
        ref: m,
        children: t
      })
    }) : n ? /* @__PURE__ */ c.jsx(oe, {
      ...h,
      style: s,
      ref: m,
      children: t
    }) : null;
  const S = C.state === "exited";
  let k;
  return u === !1 ? k = S ? null : t : u === !0 ? k = d === "display-none" ? t : /* @__PURE__ */ c.jsx(p.Activity, {
    mode: S ? "hidden" : "visible",
    children: t
  }) : k = t, /* @__PURE__ */ c.jsx(oe, {
    ...h,
    ...C.getCollapseProps({
      style: {
        opacity: n || !l ? 1 : 0,
        transition: l ? `opacity ${w}ms ${r}` : "none",
        ...ma(s, v),
        ...u && d === "display-none" && S ? { display: "none" } : {}
      },
      ref: m
    }),
    children: k
  });
});
fp.displayName = "@mantine/core/Collapse";
const [Vb, qt] = tn("ScrollArea.Root component was not found in tree");
function no(e, t) {
  const n = p.useEffectEvent(t);
  fr(() => {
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
function Hb(e) {
  const { style: t, ...n } = e, o = qt(), [r, s] = p.useState(0), [a, i] = p.useState(0), l = !!(r && a);
  return no(o.scrollbarX, () => {
    const u = o.scrollbarX?.offsetHeight || 0;
    o.onCornerHeightChange(u), i(u);
  }), no(o.scrollbarY, () => {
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
function qb(e) {
  const t = qt(), n = !!(t.scrollbarX && t.scrollbarY);
  return t.type !== "scroll" && n ? /* @__PURE__ */ c.jsx(Hb, { ...e }) : null;
}
const Wb = {
  scrollHideDelay: 1e3,
  type: "hover"
};
function pp(e) {
  const { type: t, scrollHideDelay: n, scrollbars: o, getStyles: r, ref: s, ...a } = X("ScrollAreaRoot", Wb, e), [i, l] = p.useState(null), [u, d] = p.useState(null), [m, f] = p.useState(null), [h, g] = p.useState(null), [v, b] = p.useState(null), [w, C] = p.useState(0), [S, k] = p.useState(0), [E, T] = p.useState(!1), [D, x] = p.useState(!1), M = Le(s, l);
  return /* @__PURE__ */ c.jsx(Vb, {
    value: {
      type: t,
      scrollHideDelay: n,
      scrollArea: i,
      viewport: u,
      onViewportChange: d,
      content: m,
      onContentChange: f,
      scrollbarX: h,
      onScrollbarXChange: g,
      scrollbarXEnabled: E,
      onScrollbarXEnabledChange: T,
      scrollbarY: v,
      onScrollbarYChange: b,
      scrollbarYEnabled: D,
      onScrollbarYEnabledChange: x,
      onCornerWidthChange: C,
      onCornerHeightChange: k,
      getStyles: r
    },
    children: /* @__PURE__ */ c.jsx(oe, {
      ...a,
      ref: M,
      __vars: {
        "--sa-corner-width": o !== "xy" ? "0px" : `${w}px`,
        "--sa-corner-height": o !== "xy" ? "0px" : `${S}px`
      }
    })
  });
}
pp.displayName = "@mantine/core/ScrollAreaRoot";
function mp(e, t) {
  const n = e / t;
  return Number.isNaN(n) ? 0 : n;
}
function Da(e) {
  const t = mp(e.viewport, e.content), n = e.scrollbar.paddingStart + e.scrollbar.paddingEnd, o = (e.scrollbar.size - n) * t;
  return Math.max(o, 18);
}
function hp(e, t) {
  return (n) => {
    if (e[0] === e[1] || t[0] === t[1]) return t[0];
    const o = (t[1] - t[0]) / (e[1] - e[0]);
    return t[0] + o * (n - e[0]);
  };
}
function Ub(e, [t, n]) {
  return Math.min(n, Math.max(t, e));
}
function id(e, t, n = "ltr") {
  const o = Da(t), r = t.scrollbar.paddingStart + t.scrollbar.paddingEnd, s = t.scrollbar.size - r, a = t.content - t.viewport, i = s - o, l = Ub(e, n === "ltr" ? [0, a] : [a * -1, 0]);
  return hp([0, a], [0, i])(l);
}
function Kb(e, t, n, o = "ltr") {
  const r = Da(n), s = r / 2, a = t || s, i = r - a, l = n.scrollbar.paddingStart + a, u = n.scrollbar.size - n.scrollbar.paddingEnd - i, d = n.content - n.viewport, m = o === "ltr" ? [0, d] : [d * -1, 0];
  return hp([l, u], m)(e);
}
function gp(e, t) {
  return e > 0 && e < t;
}
function Wn(e) {
  return e ? parseInt(e, 10) : 0;
}
function jo(e, t, { checkForDefaultPrevented: n = !0 } = {}) {
  return (o) => {
    e?.(o), (n === !1 || !o.defaultPrevented) && t?.(o);
  };
}
const [Gb, vp] = tn("ScrollAreaScrollbar was not found in tree");
function yp(e) {
  const { sizes: t, hasThumb: n, onThumbChange: o, onThumbPointerUp: r, onThumbPointerDown: s, onThumbPositionChange: a, onDragScroll: i, onWheelScroll: l, onResize: u, ref: d, ...m } = e, f = qt(), [h, g] = p.useState(null), v = Le(d, g), b = p.useRef(null), w = p.useRef(""), { viewport: C } = f, S = t.content - t.viewport, k = p.useEffectEvent(l), E = er(a), T = Aa(u, 10), D = (x) => {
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
      h?.contains(O) && k(M, S);
    };
    return document.addEventListener("wheel", x, { passive: !1 }), () => document.removeEventListener("wheel", x, { passive: !1 });
  }, [
    C,
    h,
    S
  ]), p.useEffect(E, [t, E]), no(h, T), no(f.content, T), /* @__PURE__ */ c.jsx(Gb, {
    value: {
      scrollbar: h,
      hasThumb: n,
      onThumbChange: er(o),
      onThumbPointerUp: er(r),
      onThumbPositionChange: E,
      onThumbPointerDown: er(s)
    },
    children: /* @__PURE__ */ c.jsx("div", {
      ...m,
      ref: v,
      "data-mantine-scrollbar": !0,
      style: {
        position: "absolute",
        ...m.style
      },
      onPointerDown: jo(e.onPointerDown, (x) => {
        x.preventDefault(), x.button === 0 && (x.target.setPointerCapture(x.pointerId), b.current = h.getBoundingClientRect(), w.current = document.body.style.webkitUserSelect, document.body.style.webkitUserSelect = "none", D(x));
      }),
      onPointerMove: jo(e.onPointerMove, D),
      onPointerUp: jo(e.onPointerUp, (x) => {
        const M = x.target;
        M.hasPointerCapture(x.pointerId) && (x.preventDefault(), M.releasePointerCapture(x.pointerId));
      }),
      onLostPointerCapture: () => {
        document.body.style.webkitUserSelect = w.current, b.current = null;
      }
    })
  });
}
const bp = (e) => {
  const { sizes: t, onSizesChange: n, style: o, ref: r, ...s } = e, a = qt(), [i, l] = p.useState(), u = p.useRef(null), d = Le(r, u, a.onScrollbarXChange);
  return p.useEffect(() => {
    u.current && l(getComputedStyle(u.current));
  }, [u]), /* @__PURE__ */ c.jsx(yp, {
    "data-orientation": "horizontal",
    ...s,
    ref: d,
    sizes: t,
    style: {
      ...o,
      "--sa-thumb-width": `${Da(t)}px`
    },
    onThumbPointerDown: (m) => e.onThumbPointerDown(m.x),
    onDragScroll: (m) => e.onDragScroll(m.x),
    onWheelScroll: (m, f) => {
      if (a.viewport) {
        const h = a.viewport.scrollLeft + m.deltaX;
        e.onWheelScroll(h), gp(h, f) && m.preventDefault();
      }
    },
    onResize: () => {
      u.current && a.viewport && i && n({
        content: a.viewport.scrollWidth,
        viewport: a.viewport.offsetWidth,
        scrollbar: {
          size: u.current.clientWidth,
          paddingStart: Wn(i.paddingLeft),
          paddingEnd: Wn(i.paddingRight)
        }
      });
    }
  });
};
bp.displayName = "@mantine/core/ScrollAreaScrollbarX";
function wp(e) {
  const { sizes: t, onSizesChange: n, style: o, ref: r, ...s } = e, a = qt(), [i, l] = p.useState(), u = p.useRef(null), d = Le(r, u, a.onScrollbarYChange);
  return p.useEffect(() => {
    u.current && l(window.getComputedStyle(u.current));
  }, []), /* @__PURE__ */ c.jsx(yp, {
    ...s,
    "data-orientation": "vertical",
    ref: d,
    sizes: t,
    style: {
      "--sa-thumb-height": `${Da(t)}px`,
      ...o
    },
    onThumbPointerDown: (m) => e.onThumbPointerDown(m.y),
    onDragScroll: (m) => e.onDragScroll(m.y),
    onWheelScroll: (m, f) => {
      if (a.viewport) {
        const h = a.viewport.scrollTop + m.deltaY;
        e.onWheelScroll(h), gp(h, f) && m.preventDefault();
      }
    },
    onResize: () => {
      u.current && a.viewport && i && n({
        content: a.viewport.scrollHeight,
        viewport: a.viewport.offsetHeight,
        scrollbar: {
          size: u.current.clientHeight,
          paddingStart: Wn(i.paddingTop),
          paddingEnd: Wn(i.paddingBottom)
        }
      });
    }
  });
}
wp.displayName = "@mantine/core/ScrollAreaScrollbarY";
function La(e) {
  const { orientation: t = "vertical", ...n } = e, { dir: o } = nn(), r = qt(), s = p.useRef(null), a = p.useRef(0), [i, l] = p.useState({
    content: 0,
    viewport: 0,
    scrollbar: {
      size: 0,
      paddingStart: 0,
      paddingEnd: 0
    }
  }), u = mp(i.viewport, i.content), d = {
    ...n,
    sizes: i,
    onSizesChange: l,
    hasThumb: u > 0 && u < 1,
    onThumbChange: (f) => {
      s.current = f;
    },
    onThumbPointerUp: () => {
      a.current = 0;
    },
    onThumbPointerDown: (f) => {
      a.current = f;
    }
  }, m = (f, h) => Kb(f, a.current, i, h);
  return t === "horizontal" ? /* @__PURE__ */ c.jsx(bp, {
    ...d,
    onThumbPositionChange: () => {
      if (r.viewport && s.current) {
        const f = r.viewport.scrollLeft, h = id(f, i, o);
        s.current.style.transform = `translate3d(${h}px, 0, 0)`;
      }
    },
    onWheelScroll: (f) => {
      r.viewport && (r.viewport.scrollLeft = f);
    },
    onDragScroll: (f) => {
      r.viewport && (r.viewport.scrollLeft = m(f, o));
    }
  }) : t === "vertical" ? /* @__PURE__ */ c.jsx(wp, {
    ...d,
    onThumbPositionChange: () => {
      if (r.viewport && s.current) {
        const f = r.viewport.scrollTop, h = id(f, i);
        i.scrollbar.size === 0 ? s.current.style.setProperty("--thumb-opacity", "0") : s.current.style.setProperty("--thumb-opacity", "1"), s.current.style.transform = `translate3d(0, ${h}px, 0)`;
      }
    },
    onWheelScroll: (f) => {
      r.viewport && (r.viewport.scrollTop = f);
    },
    onDragScroll: (f) => {
      r.viewport && (r.viewport.scrollTop = m(f));
    }
  }) : null;
}
La.displayName = "@mantine/core/ScrollAreaScrollbarVisible";
function hl(e) {
  const t = qt(), { forceMount: n, ...o } = e, [r, s] = p.useState(!1), a = e.orientation === "horizontal", i = Aa(() => {
    if (t.viewport) {
      const l = t.viewport.offsetWidth < t.viewport.scrollWidth, u = t.viewport.offsetHeight < t.viewport.scrollHeight;
      s(a ? l : u);
    }
  }, 10);
  return no(t.viewport, i), no(t.content, i), n || r ? /* @__PURE__ */ c.jsx(La, {
    "data-state": r ? "visible" : "hidden",
    ...o
  }) : null;
}
hl.displayName = "@mantine/core/ScrollAreaScrollbarAuto";
function xp(e) {
  const { forceMount: t, ...n } = e, o = qt(), [r, s] = p.useState(!1);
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
  }, [o.scrollArea, o.scrollHideDelay]), t || r ? /* @__PURE__ */ c.jsx(hl, {
    "data-state": r ? "visible" : "hidden",
    ...n
  }) : null;
}
xp.displayName = "@mantine/core/ScrollAreaScrollbarHover";
function Yb(e) {
  const { forceMount: t, ...n } = e, o = qt(), r = e.orientation === "horizontal", [s, a] = p.useState("hidden"), i = Aa(() => a("idle"), 100);
  return p.useEffect(() => {
    if (s === "idle") {
      const l = window.setTimeout(() => a("hidden"), o.scrollHideDelay);
      return () => window.clearTimeout(l);
    }
  }, [s, o.scrollHideDelay]), p.useEffect(() => {
    const { viewport: l } = o, u = r ? "scrollLeft" : "scrollTop";
    if (l) {
      let d = l[u];
      const m = () => {
        const f = l[u];
        d !== f && (a("scrolling"), i()), d = f;
      };
      return l.addEventListener("scroll", m), () => l.removeEventListener("scroll", m);
    }
  }, [
    o.viewport,
    r,
    i
  ]), t || s !== "hidden" ? /* @__PURE__ */ c.jsx(La, {
    "data-state": s === "hidden" ? "hidden" : "visible",
    ...n,
    onPointerEnter: jo(e.onPointerEnter, () => a("interacting")),
    onPointerLeave: jo(e.onPointerLeave, () => a("idle"))
  }) : null;
}
function vc(e) {
  const { forceMount: t, ...n } = e, o = qt(), { onScrollbarXEnabledChange: r, onScrollbarYEnabledChange: s } = o, a = e.orientation === "horizontal";
  return p.useEffect(() => (a ? r(!0) : s(!0), () => {
    a ? r(!1) : s(!1);
  }), [
    a,
    r,
    s
  ]), o.type === "hover" ? /* @__PURE__ */ c.jsx(xp, {
    ...n,
    forceMount: t
  }) : o.type === "scroll" ? /* @__PURE__ */ c.jsx(Yb, {
    ...n,
    forceMount: t
  }) : o.type === "auto" ? /* @__PURE__ */ c.jsx(hl, {
    ...n,
    forceMount: t
  }) : o.type === "always" ? /* @__PURE__ */ c.jsx(La, { ...n }) : null;
}
vc.displayName = "@mantine/core/ScrollAreaScrollbar";
function Xb(e, t = () => {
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
function Sp(e) {
  const { style: t, ref: n, ...o } = e, r = qt(), s = vp(), { onThumbPositionChange: a } = s, i = Le(n, s.onThumbChange), l = p.useRef(void 0), u = Aa(() => {
    l.current && (l.current(), l.current = void 0);
  }, 100);
  return p.useEffect(() => {
    const { viewport: d } = r;
    if (d) {
      const m = () => {
        if (u(), !l.current) {
          const f = Xb(d, a);
          l.current = f, a();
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
    onPointerDownCapture: jo(e.onPointerDownCapture, (d) => {
      const m = d.target.getBoundingClientRect(), f = d.clientX - m.left, h = d.clientY - m.top;
      s.onThumbPointerDown({
        x: f,
        y: h
      });
    }),
    onPointerUp: jo(e.onPointerUp, s.onThumbPointerUp)
  });
}
Sp.displayName = "@mantine/core/ScrollAreaThumb";
function yc(e) {
  const { forceMount: t, ...n } = e, o = vp();
  return t || o.hasThumb ? /* @__PURE__ */ c.jsx(Sp, { ...n }) : null;
}
yc.displayName = "@mantine/core/ScrollAreaThumb";
function Cp({ children: e, style: t, ref: n, onWheel: o, ...r }) {
  const s = qt(), a = Le(n, s.onViewportChange), i = (l) => {
    if (o?.(l), s.scrollbarXEnabled && s.viewport && l.shiftKey) {
      const { scrollTop: u, scrollHeight: d, clientHeight: m, scrollWidth: f, clientWidth: h } = s.viewport, g = u < 1, v = u >= d - m - 1;
      f > h && (g || v) && l.stopPropagation();
    }
  };
  return /* @__PURE__ */ c.jsx(oe, {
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
Cp.displayName = "@mantine/core/ScrollAreaViewport";
var gl = {
  root: "m_d57069b5",
  content: "m_b1336c6",
  viewport: "m_c0783ff9",
  viewportInner: "m_f8f631dd",
  scrollbar: "m_c44ba933",
  thumb: "m_d8b5e363",
  corner: "m_21657268"
};
function Oa() {
  return typeof window < "u";
}
function Nr(e) {
  return jp(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function vt(e) {
  var t;
  return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function Dn(e) {
  var t;
  return (t = (jp(e) ? e.ownerDocument : e.document) || window.document) == null ? void 0 : t.documentElement;
}
function jp(e) {
  return Oa() ? e instanceof Node || e instanceof vt(e).Node : !1;
}
function Be(e) {
  return Oa() ? e instanceof Element || e instanceof vt(e).Element : !1;
}
function on(e) {
  return Oa() ? e instanceof HTMLElement || e instanceof vt(e).HTMLElement : !1;
}
function ha(e) {
  return !Oa() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof vt(e).ShadowRoot;
}
function $a(e) {
  const {
    overflow: t,
    overflowX: n,
    overflowY: o,
    display: r
  } = Qt(e);
  return /auto|scroll|overlay|hidden|clip/.test(t + o + n) && r !== "inline" && r !== "contents";
}
function Jb(e) {
  return /^(table|td|th)$/.test(Nr(e));
}
function _a(e) {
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
const Zb = /transform|translate|scale|rotate|perspective|filter/, Qb = /paint|layout|strict|content/, vo = (e) => !!e && e !== "none";
let Ai;
function vl(e) {
  const t = Be(e) ? Qt(e) : e;
  return vo(t.transform) || vo(t.translate) || vo(t.scale) || vo(t.rotate) || vo(t.perspective) || !Fa() && (vo(t.backdropFilter) || vo(t.filter)) || Zb.test(t.willChange || "") || Qb.test(t.contain || "");
}
function ew(e) {
  let t = oo(e);
  for (; on(t) && !Jn(t); ) {
    if (vl(t))
      return t;
    if (_a(t))
      return null;
    t = oo(t);
  }
  return null;
}
function Fa() {
  return Ai == null && (Ai = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), Ai;
}
function Jn(e) {
  return /^(html|body|#document)$/.test(Nr(e));
}
function Qt(e) {
  return vt(e).getComputedStyle(e);
}
function za(e) {
  return Be(e) ? {
    scrollLeft: e.scrollLeft,
    scrollTop: e.scrollTop
  } : {
    scrollLeft: e.scrollX,
    scrollTop: e.scrollY
  };
}
function oo(e) {
  if (Nr(e) === "html")
    return e;
  const t = (
    // Step into the shadow DOM of the parent of a slotted node.
    e.assignedSlot || // DOM Element detected.
    e.parentNode || // ShadowRoot detected.
    ha(e) && e.host || // Fallback.
    Dn(e)
  );
  return ha(t) ? t.host : t;
}
function kp(e) {
  const t = oo(e);
  return Jn(t) ? (e.ownerDocument || e).body : on(t) && $a(t) ? t : kp(t);
}
function jn(e, t, n) {
  var o;
  t === void 0 && (t = []), n === void 0 && (n = !0);
  const r = kp(e), s = r === ((o = e.ownerDocument) == null ? void 0 : o.body), a = vt(r);
  if (s) {
    const i = bc(a);
    return t.concat(a, a.visualViewport || [], $a(r) ? r : [], i && n ? jn(i) : []);
  } else
    return t.concat(r, jn(r, [], n));
}
function bc(e) {
  return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
const tw = ["top", "right", "bottom", "left"], en = Math.min, Ft = Math.max, ga = Math.round, zs = Math.floor, kn = (e) => ({
  x: e,
  y: e
}), nw = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function Ep(e, t, n) {
  return Ft(e, en(t, n));
}
function hn(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function gn(e) {
  return e.split("-")[0];
}
function Pr(e) {
  return e.split("-")[1];
}
function yl(e) {
  return e === "x" ? "y" : "x";
}
function bl(e) {
  return e === "y" ? "height" : "width";
}
function Yt(e) {
  const t = e[0];
  return t === "t" || t === "b" ? "y" : "x";
}
function wl(e) {
  return yl(Yt(e));
}
function ow(e, t, n) {
  n === void 0 && (n = !1);
  const o = Pr(e), r = wl(e), s = bl(r);
  let a = r === "x" ? o === (n ? "end" : "start") ? "right" : "left" : o === "start" ? "bottom" : "top";
  return t.reference[s] > t.floating[s] && (a = va(a)), [a, va(a)];
}
function rw(e) {
  const t = va(e);
  return [wc(e), t, wc(t)];
}
function wc(e) {
  return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
const cd = ["left", "right"], ld = ["right", "left"], sw = ["top", "bottom"], aw = ["bottom", "top"];
function iw(e, t, n) {
  switch (e) {
    case "top":
    case "bottom":
      return n ? t ? ld : cd : t ? cd : ld;
    case "left":
    case "right":
      return t ? sw : aw;
    default:
      return [];
  }
}
function cw(e, t, n, o) {
  const r = Pr(e);
  let s = iw(gn(e), n === "start", o);
  return r && (s = s.map((a) => a + "-" + r), t && (s = s.concat(s.map(wc)))), s;
}
function va(e) {
  const t = gn(e);
  return nw[t] + e.slice(t.length);
}
function lw(e) {
  var t, n, o, r;
  return {
    top: (t = e.top) != null ? t : 0,
    right: (n = e.right) != null ? n : 0,
    bottom: (o = e.bottom) != null ? o : 0,
    left: (r = e.left) != null ? r : 0
  };
}
function xl(e) {
  return typeof e != "number" ? lw(e) : {
    top: e,
    right: e,
    bottom: e,
    left: e
  };
}
function Zn(e) {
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
function uw() {
  const e = navigator.userAgentData;
  return e != null && e.platform ? e.platform : navigator.platform;
}
function dw() {
  const e = navigator.userAgentData;
  return e && Array.isArray(e.brands) ? e.brands.map((t) => {
    let {
      brand: n,
      version: o
    } = t;
    return n + "/" + o;
  }).join(" ") : navigator.userAgent;
}
function fw() {
  return /apple/i.test(navigator.vendor);
}
function pw() {
  return uw().toLowerCase().startsWith("mac") && !navigator.maxTouchPoints;
}
function mw() {
  return dw().includes("jsdom/");
}
const ud = "data-floating-ui-focusable", hw = "input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])";
function dd(e) {
  let t = e.activeElement;
  for (; ((n = t) == null || (n = n.shadowRoot) == null ? void 0 : n.activeElement) != null; ) {
    var n;
    t = t.shadowRoot.activeElement;
  }
  return t;
}
function Jr(e, t) {
  if (!e || !t)
    return !1;
  const n = t.getRootNode == null ? void 0 : t.getRootNode();
  if (e.contains(t))
    return !0;
  if (n && ha(n)) {
    let o = t;
    for (; o; ) {
      if (e === o)
        return !0;
      o = o.parentNode || o.host;
    }
  }
  return !1;
}
function Zo(e) {
  return "composedPath" in e ? e.composedPath()[0] : e.target;
}
function Ii(e, t) {
  if (t == null)
    return !1;
  if ("composedPath" in e)
    return e.composedPath().includes(t);
  const n = e;
  return n.target != null && t.contains(n.target);
}
function gw(e) {
  return e.matches("html,body");
}
function wo(e) {
  return e?.ownerDocument || document;
}
function vw(e) {
  return on(e) && e.matches(hw);
}
function yw(e) {
  if (!e || mw()) return !0;
  try {
    return e.matches(":focus-visible");
  } catch {
    return !0;
  }
}
function bw(e) {
  return e ? e.hasAttribute(ud) ? e : e.querySelector("[" + ud + "]") || e : null;
}
function Xs(e, t, n) {
  return n === void 0 && (n = !0), e.filter((r) => {
    var s;
    return r.parentId === t && (!n || ((s = r.context) == null ? void 0 : s.open));
  }).flatMap((r) => [r, ...Xs(e, r.id, n)]);
}
function ww(e) {
  return "nativeEvent" in e;
}
function xc(e, t) {
  const n = ["mouse", "pen"];
  return n.push("", void 0), n.includes(e);
}
var xw = typeof document < "u", Sw = function() {
}, pn = xw ? p.useLayoutEffect : Sw;
const Cw = {
  ...Qf
};
function Bs(e) {
  const t = p.useRef(e);
  return pn(() => {
    t.current = e;
  }), t;
}
const jw = Cw.useInsertionEffect, kw = jw || ((e) => e());
function cn(e) {
  const t = p.useRef(() => {
  });
  return kw(() => {
    t.current = e;
  }), p.useCallback(function() {
    for (var n = arguments.length, o = new Array(n), r = 0; r < n; r++)
      o[r] = arguments[r];
    return t.current == null ? void 0 : t.current(...o);
  }, []);
}
function fd(e, t, n) {
  let {
    reference: o,
    floating: r
  } = e;
  const s = Yt(t), a = wl(t), i = bl(a), l = gn(t), u = s === "y", d = o.x + o.width / 2 - r.width / 2, m = o.y + o.height / 2 - r.height / 2, f = o[i] / 2 - r[i] / 2;
  let h;
  switch (l) {
    case "top":
      h = {
        x: d,
        y: o.y - r.height
      };
      break;
    case "bottom":
      h = {
        x: d,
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
  const g = Pr(t);
  return g && (h[a] += f * (g === "end" ? 1 : -1) * (n && u ? -1 : 1)), h;
}
async function Ew(e, t) {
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
    altBoundary: f = !1,
    padding: h = 0
  } = hn(t, e), g = xl(h), b = i[f ? m === "floating" ? "reference" : "floating" : m], w = Zn(await s.getClippingRect({
    element: (n = await (s.isElement == null ? void 0 : s.isElement(b))) == null || n ? b : b.contextElement || await (s.getDocumentElement == null ? void 0 : s.getDocumentElement(i.floating)),
    boundary: u,
    rootBoundary: d,
    strategy: l
  })), C = m === "floating" ? {
    x: o,
    y: r,
    width: a.floating.width,
    height: a.floating.height
  } : a.reference, S = await (s.getOffsetParent == null ? void 0 : s.getOffsetParent(i.floating)), k = await (s.isElement == null ? void 0 : s.isElement(S)) && await (s.getScale == null ? void 0 : s.getScale(S)) || {
    x: 1,
    y: 1
  }, E = Zn(s.convertOffsetParentRelativeRectToViewportRelativeRect ? await s.convertOffsetParentRelativeRectToViewportRelativeRect({
    elements: i,
    rect: C,
    offsetParent: S,
    strategy: l
  }) : C);
  return {
    top: (w.top - E.top + g.top) / k.y,
    bottom: (E.bottom - w.bottom + g.bottom) / k.y,
    left: (w.left - E.left + g.left) / k.x,
    right: (E.right - w.right + g.right) / k.x
  };
}
const Rw = 50, Nw = async (e, t, n) => {
  const {
    placement: o = "bottom",
    strategy: r = "absolute",
    middleware: s = [],
    platform: a
  } = n, i = a.detectOverflow ? a : {
    ...a,
    detectOverflow: Ew
  }, l = await (a.isRTL == null ? void 0 : a.isRTL(t));
  let u = await a.getElementRects({
    reference: e,
    floating: t,
    strategy: r
  }), {
    x: d,
    y: m
  } = fd(u, o, l), f = o, h = 0;
  const g = {};
  for (let v = 0; v < s.length; v++) {
    const b = s[v];
    if (!b)
      continue;
    const {
      name: w,
      fn: C
    } = b, {
      x: S,
      y: k,
      data: E,
      reset: T
    } = await C({
      x: d,
      y: m,
      initialPlacement: o,
      placement: f,
      strategy: r,
      middlewareData: g,
      rects: u,
      platform: i,
      elements: {
        reference: e,
        floating: t
      }
    });
    d = S ?? d, m = k ?? m, g[w] = {
      ...g[w],
      ...E
    }, T && h < Rw && (h++, typeof T == "object" && (T.placement && (f = T.placement), T.rects && (u = T.rects === !0 ? await a.getElementRects({
      reference: e,
      floating: t,
      strategy: r
    }) : T.rects), {
      x: d,
      y: m
    } = fd(u, f, l)), v = -1);
  }
  return {
    x: d,
    y: m,
    placement: f,
    strategy: r,
    middlewareData: g
  };
}, Pw = (e) => ({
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
    } = hn(e, t) || {};
    if (u == null)
      return {};
    const m = xl(d), f = {
      x: n,
      y: o
    }, h = wl(r), g = bl(h), v = await a.getDimensions(u), b = h === "y", w = b ? "top" : "left", C = b ? "bottom" : "right", S = b ? "clientHeight" : "clientWidth", k = s.reference[g] + s.reference[h] - f[h] - s.floating[g], E = f[h] - s.reference[h], T = await (a.getOffsetParent == null ? void 0 : a.getOffsetParent(u));
    let D = T ? T[S] : 0;
    (!D || !await (a.isElement == null ? void 0 : a.isElement(T))) && (D = i.floating[S] || s.floating[g]);
    const x = k / 2 - E / 2, M = D / 2 - v[g] / 2 - 1, O = en(m[w], M), _ = en(m[C], M), B = D - v[g] - _, F = D / 2 - v[g] / 2 + x, L = Ep(O, F, B), V = !l.arrow && Pr(r) != null && F !== L && s.reference[g] / 2 - (F < O ? O : _) - v[g] / 2 < 0, A = V ? F < O ? F - O : F - B : 0;
    return {
      [h]: f[h] + A,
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
}), Tw = function(e) {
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
        fallbackPlacements: f,
        fallbackStrategy: h = "bestFit",
        fallbackAxisSideDirection: g = "none",
        flipAlignment: v = !0,
        ...b
      } = hn(e, t);
      if ((n = s.arrow) != null && n.alignmentOffset)
        return {};
      const w = gn(r), C = Yt(i), S = gn(i) === i, k = await (l.isRTL == null ? void 0 : l.isRTL(u.floating)), E = f || (S || !v ? [va(i)] : rw(i)), T = g !== "none";
      !f && T && E.push(...cw(i, v, g, k));
      const D = [i, ...E], x = await l.detectOverflow(t, b), M = [];
      let O = ((o = s.flip) == null ? void 0 : o.overflows) || [];
      if (d && M.push(x[w]), m) {
        const L = ow(r, a, k);
        M.push(x[L[0]], x[L[1]]);
      }
      if (O = [...O, {
        placement: r,
        overflows: M
      }], !M.every((L) => L <= 0)) {
        var _, B;
        const L = (((_ = s.flip) == null ? void 0 : _.index) || 0) + 1, V = D[L];
        if (V && (!(m === "alignment" ? C !== Yt(V) : !1) || // We leave the current main axis only if every placement on that axis
        // overflows the main axis.
        O.every((P) => Yt(P.placement) === C ? P.overflows[0] > 0 : !0)))
          return {
            data: {
              index: L,
              overflows: O
            },
            reset: {
              placement: V
            }
          };
        let A = (B = O.filter((N) => N.overflows[0] <= 0).sort((N, P) => N.overflows[1] - P.overflows[1])[0]) == null ? void 0 : B.placement;
        if (!A)
          switch (h) {
            case "bestFit": {
              var F;
              const N = (F = O.filter((P) => {
                if (T) {
                  const $ = Yt(P.placement);
                  return $ === C || // Create a bias to the `y` side axis due to horizontal
                  // reading directions favoring greater width.
                  $ === "y";
                }
                return !0;
              }).map((P) => [P.placement, P.overflows.filter(($) => $ > 0).reduce(($, I) => $ + I, 0)]).sort((P, $) => P[1] - $[1])[0]) == null ? void 0 : F[0];
              N && (A = N);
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
function pd(e, t) {
  return {
    top: e.top - t.height,
    right: e.right - t.width,
    bottom: e.bottom - t.height,
    left: e.left - t.width
  };
}
function md(e) {
  return tw.some((t) => e[t] >= 0);
}
const Mw = function(e) {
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
      } = hn(e, t);
      switch (r) {
        case "referenceHidden": {
          const a = await o.detectOverflow(t, {
            ...s,
            elementContext: "reference"
          }), i = pd(a, n.reference);
          return {
            data: {
              referenceHiddenOffsets: i,
              referenceHidden: md(i)
            }
          };
        }
        case "escaped": {
          const a = await o.detectOverflow(t, {
            ...s,
            altBoundary: !0
          }), i = pd(a, n.floating);
          return {
            data: {
              escapedOffsets: i,
              escaped: md(i)
            }
          };
        }
        default:
          return {};
      }
    }
  };
};
function Rp(e) {
  const t = en(...e.map((s) => s.left)), n = en(...e.map((s) => s.top)), o = Ft(...e.map((s) => s.right)), r = Ft(...e.map((s) => s.bottom));
  return {
    x: t,
    y: n,
    width: o - t,
    height: r - n
  };
}
function Aw(e) {
  const t = e.slice().sort((r, s) => r.y - s.y), n = [];
  let o = null;
  for (let r = 0; r < t.length; r++) {
    const s = t[r];
    !o || s.y - o.y > o.height / 2 ? n.push([s]) : n[n.length - 1].push(s), o = s;
  }
  return n.map((r) => Zn(Rp(r)));
}
const Iw = function(e) {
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
      } = hn(e, t), d = Array.from(await (s.getClientRects == null ? void 0 : s.getClientRects(o.reference)) || []);
      if (!d.length)
        return {};
      const m = Aw(d), f = Zn(Rp(d)), h = xl(i);
      function g() {
        if (m.length === 2 && (m[0].left > m[1].right || m[1].left > m[0].right) && l != null && u != null)
          return m.find((b) => l > b.left - h.left && l < b.right + h.right && u > b.top - h.top && u < b.bottom + h.bottom) || f;
        if (m.length >= 2) {
          if (Yt(n) === "y") {
            const T = m[0], D = m[m.length - 1], x = gn(n) === "top", M = T.top, O = D.bottom, _ = x ? T.left : D.left, B = x ? T.right : D.right;
            return Zn({
              x: _,
              y: M,
              width: B - _,
              height: O - M
            });
          }
          const b = gn(n) === "left", w = Ft(...m.map((T) => T.right)), C = en(...m.map((T) => T.left)), S = m.filter((T) => b ? T.left === C : T.right === w), k = S[0].top, E = S[S.length - 1].bottom;
          return Zn({
            x: C,
            y: k,
            width: w - C,
            height: E - k
          });
        }
        return f;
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
}, Np = /* @__PURE__ */ new Set(["left", "top"]);
async function Dw(e, t) {
  const {
    placement: n,
    platform: o,
    elements: r
  } = e, s = await (o.isRTL == null ? void 0 : o.isRTL(r.floating)), a = gn(n), i = Pr(n), l = Yt(n) === "y", u = Np.has(a) ? -1 : 1, d = s && l ? -1 : 1, m = hn(t, e);
  let {
    mainAxis: f,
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
  return i && typeof g == "number" && (h = i === "end" ? g * -1 : g), l ? {
    x: h * d,
    y: f * u
  } : {
    x: f * u,
    y: h * d
  };
}
const Lw = function(e) {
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
      } = t, l = await Dw(t, e);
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
}, Ow = function(e) {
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
          fn: (C) => {
            let {
              x: S,
              y: k
            } = C;
            return {
              x: S,
              y: k
            };
          }
        },
        ...u
      } = hn(e, t), d = {
        x: n,
        y: o
      }, m = await s.detectOverflow(t, u), f = Yt(r), h = yl(f);
      let g = d[h], v = d[f];
      const b = (C, S) => Ep(S + m[C === "y" ? "top" : "left"], S, S - m[C === "y" ? "bottom" : "right"]);
      a && (g = b(h, g)), i && (v = b(f, v));
      const w = l.fn({
        ...t,
        [h]: g,
        [f]: v
      });
      return {
        ...w,
        data: {
          x: w.x - n,
          y: w.y - o,
          enabled: {
            [h]: a,
            [f]: i
          }
        }
      };
    }
  };
}, $w = function(e) {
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
      } = hn(e, t), f = {
        x: r,
        y: s
      }, h = Yt(a), g = yl(h);
      let v = f[g], b = f[h];
      const w = hn(u, t), C = typeof w == "number" ? {
        mainAxis: w,
        crossAxis: 0
      } : {
        mainAxis: (n = w.mainAxis) != null ? n : 0,
        crossAxis: (o = w.crossAxis) != null ? o : 0
      };
      if (d) {
        const E = g === "y" ? "height" : "width", T = i.reference[g] - i.floating[E] + C.mainAxis, D = i.reference[g] + i.reference[E] - C.mainAxis;
        v < T ? v = T : v > D && (v = D);
      }
      if (m) {
        var S, k;
        const E = g === "y" ? "width" : "height", T = Np.has(gn(a)), D = i.reference[h] - i.floating[E] + (T && ((S = l.offset) == null ? void 0 : S[h]) || 0) + (T ? 0 : C.crossAxis), x = i.reference[h] + i.reference[E] + (T ? 0 : ((k = l.offset) == null ? void 0 : k[h]) || 0) - (T ? C.crossAxis : 0);
        b < D ? b = D : b > x && (b = x);
      }
      return {
        [g]: v,
        [h]: b
      };
    }
  };
}, _w = function(e) {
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
      } = hn(e, t), l = await r.detectOverflow(t, i), u = gn(n), d = Pr(n), m = Yt(n) === "y", {
        width: f,
        height: h
      } = o.floating;
      let g, v;
      u === "top" || u === "bottom" ? (g = u, v = d === (await (r.isRTL == null ? void 0 : r.isRTL(s.floating)) ? "start" : "end") ? "left" : "right") : (v = u, g = d === "end" ? "top" : "bottom");
      const b = h - l.top - l.bottom, w = f - l.left - l.right, C = en(h - l[g], b), S = en(f - l[v], w), k = t.middlewareData.shift, E = !k;
      let T = C, D = S;
      k != null && k.enabled.x && (D = w), k != null && k.enabled.y && (T = b), E && !d && (m ? D = f - 2 * Ft(l.left, l.right) : T = h - 2 * Ft(l.top, l.bottom)), await a({
        ...t,
        availableWidth: D,
        availableHeight: T
      });
      const x = await r.getDimensions(s.floating);
      return f !== x.width || h !== x.height ? {
        reset: {
          rects: !0
        }
      } : {};
    }
  };
};
function Pp(e) {
  const t = Qt(e);
  let n = parseFloat(t.width) || 0, o = parseFloat(t.height) || 0;
  const r = on(e), s = r ? e.offsetWidth : n, a = r ? e.offsetHeight : o, i = ga(n) !== s || ga(o) !== a;
  return i && (n = s, o = a), {
    width: n,
    height: o,
    $: i
  };
}
function Sl(e) {
  return Be(e) ? e : e.contextElement;
}
function or(e) {
  const t = Sl(e);
  if (!on(t))
    return kn(1);
  const n = t.getBoundingClientRect(), {
    width: o,
    height: r,
    $: s
  } = Pp(t);
  let a = (s ? ga(n.width) : n.width) / o, i = (s ? ga(n.height) : n.height) / r;
  return (!a || !Number.isFinite(a)) && (a = 1), (!i || !Number.isFinite(i)) && (i = 1), {
    x: a,
    y: i
  };
}
const Fw = /* @__PURE__ */ kn(0);
function Tp(e) {
  const t = vt(e);
  return !Fa() || !t.visualViewport ? Fw : {
    x: t.visualViewport.offsetLeft,
    y: t.visualViewport.offsetTop
  };
}
function zw(e, t, n) {
  return t === void 0 && (t = !1), !!n && t && n === vt(e);
}
function Mo(e, t, n, o) {
  t === void 0 && (t = !1), n === void 0 && (n = !1);
  const r = e.getBoundingClientRect(), s = Sl(e);
  let a = kn(1);
  t && (o ? Be(o) && (a = or(o)) : a = or(e));
  const i = zw(s, n, o) ? Tp(s) : kn(0);
  let l = (r.left + i.x) / a.x, u = (r.top + i.y) / a.y, d = r.width / a.x, m = r.height / a.y;
  if (s && o) {
    const f = vt(s), h = Be(o) ? vt(o) : o;
    let g = f, v = bc(g);
    for (; v && h !== g; ) {
      const b = or(v), w = v.getBoundingClientRect(), C = Qt(v), S = w.left + (v.clientLeft + parseFloat(C.paddingLeft)) * b.x, k = w.top + (v.clientTop + parseFloat(C.paddingTop)) * b.y;
      l *= b.x, u *= b.y, d *= b.x, m *= b.y, l += S, u += k, g = vt(v), v = bc(g);
    }
  }
  return Zn({
    width: d,
    height: m,
    x: l,
    y: u
  });
}
function Ba(e, t) {
  const n = za(e).scrollLeft;
  return t ? t.left + n : Mo(Dn(e)).left + n;
}
function Mp(e, t) {
  const n = e.getBoundingClientRect(), o = n.left + t.scrollLeft - Ba(e, n), r = n.top + t.scrollTop;
  return {
    x: o,
    y: r
  };
}
function Bw(e) {
  let {
    elements: t,
    rect: n,
    offsetParent: o,
    strategy: r
  } = e;
  const s = r === "fixed", a = Dn(o), i = t ? _a(t.floating) : !1;
  if (o === a || i && s)
    return n;
  let l = {
    scrollLeft: 0,
    scrollTop: 0
  }, u = kn(1);
  const d = kn(0), m = on(o);
  if ((m || !s) && ((Nr(o) !== "body" || $a(a)) && (l = za(o)), m)) {
    const h = Mo(o);
    u = or(o), d.x = h.x + o.clientLeft, d.y = h.y + o.clientTop;
  }
  const f = a && !m && !s ? Mp(a, l) : kn(0);
  return {
    width: n.width * u.x,
    height: n.height * u.y,
    x: n.x * u.x - l.scrollLeft * u.x + d.x + f.x,
    y: n.y * u.y - l.scrollTop * u.y + d.y + f.y
  };
}
function Vw(e) {
  return e.getClientRects ? Array.from(e.getClientRects()) : [];
}
function Hw(e) {
  const t = za(e), n = e.ownerDocument.body, o = Ft(e.scrollWidth, e.clientWidth, n.scrollWidth, n.clientWidth), r = Ft(e.scrollHeight, e.clientHeight, n.scrollHeight, n.clientHeight);
  let s = -t.scrollLeft + Ba(e);
  const a = -t.scrollTop;
  return Qt(n).direction === "rtl" && (s += Ft(e.clientWidth, n.clientWidth) - o), {
    width: o,
    height: r,
    x: s,
    y: a
  };
}
const qw = 25;
function Ww(e, t, n) {
  n === void 0 && (n = "viewport");
  const o = n === "layoutViewport", r = vt(e), s = Dn(e), a = r.visualViewport;
  let i = s.clientWidth, l = s.clientHeight, u = 0, d = 0;
  if (a) {
    const f = !Fa() || t === "fixed";
    o ? f || (u = -a.offsetLeft, d = -a.offsetTop) : (i = a.width, l = a.height, f && (u = a.offsetLeft, d = a.offsetTop));
  }
  if (Ba(s) <= 0) {
    const f = s.ownerDocument, h = f.body, g = getComputedStyle(h), v = f.compatMode === "CSS1Compat" && parseFloat(g.marginLeft) + parseFloat(g.marginRight) || 0, b = Math.abs(s.clientWidth - h.clientWidth - v), w = getComputedStyle(s).scrollbarGutter === "stable both-edges" ? b / 2 : b;
    w <= qw && (i -= w);
  }
  return {
    width: i,
    height: l,
    x: u,
    y: d
  };
}
function Uw(e, t) {
  const n = Mo(e, !0, t === "fixed"), o = n.top + e.clientTop, r = n.left + e.clientLeft, s = or(e), a = e.clientWidth * s.x, i = e.clientHeight * s.y, l = r * s.x, u = o * s.y;
  return {
    width: a,
    height: i,
    x: l,
    y: u
  };
}
function hd(e, t, n) {
  let o;
  if (t === "viewport" || t === "layoutViewport")
    o = Ww(e, n, t);
  else if (t === "document")
    o = Hw(Dn(e));
  else if (Be(t))
    o = Uw(t, n);
  else {
    const r = Tp(e);
    o = {
      x: t.x - r.x,
      y: t.y - r.y,
      width: t.width,
      height: t.height
    };
  }
  return Zn(o);
}
function Kw(e, t) {
  const n = t.get(e);
  if (n)
    return n;
  let o = jn(e, [], !1).filter((i) => Be(i) && Nr(i) !== "body"), r = null;
  const s = Qt(e).position === "fixed";
  let a = s ? oo(e) : e;
  for (; Be(a) && !Jn(a); ) {
    const i = Qt(a), l = vl(a), u = r ? r.position : s ? "fixed" : "";
    !l && (u === "fixed" || u === "absolute" && i.position === "static") ? o = o.filter((m) => m !== a) : r = i, a = oo(a);
  }
  return t.set(e, o), o;
}
function Gw(e) {
  let {
    element: t,
    boundary: n,
    rootBoundary: o,
    strategy: r
  } = e;
  const a = [...n === "clippingAncestors" ? _a(t) ? [] : Kw(t, this._c) : [].concat(n), o], i = hd(t, a[0], r);
  let l = i.top, u = i.right, d = i.bottom, m = i.left;
  for (let f = 1; f < a.length; f++) {
    const h = hd(t, a[f], r);
    l = Ft(h.top, l), u = en(h.right, u), d = en(h.bottom, d), m = Ft(h.left, m);
  }
  return {
    width: u - m,
    height: d - l,
    x: m,
    y: l
  };
}
function Yw(e) {
  const {
    width: t,
    height: n
  } = Pp(e);
  return {
    width: t,
    height: n
  };
}
function Xw(e, t, n) {
  const o = on(t), r = Dn(t), s = n === "fixed", a = Mo(e, !0, s, t);
  let i = {
    scrollLeft: 0,
    scrollTop: 0
  };
  const l = kn(0);
  if ((o || !s) && ((Nr(t) !== "body" || $a(r)) && (i = za(t)), o)) {
    const f = Mo(t, !0, s, t);
    l.x = f.x + t.clientLeft, l.y = f.y + t.clientTop;
  }
  !o && r && (l.x = Ba(r));
  const u = r && !o && !s ? Mp(r, i) : kn(0), d = a.left + i.scrollLeft - l.x - u.x, m = a.top + i.scrollTop - l.y - u.y;
  return {
    x: d,
    y: m,
    width: a.width,
    height: a.height
  };
}
function Di(e) {
  return Qt(e).position === "static";
}
function gd(e, t) {
  if (!on(e) || Qt(e).position === "fixed")
    return null;
  if (t)
    return t(e);
  let n = e.offsetParent;
  return Dn(e) === n && (n = n.ownerDocument.body), n;
}
function Ap(e, t) {
  const n = vt(e);
  if (_a(e))
    return n;
  if (!on(e)) {
    let r = oo(e);
    for (; r && !Jn(r); ) {
      if (Be(r) && !Di(r))
        return r;
      r = oo(r);
    }
    return n;
  }
  let o = gd(e, t);
  for (; o && Jb(o) && Di(o); )
    o = gd(o, t);
  return o && Jn(o) && Di(o) && !vl(o) ? n : o || ew(e) || n;
}
const Jw = async function(e) {
  const t = this.getOffsetParent || Ap, n = this.getDimensions, o = await n(e.floating);
  return {
    reference: Xw(e.reference, await t(e.floating), e.strategy),
    floating: {
      x: 0,
      y: 0,
      width: o.width,
      height: o.height
    }
  };
};
function Zw(e) {
  return Qt(e).direction === "rtl";
}
const Qw = {
  convertOffsetParentRelativeRectToViewportRelativeRect: Bw,
  getDocumentElement: Dn,
  getClippingRect: Gw,
  getOffsetParent: Ap,
  getElementRects: Jw,
  getClientRects: Vw,
  getDimensions: Yw,
  getScale: or,
  isElement: Be,
  isRTL: Zw
};
function Ip(e, t) {
  return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function ex(e, t, n) {
  let o = null, r;
  const s = Dn(e);
  function a() {
    var d;
    clearTimeout(r), (d = o) == null || d.disconnect(), o = null;
  }
  function i(d, m) {
    d === void 0 && (d = !1), m === void 0 && (m = 1), a();
    const f = e.getBoundingClientRect(), {
      left: h,
      top: g,
      width: v,
      height: b
    } = f;
    if (d || t(), !v || !b)
      return;
    const w = zs(g), C = zs(s.clientWidth - (h + v)), S = zs(s.clientHeight - (g + b)), k = zs(h), T = {
      rootMargin: -w + "px " + -C + "px " + -S + "px " + -k + "px",
      threshold: Ft(0, en(1, m)) || 1
    };
    let D = !0;
    function x(M) {
      const O = M[0].intersectionRatio;
      if (!Ip(f, e.getBoundingClientRect()))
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
  const l = vt(e), u = () => i(n);
  return l.addEventListener("resize", u), i(!0), () => {
    l.removeEventListener("resize", u), a();
  };
}
function Sc(e, t, n, o) {
  o === void 0 && (o = {});
  const {
    ancestorScroll: r = !0,
    ancestorResize: s = !0,
    elementResize: a = typeof ResizeObserver == "function",
    layoutShift: i = typeof IntersectionObserver == "function",
    animationFrame: l = !1
  } = o, u = Sl(e), d = r || s ? [...u ? jn(u) : [], ...t ? jn(t) : []] : [];
  d.forEach((w) => {
    r && w.addEventListener("scroll", n), s && w.addEventListener("resize", n);
  });
  const m = u && i ? ex(u, n, s) : null;
  let f = -1, h = null;
  a && (h = new ResizeObserver((w) => {
    let [C] = w;
    C && C.target === u && h && t && (h.unobserve(t), cancelAnimationFrame(f), f = requestAnimationFrame(() => {
      var S;
      (S = h) == null || S.observe(t);
    })), n();
  }), u && !l && h.observe(u), t && h.observe(t));
  let g, v = l ? Mo(e) : null;
  l && b();
  function b() {
    const w = Mo(e);
    v && !Ip(v, w) && n(), v = w, g = requestAnimationFrame(b);
  }
  return n(), () => {
    var w;
    d.forEach((C) => {
      r && C.removeEventListener("scroll", n), s && C.removeEventListener("resize", n);
    }), m?.(), (w = h) == null || w.disconnect(), h = null, l && cancelAnimationFrame(g);
  };
}
const tx = Lw, nx = Ow, ox = Tw, rx = _w, sx = Mw, vd = Pw, ax = Iw, ix = $w, cx = (e, t, n) => {
  const o = /* @__PURE__ */ new Map(), r = n ?? {}, s = {
    ...Qw,
    ...r.platform,
    _c: o
  };
  return Nw(e, t, {
    ...r,
    platform: s
  });
};
var lx = typeof document < "u", ux = function() {
}, Js = lx ? p.useLayoutEffect : ux;
function ya(e, t) {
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
        if (!ya(e[o], t[o]))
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
      if (!(s === "_owner" && e.$$typeof) && !ya(e[s], t[s]))
        return !1;
    }
    return !0;
  }
  return e !== e && t !== t;
}
function Dp(e) {
  return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function yd(e, t) {
  const n = Dp(e);
  return Math.round(t * n) / n;
}
function Li(e) {
  const t = p.useRef(e);
  return Js(() => {
    t.current = e;
  }), t;
}
function dx(e) {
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
  } = e, [d, m] = p.useState({
    x: 0,
    y: 0,
    strategy: n,
    placement: t,
    middlewareData: {},
    isPositioned: !1
  }), [f, h] = p.useState(o);
  ya(f, o) || h(o);
  const [g, v] = p.useState(null), [b, w] = p.useState(null), C = p.useCallback((P) => {
    P !== T.current && (T.current = P, v(P));
  }, []), S = p.useCallback((P) => {
    P !== D.current && (D.current = P, w(P));
  }, []), k = s || g, E = a || b, T = p.useRef(null), D = p.useRef(null), x = p.useRef(d), M = l != null, O = Li(l), _ = Li(r), B = Li(u), F = p.useCallback(() => {
    if (!T.current || !D.current)
      return;
    const P = {
      placement: t,
      strategy: n,
      middleware: f
    };
    _.current && (P.platform = _.current), cx(T.current, D.current, P).then(($) => {
      const I = {
        ...$,
        // The floating element's position may be recomputed while it's closed
        // but still mounted (such as when transitioning out). To ensure
        // `isPositioned` will be `false` initially on the next open, avoid
        // setting it to `true` when `open === false` (must be specified).
        isPositioned: B.current !== !1
      };
      L.current && !ya(x.current, I) && (x.current = I, fn.flushSync(() => {
        m(I);
      }));
    });
  }, [f, t, n, _, B]);
  Js(() => {
    u === !1 && x.current.isPositioned && (x.current.isPositioned = !1, m((P) => ({
      ...P,
      isPositioned: !1
    })));
  }, [u]);
  const L = p.useRef(!1);
  Js(() => (L.current = !0, () => {
    L.current = !1;
  }), []), Js(() => {
    if (k && (T.current = k), E && (D.current = E), k && E) {
      if (O.current)
        return O.current(k, E, F);
      F();
    }
  }, [k, E, F, O, M]);
  const V = p.useMemo(() => ({
    reference: T,
    floating: D,
    setReference: C,
    setFloating: S
  }), [C, S]), A = p.useMemo(() => ({
    reference: k,
    floating: E
  }), [k, E]), N = p.useMemo(() => {
    const P = {
      position: n,
      left: 0,
      top: 0
    };
    if (!A.floating)
      return P;
    const $ = yd(A.floating, d.x), I = yd(A.floating, d.y);
    return i ? {
      ...P,
      transform: "translate(" + $ + "px, " + I + "px)",
      ...Dp(A.floating) >= 1.5 && {
        willChange: "transform"
      }
    } : {
      position: n,
      left: $,
      top: I
    };
  }, [n, i, A.floating, d.x, d.y]);
  return p.useMemo(() => ({
    ...d,
    update: F,
    refs: V,
    elements: A,
    floatingStyles: N
  }), [d, F, V, A, N]);
}
const fx = (e) => {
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
      return o && t(o) ? o.current != null ? vd({
        element: o.current,
        padding: r
      }).fn(n) : {} : o ? vd({
        element: o,
        padding: r
      }).fn(n) : {};
    }
  };
}, Lp = (e, t) => {
  const n = tx(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, Cl = (e, t) => {
  const n = nx(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, px = (e, t) => ({
  fn: ix(e).fn,
  options: [e, t]
}), Cc = (e, t) => {
  const n = ox(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, mx = (e, t) => {
  const n = rx(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, hx = (e, t) => {
  const n = sx(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, Wr = (e, t) => {
  const n = ax(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, Op = (e, t) => {
  const n = fx(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
};
function $p(e) {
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
const gx = "data-floating-ui-focusable", bd = "active", wd = "selected", vx = {
  ...Qf
};
let xd = !1, yx = 0;
const Sd = () => (
  // Ensure the id is unique with multiple independent versions of Floating UI
  // on <React 18
  "floating-ui-" + Math.random().toString(36).slice(2, 6) + yx++
);
function bx() {
  const [e, t] = p.useState(() => xd ? Sd() : void 0);
  return pn(() => {
    e == null && t(Sd());
  }, []), p.useEffect(() => {
    xd = !0;
  }, []), e;
}
const wx = vx.useId, _p = wx || bx;
function xx() {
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
const Sx = /* @__PURE__ */ p.createContext(null), Cx = /* @__PURE__ */ p.createContext(null), jl = () => {
  var e;
  return ((e = p.useContext(Sx)) == null ? void 0 : e.id) || null;
}, kl = () => p.useContext(Cx);
function El(e) {
  return "data-floating-ui-" + e;
}
function xt(e) {
  e.current !== -1 && (clearTimeout(e.current), e.current = -1);
}
const Cd = /* @__PURE__ */ El("safe-polygon");
function Zs(e, t, n) {
  if (n && !xc(n))
    return 0;
  if (typeof e == "number")
    return e;
  if (typeof e == "function") {
    const o = e();
    return typeof o == "number" ? o : o?.[t];
  }
  return e?.[t];
}
function Oi(e) {
  return typeof e == "function" ? e() : e;
}
function Fp(e, t) {
  t === void 0 && (t = {});
  const {
    open: n,
    onOpenChange: o,
    dataRef: r,
    events: s,
    elements: a
  } = e, {
    enabled: i = !0,
    delay: l = 0,
    handleClose: u = null,
    mouseOnly: d = !1,
    restMs: m = 0,
    move: f = !0
  } = t, h = kl(), g = jl(), v = Bs(u), b = Bs(l), w = Bs(n), C = Bs(m), S = p.useRef(), k = p.useRef(-1), E = p.useRef(), T = p.useRef(-1), D = p.useRef(!0), x = p.useRef(!1), M = p.useRef(() => {
  }), O = p.useRef(!1), _ = cn(() => {
    var N;
    const P = (N = r.current.openEvent) == null ? void 0 : N.type;
    return P?.includes("mouse") && P !== "mousedown";
  });
  p.useEffect(() => {
    if (!i) return;
    function N(P) {
      let {
        open: $
      } = P;
      $ || (xt(k), xt(T), D.current = !0, O.current = !1);
    }
    return s.on("openchange", N), () => {
      s.off("openchange", N);
    };
  }, [i, s]), p.useEffect(() => {
    if (!i || !v.current || !n) return;
    function N($) {
      _() && o(!1, $, "hover");
    }
    const P = wo(a.floating).documentElement;
    return P.addEventListener("mouseleave", N), () => {
      P.removeEventListener("mouseleave", N);
    };
  }, [a.floating, n, o, i, v, _]);
  const B = p.useCallback(function(N, P, $) {
    P === void 0 && (P = !0), $ === void 0 && ($ = "hover");
    const I = Zs(b.current, "close", S.current);
    I && !E.current ? (xt(k), k.current = window.setTimeout(() => o(!1, N, $), I)) : P && (xt(k), o(!1, N, $));
  }, [b, o]), F = cn(() => {
    M.current(), E.current = void 0;
  }), L = cn(() => {
    if (x.current) {
      const N = wo(a.floating).body;
      N.style.pointerEvents = "", N.removeAttribute(Cd), x.current = !1;
    }
  }), V = cn(() => r.current.openEvent ? ["click", "mousedown"].includes(r.current.openEvent.type) : !1);
  p.useEffect(() => {
    if (!i) return;
    function N(H) {
      if (xt(k), D.current = !1, d && !xc(S.current) || Oi(C.current) > 0 && !Zs(b.current, "open"))
        return;
      const q = Zs(b.current, "open", S.current);
      q ? k.current = window.setTimeout(() => {
        w.current || o(!0, H, "hover");
      }, q) : n || o(!0, H, "hover");
    }
    function P(H) {
      if (V()) {
        L();
        return;
      }
      M.current();
      const q = wo(a.floating);
      if (xt(T), O.current = !1, v.current && r.current.floatingContext) {
        n || xt(k), E.current = v.current({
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
      (S.current !== "touch" || !Jr(a.floating, H.relatedTarget)) && B(H);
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
      xt(k);
    }
    function z(H) {
      V() || B(H, !1);
    }
    if (Be(a.domReference)) {
      const H = a.domReference, q = a.floating;
      return n && H.addEventListener("mouseleave", $), f && H.addEventListener("mousemove", N, {
        once: !0
      }), H.addEventListener("mouseenter", N), H.addEventListener("mouseleave", P), q && (q.addEventListener("mouseleave", $), q.addEventListener("mouseenter", I), q.addEventListener("mouseleave", z)), () => {
        n && H.removeEventListener("mouseleave", $), f && H.removeEventListener("mousemove", N), H.removeEventListener("mouseenter", N), H.removeEventListener("mouseleave", P), q && (q.removeEventListener("mouseleave", $), q.removeEventListener("mouseenter", I), q.removeEventListener("mouseleave", z));
      };
    }
  }, [a, i, e, d, f, B, F, L, o, n, w, h, b, v, r, V, C]), pn(() => {
    var N;
    if (i && n && (N = v.current) != null && (N = N.__options) != null && N.blockPointerEvents && _()) {
      x.current = !0;
      const $ = a.floating;
      if (Be(a.domReference) && $) {
        var P;
        const I = wo(a.floating).body;
        I.setAttribute(Cd, "");
        const z = a.domReference, H = h == null || (P = h.nodesRef.current.find((q) => q.id === g)) == null || (P = P.context) == null ? void 0 : P.elements.floating;
        return H && (H.style.pointerEvents = ""), I.style.pointerEvents = "none", z.style.pointerEvents = "auto", $.style.pointerEvents = "auto", () => {
          I.style.pointerEvents = "", z.style.pointerEvents = "", $.style.pointerEvents = "";
        };
      }
    }
  }, [i, n, g, a, h, v, _]), pn(() => {
    n || (S.current = void 0, O.current = !1, F(), L());
  }, [n, F, L]), p.useEffect(() => () => {
    F(), xt(k), xt(T), L();
  }, [i, a.domReference, F, L]);
  const A = p.useMemo(() => {
    function N(P) {
      S.current = P.pointerType;
    }
    return {
      onPointerDown: N,
      onPointerEnter: N,
      onMouseMove(P) {
        const {
          nativeEvent: $
        } = P;
        function I() {
          !D.current && !w.current && o(!0, $, "hover");
        }
        d && !xc(S.current) || n || Oi(C.current) === 0 || O.current && P.movementX ** 2 + P.movementY ** 2 < 2 || (xt(T), S.current === "touch" ? I() : (O.current = !0, T.current = window.setTimeout(I, Oi(C.current))));
      }
    };
  }, [d, o, n, w, C]);
  return p.useMemo(() => i ? {
    reference: A
  } : {}, [i, A]);
}
const jc = () => {
}, zp = /* @__PURE__ */ p.createContext({
  delay: 0,
  initialDelay: 0,
  timeoutMs: 0,
  currentId: null,
  setCurrentId: jc,
  setState: jc,
  isInstantPhase: !1
}), jx = () => p.useContext(zp);
function kx(e) {
  const {
    children: t,
    delay: n,
    timeoutMs: o = 0
  } = e, [r, s] = p.useReducer((l, u) => ({
    ...l,
    ...u
  }), {
    delay: n,
    timeoutMs: o,
    initialDelay: n,
    currentId: null,
    isInstantPhase: !1
  }), a = p.useRef(null), i = p.useCallback((l) => {
    s({
      currentId: l
    });
  }, []);
  return pn(() => {
    r.currentId ? a.current === null ? a.current = r.currentId : r.isInstantPhase || s({
      isInstantPhase: !0
    }) : (r.isInstantPhase && s({
      isInstantPhase: !1
    }), a.current = null);
  }, [r.currentId, r.isInstantPhase]), /* @__PURE__ */ c.jsx(zp.Provider, {
    value: p.useMemo(() => ({
      ...r,
      setState: s,
      setCurrentId: i
    }), [r, i]),
    children: t
  });
}
function Ex(e, t) {
  t === void 0 && (t = {});
  const {
    open: n,
    onOpenChange: o,
    floatingId: r
  } = e, {
    id: s,
    enabled: a = !0
  } = t, i = s ?? r, l = jx(), {
    currentId: u,
    setCurrentId: d,
    initialDelay: m,
    setState: f,
    timeoutMs: h
  } = l;
  return pn(() => {
    a && u && (f({
      delay: {
        open: 1,
        close: Zs(m, "close")
      }
    }), u !== i && o(!1));
  }, [a, i, o, f, u, m]), pn(() => {
    function g() {
      o(!1), f({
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
  }, [a, n, f, u, i, o, m, h]), pn(() => {
    a && (d === jc || !n || d(i));
  }, [a, n, d, i]), l;
}
function $i(e, t) {
  if (!e || !t)
    return !1;
  const n = t.getRootNode == null ? void 0 : t.getRootNode();
  if (e.contains(t))
    return !0;
  if (n && ha(n)) {
    let o = t;
    for (; o; ) {
      if (e === o)
        return !0;
      o = o.parentNode || o.host;
    }
  }
  return !1;
}
function Rx(e) {
  return "composedPath" in e ? e.composedPath()[0] : e.target;
}
const Nx = {
  pointerdown: "onPointerDown",
  mousedown: "onMouseDown",
  click: "onClick"
}, Px = {
  pointerdown: "onPointerDownCapture",
  mousedown: "onMouseDownCapture",
  click: "onClickCapture"
}, jd = (e) => {
  var t, n;
  return {
    escapeKey: typeof e == "boolean" ? e : (t = e?.escapeKey) != null ? t : !1,
    outsidePress: typeof e == "boolean" ? e : (n = e?.outsidePress) != null ? n : !0
  };
};
function Tx(e, t) {
  t === void 0 && (t = {});
  const {
    open: n,
    onOpenChange: o,
    elements: r,
    dataRef: s
  } = e, {
    enabled: a = !0,
    escapeKey: i = !0,
    outsidePress: l = !0,
    outsidePressEvent: u = "pointerdown",
    referencePress: d = !1,
    referencePressEvent: m = "pointerdown",
    ancestorScroll: f = !1,
    bubbles: h,
    capture: g
  } = t, v = kl(), b = cn(typeof l == "function" ? l : () => !1), w = typeof l == "function" ? b : l, C = p.useRef(!1), {
    escapeKey: S,
    outsidePress: k
  } = jd(h), {
    escapeKey: E,
    outsidePress: T
  } = jd(g), D = p.useRef(!1), x = cn((L) => {
    var V;
    if (!n || !a || !i || L.key !== "Escape" || D.current)
      return;
    const A = (V = s.current.floatingContext) == null ? void 0 : V.nodeId, N = v ? Xs(v.nodesRef.current, A) : [];
    if (!S && (L.stopPropagation(), N.length > 0)) {
      let P = !0;
      if (N.forEach(($) => {
        var I;
        if ((I = $.context) != null && I.open && !$.context.dataRef.current.__escapeKeyBubbles) {
          P = !1;
          return;
        }
      }), !P)
        return;
    }
    o(!1, ww(L) ? L.nativeEvent : L, "escape-key");
  }), M = cn((L) => {
    var V;
    const A = () => {
      var N;
      x(L), (N = Zo(L)) == null || N.removeEventListener("keydown", A);
    };
    (V = Zo(L)) == null || V.addEventListener("keydown", A);
  }), O = cn((L) => {
    var V;
    const A = s.current.insideReactTree;
    s.current.insideReactTree = !1;
    const N = C.current;
    if (C.current = !1, u === "click" && N || A || typeof w == "function" && !w(L))
      return;
    const P = Zo(L), $ = "[" + El("inert") + "]", I = wo(r.floating).querySelectorAll($);
    let z = Be(P) ? P : null;
    for (; z && !Jn(z); ) {
      const re = oo(z);
      if (Jn(re) || !Be(re))
        break;
      z = re;
    }
    if (I.length && Be(P) && !gw(P) && // Clicked on a direct ancestor (e.g. FloatingOverlay).
    !Jr(P, r.floating) && // If the target root element contains none of the markers, then the
    // element was injected after the floating element rendered.
    Array.from(I).every((re) => !Jr(z, re)))
      return;
    if (on(P) && F) {
      const re = Jn(P), se = Qt(P), te = /auto|scroll/, Q = re || te.test(se.overflowX), pe = re || te.test(se.overflowY), J = Q && P.clientWidth > 0 && P.scrollWidth > P.clientWidth, W = pe && P.clientHeight > 0 && P.scrollHeight > P.clientHeight, ne = se.direction === "rtl", ue = W && (ne ? L.offsetX <= P.offsetWidth - P.clientWidth : L.offsetX > P.clientWidth), ye = J && L.offsetY > P.clientHeight;
      if (ue || ye)
        return;
    }
    const H = (V = s.current.floatingContext) == null ? void 0 : V.nodeId, q = v && Xs(v.nodesRef.current, H).some((re) => {
      var se;
      return Ii(L, (se = re.context) == null ? void 0 : se.elements.floating);
    });
    if (Ii(L, r.floating) || Ii(L, r.domReference) || q)
      return;
    const G = v ? Xs(v.nodesRef.current, H) : [];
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
  }), _ = cn((L) => {
    var V;
    const A = () => {
      var N;
      O(L), (N = Zo(L)) == null || N.removeEventListener(u, A);
    };
    (V = Zo(L)) == null || V.addEventListener(u, A);
  });
  p.useEffect(() => {
    if (!n || !a)
      return;
    s.current.__escapeKeyBubbles = S, s.current.__outsidePressBubbles = k;
    let L = -1;
    function V(I) {
      o(!1, I, "ancestor-scroll");
    }
    function A() {
      window.clearTimeout(L), D.current = !0;
    }
    function N() {
      L = window.setTimeout(
        () => {
          D.current = !1;
        },
        // 0ms or 1ms don't work in Safari. 5ms appears to consistently work.
        // Only apply to WebKit for the test to remain 0ms.
        Fa() ? 5 : 0
      );
    }
    const P = wo(r.floating);
    i && (P.addEventListener("keydown", E ? M : x, E), P.addEventListener("compositionstart", A), P.addEventListener("compositionend", N)), w && P.addEventListener(u, T ? _ : O, T);
    let $ = [];
    return f && (Be(r.domReference) && ($ = jn(r.domReference)), Be(r.floating) && ($ = $.concat(jn(r.floating))), !Be(r.reference) && r.reference && r.reference.contextElement && ($ = $.concat(jn(r.reference.contextElement)))), $ = $.filter((I) => {
      var z;
      return I !== ((z = P.defaultView) == null ? void 0 : z.visualViewport);
    }), $.forEach((I) => {
      I.addEventListener("scroll", V);
    }), () => {
      i && (P.removeEventListener("keydown", E ? M : x, E), P.removeEventListener("compositionstart", A), P.removeEventListener("compositionend", N)), w && P.removeEventListener(u, T ? _ : O, T), $.forEach((I) => {
        I.removeEventListener("scroll", V);
      }), window.clearTimeout(L);
    };
  }, [s, r, i, w, u, n, o, f, a, S, k, x, E, M, O, T, _]), p.useEffect(() => {
    s.current.insideReactTree = !1;
  }, [s, w, u]);
  const B = p.useMemo(() => ({
    onKeyDown: x,
    ...d && {
      [Nx[m]]: (L) => {
        o(!1, L.nativeEvent, "reference-press");
      },
      ...m !== "click" && {
        onClick(L) {
          o(!1, L.nativeEvent, "reference-press");
        }
      }
    }
  }), [x, o, d, m]), F = p.useMemo(() => {
    function L(V) {
      V.button === 0 && (C.current = !0);
    }
    return {
      onKeyDown: x,
      onMouseDown: L,
      onMouseUp: L,
      [Px[u]]: () => {
        s.current.insideReactTree = !0;
      }
    };
  }, [x, u, s]);
  return p.useMemo(() => a ? {
    reference: B,
    floating: F
  } : {}, [a, B, F]);
}
function Mx(e) {
  const {
    open: t = !1,
    onOpenChange: n,
    elements: o
  } = e, r = _p(), s = p.useRef({}), [a] = p.useState(() => xx()), i = jl() != null, [l, u] = p.useState(o.reference), d = cn((h, g, v) => {
    s.current.openEvent = h ? g : void 0, a.emit("openchange", {
      open: h,
      event: g,
      reason: v,
      nested: i
    }), n?.(h, g, v);
  }), m = p.useMemo(() => ({
    setPositionReference: u
  }), []), f = p.useMemo(() => ({
    reference: l || o.reference || null,
    floating: o.floating || null,
    domReference: o.reference
  }), [l, o.reference, o.floating]);
  return p.useMemo(() => ({
    dataRef: s,
    open: t,
    onOpenChange: d,
    elements: f,
    events: a,
    floatingId: r,
    refs: m
  }), [t, d, f, a, r, m]);
}
function Va(e) {
  var t, n;
  let {
    elements: o,
    ...r
  } = e === void 0 ? {} : e;
  const {
    nodeId: s
  } = r, a = Mx({
    ...r,
    elements: {
      reference: (t = o?.reference) != null ? t : null,
      floating: (n = o?.floating) != null ? n : null
    }
  }), i = r.rootContext || a, l = i.elements, [u, d] = p.useState(null), [m, f] = p.useState(null), g = l?.domReference || u, v = p.useRef(null), b = kl();
  pn(() => {
    g && (v.current = g);
  }, [g]);
  const w = dx({
    ...r,
    elements: {
      ...l,
      ...m && {
        reference: m
      }
    }
  }), C = p.useCallback((D) => {
    const x = Be(D) ? {
      getBoundingClientRect: () => D.getBoundingClientRect(),
      getClientRects: () => D.getClientRects(),
      contextElement: D
    } : D;
    f(x), w.refs.setReference(x);
  }, [w.refs]), S = p.useCallback((D) => {
    (Be(D) || D === null) && (v.current = D, d(D)), (Be(w.refs.reference.current) || w.refs.reference.current === null || // Don't allow setting virtual elements using the old technique back to
    // `null` to support `positionReference` + an unstable `reference`
    // callback ref.
    D !== null && !Be(D)) && w.refs.setReference(D);
  }, [w.refs]), k = p.useMemo(() => ({
    ...w.refs,
    setReference: S,
    setPositionReference: C,
    domReference: v
  }), [w.refs, S, C]), E = p.useMemo(() => ({
    ...w.elements,
    domReference: g
  }), [w.elements, g]), T = p.useMemo(() => ({
    ...w,
    ...i,
    refs: k,
    elements: E,
    nodeId: s
  }), [w, k, E, s, i]);
  return pn(() => {
    i.dataRef.current.floatingContext = T;
    const D = b?.nodesRef.current.find((x) => x.id === s);
    D && (D.context = T);
  }), p.useMemo(() => ({
    ...w,
    context: T,
    refs: k,
    elements: E
  }), [w, k, E, T]);
}
function _i() {
  return pw() && fw();
}
function Ax(e, t) {
  t === void 0 && (t = {});
  const {
    open: n,
    onOpenChange: o,
    events: r,
    dataRef: s,
    elements: a
  } = e, {
    enabled: i = !0,
    visibleOnly: l = !0
  } = t, u = p.useRef(!1), d = p.useRef(-1), m = p.useRef(!0);
  p.useEffect(() => {
    if (!i) return;
    const h = vt(a.domReference);
    function g() {
      !n && on(a.domReference) && a.domReference === dd(wo(a.domReference)) && (u.current = !0);
    }
    function v() {
      m.current = !0;
    }
    function b() {
      m.current = !1;
    }
    return h.addEventListener("blur", g), _i() && (h.addEventListener("keydown", v, !0), h.addEventListener("pointerdown", b, !0)), () => {
      h.removeEventListener("blur", g), _i() && (h.removeEventListener("keydown", v, !0), h.removeEventListener("pointerdown", b, !0));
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
    xt(d);
  }, []);
  const f = p.useMemo(() => ({
    onMouseLeave() {
      u.current = !1;
    },
    onFocus(h) {
      if (u.current) return;
      const g = Zo(h.nativeEvent);
      if (l && Be(g)) {
        if (_i() && !h.relatedTarget) {
          if (!m.current && !vw(g))
            return;
        } else if (!yw(g))
          return;
      }
      o(!0, h.nativeEvent, "focus");
    },
    onBlur(h) {
      u.current = !1;
      const g = h.relatedTarget, v = h.nativeEvent, b = Be(g) && g.hasAttribute(El("focus-guard")) && g.getAttribute("data-type") === "outside";
      d.current = window.setTimeout(() => {
        var w;
        const C = dd(a.domReference ? a.domReference.ownerDocument : document);
        !g && C === a.domReference || Jr((w = s.current.floatingContext) == null ? void 0 : w.refs.floating.current, C) || Jr(a.domReference, C) || b || o(!1, v, "focus");
      });
    }
  }), [s, a.domReference, o, l]);
  return p.useMemo(() => i ? {
    reference: f
  } : {}, [i, f]);
}
function Fi(e, t, n) {
  const o = /* @__PURE__ */ new Map(), r = n === "item";
  let s = e;
  if (r && e) {
    const {
      [bd]: a,
      [wd]: i,
      ...l
    } = e;
    s = l;
  }
  return {
    ...n === "floating" && {
      tabIndex: -1,
      [gx]: ""
    },
    ...s,
    ...t.map((a) => {
      const i = a ? a[n] : null;
      return typeof i == "function" ? e ? i(e) : null : i;
    }).concat(e).reduce((a, i) => (i && Object.entries(i).forEach((l) => {
      let [u, d] = l;
      if (!(r && [bd, wd].includes(u)))
        if (u.indexOf("on") === 0) {
          if (o.has(u) || o.set(u, []), typeof d == "function") {
            var m;
            (m = o.get(u)) == null || m.push(d), a[u] = function() {
              for (var f, h = arguments.length, g = new Array(h), v = 0; v < h; v++)
                g[v] = arguments[v];
              return (f = o.get(u)) == null ? void 0 : f.map((b) => b(...g)).find((b) => b !== void 0);
            };
          }
        } else
          a[u] = d;
    }), a), {})
  };
}
function Bp(e) {
  e === void 0 && (e = []);
  const t = e.map((i) => i?.reference), n = e.map((i) => i?.floating), o = e.map((i) => i?.item), r = p.useCallback(
    (i) => Fi(i, e, "reference"),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    t
  ), s = p.useCallback(
    (i) => Fi(i, e, "floating"),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    n
  ), a = p.useCallback(
    (i) => Fi(i, e, "item"),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    o
  );
  return p.useMemo(() => ({
    getReferenceProps: r,
    getFloatingProps: s,
    getItemProps: a
  }), [r, s, a]);
}
const Ix = /* @__PURE__ */ new Map([["select", "listbox"], ["combobox", "listbox"], ["label", !1]]);
function Dx(e, t) {
  var n, o;
  t === void 0 && (t = {});
  const {
    open: r,
    elements: s,
    floatingId: a
  } = e, {
    enabled: i = !0,
    role: l = "dialog"
  } = t, u = _p(), d = ((n = s.domReference) == null ? void 0 : n.id) || u, m = p.useMemo(() => {
    var C;
    return ((C = bw(s.floating)) == null ? void 0 : C.id) || a;
  }, [s.floating, a]), f = (o = Ix.get(l)) != null ? o : l, g = jl() != null, v = p.useMemo(() => f === "tooltip" || l === "label" ? {
    ["aria-" + (l === "label" ? "labelledby" : "describedby")]: r ? m : void 0
  } : {
    "aria-expanded": r ? "true" : "false",
    "aria-haspopup": f === "alertdialog" ? "dialog" : f,
    "aria-controls": r ? m : void 0,
    ...f === "listbox" && {
      role: "combobox"
    },
    ...f === "menu" && {
      id: d
    },
    ...f === "menu" && g && {
      role: "menuitem"
    },
    ...l === "select" && {
      "aria-autocomplete": "none"
    },
    ...l === "combobox" && {
      "aria-autocomplete": "list"
    }
  }, [f, m, g, r, d, l]), b = p.useMemo(() => {
    const C = {
      id: m,
      ...f && {
        role: f
      }
    };
    return f === "tooltip" || l === "label" ? C : {
      ...C,
      ...f === "menu" && {
        "aria-labelledby": d
      }
    };
  }, [f, m, d, l]), w = p.useCallback((C) => {
    let {
      active: S,
      selected: k
    } = C;
    const E = {
      role: "option",
      ...S && {
        id: m + "-fui-option"
      }
    };
    switch (l) {
      case "select":
      case "combobox":
        return {
          ...E,
          "aria-selected": k
        };
    }
    return {};
  }, [m, l]);
  return p.useMemo(() => i ? {
    reference: v,
    floating: b,
    item: w
  } : {}, [i, v, b, w]);
}
function Vp(e, t, n) {
  return n === void 0 && (n = !0), e.filter((r) => {
    var s;
    return r.parentId === t && (!n || ((s = r.context) == null ? void 0 : s.open));
  }).flatMap((r) => [r, ...Vp(e, r.id, n)]);
}
function kd(e, t) {
  const [n, o] = e;
  let r = !1;
  const s = t.length;
  for (let a = 0, i = s - 1; a < s; i = a++) {
    const [l, u] = t[a] || [0, 0], [d, m] = t[i] || [0, 0];
    u >= o != m >= o && n <= (d - l) * (o - u) / (m - u) + l && (r = !r);
  }
  return r;
}
function Lx(e, t) {
  return e[0] >= t.x && e[0] <= t.x + t.width && e[1] >= t.y && e[1] <= t.y + t.height;
}
function Hp(e) {
  e === void 0 && (e = {});
  const {
    buffer: t = 0.5,
    blockPointerEvents: n = !1,
    requireIntent: o = !0
  } = e, r = {
    current: -1
  };
  let s = !1, a = null, i = null, l = typeof performance < "u" ? performance.now() : 0;
  function u(m, f) {
    const h = performance.now(), g = h - l;
    if (a === null || i === null || g === 0)
      return a = m, i = f, l = h, null;
    const v = m - a, b = f - i, C = Math.sqrt(v * v + b * b) / g;
    return a = m, i = f, l = h, C;
  }
  const d = (m) => {
    let {
      x: f,
      y: h,
      placement: g,
      elements: v,
      onClose: b,
      nodeId: w,
      tree: C
    } = m;
    return function(k) {
      function E() {
        xt(r), b();
      }
      if (xt(r), !v.domReference || !v.floating || g == null || f == null || h == null)
        return;
      const {
        clientX: T,
        clientY: D
      } = k, x = [T, D], M = Rx(k), O = k.type === "mouseleave", _ = $i(v.floating, M), B = $i(v.domReference, M), F = v.domReference.getBoundingClientRect(), L = v.floating.getBoundingClientRect(), V = g.split("-")[0], A = f > L.right - L.width / 2, N = h > L.bottom - L.height / 2, P = Lx(x, F), $ = L.width > F.width, I = L.height > F.height, z = ($ ? F : L).left, H = ($ ? F : L).right, q = (I ? F : L).top, G = (I ? F : L).bottom;
      if (_ && (s = !0, !O))
        return;
      if (B && (s = !1), B && !O) {
        s = !0;
        return;
      }
      if (O && Be(k.relatedTarget) && $i(v.floating, k.relatedTarget) || C && Vp(C.nodesRef.current, w).length)
        return;
      if (V === "top" && h >= F.bottom - 1 || V === "bottom" && h <= F.top + 1 || V === "left" && f >= F.right - 1 || V === "right" && f <= F.left + 1)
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
        let [Q, pe] = te;
        switch (V) {
          case "top": {
            const J = [$ ? Q + t / 2 : A ? Q + t * 4 : Q - t * 4, pe + t + 1], W = [$ ? Q - t / 2 : A ? Q + t * 4 : Q - t * 4, pe + t + 1], ne = [[L.left, A || $ ? L.bottom - t : L.top], [L.right, A ? $ ? L.bottom - t : L.top : L.bottom - t]];
            return [J, W, ...ne];
          }
          case "bottom": {
            const J = [$ ? Q + t / 2 : A ? Q + t * 4 : Q - t * 4, pe - t], W = [$ ? Q - t / 2 : A ? Q + t * 4 : Q - t * 4, pe - t], ne = [[L.left, A || $ ? L.top + t : L.bottom], [L.right, A ? $ ? L.top + t : L.bottom : L.top + t]];
            return [J, W, ...ne];
          }
          case "left": {
            const J = [Q + t + 1, I ? pe + t / 2 : N ? pe + t * 4 : pe - t * 4], W = [Q + t + 1, I ? pe - t / 2 : N ? pe + t * 4 : pe - t * 4];
            return [...[[N || I ? L.right - t : L.left, L.top], [N ? I ? L.right - t : L.left : L.right - t, L.bottom]], J, W];
          }
          case "right": {
            const J = [Q - t, I ? pe + t / 2 : N ? pe + t * 4 : pe - t * 4], W = [Q - t, I ? pe - t / 2 : N ? pe + t * 4 : pe - t * 4], ne = [[N || I ? L.left + t : L.right, L.top], [N ? I ? L.left + t : L.right : L.left + t, L.bottom]];
            return [J, W, ...ne];
          }
        }
      }
      if (!kd([T, D], re)) {
        if (s && !P)
          return E();
        if (!O && o) {
          const te = u(k.clientX, k.clientY);
          if (te !== null && te < 0.1)
            return E();
        }
        kd([T, D], se([f, h])) ? !s && o && (r.current = window.setTimeout(E, 40)) : E();
      }
    };
  };
  return d.__options = {
    blockPointerEvents: n
  }, d;
}
const qp = {
  scrollHideDelay: 1e3,
  type: "hover",
  scrollbars: "xy"
}, Wp = Fe((e, { scrollbarSize: t, overscrollBehavior: n, scrollbars: o }) => {
  let r = n;
  return n && o && (o === "x" ? r = `${n} auto` : o === "y" && (r = `auto ${n}`)), { root: {
    "--scrollarea-scrollbar-size": De(t),
    "--scrollarea-over-scroll-behavior": r
  } };
}), mo = le((e) => {
  const t = X("ScrollArea", qp, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, scrollbarSize: i, vars: l, type: u, scrollHideDelay: d, viewportProps: m, viewportRef: f, onScrollPositionChange: h, children: g, offsetScrollbars: v, scrollbars: b, onBottomReached: w, onTopReached: C, onLeftReached: S, onRightReached: k, overscrollBehavior: E, startScrollPosition: T, verticalScrollbarPosition: D, attributes: x, ...M } = t, [O, _] = p.useState(!1), [B, F] = p.useState(!1), [L, V] = p.useState(!1), A = p.useRef(!0), N = p.useRef(!1), P = p.useRef(!0), $ = p.useRef(!1), I = Ne({
    name: "ScrollArea",
    props: t,
    classes: gl,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: x,
    vars: l,
    varsResolver: Wp
  }), z = p.useRef(null), [H, q] = p.useState(null), G = p.useCallback((se) => {
    q((te) => te === se ? te : se);
  }, []), re = $p([
    f,
    z,
    G
  ]);
  return no(v === "present" ? H : null, () => {
    const se = z.current;
    se && (F(se.scrollHeight > se.clientHeight), V(se.scrollWidth > se.clientWidth));
  }), fr(() => {
    T && z.current && z.current.scrollTo({
      left: T.x ?? 0,
      top: T.y ?? 0
    });
  }, []), /* @__PURE__ */ c.jsxs(pp, {
    getStyles: I,
    type: u === "never" ? "always" : u,
    scrollHideDelay: d,
    scrollbars: b,
    ...I("root"),
    ...M,
    children: [
      /* @__PURE__ */ c.jsx(Cp, {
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
          const { scrollTop: te, scrollHeight: Q, clientHeight: pe, scrollLeft: J, scrollWidth: W, clientWidth: ne } = se.currentTarget, ue = te - (Q - pe) >= -0.8, ye = te === 0;
          ue && !N.current && w?.(), ye && !A.current && C?.(), N.current = ue, A.current = ye;
          const ee = J - (W - ne) >= -0.8, K = J === 0;
          ee && !$.current && k?.(), K && !P.current && S?.(), $.current = ee, P.current = K;
        },
        children: g
      }),
      (b === "xy" || b === "x") && /* @__PURE__ */ c.jsx(vc, {
        ...I("scrollbar"),
        orientation: "horizontal",
        "data-vertical-scrollbar-position": D || void 0,
        "data-hidden": u === "never" || v === "present" && !L ? !0 : void 0,
        forceMount: !0,
        onMouseEnter: () => _(!0),
        onMouseLeave: () => _(!1),
        children: /* @__PURE__ */ c.jsx(yc, { ...I("thumb") })
      }),
      (b === "xy" || b === "y") && /* @__PURE__ */ c.jsx(vc, {
        ...I("scrollbar"),
        orientation: "vertical",
        "data-vertical-scrollbar-position": D || void 0,
        "data-hidden": u === "never" || v === "present" && !B ? !0 : void 0,
        forceMount: !0,
        onMouseEnter: () => _(!0),
        onMouseLeave: () => _(!1),
        children: /* @__PURE__ */ c.jsx(yc, { ...I("thumb") })
      }),
      /* @__PURE__ */ c.jsx(qb, {
        ...I("corner"),
        "data-vertical-scrollbar-position": D || void 0,
        "data-hovered": O || void 0,
        "data-hidden": u === "never" || void 0
      })
    ]
  });
});
mo.displayName = "@mantine/core/ScrollArea";
const Rl = le((e) => {
  const { children: t, classNames: n, styles: o, scrollbarSize: r, scrollHideDelay: s, type: a, dir: i, offsetScrollbars: l, overscrollBehavior: u, viewportRef: d, onScrollPositionChange: m, unstyled: f, variant: h, viewportProps: g, scrollbars: v, style: b, vars: w, onBottomReached: C, onTopReached: S, startScrollPosition: k, verticalScrollbarPosition: E, onOverflowChange: T, ...D } = X("ScrollAreaAutosize", qp, e), x = p.useRef(null), [M, O] = p.useState(null), _ = p.useCallback((A) => {
    O((N) => N === A ? N : A);
  }, []), B = $p([
    d,
    x,
    _
  ]), F = p.useRef(!1), L = p.useRef(!1), V = p.useEffectEvent(() => {
    const A = x.current;
    if (!A || !T) return;
    const N = A.scrollHeight > A.clientHeight;
    N !== F.current && (L.current ? T(N) : (L.current = !0, N && T(!0)), F.current = N);
  });
  return no(T ? M : null, V), /* @__PURE__ */ c.jsx(oe, {
    ...D,
    variant: h,
    style: [{
      display: "flex",
      overflow: "hidden"
    }, b],
    children: /* @__PURE__ */ c.jsx(oe, {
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
      children: /* @__PURE__ */ c.jsx(mo, {
        classNames: n,
        styles: o,
        scrollHideDelay: s,
        scrollbarSize: r,
        type: a,
        dir: i,
        offsetScrollbars: l,
        overscrollBehavior: u,
        viewportRef: B,
        onScrollPositionChange: m,
        unstyled: f,
        variant: h,
        viewportProps: g,
        vars: w,
        scrollbars: v,
        onBottomReached: C,
        onTopReached: S,
        startScrollPosition: k,
        verticalScrollbarPosition: E,
        "data-autosize": "true",
        children: t
      })
    })
  });
});
mo.classes = gl;
mo.varsResolver = Wp;
Rl.displayName = "@mantine/core/ScrollAreaAutosize";
Rl.classes = gl;
mo.Autosize = Rl;
var Up = { root: "m_515a97f8" };
const Nl = le((e) => {
  const t = X("VisuallyHidden", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, attributes: l, ...u } = t, d = Ne({
    name: "VisuallyHidden",
    classes: Up,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: l
  });
  return /* @__PURE__ */ c.jsx(oe, {
    component: "span",
    ...d("root"),
    ...u
  });
});
Nl.classes = Up;
Nl.displayName = "@mantine/core/VisuallyHidden";
function Ed(e, t, n, o) {
  return e === "center" || o === "center" ? { top: t } : e === "end" ? { bottom: n } : e === "start" ? { top: n } : {};
}
function Rd(e, t, n, o, r) {
  return e === "center" || o === "center" ? { left: t } : e === "end" ? { [r === "ltr" ? "right" : "left"]: n } : e === "start" ? { [r === "ltr" ? "left" : "right"]: n } : {};
}
const Ox = {
  bottom: "borderTopLeftRadius",
  left: "borderTopRightRadius",
  right: "borderBottomLeftRadius",
  top: "borderBottomRightRadius"
};
function $x({ position: e, arrowSize: t, dir: n }) {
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
function _x({ position: e, arrowSize: t, arrowOffset: n, arrowRadius: o, arrowPosition: r, arrowX: s, arrowY: a, dir: i }) {
  if (r === "merge") {
    const f = $x({
      position: e,
      arrowSize: t,
      dir: i
    });
    if (f) return f;
  }
  const [l, u = "center"] = e.split("-"), d = {
    width: t,
    height: t,
    transform: "rotate(45deg)",
    position: "absolute",
    [Ox[l]]: o
  }, m = -t / 2;
  return l === "left" ? {
    ...d,
    ...Ed(u, a, n, r),
    right: m,
    borderLeftColor: "transparent",
    borderBottomColor: "transparent",
    clipPath: "polygon(100% 0, 0 0, 100% 100%)"
  } : l === "right" ? {
    ...d,
    ...Ed(u, a, n, r),
    left: m,
    borderRightColor: "transparent",
    borderTopColor: "transparent",
    clipPath: "polygon(0 100%, 0 0, 100% 100%)"
  } : l === "top" ? {
    ...d,
    ...Rd(u, s, n, r, i),
    bottom: m,
    borderTopColor: "transparent",
    borderLeftColor: "transparent",
    clipPath: "polygon(0 100%, 100% 100%, 100% 0)"
  } : l === "bottom" ? {
    ...d,
    ...Rd(u, s, n, r, i),
    top: m,
    borderBottomColor: "transparent",
    borderRightColor: "transparent",
    clipPath: "polygon(0 100%, 0 0, 100% 0)"
  } : {};
}
function Kp({ position: e, dir: t }) {
  const [n, o] = e.split("-");
  if (!o) return;
  const r = o === "start" && t === "ltr" || o === "end" && t === "rtl";
  if (n === "bottom") return r ? { borderTopLeftRadius: 0 } : { borderTopRightRadius: 0 };
  if (n === "top") return r ? { borderBottomLeftRadius: 0 } : { borderBottomRightRadius: 0 };
  if (n === "left") return o === "start" ? { borderTopRightRadius: 0 } : { borderBottomRightRadius: 0 };
  if (n === "right") return o === "start" ? { borderTopLeftRadius: 0 } : { borderBottomLeftRadius: 0 };
}
function ba({ position: e, arrowSize: t, arrowOffset: n, arrowRadius: o, arrowPosition: r, visible: s, arrowX: a, arrowY: i, style: l, ...u }) {
  const { dir: d } = nn();
  return s ? /* @__PURE__ */ c.jsx("div", {
    role: "presentation",
    ...u,
    style: {
      ...l,
      ..._x({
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
ba.displayName = "@mantine/core/FloatingArrow";
function Pl(e, t) {
  if (e === "rtl" && (t.includes("right") || t.includes("left"))) {
    const [n, o] = t.split("-"), r = n === "right" ? "left" : "right";
    return o === void 0 ? r : `${r}-${o}`;
  }
  return t;
}
function Fx({ open: e, close: t, openDelay: n, closeDelay: o }) {
  const r = p.useRef(-1), s = p.useRef(-1), a = () => {
    window.clearTimeout(r.current), window.clearTimeout(s.current);
  }, i = () => {
    a(), n === 0 || n === void 0 ? e() : r.current = window.setTimeout(e, n);
  }, l = () => {
    a(), o === 0 || o === void 0 ? t() : s.current = window.setTimeout(t, o);
  };
  return p.useEffect(() => a, []), {
    openDropdown: i,
    closeDropdown: l
  };
}
const zx = {
  duration: 100,
  transition: "fade"
};
function Nd(e, t) {
  return {
    ...zx,
    ...t,
    ...e
  };
}
const [Bx, Ha] = tn("Popover component was not found in the tree");
function Gp({ childProps: e, disabled: t, opened: n, longPressDelay: o = 500, setReference: r, open: s }) {
  const a = p.useRef(!1), i = p.useRef(!1), l = p.useRef(null), u = p.useRef(t);
  u.current = t;
  const d = (g, v, b) => {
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
  }), f = Ve(e.onContextMenu, (g) => {
    t || g.defaultPrevented || (g.preventDefault(), !i.current && (d(g.clientX, g.clientY, g.currentTarget), a.current && (i.current = !0)));
  }), h = Ib((g) => {
    if (u.current || i.current) return;
    const v = g, b = v.touches[0] ?? v.changedTouches[0];
    b && (d(b.clientX, b.clientY, l.current), i.current = !0);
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
    onContextMenu: f,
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
function Yp(e) {
  const { children: t, disabled: n, longPressDelay: o } = X("PopoverContextMenu", null, e), r = In(t);
  if (!r) throw new Error("Popover.ContextMenu component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const s = Ha(), a = Gp({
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
Yp.displayName = "@mantine/core/PopoverContextMenu";
function qa({ children: e, active: t = !0, refProp: n = "ref", innerRef: o }) {
  const r = bb(t), s = Le(r, o), a = In(e);
  return a ? p.cloneElement(a, { [n]: s }) : e;
}
function Xp(e) {
  return /* @__PURE__ */ c.jsx(Nl, {
    tabIndex: -1,
    "data-autofocus": !0,
    ...e
  });
}
qa.displayName = "@mantine/core/FocusTrap";
Xp.displayName = "@mantine/core/FocusTrapInitialFocus";
qa.InitialFocus = Xp;
var Jp = {
  dropdown: "m_38a85659",
  arrow: "m_a31dc6c1",
  overlay: "m_3d7bc908"
};
const Tl = le((e) => {
  const t = X("PopoverDropdown", null, e), { className: n, style: o, vars: r, children: s, onKeyDownCapture: a, variant: i, classNames: l, styles: u, ref: d, ...m } = t, f = Ha(), { dir: h } = nn(), g = f.arrowPosition === "merge" && f.withArrow ? Kp({
    position: f.placement,
    dir: h
  }) : void 0, v = rp({
    opened: f.opened,
    shouldReturnFocus: f.returnFocus
  }), b = f.withRoles ? {
    "aria-labelledby": f.getTargetId(),
    id: f.getDropdownId(),
    role: "dialog",
    tabIndex: -1
  } : {}, w = Le(d, f.floating);
  return f.disabled ? null : /* @__PURE__ */ c.jsx(dr, {
    ...f.portalProps,
    withinPortal: f.withinPortal,
    children: /* @__PURE__ */ c.jsx(pr, {
      mounted: f.opened,
      ...f.transitionProps,
      transition: f.transitionProps?.transition || "fade",
      duration: f.transitionProps?.duration ?? 150,
      keepMounted: f.keepMounted,
      keepMountedMode: f.keepMountedMode,
      exitDuration: typeof f.transitionProps?.exitDuration == "number" ? f.transitionProps.exitDuration : f.transitionProps?.duration,
      children: (C) => /* @__PURE__ */ c.jsx(qa, {
        active: f.trapFocus && f.opened,
        innerRef: w,
        children: /* @__PURE__ */ c.jsxs(oe, {
          ...b,
          ...m,
          variant: i,
          onKeyDownCapture: ib(() => {
            f.onClose?.(), f.onDismiss?.();
          }, {
            active: f.closeOnEscape,
            onTrigger: v,
            onKeyDown: a
          }),
          "data-position": f.placement,
          "data-fixed": f.floatingStrategy === "fixed" || void 0,
          ...f.getStyles("dropdown", {
            className: n,
            props: t,
            classNames: l,
            styles: u,
            style: [
              {
                ...C,
                ...g,
                zIndex: f.zIndex,
                top: f.y ?? 0,
                left: f.x ?? 0,
                width: f.width === "target" ? void 0 : De(f.width),
                ...f.referenceHidden ? { display: "none" } : null
              },
              f.resolvedStyles?.dropdown,
              u?.dropdown,
              o
            ]
          }),
          children: [s, /* @__PURE__ */ c.jsx(ba, {
            ref: f.arrowRef,
            arrowX: f.arrowX,
            arrowY: f.arrowY,
            visible: f.withArrow,
            position: f.placement,
            arrowSize: f.arrowSize,
            arrowRadius: f.arrowRadius,
            arrowOffset: f.arrowOffset,
            arrowPosition: f.arrowPosition,
            ...f.getStyles("arrow", {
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
Tl.classes = Jp;
Tl.displayName = "@mantine/core/PopoverDropdown";
const Vx = {
  refProp: "ref",
  popupType: "dialog"
}, Zp = le((e) => {
  const { children: t, refProp: n, popupType: o, ref: r, ...s } = X("PopoverTarget", Vx, e), a = In(t);
  if (!a) throw new Error("Popover.Target component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const i = s, l = Ha(), u = Le(l.reference, Ia(a), r), d = l.withRoles ? {
    "aria-haspopup": o,
    "aria-expanded": l.opened,
    "aria-controls": l.opened ? l.getDropdownId() : void 0,
    id: l.getTargetId()
  } : {}, m = a.props;
  return p.cloneElement(a, {
    ...i,
    ...d,
    ...l.targetProps,
    className: mn(l.targetProps.className, i.className, m.className),
    [n]: u,
    ...l.controlled ? null : { onClick: (f) => {
      l.onToggle(), m.onClick?.(f);
    } }
  });
});
Zp.displayName = "@mantine/core/PopoverTarget";
function Hx(e) {
  if (e === void 0) return {
    shift: !0,
    flip: !0
  };
  const t = { ...e };
  return e.shift === void 0 && (t.shift = !0), e.flip === void 0 && (t.flip = !0), t;
}
function qx(e, t, n, o) {
  const r = Hx(e.middlewares), s = [Lp(e.offset), hx()];
  if (r.flip && !n) {
    const a = typeof r.flip == "boolean" ? {} : r.flip, i = o ? {
      fallbackStrategy: "initialPlacement",
      ...a
    } : a;
    s.push(Cc(i));
  }
  if (r.shift) {
    const a = typeof r.shift == "boolean" ? {} : r.shift;
    s.push(Cl((i) => {
      const l = i.placement.startsWith("top") || i.placement.startsWith("bottom");
      return {
        limiter: px(),
        padding: 5,
        ...e.width === "target" && l ? { mainAxis: !1 } : null,
        ...a
      };
    }));
  }
  return r.inline && s.push(typeof r.inline == "boolean" ? Wr() : Wr(r.inline)), s.push(Op({
    element: e.arrowRef,
    padding: e.arrowOffset
  })), (r.size || e.width === "target") && s.push(mx({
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
function Wx(e) {
  const [t, n] = Ue({
    value: e.opened,
    defaultValue: e.defaultOpened,
    finalValue: !1,
    onChange: e.onChange
  }), o = p.useRef(t), r = p.useRef(!1), [s, a] = p.useState(null), i = e.preventPositionChangeWhenVisible !== !1, l = p.useRef(t);
  t !== l.current && (l.current = t, t && s !== null && a(null));
  const u = p.useRef(e.position);
  e.position !== u.current && (u.current = e.position, r.current = !1, s !== null && a(null));
  const d = p.useCallback(() => a(null), []), m = () => {
    t && !e.disabled && n(!1);
  }, f = () => {
    e.disabled || n(!t);
  }, h = Va({
    open: t,
    strategy: e.strategy,
    placement: i ? s ?? e.position : e.position,
    middleware: qx(e, () => h, i && s !== null, i),
    whileElementsMounted: e.keepMounted ? void 0 : Sc
  });
  p.useEffect(() => {
    if (!e.keepMounted) return;
    const v = h.refs.reference.current, b = h.refs.floating.current;
    if (t && v && b) return Sc(v, b, h.update);
  }, [
    e.keepMounted,
    t,
    h.update,
    h.elements.reference,
    h.elements.floating
  ]), fr(() => {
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
  return fr(() => {
    g.current !== h.placement && (g.current = h.placement, e.onPositionChange?.(h.placement));
  }, [h.placement]), to(() => {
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
    onToggle: f,
    resetLockedPlacement: d
  };
}
const Ux = {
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
  zIndex: uo("popover"),
  __staticSelector: "Popover",
  width: "max-content"
}, Qp = Fe((e, { radius: t, shadow: n }) => ({ dropdown: {
  "--popover-radius": t === void 0 ? void 0 : wt(t),
  "--popover-shadow": ep(n)
} }));
function _e(e) {
  const t = X("Popover", Ux, e), { children: n, position: o, offset: r, onPositionChange: s, opened: a, transitionProps: i, onExitTransitionEnd: l, onEnterTransitionEnd: u, width: d, middlewares: m, withArrow: f, arrowSize: h, arrowOffset: g, arrowRadius: v, arrowPosition: b, unstyled: w, classNames: C, styles: S, closeOnClickOutside: k, withinPortal: E, portalProps: T, closeOnEscape: D, clickOutsideEvents: x, trapFocus: M, onClose: O, onDismiss: _, onOpen: B, onChange: F, zIndex: L, radius: V, shadow: A, id: N, defaultOpened: P, __staticSelector: $, withRoles: I, disabled: z, returnFocus: H, variant: q, keepMounted: G, keepMountedMode: re, vars: se, floatingStrategy: te, withOverlay: Q, overlayProps: pe, hideDetached: J, attributes: W, preventPositionChangeWhenVisible: ne, ...ue } = t, ye = Ne({
    name: $,
    props: t,
    classes: Jp,
    classNames: C,
    styles: S,
    unstyled: w,
    attributes: W,
    rootSelector: "dropdown",
    vars: se,
    varsResolver: Qp
  }), { resolvedStyles: ee } = Er({
    classNames: C,
    styles: S,
    props: t
  }), K = p.useRef(null), [U, Y] = p.useState(null), [de, je] = p.useState(null), { dir: Te } = nn(), ve = ul(), we = Ct(N), ke = Wx({
    middlewares: m,
    width: d,
    position: Pl(Te, o),
    offset: typeof r == "number" ? r + (f ? h / 2 : 0) : r,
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
  op(() => {
    k && (ke.onClose(), _?.());
  }, x, [U, de]);
  const ze = p.useCallback((Et) => {
    Y(Et), ke.floating.refs.setReference(Et);
  }, [ke.floating.refs.setReference]), be = p.useCallback((Et) => {
    je(Et), ke.floating.refs.setFloating(Et);
  }, [ke.floating.refs.setFloating]), kt = p.useCallback(() => {
    i?.onExited?.(), l?.(), ke.resetLockedPlacement();
  }, [
    i?.onExited,
    l,
    ke.resetLockedPlacement
  ]), Ie = p.useCallback(() => {
    i?.onEntered?.(), u?.();
  }, [i?.onEntered, u]);
  return /* @__PURE__ */ c.jsxs(Bx, {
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
        onExited: kt,
        onEntered: Ie
      },
      width: d,
      withArrow: f,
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
      classNames: C,
      styles: S,
      unstyled: w,
      variant: q,
      keepMounted: G,
      keepMountedMode: re,
      getStyles: ye,
      resolvedStyles: ee,
      floatingStrategy: te,
      referenceHidden: J && ve !== "test" ? ke.floating.middlewareData.hide?.referenceHidden : !1
    },
    children: [n, Q && /* @__PURE__ */ c.jsx(pr, {
      transition: "fade",
      mounted: ke.opened,
      duration: i?.duration || 250,
      exitDuration: i?.exitDuration || 250,
      children: (Et) => /* @__PURE__ */ c.jsx(dr, {
        withinPortal: E,
        children: /* @__PURE__ */ c.jsx(Bf, {
          ...pe,
          ...ye("overlay", {
            className: pe?.className,
            style: [Et, pe?.style]
          })
        })
      })
    })]
  });
}
_e.Target = Zp;
_e.Dropdown = Tl;
_e.ContextMenu = Yp;
_e.varsResolver = Qp;
_e.displayName = "@mantine/core/Popover";
_e.extend = (e) => e;
_e.withProps = (e) => {
  const t = (n) => /* @__PURE__ */ c.jsx(_e, {
    ...e,
    ...n
  });
  return t.extend = _e.extend, t.displayName = `WithProps(${_e.displayName})`, t;
};
const [Kx, Ln] = tn("ModalBase component was not found in tree");
function Gx({ opened: e, transitionDuration: t }) {
  const [n, o] = p.useState(e), r = p.useRef(-1), s = dl() ? 0 : t;
  return p.useEffect(() => (e ? (o(!0), window.clearTimeout(r.current)) : s === 0 ? o(!1) : r.current = window.setTimeout(() => o(!1), s), () => window.clearTimeout(r.current)), [e, s]), n;
}
function Yx({ id: e, transitionProps: t, opened: n, trapFocus: o, closeOnEscape: r, onClose: s, returnFocus: a, handledEscapeEvents: i }) {
  const l = Ct(e), [u, d] = p.useState(!1), [m, f] = p.useState(!1), h = typeof t?.duration == "number" ? t?.duration : 200, g = Gx({
    opened: n,
    transitionDuration: h
  });
  return Sb("keydown", (v) => {
    v.key === "Escape" && r && !v.isComposing && n && !i?.has(v) && v.target?.getAttribute("data-mantine-stop-propagation") !== "true" && (i?.add(v), s());
  }, { capture: !0 }), rp({
    opened: n,
    shouldReturnFocus: o && a
  }), {
    _id: l,
    titleMounted: u,
    bodyMounted: m,
    shouldLockScroll: g,
    setTitleMounted: d,
    setBodyMounted: f
  };
}
var ln = function() {
  return ln = Object.assign || function(t) {
    for (var n, o = 1, r = arguments.length; o < r; o++) {
      n = arguments[o];
      for (var s in n) Object.prototype.hasOwnProperty.call(n, s) && (t[s] = n[s]);
    }
    return t;
  }, ln.apply(this, arguments);
};
function em(e, t) {
  var n = {};
  for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++)
      t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
  return n;
}
function Xx(e, t, n) {
  if (n || arguments.length === 2) for (var o = 0, r = t.length, s; o < r; o++)
    (s || !(o in t)) && (s || (s = Array.prototype.slice.call(t, 0, o)), s[o] = t[o]);
  return e.concat(s || Array.prototype.slice.call(t));
}
var Qs = "right-scroll-bar-position", ea = "width-before-scroll-bar", Jx = "with-scroll-bars-hidden", Zx = "--removed-body-scroll-bar-size";
function zi(e, t) {
  return typeof e == "function" ? e(t) : e && (e.current = t), e;
}
function Qx(e, t) {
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
var e0 = typeof window < "u" ? p.useLayoutEffect : p.useEffect, Pd = /* @__PURE__ */ new WeakMap();
function t0(e, t) {
  var n = Qx(null, function(o) {
    return e.forEach(function(r) {
      return zi(r, o);
    });
  });
  return e0(function() {
    var o = Pd.get(n);
    if (o) {
      var r = new Set(o), s = new Set(e), a = n.current;
      r.forEach(function(i) {
        s.has(i) || zi(i, null);
      }), s.forEach(function(i) {
        r.has(i) || zi(i, a);
      });
    }
    Pd.set(n, e);
  }, [e]), n;
}
function n0(e) {
  return e;
}
function o0(e, t) {
  t === void 0 && (t = n0);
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
function r0(e) {
  e === void 0 && (e = {});
  var t = o0(null);
  return t.options = ln({ async: !0, ssr: !1 }, e), t;
}
var tm = function(e) {
  var t = e.sideCar, n = em(e, ["sideCar"]);
  if (!t)
    throw new Error("Sidecar: please provide `sideCar` property to import the right car");
  var o = t.read();
  if (!o)
    throw new Error("Sidecar medium not found");
  return p.createElement(o, ln({}, n));
};
tm.isSideCarExport = !0;
function s0(e, t) {
  return e.useMedium(t), tm;
}
var nm = r0(), Bi = function() {
}, Wa = p.forwardRef(function(e, t) {
  var n = p.useRef(null), o = p.useState({
    onScrollCapture: Bi,
    onWheelCapture: Bi,
    onTouchMoveCapture: Bi
  }), r = o[0], s = o[1], a = e.forwardProps, i = e.children, l = e.className, u = e.removeScrollBar, d = e.enabled, m = e.shards, f = e.sideCar, h = e.noRelative, g = e.noIsolation, v = e.inert, b = e.allowPinchZoom, w = e.as, C = w === void 0 ? "div" : w, S = e.gapMode, k = em(e, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noRelative", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]), E = f, T = t0([n, t]), D = ln(ln({}, k), r);
  return p.createElement(
    p.Fragment,
    null,
    d && p.createElement(E, { sideCar: nm, removeScrollBar: u, shards: m, noRelative: h, noIsolation: g, inert: v, setCallbacks: s, allowPinchZoom: !!b, lockRef: n, gapMode: S }),
    a ? p.cloneElement(p.Children.only(i), ln(ln({}, D), { ref: T })) : p.createElement(C, ln({}, D, { className: l, ref: T }), i)
  );
});
Wa.defaultProps = {
  enabled: !0,
  removeScrollBar: !0,
  inert: !1
};
Wa.classNames = {
  fullWidth: ea,
  zeroRight: Qs
};
var a0 = function() {
  if (typeof __webpack_nonce__ < "u")
    return __webpack_nonce__;
};
function i0() {
  if (!document)
    return null;
  var e = document.createElement("style");
  e.type = "text/css";
  var t = a0();
  return t && e.setAttribute("nonce", t), e;
}
function c0(e, t) {
  e.styleSheet ? e.styleSheet.cssText = t : e.appendChild(document.createTextNode(t));
}
function l0(e) {
  var t = document.head || document.getElementsByTagName("head")[0];
  t.appendChild(e);
}
var u0 = function() {
  var e = 0, t = null;
  return {
    add: function(n) {
      e == 0 && (t = i0()) && (c0(t, n), l0(t)), e++;
    },
    remove: function() {
      e--, !e && t && (t.parentNode && t.parentNode.removeChild(t), t = null);
    }
  };
}, d0 = function() {
  var e = u0();
  return function(t, n) {
    p.useEffect(function() {
      return e.add(t), function() {
        e.remove();
      };
    }, [t && n]);
  };
}, om = function() {
  var e = d0(), t = function(n) {
    var o = n.styles, r = n.dynamic;
    return e(o, r), null;
  };
  return t;
}, f0 = {
  left: 0,
  top: 0,
  right: 0,
  gap: 0
}, Vi = function(e) {
  return parseInt(e || "", 10) || 0;
}, p0 = function(e) {
  var t = window.getComputedStyle(document.body), n = t[e === "padding" ? "paddingLeft" : "marginLeft"], o = t[e === "padding" ? "paddingTop" : "marginTop"], r = t[e === "padding" ? "paddingRight" : "marginRight"];
  return [Vi(n), Vi(o), Vi(r)];
}, m0 = function(e) {
  if (e === void 0 && (e = "margin"), typeof window > "u")
    return f0;
  var t = p0(e), n = document.documentElement.clientWidth, o = window.innerWidth;
  return {
    left: t[0],
    top: t[1],
    right: t[2],
    gap: Math.max(0, o - n + t[2] - t[0])
  };
}, h0 = om(), rr = "data-scroll-locked", g0 = function(e, t, n, o) {
  var r = e.left, s = e.top, a = e.right, i = e.gap;
  return n === void 0 && (n = "margin"), `
  .`.concat(Jx, ` {
   overflow: hidden `).concat(o, `;
   padding-right: `).concat(i, "px ").concat(o, `;
  }
  body[`).concat(rr, `] {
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
  
  .`).concat(Qs, ` {
    right: `).concat(i, "px ").concat(o, `;
  }
  
  .`).concat(ea, ` {
    margin-right: `).concat(i, "px ").concat(o, `;
  }
  
  .`).concat(Qs, " .").concat(Qs, ` {
    right: 0 `).concat(o, `;
  }
  
  .`).concat(ea, " .").concat(ea, ` {
    margin-right: 0 `).concat(o, `;
  }
  
  body[`).concat(rr, `] {
    `).concat(Zx, ": ").concat(i, `px;
  }
`);
}, Td = function() {
  var e = parseInt(document.body.getAttribute(rr) || "0", 10);
  return isFinite(e) ? e : 0;
}, v0 = function() {
  p.useEffect(function() {
    return document.body.setAttribute(rr, (Td() + 1).toString()), function() {
      var e = Td() - 1;
      e <= 0 ? document.body.removeAttribute(rr) : document.body.setAttribute(rr, e.toString());
    };
  }, []);
}, y0 = function(e) {
  var t = e.noRelative, n = e.noImportant, o = e.gapMode, r = o === void 0 ? "margin" : o;
  v0();
  var s = p.useMemo(function() {
    return m0(r);
  }, [r]);
  return p.createElement(h0, { styles: g0(s, !t, r, n ? "" : "!important") });
}, kc = !1;
if (typeof window < "u")
  try {
    var Vs = Object.defineProperty({}, "passive", {
      get: function() {
        return kc = !0, !0;
      }
    });
    window.addEventListener("test", Vs, Vs), window.removeEventListener("test", Vs, Vs);
  } catch {
    kc = !1;
  }
var Uo = kc ? { passive: !1 } : !1, b0 = function(e) {
  return e.tagName === "TEXTAREA";
}, rm = function(e, t) {
  if (!(e instanceof Element))
    return !1;
  var n = window.getComputedStyle(e);
  return (
    // not-not-scrollable
    n[t] !== "hidden" && // contains scroll inside self
    !(n.overflowY === n.overflowX && !b0(e) && n[t] === "visible")
  );
}, w0 = function(e) {
  return rm(e, "overflowY");
}, x0 = function(e) {
  return rm(e, "overflowX");
}, Md = function(e, t) {
  var n = t.ownerDocument, o = t;
  do {
    typeof ShadowRoot < "u" && o instanceof ShadowRoot && (o = o.host);
    var r = sm(e, o);
    if (r) {
      var s = am(e, o), a = s[1], i = s[2];
      if (a > i)
        return !0;
    }
    o = o.parentNode;
  } while (o && o !== n.body);
  return !1;
}, S0 = function(e) {
  var t = e.scrollTop, n = e.scrollHeight, o = e.clientHeight;
  return [
    t,
    n,
    o
  ];
}, C0 = function(e) {
  var t = e.scrollLeft, n = e.scrollWidth, o = e.clientWidth;
  return [
    t,
    n,
    o
  ];
}, sm = function(e, t) {
  return e === "v" ? w0(t) : x0(t);
}, am = function(e, t) {
  return e === "v" ? S0(t) : C0(t);
}, j0 = function(e, t) {
  return e === "h" && t === "rtl" ? -1 : 1;
}, k0 = function(e, t, n, o, r) {
  var s = j0(e, window.getComputedStyle(t).direction), a = s * o, i = n.target, l = t.contains(i), u = !1, d = a > 0, m = 0, f = 0;
  do {
    if (!i)
      break;
    var h = am(e, i), g = h[0], v = h[1], b = h[2], w = v - b - s * g;
    (g || w) && sm(e, i) && (m += w, f += g);
    var C = i.parentNode;
    i = C && C.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? C.host : C;
  } while (
    // portaled content
    !l && i !== document.body || // self content
    l && (t.contains(i) || t === i)
  );
  return (d && Math.abs(m) < 1 || !d && Math.abs(f) < 1) && (u = !0), u;
}, Hs = function(e) {
  return "changedTouches" in e ? [e.changedTouches[0].clientX, e.changedTouches[0].clientY] : [0, 0];
}, Ad = function(e) {
  return [e.deltaX, e.deltaY];
}, Id = function(e) {
  return e && "current" in e ? e.current : e;
}, E0 = function(e, t) {
  return e[0] === t[0] && e[1] === t[1];
}, R0 = function(e) {
  return `
  .block-interactivity-`.concat(e, ` {pointer-events: none;}
  .allow-interactivity-`).concat(e, ` {pointer-events: all;}
`);
}, N0 = 0, Ko = [];
function P0(e) {
  var t = p.useRef([]), n = p.useRef([0, 0]), o = p.useRef(), r = p.useState(N0++)[0], s = p.useState(om)[0], a = p.useRef(e);
  p.useEffect(function() {
    a.current = e;
  }, [e]), p.useEffect(function() {
    if (e.inert) {
      document.body.classList.add("block-interactivity-".concat(r));
      var v = Xx([e.lockRef.current], (e.shards || []).map(Id), !0).filter(Boolean);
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
    var w = Hs(v), C = n.current, S = "deltaX" in v ? v.deltaX : C[0] - w[0], k = "deltaY" in v ? v.deltaY : C[1] - w[1], E, T = v.target, D = Math.abs(S) > Math.abs(k) ? "h" : "v";
    if ("touches" in v && D === "h" && T.type === "range")
      return !1;
    var x = window.getSelection(), M = x && x.anchorNode, O = M ? M === T || M.contains(T) : !1;
    if (O)
      return !1;
    var _ = Md(D, T);
    if (!_)
      return !0;
    if (_ ? E = D : (E = D === "v" ? "h" : "v", _ = Md(D, T)), !_)
      return !1;
    if (!o.current && "changedTouches" in v && (S || k) && (o.current = E), !E)
      return !0;
    var B = o.current || E;
    return k0(B, b, v, B === "h" ? S : k);
  }, []), l = p.useCallback(function(v) {
    var b = v;
    if (!(!Ko.length || Ko[Ko.length - 1] !== s)) {
      var w = "deltaY" in b ? Ad(b) : Hs(b), C = t.current.filter(function(E) {
        return E.name === b.type && (E.target === b.target || b.target === E.shadowParent) && E0(E.delta, w);
      })[0];
      if (C && C.should) {
        b.cancelable && b.preventDefault();
        return;
      }
      if (!C) {
        var S = (a.current.shards || []).map(Id).filter(Boolean).filter(function(E) {
          return E.contains(b.target);
        }), k = S.length > 0 ? i(b, S[0]) : !a.current.noIsolation;
        k && b.cancelable && b.preventDefault();
      }
    }
  }, []), u = p.useCallback(function(v, b, w, C) {
    var S = { name: v, delta: b, target: w, should: C, shadowParent: T0(w) };
    t.current.push(S), setTimeout(function() {
      t.current = t.current.filter(function(k) {
        return k !== S;
      });
    }, 1);
  }, []), d = p.useCallback(function(v) {
    n.current = Hs(v), o.current = void 0;
  }, []), m = p.useCallback(function(v) {
    u(v.type, Ad(v), v.target, i(v, e.lockRef.current));
  }, []), f = p.useCallback(function(v) {
    u(v.type, Hs(v), v.target, i(v, e.lockRef.current));
  }, []);
  p.useEffect(function() {
    return Ko.push(s), e.setCallbacks({
      onScrollCapture: m,
      onWheelCapture: m,
      onTouchMoveCapture: f
    }), document.addEventListener("wheel", l, Uo), document.addEventListener("touchmove", l, Uo), document.addEventListener("touchstart", d, Uo), function() {
      Ko = Ko.filter(function(v) {
        return v !== s;
      }), document.removeEventListener("wheel", l, Uo), document.removeEventListener("touchmove", l, Uo), document.removeEventListener("touchstart", d, Uo);
    };
  }, []);
  var h = e.removeScrollBar, g = e.inert;
  return p.createElement(
    p.Fragment,
    null,
    g ? p.createElement(s, { styles: R0(r) }) : null,
    h ? p.createElement(y0, { noRelative: e.noRelative, gapMode: e.gapMode }) : null
  );
}
function T0(e) {
  for (var t = null; e !== null; )
    e instanceof ShadowRoot && (t = e.host, e = e.host), e = e.parentNode;
  return t;
}
const M0 = s0(nm, P0);
var im = p.forwardRef(function(e, t) {
  return p.createElement(Wa, ln({}, e, { ref: t, sideCar: M0 }));
});
im.classNames = Wa.classNames;
function cm({ keepMounted: e, keepMountedMode: t = "activity", opened: n, onClose: o, id: r, transitionProps: s, onExitTransitionEnd: a, onEnterTransitionEnd: i, trapFocus: l, closeOnEscape: u, returnFocus: d, closeOnClickOutside: m, withinPortal: f, portalProps: h, lockScroll: g, children: v, zIndex: b, shadow: w, padding: C, __vars: S, unstyled: k, removeScrollProps: E, __handledEscapeEvents: T, ...D }) {
  const { _id: x, titleMounted: M, bodyMounted: O, shouldLockScroll: _, setTitleMounted: B, setBodyMounted: F } = Yx({
    id: r,
    transitionProps: s,
    opened: n,
    trapFocus: l,
    closeOnEscape: u,
    onClose: o,
    returnFocus: d,
    handledEscapeEvents: T
  }), { key: L, ...V } = E || {};
  return /* @__PURE__ */ c.jsx(dr, {
    ...h,
    withinPortal: f,
    children: /* @__PURE__ */ c.jsx(Kx, {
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
        trapFocus: l,
        closeOnEscape: u,
        zIndex: b,
        unstyled: k
      },
      children: /* @__PURE__ */ c.jsx(im, {
        enabled: _ && g,
        ...V,
        children: /* @__PURE__ */ c.jsx(oe, {
          ...D,
          id: x,
          __vars: {
            ...S,
            "--mb-z-index": (b || uo("modal")).toString(),
            "--mb-shadow": ep(w),
            "--mb-padding": Tt(C)
          },
          children: v
        })
      }, L)
    })
  });
}
cm.displayName = "@mantine/core/ModalBase";
function A0() {
  const e = Ln();
  return p.useEffect(() => (e.setBodyMounted(!0), () => e.setBodyMounted(!1)), []), e.getBodyId();
}
var hr = {
  title: "m_615af6c9",
  header: "m_b5489c3c",
  inner: "m_60c222c7",
  content: "m_fd1ab0aa",
  close: "m_606cb269",
  body: "m_5df29311"
};
function lm({ className: e, ...t }) {
  const n = A0(), o = Ln();
  return /* @__PURE__ */ c.jsx(oe, {
    id: n,
    className: mn({ [hr.body]: !o.unstyled }, e),
    ...t
  });
}
lm.displayName = "@mantine/core/ModalBaseBody";
function um({ className: e, onClick: t, ...n }) {
  const o = Ln();
  return /* @__PURE__ */ c.jsx(Ma, {
    ...n,
    onClick: (r) => {
      o.onClose(), t?.(r);
    },
    className: mn({ [hr.close]: !o.unstyled }, e),
    unstyled: o.unstyled
  });
}
um.displayName = "@mantine/core/ModalBaseCloseButton";
function dm({ transitionProps: e, className: t, innerProps: n, onKeyDown: o, style: r, ref: s, ...a }) {
  const i = Ln();
  return /* @__PURE__ */ c.jsx(pr, {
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
      className: mn({ [hr.inner]: !i.unstyled }, n.className),
      children: /* @__PURE__ */ c.jsx(qa, {
        active: i.opened && i.trapFocus,
        innerRef: s,
        children: /* @__PURE__ */ c.jsx(Co, {
          ...a,
          component: "section",
          role: "dialog",
          tabIndex: -1,
          "aria-modal": !0,
          "aria-describedby": i.bodyMounted ? i.getBodyId() : void 0,
          "aria-labelledby": i.titleMounted ? i.getTitleId() : void 0,
          style: [r, l],
          className: mn({ [hr.content]: !i.unstyled }, t),
          unstyled: i.unstyled,
          children: a.children
        })
      })
    })
  });
}
dm.displayName = "@mantine/core/ModalBaseContent";
function fm({ className: e, ...t }) {
  const n = Ln();
  return /* @__PURE__ */ c.jsx(oe, {
    component: "header",
    className: mn({ [hr.header]: !n.unstyled }, e),
    ...t
  });
}
fm.displayName = "@mantine/core/ModalBaseHeader";
const I0 = {
  duration: 200,
  timingFunction: "ease",
  transition: "fade"
};
function D0(e) {
  const t = Ln();
  return {
    ...I0,
    ...t.transitionProps,
    ...e
  };
}
function pm({ onClick: e, transitionProps: t, style: n, visible: o, ...r }) {
  const s = Ln(), a = D0(t);
  return /* @__PURE__ */ c.jsx(pr, {
    mounted: o !== void 0 ? o : s.opened,
    ...a,
    transition: "fade",
    children: (i) => /* @__PURE__ */ c.jsx(Bf, {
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
pm.displayName = "@mantine/core/ModalBaseOverlay";
function L0() {
  const e = Ln();
  return p.useEffect(() => (e.setTitleMounted(!0), () => e.setTitleMounted(!1)), []), e.getTitleId();
}
function mm({ className: e, ...t }) {
  const n = L0(), o = Ln();
  return /* @__PURE__ */ c.jsx(oe, {
    component: "h2",
    className: mn({ [hr.title]: !o.unstyled }, e),
    id: n,
    ...t
  });
}
mm.displayName = "@mantine/core/ModalBaseTitle";
function O0({ children: e }) {
  return /* @__PURE__ */ c.jsx(c.Fragment, { children: e });
}
const $0 = {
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
var hm = { root: "m_8bffd616" };
const ko = Ta((e) => {
  const t = X("Flex", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, gap: l, rowGap: u, columnGap: d, align: m, justify: f, wrap: h, direction: g, attributes: v, ...b } = t, w = Ne({
    name: "Flex",
    classes: hm,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: v,
    vars: i
  }), C = bn(), S = tp(), k = Jy({
    styleProps: {
      gap: l,
      rowGap: u,
      columnGap: d,
      align: m,
      justify: f,
      wrap: h,
      direction: g
    },
    theme: C,
    data: $0
  }), E = Zy(), T = E && k.hasResponsiveStyles ? Qy(k.styles, k.media) : S;
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [k.hasResponsiveStyles && /* @__PURE__ */ c.jsx(fl, {
    selector: `.${T}`,
    styles: k.styles,
    media: k.media,
    deduplicate: E
  }), /* @__PURE__ */ c.jsx(oe, {
    ...w("root", {
      className: T,
      style: pl(k.inlineStyles)
    }),
    ...b
  })] });
});
ko.classes = hm;
ko.displayName = "@mantine/core/Flex";
function _0(e, t) {
  if (!t || !e) return !1;
  let n = t.parentNode;
  for (; n != null; ) {
    if (n === e) return !0;
    n = n.parentNode;
  }
  return !1;
}
function F0({ target: e, parent: t, ref: n, displayAfterTransitionEnd: o, onTransitionStart: r, onTransitionEnd: s }) {
  const a = p.useRef(-1), i = p.useRef(e), [l, u] = p.useState(!1), [d, m] = p.useState(typeof o == "boolean" ? o : !1), f = () => {
    if (!e || !t || !n.current) return;
    const b = e.getBoundingClientRect(), w = t.getBoundingClientRect(), C = t.offsetWidth === 0 ? 1 : w.width / t.offsetWidth, S = t.offsetHeight === 0 ? 1 : w.height / t.offsetHeight, k = window.getComputedStyle(e), E = window.getComputedStyle(t), T = Wn(k.borderTopWidth) + Wn(E.borderTopWidth), D = Wn(k.borderLeftWidth) + Wn(E.borderLeftWidth), x = {
      top: (b.top - w.top) / S - T,
      left: (b.left - w.left) / C - D,
      width: b.width / C,
      height: b.height / S
    };
    n.current.style.transform = `translateY(${x.top}px) translateX(${x.left}px)`, n.current.style.width = `${x.width}px`, n.current.style.height = `${x.height}px`;
  }, h = () => {
    window.clearTimeout(a.current), n.current && (n.current.style.transitionDuration = "0ms"), f(), a.current = window.setTimeout(() => {
      n.current && (n.current.style.transitionDuration = "");
    }, 30);
  }, g = p.useRef(null), v = p.useRef(null);
  return p.useEffect(() => {
    if (l && i.current !== e && r && r(), i.current = e, f(), e)
      return g.current = new ResizeObserver(h), g.current.observe(e), t && (v.current = new ResizeObserver(h), v.current.observe(t)), () => {
        g.current?.disconnect(), v.current?.disconnect();
      };
  }, [t, e]), p.useEffect(() => {
    if (t) {
      const b = (w) => {
        _0(w.target, t) && (h(), m(!1));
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
  }, [s]), kb(() => {
    up() !== "test" && u(!0);
  }, 20, { autoInvoke: !0 }), Pb((b) => {
    b.forEach((w) => {
      w.type === "attributes" && w.attributeName === "dir" && h();
    });
  }, {
    attributes: !0,
    attributeFilter: ["dir"]
  }, () => document.documentElement), {
    initialized: l,
    hidden: d
  };
}
var gm = { root: "m_96b553a6" };
const vm = Fe((e, { transitionDuration: t }, { shouldReduceMotion: n }) => ({ root: { "--transition-duration": e.respectReducedMotion && n ? "0ms" : typeof t == "number" ? `${t}ms` : t || "150ms" } })), Ua = le((e) => {
  const t = X("FloatingIndicator", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, target: l, parent: u, transitionDuration: d, mod: m, displayAfterTransitionEnd: f, onTransitionStart: h, onTransitionEnd: g, attributes: v, ref: b, ...w } = t, C = dl(), S = Ne({
    name: "FloatingIndicator",
    classes: gm,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: v,
    vars: i,
    varsResolver: vm,
    stylesCtx: { shouldReduceMotion: C }
  }), k = p.useRef(null), { initialized: E, hidden: T } = F0({
    target: l,
    parent: u,
    ref: k,
    displayAfterTransitionEnd: f,
    onTransitionStart: h,
    onTransitionEnd: g
  }), D = Le(b, k);
  return !l || !u ? null : /* @__PURE__ */ c.jsx(oe, {
    ref: D,
    mod: [{
      initialized: E,
      hidden: T
    }, m],
    ...S("root"),
    ...w
  });
});
Ua.displayName = "@mantine/core/FloatingIndicator";
Ua.classes = gm;
Ua.varsResolver = vm;
const [z0, Ml] = tn("Accordion component was not found in the tree");
function Ka({ style: e, size: t = 16, ...n }) {
  return /* @__PURE__ */ c.jsx("svg", {
    viewBox: "0 0 15 15",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    style: {
      ...e,
      width: De(t),
      height: De(t),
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
Ka.displayName = "@mantine/core/AccordionChevron";
const [B0, ym] = tn("Accordion.Item component was not found in the tree");
var ys = {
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
const Al = le((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, chevron: a, icon: i, onClick: l, onKeyDown: u, children: d, disabled: m, mod: f, ...h } = X("AccordionControl", null, e), { value: g } = ym(), v = Ml(), b = v.isItemActive(g), w = typeof v.order == "number", C = `h${v.order}`, S = /* @__PURE__ */ c.jsxs(Vt, {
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
      f
    ],
    onClick: (k) => {
      l?.(k), v.onChange(g);
    },
    type: "button",
    disabled: m,
    "aria-expanded": b,
    "aria-controls": v.getRegionId(g),
    id: v.getControlId(g),
    onKeyDown: gs({
      siblingSelector: "[data-accordion-control]",
      parentSelector: "[data-accordion]",
      activateOnFocus: !1,
      loop: v.loop,
      orientation: "vertical",
      onKeyDown: u
    }),
    ...h,
    children: [
      /* @__PURE__ */ c.jsx(oe, {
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
      /* @__PURE__ */ c.jsx("span", {
        ...v.getStyles("label", {
          classNames: t,
          styles: r
        }),
        children: d
      }),
      i && /* @__PURE__ */ c.jsx(oe, {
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
  return w ? /* @__PURE__ */ c.jsx(C, {
    ...v.getStyles("itemTitle", {
      classNames: t,
      styles: r
    }),
    children: S
  }) : S;
});
Al.displayName = "@mantine/core/AccordionControl";
Al.classes = ys;
const Il = le((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, value: a, mod: i, ...l } = X("AccordionItem", null, e), u = Ml();
  return /* @__PURE__ */ c.jsx(B0, {
    value: { value: a },
    children: /* @__PURE__ */ c.jsx(oe, {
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
Il.displayName = "@mantine/core/AccordionItem";
Il.classes = ys;
const Dl = le((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: a, keepMounted: i, keepMountedMode: l, ...u } = X("AccordionPanel", null, e), { value: d } = ym(), m = Ml();
  return /* @__PURE__ */ c.jsx(fp, {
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
Dl.displayName = "@mantine/core/AccordionPanel";
Dl.classes = ys;
const V0 = {
  multiple: !1,
  loop: !0,
  disableChevronRotation: !1,
  disableCollapse: !1,
  chevronPosition: "right",
  variant: "default",
  chevronSize: "auto",
  chevronIconSize: 16,
  keepMountedMode: "activity"
}, bm = Fe((e, { transitionDuration: t, chevronSize: n, radius: o }) => ({ root: {
  "--accordion-transition-duration": t === void 0 ? void 0 : `${t}ms`,
  "--accordion-chevron-size": n === void 0 ? void 0 : De(n),
  "--accordion-radius": o === void 0 ? void 0 : wt(o)
} })), Oe = po((e) => {
  const t = X("Accordion", V0, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, children: l, multiple: u, value: d, defaultValue: m, onChange: f, id: h, loop: g, transitionDuration: v, disableChevronRotation: b, disableCollapse: w, chevronPosition: C, chevronSize: S, order: k, chevron: E, variant: T, radius: D, chevronIconSize: x, attributes: M, keepMounted: O, keepMountedMode: _, ...B } = t, F = Ct(h), [L, V] = Ue({
    value: d,
    defaultValue: m,
    finalValue: u ? [] : null,
    onChange: f
  }), A = ($) => Array.isArray(L) ? L.includes($) : $ === L, N = ($) => {
    if (!Array.isArray(L) && w && $ === L) return;
    const I = Array.isArray(L) ? L.includes($) ? L.filter((z) => z !== $) : [...L, $] : $ === L ? null : $;
    V(I);
  }, P = Ne({
    name: "Accordion",
    classes: ys,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: M,
    vars: i,
    varsResolver: bm
  });
  return /* @__PURE__ */ c.jsx(z0, {
    value: {
      isItemActive: A,
      onChange: N,
      getControlId: da(`${F}-control`, "Accordion.Item component was rendered with invalid value or without value"),
      getRegionId: da(`${F}-panel`, "Accordion.Item component was rendered with invalid value or without value"),
      chevron: E === null ? null : E || /* @__PURE__ */ c.jsx(Ka, { size: x }),
      transitionDuration: v,
      disableChevronRotation: b,
      chevronPosition: C,
      order: k,
      loop: g,
      getStyles: P,
      variant: T,
      unstyled: a,
      keepMounted: O,
      keepMountedMode: _
    },
    children: /* @__PURE__ */ c.jsx(oe, {
      ...P("root"),
      id: F,
      ...B,
      variant: T,
      "data-accordion": !0,
      children: l
    })
  });
});
Oe.classes = ys;
Oe.varsResolver = bm;
Oe.displayName = "@mantine/core/Accordion";
Oe.Item = Il;
Oe.Panel = Dl;
Oe.Control = Al;
Oe.Chevron = Ka;
var wm = {
  root: "m_66836ed3",
  wrapper: "m_a5d60502",
  body: "m_667c2793",
  title: "m_6a03f287",
  label: "m_698f4f23",
  icon: "m_667f2a6a",
  message: "m_7fa78076",
  closeButton: "m_87f54839"
};
const xm = Fe((e, { radius: t, color: n, variant: o, autoContrast: r }) => {
  const s = e.variantColorResolver({
    color: n || e.primaryColor,
    theme: e,
    variant: o || "light",
    autoContrast: r
  });
  return { root: {
    "--alert-radius": t === void 0 ? void 0 : wt(t),
    "--alert-bg": n || o ? s.background : void 0,
    "--alert-color": s.color,
    "--alert-bd": n || o ? s.border : void 0
  } };
}), Ga = le((e) => {
  const t = X("Alert", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, radius: l, color: u, title: d, children: m, id: f, icon: h, withCloseButton: g, onClose: v, closeButtonLabel: b, variant: w, autoContrast: C, role: S, attributes: k, ...E } = t, T = Ne({
    name: "Alert",
    classes: wm,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: k,
    vars: i,
    varsResolver: xm
  }), D = Ct(f), x = d && `${D}-title` || void 0, M = `${D}-body`;
  return /* @__PURE__ */ c.jsx(oe, {
    id: D,
    ...T("root", { variant: w }),
    variant: w,
    ...E,
    role: S || "alert",
    "aria-describedby": m ? M : void 0,
    "aria-labelledby": d ? x : void 0,
    children: /* @__PURE__ */ c.jsxs("div", {
      ...T("wrapper"),
      children: [
        h && /* @__PURE__ */ c.jsx("div", {
          ...T("icon"),
          children: h
        }),
        /* @__PURE__ */ c.jsxs("div", {
          ...T("body"),
          children: [d && /* @__PURE__ */ c.jsx("div", {
            ...T("title"),
            "data-with-close-button": g || void 0,
            children: /* @__PURE__ */ c.jsx("span", {
              id: x,
              ...T("label"),
              children: d
            })
          }), m && /* @__PURE__ */ c.jsx("div", {
            id: M,
            ...T("message"),
            "data-variant": w,
            children: m
          })]
        }),
        g && /* @__PURE__ */ c.jsx(Ma, {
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
Ga.classes = wm;
Ga.varsResolver = xm;
Ga.displayName = "@mantine/core/Alert";
function Sm(e) {
  return typeof e == "string" ? {
    value: e,
    label: e
  } : typeof e == "object" && "value" in e && !("label" in e) ? {
    value: e.value,
    label: `${e.value}`,
    disabled: e.disabled
  } : typeof e == "object" && "group" in e ? {
    group: e.group,
    items: e.items.map((t) => Sm(t))
  } : typeof e == "number" || typeof e == "bigint" || typeof e == "boolean" ? {
    value: e,
    label: `${e}`
  } : e;
}
function Cm(e) {
  return e ? e.map((t) => Sm(t)) : [];
}
function jm(e) {
  return e.reduce((t, n) => "group" in n ? {
    ...t,
    ...jm(n.items)
  } : (t[`${n.value}`] = n, t), {});
}
var yt = {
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
const H0 = { error: null }, km = Fe((e, { size: t, color: n }) => ({ chevron: {
  "--combobox-chevron-size": We(t, "combobox-chevron-size"),
  "--combobox-chevron-color": n ? ot(n, e) : void 0
} })), bs = le((e) => {
  const t = X("ComboboxChevron", H0, e), { size: n, error: o, style: r, className: s, classNames: a, styles: i, unstyled: l, vars: u, attributes: d, mod: m, ...f } = t, h = Ne({
    name: "ComboboxChevron",
    classes: yt,
    props: t,
    style: r,
    className: s,
    classNames: a,
    styles: i,
    unstyled: l,
    vars: u,
    varsResolver: km,
    attributes: d,
    rootSelector: "chevron"
  });
  return /* @__PURE__ */ c.jsx(oe, {
    component: "svg",
    ...f,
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
    children: /* @__PURE__ */ c.jsx("path", {
      d: "M4.93179 5.43179C4.75605 5.60753 4.75605 5.89245 4.93179 6.06819C5.10753 6.24392 5.39245 6.24392 5.56819 6.06819L7.49999 4.13638L9.43179 6.06819C9.60753 6.24392 9.89245 6.24392 10.0682 6.06819C10.2439 5.89245 10.2439 5.60753 10.0682 5.43179L7.81819 3.18179C7.73379 3.0974 7.61933 3.04999 7.49999 3.04999C7.38064 3.04999 7.26618 3.0974 7.18179 3.18179L4.93179 5.43179ZM10.0682 9.56819C10.2439 9.39245 10.2439 9.10753 10.0682 8.93179C9.89245 8.75606 9.60753 8.75606 9.43179 8.93179L7.49999 10.8636L5.56819 8.93179C5.39245 8.75606 5.10753 8.75606 4.93179 8.93179C4.75605 9.10753 4.75605 9.39245 4.93179 9.56819L7.18179 11.8182C7.35753 11.9939 7.64245 11.9939 7.81819 11.8182L10.0682 9.56819Z",
      fill: "currentColor",
      fillRule: "evenodd",
      clipRule: "evenodd"
    })
  });
});
bs.classes = yt;
bs.varsResolver = km;
bs.displayName = "@mantine/core/ComboboxChevron";
const [q0, Ot] = tn("Combobox component was not found in tree");
function Em({ onMouseDown: e, onClick: t, onClear: n, ...o }) {
  return /* @__PURE__ */ c.jsx(It.ClearButton, {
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
Em.displayName = "@mantine/core/ComboboxClearButton";
const Ll = le((e) => {
  const { classNames: t, styles: n, className: o, style: r, hidden: s, ...a } = X("ComboboxDropdown", null, e), i = Ot();
  return /* @__PURE__ */ c.jsx(_e.Dropdown, {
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
Ll.classes = yt;
Ll.displayName = "@mantine/core/ComboboxDropdown";
const W0 = { refProp: "ref" }, Rm = le((e) => {
  const { children: t, refProp: n, ref: o } = X("ComboboxDropdownTarget", W0, e);
  if (Ot(), !ol(t)) throw new Error("Combobox.DropdownTarget component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  return /* @__PURE__ */ c.jsx(_e.Target, {
    ref: o,
    refProp: n,
    children: t
  });
});
Rm.displayName = "@mantine/core/ComboboxDropdownTarget";
const Ol = le((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = X("ComboboxEmpty", null, e), i = Ot();
  return /* @__PURE__ */ c.jsx(oe, {
    ...i.getStyles("empty", {
      className: n,
      classNames: t,
      styles: r,
      style: o
    }),
    ...a
  });
});
Ol.classes = yt;
Ol.displayName = "@mantine/core/ComboboxEmpty";
function $l({ onKeyDown: e, onClick: t, withKeyboardNavigation: n, withAriaAttributes: o, withExpandedAttribute: r, targetType: s, autoComplete: a }) {
  const i = Ot(), [l, u] = p.useState(null), d = (h) => {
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
      "aria-activedescendant": i.store.dropdownOpened && l || void 0,
      autoComplete: a,
      "data-expanded": i.store.dropdownOpened || void 0,
      "data-mantine-stop-propagation": i.store.dropdownOpened || void 0
    } : {},
    onKeyDown: d,
    onClick: (h) => {
      s === "button" && h.currentTarget.focus(), t?.(h);
    }
  };
}
const U0 = {
  refProp: "ref",
  targetType: "input",
  withKeyboardNavigation: !0,
  withAriaAttributes: !0,
  withExpandedAttribute: !1,
  autoComplete: "off"
}, Nm = le((e) => {
  const { children: t, refProp: n, withKeyboardNavigation: o, withAriaAttributes: r, withExpandedAttribute: s, targetType: a, autoComplete: i, ref: l, ...u } = X("ComboboxEventsTarget", U0, e), d = In(t);
  if (!d) throw new Error("Combobox.EventsTarget component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const m = Ot(), f = $l({
    targetType: a,
    withAriaAttributes: r,
    withKeyboardNavigation: o,
    withExpandedAttribute: s,
    onKeyDown: d.props.onKeyDown,
    onClick: d.props.onClick,
    autoComplete: i
  });
  return p.cloneElement(d, {
    ...f,
    ...u,
    [n]: Le(l, m.store.targetRef, Ia(d))
  });
});
Nm.displayName = "@mantine/core/ComboboxEventsTarget";
const _l = le((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = X("ComboboxFooter", null, e), i = Ot();
  return /* @__PURE__ */ c.jsx(oe, {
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
_l.classes = yt;
_l.displayName = "@mantine/core/ComboboxFooter";
const Fl = le((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: a, label: i, id: l, ...u } = X("ComboboxGroup", null, e), d = Ot(), m = Ct(l), f = i != null && i !== !1 && i !== "";
  return /* @__PURE__ */ c.jsxs(oe, {
    role: "group",
    "aria-labelledby": f ? m : void 0,
    ...d.getStyles("group", {
      className: n,
      classNames: t,
      style: o,
      styles: r
    }),
    ...u,
    children: [f && /* @__PURE__ */ c.jsx("div", {
      id: m,
      ...d.getStyles("groupLabel", {
        classNames: t,
        styles: r
      }),
      children: i
    }), a]
  });
});
Fl.classes = yt;
Fl.displayName = "@mantine/core/ComboboxGroup";
const zl = le((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = X("ComboboxHeader", null, e), i = Ot();
  return /* @__PURE__ */ c.jsx(oe, {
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
zl.classes = yt;
zl.displayName = "@mantine/core/ComboboxHeader";
function Pm({ value: e, valuesDivider: t = ",", ...n }) {
  return /* @__PURE__ */ c.jsx("input", {
    type: "hidden",
    value: Array.isArray(e) ? e.join(t) : e ? `${e}` : "",
    ...n
  });
}
Pm.displayName = "@mantine/core/ComboboxHiddenInput";
const Bl = le((e) => {
  const t = X("ComboboxOption", null, e), { classNames: n, className: o, style: r, styles: s, vars: a, onClick: i, id: l, active: u, onMouseDown: d, onMouseOver: m, disabled: f, selected: h, mod: g, ...v } = t, b = Ot(), w = p.useId(), C = l || w;
  return /* @__PURE__ */ c.jsx(oe, {
    ...b.getStyles("option", {
      className: o,
      classNames: n,
      styles: s,
      style: r
    }),
    ...v,
    id: C,
    mod: [
      "combobox-option",
      {
        "combobox-active": u,
        "combobox-disabled": f,
        "combobox-selected": h
      },
      g
    ],
    role: "option",
    onClick: (S) => {
      f ? S.preventDefault() : (b.onOptionSubmit?.(t.value, t), i?.(S));
    },
    onMouseDown: (S) => {
      S.preventDefault(), d?.(S);
    },
    onMouseOver: (S) => {
      b.resetSelectionOnOptionHover && b.store.resetSelectedOption(), m?.(S);
    }
  });
});
Bl.classes = yt;
Bl.displayName = "@mantine/core/ComboboxOption";
const Vl = le((e) => {
  const { classNames: t, className: n, style: o, styles: r, id: s, onMouseDown: a, labelledBy: i, ...l } = X("ComboboxOptions", null, e), u = Ot(), d = Ct(s);
  return p.useEffect(() => {
    u.store.setListId(d);
  }, [d]), /* @__PURE__ */ c.jsx(oe, {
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
Vl.classes = yt;
Vl.displayName = "@mantine/core/ComboboxOptions";
const K0 = {
  withAriaAttributes: !0,
  withKeyboardNavigation: !0
}, Hl = le((e) => {
  const { classNames: t, styles: n, unstyled: o, vars: r, withAriaAttributes: s, onKeyDown: a, onClick: i, withKeyboardNavigation: l, size: u, ref: d, ...m } = X("ComboboxSearch", K0, e), f = Ot(), h = f.getStyles("search"), g = $l({
    targetType: "input",
    withAriaAttributes: s,
    withKeyboardNavigation: l,
    withExpandedAttribute: !1,
    onKeyDown: a,
    onClick: i,
    autoComplete: "off"
  });
  return /* @__PURE__ */ c.jsx(It, {
    ref: Le(d, f.store.searchRef),
    classNames: [{ input: h.className }, t],
    styles: [{ input: h.style }, n],
    size: u || f.size,
    ...g,
    ...m,
    __staticSelector: "Combobox"
  });
});
Hl.classes = yt;
Hl.displayName = "@mantine/core/ComboboxSearch";
const G0 = {
  refProp: "ref",
  targetType: "input",
  withKeyboardNavigation: !0,
  withAriaAttributes: !0,
  withExpandedAttribute: !1,
  autoComplete: "off"
}, Tm = le((e) => {
  const { children: t, refProp: n, withKeyboardNavigation: o, withAriaAttributes: r, withExpandedAttribute: s, targetType: a, autoComplete: i, ref: l, ...u } = X("ComboboxTarget", G0, e), d = In(t);
  if (!d) throw new Error("Combobox.Target component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const m = Ot(), f = $l({
    targetType: a,
    withAriaAttributes: r,
    withKeyboardNavigation: o,
    withExpandedAttribute: s,
    onKeyDown: d.props.onKeyDown,
    onClick: d.props.onClick,
    autoComplete: i
  }), h = p.cloneElement(d, {
    ...f,
    ...u
  });
  return /* @__PURE__ */ c.jsx(_e.Target, {
    refProp: n,
    ref: Le(l, m.store.targetRef),
    children: h
  });
});
Tm.displayName = "@mantine/core/ComboboxTarget";
function Y0(e, t, n) {
  for (let o = e - 1; o >= 0; o -= 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  if (n) {
    for (let o = t.length - 1; o > -1; o -= 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  }
  return e;
}
function X0(e, t, n) {
  for (let o = e + 1; o < t.length; o += 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  if (n) {
    for (let o = 0; o < t.length; o += 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  }
  return e;
}
function J0(e) {
  for (let t = 0; t < e.length; t += 1) if (!e[t].hasAttribute("data-combobox-disabled")) return t;
  return -1;
}
function ql({ defaultOpened: e, opened: t, onOpenedChange: n, onDropdownClose: o, onDropdownOpen: r, loop: s = !0, scrollBehavior: a = "instant" } = {}) {
  const [i, l] = Ue({
    value: t,
    defaultValue: e,
    finalValue: !1,
    onChange: n
  }), u = p.useRef(null), d = p.useRef(-1), m = p.useRef(null), f = p.useRef(null), h = p.useRef(-1), g = p.useRef(-1), v = p.useRef(-1), b = p.useCallback((A = "unknown") => {
    i || (l(!0), r?.(A));
  }, [
    l,
    r,
    i
  ]), w = p.useCallback((A = "unknown") => {
    i && (l(!1), o?.(A));
  }, [
    l,
    o,
    i
  ]), C = p.useCallback((A = "unknown") => {
    i ? w(A) : b(A);
  }, [
    w,
    b,
    i
  ]), S = p.useCallback(() => {
    const A = an(f.current);
    Ys(`#${u.current} [data-combobox-selected]`, A)?.removeAttribute("data-combobox-selected");
  }, []), k = p.useCallback((A) => {
    const N = an(f.current), P = Ys(`#${u.current}`, N), $ = P ? wn("[data-combobox-option]", P) : null;
    if (!$) return null;
    const I = A >= $.length ? 0 : A < 0 ? $.length - 1 : A;
    return d.current = I, $?.[I] && !$[I].hasAttribute("data-combobox-disabled") ? (S(), $[I].setAttribute("data-combobox-selected", "true"), $[I].scrollIntoView({
      block: "nearest",
      behavior: a
    }), $[I].id) : null;
  }, [a, S]), E = p.useCallback(() => {
    const A = an(f.current), N = Ys(`#${u.current} [data-combobox-active]`, A);
    if (N) {
      const P = wn(`#${u.current} [data-combobox-option]`, A).findIndex(($) => $ === N);
      return k(P);
    }
    return k(0);
  }, [k]), T = p.useCallback(() => {
    const A = an(f.current), N = wn(`#${u.current} [data-combobox-option]`, A);
    return k(X0(d.current, N, s));
  }, [k, s]), D = p.useCallback(() => {
    const A = an(f.current), N = wn(`#${u.current} [data-combobox-option]`, A);
    return k(Y0(d.current, N, s));
  }, [k, s]), x = p.useCallback(() => {
    const A = an(f.current), N = wn(`#${u.current} [data-combobox-option]`, A);
    return k(J0(N));
  }, [k]), M = p.useCallback((A = "selected", N) => {
    if (typeof A == "number") {
      d.current = A;
      const P = an(f.current), $ = wn(`#${u.current} [data-combobox-option]`, P);
      N?.scrollIntoView && $[A]?.scrollIntoView({
        block: "nearest",
        behavior: a
      });
      return;
    }
    v.current = window.setTimeout(() => {
      const P = an(f.current), $ = wn(`#${u.current} [data-combobox-option]`, P), I = $.findIndex((z) => z.hasAttribute(`data-combobox-${A}`));
      d.current = I, N?.scrollIntoView && $[I]?.scrollIntoView({
        block: "nearest",
        behavior: a
      });
    }, 0);
  }, []), O = p.useCallback(() => {
    d.current = -1, S();
  }, [S]), _ = p.useCallback(() => {
    const A = an(f.current);
    wn(`#${u.current} [data-combobox-option]`, A)?.[d.current]?.click();
  }, []), B = p.useCallback((A) => {
    u.current = A;
  }, []), F = p.useCallback(() => {
    h.current = window.setTimeout(() => m.current?.focus(), 0);
  }, []), L = p.useCallback(() => {
    g.current = window.setTimeout(() => f.current?.focus(), 0);
  }, []), V = p.useCallback(() => d.current, []);
  return p.useEffect(() => () => {
    window.clearTimeout(h.current), window.clearTimeout(g.current), window.clearTimeout(v.current);
  }, []), {
    dropdownOpened: i,
    openDropdown: b,
    closeDropdown: w,
    toggleDropdown: C,
    selectedOptionIndex: d.current,
    getSelectedOptionIndex: V,
    selectOption: k,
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
    targetRef: f,
    focusTarget: L
  };
}
const Z0 = {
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
}, Mm = Fe((e, { size: t, dropdownPadding: n }) => ({
  options: {
    "--combobox-option-fz": ua(t),
    "--combobox-option-padding": We(t, "combobox-option-padding")
  },
  dropdown: {
    "--combobox-padding": n === void 0 ? void 0 : De(n),
    "--combobox-option-fz": ua(t),
    "--combobox-option-padding": We(t, "combobox-option-padding")
  }
})), Ee = (e) => {
  const t = X("Combobox", Z0, e), { classNames: n, styles: o, unstyled: r, children: s, store: a, vars: i, onOptionSubmit: l, onClose: u, size: d, dropdownPadding: m, resetSelectionOnOptionHover: f, __staticSelector: h, readOnly: g, attributes: v, floatingHeight: b, middlewares: w, ...C } = t, S = b === "viewport" ? {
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
  } : w, k = ql(), E = a || k, T = Ne({
    name: h || "Combobox",
    classes: yt,
    props: t,
    classNames: n,
    styles: o,
    unstyled: r,
    attributes: v,
    vars: i,
    varsResolver: Mm
  }), D = () => {
    u?.(), E.closeDropdown();
  };
  return /* @__PURE__ */ c.jsx(q0, {
    value: {
      getStyles: T,
      store: E,
      onOptionSubmit: l,
      size: d,
      resetSelectionOnOptionHover: f,
      readOnly: g,
      floatingHeight: b
    },
    children: /* @__PURE__ */ c.jsx(_e, {
      opened: E.dropdownOpened,
      ...C,
      middlewares: S,
      onChange: (x) => !x && D(),
      withRoles: !1,
      unstyled: r,
      children: s
    })
  });
}, Q0 = (e) => e;
Ee.extend = Q0;
Ee.classes = yt;
Ee.varsResolver = Mm;
Ee.displayName = "@mantine/core/Combobox";
Ee.Target = Tm;
Ee.Dropdown = Ll;
Ee.Options = Vl;
Ee.Option = Bl;
Ee.Search = Hl;
Ee.Empty = Ol;
Ee.Chevron = bs;
Ee.Footer = _l;
Ee.Header = zl;
Ee.EventsTarget = Nm;
Ee.DropdownTarget = Rm;
Ee.Group = Fl;
Ee.ClearButton = Em;
Ee.HiddenInput = Pm;
function Am({ children: e, role: t }) {
  const n = p.use(ob);
  return n ? /* @__PURE__ */ c.jsx("div", {
    role: t,
    "aria-labelledby": n.labelId,
    "aria-describedby": n.describedBy,
    children: e
  }) : /* @__PURE__ */ c.jsx(c.Fragment, { children: e });
}
const Wl = p.createContext(null), eS = { hiddenInputValuesSeparator: "," }, Ul = po(((e) => {
  const { value: t, defaultValue: n, onChange: o, size: r, wrapperProps: s, children: a, readOnly: i, name: l, hiddenInputValuesSeparator: u, hiddenInputProps: d, maxSelectedValues: m, disabled: f, ...h } = X("CheckboxGroup", eS, e), [g, v] = Ue({
    value: t,
    defaultValue: n,
    finalValue: [],
    onChange: o
  }), b = (S) => {
    const k = typeof S == "string" ? S : S.currentTarget.value;
    if (i) return;
    const E = g.includes(k);
    !E && m && g.length >= m || v(E ? g.filter((T) => T !== k) : [...g, k]);
  }, w = (S) => {
    if (f) return !0;
    if (!m) return !1;
    const k = g.includes(S), E = g.length >= m;
    return !k && E;
  }, C = g.join(u);
  return /* @__PURE__ */ c.jsx(Wl, {
    value: {
      value: g,
      onChange: b,
      size: r,
      isDisabled: w
    },
    children: /* @__PURE__ */ c.jsxs(It.Wrapper, {
      size: r,
      ...s,
      ...h,
      labelElement: "div",
      __staticSelector: "CheckboxGroup",
      children: [/* @__PURE__ */ c.jsx(Am, {
        role: "group",
        children: a
      }), /* @__PURE__ */ c.jsx("input", {
        type: "hidden",
        name: l,
        value: C,
        ...d
      })]
    })
  });
}));
Ul.classes = It.Wrapper.classes;
Ul.displayName = "@mantine/core/CheckboxGroup";
var Im = { card: "m_26775b0a" };
const Dm = p.createContext(null), tS = { withBorder: !0 }, Lm = Fe((e, { radius: t }) => ({ card: { "--card-radius": wt(t) } })), Ya = le((e) => {
  const t = X("CheckboxCard", tS, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, checked: l, mod: u, withBorder: d, value: m, onClick: f, defaultChecked: h, onChange: g, indeterminate: v, attributes: b, ...w } = t, C = Ne({
    name: "CheckboxCard",
    classes: Im,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: b,
    vars: i,
    varsResolver: Lm,
    rootSelector: "card"
  }), S = p.use(Wl), k = typeof l == "boolean" ? l : S ? S.value.includes(m || "") : void 0, [E, T] = Ue({
    value: k,
    defaultValue: h,
    finalValue: !1,
    onChange: g
  });
  return /* @__PURE__ */ c.jsx(Dm, {
    value: {
      checked: E,
      indeterminate: v
    },
    children: /* @__PURE__ */ c.jsx(Vt, {
      mod: [{
        "with-border": d,
        checked: E,
        indeterminate: v
      }, u],
      ...C("card"),
      ...w,
      role: "checkbox",
      "aria-checked": v ? "mixed" : E,
      onClick: (D) => {
        f?.(D), S?.onChange(m || ""), T(!E);
      }
    })
  });
});
Ya.displayName = "@mantine/core/CheckboxCard";
Ya.classes = Im;
Ya.varsResolver = Lm;
function Xa({ size: e, style: t, ...n }) {
  const o = e !== void 0 ? {
    width: De(e),
    height: De(e),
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
function Om({ indeterminate: e, ...t }) {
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
  }) : /* @__PURE__ */ c.jsx(Xa, { ...t });
}
var $m = {
  indicator: "m_5e5256ee",
  icon: "m_1b1c543a",
  "indicator--outline": "m_76e20374"
};
const nS = {
  icon: Om,
  variant: "filled",
  radius: "sm"
}, _m = Fe((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = Lo({
    color: n || e.primaryColor,
    theme: e
  }), l = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { indicator: {
    "--checkbox-size": We(o, "checkbox-size"),
    "--checkbox-radius": t === void 0 ? void 0 : wt(t),
    "--checkbox-color": s === "outline" ? l : ot(n, e),
    "--checkbox-icon-color": r ? ot(r, e) : vs(a, e) ? Rr({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), Ja = le((e) => {
  const t = X("CheckboxIndicator", nS, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, icon: l, indeterminate: u, radius: d, color: m, iconColor: f, autoContrast: h, checked: g, mod: v, variant: b, disabled: w, attributes: C, ...S } = t, k = Ne({
    name: "CheckboxIndicator",
    classes: $m,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: C,
    vars: i,
    varsResolver: _m,
    rootSelector: "indicator"
  }), E = p.use(Dm), T = typeof u == "boolean" ? u : E?.indeterminate, D = typeof g == "boolean" || typeof u == "boolean" ? g || u : E?.checked || E?.indeterminate || !1;
  return /* @__PURE__ */ c.jsx(oe, {
    ...k("indicator", { variant: b }),
    variant: b,
    mod: [{
      checked: D,
      disabled: w
    }, v],
    ...S,
    children: /* @__PURE__ */ c.jsx(l, {
      indeterminate: T,
      ...k("icon")
    })
  });
});
Ja.displayName = "@mantine/core/CheckboxIndicator";
Ja.classes = $m;
Ja.varsResolver = _m;
var Fm = {
  root: "m_5f75b09e",
  body: "m_5f6e695e",
  labelWrapper: "m_d3ea56bb",
  label: "m_8ee546b8",
  description: "m_328f68c0",
  error: "m_8e8a99cc"
};
const oS = Fm;
function Kl({ __staticSelector: e, __stylesApiProps: t, className: n, classNames: o, styles: r, unstyled: s, children: a, label: i, description: l, id: u, disabled: d, error: m, size: f, labelPosition: h = "left", bodyElement: g = "div", labelElement: v = "label", variant: b, style: w, vars: C, mod: S, attributes: k, ...E }) {
  const T = Ne({
    name: e,
    props: t,
    className: n,
    style: w,
    classes: Fm,
    classNames: o,
    styles: r,
    unstyled: s,
    attributes: k
  }), D = l ? `${u}-description` : void 0, x = m && typeof m != "boolean" ? `${u}-error` : void 0;
  return /* @__PURE__ */ c.jsx(oe, {
    ...T("root"),
    __vars: {
      "--label-fz": ua(f),
      "--label-lh": We(f, "label-lh")
    },
    mod: [{ "label-position": h }, S],
    variant: b,
    size: f,
    ...E,
    children: /* @__PURE__ */ c.jsxs(oe, {
      component: g,
      htmlFor: g === "label" ? u : void 0,
      ...T("body"),
      children: [a, /* @__PURE__ */ c.jsxs("div", {
        ...T("labelWrapper"),
        "data-disabled": d || void 0,
        children: [
          i && /* @__PURE__ */ c.jsx(oe, {
            component: v,
            htmlFor: v === "label" ? u : void 0,
            ...T("label"),
            "data-disabled": d || void 0,
            children: i
          }),
          l && /* @__PURE__ */ c.jsx(It.Description, {
            id: D,
            size: f,
            __inheritStyles: !1,
            ...T("description"),
            children: l
          }),
          m && typeof m != "boolean" && /* @__PURE__ */ c.jsx(It.Error, {
            id: x,
            size: f,
            __inheritStyles: !1,
            ...T("error"),
            children: m
          })
        ]
      })]
    })
  });
}
Kl.displayName = "@mantine/core/InlineInput";
var zm = {
  root: "m_bf2d988c",
  inner: "m_26062bec",
  input: "m_26063560",
  icon: "m_bf295423",
  "input--outline": "m_215c4542"
};
const rS = {
  labelPosition: "right",
  icon: Om,
  withErrorStyles: !0,
  variant: "filled",
  radius: "sm"
}, Bm = Fe((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = Lo({
    color: n || e.primaryColor,
    theme: e
  }), l = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { root: {
    "--checkbox-size": We(o, "checkbox-size"),
    "--checkbox-radius": t === void 0 ? void 0 : wt(t),
    "--checkbox-color": s === "outline" ? l : ot(n, e),
    "--checkbox-icon-color": r ? ot(r, e) : vs(a, e) ? Rr({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), vn = le((e) => {
  const t = X("Checkbox", rS, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, color: l, label: u, id: d, size: m, radius: f, wrapperProps: h, checked: g, labelPosition: v, description: b, error: w, disabled: C, variant: S, indeterminate: k, icon: E, rootRef: T, iconColor: D, onChange: x, autoContrast: M, mod: O, attributes: _, readOnly: B, onClick: F, withErrorStyles: L, ref: V, ...A } = t, N = p.useRef(null), P = p.use(Wl), $ = m || P?.size, I = Ne({
    name: "Checkbox",
    props: t,
    classes: zm,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: _,
    vars: i,
    varsResolver: Bm
  }), { styleProps: z, rest: H } = np(A), q = Ct(d), G = [
    b ? `${q}-description` : void 0,
    w && typeof w != "boolean" ? `${q}-error` : void 0,
    H["aria-describedby"]
  ].filter(Boolean).join(" ") || void 0, re = {
    checked: P?.value.includes(H.value) ?? g,
    onChange: (Q) => {
      B || (P?.onChange(Q), x?.(Q));
    }
  }, se = P?.isDisabled?.(H.value) ?? !1, te = C || se;
  return p.useEffect(() => {
    N.current && (N.current.indeterminate = k || !1, k ? N.current.setAttribute("data-indeterminate", "true") : N.current.removeAttribute("data-indeterminate"));
  }, [k]), /* @__PURE__ */ c.jsx(Kl, {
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
    children: /* @__PURE__ */ c.jsxs(oe, {
      ...I("inner"),
      mod: { labelPosition: v },
      children: [/* @__PURE__ */ c.jsx(oe, {
        component: "input",
        id: q,
        ref: Le(N, V),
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
      }), /* @__PURE__ */ c.jsx(E, {
        indeterminate: k,
        ...I("icon")
      })]
    })
  });
});
vn.classes = {
  ...zm,
  ...oS
};
vn.varsResolver = Bm;
vn.displayName = "@mantine/core/Checkbox";
vn.Group = Ul;
vn.Indicator = Ja;
vn.Card = Ya;
function Zr(e) {
  return "group" in e;
}
function Vm({ options: e, search: t, limit: n }) {
  const o = t.trim().toLowerCase(), r = [];
  for (let s = 0; s < e.length; s += 1) {
    const a = e[s];
    if (r.length === n) return r;
    Zr(a) && r.push({
      group: a.group,
      items: Vm({
        options: a.items,
        search: t,
        limit: n - r.length
      })
    }), Zr(a) || a.label.toLowerCase().includes(o) && r.push(a);
  }
  return r;
}
function sS(e) {
  if (e.length === 0) return !0;
  for (const t of e)
    if (!("group" in t) || t.items.length > 0) return !1;
  return !0;
}
function Hm(e, t = /* @__PURE__ */ new Set()) {
  if (Array.isArray(e))
    for (const n of e) if (Zr(n)) Hm(n.items, t);
    else {
      if (typeof n.value > "u") throw new Error("[@mantine/core] Each option must have value property");
      if (t.has(n.value)) throw new Error(`[@mantine/core] Duplicate options are not supported. Option with value "${n.value}" was provided more than once`);
      t.add(n.value);
    }
}
function aS(e, t) {
  return Array.isArray(e) ? e.includes(t) : e === t;
}
function qm({ data: e, withCheckIcon: t, withAlignedLabels: n, value: o, checkIconPosition: r, unstyled: s, renderOption: a }) {
  if (!Zr(e)) {
    const l = aS(o, e.value), u = t && (l ? /* @__PURE__ */ c.jsx(Xa, { className: yt.optionsDropdownCheckIcon }) : n ? /* @__PURE__ */ c.jsx("div", { className: yt.optionsDropdownCheckPlaceholder }) : null), d = /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
      r === "left" && u,
      /* @__PURE__ */ c.jsx("span", { children: e.label }),
      r === "right" && u
    ] });
    return /* @__PURE__ */ c.jsx(Ee.Option, {
      value: e.value,
      disabled: e.disabled,
      className: mn({ [yt.optionsDropdownOption]: !s }),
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
  const i = e.items.map((l) => /* @__PURE__ */ c.jsx(qm, {
    data: l,
    value: o,
    unstyled: s,
    withCheckIcon: t,
    withAlignedLabels: n,
    checkIconPosition: r,
    renderOption: a
  }, `${l.value}`));
  return /* @__PURE__ */ c.jsx(Ee.Group, {
    label: e.group,
    children: i
  });
}
function iS({ data: e, hidden: t, hiddenWhenEmpty: n, filter: o, search: r, limit: s, maxDropdownHeight: a, floatingHeight: i, withScrollArea: l = !0, filterOptions: u = !0, withCheckIcon: d = !1, withAlignedLabels: m = !1, value: f, checkIconPosition: h, nothingFoundMessage: g, unstyled: v, labelId: b, renderOption: w, scrollAreaProps: C, "aria-label": S }) {
  const k = Ot();
  Hm(e);
  const E = typeof r == "string" ? (o || Vm)({
    options: e,
    search: u ? r : "",
    limit: s ?? 1 / 0
  }) : e, T = sS(E), D = E.map((x, M) => /* @__PURE__ */ c.jsx(qm, {
    data: x,
    withCheckIcon: d,
    withAlignedLabels: m,
    value: f,
    checkIconPosition: h,
    unstyled: v,
    renderOption: w
  }, Zr(x) ? `group-${typeof x.group == "string" ? x.group : M}` : `${x.value}`));
  return /* @__PURE__ */ c.jsx(Ee.Dropdown, {
    hidden: t || n && T,
    "data-composed": !0,
    children: /* @__PURE__ */ c.jsxs(Ee.Options, {
      labelledBy: b,
      "aria-label": S,
      children: [l ? /* @__PURE__ */ c.jsx(mo.Autosize, {
        mah: (i ?? k.floatingHeight) === "viewport" ? "var(--combobox-floating-options-max-height)" : a ?? 220,
        type: "scroll",
        scrollbarSize: "var(--combobox-padding)",
        offsetScrollbars: "y",
        ...C,
        children: D
      }) : D, T && g && /* @__PURE__ */ c.jsx(Ee.Empty, { children: g })]
    })
  });
}
function cS(e) {
  const t = e.currentTarget;
  return an(t).activeElement !== t;
}
var Wm = {
  root: "m_de3d2490",
  colorOverlay: "m_862f3d1b",
  shadowOverlay: "m_98ae7f22",
  alphaOverlay: "m_95709ac0",
  childrenOverlay: "m_93e74e3"
};
const Dd = { withShadow: !0 }, Um = Fe((e, { radius: t, size: n }) => ({ root: {
  "--cs-radius": t === void 0 ? void 0 : wt(t),
  "--cs-size": De(n)
} })), Tr = Ta((e) => {
  const t = X("ColorSwatch", Dd, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, color: l, radius: u, withShadow: d, children: m, attributes: f, ...h } = X("ColorSwatch", Dd, t), g = Ne({
    name: "ColorSwatch",
    props: t,
    classes: Wm,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: f,
    vars: i,
    varsResolver: Um
  });
  return /* @__PURE__ */ c.jsxs(oe, {
    ...g("root", { focusable: !0 }),
    ...h,
    children: [
      /* @__PURE__ */ c.jsx("span", { ...g("alphaOverlay") }),
      d && /* @__PURE__ */ c.jsx("span", { ...g("shadowOverlay") }),
      /* @__PURE__ */ c.jsx("span", { ...g("colorOverlay", { style: { backgroundColor: l } }) }),
      /* @__PURE__ */ c.jsx("span", {
        ...g("childrenOverlay"),
        children: m
      })
    ]
  });
});
Tr.classes = Wm;
Tr.varsResolver = Um;
Tr.displayName = "@mantine/core/ColorSwatch";
function _t(e, t = 0, n = 10 ** t) {
  return Math.round(n * e) / n;
}
function lS({ h: e, s: t, l: n, a: o }) {
  const r = t * ((n < 50 ? n : 100 - n) / 100);
  return {
    h: e,
    s: r > 0 ? 2 * r / (n + r) * 100 : 0,
    v: n + r,
    a: o
  };
}
const uS = {
  grad: 360 / 400,
  turn: 360,
  rad: 360 / (Math.PI * 2)
};
function dS(e, t = "deg") {
  return Number(e) * (uS[t] || 1);
}
const fS = /hsla?\(?\s*(-?\d*\.?\d+)(deg|rad|grad|turn)?[,\s]+(-?\d*\.?\d+)%?[,\s]+(-?\d*\.?\d+)%?,?\s*[/\s]*(-?\d*\.?\d+)?(%)?\s*\)?/i;
function Ld(e) {
  const t = fS.exec(e);
  return t ? lS({
    h: dS(t[1], t[2]),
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
function Ec({ r: e, g: t, b: n, a: o }) {
  const r = Math.max(e, t, n), s = r - Math.min(e, t, n), a = s ? r === e ? (t - n) / s : r === t ? 2 + (n - e) / s : 4 + (e - t) / s : 0;
  return {
    h: _t(60 * (a < 0 ? a + 6 : a), 3),
    s: _t(r ? s / r * 100 : 0, 3),
    v: _t(r / 255 * 100, 3),
    a: o
  };
}
function Rc(e) {
  const t = e[0] === "#" ? e.slice(1) : e;
  return t.length === 3 ? Ec({
    r: parseInt(t[0] + t[0], 16),
    g: parseInt(t[1] + t[1], 16),
    b: parseInt(t[2] + t[2], 16),
    a: 1
  }) : Ec({
    r: parseInt(t.slice(0, 2), 16),
    g: parseInt(t.slice(2, 4), 16),
    b: parseInt(t.slice(4, 6), 16),
    a: 1
  });
}
function pS(e) {
  const t = e[0] === "#" ? e.slice(1) : e, n = (s) => _t(parseInt(s, 16) / 255, 3);
  if (t.length === 4) {
    const s = t.slice(0, 3), a = n(t[3] + t[3]);
    return {
      ...Rc(s),
      a
    };
  }
  const o = t.slice(0, 6), r = n(t.slice(6, 8));
  return {
    ...Rc(o),
    a: r
  };
}
const mS = /rgba?\(?\s*(-?\d*\.?\d+)(%)?[,\s]+(-?\d*\.?\d+)(%)?[,\s]+(-?\d*\.?\d+)(%)?,?\s*[/\s]*(-?\d*\.?\d+)?(%)?\s*\)?/i;
function Od(e) {
  const t = mS.exec(e);
  return t ? Ec({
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
const Km = {
  hex: /^#?([0-9A-F]{3}){1,2}$/i,
  hexa: /^#?([0-9A-F]{4}){1,2}$/i,
  rgb: /^rgb\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d+(?:\.\d+)?))?\)$/i,
  rgba: /^rgba\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d+(?:\.\d+)?))?\)$/i,
  hsl: /hsl\(\s*(\d+)\s*,\s*(\d+(?:\.\d+)?%)\s*,\s*(\d+(?:\.\d+)?%)\)/i,
  hsla: /^hsla\((\d+),\s*([\d.]+)%,\s*([\d.]+)%,\s*(\d*(?:\.\d+)?)\)$/i
}, hS = {
  hex: Rc,
  hexa: pS,
  rgb: Od,
  rgba: Od,
  hsl: Ld,
  hsla: Ld
};
function Br(e) {
  for (const [, t] of Object.entries(Km)) if (t.test(e)) return !0;
  return !1;
}
function xo(e) {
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
  for (const [n, o] of Object.entries(Km)) if (o.test(t)) return hS[n](t);
  return {
    h: 0,
    s: 0,
    v: 0,
    a: 1
  };
}
const Za = p.createContext(null);
function Gl({ position: e, ...t }) {
  return /* @__PURE__ */ c.jsx(oe, {
    __vars: {
      "--thumb-y-offset": `${e.y * 100}%`,
      "--thumb-x-offset": `${e.x * 100}%`
    },
    ...t
  });
}
Gl.displayName = "@mantine/core/ColorPickerThumb";
var Qa = {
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
const Mr = le((e) => {
  const t = X("ColorSlider", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, onChange: l, onChangeEnd: u, maxValue: d, round: m, size: f = "md", focusable: h = !0, value: g, overlays: v, thumbColor: b = "transparent", onScrubStart: w, onScrubEnd: C, __staticSelector: S = "ColorPicker", attributes: k, ref: E, ...T } = t, D = Ne({
    name: S,
    classes: Qa,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: k,
    rootSelector: "slider"
  }), x = p.use(Za)?.getStyles || D, M = bn(), [O, _] = p.useState({
    y: 0,
    x: g / d
  }), B = p.useRef(O), F = (P) => m ? Math.round(P * d) : P * d, { ref: L } = lp(({ x: P, y: $ }) => {
    B.current = {
      x: P,
      y: $
    }, l?.(F(P));
  }, {
    onScrubEnd: () => {
      const { x: P } = B.current;
      u?.(F(P)), C?.();
    },
    onScrubStart: w
  });
  to(() => {
    _({
      y: 0,
      x: g / d
    });
  }, [g]);
  const V = (P, $) => {
    P.preventDefault();
    const I = cp($);
    l?.(F(I.x)), u?.(F(I.x));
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
  }, N = v.map((P, $) => /* @__PURE__ */ p.createElement("div", {
    ...x("sliderOverlay"),
    style: P,
    key: $
  }));
  return /* @__PURE__ */ c.jsxs(oe, {
    ...T,
    ref: Le(L, E),
    ...x("slider"),
    size: f,
    role: "slider",
    "aria-valuenow": g,
    "aria-valuemax": d,
    "aria-valuemin": 0,
    tabIndex: h ? 0 : -1,
    onKeyDown: A,
    "data-focus-ring": M.focusRing,
    __vars: { "--cp-thumb-size": `var(--cp-thumb-size-${f})` },
    children: [N, /* @__PURE__ */ c.jsx(Gl, {
      position: O,
      ...x("thumb", { style: {
        top: De(1),
        background: b
      } })
    })]
  });
});
Mr.displayName = "@mantine/core/ColorSlider";
Mr.classes = Qa;
const gS = { __staticSelector: "AlphaSlider" }, Yl = le((e) => {
  const { value: t, onChange: n, onChangeEnd: o, color: r, ...s } = X("AlphaSlider", gS, e);
  return /* @__PURE__ */ c.jsx(Mr, {
    ...s,
    value: t,
    onChange: (a) => n?.(_t(a, 2)),
    onChangeEnd: (a) => o?.(_t(a, 2)),
    maxValue: 1,
    round: !1,
    "data-alpha": !0,
    overlays: [
      {
        backgroundImage: "linear-gradient(45deg, var(--slider-checkers) 25%, transparent 25%), linear-gradient(-45deg, var(--slider-checkers) 25%, transparent 25%), linear-gradient(45deg, transparent 75%, var(--slider-checkers) 75%), linear-gradient(-45deg, var(--mantine-color-body) 75%, var(--slider-checkers) 75%)",
        backgroundSize: `${De(8)} ${De(8)}`,
        backgroundPosition: `0 0, 0 ${De(4)}, ${De(4)} ${De(-4)}, ${De(-4)} 0`
      },
      { backgroundImage: `linear-gradient(90deg, transparent, ${r})` },
      { boxShadow: `rgba(0, 0, 0, .1) 0 0 0 ${De(1)} inset, rgb(0, 0, 0, .15) 0 0 ${De(4)} inset` }
    ]
  });
});
Yl.displayName = "@mantine/core/AlphaSlider";
Yl.classes = Mr.classes;
function Gm({ h: e, s: t, v: n, a: o }) {
  const r = e / 360 * 6, s = t / 100, a = n / 100, i = Math.floor(r), l = a * (1 - s), u = a * (1 - (r - i) * s), d = a * (1 - (1 - r + i) * s), m = i % 6;
  return {
    r: _t([
      a,
      u,
      l,
      l,
      d,
      a
    ][m] * 255),
    g: _t([
      d,
      a,
      a,
      u,
      l,
      l
    ][m] * 255),
    b: _t([
      l,
      l,
      d,
      a,
      a,
      u
    ][m] * 255),
    a: _t(o, 2)
  };
}
function $d(e, t) {
  const { r: n, g: o, b: r, a: s } = Gm(e);
  return t ? `rgba(${n}, ${o}, ${r}, ${_t(s, 2)})` : `rgb(${n}, ${o}, ${r})`;
}
function _d({ h: e, s: t, v: n, a: o }, r) {
  const s = (200 - t) * n / 100, a = {
    h: Math.round(e),
    s: Math.round(s > 0 && s < 200 ? t * n / 100 / (s <= 100 ? s : 200 - s) * 100 : 0),
    l: Math.round(s / 2)
  };
  return r ? `hsla(${a.h}, ${a.s}%, ${a.l}%, ${_t(o, 2)})` : `hsl(${a.h}, ${a.s}%, ${a.l}%)`;
}
function ta(e) {
  const t = e.toString(16);
  return t.length < 2 ? `0${t}` : t;
}
function Ym(e) {
  const { r: t, g: n, b: o } = Gm(e);
  return `#${ta(t)}${ta(n)}${ta(o)}`;
}
function vS(e) {
  const t = Math.round(e.a * 255);
  return `${Ym(e)}${ta(t)}`;
}
const Hi = {
  hex: Ym,
  hexa: (e) => vS(e),
  rgb: (e) => $d(e, !1),
  rgba: (e) => $d(e, !0),
  hsl: (e) => _d(e, !1),
  hsla: (e) => _d(e, !0)
};
function Gt(e, t) {
  return t ? e in Hi ? Hi[e](t) : Hi.hex(t) : "#000000";
}
const yS = { __staticSelector: "HueSlider" }, Xl = le((e) => {
  const { value: t, onChange: n, onChangeEnd: o, color: r, ...s } = X("HueSlider", yS, e);
  return /* @__PURE__ */ c.jsx(Mr, {
    ...s,
    value: t,
    onChange: n,
    onChangeEnd: o,
    maxValue: 360,
    thumbColor: `hsl(${t}, 100%, 50%)`,
    round: !0,
    "data-hue": !0,
    overlays: [{ backgroundImage: "linear-gradient(to right,hsl(0,100%,50%),hsl(60,100%,50%),hsl(120,100%,50%),hsl(170,100%,50%),hsl(240,100%,50%),hsl(300,100%,50%),hsl(360,100%,50%))" }, { boxShadow: `rgba(0, 0, 0, .1) 0 0 0 ${De(1)} inset, rgb(0, 0, 0, .15) 0 0 ${De(4)} inset` }]
  });
});
Xl.displayName = "@mantine/core/HueSlider";
Xl.classes = Mr.classes;
function Xm({ className: e, onChange: t, onChangeEnd: n, value: o, saturationLabel: r, focusable: s = !0, size: a, color: i, onScrubStart: l, onScrubEnd: u, ...d }) {
  const { getStyles: m } = p.use(Za), [f, h] = p.useState({
    x: o.s / 100,
    y: 1 - o.v / 100
  }), g = p.useRef(f), { ref: v } = lp(({ x: C, y: S }) => {
    g.current = {
      x: C,
      y: S
    }, t({
      s: Math.round(C * 100),
      v: Math.round((1 - S) * 100)
    });
  }, {
    onScrubEnd: () => {
      const { x: C, y: S } = g.current;
      n({
        s: Math.round(C * 100),
        v: Math.round((1 - S) * 100)
      }), u?.();
    },
    onScrubStart: l
  });
  p.useEffect(() => {
    h({
      x: o.s / 100,
      y: 1 - o.v / 100
    });
  }, [o.s, o.v]);
  const b = (C, S) => {
    C.preventDefault();
    const k = cp(S);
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
        b(C, {
          y: f.y - 0.05,
          x: f.x
        });
        break;
      case "ArrowDown":
        b(C, {
          y: f.y + 0.05,
          x: f.x
        });
        break;
      case "ArrowRight":
        b(C, {
          x: f.x + 0.05,
          y: f.y
        });
        break;
      case "ArrowLeft":
        b(C, {
          x: f.x - 0.05,
          y: f.y
        });
    }
  };
  return /* @__PURE__ */ c.jsxs(oe, {
    ...m("saturation"),
    ref: v,
    ...d,
    role: "slider",
    "aria-label": r,
    "aria-valuenow": f.x,
    "aria-valuetext": Gt("rgba", o),
    tabIndex: s ? 0 : -1,
    onKeyDown: w,
    children: [
      /* @__PURE__ */ c.jsx("div", { ...m("saturationOverlay", { style: { backgroundColor: `hsl(${o.h}, 100%, 50%)` } }) }),
      /* @__PURE__ */ c.jsx("div", { ...m("saturationOverlay", { style: { backgroundImage: "linear-gradient(90deg, #fff, transparent)" } }) }),
      /* @__PURE__ */ c.jsx("div", { ...m("saturationOverlay", { style: { backgroundImage: "linear-gradient(0deg, #000, transparent)" } }) }),
      /* @__PURE__ */ c.jsx(Gl, {
        position: f,
        ...m("thumb", { style: { backgroundColor: i } })
      })
    ]
  });
}
Xm.displayName = "@mantine/core/Saturation";
function Jm({ className: e, datatype: t, setValue: n, onChangeEnd: o, size: r, focusable: s, data: a, swatchesPerRow: i, value: l, ...u }) {
  const d = p.use(Za), m = a.map((f, h) => /* @__PURE__ */ p.createElement(Tr, {
    ...d.getStyles("swatch"),
    unstyled: d.unstyled,
    component: "button",
    type: "button",
    color: f,
    key: h,
    radius: "sm",
    onClick: () => {
      n(f), o?.(f);
    },
    "aria-label": f,
    tabIndex: s ? 0 : -1,
    "data-swatch": !0
  }, l === f && /* @__PURE__ */ c.jsx(Xa, {
    size: "35%",
    color: eb(f) < 0.5 ? "white" : "black"
  })));
  return /* @__PURE__ */ c.jsx(oe, {
    ...d.getStyles("swatches"),
    ...u,
    children: m
  });
}
Jm.displayName = "@mantine/core/Swatches";
const bS = {
  swatchesPerRow: 7,
  withPicker: !0,
  focusable: !0,
  size: "md",
  __staticSelector: "ColorPicker"
}, Zm = Fe((e, { size: t, swatchesPerRow: n }) => ({ wrapper: {
  "--cp-preview-size": We(t, "cp-preview-size"),
  "--cp-width": We(t, "cp-width"),
  "--cp-body-spacing": Tt(t),
  "--cp-swatch-size": `${100 / n}%`,
  "--cp-thumb-size": We(t, "cp-thumb-size"),
  "--cp-saturation-height": We(t, "cp-saturation-height")
} })), ei = le((e) => {
  const t = X("ColorPicker", bS, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, format: l = "hex", value: u, defaultValue: d, onChange: m, onChangeEnd: f, withPicker: h, size: g, saturationLabel: v, hueLabel: b, alphaLabel: w, focusable: C, swatches: S, swatchesPerRow: k, fullWidth: E, onColorSwatchClick: T, __staticSelector: D, mod: x, attributes: M, name: O, hiddenInputProps: _, ...B } = t, F = Ne({
    name: D,
    props: t,
    classes: Qa,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: M,
    rootSelector: "wrapper",
    vars: i,
    varsResolver: Zm
  }), L = p.useRef(l || "hex"), V = p.useRef(""), A = p.useRef(-1), N = p.useRef(!1), P = l === "hexa" || l === "rgba" || l === "hsla", [$, I, z] = Ue({
    value: u,
    defaultValue: d,
    finalValue: "#FFFFFF",
    onChange: m
  }), [H, q] = p.useState(xo($)), G = () => {
    window.clearTimeout(A.current), N.current = !0;
  }, re = () => {
    window.clearTimeout(A.current), A.current = window.setTimeout(() => {
      N.current = !1;
    }, 200);
  }, se = (te) => {
    q((Q) => {
      const pe = {
        ...Q,
        ...te
      };
      return V.current = Gt(L.current, pe), pe;
    }), I(V.current);
  };
  return to(() => {
    typeof u == "string" && Br(u) && !N.current && q(xo(u));
  }, [u]), to(() => {
    L.current = l || "hex", I(Gt(L.current, H));
  }, [l]), /* @__PURE__ */ c.jsx(Za, {
    value: {
      getStyles: F,
      unstyled: a
    },
    children: /* @__PURE__ */ c.jsxs(oe, {
      ...F("wrapper"),
      size: g,
      mod: [{ "full-width": E }, x],
      ...B,
      children: [
        O && /* @__PURE__ */ c.jsx("input", {
          type: "hidden",
          name: O,
          value: $,
          ..._
        }),
        h && /* @__PURE__ */ c.jsxs(c.Fragment, { children: [/* @__PURE__ */ c.jsx(Xm, {
          value: H,
          onChange: se,
          onChangeEnd: ({ s: te, v: Q }) => f?.(Gt(L.current, {
            ...H,
            s: te,
            v: Q
          })),
          color: $,
          size: g,
          focusable: C,
          saturationLabel: v,
          onScrubStart: G,
          onScrubEnd: re
        }), /* @__PURE__ */ c.jsxs("div", {
          ...F("body"),
          children: [/* @__PURE__ */ c.jsxs("div", {
            ...F("sliders"),
            children: [/* @__PURE__ */ c.jsx(Xl, {
              value: H.h,
              onChange: (te) => se({ h: te }),
              onChangeEnd: (te) => f?.(Gt(L.current, {
                ...H,
                h: te
              })),
              size: g,
              focusable: C,
              "aria-label": b,
              onScrubStart: G,
              onScrubEnd: re
            }), P && /* @__PURE__ */ c.jsx(Yl, {
              value: H.a,
              onChange: (te) => se({ a: te }),
              onChangeEnd: (te) => {
                f?.(Gt(L.current, {
                  ...H,
                  a: te
                }));
              },
              size: g,
              color: Gt("hex", H),
              focusable: C,
              "aria-label": w,
              onScrubStart: G,
              onScrubEnd: re
            })]
          }), P && /* @__PURE__ */ c.jsx(Tr, {
            color: $,
            radius: "sm",
            size: "var(--cp-preview-size)",
            ...F("preview")
          })]
        })] }),
        Array.isArray(S) && /* @__PURE__ */ c.jsx(Jm, {
          data: S,
          swatchesPerRow: k,
          focusable: C,
          setValue: I,
          value: $,
          onChangeEnd: (te) => {
            const Q = Gt(l, xo(te));
            T?.(Q), f?.(Q), z || q(xo(te));
          }
        })
      ]
    })
  });
});
ei.classes = Qa;
ei.varsResolver = Zm;
ei.displayName = "@mantine/core/ColorPicker";
function wS({ style: e, ...t }) {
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
var Fd = {
  eyeDropperIcon: "m_b077c2bc",
  eyeDropperButton: "m_66a028b5",
  colorPreview: "m_c5ccdcab",
  dropdown: "m_5ece2cd7"
};
const zd = {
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
}, Qm = Fe((e, { size: t }) => ({
  eyeDropperIcon: { "--ci-eye-dropper-icon-size": We(t, "ci-eye-dropper-icon-size") },
  eyeDropperButton: { "--ci-button-size": We(t, "ci-button-size") },
  colorPreview: { "--ci-preview-size": We(t, "ci-preview-size") }
})), ws = le((e) => {
  const t = X([
    "Input",
    "InputWrapper",
    "ColorInput"
  ], zd, e), { classNames: n, styles: o, unstyled: r, disallowInput: s, fixOnBlur: a, popoverProps: i, withPreview: l, withEyeDropper: u, eyeDropperIcon: d, closeOnColorSwatchClick: m, eyeDropperButtonProps: f, value: h, defaultValue: g, onChange: v, onChangeEnd: b, onClick: w, onFocus: C, onBlur: S, inputProps: k, format: E = "hex", wrapperProps: T, readOnly: D, withPicker: x, swatches: M, disabled: O, leftSection: _, rightSection: B, swatchesPerRow: F, fullWidth: L, ...V } = rb("ColorInput", zd, e), A = Ne({
    name: "ColorInput",
    props: t,
    classes: Fd,
    classNames: n,
    styles: o,
    unstyled: r,
    rootSelector: "wrapper",
    vars: t.vars,
    varsResolver: Qm
  }), { resolvedClassNames: N, resolvedStyles: P } = Er({
    classNames: n,
    styles: o,
    props: t
  }), [$, I] = p.useState(!1), [z, H] = p.useState(""), [q, G] = Ue({
    value: h,
    defaultValue: g,
    finalValue: "",
    onChange: v
  }), { supported: re, open: se } = Rb(), te = /* @__PURE__ */ c.jsx(Yn, {
    ...f,
    ...A("eyeDropperButton", {
      className: f?.className,
      style: f?.style
    }),
    variant: "subtle",
    color: "gray",
    unstyled: r,
    onClick: () => se().then((W) => {
      if (W?.sRGBHex) {
        const ne = Gt(E, xo(W.sRGBHex));
        G(ne), b?.(ne);
      }
    }).catch(() => {
    }),
    children: d || /* @__PURE__ */ c.jsx(wS, { ...A("eyeDropperIcon") })
  }), Q = (W) => {
    C?.(W), I(!0);
  }, pe = (W) => {
    a && G(z), S?.(W), I(!1);
  }, J = (W) => {
    w?.(W), I(!0);
  };
  return p.useEffect(() => {
    (Br(q) || q.trim() === "") && H(q);
  }, [q]), to(() => {
    Br(q) && G(Gt(E, xo(q)));
  }, [E]), /* @__PURE__ */ c.jsx(It.Wrapper, {
    ...T,
    classNames: N,
    styles: P,
    __staticSelector: "ColorInput",
    children: /* @__PURE__ */ c.jsxs(_e, {
      __staticSelector: "ColorInput",
      position: "bottom-start",
      offset: 5,
      opened: $,
      width: L ? "target" : void 0,
      ...i,
      classNames: N,
      styles: P,
      unstyled: r,
      withRoles: !1,
      disabled: D || x === !1 && (!Array.isArray(M) || M.length === 0),
      children: [/* @__PURE__ */ c.jsx(_e.Target, { children: /* @__PURE__ */ c.jsx(It, {
        autoComplete: "off",
        ...V,
        ...k,
        classNames: N,
        styles: P,
        disabled: O,
        __staticSelector: "ColorInput",
        onFocus: Q,
        onBlur: pe,
        onClick: J,
        spellCheck: !1,
        value: q,
        onChange: (W) => {
          const ne = W.currentTarget.value;
          G(ne), Br(ne) && b?.(Gt(E, xo(ne)));
        },
        leftSection: _ || (l ? /* @__PURE__ */ c.jsx(Tr, {
          color: Br(q) ? q : "#fff",
          size: "var(--ci-preview-size)",
          ...A("colorPreview")
        }) : null),
        readOnly: s || D,
        pointer: s,
        unstyled: r,
        rightSection: B || (u && !O && !D && re ? te : null)
      }) }), /* @__PURE__ */ c.jsx(_e.Dropdown, {
        onMouseDown: (W) => W.preventDefault(),
        className: Fd.dropdown,
        children: /* @__PURE__ */ c.jsx(ei, {
          __staticSelector: "ColorInput",
          value: q,
          onChange: G,
          onChangeEnd: b,
          format: E,
          swatches: M,
          swatchesPerRow: F,
          withPicker: x,
          size: k.size,
          focusable: !1,
          unstyled: r,
          styles: P,
          classNames: N,
          onColorSwatchClick: () => m && I(!1),
          attributes: T.attributes,
          fullWidth: L
        })
      })]
    })
  });
});
ws.classes = Lt.classes;
ws.varsResolver = Qm;
ws.displayName = "@mantine/core/ColorInput";
var eh = {
  root: "m_3eebeb36",
  label: "m_9e365f20"
};
const xS = { orientation: "horizontal" }, th = Fe((e, { color: t, variant: n, size: o }) => ({ root: {
  "--divider-color": t ? ot(t, e) : void 0,
  "--divider-border-style": n,
  "--divider-size": We(o, "divider-size")
} })), ti = le((e) => {
  const t = X("Divider", xS, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, color: l, orientation: u, label: d, labelPosition: m, mod: f, attributes: h, ...g } = t, v = Ne({
    name: "Divider",
    classes: eh,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: h,
    vars: i,
    varsResolver: th
  });
  return /* @__PURE__ */ c.jsx(oe, {
    mod: [{
      orientation: u,
      withLabel: !!d
    }, f],
    role: "separator",
    ...v("root"),
    ...g,
    children: d && /* @__PURE__ */ c.jsx(oe, {
      component: "span",
      mod: { position: m },
      ...v("label"),
      children: d
    })
  });
});
ti.classes = eh;
ti.varsResolver = th;
ti.displayName = "@mantine/core/Divider";
const nh = po((e) => {
  const { onChange: t, children: n, multiple: o, accept: r, name: s, form: a, resetRef: i, disabled: l, capture: u, inputProps: d, ref: m, ...f } = X("FileButton", null, e), h = p.useRef(null), g = () => {
    !l && h.current?.click();
  }, v = (w) => {
    if (w.currentTarget.files === null) return t(o ? [] : null);
    t(o ? Array.from(w.currentTarget.files) : w.currentTarget.files[0] || null);
  };
  return Vf(i, () => {
    h.current && (h.current.value = "");
  }), /* @__PURE__ */ c.jsxs(c.Fragment, { children: [/* @__PURE__ */ c.jsx("input", {
    style: { display: "none" },
    type: "file",
    accept: r,
    multiple: o,
    onChange: v,
    ref: Le(m, h),
    name: s,
    form: a,
    capture: u,
    ...d
  }), n({
    onClick: g,
    ...f
  })] });
});
nh.displayName = "@mantine/core/FileButton";
const SS = ({ value: e }) => /* @__PURE__ */ c.jsx("div", {
  style: {
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap"
  },
  children: Array.isArray(e) ? e.map((t) => t.name).join(", ") : e?.name
}), CS = {
  valueComponent: SS,
  size: "sm"
}, ni = po((e) => {
  const t = X([
    "Input",
    "InputWrapper",
    "FileInput"
  ], CS, e), { unstyled: n, vars: o, onChange: r, value: s, defaultValue: a, multiple: i, accept: l, name: u, form: d, valueComponent: m, clearable: f, clearSectionMode: h, clearButtonProps: g, readOnly: v, capture: b, fileInputProps: w, rightSection: C, size: S, placeholder: k, component: E, resetRef: T, classNames: D, styles: x, attributes: M, ...O } = t, _ = p.useRef(null), { resolvedClassNames: B, resolvedStyles: F } = Er({
    classNames: D,
    styles: x,
    props: t
  }), [L, V] = Ue({
    value: s,
    defaultValue: a,
    onChange: r,
    finalValue: i ? [] : null
  }), A = Array.isArray(L) ? L.length !== 0 : L !== null, N = /* @__PURE__ */ c.jsx(Ma, {
    ...g,
    variant: "subtle",
    onClick: () => V(i ? [] : null),
    size: S,
    unstyled: n
  }), P = f && A && !v;
  return p.useEffect(() => {
    (Array.isArray(L) && L.length === 0 || L === null) && _.current?.();
  }, [L]), /* @__PURE__ */ c.jsx(nh, {
    onChange: V,
    multiple: i,
    accept: l,
    name: u,
    form: d,
    resetRef: Le(_, T),
    disabled: v,
    capture: b,
    inputProps: w,
    children: ($) => /* @__PURE__ */ c.jsx(Lt, {
      component: E || "button",
      rightSection: C,
      __clearSection: N,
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
      children: A ? /* @__PURE__ */ c.jsx(m, { value: L }) : /* @__PURE__ */ c.jsx(It.Placeholder, {
        __staticSelector: "FileInput",
        classNames: B,
        styles: F,
        attributes: M,
        children: k
      })
    })
  });
});
ni.classes = Lt.classes;
ni.displayName = "@mantine/core/FileInput";
const jS = [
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
], Bd = {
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
function Vd(e) {
  Object.keys(Bd).forEach((t) => {
    e.style.setProperty(t, Bd[t], "important");
  });
}
function kS(e) {
  const t = window.getComputedStyle(e);
  if (t === null) return null;
  const n = {};
  for (const o of jS) n[o] = t[o];
  return n.boxSizing === "" ? null : {
    sizingStyle: n,
    paddingSize: parseFloat(n.paddingBottom) + parseFloat(n.paddingTop),
    borderSize: parseFloat(n.borderBottomWidth) + parseFloat(n.borderTopWidth)
  };
}
let et = null;
function ES(e, t, n = 1, o = 1 / 0) {
  et || (et = document.createElement("textarea"), et.setAttribute("tabindex", "-1"), et.setAttribute("aria-hidden", "true"), et.setAttribute("aria-label", "autosize measurement"), Vd(et)), et.parentNode === null && document.body.appendChild(et);
  const { paddingSize: r, borderSize: s, sizingStyle: a } = e, { boxSizing: i } = a;
  Object.keys(a).forEach((f) => {
    et.style[f] = a[f];
  }), Vd(et), et.value = t;
  let l = i === "border-box" ? et.scrollHeight + s : et.scrollHeight - r;
  et.value = t, l = i === "border-box" ? et.scrollHeight + s : et.scrollHeight - r, et.value = "x";
  const u = et.scrollHeight - r;
  let d = u * n;
  i === "border-box" && (d = d + r + s), l = Math.max(d, l);
  let m = u * o;
  return i === "border-box" && (m = m + r + s), l = Math.min(m, l), [l, u];
}
function RS({ maxRows: e, minRows: t, onChange: n, ref: o, ...r }) {
  const s = r.value !== void 0, a = p.useRef(null), i = Le(a, o), l = p.useRef(0), u = p.useRef(0), d = () => {
    const h = a.current;
    if (!h) return;
    const g = kS(h);
    if (!g) return;
    const [v] = ES(g, h.value || h.placeholder || "x", t, e);
    l.current !== v && (l.current = v, h.style.setProperty("height", `${v}px`, "important"));
  }, m = p.useEffectEvent(d), f = (h) => {
    s || d(), n?.(h);
  };
  return p.useLayoutEffect(d), p.useEffect(() => {
    const h = () => d();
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
    const h = () => d();
    return document.fonts.addEventListener("loadingdone", h), () => document.fonts.removeEventListener("loadingdone", h);
  }, []), p.useEffect(() => {
    const h = (g) => {
      if (a.current?.form === g.target && !s) {
        const v = a.current.value;
        requestAnimationFrame(() => {
          a.current && v !== a.current.value && d();
        });
      }
    };
    return document.body.addEventListener("reset", h), () => document.body.removeEventListener("reset", h);
  }, [s]), /* @__PURE__ */ c.jsx("textarea", {
    rows: t,
    ...r,
    onChange: f,
    ref: i
  });
}
const Ao = le((e) => {
  const { autosize: t, maxRows: n, minRows: o, __staticSelector: r, resize: s, bottomSection: a, bottomSectionProps: i, ...l } = X([
    "Input",
    "InputWrapper",
    "Textarea"
  ], null, e), u = t && up() !== "test", d = u ? {
    maxRows: n,
    minRows: o
  } : {};
  return /* @__PURE__ */ c.jsx(Lt, {
    component: u ? RS : "textarea",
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
Ao.classes = Lt.classes;
Ao.displayName = "@mantine/core/Textarea";
const [NS, jt] = tn("Menu component was not found in the tree"), oh = p.createContext(null);
function rh(e) {
  const { value: t, defaultValue: n, onChange: o, children: r } = X("MenuCheckboxGroup", null, e), [s, a] = Ue({
    value: t,
    defaultValue: n,
    finalValue: [],
    onChange: o
  }), i = p.useCallback((l) => {
    a(s.includes(l) ? s.filter((u) => u !== l) : [...s, l]);
  }, [s, a]);
  return /* @__PURE__ */ c.jsx(oh, {
    value: {
      values: s,
      onChange: i
    },
    children: r
  });
}
rh.displayName = "@mantine/core/MenuCheckboxGroup";
const gr = p.createContext(null);
function sh({ role: e, checked: t, indicator: n, onSelect: o, color: r, closeMenuOnClick: s, rightSection: a, children: i, disabled: l, dataDisabled: u, className: d, style: m, styles: f, classNames: h, buttonRef: g, others: v }) {
  const b = jt(), w = p.use(gr), C = bn(), { dir: S } = nn(), k = p.useRef(null), E = Ve(v.onClick, () => {
    u || (o(), s && b.closeDropdownImmediately());
  }), T = Ve(v.onMouseMove, () => {
    if (!b.hasSearch) return;
    const _ = k.current?.closest("[data-menu-dropdown]");
    _ && _.querySelectorAll("[data-menu-active]").forEach((B) => {
      B !== k.current && B.closest("[data-menu-dropdown]") === _ && B.removeAttribute("data-menu-active");
    });
  }), D = Ve(v.onKeyDown, (_) => {
    _.key === "ArrowLeft" && w && (w.close(), w.focusParentItem());
  }), x = r ? C.variantColorResolver({
    color: r,
    theme: C,
    variant: "light"
  }) : void 0, M = r ? Lo({
    color: r,
    theme: C
  }) : null, O = b.alignItemsLabels !== "none" || t;
  return /* @__PURE__ */ c.jsxs(Vt, {
    onMouseDown: (_) => _.preventDefault(),
    ...v,
    unstyled: b.unstyled,
    tabIndex: b.menuItemTabIndex,
    ...b.getStyles("item", {
      className: d,
      style: m,
      styles: f,
      classNames: h
    }),
    ref: Le(k, g),
    role: e,
    "aria-checked": t,
    disabled: l,
    "data-menu-item": !0,
    "data-checked": t || void 0,
    "data-disabled": l || u || void 0,
    "data-mantine-stop-propagation": !0,
    onClick: E,
    onMouseMove: T,
    onKeyDown: gs({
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
      O && /* @__PURE__ */ c.jsx("div", {
        ...b.getStyles("itemIndicator", {
          styles: f,
          classNames: h
        }),
        "data-checked": t || void 0,
        children: t ? n : null
      }),
      i && /* @__PURE__ */ c.jsx("div", {
        ...b.getStyles("itemLabel", {
          styles: f,
          classNames: h
        }),
        "data-menu-item-label": !0,
        children: i
      }),
      a && /* @__PURE__ */ c.jsx("div", {
        ...b.getStyles("itemSection", {
          styles: f,
          classNames: h
        }),
        "data-position": "right",
        children: a
      })
    ]
  });
}
var rn = {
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
const Jl = le((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, color: a, closeMenuOnClick: i, rightSection: l, children: u, disabled: d, "data-disabled": m, value: f, checked: h, defaultChecked: g, onChange: v, checkIcon: b, ref: w, ...C } = X("MenuCheckboxItem", null, e), S = jt(), k = p.use(oh), E = k && f !== void 0 ? k.values.includes(f) : void 0, [T, D] = Ue({
    value: h ?? E,
    defaultValue: g,
    finalValue: !1,
    onChange: v
  }), x = b ?? S.checkIcon ?? /* @__PURE__ */ c.jsx(Xa, { size: 10 });
  return /* @__PURE__ */ c.jsx(sh, {
    role: "menuitemcheckbox",
    checked: T,
    indicator: x,
    onSelect: () => {
      v ? D(!T) : k && f !== void 0 ? k.onChange(f) : D(!T);
    },
    color: a,
    closeMenuOnClick: i,
    rightSection: l,
    disabled: d,
    dataDisabled: m,
    className: n,
    style: o,
    styles: r,
    classNames: t,
    buttonRef: w,
    others: C,
    children: u
  });
});
Jl.classes = rn;
Jl.displayName = "@mantine/core/MenuCheckboxItem";
function ah(e) {
  const { children: t, disabled: n, longPressDelay: o } = X("MenuContextMenu", null, e), r = In(t);
  if (!r) throw new Error("Menu.ContextMenu component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const s = jt(), a = Ha(), i = Gp({
    childProps: r.props,
    disabled: n || a.disabled,
    opened: s.opened,
    longPressDelay: o,
    setReference: a.reference,
    open: () => s.openDropdown()
  });
  return p.cloneElement(r, i);
}
ah.displayName = "@mantine/core/MenuContextMenu";
const Zl = le((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = X("MenuDivider", null, e), i = jt();
  return /* @__PURE__ */ c.jsx(oe, {
    ...i.getStyles("divider", {
      className: n,
      style: o,
      styles: r,
      classNames: t
    }),
    ...a
  });
});
Zl.classes = rn;
Zl.displayName = "@mantine/core/MenuDivider";
const PS = 500;
function Hd(e) {
  return ((e.querySelector("[data-menu-item-label]") ?? e).textContent ?? "").trim().toLowerCase();
}
function TS(e) {
  return e.length > 1 && e.split("").every((t) => t === e[0]);
}
function ih({ enabled: e, opened: t, getDropdown: n }) {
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
    const i = Array.from(a.querySelectorAll("[data-menu-item]:not([data-disabled])")).filter((f) => f.closest("[data-menu-dropdown]") === a);
    if (i.length === 0) return;
    const l = o.current;
    l.buffer = (l.buffer + r.key).toLowerCase(), l.timeoutId !== null && window.clearTimeout(l.timeoutId), l.timeoutId = window.setTimeout(() => {
      l.buffer = "", l.timeoutId = null;
    }, PS);
    const u = document.activeElement, d = u ? i.indexOf(u) : -1;
    let m = null;
    if (l.buffer.length === 1 || TS(l.buffer)) {
      const f = l.buffer[0], h = d + 1;
      for (let g = 0; g < i.length; g += 1) {
        const v = (h + g) % i.length;
        if (Hd(i[v]).startsWith(f)) {
          m = i[v];
          break;
        }
      }
    } else for (let f = 0; f < i.length; f += 1) if (Hd(i[f]).startsWith(l.buffer)) {
      m = i[f];
      break;
    }
    m && (r.preventDefault(), m.focus());
  };
}
const Ql = le((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, onMouseEnter: a, onMouseLeave: i, onKeyDown: l, children: u, ref: d, ...m } = X("MenuDropdown", null, e), f = p.useRef(null), h = jt(), g = ih({
    enabled: !h.hasSearch,
    opened: h.opened,
    getDropdown: () => f.current
  }), v = Ve(l, (C) => {
    g(C), !(C.defaultPrevented || h.hasSearch) && (C.key === "ArrowUp" || C.key === "ArrowDown") && (C.preventDefault(), f.current?.querySelectorAll("[data-menu-item]:not(:disabled)")[0]?.focus());
  }), b = Ve(a, () => (h.trigger === "hover" || h.trigger === "click-hover") && h.openDropdown()), w = Ve(i, () => (h.trigger === "hover" || h.trigger === "click-hover") && h.closeDropdown());
  return /* @__PURE__ */ c.jsxs(_e.Dropdown, {
    ...m,
    onMouseEnter: b,
    onMouseLeave: w,
    role: "menu",
    "aria-orientation": "vertical",
    ref: Le(d, f),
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
    children: [h.withInitialFocusPlaceholder && !h.hasSearch && /* @__PURE__ */ c.jsx("div", {
      role: "presentation",
      tabIndex: -1,
      "data-autofocus": !0,
      "data-mantine-stop-propagation": !0,
      style: { outline: 0 }
    }), u]
  });
});
Ql.classes = rn;
Ql.displayName = "@mantine/core/MenuDropdown";
const eu = Ta((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, color: a, closeMenuOnClick: i, leftSection: l, rightSection: u, children: d, disabled: m, "data-disabled": f, ref: h, ...g } = X("MenuItem", null, e), v = jt(), b = p.use(gr), w = bn(), { dir: C } = nn(), S = p.useRef(null), k = g, E = Ve(k.onClick, () => {
    f || (typeof i == "boolean" ? i && v.closeDropdownImmediately() : v.closeOnItemClick && v.closeDropdownImmediately());
  }), T = Ve(k.onMouseMove, () => {
    if (!v.hasSearch) return;
    const O = S.current?.closest("[data-menu-dropdown]");
    O && O.querySelectorAll("[data-menu-active]").forEach((_) => {
      _ !== S.current && _.closest("[data-menu-dropdown]") === O && _.removeAttribute("data-menu-active");
    });
  }), D = a ? w.variantColorResolver({
    color: a,
    theme: w,
    variant: "light"
  }) : void 0, x = a ? Lo({
    color: a,
    theme: w
  }) : null, M = Ve(k.onKeyDown, (O) => {
    O.key === "ArrowLeft" && b && (b.close(), b.focusParentItem());
  });
  return /* @__PURE__ */ c.jsxs(Vt, {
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
    ref: Le(S, h),
    role: "menuitem",
    disabled: m,
    "data-menu-item": !0,
    "data-disabled": m || f || void 0,
    "data-mantine-stop-propagation": !0,
    onClick: E,
    onMouseMove: T,
    onKeyDown: gs({
      siblingSelector: "[data-menu-item]:not([data-disabled])",
      parentSelector: "[data-menu-dropdown]",
      activateOnFocus: !1,
      loop: v.loop,
      dir: C,
      orientation: "vertical",
      onKeyDown: M
    }),
    __vars: {
      "--menu-item-color": x?.isThemeColor && x?.shade === void 0 ? `var(--mantine-color-${x.color}-6)` : D?.color,
      "--menu-item-hover": D?.hover
    },
    children: [
      v.alignItemsLabels === "all" && /* @__PURE__ */ c.jsx("div", {
        ...v.getStyles("itemIndicator", {
          styles: r,
          classNames: t
        }),
        "data-placeholder": !0
      }),
      l && /* @__PURE__ */ c.jsx("div", {
        ...v.getStyles("itemSection", {
          styles: r,
          classNames: t
        }),
        "data-position": "left",
        children: l
      }),
      d && /* @__PURE__ */ c.jsx("div", {
        ...v.getStyles("itemLabel", {
          styles: r,
          classNames: t
        }),
        "data-menu-item-label": !0,
        children: d
      }),
      u && /* @__PURE__ */ c.jsx("div", {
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
eu.classes = rn;
eu.displayName = "@mantine/core/MenuItem";
const tu = le((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = X("MenuLabel", null, e), i = jt();
  return /* @__PURE__ */ c.jsx(oe, {
    ...i.getStyles("label", {
      className: n,
      style: o,
      styles: r,
      classNames: t
    }),
    ...a
  });
});
tu.classes = rn;
tu.displayName = "@mantine/core/MenuLabel";
const ch = p.createContext(null);
function lh(e) {
  const { value: t, defaultValue: n, onChange: o, children: r } = X("MenuRadioGroup", null, e), [s, a] = Ue({
    value: t,
    defaultValue: n,
    finalValue: null,
    onChange: o
  });
  return /* @__PURE__ */ c.jsx(ch, {
    value: {
      value: s,
      onChange: (i) => a(i)
    },
    children: r
  });
}
lh.displayName = "@mantine/core/MenuRadioGroup";
function nu({ size: e, style: t, ...n }) {
  return /* @__PURE__ */ c.jsx("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 5 5",
    style: {
      width: De(e),
      height: De(e),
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
const ou = le((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, color: a, closeMenuOnClick: i, rightSection: l, children: u, disabled: d, "data-disabled": m, value: f, checked: h, onChange: g, checkIcon: v, ref: b, ...w } = X("MenuRadioItem", null, e), C = jt(), S = p.use(ch), k = h ?? (S ? S.value === f : !1), E = v ?? C.checkIcon ?? /* @__PURE__ */ c.jsx(nu, { size: 5 });
  return /* @__PURE__ */ c.jsx(sh, {
    role: "menuitemradio",
    checked: k,
    indicator: E,
    onSelect: () => {
      k || (g ? g(f) : S && S.onChange(f));
    },
    color: a,
    closeMenuOnClick: i,
    rightSection: l,
    disabled: d,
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
ou.classes = rn;
ou.displayName = "@mantine/core/MenuRadioItem";
const MS = "[data-menu-item]:not([data-disabled])", AS = "[data-menu-active]";
function qi(e) {
  return e?.closest("[data-menu-dropdown]");
}
function IS(e) {
  return e ? Array.from(e.querySelectorAll(MS)).filter((t) => t.closest("[data-menu-dropdown]") === e) : [];
}
function Nc(e) {
  e && e.querySelectorAll(AS).forEach((t) => {
    t.closest("[data-menu-dropdown]") === e && t.removeAttribute("data-menu-active");
  });
}
function qs(e, t) {
  Nc(t), e && (e.setAttribute("data-menu-active", "true"), e.scrollIntoView({ block: "nearest" }));
}
function Wi(e) {
  return e.findIndex((t) => t.hasAttribute("data-menu-active"));
}
const DS = { clearSearchOnClose: !0 }, ru = le((e) => {
  const { classNames: t, styles: n, onKeyDown: o, onChange: r, size: s, clearSearchOnClose: a, ref: i, ...l } = X("MenuSearch", DS, e), u = jt(), d = p.useRef(null), m = Le(i, d), f = p.useRef(r);
  f.current = r, p.useEffect(() => u.registerSearch(), [u.registerSearch]), p.useEffect(() => {
    a ? u.searchExitClearRef.current = () => {
      f.current?.({ currentTarget: { value: "" } });
    } : u.searchExitClearRef.current = null;
  }, [a, u.searchExitClearRef]), p.useEffect(() => {
    u.opened || Nc(qi(d.current));
  }, [u.opened]);
  const h = Ve(r, (b) => {
    Nc(qi(b.currentTarget));
  }), g = Ve(o, (b) => {
    if (b.defaultPrevented) return;
    const w = qi(b.currentTarget), C = IS(w);
    if (b.key === "ArrowDown") {
      if (b.preventDefault(), C.length === 0) return;
      const S = Wi(C);
      qs(C[S >= C.length - 1 ? u.loop ? 0 : S : S + 1] ?? null, w);
    } else if (b.key === "ArrowUp") {
      if (b.preventDefault(), C.length === 0) return;
      const S = Wi(C);
      qs(C[S <= 0 ? S === -1 || u.loop ? C.length - 1 : 0 : S - 1] ?? null, w);
    } else if (b.key === "Home")
      b.preventDefault(), C.length > 0 && qs(C[0], w);
    else if (b.key === "End")
      b.preventDefault(), C.length > 0 && qs(C[C.length - 1], w);
    else if (b.key === "Enter") {
      if (b.nativeEvent.isComposing || b.nativeEvent.keyCode === 229) return;
      const S = C[Wi(C)];
      S && (b.preventDefault(), S.hasAttribute("data-sub-menu-item") ? (S.focus(), S.dispatchEvent(new KeyboardEvent("keydown", {
        key: "ArrowRight",
        bubbles: !0
      }))) : S.click());
    }
  }), v = u.getStyles("search");
  return /* @__PURE__ */ c.jsx(It, {
    "data-autofocus": !0,
    "data-mantine-stop-propagation": !0,
    type: "search",
    size: s,
    ...l,
    ref: m,
    classNames: [{ input: v.className }, t],
    styles: [{ input: v.style }, n],
    onKeyDown: g,
    onChange: h,
    __staticSelector: "Menu"
  });
});
ru.classes = rn;
ru.displayName = "@mantine/core/MenuSearch";
const su = le((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, onMouseEnter: a, onMouseLeave: i, onPointerEnter: l, onPointerLeave: u, onKeyDown: d, children: m, ref: f, ...h } = X("MenuSubDropdown", null, e), g = p.useRef(null), v = jt(), b = p.use(gr), w = ih({
    enabled: !v.hasSearch,
    opened: b?.opened ?? !1,
    getDropdown: () => g.current
  }), C = Ve(d, (k) => {
    w(k), !k.ctrlKey && !k.metaKey && !k.altKey && k.key.length === 1 && k.key !== " " && k.stopPropagation();
  }), S = b?.getFloatingProps({
    onMouseEnter: a,
    onMouseLeave: i,
    onPointerEnter: l,
    onPointerLeave: u
  });
  return /* @__PURE__ */ c.jsx(_e.Dropdown, {
    ...h,
    ...S,
    role: "menu",
    "aria-orientation": "vertical",
    ref: Le(f, g, b?.setFloating),
    ...v.getStyles("dropdown", {
      className: n,
      style: o,
      styles: r,
      classNames: t,
      withStaticClass: !1
    }),
    tabIndex: -1,
    "data-menu-dropdown": !0,
    onKeyDown: C,
    children: m
  });
});
su.classes = rn;
su.displayName = "@mantine/core/MenuSubDropdown";
const au = Ta((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, color: a, leftSection: i, rightSection: l, children: u, disabled: d, "data-disabled": m, closeMenuOnClick: f, ref: h, ...g } = X("MenuSubItem", null, e), v = jt(), b = p.use(gr), w = bn(), { dir: C } = nn(), S = p.useRef(null), k = g, E = a ? w.variantColorResolver({
    color: a,
    theme: w,
    variant: "light"
  }) : void 0, T = a ? Lo({
    color: a,
    theme: w
  }) : null, D = Ve(k.onKeyDown, (_) => {
    _.key === "ArrowRight" && (b?.open(), b?.focusFirstItem()), _.key === "ArrowLeft" && b?.parentContext && (b.parentContext.close(), b.parentContext.focusParentItem());
  }), x = Ve(k.onClick, () => {
    !m && f && v.closeDropdownImmediately();
  }), M = Ve(k.onMouseMove, () => {
    if (!v.hasSearch) return;
    const _ = S.current?.closest("[data-menu-dropdown]");
    _ && _.querySelectorAll("[data-menu-active]").forEach((B) => {
      B !== S.current && B.closest("[data-menu-dropdown]") === _ && B.removeAttribute("data-menu-active");
    });
  }), O = b?.getReferenceProps({
    onMouseEnter: k.onMouseEnter,
    onMouseLeave: k.onMouseLeave,
    onPointerEnter: k.onPointerEnter,
    onPointerLeave: k.onPointerLeave
  });
  return /* @__PURE__ */ c.jsxs(Vt, {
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
    ref: Le(S, h, b?.setReference),
    role: "menuitem",
    disabled: d,
    "data-menu-item": !0,
    "data-sub-menu-item": !0,
    "data-disabled": d || m || void 0,
    "data-mantine-stop-propagation": !0,
    onClick: x,
    onMouseMove: M,
    onKeyDown: gs({
      siblingSelector: "[data-menu-item]:not([data-disabled])",
      parentSelector: "[data-menu-dropdown]",
      activateOnFocus: !1,
      loop: v.loop,
      dir: C,
      orientation: "vertical",
      onKeyDown: D
    }),
    __vars: {
      "--menu-item-color": T?.isThemeColor && T?.shade === void 0 ? `var(--mantine-color-${T.color}-6)` : E?.color,
      "--menu-item-hover": E?.hover
    },
    children: [
      v.alignItemsLabels === "all" && /* @__PURE__ */ c.jsx("div", {
        ...v.getStyles("itemIndicator", {
          styles: r,
          classNames: t
        }),
        "data-placeholder": !0
      }),
      i && /* @__PURE__ */ c.jsx("div", {
        ...v.getStyles("itemSection", {
          styles: r,
          classNames: t
        }),
        "data-position": "left",
        children: i
      }),
      u && /* @__PURE__ */ c.jsx("div", {
        ...v.getStyles("itemLabel", {
          styles: r,
          classNames: t
        }),
        "data-menu-item-label": !0,
        children: u
      }),
      /* @__PURE__ */ c.jsx("div", {
        ...v.getStyles("itemSection", {
          styles: r,
          classNames: t
        }),
        "data-position": "right",
        children: l || /* @__PURE__ */ c.jsx(Ka, {
          ...v.getStyles("chevron"),
          size: 14
        })
      })
    ]
  });
});
au.classes = rn;
au.displayName = "@mantine/core/MenuSubItem";
function uh({ children: e, refProp: t }) {
  if (!ol(e)) throw new Error("Menu.Sub.Target component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  return jt(), /* @__PURE__ */ c.jsx(_e.Target, {
    refProp: t,
    popupType: "menu",
    children: e
  });
}
uh.displayName = "@mantine/core/MenuSubTarget";
const LS = {
  offset: 0,
  position: "right-start",
  safeAreaPolygon: !0,
  transitionProps: { duration: 0 },
  openDelay: 0,
  middlewares: { shift: { crossAxis: !0 } }
};
function Ar(e) {
  const { children: t, closeDelay: n, openDelay: o, position: r, safeAreaPolygon: s, opened: a, onChange: i, ...l } = X("MenuSub", LS, e), u = Ct(), [d, m] = Ue({
    value: a,
    finalValue: !1,
    onChange: i
  }), f = p.use(gr), h = jt(), { dir: g } = nn(), v = Pl(g, r), b = f?.registerOpenSub ?? h.registerOpenSub, w = p.useRef(null), C = p.useCallback((B) => {
    const F = w.current;
    return F && F !== B && F(), w.current = B, () => {
      w.current === B && (w.current = null);
    };
  }, []), S = p.useRef(m);
  S.current = m;
  const k = p.useCallback(() => S.current(!0), []), E = p.useCallback(() => S.current(!1), []);
  p.useEffect(() => {
    if (d)
      return b(E);
  }, [
    d,
    b,
    E
  ]);
  const { context: T, refs: D } = Va({
    placement: v,
    open: d,
    onOpenChange: (B) => {
      B ? k() : E();
    }
  }), { getReferenceProps: x, getFloatingProps: M } = Bp([Fp(T, {
    handleClose: s ? Hp(typeof s == "object" ? s : void 0) : void 0,
    delay: {
      open: o,
      close: n
    }
  })]), O = () => window.setTimeout(() => {
    document.getElementById(`${u}-dropdown`)?.querySelectorAll("[data-menu-item]:not([data-disabled])")[0]?.focus();
  }, 16), _ = () => window.setTimeout(() => {
    document.getElementById(`${u}-target`)?.focus();
  }, 16);
  return /* @__PURE__ */ c.jsx(gr, {
    value: {
      opened: d,
      close: E,
      open: k,
      focusFirstItem: O,
      focusParentItem: _,
      parentContext: f,
      setReference: D.setReference,
      setFloating: D.setFloating,
      getReferenceProps: x,
      getFloatingProps: M,
      registerOpenSub: C
    },
    children: /* @__PURE__ */ c.jsx(_e, {
      opened: d,
      onChange: (B) => B ? k() : E(),
      withArrow: !1,
      id: u,
      position: r,
      ...l,
      withinPortal: !1,
      children: t
    })
  });
}
Ar.extend = (e) => e;
Ar.displayName = "@mantine/core/MenuSub";
Ar.Target = uh;
Ar.Dropdown = su;
Ar.Item = au;
const OS = { refProp: "ref" };
function dh(e) {
  const { children: t, refProp: n, ...o } = X("MenuTarget", OS, e), r = In(t);
  if (!r) throw new Error("Menu.Target component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const s = jt(), a = r.props, i = Ve(a.onClick, () => {
    s.trigger === "click" ? s.toggleDropdown() : s.trigger === "click-hover" && (s.setOpenedViaClick(!0), s.opened || s.openDropdown());
  }), l = Ve(a.onMouseEnter, () => (s.trigger === "hover" || s.trigger === "click-hover") && s.openDropdown()), u = Ve(a.onMouseLeave, () => {
    (s.trigger === "hover" || s.trigger === "click-hover" && !s.openedViaClick) && s.closeDropdown();
  });
  return /* @__PURE__ */ c.jsx(_e.Target, {
    refProp: n,
    popupType: "menu",
    ...o,
    children: p.cloneElement(r, {
      onClick: i,
      onMouseEnter: l,
      onMouseLeave: u,
      "data-expanded": s.opened ? !0 : void 0
    })
  });
}
dh.displayName = "@mantine/core/MenuTarget";
const $S = {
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
}, He = le((e) => {
  const t = X("Menu", $S, e), { children: n, onOpen: o, onClose: r, opened: s, defaultOpened: a, trapFocus: i, onChange: l, closeOnItemClick: u, loop: d, closeOnEscape: m, trigger: f, openDelay: h, closeDelay: g, classNames: v, styles: b, unstyled: w, variant: C, vars: S, menuItemTabIndex: k, keepMounted: E, withInitialFocusPlaceholder: T, attributes: D, onExitTransitionEnd: x, alignItemsLabels: M, checkIcon: O, ..._ } = t, B = Ne({
    name: "Menu",
    classes: rn,
    props: t,
    classNames: v,
    styles: b,
    unstyled: w,
    attributes: D
  }), [F, L] = Ue({
    value: s,
    defaultValue: a,
    finalValue: !1,
    onChange: l
  }), [V, A] = p.useState(!1), N = () => {
    L(!1), A(!1), F && r?.();
  }, P = () => {
    L(!0), !F && o?.();
  }, $ = () => {
    F ? N() : P();
  }, { openDropdown: I, closeDropdown: z } = Fx({
    open: P,
    close: N,
    closeDelay: g,
    openDelay: h
  }), H = p.useRef(null), q = p.useCallback((ue) => {
    const ye = H.current;
    return ye && ye !== ue && ye(), H.current = ue, () => {
      H.current === ue && (H.current = null);
    };
  }, []), G = p.useRef(0), [re, se] = p.useState(!1), te = p.useCallback(() => (G.current += 1, G.current === 1 && se(!0), () => {
    G.current -= 1, G.current === 0 && se(!1);
  }), []), Q = p.useRef(null), pe = () => {
    Q.current?.(), x?.();
  }, J = (ue) => ub("[data-menu-item]", "[data-menu-dropdown]", ue), { resolvedClassNames: W, resolvedStyles: ne } = Er({
    classNames: v,
    styles: b,
    props: t
  });
  return /* @__PURE__ */ c.jsx(NS, {
    value: {
      getStyles: B,
      opened: F,
      toggleDropdown: $,
      getItemIndex: J,
      openedViaClick: V,
      setOpenedViaClick: A,
      closeOnItemClick: u,
      closeDropdown: f === "click" ? N : z,
      openDropdown: f === "click" ? P : I,
      closeDropdownImmediately: N,
      loop: d,
      trigger: f,
      unstyled: w,
      menuItemTabIndex: k,
      withInitialFocusPlaceholder: T,
      registerOpenSub: q,
      hasSearch: re,
      registerSearch: te,
      searchExitClearRef: Q,
      alignItemsLabels: M,
      checkIcon: O
    },
    children: /* @__PURE__ */ c.jsx(_e, {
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
      variant: C,
      keepMounted: E,
      onExitTransitionEnd: pe,
      children: n
    })
  });
});
He.displayName = "@mantine/core/Menu";
He.classes = rn;
He.Item = eu;
He.Label = tu;
He.Dropdown = Ql;
He.Target = dh;
He.Divider = Zl;
He.Search = ru;
He.Sub = Ar;
He.CheckboxItem = Jl;
He.CheckboxGroup = rh;
He.RadioItem = ou;
He.RadioGroup = lh;
He.ContextMenu = ah;
const [_S, Ir] = tn("Modal component was not found in tree");
var On = {
  root: "m_9df02822",
  content: "m_54c44539",
  inner: "m_1f958f16",
  header: "m_d0e2b9cd"
};
const oi = le((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = X("ModalBody", null, e), i = Ir();
  return /* @__PURE__ */ c.jsx(lm, {
    ...i.getStyles("body", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
oi.classes = On;
oi.displayName = "@mantine/core/ModalBody";
const ri = le((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = X("ModalCloseButton", null, e), i = Ir();
  return /* @__PURE__ */ c.jsx(um, {
    ...i.getStyles("close", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
ri.classes = On;
ri.displayName = "@mantine/core/ModalCloseButton";
const si = le((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: a, __hidden: i, ...l } = X("ModalContent", null, e), u = Ir(), d = u.scrollAreaComponent || O0;
  return /* @__PURE__ */ c.jsx(dm, {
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
      style: { maxHeight: u.fullScreen ? "100dvh" : `calc(100dvh - (${De(u.yOffset)} * 2))` },
      children: a
    })
  });
});
si.classes = On;
si.displayName = "@mantine/core/ModalContent";
const ai = le((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = X("ModalHeader", null, e), i = Ir();
  return /* @__PURE__ */ c.jsx(fm, {
    ...i.getStyles("header", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
ai.classes = On;
ai.displayName = "@mantine/core/ModalHeader";
const ii = le((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = X("ModalOverlay", null, e), i = Ir();
  return /* @__PURE__ */ c.jsx(pm, {
    ...i.getStyles("overlay", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
ii.classes = On;
ii.displayName = "@mantine/core/ModalOverlay";
const FS = {
  __staticSelector: "Modal",
  closeOnClickOutside: !0,
  withinPortal: !0,
  lockScroll: !0,
  trapFocus: !0,
  returnFocus: !0,
  closeOnEscape: !0,
  keepMounted: !1,
  zIndex: uo("modal"),
  transitionProps: {
    duration: 200,
    transition: "fade-down"
  },
  yOffset: "5dvh"
}, fh = Fe((e, { radius: t, size: n, yOffset: o, xOffset: r }) => ({ root: {
  "--modal-radius": t === void 0 ? void 0 : wt(t),
  "--modal-size": We(n, "modal-size"),
  "--modal-y-offset": De(o),
  "--modal-x-offset": De(r)
} })), xs = le((e) => {
  const t = X("ModalRoot", FS, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, yOffset: l, scrollAreaComponent: u, radius: d, fullScreen: m, centered: f, xOffset: h, __staticSelector: g, attributes: v, ...b } = t, w = Ne({
    name: g,
    classes: On,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: v,
    vars: i,
    varsResolver: fh
  });
  return /* @__PURE__ */ c.jsx(_S, {
    value: {
      yOffset: l,
      scrollAreaComponent: u,
      getStyles: w,
      fullScreen: m
    },
    children: /* @__PURE__ */ c.jsx(cm, {
      ...w("root"),
      "data-full-screen": m || void 0,
      "data-centered": f || void 0,
      "data-offset-scrollbars": u === mo.Autosize || void 0,
      unstyled: a,
      ...b
    })
  });
});
xs.classes = On;
xs.varsResolver = fh;
xs.displayName = "@mantine/core/ModalRoot";
const ph = p.createContext(null);
function mh({ children: e }) {
  const [t, n] = p.useState([]), [o, r] = p.useState(uo("modal")), [s] = p.useState(() => /* @__PURE__ */ new WeakSet());
  return /* @__PURE__ */ c.jsx(ph, {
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
mh.displayName = "@mantine/core/ModalStack";
const ci = le((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = X("ModalTitle", null, e), i = Ir();
  return /* @__PURE__ */ c.jsx(mm, {
    ...i.getStyles("title", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
ci.classes = On;
ci.displayName = "@mantine/core/ModalTitle";
const zS = {
  closeOnClickOutside: !0,
  withinPortal: !0,
  lockScroll: !0,
  trapFocus: !0,
  returnFocus: !0,
  closeOnEscape: !0,
  keepMounted: !1,
  zIndex: uo("modal"),
  transitionProps: {
    duration: 200,
    transition: "fade-down"
  },
  withOverlay: !0,
  withCloseButton: !0
}, st = le((e) => {
  const { title: t, withOverlay: n, overlayProps: o, withCloseButton: r, closeButtonProps: s, children: a, radius: i, opened: l, stackId: u, zIndex: d, ...m } = X("Modal", zS, e), f = p.use(ph), h = !!t || r, g = f && u ? {
    closeOnEscape: f.currentId === u,
    trapFocus: f.currentId === u,
    zIndex: f.getZIndex(u),
    __handledEscapeEvents: f.handledEscapeEvents
  } : {}, v = n === !1 ? !1 : u && f ? f.currentId === u : l;
  return p.useEffect(() => {
    f && u && (l ? f.addModal(u, d || uo("modal")) : f.removeModal(u));
  }, [
    l,
    u,
    d
  ]), /* @__PURE__ */ c.jsxs(xs, {
    radius: i,
    opened: l,
    zIndex: f && u ? f.getZIndex(u) : d,
    ...m,
    ...g,
    children: [n && /* @__PURE__ */ c.jsx(ii, {
      visible: v,
      transitionProps: f && u ? { duration: 0 } : void 0,
      ...o
    }), /* @__PURE__ */ c.jsxs(si, {
      radius: i,
      __hidden: f && u && l ? u !== f.currentId : !1,
      children: [h && /* @__PURE__ */ c.jsxs(ai, { children: [t && /* @__PURE__ */ c.jsx(ci, { children: t }), r && /* @__PURE__ */ c.jsx(ri, { ...s })] }), /* @__PURE__ */ c.jsx(oi, { children: a })]
    })]
  });
});
st.classes = On;
st.displayName = "@mantine/core/Modal";
st.Root = xs;
st.Overlay = ii;
st.Content = si;
st.Body = oi;
st.Header = ai;
st.Title = ci;
st.CloseButton = ri;
st.Stack = mh;
function BS(e, t) {
  const n = t.trim().toLowerCase();
  if (n === "") return;
  const o = Object.values(e).filter((r) => !r.disabled && r.label.trim().toLowerCase() === n);
  return o.length === 1 ? o[0] : void 0;
}
function VS(e) {
  return "group" in e;
}
function iu({ data: e }) {
  if (VS(e)) {
    const r = e.items.map((s) => /* @__PURE__ */ c.jsx(iu, { data: s }, s.value));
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
iu.displayName = "@mantine/core/NativeSelectOption";
const HS = {
  size: "sm",
  rightSectionPointerEvents: "none"
}, ro = le((e) => {
  const { data: t, children: n, size: o, error: r, rightSection: s, unstyled: a, ...i } = X([
    "Input",
    "InputWrapper",
    "NativeSelect"
  ], HS, e), l = Cm(t).map((u, d) => /* @__PURE__ */ c.jsx(iu, { data: u }, d));
  return /* @__PURE__ */ c.jsx(Lt, {
    component: "select",
    ...i,
    __staticSelector: "NativeSelect",
    size: o,
    pointer: !0,
    error: r,
    unstyled: a,
    rightSection: s || /* @__PURE__ */ c.jsx(bs, {
      size: o,
      error: r,
      unstyled: a
    }),
    children: n || l
  });
});
ro.classes = Lt.classes;
ro.displayName = "@mantine/core/NativeSelect";
function hh(e, t) {
  var n = {};
  for (var o in e)
    Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++)
      t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
  return n;
}
var vr;
(function(e) {
  e.event = "event", e.props = "prop";
})(vr || (vr = {}));
function Vn() {
}
function qS(e) {
  var t, n = void 0;
  return function() {
    for (var o = [], r = arguments.length; r--; ) o[r] = arguments[r];
    return t && o.length === t.length && o.every(function(s, a) {
      return s === t[a];
    }) || (t = o, n = e.apply(void 0, o)), n;
  };
}
function Qr(e) {
  return !!(e || "").match(/\d/);
}
function Un(e) {
  return e == null;
}
function WS(e) {
  return typeof e == "number" && isNaN(e);
}
function gh(e) {
  return Un(e) || WS(e) || typeof e == "number" && !isFinite(e);
}
function vh(e) {
  return e.replace(/[-[\]/{}()*+?.\\^$|]/g, "\\$&");
}
function US(e) {
  switch (e) {
    case "lakh":
      return /(\d+?)(?=(\d\d)+(\d)(?!\d))(\.\d+)?/g;
    case "wan":
      return /(\d)(?=(\d{4})+(?!\d))/g;
    default:
      return /(\d)(?=(\d{3})+(?!\d))/g;
  }
}
function KS(e, t, n) {
  var o = US(n), r = e.search(/[1-9]/);
  return r = r === -1 ? e.length : r, e.substring(0, r) + e.substring(r, e.length).replace(o, "$1" + t);
}
function qd(e) {
  var t = p.useRef(e);
  t.current = e;
  var n = p.useRef(function() {
    for (var o = [], r = arguments.length; r--; ) o[r] = arguments[r];
    return t.current.apply(t, o);
  });
  return n.current;
}
function cu(e, t) {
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
function GS(e) {
  if (!e)
    return e;
  var t = e[0] === "-";
  t && (e = e.substring(1, e.length));
  var n = e.split("."), o = n[0].replace(/^0+/, "") || "0", r = n[1] || "";
  return (t ? "-" : "") + o + (r ? "." + r : "");
}
function yh(e, t, n) {
  for (var o = "", r = n ? "0" : "", s = 0; s <= t - 1; s++)
    o += e[s] || r;
  return o;
}
function Wd(e, t) {
  return Array(t + 1).join(e);
}
function bh(e) {
  var t = e + "", n = t[0] === "-" ? "-" : "";
  n && (t = t.substring(1));
  var o = t.split(/[eE]/g), r = o[0], s = o[1];
  if (s = Number(s), !s)
    return n + r;
  r = r.replace(".", "");
  var a = 1 + s, i = r.length;
  return a < 0 ? r = "0." + Wd("0", Math.abs(a)) + r : a >= i ? r = r + Wd("0", a - i) : r = (r.substring(0, a) || "0") + "." + r.substring(a), n + r;
}
function Ud(e, t, n) {
  if (["", "-"].indexOf(e) !== -1)
    return e;
  var o = (e.indexOf(".") !== -1 || n) && t, r = cu(e), s = r.beforeDecimal, a = r.afterDecimal, i = r.hasNegation, l = parseFloat("0." + (a || "0")), u = a.length <= t ? "0." + a : l.toFixed(t), d = u.split("."), m = s;
  s && Number(d[0]) && (m = s.split("").reverse().reduce(function(v, b, w) {
    return v.length > w ? (Number(v[0]) + Number(b)).toString() + v.substring(1, v.length) : b + v;
  }, d[0]));
  var f = yh(d[1] || "", t, n), h = i ? "-" : "", g = o ? "." : "";
  return "" + h + m + g + f;
}
function bo(e, t) {
  if (e.value = e.value, e !== null) {
    if (e.createTextRange) {
      var n = e.createTextRange();
      return n.move("character", t), n.select(), !0;
    }
    return e.selectionStart || e.selectionStart === 0 ? (e.focus(), e.setSelectionRange(t, t), !0) : (e.focus(), !1);
  }
}
var wh = qS(function(e, t) {
  for (var n = 0, o = 0, r = e.length, s = t.length; e[n] === t[n] && n < r; )
    n++;
  for (; e[r - 1 - o] === t[s - 1 - o] && s - o > n && r - o > n; )
    o++;
  return {
    from: { start: n, end: r - o },
    to: { start: n, end: s - o }
  };
}), YS = function(e, t) {
  var n = Math.min(e.selectionStart, t);
  return {
    from: { start: n, end: e.selectionEnd },
    to: { start: n, end: t }
  };
};
function XS(e, t, n) {
  return Math.min(Math.max(e, t), n);
}
function Ui(e) {
  return Math.max(e.selectionStart, e.selectionEnd);
}
function JS() {
  return typeof navigator < "u" && !(navigator.platform && /iPhone|iPod/.test(navigator.platform));
}
function ZS(e) {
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
function QS(e) {
  var t = e.currentValue, n = e.formattedValue, o = e.currentValueIndex, r = e.formattedValueIndex;
  return t[o] === n[r];
}
function eC(e, t, n, o, r, s, a) {
  a === void 0 && (a = QS);
  var i = r.findIndex(function(k) {
    return k;
  }), l = e.slice(0, i);
  !t && !n.startsWith(l) && (t = l, n = l + n, o = o + l.length);
  for (var u = n.length, d = e.length, m = {}, f = new Array(u), h = 0; h < u; h++) {
    f[h] = -1;
    for (var g = 0, v = d; g < v; g++) {
      var b = a({
        currentValue: n,
        lastValue: t,
        formattedValue: e,
        currentValueIndex: h,
        formattedValueIndex: g
      });
      if (b && m[g] !== !0) {
        f[h] = g, m[g] = !0;
        break;
      }
    }
  }
  for (var w = o; w < u && (f[w] === -1 || !s(n[w])); )
    w++;
  var C = w === u || f[w] === -1 ? d : f[w];
  for (w = o - 1; w > 0 && f[w] === -1; )
    w--;
  var S = w === -1 || f[w] === -1 ? 0 : f[w] + 1;
  return S > C ? C : o - S < C - o ? S : C;
}
function Kd(e, t, n, o) {
  var r = e.length;
  if (t = XS(t, 0, r), o === "left") {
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
function tC(e) {
  for (var t = Array.from({ length: e.length + 1 }).map(function() {
    return !0;
  }), n = 0, o = t.length; n < o; n++)
    t[n] = !!(Qr(e[n]) || Qr(e[n - 1]));
  return t;
}
function xh(e, t, n, o, r, s) {
  s === void 0 && (s = Vn);
  var a = qd(function(g, v) {
    var b, w;
    return gh(g) ? (w = "", b = "") : typeof g == "number" || v ? (w = typeof g == "number" ? bh(g) : g, b = o(w)) : (w = r(g, void 0), b = o(w)), { formattedValue: b, numAsString: w };
  }), i = p.useState(function() {
    return a(Un(e) ? t : e, n);
  }), l = i[0], u = i[1], d = qd(function(g, v) {
    g.formattedValue !== l.formattedValue && u({
      formattedValue: g.formattedValue,
      numAsString: g.value
    }), s(g, v);
  }), m = e, f = n;
  Un(e) && (m = l.numAsString, f = !0);
  var h = a(m, f);
  return p.useMemo(function() {
    u(h);
  }, [h.formattedValue]), p.useEffect(function() {
    if (!Un(t) && Un(e) && l.formattedValue !== "") {
      var g = parseFloat(l.numAsString);
      d({
        formattedValue: l.formattedValue,
        value: l.numAsString,
        floatValue: isNaN(g) ? void 0 : g
      }, { event: void 0, source: vr.props });
    }
  }, []), [l, d];
}
function nC(e) {
  return e.replace(/[^0-9]/g, "");
}
function oC(e) {
  return e;
}
function rC(e) {
  var t = e.type;
  t === void 0 && (t = "text");
  var n = e.displayType;
  n === void 0 && (n = "input");
  var o = e.customInput, r = e.renderText, s = e.getInputRef, a = e.format;
  a === void 0 && (a = oC);
  var i = e.removeFormatting;
  i === void 0 && (i = nC);
  var l = e.defaultValue, u = e.valueIsNumericString, d = e.onValueChange, m = e.isAllowed, f = e.onChange;
  f === void 0 && (f = Vn);
  var h = e.onKeyDown;
  h === void 0 && (h = Vn);
  var g = e.onMouseUp;
  g === void 0 && (g = Vn);
  var v = e.onFocus;
  v === void 0 && (v = Vn);
  var b = e.onBlur;
  b === void 0 && (b = Vn);
  var w = e.value, C = e.getCaretBoundary;
  C === void 0 && (C = tC);
  var S = e.isValidInputCharacter;
  S === void 0 && (S = Qr);
  var k = e.isCharacterSame, E = hh(e, ["type", "displayType", "customInput", "renderText", "getInputRef", "format", "removeFormatting", "defaultValue", "valueIsNumericString", "onValueChange", "isAllowed", "onChange", "onKeyDown", "onMouseUp", "onFocus", "onBlur", "value", "getCaretBoundary", "isValidInputCharacter", "isCharacterSame"]), T = xh(w, l, !!u, a, i, d), D = T[0], x = D.formattedValue, M = D.numAsString, O = T[1], _ = p.useRef(), B = p.useRef({ formattedValue: x, numAsString: M }), F = function(U, Y) {
    B.current = { formattedValue: U.formattedValue, numAsString: U.value }, O(U, Y);
  }, L = p.useState(!1), V = L[0], A = L[1], N = p.useRef(null), P = p.useRef({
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
    U.selectionStart === 0 && U.selectionEnd === U.value.length || (bo(U, Y), P.current.setCaretTimeout = setTimeout(function() {
      U.value === de && U.selectionStart !== Y && bo(U, Y);
    }, 0));
  }, H = function(U, Y, de) {
    return Kd(U, Y, C(U), de);
  }, q = function(U, Y, de) {
    var je = C(Y), Te = eC(Y, x, U, de, je, S, k);
    return Te = Kd(Y, Te, je), Te;
  }, G = function(U) {
    var Y = U.formattedValue;
    Y === void 0 && (Y = "");
    var de = U.input, je = U.source, Te = U.event, ve = U.numAsString, we;
    if (de) {
      var ke = U.inputValue || de.value, ze = Ui(de);
      de.value = Y, we = q(ke, Y, ze), we !== void 0 && z(de, we, Y);
    }
    Y !== x && F(I(Y, ve), { event: Te, source: je });
  };
  p.useEffect(function() {
    var U = B.current, Y = U.formattedValue, de = U.numAsString;
    (x !== Y || M !== de) && F(I(x, M), {
      event: void 0,
      source: vr.props
    });
  }, [x, M]);
  var re = N.current ? Ui(N.current) : void 0, se = typeof window < "u" ? p.useLayoutEffect : p.useEffect;
  se(function() {
    var U = N.current;
    if (x !== B.current.formattedValue && U) {
      var Y = q(B.current.formattedValue, x, re);
      U.value = x, z(U, Y, x);
    }
  }, [x]);
  var te = function(U, Y, de) {
    var je = Y.target, Te = _.current ? YS(_.current, je.selectionEnd) : wh(x, U), ve = Object.assign(Object.assign({}, Te), { lastValue: x }), we = i(U, ve), ke = $(we);
    if (we = i(ke, void 0), m && !m(I(ke, we))) {
      var ze = Y.target, be = Ui(ze), kt = q(U, x, be);
      return ze.value = x, z(ze, kt, x), !1;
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
  }, pe = function(U) {
    var Y = U.target, de = Y.value, je = te(de, U, vr.event);
    je && f(U), _.current = void 0;
  }, J = function(U) {
    var Y = U.target, de = U.key, je = Y.selectionStart, Te = Y.selectionEnd, ve = Y.value;
    ve === void 0 && (ve = "");
    var we;
    de === "ArrowLeft" || de === "Backspace" ? we = Math.max(je - 1, 0) : de === "ArrowRight" ? we = Math.min(je + 1, ve.length) : de === "Delete" && (we = je);
    var ke = 0;
    de === "Delete" && je === Te && (ke = 1);
    var ze = de === "ArrowLeft" || de === "ArrowRight";
    if (we === void 0 || je !== Te && !ze) {
      h(U), Q(Y, ke);
      return;
    }
    var be = we;
    if (ze) {
      var kt = de === "ArrowLeft" ? "left" : "right";
      be = H(ve, we, kt), be !== we && U.preventDefault();
    } else de === "Delete" && !S(ve[we]) ? be = H(ve, we, "right") : de === "Backspace" && !S(ve[we]) && (be = H(ve, we, "left"));
    be !== we && z(Y, be, ve), h(U), Q(Y, ke);
  }, W = function(U) {
    var Y = U.target, de = function() {
      var je = Y.selectionStart, Te = Y.selectionEnd, ve = Y.value;
      if (ve === void 0 && (ve = ""), je === Te) {
        var we = H(ve, je);
        we !== je && z(Y, we, ve);
      }
    };
    de(), requestAnimationFrame(function() {
      de();
    }), g(U), Q(Y);
  }, ne = function(U) {
    U.persist && U.persist();
    var Y = U.target, de = U.currentTarget;
    N.current = Y, P.current.focusTimeout = setTimeout(function() {
      var je = Y.selectionStart, Te = Y.selectionEnd, ve = Y.value;
      ve === void 0 && (ve = "");
      var we = H(ve, je);
      we !== je && !(je === 0 && Te === ve.length) && z(Y, we, ve), v(Object.assign(Object.assign({}, U), { currentTarget: de }));
    }, 0);
  }, ue = function(U) {
    N.current = null, clearTimeout(P.current.focusTimeout), clearTimeout(P.current.setCaretTimeout), b(U);
  }, ye = V && JS() ? "numeric" : void 0, ee = Object.assign({ inputMode: ye }, E, {
    type: t,
    value: x,
    onChange: pe,
    onKeyDown: J,
    onMouseUp: W,
    onFocus: ne,
    onBlur: ue
  });
  if (n === "text")
    return r ? Bn.createElement(Bn.Fragment, null, r(x, E) || null) : Bn.createElement("span", Object.assign({}, E, { ref: s }), x);
  if (o) {
    var K = o;
    return Bn.createElement(K, Object.assign({}, ee, { ref: s }));
  }
  return Bn.createElement("input", Object.assign({}, ee, { ref: s }));
}
function Gd(e, t) {
  var n = t.decimalScale, o = t.fixedDecimalScale, r = t.prefix;
  r === void 0 && (r = "");
  var s = t.suffix;
  s === void 0 && (s = "");
  var a = t.allowNegative, i = t.thousandsGroupStyle;
  if (i === void 0 && (i = "thousand"), e === "" || e === "-")
    return e;
  var l = li(t), u = l.thousandSeparator, d = l.decimalSeparator, m = n !== 0 && e.indexOf(".") !== -1 || n && o, f = cu(e, a), h = f.beforeDecimal, g = f.afterDecimal, v = f.addNegation;
  return n !== void 0 && (g = yh(g, n, !!o)), u && (h = KS(h, u, i)), r && (h = r + h), s && (g = g + s), v && (h = "-" + h), e = h + (m && d || "") + g, e;
}
function li(e) {
  var t = e.decimalSeparator;
  t === void 0 && (t = ".");
  var n = e.thousandSeparator, o = e.allowedDecimalSeparators;
  return n === !0 && (n = ","), o || (o = [t, "."]), {
    decimalSeparator: t,
    thousandSeparator: n,
    allowedDecimalSeparators: o
  };
}
function sC(e, t) {
  e === void 0 && (e = "");
  var n = new RegExp("(-)"), o = new RegExp("(-)(.)*(-)"), r = n.test(e), s = o.test(e);
  return e = e.replace(/-/g, ""), r && !s && t && (e = "-" + e), e;
}
function aC(e, t) {
  return new RegExp("(^-)|[0-9]|" + vh(e), "g");
}
function iC(e, t, n) {
  return e === "" ? !0 : !t?.match(/\d/) && !n?.match(/\d/) && typeof e == "string" && !isNaN(Number(e));
}
function cC(e, t, n) {
  var o;
  t === void 0 && (t = ZS(e));
  var r = n.allowNegative, s = n.prefix;
  s === void 0 && (s = "");
  var a = n.suffix;
  a === void 0 && (a = "");
  var i = n.decimalScale, l = t.from, u = t.to, d = u.start, m = u.end, f = li(n), h = f.allowedDecimalSeparators, g = f.decimalSeparator, v = e[m] === g;
  if (Qr(e) && (e === s || e === a) && t.lastValue === "")
    return e;
  if (m - d === 1 && h.indexOf(e[d]) !== -1) {
    var b = i === 0 ? "" : g;
    e = e.substring(0, d) + b + e.substring(d + 1, e.length);
  }
  var w = function(N, P, $) {
    var I = !1, z = !1;
    s.startsWith("-") ? I = !1 : N.startsWith("--") ? (I = !1, z = !0) : a.startsWith("-") && N.length === a.length ? I = !1 : N[0] === "-" && (I = !0);
    var H = I ? 1 : 0;
    return z && (H = 2), H && (N = N.substring(H), P -= H, $ -= H), { value: N, start: P, end: $, hasNegation: I };
  }, C = w(e, d, m), S = C.hasNegation;
  o = C, e = o.value, d = o.start, m = o.end;
  var k = w(t.lastValue, l.start, l.end), E = k.start, T = k.end, D = k.value, x = e.substring(d, m);
  e.length && D.length && (E > D.length - a.length || T < s.length) && !(x && a.startsWith(x)) && (e = D);
  var M = 0;
  e.startsWith(s) ? M += s.length : d < s.length && (M = d), e = e.substring(M), m -= M;
  var O = e.length, _ = e.length - a.length;
  e.endsWith(a) ? O = _ : (m > _ || m > e.length - a.length) && (O = m), e = e.substring(0, O), e = sC(S ? "-" + e : e, r), e = (e.match(aC(g)) || []).join("");
  var B = e.indexOf(g);
  e = e.replace(new RegExp(vh(g), "g"), function(N, P) {
    return P === B ? "." : "";
  });
  var F = cu(e, r), L = F.beforeDecimal, V = F.afterDecimal, A = F.addNegation;
  return u.end - u.start < l.end - l.start && L === "" && v && !parseFloat(V) && (e = A ? "-" : ""), e;
}
function lC(e, t) {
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
function uC(e) {
  var t = li(e), n = t.thousandSeparator, o = t.decimalSeparator, r = e.prefix;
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
function dC(e) {
  e = uC(e), e.decimalSeparator, e.allowedDecimalSeparators, e.thousandsGroupStyle;
  var t = e.suffix, n = e.allowNegative, o = e.allowLeadingZeros, r = e.onKeyDown;
  r === void 0 && (r = Vn);
  var s = e.onBlur;
  s === void 0 && (s = Vn);
  var a = e.thousandSeparator, i = e.decimalScale, l = e.fixedDecimalScale, u = e.prefix;
  u === void 0 && (u = "");
  var d = e.defaultValue, m = e.value, f = e.valueIsNumericString, h = e.onValueChange, g = hh(e, ["decimalSeparator", "allowedDecimalSeparators", "thousandsGroupStyle", "suffix", "allowNegative", "allowLeadingZeros", "onKeyDown", "onBlur", "thousandSeparator", "decimalScale", "fixedDecimalScale", "prefix", "defaultValue", "value", "valueIsNumericString", "onValueChange"]), v = li(e), b = v.decimalSeparator, w = v.allowedDecimalSeparators, C = function(A) {
    return Gd(A, e);
  }, S = function(A, N) {
    return cC(A, N, e);
  }, k = Un(m) ? d : m, E = f ?? iC(k, u, t);
  Un(m) ? Un(d) || (E = E || typeof d == "number") : E = E || typeof m == "number";
  var T = function(A) {
    return gh(A) ? A : (typeof A == "number" && (A = bh(A)), E && typeof i == "number" ? Ud(A, i, !!l) : A);
  }, D = xh(T(m), T(d), !!E, C, S, h), x = D[0], M = x.numAsString, O = x.formattedValue, _ = D[1], B = function(A) {
    var N = A.target, P = A.key, $ = N.selectionStart, I = N.selectionEnd, z = N.value;
    if (z === void 0 && (z = ""), (P === "Backspace" || P === "Delete") && I < u.length && z !== "-") {
      A.preventDefault();
      return;
    }
    if ($ !== I) {
      r(A);
      return;
    }
    P === "Backspace" && z[0] === "-" && $ === u.length + 1 && n && bo(N, 1), i && l && (P === "Backspace" && z[$ - 1] === b ? (bo(N, $ - 1), A.preventDefault()) : P === "Delete" && z[$] === b && A.preventDefault()), w?.includes(P) && z[$] === b && bo(N, $ + 1);
    var H = a === !0 ? "," : a;
    P === "Backspace" && z[$ - 1] === H && bo(N, $ - 1), P === "Delete" && z[$] === H && bo(N, $ + 1), r(A);
  }, F = function(A) {
    var N = M;
    if (N.match(/\d/g) || (N = ""), o || (N = GS(N)), l && i && (N = Ud(N, i, l)), N !== M) {
      var P = Gd(N, e);
      _({
        formattedValue: P,
        value: N,
        floatValue: parseFloat(N)
      }, {
        event: A,
        source: vr.event
      });
    }
    s(A);
  }, L = function(A) {
    return A === b ? !0 : Qr(A);
  }, V = function(A) {
    var N = A.currentValue, P = A.lastValue, $ = A.formattedValue, I = A.currentValueIndex, z = A.formattedValueIndex, H = N[I], q = $[z], G = wh(P, N), re = G.to, se = function(te) {
      return S(te).indexOf(".") + u.length;
    };
    return m === 0 && l && i && N[re.start] === b && se(N) < I && se($) > z ? !1 : I >= re.start && I < re.end && w && w.includes(H) && q === b ? !0 : H === q;
  };
  return Object.assign(Object.assign({}, g), {
    value: O,
    valueIsNumericString: !1,
    isValidInputCharacter: L,
    isCharacterSame: V,
    onValueChange: _,
    format: C,
    removeFormatting: S,
    getCaretBoundary: function(A) {
      return lC(A, e);
    },
    onKeyDown: B,
    onBlur: F
  });
}
function fC(e) {
  var t = dC(e);
  return Bn.createElement(rC, Object.assign({}, t));
}
function Yd(e, t) {
  return /\d/.test(e) || e === t;
}
function pC(e, t, n, o) {
  let r = 0;
  for (let s = 0; s < t && s < e.length; s += 1) Yd(e[s], o) && (r += 1);
  if (r === 0) return Math.min(t, n.length);
  for (let s = 0; s < n.length; s += 1) if (Yd(n[s], o) && (r -= 1, r === 0))
    return s + 1;
  return n.length;
}
function mC(e, t) {
  let n = 0;
  for (; t + n < e.length && /\d/.test(e[t + n]); ) n += 1;
  return n;
}
function hC(e, { decimalSeparator: t, thousandSeparator: n, allowedDecimalSeparators: o, thousandsGroupStyle: r }) {
  const s = new Set([...o, t].filter((h) => h.length === 1)), a = e.split(""), i = a.reduce((h, g, v) => (s.has(g) && h.push(v), h), []);
  if (i.length === 0) return e;
  const l = i[i.length - 1], u = a[l], d = i.filter((h) => a[h] === u).length, m = r === "wan" ? 4 : 3;
  let f = -1;
  return d === 1 && (u === t ? f = l : u === n ? f = mC(e, l + 1) === m ? -1 : l : f = l), a.map((h, g) => g === f ? t : s.has(h) && h !== n ? "" : h).join("");
}
function Xd({ direction: e, style: t, ...n }) {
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
var Pc = {
  root: "m_e2f5cd4e",
  controls: "m_95e17d22",
  control: "m_80b4b171"
};
const gC = /^(0\.0*|-0(\.0*)?)$/, Jd = /^-?0\d+(\.\d+)?\.?$/, vC = /\.\d*0$/, Sh = /^-?\d+\.$/;
function Tc(e) {
  return typeof e == "string" && e !== "" && !Number.isNaN(Number(e));
}
function Ki(e) {
  return typeof e == "bigint";
}
function Gi(e) {
  return typeof e == "number" ? e < Number.MAX_SAFE_INTEGER : e === "" || Tc(e) && Number(e) < Number.MAX_SAFE_INTEGER;
}
function Ch(e, t) {
  return e === "" || e === "-" || !t && e.startsWith("-") ? !1 : /^-?\d+$/.test(e);
}
function Yi(e, t) {
  return typeof e == "bigint" ? !0 : e === "" || Ch(e, t);
}
function Vr(e) {
  if (!/^-?\d+$/.test(e)) return null;
  try {
    return BigInt(e);
  } catch {
    return null;
  }
}
function Ws(e) {
  if (typeof e == "bigint") return e;
  if (typeof e == "number" && Number.isFinite(e) && Number.isInteger(e)) return BigInt(e);
}
function na(e, t, n) {
  return t !== void 0 && e < t ? t : n !== void 0 && e > n ? n : e;
}
function yC(e) {
  return e.toString().replace(".", "").length;
}
function bC(e, t) {
  return (typeof e == "number" ? e < Number.MAX_SAFE_INTEGER : !Number.isNaN(Number(e))) && !Number.isNaN(e) && yC(t) < 14 && t !== "";
}
function wC(e, t, n) {
  return e === void 0 ? !0 : (t === void 0 || e >= t) && (n === void 0 || e <= n);
}
const Xi = {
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
}, jh = Fe((e, { size: t }) => ({ controls: { "--ni-chevron-size": We(t, "ni-chevron-size") } }));
function Zd(e, t) {
  return t ? `${e}.` : e;
}
function xC(e, t) {
  const n = Sh.test(e), o = t.trim ? e.replace(/^0+(?=\d)/, "") : e, r = parseFloat(o);
  if (Number.isNaN(r)) return o;
  if (!t.clamp) return t.trim ? Zd(r, n) : e;
  const s = r > Number.MAX_SAFE_INTEGER && t.max !== void 0 ? t.max : Xn(r, t.min, t.max);
  return !t.trim && s === r ? e : Zd(s, n);
}
function SC(e, t) {
  if (e === "" || e === "-") return e;
  const n = Vr(e);
  return n === null ? e : t.clampBehavior === "blur" ? na(n, t.min, t.max) : n;
}
const yr = po((e) => {
  const t = X([
    "Input",
    "InputWrapper",
    "NumberInput"
  ], Xi, e), { className: n, classNames: o, styles: r, unstyled: s, vars: a, onChange: i, onValueChange: l, value: u, defaultValue: d, max: m, min: f, step: h, hideControls: g, rightSection: v, isAllowed: b, clampBehavior: w, onBlur: C, allowDecimal: S, decimalScale: k, onKeyDown: E, onKeyDownCapture: T, handlersRef: D, startValue: x, disabled: M, rightSectionPointerEvents: O, allowNegative: _, readOnly: B, size: F, rightSectionWidth: L, stepHoldInterval: V, stepHoldDelay: A, allowLeadingZeros: N, withKeyboardEvents: P, trimLeadingZeroesOnBlur: $, allowedDecimalSeparators: I, selectAllOnFocus: z, onMinReached: H, onMaxReached: q, onFocus: G, attributes: re, ref: se, ...te } = t, Q = _ ?? !0, pe = N ?? !0, J = Ne({
    name: "NumberInput",
    classes: Pc,
    props: t,
    classNames: o,
    styles: r,
    unstyled: s,
    attributes: re,
    vars: a,
    varsResolver: jh
  }), { resolvedClassNames: W, resolvedStyles: ne } = Er({
    classNames: o,
    styles: r,
    props: t
  }), ue = p.useRef(Ki(u) || Ki(d) ? "bigint" : "number");
  Ki(u) ? ue.current = "bigint" : typeof u == "number" && (ue.current = "number");
  const ye = ue.current === "bigint", [ee, K] = Ue({
    value: u,
    defaultValue: d,
    finalValue: "",
    onChange: i
  }), U = A !== void 0 && V !== void 0, Y = p.useRef(null), de = p.useRef(null), je = p.useRef(0), Te = typeof f == "number" ? f : void 0, ve = typeof m == "number" ? m : void 0, we = typeof h == "number" ? h : Xi.step, ke = typeof x == "number" ? x : Xi.startValue, ze = Ws(f), be = Ws(m), kt = Ws(h) ?? BigInt(1), Ie = Ws(x) ?? BigInt(0), Et = (ae) => !Ch(ae, Q) || pe && Jd.test(ae) ? ae : Vr(ae) ?? ae, zo = (ae) => {
    const he = Number(ae);
    return Number.isSafeInteger(he) ? he : void 0;
  }, Ut = (ae, he) => {
    he.source === "event" && K(ye ? Et(ae.value) : bC(ae.floatValue, ae.value) && !gC.test(ae.value) && !(pe && Jd.test(ae.value)) && !vC.test(ae.value) && !Sh.test(ae.value) ? ae.floatValue : ae.value), l?.(ae, he);
  }, $n = (ae) => {
    const he = String(ae).match(/(?:\.(\d+))?(?:[eE]([+-]?\d+))?$/);
    return he ? Math.max(0, (he[1] ? he[1].length : 0) - (he[2] ? +he[2] : 0)) : 0;
  }, Kt = (ae) => {
    Y.current && typeof ae < "u" && Y.current.setSelectionRange(ae, ae);
  }, Bo = p.useRef(fa);
  Bo.current = () => {
    if (ye) {
      if (!Yi(ee, Q)) return;
      let Ze;
      const Qe = ee;
      if (typeof Qe == "bigint") {
        const ht = Qe + kt;
        be !== void 0 && ht > be && q?.(), Ze = be !== void 0 && ht > be ? be : ht;
      } else if (typeof Qe == "string" && Qe !== "") {
        const ht = Vr(Qe);
        if (ht === null) return;
        const Fn = ht + kt;
        be !== void 0 && Fn > be && q?.(), Ze = be !== void 0 && Fn > be ? be : Fn;
      } else Ze = na(Ie, ze, be);
      const nt = Ze.toString();
      K(Ze), l?.({
        floatValue: zo(Ze),
        formattedValue: nt,
        value: nt
      }, { source: "increment" }), setTimeout(() => Kt(Y.current?.value.length), 0);
      return;
    }
    if (!Gi(ee)) return;
    let ae;
    const he = $n(ee), Ho = $n(we), qo = Math.max(he, Ho), Rt = 10 ** qo;
    if (!Tc(ee) && (typeof ee != "number" || Number.isNaN(ee))) ae = Xn(ke, Te, ve);
    else if (ve !== void 0) {
      const Ze = (Math.round(Number(ee) * Rt) + Math.round(we * Rt)) / Rt;
      Ze > ve && q?.(), ae = Ze <= ve ? Ze : ve;
    } else ae = (Math.round(Number(ee) * Rt) + Math.round(we * Rt)) / Rt;
    const ct = ae.toFixed(qo);
    K(parseFloat(ct)), l?.({
      floatValue: parseFloat(ct),
      formattedValue: ct,
      value: ct
    }, { source: "increment" }), setTimeout(() => Kt(Y.current?.value.length), 0);
  };
  const Vo = p.useRef(fa);
  Vo.current = () => {
    if (ye) {
      if (!Yi(ee, Q)) return;
      let Qe;
      const nt = ze !== void 0 ? ze : Q ? void 0 : BigInt(0), ht = ee;
      if (typeof ht == "bigint") {
        const Wo = ht - kt;
        nt !== void 0 && Wo < nt && H?.(), Qe = nt !== void 0 && Wo < nt ? nt : Wo;
      } else if (typeof ht == "string" && ht !== "") {
        const Wo = Vr(ht);
        if (Wo === null) return;
        const Pi = Wo - kt;
        nt !== void 0 && Pi < nt && H?.(), Qe = nt !== void 0 && Pi < nt ? nt : Pi;
      } else Qe = na(Ie, nt, be);
      const Fn = Qe.toString();
      K(Qe), l?.({
        floatValue: zo(Qe),
        formattedValue: Fn,
        value: Fn
      }, { source: "decrement" }), setTimeout(() => Kt(Y.current?.value.length), 0);
      return;
    }
    if (!Gi(ee)) return;
    let ae;
    const he = Te !== void 0 ? Te : Q ? Number.MIN_SAFE_INTEGER : 0, Ho = $n(ee), qo = $n(we), Rt = Math.max(Ho, qo), ct = 10 ** Rt;
    if (!Tc(ee) && typeof ee != "number" || Number.isNaN(ee)) ae = Xn(ke, he, ve);
    else {
      const Qe = (Math.round(Number(ee) * ct) - Math.round(we * ct)) / ct;
      he !== void 0 && Qe < he && H?.(), ae = he !== void 0 && Qe < he ? he : Qe;
    }
    const Ze = ae.toFixed(Rt);
    K(parseFloat(Ze)), l?.({
      floatValue: parseFloat(Ze),
      formattedValue: Ze,
      value: Ze
    }, { source: "decrement" }), setTimeout(() => Kt(Y.current?.value.length), 0);
  };
  const at = (ae) => {
    const he = ae.clipboardData.getData("text"), Ho = te.decimalSeparator || ".", qo = te.thousandSeparator === !0 ? "," : te.thousandSeparator === !1 ? void 0 : te.thousandSeparator, Rt = hC(he, {
      decimalSeparator: Ho,
      thousandSeparator: qo,
      allowedDecimalSeparators: I || [".", ","],
      thousandsGroupStyle: te.thousandsGroupStyle
    });
    if (Rt !== he) {
      ae.preventDefault();
      const ct = Y.current;
      if (ct) {
        const Ze = ct.selectionStart ?? 0, Qe = ct.selectionEnd ?? 0, nt = ct.value, ht = nt.substring(0, Ze) + Rt + nt.substring(Qe);
        Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value")?.set?.call(ct, ht), ct.dispatchEvent(new Event("change", { bubbles: !0 }));
        const Fn = Ze + Rt.length;
        setTimeout(() => Kt(pC(ht, Fn, ct.value, Ho)), 0);
      }
    }
    te.onPaste?.(ae);
  }, sn = (ae) => {
    E?.(ae), !(B || !P) && (ae.key === "ArrowUp" && (ae.preventDefault(), Bo.current?.()), ae.key === "ArrowDown" && (ae.preventDefault(), Vo.current?.()));
  }, $s = (ae) => {
    if (T?.(ae), ae.key === "Backspace") {
      const he = Y.current;
      he && he.selectionStart === 0 && he.selectionStart === he.selectionEnd && (ae.preventDefault(), window.setTimeout(() => Kt(0), 0));
    }
  }, _s = (ae) => {
    z && window.setTimeout(() => Y.current?.select(), 0), G?.(ae);
  }, Ni = (ae) => {
    let he = ee;
    ye ? (w === "blur" && typeof he == "bigint" && (he = na(he, ze, be)), $ && typeof he == "string" && (he = SC(he, {
      min: ze,
      max: be,
      clampBehavior: w
    }))) : typeof he == "number" ? w === "blur" && (he = Xn(he, Te, ve)) : typeof he == "string" && (he = xC(he, {
      min: Te,
      max: ve,
      trim: !!$ && $n(he) < 15,
      clamp: w === "blur"
    })), ee !== he && K(he), C?.(ae);
  };
  Vf(D, {
    increment: Bo.current,
    decrement: Vo.current
  });
  const Fs = (ae) => {
    ae ? Bo.current?.() : Vo.current?.(), je.current += 1;
  }, Xe = (ae) => {
    if (Fs(ae), U) {
      const he = typeof V == "number" ? V : V(je.current);
      de.current = window.setTimeout(() => Xe(ae), he);
    }
  }, it = (ae, he) => {
    ae.preventDefault(), Y.current?.focus(), Fs(he), U && (de.current = window.setTimeout(() => Xe(he), A));
  }, _n = () => {
    de.current && window.clearTimeout(de.current), de.current = null, je.current = 0;
  }, Tv = /* @__PURE__ */ c.jsxs("div", {
    ...J("controls"),
    children: [/* @__PURE__ */ c.jsx(Vt, {
      ...J("control"),
      tabIndex: -1,
      "aria-hidden": !0,
      disabled: M || typeof ee == "number" && ve !== void 0 && ee >= ve || typeof ee == "bigint" && be !== void 0 && ee >= be,
      mod: { direction: "up" },
      onMouseDown: (ae) => ae.preventDefault(),
      onPointerDown: (ae) => {
        it(ae, !0);
      },
      onPointerUp: _n,
      onPointerLeave: _n,
      children: /* @__PURE__ */ c.jsx(Xd, { direction: "up" })
    }), /* @__PURE__ */ c.jsx(Vt, {
      ...J("control"),
      tabIndex: -1,
      "aria-hidden": !0,
      disabled: M || typeof ee == "number" && Te !== void 0 && ee <= Te || typeof ee == "bigint" && ze !== void 0 && ee <= ze,
      mod: { direction: "down" },
      onMouseDown: (ae) => ae.preventDefault(),
      onPointerDown: (ae) => {
        it(ae, !1);
      },
      onPointerUp: _n,
      onPointerLeave: _n,
      children: /* @__PURE__ */ c.jsx(Xd, { direction: "down" })
    })]
  });
  return /* @__PURE__ */ c.jsx(Lt, {
    component: fC,
    allowNegative: _,
    className: mn(Pc.root, n),
    size: F,
    ...te,
    inputMode: ye ? "numeric" : "decimal",
    readOnly: B,
    disabled: M,
    value: typeof ee == "bigint" ? ee.toString() : ee,
    getInputRef: Le(se, Y),
    onValueChange: Ut,
    rightSection: g || B || !(ye ? Yi(ee, Q) : Gi(ee)) ? v : v || Tv,
    classNames: W,
    styles: ne,
    unstyled: s,
    __staticSelector: "NumberInput",
    decimalScale: ye ? 0 : S ? k : 0,
    onPaste: at,
    onFocus: _s,
    onKeyDown: sn,
    onKeyDownCapture: $s,
    rightSectionPointerEvents: O ?? (M ? "none" : void 0),
    rightSectionWidth: L ?? `var(--ni-right-section-width-${F || "sm"})`,
    allowLeadingZeros: N,
    allowedDecimalSeparators: I,
    onBlur: Ni,
    attributes: re,
    isAllowed: (ae) => {
      if (!(!b || b(ae))) return !1;
      if (w !== "strict") return !0;
      if (!ye) return wC(ae.floatValue, Te, ve);
      if (ae.value === "" || ae.value === "-") return !0;
      const he = Vr(ae.value);
      return he === null ? !0 : (ze === void 0 || he >= ze) && (be === void 0 || he <= be);
    }
  });
});
yr.classes = {
  ...Lt.classes,
  ...Pc
};
yr.varsResolver = jh;
yr.displayName = "@mantine/core/NumberInput";
const lu = p.createContext(null), uu = po(((e) => {
  const { value: t, defaultValue: n, onChange: o, size: r, wrapperProps: s, children: a, name: i, readOnly: l, disabled: u, ...d } = X("RadioGroup", null, e), m = Ct(i), [f, h] = Ue({
    value: t,
    defaultValue: n,
    finalValue: "",
    onChange: o
  }), g = (v) => !l && h(typeof v == "string" ? v : v.currentTarget.value);
  return /* @__PURE__ */ c.jsx(lu, {
    value: {
      value: f,
      onChange: g,
      size: r,
      name: m,
      disabled: u
    },
    children: /* @__PURE__ */ c.jsx(It.Wrapper, {
      size: r,
      ...s,
      ...d,
      labelElement: "div",
      __staticSelector: "RadioGroup",
      children: /* @__PURE__ */ c.jsx(Am, {
        role: "radiogroup",
        children: a
      })
    })
  });
}));
uu.classes = It.Wrapper.classes;
uu.displayName = "@mantine/core/RadioGroup";
var kh = { card: "m_9dc8ae12" };
const Eh = p.createContext(null), CC = { withBorder: !0 }, Rh = Fe((e, { radius: t }) => ({ card: { "--card-radius": wt(t) } })), ui = le((e) => {
  const t = X("RadioCard", CC, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, checked: l, mod: u, withBorder: d, value: m, onClick: f, name: h, onKeyDown: g, attributes: v, ...b } = t, w = Ne({
    name: "RadioCard",
    classes: kh,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: v,
    vars: i,
    varsResolver: Rh,
    rootSelector: "card"
  }), { dir: C } = nn(), S = p.use(lu), k = typeof l == "boolean" ? l : S?.value === m || !1, E = h || S?.name, T = (D) => {
    if (g?.(D), !!E && [
      "ArrowDown",
      "ArrowUp",
      "ArrowLeft",
      "ArrowRight"
    ].includes(D.nativeEvent.code)) {
      D.preventDefault();
      const x = Array.from(document.querySelectorAll(`[role="radio"][name="${E}"]`)), M = x.findIndex((B) => B === D.target), O = M + 1 >= x.length ? 0 : M + 1, _ = M - 1 < 0 ? x.length - 1 : M - 1;
      D.nativeEvent.code === "ArrowDown" && (x[O].focus(), x[O].click()), D.nativeEvent.code === "ArrowUp" && (x[_].focus(), x[_].click()), D.nativeEvent.code === "ArrowLeft" && (x[C === "ltr" ? _ : O].focus(), x[C === "ltr" ? _ : O].click()), D.nativeEvent.code === "ArrowRight" && (x[C === "ltr" ? O : _].focus(), x[C === "ltr" ? O : _].click());
    }
  };
  return /* @__PURE__ */ c.jsx(Eh, {
    value: { checked: k },
    children: /* @__PURE__ */ c.jsx(Vt, {
      mod: [{
        "with-border": d,
        checked: k
      }, u],
      ...w("card"),
      ...b,
      role: "radio",
      "aria-checked": k,
      name: E,
      onClick: (D) => {
        f?.(D), S?.onChange(m || "");
      },
      onKeyDown: T
    })
  });
});
ui.displayName = "@mantine/core/RadioCard";
ui.classes = kh;
ui.varsResolver = Rh;
var Nh = {
  indicator: "m_717d7ff6",
  icon: "m_3e4da632",
  "indicator--outline": "m_2980836c"
};
const jC = { icon: nu }, Ph = Fe((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = Lo({
    color: n || e.primaryColor,
    theme: e
  }), l = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { indicator: {
    "--radio-size": We(o, "radio-size"),
    "--radio-radius": t === void 0 ? void 0 : wt(t),
    "--radio-color": s === "outline" ? l : ot(n, e),
    "--radio-icon-size": typeof o == "number" ? `calc(${We(o, "radio-size")} * 0.4)` : We(o, "radio-icon-size"),
    "--radio-icon-color": r ? ot(r, e) : vs(a, e) ? Rr({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), di = le((e) => {
  const t = X("RadioIndicator", jC, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, icon: l, radius: u, color: d, iconColor: m, autoContrast: f, checked: h, mod: g, variant: v, disabled: b, attributes: w, ...C } = t, S = Ne({
    name: "RadioIndicator",
    classes: Nh,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: w,
    vars: i,
    varsResolver: Ph,
    rootSelector: "indicator"
  }), k = p.use(Eh), E = typeof h == "boolean" ? h : k?.checked || !1;
  return /* @__PURE__ */ c.jsx(oe, {
    ...S("indicator", { variant: v }),
    variant: v,
    mod: [{
      checked: E,
      disabled: b
    }, g],
    ...C,
    children: /* @__PURE__ */ c.jsx(l, { ...S("icon") })
  });
});
di.displayName = "@mantine/core/RadioIndicator";
di.classes = Nh;
di.varsResolver = Ph;
var Th = {
  root: "m_f3f1af94",
  inner: "m_89c4f5e4",
  icon: "m_f3ed6b2b",
  radio: "m_8a3dbb89",
  "radio--outline": "m_1bfe9d39"
};
const kC = {
  labelPosition: "right",
  withErrorStyles: !0
}, Mh = Fe((e, { size: t, radius: n, color: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = Lo({
    color: o || e.primaryColor,
    theme: e
  }), l = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { root: {
    "--radio-size": We(t, "radio-size"),
    "--radio-radius": n === void 0 ? void 0 : wt(n),
    "--radio-color": s === "outline" ? l : ot(o, e),
    "--radio-icon-color": r ? ot(r, e) : vs(a, e) ? Rr({
      color: o,
      theme: e,
      autoContrast: a
    }) : void 0,
    "--radio-icon-size": We(t, "radio-icon-size")
  } };
}), so = le((e) => {
  const t = X("Radio", kC, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, id: l, size: u, label: d, labelPosition: m, description: f, error: h, radius: g, color: v, variant: b, disabled: w, wrapperProps: C, icon: S = nu, rootRef: k, iconColor: E, onChange: T, mod: D, attributes: x, withErrorStyles: M, checked: O, ..._ } = t, B = Ne({
    name: "Radio",
    classes: Th,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: x,
    vars: i,
    varsResolver: Mh
  }), F = p.use(lu), L = F?.size ?? u, V = t.size ? u : L, { styleProps: A, rest: N } = np(_), P = Ct(l), $ = [
    f ? `${P}-description` : void 0,
    h && typeof h != "boolean" ? `${P}-error` : void 0,
    N["aria-describedby"]
  ].filter(Boolean).join(" ") || void 0, I = F ? F.value === N.value : void 0, z = {
    checked: I ?? O,
    name: N.name ?? F?.name,
    onChange: (H) => {
      F?.onChange(H), T?.(H);
    },
    disabled: F?.disabled ?? w
  };
  return /* @__PURE__ */ c.jsx(Kl, {
    ...B("root"),
    __staticSelector: "Radio",
    __stylesApiProps: t,
    id: P,
    size: V,
    labelPosition: m,
    label: d,
    description: f,
    error: h,
    disabled: z.disabled,
    classNames: n,
    styles: s,
    unstyled: a,
    "data-checked": (I ?? O) || void 0,
    variant: b,
    ref: k,
    mod: D,
    attributes: x,
    ...A,
    ...C,
    children: /* @__PURE__ */ c.jsxs(oe, {
      ...B("inner"),
      mod: { "label-position": m },
      children: [/* @__PURE__ */ c.jsx(oe, {
        ...B("radio", {
          focusable: !0,
          variant: b
        }),
        ...N,
        ...z,
        component: "input",
        mod: {
          error: !!h,
          "with-error-styles": M
        },
        id: P,
        type: "radio",
        "aria-describedby": $
      }), /* @__PURE__ */ c.jsx(S, {
        ...B("icon"),
        "aria-hidden": !0
      })]
    })
  });
});
so.classes = Th;
so.varsResolver = Mh;
so.displayName = "@mantine/core/Radio";
so.Group = uu;
so.Card = ui;
so.Indicator = di;
function EC({ offset: e, position: t, defaultOpened: n }) {
  const [o, r] = p.useState(n), s = p.useRef(null), { x: a, y: i, elements: l, refs: u, update: d, placement: m } = Va({
    placement: t,
    middleware: [Cl({
      crossAxis: !0,
      padding: 5,
      rootBoundary: "document"
    })]
  }), f = m.includes("right") ? e : t.includes("left") ? e * -1 : 0, h = m.includes("bottom") ? e : t.includes("top") ? e * -1 : 0, g = p.useCallback(({ clientX: v, clientY: b }) => {
    !Number.isFinite(v) || !Number.isFinite(b) || u.setPositionReference({ getBoundingClientRect() {
      return {
        width: 0,
        height: 0,
        x: v,
        y: b,
        left: v + f,
        top: b + h,
        right: v,
        bottom: b
      };
    } });
  }, [l.reference]);
  return p.useEffect(() => {
    if (u.floating.current) {
      const v = s.current;
      v.addEventListener("mousemove", g);
      const b = jn(u.floating.current);
      return b.forEach((w) => {
        w.addEventListener("scroll", d);
      }), () => {
        v.removeEventListener("mousemove", g), b.forEach((w) => {
          w.removeEventListener("scroll", d);
        });
      };
    }
  }, [
    l.reference,
    u.floating.current,
    d,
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
var fi = {
  tooltip: "m_1b3c8819",
  arrow: "m_f898399f"
};
const RC = {
  refProp: "ref",
  withinPortal: !0,
  offset: 10,
  position: "right",
  zIndex: uo("popover")
}, Ah = Fe((e, { radius: t, color: n }) => ({ tooltip: {
  "--tooltip-radius": t === void 0 ? void 0 : wt(t),
  "--tooltip-bg": n ? ot(n, e) : void 0,
  "--tooltip-color": n ? "var(--mantine-color-white)" : void 0
} })), pi = le((e) => {
  const t = X("TooltipFloating", RC, e), { children: n, refProp: o, withinPortal: r, style: s, className: a, classNames: i, styles: l, unstyled: u, radius: d, color: m, label: f, offset: h, position: g, multiline: v, zIndex: b, disabled: w, defaultOpened: C, variant: S, vars: k, portalProps: E, attributes: T, ref: D, ...x } = t, M = bn(), O = Ne({
    name: "TooltipFloating",
    props: t,
    classes: fi,
    className: a,
    style: s,
    classNames: i,
    styles: l,
    unstyled: u,
    attributes: T,
    rootSelector: "tooltip",
    vars: k,
    varsResolver: Ah
  }), { handleMouseMove: _, x: B, y: F, opened: L, boundaryRef: V, floating: A, setOpened: N } = EC({
    offset: h,
    position: g,
    defaultOpened: C
  }), P = In(n);
  if (!P) throw new Error("[@mantine/core] Tooltip.Floating component children should be an element or a component that accepts ref, fragments, strings, numbers and other primitive values are not supported");
  const $ = Le(V, Ia(P), D), I = P.props, z = (q) => {
    I.onMouseEnter?.(q), _(q), N(!0);
  }, H = (q) => {
    I.onMouseLeave?.(q), N(!1);
  };
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [/* @__PURE__ */ c.jsx(dr, {
    ...E,
    withinPortal: r,
    children: /* @__PURE__ */ c.jsx(oe, {
      ...x,
      ...O("tooltip", { style: {
        ...ma(s, M),
        zIndex: b,
        display: !w && L ? "block" : "none",
        top: Number.isFinite(F) ? Math.round(F) : "",
        left: Number.isFinite(B) ? Math.round(B) : ""
      } }),
      variant: S,
      ref: A,
      mod: { multiline: v },
      children: f
    })
  }), p.cloneElement(P, {
    ...I,
    [o]: $,
    onMouseEnter: z,
    onMouseLeave: H
  })] });
});
pi.classes = fi;
pi.varsResolver = Ah;
pi.displayName = "@mantine/core/TooltipFloating";
const Ih = p.createContext({ withinGroup: !1 }), NC = {
  openDelay: 0,
  closeDelay: 0
};
function du(e) {
  const { openDelay: t, closeDelay: n, children: o } = X("TooltipGroup", NC, e);
  return /* @__PURE__ */ c.jsx(Ih, {
    value: { withinGroup: !0 },
    children: /* @__PURE__ */ c.jsx(kx, {
      delay: {
        open: t,
        close: n
      },
      children: o
    })
  });
}
du.displayName = "@mantine/core/TooltipGroup";
du.extend = (e) => e;
function PC(e) {
  if (e === void 0) return {
    shift: !0,
    flip: !0
  };
  const t = { ...e };
  return e.shift === void 0 && (t.shift = !0), e.flip === void 0 && (t.flip = !0), t;
}
function TC(e) {
  const t = PC(e.middlewares), n = [Lp(e.offset)];
  return t.shift && n.push(Cl(typeof t.shift == "boolean" ? { padding: 8 } : {
    padding: 8,
    ...t.shift
  })), t.flip && n.push(typeof t.flip == "boolean" ? Cc() : Cc(t.flip)), n.push(Op({
    element: e.arrowRef,
    padding: e.arrowOffset
  })), t.inline ? n.push(typeof t.inline == "boolean" ? Wr() : Wr(t.inline)) : e.inline && n.push(Wr()), n;
}
function MC(e) {
  const [t, n] = p.useState(e.defaultOpened), o = typeof e.opened == "boolean" ? e.opened : t, r = p.use(Ih).withinGroup, s = Ct(), a = p.useCallback((E) => {
    n(E), E && b(s);
  }, [s]), { x: i, y: l, context: u, refs: d, placement: m, middlewareData: { arrow: { x: f, y: h } = {} } } = Va({
    strategy: e.strategy,
    placement: e.position,
    open: o,
    onOpenChange: a,
    middleware: TC(e),
    whileElementsMounted: Sc
  }), { delay: g, currentId: v, setCurrentId: b } = Ex(u, { id: s }), { getReferenceProps: w, getFloatingProps: C } = Bp([
    Fp(u, {
      enabled: e.events?.hover,
      delay: r ? g : {
        open: e.openDelay,
        close: e.closeDelay
      },
      mouseOnly: !e.events?.touch,
      handleClose: e.interactive ? Hp() : null
    }),
    Ax(u, {
      enabled: e.events?.focus,
      visibleOnly: !0
    }),
    Dx(u, { role: "tooltip" }),
    Tx(u, { enabled: typeof e.opened > "u" })
  ]), S = p.useRef(m);
  fr(() => {
    S.current !== m && (S.current = m, e.onPositionChange?.(m));
  }, [m]);
  const k = o && v && v !== s;
  return {
    x: i,
    y: l,
    arrowX: f,
    arrowY: h,
    reference: d.setReference,
    floating: d.setFloating,
    getFloatingProps: C,
    getReferenceProps: w,
    isGroupPhase: k,
    opened: o,
    placement: m
  };
}
const AC = {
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
  zIndex: uo("popover"),
  middlewares: {
    flip: !0,
    shift: !0,
    inline: !1
  }
}, Dh = Fe((e, { radius: t, color: n, variant: o, autoContrast: r }) => {
  const s = e.variantColorResolver({
    theme: e,
    color: n || e.primaryColor,
    autoContrast: r,
    variant: o || "filled"
  });
  return { tooltip: {
    "--tooltip-radius": t === void 0 ? void 0 : wt(t),
    "--tooltip-bg": n ? s.background : void 0,
    "--tooltip-color": n ? s.color : void 0
  } };
}), Dr = le((e) => {
  const t = X("Tooltip", AC, e), { children: n, position: o, refProp: r, label: s, openDelay: a, closeDelay: i, onPositionChange: l, opened: u, defaultOpened: d, withinPortal: m, radius: f, color: h, classNames: g, styles: v, unstyled: b, style: w, className: C, withArrow: S, arrowSize: k, arrowOffset: E, arrowRadius: T, arrowPosition: D, offset: x, transitionProps: M, multiline: O, events: _, interactive: B, zIndex: F, disabled: L, onClick: V, onMouseEnter: A, onMouseLeave: N, inline: P, variant: $, keepMounted: I, vars: z, portalProps: H, mod: q, floatingStrategy: G, middlewares: re, autoContrast: se, attributes: te, target: Q, ref: pe, ...J } = t, { dir: W } = nn(), ne = p.useRef(null), ue = MC({
    position: Pl(W, o),
    closeDelay: i,
    openDelay: a,
    onPositionChange: l,
    opened: u,
    defaultOpened: d,
    events: _,
    interactive: B,
    arrowRef: ne,
    arrowOffset: E,
    offset: typeof x == "number" ? x + (S ? k / 2 : 0) : x,
    inline: P,
    strategy: G,
    middlewares: re
  });
  p.useEffect(() => {
    const ve = Q instanceof HTMLElement ? Q : typeof Q == "string" ? document.querySelector(Q) : Q?.current || null;
    ve && ue.reference(ve);
  }, [Q, ue]);
  const ye = Ne({
    name: "Tooltip",
    props: t,
    classes: fi,
    className: C,
    style: w,
    classNames: g,
    styles: v,
    unstyled: b,
    attributes: te,
    rootSelector: "tooltip",
    vars: z,
    varsResolver: Dh
  }), ee = In(n);
  if (!Q && !ee) throw new Error("[@mantine/core] Tooltip component children should be an element or a component that accepts ref, fragments, strings, numbers and other primitive values are not supported");
  const K = ye("tooltip"), U = B && !L && !!ue.opened, Y = D === "merge" && S ? Kp({
    position: ue.placement,
    dir: W
  }) : void 0;
  if (Q) {
    const ve = Nd(M, {
      duration: 100,
      transition: "fade"
    });
    return /* @__PURE__ */ c.jsx(c.Fragment, { children: /* @__PURE__ */ c.jsx(dr, {
      ...H,
      withinPortal: m,
      children: /* @__PURE__ */ c.jsx(pr, {
        ...ve,
        keepMounted: I,
        mounted: !L && !!ue.opened,
        duration: ue.isGroupPhase ? 10 : ve.duration,
        children: (we) => /* @__PURE__ */ c.jsxs(oe, {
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
          children: [s, /* @__PURE__ */ c.jsx(ba, {
            ref: ne,
            arrowX: ue.arrowX,
            arrowY: ue.arrowY,
            visible: S,
            position: ue.placement,
            arrowSize: k,
            arrowOffset: E,
            arrowRadius: T,
            arrowPosition: D,
            ...ye("arrow")
          })]
        })
      })
    }) });
  }
  const de = ee.props, je = Le(ue.reference, Ia(ee), pe), Te = Nd(M, {
    duration: 100,
    transition: "fade"
  });
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [/* @__PURE__ */ c.jsx(dr, {
    ...H,
    withinPortal: m,
    children: /* @__PURE__ */ c.jsx(pr, {
      ...Te,
      keepMounted: I,
      mounted: !L && !!ue.opened,
      duration: ue.isGroupPhase ? 10 : Te.duration,
      children: (ve) => /* @__PURE__ */ c.jsxs(oe, {
        ...J,
        "data-fixed": G === "fixed" || void 0,
        variant: $,
        mod: [{
          multiline: O,
          interactive: U
        }, q],
        ...ue.getFloatingProps({
          ref: ue.floating,
          className: ye("tooltip").className,
          style: {
            ...ye("tooltip").style,
            ...ve,
            ...Y,
            zIndex: F,
            top: ue.y ?? 0,
            left: ue.x ?? 0
          }
        }),
        children: [s, /* @__PURE__ */ c.jsx(ba, {
          ref: ne,
          arrowX: ue.arrowX,
          arrowY: ue.arrowY,
          visible: S,
          position: ue.placement,
          arrowSize: k,
          arrowOffset: E,
          arrowRadius: T,
          arrowPosition: D,
          ...ye("arrow")
        })]
      })
    })
  }), p.cloneElement(ee, ue.getReferenceProps({
    onClick: V,
    onMouseEnter: A,
    onMouseLeave: N,
    onMouseMove: t.onMouseMove,
    onPointerDown: t.onPointerDown,
    onPointerEnter: t.onPointerEnter,
    ...de,
    className: mn(C, de.className),
    [r]: je
  }))] });
});
Dr.classes = fi;
Dr.varsResolver = Dh;
Dr.displayName = "@mantine/core/Tooltip";
Dr.Floating = pi;
Dr.Group = du;
var Lh = {
  root: "m_cf365364",
  indicator: "m_9e182ccd",
  label: "m_1738fcb2",
  input: "m_1714d588",
  control: "m_69686b9b",
  innerLabel: "m_78882f40"
};
const IC = { withItemsBorders: !0 }, Oh = Fe((e, { radius: t, color: n, transitionDuration: o, size: r, transitionTimingFunction: s }) => ({ root: {
  "--sc-radius": t === void 0 ? void 0 : wt(t),
  "--sc-color": n ? ot(n, e) : void 0,
  "--sc-shadow": n ? void 0 : "var(--mantine-shadow-xs)",
  "--sc-transition-duration": o === void 0 ? void 0 : `${o}ms`,
  "--sc-transition-timing-function": s,
  "--sc-padding": We(r, "sc-padding"),
  "--sc-font-size": ua(r)
} })), Io = po((e) => {
  const t = X("SegmentedControl", IC, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, data: l, value: u, defaultValue: d, onChange: m, size: f, name: h, disabled: g, readOnly: v, fullWidth: b, orientation: w, radius: C, color: S, transitionDuration: k, transitionTimingFunction: E, variant: T, autoContrast: D, withItemsBorders: x, mod: M, attributes: O, ref: _, ...B } = t, F = Ne({
    name: "SegmentedControl",
    props: t,
    classes: Lh,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: O,
    vars: i,
    varsResolver: Oh
  }), L = bn(), V = l.map((J) => _b(J) ? {
    label: `${J}`,
    value: J
  } : J), A = Tb(), [N, P] = p.useState(Qu()), [$, I] = p.useState(null), [z, H] = p.useState({}), q = (J, W) => {
    J === null || z[W] === J || (z[W] = J, H({ ...z }));
  }, [G, re] = Ue({
    value: u,
    defaultValue: d,
    finalValue: Array.isArray(l) ? V.find((J) => !J.disabled)?.value ?? l[0]?.value ?? null : null,
    onChange: m
  }), se = Ct(h), te = V.map((J) => `${J.value}`), Q = V.map((J) => /* @__PURE__ */ p.createElement(oe, {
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
    __vars: { "--sc-label-color": S !== void 0 ? Rr({
      color: S,
      theme: L,
      autoContrast: D
    }) : void 0 },
    key: `${J.value}-label`
  }, /* @__PURE__ */ c.jsx("span", {
    ...F("innerLabel"),
    children: J.label
  })))), pe = Le(_, I);
  return od(() => {
    P(Qu());
  }, [l.length]), od(() => {
    H((J) => {
      const W = {};
      return te.forEach((ne) => {
        ne in J && (W[ne] = J[ne]);
      }), Object.keys(W).length === Object.keys(J).length ? J : W;
    });
  }, [te]), l.length === 0 ? null : /* @__PURE__ */ c.jsxs(oe, {
    ...F("root"),
    variant: T,
    size: f,
    ref: pe,
    mod: [{
      "full-width": b,
      orientation: w,
      initialized: A,
      "with-items-borders": x
    }, M],
    ...B,
    role: "radiogroup",
    "data-disabled": g,
    children: [typeof G < "u" && /* @__PURE__ */ c.jsx(Ua, {
      target: z[`${G}`],
      parent: $,
      component: "span",
      transitionDuration: "var(--sc-transition-duration)",
      ...F("indicator")
    }, N), Q]
  });
});
Io.classes = Lh;
Io.varsResolver = Oh;
Io.displayName = "@mantine/core/SegmentedControl";
const DC = {
  size: "sm",
  withCheckIcon: !0,
  allowDeselect: !0,
  checkIconPosition: "left",
  openOnFocus: !0
}, sr = po((e) => {
  const t = X([
    "Input",
    "InputWrapper",
    "Select"
  ], DC, e), { classNames: n, styles: o, unstyled: r, vars: s, dropdownOpened: a, defaultDropdownOpened: i, onDropdownClose: l, onDropdownOpen: u, onFocus: d, onBlur: m, onClick: f, onChange: h, data: g, value: v, defaultValue: b, selectFirstOptionOnChange: w, selectFirstOptionOnDropdownOpen: C, onOptionSubmit: S, comboboxProps: k, readOnly: E, disabled: T, filter: D, limit: x, withScrollArea: M, maxDropdownHeight: O, floatingHeight: _, size: B, searchable: F, rightSection: L, checkIconPosition: V, withCheckIcon: A, withAlignedLabels: N, nothingFoundMessage: P, name: $, form: I, searchValue: z, defaultSearchValue: H, onSearchChange: q, allowDeselect: G, error: re, rightSectionPointerEvents: se, id: te, clearable: Q, clearSectionMode: pe, clearButtonProps: J, hiddenInputProps: W, renderOption: ne, onClear: ue, autoComplete: ye, scrollAreaProps: ee, __defaultRightSection: K, __clearSection: U, __clearable: Y, chevronColor: de, autoSelectOnBlur: je, openOnFocus: Te, attributes: ve, ...we } = t, ke = p.useMemo(() => Cm(g), [g]), ze = p.useRef({}), be = p.useMemo(() => jm(ke), [ke]), kt = Ct(te), [Ie, Et, zo] = Ue({
    value: v,
    defaultValue: b,
    finalValue: null,
    onChange: h
  }), Ut = Ie != null ? `${Ie}` in be ? be[`${Ie}`] : ze.current[`${Ie}`] : void 0, $n = Eb(Ut), [Kt, Bo, Vo] = Ue({
    value: z,
    defaultValue: H,
    finalValue: Ut ? Ut.label : "",
    onChange: q
  }), at = ql({
    opened: a,
    defaultOpened: i,
    onDropdownOpen: () => {
      u?.(), C ? at.selectFirstOption() : at.updateSelectedOptionIndex("active", { scrollIntoView: !0 });
    },
    onDropdownClose: () => {
      l?.(), setTimeout(at.resetSelectedOption, 0);
    }
  }), sn = (Xe) => {
    Bo(Xe), at.resetSelectedOption();
  }, { resolvedClassNames: $s, resolvedStyles: _s } = Er({
    props: t,
    styles: o,
    classNames: n
  });
  p.useEffect(() => {
    w && at.selectFirstOption();
  }, [w, Kt]), p.useEffect(() => {
    v === null && sn(""), v != null && Ut && ($n?.value !== Ut.value || $n?.label !== Ut.label) && sn(Ut.label);
  }, [v, Ut]), p.useEffect(() => {
    !zo && !Vo && sn(Ie != null ? `${Ie}` in be ? be[`${Ie}`]?.label : ze.current[`${Ie}`]?.label || "" : "");
  }, [be, Ie]), p.useEffect(() => {
    Ie && `${Ie}` in be && (ze.current[`${Ie}`] = be[`${Ie}`]);
  }, [be, Ie]);
  const Ni = /* @__PURE__ */ c.jsx(Ee.ClearButton, {
    ...J,
    onClear: () => {
      Et(null, null), sn(""), ue?.();
    }
  }), Fs = Q && Ie != null && !T && !E;
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [/* @__PURE__ */ c.jsxs(Ee, {
    store: at,
    __staticSelector: "Select",
    classNames: $s,
    styles: _s,
    unstyled: r,
    readOnly: E,
    size: B,
    attributes: ve,
    floatingHeight: _,
    keepMounted: je,
    onOptionSubmit: (Xe) => {
      S?.(Xe);
      const it = G && `${be[Xe].value}` == `${Ie}` ? null : be[Xe], _n = it ? it.value : null;
      _n !== Ie && Et(_n, it), !zo && sn(_n != null && it?.label || ""), at.closeDropdown();
    },
    ...k,
    children: [/* @__PURE__ */ c.jsx(Ee.Target, {
      targetType: F ? "input" : "button",
      autoComplete: ye,
      withExpandedAttribute: !0,
      children: /* @__PURE__ */ c.jsx(Lt, {
        id: kt,
        __defaultRightSection: /* @__PURE__ */ c.jsx(Ee.Chevron, {
          size: B,
          error: re,
          unstyled: r,
          color: de
        }),
        __clearSection: Ni,
        __clearable: Fs,
        __clearSectionMode: pe,
        rightSection: L,
        rightSectionPointerEvents: se || "none",
        ...we,
        size: B,
        __staticSelector: "Select",
        disabled: T,
        readOnly: E || !F,
        value: Kt,
        onChange: (Xe) => {
          if (cS(Xe)) {
            if (!E) {
              const it = BS(be, Xe.currentTarget.value);
              it && `${it.value}` != `${Ie}` && (Et(it.value, it), !zo && sn(it.label));
            }
            return;
          }
          sn(Xe.currentTarget.value), at.openDropdown(), w && at.selectFirstOption();
        },
        onFocus: (Xe) => {
          Te && F && at.openDropdown(), d?.(Xe);
        },
        onBlur: (Xe) => {
          je && at.clickSelectedOption(), at.closeDropdown();
          const it = Ie != null && (`${Ie}` in be ? be[`${Ie}`] : ze.current[`${Ie}`]);
          sn(it && it.label || ""), m?.(Xe);
        },
        onClick: (Xe) => {
          F ? at.openDropdown() : at.toggleDropdown(), f?.(Xe);
        },
        classNames: $s,
        styles: _s,
        unstyled: r,
        pointer: !F,
        error: re,
        attributes: ve
      })
    }), /* @__PURE__ */ c.jsx(iS, {
      data: ke,
      hidden: E || T,
      filter: D,
      search: Kt,
      limit: x,
      hiddenWhenEmpty: !P,
      withScrollArea: M,
      maxDropdownHeight: O,
      filterOptions: !!F && Ut?.label !== Kt,
      value: Ie,
      checkIconPosition: V,
      withCheckIcon: A,
      withAlignedLabels: N,
      nothingFoundMessage: P,
      unstyled: r,
      labelId: we.label ? `${kt}-label` : void 0,
      "aria-label": we.label ? void 0 : we["aria-label"],
      renderOption: ne,
      scrollAreaProps: ee
    })]
  }), /* @__PURE__ */ c.jsx(Ee.HiddenInput, {
    value: Ie,
    name: $,
    form: I,
    disabled: T,
    ...W
  })] });
});
sr.classes = {
  ...Lt.classes,
  ...Ee.classes
};
sr.displayName = "@mantine/core/Select";
function $h(e) {
  if (e !== void 0)
    return typeof e == "number" ? De(e) : e;
}
function LC({ spacing: e, verticalSpacing: t, cols: n, minColWidth: o, autoRows: r, selector: s }) {
  const a = bn(), i = t === void 0 ? e : t, l = o !== void 0, u = pl({
    "--sg-spacing-x": Tt(nr(e)),
    "--sg-spacing-y": Tt(nr(i)),
    "--sg-auto-rows": r,
    ...l ? { "--sg-min-col-width": $h(o) } : { "--sg-cols": nr(n)?.toString() }
  }), d = Gs(a.breakpoints).reduce((f, h) => (f[h] || (f[h] = {}), typeof e == "object" && e[h] !== void 0 && (f[h]["--sg-spacing-x"] = Tt(e[h])), typeof i == "object" && i[h] !== void 0 && (f[h]["--sg-spacing-y"] = Tt(i[h])), !l && typeof n == "object" && n[h] !== void 0 && (f[h]["--sg-cols"] = n[h]), f), {}), m = lb(Gs(d), a.breakpoints).filter((f) => Gs(d[f.value]).length > 0).map((f) => ({
    query: `(min-width: ${a.breakpoints[f.value]})`,
    styles: d[f.value]
  }));
  return /* @__PURE__ */ c.jsx(fl, {
    styles: u,
    media: m,
    selector: s
  });
}
function Ji(e) {
  return typeof e == "object" && e !== null ? Gs(e) : [];
}
function OC(e) {
  return e.sort((t, n) => la(t) - la(n));
}
function $C({ spacing: e, verticalSpacing: t, cols: n, minColWidth: o }) {
  return OC(Array.from(/* @__PURE__ */ new Set([
    ...Ji(e),
    ...Ji(t),
    ...o !== void 0 ? [] : Ji(n)
  ])));
}
function _C({ spacing: e, verticalSpacing: t, cols: n, minColWidth: o, autoRows: r, selector: s }) {
  const a = t === void 0 ? e : t, i = o !== void 0, l = pl({
    "--sg-spacing-x": Tt(nr(e)),
    "--sg-spacing-y": Tt(nr(a)),
    "--sg-auto-rows": r,
    ...i ? { "--sg-min-col-width": $h(o) } : { "--sg-cols": nr(n)?.toString() }
  }), u = $C({
    spacing: e,
    verticalSpacing: t,
    cols: n,
    minColWidth: o
  }), d = u.reduce((f, h) => (f[h] || (f[h] = {}), typeof e == "object" && e[h] !== void 0 && (f[h]["--sg-spacing-x"] = Tt(e[h])), typeof a == "object" && a[h] !== void 0 && (f[h]["--sg-spacing-y"] = Tt(a[h])), !i && typeof n == "object" && n[h] !== void 0 && (f[h]["--sg-cols"] = n[h]), f), {}), m = u.map((f) => ({
    query: `simple-grid (min-width: ${f})`,
    styles: d[f]
  }));
  return /* @__PURE__ */ c.jsx(fl, {
    styles: l,
    container: m,
    selector: s
  });
}
var _h = {
  container: "m_925c2d2c",
  root: "m_2415a157"
};
const FC = {
  cols: 1,
  spacing: "md",
  type: "media"
}, Lr = le((e) => {
  const t = X("SimpleGrid", FC, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, cols: l, verticalSpacing: u, spacing: d, type: m, minColWidth: f, autoFlow: h, autoRows: g, attributes: v, ...b } = t, w = Ne({
    name: "SimpleGrid",
    classes: _h,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: v,
    vars: i
  }), C = tp(), S = f !== void 0 ? h || "auto-fill" : void 0;
  return m === "container" ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [/* @__PURE__ */ c.jsx(_C, {
    ...t,
    selector: `.${C}`
  }), /* @__PURE__ */ c.jsx("div", {
    ...w("container"),
    children: /* @__PURE__ */ c.jsx(oe, {
      ...w("root", { className: C }),
      ...b,
      "data-auto-cols": S
    })
  })] }) : /* @__PURE__ */ c.jsxs(c.Fragment, { children: [/* @__PURE__ */ c.jsx(LC, {
    ...t,
    selector: `.${C}`
  }), /* @__PURE__ */ c.jsx(oe, {
    ...w("root", { className: C }),
    ...b,
    "data-auto-cols": S
  })] });
});
Lr.classes = _h;
Lr.displayName = "@mantine/core/SimpleGrid";
const [zC, BC] = tn("Table component was not found in the tree");
var Ss = {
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
function VC(e, t) {
  if (!t) return;
  const n = {};
  return t.columnBorder && e.withColumnBorders && (n["data-with-column-border"] = !0), t.rowBorder && e.withRowBorders && (n["data-with-row-border"] = !0), t.striped && e.striped && (n["data-striped"] = e.striped), t.highlightOnHover && e.highlightOnHover && (n["data-hover"] = !0), t.captionSide && e.captionSide && (n["data-side"] = e.captionSide), t.stickyHeader && e.stickyHeader && (n["data-sticky"] = !0), n;
}
function Oo(e, t) {
  const n = `Table${e.charAt(0).toUpperCase()}${e.slice(1)}`, o = le((r) => {
    const s = X(n, {}, r), { classNames: a, className: i, style: l, styles: u, ...d } = s, m = BC();
    return /* @__PURE__ */ c.jsx(oe, {
      component: e,
      ...VC(m, t),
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
  return o.displayName = `@mantine/core/${n}`, o.classes = Ss, o;
}
const Mc = Oo("th", { columnBorder: !0 }), Fh = Oo("td", { columnBorder: !0 }), oa = Oo("tr", {
  rowBorder: !0,
  striped: !0,
  highlightOnHover: !0
}), zh = Oo("thead", { stickyHeader: !0 }), Bh = Oo("tbody"), Vh = Oo("tfoot"), Hh = Oo("caption", { captionSide: !0 }), HC = { type: "scrollarea" }, qh = Fe((e, { minWidth: t, maxHeight: n, type: o }) => ({ scrollContainer: {
  "--table-min-width": De(t),
  "--table-max-height": De(n),
  "--table-overflow": o === "native" ? "auto" : void 0
} })), mi = le((e) => {
  const t = X("TableScrollContainer", HC, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, children: l, minWidth: u, maxHeight: d, type: m, scrollAreaProps: f, attributes: h, ...g } = t, v = Ne({
    name: "TableScrollContainer",
    classes: Ss,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: h,
    vars: i,
    varsResolver: qh,
    rootSelector: "scrollContainer"
  });
  return /* @__PURE__ */ c.jsx(oe, {
    component: m === "scrollarea" ? mo : "div",
    ...m === "scrollarea" ? d ? {
      offsetScrollbars: "xy",
      ...f
    } : {
      offsetScrollbars: "x",
      ...f
    } : {},
    ...v("scrollContainer"),
    ...g,
    children: /* @__PURE__ */ c.jsx("div", {
      ...v("scrollContainerInner"),
      children: l
    })
  });
});
mi.classes = Ss;
mi.varsResolver = qh;
mi.displayName = "@mantine/core/TableScrollContainer";
function fu({ data: e }) {
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    e.caption && /* @__PURE__ */ c.jsx(Hh, { children: e.caption }),
    e.head && /* @__PURE__ */ c.jsx(zh, { children: /* @__PURE__ */ c.jsx(oa, { children: e.head.map((t, n) => /* @__PURE__ */ c.jsx(Mc, { children: t }, n)) }) }),
    e.body && /* @__PURE__ */ c.jsx(Bh, { children: e.body.map((t, n) => /* @__PURE__ */ c.jsx(oa, { children: t.map((o, r) => /* @__PURE__ */ c.jsx(Fh, { children: o }, r)) }, n)) }),
    e.foot && /* @__PURE__ */ c.jsx(Vh, { children: /* @__PURE__ */ c.jsx(oa, { children: e.foot.map((t, n) => /* @__PURE__ */ c.jsx(Mc, { children: t }, n)) }) })
  ] });
}
fu.displayName = "@mantine/core/TableDataRenderer";
const qC = {
  withRowBorders: !0,
  verticalSpacing: 7
}, Wh = Fe((e, { layout: t, captionSide: n, horizontalSpacing: o, verticalSpacing: r, borderColor: s, stripedColor: a, highlightOnHoverColor: i, striped: l, highlightOnHover: u, stickyHeaderOffset: d, stickyHeader: m }) => ({ table: {
  "--table-layout": t,
  "--table-caption-side": n,
  "--table-horizontal-spacing": Tt(o),
  "--table-vertical-spacing": Tt(r),
  "--table-border-color": s ? ot(s, e) : void 0,
  "--table-striped-color": l && a ? ot(a, e) : void 0,
  "--table-highlight-on-hover-color": u && i ? ot(i, e) : void 0,
  "--table-sticky-header-offset": m ? De(d) : void 0
} })), ft = le((e) => {
  const t = X("Table", qC, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, horizontalSpacing: l, verticalSpacing: u, captionSide: d, stripedColor: m, highlightOnHoverColor: f, striped: h, highlightOnHover: g, withColumnBorders: v, withRowBorders: b, withTableBorder: w, borderColor: C, layout: S, data: k, children: E, stickyHeader: T, stickyHeaderOffset: D, mod: x, tabularNums: M, attributes: O, ..._ } = t, B = Ne({
    name: "Table",
    props: t,
    className: o,
    style: r,
    classes: Ss,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: O,
    rootSelector: "table",
    vars: i,
    varsResolver: Wh,
    stable: !0
  }), F = h === !0 ? "odd" : h || void 0, L = d || "bottom", V = p.useMemo(() => ({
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
  return /* @__PURE__ */ c.jsx(zC, {
    value: V,
    children: /* @__PURE__ */ c.jsx(oe, {
      component: "table",
      mod: [{
        withTableBorder: w,
        tabularNums: M
      }, x],
      ...B("table"),
      ..._,
      children: E || !!k && /* @__PURE__ */ c.jsx(fu, { data: k })
    })
  });
});
ft.classes = Ss;
ft.varsResolver = Wh;
ft.displayName = "@mantine/core/Table";
ft.Td = Fh;
ft.Th = Mc;
ft.Tr = oa;
ft.Thead = zh;
ft.Tbody = Bh;
ft.Tfoot = Vh;
ft.Caption = Hh;
ft.ScrollContainer = mi;
ft.DataRenderer = fu;
const [WC, pu] = tn("Tabs component was not found in the tree");
var Cs = {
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
const mu = le((e) => {
  const t = X("TabsList", null, e), { children: n, className: o, grow: r, justify: s, classNames: a, styles: i, style: l, mod: u, ...d } = t, m = pu();
  return /* @__PURE__ */ c.jsx(oe, {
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
mu.classes = Cs;
mu.displayName = "@mantine/core/TabsList";
const hu = le((e) => {
  const t = X("TabsPanel", null, e), { children: n, className: o, value: r, classNames: s, styles: a, style: i, mod: l, keepMounted: u, ...d } = t, m = ul(), f = pu();
  p.useEffect(() => (f.setMountedPanel(r, !0), () => {
    f.setMountedPanel(r, !1);
  }), [r]);
  const h = f.value === r, g = f.keepMounted || u, v = f.keepMountedMode !== "display-none", b = g && v && m !== "test" ? /* @__PURE__ */ c.jsx(p.Activity, {
    mode: h ? "visible" : "hidden",
    children: n
  }) : g || h ? n : null;
  return /* @__PURE__ */ c.jsx(oe, {
    ...f.getStyles("panel", {
      className: o,
      classNames: s,
      styles: a,
      style: [i, h ? void 0 : { display: "none" }],
      props: t
    }),
    mod: [{ orientation: f.orientation }, l],
    role: "tabpanel",
    id: f.getPanelId(r),
    "aria-labelledby": f.getTabId(r),
    ...d,
    children: b
  });
});
hu.classes = Cs;
hu.displayName = "@mantine/core/TabsPanel";
const gu = le((e) => {
  const t = X("TabsTab", null, e), { className: n, children: o, rightSection: r, leftSection: s, value: a, onClick: i, onKeyDown: l, disabled: u, color: d, style: m, classNames: f, styles: h, vars: g, mod: v, tabIndex: b, ...w } = t, C = bn(), { dir: S } = nn(), k = pu(), E = a === k.value, T = (x) => {
    k.onChange(k.allowTabDeactivation && a === k.value ? null : a), i?.(x);
  }, D = {
    classNames: f,
    styles: h,
    props: t
  };
  return /* @__PURE__ */ c.jsxs(Vt, {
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
      active: E,
      disabled: u,
      orientation: k.orientation,
      inverted: k.inverted,
      placement: k.orientation === "vertical" && k.placement
    }, v],
    role: "tab",
    id: k.getTabId(a),
    "aria-selected": E,
    tabIndex: b !== void 0 ? b : E || k.value === null ? 0 : -1,
    "aria-controls": k.mountedPanels.current.has(a) ? k.getPanelId(a) : void 0,
    onClick: T,
    __vars: { "--tabs-color": d ? ot(d, C) : void 0 },
    onKeyDown: gs({
      siblingSelector: '[role="tab"]',
      parentSelector: '[role="tablist"]',
      activateOnFocus: k.activateTabWithKeyboard,
      loop: k.loop,
      orientation: k.orientation || "horizontal",
      dir: S,
      onKeyDown: l
    }),
    ...w,
    children: [
      s && /* @__PURE__ */ c.jsx("span", {
        ...k.getStyles("tabSection", D),
        "data-position": "left",
        children: s
      }),
      o && /* @__PURE__ */ c.jsx("span", {
        ...k.getStyles("tabLabel", D),
        children: o
      }),
      r && /* @__PURE__ */ c.jsx("span", {
        ...k.getStyles("tabSection", D),
        "data-position": "right",
        children: r
      })
    ]
  });
});
gu.classes = Cs;
gu.displayName = "@mantine/core/TabsTab";
const Qd = "Tabs.Tab or Tabs.Panel component was rendered with invalid value or without value", UC = {
  keepMounted: !0,
  keepMountedMode: "activity",
  orientation: "horizontal",
  loop: !0,
  activateTabWithKeyboard: !0,
  variant: "default",
  placement: "left"
}, Uh = Fe((e, { radius: t, color: n, autoContrast: o }) => ({ root: {
  "--tabs-radius": wt(t),
  "--tabs-color": ot(n, e),
  "--tabs-text-color": vs(o, e) ? Rr({
    color: n,
    theme: e,
    autoContrast: o
  }) : void 0
} })), lt = le((e) => {
  const t = X("Tabs", UC, e), { defaultValue: n, value: o, onChange: r, orientation: s, children: a, loop: i, id: l, activateTabWithKeyboard: u, allowTabDeactivation: d, variant: m, color: f, radius: h, inverted: g, placement: v, keepMounted: b, keepMountedMode: w, classNames: C, styles: S, unstyled: k, className: E, style: T, vars: D, autoContrast: x, mod: M, attributes: O, ..._ } = t, B = Ct(l), F = p.useRef(/* @__PURE__ */ new Set()), L = xb(), V = p.useCallback(($, I) => {
    const z = F.current;
    I && !z.has($) ? (z.add($), L()) : !I && z.has($) && (z.delete($), L());
  }, []), [A, N] = Ue({
    value: o,
    defaultValue: n,
    finalValue: null,
    onChange: r
  }), P = Ne({
    name: "Tabs",
    props: t,
    classes: Cs,
    className: E,
    style: T,
    classNames: C,
    styles: S,
    unstyled: k,
    attributes: O,
    vars: D,
    varsResolver: Uh
  });
  return /* @__PURE__ */ c.jsx(WC, {
    value: {
      placement: v,
      value: A,
      orientation: s,
      id: B,
      loop: i,
      activateTabWithKeyboard: u,
      getTabId: da(`${B}-tab`, Qd),
      getPanelId: da(`${B}-panel`, Qd),
      onChange: N,
      allowTabDeactivation: d,
      variant: m,
      color: f,
      radius: h,
      inverted: g,
      keepMounted: b,
      keepMountedMode: w,
      unstyled: k,
      getStyles: P,
      mountedPanels: F,
      setMountedPanel: V
    },
    children: /* @__PURE__ */ c.jsx(oe, {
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
lt.classes = Cs;
lt.varsResolver = Uh;
lt.displayName = "@mantine/core/Tabs";
lt.Tab = gu;
lt.Panel = hu;
lt.List = mu;
const tt = le((e) => {
  const t = X([
    "Input",
    "InputWrapper",
    "TextInput"
  ], null, e);
  return /* @__PURE__ */ c.jsx(Lt, {
    component: "input",
    ...t,
    __staticSelector: "TextInput"
  });
});
tt.classes = Lt.classes;
tt.displayName = "@mantine/core/TextInput";
function es(e, t) {
  for (const n of t) {
    if (n.value === e) return n;
    if (Array.isArray(n.children)) {
      const o = es(e, n.children);
      if (o) return o;
    }
  }
  return null;
}
function wa(e, t, n = []) {
  const o = es(e, t);
  return o ? !Array.isArray(o.children) || o.children.length === 0 ? [o.value] : (o.children.forEach((r) => {
    Array.isArray(r.children) && r.children.length > 0 ? wa(r.value, t, n) : n.push(r.value);
  }), n) : n;
}
function Kh(e) {
  return e.reduce((t, n) => (Array.isArray(n.children) && n.children.length > 0 ? t.push(...Kh(n.children)) : t.push(n.value), t), []);
}
function hi(e, t, n = []) {
  const o = [];
  for (const r of e) if (Array.isArray(r.children) && r.children.length > 0) {
    const s = hi(r.children, t, n);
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
function KC(e, t, n) {
  return n.length === 0 ? !1 : n.includes(e) ? !0 : hi(t, n).result.some((o) => o.value === e && o.checked);
}
const GC = dp(KC);
function YC(e, t, n) {
  return n.length === 0 ? !1 : hi(t, n).result.some((o) => o.value === e && o.indeterminate);
}
const XC = dp(YC);
function Gh(e, t, n, o = {}) {
  return t.forEach((r) => {
    o[r.value] = r.value in e ? e[r.value] : r.value === n, Array.isArray(r.children) && Gh(e, r.children, n, o);
  }), o;
}
function JC(e, t, n) {
  if (n) return e;
  const o = [];
  return e.forEach((r) => o.push(...wa(r, t))), Array.from(new Set(o));
}
function Yh(e) {
  const t = [];
  for (const n of e)
    t.push(n.value), Array.isArray(n.children) && n.children.length > 0 && t.push(...Yh(n.children));
  return t;
}
function Xh({ initialSelectedState: e = [], expandedState: t, initialCheckedState: n = [], checkedState: o, initialExpandedState: r = {}, selectedState: s, multiple: a = !1, onNodeCollapse: i, onNodeExpand: l, onCheckedStateChange: u, onSelectedStateChange: d, onExpandedStateChange: m, onLoadChildren: f, checkStrictly: h = !1 } = {}) {
  const [g, v] = p.useState([]), [b, w] = Ue({
    value: t,
    defaultValue: r,
    finalValue: {},
    onChange: m
  }), [C, S] = Ue({
    value: s,
    defaultValue: e,
    finalValue: [],
    onChange: d
  }), [k, E] = Ue({
    value: o,
    defaultValue: n,
    finalValue: [],
    onChange: u
  }), [T, D] = p.useState(null), x = p.useRef(/* @__PURE__ */ new Set()), M = p.useRef(/* @__PURE__ */ new Set()), [O, _] = p.useState([]), [B, F] = p.useState({}), L = p.useCallback((K) => {
    w(Gh(b, K, C)), E(JC(k, K, h)), v(K);
  }, [
    C,
    k,
    b,
    h
  ]), V = p.useCallback(async (K) => {
    if (f && !(x.current.has(K) || M.current.has(K))) {
      x.current.add(K), _(Array.from(x.current)), F((U) => {
        if (!(K in U)) return U;
        const Y = { ...U };
        return delete Y[K], Y;
      });
      try {
        await f(K), M.current.add(K);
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
  }, [f]), A = p.useCallback((K) => {
    if (!f) return;
    const U = es(K, g);
    U && U.hasChildren && !Array.isArray(U.children) && V(K);
  }, [
    f,
    g,
    V
  ]), N = p.useCallback((K) => {
    const U = {
      ...b,
      [K]: !b[K]
    };
    U[K] ? l?.(K) : i?.(K), U[K] && A(K), w(U);
  }, [
    i,
    l,
    b,
    A
  ]), P = p.useCallback((K) => {
    b[K] !== !1 && i?.(K), w({
      ...b,
      [K]: !1
    });
  }, [i, b]), $ = p.useCallback((K) => {
    b[K] !== !0 && l?.(K), A(K), w({
      ...b,
      [K]: !0
    });
  }, [
    l,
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
      return C.includes(K) ? (D(null), []) : (D(K), [K]);
    if (C.includes(K))
      return D(null), C.filter((U) => U !== K);
    D(K), S([...C, K]);
  }, [C]), q = p.useCallback((K) => {
    D(K), S(a ? C.includes(K) ? C : [...C, K] : [K]);
  }, [C]), G = p.useCallback((K) => {
    T === K && D(null), S(C.filter((U) => U !== K));
  }, [C]), re = p.useCallback(() => {
    S([]), D(null);
  }, []), se = p.useCallback((K) => {
    if (h)
      k.includes(K) || E([...k, K]);
    else {
      const U = wa(K, g);
      E(Array.from(/* @__PURE__ */ new Set([...k, ...U])));
    }
  }, [
    g,
    k,
    h
  ]), te = p.useCallback((K) => {
    if (h) E(k.filter((U) => U !== K));
    else {
      const U = wa(K, g);
      E(k.filter((Y) => !U.includes(Y)));
    }
  }, [
    g,
    k,
    h
  ]), Q = p.useCallback(() => {
    E(h ? Yh(g) : Kh(g));
  }, [g, h]), pe = p.useCallback(() => {
    E([]);
  }, []), J = p.useCallback(() => h ? k.map((K) => {
    const U = es(K, g);
    return {
      checked: !0,
      indeterminate: !1,
      value: K,
      hasChildren: U ? Array.isArray(U.children) && U.children.length > 0 || !!U.hasChildren : !1
    };
  }) : hi(g, k).result, [
    h,
    k,
    g
  ]), W = p.useCallback((K) => h ? k.includes(K) : GC(K, g, k), [
    h,
    k,
    g
  ]), ne = p.useCallback((K) => h ? !1 : XC(K, g, k), [
    h,
    k,
    g
  ]), ue = p.useCallback((K) => O.includes(K), [O]), ye = p.useCallback((K) => B[K] || null, [B]), ee = p.useCallback((K) => {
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
    selectedState: C,
    checkedState: k,
    anchorNode: T,
    initialize: L,
    toggleExpanded: N,
    collapse: P,
    expand: $,
    expandAllNodes: I,
    collapseAllNodes: z,
    setExpandedState: w,
    checkNode: se,
    uncheckNode: te,
    checkAllNodes: Q,
    uncheckAllNodes: pe,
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
    getNodeLoadError: ye,
    loadNode: V,
    invalidateNode: ee
  }), [
    h,
    a,
    b,
    C,
    k,
    T,
    L,
    N,
    P,
    $,
    I,
    z,
    w,
    se,
    te,
    Q,
    pe,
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
    ye,
    V,
    ee
  ]);
}
function ZC(e, t, n) {
  const o = es(t, e);
  if (!o || !o.children) return !1;
  function r(s) {
    for (const a of s)
      if (a.value === n || a.children && r(a.children)) return !0;
    return !1;
  }
  return r(o.children);
}
function QC(e, t, n, o) {
  const r = t.getBoundingClientRect(), s = e.clientY - r.top, a = r.height;
  return n ? o ? s < a * 0.5 ? "before" : "inside" : s < a * 0.25 ? "before" : s > a * 0.75 ? "after" : "inside" : s < a * 0.5 ? "before" : "after";
}
const ej = {
  elementProps: {},
  dragHandleProps: void 0
};
function tj({ nodeValue: e, hasChildren: t, isExpanded: n, data: o, onDragDrop: r, dragStateRef: s, allowDrop: a, withDragHandle: i }) {
  const [l, u] = p.useState(!1);
  return p.useEffect(() => {
    if (!i || !l) return;
    const v = () => u(!1);
    return window.addEventListener("mouseup", v), () => window.removeEventListener("mouseup", v);
  }, [i, l]), r ? {
    elementProps: {
      draggable: i ? l : !0,
      onDragStart: (v) => {
        if (i && !l) return;
        v.stopPropagation(), v.dataTransfer.effectAllowed = "move", v.dataTransfer.setData("text/plain", e), s.current.draggedValue = e;
        const b = v.currentTarget, w = b.closest("[role=treeitem]");
        w && w.setAttribute("data-dragging", "true"), requestAnimationFrame(() => {
          b.setAttribute("data-dragging", "true");
        });
      },
      onDragOver: (v) => {
        const b = s.current.draggedValue;
        if (!b || b === e || ZC(o, b, e)) return;
        const w = v.currentTarget, C = QC(v, w, t, n);
        if (a && !a({
          draggedNode: b,
          targetNode: e,
          position: C
        })) {
          const k = s.current.currentDropTarget;
          k && k !== w && k.removeAttribute("data-drag-over"), w.removeAttribute("data-drag-over"), s.current.currentDropTarget = null;
          return;
        }
        v.preventDefault(), v.stopPropagation(), v.dataTransfer.dropEffect = "move";
        const S = s.current.currentDropTarget;
        S && S !== w && S.removeAttribute("data-drag-over"), w.setAttribute("data-drag-over", C), s.current.currentDropTarget = w;
      },
      onDragLeave: (v) => {
        const b = v.currentTarget, w = v.relatedTarget;
        w && b.contains(w) || (b.removeAttribute("data-drag-over"), s.current.currentDropTarget === b && (s.current.currentDropTarget = null));
      },
      onDrop: (v) => {
        v.preventDefault(), v.stopPropagation();
        const b = v.currentTarget, w = b.getAttribute("data-drag-over");
        b.removeAttribute("data-drag-over");
        const C = s.current.draggedValue;
        if (C && w && C !== e) {
          const S = {
            draggedNode: C,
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
        const C = s.current.currentDropTarget;
        C && C.removeAttribute("data-drag-over"), s.current.draggedValue = null, s.current.currentDropTarget = null, i && u(!1);
      }
    },
    dragHandleProps: i ? { onMouseDown: () => u(!0) } : void 0
  } : ej;
}
function ef(e, t, n) {
  if (!e || !t) return [];
  const o = n.indexOf(e), r = n.indexOf(t), s = Math.min(o, r), a = Math.max(o, r);
  return n.slice(s, a + 1);
}
function nj(e, t) {
  for (let n = e; n && n !== t; ) {
    if (n.style.display === "none") return !1;
    n = n.parentElement;
  }
  return !0;
}
function vu({ node: e, getStyles: t, rootIndex: n, controller: o, expandOnClick: r, selectOnClick: s, isSubtree: a, level: i = 1, renderNode: l, flatValues: u, allowRangeSelection: d, expandOnSpace: m, checkOnSpace: f, keepMounted: h, onDragDrop: g, allowDrop: v, withDragHandle: b, dragStateRef: w, data: C }) {
  const S = p.useRef(null), k = Array.isArray(e.children) && e.children.length > 0, E = !!e.hasChildren && !k, T = k || E, D = o.isNodeLoading(e.value), x = o.getNodeLoadError(e.value), M = o.expandedState[e.value] || !1, O = (e.children || []).map((P) => /* @__PURE__ */ c.jsx(vu, {
    node: P,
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
    checkOnSpace: f,
    keepMounted: h,
    onDragDrop: g,
    allowDrop: v,
    withDragHandle: b,
    dragStateRef: w,
    data: C
  }, P.value)), { elementProps: _, dragHandleProps: B } = tj({
    nodeValue: e.value,
    hasChildren: T,
    isExpanded: M,
    data: C,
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
        const $ = mr(P.currentTarget, "[role=treeitem]");
        $?.setAttribute("data-focus-ring", "true"), $?.focus();
      }
    }
    if (P.nativeEvent.code === "ArrowDown" || P.nativeEvent.code === "ArrowUp") {
      const $ = mr(P.currentTarget, "[data-tree-root]");
      if (!$) return;
      P.stopPropagation(), P.preventDefault();
      const I = Array.from($.querySelectorAll("[role=treeitem]")).filter((G) => nj(G, $)), z = I.indexOf(P.currentTarget);
      if (z === -1) return;
      const H = P.nativeEvent.code === "ArrowDown" ? z + 1 : z - 1, q = I[H];
      if (q?.setAttribute("data-focus-ring", "true"), q?.focus(), P.shiftKey) {
        const G = I[H];
        G && o.setSelectedState(ef(o.anchorNode, G.dataset.value, u));
      }
    }
    P.nativeEvent.code === "Space" && (m && (P.stopPropagation(), P.preventDefault(), o.toggleExpanded(e.value)), f && (P.stopPropagation(), P.preventDefault(), o.isNodeChecked(e.value) ? o.uncheckNode(e.value) : o.checkNode(e.value)));
  }, L = (P) => {
    P.stopPropagation(), d && P.shiftKey && o.anchorNode ? (o.setSelectedState(ef(o.anchorNode, e.value, u)), S.current?.focus()) : (r && o.toggleExpanded(e.value), s && o.select(e.value), S.current?.focus());
  }, V = o.selectedState.includes(e.value), A = {
    ...t("label"),
    onClick: L,
    "data-selected": V || void 0,
    "data-value": e.value,
    ..._
  }, N = M && D && O.length === 0;
  return /* @__PURE__ */ c.jsxs("li", {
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
      typeof l == "function" ? l({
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
      }) : /* @__PURE__ */ c.jsx("div", {
        ...A,
        children: e.label
      }),
      N && /* @__PURE__ */ c.jsx(oe, {
        component: "ul",
        role: "group",
        ...t("subtree"),
        "data-level": i,
        children: /* @__PURE__ */ c.jsx("li", {
          ...t("node", { style: { "--label-offset": `calc(var(--level-offset) * ${i})` } }),
          children: /* @__PURE__ */ c.jsx("div", {
            ...t("label"),
            children: /* @__PURE__ */ c.jsx(tb, {
              size: 16,
              style: { marginInlineStart: 4 }
            })
          })
        })
      }),
      h && O.length > 0 ? /* @__PURE__ */ c.jsx(p.Activity, {
        mode: M ? "visible" : "hidden",
        children: /* @__PURE__ */ c.jsx(oe, {
          component: "ul",
          role: "group",
          ...t("subtree"),
          "data-level": i,
          children: O
        })
      }) : M && O.length > 0 && /* @__PURE__ */ c.jsx(oe, {
        component: "ul",
        role: "group",
        ...t("subtree"),
        "data-level": i,
        children: O
      })
    ]
  });
}
vu.displayName = "@mantine/core/TreeNode";
var Jh = {
  root: "m_f698e191",
  subtree: "m_75f3ecf",
  node: "m_f6970eb1",
  label: "m_dc283425",
  flatLine: "m_c03b303c",
  flatLineClosing: "m_bf7448d9"
};
function Zh(e) {
  return e.reduce((t, n) => (t.push(n.value), n.children && t.push(...Zh(n.children)), t), []);
}
const oj = {
  expandOnClick: !0,
  allowRangeSelection: !0,
  expandOnSpace: !0
}, Qh = Fe((e, { levelOffset: t }) => ({ root: { "--level-offset": Tt(t) } })), gi = le((e) => {
  const t = X("Tree", oj, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, data: l, expandOnClick: u, tree: d, renderNode: m, selectOnClick: f, clearSelectionOnOutsideClick: h, allowRangeSelection: g, expandOnSpace: v, levelOffset: b, checkOnSpace: w, keepMounted: C, onDragDrop: S, allowDrop: k, withDragHandle: E, withLines: T, attributes: D, ref: x, ...M } = t, O = Xh(), _ = d || O, B = p.useRef({
    draggedValue: null,
    currentDropTarget: null
  }), F = Ne({
    name: "Tree",
    classes: Jh,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: D,
    vars: i,
    varsResolver: Qh
  }), L = op(() => h && _.clearSelected()), V = Le(x, L), A = p.useMemo(() => Zh(l), [l]);
  p.useEffect(() => {
    _.initialize(l);
  }, [l]);
  const N = l.map((P, $) => /* @__PURE__ */ c.jsx(vu, {
    node: P,
    getStyles: F,
    rootIndex: $,
    expandOnClick: u,
    selectOnClick: f,
    controller: _,
    renderNode: m,
    flatValues: A,
    allowRangeSelection: g,
    expandOnSpace: v,
    checkOnSpace: w,
    keepMounted: C,
    onDragDrop: S,
    allowDrop: k,
    withDragHandle: E,
    dragStateRef: B,
    data: l
  }, P.value));
  return /* @__PURE__ */ c.jsx(oe, {
    component: "ul",
    ref: V,
    ...F("root"),
    ...M,
    role: "tree",
    "aria-multiselectable": _.multiple,
    "data-tree-root": !0,
    "data-with-lines": T || void 0,
    children: N
  });
});
gi.displayName = "@mantine/core/Tree";
gi.classes = Jh;
gi.varsResolver = Qh;
function rj(e) {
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
function eg(e, t) {
  const { created: n = [], changed: o = [], removed: r = [] } = e ?? {}, s = (l) => t ? t.has(l) : !r.includes(l), a = n.find(s) ?? o.find(s), i = a ?? r[0] ?? n[0] ?? o[0];
  return { layerId: i, layerName: i && t?.get(i), canFocus: !!a };
}
function tg(e, t, n) {
  const { project: o, documentId: r, transaction: s, version: a, actor: i, source: l, recordedAt: u, operation: d } = e, m = rj(d);
  return {
    project: o,
    documentId: r,
    transaction: s,
    version: a,
    actor: i,
    source: l,
    recordedAt: u,
    operation: d,
    kind: m,
    ...eg(e, n),
    canUndo: t && i.kind === "agent" && (m === "applied" || m === "batchApplied")
  };
}
function sj(e, t) {
  return [t, ...e.filter(
    (n) => n.transaction !== t.transaction || n.documentId !== t.documentId || n.project !== t.project
  ).slice(0, 49)];
}
function aj(e, t, n) {
  const o = e.slice().reverse();
  if (t === n) return o;
  const r = [];
  for (const s of n) {
    if (t.includes(s) || o.some((a) => a.project === s.project && a.documentId === s.documentId && a.transaction === s.transaction)) break;
    r.push(s);
  }
  return r.concat(o).slice(0, 50);
}
function ij(e, t, n) {
  const o = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Set();
  return e.map((a) => {
    const i = tg(a, !o.has(a.project), n?.(a));
    i.projectName = t.get(a.project), o.add(a.project);
    const l = r.get(a.project) ?? /* @__PURE__ */ new Set();
    if (i.layerId && l.has(i.layerId) && (i.canFocus = !1), (a.operation === "undo" || a.operation === "redo") && s.add(a.project), !s.has(a.project)) for (const u of a.removed) l.add(u);
    return r.set(a.project, l), i;
  });
}
function cj(e, t, n, o, r) {
  const s = e.filter((u) => u.project === t && u.documentId === n), a = new Map(s.map((u) => [u.transaction, u])), i = o?.sequence ?? 0, l = s.filter((u) => u.sequence > i).map((u, d) => tg(u, d === 0, r));
  if (o)
    for (let u = o.entries.length - 1; u >= 0 && l.length < 50; u--) {
      const d = o.entries[u], { transaction: m, position: f, actor: h, kind: g, recordedAt: v, operation: b, outcome: w } = d, C = a.get(m), S = l.length === 0;
      l.push({
        project: t,
        documentId: n,
        transaction: m,
        version: f,
        actor: h,
        kind: g,
        recordedAt: v,
        operation: C?.operation ?? b?.op,
        source: C?.source,
        ...eg(w ?? C, r),
        canUndo: S && o.sequence === void 0 ? void 0 : S && h.kind === "agent" && (g === "applied" || g === "batchApplied")
      });
    }
  return l;
}
function lj(e) {
  let t = null, n, o, r, s = 0, a = !1;
  function i() {
    window.clearTimeout(r), s = 0, o !== void 0 && (window.clearInterval(o), o = void 0, e.polling(!1));
  }
  function l() {
    window.clearTimeout(r), s++, s >= 3 && o === void 0 && (e.polling(!0), o = window.setInterval(e.poll, 1500), e.poll()), (!t || t.readyState === EventSource.CLOSED) && (window.clearTimeout(n), n = window.setTimeout(u, o === void 0 ? 1e3 : 5e3));
  }
  function u() {
    if (a) return;
    try {
      t = new EventSource("/api/events");
    } catch {
      l();
      return;
    }
    const d = t;
    d.onopen = () => {
      d === t && (window.clearTimeout(r), r = window.setTimeout(i, 3e3));
    }, d.onerror = () => {
      d === t && l();
    }, d.onmessage = ({ data: m }) => {
      if (d !== t) return;
      let f;
      try {
        f = JSON.parse(m);
      } catch {
        return;
      }
      switch (f?.type) {
        case "snapshot":
        case "agents":
        case "project":
        case "workspace":
        case "assets":
          i(), e.receive(f);
      }
    };
  }
  return u(), () => {
    a = !0, window.clearTimeout(n), window.clearTimeout(r), window.clearInterval(o), t?.close(), t = null;
  };
}
function tf(e) {
  return !e.includes("'") && !/[\r\n]/.test(e) ? `'${e}'` : JSON.stringify(e);
}
function ng(e) {
  const t = ["mcp", "--workspace", e.workspace], n = JSON.stringify(
    { mcpServers: { assemblash: { command: e.executable, args: t } } },
    null,
    2
  ), o = [
    "[mcp_servers.assemblash]",
    `command = ${tf(e.executable)}`,
    `args = [${t.map(tf).join(", ")}]`
  ].join(`
`);
  return [
    { id: "json", title: y("agents.jsonTitle"), hint: y("agents.jsonHint"), text: n },
    { id: "codex", title: y("agents.codexTitle"), hint: y("agents.codexHint"), text: o },
    { id: "url", title: y("agents.urlTitle"), hint: y("agents.urlHint"), text: e.mcpUrl }
  ];
}
async function og(e) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(e);
    return;
  }
  const t = document.createElement("textarea");
  t.value = e, t.setAttribute("readonly", ""), t.style.position = "fixed", t.style.opacity = "0", document.body.append(t), t.select();
  const n = document.execCommand("copy");
  if (t.remove(), !n) throw new Error(y("agents.copyRefused"));
}
function uj({
  host: e,
  controller: t
}) {
  Ae();
  const [n, o] = p.useState(null), [r, s] = p.useState(!1), a = p.useRef(e);
  a.current = e, p.useEffect(() => (t.current = (l) => {
    o(l), s(!0);
  }, () => {
    t.current = null;
  }), [t]);
  const i = n === null ? [] : ng(n);
  return /* @__PURE__ */ c.jsxs(
    st,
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
        /* @__PURE__ */ c.jsx(ko, { align: "center", justify: "between", gap: "3", mb: "md", children: /* @__PURE__ */ c.jsxs("div", { children: [
          /* @__PURE__ */ c.jsx(ce, { component: "p", size: "xs", fw: 600, mb: 4, style: { letterSpacing: "0.08em" }, children: y("agents.protocol") }),
          /* @__PURE__ */ c.jsx(ed, { order: 2, size: "h2", m: 0, children: y("agents.dialogTitle") })
        ] }) }),
        /* @__PURE__ */ c.jsx(ce, { component: "p", size: "sm", c: "dimmed", mb: "sm", children: y("agents.introLocal") }),
        /* @__PURE__ */ c.jsx(ce, { component: "p", size: "sm", c: "dimmed", mb: "md", children: y("agents.introConfig") }),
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
        /* @__PURE__ */ c.jsx(xe, { id: "agents-blocks", gap: "md", children: i.map((l) => /* @__PURE__ */ c.jsxs(xe, { component: "section", className: "agent-block", "data-block": l.id, gap: "xs", children: [
          /* @__PURE__ */ c.jsxs(ko, { align: "center", justify: "between", gap: "md", my: "sm", children: [
            /* @__PURE__ */ c.jsx(ed, { order: 3, size: "h4", m: 0, children: l.title }),
            /* @__PURE__ */ c.jsxs(
              ie,
              {
                size: "xs",
                variant: "light",
                className: "agent-copy",
                onClick: () => {
                  og(l.text).then(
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
          /* @__PURE__ */ c.jsx(ce, { component: "p", size: "xs", c: "dimmed", mb: "xs", children: l.hint }),
          /* @__PURE__ */ c.jsx("pre", { className: "agents-config", children: /* @__PURE__ */ c.jsx("code", { children: l.text }) })
        ] }, l.id)) }),
        /* @__PURE__ */ c.jsx(ko, { justify: "flex-end", gap: "md", mt: "lg", children: /* @__PURE__ */ c.jsx(ie, { id: "agents-done", onClick: () => s(!1), children: y("common.done") }) })
      ]
    }
  );
}
function dj(e) {
  const t = document.createElement("div");
  t.dataset.island = "agents", document.body.append(t);
  const n = { current: null };
  Ge("agents", t, /* @__PURE__ */ c.jsx(uj, { host: e, controller: n }));
  async function o() {
    try {
      const s = await Uu();
      n.current?.(s);
    } catch (s) {
      const a = s instanceof rt ? s.message : String(s);
      e.say(y("agents.openError", { error: a }), "error");
      return;
    }
  }
  async function r() {
    try {
      const a = ng(await Uu()).find((i) => i.id === "json");
      await og(a.text), e.say(y("agents.copied", { title: y("home.mcpConfig") }));
    } catch (s) {
      e.say(y("agents.copyError", { error: String(s) }), "error");
    }
  }
  return { open: o, copyConfig: r };
}
const rg = [
  { id: "png", label: "PNG", detail: "export.pngDetail", icon: "ph-image" },
  { id: "svg", label: "SVG", detail: "export.svgDetail", icon: "ph-file-svg" },
  { id: "pdf", label: "PDF", detail: "export.pdfDetail", icon: "ph-file-pdf" },
  { id: "jpeg", label: "JPEG", detail: "export.jpegDetail", icon: "ph-file-jpg" },
  { id: "webp", label: "WebP", detail: "export.webpDetail", icon: "ph-file-image" }
];
function fj(e) {
  return e === "jpeg" ? "jpg" : e;
}
const Zi = 90;
function sg(e) {
  const t = e.canvas.bleed;
  return t ? [t.top, t.right, t.bottom, t.left].some((n) => typeof n == "number" && n > 0) : !1;
}
function pj(e, t) {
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
      return e.pageSet && (n.pages = e.pageSet), e.print && sg(t) && (n.print = !0), n;
    }
  }
}
function mj(e, t, n, o) {
  if (e === "svg")
    return {
      url: Mv(t, Me(n)),
      filename: `${o}.svg`
    };
  const r = fj(e);
  return { url: dc(t, o, r), filename: `${o}.${r}` };
}
const Qi = [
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
function _r(e, t) {
  const n = e.canvas.width, o = e.canvas.height, r = t.longEdge === null ? 1 : t.longEdge / Math.max(n, o);
  return {
    width: Math.max(1, Math.round(n * r)),
    height: Math.max(1, Math.round(o * r)),
    scale: r
  };
}
const hj = {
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
function nf(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function yo(e, t = "?") {
  return typeof e == "string" && e.length > 0 ? e : t;
}
function ag(e) {
  const t = hj[e.code];
  if (t) return y(t);
  const n = nf(e.details);
  switch (e.code) {
    case "pageSetNotFound":
      return y("refusals.pageSetNotFound", { set: yo(n.name) });
    case "pageSetMalformed":
      return y("refusals.pageSetMalformed", { set: yo(n.set) });
    case "pageSetMemberMissing": {
      const r = (Array.isArray(n.missing) ? n.missing : []).map((s) => yo(nf(s).name)).join(", ");
      return y("refusals.pageSetMemberMissing", { set: yo(n.set), names: r || "?" });
    }
    case "pageSetLoop": {
      const o = Array.isArray(n.chain) ? n.chain.map((r) => yo(r)) : [];
      return y("refusals.pageSetLoop", { set: o[0] ?? "?", chain: o.join(" → ") || "?" });
    }
    case "pageSetDuplicatePage": {
      const o = (r) => typeof r == "number" ? String(r + 1) : "?";
      return y("refusals.pageSetDuplicatePage", {
        set: yo(n.set),
        project: yo(n.project),
        first: o(n.first),
        second: o(n.second)
      });
    }
    default:
      return null;
  }
}
function ec(e, t = !1) {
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
function gj(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function of(e) {
  return e.trim().toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "assemblash-export";
}
function rf(e) {
  return e < 1024 ? y("export.bytes", { count: Ce(e) }) : e < 1024 * 1024 ? `${Ce(Math.round(e / 102.4) / 10)} KB` : `${Ce(Math.round(e / (1024 * 1024) * 10) / 10)} MB`;
}
function tc(e) {
  return rg.find((t) => t.id === e)?.label ?? e.toUpperCase();
}
function vj(e) {
  return e instanceof rt ? ag(e) ?? `${e.message} (${e.code})` : y("errors.unexpected", { message: String(e) });
}
function yj({ host: e, controller: t }) {
  const [n, o] = p.useState("png"), [r, s] = p.useState("8k"), [a, i] = p.useState(Zi), [l, u] = p.useState(!1), [d, m] = p.useState(!1), [f, h] = p.useState("assemblash-export"), [g, v] = p.useState(null), [b, w] = p.useState(null), [C, S] = p.useState(!1), [k, E] = p.useState(!1), [T, D] = p.useState(null);
  Ae();
  const x = p.useRef(null), M = e.document(), O = e.pageSet(), _ = n === "svg", B = M ? sg(M) : !1, F = n === "pdf" && d && O !== null, L = Qi.find((z) => z.id === r) ?? Qi[0];
  function V() {
    x.current && URL.revokeObjectURL(x.current), x.current = null, D(null), w(null), v(null);
  }
  function A() {
    const z = e.document();
    if (!z) return y("export.noProject");
    if (F && O) return y("export.pageSetSummary", { count: Ce(O.count), set: O.set });
    const H = _ ? { width: z.canvas.width, height: z.canvas.height } : _r(z, L), q = `${Ce(H.width)} × ${Ce(H.height)}`;
    return n === "svg" ? `${q} ${y("export.svgSummary")}` : n === "png" ? `${q} ${y("export.pngSummary")}` : `${q} ${y("export.rasterSummary", { format: tc(n) })}`;
  }
  p.useEffect(() => {
    const z = () => {
      const H = e.document(), q = e.project();
      if (!H || !q) {
        e.say(y("export.projectRequired"), "error");
        return;
      }
      V(), h(of(H.name ?? q)), o("png"), s("8k"), i(Zi), u(!1), m(!1), E(!0);
    };
    return t.current = z, window.addEventListener("assemblash:export-open", z), () => {
      window.removeEventListener("assemblash:export-open", z), t.current = null, x.current && URL.revokeObjectURL(x.current);
    };
  }, [t, e]);
  function N(z) {
    z !== n && (V(), o(z), z === "pdf" && s("original"));
  }
  async function P(z) {
    if (z.preventDefault(), !z.currentTarget.reportValidity()) return;
    const H = e.project(), q = e.document();
    if (!H || !q) return;
    const G = n, re = G === "svg" ? { width: q.canvas.width, height: q.canvas.height, scale: 1 } : _r(q, L), se = of(f);
    h(se);
    const te = mj(G, H, q, se), Q = pj({
      format: G,
      quality: a,
      print: l,
      pageSet: F && O ? O.set : null
    }, q), pe = tc(G);
    await e.guard(y("export.openButton"), async () => {
      V(), S(!0);
      try {
        const J = G === "svg" ? { width: re.width, height: re.height, bytes: 0, pages: void 0 } : await Av(H, se, re.scale, Q), W = await ms(te.url);
        x.current = URL.createObjectURL(W), D({ url: x.current, filename: te.filename });
        const ne = G === "svg" ? W.size : J.bytes;
        J.pages !== void 0 ? (w(y("export.readyPages", { format: pe, pages: Ce(J.pages), size: rf(ne) })), e.say(y("export.exportedPages", { pages: Ce(J.pages), format: pe }))) : (w(`${Ce(J.width)} × ${Ce(J.height)} ${y("export.ready", { format: pe, size: rf(ne) })}`), e.say(y("export.exported", { width: Ce(J.width), height: Ce(J.height), format: pe })));
      } catch (J) {
        throw v({ code: J instanceof rt ? J.code : "unexpected", text: vj(J) }), J;
      } finally {
        S(!1);
      }
    });
  }
  const $ = C ? F && O ? y("export.pageSetSummary", { count: Ce(O.count), set: O.set }) : y("export.renderingSize", {
    width: Ce(_ || !M ? M?.canvas.width ?? 0 : _r(M, L).width),
    height: Ce(_ || !M ? M?.canvas.height ?? 0 : _r(M, L).height)
  }) : b ?? (g ? "" : A()), I = () => {
    E(!1), V();
  };
  return /* @__PURE__ */ c.jsx(st, { id: "export-dialog", "data-state": k ? "open" : "closed", opened: k, onClose: I, title: null, withCloseButton: !1, centered: !0, size: "lg", withinPortal: !1, keepMounted: !0, children: /* @__PURE__ */ c.jsx("div", { className: "export-mantine-root", children: /* @__PURE__ */ c.jsx("form", { id: "export-form", onSubmit: (z) => {
    P(z);
  }, children: /* @__PURE__ */ c.jsxs(xe, { gap: "md", children: [
    /* @__PURE__ */ c.jsxs(Pe, { justify: "space-between", align: "flex-start", children: [
      /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsx(ce, { size: "xs", c: "dimmed", children: y("export.eyebrow") }),
        /* @__PURE__ */ c.jsx(ce, { component: "h2", fw: 700, size: "lg", children: y("export.title") })
      ] }),
      /* @__PURE__ */ c.jsx(ie, { type: "button", variant: "subtle", "aria-label": y("common.close"), onClick: I, children: "×" })
    ] }),
    /* @__PURE__ */ c.jsxs(xe, { gap: "xs", children: [
      /* @__PURE__ */ c.jsx(ce, { fw: 600, children: y("export.format") }),
      /* @__PURE__ */ c.jsx(Lr, { id: "export-formats", role: "radiogroup", "aria-label": y("export.format"), cols: { base: 2, xs: 3 }, spacing: "xs", children: rg.map((z) => /* @__PURE__ */ c.jsx(Co, { component: "button", type: "button", "data-format": z.id, role: "radio", "aria-checked": n === z.id, withBorder: !0, p: "sm", style: ec(n === z.id), onClick: () => N(z.id), children: /* @__PURE__ */ c.jsxs(xe, { gap: 4, children: [
        /* @__PURE__ */ c.jsxs(Pe, { gap: "xs", children: [
          /* @__PURE__ */ c.jsx("i", { className: `ph ${z.icon}`, "aria-hidden": "true" }),
          /* @__PURE__ */ c.jsx("b", { children: z.label })
        ] }),
        /* @__PURE__ */ c.jsx(ce, { size: "sm", children: y(z.detail) })
      ] }) }, z.id)) })
    ] }),
    n === "pdf" && O ? /* @__PURE__ */ c.jsxs(xe, { gap: "xs", children: [
      /* @__PURE__ */ c.jsx(ce, { fw: 600, children: y("export.pages") }),
      /* @__PURE__ */ c.jsx(Pe, { id: "export-pages", role: "radiogroup", "aria-label": y("export.pages"), grow: !0, children: [["this", y("export.pagesThis")], ["set", y("export.pagesSet", { count: Ce(O.count), set: O.set })]].map(([z, H]) => {
        const q = z === "set" === d;
        return /* @__PURE__ */ c.jsx(Co, { component: "button", type: "button", "data-pages": z, role: "radio", "aria-checked": q, withBorder: !0, p: "sm", style: ec(q), onClick: () => {
          V(), m(z === "set");
        }, children: /* @__PURE__ */ c.jsxs(Pe, { gap: "xs", children: [
          /* @__PURE__ */ c.jsx("i", { className: `ph ${z === "set" ? "ph-files" : "ph-file"}`, "aria-hidden": "true" }),
          /* @__PURE__ */ c.jsx("b", { children: H })
        ] }) }, z);
      }) })
    ] }) : null,
    /* @__PURE__ */ c.jsxs(xe, { id: "export-resolution-row", "aria-disabled": _, gap: "xs", children: [
      /* @__PURE__ */ c.jsx(ce, { fw: 600, children: y("export.resolution") }),
      /* @__PURE__ */ c.jsx(Pe, { id: "export-options", role: "radiogroup", "aria-label": y("export.resolution"), "aria-disabled": _, grow: !0, children: Qi.map((z) => {
        const H = M ? _r(M, z) : null;
        return /* @__PURE__ */ c.jsx(Co, { component: "button", type: "button", "data-resolution": z.id, disabled: _, role: "radio", "aria-checked": r === z.id && !_, withBorder: !0, p: "sm", style: ec(r === z.id && !_, _), onClick: () => {
          s(z.id), V();
        }, children: /* @__PURE__ */ c.jsxs(xe, { gap: 4, children: [
          /* @__PURE__ */ c.jsxs(Pe, { gap: "xs", children: [
            /* @__PURE__ */ c.jsx("i", { className: `ph ${z.icon}`, "aria-hidden": "true" }),
            /* @__PURE__ */ c.jsx("b", { children: z.id === "original" ? y("export.original") : z.id === "8k" ? y("export.resolution8k") : z.label })
          ] }),
          /* @__PURE__ */ c.jsx(ce, { size: "sm", children: H ? `${Ce(H.width)} × ${Ce(H.height)}` : y(z.id === "original" ? "export.documentSize" : `export.longEdge${z.id}`) })
        ] }) }, z.id);
      }) })
    ] }),
    n === "jpeg" ? /* @__PURE__ */ c.jsx(yr, { id: "export-quality", label: y("export.quality"), description: y("export.qualityHint"), value: a, min: 1, max: 100, step: 1, clampBehavior: "strict", allowDecimal: !1, required: !0, onChange: (z) => {
      V(), i(typeof z == "number" ? z : Number(z) || Zi);
    } }) : null,
    n === "pdf" && B ? /* @__PURE__ */ c.jsx(vn, { id: "export-print", label: y("export.print"), description: y("export.printHint"), checked: l, onChange: (z) => {
      V(), u(z.currentTarget.checked);
    } }) : null,
    /* @__PURE__ */ c.jsx(tt, { id: "export-name", label: y("export.fileName"), value: f, onChange: (z) => h(z.currentTarget.value), pattern: "[A-Za-z0-9_-]+", maxLength: 60, required: !0 }),
    /* @__PURE__ */ c.jsx(ce, { id: "export-summary", "aria-live": "polite", fw: 500, children: $ }),
    g ? /* @__PURE__ */ c.jsx(ce, { id: "export-error", role: "alert", c: "red", fw: 500, "data-error-code": g.code, children: g.text }) : null,
    /* @__PURE__ */ c.jsxs(Pe, { justify: "flex-end", children: [
      /* @__PURE__ */ c.jsxs(ie, { id: "export-download", component: "a", href: T?.url ?? "#", download: T?.filename, hidden: !T, variant: "default", children: [
        /* @__PURE__ */ c.jsx("i", { className: "ph ph-download-simple", "aria-hidden": "true" }),
        " ",
        y("common.download")
      ] }),
      /* @__PURE__ */ c.jsx(ie, { id: "export-cancel", type: "button", variant: "default", onClick: I, children: y("common.cancel") }),
      /* @__PURE__ */ c.jsxs(ie, { id: "export-confirm", type: "submit", loading: C, value: "default", children: [
        /* @__PURE__ */ c.jsx("i", { className: `ph ${C ? "ph-circle-notch" : "ph-export"}`, "aria-hidden": "true" }),
        " ",
        C ? y("export.rendering") : y("export.confirm", { format: tc(n) })
      ] })
    ] })
  ] }) }) }) });
}
function bj(e) {
  const t = gj("export-dialog-mount"), n = { current: null };
  return Ge("export", t, /* @__PURE__ */ c.jsx(yj, { host: e, controller: n })), { open: () => {
    n.current ? n.current() : queueMicrotask(() => n.current?.());
  } };
}
function sf(e, t, n) {
  const o = n * Math.PI / 180, r = Math.sin(o), s = Math.cos(o);
  return { x: e * s - t * r, y: e * r + t * s };
}
function xa(e) {
  const t = e.rotation * Math.PI / 180, n = Math.abs(Math.sin(t)), o = Math.abs(Math.cos(t)), r = e.width * o + e.height * n, s = e.width * n + e.height * o, a = e.x + e.width / 2, i = e.y + e.height / 2;
  return {
    x: a - r / 2,
    y: i - s / 2,
    width: r,
    height: s
  };
}
function yu(e) {
  if (e.length === 0) return { x: 0, y: 0, width: 0, height: 0 };
  const t = e.map(xa), n = Math.min(...t.map((a) => a.x)), o = Math.min(...t.map((a) => a.y)), r = Math.max(...t.map((a) => a.x + a.width)), s = Math.max(...t.map((a) => a.y + a.height));
  return { x: n, y: o, width: r - n, height: s - o };
}
function ig(e, t) {
  const n = e.width ?? 0, o = e.height ?? 0;
  if (!(n > 0) || !(o > 0)) return { width: 300, height: 200 };
  const r = Math.min(t.width / n, t.height / o, 1);
  return {
    width: Math.max(1, Math.round(n * r)),
    height: Math.max(1, Math.round(o * r))
  };
}
function cg(e, t, n, o = !1) {
  const r = n.width / (o ? t.width : Math.max(1, t.width)), s = n.height / (o ? t.height : Math.max(1, t.height)), a = n.x + (e.x + e.width / 2 - t.x) * r, i = n.y + (e.y + e.height / 2 - t.y) * s, l = o ? e.width * r : Math.max(1, e.width * r), u = o ? e.height * s : Math.max(1, e.height * s);
  return {
    x: a - l / 2,
    y: i - u / 2,
    width: l,
    height: u
  };
}
function nc(e) {
  const t = new DataView(new ArrayBuffer(8));
  return t.setFloat64(0, e), t.setBigUint64(0, t.getBigUint64(0) + 1n), t.getFloat64(0);
}
function wj(e, t, n, o, r, s, a = [e]) {
  if (![e.x, e.y, e.width, e.height, t, o, r].every(Number.isFinite)) return null;
  const i = n.includes("e") ? 1 : n.includes("w") ? -1 : 0, l = n.includes("s") ? 1 : n.includes("n") ? -1 : 0, u = sf(o, r, -t), d = i * u.x * (s.centre ? 2 : 1), m = l * u.y * (s.centre ? 2 : 1);
  if (d === 0 && m === 0) return { ...e };
  if (!(e.width > 0 && e.height > 0) || a.length === 0 || a.some((x) => !Number.isFinite(x.width) || !Number.isFinite(x.height) || x.width <= 0 || x.height <= 0)) return null;
  const f = 1 + d / e.width, h = 1 + m / e.height;
  if (![f, h].every(Number.isFinite)) return null;
  const g = Math.max(...a.map((x) => Math.min(1, x.width) / x.width)), v = Math.max(...a.map((x) => Math.min(1, x.height) / x.height));
  let b, w;
  if (s.ratio) {
    const x = i && l ? Math.abs(f - 1) >= Math.abs(h - 1) ? f : h : i ? f : h;
    b = w = Math.max(x, g, v);
  } else
    b = i ? Math.max(f, g) : 1, w = l ? Math.max(h, v) : 1;
  for (let x = 0; x < 4; x += 1) {
    const M = a.some((_) => _.width * b < Math.min(1, _.width)), O = a.some((_) => _.height * w < Math.min(1, _.height));
    if (!M && !O) break;
    s.ratio ? b = w = nc(b) : (M && (b = nc(b)), O && (w = nc(w)));
  }
  if (b === 1 && w === 1) return { ...e };
  const C = e.width * b, S = e.height * w, k = sf(
    s.centre ? 0 : i * (C - e.width) / 2,
    s.centre ? 0 : l * (S - e.height) / 2,
    t
  ), E = {
    x: e.x + e.width / 2 + k.x - C / 2,
    y: e.y + e.height / 2 + k.y - S / 2,
    width: C,
    height: S
  };
  if (t === 0 && (E.x = s.centre || i === 0 ? e.x + (e.width - C) / 2 : i > 0 ? e.x : e.x + e.width - C, E.y = s.centre || l === 0 ? e.y + (e.height - S) / 2 : l > 0 ? e.y : e.y + e.height - S), !Object.values(E).every(Number.isFinite) || C <= 0 || S <= 0) return null;
  const T = E.width / e.width, D = E.height / e.height;
  return a.some((x) => {
    const M = x.width * T, O = x.height * D;
    return !Number.isFinite(M) || !Number.isFinite(O) || M < Math.min(1, x.width) || O < Math.min(1, x.height);
  }) ? null : E;
}
function xj(e, t) {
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
function Sj(e, t, n) {
  const o = (e.transform.rotation ?? 0) * Math.PI / 180, r = Math.cos(o), s = Math.sin(o), a = e.transform.flipHorizontal ? -1 : 1, i = e.transform.flipVertical ? -1 : 1, l = (n.width - t.width) / 2, u = (n.height - t.height) / 2, d = n.x - t.x, m = n.y - t.y;
  if (e.type === "text" || e.type === "group") {
    const k = r * a * l - s * i * u, E = s * a * l + r * i * u, T = e.type === "group" && (a < 0 || i < 0), D = [1, 0, 0, 1, d + (T ? 0 : l) - k, m + (T ? 0 : u) - E];
    return D.every(Number.isFinite) ? D : null;
  }
  const f = n.width / t.width, h = n.height / t.height, g = r * r * f + s * s * h, v = r * s * (f - h), b = s * s * f + r * r * h, w = t.x + t.width / 2, C = t.y + t.height / 2, S = [g, v, v, b, n.x + n.width / 2 - g * w - v * C, n.y + n.height / 2 - v * w - b * C];
  return S.every(Number.isFinite) ? S : null;
}
class lg {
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
const Cj = 0.1, jj = 8, kj = [0.125, 0.1768, 0.25, 0.3536, 0.5, 0.7071, 1], Ej = 2048, Rj = 4096, Nj = 32;
function Ac(e) {
  return Number.isFinite(e) ? Math.min(jj, Math.max(Cj, e)) : 1;
}
function Pj(e, t, n = Ej) {
  const o = Math.max(e.width, e.height), r = kj, s = Number.isFinite(t) && t > 0 ? Math.min(1, t) : 1;
  let a = r.find((i) => i >= s - 1e-9) ?? 1;
  if (Number.isFinite(o) && o > 0 && o * a > n) {
    const i = r.filter((l) => o * l <= n);
    a = i.length > 0 ? i[i.length - 1] : Math.max(1e-4, Math.floor(n / o * 1e4) / 1e4);
  }
  return a;
}
function Tj(e, t) {
  return Number.isFinite(t) && t > e * 1.001;
}
function Mj(e, t, n) {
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
function Aj(e, t, n, o = 0, r = Rj) {
  if (![e.width, e.height, t.x, t.y, t.width, t.height, n].every(Number.isFinite) || e.width <= 0 || e.height <= 0 || t.width <= 0 || t.height <= 0 || n <= 0) return null;
  let s = Math.fround(Math.min(n, Nj));
  const a = Math.min(e.width, t.x + t.width) - Math.max(0, t.x), i = Math.min(e.height, t.y + t.height) - Math.max(0, t.y);
  if (a <= 0 || i <= 0) return null;
  const l = Math.max(a, i) * s;
  if (l > r - 2 && (s = Math.fround(s * ((r - 2) / l))), !(s > 0)) return null;
  const u = (v, b, w) => {
    const C = Math.floor(w * s + 1e-9);
    if (C < 1) return null;
    const S = Math.min(C, Math.max(0, Math.floor(v * s + 1e-9))), k = Math.min(C, Math.max(0, Math.ceil((v + b) * s - 1e-9)));
    if (k <= S) return null;
    const E = Math.max(0, Math.floor((r - (k - S)) / 2)), T = Math.max(0, Math.min(Math.round(o), E));
    return { from: Math.max(0, S - T), to: Math.min(C, k + T) };
  }, d = u(t.x, t.width, e.width), m = u(t.y, t.height, e.height);
  if (!d || !m) return null;
  const f = (v, b, w) => {
    const C = v / s;
    let S = (b - v) / s;
    for (let k = 0; k < 8 && C + S > w; k += 1) S *= 1 - 2 ** -52;
    return C + S > w && (S = Math.max(0, w - C) * (1 - 2 ** -40)), { start: C, length: S };
  }, h = f(d.from, d.to, e.width), g = f(m.from, m.to, e.height);
  return h.length <= 0 || g.length <= 0 ? null : {
    x: h.start,
    y: g.start,
    w: h.length,
    h: g.length,
    scale: s,
    pixels: {
      x: d.from,
      y: m.from,
      width: d.to - d.from,
      height: m.to - m.from
    }
  };
}
function Ij(e, t, n, o = 0) {
  const r = Math.max(0, t.x), s = Math.max(0, t.y), a = Math.min(n.width, t.x + t.width), i = Math.min(n.height, t.y + t.height);
  return e.x <= r + o && e.y <= s + o && e.x + e.w >= a - o && e.y + e.h >= i - o;
}
function bu(e, t) {
  const n = e.width >= e.height, o = n ? e.width : e.height, r = Math.max(1, Math.round(o * t)), s = r / o;
  return {
    width: n ? r : e.width * s,
    height: n ? e.height * s : r,
    scale: s
  };
}
function ug(e, t, n, o) {
  const r = Number.isFinite(o) && o > 0 ? o : 1, s = (u) => Math.floor(u * r + 1e-6) / r, a = (u, d, m, f) => {
    const h = Math.max(0, d - m - f), g = Math.max(0, h - Math.max(0, Math.min(n, h / 2))), v = u + m;
    return { before: Math.max(0, s(v + g) - v), after: s(g) };
  }, i = a(e.left, e.width, t.left, t.right), l = a(e.top, e.height, t.top, t.bottom);
  return { left: i.before, right: i.after, top: l.before, bottom: l.after };
}
function Dj(e, t, n, o) {
  const r = (s, a, i, l, u) => {
    const d = s + l;
    return { min: Math.min(d, s + a - u - i), max: d };
  };
  return {
    left: r(e.left, e.width, t.width, n.left + o.left, n.right + o.right),
    top: r(e.top, e.height, t.height, n.top + o.top, n.bottom + o.bottom)
  };
}
function Lj(e) {
  if (typeof e != "string") return !1;
  const t = /^v?(\d+)\.(\d+)\.(\d+)(?![\d.])/.exec(e.trim());
  if (!t) return !1;
  const [n, o, r] = [Number(t[1]), Number(t[2]), Number(t[3])];
  return n !== 1 ? n > 1 : o !== 16 ? o > 16 : r >= 1;
}
function Oj(e) {
  const t = [137, 80, 78, 71, 13, 10, 26, 10, 0, 0, 0, 13, 73, 72, 68, 82];
  if (e.length < 24 || t.some((o, r) => e[r] !== o)) return null;
  const n = (o) => (e[o] << 24 | e[o + 1] << 16 | e[o + 2] << 8 | e[o + 3]) >>> 0;
  return { width: n(16), height: n(20) };
}
function af(e, t) {
  return Math.abs(e.width - t.width) <= 1 && Math.abs(e.height - t.height) <= 1;
}
const $j = "Aa Bb 0123", Go = /* @__PURE__ */ new Map(), Ic = /* @__PURE__ */ new WeakMap(), Dc = /* @__PURE__ */ new WeakSet();
function _j(e) {
  let t = Go.get(e);
  if (!t && (t = ms(e).catch((n) => {
    throw Go.delete(e), n;
  }), Go.set(e, t), Go.size > 64)) {
    const n = Go.keys().next().value;
    n && Go.delete(n);
  }
  return t;
}
function Lc(e) {
  for (const t of e.querySelectorAll("img[data-font-specimen]")) {
    const n = Ic.get(t);
    n && URL.revokeObjectURL(n), Ic.delete(t), Dc.add(t), t.removeAttribute("src");
  }
}
function Fj(e, t, n) {
  const o = window.document.createElement("span");
  o.className = "font-specimen";
  const r = window.document.createElement("img");
  r.className = "font-specimen-image", r.dataset.fontSpecimen = "", r.alt = "", r.setAttribute("aria-hidden", "true");
  const s = window.document.createElement("span");
  s.className = "font-specimen-status", s.hidden = !0, o.append(r, s), e.append(o), _j(t).then((a) => {
    if (!r.isConnected || Dc.has(r)) return;
    const i = URL.createObjectURL(a);
    Ic.set(r, i), r.src = i, s.hidden = !0;
  }).catch(() => {
    !r.isConnected || Dc.has(r) || (s.textContent = y(n), s.hidden = !1);
  });
}
function zj(e) {
  return e.find((t) => t.weight === 400 && t.style === "normal") ?? e.find((t) => t.style === "normal") ?? e[0] ?? null;
}
function dg(e, t, n = $j) {
  Fj(e, fc(t, n), "fonts.previewUnavailable");
}
function fg(e, t) {
  return t.filter((n) => n.family === e).sort((n, o) => n.weight - o.weight);
}
let Bj = 0;
function Vj({ host: e, value: t, disabled: n, label: o, onCommit: r }) {
  const s = p.useMemo(() => ({ initialFamily: t, initialDisabled: n }), []);
  return p.useEffect(() => {
    s.setFamily?.(t), s.setDisabled?.(n);
  }, [s, t, n]), s.label = o, /* @__PURE__ */ c.jsx("span", { className: "font-selector", children: /* @__PURE__ */ c.jsx(pg, { host: e, actions: s, onCommit: r }) });
}
let Hj = 0;
function qj(e, t) {
  const n = e.trim().toLowerCase();
  return n ? t.families.find((o) => o.toLowerCase() === n) ?? null : null;
}
function Wj({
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
      return t && dg(i, t), () => Lc(i);
  }, [t]), /* @__PURE__ */ c.jsx("li", { ref: a, id: r, "data-family": e, className: n ? "active" : void 0, "aria-selected": o, onMouseDown: s, children: /* @__PURE__ */ c.jsxs(Ee.Option, { value: e, active: n, selected: o, children: [
    /* @__PURE__ */ c.jsx("span", { className: "font-selector-family", children: e }),
    /* @__PURE__ */ c.jsx(ce, { component: "span", size: "xs", c: "dimmed", className: "font-selector-faces", children: t ? `${t.style === "italic" ? y("fonts.styleItalic") : y("fonts.styleNormal")} ${Ce(t.weight)}` : y("fonts.facesUnknown") }),
    !t && /* @__PURE__ */ c.jsx("span", { className: "font-specimen-status", children: y("fonts.previewUnavailable") })
  ] }) });
}
function pg({
  host: e,
  onCommit: t,
  actions: n
}) {
  Ae();
  const [o, r] = p.useState(n.initialFamily), [s, a] = p.useState(!1), [i, l] = p.useState(n.initialDisabled), [u, d] = p.useState(-1), m = p.useRef(null), f = p.useRef(""), h = p.useMemo(() => `font-selector-options-${++Hj}`, []), g = ql({
    loop: !0,
    onDropdownClose: () => d(-1)
  }), v = e.store(), b = o.trim().toLowerCase(), w = b ? v.families.filter((x) => x.toLowerCase().includes(b)) : v.families, C = p.useCallback(() => {
    g.closeDropdown(), d(-1);
  }, [g]), S = p.useCallback((x) => {
    f.current = x, r(x), a(!1), C(), m.current?.blur(), t(x);
  }, [C, t]), k = p.useCallback(() => {
    C();
    const x = m.current?.value.trim() ?? "";
    if (!x || x.toLowerCase() === f.current.toLowerCase()) return;
    const M = qj(x, e.store());
    if (!M) {
      a(!0);
      return;
    }
    f.current = M, r(M), a(!1), t(M);
  }, [C, e, t]), E = p.useCallback(() => {
    r(m.current?.value ?? ""), a(!1), d(-1), g.openDropdown();
  }, [g]), T = p.useCallback((x) => {
    m.current = x, x && (x.onfocus = () => fn.flushSync(() => E()), x.onblur = k, x.oninput = () => {
      fn.flushSync(() => {
        r(x.value), a(!1), d(-1), g.openDropdown();
      });
    }, x.onkeydown = (M) => fn.flushSync(() => D(M)));
  }, [n, k, E, D]);
  n.setFamily = (x) => {
    f.current = x, r(x), a(!1);
  }, n.setDisabled = (x) => {
    l(x), x && C();
  };
  function D(x) {
    if (x.key === "ArrowDown" || x.key === "ArrowUp") {
      x.preventDefault(), g.dropdownOpened || g.openDropdown(), w.length && d((M) => {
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
    x.key === "Escape" && g.dropdownOpened && (x.preventDefault(), x.stopPropagation(), C());
  }
  return p.useLayoutEffect(() => {
    u < 0 || document.getElementById(`${h}-${u}`)?.scrollIntoView({ block: "nearest" });
  }, [u, h]), /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsxs(
      Ee,
      {
        store: g,
        onOptionSubmit: S,
        position: "bottom-start",
        offset: 4,
        withinPortal: !1,
        floatingStrategy: "fixed",
        shadow: "md",
        onDismiss: () => C(),
        children: [
          /* @__PURE__ */ c.jsx(Ee.Target, { withKeyboardNavigation: !1, withAriaAttributes: !1, children: /* @__PURE__ */ c.jsx(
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
                r(x.currentTarget.value), a(!1), d(-1), g.openDropdown();
              }
            }
          ) }),
          /* @__PURE__ */ c.jsxs(
            Ee.Dropdown,
            {
              className: "font-selector-list",
              hidden: !g.dropdownOpened,
              "aria-labelledby": `${h}-heading`,
              children: [
                /* @__PURE__ */ c.jsx(ce, { component: "p", size: "xs", fw: 700, c: "dimmed", id: `${h}-heading`, className: "font-selector-heading", "data-i18n": "fonts.selectorHeading", children: y("fonts.selectorHeading") }),
                /* @__PURE__ */ c.jsxs(Ee.Options, { id: h, role: "listbox", children: [
                  w.map((x, M) => {
                    const O = fg(x, v.faces);
                    return /* @__PURE__ */ c.jsx(
                      Wj,
                      {
                        id: `${h}-${M}`,
                        family: x,
                        face: zj(O),
                        active: M === u,
                        selected: M === u,
                        onMouseDown: (_) => {
                          _.preventDefault(), S(x);
                        }
                      },
                      x
                    );
                  }),
                  w.length === 0 && /* @__PURE__ */ c.jsx(Ee.Empty, { className: "font-selector-none", children: /* @__PURE__ */ c.jsx(ce, { component: "span", size: "xs", c: "dimmed", "data-i18n": "fonts.noFamilyMatches", children: y("fonts.noFamilyMatches") }) })
                ] })
              ]
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ c.jsx(ce, { component: "p", size: "xs", c: "dimmed", className: "font-selector-message", "data-i18n": "fonts.notInstalled", hidden: !s, children: y("fonts.notInstalled") })
  ] });
}
function Uj(e, t) {
  const n = window.document.createElement("span");
  n.className = "font-selector";
  const o = {
    initialFamily: "",
    initialDisabled: !1
  }, r = Ge(
    `font-selector-${++Bj}`,
    n,
    /* @__PURE__ */ c.jsx(pg, { host: e, onCommit: t, actions: o })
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
const cf = "Aa Bb 0123";
function Fr(e) {
  if (e.length <= 1) return e[0] ?? "";
  const t = hs();
  return new Intl.ListFormat(t === "pseudo" ? "en" : t, {
    style: "long",
    type: "conjunction"
  }).format(e);
}
function lf(e) {
  const t = e / 1048576;
  return t >= 10 ? `${Ce(Math.round(t))} MB` : `${Ce(Math.max(0.1, Math.round(t * 10) / 10))} MB`;
}
const Yo = /* @__PURE__ */ new Map();
function Kj(e) {
  let t = Yo.get(e);
  if (!t && (t = ms(e).catch((n) => {
    throw Yo.delete(e), n;
  }), Yo.set(e, t), Yo.size > 64)) {
    const n = Yo.keys().next().value;
    n && Yo.delete(n);
  }
  return t;
}
function uf({
  url: e,
  unavailable: t,
  generation: n
}) {
  const [o, r] = p.useState(""), [s, a] = p.useState(!1);
  return p.useEffect(() => {
    let i = !0, l = "";
    return r(""), a(!1), Kj(e).then((u) => {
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
function Gj({ host: e, controller: t }) {
  const [n, o] = p.useState([]), [r, s] = p.useState([]), [a, i] = p.useState(cf), [l, u] = p.useState(cf), [d, m] = p.useState([]), [f, h] = p.useState(null), [g, v] = p.useState(null), [b, w] = p.useState(!1), [C, S] = p.useState(""), [k, E] = p.useState(!1), [T, D] = p.useState(0), [x, M] = p.useState(null), O = Ae(), [_, B] = p.useState(!1), F = p.useRef(n), L = p.useRef(null), V = p.useRef(null), A = p.useRef(void 0);
  F.current = n;
  const N = p.useCallback((W, ne) => {
    F.current = W, o(W), s(ne), e.fontsChanged({ families: W, faces: ne });
  }, [e]), P = p.useCallback(async () => {
    const W = await Iv();
    N([...W.families], [...W.faces]);
  }, [N]);
  p.useLayoutEffect(() => (t.reload = P, t.focusInstall = () => L.current?.focus(), t.hasFamilies = () => F.current.length > 0, t.setVisible = B, () => {
    window.clearTimeout(A.current), t.reload = async () => {
    }, t.focusInstall = () => {
    }, t.hasFamilies = () => !1, t.setVisible = () => {
    };
  }), [t, P]);
  const $ = p.useRef(null), I = p.useCallback(() => ($.current ??= Hf().then((W) => (h(W), W)).catch((W) => {
    throw $.current = null, W;
  }), $.current), []);
  p.useEffect(() => {
    I().catch(() => h(null));
  }, [I]);
  const z = p.useCallback(async () => {
    try {
      const W = await I(), ne = W.packs.default ?? [], ue = W.families.filter((ye) => ne.includes(ye.family)).reduce((ye, ee) => ye + ee.bytes, 0);
      S(ne.length ? y("fonts.defaultPackDescription", { names: Fr(ne), bytes: lf(ue) }) : y("fonts.noDefaultPack")), E(!1);
    } catch (W) {
      S(W instanceof rt ? y("fonts.packDescribeErrorCode", { error: W.message, code: W.code }) : y("fonts.packDescribeError")), E(!0);
    }
  }, [I]);
  p.useEffect(() => {
    n.length || z();
  }, [n.length, z, O]), p.useEffect(() => {
    if (!_ || g) return;
    let W = !0;
    return Dv().then((ne) => {
      W && v(ne);
    }).catch(() => {
      W && v({});
    }), () => {
      W = !1;
    };
  }, [_, g]);
  const H = p.useCallback(async () => {
    e.project() && await e.refresh();
  }, [e]), q = p.useCallback(async () => {
    await e.guard(y("fonts.installFonts"), async () => {
      w(!0), e.say(y("fonts.downloadingDefault"));
      try {
        const W = await Ku("default");
        await P(), await H(), e.say(y("fonts.installedFamilies", { names: Fr(W.families) }));
      } finally {
        w(!1);
      }
    });
  }, [e, H, P]), G = b || f !== null && (f.packs.default ?? []).length === 0;
  if (p.useEffect(() => {
    Lv({
      description: C,
      error: k,
      disabled: G,
      installing: b,
      install: q
    });
  }, [C, k, G, b, q]), !_) return null;
  const re = (W) => {
    e.guard(y("fonts.installNamedPack", { pack: W }), async () => {
      try {
        await Ku(W), await P(), await H(), e.say(y("fonts.installedNamedPack", { pack: W }));
      } finally {
        D((ne) => ne + 1);
      }
    });
  }, se = (W) => {
    const ne = [...W ?? []];
    V.current && (V.current.value = ""), ne.length && e.guard(y("fonts.importFont"), async () => {
      m([]);
      let ue = 0;
      const ye = [];
      for (const K of ne)
        try {
          const U = await $v(K);
          ue += 1;
          const Y = [...new Set(U.imported.map((de) => de.family))];
          ye.push(Y.length ? `${K.name} → ${Fr(Y)}` : y("fonts.importedFile", { file: K.name }));
        } catch (U) {
          ye.push(U instanceof rt ? `${K.name}: ${U.message} (${U.code})` : `${K.name}: ${String(U)}`);
        }
      m(ye), await P(), ue && await H();
      const ee = ne.length - ue;
      ue ? e.say(St("fonts.importResult", ue, {
        refused: ee ? St("fonts.refusedCount", ee) : ""
      })) : e.say(y("fonts.noneImported", { refused: St("fonts.refusedCount", ee) }), "error");
    });
  }, te = (W) => {
    window.confirm(y("fonts.confirmRemove", { family: W })) && e.guard(y("fonts.removeAction", { family: W }), async () => {
      m([]);
      const ne = await Ov(W);
      m([St("fonts.removedFiles", ne.removed, { family: W })]), await P(), await H(), e.say(y("fonts.removedFromStore", { family: W }));
    });
  }, Q = (W) => {
    u(W), window.clearTimeout(A.current), A.current = window.setTimeout(() => {
      const ne = W.trim();
      !ne || [...ne].some((ue) => /[\u0000-\u001f\u007f]/u.test(ue)) || i(ne);
    }, 180);
  }, pe = f ? ["text", "display", "mono", ...Object.keys(f.packs).filter((W) => !["default", "text", "display", "mono"].includes(W)).sort()] : [], J = n.length === 0;
  return /* @__PURE__ */ c.jsxs(xe, { gap: "md", "data-testid": "font-manager", children: [
    /* @__PURE__ */ c.jsx(oe, { id: "font-empty", "data-testid": "font-empty", hidden: !J, children: /* @__PURE__ */ c.jsxs(xe, { gap: "sm", children: [
      /* @__PURE__ */ c.jsx(ce, { component: "p", size: "sm", children: y("fonts.noneInstalled") }),
      /* @__PURE__ */ c.jsx(ce, { component: "p", className: "font-install-copy", size: "sm", c: "dimmed", children: y("fonts.defaultPackCopy") }),
      /* @__PURE__ */ c.jsx(
        ie,
        {
          id: "install-default",
          "data-testid": "install-default",
          ref: L,
          disabled: G,
          onClick: () => {
            q();
          },
          children: /* @__PURE__ */ c.jsxs(xe, { gap: 2, children: [
            /* @__PURE__ */ c.jsx("span", { id: "install-default-label", children: b ? y("fonts.installingDefault") : y("fonts.installDefaultPack") }),
            /* @__PURE__ */ c.jsx(ce, { id: "install-default-detail", component: "span", size: "xs", c: k ? "red" : void 0, children: C })
          ] })
        }
      )
    ] }) }),
    /* @__PURE__ */ c.jsx(
      tt,
      {
        className: "font-sample-field",
        ref: (W) => {
          W && (W.oninput = () => Q(W.value));
        },
        "data-testid": "font-sample",
        label: y("fonts.customSample"),
        "aria-label": y("fonts.customSample"),
        value: l,
        maxLength: 64,
        hidden: J,
        onChange: (W) => Q(W.currentTarget.value)
      }
    ),
    /* @__PURE__ */ c.jsx("ul", { id: "font-list", "data-testid": "font-list", className: "font-list", hidden: J, children: n.map((W) => {
      const ne = r.filter((ee) => ee.family === W), ue = ne.map(
        (ee) => `${ee.style === "italic" ? y("fonts.styleItalic") : y("fonts.styleNormal")} ${Ce(ee.weight)}`
      ).join(", "), ye = ne.find((ee) => ee.weight === 400 && ee.style === "normal") ?? ne.find((ee) => ee.style === "normal") ?? ne[0];
      return /* @__PURE__ */ c.jsxs("li", { className: "font-family", "data-family": W, children: [
        /* @__PURE__ */ c.jsxs(Pe, { className: "font-family-head", justify: "space-between", align: "flex-start", gap: "sm", wrap: "nowrap", children: [
          /* @__PURE__ */ c.jsxs("div", { className: "font-family-text", children: [
            /* @__PURE__ */ c.jsx("strong", { children: W }),
            /* @__PURE__ */ c.jsx("span", { className: "font-faces", children: St("fonts.faceCount", ne.length, { described: ue }) })
          ] }),
          /* @__PURE__ */ c.jsx(
            ie,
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
        ye ? /* @__PURE__ */ c.jsx(
          uf,
          {
            url: fc(ye, a),
            unavailable: "fonts.previewUnavailable",
            generation: T + O
          }
        ) : /* @__PURE__ */ c.jsx("span", { className: "font-specimen-status", children: y("fonts.previewUnavailable") })
      ] }, W);
    }) }),
    /* @__PURE__ */ c.jsx(
      Oe,
      {
        id: "font-pack-section",
        "data-testid": "font-pack-section",
        className: "font-pack-section",
        hidden: pe.length === 0,
        value: x,
        onChange: M,
        keepMounted: !0,
        keepMountedMode: "display-none",
        children: /* @__PURE__ */ c.jsxs(Oe.Item, { value: "packs", children: [
          /* @__PURE__ */ c.jsx(Oe.Control, { children: y("fonts.morePacks") }),
          /* @__PURE__ */ c.jsx(Oe.Panel, { children: /* @__PURE__ */ c.jsx(xe, { id: "font-pack-options", "data-testid": "font-pack-options", className: "font-pack-options", gap: "sm", children: pe.map((W) => {
            const ne = f?.packs[W] ?? [], ue = ne.filter((ee) => !n.includes(ee)), ye = f?.families.filter((ee) => ue.includes(ee.family)).reduce((ee, K) => ee + K.bytes, 0) ?? 0;
            return /* @__PURE__ */ c.jsx(
              ie,
              {
                "data-pack": W,
                "data-testid": `font-pack-${W}`,
                className: "font-pack-button",
                variant: "default",
                disabled: ue.length === 0,
                onClick: () => re(W),
                children: /* @__PURE__ */ c.jsxs(xe, { gap: "xs", align: "stretch", children: [
                  /* @__PURE__ */ c.jsx("strong", { children: y("fonts.namedPackTitle", { pack: W }) }),
                  /* @__PURE__ */ c.jsx(ce, { component: "span", size: "xs", c: "dimmed", children: ue.length ? y("fonts.namedPackDownload", { names: Fr(ne), bytes: lf(ye) }) : y("fonts.namedPackInstalled", { names: Fr(ne) }) }),
                  /* @__PURE__ */ c.jsx(Pe, { gap: "xs", wrap: "wrap", className: "font-pack-samples", children: ne.map((ee) => {
                    const K = r.filter((de) => de.family === ee).find((de) => de.weight === 400 && de.style === "normal") ?? r.find((de) => de.family === ee), U = g?.[ee], Y = K ? fc(K) : U ? `/catalogue-specimens/${U.src.replace(/^\.\//u, "")}` : null;
                    return /* @__PURE__ */ c.jsxs("span", { className: "font-pack-family", children: [
                      /* @__PURE__ */ c.jsx(ce, { component: "span", size: "xs", fw: 700, className: "font-pack-family-name", children: ee }),
                      Y ? /* @__PURE__ */ c.jsx(
                        uf,
                        {
                          url: Y,
                          unavailable: K ? "fonts.previewUnavailable" : "fonts.cataloguePreviewUnavailable",
                          generation: T + O
                        }
                      ) : g ? /* @__PURE__ */ c.jsx("span", { className: "font-specimen-status", children: y("fonts.cataloguePreviewUnavailable") }) : null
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
    /* @__PURE__ */ c.jsx(
      ie,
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
        onChange: (W) => se(W.currentTarget.files)
      }
    ),
    /* @__PURE__ */ c.jsx("div", { id: "font-feedback", "data-testid": "font-feedback", className: "font-feedback", "aria-live": "polite", children: d.map((W, ne) => /* @__PURE__ */ c.jsx("p", { children: W }, `${ne}-${W}`)) })
  ] });
}
function Yj(e, t) {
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
  return Ge("font-manager", t, /* @__PURE__ */ c.jsx(Gj, { host: e, controller: n })), n;
}
class Xj {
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
const mg = { size: "1080x1080", width: 1080, height: 1080, label: "common.square" }, hg = { size: "1920x1080", width: 1920, height: 1080, label: "common.landscape" }, gg = { size: "2480x3508", width: 2480, height: 3508, label: "home.a4" }, vg = { size: "1200x1800", width: 1200, height: 1800, label: "home.poster" }, Jj = [
  { id: "square", label: "home.instagram", preset: mg },
  { id: "slide", label: "home.slide", preset: hg },
  { id: "a4", label: "home.a4", preset: gg },
  { id: "poster", label: "home.poster", preset: vg },
  { id: "custom", label: "home.custom", preset: null }
], df = [
  mg,
  hg,
  { size: "1080x1350", width: 1080, height: 1350, label: "common.portrait" },
  { size: "1080x1920", width: 1080, height: 1920, label: "common.story" },
  gg,
  vg
];
function Zj({
  host: e,
  controller: t
}) {
  const [n, o] = p.useState(!1), [r, s] = p.useState(""), [a, i] = p.useState(1080), [l, u] = p.useState(1080), [d, m] = p.useState("#ffffff"), [f, h] = p.useState("1080x1080"), [g, v] = p.useState(!1);
  Ae(), p.useEffect(() => (t.current = (w = df[0]) => {
    s(""), i(w?.width ?? 1080), u(w?.height ?? 1080), m("#ffffff"), h(w?.size ?? ""), o(!0);
  }, () => {
    t.current = null;
  }), [t]);
  async function b(w) {
    w.preventDefault();
    const C = r.trim(), S = Number(a), k = Number(l);
    if (!(!C || !Number.isFinite(S) || !Number.isFinite(k)) && !(S <= 0 || k <= 0 || g)) {
      v(!0);
      try {
        await e.create(C, S, k, d) && o(!1);
      } finally {
        v(!1);
      }
    }
  }
  return /* @__PURE__ */ c.jsx(
    st,
    {
      id: "new-project-dialog",
      "data-state": n ? "open" : "closed",
      opened: n,
      onClose: () => o(!1),
      title: y("dialogs.newProjectTitle"),
      centered: !0,
      size: "lg",
      children: /* @__PURE__ */ c.jsx("form", { id: "new-project-form", onSubmit: (w) => {
        b(w);
      }, children: /* @__PURE__ */ c.jsxs(xe, { gap: "md", children: [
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
        /* @__PURE__ */ c.jsxs(xe, { gap: "xs", children: [
          /* @__PURE__ */ c.jsx(ce, { fw: 600, children: y("canvas.label") }),
          /* @__PURE__ */ c.jsx(Lr, { id: "canvas-presets", cols: { base: 2, sm: 3 }, children: df.map((w) => /* @__PURE__ */ c.jsx(
            ie,
            {
              type: "button",
              "data-size": w.size,
              variant: f === w.size ? "light" : "default",
              onClick: () => {
                i(w.width), u(w.height), h(w.size);
              },
              children: y(w.label)
            },
            w.size
          )) })
        ] }),
        /* @__PURE__ */ c.jsxs(Pe, { grow: !0, align: "start", children: [
          /* @__PURE__ */ c.jsx(
            yr,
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
          /* @__PURE__ */ c.jsx(
            yr,
            {
              id: "new-project-height",
              label: y("common.height"),
              value: l,
              onChange: (w) => {
                u(w), h("");
              },
              min: 1,
              allowDecimal: !1,
              required: !0
            }
          ),
          /* @__PURE__ */ c.jsx(
            ws,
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
        /* @__PURE__ */ c.jsxs(Pe, { justify: "flex-end", children: [
          /* @__PURE__ */ c.jsx(ie, { id: "new-project-cancel", type: "button", variant: "default", onClick: () => o(!1), children: y("common.cancel") }),
          /* @__PURE__ */ c.jsx(ie, { id: "create-project-confirm", type: "submit", loading: g, children: y("dialogs.createProject") })
        ] })
      ] }) })
    }
  );
}
function Qj(e) {
  const t = document.getElementById("new-project-dialog-mount");
  if (!t) throw new Error("missing element #new-project-dialog-mount");
  const n = { current: null };
  return Ge("project-create", t, /* @__PURE__ */ c.jsx(Zj, { host: e, controller: n })), { open: (o) => n.current?.(o) };
}
function ek({ controller: e }) {
  const [t, n] = p.useState(null), [o, r] = p.useState(!1);
  Ae();
  const [s, a] = p.useState(""), i = p.useRef(null), l = p.useRef(null), u = p.useRef(null), d = p.useCallback(() => {
    r(!1), n(null), a("");
  }, []), m = p.useCallback((h) => {
    h.preventDefault();
    const g = i.current;
    if (!g?.reportValidity()) return;
    const v = g.value.trim();
    if (!v) return;
    const b = t?.submit;
    d(), b?.(v);
  }, [d, t]), f = p.useCallback((h) => {
    n(h), a(""), r(!0);
  }, []);
  return e.open = f, /* @__PURE__ */ c.jsxs(
    st,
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
      ref: (h) => {
        h && Object.defineProperty(h, "open", {
          configurable: !0,
          get: () => o
        });
      },
      children: [
        /* @__PURE__ */ c.jsx(ce, { component: "p", size: "xs", fw: 600, mb: "xs", style: { letterSpacing: "0.08em" }, children: y("dialogs.documentSetup") }),
        /* @__PURE__ */ c.jsxs(
          "form",
          {
            ref: l,
            onSubmit: m,
            onKeyDown: (h) => {
              h.key === "Enter" && (h.preventDefault(), l.current && u.current && l.current.requestSubmit(u.current));
            },
            children: [
              /* @__PURE__ */ c.jsx(
                tt,
                {
                  id: "name-dialog-input",
                  ref: i,
                  label: /* @__PURE__ */ c.jsx("span", { id: "name-dialog-label", children: t ? y(t.labelKey) : y("common.name") }),
                  value: s,
                  onChange: (h) => a(h.currentTarget.value),
                  autoComplete: "off",
                  maxLength: 80,
                  required: !0,
                  autoFocus: !0
                }
              ),
              /* @__PURE__ */ c.jsxs(ko, { justify: "flex-end", gap: "sm", mt: "lg", children: [
                /* @__PURE__ */ c.jsx(ie, { type: "button", variant: "default", onClick: d, children: y("common.cancel") }),
                /* @__PURE__ */ c.jsx(ie, { id: "name-dialog-confirm", ref: u, type: "submit", children: t ? y(t.confirmKey) : y("common.save") })
              ] })
            ]
          }
        )
      ]
    }
  );
}
function tk() {
  const e = window.document.createElement("div");
  e.dataset.island = "name-prompt", window.document.body.append(e);
  const t = {};
  Ge("name-prompt", e, /* @__PURE__ */ c.jsx(ek, { controller: t }));
  const n = t.open;
  if (!n) throw new Error("Mantine name prompt failed to mount");
  return {
    request(o, r, s, a) {
      n({ titleKey: o, labelKey: r, confirmKey: s, submit: a });
    }
  };
}
const nk = {
  chart: "generated.kindChart",
  table: "generated.kindTable",
  qr: "generated.kindQr"
}, yg = {
  bar: "generated.typeBar",
  column: "generated.typeColumn",
  line: "generated.typeLine",
  area: "generated.typeArea",
  pie: "generated.typePie",
  donut: "generated.typeDonut",
  scatter: "generated.typeScatter"
};
function ff(e) {
  return e === "qr" ? "data" : "csv";
}
function ok({ controller: e }) {
  Ae();
  const [t, n] = p.useState(null), [o, r] = p.useState(!1), [s, a] = p.useState("chart"), [i, l] = p.useState("csv"), [u, d] = p.useState("bar"), [m, f] = p.useState(""), [h, g] = p.useState(null), [v, b] = p.useState(""), [w, C] = p.useState(""), [S, k] = p.useState(null), [E, T] = p.useState(!1), D = p.useCallback(() => {
    r(!1), n(null), k(null), T(!1);
  }, []);
  e.open = (B) => {
    n(B), a(B.kind), l(B.mode === "replace" ? "json" : ff(B.kind)), d("bar"), f(""), g(null), b(B.spec), C(""), k(null), T(!1), r(!0);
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
    k(null);
    let F;
    try {
      F = await x();
    } catch (L) {
      k(L instanceof Error ? L.message : String(L));
      return;
    }
    T(!0);
    try {
      await t.submit(F), D();
    } catch (L) {
      T(!1), k(L instanceof Error ? L.message : String(L));
    }
  }, O = t?.mode === "replace", _ = s === "qr" ? [{ value: "data", label: y("generated.sourceData") }, { value: "json", label: y("generated.sourceJson") }] : [{ value: "csv", label: y("generated.sourceCsv") }, { value: "json", label: y("generated.sourceJson") }];
  return /* @__PURE__ */ c.jsx(
    st,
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
      children: /* @__PURE__ */ c.jsx("form", { onSubmit: (B) => {
        M(B);
      }, children: /* @__PURE__ */ c.jsxs(xe, { gap: "sm", children: [
        O ? null : /* @__PURE__ */ c.jsx(
          Io,
          {
            id: "generated-kind",
            fullWidth: !0,
            value: s,
            onChange: (B) => {
              const F = B;
              a(F), l(ff(F)), k(null);
            },
            data: ["chart", "table", "qr"].map((B) => ({ value: B, label: y(nk[B]) }))
          }
        ),
        O ? null : /* @__PURE__ */ c.jsx(
          Io,
          {
            id: "generated-source",
            fullWidth: !0,
            size: "xs",
            value: i,
            onChange: (B) => {
              l(B), k(null);
            },
            data: _
          }
        ),
        i === "csv" ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
          /* @__PURE__ */ c.jsx(
            ni,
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
          s === "chart" ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
            /* @__PURE__ */ c.jsx(
              ro,
              {
                id: "generated-chart-type",
                label: y("generated.chartType"),
                value: u,
                onChange: (B) => d(B.currentTarget.value),
                data: qf.map((B) => ({ value: B, label: y(yg[B]) }))
              }
            ),
            /* @__PURE__ */ c.jsx(
              tt,
              {
                id: "generated-title",
                label: y("generated.chartTitle"),
                value: m,
                onChange: (B) => f(B.currentTarget.value),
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
            onChange: (B) => C(B.currentTarget.value),
            autoComplete: "off"
          }
        ) : null,
        i === "json" ? /* @__PURE__ */ c.jsx(
          Ao,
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
        S ? /* @__PURE__ */ c.jsx(Ga, { id: "generated-error", color: "red", variant: "light", children: S }) : null,
        /* @__PURE__ */ c.jsxs(ko, { justify: "flex-end", gap: "sm", mt: "sm", children: [
          /* @__PURE__ */ c.jsx(ie, { type: "button", variant: "default", onClick: D, children: y("common.cancel") }),
          /* @__PURE__ */ c.jsx(ie, { id: "generated-confirm", type: "submit", loading: E, children: y(O ? "generated.replaceConfirm" : "generated.insertConfirm") })
        ] })
      ] }) })
    }
  );
}
function rk() {
  const e = window.document.createElement("div");
  e.dataset.island = "generated-dialog", window.document.body.append(e);
  const t = {};
  Ge("generated-dialog", e, /* @__PURE__ */ c.jsx(ok, { controller: t }));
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
function sk(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function ak({ controller: e }) {
  const { colorScheme: t, setColorScheme: n } = Fb(), [o, r] = p.useState(!1), [s, a] = p.useState("settings-agents");
  Ae();
  const i = p.useRef(null), l = p.useRef(null), u = p.useRef(null);
  function d(h = "settings-agents", g) {
    a(h), g && (i.current && (i.current.checked = g.follow), l.current && (l.current.value = g.language)), r(!0);
  }
  function m() {
    r(!1);
  }
  p.useLayoutEffect(() => {
    e.current = { open: d, close: m, isOpen: () => o };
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
  function f(h) {
    h.preventDefault(), h.nativeEvent.submitter?.value === "cancel" && m();
  }
  return /* @__PURE__ */ c.jsx(st, { ref: u, id: "settings-dialog", "data-state": o ? "open" : "closed", opened: o, onClose: m, title: null, withCloseButton: !1, centered: !0, size: "xl", withinPortal: !1, keepMounted: !0, keepMountedMode: "display-none", children: /* @__PURE__ */ c.jsx("form", { id: "settings-form", onSubmit: f, children: /* @__PURE__ */ c.jsxs(xe, { gap: "md", children: [
    /* @__PURE__ */ c.jsxs(Pe, { justify: "space-between", align: "flex-start", children: [
      /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsx(ce, { size: "xs", c: "dimmed", children: y("settings.preferences") }),
        /* @__PURE__ */ c.jsx(ce, { component: "h2", fw: 700, children: y("settings.openButton") })
      ] }),
      /* @__PURE__ */ c.jsx(ie, { id: "settings-close", type: "submit", value: "cancel", variant: "subtle", title: y("common.close"), "aria-label": y("common.close"), children: "×" })
    ] }),
    /* @__PURE__ */ c.jsxs(Oe, { value: s, onChange: (h) => a(h), variant: "separated", keepMounted: !0, keepMountedMode: "display-none", children: [
      /* @__PURE__ */ c.jsxs(Oe.Item, { id: "settings-agents", className: "settings-section", value: "settings-agents", children: [
        /* @__PURE__ */ c.jsx(Oe.Control, { children: /* @__PURE__ */ c.jsxs(Pe, { gap: "sm", children: [
          /* @__PURE__ */ c.jsx("i", { className: "ph ph-robot", "aria-hidden": "true" }),
          /* @__PURE__ */ c.jsxs(xe, { gap: 0, children: [
            /* @__PURE__ */ c.jsx(ce, { size: "xs", c: "dimmed", children: y("settings.collaboration") }),
            /* @__PURE__ */ c.jsx(ce, { id: "settings-agents-heading", fw: 600, children: y("settings.aiAgents") })
          ] })
        ] }) }),
        /* @__PURE__ */ c.jsx(Oe.Panel, { children: /* @__PURE__ */ c.jsxs(xe, { gap: "sm", children: [
          /* @__PURE__ */ c.jsx(ie, { id: "agents", type: "button", leftSection: /* @__PURE__ */ c.jsx("i", { className: "ph ph-plugs-connected", "aria-hidden": "true" }), children: y("agents.dialogTitle") }),
          /* @__PURE__ */ c.jsx(vn, { id: "setting-follow", ref: i, defaultChecked: !0, label: y("agents.followChanges") }),
          /* @__PURE__ */ c.jsx(ce, { size: "sm", c: "dimmed", children: y("agents.followHint") })
        ] }) })
      ] }),
      /* @__PURE__ */ c.jsxs(Oe.Item, { id: "settings-document", className: "settings-section", value: "settings-document", children: [
        /* @__PURE__ */ c.jsx(Oe.Control, { children: /* @__PURE__ */ c.jsxs(Pe, { gap: "sm", children: [
          /* @__PURE__ */ c.jsx("i", { className: "ph ph-file", "aria-hidden": "true" }),
          /* @__PURE__ */ c.jsxs(xe, { gap: 0, children: [
            /* @__PURE__ */ c.jsx(ce, { size: "xs", c: "dimmed", children: y("settings.project") }),
            /* @__PURE__ */ c.jsx(ce, { id: "settings-document-heading", fw: 600, children: y("settings.projectActions") })
          ] })
        ] }) }),
        /* @__PURE__ */ c.jsx(Oe.Panel, { children: /* @__PURE__ */ c.jsxs(xe, { gap: "sm", children: [
          /* @__PURE__ */ c.jsx(ie, { id: "rename-project", type: "button", variant: "default", disabled: !0, leftSection: /* @__PURE__ */ c.jsx("i", { className: "ph ph-pencil-simple", "aria-hidden": "true" }), children: y("projects.renameButton") }),
          /* @__PURE__ */ c.jsx(ie, { id: "duplicate-project", type: "button", variant: "default", disabled: !0, leftSection: /* @__PURE__ */ c.jsx("i", { className: "ph ph-copy", "aria-hidden": "true" }), children: y("projects.duplicateButton") }),
          /* @__PURE__ */ c.jsx(ie, { id: "reload", type: "button", variant: "default", disabled: !0, leftSection: /* @__PURE__ */ c.jsx("i", { className: "ph ph-arrows-clockwise", "aria-hidden": "true" }), children: y("projects.reloadButton") }),
          /* @__PURE__ */ c.jsx(ie, { id: "delete-project", type: "button", color: "red", variant: "light", disabled: !0, leftSection: /* @__PURE__ */ c.jsx("i", { className: "ph ph-trash", "aria-hidden": "true" }), children: y("projects.deleteButton") })
        ] }) })
      ] }),
      /* @__PURE__ */ c.jsxs(Oe.Item, { id: "settings-fonts", className: "settings-section", value: "settings-fonts", children: [
        /* @__PURE__ */ c.jsx(Oe.Control, { children: /* @__PURE__ */ c.jsxs(Pe, { gap: "sm", children: [
          /* @__PURE__ */ c.jsx("i", { className: "ph ph-text-aa", "aria-hidden": "true" }),
          /* @__PURE__ */ c.jsxs(xe, { gap: 0, children: [
            /* @__PURE__ */ c.jsx(ce, { size: "xs", c: "dimmed", children: y("settings.workspace") }),
            /* @__PURE__ */ c.jsx(ce, { id: "settings-fonts-heading", fw: 600, children: y("toolbar.fontsButton") })
          ] })
        ] }) }),
        /* @__PURE__ */ c.jsx(Oe.Panel, { children: /* @__PURE__ */ c.jsxs(xe, { gap: "sm", children: [
          /* @__PURE__ */ c.jsx(ce, { className: "hint", size: "sm", c: "dimmed", children: y("fonts.settingsHint") }),
          /* @__PURE__ */ c.jsx(ie, { id: "settings-fonts-open", type: "button", variant: "default", leftSection: /* @__PURE__ */ c.jsx("i", { className: "ph ph-arrow-square-out", "aria-hidden": "true" }), children: y("fonts.openTools") })
        ] }) })
      ] }),
      /* @__PURE__ */ c.jsxs(Oe.Item, { id: "settings-application", className: "settings-section", value: "settings-application", children: [
        /* @__PURE__ */ c.jsx(Oe.Control, { children: /* @__PURE__ */ c.jsxs(Pe, { gap: "sm", children: [
          /* @__PURE__ */ c.jsx("i", { className: "ph ph-gear-six", "aria-hidden": "true" }),
          /* @__PURE__ */ c.jsxs(xe, { gap: 0, children: [
            /* @__PURE__ */ c.jsx(ce, { size: "xs", c: "dimmed", children: y("settings.application") }),
            /* @__PURE__ */ c.jsx(ce, { id: "settings-application-heading", fw: 600, children: y("settings.updatesControl") })
          ] })
        ] }) }),
        /* @__PURE__ */ c.jsx(Oe.Panel, { children: /* @__PURE__ */ c.jsxs(xe, { gap: "sm", children: [
          /* @__PURE__ */ c.jsx(ro, { id: "setting-language", ref: l, label: /* @__PURE__ */ c.jsx("span", { "data-i18n": "settings.languageLabel", children: y("settings.languageLabel") }), defaultValue: "en", data: [
            { value: "en", label: y("settings.languageEnglish") },
            { value: "fr", label: y("settings.languageFrench") },
            { value: "de", label: y("settings.languageGerman") }
          ] }),
          /* @__PURE__ */ c.jsx(
            It.Wrapper,
            {
              id: "setting-appearance-wrapper",
              label: y("settings.appearance"),
              labelElement: "div",
              labelProps: { id: "setting-appearance-label" },
              children: /* @__PURE__ */ c.jsx(
                Io,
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
          /* @__PURE__ */ c.jsx(vn, { id: "setting-update-check", label: y("updates.dailyCheckSetting") }),
          /* @__PURE__ */ c.jsxs(ce, { size: "sm", c: "dimmed", children: [
            y("updates.dailyCheckBeforeCommand"),
            " ",
            /* @__PURE__ */ c.jsx("code", { children: "assemblash upgrade" }),
            y("updates.dailyCheckAfterCommand")
          ] }),
          /* @__PURE__ */ c.jsx(ce, { id: "update-note", component: "p", size: "sm", c: "dimmed", hidden: !0, "aria-live": "polite" }),
          /* @__PURE__ */ c.jsxs(xe, { id: "setting-program", gap: 2, children: [
            /* @__PURE__ */ c.jsxs(ce, { size: "sm", children: [
              /* @__PURE__ */ c.jsx("span", { "data-i18n": "settings.version", children: y("settings.version") }),
              " ",
              /* @__PURE__ */ c.jsx("code", { id: "setting-version" })
            ] }),
            /* @__PURE__ */ c.jsxs(ce, { size: "sm", children: [
              /* @__PURE__ */ c.jsx("span", { "data-i18n": "settings.executable", children: y("settings.executable") }),
              " ",
              /* @__PURE__ */ c.jsx("code", { id: "setting-executable", style: { wordBreak: "break-all" } })
            ] })
          ] }),
          /* @__PURE__ */ c.jsx(ie, { id: "shutdown", type: "button", color: "red", variant: "light", hidden: !0, leftSection: /* @__PURE__ */ c.jsx("i", { className: "ph ph-power", "aria-hidden": "true" }), children: y("app.stop") })
        ] }) })
      ] })
    ] })
  ] }) }) });
}
function ik() {
  const e = sk("settings-dialog-mount"), t = { current: null };
  return Ge("settings", e, /* @__PURE__ */ c.jsx(ak, { controller: t })), {
    open: (n, o) => t.current?.open(n, o),
    close: () => t.current?.close(),
    isOpen: () => t.current?.isOpen() ?? !1
  };
}
function ck(e, t) {
  const n = new Set(t), o = e.filter((a) => !n.has(a)), r = e.findIndex((a) => n.has(a)), s = r < 0 ? o.length : e.slice(0, r).filter((a) => !n.has(a)).length;
  return [...o.slice(0, s), ...t, ...o.slice(s)];
}
const br = 64;
class lk {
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
    if (this.entries.length >= br) throw new RangeError(`at most ${br} tabs`);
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
function bg(e) {
  const t = { projects: [], active: null };
  if (!e || typeof e != "object" || Array.isArray(e)) return t;
  const n = e.projects;
  if (!Array.isArray(n)) return t;
  const o = [];
  for (const s of n)
    if (!(typeof s != "string" || s.length === 0 || o.includes(s)) && (o.push(s), o.length === br))
      break;
  const r = e.active;
  return {
    projects: o,
    active: typeof r == "string" && o.includes(r) ? r : o[0] ?? null
  };
}
function uk(e, t) {
  const n = t.trim().toLocaleLowerCase();
  return e.filter((o) => !n || o.toLocaleLowerCase().includes(n));
}
function dk(e, t, n = br) {
  if (e.length === 0) return { kind: "empty" };
  const o = e.filter((r) => !t.includes(r));
  return t.length + o.length > n ? { kind: "tooMany", count: e.length, max: n } : { kind: "open", pages: [...e], toOpen: o, order: ck(t, e) };
}
const oc = {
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
function fk({ host: e, controller: t, boundary: n }) {
  const [o, r] = p.useState({
    projects: [],
    query: "",
    currentProject: null,
    unreadable: []
  }), [s, a] = p.useState(""), i = p.useRef(""), [l, u] = p.useState(y("projects.searchPlaceholder")), [d, m] = p.useState(!1), [f, h] = p.useState(-1), [g, v] = p.useState(t.pageSets), b = Ae(), w = p.useRef(null), C = p.useRef(!1), S = p.useRef(void 0), k = p.useRef(o);
  k.current = o, p.useEffect(() => (t.setProjects = (N) => {
    if (k.current = N, r(N), h(-1), !N.query) {
      const P = N.currentProject ? N.projects.find(($) => $.id === N.currentProject) : void 0;
      u(P?.name ?? P?.id ?? (N.projects.length ? y("projects.searchPlaceholder") : y("projects.none")));
    }
  }, t.setCurrentProject = (N) => {
    const P = k.current, $ = { ...P, currentProject: N };
    k.current = $, r($);
    const I = N ? P.projects.find((z) => z.id === N) : void 0;
    u(I?.name ?? I?.id ?? (P.projects.length ? y("projects.searchPlaceholder") : y("projects.none")));
  }, t.setPageSets = (N) => v(N), v(t.pageSets), t.focus = () => w.current?.focus(), t.setOpen = (N) => {
    m((P) => {
      const $ = N ?? !P;
      return $ && !P && (C.current = !0), $;
    }), N === !1 && h(-1);
  }, () => {
    window.clearTimeout(S.current), t.setProjects = () => {
    }, t.setCurrentProject = () => {
    }, t.setPageSets = () => {
    }, t.focus = () => {
    }, t.setOpen = () => {
    };
  }), [t]), p.useEffect(() => {
    e.openChanged?.(d), d && C.current && w.current?.focus(), C.current = !1;
  }, [d]), p.useEffect(() => {
    if (s) return;
    const N = o.currentProject ? o.projects.find((P) => P.id === o.currentProject) : void 0;
    u(N?.name ?? N?.id ?? (o.projects.length ? y("projects.searchPlaceholder") : y("projects.none")));
  }, [b]), p.useEffect(() => {
    const N = (P) => {
      (!(P.target instanceof Node) || !n.contains(P.target)) && (m(!1), h(-1));
    };
    return document.addEventListener("pointerdown", N), () => document.removeEventListener("pointerdown", N);
  }, [n]);
  function E(N) {
    m(N), N || h(-1);
  }
  function T(N) {
    const P = { ...k.current, currentProject: N.id };
    k.current = P, r(P), u(N.name ?? N.id), i.current = "", a(""), w.current && (w.current.value = ""), w.current?.blur(), E(!1), e.openProject(N.id);
  }
  function D(N) {
    i.current = N, a(N), window.clearTimeout(S.current), S.current = window.setTimeout(() => e.search(N.trim()), 150);
  }
  function x(N) {
    i.current = "", a(""), w.current && (w.current.value = ""), w.current?.blur(), E(!1), e.openPageSet(N);
  }
  const M = uk(g, s), O = o.projects.length + M.length, _ = (N) => N < o.projects.length ? `project-option-${N}` : `page-set-option-${N - o.projects.length}`;
  function B(N) {
    if (d || E(!0), O === 0) return;
    const P = N > 0 ? 0 : O - 1, $ = f < 0 ? P : Math.max(0, Math.min(O - 1, f + N));
    h($), window.requestAnimationFrame(() => {
      document.getElementById(_($))?.scrollIntoView({ block: "nearest" });
    });
  }
  const F = s.trim().toLocaleLowerCase(), L = o.unreadable.filter((N) => !F || N.id.toLocaleLowerCase().includes(F)), V = o.projects.length === 0 && M.length === 0 && L.length === 0 ? o.query ? y("projects.noMatching") : y("projects.none") : "", A = d && f >= 0 && f < O ? _(f) : void 0;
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
        "aria-expanded": d,
        "aria-autocomplete": "list",
        "aria-activedescendant": A,
        role: "combobox",
        onChange: (N) => D(N.currentTarget.value),
        onFocus: () => E(!0),
        onKeyDown: (N) => {
          if (N.key === "ArrowDown" || N.key === "ArrowUp") {
            N.preventDefault(), B(N.key === "ArrowDown" ? 1 : -1);
            return;
          }
          if (N.key === "Escape") {
            E(!1);
            return;
          }
          if (N.key !== "Enter") return;
          const P = w.current?.value ?? i.current;
          P !== i.current && (i.current = P, a(P));
          const $ = f >= o.projects.length ? M[f - o.projects.length] : void 0;
          if ($) {
            N.preventDefault(), x($);
            return;
          }
          const I = o.projects[f], z = P.trim().toLocaleLowerCase(), q = o.projects.find(
            (G) => G.id.toLocaleLowerCase() === z || (G.name ?? G.id).toLocaleLowerCase() === z
          ) ?? I;
          q && (N.preventDefault(), T(q));
        }
      }
    ),
    /* @__PURE__ */ c.jsx(
      ie,
      {
        id: "project-picker-toggle",
        className: "project-picker-toggle",
        type: "button",
        variant: "subtle",
        "aria-label": y("projects.showButton"),
        "aria-controls": "project-options",
        "aria-expanded": d,
        onClick: () => {
          const N = !d;
          N && (C.current = !0), E(N);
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
        hidden: !d,
        children: [
          d && o.projects.map((N, P) => /* @__PURE__ */ c.jsxs(
            ie,
            {
              id: `project-option-${P}`,
              className: `project-option${P === f ? " active" : ""}`,
              styles: oc,
              type: "button",
              variant: "subtle",
              title: N.name ?? N.id,
              "data-project-id": N.id,
              role: "option",
              "aria-selected": N.id === o.currentProject,
              onClick: () => T(N),
              children: [
                /* @__PURE__ */ c.jsx("strong", { children: N.name ?? N.id }),
                /* @__PURE__ */ c.jsx(
                  "span",
                  {
                    className: "project-option-count",
                    "data-i18n-count": "projects.layerCount",
                    "data-count": String(N.layers),
                    children: St("projects.layerCount", N.layers)
                  }
                )
              ]
            },
            N.id
          )),
          d && L.map((N) => /* @__PURE__ */ c.jsxs(
            ie,
            {
              className: "project-option project-option-unreadable",
              styles: oc,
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
                /* @__PURE__ */ c.jsx("span", { className: "project-option-count", children: y("projects.unreadable") })
              ]
            },
            `unreadable:${N.id}`
          )),
          d && M.length > 0 ? /* @__PURE__ */ c.jsx("p", { className: "project-options-heading", role: "presentation", children: y("pageSets.heading") }) : null,
          d && M.map((N, P) => /* @__PURE__ */ c.jsxs(
            ie,
            {
              id: `page-set-option-${P}`,
              className: `project-option page-set-option${o.projects.length + P === f ? " active" : ""}`,
              styles: oc,
              type: "button",
              variant: "subtle",
              title: y("pageSets.openLabel", { set: N }),
              "data-page-set": N,
              role: "option",
              "aria-selected": !1,
              onClick: () => x(N),
              children: [
                /* @__PURE__ */ c.jsxs("strong", { children: [
                  /* @__PURE__ */ c.jsx("i", { className: "ph ph-files", "aria-hidden": "true" }),
                  " ",
                  N
                ] }),
                /* @__PURE__ */ c.jsx("span", { className: "project-option-count", children: y("pageSets.option") })
              ]
            },
            `set:${N}`
          )),
          d && V ? /* @__PURE__ */ c.jsx("p", { className: "project-options-empty", children: V }) : null
        ]
      }
    )
  ] });
}
function pk(e, t) {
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
  }, o = Ge(
    "project-picker",
    t,
    /* @__PURE__ */ c.jsx(
      fk,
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
function mk(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function pf(e) {
  return e.kind ?? "text";
}
const hk = 384;
function gk({ host: e, projectController: t }) {
  const [n, o] = p.useState([]), [r, s] = p.useState(() => /* @__PURE__ */ new Map()), [a, i] = p.useState([]), [l, u] = p.useState(""), [d, m] = p.useState([]), [f, h] = p.useState(!1), [g, v] = p.useState(!1);
  Ae();
  const [b, w] = p.useState(null), C = p.useRef([]), S = p.useRef(f);
  S.current = f;
  const k = p.useRef(null), E = p.useRef(null);
  function T() {
    for (const A of C.current) URL.revokeObjectURL(A);
    C.current = [];
  }
  function D() {
    const A = {};
    for (const N of n) {
      const P = r.get(N.name);
      P && (A[N.name] = P);
    }
    return A;
  }
  function x(A, N) {
    s((P) => new Map(P).set(A, N));
  }
  async function M(A, N) {
    T(), m([]);
    const P = N.previews;
    if (P && P.length === N.variants.length) {
      m(N.variants.map((I, z) => ({ variant: I, url: P[z] ?? "" })));
      return;
    }
    const $ = await Promise.all(N.variants.map(async (I) => {
      const z = await To(dc(A, I.name));
      return C.current.push(z), { variant: I, url: z };
    }));
    m($);
  }
  async function O(A) {
    await e.guard(y("templates.downloadButton"), async () => {
      const N = e.project();
      if (!N) return;
      const P = URL.createObjectURL(await ms(dc(N, A))), $ = document.createElement("a");
      $.href = P, $.download = `${A}.png`, $.click(), setTimeout(() => URL.revokeObjectURL(P), 1e3);
    });
  }
  async function _(A, N) {
    await e.guard(A, async () => {
      const P = e.project();
      if (!P) return;
      const $ = await Fv(P, N, 1, hk);
      await M(P, $), e.say(St("templates.renderedCount", $.variants.length, {
        what: A,
        version: Ce($.templateVersion)
      }));
    });
  }
  async function B(A = null) {
    const N = e.project();
    if (s(/* @__PURE__ */ new Map()), i([]), u(""), T(), m([]), !N) {
      o([]), S.current = !1, h(!1);
      return;
    }
    const P = await _v(N), $ = P.isTemplate ? P.slots : [];
    o($), S.current = $.length > 0, h($.length > 0);
    const I = /* @__PURE__ */ new Map();
    for (const z of $)
      pf(z) === "color" && I.set(z.name, "#000000");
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
      draft: () => ({ values: new Map(r), batch: [...a], variantName: l }),
      setOpen: v,
      isVisible: () => S.current
    };
  }), p.useEffect(() => () => {
    t.current = null, T();
  }, [t]);
  async function F(A) {
    const N = A.currentTarget.files?.[0];
    A.currentTarget.value = "", N && await e.guard(y("templates.loadValues"), async () => {
      if (N.name.toLowerCase().endsWith(".csv")) {
        const I = e.project();
        if (!I) return;
        const z = await zv(I, await N.text());
        i(z), e.say(St("templates.loadedVariants", z.length, { file: N.name }));
        return;
      }
      const P = JSON.parse(await N.text());
      if (!Array.isArray(P)) throw new Error(y("templates.expectedArray"));
      const $ = [];
      for (const I of P) {
        const z = I;
        if (typeof z.name != "string") throw new Error(y("templates.missingName"));
        const H = {};
        for (const [q, G] of Object.entries(z.values ?? {})) H[q] = String(G);
        $.push({ name: z.name, values: H });
      }
      i($), e.say(St("templates.loadedVariants", $.length, { file: N.name }));
    });
  }
  async function L(A) {
    const N = A.currentTarget.files?.[0];
    A.currentTarget.value = "";
    const P = b;
    w(null), !(!N || !P) && await e.guard(y("templates.importImage"), async () => {
      const $ = e.project();
      if (!$) return;
      const I = await rl($, N);
      x(P, I.asset.id), await e.refresh(), s((z) => new Map(z)), e.say(y("templates.importedImage", { file: N.name, slot: P }));
    });
  }
  const V = e.document()?.assets ?? [];
  return /* @__PURE__ */ c.jsxs(xe, { component: "section", id: "templates", className: g ? "templates open" : "templates", hidden: !f, gap: "md", "aria-label": y("templates.drawerLabel"), children: [
    /* @__PURE__ */ c.jsxs(Pe, { justify: "space-between", align: "flex-start", children: [
      /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsx(ce, { size: "xs", c: "dimmed", children: y("templates.workspace") }),
        /* @__PURE__ */ c.jsx(ce, { component: "h2", fw: 700, children: y("templates.buildVariants") })
      ] }),
      /* @__PURE__ */ c.jsx(ie, { id: "templates-close", type: "button", variant: "subtle", title: y("templates.close"), "aria-label": y("common.close"), children: "×" })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 18rem), 1fr))", gap: "var(--mantine-spacing-md)" }, children: [
      /* @__PURE__ */ c.jsxs(xe, { gap: "sm", children: [
        /* @__PURE__ */ c.jsx(ce, { component: "h3", fw: 600, children: y("templates.fillSlots") }),
        /* @__PURE__ */ c.jsx(xe, { id: "slot-form", gap: "sm", children: n.map((A) => {
          const N = pf(A), P = r.get(A.name) ?? (N === "color" ? "#000000" : "");
          return /* @__PURE__ */ c.jsxs(xe, { gap: 4, "data-slot": A.name, children: [
            N === "image" ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
              /* @__PURE__ */ c.jsx(sr, { label: `${A.name}${A.required ? " *" : ""}`, title: A.description ?? void 0, "data-slot": A.name, value: r.get(A.name) ?? "", onChange: ($) => x(A.name, $ ?? ""), data: [{ value: "", label: y(V.length ? "templates.leaveAsIs" : "templates.noImages") }, ...V.map(($) => ({ value: $.id, label: $.path }))] }),
              /* @__PURE__ */ c.jsx(ie, { type: "button", size: "xs", variant: "default", onClick: () => {
                w(A.name), k.current?.click();
              }, children: y("templates.importButton") })
            ] }) : N === "color" ? /* @__PURE__ */ c.jsx(tt, { type: "color", label: `${A.name}${A.required ? " *" : ""}`, title: A.description ?? void 0, "data-slot": A.name, value: P, onChange: ($) => x(A.name, $.currentTarget.value) }) : /* @__PURE__ */ c.jsx(tt, { label: `${A.name}${A.required ? " *" : ""}`, title: A.description ?? void 0, "data-slot": A.name, value: P, onChange: ($) => x(A.name, $.currentTarget.value) }),
            A.description && /* @__PURE__ */ c.jsx(ce, { size: "xs", c: "dimmed", children: A.description })
          ] }, A.name);
        }) }),
        /* @__PURE__ */ c.jsx("input", { ref: k, id: "slot-image-file", type: "file", accept: "image/*,.svg", hidden: !0, onChange: (A) => {
          L(A);
        } }),
        /* @__PURE__ */ c.jsxs(Pe, { align: "end", wrap: "wrap", children: [
          /* @__PURE__ */ c.jsx(ie, { id: "preview-variant", type: "button", onClick: () => {
            _(y("templates.preview"), [{ name: "preview", values: D() }]);
          }, children: y("templates.preview") }),
          /* @__PURE__ */ c.jsx(tt, { id: "variant-name", label: y("templates.variantName"), value: l, onChange: (A) => u(A.currentTarget.value) }),
          /* @__PURE__ */ c.jsx(ie, { id: "add-variant", type: "button", variant: "default", onClick: () => {
            const A = l.trim();
            if (!A) {
              e.say(y("templates.variantNameRequired"), "error");
              return;
            }
            i((N) => [...N, { name: A, values: D() }]), u(""), e.say(y("templates.addedToBatch", { name: A }));
          }, children: y("templates.addToBatch") })
        ] })
      ] }),
      /* @__PURE__ */ c.jsxs(xe, { gap: "sm", children: [
        /* @__PURE__ */ c.jsx(ce, { component: "h3", fw: 600, children: y("templates.batch") }),
        /* @__PURE__ */ c.jsx(xe, { component: "ol", id: "variant-rows", gap: "xs", m: 0, p: 0, children: a.map((A, N) => /* @__PURE__ */ c.jsx(Co, { component: "li", withBorder: !0, p: "xs", children: /* @__PURE__ */ c.jsxs(Pe, { justify: "space-between", align: "flex-start", wrap: "nowrap", children: [
          /* @__PURE__ */ c.jsxs(xe, { gap: 2, style: { minWidth: 0 }, children: [
            /* @__PURE__ */ c.jsx(ce, { fw: 600, children: A.name }),
            /* @__PURE__ */ c.jsx(ce, { size: "xs", c: "dimmed", children: Object.entries(A.values).map(([P, $]) => `${P}=${$}`).join("  ") })
          ] }),
          /* @__PURE__ */ c.jsx(ie, { type: "button", size: "xs", variant: "subtle", onClick: () => i((P) => P.filter(($, I) => I !== N)), children: y("templates.removeButton") })
        ] }) }, `${N}-${A.name}`)) }),
        /* @__PURE__ */ c.jsx("input", { ref: E, id: "values-file", type: "file", accept: "application/json,.json,text/csv,.csv", hidden: !0, onChange: (A) => {
          F(A);
        } }),
        /* @__PURE__ */ c.jsxs(Pe, { wrap: "wrap", children: [
          /* @__PURE__ */ c.jsx(ie, { id: "load-values", type: "button", variant: "default", onClick: () => E.current?.click(), children: y("templates.loadJson") }),
          /* @__PURE__ */ c.jsx(ie, { id: "render-batch", type: "button", disabled: !a.length, onClick: () => {
            _(y("templates.renderBatch"), a);
          }, children: a.length ? St("templates.renderVariants", a.length) : y("templates.renderBatch") }),
          /* @__PURE__ */ c.jsx(ie, { id: "clear-batch", type: "button", variant: "default", disabled: !a.length, onClick: () => i([]), children: y("templates.clear") })
        ] })
      ] }),
      /* @__PURE__ */ c.jsxs(xe, { gap: "sm", children: [
        /* @__PURE__ */ c.jsx(ce, { component: "h3", fw: 600, children: y("templates.renderedVariants") }),
        /* @__PURE__ */ c.jsx("div", { id: "gallery", style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(12rem, 1fr))", gap: "var(--mantine-spacing-sm)" }, children: d.map(({ variant: A, url: N }) => /* @__PURE__ */ c.jsxs(Co, { component: "figure", withBorder: !0, p: "sm", m: 0, children: [
          /* @__PURE__ */ c.jsx("img", { src: N, alt: y("templates.variantAlt", { name: A.name }), decoding: "async", style: { display: "block", width: "100%", height: "auto" } }),
          /* @__PURE__ */ c.jsxs(xe, { component: "figcaption", gap: 4, mt: "sm", children: [
            /* @__PURE__ */ c.jsx(ce, { component: "strong", children: A.name }),
            /* @__PURE__ */ c.jsx(ce, { size: "xs", children: y("templates.bytesSize", { width: Ce(A.width), height: Ce(A.height), bytes: Ce(A.bytes) }) }),
            /* @__PURE__ */ c.jsx(ce, { component: "code", size: "xs", title: A.hash, children: A.hash.replace(/^sha256:/, "").slice(0, 12) }),
            /* @__PURE__ */ c.jsx(ie, { type: "button", variant: "default", size: "xs", onClick: () => {
              O(A.name);
            }, children: y("templates.downloadButton") })
          ] })
        ] }, `${A.name}-${A.hash}`)) })
      ] })
    ] })
  ] });
}
function vk(e) {
  const t = mk("templates-mantine-mount"), n = { current: null };
  return Ge("templates", t, /* @__PURE__ */ c.jsx(gk, { host: e, projectController: n })), {
    projectChanged: async (o) => {
      await n.current?.projectChanged(o);
    },
    draft: () => n.current?.draft() ?? { values: /* @__PURE__ */ new Map(), batch: [], variantName: "" },
    setOpen: (o) => n.current?.setOpen(o),
    isVisible: () => n.current?.isVisible() ?? !1
  };
}
function mf(e, t) {
  return !!(e?.group && t?.group && e.group.set === t.group.set);
}
const rc = "application/x-assemblash-tab";
function yk({ host: e, bind: t }) {
  Ae();
  const [n, o] = p.useState([]), [r, s] = p.useState(null), a = p.useRef(null), i = p.useRef(null);
  p.useEffect(() => {
    t(o);
  }, [t]), p.useEffect(() => {
    const g = a.current;
    g && (a.current = null, i.current?.querySelector(`[data-tab-id="${CSS.escape(g)}"]`)?.focus());
  }, [n]);
  const l = n.find((g) => g.active)?.id ?? null;
  if (p.useEffect(() => {
    l !== null && i.current?.querySelector(`[data-tab-id="${CSS.escape(l)}"]`)?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [l, n.length]), n.length === 0) return null;
  const u = n.some((g) => g.active), d = (g) => {
    const v = n[(g + n.length) % n.length];
    v && i.current?.querySelector(`[data-tab-id="${CSS.escape(v.id)}"]`)?.focus();
  }, m = (g, v, b) => {
    const w = g.key === "ArrowLeft" ? -1 : g.key === "ArrowRight" ? 1 : 0;
    if ((w !== 0 || ["Home", "End", "Delete"].includes(g.key)) && g.stopPropagation(), w !== 0 && g.altKey && g.shiftKey) {
      g.preventDefault(), a.current = b.id, e.move(b.id, v + w);
      return;
    }
    w !== 0 ? (g.preventDefault(), d(v + w)) : g.key === "Home" || g.key === "End" ? (g.preventDefault(), d(g.key === "Home" ? 0 : n.length - 1)) : g.key === "Delete" && (g.preventDefault(), e.close(b.id));
  }, f = (g, v) => {
    g.button === 1 && (g.preventDefault(), e.close(v));
  }, h = (g, v) => {
    const b = g.currentTarget.getBoundingClientRect();
    return g.clientX > b.left + b.width / 2 ? v + 1 : v;
  };
  return /* @__PURE__ */ c.jsx(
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
        const b = g.group, w = !!b && !mf(n[v - 1], g), C = !!b && !mf(g, n[v + 1]), S = b ? y("tabs.page", { page: b.page, count: b.count, set: b.set }) : "", k = [g.name, S, g.changed ? y("tabs.changed") : ""].filter(Boolean).join(" — ");
        return /* @__PURE__ */ c.jsxs(
          "div",
          {
            className: "project-tab",
            "data-active": g.active || void 0,
            "data-changed": g.changed || void 0,
            "data-page-set": b?.set,
            "data-page-number": b?.page,
            "data-group-start": w || void 0,
            "data-group-end": C || void 0,
            "data-drop": r === v ? "before" : r === v + 1 && v === n.length - 1 ? "after" : void 0,
            draggable: !0,
            onDragStart: (E) => {
              E.dataTransfer.setData(rc, g.id), E.dataTransfer.effectAllowed = "move";
            },
            onDragOver: (E) => {
              E.dataTransfer.types.includes(rc) && (E.preventDefault(), E.dataTransfer.dropEffect = "move", s(h(E, v)));
            },
            onDrop: (E) => {
              const T = E.dataTransfer.getData(rc);
              if (s(null), !T) return;
              E.preventDefault();
              const D = n.findIndex((M) => M.id === T);
              let x = h(E, v);
              D >= 0 && D < x && (x -= 1), e.move(T, x);
            },
            onDragEnd: () => s(null),
            children: [
              w && b ? /* @__PURE__ */ c.jsxs("span", { className: "project-tab-group-label", "data-group-label": b.set, title: y("tabs.groupLabel", { set: b.set }), children: [
                /* @__PURE__ */ c.jsx("i", { className: "ph ph-files", "aria-hidden": "true" }),
                b.set
              ] }) : null,
              /* @__PURE__ */ c.jsxs(
                Vt,
                {
                  className: "project-tab-button",
                  role: "tab",
                  id: `project-tab-${g.id}`,
                  "data-tab-id": g.id,
                  "aria-selected": g.active,
                  tabIndex: g.active || !u && v === 0 ? 0 : -1,
                  title: k,
                  onClick: () => e.activate(g.id),
                  onAuxClick: (E) => f(E, g.id),
                  onMouseDown: (E) => {
                    E.button === 1 && E.preventDefault();
                  },
                  onKeyDown: (E) => m(E, v, g),
                  children: [
                    b ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
                      /* @__PURE__ */ c.jsx("span", { className: "project-tab-page", "data-tab-page": b.page, "aria-hidden": "true", children: b.page }),
                      /* @__PURE__ */ c.jsx("span", { className: "project-tab-thumb", "aria-hidden": "true", children: g.thumbnail ? /* @__PURE__ */ c.jsx("img", { src: g.thumbnail, alt: "", "data-tab-thumbnail": g.id, draggable: !1 }) : null })
                    ] }) : null,
                    /* @__PURE__ */ c.jsx("span", { className: "project-tab-name", children: g.name }),
                    S ? /* @__PURE__ */ c.jsx("span", { className: "sr-only", children: `, ${S}` }) : null,
                    g.changed ? /* @__PURE__ */ c.jsx("span", { className: "project-tab-marker", "data-tab-marker": g.id, role: "img", "aria-label": y("tabs.changed") }) : null
                  ]
                }
              ),
              /* @__PURE__ */ c.jsx(
                Ma,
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
function bk(e, t) {
  let n = [], o = null;
  const r = (s) => {
    o = s, s(n);
  };
  return Ge("project-tabs", t, /* @__PURE__ */ c.jsx(yk, { host: e, bind: r })), {
    setTabs(s) {
      n = s, o?.(s);
    }
  };
}
const ts = (e) => /* @__PURE__ */ c.jsx("i", { className: `ph ph-${e}`, "aria-hidden": "true" }), hf = {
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
function wk({ kind: e, operation: t }) {
  return e === "undone" ? y("activity.undone") : e === "redone" ? y("activity.redone") : e === "batchApplied" ? y("activity.batch") : t && Object.hasOwn(hf, t) ? y(hf[t]) : y("activity.changed");
}
function xk(e) {
  switch (e) {
    case "agent":
      return y("activity.agent");
    case "human":
      return y("activity.you");
    case "cli":
      return y("activity.cli");
    case "script":
      return y("activity.script");
    case "adapter":
      return y("activity.adapter");
    default:
      return y("activity.otherClient");
  }
}
function Sk() {
  Ae();
  const e = Wf("agents");
  return e.length === 0 ? null : /* @__PURE__ */ c.jsxs("section", { className: "activity-presence", children: [
    /* @__PURE__ */ c.jsx("strong", { children: St("agents.connected", e.length) }),
    /* @__PURE__ */ c.jsx("ul", { children: e.map(({ name: t, tool: n }, o) => /* @__PURE__ */ c.jsxs("li", { children: [
      ts(n ? "pulse" : "robot"),
      /* @__PURE__ */ c.jsx("bdi", { title: t, children: t || y("activity.agent") }),
      n && /* @__PURE__ */ c.jsx("bdi", { className: "activity-tool", title: n, children: n })
    ] }, o)) })
  ] });
}
function Ck(e) {
  const t = e === "pseudo" ? "en" : e;
  return {
    short: new Intl.DateTimeFormat(t, { timeStyle: "medium" }),
    full: new Intl.DateTimeFormat(t, { dateStyle: "medium", timeStyle: "medium" })
  };
}
const jk = p.memo(function({ entry: t, workspace: n, dates: o, onAction: r }) {
  Ae();
  const s = p.useId(), a = t.source === "cli" ? "cli" : t.actor.kind, i = xk(a), l = a === "human" && t.actor.detail === "reference UI" ? null : t.actor.detail, u = t.recordedAt ? new Date(t.recordedAt) : null, d = t.layerName || t.layerId, m = t.actor.kind === "agent" && (t.kind === "applied" || t.kind === "batchApplied"), f = d && y("activity.focus", { layer: d });
  return /* @__PURE__ */ c.jsxs(
    "li",
    {
      className: "activity-row",
      "data-actor": a,
      "data-project": t.project,
      "data-transaction": t.transaction,
      children: [
        /* @__PURE__ */ c.jsxs("div", { className: "activity-byline", children: [
          /* @__PURE__ */ c.jsx("span", { className: "activity-badge", children: i }),
          a === "cli" && t.actor.kind === "agent" && /* @__PURE__ */ c.jsx("span", { className: "activity-badge", children: y("activity.agent") }),
          l && l !== i && /* @__PURE__ */ c.jsx("bdi", { className: "activity-name", title: l, children: l }),
          u && Number.isFinite(u.valueOf()) && /* @__PURE__ */ c.jsx("time", { dateTime: u.toISOString(), title: o.full.format(u), children: o.short.format(u) })
        ] }),
        n && /* @__PURE__ */ c.jsx("bdi", { className: "activity-project", title: t.project, children: t.projectName || t.project }),
        /* @__PURE__ */ c.jsx("strong", { className: "activity-operation", children: wk(t) }),
        t.layerId && f && /* @__PURE__ */ c.jsx(
          ie,
          {
            className: "activity-focus",
            type: "button",
            size: "compact-xs",
            color: "gray",
            variant: "subtle",
            title: t.canFocus ? f : y("activity.layerMissing"),
            "aria-label": f,
            disabled: !t.canFocus,
            leftSection: ts("crosshair"),
            onClick: () => {
              r?.(), Gu().focus(t);
            },
            children: /* @__PURE__ */ c.jsx("bdi", { children: d })
          }
        ),
        m && /* @__PURE__ */ c.jsxs("div", { className: "activity-revert", children: [
          /* @__PURE__ */ c.jsx(
            ie,
            {
              className: "activity-undo",
              type: "button",
              size: "compact-xs",
              variant: "default",
              disabled: !t.canUndo,
              "aria-describedby": t.canUndo ? void 0 : s,
              leftSection: ts("arrow-counter-clockwise"),
              onClick: () => {
                r?.(), Gu().undo(t);
              },
              children: y("activity.undo")
            }
          ),
          !t.canUndo && /* @__PURE__ */ c.jsx("small", { id: s, children: y(t.canUndo === void 0 ? "activity.unsupported" : "activity.laterChanges") })
        ] })
      ]
    }
  );
});
function wg({ scope: e, onAction: t }) {
  Ae();
  const n = Wf(e), o = hs(), r = p.useMemo(() => Ck(o), [o]);
  return /* @__PURE__ */ c.jsxs("div", { className: "activity-view", children: [
    /* @__PURE__ */ c.jsx(Sk, {}),
    n.length === 0 ? /* @__PURE__ */ c.jsxs("p", { className: "activity-empty", children: [
      ts("pulse"),
      y(e === "workspace" ? "activity.emptyWorkspace" : "activity.emptyProject")
    ] }) : /* @__PURE__ */ c.jsx("ol", { className: "activity-feed", "aria-label": y(e === "workspace" ? "activity.workspace" : "activity.tab"), children: n.map((s) => /* @__PURE__ */ c.jsx(
      jk,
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
function kk() {
  Ae();
  const [e, t] = p.useState(!1), n = p.useCallback(() => t(!1), []);
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx(
      ie,
      {
        id: "home-activity-toggle",
        type: "button",
        variant: "default",
        leftSection: ts("pulse"),
        "aria-haspopup": "dialog",
        "aria-expanded": e,
        onClick: () => t(!0),
        children: y("activity.tab")
      }
    ),
    /* @__PURE__ */ c.jsx(
      st,
      {
        opened: e,
        onClose: n,
        title: y("activity.workspace"),
        closeButtonProps: { "aria-label": y("common.close") },
        size: "sm",
        centered: !0,
        children: e && /* @__PURE__ */ c.jsx("div", { id: "home-activity", children: /* @__PURE__ */ c.jsx(wg, { scope: "workspace", onAction: n }) })
      }
    )
  ] });
}
const Qn = (e) => /* @__PURE__ */ c.jsx("i", { className: `ph ${e}`, "aria-hidden": "true" });
function Sa(e) {
  return e.name ?? (e.type === "text" ? e.text : e.type) ?? e.type;
}
function Ek(e) {
  return e.type === "shape" ? { rect: "ph-square", ellipse: "ph-circle", line: "ph-line-segment", path: "ph-bezier-curve" }[sl(e) ?? ""] ?? "ph-shapes" : { text: "ph-text-t", image: "ph-image", svg: "ph-pen-nib", group: "ph-stack" }[e.type] ?? "ph-square";
}
function Rk({ layer: e, offset: t, source: n }) {
  const o = p.useRef(null), r = p.useRef(n);
  r.current = n;
  const s = n && Bv(e) ? Vv(e, n, t) : null, [a, i] = p.useState(!1), [l, u] = p.useState(() => s ? Yu(s) : null);
  return p.useEffect(() => {
    if (!o.current || typeof IntersectionObserver > "u") return;
    const d = new IntersectionObserver((m) => i(m.some((f) => f.isIntersecting)));
    return d.observe(o.current), () => d.disconnect();
  }, []), p.useEffect(() => {
    if (!s) {
      u(null);
      return;
    }
    const d = Yu(s);
    if (d) {
      u(d);
      return;
    }
    if (!a) return;
    const m = n.project;
    return Hv(m, s, () => {
      const f = r.current;
      return f && f.project === m ? qv(e, f, t) : null;
    }, u);
  }, [s, a]), /* @__PURE__ */ c.jsxs(oe, { ref: o, className: "layer-icon", "data-thumbnail": l ? "" : void 0, children: [
    Qn(Ek(e)),
    l ? /* @__PURE__ */ c.jsx("img", { className: "layer-thumb", src: l, alt: "", draggable: !1 }) : null
  ] });
}
function Us({ name: e, label: t }) {
  return /* @__PURE__ */ c.jsx("span", { className: "layer-mark", role: "img", title: y(t), "aria-label": y(t), children: Qn(e) });
}
function Nk({ layer: e, finish: t }) {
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
      defaultValue: Sa(e),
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
function Pk({ layer: e, depth: t, parent: n, offset: o, inheritedGuard: r, snapshot: s, commands: a, elementProps: i, renaming: l, startRename: u, finishRename: d, expanded: m, hasChildren: f, toggleExpanded: h }) {
  const [g, v] = p.useState(!1), [b, w] = p.useState(!1), C = p.useRef(null);
  p.useEffect(() => () => {
    C.current && clearTimeout(C.current.timer);
  }, []);
  const S = s.selectedIds.includes(e.id), k = !r && Yr(e), E = r || !!ca(e), T = !r && !e.protected && !e.readOnly, D = (M, O) => {
    S || a.select(e.id, !1), a.contextMenu?.(e.id, M, O);
  }, x = () => {
    C.current && clearTimeout(C.current.timer);
  };
  return /* @__PURE__ */ c.jsx(
    oe,
    {
      ...i,
      className: `${i.className} layer${S ? " selected" : ""}${E ? " guarded" : ""}${e.visible === !1 ? " hidden-layer" : ""}${g ? " dragging" : ""}${b ? " drop-target" : ""}`,
      "data-id": e.id,
      "data-type": e.type,
      "data-parent": n ?? "",
      style: { ...i.style, "--layer-depth": t },
      draggable: k,
      onClick: (M) => {
        if (C.current?.fired) {
          C.current = null;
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
        C.current = { x: O, y: _, fired: !1, timer: setTimeout(() => {
          C.current && (C.current.fired = !0), D(O, _);
        }, 450) };
      },
      onPointerMove: (M) => {
        C.current && Math.hypot(M.clientX - C.current.x, M.clientY - C.current.y) > 8 && x();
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
        const _ = Ke($e(s.document)), B = n ? _.find((V) => V.layer.id === n)?.layer : null, F = B?.type === "group" ? B.children ?? [] : $e(s.document), L = Math.max(0, F.findIndex((V) => V.id === e.id) + 1);
        a.reorder(O, e.id, e.type === "group" ? { at: "in", parent: e.id } : n ? { at: "in", parent: n, index: L } : { at: "root", index: L });
      },
      children: /* @__PURE__ */ c.jsxs(Pe, { gap: 6, wrap: "nowrap", children: [
        f ? /* @__PURE__ */ c.jsx(
          Yn,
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
            children: Qn(m ? "ph-caret-down" : "ph-caret-right")
          }
        ) : /* @__PURE__ */ c.jsx("span", { className: "layer-caret", "aria-hidden": "true" }),
        /* @__PURE__ */ c.jsx(Rk, { layer: e, offset: o, source: s.thumbnails ?? null }),
        /* @__PURE__ */ c.jsx(oe, { style: { flex: 1, minWidth: 0 }, children: l ? /* @__PURE__ */ c.jsx(Nk, { layer: e, finish: (M) => {
          d(), M !== null && M !== (e.name ?? "") && a.rename(e.id, M);
        } }) : /* @__PURE__ */ c.jsx(
          ce,
          {
            component: "span",
            className: "name",
            size: "sm",
            truncate: !0,
            title: ca(e) ?? y("layers.renameHint"),
            onDoubleClick: (M) => {
              M.stopPropagation(), k && u();
            },
            children: Sa(e)
          }
        ) }),
        /* @__PURE__ */ c.jsx("span", { className: "layer-slot", children: T ? /* @__PURE__ */ c.jsx(
          Yn,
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
            children: Qn(e.locked ? "ph-lock" : "ph-lock-open")
          }
        ) : e.protected ? /* @__PURE__ */ c.jsx(Us, { name: "ph-shield-check", label: "layers.protectedMark" }) : e.readOnly ? /* @__PURE__ */ c.jsx(Us, { name: "ph-shield", label: "layers.readOnlyMark" }) : e.locked ? /* @__PURE__ */ c.jsx(Us, { name: "ph-lock", label: "layers.lockedMark" }) : null }),
        /* @__PURE__ */ c.jsx("span", { className: "layer-slot", children: k ? /* @__PURE__ */ c.jsx(
          Yn,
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
            children: Qn(e.visible === !1 ? "ph-eye-slash" : "ph-eye")
          }
        ) : e.visible === !1 ? /* @__PURE__ */ c.jsx(Us, { name: "ph-eye-slash", label: "layers.hiddenMark" }) : null })
      ] })
    }
  );
}
function Tk({ snapshot: e, commands: t }) {
  Ae();
  const [n, o] = p.useState(null), [r, s] = p.useState({}), a = e.document ? $e(e.document) : [], i = p.useMemo(() => {
    const m = e.query.trim().toLowerCase(), f = (v) => Sa(v).toLowerCase().includes(m) || v.type === "group" && (v.children ?? []).some(f), h = (v, b) => {
      const w = v.transform;
      return b && !w.rotation && !w.flipHorizontal && !w.flipVertical ? { x: b.x + w.x, y: b.y + w.y } : null;
    }, g = (v, b, w, C) => [...v].reverse().filter((S) => !m || f(S)).map((S) => ({
      value: S.id,
      label: Sa(S),
      layer: S,
      parent: b,
      guarded: w,
      offset: C,
      ...S.type === "group" ? { children: g(S.children ?? [], S.id, w || !Yr(S), h(S, C)) } : {}
    }));
    return g(e.document ? $e(e.document) : [], null, !1, { x: 0, y: 0 });
  }, [e.document, e.query]), l = p.useMemo(() => {
    const m = /* @__PURE__ */ new Map(), f = (h) => {
      for (const g of h)
        m.set(g.value, g), g.children && f(g.children);
    };
    return f(i), m;
  }, [i]), u = p.useMemo(() => Object.fromEntries([...l.keys()].map((m) => [m, r[m] ?? !0])), [l, r]), d = Xh({
    multiple: !0,
    selectedState: [...e.selectedIds],
    expandedState: u,
    onExpandedStateChange: s,
    onSelectedStateChange(m) {
      if (m.length) {
        t.select(m[0], !1);
        for (const f of m.slice(1)) t.select(f, !0);
      }
    }
  });
  return i.length ? /* @__PURE__ */ c.jsx(
    gi,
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
        const f = m.target;
        if (f.getAttribute("role") !== "treeitem" && !f.classList.contains("layer")) return;
        const h = l.get(f.dataset.value ?? "");
        if (h && (m.key === "F2" && (m.preventDefault(), m.stopPropagation(), !h.guarded && Yr(h.layer) && o(h.value)), (m.key === "Enter" || m.key === " ") && (m.preventDefault(), m.stopPropagation(), t.select(h.value, m.shiftKey || m.ctrlKey || m.metaKey)), m.key === "F10" && m.shiftKey)) {
          m.preventDefault(), m.stopPropagation(), e.selectedIds.includes(h.value) || t.select(h.value, !1);
          const g = (f.classList.contains("layer") ? f : f.querySelector(".layer")).getBoundingClientRect();
          t.contextMenu?.(h.value, g.left + 24, g.top + 24);
        }
      },
      renderNode: ({ node: m, level: f, elementProps: h, expanded: g, hasChildren: v }) => {
        const { layer: b, parent: w, guarded: C, offset: S } = m;
        return /* @__PURE__ */ c.jsx(
          Pk,
          {
            layer: b,
            depth: f - 1,
            parent: w,
            offset: S,
            inheritedGuard: C,
            snapshot: e,
            commands: t,
            elementProps: h,
            renaming: n === b.id,
            startRename: () => o(b.id),
            finishRename: () => o(null),
            expanded: g,
            hasChildren: v,
            toggleExpanded: () => d.toggleExpanded(b.id)
          }
        );
      }
    }
  ) : /* @__PURE__ */ c.jsx(oe, { component: "ul", id: "layers", role: "tree", "aria-label": y("layers.tab"), m: 0, p: 0, style: { listStyle: "none" }, children: /* @__PURE__ */ c.jsx(oe, { component: "li", className: `layers-empty${a.length ? " compact" : ""}`, p: "md", children: /* @__PURE__ */ c.jsxs(xe, { gap: "xs", align: "center", children: [
    /* @__PURE__ */ c.jsx(oe, { children: Qn(a.length ? "ph-magnifying-glass" : "ph-stack-simple") }),
    /* @__PURE__ */ c.jsx(ce, { fw: 600, children: y(a.length ? "layers.noMatching" : "layers.none") }),
    /* @__PURE__ */ c.jsx(ce, { size: "sm", c: "dimmed", children: y(a.length ? "layers.trySearch" : "layers.emptyHint") })
  ] }) }) });
}
function Mk({ snapshot: e }) {
  Ae();
  const t = [...e.history?.entries ?? []].reverse(), n = e.history?.position ?? 0;
  return /* @__PURE__ */ c.jsxs(oe, { component: "ol", id: "history", m: 0, children: [
    t.length === 0 ? /* @__PURE__ */ c.jsx(oe, { component: "li", className: "history-empty", children: /* @__PURE__ */ c.jsx(ce, { size: "sm", c: "dimmed", children: y("history.empty") }) }) : null,
    t.map((o) => {
      const r = o.position > n, s = o === t.find((a) => a.position === n);
      return /* @__PURE__ */ c.jsxs(
        oe,
        {
          component: "li",
          "aria-current": s ? "step" : void 0,
          className: `history-entry${r ? " undone" : ""}${s ? " current" : ""}`,
          children: [
            /* @__PURE__ */ c.jsx("span", { className: "history-position", children: o.position }),
            /* @__PURE__ */ c.jsxs("span", { className: "history-text", children: [
              /* @__PURE__ */ c.jsx(ce, { component: "span", className: "history-kind", size: "sm", truncate: !0, children: o.kind }),
              /* @__PURE__ */ c.jsx(ce, { component: "span", className: "history-actor", size: "xs", truncate: !0, children: `${o.actor.kind}${o.actor.detail ? ` (${o.actor.detail})` : ""}` })
            ] }),
            s ? /* @__PURE__ */ c.jsx("span", { className: "history-now", children: y("history.current") }) : null
          ]
        },
        o.transaction
      );
    })
  ] });
}
function Ak({ snapshot: e, commands: t }) {
  Ae();
  const [n, o] = p.useState(e.dock ?? "properties");
  p.useEffect(() => {
    e.dock && o(e.dock);
  }, [e.dock]);
  const r = e.document ? Ke($e(e.document)) : [], s = r.filter((u) => e.selectedIds.includes(u.layer.id)), a = s.length > 0 && s.every((u) => {
    if (!Yr(u.layer)) return !1;
    let d = u.parent;
    for (; d; ) {
      const m = r.find((f) => f.layer.id === d);
      if (!m || !Yr(m.layer)) return !1;
      d = m.parent;
    }
    return !0;
  }), i = a && s.length > 1, l = (u) => {
    (u === "properties" || u === "layers" || u === "history" || u === "activity") && (o(u), t.showDock(u));
  };
  return /* @__PURE__ */ c.jsxs(
    lt,
    {
      value: n,
      onChange: l,
      keepMounted: !0,
      keepMountedMode: "display-none",
      className: "structure-tabs",
      classNames: { root: "structure-tabs-root", list: "structure-tab-list", tab: "structure-tab", panel: "structure-tab-panel" },
      children: [
        /* @__PURE__ */ c.jsxs(lt.List, { "aria-label": y("structure.tabsLabel"), children: [
          /* @__PURE__ */ c.jsx(lt.Tab, { id: "properties-tab", value: "properties", children: y("properties.tab") }),
          /* @__PURE__ */ c.jsx(lt.Tab, { id: "layers-tab", value: "layers", children: y("layers.tab") }),
          /* @__PURE__ */ c.jsx(lt.Tab, { id: "history-tab", value: "history", children: y("history.tab") }),
          /* @__PURE__ */ c.jsx(lt.Tab, { id: "activity-tab", value: "activity", "aria-controls": "activity-view", children: y("activity.tab") })
        ] }),
        /* @__PURE__ */ c.jsx(lt.Panel, { value: "properties", id: "properties-panel", className: "dock-view", children: /* @__PURE__ */ c.jsx("div", { id: "advanced-inspector" }) }),
        /* @__PURE__ */ c.jsx(lt.Panel, { value: "layers", id: "layers-view", className: "dock-view", children: /* @__PURE__ */ c.jsxs(xe, { className: "layers-content", gap: "xs", children: [
          /* @__PURE__ */ c.jsx(
            tt,
            {
              id: "layer-search",
              value: e.query,
              disabled: gf(e.document),
              placeholder: y(gf(e.document) ? "layers.noSearch" : "layers.searchPlaceholder"),
              "aria-label": y("layers.searchPlaceholder"),
              onChange: (u) => t.setQuery(u.currentTarget.value)
            }
          ),
          /* @__PURE__ */ c.jsx(Tk, { snapshot: e, commands: t }),
          /* @__PURE__ */ c.jsxs(Pe, { className: "structure-actions", gap: "xs", wrap: "nowrap", hidden: !a, children: [
            /* @__PURE__ */ c.jsx(
              ie,
              {
                id: "group-layers",
                variant: "default",
                size: "xs",
                hidden: !i,
                disabled: !i,
                leftSection: Qn("ph-stack"),
                onClick: t.groupSelection,
                children: y("layers.groupButton")
              }
            ),
            /* @__PURE__ */ c.jsx(
              ie,
              {
                id: "delete-layer",
                variant: "subtle",
                color: "red",
                size: "xs",
                hidden: !a,
                disabled: !a,
                leftSection: Qn("ph-trash"),
                onClick: t.deleteSelection,
                children: y("layers.deleteButton")
              }
            )
          ] })
        ] }) }),
        /* @__PURE__ */ c.jsx(lt.Panel, { value: "history", id: "history-view", className: "dock-view", children: /* @__PURE__ */ c.jsx(Mk, { snapshot: e }) }),
        /* @__PURE__ */ c.jsx(lt.Panel, { value: "activity", id: "activity-view", "aria-labelledby": "activity-tab", className: "dock-view", children: n === "activity" && /* @__PURE__ */ c.jsx(wg, { scope: "project" }) })
      ]
    }
  );
}
function gf(e) {
  return !e || $e(e).length === 0;
}
function Ik(e, t, n) {
  let o = (a) => {
  };
  function r() {
    const [a, i] = p.useState(t);
    return p.useEffect(() => (o = (l) => i({ ...l }), () => {
      o = () => {
      };
    }), []), /* @__PURE__ */ c.jsx(Ak, { snapshot: a, commands: n });
  }
  const s = Ge("structure", e, /* @__PURE__ */ c.jsx(r, {}));
  return { setSnapshot: (a) => o(a), destroy: s };
}
function Dk(e) {
  return typeof e == "string" ? e : JSON.stringify(e, null, 2);
}
function Ca(e) {
  return Array.isArray(e) ? `[${e.map(Ca).join(",")}]` : e && typeof e == "object" ? `{${Object.keys(e).sort().map(
    (t) => `${JSON.stringify(t)}:${Ca(e[t])}`
  ).join(",")}}` : JSON.stringify(e);
}
function vf(e, t) {
  if (typeof e == "string" && typeof t == "string") {
    const n = (o) => {
      const r = /^#([\da-f]{6})([\da-f]{2})?$/i.exec(o);
      return r ? `${r[1].toLowerCase()}${(r[2] ?? "ff").toLowerCase()}` : o;
    };
    return n(e) === n(t);
  }
  return Ca(e) === Ca(t);
}
function xg({ id: e, label: t, value: n, className: o, compact: r = !1, disabled: s = !1, onCommit: a, clear: i }) {
  Ae();
  const l = typeof n == "string" ? n : "#000000", [u, d] = p.useState(typeof n == "string" ? "solid" : "json"), [m, f] = p.useState(l), [h, g] = p.useState(Dk(n)), [v, b] = p.useState(""), [w, C] = p.useState(!1), S = p.useRef(n);
  function k(x) {
    let M = x.trim();
    /^#[\da-f]{6}(?:[\da-f]{2})?$/i.test(M) && (typeof S.current == "string" && /^#[\da-f]{6}$/i.test(S.current) && /^#([\da-f]{6})ff$/i.test(M) && (M = M.slice(0, 7)), b(""), !vf(S.current, M) && (S.current = M, a(M)));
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
    vf(S.current, M) || (S.current = M, a(M));
  }
  const T = /* @__PURE__ */ c.jsxs(xe, { gap: "xs", className: "paint-input", "data-paint-editor": e, children: [
    /* @__PURE__ */ c.jsx(
      Io,
      {
        "aria-label": t,
        value: u,
        onChange: (x) => d(x),
        data: [
          { value: "solid", label: y("paint.solid") },
          { value: "json", label: y("paint.json") }
        ],
        disabled: s,
        size: "xs"
      }
    ),
    u === "solid" ? /* @__PURE__ */ c.jsxs(Pe, { align: "end", wrap: "nowrap", gap: "xs", children: [
      /* @__PURE__ */ c.jsx(
        ws,
        {
          id: `${e}-solid`,
          classNames: o ? { input: o } : void 0,
          label: t,
          value: m,
          format: "hexa",
          fixOnBlur: !1,
          disabled: s,
          onChange: (x) => f(x),
          onChangeEnd: k,
          onBlur: (x) => k(x.currentTarget.value),
          "aria-label": t,
          "data-paint-solid": e,
          style: { flex: 1 }
        }
      ),
      i ? /* @__PURE__ */ c.jsx(
        ie,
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
        Ao,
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
      /* @__PURE__ */ c.jsxs(Pe, { justify: "space-between", align: "center", children: [
        /* @__PURE__ */ c.jsx(ce, { size: "xs", c: "dimmed", children: y("paint.jsonHint") }),
        /* @__PURE__ */ c.jsxs(Pe, { gap: "xs", children: [
          /* @__PURE__ */ c.jsx(ie, { id: `${e}-apply-json`, type: "button", size: "xs", variant: "light", disabled: s, onClick: E, children: y("paint.applyJson") }),
          i ? /* @__PURE__ */ c.jsx(
            ie,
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
    v ? /* @__PURE__ */ c.jsx(ce, { size: "xs", c: "red", role: "alert", children: v }) : null
  ] });
  if (!r) return T;
  const D = typeof n == "string" ? { backgroundColor: n } : { background: "linear-gradient(135deg, var(--color-accent) 0 50%, var(--color-surface-subtle) 50% 100%)" };
  return /* @__PURE__ */ c.jsxs(
    _e,
    {
      id: e,
      opened: w,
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
        /* @__PURE__ */ c.jsx(_e.Target, { children: /* @__PURE__ */ c.jsx(
          Yn,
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
            onClick: () => C((x) => !x),
            children: /* @__PURE__ */ c.jsx("span", { className: "paint-swatch", "aria-hidden": "true", style: D })
          }
        ) }),
        /* @__PURE__ */ c.jsx(_e.Dropdown, { className: "paint-popover", "data-paint-popover": e, children: T })
      ]
    }
  );
}
let Lk = 0;
function Ok(e, t) {
  return Ge(`paint-${++Lk}`, e, /* @__PURE__ */ c.jsx(xg, { ...t }));
}
let Sg = 0;
function wu(e) {
  return JSON.stringify([e.project, e.document, e.layer]);
}
function Cg(e) {
  const t = e.runs.every(Oc) && e.runs.map((n) => n.text).join("") === e.text;
  return { capture: structuredClone(e), rows: e.runs.map((n) => ({ key: ++Sg, raw: structuredClone(n), legacy: !t || !Oc(n) })), error: "", pending: !1 };
}
function yf(e = "") {
  return { key: ++Sg, raw: { text: e } };
}
function ra(e) {
  return !e.legacy && !!e.raw && typeof e.raw == "object" && !Array.isArray(e.raw) && typeof e.raw.text == "string";
}
function Oc(e) {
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
  return !(n != null && !$k(n));
}
function $k(e) {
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
function _k(e, t, n) {
  const o = structuredClone(e);
  return n === void 0 ? delete o[t] : o[t] = structuredClone(n), o;
}
function Qo(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function sc(e, t) {
  return Object.fromEntries(Object.entries(structuredClone(e)).filter(([n]) => !t.includes(n)));
}
function bf(e) {
  const t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Set();
  for (const o of e) {
    if (!Qo(o) || typeof o.offset != "number" || !Number.isFinite(o.offset)) continue;
    const r = o.offset;
    t.has(r) && n.add(r), t.set(r, o);
  }
  for (const o of n) t.delete(o);
  return t;
}
function Fk(e, t) {
  if (!Qo(e) || !Qo(t) || e.kind !== t.kind || !["linear", "radial"].includes(String(t.kind))) return structuredClone(t);
  const n = t.kind === "radial", o = {
    ...sc(e, n ? ["kind", "center", "radius", "stops"] : ["kind", "angle", "stops"]),
    ...structuredClone(t)
  };
  if (Array.isArray(e.stops) && Array.isArray(t.stops)) {
    const r = bf(e.stops), s = bf(t.stops);
    o.stops = t.stops.map((a) => {
      if (!Qo(a) || typeof a.offset != "number" || !s.has(a.offset)) return structuredClone(a);
      const i = r.get(a.offset);
      return { ...i ? sc(i, ["offset", "color", "alpha"]) : {}, ...structuredClone(a) };
    });
  }
  if (n && Qo(e.center)) {
    const r = sc(e.center, ["x", "y"]);
    Qo(t.center) ? o.center = { ...r, ...structuredClone(t.center) } : !Object.hasOwn(t, "center") && Object.keys(r).length && (o.center = { ...r, x: 0.5, y: 0.5 });
  }
  return o;
}
function $c(e) {
  return JSON.stringify(e.rows.map((t) => t.raw)) !== JSON.stringify(e.capture.runs);
}
function zk(e) {
  if (!$c(e)) return null;
  const t = e.rows.map((o) => structuredClone(o.raw)), n = { op: "update", id: e.capture.layer, runs: t };
  if (t.length && e.rows.every(ra) && t.every(Oc)) {
    const o = t.map((r) => r.text).join("");
    o !== e.capture.text && Object.assign(n, { text: o });
  }
  return n;
}
function Bk(e) {
  Ae();
  const [, t] = p.useState(0), n = p.useRef(null), o = wu(e.capture), r = e.drafts.get(o), s = e.disabled || !!r?.pending || !!r?.reconcile, a = () => t((g) => g + 1), i = (g) => requestAnimationFrame(() => {
    (n.current ?? [...document.querySelectorAll("[data-runs-editor]")].find((b) => b.dataset.runsIdentity === o))?.querySelector(g)?.focus();
  }), l = (g) => {
    e.drafts.set(o, g), a();
  }, u = () => {
    l(Cg(e.capture)), i("#runs-add");
  }, d = (g, v, b) => {
    if (!r || s) return;
    const w = r.rows[g];
    ra(w) && (w.raw = _k(w.raw, v, b), r.error = "", l(r));
  };
  async function m() {
    if (!r || s || !$c(r)) return;
    r.pending = !0, r.error = "", l(r);
    const g = await e.submit(r);
    r.pending = !1, g.status === "applied" ? e.drafts.delete(o) : (r.error = g.error, r.reconcile = g.status === "committed" || g.status === "unknown"), a(), i(g.status === "applied" ? "#runs-edit" : "#runs-error");
  }
  async function f() {
    if (!r || r.pending) return;
    r.pending = !0, l(r);
    const g = await e.reload();
    g ? (r.pending = !1, r.error = g, l(r), i("#runs-error")) : i("textarea[data-run-text], #runs-add");
  }
  function h(g, v, b, w, C) {
    const S = g[b], k = S != null, E = `run-${r.rows[v].key}-${b}`, T = `${y("runs.row", { number: v + 1 })}: ${y(w)}`;
    return /* @__PURE__ */ c.jsxs(xe, { gap: 4, style: { minWidth: 0 }, children: [
      /* @__PURE__ */ c.jsx(
        sr,
        {
          "aria-label": `${T}: ${y("runs.mode")}`,
          label: y(w),
          size: "xs",
          value: k ? "value" : "inherit",
          data: [{ value: "inherit", label: y("runs.inherit") }, { value: "value", label: y("runs.override") }],
          disabled: s,
          onChange: (D) => d(v, b, D === "inherit" ? void 0 : C)
        }
      ),
      b === "fontFamily" ? /* @__PURE__ */ c.jsx(Vj, { host: e.fonts, label: T, value: String(k ? S : C), disabled: s || !k, onCommit: (D) => d(v, b, D) }) : b === "fontStyle" ? /* @__PURE__ */ c.jsx(
        sr,
        {
          id: E,
          "aria-label": T,
          size: "xs",
          value: String(k ? S : C),
          disabled: s || !k,
          data: [{ value: "normal", label: y("runs.normal") }, { value: "italic", label: y("runs.italic") }],
          onChange: (D) => d(v, b, D)
        }
      ) : /* @__PURE__ */ c.jsx(
        tt,
        {
          id: E,
          "aria-label": T,
          size: "xs",
          type: "number",
          value: String(k ? S : C),
          disabled: s || !k,
          onChange: (D) => {
            const x = D.currentTarget.value;
            d(v, b, x === "" ? "" : Number(x));
          }
        }
      )
    ] }, b);
  }
  return /* @__PURE__ */ c.jsx("div", { ref: n, className: "runs-editor", "data-runs-editor": !0, "data-runs-identity": o, onKeyDown: (g) => g.stopPropagation(), children: /* @__PURE__ */ c.jsxs(xe, { gap: "xs", children: [
    /* @__PURE__ */ c.jsx(ce, { fw: 600, children: y("runs.title") }),
    /* @__PURE__ */ c.jsx(ce, { size: "xs", c: "dimmed", children: y("runs.help") }),
    r ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
      r.capture.version !== e.capture.version && /* @__PURE__ */ c.jsx(ce, { size: "xs", c: "orange", role: "status", children: y("runs.conflict") }),
      /* @__PURE__ */ c.jsx(ft, { "aria-label": y("runs.title"), style: { tableLayout: "fixed", width: "100%" }, children: /* @__PURE__ */ c.jsx(ft.Tbody, { children: r.rows.map((g, v) => /* @__PURE__ */ c.jsx(ft.Tr, { "data-run-row": g.key, children: /* @__PURE__ */ c.jsx(ft.Td, { style: { padding: "8px 0" }, children: /* @__PURE__ */ c.jsxs(xe, { gap: "xs", children: [
        /* @__PURE__ */ c.jsxs(Pe, { justify: "space-between", gap: 4, children: [
          /* @__PURE__ */ c.jsx(ce, { size: "sm", fw: 600, children: y("runs.row", { number: v + 1 }) }),
          /* @__PURE__ */ c.jsxs(Pe, { gap: 4, wrap: "wrap", children: [
            [[-1, "runs.up"], [1, "runs.down"]].map(([b, w]) => /* @__PURE__ */ c.jsx(
              ie,
              {
                size: "compact-xs",
                variant: "subtle",
                "aria-label": `${y(w)}: ${v + 1}`,
                "data-run-move": b,
                disabled: s || v + b < 0 || v + b >= r.rows.length,
                onClick: () => {
                  [r.rows[v], r.rows[v + b]] = [r.rows[v + b], r.rows[v]], l(r), i(`[data-run-row="${g.key}"] textarea`);
                },
                children: y(w)
              },
              b
            )),
            /* @__PURE__ */ c.jsx(
              ie,
              {
                size: "compact-xs",
                variant: "subtle",
                color: "red",
                "aria-label": `${y("runs.delete")}: ${v + 1}`,
                "data-run-delete": !0,
                disabled: s,
                onClick: () => {
                  r.rows.splice(v, 1), l(r), i(r.rows.length ? `[data-run-row="${r.rows[Math.min(v, r.rows.length - 1)].key}"] textarea` : "#runs-add");
                },
                children: y("runs.delete")
              }
            )
          ] })
        ] }),
        ra(g) ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
          /* @__PURE__ */ c.jsx(
            Ao,
            {
              "data-run-text": !0,
              "aria-label": `${y("runs.text")}: ${v + 1}`,
              label: y("runs.text"),
              value: g.raw.text,
              autosize: !0,
              minRows: 2,
              disabled: s,
              onChange: (b) => d(v, "text", b.currentTarget.value)
            }
          ),
          /* @__PURE__ */ c.jsxs(Lr, { cols: 2, spacing: "xs", children: [
            h(g.raw, v, "fontFamily", "editor.fontFamily", e.layer.fontFamily),
            h(g.raw, v, "fontSize", "properties.fontSize", e.layer.fontSize),
            h(g.raw, v, "fontWeight", "properties.weight", e.layer.fontWeight ?? 400),
            h(g.raw, v, "fontStyle", "properties.style", e.layer.fontStyle ?? "normal"),
            h(g.raw, v, "letterSpacing", "properties.letterSpacing", e.layer.letterSpacing ?? 0)
          ] }),
          /* @__PURE__ */ c.jsx(
            sr,
            {
              size: "xs",
              label: y("properties.colour"),
              "aria-label": `${y("runs.fillMode")}: ${v + 1}`,
              "data-run-fill-mode": !0,
              value: Object.hasOwn(g.raw, "color") ? g.raw.color === null ? "none" : "value" : "inherit",
              disabled: s,
              data: [{ value: "inherit", label: y("runs.inherit") }, { value: "none", label: y("runs.noFill") }, { value: "value", label: y("runs.override") }],
              onChange: (b) => d(v, "color", b === "inherit" ? void 0 : b === "none" ? null : e.layer.color ?? "#000000")
            }
          ),
          Object.hasOwn(g.raw, "color") && g.raw.color !== null && /* @__PURE__ */ c.jsx(
            xg,
            {
              id: `run-${g.key}-paint`,
              label: `${y("properties.colour")}: ${v + 1}`,
              value: g.raw.color,
              disabled: s,
              onCommit: (b) => d(v, "color", Fk(r.rows[v].raw.color, b))
            },
            `${g.key}-${typeof g.raw.color}`
          )
        ] }) : /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
          /* @__PURE__ */ c.jsx(ce, { size: "xs", c: "orange", children: y("runs.unsupported") }),
          /* @__PURE__ */ c.jsx(Ao, { "aria-label": `${y("runs.raw")}: ${v + 1}`, value: JSON.stringify(g.raw, null, 2), readOnly: !0, autosize: !0, maxRows: 6 })
        ] })
      ] }) }) }, g.key)) }) }),
      /* @__PURE__ */ c.jsxs(Pe, { gap: "xs", children: [
        /* @__PURE__ */ c.jsx(ie, { id: "runs-add", size: "xs", variant: "light", disabled: s, onClick: () => {
          const g = yf(r.rows.length === 0 && r.capture.runs.length === 0 ? r.capture.text : "");
          r.rows.push(g), l(r), i(`[data-run-row="${g.key}"] textarea`);
        }, children: y("runs.add") }),
        /* @__PURE__ */ c.jsx(ie, { id: "runs-clear", size: "xs", variant: "light", disabled: s || !r.rows.length, onClick: () => {
          r.rows = [], l(r), i("#runs-add");
        }, children: y("runs.clear") }),
        r.rows.some((g) => !ra(g)) && /* @__PURE__ */ c.jsx(ie, { id: "runs-replace", size: "xs", variant: "light", disabled: s, onClick: () => {
          const g = yf(r.capture.text);
          r.rows = [g], l(r), i(`[data-run-row="${g.key}"] textarea`);
        }, children: y("runs.replace") })
      ] }),
      r.error && /* @__PURE__ */ c.jsx(ce, { id: "runs-error", role: "alert", tabIndex: -1, size: "xs", c: "red", children: r.error }),
      (r.error || r.capture.version !== e.capture.version) && /* @__PURE__ */ c.jsx(ie, { id: "runs-reload", size: "xs", variant: "light", disabled: r.pending, onClick: () => {
        f();
      }, children: y("runs.reload") }),
      /* @__PURE__ */ c.jsxs(Pe, { gap: "xs", children: [
        /* @__PURE__ */ c.jsx(ie, { id: "runs-apply", size: "xs", disabled: s || !$c(r), loading: r.pending, onClick: () => {
          m();
        }, children: y("runs.apply") }),
        /* @__PURE__ */ c.jsx(ie, { id: "runs-cancel", size: "xs", variant: "default", disabled: r.pending, onClick: () => {
          e.drafts.delete(o), a(), i("#runs-edit");
        }, children: y("runs.cancel") })
      ] })
    ] }) : /* @__PURE__ */ c.jsx(ie, { id: "runs-edit", size: "xs", variant: "light", disabled: e.disabled, onClick: u, children: y("runs.edit") })
  ] }) });
}
let Vk = 0;
function Hk(e, t) {
  return Ge(`text-runs-${++Vk}`, e, /* @__PURE__ */ c.jsx(Bk, { ...t }));
}
function qk({ assets: e, value: t, disabled: n = !1, onChange: o, onUpload: r }) {
  Ae();
  const [s, a] = p.useState(null), [i, l] = p.useState(t);
  p.useEffect(() => l(t), [t]);
  const u = e.filter((m) => m.mediaType.startsWith("image/")), d = [
    { value: "", label: y("canvas.backgroundImageNone") },
    ...u.map((m) => ({
      value: m.id,
      label: `${m.path.split("/").at(-1) ?? m.path} (${m.mediaType})`
    }))
  ];
  return /* @__PURE__ */ c.jsxs(xe, { gap: "xs", className: "canvas-image-input", children: [
    /* @__PURE__ */ c.jsx(
      ro,
      {
        id: "canvas-background-image",
        label: y("canvas.backgroundImage"),
        value: i?.asset ?? "",
        data: d,
        disabled: n,
        onChange: (m) => {
          const f = m.currentTarget.value, h = f ? { asset: f, fit: i?.fit ?? "fill" } : null;
          l(h), o(h);
        }
      }
    ),
    /* @__PURE__ */ c.jsx(
      ro,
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
          const f = { ...i, fit: m.currentTarget.value };
          l(f), o(f);
        }
      }
    ),
    /* @__PURE__ */ c.jsxs(Pe, { align: "end", gap: "xs", children: [
      /* @__PURE__ */ c.jsx(
        ni,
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
      i ? /* @__PURE__ */ c.jsx(
        ie,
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
let Wk = 0;
function Uk(e, t) {
  return Ge(
    `canvas-image-${++Wk}`,
    e,
    /* @__PURE__ */ c.jsx(qk, { ...t })
  );
}
const Kk = [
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
function Gk({ value: e, disabled: t, onChange: n }) {
  return Ae(), /* @__PURE__ */ c.jsx(
    so.Group,
    {
      id: "canvas-anchor-group",
      name: "canvas-anchor",
      value: e,
      onChange: (o) => n(o),
      children: /* @__PURE__ */ c.jsx(Lr, { cols: 3, className: "canvas-size-anchor-grid", children: Kk.map((o) => /* @__PURE__ */ c.jsx(
        so,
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
function Yk(e, t, n, o) {
  let r = (i, l) => {
  };
  function s() {
    const [i, l] = p.useState(t), [u, d] = p.useState(n);
    return p.useEffect(() => (r = (m, f) => {
      l(m), d(f);
    }, () => {
      r = () => {
      };
    }), []), /* @__PURE__ */ c.jsx(Gk, { value: i, disabled: u, onChange: o });
  }
  const a = Ge("canvas-anchor-picker", e, /* @__PURE__ */ c.jsx(s, {}));
  return { setState: (i, l) => r(i, l), destroy: a };
}
const ar = (e) => typeof e == "function" ? e() : e;
function Xk(e) {
  Ae();
  const t = ar(e.label), n = e.title === void 0 ? void 0 : ar(e.title), o = p.useRef(e.value), r = (s) => {
    s !== o.current && (o.current = s, e.onCommit(s));
  };
  return e.options ? /* @__PURE__ */ c.jsx(
    ro,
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
      data: e.options.map((s) => ({ value: s.value, label: ar(s.label) })),
      classNames: e.className ? { input: e.className } : void 0,
      onChange: (s) => r(s.currentTarget.value)
    }
  ) : e.type === "textarea" ? /* @__PURE__ */ c.jsx(
    Ao,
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
function Jk(e) {
  Ae();
  const t = ar(e.label), n = e.title === void 0 ? void 0 : ar(e.title), o = /* @__PURE__ */ c.jsx(
    ie,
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
      leftSection: e.icon ? /* @__PURE__ */ c.jsx("i", { className: `ph ${e.icon}`, "aria-hidden": "true" }) : void 0,
      onClick: e.onClick,
      children: /* @__PURE__ */ c.jsx("span", { className: e.iconOnly ? "sr-only" : "toolbar-label", children: t })
    }
  );
  return e.tooltip ? /* @__PURE__ */ c.jsx(Dr, { label: t, openDelay: 350, position: "bottom", withArrow: !0, children: o }) : o;
}
let xu = 0;
function Zk(e) {
  Ae();
  const [t, n] = p.useState(e.checked);
  return p.useEffect(() => {
    n(e.checked);
  }, [e.checked]), /* @__PURE__ */ c.jsx(
    vn,
    {
      id: e.id,
      label: ar(e.label),
      checked: t,
      disabled: e.disabled,
      classNames: e.className ? { input: e.className } : void 0,
      onChange: (o) => {
        n(o.currentTarget.checked), e.onChange(o.currentTarget.checked);
      }
    }
  );
}
function Ur(e, t) {
  return Ge(`inspector-checkbox-${++xu}`, e, /* @__PURE__ */ c.jsx(Zk, { ...t }));
}
function gt(e, t) {
  return Ge(`inspector-field-${++xu}`, e, /* @__PURE__ */ c.jsx(Xk, { ...t }));
}
function ut(e, t) {
  return Ge(`inspector-button-${++xu}`, e, /* @__PURE__ */ c.jsx(Jk, { ...t }));
}
function Qk({ state: e, onClose: t }) {
  return Ae(), p.useEffect(() => {
    e.open && document.querySelector("#context-menu button[role=menuitem]:not(:disabled)")?.focus();
  }, [e.open, e.items]), /* @__PURE__ */ c.jsx(
    Co,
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
      children: /* @__PURE__ */ c.jsx(xe, { gap: 4, children: e.items.map((n, o) => n.kind === "separator" ? /* @__PURE__ */ c.jsx(ti, { role: "separator" }, `separator-${o}`) : /* @__PURE__ */ c.jsx(
        ie,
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
function eE(e) {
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
    }), []), /* @__PURE__ */ c.jsx(Qk, { state: a, onClose: () => o({ ...n, open: !1 }) });
  }
  const s = Ge("context-menu", e, /* @__PURE__ */ c.jsx(r, {}));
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
const Hn = 200, jg = "assemblash-home-v1";
function tE() {
  try {
    const e = JSON.parse(localStorage.getItem(jg) ?? "null");
    return { sort: e?.sort === "name" ? "name" : "modified", templatesOnly: e?.templatesOnly === !0 };
  } catch {
    return { sort: "modified", templatesOnly: !1 };
  }
}
function Su(e) {
  return JSON.stringify([e.projects, e.unreadable]);
}
class nE {
  state = {
    visible: !1,
    ...tE(),
    query: "",
    limit: Hn,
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
    const n = t?.projects.some((o) => pc(o) === null);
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
    if (this.scrollTop = 0, this.update({ ...t, limit: Hn }), t.sort !== void 0 || t.templatesOnly !== void 0) {
      const { sort: n, templatesOnly: o } = this.state;
      try {
        localStorage.setItem(jg, JSON.stringify({ sort: n, templatesOnly: o }));
      } catch {
      }
    }
    this.refresh();
  }
  showMore() {
    this.update({ limit: this.state.limit + Hn }), this.refresh();
  }
  /** Reuse the unfiltered workspace list for the default view. It has one
   * extra row so Show more does not require a separate count request. */
  async refresh(t, n = !1) {
    if (!this.state.visible || n && this.request) return;
    this.request?.abort();
    const o = new AbortController();
    this.request = o, n || this.update({ loading: !0, error: null });
    const { query: r, sort: s, templatesOnly: a, limit: i } = this.state, l = t && !r.trim() && s === "modified" && !a && (i === Hn || t.projects.length < Hn + 1);
    try {
      const u = l ? t : await Pa(r.trim(), i + 1, {
        sort: s,
        templatesOnly: a,
        signal: o.signal
      });
      if (o.signal.aborted) return;
      const d = Su(u), m = u.projects.length > i;
      if (d === this.key && m === this.state.more && this.state.list?.projects.length === Math.min(i, u.projects.length)) {
        (this.state.loading || this.state.error) && this.update({ loading: !1, error: null });
        return;
      }
      this.key = d;
      const f = u.projects.length > 0 ? u.projects.some((h) => pc(h) === null) : this.state.legacy;
      this.update({
        list: { projects: u.projects.slice(0, i), unreadable: u.unreadable },
        more: m,
        legacy: f,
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
class oE {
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
        const o = To(t.source, n.signal).then((r) => {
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
const Ye = (e) => /* @__PURE__ */ c.jsx("i", { className: `ph ph-${e}`, "aria-hidden": "true" });
function rE(e) {
  return e ? e.consent === null ? y("home.ask") : e.consent === "off" ? y("home.off") : e.latest ? e.newer ? y("home.newer", { version: e.latest }) : y("home.current") : y("home.unchecked") : y("home.unavailable");
}
function sE({ host: e, first: t }) {
  Ae();
  const { agents: n, update: o, fontCount: r, defaultPack: s } = Wv(), a = (i) => i === null ? y("home.unavailable") : Ce(i);
  return /* @__PURE__ */ c.jsxs("aside", { className: "home-workspace", "aria-labelledby": "home-workspace-title", children: [
    /* @__PURE__ */ c.jsx("h2", { id: "home-workspace-title", children: y("home.workspace") }),
    /* @__PURE__ */ c.jsxs("dl", { children: [
      /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsxs("dt", { children: [
          Ye("robot"),
          y("home.agents")
        ] }),
        /* @__PURE__ */ c.jsx("dd", { id: "home-agents", children: a(n) })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsxs("dt", { children: [
          Ye("text-aa"),
          y("home.families")
        ] }),
        /* @__PURE__ */ c.jsx("dd", { id: "home-fonts", children: a(r) })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsxs("dt", { children: [
          Ye("arrows-clockwise"),
          y("home.updates")
        ] }),
        /* @__PURE__ */ c.jsx("dd", { id: "home-updates", children: rE(o) })
      ] })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: "home-connect", children: [
      t && /* @__PURE__ */ c.jsx("p", { children: y("home.mcpHelp") }),
      /* @__PURE__ */ c.jsx(ie, { id: "home-copy", type: "button", variant: "default", leftSection: Ye("copy"), onClick: e.copyConfig, children: y("home.copy") }),
      /* @__PURE__ */ c.jsx(ie, { id: "home-connect", type: "button", variant: "subtle", color: "gray", onClick: e.agents, children: y("home.connect") })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: "home-font-actions", children: [
      r === 0 && s && /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
        /* @__PURE__ */ c.jsx("p", { children: y("fonts.noneInstalled") }),
        /* @__PURE__ */ c.jsx(
          ie,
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
        /* @__PURE__ */ c.jsx("small", { className: s.error ? "home-error" : "", children: s.description })
      ] }),
      /* @__PURE__ */ c.jsx(ie, { id: "home-manage-fonts", type: "button", color: "gray", variant: "subtle", onClick: e.fonts, children: y("home.manageFonts") })
    ] })
  ] });
}
function aE({ host: e }) {
  return /* @__PURE__ */ c.jsxs("section", { className: "home-start", "aria-labelledby": "home-start-title", children: [
    /* @__PURE__ */ c.jsx("h2", { id: "home-start-title", children: y("home.quickStart") }),
    /* @__PURE__ */ c.jsx("div", { className: "home-presets", children: Jj.map(({ id: t, preset: n, label: o }) => /* @__PURE__ */ c.jsxs(
      Vt,
      {
        type: "button",
        className: "home-preset",
        "data-preset": t,
        onClick: () => e.create(n),
        children: [
          /* @__PURE__ */ c.jsx("span", { className: "home-format", "aria-hidden": "true", children: n ? /* @__PURE__ */ c.jsx("span", { style: { aspectRatio: `${n.width} / ${n.height}` } }) : Ye("sliders-horizontal") }),
          /* @__PURE__ */ c.jsxs("span", { children: [
            /* @__PURE__ */ c.jsx("strong", { children: y(o) }),
            /* @__PURE__ */ c.jsx("small", { children: n ? `${n.width} × ${n.height} px` : y("home.dimensions") })
          ] })
        ]
      },
      t
    )) })
  ] });
}
const iE = p.memo(function({ project: t, host: n, thumbnails: o, date: r, disambiguate: s }) {
  Ae();
  const { id: a, width: i, height: l, layers: u, modifiedMs: d, version: m, documentId: f } = t, h = t.name || a, g = d == null ? null : new Date(d), v = s && h !== a ? `${h} (${a})` : h, b = p.useRef(null), [w, C] = p.useState(!1), [S, k] = p.useState(!1);
  p.useEffect(() => {
    w && k(!0);
  }, [w]);
  const [E, T] = p.useState(!1), D = y("home.actions", { name: v }), x = pc(t);
  p.useLayoutEffect(() => {
    if (b.current && x) return o.watch(b.current, a, x);
  }, [o, x, a, f, m, d, i, l]);
  const M = () => n.duplicate(a, t.name ?? null), O = () => n.export(a), _ = () => n.open(a), B = () => n.remove(a, t.name ?? null), F = /* @__PURE__ */ c.jsx(
    Yn,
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
      onClick: w ? void 0 : () => C(!0),
      onKeyDown: (L) => {
        L.key === "ArrowDown" && !S && (L.preventDefault(), L.currentTarget.click());
      },
      children: Ye("dots-three")
    }
  );
  return /* @__PURE__ */ c.jsxs(
    "article",
    {
      className: "home-card",
      "data-home-project": a,
      onPointerEnter: (L) => T(L.pointerType === "mouse"),
      onPointerLeave: () => T(!1),
      children: [
        /* @__PURE__ */ c.jsxs(Vt, { type: "button", className: "home-open", title: v, "aria-label": y("home.open", { name: v }), onClick: _, children: [
          /* @__PURE__ */ c.jsxs("span", { className: "home-preview", children: [
            Ye("image-square"),
            /* @__PURE__ */ c.jsx("img", { ref: b, alt: "", decoding: "async" })
          ] }),
          /* @__PURE__ */ c.jsxs("span", { className: "home-caption", children: [
            /* @__PURE__ */ c.jsx("strong", { children: v }),
            /* @__PURE__ */ c.jsxs("span", { className: "home-meta", children: [
              i !== void 0 && l !== void 0 && /* @__PURE__ */ c.jsxs("span", { children: [
                Ce(i),
                " × ",
                Ce(l),
                " px"
              ] }),
              /* @__PURE__ */ c.jsx("span", { children: St("projects.layerCount", u) })
            ] }),
            g && Number.isFinite(g.valueOf()) && /* @__PURE__ */ c.jsx("time", { dateTime: g.toISOString(), children: r.format(g) })
          ] })
        ] }),
        E && /* @__PURE__ */ c.jsx("div", { className: "home-quick", children: /* @__PURE__ */ c.jsx(Yn.Group, { "aria-label": D, children: [
          ["open", "folder-open", y("projects.openLabel"), _],
          ["duplicate", "copy", y("home.duplicate"), M],
          ["export", "export", y("export.openButton"), O],
          ["delete", "trash", y("common.delete"), B]
        ].map(([L, V, A, N]) => /* @__PURE__ */ c.jsx(
          Yn,
          {
            "data-home-quick": L,
            type: "button",
            tabIndex: -1,
            title: A,
            "aria-label": A,
            variant: "default",
            size: 32,
            onClick: N,
            children: Ye(V)
          },
          L
        )) }) }),
        t.isTemplate && /* @__PURE__ */ c.jsx(
          ie,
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
        /* @__PURE__ */ c.jsx("div", { className: "home-actions", children: w ? /* @__PURE__ */ c.jsxs(He, { position: "bottom-end", shadow: "md", opened: S, onChange: k, withinPortal: !0, returnFocus: !0, children: [
          /* @__PURE__ */ c.jsx(He.Target, { children: F }),
          /* @__PURE__ */ c.jsxs(He.Dropdown, { children: [
            /* @__PURE__ */ c.jsx(He.Item, { "data-home-action": "open", leftSection: Ye("folder-open"), onClick: _, children: y("projects.openLabel") }),
            /* @__PURE__ */ c.jsx(He.Item, { "data-home-action": "duplicate", leftSection: Ye("copy"), onClick: M, children: y("home.duplicate") }),
            /* @__PURE__ */ c.jsx(He.Item, { "data-home-action": "rename", leftSection: Ye("pencil-simple"), onClick: () => n.rename(a, t.name ?? null), children: y("projects.rename") }),
            /* @__PURE__ */ c.jsx(He.Item, { "data-home-action": "export", leftSection: Ye("export"), onClick: O, children: y("export.openButton") }),
            /* @__PURE__ */ c.jsx(He.Divider, {}),
            /* @__PURE__ */ c.jsx(He.Item, { "data-home-action": "delete", leftSection: Ye("trash"), color: "red", onClick: B, children: y("common.delete") })
          ] })
        ] }) : F })
      ]
    }
  );
});
function cE({ model: e, host: t, thumbnails: n, root: o }) {
  Ae();
  const r = p.useSyncExternalStore(e.subscribe, e.snapshot), { visible: s, query: a, sort: i, templatesOnly: l, list: u, more: d, loading: m, error: f, legacy: h } = r, g = p.useRef(!0), v = hs(), b = p.useMemo(() => new Intl.DateTimeFormat(
    v === "pseudo" ? "en" : v,
    { dateStyle: "medium", timeStyle: "short" }
  ), [v]), w = p.useMemo(() => {
    const E = /* @__PURE__ */ new Set(), T = /* @__PURE__ */ new Set();
    for (const D of u?.projects ?? []) {
      const x = D.name || D.id;
      E.has(x) && T.add(x), E.add(x);
    }
    return T;
  }, [u]);
  if (p.useLayoutEffect(() => {
    if (!s) return;
    g.current || (o.scrollTop = e.scrollTop), g.current = !1;
    const E = () => {
      e.scrollTop = o.scrollTop;
    };
    return o.addEventListener("scroll", E), () => o.removeEventListener("scroll", E);
  }, [s, e, o, a, i, l]), !s) return null;
  const C = u !== null && !u.projects.length && !u.unreadable.length && !f && !m, S = C && !a.trim() && !l, k = !!a.trim() || l;
  return /* @__PURE__ */ c.jsxs("div", { className: "home-content", "data-first-use": S || void 0, children: [
    /* @__PURE__ */ c.jsxs("header", { className: "home-heading", children: [
      /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsx("h1", { children: S ? y("home.welcome") : y("home.title") }),
        S && /* @__PURE__ */ c.jsx("p", { children: y("home.welcomeHelp") })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: "home-heading-actions", children: [
        /* @__PURE__ */ c.jsx(kk, {}),
        /* @__PURE__ */ c.jsx(
          ie,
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
      ] })
    ] }),
    /* @__PURE__ */ c.jsx(aE, { host: t }),
    /* @__PURE__ */ c.jsxs("div", { className: "home-columns", children: [
      /* @__PURE__ */ c.jsxs("section", { className: "home-gallery", "aria-labelledby": "home-projects-title", "aria-busy": m, children: [
        /* @__PURE__ */ c.jsxs("div", { className: "home-toolbar", children: [
          /* @__PURE__ */ c.jsx("h2", { id: "home-projects-title", children: y("home.projects") }),
          /* @__PURE__ */ c.jsx(
            tt,
            {
              id: "home-search",
              type: "search",
              autoComplete: "off",
              leftSection: Ye("magnifying-glass"),
              placeholder: y("home.search"),
              "aria-label": y("home.search"),
              value: a,
              onChange: (E) => e.setQuery({ query: E.currentTarget.value })
            }
          ),
          !h && /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
            /* @__PURE__ */ c.jsx(
              ie,
              {
                id: "home-templates",
                type: "button",
                variant: l ? "light" : "default",
                "aria-pressed": l,
                leftSection: Ye(l ? "check" : "squares-four"),
                onClick: () => e.setQuery({ templatesOnly: !l }),
                children: y("home.filter")
              }
            ),
            /* @__PURE__ */ c.jsx(
              ro,
              {
                id: "home-sort",
                "aria-label": y("home.sort"),
                value: i,
                data: [{ value: "modified", label: y("home.modified") }, { value: "name", label: y("home.name") }],
                onChange: (E) => e.setQuery({ sort: E.currentTarget.value === "name" ? "name" : "modified" })
              }
            )
          ] })
        ] }),
        m && /* @__PURE__ */ c.jsx("p", { className: "home-loading", role: "status", children: y("home.loading") }),
        f && /* @__PURE__ */ c.jsxs("div", { role: "alert", className: "home-message home-error", children: [
          /* @__PURE__ */ c.jsx("p", { children: y("home.failed", { reason: f }) }),
          /* @__PURE__ */ c.jsx(ie, { type: "button", variant: "default", onClick: () => {
            e.refresh();
          }, children: y("home.retry") })
        ] }),
        C && /* @__PURE__ */ c.jsxs("div", { className: "home-message", children: [
          Ye(k ? "magnifying-glass" : "folder-open"),
          /* @__PURE__ */ c.jsx("p", { children: k ? y("home.noResults") : y("home.empty") }),
          k && /* @__PURE__ */ c.jsx(
            ie,
            {
              id: "home-clear",
              type: "button",
              variant: "default",
              onClick: () => e.setQuery({ query: "", templatesOnly: !1 }),
              children: y("home.clear")
            }
          )
        ] }),
        /* @__PURE__ */ c.jsxs("div", { className: "home-grid", children: [
          u?.unreadable.map(({ id: E, reason: T }) => /* @__PURE__ */ c.jsxs("article", { className: "home-card home-unreadable", "data-home-unreadable": E, "aria-disabled": "true", children: [
            Ye("warning-circle"),
            /* @__PURE__ */ c.jsx("strong", { children: E }),
            /* @__PURE__ */ c.jsx("span", { children: y("projects.unreadable") }),
            /* @__PURE__ */ c.jsx("small", { children: T })
          ] }, E)),
          u?.projects.map((E) => /* @__PURE__ */ c.jsx(
            iE,
            {
              project: E,
              disambiguate: w.has(E.name || E.id),
              host: t,
              thumbnails: n,
              date: b
            },
            E.id
          ))
        ] }),
        d && /* @__PURE__ */ c.jsx(
          ie,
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
      /* @__PURE__ */ c.jsx(sE, { host: t, first: S })
    ] })
  ] });
}
function lE(e) {
  Ge("studio-home", e.root, /* @__PURE__ */ c.jsx(cE, { ...e }));
}
const uE = {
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
}, dE = {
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
function fE({ title: e, initiallyOpen: t, bodyElement: n }) {
  Ae();
  const [o, r] = p.useState(t ? e : null), s = uE[e], a = s ? y(s) : e;
  return /* @__PURE__ */ c.jsx(
    Oe,
    {
      value: o,
      onChange: r,
      keepMounted: !0,
      keepMountedMode: "display-none",
      className: "dock-accordion",
      classNames: { item: "dock-section", control: "dock-section-control", panel: "dock-section-panel", content: "dock-section-content" },
      children: /* @__PURE__ */ c.jsxs(Oe.Item, { value: e, children: [
        /* @__PURE__ */ c.jsx(Oe.Control, { children: /* @__PURE__ */ c.jsxs(Pe, { gap: "xs", wrap: "nowrap", children: [
          /* @__PURE__ */ c.jsx("span", { className: "dock-section-icon", children: /* @__PURE__ */ c.jsx("i", { className: `ph ${dE[e] ?? "ph-sliders-horizontal"}`, "aria-hidden": "true" }) }),
          /* @__PURE__ */ c.jsx(ce, { component: "span", className: "dock-section-heading", children: a })
        ] }) }),
        /* @__PURE__ */ c.jsx(Oe.Panel, { children: /* @__PURE__ */ c.jsx("div", { ref: (i) => {
          i && n.parentElement !== i && i.append(n);
        } }) })
      ] })
    }
  );
}
let pE = 0;
function mE(e, t, n) {
  const o = document.createElement("div");
  o.className = "dock-section-host", e.append(o);
  const r = document.createElement("div");
  r.className = "dock-section-body";
  const s = `inspector-section-${++pE}`, a = Ge(
    s,
    o,
    /* @__PURE__ */ c.jsx(fE, { title: t, initiallyOpen: n, bodyElement: r })
  );
  return {
    body: r,
    destroy() {
      a(), o.remove();
    }
  };
}
const hE = Ra().catch((e) => ({ error: e })), gE = Uv().catch(() => null), vE = Kv();
function Cu(e) {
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
let j = Cu(null);
function ju(e) {
  return {
    state: Cu(e),
    layerQuery: "",
    historySnapshot: null,
    activeDock: "layers",
    templateDraft: null,
    thumbnail: null
  };
}
const fe = new lk(), Ht = new Xj(), _c = /* @__PURE__ */ new Map(), En = [];
Ht.onSettled = (e) => {
  En.push({
    label: e.label,
    ok: e.ok,
    superseded: e.superseded,
    at: performance.now() - e.waitedMs,
    waitedMs: e.waitedMs,
    ranMs: e.ranMs,
    previewSettledAt: null
  }), En.length > 50 && En.shift(), Eg();
};
function Fc(e, t) {
  ey(e, t);
}
let kg = !1;
Ht.onActiveChange = (e, t) => {
  kg = e, !t && (e ? (Gv("info"), Fc("ph-circle-notch", "save.working")) : Yv() !== "error" && Fc("ph-check-circle", "save.allChangesSaved"));
};
function yE() {
  for (let e = En.length - 1; e >= 0; e--) {
    const t = En[e];
    if (t && t.previewSettledAt === null) {
      t.previewSettledAt = performance.now();
      break;
    }
  }
  Eg();
}
const bE = new URLSearchParams(window.location.search).has("perf");
window.__assemblashPerf = En;
function Eg() {
  if (!bE) return;
  let e = document.getElementById("assemblash-perf");
  e || (e = document.createElement("div"), e.id = "assemblash-perf", e.setAttribute(
    "style",
    "position:fixed;bottom:8px;left:8px;z-index:9999;font:11px/1.5 ui-monospace,monospace;background:rgba(0,0,0,.82);color:#eee;padding:6px 9px;border-radius:6px;pointer-events:none;white-space:pre"
  ), document.body.append(e));
  const t = En[En.length - 1], n = t && t.previewSettledAt !== null ? `${Math.round(t.previewSettledAt - t.at)}ms` : "…";
  e.textContent = t ? `${t.label}: waited ${t.waitedMs}ms, ran ${t.ranMs ?? "–"}ms, settled ${n}
queue ${Ht.size}, records ${En.length}` : "no interactions yet";
}
const ku = "#3366cc";
function wE(e) {
  return typeof e == "string" ? e : null;
}
const Rg = "#111111", Ng = 2, xE = ["rect", "ellipse"];
function SE(e) {
  const t = e.clip;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t.shape;
    if (typeof n == "string") return n;
  }
  return null;
}
function wf(e) {
  const t = e.clip;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t.cornerRadius;
    if (typeof n == "number") return n;
  }
  return 0;
}
function CE(e) {
  if (e.type !== "image") return null;
  const t = e.crop;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t, o = n.x, r = n.y, s = n.width, a = n.height;
    if (typeof o == "number" && typeof r == "number" && typeof s == "number" && typeof a == "number")
      return { x: o, y: r, width: s, height: a };
  }
  return null;
}
function jE(e) {
  return e.type !== "image" && e.type !== "svg" ? null : (j.document?.assets ?? []).find((t) => t.id === e.asset) ?? null;
}
let Nt = null, Eu = 0, un = null, Eo = [], Jt = null, ns = null;
function Z(e) {
  const t = document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function xf(e) {
  const t = document.createElement("span");
  return t.dataset.i18n = e, t.textContent = y(e), t;
}
const bt = ik();
let os = "", $o = null, js = "layers";
const kE = Ik(Z("structure-panel"), {
  document: null,
  selectedIds: [],
  query: os,
  history: $o,
  dock: js
}, {
  setQuery(e) {
    os = e, Dt();
  },
  select(e, t) {
    j.selection = t ? j.selection.includes(e) ? j.selection.filter((n) => n !== e) : [...j.selection, e] : [e], Dt(), mt(), pt(), window.matchMedia("(max-width: 720px)").matches && Ru()?.type !== "text" && Mn(!1);
  },
  toggleVisibility(e) {
    const t = j.document && Ke($e(j.document)).find((n) => n.layer.id === e)?.layer;
    t && me(t.visible === !1 ? "show layer" : "hide layer", { op: "setVisible", id: e, visible: t.visible === !1 });
  },
  toggleLocked(e) {
    const t = j.document && Ke($e(j.document)).find((n) => n.layer.id === e)?.layer;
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
    j.selection.length < 2 || me("group", { op: "group", ids: [...j.selection] });
  },
  deleteSelection() {
    ds();
  },
  undo() {
    R.undo.click();
  },
  redo() {
    R.redo.click();
  },
  showDock(e) {
    _o(e);
  },
  contextMenu(e, t, n) {
    mt(), pt(), fs(t, n);
  }
});
jy(() => R.canvas.dataset.view !== "moving" && R.canvas.dataset.view !== "loading" && !j.drag && !un && !j.editingText && !R.overlay.querySelector(".selection-marquee"));
ky(() => Ht.active);
const dn = eE(Z("context-menu-root")), R = {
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
Xv(
  R.statusChromeRoot,
  (e) => {
    _g(e);
  },
  (e) => {
    Ig(Lg, e), Uf(null);
  }
);
Jv(Z("agents-indicator-root"));
const ho = pk({
  openProject: (e) => mv(e),
  search: () => {
    Re("search", async () => {
      await ki(void 0, !0);
    });
  },
  openPageSet: (e) => {
    Je(), Re("open page set", () => u1(e));
  },
  openChanged: (e) => {
    const t = R.projectMenu.parentElement, n = R.projectMenu.contains(document.activeElement);
    t.toggleAttribute("data-open", e), R.projectAdd.setAttribute("aria-expanded", String(e)), !e && n && R.projectAdd.focus();
  }
}, document.querySelector(".project-combobox"));
R.projectAdd.addEventListener("click", () => ho.setOpen());
R.projectMenu.addEventListener("keydown", (e) => {
  e.key !== "Escape" || !R.projectMenu.parentElement.hasAttribute("data-open") || (e.preventDefault(), e.stopPropagation(), ho.setOpen(!1), R.projectAdd.focus());
});
R.projectMenu.addEventListener("focusout", (e) => {
  if (!R.projectMenu.parentElement.hasAttribute("data-open")) return;
  const t = e.relatedTarget;
  !(t instanceof Node) || R.projectMenu.contains(t) || R.projectAdd.contains(t) || ho.setOpen(!1);
});
const EE = tk(), Pg = rk();
function ks(e, t, n, o) {
  EE.request(e, t, n, o);
}
function ge(e, t = "info") {
  ry(e, t);
}
const So = { families: [], faces: [] };
let sa = null;
const zn = /* @__PURE__ */ new Map();
let Sf = "";
async function Re(e, t) {
  await Ht.enqueue({ label: e, coalesceKey: null, run: t, onError: (n) => yn(e, n) });
}
const RE = {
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
  invalidExportName: "errors.invalidExportName"
};
function Es(e) {
  const t = ag(e);
  if (t) return t;
  const n = RE[e.code];
  return n ? y(n) : `${e.message} (${e.code})`;
}
function yn(e, t) {
  Fc("ph-warning-circle", "save.needsAttention"), t instanceof rt ? ge(Es(t), "error") : ge(y("errors.unexpected", { message: String(t) }), "error");
}
Z("add-template-section").append(Z("templates-mantine-mount"));
const Pn = vk({
  project: () => j.project,
  document: () => j.document,
  say: ge,
  guard: Re,
  refresh: () => qe()
}), Zt = new nE(), Kr = new oE(R.canvasEmpty), wr = Yj({
  project: () => j.project,
  document: () => j.document,
  say: ge,
  guard: Re,
  refresh: () => qe(),
  fontsChanged: (e) => {
    ty(e.families.length);
    const t = JSON.stringify(e);
    sa !== null && sa !== t && Kr.invalidate(), sa = t, So.families = [...e.families], So.faces = [...e.faces], pt();
  }
}, Z("fonts-mantine-mount")), NE = wr.reload().catch(() => {
  sa = "";
}), Tg = bj({
  project: () => j.project,
  document: () => j.document,
  pageSet: () => {
    const e = fe.active?.group;
    return e ? { set: e.set, count: e.count } : null;
  },
  say: ge,
  guard: Re
}), Mg = Qj({
  create: async (e, t, n, o) => {
    let r = !1;
    return await Re("create", async () => {
      Hu() && (await oy(e, t, n, o, e), r = !0, await xv(e) && ge(y("projects.created", { id: e })));
    }), r;
  }
}), zc = dj({ say: ge });
lE({
  root: R.canvasEmpty,
  model: Zt,
  thumbnails: Kr,
  host: {
    create: (e) => Mg.open(e),
    open: mv,
    duplicate: jv,
    rename: Cv,
    remove: kv,
    export: (e) => {
      Re("export project", async () => {
        await Ds(e), fe.active?.id === e && j.project === e && j.document && Tg.open();
      });
    },
    fonts: () => {
      Re("fonts", () => Ls());
    },
    agents: () => {
      zc.open();
    },
    copyConfig: () => {
      zc.copyConfig();
    }
  }
});
R.agents.addEventListener("click", () => {
  bt.isOpen() && bt.close();
}, { capture: !0 });
const Bc = /* @__PURE__ */ new Map();
function Ag(e) {
  const t = Bc.get(e);
  if (t !== void 0) return t;
  try {
    return window.localStorage.getItem(e);
  } catch {
    return null;
  }
}
function Ig(e, t) {
  try {
    window.localStorage.setItem(e, t), Bc.delete(e);
  } catch {
    Bc.set(e, t);
  }
}
const Dg = "assemblash-follow-v1";
function rs() {
  return Ag(Dg) !== "off";
}
function PE(e = "settings-agents") {
  R.settingFollow.checked = rs();
  const t = hs(), n = t === "pseudo" ? "en" : t;
  R.settingLanguage.value = n, bt.open(e, { follow: rs(), language: n });
}
R.settings.addEventListener("click", () => PE());
R.settingLanguage.value = hs();
R.settingLanguage.addEventListener("change", () => {
  sb(R.settingLanguage.value);
});
nb(() => {
  Fo();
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
  e && (R.canvasImage.alt = y("canvas.previewAlt", { name: e })), j.document && (R.version.textContent = Ce(Me(j.document)), il(
    `${Ce(Math.round(j.document.canvas.width))} × ${Ce(Math.round(j.document.canvas.height))}`
  ), us());
});
R.settingFollow.addEventListener("change", () => {
  Ig(Dg, R.settingFollow.checked ? "on" : "off"), R.settingFollow.checked && Gn(!0);
});
R.settingsFontsOpen.addEventListener("click", () => {
  bt.close(), Re("fonts", () => Ls(!0));
});
const Lg = "assemblash-update-banner-v1";
async function Og() {
  let e;
  try {
    e = await uy();
  } catch {
    return;
  }
  $g(e);
}
function $g(e) {
  cy(e), R.settingUpdateCheck.checked = e.consent === "notify", ly(e.consent === null);
  const t = Ag(Lg), n = e.newer && !!e.latest && t !== e.latest;
  Uf(n && e.latest ? {
    version: e.latest,
    text: y("updates.versionAvailable", { latest: e.latest, current: e.current }),
    notesUrl: e.notesUrl ?? null
  } : null);
}
async function _g(e) {
  try {
    const t = await ny(e);
    $g(t), ge(t.consent === "notify" ? y("updates.checkOn") : y("updates.checkOff"));
  } catch (t) {
    yn(y("updates.saveChoiceFailed"), t), Og();
  }
}
R.settingUpdateCheck.addEventListener("change", () => {
  _g(R.settingUpdateCheck.checked ? "notify" : "off");
});
R.settingsForm.addEventListener("submit", (e) => {
  e.submitter?.value === "cancel" && bt.close();
});
function Ru() {
  if (!j.document || j.selection.length !== 1) return null;
  const e = j.selection[0];
  return Ke($e(j.document)).find(({ layer: t }) => t.id === e)?.layer ?? null;
}
function Xt() {
  if (!j.document) return [];
  const e = new Set(j.selection);
  return Ke($e(j.document)).map(({ layer: t }) => t).filter((t) => e.has(t.id));
}
function xr(e, t = !1) {
  const n = ca(e);
  if (n && (!t || e.protected || e.readOnly)) return n;
  if (!j.document) return null;
  const o = Ke($e(j.document));
  let r = o.find((s) => s.layer.id === e.id)?.parent;
  for (; r; ) {
    const s = o.find((i) => i.layer.id === r);
    if (!s) break;
    const a = ca(s.layer);
    if (a) return a;
    r = s.parent;
  }
  return null;
}
function dt(e) {
  return xr(e) === null;
}
function Vc() {
  if (!j.document || j.selection.length === 0) return !1;
  const e = Ke($e(j.document)), t = new Set(j.selection);
  return j.selection.every((n) => {
    const o = e.find((s) => s.layer.id === n);
    if (!o || !dt(o.layer) || !Tu(e, o.parent) || o.layer.transform.width <= 0 || o.layer.transform.height <= 0) return !1;
    let r = o.parent;
    for (; r; ) {
      if (t.has(r)) return !1;
      r = e.find((s) => s.layer.id === r)?.parent ?? null;
    }
    return !0;
  });
}
function TE(e, t) {
  let n = 0, o = { x: 0, y: 0 };
  const r = () => {
    window.clearTimeout(n), n = 0;
  };
  e.addEventListener("pointerdown", (s) => {
    s.pointerType !== "touch" && s.pointerType !== "pen" || (o = { x: s.clientX, y: s.clientY }, n = window.setTimeout(() => {
      fs(o.x, o.y), navigator.vibrate?.(20);
    }, 550));
  }), e.addEventListener("pointermove", (s) => {
    Math.hypot(s.clientX - o.x, s.clientY - o.y) > 8 && r();
  }), e.addEventListener("pointerup", r), e.addEventListener("pointercancel", r);
}
let Cf = null, Hc;
const Fg = "assemblash-pan-hint-v1";
function ME() {
  try {
    return window.sessionStorage.getItem(Fg) !== null;
  } catch {
    return !1;
  }
}
function AE() {
  window.clearTimeout(Hc), R.canvasHints.hidden = !0;
  try {
    window.sessionStorage.setItem(Fg, "panned");
  } catch {
  }
}
function IE() {
  !j.project || Cf === j.project || ME() || (Cf = j.project, R.canvasHints.hidden = !1, window.clearTimeout(Hc), Hc = window.setTimeout(() => {
    R.canvasHints.hidden = !0;
  }, 5e3));
}
let qc = 0;
async function qe() {
  if (Je(), !j.project) return;
  const e = ++qc, t = await kr(j.project);
  e !== qc || !j.project || go(t);
}
function go(e, t = !1) {
  const n = t && !j.selection.length && j.document?.id === e.id && JSON.stringify(j.document.canvas) === JSON.stringify(e.canvas) && JSON.stringify(j.document.assets) === JSON.stringify(e.assets), o = j.drag?.mode === "resize" ? j.drag : un;
  o && (e.id !== j.document?.id || Me(e) !== o.version) && Je(), e !== kf && (kf = e, Do += 1, Jf()), j.document = e, Kf(j.project, e), j.selection = j.selection.filter(
    (a) => Ke($e(e)).some(({ layer: i }) => i.id === a)
  ), R.version.textContent = Ce(Me(e)), R.canvasEmpty.hidden = !0, R.canvas.hidden = !1, R.canvasControlsRoot.hidden = !1, IE(), il(
    `${Ce(Math.round(e.canvas.width))} × ${Ce(Math.round(e.canvas.height))}`
  ), j.slots = e.slots ?? [], Jt !== null && Me(e) !== Jt && Bt();
  const r = `${j.project ?? ""}
${e.canvas.width}
${e.canvas.height}`, s = r !== Uc;
  Uc = r, us(), qg(), s ? Tn() : Gg(), Dt(), mt(), n || pt(), zg();
}
function zg() {
  DE().catch((e) => yn("presets", e)), KE().catch((e) => yn("history", e));
}
let Wc = 0;
async function DE() {
  if (!j.project) return;
  const e = ++Wc, t = await yy(j.project);
  e === Wc && (j.presets = t);
}
const LE = 110, Bg = 96, OE = 96;
let zt = null, Rn = 0, ir = 0, Vg = 1, ss = { x: 0, y: 0 }, Nu = null, tr = null, Uc = null;
function $t() {
  R.canvas.dataset.view = zt !== null || ir !== 0 ? "moving" : vi.pendingKey !== null || qn.pendingKey !== null ? "loading" : "settled";
}
const vi = new lg({ onIdle: $t }), qn = new lg({ onIdle: $t });
let jf = 0, Pu = null, Do = 0, kf = null, as = !1, Ef = null, Ro = null, No = null;
async function Hg() {
  await Promise.all([vi.idle(), qn.idle()]);
}
function qg() {
  if (!j.project || !j.document) return;
  const e = j.project, t = Me(j.document), n = Do, o = Or();
  Pu = o, jf += 1, vi.request(`${e}
${t}
${o}
${jf}`, async (r) => {
    let s;
    try {
      s = await To(Xr(e, t, o, { encode: "fast" }), r);
    } catch (l) {
      !r.aborted && !Gf(l) && yn("preview", l);
      return;
    }
    const a = j.document;
    if (r.aborted || j.project !== e || !a || Do !== n) {
      URL.revokeObjectURL(s);
      return;
    }
    const i = R.canvasImage.src;
    R.canvasImage.src = s, i.startsWith("blob:") && URL.revokeObjectURL(i), Ro = { project: e, revision: n, scale: o }, !j.drag && (Jt === null || t >= Jt) && Bt(), R.canvasImage.dataset.previewName = a.name ?? e, R.canvasImage.alt = y("canvas.previewAlt", { name: a.name ?? e }), No && !Ug() && bi(), Kg(), yE();
  }), $t();
}
function $E() {
  !j.document || Or() === Pu || qg();
}
function yi() {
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
function Rs(e = yi()) {
  if (!j.document) return 1;
  const t = Math.max(1, R.stageViewport.clientWidth - e.left - e.right), n = Math.max(1, R.stageViewport.clientHeight - e.top - e.bottom);
  return Math.min(
    t / j.document.canvas.width,
    n / j.document.canvas.height,
    1
  );
}
function Ns() {
  return j.zoom ?? Rs();
}
function Or() {
  if (!j.document) return 1;
  const e = Math.max(1, window.devicePixelRatio || 1);
  return Pj(j.document.canvas, Ns() * e);
}
function Wg() {
  return Vg * (window.devicePixelRatio || 1);
}
function Ug() {
  return !as || !j.document || R.canvas.hidden ? !1 : Tj(Or(), Wg());
}
function bi() {
  const e = No;
  No = null, e && (e.image.remove(), URL.revokeObjectURL(e.url));
}
function Kg() {
  const e = No;
  if (!e) return;
  const t = j.document !== null && e.project === j.project && e.revision === Do, n = Ro !== null && Ro.project === e.project && Ro.revision === e.revision;
  e.image.hidden = !(t || n);
}
function Rf() {
  as && (as = !1, console.warn("the engine does not render preview regions; the editor shows the whole-canvas preview only"), bi());
}
function Gg() {
  if (!j.project || !j.document || R.canvas.hidden || !Ug()) {
    qn.cancel();
    const d = j.document ? Or() : 0;
    (!as || !j.document || R.canvas.hidden || Ro !== null && Ro.scale >= d) && bi(), $t();
    return;
  }
  const e = j.project, t = { width: j.document.canvas.width, height: j.document.canvas.height }, n = Me(j.document), o = Do, r = window.devicePixelRatio || 1, s = Wg(), a = Mj(t, sv(R.canvas), ls()), i = a && Aj(t, a, s, Math.round(OE * r));
  if (!a || !i) {
    qn.cancel(), $t();
    return;
  }
  const l = No;
  if (l && l.project === e && l.revision === o && Math.abs(l.region.scale - i.scale) <= i.scale * 1e-9 && Ij(l.region, a, t, 0.5 / i.scale)) {
    qn.cancel(), $t();
    return;
  }
  const u = [e, o, i.scale, i.x, i.y, i.w, i.h].join(`
`);
  if (u === Ef) {
    qn.cancel(), $t();
    return;
  }
  qn.request(u, async (d) => {
    let m;
    try {
      const w = await ms(
        Xr(e, n, i.scale, { region: i, encode: "fast" }),
        d
      ), C = Oj(new Uint8Array(await w.slice(0, 24).arrayBuffer()));
      if (C && !af(C, i.pixels)) {
        Rf();
        return;
      }
      m = URL.createObjectURL(w);
    } catch (w) {
      if (d.aborted || Gf(w)) return;
      w instanceof rt && w.code === "previewTooLarge" ? Ef = u : yn("preview", w);
      return;
    }
    const f = document.createElement("img");
    f.id = "canvas-region", f.alt = "", f.draggable = !1, f.src = m;
    const h = await f.decode().then(() => !0, () => !1), g = d.aborted || j.project !== e || !j.document || Do !== o, v = h && af({ width: f.naturalWidth, height: f.naturalHeight }, i.pixels);
    if (h && !v && Rf(), g || !v) {
      URL.revokeObjectURL(m);
      return;
    }
    f.style.left = `${i.x / t.width * 100}%`, f.style.top = `${i.y / t.height * 100}%`, f.style.width = `${i.w / t.width * 100}%`, f.style.height = `${i.h / t.height * 100}%`, f.dataset.version = String(n), f.dataset.scale = String(i.scale), f.dataset.region = [i.x, i.y, i.w, i.h].join(",");
    const b = No;
    No = { project: e, revision: o, region: i, url: m, image: f }, Kg(), R.canvasImage.after(f), b && (b.image.remove(), URL.revokeObjectURL(b.url));
  }), $t();
}
function _E() {
  $E(), Gg();
}
function Dt() {
  kE.setSnapshot({
    document: j.document,
    selectedIds: j.selection,
    query: os,
    history: $o,
    dock: js,
    thumbnails: FE()
  });
}
let Nf = null, Pf = null;
function FE() {
  return j.project !== Nf && (Nf = j.project, Ey(j.project)), !j.project || !j.document || (j.document !== Pf && (Pf = j.document, Jf()), Ke($e(j.document)).length > Ry) ? null : {
    project: j.project,
    version: Me(j.document),
    canvas: { width: j.document.canvas.width, height: j.document.canvas.height }
  };
}
function is(e, t) {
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
  return is(e, t);
}
function mt() {
  if (R.overlay.replaceChildren(), !j.document) return;
  const { width: e, height: t } = j.document.canvas, n = Ke($e(j.document)), o = n.flatMap(({ layer: l, parent: u }) => {
    const d = Tu(n, u);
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
      d.shiftKey || d.ctrlKey || d.metaKey ? j.selection = j.selection.includes(l.layer.id) ? j.selection.filter((m) => m !== l.layer.id) : [...j.selection, l.layer.id] : j.selection.includes(l.layer.id) || (j.selection = [l.layer.id]), Dt(), pt(), mt();
    }), u.addEventListener("dblclick", (d) => {
      d.stopPropagation(), l.layer.type === "text" && Sr(l.layer);
    }), u.addEventListener("contextmenu", (d) => {
      d.preventDefault(), j.selection.includes(l.layer.id) || (j.selection = [l.layer.id]), Dt(), pt(), mt(), fs(d.clientX, d.clientY);
    }), TE(u), R.overlay.append(u);
  }
  const r = o.filter(({ layer: l }) => j.selection.includes(l.id));
  if (r.length === 0) return;
  ev(r.map(({ layer: l }) => l.id));
  const s = r.length === 1 ? {
    x: r[0].x,
    y: r[0].y,
    width: r[0].width,
    height: r[0].height
  } : yu(r.map((l) => ({
    x: l.x,
    y: l.y,
    width: l.width,
    height: l.height,
    rotation: l.layer.transform.rotation ?? 0
  }))), a = document.createElement("div");
  if (a.className = "handle-box", a.style.left = `${s.x / e * 100}%`, a.style.top = `${s.y / t * 100}%`, a.style.width = `${s.width / e * 100}%`, a.style.height = `${s.height / t * 100}%`, a.style.transformOrigin = "center", r.length === 1 && (a.style.transform = `rotate(${r[0]?.layer.transform.rotation ?? 0}deg)`), a.dataset.ids = j.selection.join(","), a.addEventListener("contextmenu", (l) => {
    l.preventDefault(), l.stopPropagation(), fs(l.clientX, l.clientY);
  }), r.every(({ layer: l }) => dt(l))) {
    a.addEventListener("pointerdown", (u) => ic(u, r, s, "move")), a.addEventListener("dblclick", (u) => {
      u.stopPropagation();
      const d = r.length === 1 && r[0]?.layer.type === "text" ? r[0].layer : null;
      d && Sr(d);
    }), Vc() || (a.title = y("canvas.resizeUnavailable"));
    for (const u of Vc() ? ["nw", "n", "ne", "e", "se", "s", "sw", "w"] : []) {
      const d = document.createElement("button");
      d.type = "button", d.className = `resize-handle handle-${u}`, d.dataset.handle = u, d.dataset.resizeHandle = u, d.setAttribute("aria-label", y("canvas.resizeHandle", { handle: u })), d.title = y("canvas.resizeHelp"), d.setAttribute("aria-description", d.title), d.dataset.i18nAttr = "title:canvas.resizeHelp;aria-description:canvas.resizeHelp", d.addEventListener("pointerdown", (m) => {
        m.stopPropagation(), ic(m, r, s, "resize", u);
      }), a.append(d);
    }
    const l = document.createElement("button");
    l.type = "button", l.className = "rotation-handle", l.setAttribute("aria-label", y("canvas.rotateSelection")), l.dataset.i18nAttr = "aria-label:canvas.rotateSelection", l.innerHTML = '<i class="ph ph-arrow-clockwise" aria-hidden="true"></i>', l.addEventListener("pointerdown", (u) => {
      u.stopPropagation(), ic(u, r, s, "rotate");
    }), a.append(l);
  } else
    a.classList.add("guarded"), a.title = r.map(({ layer: l }) => xr(l)).filter(Boolean).join("; ");
  R.overlay.append(a);
}
function zE(e) {
  if (!j.document) return;
  const t = j.document.canvas, n = document.createElement("form");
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
  Se.push(gt(o, {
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
  })), Se.push(gt(r, {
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
  const l = n.querySelector("#canvas-transparent-mount"), u = n.querySelector("#canvas-size-anchor-grid"), d = n.querySelector(".canvas-anchor-fieldset"), m = n.querySelector("#canvas-apply-mount");
  let f = t.background ?? "#ffffff", h = t.backgroundImage ?? null, g = t.background == null, v = "top-left";
  aa(
    n.querySelector("#canvas-background-paint"),
    "canvas-background",
    y("common.background"),
    f,
    !1,
    (T) => {
      f = T, g = !1, C(), E();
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
  let w = Ur(l, b());
  Se.push(() => w());
  function C() {
    ml(() => {
      w(), w = Ur(l, b());
    });
  }
  const S = Yk(u, v, !0, (T) => {
    v = T, E();
  });
  Se.push(S.destroy), Se.push(Uk(n.querySelector("#canvas-background-image-mount"), {
    assets: j.document.assets ?? [],
    value: h,
    onChange(T) {
      h = T, me(T ? "set canvas background image" : "clear canvas background image", T ? { op: "updateCanvas", backgroundImage: T } : { op: "updateCanvas", clearBackgroundImage: !0 });
    },
    onUpload(T) {
      const D = j.project;
      D && Re("upload canvas background image", async () => {
        const x = await rl(D, T), M = {
          op: "updateCanvas",
          backgroundImage: { asset: x.asset.id, fit: h?.fit ?? "fill" }
        }, O = await fo(D, M, x.version);
        ge(y("status.editDone", { version: O.version })), O.document ? go(O.document) : await qe();
      });
    }
  })), Se.push(ut(m, {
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
  const k = () => !!(s && a && (Number(s.value) !== t.width || Number(a.value) !== t.height));
  function E() {
    if (!(!s || !a || !i)) {
      for (const T of [s, a])
        T.setCustomValidity(Number.isFinite(T.valueAsNumber) && T.valueAsNumber > 0 ? "" : y("canvas.invalidDimension"));
      d.disabled = !k(), S.setState(v, !k()), i.disabled = !k() && Tf(g ? null : f, t.background ?? null);
    }
  }
  n.addEventListener("input", E), n.addEventListener("change", E), n.addEventListener("submit", (T) => {
    if (T.preventDefault(), E(), !i || i.disabled || !n.reportValidity() || !s || !a) return;
    const D = g ? null : f, x = {
      op: "updateCanvas",
      ...k() ? { width: Number(s.value), height: Number(a.value), anchor: v } : {},
      ...Tf(D, t.background ?? null) ? {} : { background: D }
    };
    i.disabled = !0, me("update canvas", x);
  }), E(), e.append(n);
}
function cs(e, t) {
  const n = mE(
    e,
    t,
    !["Clip and mirror", "Appearance", "Effects", "Presets", "Slots"].includes(t)
  );
  return Xg.push(n.destroy), n.body;
}
const Yg = [], Se = [], Xg = [];
let Kn = 0;
function aa(e, t, n, o, r, s, a, i, l = !1) {
  Se.push(Ok(e, { id: t, label: n, value: o, disabled: r, onCommit: s, className: a, clear: i, compact: l }));
}
function Tf(e, t) {
  return JSON.stringify(e) === JSON.stringify(t);
}
function Mf(e, t) {
  const n = Uj({ store: () => So }, (o) => {
    me("change font", { op: "update", id: e.id, fontFamily: o });
  });
  return Yg.push(n), n.setFamily(e.fontFamily), n.setDisabled(t), n;
}
let Af = "";
function BE(e) {
  const t = e.map((n) => n.id).join(",");
  t !== Af && e.length === 1 && e[0]?.type === "text" && (_o("properties"), window.matchMedia("(max-width: 720px)").matches && !cr() && Mn(!0)), Af = t;
}
function pt() {
  ml(VE);
}
function VE() {
  for (const x of Yg.splice(0)) x.destroy();
  for (const x of Se.splice(0)) x();
  for (const x of Xg.splice(0)) x();
  Lc(R.inspector), Lc(R.advancedInspector), R.inspector.replaceChildren(), R.advancedInspector.replaceChildren();
  let e = R.advancedInspector;
  const t = (x) => (e = cs(R.advancedInspector, x), e), n = Xt(), o = n.length === 1 ? n[0] ?? null : null;
  BE(n);
  const r = n.map((x) => x.id).join(",");
  if (r !== Sf && (zn.clear(), Sf = r), R.deleteLayer.disabled = n.length === 0 || n.some((x) => !dt(x)), R.groupLayers.disabled = n.length < 2 || n.some((x) => !dt(x)), Ou(n), R.inspector.hidden = n.length === 0, n.length === 0) {
    const x = document.createElement("p");
    if (x.className = "empty-panel-copy", x.dataset.i18n = j.document ? "editor.setCanvasHint" : "editor.openProjectHint", x.textContent = y(j.document ? "editor.setCanvasHint" : "editor.openProjectHint"), e.append(x), j.document) {
      const M = cs(R.advancedInspector, "Canvas");
      zE(M);
    }
    return;
  }
  const s = n.some((x) => !dt(x));
  let a = 0;
  const i = (x, M, O, _ = s, B = "toolbar-action", F, L = !1) => {
    const V = document.createElement("span");
    return V.className = "inspector-button-host", V.style.display = "contents", Se.push(ut(V, {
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
    x.className = "toolbar-field toolbar-font", x.append(xf("editor.fontFamily")), x.firstElementChild?.classList.add("sr-only");
    const M = Mf(o, s);
    x.append(M.root), R.inspector.append(x);
    const O = document.createElement("span");
    O.className = "toolbar-field toolbar-number", Se.push(gt(O, {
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
        me("change font size", {
          op: "update",
          id: o.id,
          fontSize: Number(F)
        });
      }
    })), R.inspector.append(O);
    const _ = document.createElement("div");
    _.className = "toolbar-paint", aa(
      _,
      "text-color",
      y("editor.textColour"),
      o.color ?? "#000000",
      s,
      (F) => {
        me("change colour", { op: "update", id: o.id, color: F });
      },
      "toolbar-colour",
      void 0,
      !0
    ), R.inspector.append(_);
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
        me(`align text ${F}`, { op: "update", id: o.id, align: F });
      }, s, "icon-button toolbar-icon", (N) => {
        const P = (o.align ?? "left") === F;
        N.dataset.textAlign = F, N.classList.toggle("selected", P), N.setAttribute("aria-pressed", String(P));
      }, !0);
      R.inspector.append(A);
    }
    const B = document.createElement("span");
    B.className = "toolbar-divider", R.inspector.append(B);
  } else {
    const x = document.createElement("span");
    x.className = "selection-label", n.length === 1 ? x.textContent = o?.type ?? y("editor.layerGeneric") : (x.dataset.i18nCount = "editor.layerCount", x.dataset.count = String(n.length), x.textContent = St("editor.layerCount", n.length)), R.inspector.append(x);
  }
  const l = n.map((x) => x.id);
  if (R.inspector.append(
    i("editor.centreHorizontally", "ph-align-center-horizontal", () => {
      me("centre horizontally", { op: "centerOnCanvas", ids: l, axis: "horizontal" });
    }, s, "toolbar-action toolbar-compact"),
    i("editor.centreVertically", "ph-align-center-vertical", () => {
      me("centre vertically", { op: "centerOnCanvas", ids: l, axis: "vertical" });
    }, s, "toolbar-action toolbar-compact"),
    i("position.title", "ph-bounding-box", () => io(), !1, "toolbar-action position-button")
  ), l.length > 1 && R.inspector.append(i("layers.groupButton", "ph-stack", () => {
    me("group", { op: "group", ids: l });
  })), R.inspector.append(i("editor.duplicate", "ph-copy", () => {
    Mt("duplicate", l.map((x) => ({ op: "duplicate", id: x })));
  })), !o) {
    const x = document.createElement("p");
    x.className = "empty-panel-copy";
    const M = n.filter((_) => _.type === "text"), O = M.length > 1 && new Set(M.map((_) => _.fontFamily)).size > 1;
    x.dataset.i18n = O ? "properties.mixedFonts" : "editor.selectionCountHint", x.textContent = O ? y("properties.mixedFonts") : y("editor.selectionCountHint", { count: n.length }), e.append(x);
    return;
  }
  const u = xr(o);
  if (u) {
    const x = document.createElement("p");
    x.className = "guarded-note", x.textContent = u, e.append(x);
  }
  const d = (x, M, O, _ = "number", B, F, L = !1) => {
    const V = document.createElement("div");
    V.className = "field", Se.push(gt(V, {
      id: F ?? `field-${x.replaceAll(".", "-")}`,
      label: () => y(x),
      value: M,
      type: _,
      className: F,
      disabled: u !== null || L,
      list: B,
      onCommit(A) {
        if (A === M) return;
        const N = O(A);
        N && me(`change ${y(x)}`, N);
      }
    })), e.append(V);
  }, m = (x, M, O, _, B, F = !1) => {
    const L = document.createElement("div");
    L.className = "field", Se.push(gt(L, {
      id: M,
      label: () => y(x),
      value: O,
      className: M,
      disabled: u !== null || F,
      options: _,
      onCommit: B
    })), e.append(L);
  }, f = (x, M, O, _, B) => {
    const F = document.createElement("div");
    F.className = "field paint-field", aa(
      F,
      M,
      y(x),
      O,
      u !== null,
      (L) => {
        me(`change ${y(x)}`, _(L));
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
    x.style.display = "contents", Se.push(ut(x, {
      id: "edit-layer-text",
      label: () => y("canvas.editText"),
      icon: "ph-pencil-simple",
      className: "wide-action edit-text-button",
      disabled: u !== null,
      onClick: () => Sr(o)
    })), e.append(x);
    const M = So.families.includes(o.fontFamily), O = document.createElement("div");
    O.className = "current-font-summary";
    const _ = document.createElement("strong");
    _.className = "current-font-family", _.textContent = o.fontFamily;
    const B = document.createElement("span");
    if (B.className = "current-font-face", B.textContent = `${o.fontWeight ?? 400} · ${o.fontStyle ?? "normal"} · ${o.fontSize} px`, O.append(_, B), M) {
      const I = document.createElement("span");
      I.className = "current-font-specimen";
      const z = So.faces.find(
        (H) => H.family === o.fontFamily && H.weight === (o.fontWeight ?? 400) && H.style === (o.fontStyle ?? "normal")
      );
      if (z)
        dg(I, z);
      else {
        const H = document.createElement("span");
        H.className = "font-specimen-status", H.textContent = y("fonts.previewUnavailable"), I.append(H);
      }
      O.append(I);
    } else {
      const I = document.createElement("p");
      I.className = "current-font-status", I.dataset.i18n = "properties.fontMissing", I.textContent = y("properties.fontMissing");
      const z = document.createElement("span");
      z.style.display = "contents", Se.push(ut(z, {
        id: "install-fonts",
        label: () => y("fonts.installFonts"),
        className: "small",
        onClick: () => {
          Re("fonts", () => Ls(!0));
        }
      })), O.append(I, z);
    }
    e.append(O);
    const F = document.createElement("label");
    F.className = "field", F.append(xf("properties.font"));
    const L = Mf(o, u !== null);
    F.append(L.root), e.append(F), d("properties.fontSize", String(o.fontSize), (I) => ({ op: "update", id: o.id, fontSize: Number(I) })), d("properties.lineHeight", String(o.lineHeight ?? 1.2), (I) => ({ op: "update", id: o.id, lineHeight: Number(I) })), d("properties.paragraphSpacing", String(o.paragraphSpacing ?? 0), (I) => ({ op: "update", id: o.id, paragraphSpacing: Number(I) }));
    const V = fg(o.fontFamily, So.faces);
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
          me("change Weight", { op: "update", id: o.id, fontWeight: Number(q) });
        }
      );
    } else
      d("properties.weight", String(o.fontWeight ?? 400), (I) => ({ op: "update", id: o.id, fontWeight: Number(I) }));
    d("properties.letterSpacing", String(o.letterSpacing ?? 0), (I) => ({ op: "update", id: o.id, letterSpacing: Number(I) }));
    const A = o.fontStyle ?? "normal", N = o.fontWeight ?? 400, P = V.filter((I) => I.weight === N).map((I) => I.style === "oblique" ? "italic" : I.style), $ = V.length ? [.../* @__PURE__ */ new Set([...P, A])] : [A];
    if (m(
      "properties.style",
      "font-style",
      o.fontStyle ?? "normal",
      $.map((I) => ({ value: I, label: I })),
      (I) => {
        me("change font style", { op: "update", id: o.id, fontStyle: I });
      }
    ), m(
      "properties.verticalAlign",
      "vertical-align",
      o.verticalAlign ?? "top",
      ["top", "middle", "bottom"].map((I) => ({ value: I, label: I })),
      (I) => {
        me("change vertical align", { op: "update", id: o.id, verticalAlign: I });
      }
    ), f(
      "properties.colour",
      "text-fill",
      o.color ?? "#000000",
      (I) => ({ op: "update", id: o.id, color: I })
    ), f(
      "properties.strokeColour",
      "text-stroke",
      o.stroke?.color ?? "#000000",
      (I) => ({ op: "update", id: o.id, stroke: { color: I, width: o.stroke?.width ?? 1 } }),
      { className: "text-stroke-none", disabled: !o.stroke, onClear: () => {
        me("clear text stroke", { op: "update", id: o.id, stroke: null });
      } }
    ), d("properties.strokeWidth", String(o.stroke?.width ?? 1), (I) => ({ op: "update", id: o.id, stroke: { color: o.stroke?.color ?? "#000000", width: Number(I) } })), j.project && j.document) {
      const I = Lf(j.project, j.document, o), z = document.createElement("div");
      e.append(z), Se.push(Hk(z, {
        capture: I,
        layer: o,
        drafts: _c,
        disabled: u !== null,
        fonts: { store: () => So },
        submit: YE,
        reload: async () => {
          const H = await Ht.outcome("reload runs", async () => {
            if (j.project !== I.project || j.document?.id !== I.document) throw new Error(y("runs.notSent"));
            const q = await kr(I.project);
            if (j.project !== I.project || j.document?.id !== I.document) throw new Error(y("runs.notSent"));
            const G = Ke($e(q)).find((re) => re.layer.id === I.layer)?.layer;
            if (!G || G.type !== "text") throw new Error(y("runs.notSent"));
            _c.set(wu(I), Cg(Lf(I.project, q, G))), go(q);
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
    B.className = "field", Se.push(gt(B, {
      id: _,
      label: () => y(x),
      value: M,
      type: "number",
      className: _,
      disabled: u !== null,
      onCommit(F) {
        const L = O(F);
        L && me(`change ${y(x)}`, L);
      }
    })), h.append(B);
  }, v = o.transform;
  if (g("properties.x", String(v.x), (x) => If(o, Number(x), v.y)), g("properties.y", String(v.y), (x) => If(o, v.x, Number(x))), g("properties.width", String(v.width), (x) => Df(o, Number(x), v.height)), g("properties.height", String(v.height), (x) => Df(o, v.width, Number(x))), g("properties.rotation", String(v.rotation ?? 0), (x) => ({ op: "rotate", id: o.id, degrees: Number(x) })), g("properties.opacity", String(o.opacity ?? 1), (x) => ({ op: "update", id: o.id, opacity: Number(x) })), e.append(h), (o.type === "image" || o.type === "svg") && (e = t("Media"), m(
    "properties.fit",
    "layer-fit",
    o.fit ?? "fill",
    Ny.map((x) => ({ value: x, label: x })),
    (x) => {
      me("change fit", { op: "update", id: o.id, fit: x });
    }
  ), o.type === "image")) {
    const x = CE(o), M = jE(o), O = M?.width ?? null, _ = M?.height ?? null, B = typeof O == "number" && O > 0 && typeof _ == "number" && _ > 0, F = document.createElement("p");
    F.className = "hint";
    const L = B ? "canvas.cropAvailableHint" : "canvas.cropUnavailableHint";
    F.dataset.i18n = L, F.textContent = y(L), e.append(F);
    const V = x ?? { x: 0, y: 0, width: O ?? 0, height: _ ?? 0 }, A = (I, z, H, q) => {
      d(I, String(H), (G) => q(Number(G)), "number", void 0, z, !B);
    }, N = (I) => !Number.isFinite(I.x) || !Number.isFinite(I.y) || !(I.width > 0) || !(I.height > 0) ? null : { op: "update", id: o.id, crop: I };
    A("canvas.cropX", "crop-x", V.x, (I) => N({ ...V, x: I })), A("canvas.cropY", "crop-y", V.y, (I) => N({ ...V, y: I })), A("canvas.cropWidth", "crop-width", V.width, (I) => N({ ...V, width: I })), A("canvas.cropHeight", "crop-height", V.height, (I) => N({ ...V, height: I }));
    const P = document.createElement("div");
    P.className = "field";
    const $ = document.createElement("span");
    $.style.display = "contents", Se.push(ut($, {
      id: "clear-image-crop",
      label: () => y("canvas.clearCrop"),
      title: () => y("canvas.wholeImage"),
      className: "small crop-clear",
      disabled: u !== null || x === null,
      onClick: () => {
        me("clear crop", { op: "update", id: o.id, crop: null });
      }
    })), P.append($), e.append(P);
  }
  const b = dy(o);
  if (b) {
    e = t("Generated");
    const x = document.createElement("p");
    if (x.className = "hint", x.dataset.i18n = "generated.inspectorHint", x.textContent = y("generated.inspectorHint"), e.append(x), b.kind === "chart") {
      const _ = typeof b.spec.type == "string" ? b.spec.type : "bar";
      m(
        "generated.chartType",
        "generated-layer-chart-type",
        _,
        qf.map((B) => ({ value: B, label: y(yg[B]) })),
        (B) => {
          B !== _ && Re("change chart type", async () => {
            if (!j.project || !j.document) return;
            const F = await Ju(
              j.project,
              o.id,
              { chartType: B },
              Me(j.document)
            );
            ge(y("generated.regeneratedVersion", { version: F.version })), await qe();
          });
        }
      );
    }
    const M = document.createElement("div");
    M.className = "field";
    const O = document.createElement("span");
    O.style.display = "contents", Se.push(ut(O, {
      id: "generated-layer-replace-spec",
      label: () => y("generated.replaceSpec"),
      title: () => y("generated.replaceSpecTitle"),
      className: "small",
      disabled: u !== null,
      onClick: () => Pg.replace(b.kind, b.spec, (_) => yv("replace generated spec", async () => {
        if (!j.project || !j.document || !("spec" in _)) return;
        const B = await Ju(
          j.project,
          o.id,
          { spec: _.spec },
          Me(j.document)
        );
        ge(y("generated.regeneratedVersion", { version: B.version })), await qe();
      }))
    })), M.append(O), e.append(M);
  }
  if (o.type === "shape") {
    e = t("Shape");
    const x = sl(o), M = o.stroke?.color ?? Rg, O = o.stroke?.width ?? Ng, _ = (I, z, H, q, G, re) => {
      const se = document.createElement("div");
      se.className = "field shape-field";
      const te = document.createElement("span");
      te.dataset.i18n = I, te.textContent = y(I);
      const Q = document.createElement("span");
      Q.className = "shape-paint", aa(
        Q,
        z,
        y(I),
        H,
        u !== null,
        (pe) => {
          me(`change ${y(I)}`, G(pe));
        },
        z,
        {
          label: y("canvas.none"),
          className: `small ${z}-none`,
          title: y("canvas.removeColor", { label: y(I).toLowerCase() }),
          disabled: !q,
          onClear: () => {
            me(`clear ${y(I)}`, re());
          }
        }
      ), q || (Q.title = y("canvas.noColor", { label: y(I).toLowerCase() })), se.append(te, Q), e.append(se);
    };
    _(
      "properties.fill",
      "shape-fill",
      o.fill ?? ku,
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
    ), d(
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
    ), x === "rect" && d(
      "properties.cornerRadius",
      String(fy(o)),
      (I) => ({ op: "update", id: o.id, cornerRadius: Number(I) }),
      "number",
      void 0,
      "shape-corner-radius"
    );
    const B = (I, z) => {
      const H = zn.get(z);
      if (!H) return;
      const q = document.createElement("span");
      q.className = `control-error ${z}-note`, q.textContent = H, I.append(q);
    }, F = (I) => (z) => {
      zn.set(
        I,
        z instanceof rt ? Es(z) : String(z)
      ), pt();
    }, L = document.createElement("div");
    L.className = "field shape-field shape-path";
    const V = o.shape, A = x === "path" && typeof V.d == "string" ? V.d : "";
    Se.push(gt(L, {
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
        !z || z === A || (zn.delete("path-d"), me("set path data", {
          op: "update",
          id: o.id,
          shape: { kind: "path", d: z }
        }, F("path-d")));
      }
    })), B(L, "path-d"), e.append(L);
    const N = document.createElement("div");
    N.className = "field shape-field shape-dash-row";
    const P = (o.stroke?.dashArray ?? []).join(", ");
    Se.push(gt(N, {
      id: "shape-dash",
      label: () => y("canvas.dashPattern"),
      type: "text",
      value: P,
      className: "shape-dash",
      placeholder: y("canvas.dashExample"),
      disabled: u !== null,
      onCommit: (I) => {
        const z = I.trim();
        zn.delete("dash");
        const H = z ? z.split(",").map((G) => Number(G.trim())) : [];
        if (H.some((G) => !Number.isFinite(G) || G <= 0)) {
          zn.set("dash", y("canvas.dashPositiveError")), pt();
          return;
        }
        if (H.length > Zu) {
          zn.set("dash", y("canvas.dashMaxError", { count: Zu })), pt();
          return;
        }
        const q = {
          ...o.stroke ?? { color: M, width: O },
          dashArray: H.length ? H : null
        };
        me("change dash pattern", { op: "update", id: o.id, stroke: q }, F("dash"));
      }
    })), B(N, "dash"), e.append(N);
    const $ = (I, z, H, q) => {
      const G = o.stroke?.[H], re = typeof G == "string" ? G : null, se = re && !q.includes(re) ? [...q, re] : [...q];
      m(I, z, re ?? q[0] ?? "", se.map((te) => ({ value: te, label: te })), (te) => {
        const Q = {
          ...o.stroke ?? { color: M, width: O },
          [H]: te
        };
        me(`change ${y(I).toLowerCase()}`, { op: "update", id: o.id, stroke: Q });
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
            me(`change ${y(z).toLowerCase()}`, {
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
  const w = SE(o), C = [...xE];
  w && !C.includes(w) && C.push(w), m("properties.clip", "clip-shape", w ?? "none", ["none", ...C].map((x) => ({ value: x, label: x })), (x) => {
    if (x === (w ?? "none")) return;
    const M = x === "none" ? null : x === "rect" ? { shape: "rect", cornerRadius: wf(o) } : { shape: x };
    me("change clip", { op: "update", id: o.id, clip: M });
  }), w === "rect" && d(
    "properties.clipRadius",
    String(wf(o)),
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
  const k = (x, M, O, _) => {
    const B = document.createElement("div");
    B.className = "field checkbox", Se.push(Ur(B, {
      id: M,
      label: () => y(x),
      checked: _,
      disabled: u !== null,
      className: M,
      onChange: (F) => {
        me(y(x).toLowerCase(), { op: "update", id: o.id, [O]: F });
      }
    })), S.append(B);
  };
  k("properties.flipHorizontal", "flip-horizontal", "flipHorizontal", o.transform.flipHorizontal ?? !1), k("properties.flipVertical", "flip-vertical", "flipVertical", o.transform.flipVertical ?? !1), e.append(S), e = t("Appearance"), m(
    "properties.blendMode",
    "blend-mode",
    o.blendMode ?? "normal",
    Py.map((x) => ({ value: x, label: x })),
    (x) => {
      me("change blend mode", { op: "update", id: o.id, blendMode: x });
    }
  ), HE(R.advancedInspector, o, u !== null), qE(R.advancedInspector, o, u !== null), WE(R.advancedInspector, o);
  const E = document.createElement("div");
  E.className = "property-flags";
  const T = document.createElement("div");
  T.className = "field checkbox", Se.push(Ur(T, {
    id: "layer-visible",
    label: () => y("properties.visible"),
    checked: o.visible ?? !0,
    disabled: u !== null,
    onChange: (x) => {
      me("show/hide", { op: "setVisible", id: o.id, visible: x });
    }
  }));
  const D = document.createElement("div");
  D.className = "field checkbox", Se.push(Ur(D, {
    id: "layer-locked",
    label: () => y("properties.locked"),
    checked: o.locked ?? !1,
    disabled: xr(o, !0) !== null,
    onChange: (x) => {
      me(x ? "lock layer" : "unlock layer", { op: "setLocked", id: o.id, locked: x });
    }
  })), E.append(T, D), e.append(E);
}
function ac(e) {
  return e === "hueRotate" ? y("effects.hueRotate") : e === "invert" ? y("effects.invert") : e.replace(/([A-Z])/g, " $1").replace(/^./, (t) => t.toUpperCase());
}
function HE(e, t, n) {
  const o = t.effects ?? [], r = cs(e, "Effects"), s = (d) => {
    me("effects", { op: "update", id: t.id, effects: d });
  };
  for (const [d, m] of o.entries()) {
    const f = document.createElement("div");
    f.className = "effect-row", f.dataset.effect = m.type;
    const h = document.createElement("span");
    h.className = "effect-name", h.textContent = ac(m.type), (m.type === "hueRotate" || m.type === "invert") && (h.dataset.i18n = `effects.${m.type}`), f.append(h);
    const g = hy(m);
    g.length > 1 && f.classList.add("multi");
    const v = (C) => {
      const S = document.createElement("span");
      S.className = "effect-input-host";
      const k = `effect-${t.id}-${d}-${C.name}`;
      return Se.push(gt(S, {
        id: k,
        label: () => `${ac(m.type)} ${C.name === "degrees" ? y("effects.degrees") : m.type === "invert" && C.name === "amount" ? y("effects.amount") : C.name}`,
        value: String(C.value),
        type: C.kind === "color" ? "text" : "number",
        step: C.kind === "number" ? C.name === "degrees" ? "1" : "0.05" : void 0,
        disabled: n,
        onMount: (E) => {
          E.dataset.field = C.name;
        },
        onCommit: (E) => {
          const T = C.kind === "color" ? E.trim() : Number(E);
          typeof T == "number" && !Number.isFinite(T) || T !== C.value && s(o.map((D, x) => x === d ? { ...D, [C.name]: T } : D));
        }
      })), S;
    };
    if (g.length === 1 && g[0])
      f.append(v(g[0]));
    else if (g.length > 1) {
      const C = document.createElement("span");
      C.className = "effect-fields";
      for (const S of g) {
        const k = document.createElement("label");
        k.className = "effect-field";
        const E = document.createElement("span");
        E.textContent = S.name, k.append(E, v(S)), C.append(k);
      }
      f.append(C);
    }
    const b = (C) => {
      const S = [...o], k = S[d], E = S[C];
      !k || !E || (S[d] = E, S[C] = k, s(S));
    }, w = (C, S, k, E, T) => {
      const D = document.createElement("span");
      return D.style.display = "contents", Se.push(ut(D, {
        id: `effect-action-${t.id}-${d}-${C}`,
        className: C,
        label: S,
        title: S,
        icon: k,
        disabled: E,
        onClick: T
      })), D;
    };
    f.append(
      w("small effect-up", y("effects.moveUp", { effect: m.type }), "ph-arrow-up", n || d === 0, () => b(d - 1)),
      w("small effect-down", y("effects.moveDown", { effect: m.type }), "ph-arrow-down", n || d === o.length - 1, () => b(d + 1)),
      w("small effect-remove", y("effects.remove"), "ph-trash", n, () => s(o.filter((C, S) => S !== d)))
    ), r.append(f);
  }
  const a = document.createElement("div");
  a.className = "effect-add-row";
  let i = Xu[0] ?? "brightness";
  const l = document.createElement("span");
  Se.push(gt(l, {
    id: `effect-chooser-${t.id}`,
    label: () => y("effects.choose"),
    value: i,
    className: "effect-chooser",
    disabled: n,
    options: Xu.map((d) => ({ value: d, label: () => ac(d) })),
    onCommit: (d) => {
      i = d;
    }
  }));
  const u = document.createElement("span");
  u.style.display = "contents", Se.push(ut(u, {
    id: `effect-add-${t.id}`,
    className: "effect-add",
    icon: "ph-plus",
    label: () => y("effects.add"),
    disabled: n,
    onClick: () => {
      const d = R.advancedInspector.querySelector(".effect-chooser");
      d && (i = d.value), s([...o, gy(i)]);
    }
  })), a.append(l, u), r.append(a);
}
function qE(e, t, n) {
  const o = cs(e, "Presets");
  if (j.presets.length === 0) {
    const a = document.createElement("p");
    a.className = "hint", a.dataset.i18n = "presets.none", a.textContent = y("presets.none"), o.append(a);
  }
  for (const a of j.presets) {
    const i = document.createElement("div");
    i.className = "preset-row";
    const l = document.createElement("span");
    l.className = "effect-name", l.textContent = a.name, a.description && (l.title = a.description), i.append(l);
    const u = document.createElement("span");
    u.style.display = "contents", Se.push(ut(u, {
      id: `preset-apply-${++Kn}`,
      label: () => y("common.apply"),
      className: "small",
      disabled: n,
      onClick: () => {
        me(`apply ${a.name}`, {
          op: "applyPreset",
          id: t.id,
          preset: a.name
        });
      }
    })), i.append(u);
    const d = document.createElement("span");
    d.style.display = "contents", Se.push(ut(d, {
      id: `preset-remove-${++Kn}`,
      label: () => y("common.delete"),
      className: "small",
      onClick: () => {
        me(`delete ${a.name}`, {
          op: "deletePreset",
          name: a.name
        });
      }
    })), i.append(d), o.append(i);
  }
  const r = document.createElement("div");
  r.className = "inspector-add-row";
  const s = document.createElement("span");
  s.style.display = "contents", Se.push(ut(s, {
    id: `preset-save-${++Kn}`,
    label: () => y("presets.saveStyle"),
    onClick: () => {
      ks("presets.saveTitle", "presets.name", "presets.saveButton", (a) => {
        me(`define ${a}`, {
          op: "definePreset",
          preset: { name: a, properties: vy(t) }
        });
      });
    }
  })), r.append(s), o.append(r);
}
function WE(e, t) {
  const n = cs(e, "Slots");
  for (const i of j.slots) {
    const l = document.createElement("div");
    l.className = "slot-row";
    const u = document.createElement("span");
    u.className = "effect-name", u.textContent = `${i.name}${i.required ? " *" : ""}`, u.title = i.description ?? `${i.kind ?? "text"} → ${i.layer}`, i.layer === t.id && u.classList.add("slot-on-this-layer"), l.append(u);
    const d = document.createElement("span");
    d.style.display = "contents", Se.push(ut(d, {
      id: `slot-edit-${++Kn}`,
      label: () => y("common.edit"),
      className: "small slot-edit",
      title: () => y("slots.editHint", { name: i.name }),
      onMount(f) {
        f.dataset.slot = i.name, f.dataset.slotName = i.name;
      },
      onClick: () => UE(l, i)
    })), l.append(d);
    const m = document.createElement("span");
    m.style.display = "contents", Se.push(ut(m, {
      id: `slot-remove-${++Kn}`,
      label: () => y("common.remove"),
      className: "small",
      onClick: () => {
        me(`remove slot ${i.name}`, {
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
  s.style.display = "contents", Se.push(gt(s, {
    id: `slot-kind-${++Kn}`,
    label: () => y("slots.kind"),
    value: r,
    className: "slot-kind-select",
    options: ["text", "image", "color"].map((i) => ({ value: i, label: i })),
    onCommit: (i) => {
      r = i;
    }
  }));
  const a = document.createElement("span");
  a.style.display = "contents", Se.push(ut(a, {
    id: `slot-offer-${++Kn}`,
    label: () => y("slots.offer"),
    onClick: () => {
      ks("slots.createTitle", "slots.name", "slots.createButton", (i) => {
        me(`offer ${i}`, {
          op: "defineSlot",
          slot: { name: i, layer: t.id, kind: r }
        });
      });
    }
  })), o.append(s, a), n.append(o);
}
function UE(e, t) {
  e.replaceChildren();
  const n = document.createElement("span"), o = document.createElement("span"), r = document.createElement("span"), s = document.createElement("span"), a = document.createElement("span");
  for (const u of [n, o, r, s, a]) u.style.display = "contents";
  e.append(n, o, r, s, a);
  const i = ++Kn;
  Se.push(gt(n, {
    id: `slot-edit-name-${i}`,
    label: () => y("slots.name"),
    value: t.name,
    className: "slot-edit-name",
    onCommit: () => {
    }
  })), Se.push(gt(o, {
    id: `slot-edit-kind-${i}`,
    label: () => y("slots.kind"),
    value: t.kind ?? "text",
    className: "slot-edit-kind",
    options: ["text", "image", "color"].map((u) => ({ value: u, label: u })),
    onCommit: () => {
    }
  })), Se.push(gt(r, {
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
      pt();
      return;
    }
    const d = e.querySelector(".slot-edit-name")?.value.trim() ?? "";
    d && me(`update slot ${t.name}`, {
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
  Se.push(ut(s, {
    id: `slot-edit-save-${i}`,
    label: () => y("common.save"),
    className: "small slot-edit-save",
    onClick: () => l(!0)
  })), Se.push(ut(a, {
    id: `slot-edit-cancel-${i}`,
    label: () => y("common.cancel"),
    className: "small",
    onClick: () => l(!1)
  })), e.addEventListener("keydown", (u) => {
    u.key === "Enter" && (u.preventDefault(), l(!0)), u.key === "Escape" && (u.preventDefault(), u.stopPropagation(), l(!1));
  }), e.querySelector(".slot-edit-name")?.focus();
}
let Kc = 0;
async function KE() {
  if (!j.project) return;
  const e = ++Kc, t = await by(j.project);
  e === Kc && ($o = t, Fo(), Dt(), R.undo.disabled = t.position === 0, R.redo.disabled = t.position >= t.head);
}
function If(e, t, n) {
  const o = t - e.transform.x, r = n - e.transform.y;
  return o === 0 && r === 0 ? null : { op: "move", id: e.id, dx: o, dy: r };
}
function Df(e, t, n) {
  return t === e.transform.width && n === e.transform.height ? null : { op: "resize", id: e.id, width: t, height: n };
}
function GE(e) {
  if (!("id" in e) || e.op !== "update") return null;
  const t = e.id;
  if (typeof t != "string") return null;
  const n = Object.keys(e).filter((o) => o !== "op" && o !== "id" && o !== "expectedVersion").sort();
  return n.length > 0 ? `update:${t}:${n.join(",")}` : null;
}
function Jg(e) {
  if (!j.document) return !1;
  let t = !1;
  for (const n of e)
    if (n.op === "move" || n.op === "resize" || n.op === "rotate") {
      const o = Ke($e(j.document)).find(({ layer: r }) => r.id === n.id)?.layer;
      if (!o) continue;
      n.op === "move" ? (o.transform.x += n.dx, o.transform.y += n.dy) : n.op === "resize" ? (o.transform.width = n.width, o.transform.height = n.height) : o.transform.rotation = n.degrees, t = !0;
    }
  return t && (mt(), al() && Ou(Xt())), t;
}
function Zg() {
  const e = j.project, t = j.document ? structuredClone(j.document) : null;
  return () => {
    if (!t || j.project !== e) return;
    const n = j.document;
    if (n && Me(n) === Me(t)) {
      Bt(), j.document = t, Dt(), mt(), pt();
      return;
    }
    Re("reload", qe);
  };
}
function Lf(e, t, n) {
  return { project: e, document: t.id, layer: n.id, version: Me(t), text: n.text, runs: n.runs ?? [] };
}
async function YE(e) {
  const t = zk(e);
  if (!t) return { status: "applied" };
  let n = !1;
  const o = await Ht.outcome("apply runs", async () => {
    const r = e.capture;
    if (j.project !== r.project || j.document?.id !== r.document || j.selection.length !== 1 || j.selection[0] !== r.layer) throw new Error(y("runs.notSent"));
    const s = Ke($e(j.document)).find((l) => l.layer.id === r.layer)?.layer;
    if (!s || xr(s)) throw new Error(y("runs.notSent"));
    const a = await fo(r.project, t, r.version);
    n = !0;
    const i = a.document ?? await kr(r.project);
    if (j.project !== r.project || j.document?.id !== r.document) throw new Error(y("runs.notSent"));
    _c.delete(wu(r)), go(i), ge(y("status.editDone", { version: a.version }));
  });
  return o.status === "applied" ? { status: "applied" } : (yn("apply runs", o.error), { status: n ? "committed" : o.error instanceof rt ? "refused" : "unknown", error: n ? y("runs.committed") : o.error instanceof rt ? Es(o.error) : `${y("runs.failed")} ${String(o.error)}` });
}
async function me(e, t, n) {
  if (!j.project || !j.document) return;
  const o = j.project, r = Zg();
  let s = !1;
  Jg([t]), await Ht.enqueue({
    label: e,
    coalesceKey: GE(t),
    run: async () => {
      if (j.project !== o || !j.document) {
        ge(y("status.editNotSent"), "error");
        return;
      }
      const a = await fo(
        o,
        t,
        Me(j.document)
      );
      s = !0, ge(y("status.editDone", { version: a.version })), a.created?.length && (j.selection = a.created), a.document ? go(a.document) : await qe();
    },
    onError: (a) => {
      s || r(), n && n(a), yn(e, a);
    },
    onSuperseded: r
  });
}
async function XE(e, t) {
  await Mt(e, t);
}
async function Mt(e, t, n) {
  if (!j.project || !j.document || t.length === 0) return;
  const o = j.project, r = Zg();
  let s = !1;
  Jg(t), await Ht.enqueue({
    label: e,
    coalesceKey: null,
    run: async () => {
      if (j.project !== o || !j.document || n && !Ps(n)) {
        r(), Bt(), ge(y("status.editNotSent"), "error");
        return;
      }
      const a = await Ty(
        o,
        e,
        t,
        n?.version ?? Me(j.document)
      );
      s = !0, a.created?.length && (j.selection = a.created), ge(y("status.editDone", { version: a.version })), a.document ? go(a.document) : await qe();
    },
    onError: (a) => {
      s || r(), yn(e, a);
    }
  });
}
function ic(e, t, n, o, r) {
  if (e.preventDefault(), !j.document || R.canvas.getBoundingClientRect().width === 0 || j.drag && j.drag.pointerId !== e.pointerId || o === "resize" && !Vc()) return;
  Je();
  const s = R.canvas;
  if (j.drag = {
    ids: t.map(({ layer: a }) => a.id),
    mode: o,
    handle: r,
    startX: e.clientX,
    startY: e.clientY,
    pointerId: e.pointerId,
    capture: s,
    project: j.project,
    version: Me(j.document),
    generation: ++Eu,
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
  }, !JE(j.drag)) {
    Jt !== null && Bt(), Of(j.drag);
    const a = Nt;
    !j.drag.previewActive && a && a.pending.then(() => {
      j.drag && Nt === a && Of(j.drag);
    });
  }
  try {
    s.setPointerCapture?.(e.pointerId);
  } catch {
    e.isTrusted && Je();
  }
}
function JE(e) {
  return e.mode !== "move" || !j.document || ns === null || Jt !== Me(j.document) ? !1 : (e.adoptedDelta = ns, e.previewActive = !0, Au(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0), !0);
}
function Mu(e) {
  return !j.project || !j.document ? null : `${j.project}:${Do}:${[...e].sort().join(",")}`;
}
function Qg() {
  const e = Nt;
  if (Nt = null, !!e) {
    e.baseUrl && !Eo.includes(e.baseUrl) && URL.revokeObjectURL(e.baseUrl), e.selectionUrl && !Eo.includes(e.selectionUrl) && URL.revokeObjectURL(e.selectionUrl);
    for (const t of e.items ?? []) Eo.includes(t.url) || URL.revokeObjectURL(t.url);
  }
}
async function ev(e) {
  const t = Mu(e);
  if (!t || !j.project || !j.document) return;
  if (Nt?.key === t) return Nt.pending;
  Qg();
  const n = j.project, o = Me(j.document), r = Or(), s = {
    key: t,
    pending: Promise.resolve()
  };
  return Nt = s, s.pending = Promise.all([
    To(Xr(n, o, r, { exclude: e, encode: "fast" })),
    To(Xr(n, o, r, { only: e, encode: "fast" }))
  ]).then(([a, i]) => {
    if (Nt !== s) {
      URL.revokeObjectURL(a), URL.revokeObjectURL(i);
      return;
    }
    s.baseUrl = a, s.selectionUrl = i;
  }).catch(() => {
    Nt === s && (Nt = null);
  }), s.pending;
}
function Of(e) {
  if (e.mode === "resize") {
    ka(e);
    return;
  }
  const t = Nt;
  if (e.previewActive || t?.key !== Mu(e.ids) || !t.baseUrl || !t.selectionUrl) return;
  const n = document.createElement("img");
  n.id = "drag-preview-base", n.className = "drag-preview-image", n.alt = "", n.src = t.baseUrl;
  const o = document.createElement("img");
  o.id = "drag-preview-selection", o.className = "drag-preview-image drag-preview-selection", o.alt = "", o.src = t.selectionUrl, R.overlay.before(n, o), R.canvasImage.classList.add("drag-preview-hidden"), Eo = [t.baseUrl, t.selectionUrl], e.previewActive = !0, Au(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0);
}
function Bt() {
  document.getElementById("drag-preview-base")?.remove(), document.getElementById("drag-preview-selection")?.remove(), document.querySelectorAll("[data-resize-preview-item]").forEach((e) => e.remove()), R.canvasImage.classList.remove("drag-preview-hidden");
  for (const e of Eo) URL.revokeObjectURL(e);
  Eo = [], Jt = null, ns = null, Qg();
}
function ja(e) {
  return e.handle?.length === 2 && e.origins.length === 1 && e.origins[0]?.layer.type === "image" ? !e.shift : e.shift;
}
function Ps(e) {
  if (e.cancelled || e.generation !== Eu || j.project !== e.project || !j.document || Me(j.document) !== e.version) return !1;
  const t = Ke($e(j.document));
  return e.ids.every((n) => {
    const o = t.find((r) => r.layer.id === n);
    return o && dt(o.layer) && Tu(t, o.parent) !== null;
  });
}
function Gc(e) {
  e.capture.hasPointerCapture?.(e.pointerId) && e.capture.releasePointerCapture(e.pointerId);
}
function Je() {
  const e = j.drag?.mode === "resize" ? j.drag : un;
  e && (e.cancelled = !0, Eu += 1, j.drag === e && (j.drag = null), un = null, Gc(e), Bt(), delete R.canvas.dataset.resizePreview, mt());
}
function tv(e, t, n) {
  const o = wj(
    e.bounds,
    e.origins.length === 1 ? e.origins[0].rotation : 0,
    e.handle ?? "se",
    t,
    n,
    { ratio: ja(e), centre: e.alt },
    e.origins
  ), r = e.measurement;
  return o && r?.height !== void 0 && r.width === o.width && r.epoch === e.epoch && !ja(e) && (o.y += (o.height - r.height) / 2, o.height = r.height), o && Object.values(o).every(Number.isFinite) ? o : null;
}
function nv(e, t) {
  return e.origins.map((n) => ({ origin: n, next: e.origins.length === 1 ? t : cg(
    { x: n.absoluteX, y: n.absoluteY, width: n.width, height: n.height },
    e.bounds,
    t,
    !0
  ) }));
}
function ZE(e, t) {
  const n = e.origins[0];
  if (e.origins.length !== 1 || n?.layer.type !== "text" || ja(e) || e.handle !== "e" && e.handle !== "w" || t.width === e.bounds.width || e.measurement?.width === t.width && e.measurement.epoch === e.epoch) return;
  const o = { width: t.width, epoch: e.epoch, pending: Promise.resolve(), height: void 0 };
  e.measurement = o, o.pending = Yf(e.project, n.id, t.width).then((r) => {
    if (!Ps(e) || e.measurement !== o || e.epoch !== o.epoch || ja(e)) return;
    const s = Math.max(1, Math.ceil(r.height));
    Number.isFinite(s) && (o.height = s, j.drag === e && wi(e));
  }).catch(() => {
  });
}
function Hr(e) {
  (e.previewActive || Jt !== null || document.querySelector(".drag-preview-image")) && Bt(), e.previewActive = !1, R.canvas.dataset.resizePreview = "handles-only";
}
function ka(e) {
  if (!j.document || e.cancelled || !Ps(e)) return;
  const t = e.next, n = xj(j.document, e.ids), o = t ? nv(e, t) : [], r = o.some(({ origin: u, next: d }) => [
    { x: u.absoluteX, y: u.absoluteY, width: u.width, height: u.height },
    d
  ].some((m) => {
    const f = xa({ ...m, rotation: u.rotation });
    return f.x < 0 || f.y < 0 || f.x + f.width > j.document.canvas.width || f.y + f.height > j.document.canvas.height;
  })), s = R.canvasImage.getBoundingClientRect(), a = s.width === j.document.canvas.width && s.height === j.document.canvas.height;
  if (!t || !n || r || !a) {
    Hr(e);
    return;
  }
  const i = Nt;
  if (!i || i.key !== Mu(e.ids) || !i.baseUrl) {
    Hr(e), ev(e.ids).then(() => {
      j.drag === e && ka(e);
    });
    return;
  }
  if (!i.items) {
    Hr(e), i.itemsPending ??= (async () => {
      const u = [];
      try {
        for (const d of n) u.push({ id: d.id, url: await To(Xr(e.project, e.version, Or(), { only: [d.id], encode: "fast" })) });
        if (Nt !== i) {
          for (const d of u) URL.revokeObjectURL(d.url);
          return;
        }
        i.items = u, j.drag === e && ka(e);
      } catch {
        for (const d of u) URL.revokeObjectURL(d.url);
      }
    })();
    return;
  }
  const l = i.items.map((u) => {
    const d = o.find(({ origin: m }) => m.id === u.id);
    return Sj(
      d.origin.layer,
      { x: d.origin.absoluteX, y: d.origin.absoluteY, width: d.origin.width, height: d.origin.height },
      d.next
    );
  });
  if (l.some((u) => !u)) {
    Hr(e);
    return;
  }
  if (!e.previewActive) {
    const u = document.createElement("img");
    u.id = "drag-preview-base", u.className = "drag-preview-image", u.alt = "", u.src = i.baseUrl, u.style.objectFit = "contain", R.overlay.before(u);
    for (const d of i.items) {
      const m = document.createElement("img");
      m.className = "drag-preview-image drag-preview-selection", m.dataset.resizePreviewItem = d.id, m.alt = "", m.src = d.url, m.style.objectFit = "contain", R.overlay.before(m);
    }
    R.canvasImage.classList.add("drag-preview-hidden"), Eo = [i.baseUrl, ...i.items.map((d) => d.url)], e.previewActive = !0;
  }
  for (let u = 0; u < i.items.length; u += 1) {
    const d = document.querySelector(`[data-resize-preview-item="${CSS.escape(i.items[u].id)}"]`), m = l[u];
    d.style.transformOrigin = "0 0", d.style.transform = `matrix(${m[0]},${m[1]},${m[2]},${m[3]},${m[4] * s.width / j.document.canvas.width},${m[5] * s.height / j.document.canvas.height})`;
  }
  R.canvas.dataset.resizePreview = "items";
}
function wi(e) {
  if (!Ps(e)) {
    Je();
    return;
  }
  const t = tv(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0);
  if (e.invalid = t === null, e.next = t ?? void 0, !t) {
    Hr(e);
    return;
  }
  ZE(e, t);
  const n = R.overlay.querySelector(".handle-box");
  n && j.document && (n.style.left = `${t.x / j.document.canvas.width * 100}%`, n.style.top = `${t.y / j.document.canvas.height * 100}%`, n.style.width = `${t.width / j.document.canvas.width * 100}%`, n.style.height = `${t.height / j.document.canvas.height * 100}%`), ka(e);
}
function Au(e, t, n) {
  if (e.mode === "resize") {
    wi(e);
    return;
  }
  if (!j.document || !e.previewActive) return;
  const o = document.getElementById("drag-preview-selection");
  if (!o) return;
  const r = j.document.canvas;
  if (o.style.transformOrigin = "0 0", e.mode === "move")
    o.style.transform = `translate(${((e.adoptedDelta?.x ?? 0) + t) / r.width * 100}%, ${((e.adoptedDelta?.y ?? 0) + n) / r.height * 100}%)`;
  else {
    const s = R.canvas.getBoundingClientRect(), a = s.left + (e.bounds.x + e.bounds.width / 2) / r.width * s.width, i = s.top + (e.bounds.y + e.bounds.height / 2) / r.height * s.height, l = Math.atan2(e.startY - i, e.startX - a), u = Math.atan2(e.startY + n / xn() - i, e.startX + t / xn() - a);
    o.style.transformOrigin = `${(e.bounds.x + e.bounds.width / 2) / r.width * 100}% ${(e.bounds.y + e.bounds.height / 2) / r.height * 100}%`, o.style.transform = `rotate(${(u - l) * 180 / Math.PI}deg)`;
  }
}
function xn() {
  const e = R.canvas.getBoundingClientRect();
  return j.document && e.width !== 0 ? j.document.canvas.width / e.width : 1;
}
function ov(e) {
  const t = j.drag;
  if (t?.mode !== "resize") return !1;
  if (e.key === "Escape")
    return e.preventDefault(), Je(), !0;
  if (e.key !== "Shift" && e.key !== "Alt") return !1;
  const n = e.key === "Shift" ? e.type === "keydown" : e.shiftKey, o = e.key === "Alt" ? e.type === "keydown" : e.altKey;
  return (n !== t.shift || o !== t.alt) && (t.shift = n, t.alt = o, t.epoch += 1, t.measurement = void 0, wi(t)), !0;
}
window.addEventListener("pointermove", (e) => {
  const t = j.drag;
  if (!t || !j.document || e.pointerId !== t.pointerId) return;
  let n = (e.clientX - t.startX) * xn(), o = (e.clientY - t.startY) * xn();
  R.overlay.querySelectorAll(".smart-guide").forEach((s) => s.remove()), t.mode === "move" && ({ dx: n, dy: o } = QE(n, o, t.bounds, t.ids, xn())), t.mode === "resize" && (t.shift !== e.shiftKey || t.alt !== e.altKey) && (t.shift = e.shiftKey, t.alt = e.altKey, t.epoch += 1, t.measurement = void 0), t.lastDelta = { x: n, y: o }, Au(t, n, o);
  const r = R.overlay.querySelector(".handle-box");
  if (r) {
    if (t.mode === "move")
      r.style.left = `${(t.bounds.x + n) / j.document.canvas.width * 100}%`, r.style.top = `${(t.bounds.y + o) / j.document.canvas.height * 100}%`;
    else if (t.mode === "rotate") {
      const s = R.canvas.getBoundingClientRect(), a = s.left + (t.bounds.x + t.bounds.width / 2) / j.document.canvas.width * s.width, i = s.top + (t.bounds.y + t.bounds.height / 2) / j.document.canvas.height * s.height, l = (Math.atan2(e.clientY - i, e.clientX - a) - Math.atan2(t.startY - i, t.startX - a)) * 180 / Math.PI;
      r.style.transform = `rotate(${(t.origins.length === 1 ? t.origins[0].rotation : 0) + l}deg)`;
    }
  }
});
window.addEventListener("pointerup", async (e) => {
  const t = j.drag;
  if (!t || e.pointerId !== t.pointerId) return;
  if (t.mode === "resize") {
    if ((t.shift !== e.shiftKey || t.alt !== e.altKey) && (t.shift = e.shiftKey, t.alt = e.altKey, t.epoch += 1, t.measurement = void 0), t.lastDelta = { x: (e.clientX - t.startX) * xn(), y: (e.clientY - t.startY) * xn() }, wi(t), j.drag = null, un = t, Gc(t), await t.measurement?.pending, !Ps(t) || t.invalid) {
      un === t && Je();
      return;
    }
    const r = tv(t, t.lastDelta.x, t.lastDelta.y);
    if (!r) {
      Je();
      return;
    }
    if (r.x === t.bounds.x && r.y === t.bounds.y && r.width === t.bounds.width && r.height === t.bounds.height) {
      un = null, Bt(), mt();
      return;
    }
    const s = [];
    for (const { origin: a, next: i } of nv(t, r)) {
      const l = i.x - a.absoluteX, u = i.y - a.absoluteY;
      (l !== 0 || u !== 0) && s.push({ op: "move", id: a.id, dx: l, dy: u }), (i.width !== a.width || i.height !== a.height) && s.push({ op: "resize", id: a.id, width: i.width, height: i.height });
    }
    if (un = null, !s.length) {
      Bt(), mt();
      return;
    }
    Jt = t.previewActive ? t.version + 1 : null, ns = null, await Mt("resize selection", s, t), delete R.canvas.dataset.resizePreview;
    return;
  }
  j.drag = null, Gc(t);
  const n = Math.round(t.lastDelta?.x ?? (e.clientX - t.startX) * xn()), o = Math.round(t.lastDelta?.y ?? (e.clientY - t.startY) * xn());
  if (n === 0 && o === 0) {
    Jt === null && Bt();
    return;
  }
  if (Jt = Me(j.document) + 1, ns = t.mode === "move" ? { x: (t.adoptedDelta?.x ?? 0) + n, y: (t.adoptedDelta?.y ?? 0) + o } : null, t.mode === "move")
    Mt("move selection", t.ids.map((r) => ({ op: "move", id: r, dx: n, dy: o })));
  else {
    const r = R.canvas.getBoundingClientRect(), s = r.left + (t.bounds.x + t.bounds.width / 2) / j.document.canvas.width * r.width, a = r.top + (t.bounds.y + t.bounds.height / 2) / j.document.canvas.height * r.height, i = (Math.atan2(e.clientY - a, e.clientX - s) - Math.atan2(t.startY - a, t.startX - s)) * 180 / Math.PI;
    Mt("rotate selection", t.origins.map((l) => ({ op: "rotate", id: l.id, degrees: Math.round((l.rotation + i) * 10) / 10 })));
  }
});
window.addEventListener("pointercancel", (e) => {
  j.drag?.pointerId === e.pointerId && Je();
});
window.addEventListener("lostpointercapture", (e) => {
  j.drag?.pointerId === e.pointerId && Je();
}, !0);
window.addEventListener("blur", Je);
function QE(e, t, n, o, r) {
  if (!j.document) return { dx: e, dy: t };
  const s = 6 * r, a = Ke($e(j.document));
  let i = n;
  if (o.length === 1) {
    const x = a.find(({ layer: O }) => O.id === o[0]), M = x ? is(a, x.parent) : null;
    x && M && (i = xa({
      x: x.layer.transform.x + M.x,
      y: x.layer.transform.y + M.y,
      width: x.layer.transform.width,
      height: x.layer.transform.height,
      rotation: x.layer.transform.rotation ?? 0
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
  ], d = [0, j.document.canvas.width / 2, j.document.canvas.width], m = [0, j.document.canvas.height / 2, j.document.canvas.height], f = [];
  for (const { layer: x, parent: M } of a) {
    if (o.includes(x.id)) continue;
    const O = is(a, M);
    if (!O) continue;
    const _ = xa({
      x: x.transform.x + O.x,
      y: x.transform.y + O.y,
      width: x.transform.width,
      height: x.transform.height,
      rotation: x.transform.rotation ?? 0
    });
    f.push({
      left: _.x,
      right: _.x + _.width,
      top: _.y,
      bottom: _.y + _.height
    }), d.push(_.x, _.x + _.width / 2, _.x + _.width), m.push(_.y, _.y + _.height / 2, _.y + _.height);
  }
  const h = (x, M) => {
    let O = null;
    for (const _ of x) for (const B of M) {
      const F = B - _;
      Math.abs(F) <= s && (!O || Math.abs(F) < Math.abs(O.delta)) && (O = { delta: F, target: B });
    }
    return O;
  }, g = h(l, d), v = h(u, m);
  g && (e += g.delta, Xo("vertical", g.target)), v && (t += v.delta, Xo("horizontal", v.target));
  const b = i.x + e, w = b + i.width, C = f.filter((x) => x.right <= b + s).sort((x, M) => M.right - x.right)[0], S = f.filter((x) => x.left >= w - s).sort((x, M) => x.left - M.left)[0];
  if (C && S) {
    const M = C.right + (S.left - C.right - i.width) / 2 - b;
    Math.abs(M) <= s && (e += M, Xo("vertical", C.right), Xo("vertical", S.left));
  }
  const k = i.y + t, E = k + i.height, T = f.filter((x) => x.bottom <= k + s).sort((x, M) => M.bottom - x.bottom)[0], D = f.filter((x) => x.top >= E - s).sort((x, M) => x.top - M.top)[0];
  if (T && D) {
    const M = T.bottom + (D.top - T.bottom - i.height) / 2 - k;
    Math.abs(M) <= s && (t += M, Xo("horizontal", T.bottom), Xo("horizontal", D.top));
  }
  return { dx: e, dy: t };
}
function Xo(e, t) {
  if (!j.document) return;
  const n = document.createElement("div");
  n.className = `smart-guide ${e}`, e === "vertical" ? n.style.left = `${t / j.document.canvas.width * 100}%` : n.style.top = `${t / j.document.canvas.height * 100}%`, R.overlay.append(n);
}
function Ts() {
  if (!j.document) return [];
  const e = Ke($e(j.document));
  return e.flatMap(({ layer: t, parent: n }) => {
    if (!j.selection.includes(t.id)) return [];
    const o = is(e, n);
    return o ? [{
      layer: t,
      x: t.transform.x + o.x,
      y: t.transform.y + o.y,
      width: t.transform.width,
      height: t.transform.height
    }] : [];
  });
}
function e1(e = Ts()) {
  if (e.length === 0) return null;
  if (e.length === 1) {
    const t = e[0];
    return { x: t.x, y: t.y, width: t.width, height: t.height };
  }
  return yu(e.map((t) => ({
    x: t.x,
    y: t.y,
    width: t.width,
    height: t.height,
    rotation: t.layer.transform.rotation ?? 0
  })));
}
function rv(e = Ts()) {
  return e.length === 0 ? null : yu(e.map((t) => ({
    x: t.x,
    y: t.y,
    width: t.width,
    height: t.height,
    rotation: t.layer.transform.rotation ?? 0
  })));
}
function sv(e) {
  const t = e.getBoundingClientRect();
  return { left: t.left, top: t.top, width: t.width, height: t.height };
}
function ls() {
  const e = R.stageViewport.getBoundingClientRect();
  return {
    left: e.left + R.stageViewport.clientLeft,
    top: e.top + R.stageViewport.clientTop,
    width: R.stageViewport.clientWidth,
    height: R.stageViewport.clientHeight
  };
}
function t1() {
  const e = ls();
  return { x: e.left + e.width / 2, y: e.top + e.height / 2 };
}
function av() {
  if (!j.document) return;
  R.stageViewport.classList.add("has-canvas"), R.stageViewport.classList.toggle("at-fit", j.zoom === null), R.stage.classList.add("has-canvas");
  const e = yi(), t = bu(j.document.canvas, j.zoom ?? Rs(e)), n = ug(ls(), e, Bg, window.devicePixelRatio || 1);
  Nu = { insets: e, margins: n }, Vg = t.scale, ss = { x: e.left + n.left, y: e.top + n.top }, R.canvas.style.width = `${t.width}px`, R.canvas.style.height = `${t.height}px`, R.canvas.style.margin = `${n.top}px ${n.right}px ${n.bottom}px ${n.left}px`, R.canvas.style.setProperty("--canvas-scale", String(t.scale)), R.stage.style.width = `${e.left + n.left + t.width + n.right + e.right}px`, R.stage.style.height = `${e.top + n.top + t.height + n.bottom + e.bottom}px`;
}
function n1() {
  R.stageViewport.classList.remove("has-canvas", "at-fit"), R.stage.classList.remove("has-canvas"), R.stage.style.width = "", R.stage.style.height = "", R.canvas.style.margin = "";
}
let cc = null;
function o1() {
  const e = window.devicePixelRatio || 1;
  if (cc?.density !== e) {
    const t = document.createElement("div");
    t.className = "stage-scroll-probe", t.style.cssText = "position:absolute;top:0;left:0;width:100px;height:100px;overflow:scroll;visibility:hidden;contain:strict", document.body.append(t), cc = { density: e, x: t.offsetWidth - t.clientWidth, y: t.offsetHeight - t.clientHeight }, t.remove();
  }
  return cc;
}
function r1() {
  if (!j.document) return { x: 0, y: 0 };
  const e = yi(), t = bu(j.document.canvas, j.zoom ?? Rs(e));
  return {
    x: e.left + (R.stageViewport.clientWidth - e.left - e.right - t.width) / 2,
    y: e.top + (R.stageViewport.clientHeight - e.top - e.bottom - t.height) / 2
  };
}
function Iu(e) {
  const t = window.devicePixelRatio || 1, n = (o) => Math.round(o * t) / t;
  R.stageViewport.scrollLeft = n(ss.x - e.x), R.stageViewport.scrollTop = n(ss.y - e.y), tr = { left: R.stageViewport.scrollLeft, top: R.stageViewport.scrollTop };
}
function Du() {
  if (!j.document || !tr) return !1;
  const e = R.stageViewport.scrollLeft, t = R.stageViewport.scrollTop;
  return Math.abs(e - tr.left) < 0.75 && Math.abs(t - tr.top) < 0.75 ? !1 : (tr = { left: e, top: t }, j.pan = { x: ss.x - e, y: ss.y - t }, !0);
}
function Lu(e) {
  const t = e === null ? y("canvas.zoomFit") : `${Ce(Math.round(e * 100))}%`;
  R.zoomValue.textContent !== t && (R.zoomValue.textContent = t);
}
function us() {
  j.document && (ao(), Du(), av(), Iu(j.pan ?? r1()), Lu(j.zoom), R.zoomValue.title = j.zoom === null ? y("canvas.zoomFitPercent", { percent: Ce(Math.round(Rs() * 100)) }) : y("canvas.zoomResetFit"));
}
function xi() {
  !j.document || R.canvas.hidden || (j.zoom === null && (j.pan = null), us(), Tn());
}
function iv() {
  Rn !== 0 && window.cancelAnimationFrame(Rn), Rn = 0, zt = null, R.canvas.style.transform = "", R.canvas.classList.remove("camera-moving"), window.clearTimeout(ir), ir = 0, vi.clearWaiting(), qn.clearWaiting(), Uc = null, tr = null, Nu = null, $t();
}
function Tn() {
  window.clearTimeout(ir), ir = window.setTimeout(() => {
    ir = 0, ao(), _E(), $t();
  }, LE), $t();
}
function Si() {
  if (!j.document || R.canvas.hidden) return null;
  const e = zt;
  if (e) {
    if (e.stale) {
      const o = R.canvas.getBoundingClientRect();
      e.left = o.left - e.painted.x, e.top = o.top - e.painted.y, e.view = ls(), e.stale = !1;
    }
    return e;
  }
  const t = sv(R.canvas);
  if (t.width <= 0 || t.height <= 0) return null;
  const n = Ns();
  return zt = {
    left: t.left,
    top: t.top,
    width: t.width,
    height: t.height,
    view: ls(),
    from: n,
    zoom: n,
    x: 0,
    y: 0,
    painted: { x: 0, y: 0 },
    zoomed: !1,
    stale: !1
  }, R.canvas.classList.add("camera-moving"), zt;
}
function cv(e) {
  const t = Nu;
  if (!t || !j.document) return;
  const n = e.zoomed ? bu(j.document.canvas, e.zoom) : { width: e.width, height: e.height };
  let o = e.view, r = t.margins;
  if (e.zoomed && j.zoom === null) {
    const i = o1();
    o = { ...o, width: Math.max(1, o.width - i.x), height: Math.max(1, o.height - i.y) }, r = ug(o, t.insets, Bg, window.devicePixelRatio || 1);
  }
  const s = Dj(o, n, t.insets, r), a = (i, l) => Math.min(l.max, Math.max(l.min, i));
  e.x = a(e.left + e.x, s.left) - e.left, e.y = a(e.top + e.y, s.top) - e.top;
}
function lv() {
  Rn === 0 && (Rn = window.requestAnimationFrame(() => {
    Rn = 0, s1();
  }));
}
function s1() {
  const e = zt;
  e && (R.canvas.style.transform = `translate3d(${e.x}px, ${e.y}px, 0) scale(${e.zoom / e.from})`, e.painted = { x: e.x, y: e.y }, e.zoomed && Lu(e.zoom));
}
function a1(e, t, n) {
  const o = Si();
  o && (uv(o, o.zoom * e, t, n), lv(), Tn());
}
function uv(e, t, n, o) {
  const r = Ac(t), s = r / e.zoom;
  s !== 1 && (e.x = n - e.left - (n - e.left - e.x) * s, e.y = o - e.top - (o - e.top - e.y) * s, e.zoom = r, e.zoomed = !0), cv(e);
}
function i1(e, t) {
  const n = Si();
  if (!n) {
    R.stageViewport.scrollLeft -= e, R.stageViewport.scrollTop -= t;
    return;
  }
  (e !== 0 || t !== 0) && AE(), n.x += e, n.y += t, cv(n), lv(), Tn();
}
function ao() {
  const e = zt;
  e && (e.stale && Si(), zt = null, Rn !== 0 && window.cancelAnimationFrame(Rn), Rn = 0, R.canvas.style.transform = "", R.canvas.classList.remove("camera-moving"), j.document && (e.zoomed && (j.zoom = e.zoom), j.pan = {
    x: e.left + e.x - e.view.left,
    y: e.top + e.y - e.view.top
  }, av(), Iu(j.pan), Lu(j.zoom), R.zoomValue.title = j.zoom === null ? y("canvas.zoomFitPercent", { percent: Ce(Math.round(Rs() * 100)) }) : y("canvas.zoomResetFit"), $t()));
}
function Ms(e, t = t1()) {
  if (!j.document) return;
  if (ao(), e === null) {
    j.zoom = null, j.pan = null, us(), Tn();
    return;
  }
  const n = Si();
  n ? (uv(n, e, t.x, t.y), n.zoomed = !0, n.zoom = Ac(n.zoom), ao()) : (j.zoom = Ac(e), us()), Tn();
}
function Sr(e) {
  if (!j.document || !dt(e)) return;
  R.overlay.querySelector(".inline-text-editor")?.remove();
  const t = Ke($e(j.document)), n = t.find(({ layer: i }) => i.id === e.id), o = is(t, n?.parent ?? null);
  if (!o) return;
  const r = document.createElement("textarea");
  r.className = "inline-text-editor", r.value = e.text, r.setAttribute("aria-label", y("canvas.editText")), r.dataset.i18nAttr = "aria-label:canvas.editText", r.style.left = `${(e.transform.x + o.x) / j.document.canvas.width * 100}%`, r.style.top = `${(e.transform.y + o.y) / j.document.canvas.height * 100}%`, r.style.width = `${e.transform.width / j.document.canvas.width * 100}%`, r.style.height = `${e.transform.height / j.document.canvas.height * 100}%`, r.style.transformOrigin = "center", r.style.transform = `rotate(${e.transform.rotation ?? 0}deg)`, r.style.fontFamily = e.fontFamily, r.style.fontSize = `max(12px, calc(${e.fontSize}px * var(--canvas-scale, 1)))`, r.style.lineHeight = String(e.lineHeight ?? 1.2), r.style.textAlign = e.align ?? "left", r.style.color = wE(e.color) ?? "#000000", R.overlay.append(r), j.editingText = { id: e.id, original: e.text }, r.focus(), r.select();
  let s = !1;
  const a = (i) => {
    if (s) return;
    s = !0;
    const l = r.value;
    r.remove(), j.editingText = null, i && l !== e.text ? me("edit text", { op: "update", id: e.id, text: l }) : mt();
  };
  r.addEventListener("keydown", (i) => {
    i.key === "Escape" ? (i.preventDefault(), a(!1)) : i.key === "Enter" && (i.ctrlKey || i.metaKey) && (i.preventDefault(), a(!0));
  }), r.addEventListener("blur", () => a(!0));
}
function Ou(e) {
  ml(() => c1(e));
}
function c1(e) {
  for (const r of lc) r();
  lc = [];
  const t = Ts(), n = e1(t);
  if (!n || e.length === 0) return;
  const o = [
    ["X", n.x, "x"],
    ["Y", n.y, "y"],
    ["W", n.width, "width"],
    ["H", n.height, "height"],
    ["°", e.length === 1 ? e[0]?.transform.rotation ?? 0 : 0, "rotation"]
  ];
  for (const [r, s, a] of o) {
    const i = gt(R.positionFields, {
      id: `position-${a}`,
      label: r,
      type: "number",
      value: String(Math.round(s * 10) / 10),
      className: "position-field-input",
      disabled: e.some((l) => !dt(l)) || a === "rotation" && e.length > 1,
      onCommit: async (l) => {
        const u = Number(l);
        if (Number.isFinite(u))
          if (a === "x" || a === "y") {
            const d = a === "x" ? u - n.x : 0, m = a === "y" ? u - n.y : 0;
            Mt("position selection", e.map((f) => ({ op: "move", id: f.id, dx: d, dy: m })));
          } else if (a === "rotation" && e[0])
            me("rotate layer", { op: "rotate", id: e[0].id, degrees: u });
          else {
            if (a === "width" && e.length === 1 && e[0]?.type === "text" && j.project)
              try {
                const f = await Yf(j.project, e[0].id, u);
                Mt("resize text box", [{
                  op: "resize",
                  id: e[0].id,
                  width: Math.max(1, u),
                  height: Math.max(1, Math.ceil(f.height))
                }]);
                return;
              } catch {
              }
            const d = {
              ...n,
              width: a === "width" ? Math.max(1, u) : n.width,
              height: a === "height" ? Math.max(1, u) : n.height
            }, m = [];
            for (const f of t) {
              const h = t.length === 1 ? {
                x: f.x,
                y: f.y,
                width: a === "width" ? d.width : f.width,
                height: a === "height" ? d.height : f.height
              } : cg(f, n, d), g = h.x - f.x, v = h.y - f.y;
              (g || v) && m.push({ op: "move", id: f.layer.id, dx: g, dy: v }), m.push({
                op: "resize",
                id: f.layer.id,
                width: h.width,
                height: h.height
              });
            }
            Mt("resize selection", m);
          }
      }
    });
    lc.push(i);
  }
}
let lc = [];
function io(e) {
  const t = e ?? !al();
  if (My(t), !t) return;
  Ou(Xt());
  const o = R.inspector.querySelector(".position-button")?.getBoundingClientRect(), r = R.inspector.getBoundingClientRect().left + 8, s = R.structure.getBoundingClientRect().left, a = (o?.right ?? r + 320) - 320;
  R.positionPopover.style.left = `${Math.max(r, Math.min(s - 332, a))}px`, R.positionPopover.style.top = `${Math.min(window.innerHeight - 520, (o?.bottom ?? 100) + 8)}px`, R.positionPopover.querySelector("[data-canvas-anchor]")?.focus();
}
const dv = "assemblash-layer-clipboard-v1";
function Ea() {
  if (!j.project || !j.document || j.selection.length === 0) return !1;
  const e = Ke($e(j.document)), t = new Set(j.selection), n = e.filter(({ layer: o, parent: r }) => t.has(o.id) && (!r || !t.has(r))).map(({ layer: o }) => structuredClone(o));
  return sessionStorage.setItem(dv, JSON.stringify({ project: j.project, layers: n })), ge(St("editor.copiedLayers", n.length)), n.length > 0;
}
function fv() {
  if (!j.project) return null;
  try {
    const e = JSON.parse(sessionStorage.getItem(dv) ?? "null");
    return e?.project === j.project && Array.isArray(e.layers) ? e.layers : null;
  } catch {
    return null;
  }
}
function pv() {
  const e = fv();
  if (!e || !j.project) {
    ge(y("editor.nothingToPaste"), "error");
    return;
  }
  Mt("paste layers", [{
    op: "insertLayerTree",
    sourceProject: j.project,
    layers: e,
    position: { at: "root" },
    offsetX: 20,
    offsetY: 20
  }]);
}
function ds(e = "delete selection") {
  const t = Xt();
  t.length === 0 || t.some((n) => !dt(n)) || Mt(e, t.map((n) => ({ op: "delete", id: n.id })));
}
function Ks(e) {
  if (!j.document || j.selection.length !== 1) return;
  const t = j.selection[0], n = Ke($e(j.document)), o = n.find(({ layer: u }) => u.id === t);
  if (!o || !dt(o.layer)) return;
  const r = o.parent ? n.find(({ layer: u }) => u.id === o.parent)?.layer : null, s = r?.type === "group" ? r.children ?? [] : $e(j.document), a = s.findIndex((u) => u.id === t);
  let i = a;
  if (e === "front" && (i = s.length - 1), e === "forward" && (i = Math.min(s.length - 1, a + 1)), e === "backward" && (i = Math.max(0, a - 1)), e === "back" && (i = 0), i === a) return;
  const l = o.parent ? { at: "in", parent: o.parent, index: i } : { at: "root", index: i };
  me(`send ${e}`, { op: "reorder", id: t, to: l });
}
function fs(e, t) {
  const n = Xt(), o = n.length > 0 && n.every(dt), r = n.length === 1 ? n[0] : null, s = [], a = (l, u, d, m = !1) => {
    s.push({ kind: "item", key: l, icon: u, disabled: m, run: d });
  }, i = () => {
    s.push({ kind: "separator" });
  };
  r?.type === "text" && (a("context.editText", "ph-pencil-simple", () => Sr(r), !o), i()), a("context.cut", "ph-scissors", () => {
    Ea() && ds("cut layers");
  }, !o), a("context.copy", "ph-copy", () => {
    Ea();
  }, n.length === 0), a("context.paste", "ph-clipboard-text", pv, !fv()), a("context.duplicate", "ph-copy-simple", () => {
    Mt("duplicate", n.map((l) => ({ op: "duplicate", id: l.id })));
  }, !o), a("context.delete", "ph-trash", ds, !o), i(), a("context.bringFront", "ph-arrow-line-up", () => Ks("front"), !r || !o), a("context.bringForward", "ph-arrow-up", () => Ks("forward"), !r || !o), a("context.sendBackward", "ph-arrow-down", () => Ks("backward"), !r || !o), a("context.sendBack", "ph-arrow-line-down", () => Ks("back"), !r || !o), i(), a("context.group", "ph-stack", () => {
    me("group", { op: "group", ids: n.map((l) => l.id) });
  }, n.length < 2 || !o), a("context.ungroup", "ph-stack-minus", () => {
    r && me("ungroup", { op: "ungroup", id: r.id });
  }, r?.type !== "group" || !o), a(r?.locked ? "context.unlock" : "context.lock", r?.locked ? "ph-lock-open" : "ph-lock", () => {
    r && me(r.locked ? "unlock layer" : "lock layer", { op: "setLocked", id: r.id, locked: !r.locked });
  }, !r || xr(r, !0) !== null), a(r?.visible === !1 ? "context.show" : "context.hide", r?.visible === !1 ? "ph-eye" : "ph-eye-slash", () => {
    r && me(r.visible === !1 ? "show layer" : "hide layer", { op: "setVisible", id: r.id, visible: r.visible === !1 });
  }, !r || !o), a("context.rename", "ph-pencil-simple", () => {
    if (!r) return;
    _o("layers");
    const l = R.layers.querySelector(`[data-id="${CSS.escape(r.id)}"]`);
    l && (l.focus(), l.dispatchEvent(new KeyboardEvent("keydown", { key: "F2", bubbles: !0 })));
  }, !r || !o), i(), a("context.alignLeft", "ph-align-left-simple", () => Jo("left"), !o), a("context.alignHorizontalCenters", "ph-align-center-horizontal", () => Jo("centerHorizontal"), !o), a("context.alignRight", "ph-align-right-simple", () => Jo("right"), !o), a("context.alignTop", "ph-align-top-simple", () => Jo("top"), !o), a("context.alignVerticalMiddles", "ph-align-center-vertical", () => Jo("centerVertical"), !o), a("context.alignBottom", "ph-align-bottom-simple", () => Jo("bottom"), !o), a("context.distributeHorizontally", "ph-columns", () => {
    me("distribute horizontally", { op: "distribute", ids: n.map((l) => l.id), axis: "horizontal" });
  }, !o || n.length < 3), a("context.distributeVertically", "ph-rows", () => {
    me("distribute vertically", { op: "distribute", ids: n.map((l) => l.id), axis: "vertical" });
  }, !o || n.length < 3), dn.open(s, e, t);
}
function Jo(e) {
  if (!j.document) return;
  const t = Xt(), n = t.map((a) => a.id);
  if (t.length !== 1) {
    me("align selection", { op: "align", ids: n, edge: e });
    return;
  }
  const o = rv(Ts());
  if (!o) return;
  let r = 0, s = 0;
  e === "left" && (r = -o.x), e === "centerHorizontal" && (r = j.document.canvas.width / 2 - (o.x + o.width / 2)), e === "right" && (r = j.document.canvas.width - (o.x + o.width)), e === "top" && (s = -o.y), e === "centerVertical" && (s = j.document.canvas.height / 2 - (o.y + o.height / 2)), e === "bottom" && (s = j.document.canvas.height - (o.y + o.height)), (r !== 0 || s !== 0) && me("align layer to canvas", { op: "move", id: t[0].id, dx: r, dy: s });
}
function mv(e) {
  Je(), Re("open", () => Ds(e));
}
const As = /* @__PURE__ */ new Map();
function $u(e) {
  return e.record.state.document?.name ?? As.get(e.id) ?? e.id;
}
const l1 = bk({
  activate: (e) => {
    fe.active?.id !== e && (Je(), Re("switch tab", () => Ds(e)));
  },
  close: (e) => {
    Je(), Re("close tab", () => d1(e));
  },
  move: (e, t) => {
    fe.move(e, t) && (Wt(), Nn());
  }
}, Z("project-tabs-root"));
function Wt() {
  l1.setTabs(fe.all.map((e) => ({
    id: e.id,
    name: $u(e),
    active: e === fe.active,
    changed: e.changed,
    group: e.group,
    thumbnail: e.group ? e.record.thumbnail : null
  }))), R.home.setAttribute("aria-pressed", String(fe.active === null));
}
function _u(e) {
  e.record.thumbnail && URL.revokeObjectURL(e.record.thumbnail), e.record.thumbnail = null;
}
function Fu(e) {
  e.group && Re("tab thumbnail", async () => {
    if (!(!e.group || !fe.all.includes(e)))
      try {
        const t = await To(my(e.id));
        if (!e.group || !fe.all.includes(e)) {
          URL.revokeObjectURL(t);
          return;
        }
        _u(e), e.record.thumbnail = t, Wt();
      } catch (t) {
        console.error(`could not read the thumbnail of ${e.id}`, t);
      }
  });
}
async function u1(e) {
  const n = (await Ay(e)).pages.map((s) => s.project), o = dk(n, fe.all.map((s) => s.id));
  if (o.kind === "empty") {
    ge(y("pageSets.empty", { set: e }), "error");
    return;
  }
  if (o.kind === "tooMany") {
    ge(y("pageSets.tooMany", { set: e, count: o.count, max: o.max }), "error");
    return;
  }
  const r = [];
  try {
    for (const s of o.toOpen) r.push([s, await kr(s)]);
  } catch (s) {
    for (const [a] of r) await Xf(a).catch(() => !1);
    throw s;
  }
  Is();
  for (const [s, a] of r) {
    const { entry: i } = fe.open(s, () => ju(s));
    i.record.state.document = a;
  }
  fe.arrange(o.order), fe.setGroup(e, o.pages), await Cr(fe.find(o.pages[0])), Nn();
  for (const s of o.pages) {
    const a = fe.find(s);
    a && Fu(a);
  }
  ge(y("pageSets.opened", { set: e, count: o.pages.length }));
}
function Nn() {
  const e = fe.serialize();
  e.active === null && At !== null && fe.has(At) && (e.active = At), Sy(e).catch((t) => {
    console.error("could not save the open tabs", t);
  });
}
function Is() {
  const e = fe.active;
  if (!e) return;
  const t = e.record;
  Je(), ao(), Du(), iv(), t.layerQuery = os, t.historySnapshot = $o, t.activeDock = js, t.addSection = R.addPanel.classList.contains("collapsed") ? null : ps, t.templateDraft = Pn.draft(), t.templateOpen = t.addSection === "add-template-section" && R.openTemplates.hidden, j.drag = null, dn.close(), io(!1), Bt(), hv(), qc++, Wc++, Kc++, zn.clear(), e.group && Fu(e);
}
function hv() {
  const e = R.canvasImage.src;
  R.canvasImage.removeAttribute("src"), delete R.canvasImage.dataset.previewName, e.startsWith("blob:") && URL.revokeObjectURL(e), Pu = null, Ro = null, bi();
}
function Po(e) {
  fe.activate(e?.id ?? null), e && (cl(e.id), Zt.snapshot().visible && (Zt.hide(), ps === "add-fonts-section" && An()), R.canvasEmpty.hidden = !0), At = null;
  const t = e?.record;
  if (j = t?.state ?? Cu(null), Kf(j.project, j.document), os = t?.layerQuery ?? "", $o = t?.historySnapshot ?? null, js = t?.activeDock ?? "layers", Fo(), ho.setCurrentProject(e?.id ?? null), t && t.addSection !== void 0) {
    if (t.addSection === null) An();
    else if (t.addSection !== ps || R.addPanel.classList.contains("collapsed")) {
      const n = Xc.find(([o]) => o === t.addSection);
      n && $r(n[0], n[2]);
    }
  }
  Wt();
}
async function Ds(e) {
  const t = fe.active, n = At;
  if (e && !fe.has(e) && !Hu()) return;
  if (t && t.id === e) {
    j.selection = [], Bt(), await Yc();
    return;
  }
  if (Is(), e === null) {
    Po(null), ur(), Nn();
    return;
  }
  const o = fe.find(e);
  if (o) {
    await Cr(o), Nn();
    return;
  }
  const { entry: r } = fe.open(e, () => ju(e));
  try {
    Po(r), await Yc();
  } catch (s) {
    throw fe.close(r.id), Po(null), At = n, t && fe.has(t.id) ? await Cr(t).catch(() => ur()) : ur(), s;
  }
  Wt(), Nn();
}
async function Cr(e) {
  Po(e);
  const t = e.record;
  if (!j.document) {
    await Yc(t.templateDraft);
    return;
  }
  try {
    await qe();
  } catch (n) {
    throw go(j.document), n;
  }
  await Pn.projectChanged(t.templateDraft), t.addSection === "add-template-section" && ji(t.templateOpen), Ci(), Wt(), ge(y("projects.opened", { name: $u(e) }));
}
async function d1(e) {
  const t = fe.find(e);
  if (!t) return;
  const n = $u(t), o = fe.active === t;
  o && Is();
  const { next: r } = fe.close(e);
  At === e && (At = fe.all[0]?.id ?? null), _u(t), Wt();
  const s = ll(e);
  o && await Hg(), await s, await Xf(e), o && (r ? await Cr(r) : (Po(null), ur())), Nn(), ge(y("tabs.closed", { name: n }));
}
async function f1(e) {
  const t = fe.find(e);
  if (!t) return;
  const n = fe.active === t;
  n && Is();
  const { next: o } = fe.close(e);
  At === e && (At = fe.all[0]?.id ?? null), _u(t), ll(e), n && (o ? await Cr(o) : (Po(null), ur())), Wt(), Nn();
}
async function p1(e, t) {
  const n = bg(t);
  for (const r of n.projects)
    if (!(fe.has(r) || e && e.size <= Hn && !e.has(r)))
      try {
        const s = await kr(r), { entry: a } = fe.open(r, () => ju(r));
        a.record.state.document = s;
      } catch (s) {
        console.error(`could not restore the tab of ${r}`, s);
      }
  if (fe.size === 0) return;
  const o = fe.find(n.active) ?? fe.all[0];
  try {
    await Cr(o);
  } catch (r) {
    yn("open", r);
  }
  Wt(), Nn();
}
function Ci() {
  R.renameProject.disabled = !j.project, R.duplicateProject.disabled = !j.project, R.deleteProject.disabled = !j.project, R.reload.disabled = !j.project;
}
async function Yc(e = null) {
  lo(!1, !1);
  try {
    await qe();
  } catch (t) {
    const n = t instanceof rt ? t.details : null, o = n && typeof n.pid == "number" ? n.pid : null;
    if (!(t instanceof rt) || t.code !== "projectLocked" || o === null || !j.project)
      throw t;
    const r = As.get(j.project) ?? j.project;
    if (!window.confirm(y("projects.recoverLockConfirm", { pid: o, tab: r }))) throw t;
    await wy(j.project, o), await qe(), ge(y("projects.recovered"));
  }
  if (await Pn.projectChanged(e), Ci(), Wt(), ge(y("projects.opened", { name: j.document?.name ?? j.project ?? "" })), j.project)
    try {
      const t = await xy(j.project);
      if (t.reclaimedLock) {
        const { pid: n, host: o } = t.reclaimedLock;
        ge(
          y("projects.reclaimedLock", { pid: n, host: o })
        );
      }
    } catch (t) {
      console.error("could not check for an automatically reclaimed lock", t);
    }
}
R.reload.addEventListener("click", () => {
  Re("reload", async () => {
    await qe(), ge(y("projects.refreshed"));
  });
});
R.newProject.addEventListener("click", () => {
  ho.setOpen(!1), Mg.open();
});
let At = null;
async function m1() {
  const e = fe.active;
  e && (Is(), Po(null), At = e.id, ur());
}
function gv() {
  if (!fe.active) {
    R.canvasEmpty.scrollTop = 0;
    return;
  }
  Je(), Re("home", m1);
}
R.home.addEventListener("click", gv);
Z("home-logo").addEventListener("click", gv);
R.agents.addEventListener("click", () => {
  zc.open();
});
const Xc = [
  ["add-text-section", "toolbar.textButton", R.addText],
  ["add-shape-section", "toolbar.elementsButton", R.addShape],
  ["add-upload-section", "toolbar.uploadsButton", R.addImage],
  ["add-template-section", "toolbar.templatesButton", R.templatesToggle],
  ["add-fonts-section", "toolbar.fontsButton", R.addFonts]
];
function vv(e) {
  for (const t of [R.selectTool, R.addText, R.addShape, R.addImage, R.templatesToggle, R.addFonts]) {
    const n = t === e;
    t.classList.toggle("active", n), t.setAttribute("aria-pressed", String(n));
  }
}
let ps = "add-text-section";
function co() {
  return window.matchMedia("(max-width: 900px)").matches;
}
function zu() {
  return co() ? R.structure.classList.contains("mobile-open") : !R.structure.classList.contains("dock-closed");
}
function Mn(e) {
  e && lo(!1, !1), co() ? R.structure.classList.toggle("mobile-open", e) : R.structure.classList.toggle("dock-closed", !e), R.dockToggle.setAttribute("aria-expanded", String(zu()));
}
function cr() {
  return R.workspace.classList.contains("panels-hidden");
}
function lo(e, t = !0) {
  if (e === cr() || e && R.canvas.hidden) return;
  const n = document.activeElement, o = R.templatesPanel, r = n instanceof HTMLElement && [R.addPanel, R.structure, R.inspector, R.selectTool.closest(".toolrail"), R.positionPopover, o].some((s) => s?.contains(n));
  R.workspace.classList.toggle("panels-hidden", e), sy(e), e && (io(!1), o.classList.contains("open") && (Pn.setOpen(!1), R.openTemplates.hidden = !1), r && (R.canvas.hidden ? R.panelsToggle.getClientRects().length > 0 ? R.panelsToggle : R.home : R.canvas).focus()), t && ge(e ? y("panels.hiddenStatus", { keys: ay("panels.toggle") }) : y("panels.shownStatus"));
}
let Gr = null;
function $r(e = "add-text-section", t = R.addText) {
  lo(!1, !1), ps = e, wr.setVisible(e === "add-fonts-section");
  const n = document.activeElement;
  n instanceof HTMLButtonElement && !R.addPanel.contains(n) ? Gr = n : (R.addPanel.classList.contains("collapsed") || !Gr) && (Gr = t), R.addPanel.classList.remove("collapsed"), co() && Mn(!1);
  const o = Xc.find(([r]) => r === e)?.[1] ?? "toolbar.textButton";
  R.addPanelTitle.dataset.i18n = o, R.addPanelTitle.textContent = y(o);
  for (const [r] of Xc) {
    const s = document.getElementById(r);
    s && (s.hidden = r !== e);
  }
  ji(e === "add-template-section"), R.addPanel.scrollTop = 0, vv(t);
}
function ji(e = !0) {
  const t = e && Pn.isVisible();
  Pn.setOpen(t), R.openTemplates.hidden = t;
}
function An() {
  wr.setVisible(!1), R.addPanel.classList.add("collapsed"), vv(R.selectTool);
}
function h1() {
  const e = Gr;
  An(), Gr = null, e && e.isConnected && e.getClientRects().length > 0 ? e.focus() : R.canvas.hidden || R.canvas.focus();
}
R.addPanelClose.addEventListener("click", An);
R.addText.addEventListener("click", () => $r("add-text-section", R.addText));
R.addShape.addEventListener("click", () => $r("add-shape-section", R.addShape));
R.addImage.addEventListener("click", () => $r("add-upload-section", R.addImage));
R.templatesToggle.addEventListener("click", () => $r("add-template-section", R.templatesToggle));
R.addFonts.addEventListener("click", () => {
  Re("fonts", () => Ls());
});
async function Ls(e = !1) {
  $r("add-fonts-section", R.addFonts), await wr.reload(), e && wr.focusInstall();
}
async function g1(e) {
  try {
    return ((await Hf()).packs.mono ?? []).find((n) => e.includes(n));
  } catch {
    return;
  }
}
async function v1(e) {
  const t = await Hy(), n = (e === "caption" ? await g1(t) : void 0) ?? t[0];
  if (!n) {
    ge(y("fonts.noneInstalled"), "error"), await Ls(!0);
    return;
  }
  if (!j.project || !j.document) return;
  const o = {
    plain: { text: "Add text", fontSize: 24, width: 460, height: 80 },
    heading: { text: "Add a heading", fontSize: 64, width: 600, height: 100 },
    subheading: { text: "Add a subheading", fontSize: 36, width: 520, height: 64 },
    body: { text: "Add body text", fontSize: 22, width: 460, height: 120 },
    caption: { text: "Add a caption", fontSize: 16, width: 360, height: 40 }
  }[e], r = {
    x: Math.round((j.document.canvas.width - o.width) / 2),
    y: Math.round((j.document.canvas.height - o.height) / 2),
    width: o.width,
    height: o.height
  }, a = (await fo(
    j.project,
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
    Me(j.document)
  )).created?.[0];
  a && (j.selection = [a]);
  const i = { plain: "text.plain", heading: "text.heading", subheading: "text.subheading", body: "text.body", caption: "text.caption" }[e];
  ge(y("editor.addedText", { preset: y(i) })), await qe();
  const l = Ru();
  l?.type === "text" && Sr(l);
}
async function y1(e) {
  if (!j.project || !j.document) return;
  const t = {
    rect: { width: 320, height: 240 },
    ellipse: { width: 320, height: 240 },
    line: { width: 400, height: 24 }
  }[e], n = {
    x: Math.round((j.document.canvas.width - t.width) / 2),
    y: Math.round((j.document.canvas.height - t.height) / 2),
    width: t.width,
    height: t.height
  }, o = e === "line" ? { stroke: { color: Rg, width: Ng } } : { fill: ku }, r = e === "rect" ? { kind: "rect", cornerRadius: 0 } : { kind: e }, a = (await fo(
    j.project,
    {
      op: "create",
      position: { at: "root" },
      transform: n,
      type: "shape",
      shape: r,
      ...o
    },
    Me(j.document)
  )).created?.[0];
  a && (j.selection = [a]);
  const i = { rect: "shapes.rectangle", ellipse: "shapes.ellipse", line: "shapes.line" }[e];
  ge(y("editor.addedShape", { kind: y(i) })), await qe();
}
async function b1(e) {
  if (!j.project || !j.document) return;
  const t = 320, n = 240, o = {
    x: Math.round((j.document.canvas.width - t) / 2),
    y: Math.round((j.document.canvas.height - n) / 2),
    width: t,
    height: n
  }, s = (await fo(
    j.project,
    {
      op: "create",
      position: { at: "root" },
      transform: o,
      type: "shape",
      shape: { kind: "path", d: e },
      fill: ku
    },
    Me(j.document)
  )).created?.[0];
  s && (j.selection = [s]), ge(y("editor.addedPath")), await qe();
}
R.addPanel.addEventListener("click", (e) => {
  const t = e.target, o = t.closest("[data-text-preset]")?.dataset.textPreset;
  o && Re(`add ${o}`, () => v1(o));
  const r = t.closest("[data-shape]")?.dataset.shape;
  (r === "rect" || r === "ellipse" || r === "line") && Re(`add ${r}`, () => y1(r)), r === "path" && ks("editor.addPathTitle", "editor.pathDataLabel", "editor.addPathButton", (s) => {
    Re("add path", () => b1(s));
  });
});
R.undo.addEventListener("click", () => {
  Re("undo", async () => {
    if (!j.project) return;
    const e = await Zf(j.project);
    ge(y("status.undoDone", { version: e.version })), await qe();
  });
});
R.redo.addEventListener("click", () => {
  Re("redo", async () => {
    if (!j.project) return;
    const e = await Iy(j.project);
    ge(y("status.redoDone", { version: e.version })), await qe();
  });
});
R.exportButton.addEventListener("click", () => Tg.open());
Dy((e) => Jc(
  e,
  e.type === "image/svg+xml" || e.name.toLowerCase().endsWith(".svg") ? "svg" : "image"
));
Ly(w1);
function w1(e) {
  Re("add asset", async () => {
    if (!j.project || !j.document) return;
    const { width: t, height: n } = ig(e, j.document.canvas), o = {
      x: Math.round((j.document.canvas.width - t) / 2),
      y: Math.round((j.document.canvas.height - n) / 2),
      width: t,
      height: n
    }, r = e.mediaType === "image/svg+xml" ? { op: "create", position: { at: "root" }, transform: o, type: "svg", asset: e.id } : { op: "create", position: { at: "root" }, transform: o, type: "image", asset: e.id, fit: "contain" }, s = await fo(j.project, r, Me(j.document));
    s.created?.length && (j.selection = s.created), ge(y("uploads.addedVersion", { name: Uy(e), version: s.version })), await qe();
  });
}
function yv(e, t) {
  return new Promise((n, o) => {
    Ht.enqueue({
      label: e,
      coalesceKey: null,
      run: async () => {
        try {
          await t(), n();
        } catch (r) {
          const s = r instanceof rt ? r.code === "malformedRequest" ? r.message : Es(r) : String(r);
          o(new Error(s));
        }
      },
      onError: (r) => o(r instanceof Error ? r : new Error(String(r)))
    });
  });
}
Z("open-generated").addEventListener("click", () => {
  if (!j.project) {
    ge(y("generated.needsProject"), "error");
    return;
  }
  Pg.insert((e) => yv("insert generated layer", async () => {
    if (!j.project || !j.document) return;
    const t = await Oy(j.project, e, Me(j.document));
    j.selection = [t.layer], ge(y("generated.addedVersion", { version: t.version })), await qe();
  }));
});
function Jc(e, t, n) {
  e && Re(t === "svg" ? "add vector" : "add image", async () => {
    if (!(!j.project || !j.document)) {
      R.uploadFeedback.textContent = y("uploads.uploading", { name: e.name });
      try {
        const o = await rl(j.project, e), r = o.asset.mediaType === "image/svg+xml" || t === "svg", { width: s, height: a } = ig(
          o.asset,
          j.document.canvas
        ), i = Math.round(n?.x ?? (j.document.canvas.width - s) / 2), l = Math.round(n?.y ?? (j.document.canvas.height - a) / 2), u = r ? {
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
        }, d = await fo(
          j.project,
          u,
          o.version
        );
        d.created?.length && (j.selection = d.created), ge(y("uploads.addedVersion", { name: e.name, version: d.version })), R.uploadFeedback.textContent = y("uploads.added", { name: e.name }), await qe();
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
  if (!t || !j.document) return;
  const n = R.canvas.getBoundingClientRect();
  if (e.clientX < n.left || e.clientX > n.right || e.clientY < n.top || e.clientY > n.bottom) {
    Jc(t, t.type === "image/svg+xml" ? "svg" : "image");
    return;
  }
  const o = {
    x: (e.clientX - n.left) / n.width * j.document.canvas.width - 150,
    y: (e.clientY - n.top) / n.height * j.document.canvas.height - 100
  };
  Jc(t, t.type === "image/svg+xml" ? "svg" : "image", o);
});
function _o(e) {
  js = e, Dt();
}
R.historyShortcut.addEventListener("click", () => _o("history"));
R.dockToggle.addEventListener("click", () => {
  const e = !zu();
  Mn(e), e && (co() && An(), R.layersTab.focus());
});
R.selectTool.addEventListener("click", () => {
  j.document && (An(), Pn.setOpen(!1), co() && Mn(!1), R.canvas.focus());
});
R.positionClose.addEventListener("click", () => io(!1));
R.positionPopover.addEventListener("click", (e) => {
  const t = e.target.closest(
    "[data-canvas-anchor], [data-layout]"
  ), n = t?.dataset.canvasAnchor;
  if (n && !t.disabled && j.selection.length > 0 && j.document) {
    const a = Ts(), i = rv(a);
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
    const d = [], m = u.horizontal === "left" ? 0 : u.horizontal === "right" ? j.document.canvas.width - i.width : (j.document.canvas.width - i.width) / 2, f = u.vertical === "top" ? 0 : u.vertical === "bottom" ? j.document.canvas.height - i.height : (j.document.canvas.height - i.height) / 2;
    for (const h of Xt())
      d.push({ op: "move", id: h.id, dx: m - i.x, dy: f - i.y });
    io(!1), XE(`place layer ${t.title.toLowerCase()}`, d);
    return;
  }
  const o = t?.dataset.layout;
  if (!o || t.disabled || j.selection.length === 0) return;
  const r = [...j.selection];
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
  s && (io(!1), me("arrange layers", s));
});
document.addEventListener("pointerdown", (e) => {
  const t = e.target;
  al() && !R.positionPopover.contains(t) && !R.inspector.contains(t) && io(!1), dn.isOpen() && !R.contextMenu.contains(t) && dn.close();
});
R.openTemplates.addEventListener("click", () => {
  if (!Pn.isVisible()) {
    ge(y("editor.noSlotsHint")), An(), _o("properties"), Mn(!0);
    return;
  }
  ji(!0), R.templatesPanel.scrollIntoView({ block: "nearest" });
});
R.templatesClose.addEventListener("click", () => ji(!1));
R.zoomOut.addEventListener("click", () => Ms(Ns() / 1.2));
R.zoomIn.addEventListener("click", () => Ms(Ns() * 1.2));
R.zoomValue.addEventListener("click", () => Ms(null));
R.zoom100.addEventListener("click", () => Ms(1));
R.zoomFit.addEventListener("click", () => Ms(null));
R.panelsToggle.addEventListener("click", () => lo(!cr()));
R.editCanvas.addEventListener("click", () => {
  dn.close(), j.selection = [], Dt(), mt(), pt(), _o("properties"), lo(!1, !1), Mn(!0);
});
R.stageViewport.addEventListener("wheel", (e) => {
  if (!(e.ctrlKey || e.metaKey) || (e.preventDefault(), j.drag || R.overlay.querySelector(".selection-marquee"))) return;
  const t = e.deltaMode === WheelEvent.DOM_DELTA_LINE ? e.deltaY * 16 : e.deltaMode === WheelEvent.DOM_DELTA_PAGE ? e.deltaY * R.stageViewport.clientHeight : e.deltaY, n = Math.exp(-t * Math.log(1.1) / 100);
  a1(n, e.clientX, e.clientY);
}, { passive: !1 });
R.stageViewport.addEventListener("scroll", () => {
  !j.document || R.canvas.hidden || !Du() || (zt && (zt.stale = !0), Tn());
}, { passive: !0 });
function bv() {
  R.structure.classList.remove("mobile-open"), co() && (wr.setVisible(!1), R.addPanel.classList.add("collapsed")), R.dockToggle.setAttribute("aria-expanded", String(zu()));
}
const x1 = new MutationObserver(xi);
for (const e of [R.workspace, R.addPanel, R.structure])
  x1.observe(e, { attributes: !0, attributeFilter: ["class"] });
const uc = R.statusChromeRoot.querySelector(".notice-stack");
uc && new ResizeObserver(() => {
  const e = uc.offsetHeight;
  R.workspace.style.setProperty("--notice-height", `${e}px`), R.workspace.toggleAttribute("data-notice", e > 0), xi();
}).observe(uc);
window.addEventListener("resize", () => {
  xi(), bv();
});
const S1 = new ResizeObserver(xi);
S1.observe(R.stageViewport);
bv();
let jr = !1, qr = null, Bu = !1, wv = !1, lr = null;
window.addEventListener("keydown", (e) => {
  ["Shift", "Control", "Alt", "Meta"].includes(e.key) || (Bu = !0);
}, { capture: !0 });
window.addEventListener("pointerdown", () => {
  Bu = !1;
}, { capture: !0 });
window.addEventListener("focusin", () => {
  wv = Bu;
}, { capture: !0 });
R.stageViewport.addEventListener("pointermove", (e) => {
  e.pointerType !== "touch" && (lr = { x: e.clientX, y: e.clientY });
}, { passive: !0 });
R.stageViewport.addEventListener("pointerleave", () => {
  lr = null;
});
R.canvas.addEventListener("blur", () => {
  delete R.canvas.dataset.pointerFocus;
});
function C1() {
  if (!lr) return !1;
  const e = document.elementFromPoint(lr.x, lr.y);
  return e !== null && R.stageViewport.contains(e);
}
function j1(e) {
  e.pointerType !== "touch" && (lr = { x: e.clientX, y: e.clientY }), !(!j.document || R.canvas.hidden) && (Vu(e.target) || (R.canvas.dataset.pointerFocus = "", document.activeElement !== R.canvas && R.canvas.focus({ preventScroll: !0 })));
}
window.addEventListener("keyup", (e) => {
  ov(e) || e.code === "Space" && (jr && e.preventDefault(), jr = !1, R.stageViewport.classList.remove("pan-ready"));
});
window.addEventListener("blur", () => {
  jr = !1, R.stageViewport.classList.remove("pan-ready"), qr?.();
});
R.stageViewport.addEventListener("pointerdown", (e) => {
  if (j1(e), e.button !== 1 && !(jr && e.button === 0)) {
    ao();
    return;
  }
  e.preventDefault(), e.stopPropagation(), qr?.();
  let t = { x: e.clientX, y: e.clientY };
  R.stageViewport.classList.add("panning");
  const n = (s) => {
    s.pointerId === e.pointerId && (i1(s.clientX - t.x, s.clientY - t.y), t = { x: s.clientX, y: s.clientY });
  }, o = () => {
    window.removeEventListener("pointermove", n), window.removeEventListener("pointerup", r), window.removeEventListener("pointercancel", r), window.removeEventListener("blur", o), R.stageViewport.classList.remove("panning"), qr === o && (qr = null), zt && (ao(), Tn());
  }, r = (s) => {
    s.pointerId === e.pointerId && o();
  };
  qr = o, window.addEventListener("pointermove", n), window.addEventListener("pointerup", r), window.addEventListener("pointercancel", r), window.addEventListener("blur", o, { once: !0 });
}, { capture: !0 });
R.overlay.addEventListener("pointerdown", (e) => {
  if (jr || e.target !== R.overlay || e.button !== 0 || !j.document) return;
  e.preventDefault();
  const t = R.canvas.getBoundingClientRect(), n = (l) => Math.min(t.right, Math.max(t.left, l)), o = (l) => Math.min(t.bottom, Math.max(t.top, l)), r = { x: n(e.clientX), y: o(e.clientY) }, s = document.createElement("div");
  s.className = "selection-marquee", R.overlay.append(s);
  const a = (l) => {
    const u = n(l.clientX), d = o(l.clientY), m = Math.min(r.x, u), f = Math.min(r.y, d), h = Math.max(r.x, u), g = Math.max(r.y, d);
    s.style.left = `${(m - t.left) / t.width * 100}%`, s.style.top = `${(f - t.top) / t.height * 100}%`, s.style.width = `${(h - m) / t.width * 100}%`, s.style.height = `${(g - f) / t.height * 100}%`;
  }, i = (l) => {
    window.removeEventListener("pointermove", a), window.removeEventListener("pointerup", i);
    const u = n(l.clientX), d = o(l.clientY), m = {
      left: Math.min(r.x, u),
      top: Math.min(r.y, d),
      right: Math.max(r.x, u),
      bottom: Math.max(r.y, d)
    }, f = [...R.overlay.querySelectorAll(".layer-hitbox")].filter((h) => {
      const g = h.getBoundingClientRect();
      return g.right >= m.left && g.left <= m.right && g.bottom >= m.top && g.top <= m.bottom;
    }).map((h) => h.dataset.id).filter((h) => !!h);
    j.selection = e.shiftKey ? [.../* @__PURE__ */ new Set([...j.selection, ...f])] : f, Dt(), pt(), mt();
  };
  window.addEventListener("pointermove", a), window.addEventListener("pointerup", i);
});
const k1 = 'button, a[href], summary, [role="button"], [role="link"], [role="menuitem"], [role="option"], [role="tab"], [role="treeitem"]', E1 = 'dialog, [role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"]';
function R1(e) {
  if (!j.document || R.canvas.hidden || j.editingText || bt.isOpen() || dn.isOpen()) return !1;
  const t = e instanceof Element ? e : null;
  return !t || t === document.body || t === document.documentElement ? !0 : Vu(t) || t.closest(E1) ? !1 : t === R.canvas || !wv && C1() ? !0 : R.stageViewport.contains(t) && !t.closest(k1);
}
function Vu(e) {
  const t = e;
  return t ? t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable : !1;
}
window.addEventListener("keydown", (e) => {
  if (!j.project && e.key !== "Escape" || ov(e)) return;
  if (e.key === "Escape" && un) {
    e.preventDefault(), Je();
    return;
  }
  const t = Zv("panels.toggle", e);
  if (t.includes("global")) {
    e.preventDefault(), lo(!cr());
    return;
  }
  if (Vu(e.target)) return;
  if (t.includes("canvas") && e.target === R.canvas && !R.canvas.hidden && !j.editingText && !bt.isOpen() && !dn.isOpen() && !R.templatesPanel.classList.contains("open") && !(document.activeElement instanceof Element && document.activeElement.closest("[data-resize-handle], .rotation-handle"))) {
    e.preventDefault(), lo(!cr());
    return;
  }
  if (e.target instanceof Element && e.target.closest("button[data-text-align]") && (e.key === "Enter" || e.code === "Space")) return;
  const n = e.ctrlKey || e.metaKey;
  if (e.code === "Space") {
    if (!R1(e.target)) return;
    jr = !0, R.stageViewport.classList.add("pan-ready"), e.preventDefault();
    return;
  }
  if (n && e.key.toLowerCase() === "z") {
    e.preventDefault(), (e.shiftKey ? R.redo : R.undo).click();
    return;
  }
  const o = e.key.toLowerCase();
  if (n && o === "c") {
    e.preventDefault(), Ea();
    return;
  }
  if (n && o === "x") {
    e.preventDefault(), Xt().every(dt) && Ea() && ds("cut layers");
    return;
  }
  if (n && o === "v") {
    e.preventDefault(), pv();
    return;
  }
  if (n && o === "d") {
    e.preventDefault();
    const u = Xt();
    u.length && u.every(dt) && Mt("duplicate", u.map((d) => ({ op: "duplicate", id: d.id })));
    return;
  }
  if (n && o === "g") {
    e.preventDefault();
    const u = Xt();
    if (e.shiftKey) {
      const d = u.length === 1 && u[0]?.type === "group" ? u[0] : null;
      d && me("ungroup", { op: "ungroup", id: d.id });
    } else u.length > 1 && u.every(dt) && me("group", { op: "group", ids: u.map((d) => d.id) });
    return;
  }
  if (e.key === "F10" && e.shiftKey) {
    e.preventDefault();
    const u = R.canvas.getBoundingClientRect();
    fs(u.left + u.width / 2, u.top + u.height / 2);
    return;
  }
  if (e.key === "Escape") {
    if (dn.isOpen()) {
      dn.close(), R.canvas.focus();
      return;
    }
    if (bt.isOpen()) {
      bt.close();
      return;
    }
    if (!R.addPanel.classList.contains("collapsed") && !cr()) {
      e.preventDefault(), h1();
      return;
    }
    j.selection = [], dn.close(), io(!1), Dt(), mt(), pt();
    return;
  }
  const r = Ru(), s = Xt();
  if ((e.key === "Enter" || e.key === "F2") && r?.type === "text" && dt(r)) {
    e.preventDefault(), Sr(r);
    return;
  }
  if (s.length === 0 || s.some((u) => !dt(u))) return;
  if (e.key === "Delete" || e.key === "Backspace") {
    e.preventDefault(), ds();
    return;
  }
  const a = e.shiftKey ? 10 : 1, l = {
    ArrowLeft: [-a, 0],
    ArrowRight: [a, 0],
    ArrowUp: [0, -a],
    ArrowDown: [0, a]
  }[e.key];
  l && (e.preventDefault(), Mt("nudge selection", s.map((u) => ({
    op: "move",
    id: u.id,
    dx: l[0],
    dy: l[1]
  }))));
});
function ur() {
  Je(), lo(!1, !1), il(null), R.canvas.hidden = !0, R.canvasControlsRoot.hidden = !0, R.canvasHints.hidden = !0, iv(), n1(), hv(), ps === "add-fonts-section" && An(), Pn.setOpen(!1), R.canvasEmpty.hidden = !1, Zt.show(), Ci(), R.undo.disabled = !0, R.redo.disabled = !0, R.version.textContent = "–", Dt(), mt(), pt();
}
function Hu() {
  return fe.size < br ? !0 : (ge(y("home.tabLimit", { max: br }), "error"), !1);
}
async function xv(e) {
  try {
    return await ki(e), !0;
  } catch (t) {
    const n = t instanceof rt ? Es(t) : String(t);
    return ge(y("home.createdClosed", { id: e, error: n }), "error"), Zt.refresh(), !1;
  }
}
async function Sv(e, t) {
  try {
    await Promise.all([Kr.pause(e), ll(e), Hg()]);
    const n = await t();
    return Kr.forget(e), Zt.forget(e), As.delete(e), n;
  } catch (n) {
    throw cl(e), Kr.resume(e), n;
  }
}
function Cv(e, t) {
  ks("projects.renameTitle", "common.name", "projects.rename", (n) => {
    Re("rename project", async () => {
      const o = await Sv(e, () => qy(e, n));
      ge(y("projects.renamed", { oldName: t ?? e, newName: n }));
      const r = fe.find(e);
      r && fe.rename(e, o.project) && (r.record.state.project = o.project, At === e && (At = o.project), cl(o.project), Nn()), await ki(), r && fe.active === r && (ho.setCurrentProject(o.project), await qe()), Wt();
    });
  });
}
function jv(e, t) {
  ks("projects.duplicateTitle", "common.name", "projects.duplicate", (n) => {
    Re("copy project", async () => {
      if (!Hu()) return;
      const o = await $y(e, n);
      await xv(o.id) && ge(y("projects.duplicated", { name: t ?? e, newName: o.id }));
    });
  });
}
function kv(e, t) {
  const n = t && t !== e ? `${t} (${e})` : e, o = y("projects.deleteConfirm", { name: n });
  window.confirm(o) && Re("delete project", async () => {
    await Sv(e, () => Ky(e)), await f1(e), ge(y("projects.deleted", { name: n })), await ki();
  });
}
R.renameProject.addEventListener("click", () => {
  const e = j.project;
  e && (bt.isOpen() && bt.close(), Cv(e, j.document?.name ?? null));
});
R.duplicateProject.addEventListener("click", () => {
  const e = j.project;
  e && (bt.isOpen() && bt.close(), jv(e, j.document?.name ?? null));
});
R.deleteProject.addEventListener("click", () => {
  const e = j.project;
  e && (bt.isOpen() && bt.close(), kv(e, j.document?.name ?? null));
});
function Ra(e = Hn + 1) {
  return Pa("", e, { sort: "modified" });
}
async function Ev() {
  try {
    ho.setPageSets(await Cy());
  } catch (e) {
    console.error("could not read the page sets", e);
  }
}
async function ki(e, t = !1) {
  e && (R.search.value = "");
  const n = R.search.value.trim(), o = await (n ? Pa(n) : Ra());
  qu(o.projects, n, o.unreadable), t || (Ev(), e ? await Ds(e) : await Zt.refresh(n ? void 0 : o));
}
function qu(e, t, n = []) {
  Rv = Su({ projects: [...e], unreadable: [...n] });
  for (const o of e) o.name && As.set(o.id, o.name);
  ho.setProjects(e, t, j.project, n);
}
let Na = [], Sn = [], Ei = !1, ia = 0, Zc = !1;
function N1(e, t) {
  if (e.name) return e.name;
  const n = sl(e), o = n === "rect" ? "shapes.rectangle" : n === "ellipse" ? "shapes.ellipse" : n === "path" ? "shapes.path" : n === "line" ? "shapes.line" : e.type === "text" ? "toolbar.textButton" : "editor.layerGeneric";
  return `${y(o)} ${Ce(t + 1)}`;
}
function $f(e) {
  const t = /* @__PURE__ */ new Map();
  for (const [n, { layer: o }] of Ke($e(e)).entries())
    t.set(o.id, N1(o, n));
  return t;
}
function Fo() {
  const e = j.document, t = /* @__PURE__ */ new Map();
  function n(o) {
    const r = fe.find(o.project)?.record.state.document;
    if (!(!r || r.id !== o.documentId))
      return t.has(r) || t.set(r, $f(r)), t.get(r);
  }
  py({
    agents: Na,
    polling: Ei,
    workspace: ij(Sn, As, e ? void 0 : n),
    project: e && j.project ? cj(Sn, j.project, e.id, $o, $f(e)) : []
  });
}
function Qc(e) {
  Na = e, mc(e.length);
}
async function _f(e) {
  return j.project !== e.project && await Ds(e.project), j.project !== e.project ? !1 : !j.document || j.document.id !== e.documentId ? (ge(y("activity.layerMissing"), "error"), !1) : !0;
}
Qv({
  open() {
    if (!j.project) {
      Fy();
      return;
    }
    co() && An(), Mn(!0), _o("activity"), document.getElementById("activity-tab")?.focus();
  },
  focus(e) {
    Re("focus layer", async () => {
      if (!e.canFocus || !e.layerId || !await _f(e)) return;
      const t = j.document, n = t && _y(t, e.layerId);
      if (!n) {
        ge(y("activity.layerMissing"), "error");
        return;
      }
      j.selection = [e.layerId], mt(), pt(), Dt(), co() && Mn(!1), ao();
      const o = Ns(), r = yi();
      j.pan = {
        x: (R.stageViewport.clientWidth + r.left - r.right) / 2 - (n.x + n.width / 2) * o,
        y: (R.stageViewport.clientHeight + r.top - r.bottom) / 2 - (n.y + n.height / 2) * o
      }, Iu(j.pan), Tn(), R.canvas.focus({ preventScroll: !0 });
    });
  },
  undo(e) {
    Re("undo agent step", async () => {
      if (!(!e.canUndo || !await _f(e))) {
        try {
          const t = await Zf(e.project, {
            agentTransaction: e.transaction,
            expectedVersion: e.version
          });
          ge(y("status.undoDone", { version: t.version }));
        } catch (t) {
          if (t instanceof rt && (t.code === "agentStepChanged" || t.code === "versionConflict")) {
            await qe(), Wu(), ge(y("activity.agentStepChanged"), "error");
            return;
          }
          throw t;
        }
        await qe();
      }
    });
  }
});
async function Wu() {
  const e = ++ia, t = Sn, n = Na;
  try {
    const o = await zy();
    if (e !== ia || o.type !== "snapshot") return;
    n === Na && Qc(o.agents);
    const r = Sn;
    Sn = aj(o.activity, t, r);
    for (const { id: s, record: a } of fe.all) {
      const i = Sn.find((l) => l.project === s && l.documentId === a.state.document?.id);
      i && !r.some((l) => l.transaction === i.transaction && l.project === s) && Gn(!1, { project: s, documentId: i.documentId, edit: i });
    }
    Fo();
  } catch {
    e === ia && Ei && Nv();
  }
}
function P1(e) {
  switch (e.type) {
    case "agents":
      Qc(e.agents), Wy(e.agents);
      return;
    case "snapshot":
      ia++, Qc(e.agents), Sn = e.activity.slice().reverse(), Gn(Zc), Zc = !0;
      break;
    case "project": {
      const t = e.activity;
      Sn = sj(Sn, t);
      const n = j.project === t.project && eo();
      if (Gn(!1, { project: t.project, documentId: t.documentId, edit: t }), n) return;
      break;
    }
    case "assets":
      Gn(!1, e);
      break;
    case "workspace":
      Wu(), Gn(!0);
      return;
  }
  Fo();
}
let Rv = "", Ff = !0;
async function Nv() {
  if (Ff)
    try {
      const { count: e } = await By();
      (!Zc || Ei) && mc(e);
    } catch (e) {
      e instanceof rt && e.code.startsWith("http4") && (Ff = !1, mc(null));
    }
}
let Cn = null;
function T1(e) {
  return e instanceof HTMLInputElement || e instanceof HTMLTextAreaElement || e instanceof HTMLElement && e.isContentEditable;
}
document.addEventListener("input", (e) => {
  e.target === R.search || e.target instanceof Node && R.canvasEmpty.contains(e.target) || T1(e.target) && (Cn = e.target);
}, !0);
document.addEventListener("change", (e) => {
  e.target === Cn && (Cn = null);
}, !0);
document.addEventListener("focusout", (e) => {
  e.target === Cn && (Cn = null);
}, !0);
function M1() {
  return Cn instanceof Node && !Cn.isConnected && (Cn = null), Cn !== null;
}
function Pv() {
  return document.visibilityState === "visible" && !j.drag && !un && !zt && !j.editingText && !M1() && rs() && !document.body.classList.contains("stopped");
}
function eo() {
  return !kg && Pv();
}
const Pt = /* @__PURE__ */ new Map();
let Os = !1, el = 0, tl, nl = !1, zr = 0;
function Gn(e, t) {
  if (rs()) {
    if (e)
      for (const { id: n, record: o } of fe.all) {
        const r = o.state.document;
        r && !Pt.has(n) && Pt.set(n, { project: n, documentId: r.id });
      }
    t && fe.has(t.project) && Pt.set(t.project, t), (!t || t.project !== j.project) && (Os = !0, el++), Ri();
  }
}
function Ri(e = 0) {
  nl || document.visibilityState !== "visible" || !rs() || !Os && !Pt.size || (window.clearTimeout(tl), !e && eo() ? D1() : tl = window.setTimeout(() => Ri(), e || 100));
}
document.addEventListener("visibilitychange", () => {
  !j.project && document.visibilityState === "visible" ? Gn(!1) : Ri();
});
async function A1(e) {
  const { project: t, documentId: n, edit: o } = e, r = fe.find(t), s = r?.record.state.document;
  if (!r || !s || n !== s.id) return;
  const a = r === fe.active, i = a ? $o : r.record.historySnapshot;
  if (o && o.transaction === i?.entries.at(-1)?.transaction && o.version === Me(s)) return;
  const l = await Ht.outcome(a ? "follow" : "follow tab", async () => {
    const u = await kr(t);
    if (fe.find(t) !== r || u.id !== n) return;
    if (!Pv() || Ht.size) {
      Pt.get(t) === e && Pt.set(t, { ...e });
      return;
    }
    const d = Me(s) === Me(u) && JSON.stringify(s) === JSON.stringify(u);
    if (r === fe.active)
      d ? zg() : go(u, !0), o?.actor.kind === "agent" && o.version === Me(u) && iy([...o.created, ...o.changed], o.actor.detail ?? null, d ? s : u);
    else {
      if (d) return;
      const m = r.record;
      m.state.document = u;
      const f = new Set(Ke($e(u)).map(({ layer: h }) => h.id));
      m.state.selection = m.state.selection.filter((h) => f.has(h)), m.historySnapshot = null, fe.markChanged(t), j.project || Fo(), Wt(), Fu(r);
    }
  }, { background: !0 });
  if (l.status === "refused") {
    const u = l.error;
    if (u instanceof rt && u.code === "noSuchProject") {
      Os = !0;
      return;
    }
    throw u;
  }
}
async function I1() {
  const e = el, t = R.search.value.trim(), n = await Ra();
  if (!eo()) return;
  if (Zt.refresh(n, !0), !R.projectMenu.parentElement.hasAttribute("data-open")) {
    const s = t ? await Pa(t) : n;
    if (!eo() || t !== R.search.value.trim()) return;
    Su(s) !== Rv && qu(s.projects, t, s.unreadable);
  }
  let o = n.projects, r = Hn + 1;
  for (; o.length === r && fe.all.some((s) => !o.some((a) => a.id === s.id)); )
    if (r *= 2, o = (await Ra(r)).projects, !eo()) return;
  for (const { id: s, record: a } of fe.all) {
    const i = a.state.document, l = o.find((u) => u.id === s);
    i && l && l.documentId === i.id && l.version !== Me(i) && !Pt.has(s) && Pt.set(s, { project: s, documentId: i.id });
  }
  e === el && (Os = !1);
}
async function D1() {
  nl = !0;
  try {
    const e = j.project && Pt.get(j.project), t = [...Pt.values()];
    e && t.sort((n, o) => +(o === e) - +(n === e));
    for (const n of t) {
      if (!eo()) break;
      Pt.get(n.project) === n && (await A1(n), Pt.get(n.project) === n && eo() && Pt.delete(n.project));
    }
    Os && eo() && await I1(), zr = 0;
  } catch {
    zr = Math.min(5e3, zr ? zr * 2 : 300);
  } finally {
    nl = !1, Ri(zr);
  }
}
const L1 = lj({
  receive: P1,
  polling(e) {
    Ei = e, Fo();
  },
  poll() {
    document.visibilityState === "visible" && (Wu(), Gn(!1));
  }
});
R.shutdown.addEventListener("click", () => {
  window.confirm(y("projects.stopConfirm")) && Re("stop", async () => {
    await Vy(), L1(), window.clearTimeout(tl), R.shutdown.disabled = !0, document.body.classList.add("stopped"), ge(y("app.stopped"));
  });
});
Re("start", async () => {
  const [e, t] = await Promise.all([vE, gE]), n = bg(t).projects.length === 0 ? requestAnimationFrame(() => Zt.showLoading()) : null, o = await hE;
  n !== null && cancelAnimationFrame(n), R.shutdown.hidden = !e.canShutdown, as = Lj(e.version), Z("setting-version").textContent = e.version, Z("setting-executable").textContent = e.executable ?? "—";
  const r = Ev();
  Nv(), Og();
  const s = "error" in o ? null : o;
  s && qu(s.projects, "", s.unreadable), await p1(s ? new Set(s.projects.map((a) => a.id)) : null, t), fe.active || (Wt(), Ci(), "error" in o ? Zt.showError(o.error) : Zt.show(o)), await Promise.all([r, NE]), ge(y("status.ready", { version: e.version }));
});
