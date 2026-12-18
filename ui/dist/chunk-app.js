import { m as Np, i as _l, c as cn, u as ze, O as Sr, a as Pp, g as bo, b as Tp, d as Da, A as Ze, s as Hy, v as Me, e as Wc, f as Wy, h as Os, j as qc, k as qy, l as Mp, n as Uy, o as Pd, p as Ky, r as Yy, q as Xy, C as Ap, t as ga, w as Ip, x as Gy, y as Bl, z as Jy, B as Zy, D as jr, E as Qy, S as Dp, F as Td, G as Md, H as Lp, I as Ve, J as De, K as ps, L as La, M as eb, N as tb, P as Ad, Q as nb, R as Vl, T as ob, U as Op, V as cs, W as Uc, X as si, Y as rb, Z as $p, _ as sb, $ as ab, a0 as ib, a1 as cb, a2 as lb, a3 as ai, a4 as Id, a5 as ub, a6 as db, a7 as fb, a8 as pb, a9 as hb, aa as mb, ab as gb, ac as zp, ad as _r, ae as vb, af as yb, ag as bb, ah as Fp, ai as wb, aj as xb, ak as Sb, al as _p, am as Hl, an as jb, ao as Wl, ap as Cb, aq as kb, ar as Eb, as as Rb, at as hs, au as Bp, av as Nb, aw as Pb, ax as Vp, ay as Tb, az as Hp, aA as Mb, aB as ql, aC as Wp, aD as Ab, aE as Ib, aF as qp, aG as Db, aH as Lb, aI as Ob, aJ as Dd, aK as Ld, aL as wo, aM as $b, aN as zb, aO as Fb, aP as Up, aQ as _b, aR as Bb, aS as Vb, aT as Hb, aU as Wb, aV as qb, aW as Ub, aX as Kb, aY as Kc, aZ as Yb, a_ as Xb, a$ as Gb, b0 as Jb, b1 as Zb, b2 as Qb } from "./chunk-main.js";
import { z as Oa, r as p, C as ew, D as po, q as Cr, t as vn, R as Jn, M as tw, E as nw, f as fe, u as ee, v as Ul, w as En, F as Kl, j as c, B as ie, H as Kp, a as Pe, c as Fe, n as Oe, x as kr, d as wn, b as Br, I as Yp, l as xt, J as Lt, P as Vt, p as ii, K as Xp, N as ow, O as rw, Q as sw, S as Yl, V as Xl, U as $t, W as xo, g as it, h as Ue, X as $a, Y as Ho, Z as Vr, e as Gp, _ as aw, A as yn, $ as va, L as Jp, m as He, i as Te, T as Z, k as ce, G as xe, a0 as iw, y as Gl } from "./chunk-mantine-root.js";
import { a as Ye, u as Rt, C as ci, I as zt, b as cw, d as lw, c as _t, r as Od, T as $d, S as he } from "./chunk-Title.js";
import { t as v, formatNumber as we, formatCount as yt, getLocale as Hr, setLocale as uw } from "./i18n.js";
function za(e, t) {
  return (n) => {
    if (typeof n != "string" || n.trim().length === 0) throw new Error(t);
    return `${e}-${n}`;
  };
}
function Er(e, t) {
  let n = e;
  for (; (n = n.parentElement) && !n.matches(t); ) ;
  return n;
}
function zd(e, t, n) {
  for (let o = e - 1; o >= 0; o -= 1) if (!t[o].disabled) return o;
  if (n) {
    for (let o = t.length - 1; o > -1; o -= 1) if (!t[o].disabled) return o;
  }
  return e;
}
function Fd(e, t, n) {
  for (let o = e + 1; o < t.length; o += 1) if (!t[o].disabled) return o;
  if (n) {
    for (let o = 0; o < t.length; o += 1) if (!t[o].disabled) return o;
  }
  return e;
}
function dw(e, t, n) {
  return Er(e, n) === Er(t, n);
}
function $s({ parentSelector: e, siblingSelector: t, onKeyDown: n, loop: o = !0, activateOnFocus: r = !1, dir: s = "rtl", orientation: a }) {
  return (i) => {
    n?.(i);
    const l = Array.from(Er(i.currentTarget, e)?.querySelectorAll(t) || []).filter((g) => dw(i.currentTarget, g, e)), u = l.findIndex((g) => i.currentTarget === g), f = Fd(u, l, o), h = zd(u, l, o), d = s === "rtl" ? h : f, m = s === "rtl" ? f : h;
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
        i.stopPropagation(), i.preventDefault(), l[Fd(-1, l, !1)]?.focus();
        break;
      case "End":
        i.stopPropagation(), i.preventDefault(), l[zd(l.length, l, !1)]?.focus();
    }
  };
}
const Fa = () => {
};
function fw(e, t = { active: !0 }) {
  return typeof e != "function" || !t.active ? t.onKeyDown || Fa : (n) => {
    n.key === "Escape" && (e(n), t.onTrigger?.());
  };
}
function We(e, t) {
  return (n) => {
    e?.(n), t?.(n);
  };
}
function pw(e, t) {
  return e in t ? Oa(t[e]) : Oa(e);
}
function hw(e, t) {
  const n = e.map((o) => ({
    value: o,
    px: pw(o, t)
  }));
  return n.sort((o, r) => o.px - r.px), n;
}
function fr(e) {
  return typeof e == "object" && e !== null ? "base" in e ? e.base : void 0 : e;
}
function mw(e, t, n) {
  return n ? Array.from(Er(n, t)?.querySelectorAll(e) || []).findIndex((o) => o === n) : null;
}
function ao(e, t, n) {
  return t === void 0 && n === void 0 ? e : t !== void 0 && n === void 0 ? Math.max(e, t) : Math.min(t === void 0 && n !== void 0 ? e : Math.max(e, t), n);
}
function gw(e, t) {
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
function lr(e) {
  const t = p.useRef(e);
  return p.useEffect(() => {
    t.current = e;
  }), p.useMemo(() => ((...n) => t.current?.(...n)), []);
}
function li(e, t) {
  const { delay: n, flushOnUnmount: o, leading: r, maxWait: s } = typeof t == "number" ? {
    delay: t,
    flushOnUnmount: !1,
    leading: !1,
    maxWait: void 0
  } : t, a = lr(e), i = p.useRef(0), l = p.useRef(0), u = p.useRef(null), f = p.useMemo(() => {
    const h = Object.assign((...d) => {
      window.clearTimeout(i.current), u.current = d;
      const m = h._isFirstCall;
      h._isFirstCall = !1;
      function g() {
        window.clearTimeout(i.current), window.clearTimeout(l.current), i.current = 0, l.current = 0, h._isFirstCall = !0, h._hasPendingCallback = !1;
      }
      function y() {
        s !== void 0 && l.current === 0 && (l.current = window.setTimeout(() => {
          if (i.current !== 0) {
            const C = u.current;
            g(), a(...C);
          }
        }, s));
      }
      if (r && m) {
        a(...d);
        const C = () => {
          g();
        }, x = () => {
          i.current !== 0 && (g(), a(...d));
        }, j = () => {
          g();
        };
        h.flush = x, h.cancel = j, i.current = window.setTimeout(C, n), y();
        return;
      }
      if (r && !m) {
        h._hasPendingCallback = !0;
        const C = () => {
          i.current !== 0 && (g(), a(...d));
        }, x = () => {
          g();
        };
        h.flush = C, h.cancel = x;
        const j = () => {
          g();
        };
        i.current = window.setTimeout(j, n), y();
        return;
      }
      h._hasPendingCallback = !0;
      const b = () => {
        i.current !== 0 && (g(), a(...d));
      }, w = () => {
        g();
      };
      h.flush = b, h.cancel = w, i.current = window.setTimeout(b, n), y();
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
const vw = ["mousedown", "touchstart"];
function Zp(e, t, n, o = !0, r = !1) {
  const s = p.useRef(null), a = t || vw, i = p.useEffectEvent((u) => {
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
function yw(e, t) {
  return ew("(prefers-color-scheme: dark)", e === "dark", t) ? "dark" : "light";
}
function Qp({ opened: e, shouldReturnFocus: t = !0 }) {
  const n = p.useRef(null), o = () => {
    n.current && "focus" in n.current && typeof n.current.focus == "function" && n.current?.focus({ preventScroll: !0 });
  };
  return po(() => {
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
const bw = /input|select|textarea|button|object/, eh = "a, input, select, textarea, button, object, [tabindex]";
function ww(e) {
  return e.style.display === "none";
}
function xw(e) {
  if (e.getAttribute("aria-hidden") || e.getAttribute("hidden") || e.getAttribute("type") === "hidden") return !1;
  let t = e;
  for (; t && !(t === document.body || t.nodeType === 11); ) {
    if (ww(t)) return !1;
    t = t.parentNode;
  }
  return !0;
}
function th(e) {
  let t = e.getAttribute("tabindex");
  return t === null && (t = void 0), parseInt(t, 10);
}
function Yc(e) {
  const t = e.nodeName.toLowerCase(), n = !Number.isNaN(th(e));
  return (bw.test(t) && !e.disabled || e instanceof HTMLAnchorElement && e.href || n) && xw(e);
}
function nh(e) {
  const t = th(e);
  return (Number.isNaN(t) || t >= 0) && Yc(e);
}
function Sw(e) {
  return Array.from(e.querySelectorAll(eh)).filter(nh);
}
function jw(e, t) {
  const n = Sw(e);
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
function Cw(e = !0) {
  const t = p.useRef(null), n = (r) => {
    let s = r.querySelector("[data-autofocus]");
    if (!s) {
      const a = Array.from(r.querySelectorAll(eh));
      s = a.find(nh) || a.find(Yc) || null, !s && Yc(r) && (s = r);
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
      s.key === "Tab" && t.current && jw(t.current, s);
    };
    return document.addEventListener("keydown", r), () => document.removeEventListener("keydown", r);
  }, [e]), o;
}
const kw = (e) => (e + 1) % 1e6;
function Ew() {
  const [, e] = p.useReducer(kw, 0);
  return e;
}
function Rw(e, t, n) {
  const o = p.useEffectEvent(t);
  p.useEffect(() => (window.addEventListener(e, o, n), () => window.removeEventListener(e, o, n)), [e]);
}
function oh(e) {
  return {
    x: ao(e.x, 0, 1),
    y: ao(e.y, 0, 1)
  };
}
function rh(e, t, n = "ltr") {
  const o = p.useRef(!1), r = p.useRef(!1), s = p.useRef(0), a = p.useRef(null), [i, l] = p.useState(!1);
  return p.useEffect(() => (o.current = !0, () => {
    a.current?.();
  }), []), {
    ref: p.useCallback((u) => {
      const f = ({ x, y: j }) => {
        cancelAnimationFrame(s.current), s.current = requestAnimationFrame(() => {
          if (o.current && u) {
            u.style.userSelect = "none";
            const R = u.getBoundingClientRect();
            if (R.width && R.height) {
              const A = ao((x - R.left) / R.width, 0, 1);
              e({
                x: n === "ltr" ? A : 1 - A,
                y: ao((j - R.top) / R.height, 0, 1)
              });
            }
          }
        });
      }, h = () => {
        document.addEventListener("mousemove", b), document.addEventListener("mouseup", g), document.addEventListener("touchmove", C, { passive: !1 }), document.addEventListener("touchend", g);
      }, d = () => {
        document.removeEventListener("mousemove", b), document.removeEventListener("mouseup", g), document.removeEventListener("touchmove", C), document.removeEventListener("touchend", g);
      }, m = () => {
        !r.current && o.current && (r.current = !0, typeof t?.onScrubStart == "function" && t.onScrubStart(), l(!0), h());
      }, g = () => {
        r.current && o.current && (r.current = !1, l(!1), d(), setTimeout(() => {
          typeof t?.onScrubEnd == "function" && t.onScrubEnd();
        }, 0));
      }, y = (x) => {
        m(), x.preventDefault(), b(x);
      }, b = (x) => f({
        x: x.clientX,
        y: x.clientY
      }), w = (x) => {
        x.cancelable && x.preventDefault(), m(), C(x);
      }, C = (x) => {
        x.cancelable && x.preventDefault(), f({
          x: x.changedTouches[0].clientX,
          y: x.changedTouches[0].clientY
        });
      };
      return u?.addEventListener("mousedown", y), u?.addEventListener("touchstart", w, { passive: !1 }), a.current = () => {
        d(), cancelAnimationFrame(s.current);
      }, () => {
        u && (u.removeEventListener("mousedown", y), u.removeEventListener("touchstart", w));
      };
    }, [n, e]),
    active: i
  };
}
function Nw(e, t) {
  if (!e || !t) return !1;
  if (e === t) return !0;
  if (e.length !== t.length) return !1;
  for (let n = 0; n < e.length; n += 1) if (!gw(e[n], t[n])) return !1;
  return !0;
}
function Pw(e) {
  const t = p.useRef([]), n = p.useRef(0);
  return Nw(t.current, e) || (t.current = e, n.current += 1), [n.current];
}
function _d(e, t) {
  p.useEffect(e, Pw(t));
}
function Tw(e, t, n = { autoInvoke: !1 }) {
  const o = p.useRef(null), r = lr(e), s = p.useCallback((...i) => {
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
function Mw(e) {
  const t = p.useRef(void 0);
  return p.useEffect(() => {
    t.current = e;
  }, [e]), t.current;
}
function Aw() {
  const [e, t] = p.useState(!1);
  return Cr(() => {
    t(typeof window < "u" && !Iw() && "EyeDropper" in window);
  }, []), {
    supported: e,
    open: p.useCallback((n = {}) => e ? new window.EyeDropper().open(n) : Promise.resolve(void 0), [e])
  };
}
function Iw() {
  return navigator.userAgent.includes("OPR");
}
function Dw(e, t, n) {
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
function Lw() {
  const [e, t] = p.useState(!1);
  return p.useEffect(() => t(!0), []), e;
}
const Ow = ["mouse", "touch"], $w = 10;
function zw(e, t = {}) {
  const { threshold: n = 400, events: o = Ow, cancelOnMove: r = !1, onStart: s, onFinish: a, onCancel: i } = t, l = p.useRef(!1), u = p.useRef(!1), f = p.useRef(-1), h = p.useRef(null);
  p.useEffect(() => () => window.clearTimeout(f.current), []);
  const d = o.join(",");
  return p.useMemo(() => {
    if (typeof e != "function") return {};
    const m = r !== !1, g = r === !0 ? $w : r === !1 ? 0 : r, y = (x) => {
      !Vd(x) && !Xc(x) || (s && s(x), h.current = Bd(x), u.current = !0, f.current = window.setTimeout(() => {
        e(x), l.current = !0;
      }, n));
    }, b = (x) => {
      !Vd(x) && !Xc(x) || (l.current ? a && a(x) : u.current && i && i(x), l.current = !1, u.current = !1, h.current = null, f.current !== -1 && (window.clearTimeout(f.current), f.current = -1));
    }, w = (x) => {
      if (!m || !u.current || l.current) return;
      const j = Bd(x);
      if (!j || !h.current) return;
      const R = j.x - h.current.x, A = j.y - h.current.y;
      Math.sqrt(R * R + A * A) > g && b(x);
    }, C = {};
    return o.includes("mouse") && (C.onMouseDown = y, C.onMouseUp = b, C.onMouseLeave = b, m && (C.onMouseMove = w)), o.includes("touch") && (C.onTouchStart = y, C.onTouchEnd = b, C.onTouchCancel = b, m && (C.onTouchMove = w)), C;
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
function Bd(e) {
  if (Xc(e)) {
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
function Xc(e) {
  return window.TouchEvent ? e.nativeEvent instanceof TouchEvent : "touches" in e.nativeEvent;
}
function Vd(e) {
  return e.nativeEvent instanceof MouseEvent;
}
function Fw(e) {
  if (!e || typeof e == "string") return 0;
  const t = e / 36;
  return Math.round((4 + 15 * t ** 0.25 + t / 5) * 10);
}
function uc(e) {
  return e.current ? e.current.scrollHeight : "auto";
}
function _a(e) {
  return typeof e == "number" && e > 0;
}
function _w({ transitionDuration: e, transitionTimingFunction: t = "ease", onTransitionEnd: n, onTransitionStart: o, expanded: r, keepMounted: s }) {
  const a = {
    height: 0,
    overflow: "hidden",
    ...s ? {} : { display: "none" }
  }, i = p.useEffectEvent(() => o?.()), l = p.useEffectEvent(() => n?.()), u = p.useRef(null), [f, h] = p.useState(r ? {} : a), [d, m] = p.useState(r ? "entered" : "exited"), g = (x) => {
    vn.flushSync(() => h(x));
  }, y = (x) => {
    g((j) => ({
      ...j,
      ...x
    }));
  }, b = (x) => {
    const j = e ?? Fw(x);
    return { transition: `height ${j}ms ${t}, opacity ${j}ms ${t}` };
  }, w = p.useRef(0);
  po(() => {
    w.current += 1;
    const x = w.current, j = () => w.current === x;
    e !== 0 && i(), r ? window.requestAnimationFrame(() => {
      !j() || !u.current || (vn.flushSync(() => m("entering")), y({
        willChange: "height",
        display: "block",
        overflow: "hidden"
      }), window.requestAnimationFrame(() => {
        if (!j() || !u.current) return;
        const R = uc(u);
        if (!_a(R)) {
          g({}), m("entered"), l();
          return;
        }
        y({
          ...b(R),
          height: R
        });
      }));
    }) : window.requestAnimationFrame(() => {
      if (!j() || !u.current) return;
      vn.flushSync(() => m("exiting"));
      const R = uc(u);
      if (!_a(R)) {
        g(a), m("exited"), l();
        return;
      }
      y({
        ...b(R),
        willChange: "height",
        height: R
      }), window.requestAnimationFrame(() => {
        !j() || !u.current || y({
          height: 0,
          overflow: "hidden"
        });
      });
    });
  }, [r]);
  const C = (x) => {
    if (!(x.target !== u.current || x.propertyName !== "height"))
      if (r) {
        const j = uc(u);
        j === f.height ? g({}) : y({ height: j }), m("entered"), l();
      } else f.height === 0 && (g(a), m("exited"), l());
  };
  return {
    state: d,
    getCollapseProps: (x) => ({
      "aria-hidden": !r,
      inert: !r,
      ref: Np(u, x?.ref),
      onTransitionEnd: C,
      style: {
        boxSizing: "border-box",
        ...x?.style,
        ...f
      }
    })
  };
}
function Bw(e) {
  if (!e || typeof e == "string") return 0;
  const t = e / 36;
  return Math.round((4 + 15 * t ** 0.25 + t / 5) * 10);
}
function dc(e) {
  return e.current ? e.current.scrollWidth : "auto";
}
function Vw({ transitionDuration: e, transitionTimingFunction: t = "ease", onTransitionEnd: n, onTransitionStart: o, expanded: r, keepMounted: s }) {
  const a = {
    width: 0,
    overflow: "hidden",
    ...s ? {} : { display: "none" }
  }, i = p.useEffectEvent(() => o?.()), l = p.useEffectEvent(() => n?.()), u = p.useRef(null), [f, h] = p.useState(r ? {} : a), [d, m] = p.useState(r ? "entered" : "exited"), g = (x) => {
    vn.flushSync(() => h(x));
  }, y = (x) => {
    g((j) => ({
      ...j,
      ...x
    }));
  }, b = (x) => {
    const j = e ?? Bw(x);
    return { transition: `width ${j}ms ${t}, opacity ${j}ms ${t}` };
  }, w = p.useRef(0);
  po(() => {
    w.current += 1;
    const x = w.current, j = () => w.current === x;
    e !== 0 && i(), r ? window.requestAnimationFrame(() => {
      !j() || !u.current || (vn.flushSync(() => m("entering")), y({
        willChange: "width",
        display: "block",
        overflow: "hidden"
      }), window.requestAnimationFrame(() => {
        if (!j() || !u.current) return;
        const R = dc(u);
        if (!_a(R)) {
          g({}), m("entered"), l();
          return;
        }
        y({
          ...b(R),
          width: R
        });
      }));
    }) : window.requestAnimationFrame(() => {
      if (!j() || !u.current) return;
      vn.flushSync(() => m("exiting"));
      const R = dc(u);
      if (!_a(R)) {
        g(a), m("exited"), l();
        return;
      }
      y({
        ...b(R),
        willChange: "width",
        width: R
      }), window.requestAnimationFrame(() => {
        !j() || !u.current || y({
          width: 0,
          overflow: "hidden"
        });
      });
    });
  }, [r]);
  const C = (x) => {
    if (!(x.target !== u.current || x.propertyName !== "width"))
      if (r) {
        const j = dc(u);
        j === f.width ? g({}) : y({ width: j }), m("entered"), l();
      } else f.width === 0 && (g(a), m("exited"), l());
  };
  return {
    state: d,
    getCollapseProps: (x) => ({
      "aria-hidden": !r,
      inert: !r,
      ref: Np(u, x?.ref),
      onTransitionEnd: C,
      style: {
        boxSizing: "border-box",
        ...x?.style,
        ...f
      }
    })
  };
}
function sh() {
  return typeof process < "u" && process.env, "development";
}
function ah(e) {
  const t = /* @__PURE__ */ new Map();
  return (...n) => {
    const o = JSON.stringify(n);
    if (t.has(o)) return t.get(o);
    const r = e(...n);
    return t.set(o, r), r;
  };
}
function ui(e) {
  const t = Jn.version;
  return typeof Jn.version != "string" || t.startsWith("18.") ? e?.ref : e?.props?.ref;
}
function Hw(e) {
  return typeof e == "string" || typeof e == "number" || typeof e == "boolean" || typeof e == "bigint";
}
function ya(e, t = document) {
  const n = t.querySelector(e);
  if (n) return n;
  const o = t.querySelectorAll("*");
  for (let r = 0; r < o.length; r += 1) {
    const s = o[r];
    if (s.shadowRoot) {
      const a = ya(e, s.shadowRoot);
      if (a) return a;
    }
  }
  return null;
}
function Pn(e, t = document) {
  const n = [], o = t.querySelectorAll(e);
  n.push(...Array.from(o));
  const r = t.querySelectorAll("*");
  for (let s = 0; s < r.length; s += 1) {
    const a = r[s];
    if (a.shadowRoot) {
      const i = Pn(e, a.shadowRoot);
      n.push(...i);
    }
  }
  return n;
}
function pn(e) {
  if (!e) return document;
  const t = e.getRootNode();
  return t instanceof ShadowRoot || t instanceof Document ? t : document;
}
function Hn(e) {
  const t = p.Children.toArray(e);
  return t.length !== 1 || !_l(t[0]) ? null : t[0];
}
function zs(e, t) {
  return typeof e == "boolean" ? e : t.autoContrast;
}
function Hd(e) {
  const t = document.createElement("style");
  return t.setAttribute("data-mantine-styles", "inline"), t.innerHTML = "*, *::before, *::after {transition: none !important;}", t.setAttribute("data-mantine-disable-transition", "true"), e && t.setAttribute("nonce", e), document.head.appendChild(t), () => document.querySelectorAll("[data-mantine-disable-transition]").forEach((o) => o.remove());
}
function Ww({ keepTransitions: e } = {}) {
  const t = p.useRef(Fa), n = p.useRef(-1), o = p.use(tw), r = nw(), s = p.useRef(r?.());
  if (!o) throw new Error("[@mantine/core] MantineProvider was not found in tree");
  const a = (h) => {
    o.setColorScheme(h), t.current = e ? () => {
    } : Hd(s.current), window.clearTimeout(n.current), n.current = window.setTimeout(() => {
      t.current?.();
    }, 10);
  }, i = () => {
    o.clearColorScheme(), t.current = e ? () => {
    } : Hd(s.current), window.clearTimeout(n.current), n.current = window.setTimeout(() => {
      t.current?.();
    }, 10);
  }, l = yw("light", { getInitialValueInEffect: !1 }), u = o.colorScheme === "auto" ? l : o.colorScheme, f = p.useCallback(() => a(u === "light" ? "dark" : "light"), [a, u]);
  return p.useEffect(() => () => {
    t.current?.(), window.clearTimeout(n.current);
  }, []), {
    colorScheme: o.colorScheme,
    setColorScheme: a,
    clearColorScheme: i,
    toggleColorScheme: f
  };
}
function Ba(e, t) {
  return Array.isArray(e) ? [...e].reduce((n, o) => ({
    ...n,
    ...Ba(o, t)
  }), {}) : typeof e == "function" ? e(t) : e ?? {};
}
const qw = p.createContext({
  dir: "ltr",
  toggleDirection: () => {
  },
  setDirection: () => {
  }
});
function ln() {
  return p.use(qw);
}
const Uw = {
  transitionDuration: 200,
  transitionTimingFunction: "ease",
  animateOpacity: !0,
  orientation: "vertical",
  keepMounted: !0,
  keepMountedMode: "activity"
}, ih = fe((e) => {
  const { children: t, expanded: n, transitionDuration: o, transitionTimingFunction: r, style: s, onTransitionEnd: a, onTransitionStart: i, animateOpacity: l, keepMounted: u, keepMountedMode: f, ref: h, orientation: d, ...m } = ee("Collapse", Uw, e), g = Ul(), y = En(), b = Kl(), w = y.respectReducedMotion && b ? 0 : o, C = (d === "horizontal" ? Vw : _w)({
    expanded: n,
    transitionDuration: w,
    transitionTimingFunction: r,
    onTransitionEnd: a,
    onTransitionStart: i,
    keepMounted: !1
  });
  if (w === 0)
    return u === !0 && (f === "display-none" || g !== "test") ? f === "display-none" ? /* @__PURE__ */ c.jsx(ie, {
      ...m,
      style: {
        ...Ba(s, y),
        ...n ? {} : { display: "none" }
      },
      ref: h,
      children: t
    }) : /* @__PURE__ */ c.jsx(p.Activity, {
      mode: n ? "visible" : "hidden",
      children: /* @__PURE__ */ c.jsx(ie, {
        ...m,
        style: s,
        ref: h,
        children: t
      })
    }) : n ? /* @__PURE__ */ c.jsx(ie, {
      ...m,
      style: s,
      ref: h,
      children: t
    }) : null;
  const x = C.state === "exited";
  let j;
  return u === !1 ? j = x ? null : t : u === !0 ? j = f === "display-none" ? t : /* @__PURE__ */ c.jsx(p.Activity, {
    mode: x ? "hidden" : "visible",
    children: t
  }) : j = t, /* @__PURE__ */ c.jsx(ie, {
    ...m,
    ...C.getCollapseProps({
      style: {
        opacity: n || !l ? 1 : 0,
        transition: l ? `opacity ${w}ms ${r}` : "none",
        ...Ba(s, y),
        ...u && f === "display-none" && x ? { display: "none" } : {}
      },
      ref: h
    }),
    children: j
  });
});
ih.displayName = "@mantine/core/Collapse";
const [Kw, Gt] = cn("ScrollArea.Root component was not found in tree");
function ho(e, t) {
  const n = p.useEffectEvent(t);
  Cr(() => {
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
  const { style: t, ...n } = e, o = Gt(), [r, s] = p.useState(0), [a, i] = p.useState(0), l = !!(r && a);
  return ho(o.scrollbarX, () => {
    const u = o.scrollbarX?.offsetHeight || 0;
    o.onCornerHeightChange(u), i(u);
  }), ho(o.scrollbarY, () => {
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
function Xw(e) {
  const t = Gt(), n = !!(t.scrollbarX && t.scrollbarY);
  return t.type !== "scroll" && n ? /* @__PURE__ */ c.jsx(Yw, { ...e }) : null;
}
const Gw = {
  scrollHideDelay: 1e3,
  type: "hover"
};
function ch(e) {
  const { type: t, scrollHideDelay: n, scrollbars: o, getStyles: r, ref: s, ...a } = ee("ScrollAreaRoot", Gw, e), [i, l] = p.useState(null), [u, f] = p.useState(null), [h, d] = p.useState(null), [m, g] = p.useState(null), [y, b] = p.useState(null), [w, C] = p.useState(0), [x, j] = p.useState(0), [R, A] = p.useState(!1), [I, k] = p.useState(!1), L = ze(s, l);
  return /* @__PURE__ */ c.jsx(Kw, {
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
      onScrollbarXEnabledChange: A,
      scrollbarY: y,
      onScrollbarYChange: b,
      scrollbarYEnabled: I,
      onScrollbarYEnabledChange: k,
      onCornerWidthChange: C,
      onCornerHeightChange: j,
      getStyles: r
    },
    children: /* @__PURE__ */ c.jsx(ie, {
      ...a,
      ref: L,
      __vars: {
        "--sa-corner-width": o !== "xy" ? "0px" : `${w}px`,
        "--sa-corner-height": o !== "xy" ? "0px" : `${x}px`
      }
    })
  });
}
ch.displayName = "@mantine/core/ScrollAreaRoot";
function lh(e, t) {
  const n = e / t;
  return Number.isNaN(n) ? 0 : n;
}
function di(e) {
  const t = lh(e.viewport, e.content), n = e.scrollbar.paddingStart + e.scrollbar.paddingEnd, o = (e.scrollbar.size - n) * t;
  return Math.max(o, 18);
}
function uh(e, t) {
  return (n) => {
    if (e[0] === e[1] || t[0] === t[1]) return t[0];
    const o = (t[1] - t[0]) / (e[1] - e[0]);
    return t[0] + o * (n - e[0]);
  };
}
function Jw(e, [t, n]) {
  return Math.min(n, Math.max(t, e));
}
function Wd(e, t, n = "ltr") {
  const o = di(t), r = t.scrollbar.paddingStart + t.scrollbar.paddingEnd, s = t.scrollbar.size - r, a = t.content - t.viewport, i = s - o, l = Jw(e, n === "ltr" ? [0, a] : [a * -1, 0]);
  return uh([0, a], [0, i])(l);
}
function Zw(e, t, n, o = "ltr") {
  const r = di(n), s = r / 2, a = t || s, i = r - a, l = n.scrollbar.paddingStart + a, u = n.scrollbar.size - n.scrollbar.paddingEnd - i, f = n.content - n.viewport, h = o === "ltr" ? [0, f] : [f * -1, 0];
  return uh([l, u], h)(e);
}
function dh(e, t) {
  return e > 0 && e < t;
}
function to(e) {
  return e ? parseInt(e, 10) : 0;
}
function Mo(e, t, { checkForDefaultPrevented: n = !0 } = {}) {
  return (o) => {
    e?.(o), (n === !1 || !o.defaultPrevented) && t?.(o);
  };
}
const [Qw, fh] = cn("ScrollAreaScrollbar was not found in tree");
function ph(e) {
  const { sizes: t, hasThumb: n, onThumbChange: o, onThumbPointerUp: r, onThumbPointerDown: s, onThumbPositionChange: a, onDragScroll: i, onWheelScroll: l, onResize: u, ref: f, ...h } = e, d = Gt(), [m, g] = p.useState(null), y = ze(f, g), b = p.useRef(null), w = p.useRef(""), { viewport: C } = d, x = t.content - t.viewport, j = p.useEffectEvent(l), R = lr(a), A = li(u, 10), I = (k) => {
    if (b.current) {
      const L = k.clientX - b.current.left, P = k.clientY - b.current.top;
      i({
        x: L,
        y: P
      });
    }
  };
  return p.useEffect(() => {
    const k = (L) => {
      const P = L.target;
      m?.contains(P) && j(L, x);
    };
    return document.addEventListener("wheel", k, { passive: !1 }), () => document.removeEventListener("wheel", k, { passive: !1 });
  }, [
    C,
    m,
    x
  ]), p.useEffect(R, [t, R]), ho(m, A), ho(d.content, A), /* @__PURE__ */ c.jsx(Qw, {
    value: {
      scrollbar: m,
      hasThumb: n,
      onThumbChange: lr(o),
      onThumbPointerUp: lr(r),
      onThumbPositionChange: R,
      onThumbPointerDown: lr(s)
    },
    children: /* @__PURE__ */ c.jsx("div", {
      ...h,
      ref: y,
      "data-mantine-scrollbar": !0,
      style: {
        position: "absolute",
        ...h.style
      },
      onPointerDown: Mo(e.onPointerDown, (k) => {
        k.preventDefault(), k.button === 0 && (k.target.setPointerCapture(k.pointerId), b.current = m.getBoundingClientRect(), w.current = document.body.style.webkitUserSelect, document.body.style.webkitUserSelect = "none", I(k));
      }),
      onPointerMove: Mo(e.onPointerMove, I),
      onPointerUp: Mo(e.onPointerUp, (k) => {
        const L = k.target;
        L.hasPointerCapture(k.pointerId) && (k.preventDefault(), L.releasePointerCapture(k.pointerId));
      }),
      onLostPointerCapture: () => {
        document.body.style.webkitUserSelect = w.current, b.current = null;
      }
    })
  });
}
const hh = (e) => {
  const { sizes: t, onSizesChange: n, style: o, ref: r, ...s } = e, a = Gt(), [i, l] = p.useState(), u = p.useRef(null), f = ze(r, u, a.onScrollbarXChange);
  return p.useEffect(() => {
    u.current && l(getComputedStyle(u.current));
  }, [u]), /* @__PURE__ */ c.jsx(ph, {
    "data-orientation": "horizontal",
    ...s,
    ref: f,
    sizes: t,
    style: {
      ...o,
      "--sa-thumb-width": `${di(t)}px`
    },
    onThumbPointerDown: (h) => e.onThumbPointerDown(h.x),
    onDragScroll: (h) => e.onDragScroll(h.x),
    onWheelScroll: (h, d) => {
      if (a.viewport) {
        const m = a.viewport.scrollLeft + h.deltaX;
        e.onWheelScroll(m), dh(m, d) && h.preventDefault();
      }
    },
    onResize: () => {
      u.current && a.viewport && i && n({
        content: a.viewport.scrollWidth,
        viewport: a.viewport.offsetWidth,
        scrollbar: {
          size: u.current.clientWidth,
          paddingStart: to(i.paddingLeft),
          paddingEnd: to(i.paddingRight)
        }
      });
    }
  });
};
hh.displayName = "@mantine/core/ScrollAreaScrollbarX";
function mh(e) {
  const { sizes: t, onSizesChange: n, style: o, ref: r, ...s } = e, a = Gt(), [i, l] = p.useState(), u = p.useRef(null), f = ze(r, u, a.onScrollbarYChange);
  return p.useEffect(() => {
    u.current && l(window.getComputedStyle(u.current));
  }, []), /* @__PURE__ */ c.jsx(ph, {
    ...s,
    "data-orientation": "vertical",
    ref: f,
    sizes: t,
    style: {
      "--sa-thumb-height": `${di(t)}px`,
      ...o
    },
    onThumbPointerDown: (h) => e.onThumbPointerDown(h.y),
    onDragScroll: (h) => e.onDragScroll(h.y),
    onWheelScroll: (h, d) => {
      if (a.viewport) {
        const m = a.viewport.scrollTop + h.deltaY;
        e.onWheelScroll(m), dh(m, d) && h.preventDefault();
      }
    },
    onResize: () => {
      u.current && a.viewport && i && n({
        content: a.viewport.scrollHeight,
        viewport: a.viewport.offsetHeight,
        scrollbar: {
          size: u.current.clientHeight,
          paddingStart: to(i.paddingTop),
          paddingEnd: to(i.paddingBottom)
        }
      });
    }
  });
}
mh.displayName = "@mantine/core/ScrollAreaScrollbarY";
function fi(e) {
  const { orientation: t = "vertical", ...n } = e, { dir: o } = ln(), r = Gt(), s = p.useRef(null), a = p.useRef(0), [i, l] = p.useState({
    content: 0,
    viewport: 0,
    scrollbar: {
      size: 0,
      paddingStart: 0,
      paddingEnd: 0
    }
  }), u = lh(i.viewport, i.content), f = {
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
  }, h = (d, m) => Zw(d, a.current, i, m);
  return t === "horizontal" ? /* @__PURE__ */ c.jsx(hh, {
    ...f,
    onThumbPositionChange: () => {
      if (r.viewport && s.current) {
        const d = r.viewport.scrollLeft, m = Wd(d, i, o);
        s.current.style.transform = `translate3d(${m}px, 0, 0)`;
      }
    },
    onWheelScroll: (d) => {
      r.viewport && (r.viewport.scrollLeft = d);
    },
    onDragScroll: (d) => {
      r.viewport && (r.viewport.scrollLeft = h(d, o));
    }
  }) : t === "vertical" ? /* @__PURE__ */ c.jsx(mh, {
    ...f,
    onThumbPositionChange: () => {
      if (r.viewport && s.current) {
        const d = r.viewport.scrollTop, m = Wd(d, i);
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
fi.displayName = "@mantine/core/ScrollAreaScrollbarVisible";
function Jl(e) {
  const t = Gt(), { forceMount: n, ...o } = e, [r, s] = p.useState(!1), a = e.orientation === "horizontal", i = li(() => {
    if (t.viewport) {
      const l = t.viewport.offsetWidth < t.viewport.scrollWidth, u = t.viewport.offsetHeight < t.viewport.scrollHeight;
      s(a ? l : u);
    }
  }, 10);
  return ho(t.viewport, i), ho(t.content, i), n || r ? /* @__PURE__ */ c.jsx(fi, {
    "data-state": r ? "visible" : "hidden",
    ...o
  }) : null;
}
Jl.displayName = "@mantine/core/ScrollAreaScrollbarAuto";
function gh(e) {
  const { forceMount: t, ...n } = e, o = Gt(), [r, s] = p.useState(!1);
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
  }, [o.scrollArea, o.scrollHideDelay]), t || r ? /* @__PURE__ */ c.jsx(Jl, {
    "data-state": r ? "visible" : "hidden",
    ...n
  }) : null;
}
gh.displayName = "@mantine/core/ScrollAreaScrollbarHover";
function ex(e) {
  const { forceMount: t, ...n } = e, o = Gt(), r = e.orientation === "horizontal", [s, a] = p.useState("hidden"), i = li(() => a("idle"), 100);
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
  ]), t || s !== "hidden" ? /* @__PURE__ */ c.jsx(fi, {
    "data-state": s === "hidden" ? "hidden" : "visible",
    ...n,
    onPointerEnter: Mo(e.onPointerEnter, () => a("interacting")),
    onPointerLeave: Mo(e.onPointerLeave, () => a("idle"))
  }) : null;
}
function Gc(e) {
  const { forceMount: t, ...n } = e, o = Gt(), { onScrollbarXEnabledChange: r, onScrollbarYEnabledChange: s } = o, a = e.orientation === "horizontal";
  return p.useEffect(() => (a ? r(!0) : s(!0), () => {
    a ? r(!1) : s(!1);
  }), [
    a,
    r,
    s
  ]), o.type === "hover" ? /* @__PURE__ */ c.jsx(gh, {
    ...n,
    forceMount: t
  }) : o.type === "scroll" ? /* @__PURE__ */ c.jsx(ex, {
    ...n,
    forceMount: t
  }) : o.type === "auto" ? /* @__PURE__ */ c.jsx(Jl, {
    ...n,
    forceMount: t
  }) : o.type === "always" ? /* @__PURE__ */ c.jsx(fi, { ...n }) : null;
}
Gc.displayName = "@mantine/core/ScrollAreaScrollbar";
function tx(e, t = () => {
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
function vh(e) {
  const { style: t, ref: n, ...o } = e, r = Gt(), s = fh(), { onThumbPositionChange: a } = s, i = ze(n, s.onThumbChange), l = p.useRef(void 0), u = li(() => {
    l.current && (l.current(), l.current = void 0);
  }, 100);
  return p.useEffect(() => {
    const { viewport: f } = r;
    if (f) {
      const h = () => {
        if (u(), !l.current) {
          const d = tx(f, a);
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
    onPointerDownCapture: Mo(e.onPointerDownCapture, (f) => {
      const h = f.target.getBoundingClientRect(), d = f.clientX - h.left, m = f.clientY - h.top;
      s.onThumbPointerDown({
        x: d,
        y: m
      });
    }),
    onPointerUp: Mo(e.onPointerUp, s.onThumbPointerUp)
  });
}
vh.displayName = "@mantine/core/ScrollAreaThumb";
function Jc(e) {
  const { forceMount: t, ...n } = e, o = fh();
  return t || o.hasThumb ? /* @__PURE__ */ c.jsx(vh, { ...n }) : null;
}
Jc.displayName = "@mantine/core/ScrollAreaThumb";
function yh({ children: e, style: t, ref: n, onWheel: o, ...r }) {
  const s = Gt(), a = ze(n, s.onViewportChange), i = (l) => {
    if (o?.(l), s.scrollbarXEnabled && s.viewport && l.shiftKey) {
      const { scrollTop: u, scrollHeight: f, clientHeight: h, scrollWidth: d, clientWidth: m } = s.viewport, g = u < 1, y = u >= f - h - 1;
      d > m && (g || y) && l.stopPropagation();
    }
  };
  return /* @__PURE__ */ c.jsx(ie, {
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
yh.displayName = "@mantine/core/ScrollAreaViewport";
var Zl = {
  root: "m_d57069b5",
  content: "m_b1336c6",
  viewport: "m_c0783ff9",
  viewportInner: "m_f8f631dd",
  scrollbar: "m_c44ba933",
  thumb: "m_d8b5e363",
  corner: "m_21657268"
};
function pi() {
  return typeof window < "u";
}
function Wr(e) {
  return bh(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function bt(e) {
  var t;
  return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function Wn(e) {
  var t;
  return (t = (bh(e) ? e.ownerDocument : e.document) || window.document) == null ? void 0 : t.documentElement;
}
function bh(e) {
  return pi() ? e instanceof Node || e instanceof bt(e).Node : !1;
}
function Be(e) {
  return pi() ? e instanceof Element || e instanceof bt(e).Element : !1;
}
function un(e) {
  return pi() ? e instanceof HTMLElement || e instanceof bt(e).HTMLElement : !1;
}
function Va(e) {
  return !pi() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof bt(e).ShadowRoot;
}
function hi(e) {
  const {
    overflow: t,
    overflowX: n,
    overflowY: o,
    display: r
  } = sn(e);
  return /auto|scroll|overlay|hidden|clip/.test(t + o + n) && r !== "inline" && r !== "contents";
}
function nx(e) {
  return /^(table|td|th)$/.test(Wr(e));
}
function mi(e) {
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
const ox = /transform|translate|scale|rotate|perspective|filter/, rx = /paint|layout|strict|content/, ko = (e) => !!e && e !== "none";
let fc;
function Ql(e) {
  const t = Be(e) ? sn(e) : e;
  return ko(t.transform) || ko(t.translate) || ko(t.scale) || ko(t.rotate) || ko(t.perspective) || !gi() && (ko(t.backdropFilter) || ko(t.filter)) || ox.test(t.willChange || "") || rx.test(t.contain || "");
}
function sx(e) {
  let t = mo(e);
  for (; un(t) && !io(t); ) {
    if (Ql(t))
      return t;
    if (mi(t))
      return null;
    t = mo(t);
  }
  return null;
}
function gi() {
  return fc == null && (fc = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), fc;
}
function io(e) {
  return /^(html|body|#document)$/.test(Wr(e));
}
function sn(e) {
  return bt(e).getComputedStyle(e);
}
function vi(e) {
  return Be(e) ? {
    scrollLeft: e.scrollLeft,
    scrollTop: e.scrollTop
  } : {
    scrollLeft: e.scrollX,
    scrollTop: e.scrollY
  };
}
function mo(e) {
  if (Wr(e) === "html")
    return e;
  const t = (
    // Step into the shadow DOM of the parent of a slotted node.
    e.assignedSlot || // DOM Element detected.
    e.parentNode || // ShadowRoot detected.
    Va(e) && e.host || // Fallback.
    Wn(e)
  );
  return Va(t) ? t.host : t;
}
function wh(e) {
  const t = mo(e);
  return io(t) ? (e.ownerDocument || e).body : un(t) && hi(t) ? t : wh(t);
}
function In(e, t, n) {
  var o;
  t === void 0 && (t = []), n === void 0 && (n = !0);
  const r = wh(e), s = r === ((o = e.ownerDocument) == null ? void 0 : o.body), a = bt(r);
  if (s) {
    const i = Zc(a);
    return t.concat(a, a.visualViewport || [], hi(r) ? r : [], i && n ? In(i) : []);
  } else
    return t.concat(r, In(r, [], n));
}
function Zc(e) {
  return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
const ax = ["top", "right", "bottom", "left"], an = Math.min, Ut = Math.max, Ha = Math.round, sa = Math.floor, Dn = (e) => ({
  x: e,
  y: e
}), ix = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function xh(e, t, n) {
  return Ut(e, an(t, n));
}
function xn(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function Sn(e) {
  return e.split("-")[0];
}
function qr(e) {
  return e.split("-")[1];
}
function eu(e) {
  return e === "x" ? "y" : "x";
}
function tu(e) {
  return e === "y" ? "height" : "width";
}
function nn(e) {
  const t = e[0];
  return t === "t" || t === "b" ? "y" : "x";
}
function nu(e) {
  return eu(nn(e));
}
function cx(e, t, n) {
  n === void 0 && (n = !1);
  const o = qr(e), r = nu(e), s = tu(r);
  let a = r === "x" ? o === (n ? "end" : "start") ? "right" : "left" : o === "start" ? "bottom" : "top";
  return t.reference[s] > t.floating[s] && (a = Wa(a)), [a, Wa(a)];
}
function lx(e) {
  const t = Wa(e);
  return [Qc(e), t, Qc(t)];
}
function Qc(e) {
  return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
const qd = ["left", "right"], Ud = ["right", "left"], ux = ["top", "bottom"], dx = ["bottom", "top"];
function fx(e, t, n) {
  switch (e) {
    case "top":
    case "bottom":
      return n ? t ? Ud : qd : t ? qd : Ud;
    case "left":
    case "right":
      return t ? ux : dx;
    default:
      return [];
  }
}
function px(e, t, n, o) {
  const r = qr(e);
  let s = fx(Sn(e), n === "start", o);
  return r && (s = s.map((a) => a + "-" + r), t && (s = s.concat(s.map(Qc)))), s;
}
function Wa(e) {
  const t = Sn(e);
  return ix[t] + e.slice(t.length);
}
function hx(e) {
  var t, n, o, r;
  return {
    top: (t = e.top) != null ? t : 0,
    right: (n = e.right) != null ? n : 0,
    bottom: (o = e.bottom) != null ? o : 0,
    left: (r = e.left) != null ? r : 0
  };
}
function ou(e) {
  return typeof e != "number" ? hx(e) : {
    top: e,
    right: e,
    bottom: e,
    left: e
  };
}
function co(e) {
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
function mx() {
  const e = navigator.userAgentData;
  return e != null && e.platform ? e.platform : navigator.platform;
}
function gx() {
  const e = navigator.userAgentData;
  return e && Array.isArray(e.brands) ? e.brands.map((t) => {
    let {
      brand: n,
      version: o
    } = t;
    return n + "/" + o;
  }).join(" ") : navigator.userAgent;
}
function vx() {
  return /apple/i.test(navigator.vendor);
}
function yx() {
  return mx().toLowerCase().startsWith("mac") && !navigator.maxTouchPoints;
}
function bx() {
  return gx().includes("jsdom/");
}
const Kd = "data-floating-ui-focusable", wx = "input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])";
function Yd(e) {
  let t = e.activeElement;
  for (; ((n = t) == null || (n = n.shadowRoot) == null ? void 0 : n.activeElement) != null; ) {
    var n;
    t = t.shadowRoot.activeElement;
  }
  return t;
}
function ms(e, t) {
  if (!e || !t)
    return !1;
  const n = t.getRootNode == null ? void 0 : t.getRootNode();
  if (e.contains(t))
    return !0;
  if (n && Va(n)) {
    let o = t;
    for (; o; ) {
      if (e === o)
        return !0;
      o = o.parentNode || o.host;
    }
  }
  return !1;
}
function ir(e) {
  return "composedPath" in e ? e.composedPath()[0] : e.target;
}
function pc(e, t) {
  if (t == null)
    return !1;
  if ("composedPath" in e)
    return e.composedPath().includes(t);
  const n = e;
  return n.target != null && t.contains(n.target);
}
function xx(e) {
  return e.matches("html,body");
}
function Po(e) {
  return e?.ownerDocument || document;
}
function Sx(e) {
  return un(e) && e.matches(wx);
}
function jx(e) {
  if (!e || bx()) return !0;
  try {
    return e.matches(":focus-visible");
  } catch {
    return !0;
  }
}
function Cx(e) {
  return e ? e.hasAttribute(Kd) ? e : e.querySelector("[" + Kd + "]") || e : null;
}
function ba(e, t, n) {
  return n === void 0 && (n = !0), e.filter((r) => {
    var s;
    return r.parentId === t && (!n || ((s = r.context) == null ? void 0 : s.open));
  }).flatMap((r) => [r, ...ba(e, r.id, n)]);
}
function kx(e) {
  return "nativeEvent" in e;
}
function el(e, t) {
  const n = ["mouse", "pen"];
  return n.push("", void 0), n.includes(e);
}
var Ex = typeof document < "u", Rx = function() {
}, bn = Ex ? p.useLayoutEffect : Rx;
const Nx = {
  ...Kp
};
function aa(e) {
  const t = p.useRef(e);
  return bn(() => {
    t.current = e;
  }), t;
}
const Px = Nx.useInsertionEffect, Tx = Px || ((e) => e());
function hn(e) {
  const t = p.useRef(() => {
  });
  return Tx(() => {
    t.current = e;
  }), p.useCallback(function() {
    for (var n = arguments.length, o = new Array(n), r = 0; r < n; r++)
      o[r] = arguments[r];
    return t.current == null ? void 0 : t.current(...o);
  }, []);
}
function Xd(e, t, n) {
  let {
    reference: o,
    floating: r
  } = e;
  const s = nn(t), a = nu(t), i = tu(a), l = Sn(t), u = s === "y", f = o.x + o.width / 2 - r.width / 2, h = o.y + o.height / 2 - r.height / 2, d = o[i] / 2 - r[i] / 2;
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
  const g = qr(t);
  return g && (m[a] += d * (g === "end" ? 1 : -1) * (n && u ? -1 : 1)), m;
}
async function Mx(e, t) {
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
  } = xn(t, e), g = ou(m), b = i[d ? h === "floating" ? "reference" : "floating" : h], w = co(await s.getClippingRect({
    element: (n = await (s.isElement == null ? void 0 : s.isElement(b))) == null || n ? b : b.contextElement || await (s.getDocumentElement == null ? void 0 : s.getDocumentElement(i.floating)),
    boundary: u,
    rootBoundary: f,
    strategy: l
  })), C = h === "floating" ? {
    x: o,
    y: r,
    width: a.floating.width,
    height: a.floating.height
  } : a.reference, x = await (s.getOffsetParent == null ? void 0 : s.getOffsetParent(i.floating)), j = await (s.isElement == null ? void 0 : s.isElement(x)) && await (s.getScale == null ? void 0 : s.getScale(x)) || {
    x: 1,
    y: 1
  }, R = co(s.convertOffsetParentRelativeRectToViewportRelativeRect ? await s.convertOffsetParentRelativeRectToViewportRelativeRect({
    elements: i,
    rect: C,
    offsetParent: x,
    strategy: l
  }) : C);
  return {
    top: (w.top - R.top + g.top) / j.y,
    bottom: (R.bottom - w.bottom + g.bottom) / j.y,
    left: (w.left - R.left + g.left) / j.x,
    right: (R.right - w.right + g.right) / j.x
  };
}
const Ax = 50, Ix = async (e, t, n) => {
  const {
    placement: o = "bottom",
    strategy: r = "absolute",
    middleware: s = [],
    platform: a
  } = n, i = a.detectOverflow ? a : {
    ...a,
    detectOverflow: Mx
  }, l = await (a.isRTL == null ? void 0 : a.isRTL(t));
  let u = await a.getElementRects({
    reference: e,
    floating: t,
    strategy: r
  }), {
    x: f,
    y: h
  } = Xd(u, o, l), d = o, m = 0;
  const g = {};
  for (let y = 0; y < s.length; y++) {
    const b = s[y];
    if (!b)
      continue;
    const {
      name: w,
      fn: C
    } = b, {
      x,
      y: j,
      data: R,
      reset: A
    } = await C({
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
    f = x ?? f, h = j ?? h, g[w] = {
      ...g[w],
      ...R
    }, A && m < Ax && (m++, typeof A == "object" && (A.placement && (d = A.placement), A.rects && (u = A.rects === !0 ? await a.getElementRects({
      reference: e,
      floating: t,
      strategy: r
    }) : A.rects), {
      x: f,
      y: h
    } = Xd(u, d, l)), y = -1);
  }
  return {
    x: f,
    y: h,
    placement: d,
    strategy: r,
    middlewareData: g
  };
}, Dx = (e) => ({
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
    } = xn(e, t) || {};
    if (u == null)
      return {};
    const h = ou(f), d = {
      x: n,
      y: o
    }, m = nu(r), g = tu(m), y = await a.getDimensions(u), b = m === "y", w = b ? "top" : "left", C = b ? "bottom" : "right", x = b ? "clientHeight" : "clientWidth", j = s.reference[g] + s.reference[m] - d[m] - s.floating[g], R = d[m] - s.reference[m], A = await (a.getOffsetParent == null ? void 0 : a.getOffsetParent(u));
    let I = A ? A[x] : 0;
    (!I || !await (a.isElement == null ? void 0 : a.isElement(A))) && (I = i.floating[x] || s.floating[g]);
    const k = j / 2 - R / 2, L = I / 2 - y[g] / 2 - 1, P = an(h[w], L), _ = an(h[C], L), $ = I - y[g] - _, z = I / 2 - y[g] / 2 + k, D = xh(P, z, $), B = !l.arrow && qr(r) != null && z !== D && s.reference[g] / 2 - (z < P ? P : _) - y[g] / 2 < 0, M = B ? z < P ? z - P : z - $ : 0;
    return {
      [m]: d[m] + M,
      data: {
        [m]: D,
        centerOffset: z - D - M,
        ...B && {
          alignmentOffset: M
        }
      },
      reset: B
    };
  }
}), Lx = function(e) {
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
        flipAlignment: y = !0,
        ...b
      } = xn(e, t);
      if ((n = s.arrow) != null && n.alignmentOffset)
        return {};
      const w = Sn(r), C = nn(i), x = Sn(i) === i, j = await (l.isRTL == null ? void 0 : l.isRTL(u.floating)), R = d || (x || !y ? [Wa(i)] : lx(i)), A = g !== "none";
      !d && A && R.push(...px(i, y, g, j));
      const I = [i, ...R], k = await l.detectOverflow(t, b), L = [];
      let P = ((o = s.flip) == null ? void 0 : o.overflows) || [];
      if (f && L.push(k[w]), h) {
        const D = cx(r, a, j);
        L.push(k[D[0]], k[D[1]]);
      }
      if (P = [...P, {
        placement: r,
        overflows: L
      }], !L.every((D) => D <= 0)) {
        var _, $;
        const D = (((_ = s.flip) == null ? void 0 : _.index) || 0) + 1, B = I[D];
        if (B && (!(h === "alignment" ? C !== nn(B) : !1) || // We leave the current main axis only if every placement on that axis
        // overflows the main axis.
        P.every((T) => nn(T.placement) === C ? T.overflows[0] > 0 : !0)))
          return {
            data: {
              index: D,
              overflows: P
            },
            reset: {
              placement: B
            }
          };
        let M = ($ = P.filter((E) => E.overflows[0] <= 0).sort((E, T) => E.overflows[1] - T.overflows[1])[0]) == null ? void 0 : $.placement;
        if (!M)
          switch (m) {
            case "bestFit": {
              var z;
              const E = (z = P.filter((T) => {
                if (A) {
                  const O = nn(T.placement);
                  return O === C || // Create a bias to the `y` side axis due to horizontal
                  // reading directions favoring greater width.
                  O === "y";
                }
                return !0;
              }).map((T) => [T.placement, T.overflows.filter((O) => O > 0).reduce((O, V) => O + V, 0)]).sort((T, O) => T[1] - O[1])[0]) == null ? void 0 : z[0];
              E && (M = E);
              break;
            }
            case "initialPlacement":
              M = i;
              break;
          }
        if (r !== M)
          return {
            reset: {
              placement: M
            }
          };
      }
      return {};
    }
  };
};
function Gd(e, t) {
  return {
    top: e.top - t.height,
    right: e.right - t.width,
    bottom: e.bottom - t.height,
    left: e.left - t.width
  };
}
function Jd(e) {
  return ax.some((t) => e[t] >= 0);
}
const Ox = function(e) {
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
      } = xn(e, t);
      switch (r) {
        case "referenceHidden": {
          const a = await o.detectOverflow(t, {
            ...s,
            elementContext: "reference"
          }), i = Gd(a, n.reference);
          return {
            data: {
              referenceHiddenOffsets: i,
              referenceHidden: Jd(i)
            }
          };
        }
        case "escaped": {
          const a = await o.detectOverflow(t, {
            ...s,
            altBoundary: !0
          }), i = Gd(a, n.floating);
          return {
            data: {
              escapedOffsets: i,
              escaped: Jd(i)
            }
          };
        }
        default:
          return {};
      }
    }
  };
};
function Sh(e) {
  const t = an(...e.map((s) => s.left)), n = an(...e.map((s) => s.top)), o = Ut(...e.map((s) => s.right)), r = Ut(...e.map((s) => s.bottom));
  return {
    x: t,
    y: n,
    width: o - t,
    height: r - n
  };
}
function $x(e) {
  const t = e.slice().sort((r, s) => r.y - s.y), n = [];
  let o = null;
  for (let r = 0; r < t.length; r++) {
    const s = t[r];
    !o || s.y - o.y > o.height / 2 ? n.push([s]) : n[n.length - 1].push(s), o = s;
  }
  return n.map((r) => co(Sh(r)));
}
const zx = function(e) {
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
      } = xn(e, t), f = Array.from(await (s.getClientRects == null ? void 0 : s.getClientRects(o.reference)) || []);
      if (!f.length)
        return {};
      const h = $x(f), d = co(Sh(f)), m = ou(i);
      function g() {
        if (h.length === 2 && (h[0].left > h[1].right || h[1].left > h[0].right) && l != null && u != null)
          return h.find((b) => l > b.left - m.left && l < b.right + m.right && u > b.top - m.top && u < b.bottom + m.bottom) || d;
        if (h.length >= 2) {
          if (nn(n) === "y") {
            const A = h[0], I = h[h.length - 1], k = Sn(n) === "top", L = A.top, P = I.bottom, _ = k ? A.left : I.left, $ = k ? A.right : I.right;
            return co({
              x: _,
              y: L,
              width: $ - _,
              height: P - L
            });
          }
          const b = Sn(n) === "left", w = Ut(...h.map((A) => A.right)), C = an(...h.map((A) => A.left)), x = h.filter((A) => b ? A.left === C : A.right === w), j = x[0].top, R = x[x.length - 1].bottom;
          return co({
            x: C,
            y: j,
            width: w - C,
            height: R - j
          });
        }
        return d;
      }
      const y = await s.getElementRects({
        reference: {
          getBoundingClientRect: g
        },
        floating: o.floating,
        strategy: a
      });
      return r.reference.x !== y.reference.x || r.reference.y !== y.reference.y || r.reference.width !== y.reference.width || r.reference.height !== y.reference.height ? {
        reset: {
          rects: y
        }
      } : {};
    }
  };
}, jh = /* @__PURE__ */ new Set(["left", "top"]);
async function Fx(e, t) {
  const {
    placement: n,
    platform: o,
    elements: r
  } = e, s = await (o.isRTL == null ? void 0 : o.isRTL(r.floating)), a = Sn(n), i = qr(n), l = nn(n) === "y", u = jh.has(a) ? -1 : 1, f = s && l ? -1 : 1, h = xn(t, e);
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
const _x = function(e) {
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
      } = t, l = await Fx(t, e);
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
}, Bx = function(e) {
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
              x,
              y: j
            } = C;
            return {
              x,
              y: j
            };
          }
        },
        ...u
      } = xn(e, t), f = {
        x: n,
        y: o
      }, h = await s.detectOverflow(t, u), d = nn(r), m = eu(d);
      let g = f[m], y = f[d];
      const b = (C, x) => xh(x + h[C === "y" ? "top" : "left"], x, x - h[C === "y" ? "bottom" : "right"]);
      a && (g = b(m, g)), i && (y = b(d, y));
      const w = l.fn({
        ...t,
        [m]: g,
        [d]: y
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
}, Vx = function(e) {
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
      } = xn(e, t), d = {
        x: r,
        y: s
      }, m = nn(a), g = eu(m);
      let y = d[g], b = d[m];
      const w = xn(u, t), C = typeof w == "number" ? {
        mainAxis: w,
        crossAxis: 0
      } : {
        mainAxis: (n = w.mainAxis) != null ? n : 0,
        crossAxis: (o = w.crossAxis) != null ? o : 0
      };
      if (f) {
        const R = g === "y" ? "height" : "width", A = i.reference[g] - i.floating[R] + C.mainAxis, I = i.reference[g] + i.reference[R] - C.mainAxis;
        y < A ? y = A : y > I && (y = I);
      }
      if (h) {
        var x, j;
        const R = g === "y" ? "width" : "height", A = jh.has(Sn(a)), I = i.reference[m] - i.floating[R] + (A && ((x = l.offset) == null ? void 0 : x[m]) || 0) + (A ? 0 : C.crossAxis), k = i.reference[m] + i.reference[R] + (A ? 0 : ((j = l.offset) == null ? void 0 : j[m]) || 0) - (A ? C.crossAxis : 0);
        b < I ? b = I : b > k && (b = k);
      }
      return {
        [g]: y,
        [m]: b
      };
    }
  };
}, Hx = function(e) {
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
      } = xn(e, t), l = await r.detectOverflow(t, i), u = Sn(n), f = qr(n), h = nn(n) === "y", {
        width: d,
        height: m
      } = o.floating;
      let g, y;
      u === "top" || u === "bottom" ? (g = u, y = f === (await (r.isRTL == null ? void 0 : r.isRTL(s.floating)) ? "start" : "end") ? "left" : "right") : (y = u, g = f === "end" ? "top" : "bottom");
      const b = m - l.top - l.bottom, w = d - l.left - l.right, C = an(m - l[g], b), x = an(d - l[y], w), j = t.middlewareData.shift, R = !j;
      let A = C, I = x;
      j != null && j.enabled.x && (I = w), j != null && j.enabled.y && (A = b), R && !f && (h ? I = d - 2 * Ut(l.left, l.right) : A = m - 2 * Ut(l.top, l.bottom)), await a({
        ...t,
        availableWidth: I,
        availableHeight: A
      });
      const k = await r.getDimensions(s.floating);
      return d !== k.width || m !== k.height ? {
        reset: {
          rects: !0
        }
      } : {};
    }
  };
};
function Ch(e) {
  const t = sn(e);
  let n = parseFloat(t.width) || 0, o = parseFloat(t.height) || 0;
  const r = un(e), s = r ? e.offsetWidth : n, a = r ? e.offsetHeight : o, i = Ha(n) !== s || Ha(o) !== a;
  return i && (n = s, o = a), {
    width: n,
    height: o,
    $: i
  };
}
function ru(e) {
  return Be(e) ? e : e.contextElement;
}
function pr(e) {
  const t = ru(e);
  if (!un(t))
    return Dn(1);
  const n = t.getBoundingClientRect(), {
    width: o,
    height: r,
    $: s
  } = Ch(t);
  let a = (s ? Ha(n.width) : n.width) / o, i = (s ? Ha(n.height) : n.height) / r;
  return (!a || !Number.isFinite(a)) && (a = 1), (!i || !Number.isFinite(i)) && (i = 1), {
    x: a,
    y: i
  };
}
const Wx = /* @__PURE__ */ Dn(0);
function kh(e) {
  const t = bt(e);
  return !gi() || !t.visualViewport ? Wx : {
    x: t.visualViewport.offsetLeft,
    y: t.visualViewport.offsetTop
  };
}
function qx(e, t, n) {
  return t === void 0 && (t = !1), !!n && t && n === bt(e);
}
function zo(e, t, n, o) {
  t === void 0 && (t = !1), n === void 0 && (n = !1);
  const r = e.getBoundingClientRect(), s = ru(e);
  let a = Dn(1);
  t && (o ? Be(o) && (a = pr(o)) : a = pr(e));
  const i = qx(s, n, o) ? kh(s) : Dn(0);
  let l = (r.left + i.x) / a.x, u = (r.top + i.y) / a.y, f = r.width / a.x, h = r.height / a.y;
  if (s && o) {
    const d = bt(s), m = Be(o) ? bt(o) : o;
    let g = d, y = Zc(g);
    for (; y && m !== g; ) {
      const b = pr(y), w = y.getBoundingClientRect(), C = sn(y), x = w.left + (y.clientLeft + parseFloat(C.paddingLeft)) * b.x, j = w.top + (y.clientTop + parseFloat(C.paddingTop)) * b.y;
      l *= b.x, u *= b.y, f *= b.x, h *= b.y, l += x, u += j, g = bt(y), y = Zc(g);
    }
  }
  return co({
    width: f,
    height: h,
    x: l,
    y: u
  });
}
function yi(e, t) {
  const n = vi(e).scrollLeft;
  return t ? t.left + n : zo(Wn(e)).left + n;
}
function Eh(e, t) {
  const n = e.getBoundingClientRect(), o = n.left + t.scrollLeft - yi(e, n), r = n.top + t.scrollTop;
  return {
    x: o,
    y: r
  };
}
function Ux(e) {
  let {
    elements: t,
    rect: n,
    offsetParent: o,
    strategy: r
  } = e;
  const s = r === "fixed", a = Wn(o), i = t ? mi(t.floating) : !1;
  if (o === a || i && s)
    return n;
  let l = {
    scrollLeft: 0,
    scrollTop: 0
  }, u = Dn(1);
  const f = Dn(0), h = un(o);
  if ((h || !s) && ((Wr(o) !== "body" || hi(a)) && (l = vi(o)), h)) {
    const m = zo(o);
    u = pr(o), f.x = m.x + o.clientLeft, f.y = m.y + o.clientTop;
  }
  const d = a && !h && !s ? Eh(a, l) : Dn(0);
  return {
    width: n.width * u.x,
    height: n.height * u.y,
    x: n.x * u.x - l.scrollLeft * u.x + f.x + d.x,
    y: n.y * u.y - l.scrollTop * u.y + f.y + d.y
  };
}
function Kx(e) {
  return e.getClientRects ? Array.from(e.getClientRects()) : [];
}
function Yx(e) {
  const t = vi(e), n = e.ownerDocument.body, o = Ut(e.scrollWidth, e.clientWidth, n.scrollWidth, n.clientWidth), r = Ut(e.scrollHeight, e.clientHeight, n.scrollHeight, n.clientHeight);
  let s = -t.scrollLeft + yi(e);
  const a = -t.scrollTop;
  return sn(n).direction === "rtl" && (s += Ut(e.clientWidth, n.clientWidth) - o), {
    width: o,
    height: r,
    x: s,
    y: a
  };
}
const Xx = 25;
function Gx(e, t, n) {
  n === void 0 && (n = "viewport");
  const o = n === "layoutViewport", r = bt(e), s = Wn(e), a = r.visualViewport;
  let i = s.clientWidth, l = s.clientHeight, u = 0, f = 0;
  if (a) {
    const d = !gi() || t === "fixed";
    o ? d || (u = -a.offsetLeft, f = -a.offsetTop) : (i = a.width, l = a.height, d && (u = a.offsetLeft, f = a.offsetTop));
  }
  if (yi(s) <= 0) {
    const d = s.ownerDocument, m = d.body, g = getComputedStyle(m), y = d.compatMode === "CSS1Compat" && parseFloat(g.marginLeft) + parseFloat(g.marginRight) || 0, b = Math.abs(s.clientWidth - m.clientWidth - y), w = getComputedStyle(s).scrollbarGutter === "stable both-edges" ? b / 2 : b;
    w <= Xx && (i -= w);
  }
  return {
    width: i,
    height: l,
    x: u,
    y: f
  };
}
function Jx(e, t) {
  const n = zo(e, !0, t === "fixed"), o = n.top + e.clientTop, r = n.left + e.clientLeft, s = pr(e), a = e.clientWidth * s.x, i = e.clientHeight * s.y, l = r * s.x, u = o * s.y;
  return {
    width: a,
    height: i,
    x: l,
    y: u
  };
}
function Zd(e, t, n) {
  let o;
  if (t === "viewport" || t === "layoutViewport")
    o = Gx(e, n, t);
  else if (t === "document")
    o = Yx(Wn(e));
  else if (Be(t))
    o = Jx(t, n);
  else {
    const r = kh(e);
    o = {
      x: t.x - r.x,
      y: t.y - r.y,
      width: t.width,
      height: t.height
    };
  }
  return co(o);
}
function Zx(e, t) {
  const n = t.get(e);
  if (n)
    return n;
  let o = In(e, [], !1).filter((i) => Be(i) && Wr(i) !== "body"), r = null;
  const s = sn(e).position === "fixed";
  let a = s ? mo(e) : e;
  for (; Be(a) && !io(a); ) {
    const i = sn(a), l = Ql(a), u = r ? r.position : s ? "fixed" : "";
    !l && (u === "fixed" || u === "absolute" && i.position === "static") ? o = o.filter((h) => h !== a) : r = i, a = mo(a);
  }
  return t.set(e, o), o;
}
function Qx(e) {
  let {
    element: t,
    boundary: n,
    rootBoundary: o,
    strategy: r
  } = e;
  const a = [...n === "clippingAncestors" ? mi(t) ? [] : Zx(t, this._c) : [].concat(n), o], i = Zd(t, a[0], r);
  let l = i.top, u = i.right, f = i.bottom, h = i.left;
  for (let d = 1; d < a.length; d++) {
    const m = Zd(t, a[d], r);
    l = Ut(m.top, l), u = an(m.right, u), f = an(m.bottom, f), h = Ut(m.left, h);
  }
  return {
    width: u - h,
    height: f - l,
    x: h,
    y: l
  };
}
function e0(e) {
  const {
    width: t,
    height: n
  } = Ch(e);
  return {
    width: t,
    height: n
  };
}
function t0(e, t, n) {
  const o = un(t), r = Wn(t), s = n === "fixed", a = zo(e, !0, s, t);
  let i = {
    scrollLeft: 0,
    scrollTop: 0
  };
  const l = Dn(0);
  if ((o || !s) && ((Wr(t) !== "body" || hi(r)) && (i = vi(t)), o)) {
    const d = zo(t, !0, s, t);
    l.x = d.x + t.clientLeft, l.y = d.y + t.clientTop;
  }
  !o && r && (l.x = yi(r));
  const u = r && !o && !s ? Eh(r, i) : Dn(0), f = a.left + i.scrollLeft - l.x - u.x, h = a.top + i.scrollTop - l.y - u.y;
  return {
    x: f,
    y: h,
    width: a.width,
    height: a.height
  };
}
function hc(e) {
  return sn(e).position === "static";
}
function Qd(e, t) {
  if (!un(e) || sn(e).position === "fixed")
    return null;
  if (t)
    return t(e);
  let n = e.offsetParent;
  return Wn(e) === n && (n = n.ownerDocument.body), n;
}
function Rh(e, t) {
  const n = bt(e);
  if (mi(e))
    return n;
  if (!un(e)) {
    let r = mo(e);
    for (; r && !io(r); ) {
      if (Be(r) && !hc(r))
        return r;
      r = mo(r);
    }
    return n;
  }
  let o = Qd(e, t);
  for (; o && nx(o) && hc(o); )
    o = Qd(o, t);
  return o && io(o) && hc(o) && !Ql(o) ? n : o || sx(e) || n;
}
const n0 = async function(e) {
  const t = this.getOffsetParent || Rh, n = this.getDimensions, o = await n(e.floating);
  return {
    reference: t0(e.reference, await t(e.floating), e.strategy),
    floating: {
      x: 0,
      y: 0,
      width: o.width,
      height: o.height
    }
  };
};
function o0(e) {
  return sn(e).direction === "rtl";
}
const r0 = {
  convertOffsetParentRelativeRectToViewportRelativeRect: Ux,
  getDocumentElement: Wn,
  getClippingRect: Qx,
  getOffsetParent: Rh,
  getElementRects: n0,
  getClientRects: Kx,
  getDimensions: e0,
  getScale: pr,
  isElement: Be,
  isRTL: o0
};
function Nh(e, t) {
  return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function s0(e, t, n) {
  let o = null, r;
  const s = Wn(e);
  function a() {
    var f;
    clearTimeout(r), (f = o) == null || f.disconnect(), o = null;
  }
  function i(f, h) {
    f === void 0 && (f = !1), h === void 0 && (h = 1), a();
    const d = e.getBoundingClientRect(), {
      left: m,
      top: g,
      width: y,
      height: b
    } = d;
    if (f || t(), !y || !b)
      return;
    const w = sa(g), C = sa(s.clientWidth - (m + y)), x = sa(s.clientHeight - (g + b)), j = sa(m), A = {
      rootMargin: -w + "px " + -C + "px " + -x + "px " + -j + "px",
      threshold: Ut(0, an(1, h)) || 1
    };
    let I = !0;
    function k(L) {
      const P = L[0].intersectionRatio;
      if (!Nh(d, e.getBoundingClientRect()))
        return i();
      if (P !== h) {
        if (!I)
          return i();
        P ? i(!1, P) : r = setTimeout(() => {
          i(!1, 1e-7);
        }, 1e3);
      }
      I = !1;
    }
    try {
      o = new IntersectionObserver(k, {
        ...A,
        // Handle <iframe>s
        root: s.ownerDocument
      });
    } catch {
      o = new IntersectionObserver(k, A);
    }
    o.observe(e);
  }
  const l = bt(e), u = () => i(n);
  return l.addEventListener("resize", u), i(!0), () => {
    l.removeEventListener("resize", u), a();
  };
}
function tl(e, t, n, o) {
  o === void 0 && (o = {});
  const {
    ancestorScroll: r = !0,
    ancestorResize: s = !0,
    elementResize: a = typeof ResizeObserver == "function",
    layoutShift: i = typeof IntersectionObserver == "function",
    animationFrame: l = !1
  } = o, u = ru(e), f = r || s ? [...u ? In(u) : [], ...t ? In(t) : []] : [];
  f.forEach((w) => {
    r && w.addEventListener("scroll", n), s && w.addEventListener("resize", n);
  });
  const h = u && i ? s0(u, n, s) : null;
  let d = -1, m = null;
  a && (m = new ResizeObserver((w) => {
    let [C] = w;
    C && C.target === u && m && t && (m.unobserve(t), cancelAnimationFrame(d), d = requestAnimationFrame(() => {
      var x;
      (x = m) == null || x.observe(t);
    })), n();
  }), u && !l && m.observe(u), t && m.observe(t));
  let g, y = l ? zo(e) : null;
  l && b();
  function b() {
    const w = zo(e);
    y && !Nh(y, w) && n(), y = w, g = requestAnimationFrame(b);
  }
  return n(), () => {
    var w;
    f.forEach((C) => {
      r && C.removeEventListener("scroll", n), s && C.removeEventListener("resize", n);
    }), h?.(), (w = m) == null || w.disconnect(), m = null, l && cancelAnimationFrame(g);
  };
}
const a0 = _x, i0 = Bx, c0 = Lx, l0 = Hx, u0 = Ox, ef = Dx, d0 = zx, f0 = Vx, p0 = (e, t, n) => {
  const o = /* @__PURE__ */ new Map(), r = n ?? {}, s = {
    ...r0,
    ...r.platform,
    _c: o
  };
  return Ix(e, t, {
    ...r,
    platform: s
  });
};
var h0 = typeof document < "u", m0 = function() {
}, wa = h0 ? p.useLayoutEffect : m0;
function qa(e, t) {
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
        if (!qa(e[o], t[o]))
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
      if (!(s === "_owner" && e.$$typeof) && !qa(e[s], t[s]))
        return !1;
    }
    return !0;
  }
  return e !== e && t !== t;
}
function Ph(e) {
  return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function tf(e, t) {
  const n = Ph(e);
  return Math.round(t * n) / n;
}
function mc(e) {
  const t = p.useRef(e);
  return wa(() => {
    t.current = e;
  }), t;
}
function g0(e) {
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
  qa(d, o) || m(o);
  const [g, y] = p.useState(null), [b, w] = p.useState(null), C = p.useCallback((T) => {
    T !== A.current && (A.current = T, y(T));
  }, []), x = p.useCallback((T) => {
    T !== I.current && (I.current = T, w(T));
  }, []), j = s || g, R = a || b, A = p.useRef(null), I = p.useRef(null), k = p.useRef(f), L = l != null, P = mc(l), _ = mc(r), $ = mc(u), z = p.useCallback(() => {
    if (!A.current || !I.current)
      return;
    const T = {
      placement: t,
      strategy: n,
      middleware: d
    };
    _.current && (T.platform = _.current), p0(A.current, I.current, T).then((O) => {
      const V = {
        ...O,
        // The floating element's position may be recomputed while it's closed
        // but still mounted (such as when transitioning out). To ensure
        // `isPositioned` will be `false` initially on the next open, avoid
        // setting it to `true` when `open === false` (must be specified).
        isPositioned: $.current !== !1
      };
      D.current && !qa(k.current, V) && (k.current = V, vn.flushSync(() => {
        h(V);
      }));
    });
  }, [d, t, n, _, $]);
  wa(() => {
    u === !1 && k.current.isPositioned && (k.current.isPositioned = !1, h((T) => ({
      ...T,
      isPositioned: !1
    })));
  }, [u]);
  const D = p.useRef(!1);
  wa(() => (D.current = !0, () => {
    D.current = !1;
  }), []), wa(() => {
    if (j && (A.current = j), R && (I.current = R), j && R) {
      if (P.current)
        return P.current(j, R, z);
      z();
    }
  }, [j, R, z, P, L]);
  const B = p.useMemo(() => ({
    reference: A,
    floating: I,
    setReference: C,
    setFloating: x
  }), [C, x]), M = p.useMemo(() => ({
    reference: j,
    floating: R
  }), [j, R]), E = p.useMemo(() => {
    const T = {
      position: n,
      left: 0,
      top: 0
    };
    if (!M.floating)
      return T;
    const O = tf(M.floating, f.x), V = tf(M.floating, f.y);
    return i ? {
      ...T,
      transform: "translate(" + O + "px, " + V + "px)",
      ...Ph(M.floating) >= 1.5 && {
        willChange: "transform"
      }
    } : {
      position: n,
      left: O,
      top: V
    };
  }, [n, i, M.floating, f.x, f.y]);
  return p.useMemo(() => ({
    ...f,
    update: z,
    refs: B,
    elements: M,
    floatingStyles: E
  }), [f, z, B, M, E]);
}
const v0 = (e) => {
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
      return o && t(o) ? o.current != null ? ef({
        element: o.current,
        padding: r
      }).fn(n) : {} : o ? ef({
        element: o,
        padding: r
      }).fn(n) : {};
    }
  };
}, Th = (e, t) => {
  const n = a0(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, su = (e, t) => {
  const n = i0(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, y0 = (e, t) => ({
  fn: f0(e).fn,
  options: [e, t]
}), nl = (e, t) => {
  const n = c0(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, b0 = (e, t) => {
  const n = l0(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, w0 = (e, t) => {
  const n = u0(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, ls = (e, t) => {
  const n = d0(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, Mh = (e, t) => {
  const n = v0(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
};
function Ah(e) {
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
const x0 = "data-floating-ui-focusable", nf = "active", of = "selected", S0 = {
  ...Kp
};
let rf = !1, j0 = 0;
const sf = () => (
  // Ensure the id is unique with multiple independent versions of Floating UI
  // on <React 18
  "floating-ui-" + Math.random().toString(36).slice(2, 6) + j0++
);
function C0() {
  const [e, t] = p.useState(() => rf ? sf() : void 0);
  return bn(() => {
    e == null && t(sf());
  }, []), p.useEffect(() => {
    rf = !0;
  }, []), e;
}
const k0 = S0.useId, Ih = k0 || C0;
function E0() {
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
const R0 = /* @__PURE__ */ p.createContext(null), N0 = /* @__PURE__ */ p.createContext(null), au = () => {
  var e;
  return ((e = p.useContext(R0)) == null ? void 0 : e.id) || null;
}, iu = () => p.useContext(N0);
function cu(e) {
  return "data-floating-ui-" + e;
}
function St(e) {
  e.current !== -1 && (clearTimeout(e.current), e.current = -1);
}
const af = /* @__PURE__ */ cu("safe-polygon");
function xa(e, t, n) {
  if (n && !el(n))
    return 0;
  if (typeof e == "number")
    return e;
  if (typeof e == "function") {
    const o = e();
    return typeof o == "number" ? o : o?.[t];
  }
  return e?.[t];
}
function gc(e) {
  return typeof e == "function" ? e() : e;
}
function Dh(e, t) {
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
    mouseOnly: f = !1,
    restMs: h = 0,
    move: d = !0
  } = t, m = iu(), g = au(), y = aa(u), b = aa(l), w = aa(n), C = aa(h), x = p.useRef(), j = p.useRef(-1), R = p.useRef(), A = p.useRef(-1), I = p.useRef(!0), k = p.useRef(!1), L = p.useRef(() => {
  }), P = p.useRef(!1), _ = hn(() => {
    var E;
    const T = (E = r.current.openEvent) == null ? void 0 : E.type;
    return T?.includes("mouse") && T !== "mousedown";
  });
  p.useEffect(() => {
    if (!i) return;
    function E(T) {
      let {
        open: O
      } = T;
      O || (St(j), St(A), I.current = !0, P.current = !1);
    }
    return s.on("openchange", E), () => {
      s.off("openchange", E);
    };
  }, [i, s]), p.useEffect(() => {
    if (!i || !y.current || !n) return;
    function E(O) {
      _() && o(!1, O, "hover");
    }
    const T = Po(a.floating).documentElement;
    return T.addEventListener("mouseleave", E), () => {
      T.removeEventListener("mouseleave", E);
    };
  }, [a.floating, n, o, i, y, _]);
  const $ = p.useCallback(function(E, T, O) {
    T === void 0 && (T = !0), O === void 0 && (O = "hover");
    const V = xa(b.current, "close", x.current);
    V && !R.current ? (St(j), j.current = window.setTimeout(() => o(!1, E, O), V)) : T && (St(j), o(!1, E, O));
  }, [b, o]), z = hn(() => {
    L.current(), R.current = void 0;
  }), D = hn(() => {
    if (k.current) {
      const E = Po(a.floating).body;
      E.style.pointerEvents = "", E.removeAttribute(af), k.current = !1;
    }
  }), B = hn(() => r.current.openEvent ? ["click", "mousedown"].includes(r.current.openEvent.type) : !1);
  p.useEffect(() => {
    if (!i) return;
    function E(F) {
      if (St(j), I.current = !1, f && !el(x.current) || gc(C.current) > 0 && !xa(b.current, "open"))
        return;
      const U = xa(b.current, "open", x.current);
      U ? j.current = window.setTimeout(() => {
        w.current || o(!0, F, "hover");
      }, U) : n || o(!0, F, "hover");
    }
    function T(F) {
      if (B()) {
        D();
        return;
      }
      L.current();
      const U = Po(a.floating);
      if (St(A), P.current = !1, y.current && r.current.floatingContext) {
        n || St(j), R.current = y.current({
          ...r.current.floatingContext,
          tree: m,
          x: F.clientX,
          y: F.clientY,
          onClose() {
            D(), z(), B() || $(F, !0, "safe-polygon");
          }
        });
        const Q = R.current;
        U.addEventListener("mousemove", Q), L.current = () => {
          U.removeEventListener("mousemove", Q);
        };
        return;
      }
      (x.current !== "touch" || !ms(a.floating, F.relatedTarget)) && $(F);
    }
    function O(F) {
      B() || r.current.floatingContext && (y.current == null || y.current({
        ...r.current.floatingContext,
        tree: m,
        x: F.clientX,
        y: F.clientY,
        onClose() {
          D(), z(), B() || $(F);
        }
      })(F));
    }
    function V() {
      St(j);
    }
    function q(F) {
      B() || $(F, !1);
    }
    if (Be(a.domReference)) {
      const F = a.domReference, U = a.floating;
      return n && F.addEventListener("mouseleave", O), d && F.addEventListener("mousemove", E, {
        once: !0
      }), F.addEventListener("mouseenter", E), F.addEventListener("mouseleave", T), U && (U.addEventListener("mouseleave", O), U.addEventListener("mouseenter", V), U.addEventListener("mouseleave", q)), () => {
        n && F.removeEventListener("mouseleave", O), d && F.removeEventListener("mousemove", E), F.removeEventListener("mouseenter", E), F.removeEventListener("mouseleave", T), U && (U.removeEventListener("mouseleave", O), U.removeEventListener("mouseenter", V), U.removeEventListener("mouseleave", q));
      };
    }
  }, [a, i, e, f, d, $, z, D, o, n, w, m, b, y, r, B, C]), bn(() => {
    var E;
    if (i && n && (E = y.current) != null && (E = E.__options) != null && E.blockPointerEvents && _()) {
      k.current = !0;
      const O = a.floating;
      if (Be(a.domReference) && O) {
        var T;
        const V = Po(a.floating).body;
        V.setAttribute(af, "");
        const q = a.domReference, F = m == null || (T = m.nodesRef.current.find((U) => U.id === g)) == null || (T = T.context) == null ? void 0 : T.elements.floating;
        return F && (F.style.pointerEvents = ""), V.style.pointerEvents = "none", q.style.pointerEvents = "auto", O.style.pointerEvents = "auto", () => {
          V.style.pointerEvents = "", q.style.pointerEvents = "", O.style.pointerEvents = "";
        };
      }
    }
  }, [i, n, g, a, m, y, _]), bn(() => {
    n || (x.current = void 0, P.current = !1, z(), D());
  }, [n, z, D]), p.useEffect(() => () => {
    z(), St(j), St(A), D();
  }, [i, a.domReference, z, D]);
  const M = p.useMemo(() => {
    function E(T) {
      x.current = T.pointerType;
    }
    return {
      onPointerDown: E,
      onPointerEnter: E,
      onMouseMove(T) {
        const {
          nativeEvent: O
        } = T;
        function V() {
          !I.current && !w.current && o(!0, O, "hover");
        }
        f && !el(x.current) || n || gc(C.current) === 0 || P.current && T.movementX ** 2 + T.movementY ** 2 < 2 || (St(A), x.current === "touch" ? V() : (P.current = !0, A.current = window.setTimeout(V, gc(C.current))));
      }
    };
  }, [f, o, n, w, C]);
  return p.useMemo(() => i ? {
    reference: M
  } : {}, [i, M]);
}
const ol = () => {
}, Lh = /* @__PURE__ */ p.createContext({
  delay: 0,
  initialDelay: 0,
  timeoutMs: 0,
  currentId: null,
  setCurrentId: ol,
  setState: ol,
  isInstantPhase: !1
}), P0 = () => p.useContext(Lh);
function T0(e) {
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
  return bn(() => {
    r.currentId ? a.current === null ? a.current = r.currentId : r.isInstantPhase || s({
      isInstantPhase: !0
    }) : (r.isInstantPhase && s({
      isInstantPhase: !1
    }), a.current = null);
  }, [r.currentId, r.isInstantPhase]), /* @__PURE__ */ c.jsx(Lh.Provider, {
    value: p.useMemo(() => ({
      ...r,
      setState: s,
      setCurrentId: i
    }), [r, i]),
    children: t
  });
}
function M0(e, t) {
  t === void 0 && (t = {});
  const {
    open: n,
    onOpenChange: o,
    floatingId: r
  } = e, {
    id: s,
    enabled: a = !0
  } = t, i = s ?? r, l = P0(), {
    currentId: u,
    setCurrentId: f,
    initialDelay: h,
    setState: d,
    timeoutMs: m
  } = l;
  return bn(() => {
    a && u && (d({
      delay: {
        open: 1,
        close: xa(h, "close")
      }
    }), u !== i && o(!1));
  }, [a, i, o, d, u, h]), bn(() => {
    function g() {
      o(!1), d({
        delay: h,
        currentId: null
      });
    }
    if (a && u && !n && u === i) {
      if (m) {
        const y = window.setTimeout(g, m);
        return () => {
          clearTimeout(y);
        };
      }
      g();
    }
  }, [a, n, d, u, i, o, h, m]), bn(() => {
    a && (f === ol || !n || f(i));
  }, [a, n, f, i]), l;
}
function vc(e, t) {
  if (!e || !t)
    return !1;
  const n = t.getRootNode == null ? void 0 : t.getRootNode();
  if (e.contains(t))
    return !0;
  if (n && Va(n)) {
    let o = t;
    for (; o; ) {
      if (e === o)
        return !0;
      o = o.parentNode || o.host;
    }
  }
  return !1;
}
function A0(e) {
  return "composedPath" in e ? e.composedPath()[0] : e.target;
}
const I0 = {
  pointerdown: "onPointerDown",
  mousedown: "onMouseDown",
  click: "onClick"
}, D0 = {
  pointerdown: "onPointerDownCapture",
  mousedown: "onMouseDownCapture",
  click: "onClickCapture"
}, cf = (e) => {
  var t, n;
  return {
    escapeKey: typeof e == "boolean" ? e : (t = e?.escapeKey) != null ? t : !1,
    outsidePress: typeof e == "boolean" ? e : (n = e?.outsidePress) != null ? n : !0
  };
};
function L0(e, t) {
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
    referencePress: f = !1,
    referencePressEvent: h = "pointerdown",
    ancestorScroll: d = !1,
    bubbles: m,
    capture: g
  } = t, y = iu(), b = hn(typeof l == "function" ? l : () => !1), w = typeof l == "function" ? b : l, C = p.useRef(!1), {
    escapeKey: x,
    outsidePress: j
  } = cf(m), {
    escapeKey: R,
    outsidePress: A
  } = cf(g), I = p.useRef(!1), k = hn((D) => {
    var B;
    if (!n || !a || !i || D.key !== "Escape" || I.current)
      return;
    const M = (B = s.current.floatingContext) == null ? void 0 : B.nodeId, E = y ? ba(y.nodesRef.current, M) : [];
    if (!x && (D.stopPropagation(), E.length > 0)) {
      let T = !0;
      if (E.forEach((O) => {
        var V;
        if ((V = O.context) != null && V.open && !O.context.dataRef.current.__escapeKeyBubbles) {
          T = !1;
          return;
        }
      }), !T)
        return;
    }
    o(!1, kx(D) ? D.nativeEvent : D, "escape-key");
  }), L = hn((D) => {
    var B;
    const M = () => {
      var E;
      k(D), (E = ir(D)) == null || E.removeEventListener("keydown", M);
    };
    (B = ir(D)) == null || B.addEventListener("keydown", M);
  }), P = hn((D) => {
    var B;
    const M = s.current.insideReactTree;
    s.current.insideReactTree = !1;
    const E = C.current;
    if (C.current = !1, u === "click" && E || M || typeof w == "function" && !w(D))
      return;
    const T = ir(D), O = "[" + cu("inert") + "]", V = Po(r.floating).querySelectorAll(O);
    let q = Be(T) ? T : null;
    for (; q && !io(q); ) {
      const Q = mo(q);
      if (io(Q) || !Be(Q))
        break;
      q = Q;
    }
    if (V.length && Be(T) && !xx(T) && // Clicked on a direct ancestor (e.g. FloatingOverlay).
    !ms(T, r.floating) && // If the target root element contains none of the markers, then the
    // element was injected after the floating element rendered.
    Array.from(V).every((Q) => !ms(q, Q)))
      return;
    if (un(T) && z) {
      const Q = io(T), ne = sn(T), se = /auto|scroll/, H = Q || se.test(ne.overflowX), oe = Q || se.test(ne.overflowY), J = H && T.clientWidth > 0 && T.scrollWidth > T.clientWidth, W = oe && T.clientHeight > 0 && T.scrollHeight > T.clientHeight, ae = ne.direction === "rtl", ue = W && (ae ? D.offsetX <= T.offsetWidth - T.clientWidth : D.offsetX > T.clientWidth), ye = J && D.offsetY > T.clientHeight;
      if (ue || ye)
        return;
    }
    const F = (B = s.current.floatingContext) == null ? void 0 : B.nodeId, U = y && ba(y.nodesRef.current, F).some((Q) => {
      var ne;
      return pc(D, (ne = Q.context) == null ? void 0 : ne.elements.floating);
    });
    if (pc(D, r.floating) || pc(D, r.domReference) || U)
      return;
    const G = y ? ba(y.nodesRef.current, F) : [];
    if (G.length > 0) {
      let Q = !0;
      if (G.forEach((ne) => {
        var se;
        if ((se = ne.context) != null && se.open && !ne.context.dataRef.current.__outsidePressBubbles) {
          Q = !1;
          return;
        }
      }), !Q)
        return;
    }
    o(!1, D, "outside-press");
  }), _ = hn((D) => {
    var B;
    const M = () => {
      var E;
      P(D), (E = ir(D)) == null || E.removeEventListener(u, M);
    };
    (B = ir(D)) == null || B.addEventListener(u, M);
  });
  p.useEffect(() => {
    if (!n || !a)
      return;
    s.current.__escapeKeyBubbles = x, s.current.__outsidePressBubbles = j;
    let D = -1;
    function B(V) {
      o(!1, V, "ancestor-scroll");
    }
    function M() {
      window.clearTimeout(D), I.current = !0;
    }
    function E() {
      D = window.setTimeout(
        () => {
          I.current = !1;
        },
        // 0ms or 1ms don't work in Safari. 5ms appears to consistently work.
        // Only apply to WebKit for the test to remain 0ms.
        gi() ? 5 : 0
      );
    }
    const T = Po(r.floating);
    i && (T.addEventListener("keydown", R ? L : k, R), T.addEventListener("compositionstart", M), T.addEventListener("compositionend", E)), w && T.addEventListener(u, A ? _ : P, A);
    let O = [];
    return d && (Be(r.domReference) && (O = In(r.domReference)), Be(r.floating) && (O = O.concat(In(r.floating))), !Be(r.reference) && r.reference && r.reference.contextElement && (O = O.concat(In(r.reference.contextElement)))), O = O.filter((V) => {
      var q;
      return V !== ((q = T.defaultView) == null ? void 0 : q.visualViewport);
    }), O.forEach((V) => {
      V.addEventListener("scroll", B);
    }), () => {
      i && (T.removeEventListener("keydown", R ? L : k, R), T.removeEventListener("compositionstart", M), T.removeEventListener("compositionend", E)), w && T.removeEventListener(u, A ? _ : P, A), O.forEach((V) => {
        V.removeEventListener("scroll", B);
      }), window.clearTimeout(D);
    };
  }, [s, r, i, w, u, n, o, d, a, x, j, k, R, L, P, A, _]), p.useEffect(() => {
    s.current.insideReactTree = !1;
  }, [s, w, u]);
  const $ = p.useMemo(() => ({
    onKeyDown: k,
    ...f && {
      [I0[h]]: (D) => {
        o(!1, D.nativeEvent, "reference-press");
      },
      ...h !== "click" && {
        onClick(D) {
          o(!1, D.nativeEvent, "reference-press");
        }
      }
    }
  }), [k, o, f, h]), z = p.useMemo(() => {
    function D(B) {
      B.button === 0 && (C.current = !0);
    }
    return {
      onKeyDown: k,
      onMouseDown: D,
      onMouseUp: D,
      [D0[u]]: () => {
        s.current.insideReactTree = !0;
      }
    };
  }, [k, u, s]);
  return p.useMemo(() => a ? {
    reference: $,
    floating: z
  } : {}, [a, $, z]);
}
function O0(e) {
  const {
    open: t = !1,
    onOpenChange: n,
    elements: o
  } = e, r = Ih(), s = p.useRef({}), [a] = p.useState(() => E0()), i = au() != null, [l, u] = p.useState(o.reference), f = hn((m, g, y) => {
    s.current.openEvent = m ? g : void 0, a.emit("openchange", {
      open: m,
      event: g,
      reason: y,
      nested: i
    }), n?.(m, g, y);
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
function bi(e) {
  var t, n;
  let {
    elements: o,
    ...r
  } = e === void 0 ? {} : e;
  const {
    nodeId: s
  } = r, a = O0({
    ...r,
    elements: {
      reference: (t = o?.reference) != null ? t : null,
      floating: (n = o?.floating) != null ? n : null
    }
  }), i = r.rootContext || a, l = i.elements, [u, f] = p.useState(null), [h, d] = p.useState(null), g = l?.domReference || u, y = p.useRef(null), b = iu();
  bn(() => {
    g && (y.current = g);
  }, [g]);
  const w = g0({
    ...r,
    elements: {
      ...l,
      ...h && {
        reference: h
      }
    }
  }), C = p.useCallback((I) => {
    const k = Be(I) ? {
      getBoundingClientRect: () => I.getBoundingClientRect(),
      getClientRects: () => I.getClientRects(),
      contextElement: I
    } : I;
    d(k), w.refs.setReference(k);
  }, [w.refs]), x = p.useCallback((I) => {
    (Be(I) || I === null) && (y.current = I, f(I)), (Be(w.refs.reference.current) || w.refs.reference.current === null || // Don't allow setting virtual elements using the old technique back to
    // `null` to support `positionReference` + an unstable `reference`
    // callback ref.
    I !== null && !Be(I)) && w.refs.setReference(I);
  }, [w.refs]), j = p.useMemo(() => ({
    ...w.refs,
    setReference: x,
    setPositionReference: C,
    domReference: y
  }), [w.refs, x, C]), R = p.useMemo(() => ({
    ...w.elements,
    domReference: g
  }), [w.elements, g]), A = p.useMemo(() => ({
    ...w,
    ...i,
    refs: j,
    elements: R,
    nodeId: s
  }), [w, j, R, s, i]);
  return bn(() => {
    i.dataRef.current.floatingContext = A;
    const I = b?.nodesRef.current.find((k) => k.id === s);
    I && (I.context = A);
  }), p.useMemo(() => ({
    ...w,
    context: A,
    refs: j,
    elements: R
  }), [w, j, R, A]);
}
function yc() {
  return yx() && vx();
}
function $0(e, t) {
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
  } = t, u = p.useRef(!1), f = p.useRef(-1), h = p.useRef(!0);
  p.useEffect(() => {
    if (!i) return;
    const m = bt(a.domReference);
    function g() {
      !n && un(a.domReference) && a.domReference === Yd(Po(a.domReference)) && (u.current = !0);
    }
    function y() {
      h.current = !0;
    }
    function b() {
      h.current = !1;
    }
    return m.addEventListener("blur", g), yc() && (m.addEventListener("keydown", y, !0), m.addEventListener("pointerdown", b, !0)), () => {
      m.removeEventListener("blur", g), yc() && (m.removeEventListener("keydown", y, !0), m.removeEventListener("pointerdown", b, !0));
    };
  }, [a.domReference, n, i]), p.useEffect(() => {
    if (!i) return;
    function m(g) {
      let {
        reason: y
      } = g;
      (y === "reference-press" || y === "escape-key") && (u.current = !0);
    }
    return r.on("openchange", m), () => {
      r.off("openchange", m);
    };
  }, [r, i]), p.useEffect(() => () => {
    St(f);
  }, []);
  const d = p.useMemo(() => ({
    onMouseLeave() {
      u.current = !1;
    },
    onFocus(m) {
      if (u.current) return;
      const g = ir(m.nativeEvent);
      if (l && Be(g)) {
        if (yc() && !m.relatedTarget) {
          if (!h.current && !Sx(g))
            return;
        } else if (!jx(g))
          return;
      }
      o(!0, m.nativeEvent, "focus");
    },
    onBlur(m) {
      u.current = !1;
      const g = m.relatedTarget, y = m.nativeEvent, b = Be(g) && g.hasAttribute(cu("focus-guard")) && g.getAttribute("data-type") === "outside";
      f.current = window.setTimeout(() => {
        var w;
        const C = Yd(a.domReference ? a.domReference.ownerDocument : document);
        !g && C === a.domReference || ms((w = s.current.floatingContext) == null ? void 0 : w.refs.floating.current, C) || ms(a.domReference, C) || b || o(!1, y, "focus");
      });
    }
  }), [s, a.domReference, o, l]);
  return p.useMemo(() => i ? {
    reference: d
  } : {}, [i, d]);
}
function bc(e, t, n) {
  const o = /* @__PURE__ */ new Map(), r = n === "item";
  let s = e;
  if (r && e) {
    const {
      [nf]: a,
      [of]: i,
      ...l
    } = e;
    s = l;
  }
  return {
    ...n === "floating" && {
      tabIndex: -1,
      [x0]: ""
    },
    ...s,
    ...t.map((a) => {
      const i = a ? a[n] : null;
      return typeof i == "function" ? e ? i(e) : null : i;
    }).concat(e).reduce((a, i) => (i && Object.entries(i).forEach((l) => {
      let [u, f] = l;
      if (!(r && [nf, of].includes(u)))
        if (u.indexOf("on") === 0) {
          if (o.has(u) || o.set(u, []), typeof f == "function") {
            var h;
            (h = o.get(u)) == null || h.push(f), a[u] = function() {
              for (var d, m = arguments.length, g = new Array(m), y = 0; y < m; y++)
                g[y] = arguments[y];
              return (d = o.get(u)) == null ? void 0 : d.map((b) => b(...g)).find((b) => b !== void 0);
            };
          }
        } else
          a[u] = f;
    }), a), {})
  };
}
function Oh(e) {
  e === void 0 && (e = []);
  const t = e.map((i) => i?.reference), n = e.map((i) => i?.floating), o = e.map((i) => i?.item), r = p.useCallback(
    (i) => bc(i, e, "reference"),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    t
  ), s = p.useCallback(
    (i) => bc(i, e, "floating"),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    n
  ), a = p.useCallback(
    (i) => bc(i, e, "item"),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    o
  );
  return p.useMemo(() => ({
    getReferenceProps: r,
    getFloatingProps: s,
    getItemProps: a
  }), [r, s, a]);
}
const z0 = /* @__PURE__ */ new Map([["select", "listbox"], ["combobox", "listbox"], ["label", !1]]);
function F0(e, t) {
  var n, o;
  t === void 0 && (t = {});
  const {
    open: r,
    elements: s,
    floatingId: a
  } = e, {
    enabled: i = !0,
    role: l = "dialog"
  } = t, u = Ih(), f = ((n = s.domReference) == null ? void 0 : n.id) || u, h = p.useMemo(() => {
    var C;
    return ((C = Cx(s.floating)) == null ? void 0 : C.id) || a;
  }, [s.floating, a]), d = (o = z0.get(l)) != null ? o : l, g = au() != null, y = p.useMemo(() => d === "tooltip" || l === "label" ? {
    ["aria-" + (l === "label" ? "labelledby" : "describedby")]: r ? h : void 0
  } : {
    "aria-expanded": r ? "true" : "false",
    "aria-haspopup": d === "alertdialog" ? "dialog" : d,
    "aria-controls": r ? h : void 0,
    ...d === "listbox" && {
      role: "combobox"
    },
    ...d === "menu" && {
      id: f
    },
    ...d === "menu" && g && {
      role: "menuitem"
    },
    ...l === "select" && {
      "aria-autocomplete": "none"
    },
    ...l === "combobox" && {
      "aria-autocomplete": "list"
    }
  }, [d, h, g, r, f, l]), b = p.useMemo(() => {
    const C = {
      id: h,
      ...d && {
        role: d
      }
    };
    return d === "tooltip" || l === "label" ? C : {
      ...C,
      ...d === "menu" && {
        "aria-labelledby": f
      }
    };
  }, [d, h, f, l]), w = p.useCallback((C) => {
    let {
      active: x,
      selected: j
    } = C;
    const R = {
      role: "option",
      ...x && {
        id: h + "-fui-option"
      }
    };
    switch (l) {
      case "select":
      case "combobox":
        return {
          ...R,
          "aria-selected": j
        };
    }
    return {};
  }, [h, l]);
  return p.useMemo(() => i ? {
    reference: y,
    floating: b,
    item: w
  } : {}, [i, y, b, w]);
}
function $h(e, t, n) {
  return n === void 0 && (n = !0), e.filter((r) => {
    var s;
    return r.parentId === t && (!n || ((s = r.context) == null ? void 0 : s.open));
  }).flatMap((r) => [r, ...$h(e, r.id, n)]);
}
function lf(e, t) {
  const [n, o] = e;
  let r = !1;
  const s = t.length;
  for (let a = 0, i = s - 1; a < s; i = a++) {
    const [l, u] = t[a] || [0, 0], [f, h] = t[i] || [0, 0];
    u >= o != h >= o && n <= (f - l) * (o - u) / (h - u) + l && (r = !r);
  }
  return r;
}
function _0(e, t) {
  return e[0] >= t.x && e[0] <= t.x + t.width && e[1] >= t.y && e[1] <= t.y + t.height;
}
function zh(e) {
  e === void 0 && (e = {});
  const {
    buffer: t = 0.5,
    blockPointerEvents: n = !1,
    requireIntent: o = !0
  } = e, r = {
    current: -1
  };
  let s = !1, a = null, i = null, l = typeof performance < "u" ? performance.now() : 0;
  function u(h, d) {
    const m = performance.now(), g = m - l;
    if (a === null || i === null || g === 0)
      return a = h, i = d, l = m, null;
    const y = h - a, b = d - i, C = Math.sqrt(y * y + b * b) / g;
    return a = h, i = d, l = m, C;
  }
  const f = (h) => {
    let {
      x: d,
      y: m,
      placement: g,
      elements: y,
      onClose: b,
      nodeId: w,
      tree: C
    } = h;
    return function(j) {
      function R() {
        St(r), b();
      }
      if (St(r), !y.domReference || !y.floating || g == null || d == null || m == null)
        return;
      const {
        clientX: A,
        clientY: I
      } = j, k = [A, I], L = A0(j), P = j.type === "mouseleave", _ = vc(y.floating, L), $ = vc(y.domReference, L), z = y.domReference.getBoundingClientRect(), D = y.floating.getBoundingClientRect(), B = g.split("-")[0], M = d > D.right - D.width / 2, E = m > D.bottom - D.height / 2, T = _0(k, z), O = D.width > z.width, V = D.height > z.height, q = (O ? z : D).left, F = (O ? z : D).right, U = (V ? z : D).top, G = (V ? z : D).bottom;
      if (_ && (s = !0, !P))
        return;
      if ($ && (s = !1), $ && !P) {
        s = !0;
        return;
      }
      if (P && Be(j.relatedTarget) && vc(y.floating, j.relatedTarget) || C && $h(C.nodesRef.current, w).length)
        return;
      if (B === "top" && m >= z.bottom - 1 || B === "bottom" && m <= z.top + 1 || B === "left" && d >= z.right - 1 || B === "right" && d <= z.left + 1)
        return R();
      let Q = [];
      switch (B) {
        case "top":
          Q = [[q, z.top + 1], [q, D.bottom - 1], [F, D.bottom - 1], [F, z.top + 1]];
          break;
        case "bottom":
          Q = [[q, D.top + 1], [q, z.bottom - 1], [F, z.bottom - 1], [F, D.top + 1]];
          break;
        case "left":
          Q = [[D.right - 1, G], [D.right - 1, U], [z.left + 1, U], [z.left + 1, G]];
          break;
        case "right":
          Q = [[z.right - 1, G], [z.right - 1, U], [D.left + 1, U], [D.left + 1, G]];
          break;
      }
      function ne(se) {
        let [H, oe] = se;
        switch (B) {
          case "top": {
            const J = [O ? H + t / 2 : M ? H + t * 4 : H - t * 4, oe + t + 1], W = [O ? H - t / 2 : M ? H + t * 4 : H - t * 4, oe + t + 1], ae = [[D.left, M || O ? D.bottom - t : D.top], [D.right, M ? O ? D.bottom - t : D.top : D.bottom - t]];
            return [J, W, ...ae];
          }
          case "bottom": {
            const J = [O ? H + t / 2 : M ? H + t * 4 : H - t * 4, oe - t], W = [O ? H - t / 2 : M ? H + t * 4 : H - t * 4, oe - t], ae = [[D.left, M || O ? D.top + t : D.bottom], [D.right, M ? O ? D.top + t : D.bottom : D.top + t]];
            return [J, W, ...ae];
          }
          case "left": {
            const J = [H + t + 1, V ? oe + t / 2 : E ? oe + t * 4 : oe - t * 4], W = [H + t + 1, V ? oe - t / 2 : E ? oe + t * 4 : oe - t * 4];
            return [...[[E || V ? D.right - t : D.left, D.top], [E ? V ? D.right - t : D.left : D.right - t, D.bottom]], J, W];
          }
          case "right": {
            const J = [H - t, V ? oe + t / 2 : E ? oe + t * 4 : oe - t * 4], W = [H - t, V ? oe - t / 2 : E ? oe + t * 4 : oe - t * 4], ae = [[E || V ? D.left + t : D.right, D.top], [E ? V ? D.left + t : D.right : D.left + t, D.bottom]];
            return [J, W, ...ae];
          }
        }
      }
      if (!lf([A, I], Q)) {
        if (s && !T)
          return R();
        if (!P && o) {
          const se = u(j.clientX, j.clientY);
          if (se !== null && se < 0.1)
            return R();
        }
        lf([A, I], ne([d, m])) ? !s && o && (r.current = window.setTimeout(R, 40)) : R();
      }
    };
  };
  return f.__options = {
    blockPointerEvents: n
  }, f;
}
const Fh = {
  scrollHideDelay: 1e3,
  type: "hover",
  scrollbars: "xy"
}, _h = Fe((e, { scrollbarSize: t, overscrollBehavior: n, scrollbars: o }) => {
  let r = n;
  return n && o && (o === "x" ? r = `${n} auto` : o === "y" && (r = `auto ${n}`)), { root: {
    "--scrollarea-scrollbar-size": Oe(t),
    "--scrollarea-over-scroll-behavior": r
  } };
}), Rn = fe((e) => {
  const t = ee("ScrollArea", Fh, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, scrollbarSize: i, vars: l, type: u, scrollHideDelay: f, viewportProps: h, viewportRef: d, onScrollPositionChange: m, children: g, offsetScrollbars: y, scrollbars: b, onBottomReached: w, onTopReached: C, onLeftReached: x, onRightReached: j, overscrollBehavior: R, startScrollPosition: A, verticalScrollbarPosition: I, attributes: k, ...L } = t, [P, _] = p.useState(!1), [$, z] = p.useState(!1), [D, B] = p.useState(!1), M = p.useRef(!0), E = p.useRef(!1), T = p.useRef(!0), O = p.useRef(!1), V = Pe({
    name: "ScrollArea",
    props: t,
    classes: Zl,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: k,
    vars: l,
    varsResolver: _h
  }), q = p.useRef(null), [F, U] = p.useState(null), G = p.useCallback((ne) => {
    U((se) => se === ne ? se : ne);
  }, []), Q = Ah([
    d,
    q,
    G
  ]);
  return ho(y === "present" ? F : null, () => {
    const ne = q.current;
    ne && (z(ne.scrollHeight > ne.clientHeight), B(ne.scrollWidth > ne.clientWidth));
  }), Cr(() => {
    A && q.current && q.current.scrollTo({
      left: A.x ?? 0,
      top: A.y ?? 0
    });
  }, []), /* @__PURE__ */ c.jsxs(ch, {
    getStyles: V,
    type: u === "never" ? "always" : u,
    scrollHideDelay: f,
    scrollbars: b,
    ...V("root"),
    ...L,
    children: [
      /* @__PURE__ */ c.jsx(yh, {
        ...h,
        ...V("viewport", { style: h?.style }),
        ref: Q,
        "data-offset-scrollbars": y === !0 ? "xy" : y || void 0,
        "data-scrollbars": b || void 0,
        "data-vertical-scrollbar-position": I || void 0,
        "data-horizontal-hidden": y === "present" && !D ? "true" : void 0,
        "data-vertical-hidden": y === "present" && !$ ? "true" : void 0,
        onScroll: (ne) => {
          h?.onScroll?.(ne), m?.({
            x: ne.currentTarget.scrollLeft,
            y: ne.currentTarget.scrollTop
          });
          const { scrollTop: se, scrollHeight: H, clientHeight: oe, scrollLeft: J, scrollWidth: W, clientWidth: ae } = ne.currentTarget, ue = se - (H - oe) >= -0.8, ye = se === 0;
          ue && !E.current && w?.(), ye && !M.current && C?.(), E.current = ue, M.current = ye;
          const re = J - (W - ae) >= -0.8, Y = J === 0;
          re && !O.current && j?.(), Y && !T.current && x?.(), O.current = re, T.current = Y;
        },
        children: g
      }),
      (b === "xy" || b === "x") && /* @__PURE__ */ c.jsx(Gc, {
        ...V("scrollbar"),
        orientation: "horizontal",
        "data-vertical-scrollbar-position": I || void 0,
        "data-hidden": u === "never" || y === "present" && !D ? !0 : void 0,
        forceMount: !0,
        onMouseEnter: () => _(!0),
        onMouseLeave: () => _(!1),
        children: /* @__PURE__ */ c.jsx(Jc, { ...V("thumb") })
      }),
      (b === "xy" || b === "y") && /* @__PURE__ */ c.jsx(Gc, {
        ...V("scrollbar"),
        orientation: "vertical",
        "data-vertical-scrollbar-position": I || void 0,
        "data-hidden": u === "never" || y === "present" && !$ ? !0 : void 0,
        forceMount: !0,
        onMouseEnter: () => _(!0),
        onMouseLeave: () => _(!1),
        children: /* @__PURE__ */ c.jsx(Jc, { ...V("thumb") })
      }),
      /* @__PURE__ */ c.jsx(Xw, {
        ...V("corner"),
        "data-vertical-scrollbar-position": I || void 0,
        "data-hovered": P || void 0,
        "data-hidden": u === "never" || void 0
      })
    ]
  });
});
Rn.displayName = "@mantine/core/ScrollArea";
const lu = fe((e) => {
  const { children: t, classNames: n, styles: o, scrollbarSize: r, scrollHideDelay: s, type: a, dir: i, offsetScrollbars: l, overscrollBehavior: u, viewportRef: f, onScrollPositionChange: h, unstyled: d, variant: m, viewportProps: g, scrollbars: y, style: b, vars: w, onBottomReached: C, onTopReached: x, startScrollPosition: j, verticalScrollbarPosition: R, onOverflowChange: A, ...I } = ee("ScrollAreaAutosize", Fh, e), k = p.useRef(null), [L, P] = p.useState(null), _ = p.useCallback((M) => {
    P((E) => E === M ? E : M);
  }, []), $ = Ah([
    f,
    k,
    _
  ]), z = p.useRef(!1), D = p.useRef(!1), B = p.useEffectEvent(() => {
    const M = k.current;
    if (!M || !A) return;
    const E = M.scrollHeight > M.clientHeight;
    E !== z.current && (D.current ? A(E) : (D.current = !0, E && A(!0)), z.current = E);
  });
  return ho(A ? L : null, B), /* @__PURE__ */ c.jsx(ie, {
    ...I,
    variant: m,
    style: [{
      display: "flex",
      overflow: "hidden"
    }, b],
    children: /* @__PURE__ */ c.jsx(ie, {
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
      children: /* @__PURE__ */ c.jsx(Rn, {
        classNames: n,
        styles: o,
        scrollHideDelay: s,
        scrollbarSize: r,
        type: a,
        dir: i,
        offsetScrollbars: l,
        overscrollBehavior: u,
        viewportRef: $,
        onScrollPositionChange: h,
        unstyled: d,
        variant: m,
        viewportProps: g,
        vars: w,
        scrollbars: y,
        onBottomReached: C,
        onTopReached: x,
        startScrollPosition: j,
        verticalScrollbarPosition: R,
        "data-autosize": "true",
        children: t
      })
    })
  });
});
Rn.classes = Zl;
Rn.varsResolver = _h;
lu.displayName = "@mantine/core/ScrollAreaAutosize";
lu.classes = Zl;
Rn.Autosize = lu;
var Bh = { root: "m_515a97f8" };
const uu = fe((e) => {
  const t = ee("VisuallyHidden", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, attributes: l, ...u } = t, f = Pe({
    name: "VisuallyHidden",
    classes: Bh,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: l
  });
  return /* @__PURE__ */ c.jsx(ie, {
    component: "span",
    ...f("root"),
    ...u
  });
});
uu.classes = Bh;
uu.displayName = "@mantine/core/VisuallyHidden";
function uf(e, t, n, o) {
  return e === "center" || o === "center" ? { top: t } : e === "end" ? { bottom: n } : e === "start" ? { top: n } : {};
}
function df(e, t, n, o, r) {
  return e === "center" || o === "center" ? { left: t } : e === "end" ? { [r === "ltr" ? "right" : "left"]: n } : e === "start" ? { [r === "ltr" ? "left" : "right"]: n } : {};
}
const B0 = {
  bottom: "borderTopLeftRadius",
  left: "borderTopRightRadius",
  right: "borderBottomLeftRadius",
  top: "borderBottomRightRadius"
};
function V0({ position: e, arrowSize: t, dir: n }) {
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
function H0({ position: e, arrowSize: t, arrowOffset: n, arrowRadius: o, arrowPosition: r, arrowX: s, arrowY: a, dir: i }) {
  if (r === "merge") {
    const d = V0({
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
    [B0[l]]: o
  }, h = -t / 2;
  return l === "left" ? {
    ...f,
    ...uf(u, a, n, r),
    right: h,
    borderLeftColor: "transparent",
    borderBottomColor: "transparent",
    clipPath: "polygon(100% 0, 0 0, 100% 100%)"
  } : l === "right" ? {
    ...f,
    ...uf(u, a, n, r),
    left: h,
    borderRightColor: "transparent",
    borderTopColor: "transparent",
    clipPath: "polygon(0 100%, 0 0, 100% 100%)"
  } : l === "top" ? {
    ...f,
    ...df(u, s, n, r, i),
    bottom: h,
    borderTopColor: "transparent",
    borderLeftColor: "transparent",
    clipPath: "polygon(0 100%, 100% 100%, 100% 0)"
  } : l === "bottom" ? {
    ...f,
    ...df(u, s, n, r, i),
    top: h,
    borderBottomColor: "transparent",
    borderRightColor: "transparent",
    clipPath: "polygon(0 100%, 0 0, 100% 0)"
  } : {};
}
function Vh({ position: e, dir: t }) {
  const [n, o] = e.split("-");
  if (!o) return;
  const r = o === "start" && t === "ltr" || o === "end" && t === "rtl";
  if (n === "bottom") return r ? { borderTopLeftRadius: 0 } : { borderTopRightRadius: 0 };
  if (n === "top") return r ? { borderBottomLeftRadius: 0 } : { borderBottomRightRadius: 0 };
  if (n === "left") return o === "start" ? { borderTopRightRadius: 0 } : { borderBottomRightRadius: 0 };
  if (n === "right") return o === "start" ? { borderTopLeftRadius: 0 } : { borderBottomLeftRadius: 0 };
}
function Ua({ position: e, arrowSize: t, arrowOffset: n, arrowRadius: o, arrowPosition: r, visible: s, arrowX: a, arrowY: i, style: l, ...u }) {
  const { dir: f } = ln();
  return s ? /* @__PURE__ */ c.jsx("div", {
    role: "presentation",
    ...u,
    style: {
      ...l,
      ...H0({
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
Ua.displayName = "@mantine/core/FloatingArrow";
function du(e, t) {
  if (e === "rtl" && (t.includes("right") || t.includes("left"))) {
    const [n, o] = t.split("-"), r = n === "right" ? "left" : "right";
    return o === void 0 ? r : `${r}-${o}`;
  }
  return t;
}
function W0({ open: e, close: t, openDelay: n, closeDelay: o }) {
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
const q0 = {
  duration: 100,
  transition: "fade"
};
function ff(e, t) {
  return {
    ...q0,
    ...t,
    ...e
  };
}
const [U0, wi] = cn("Popover component was not found in the tree");
function Hh({ childProps: e, disabled: t, opened: n, longPressDelay: o = 500, setReference: r, open: s }) {
  const a = p.useRef(!1), i = p.useRef(!1), l = p.useRef(null), u = p.useRef(t);
  u.current = t;
  const f = (g, y, b) => {
    r({
      getBoundingClientRect: () => ({
        x: g,
        y,
        width: 0,
        height: 0,
        top: y,
        left: g,
        right: g,
        bottom: y,
        toJSON: () => {
        }
      }),
      contextElement: b
    }), s();
  }, h = We(e.onMouseDown, (g) => {
    t || g.button === 2 && g.stopPropagation();
  }), d = We(e.onContextMenu, (g) => {
    t || g.defaultPrevented || (g.preventDefault(), !i.current && (f(g.clientX, g.clientY, g.currentTarget), a.current && (i.current = !0)));
  }), m = zw((g) => {
    if (u.current || i.current) return;
    const y = g, b = y.touches[0] ?? y.changedTouches[0];
    b && (f(b.clientX, b.clientY, l.current), i.current = !0);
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
    onTouchStart: We(e.onTouchStart, m.onTouchStart),
    onTouchEnd: We(e.onTouchEnd, m.onTouchEnd),
    onTouchCancel: We(e.onTouchCancel, m.onTouchCancel),
    onTouchMove: We(e.onTouchMove, m.onTouchMove),
    style: t ? e.style : {
      ...e.style,
      WebkitTouchCallout: "none",
      WebkitUserSelect: "none",
      userSelect: "none"
    },
    "data-expanded": n ? !0 : void 0
  };
}
function Wh(e) {
  const { children: t, disabled: n, longPressDelay: o } = ee("PopoverContextMenu", null, e), r = Hn(t);
  if (!r) throw new Error("Popover.ContextMenu component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const s = wi(), a = Hh({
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
Wh.displayName = "@mantine/core/PopoverContextMenu";
function xi({ children: e, active: t = !0, refProp: n = "ref", innerRef: o }) {
  const r = Cw(t), s = ze(r, o), a = Hn(e);
  return a ? p.cloneElement(a, { [n]: s }) : e;
}
function qh(e) {
  return /* @__PURE__ */ c.jsx(uu, {
    tabIndex: -1,
    "data-autofocus": !0,
    ...e
  });
}
xi.displayName = "@mantine/core/FocusTrap";
qh.displayName = "@mantine/core/FocusTrapInitialFocus";
xi.InitialFocus = qh;
var Uh = {
  dropdown: "m_38a85659",
  arrow: "m_a31dc6c1",
  overlay: "m_3d7bc908"
};
const fu = fe((e) => {
  const t = ee("PopoverDropdown", null, e), { className: n, style: o, vars: r, children: s, onKeyDownCapture: a, variant: i, classNames: l, styles: u, ref: f, ...h } = t, d = wi(), { dir: m } = ln(), g = d.arrowPosition === "merge" && d.withArrow ? Vh({
    position: d.placement,
    dir: m
  }) : void 0, y = Qp({
    opened: d.opened,
    shouldReturnFocus: d.returnFocus
  }), b = d.withRoles ? {
    "aria-labelledby": d.getTargetId(),
    id: d.getDropdownId(),
    role: "dialog",
    tabIndex: -1
  } : {}, w = ze(f, d.floating);
  return d.disabled ? null : /* @__PURE__ */ c.jsx(Sr, {
    ...d.portalProps,
    withinPortal: d.withinPortal,
    children: /* @__PURE__ */ c.jsx(kr, {
      mounted: d.opened,
      ...d.transitionProps,
      transition: d.transitionProps?.transition || "fade",
      duration: d.transitionProps?.duration ?? 150,
      keepMounted: d.keepMounted,
      keepMountedMode: d.keepMountedMode,
      exitDuration: typeof d.transitionProps?.exitDuration == "number" ? d.transitionProps.exitDuration : d.transitionProps?.duration,
      children: (C) => /* @__PURE__ */ c.jsx(xi, {
        active: d.trapFocus && d.opened,
        innerRef: w,
        children: /* @__PURE__ */ c.jsxs(ie, {
          ...b,
          ...h,
          variant: i,
          onKeyDownCapture: fw(() => {
            d.onClose?.(), d.onDismiss?.();
          }, {
            active: d.closeOnEscape,
            onTrigger: y,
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
                ...C,
                ...g,
                zIndex: d.zIndex,
                top: d.y ?? 0,
                left: d.x ?? 0,
                width: d.width === "target" ? void 0 : Oe(d.width),
                ...d.referenceHidden ? { display: "none" } : null
              },
              d.resolvedStyles?.dropdown,
              u?.dropdown,
              o
            ]
          }),
          children: [s, /* @__PURE__ */ c.jsx(Ua, {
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
fu.classes = Uh;
fu.displayName = "@mantine/core/PopoverDropdown";
const K0 = {
  refProp: "ref",
  popupType: "dialog"
}, Kh = fe((e) => {
  const { children: t, refProp: n, popupType: o, ref: r, ...s } = ee("PopoverTarget", K0, e), a = Hn(t);
  if (!a) throw new Error("Popover.Target component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const i = s, l = wi(), u = ze(l.reference, ui(a), r), f = l.withRoles ? {
    "aria-haspopup": o,
    "aria-expanded": l.opened,
    "aria-controls": l.opened ? l.getDropdownId() : void 0,
    id: l.getTargetId()
  } : {}, h = a.props;
  return p.cloneElement(a, {
    ...i,
    ...f,
    ...l.targetProps,
    className: wn(l.targetProps.className, i.className, h.className),
    [n]: u,
    ...l.controlled ? null : { onClick: (d) => {
      l.onToggle(), h.onClick?.(d);
    } }
  });
});
Kh.displayName = "@mantine/core/PopoverTarget";
function Y0(e) {
  if (e === void 0) return {
    shift: !0,
    flip: !0
  };
  const t = { ...e };
  return e.shift === void 0 && (t.shift = !0), e.flip === void 0 && (t.flip = !0), t;
}
function X0(e, t, n, o) {
  const r = Y0(e.middlewares), s = [Th(e.offset), w0()];
  if (r.flip && !n) {
    const a = typeof r.flip == "boolean" ? {} : r.flip, i = o ? {
      fallbackStrategy: "initialPlacement",
      ...a
    } : a;
    s.push(nl(i));
  }
  if (r.shift) {
    const a = typeof r.shift == "boolean" ? {} : r.shift;
    s.push(su((i) => {
      const l = i.placement.startsWith("top") || i.placement.startsWith("bottom");
      return {
        limiter: y0(),
        padding: 5,
        ...e.width === "target" && l ? { mainAxis: !1 } : null,
        ...a
      };
    }));
  }
  return r.inline && s.push(typeof r.inline == "boolean" ? ls() : ls(r.inline)), s.push(Mh({
    element: e.arrowRef,
    padding: e.arrowOffset
  })), (r.size || e.width === "target") && s.push(b0({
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
function G0(e) {
  const [t, n] = Ye({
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
  }, m = bi({
    open: t,
    strategy: e.strategy,
    placement: i ? s ?? e.position : e.position,
    middleware: X0(e, () => m, i && s !== null, i),
    whileElementsMounted: e.keepMounted ? void 0 : tl
  });
  p.useEffect(() => {
    if (!e.keepMounted) return;
    const y = m.refs.reference.current, b = m.refs.floating.current;
    if (t && y && b) return tl(y, b, m.update);
  }, [
    e.keepMounted,
    t,
    m.update,
    m.elements.reference,
    m.elements.floating
  ]), Cr(() => {
    if (!t) {
      r.current = !1;
      return;
    }
    if (!i || s !== null) return;
    const y = m.refs.floating.current;
    if (!(!y || y.offsetHeight === 0 || y.offsetWidth === 0)) {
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
  return Cr(() => {
    g.current !== m.placement && (g.current = m.placement, e.onPositionChange?.(m.placement));
  }, [m.placement]), po(() => {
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
const J0 = {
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
  zIndex: bo("popover"),
  __staticSelector: "Popover",
  width: "max-content"
}, Yh = Fe((e, { radius: t, shadow: n }) => ({ dropdown: {
  "--popover-radius": t === void 0 ? void 0 : xt(t),
  "--popover-shadow": Yp(n)
} }));
function $e(e) {
  const t = ee("Popover", J0, e), { children: n, position: o, offset: r, onPositionChange: s, opened: a, transitionProps: i, onExitTransitionEnd: l, onEnterTransitionEnd: u, width: f, middlewares: h, withArrow: d, arrowSize: m, arrowOffset: g, arrowRadius: y, arrowPosition: b, unstyled: w, classNames: C, styles: x, closeOnClickOutside: j, withinPortal: R, portalProps: A, closeOnEscape: I, clickOutsideEvents: k, trapFocus: L, onClose: P, onDismiss: _, onOpen: $, onChange: z, zIndex: D, radius: B, shadow: M, id: E, defaultOpened: T, __staticSelector: O, withRoles: V, disabled: q, returnFocus: F, variant: U, keepMounted: G, keepMountedMode: Q, vars: ne, floatingStrategy: se, withOverlay: H, overlayProps: oe, hideDetached: J, attributes: W, preventPositionChangeWhenVisible: ae, ...ue } = t, ye = Pe({
    name: O,
    props: t,
    classes: Uh,
    classNames: C,
    styles: x,
    unstyled: w,
    attributes: W,
    rootSelector: "dropdown",
    vars: ne,
    varsResolver: Yh
  }), { resolvedStyles: re } = Br({
    classNames: C,
    styles: x,
    props: t
  }), Y = p.useRef(null), [K, X] = p.useState(null), [pe, ke] = p.useState(null), { dir: Ie } = ln(), be = Ul(), je = Rt(E), Ee = G0({
    middlewares: h,
    width: f,
    position: du(Ie, o),
    offset: typeof r == "number" ? r + (d ? m / 2 : 0) : r,
    arrowRef: Y,
    arrowOffset: g,
    onPositionChange: s,
    opened: a,
    defaultOpened: T,
    onChange: z,
    onOpen: $,
    onClose: P,
    onDismiss: _,
    strategy: se,
    disabled: q,
    preventPositionChangeWhenVisible: ae,
    keepMounted: G
  });
  Zp(() => {
    j && (Ee.onClose(), _?.());
  }, k, [K, pe]);
  const _e = p.useCallback((Tt) => {
    X(Tt), Ee.floating.refs.setReference(Tt);
  }, [Ee.floating.refs.setReference]), Se = p.useCallback((Tt) => {
    ke(Tt), Ee.floating.refs.setFloating(Tt);
  }, [Ee.floating.refs.setFloating]), Pt = p.useCallback(() => {
    i?.onExited?.(), l?.(), Ee.resetLockedPlacement();
  }, [
    i?.onExited,
    l,
    Ee.resetLockedPlacement
  ]), Le = p.useCallback(() => {
    i?.onEntered?.(), u?.();
  }, [i?.onEntered, u]);
  return /* @__PURE__ */ c.jsxs(U0, {
    value: {
      returnFocus: F,
      disabled: q,
      controlled: Ee.controlled,
      reference: _e,
      floating: Se,
      x: Ee.floating.x,
      y: Ee.floating.y,
      arrowX: Ee.floating?.middlewareData?.arrow?.x,
      arrowY: Ee.floating?.middlewareData?.arrow?.y,
      opened: Ee.opened,
      arrowRef: Y,
      transitionProps: {
        ...i,
        onExited: Pt,
        onEntered: Le
      },
      width: f,
      withArrow: d,
      arrowSize: m,
      arrowOffset: g,
      arrowRadius: y,
      arrowPosition: b,
      placement: Ee.floating.placement,
      trapFocus: L,
      withinPortal: R,
      portalProps: A,
      zIndex: D,
      radius: B,
      shadow: M,
      closeOnEscape: I,
      onDismiss: _,
      onClose: Ee.onClose,
      onToggle: Ee.onToggle,
      getTargetId: () => je,
      getDropdownId: () => `${je}-dropdown`,
      withRoles: V,
      targetProps: ue,
      __staticSelector: O,
      classNames: C,
      styles: x,
      unstyled: w,
      variant: U,
      keepMounted: G,
      keepMountedMode: Q,
      getStyles: ye,
      resolvedStyles: re,
      floatingStrategy: se,
      referenceHidden: J && be !== "test" ? Ee.floating.middlewareData.hide?.referenceHidden : !1
    },
    children: [n, H && /* @__PURE__ */ c.jsx(kr, {
      transition: "fade",
      mounted: Ee.opened,
      duration: i?.duration || 250,
      exitDuration: i?.exitDuration || 250,
      children: (Tt) => /* @__PURE__ */ c.jsx(Sr, {
        withinPortal: R,
        children: /* @__PURE__ */ c.jsx(Pp, {
          ...oe,
          ...ye("overlay", {
            className: oe?.className,
            style: [Tt, oe?.style]
          })
        })
      })
    })]
  });
}
$e.Target = Kh;
$e.Dropdown = fu;
$e.ContextMenu = Wh;
$e.varsResolver = Yh;
$e.displayName = "@mantine/core/Popover";
$e.extend = (e) => e;
$e.withProps = (e) => {
  const t = (n) => /* @__PURE__ */ c.jsx($e, {
    ...e,
    ...n
  });
  return t.extend = $e.extend, t.displayName = `WithProps(${$e.displayName})`, t;
};
const [Z0, qn] = cn("ModalBase component was not found in tree");
function Q0({ opened: e, transitionDuration: t }) {
  const [n, o] = p.useState(e), r = p.useRef(-1), s = Kl() ? 0 : t;
  return p.useEffect(() => (e ? (o(!0), window.clearTimeout(r.current)) : s === 0 ? o(!1) : r.current = window.setTimeout(() => o(!1), s), () => window.clearTimeout(r.current)), [e, s]), n;
}
function eS({ id: e, transitionProps: t, opened: n, trapFocus: o, closeOnEscape: r, onClose: s, returnFocus: a, handledEscapeEvents: i }) {
  const l = Rt(e), [u, f] = p.useState(!1), [h, d] = p.useState(!1), m = typeof t?.duration == "number" ? t?.duration : 200, g = Q0({
    opened: n,
    transitionDuration: m
  });
  return Rw("keydown", (y) => {
    y.key === "Escape" && r && !y.isComposing && n && !i?.has(y) && y.target?.getAttribute("data-mantine-stop-propagation") !== "true" && (i?.add(y), s());
  }, { capture: !0 }), Qp({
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
var mn = function() {
  return mn = Object.assign || function(t) {
    for (var n, o = 1, r = arguments.length; o < r; o++) {
      n = arguments[o];
      for (var s in n) Object.prototype.hasOwnProperty.call(n, s) && (t[s] = n[s]);
    }
    return t;
  }, mn.apply(this, arguments);
};
function Xh(e, t) {
  var n = {};
  for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++)
      t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
  return n;
}
function tS(e, t, n) {
  if (n || arguments.length === 2) for (var o = 0, r = t.length, s; o < r; o++)
    (s || !(o in t)) && (s || (s = Array.prototype.slice.call(t, 0, o)), s[o] = t[o]);
  return e.concat(s || Array.prototype.slice.call(t));
}
var Sa = "right-scroll-bar-position", ja = "width-before-scroll-bar", nS = "with-scroll-bars-hidden", oS = "--removed-body-scroll-bar-size";
function wc(e, t) {
  return typeof e == "function" ? e(t) : e && (e.current = t), e;
}
function rS(e, t) {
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
var sS = typeof window < "u" ? p.useLayoutEffect : p.useEffect, pf = /* @__PURE__ */ new WeakMap();
function aS(e, t) {
  var n = rS(null, function(o) {
    return e.forEach(function(r) {
      return wc(r, o);
    });
  });
  return sS(function() {
    var o = pf.get(n);
    if (o) {
      var r = new Set(o), s = new Set(e), a = n.current;
      r.forEach(function(i) {
        s.has(i) || wc(i, null);
      }), s.forEach(function(i) {
        r.has(i) || wc(i, a);
      });
    }
    pf.set(n, e);
  }, [e]), n;
}
function iS(e) {
  return e;
}
function cS(e, t) {
  t === void 0 && (t = iS);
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
function lS(e) {
  e === void 0 && (e = {});
  var t = cS(null);
  return t.options = mn({ async: !0, ssr: !1 }, e), t;
}
var Gh = function(e) {
  var t = e.sideCar, n = Xh(e, ["sideCar"]);
  if (!t)
    throw new Error("Sidecar: please provide `sideCar` property to import the right car");
  var o = t.read();
  if (!o)
    throw new Error("Sidecar medium not found");
  return p.createElement(o, mn({}, n));
};
Gh.isSideCarExport = !0;
function uS(e, t) {
  return e.useMedium(t), Gh;
}
var Jh = lS(), xc = function() {
}, Si = p.forwardRef(function(e, t) {
  var n = p.useRef(null), o = p.useState({
    onScrollCapture: xc,
    onWheelCapture: xc,
    onTouchMoveCapture: xc
  }), r = o[0], s = o[1], a = e.forwardProps, i = e.children, l = e.className, u = e.removeScrollBar, f = e.enabled, h = e.shards, d = e.sideCar, m = e.noRelative, g = e.noIsolation, y = e.inert, b = e.allowPinchZoom, w = e.as, C = w === void 0 ? "div" : w, x = e.gapMode, j = Xh(e, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noRelative", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]), R = d, A = aS([n, t]), I = mn(mn({}, j), r);
  return p.createElement(
    p.Fragment,
    null,
    f && p.createElement(R, { sideCar: Jh, removeScrollBar: u, shards: h, noRelative: m, noIsolation: g, inert: y, setCallbacks: s, allowPinchZoom: !!b, lockRef: n, gapMode: x }),
    a ? p.cloneElement(p.Children.only(i), mn(mn({}, I), { ref: A })) : p.createElement(C, mn({}, I, { className: l, ref: A }), i)
  );
});
Si.defaultProps = {
  enabled: !0,
  removeScrollBar: !0,
  inert: !1
};
Si.classNames = {
  fullWidth: ja,
  zeroRight: Sa
};
var dS = function() {
  if (typeof __webpack_nonce__ < "u")
    return __webpack_nonce__;
};
function fS() {
  if (!document)
    return null;
  var e = document.createElement("style");
  e.type = "text/css";
  var t = dS();
  return t && e.setAttribute("nonce", t), e;
}
function pS(e, t) {
  e.styleSheet ? e.styleSheet.cssText = t : e.appendChild(document.createTextNode(t));
}
function hS(e) {
  var t = document.head || document.getElementsByTagName("head")[0];
  t.appendChild(e);
}
var mS = function() {
  var e = 0, t = null;
  return {
    add: function(n) {
      e == 0 && (t = fS()) && (pS(t, n), hS(t)), e++;
    },
    remove: function() {
      e--, !e && t && (t.parentNode && t.parentNode.removeChild(t), t = null);
    }
  };
}, gS = function() {
  var e = mS();
  return function(t, n) {
    p.useEffect(function() {
      return e.add(t), function() {
        e.remove();
      };
    }, [t && n]);
  };
}, Zh = function() {
  var e = gS(), t = function(n) {
    var o = n.styles, r = n.dynamic;
    return e(o, r), null;
  };
  return t;
}, vS = {
  left: 0,
  top: 0,
  right: 0,
  gap: 0
}, Sc = function(e) {
  return parseInt(e || "", 10) || 0;
}, yS = function(e) {
  var t = window.getComputedStyle(document.body), n = t[e === "padding" ? "paddingLeft" : "marginLeft"], o = t[e === "padding" ? "paddingTop" : "marginTop"], r = t[e === "padding" ? "paddingRight" : "marginRight"];
  return [Sc(n), Sc(o), Sc(r)];
}, bS = function(e) {
  if (e === void 0 && (e = "margin"), typeof window > "u")
    return vS;
  var t = yS(e), n = document.documentElement.clientWidth, o = window.innerWidth;
  return {
    left: t[0],
    top: t[1],
    right: t[2],
    gap: Math.max(0, o - n + t[2] - t[0])
  };
}, wS = Zh(), hr = "data-scroll-locked", xS = function(e, t, n, o) {
  var r = e.left, s = e.top, a = e.right, i = e.gap;
  return n === void 0 && (n = "margin"), `
  .`.concat(nS, ` {
   overflow: hidden `).concat(o, `;
   padding-right: `).concat(i, "px ").concat(o, `;
  }
  body[`).concat(hr, `] {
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
  
  .`).concat(Sa, ` {
    right: `).concat(i, "px ").concat(o, `;
  }
  
  .`).concat(ja, ` {
    margin-right: `).concat(i, "px ").concat(o, `;
  }
  
  .`).concat(Sa, " .").concat(Sa, ` {
    right: 0 `).concat(o, `;
  }
  
  .`).concat(ja, " .").concat(ja, ` {
    margin-right: 0 `).concat(o, `;
  }
  
  body[`).concat(hr, `] {
    `).concat(oS, ": ").concat(i, `px;
  }
`);
}, hf = function() {
  var e = parseInt(document.body.getAttribute(hr) || "0", 10);
  return isFinite(e) ? e : 0;
}, SS = function() {
  p.useEffect(function() {
    return document.body.setAttribute(hr, (hf() + 1).toString()), function() {
      var e = hf() - 1;
      e <= 0 ? document.body.removeAttribute(hr) : document.body.setAttribute(hr, e.toString());
    };
  }, []);
}, jS = function(e) {
  var t = e.noRelative, n = e.noImportant, o = e.gapMode, r = o === void 0 ? "margin" : o;
  SS();
  var s = p.useMemo(function() {
    return bS(r);
  }, [r]);
  return p.createElement(wS, { styles: xS(s, !t, r, n ? "" : "!important") });
}, rl = !1;
if (typeof window < "u")
  try {
    var ia = Object.defineProperty({}, "passive", {
      get: function() {
        return rl = !0, !0;
      }
    });
    window.addEventListener("test", ia, ia), window.removeEventListener("test", ia, ia);
  } catch {
    rl = !1;
  }
var tr = rl ? { passive: !1 } : !1, CS = function(e) {
  return e.tagName === "TEXTAREA";
}, Qh = function(e, t) {
  if (!(e instanceof Element))
    return !1;
  var n = window.getComputedStyle(e);
  return (
    // not-not-scrollable
    n[t] !== "hidden" && // contains scroll inside self
    !(n.overflowY === n.overflowX && !CS(e) && n[t] === "visible")
  );
}, kS = function(e) {
  return Qh(e, "overflowY");
}, ES = function(e) {
  return Qh(e, "overflowX");
}, mf = function(e, t) {
  var n = t.ownerDocument, o = t;
  do {
    typeof ShadowRoot < "u" && o instanceof ShadowRoot && (o = o.host);
    var r = em(e, o);
    if (r) {
      var s = tm(e, o), a = s[1], i = s[2];
      if (a > i)
        return !0;
    }
    o = o.parentNode;
  } while (o && o !== n.body);
  return !1;
}, RS = function(e) {
  var t = e.scrollTop, n = e.scrollHeight, o = e.clientHeight;
  return [
    t,
    n,
    o
  ];
}, NS = function(e) {
  var t = e.scrollLeft, n = e.scrollWidth, o = e.clientWidth;
  return [
    t,
    n,
    o
  ];
}, em = function(e, t) {
  return e === "v" ? kS(t) : ES(t);
}, tm = function(e, t) {
  return e === "v" ? RS(t) : NS(t);
}, PS = function(e, t) {
  return e === "h" && t === "rtl" ? -1 : 1;
}, TS = function(e, t, n, o, r) {
  var s = PS(e, window.getComputedStyle(t).direction), a = s * o, i = n.target, l = t.contains(i), u = !1, f = a > 0, h = 0, d = 0;
  do {
    if (!i)
      break;
    var m = tm(e, i), g = m[0], y = m[1], b = m[2], w = y - b - s * g;
    (g || w) && em(e, i) && (h += w, d += g);
    var C = i.parentNode;
    i = C && C.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? C.host : C;
  } while (
    // portaled content
    !l && i !== document.body || // self content
    l && (t.contains(i) || t === i)
  );
  return (f && Math.abs(h) < 1 || !f && Math.abs(d) < 1) && (u = !0), u;
}, ca = function(e) {
  return "changedTouches" in e ? [e.changedTouches[0].clientX, e.changedTouches[0].clientY] : [0, 0];
}, gf = function(e) {
  return [e.deltaX, e.deltaY];
}, vf = function(e) {
  return e && "current" in e ? e.current : e;
}, MS = function(e, t) {
  return e[0] === t[0] && e[1] === t[1];
}, AS = function(e) {
  return `
  .block-interactivity-`.concat(e, ` {pointer-events: none;}
  .allow-interactivity-`).concat(e, ` {pointer-events: all;}
`);
}, IS = 0, nr = [];
function DS(e) {
  var t = p.useRef([]), n = p.useRef([0, 0]), o = p.useRef(), r = p.useState(IS++)[0], s = p.useState(Zh)[0], a = p.useRef(e);
  p.useEffect(function() {
    a.current = e;
  }, [e]), p.useEffect(function() {
    if (e.inert) {
      document.body.classList.add("block-interactivity-".concat(r));
      var y = tS([e.lockRef.current], (e.shards || []).map(vf), !0).filter(Boolean);
      return y.forEach(function(b) {
        return b.classList.add("allow-interactivity-".concat(r));
      }), function() {
        document.body.classList.remove("block-interactivity-".concat(r)), y.forEach(function(b) {
          return b.classList.remove("allow-interactivity-".concat(r));
        });
      };
    }
  }, [e.inert, e.lockRef.current, e.shards]);
  var i = p.useCallback(function(y, b) {
    if ("touches" in y && y.touches.length === 2 || y.type === "wheel" && y.ctrlKey)
      return !a.current.allowPinchZoom;
    var w = ca(y), C = n.current, x = "deltaX" in y ? y.deltaX : C[0] - w[0], j = "deltaY" in y ? y.deltaY : C[1] - w[1], R, A = y.target, I = Math.abs(x) > Math.abs(j) ? "h" : "v";
    if ("touches" in y && I === "h" && A.type === "range")
      return !1;
    var k = window.getSelection(), L = k && k.anchorNode, P = L ? L === A || L.contains(A) : !1;
    if (P)
      return !1;
    var _ = mf(I, A);
    if (!_)
      return !0;
    if (_ ? R = I : (R = I === "v" ? "h" : "v", _ = mf(I, A)), !_)
      return !1;
    if (!o.current && "changedTouches" in y && (x || j) && (o.current = R), !R)
      return !0;
    var $ = o.current || R;
    return TS($, b, y, $ === "h" ? x : j);
  }, []), l = p.useCallback(function(y) {
    var b = y;
    if (!(!nr.length || nr[nr.length - 1] !== s)) {
      var w = "deltaY" in b ? gf(b) : ca(b), C = t.current.filter(function(R) {
        return R.name === b.type && (R.target === b.target || b.target === R.shadowParent) && MS(R.delta, w);
      })[0];
      if (C && C.should) {
        b.cancelable && b.preventDefault();
        return;
      }
      if (!C) {
        var x = (a.current.shards || []).map(vf).filter(Boolean).filter(function(R) {
          return R.contains(b.target);
        }), j = x.length > 0 ? i(b, x[0]) : !a.current.noIsolation;
        j && b.cancelable && b.preventDefault();
      }
    }
  }, []), u = p.useCallback(function(y, b, w, C) {
    var x = { name: y, delta: b, target: w, should: C, shadowParent: LS(w) };
    t.current.push(x), setTimeout(function() {
      t.current = t.current.filter(function(j) {
        return j !== x;
      });
    }, 1);
  }, []), f = p.useCallback(function(y) {
    n.current = ca(y), o.current = void 0;
  }, []), h = p.useCallback(function(y) {
    u(y.type, gf(y), y.target, i(y, e.lockRef.current));
  }, []), d = p.useCallback(function(y) {
    u(y.type, ca(y), y.target, i(y, e.lockRef.current));
  }, []);
  p.useEffect(function() {
    return nr.push(s), e.setCallbacks({
      onScrollCapture: h,
      onWheelCapture: h,
      onTouchMoveCapture: d
    }), document.addEventListener("wheel", l, tr), document.addEventListener("touchmove", l, tr), document.addEventListener("touchstart", f, tr), function() {
      nr = nr.filter(function(y) {
        return y !== s;
      }), document.removeEventListener("wheel", l, tr), document.removeEventListener("touchmove", l, tr), document.removeEventListener("touchstart", f, tr);
    };
  }, []);
  var m = e.removeScrollBar, g = e.inert;
  return p.createElement(
    p.Fragment,
    null,
    g ? p.createElement(s, { styles: AS(r) }) : null,
    m ? p.createElement(jS, { noRelative: e.noRelative, gapMode: e.gapMode }) : null
  );
}
function LS(e) {
  for (var t = null; e !== null; )
    e instanceof ShadowRoot && (t = e.host, e = e.host), e = e.parentNode;
  return t;
}
const OS = uS(Jh, DS);
var nm = p.forwardRef(function(e, t) {
  return p.createElement(Si, mn({}, e, { ref: t, sideCar: OS }));
});
nm.classNames = Si.classNames;
function om({ keepMounted: e, keepMountedMode: t = "activity", opened: n, onClose: o, id: r, transitionProps: s, onExitTransitionEnd: a, onEnterTransitionEnd: i, trapFocus: l, closeOnEscape: u, returnFocus: f, closeOnClickOutside: h, withinPortal: d, portalProps: m, lockScroll: g, children: y, zIndex: b, shadow: w, padding: C, __vars: x, unstyled: j, removeScrollProps: R, __handledEscapeEvents: A, ...I }) {
  const { _id: k, titleMounted: L, bodyMounted: P, shouldLockScroll: _, setTitleMounted: $, setBodyMounted: z } = eS({
    id: r,
    transitionProps: s,
    opened: n,
    trapFocus: l,
    closeOnEscape: u,
    onClose: o,
    returnFocus: f,
    handledEscapeEvents: A
  }), { key: D, ...B } = R || {};
  return /* @__PURE__ */ c.jsx(Sr, {
    ...m,
    withinPortal: d,
    children: /* @__PURE__ */ c.jsx(Z0, {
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
        getTitleId: () => `${k}-title`,
        getBodyId: () => `${k}-body`,
        titleMounted: L,
        bodyMounted: P,
        setTitleMounted: $,
        setBodyMounted: z,
        trapFocus: l,
        closeOnEscape: u,
        zIndex: b,
        unstyled: j
      },
      children: /* @__PURE__ */ c.jsx(nm, {
        enabled: _ && g,
        ...B,
        children: /* @__PURE__ */ c.jsx(ie, {
          ...I,
          id: k,
          __vars: {
            ...x,
            "--mb-z-index": (b || bo("modal")).toString(),
            "--mb-shadow": Yp(w),
            "--mb-padding": Lt(C)
          },
          children: y
        })
      }, D)
    })
  });
}
om.displayName = "@mantine/core/ModalBase";
function $S() {
  const e = qn();
  return p.useEffect(() => (e.setBodyMounted(!0), () => e.setBodyMounted(!1)), []), e.getBodyId();
}
var Rr = {
  title: "m_615af6c9",
  header: "m_b5489c3c",
  inner: "m_60c222c7",
  content: "m_fd1ab0aa",
  close: "m_606cb269",
  body: "m_5df29311"
};
function rm({ className: e, ...t }) {
  const n = $S(), o = qn();
  return /* @__PURE__ */ c.jsx(ie, {
    id: n,
    className: wn({ [Rr.body]: !o.unstyled }, e),
    ...t
  });
}
rm.displayName = "@mantine/core/ModalBaseBody";
function sm({ className: e, onClick: t, ...n }) {
  const o = qn();
  return /* @__PURE__ */ c.jsx(ci, {
    ...n,
    onClick: (r) => {
      o.onClose(), t?.(r);
    },
    className: wn({ [Rr.close]: !o.unstyled }, e),
    unstyled: o.unstyled
  });
}
sm.displayName = "@mantine/core/ModalBaseCloseButton";
function am({ transitionProps: e, className: t, innerProps: n, onKeyDown: o, style: r, ref: s, ...a }) {
  const i = qn();
  return /* @__PURE__ */ c.jsx(kr, {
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
      className: wn({ [Rr.inner]: !i.unstyled }, n.className),
      children: /* @__PURE__ */ c.jsx(xi, {
        active: i.opened && i.trapFocus,
        innerRef: s,
        children: /* @__PURE__ */ c.jsx(Vt, {
          ...a,
          component: "section",
          role: "dialog",
          tabIndex: -1,
          "aria-modal": !0,
          "aria-describedby": i.bodyMounted ? i.getBodyId() : void 0,
          "aria-labelledby": i.titleMounted ? i.getTitleId() : void 0,
          style: [r, l],
          className: wn({ [Rr.content]: !i.unstyled }, t),
          unstyled: i.unstyled,
          children: a.children
        })
      })
    })
  });
}
am.displayName = "@mantine/core/ModalBaseContent";
function im({ className: e, ...t }) {
  const n = qn();
  return /* @__PURE__ */ c.jsx(ie, {
    component: "header",
    className: wn({ [Rr.header]: !n.unstyled }, e),
    ...t
  });
}
im.displayName = "@mantine/core/ModalBaseHeader";
const zS = {
  duration: 200,
  timingFunction: "ease",
  transition: "fade"
};
function FS(e) {
  const t = qn();
  return {
    ...zS,
    ...t.transitionProps,
    ...e
  };
}
function cm({ onClick: e, transitionProps: t, style: n, visible: o, ...r }) {
  const s = qn(), a = FS(t);
  return /* @__PURE__ */ c.jsx(kr, {
    mounted: o !== void 0 ? o : s.opened,
    ...a,
    transition: "fade",
    children: (i) => /* @__PURE__ */ c.jsx(Pp, {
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
cm.displayName = "@mantine/core/ModalBaseOverlay";
function _S() {
  const e = qn();
  return p.useEffect(() => (e.setTitleMounted(!0), () => e.setTitleMounted(!1)), []), e.getTitleId();
}
function lm({ className: e, ...t }) {
  const n = _S(), o = qn();
  return /* @__PURE__ */ c.jsx(ie, {
    component: "h2",
    className: wn({ [Rr.title]: !o.unstyled }, e),
    id: n,
    ...t
  });
}
lm.displayName = "@mantine/core/ModalBaseTitle";
function BS({ children: e }) {
  return /* @__PURE__ */ c.jsx(c.Fragment, { children: e });
}
const VS = {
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
const Ao = ii((e) => {
  const t = ee("Flex", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, gap: l, rowGap: u, columnGap: f, align: h, justify: d, wrap: m, direction: g, attributes: y, ...b } = t, w = Pe({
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
  }), C = En(), x = Xp(), j = ow({
    styleProps: {
      gap: l,
      rowGap: u,
      columnGap: f,
      align: h,
      justify: d,
      wrap: m,
      direction: g
    },
    theme: C,
    data: VS
  }), R = rw(), A = R && j.hasResponsiveStyles ? sw(j.styles, j.media) : x;
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [j.hasResponsiveStyles && /* @__PURE__ */ c.jsx(Yl, {
    selector: `.${A}`,
    styles: j.styles,
    media: j.media,
    deduplicate: R
  }), /* @__PURE__ */ c.jsx(ie, {
    ...w("root", {
      className: A,
      style: Xl(j.inlineStyles)
    }),
    ...b
  })] });
});
Ao.classes = um;
Ao.displayName = "@mantine/core/Flex";
function HS(e, t) {
  if (!t || !e) return !1;
  let n = t.parentNode;
  for (; n != null; ) {
    if (n === e) return !0;
    n = n.parentNode;
  }
  return !1;
}
function WS({ target: e, parent: t, ref: n, displayAfterTransitionEnd: o, onTransitionStart: r, onTransitionEnd: s }) {
  const a = p.useRef(-1), i = p.useRef(e), [l, u] = p.useState(!1), [f, h] = p.useState(typeof o == "boolean" ? o : !1), d = () => {
    if (!e || !t || !n.current) return;
    const b = e.getBoundingClientRect(), w = t.getBoundingClientRect(), C = t.offsetWidth === 0 ? 1 : w.width / t.offsetWidth, x = t.offsetHeight === 0 ? 1 : w.height / t.offsetHeight, j = window.getComputedStyle(e), R = window.getComputedStyle(t), A = to(j.borderTopWidth) + to(R.borderTopWidth), I = to(j.borderLeftWidth) + to(R.borderLeftWidth), k = {
      top: (b.top - w.top) / x - A,
      left: (b.left - w.left) / C - I,
      width: b.width / C,
      height: b.height / x
    };
    n.current.style.transform = `translateY(${k.top}px) translateX(${k.left}px)`, n.current.style.width = `${k.width}px`, n.current.style.height = `${k.height}px`;
  }, m = () => {
    window.clearTimeout(a.current), n.current && (n.current.style.transitionDuration = "0ms"), d(), a.current = window.setTimeout(() => {
      n.current && (n.current.style.transitionDuration = "");
    }, 30);
  }, g = p.useRef(null), y = p.useRef(null);
  return p.useEffect(() => {
    if (l && i.current !== e && r && r(), i.current = e, d(), e)
      return g.current = new ResizeObserver(m), g.current.observe(e), t && (y.current = new ResizeObserver(m), y.current.observe(t)), () => {
        g.current?.disconnect(), y.current?.disconnect();
      };
  }, [t, e]), p.useEffect(() => {
    if (t) {
      const b = (w) => {
        HS(w.target, t) && (m(), h(!1));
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
  }, [s]), Tw(() => {
    sh() !== "test" && u(!0);
  }, 20, { autoInvoke: !0 }), Dw((b) => {
    b.forEach((w) => {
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
var dm = { root: "m_96b553a6" };
const fm = Fe((e, { transitionDuration: t }, { shouldReduceMotion: n }) => ({ root: { "--transition-duration": e.respectReducedMotion && n ? "0ms" : typeof t == "number" ? `${t}ms` : t || "150ms" } })), ji = fe((e) => {
  const t = ee("FloatingIndicator", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, target: l, parent: u, transitionDuration: f, mod: h, displayAfterTransitionEnd: d, onTransitionStart: m, onTransitionEnd: g, attributes: y, ref: b, ...w } = t, C = Kl(), x = Pe({
    name: "FloatingIndicator",
    classes: dm,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: y,
    vars: i,
    varsResolver: fm,
    stylesCtx: { shouldReduceMotion: C }
  }), j = p.useRef(null), { initialized: R, hidden: A } = WS({
    target: l,
    parent: u,
    ref: j,
    displayAfterTransitionEnd: d,
    onTransitionStart: m,
    onTransitionEnd: g
  }), I = ze(b, j);
  return !l || !u ? null : /* @__PURE__ */ c.jsx(ie, {
    ref: I,
    mod: [{
      initialized: R,
      hidden: A
    }, h],
    ...x("root"),
    ...w
  });
});
ji.displayName = "@mantine/core/FloatingIndicator";
ji.classes = dm;
ji.varsResolver = fm;
const [qS, pu] = cn("Accordion component was not found in the tree");
function Ci({ style: e, size: t = 16, ...n }) {
  return /* @__PURE__ */ c.jsx("svg", {
    viewBox: "0 0 15 15",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    style: {
      ...e,
      width: Oe(t),
      height: Oe(t),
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
Ci.displayName = "@mantine/core/AccordionChevron";
const [US, pm] = cn("Accordion.Item component was not found in the tree");
var Fs = {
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
const hu = fe((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, chevron: a, icon: i, onClick: l, onKeyDown: u, children: f, disabled: h, mod: d, ...m } = ee("AccordionControl", null, e), { value: g } = pm(), y = pu(), b = y.isItemActive(g), w = typeof y.order == "number", C = `h${y.order}`, x = /* @__PURE__ */ c.jsxs($t, {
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
        active: b,
        "chevron-position": y.chevronPosition,
        disabled: h
      },
      d
    ],
    onClick: (j) => {
      l?.(j), y.onChange(g);
    },
    type: "button",
    disabled: h,
    "aria-expanded": b,
    "aria-controls": y.getRegionId(g),
    id: y.getControlId(g),
    onKeyDown: $s({
      siblingSelector: "[data-accordion-control]",
      parentSelector: "[data-accordion]",
      activateOnFocus: !1,
      loop: y.loop,
      orientation: "vertical",
      onKeyDown: u
    }),
    ...m,
    children: [
      /* @__PURE__ */ c.jsx(ie, {
        component: "span",
        mod: {
          rotate: !y.disableChevronRotation && b,
          position: y.chevronPosition
        },
        ...y.getStyles("chevron", {
          classNames: t,
          styles: r
        }),
        children: a || y.chevron
      }),
      /* @__PURE__ */ c.jsx("span", {
        ...y.getStyles("label", {
          classNames: t,
          styles: r
        }),
        children: f
      }),
      i && /* @__PURE__ */ c.jsx(ie, {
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
  return w ? /* @__PURE__ */ c.jsx(C, {
    ...y.getStyles("itemTitle", {
      classNames: t,
      styles: r
    }),
    children: x
  }) : x;
});
hu.displayName = "@mantine/core/AccordionControl";
hu.classes = Fs;
const mu = fe((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, value: a, mod: i, ...l } = ee("AccordionItem", null, e), u = pu();
  return /* @__PURE__ */ c.jsx(US, {
    value: { value: a },
    children: /* @__PURE__ */ c.jsx(ie, {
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
mu.displayName = "@mantine/core/AccordionItem";
mu.classes = Fs;
const gu = fe((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: a, keepMounted: i, keepMountedMode: l, ...u } = ee("AccordionPanel", null, e), { value: f } = pm(), h = pu();
  return /* @__PURE__ */ c.jsx(ih, {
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
gu.displayName = "@mantine/core/AccordionPanel";
gu.classes = Fs;
const KS = {
  multiple: !1,
  loop: !0,
  disableChevronRotation: !1,
  disableCollapse: !1,
  chevronPosition: "right",
  variant: "default",
  chevronSize: "auto",
  chevronIconSize: 16,
  keepMountedMode: "activity"
}, hm = Fe((e, { transitionDuration: t, chevronSize: n, radius: o }) => ({ root: {
  "--accordion-transition-duration": t === void 0 ? void 0 : `${t}ms`,
  "--accordion-chevron-size": n === void 0 ? void 0 : Oe(n),
  "--accordion-radius": o === void 0 ? void 0 : xt(o)
} })), Ae = xo((e) => {
  const t = ee("Accordion", KS, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, children: l, multiple: u, value: f, defaultValue: h, onChange: d, id: m, loop: g, transitionDuration: y, disableChevronRotation: b, disableCollapse: w, chevronPosition: C, chevronSize: x, order: j, chevron: R, variant: A, radius: I, chevronIconSize: k, attributes: L, keepMounted: P, keepMountedMode: _, ...$ } = t, z = Rt(m), [D, B] = Ye({
    value: f,
    defaultValue: h,
    finalValue: u ? [] : null,
    onChange: d
  }), M = (O) => Array.isArray(D) ? D.includes(O) : O === D, E = (O) => {
    if (!Array.isArray(D) && w && O === D) return;
    const V = Array.isArray(D) ? D.includes(O) ? D.filter((q) => q !== O) : [...D, O] : O === D ? null : O;
    B(V);
  }, T = Pe({
    name: "Accordion",
    classes: Fs,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: L,
    vars: i,
    varsResolver: hm
  });
  return /* @__PURE__ */ c.jsx(qS, {
    value: {
      isItemActive: M,
      onChange: E,
      getControlId: za(`${z}-control`, "Accordion.Item component was rendered with invalid value or without value"),
      getRegionId: za(`${z}-panel`, "Accordion.Item component was rendered with invalid value or without value"),
      chevron: R === null ? null : R || /* @__PURE__ */ c.jsx(Ci, { size: k }),
      transitionDuration: y,
      disableChevronRotation: b,
      chevronPosition: C,
      order: j,
      loop: g,
      getStyles: T,
      variant: A,
      unstyled: a,
      keepMounted: P,
      keepMountedMode: _
    },
    children: /* @__PURE__ */ c.jsx(ie, {
      ...T("root"),
      id: z,
      ...$,
      variant: A,
      "data-accordion": !0,
      children: l
    })
  });
});
Ae.classes = Fs;
Ae.varsResolver = hm;
Ae.displayName = "@mantine/core/Accordion";
Ae.Item = mu;
Ae.Panel = gu;
Ae.Control = hu;
Ae.Chevron = Ci;
var mm = {
  root: "m_66836ed3",
  wrapper: "m_a5d60502",
  body: "m_667c2793",
  title: "m_6a03f287",
  label: "m_698f4f23",
  icon: "m_667f2a6a",
  message: "m_7fa78076",
  closeButton: "m_87f54839"
};
const gm = Fe((e, { radius: t, color: n, variant: o, autoContrast: r }) => {
  const s = e.variantColorResolver({
    color: n || e.primaryColor,
    theme: e,
    variant: o || "light",
    autoContrast: r
  });
  return { root: {
    "--alert-radius": t === void 0 ? void 0 : xt(t),
    "--alert-bg": n || o ? s.background : void 0,
    "--alert-color": s.color,
    "--alert-bd": n || o ? s.border : void 0
  } };
}), ki = fe((e) => {
  const t = ee("Alert", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, radius: l, color: u, title: f, children: h, id: d, icon: m, withCloseButton: g, onClose: y, closeButtonLabel: b, variant: w, autoContrast: C, role: x, attributes: j, ...R } = t, A = Pe({
    name: "Alert",
    classes: mm,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: j,
    vars: i,
    varsResolver: gm
  }), I = Rt(d), k = f && `${I}-title` || void 0, L = `${I}-body`;
  return /* @__PURE__ */ c.jsx(ie, {
    id: I,
    ...A("root", { variant: w }),
    variant: w,
    ...R,
    role: x || "alert",
    "aria-describedby": h ? L : void 0,
    "aria-labelledby": f ? k : void 0,
    children: /* @__PURE__ */ c.jsxs("div", {
      ...A("wrapper"),
      children: [
        m && /* @__PURE__ */ c.jsx("div", {
          ...A("icon"),
          children: m
        }),
        /* @__PURE__ */ c.jsxs("div", {
          ...A("body"),
          children: [f && /* @__PURE__ */ c.jsx("div", {
            ...A("title"),
            "data-with-close-button": g || void 0,
            children: /* @__PURE__ */ c.jsx("span", {
              id: k,
              ...A("label"),
              children: f
            })
          }), h && /* @__PURE__ */ c.jsx("div", {
            id: L,
            ...A("message"),
            "data-variant": w,
            children: h
          })]
        }),
        g && /* @__PURE__ */ c.jsx(ci, {
          ...A("closeButton"),
          onClick: y,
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
ki.classes = mm;
ki.varsResolver = gm;
ki.displayName = "@mantine/core/Alert";
function vm(e) {
  return typeof e == "string" ? {
    value: e,
    label: e
  } : typeof e == "object" && "value" in e && !("label" in e) ? {
    value: e.value,
    label: `${e.value}`,
    disabled: e.disabled
  } : typeof e == "object" && "group" in e ? {
    group: e.group,
    items: e.items.map((t) => vm(t))
  } : typeof e == "number" || typeof e == "bigint" || typeof e == "boolean" ? {
    value: e,
    label: `${e}`
  } : e;
}
function ym(e) {
  return e ? e.map((t) => vm(t)) : [];
}
function bm(e) {
  return e.reduce((t, n) => "group" in n ? {
    ...t,
    ...bm(n.items)
  } : (t[`${n.value}`] = n, t), {});
}
var wt = {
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
const YS = { error: null }, wm = Fe((e, { size: t, color: n }) => ({ chevron: {
  "--combobox-chevron-size": Ue(t, "combobox-chevron-size"),
  "--combobox-chevron-color": n ? it(n, e) : void 0
} })), _s = fe((e) => {
  const t = ee("ComboboxChevron", YS, e), { size: n, error: o, style: r, className: s, classNames: a, styles: i, unstyled: l, vars: u, attributes: f, mod: h, ...d } = t, m = Pe({
    name: "ComboboxChevron",
    classes: wt,
    props: t,
    style: r,
    className: s,
    classNames: a,
    styles: i,
    unstyled: l,
    vars: u,
    varsResolver: wm,
    attributes: f,
    rootSelector: "chevron"
  });
  return /* @__PURE__ */ c.jsx(ie, {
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
_s.classes = wt;
_s.varsResolver = wm;
_s.displayName = "@mantine/core/ComboboxChevron";
const [XS, Bt] = cn("Combobox component was not found in tree");
function xm({ onMouseDown: e, onClick: t, onClear: n, ...o }) {
  return /* @__PURE__ */ c.jsx(zt.ClearButton, {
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
xm.displayName = "@mantine/core/ComboboxClearButton";
const vu = fe((e) => {
  const { classNames: t, styles: n, className: o, style: r, hidden: s, ...a } = ee("ComboboxDropdown", null, e), i = Bt();
  return /* @__PURE__ */ c.jsx($e.Dropdown, {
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
vu.classes = wt;
vu.displayName = "@mantine/core/ComboboxDropdown";
const GS = { refProp: "ref" }, Sm = fe((e) => {
  const { children: t, refProp: n, ref: o } = ee("ComboboxDropdownTarget", GS, e);
  if (Bt(), !_l(t)) throw new Error("Combobox.DropdownTarget component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  return /* @__PURE__ */ c.jsx($e.Target, {
    ref: o,
    refProp: n,
    children: t
  });
});
Sm.displayName = "@mantine/core/ComboboxDropdownTarget";
const yu = fe((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ee("ComboboxEmpty", null, e), i = Bt();
  return /* @__PURE__ */ c.jsx(ie, {
    ...i.getStyles("empty", {
      className: n,
      classNames: t,
      styles: r,
      style: o
    }),
    ...a
  });
});
yu.classes = wt;
yu.displayName = "@mantine/core/ComboboxEmpty";
function bu({ onKeyDown: e, onClick: t, withKeyboardNavigation: n, withAriaAttributes: o, withExpandedAttribute: r, targetType: s, autoComplete: a }) {
  const i = Bt(), [l, u] = p.useState(null), f = (m) => {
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
const JS = {
  refProp: "ref",
  targetType: "input",
  withKeyboardNavigation: !0,
  withAriaAttributes: !0,
  withExpandedAttribute: !1,
  autoComplete: "off"
}, jm = fe((e) => {
  const { children: t, refProp: n, withKeyboardNavigation: o, withAriaAttributes: r, withExpandedAttribute: s, targetType: a, autoComplete: i, ref: l, ...u } = ee("ComboboxEventsTarget", JS, e), f = Hn(t);
  if (!f) throw new Error("Combobox.EventsTarget component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const h = Bt(), d = bu({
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
    [n]: ze(l, h.store.targetRef, ui(f))
  });
});
jm.displayName = "@mantine/core/ComboboxEventsTarget";
const wu = fe((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ee("ComboboxFooter", null, e), i = Bt();
  return /* @__PURE__ */ c.jsx(ie, {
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
wu.classes = wt;
wu.displayName = "@mantine/core/ComboboxFooter";
const xu = fe((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: a, label: i, id: l, ...u } = ee("ComboboxGroup", null, e), f = Bt(), h = Rt(l), d = i != null && i !== !1 && i !== "";
  return /* @__PURE__ */ c.jsxs(ie, {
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
xu.classes = wt;
xu.displayName = "@mantine/core/ComboboxGroup";
const Su = fe((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ee("ComboboxHeader", null, e), i = Bt();
  return /* @__PURE__ */ c.jsx(ie, {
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
Su.classes = wt;
Su.displayName = "@mantine/core/ComboboxHeader";
function Cm({ value: e, valuesDivider: t = ",", ...n }) {
  return /* @__PURE__ */ c.jsx("input", {
    type: "hidden",
    value: Array.isArray(e) ? e.join(t) : e ? `${e}` : "",
    ...n
  });
}
Cm.displayName = "@mantine/core/ComboboxHiddenInput";
const ju = fe((e) => {
  const t = ee("ComboboxOption", null, e), { classNames: n, className: o, style: r, styles: s, vars: a, onClick: i, id: l, active: u, onMouseDown: f, onMouseOver: h, disabled: d, selected: m, mod: g, ...y } = t, b = Bt(), w = p.useId(), C = l || w;
  return /* @__PURE__ */ c.jsx(ie, {
    ...b.getStyles("option", {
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
        "combobox-active": u,
        "combobox-disabled": d,
        "combobox-selected": m
      },
      g
    ],
    role: "option",
    onClick: (x) => {
      d ? x.preventDefault() : (b.onOptionSubmit?.(t.value, t), i?.(x));
    },
    onMouseDown: (x) => {
      x.preventDefault(), f?.(x);
    },
    onMouseOver: (x) => {
      b.resetSelectionOnOptionHover && b.store.resetSelectedOption(), h?.(x);
    }
  });
});
ju.classes = wt;
ju.displayName = "@mantine/core/ComboboxOption";
const Cu = fe((e) => {
  const { classNames: t, className: n, style: o, styles: r, id: s, onMouseDown: a, labelledBy: i, ...l } = ee("ComboboxOptions", null, e), u = Bt(), f = Rt(s);
  return p.useEffect(() => {
    u.store.setListId(f);
  }, [f]), /* @__PURE__ */ c.jsx(ie, {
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
Cu.classes = wt;
Cu.displayName = "@mantine/core/ComboboxOptions";
const ZS = {
  withAriaAttributes: !0,
  withKeyboardNavigation: !0
}, ku = fe((e) => {
  const { classNames: t, styles: n, unstyled: o, vars: r, withAriaAttributes: s, onKeyDown: a, onClick: i, withKeyboardNavigation: l, size: u, ref: f, ...h } = ee("ComboboxSearch", ZS, e), d = Bt(), m = d.getStyles("search"), g = bu({
    targetType: "input",
    withAriaAttributes: s,
    withKeyboardNavigation: l,
    withExpandedAttribute: !1,
    onKeyDown: a,
    onClick: i,
    autoComplete: "off"
  });
  return /* @__PURE__ */ c.jsx(zt, {
    ref: ze(f, d.store.searchRef),
    classNames: [{ input: m.className }, t],
    styles: [{ input: m.style }, n],
    size: u || d.size,
    ...g,
    ...h,
    __staticSelector: "Combobox"
  });
});
ku.classes = wt;
ku.displayName = "@mantine/core/ComboboxSearch";
const QS = {
  refProp: "ref",
  targetType: "input",
  withKeyboardNavigation: !0,
  withAriaAttributes: !0,
  withExpandedAttribute: !1,
  autoComplete: "off"
}, km = fe((e) => {
  const { children: t, refProp: n, withKeyboardNavigation: o, withAriaAttributes: r, withExpandedAttribute: s, targetType: a, autoComplete: i, ref: l, ...u } = ee("ComboboxTarget", QS, e), f = Hn(t);
  if (!f) throw new Error("Combobox.Target component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const h = Bt(), d = bu({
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
  return /* @__PURE__ */ c.jsx($e.Target, {
    refProp: n,
    ref: ze(l, h.store.targetRef),
    children: m
  });
});
km.displayName = "@mantine/core/ComboboxTarget";
function ej(e, t, n) {
  for (let o = e - 1; o >= 0; o -= 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  if (n) {
    for (let o = t.length - 1; o > -1; o -= 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  }
  return e;
}
function tj(e, t, n) {
  for (let o = e + 1; o < t.length; o += 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  if (n) {
    for (let o = 0; o < t.length; o += 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  }
  return e;
}
function nj(e) {
  for (let t = 0; t < e.length; t += 1) if (!e[t].hasAttribute("data-combobox-disabled")) return t;
  return -1;
}
function Eu({ defaultOpened: e, opened: t, onOpenedChange: n, onDropdownClose: o, onDropdownOpen: r, loop: s = !0, scrollBehavior: a = "instant" } = {}) {
  const [i, l] = Ye({
    value: t,
    defaultValue: e,
    finalValue: !1,
    onChange: n
  }), u = p.useRef(null), f = p.useRef(-1), h = p.useRef(null), d = p.useRef(null), m = p.useRef(-1), g = p.useRef(-1), y = p.useRef(-1), b = p.useCallback((M = "unknown") => {
    i || (l(!0), r?.(M));
  }, [
    l,
    r,
    i
  ]), w = p.useCallback((M = "unknown") => {
    i && (l(!1), o?.(M));
  }, [
    l,
    o,
    i
  ]), C = p.useCallback((M = "unknown") => {
    i ? w(M) : b(M);
  }, [
    w,
    b,
    i
  ]), x = p.useCallback(() => {
    const M = pn(d.current);
    ya(`#${u.current} [data-combobox-selected]`, M)?.removeAttribute("data-combobox-selected");
  }, []), j = p.useCallback((M) => {
    const E = pn(d.current), T = ya(`#${u.current}`, E), O = T ? Pn("[data-combobox-option]", T) : null;
    if (!O) return null;
    const V = M >= O.length ? 0 : M < 0 ? O.length - 1 : M;
    return f.current = V, O?.[V] && !O[V].hasAttribute("data-combobox-disabled") ? (x(), O[V].setAttribute("data-combobox-selected", "true"), O[V].scrollIntoView({
      block: "nearest",
      behavior: a
    }), O[V].id) : null;
  }, [a, x]), R = p.useCallback(() => {
    const M = pn(d.current), E = ya(`#${u.current} [data-combobox-active]`, M);
    if (E) {
      const T = Pn(`#${u.current} [data-combobox-option]`, M).findIndex((O) => O === E);
      return j(T);
    }
    return j(0);
  }, [j]), A = p.useCallback(() => {
    const M = pn(d.current), E = Pn(`#${u.current} [data-combobox-option]`, M);
    return j(tj(f.current, E, s));
  }, [j, s]), I = p.useCallback(() => {
    const M = pn(d.current), E = Pn(`#${u.current} [data-combobox-option]`, M);
    return j(ej(f.current, E, s));
  }, [j, s]), k = p.useCallback(() => {
    const M = pn(d.current), E = Pn(`#${u.current} [data-combobox-option]`, M);
    return j(nj(E));
  }, [j]), L = p.useCallback((M = "selected", E) => {
    if (typeof M == "number") {
      f.current = M;
      const T = pn(d.current), O = Pn(`#${u.current} [data-combobox-option]`, T);
      E?.scrollIntoView && O[M]?.scrollIntoView({
        block: "nearest",
        behavior: a
      });
      return;
    }
    y.current = window.setTimeout(() => {
      const T = pn(d.current), O = Pn(`#${u.current} [data-combobox-option]`, T), V = O.findIndex((q) => q.hasAttribute(`data-combobox-${M}`));
      f.current = V, E?.scrollIntoView && O[V]?.scrollIntoView({
        block: "nearest",
        behavior: a
      });
    }, 0);
  }, []), P = p.useCallback(() => {
    f.current = -1, x();
  }, [x]), _ = p.useCallback(() => {
    const M = pn(d.current);
    Pn(`#${u.current} [data-combobox-option]`, M)?.[f.current]?.click();
  }, []), $ = p.useCallback((M) => {
    u.current = M;
  }, []), z = p.useCallback(() => {
    m.current = window.setTimeout(() => h.current?.focus(), 0);
  }, []), D = p.useCallback(() => {
    g.current = window.setTimeout(() => d.current?.focus(), 0);
  }, []), B = p.useCallback(() => f.current, []);
  return p.useEffect(() => () => {
    window.clearTimeout(m.current), window.clearTimeout(g.current), window.clearTimeout(y.current);
  }, []), {
    dropdownOpened: i,
    openDropdown: b,
    closeDropdown: w,
    toggleDropdown: C,
    selectedOptionIndex: f.current,
    getSelectedOptionIndex: B,
    selectOption: j,
    selectFirstOption: k,
    selectActiveOption: R,
    selectNextOption: A,
    selectPreviousOption: I,
    resetSelectedOption: P,
    updateSelectedOptionIndex: L,
    listId: u.current,
    setListId: $,
    clickSelectedOption: _,
    searchRef: h,
    focusSearchInput: z,
    targetRef: d,
    focusTarget: D
  };
}
const oj = {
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
}, Em = Fe((e, { size: t, dropdownPadding: n }) => ({
  options: {
    "--combobox-option-fz": $a(t),
    "--combobox-option-padding": Ue(t, "combobox-option-padding")
  },
  dropdown: {
    "--combobox-padding": n === void 0 ? void 0 : Oe(n),
    "--combobox-option-fz": $a(t),
    "--combobox-option-padding": Ue(t, "combobox-option-padding")
  }
})), Re = (e) => {
  const t = ee("Combobox", oj, e), { classNames: n, styles: o, unstyled: r, children: s, store: a, vars: i, onOptionSubmit: l, onClose: u, size: f, dropdownPadding: h, resetSelectionOnOptionHover: d, __staticSelector: m, readOnly: g, attributes: y, floatingHeight: b, middlewares: w, ...C } = t, x = b === "viewport" ? {
    ...w,
    flip: !1,
    size: {
      ...typeof w?.size == "object" ? w.size : {},
      padding: typeof w?.size == "object" && w.size.padding !== void 0 ? w.size.padding : 10,
      apply: ({ availableHeight: k, availableWidth: L, elements: P, ..._ }) => {
        P.floating.style.setProperty("--combobox-floating-max-height", `${k}px`);
        const $ = w?.size;
        typeof $ == "object" && $.apply ? $.apply({
          availableHeight: k,
          availableWidth: L,
          elements: P,
          ..._
        }) : $ && Object.assign(P.floating.style, {
          maxWidth: `${L}px`,
          maxHeight: `${k}px`
        });
      }
    }
  } : w, j = Eu(), R = a || j, A = Pe({
    name: m || "Combobox",
    classes: wt,
    props: t,
    classNames: n,
    styles: o,
    unstyled: r,
    attributes: y,
    vars: i,
    varsResolver: Em
  }), I = () => {
    u?.(), R.closeDropdown();
  };
  return /* @__PURE__ */ c.jsx(XS, {
    value: {
      getStyles: A,
      store: R,
      onOptionSubmit: l,
      size: f,
      resetSelectionOnOptionHover: d,
      readOnly: g,
      floatingHeight: b
    },
    children: /* @__PURE__ */ c.jsx($e, {
      opened: R.dropdownOpened,
      ...C,
      middlewares: x,
      onChange: (k) => !k && I(),
      withRoles: !1,
      unstyled: r,
      children: s
    })
  });
}, rj = (e) => e;
Re.extend = rj;
Re.classes = wt;
Re.varsResolver = Em;
Re.displayName = "@mantine/core/Combobox";
Re.Target = km;
Re.Dropdown = vu;
Re.Options = Cu;
Re.Option = ju;
Re.Search = ku;
Re.Empty = yu;
Re.Chevron = _s;
Re.Footer = wu;
Re.Header = Su;
Re.EventsTarget = jm;
Re.DropdownTarget = Sm;
Re.Group = xu;
Re.ClearButton = xm;
Re.HiddenInput = Cm;
function Rm({ children: e, role: t }) {
  const n = p.use(cw);
  return n ? /* @__PURE__ */ c.jsx("div", {
    role: t,
    "aria-labelledby": n.labelId,
    "aria-describedby": n.describedBy,
    children: e
  }) : /* @__PURE__ */ c.jsx(c.Fragment, { children: e });
}
const Ru = p.createContext(null), sj = { hiddenInputValuesSeparator: "," }, Nu = xo(((e) => {
  const { value: t, defaultValue: n, onChange: o, size: r, wrapperProps: s, children: a, readOnly: i, name: l, hiddenInputValuesSeparator: u, hiddenInputProps: f, maxSelectedValues: h, disabled: d, ...m } = ee("CheckboxGroup", sj, e), [g, y] = Ye({
    value: t,
    defaultValue: n,
    finalValue: [],
    onChange: o
  }), b = (x) => {
    const j = typeof x == "string" ? x : x.currentTarget.value;
    if (i) return;
    const R = g.includes(j);
    !R && h && g.length >= h || y(R ? g.filter((A) => A !== j) : [...g, j]);
  }, w = (x) => {
    if (d) return !0;
    if (!h) return !1;
    const j = g.includes(x), R = g.length >= h;
    return !j && R;
  }, C = g.join(u);
  return /* @__PURE__ */ c.jsx(Ru, {
    value: {
      value: g,
      onChange: b,
      size: r,
      isDisabled: w
    },
    children: /* @__PURE__ */ c.jsxs(zt.Wrapper, {
      size: r,
      ...s,
      ...m,
      labelElement: "div",
      __staticSelector: "CheckboxGroup",
      children: [/* @__PURE__ */ c.jsx(Rm, {
        role: "group",
        children: a
      }), /* @__PURE__ */ c.jsx("input", {
        type: "hidden",
        name: l,
        value: C,
        ...f
      })]
    })
  });
}));
Nu.classes = zt.Wrapper.classes;
Nu.displayName = "@mantine/core/CheckboxGroup";
var Nm = { card: "m_26775b0a" };
const Pm = p.createContext(null), aj = { withBorder: !0 }, Tm = Fe((e, { radius: t }) => ({ card: { "--card-radius": xt(t) } })), Ei = fe((e) => {
  const t = ee("CheckboxCard", aj, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, checked: l, mod: u, withBorder: f, value: h, onClick: d, defaultChecked: m, onChange: g, indeterminate: y, attributes: b, ...w } = t, C = Pe({
    name: "CheckboxCard",
    classes: Nm,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: b,
    vars: i,
    varsResolver: Tm,
    rootSelector: "card"
  }), x = p.use(Ru), j = typeof l == "boolean" ? l : x ? x.value.includes(h || "") : void 0, [R, A] = Ye({
    value: j,
    defaultValue: m,
    finalValue: !1,
    onChange: g
  });
  return /* @__PURE__ */ c.jsx(Pm, {
    value: {
      checked: R,
      indeterminate: y
    },
    children: /* @__PURE__ */ c.jsx($t, {
      mod: [{
        "with-border": f,
        checked: R,
        indeterminate: y
      }, u],
      ...C("card"),
      ...w,
      role: "checkbox",
      "aria-checked": y ? "mixed" : R,
      onClick: (I) => {
        d?.(I), x?.onChange(h || ""), A(!R);
      }
    })
  });
});
Ei.displayName = "@mantine/core/CheckboxCard";
Ei.classes = Nm;
Ei.varsResolver = Tm;
function Ri({ size: e, style: t, ...n }) {
  const o = e !== void 0 ? {
    width: Oe(e),
    height: Oe(e),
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
function Mm({ indeterminate: e, ...t }) {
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
  }) : /* @__PURE__ */ c.jsx(Ri, { ...t });
}
var Am = {
  indicator: "m_5e5256ee",
  icon: "m_1b1c543a",
  "indicator--outline": "m_76e20374"
};
const ij = {
  icon: Mm,
  variant: "filled",
  radius: "sm"
}, Im = Fe((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = Ho({
    color: n || e.primaryColor,
    theme: e
  }), l = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { indicator: {
    "--checkbox-size": Ue(o, "checkbox-size"),
    "--checkbox-radius": t === void 0 ? void 0 : xt(t),
    "--checkbox-color": s === "outline" ? l : it(n, e),
    "--checkbox-icon-color": r ? it(r, e) : zs(a, e) ? Vr({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), Ni = fe((e) => {
  const t = ee("CheckboxIndicator", ij, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, icon: l, indeterminate: u, radius: f, color: h, iconColor: d, autoContrast: m, checked: g, mod: y, variant: b, disabled: w, attributes: C, ...x } = t, j = Pe({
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
    varsResolver: Im,
    rootSelector: "indicator"
  }), R = p.use(Pm), A = typeof u == "boolean" ? u : R?.indeterminate, I = typeof g == "boolean" || typeof u == "boolean" ? g || u : R?.checked || R?.indeterminate || !1;
  return /* @__PURE__ */ c.jsx(ie, {
    ...j("indicator", { variant: b }),
    variant: b,
    mod: [{
      checked: I,
      disabled: w
    }, y],
    ...x,
    children: /* @__PURE__ */ c.jsx(l, {
      indeterminate: A,
      ...j("icon")
    })
  });
});
Ni.displayName = "@mantine/core/CheckboxIndicator";
Ni.classes = Am;
Ni.varsResolver = Im;
var Dm = {
  root: "m_5f75b09e",
  body: "m_5f6e695e",
  labelWrapper: "m_d3ea56bb",
  label: "m_8ee546b8",
  description: "m_328f68c0",
  error: "m_8e8a99cc"
};
const cj = Dm;
function Pu({ __staticSelector: e, __stylesApiProps: t, className: n, classNames: o, styles: r, unstyled: s, children: a, label: i, description: l, id: u, disabled: f, error: h, size: d, labelPosition: m = "left", bodyElement: g = "div", labelElement: y = "label", variant: b, style: w, vars: C, mod: x, attributes: j, ...R }) {
  const A = Pe({
    name: e,
    props: t,
    className: n,
    style: w,
    classes: Dm,
    classNames: o,
    styles: r,
    unstyled: s,
    attributes: j
  }), I = l ? `${u}-description` : void 0, k = h && typeof h != "boolean" ? `${u}-error` : void 0;
  return /* @__PURE__ */ c.jsx(ie, {
    ...A("root"),
    __vars: {
      "--label-fz": $a(d),
      "--label-lh": Ue(d, "label-lh")
    },
    mod: [{ "label-position": m }, x],
    variant: b,
    size: d,
    ...R,
    children: /* @__PURE__ */ c.jsxs(ie, {
      component: g,
      htmlFor: g === "label" ? u : void 0,
      ...A("body"),
      children: [a, /* @__PURE__ */ c.jsxs("div", {
        ...A("labelWrapper"),
        "data-disabled": f || void 0,
        children: [
          i && /* @__PURE__ */ c.jsx(ie, {
            component: y,
            htmlFor: y === "label" ? u : void 0,
            ...A("label"),
            "data-disabled": f || void 0,
            children: i
          }),
          l && /* @__PURE__ */ c.jsx(zt.Description, {
            id: I,
            size: d,
            __inheritStyles: !1,
            ...A("description"),
            children: l
          }),
          h && typeof h != "boolean" && /* @__PURE__ */ c.jsx(zt.Error, {
            id: k,
            size: d,
            __inheritStyles: !1,
            ...A("error"),
            children: h
          })
        ]
      })]
    })
  });
}
Pu.displayName = "@mantine/core/InlineInput";
var Lm = {
  root: "m_bf2d988c",
  inner: "m_26062bec",
  input: "m_26063560",
  icon: "m_bf295423",
  "input--outline": "m_215c4542"
};
const lj = {
  labelPosition: "right",
  icon: Mm,
  withErrorStyles: !0,
  variant: "filled",
  radius: "sm"
}, Om = Fe((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = Ho({
    color: n || e.primaryColor,
    theme: e
  }), l = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { root: {
    "--checkbox-size": Ue(o, "checkbox-size"),
    "--checkbox-radius": t === void 0 ? void 0 : xt(t),
    "--checkbox-color": s === "outline" ? l : it(n, e),
    "--checkbox-icon-color": r ? it(r, e) : zs(a, e) ? Vr({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), jn = fe((e) => {
  const t = ee("Checkbox", lj, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, color: l, label: u, id: f, size: h, radius: d, wrapperProps: m, checked: g, labelPosition: y, description: b, error: w, disabled: C, variant: x, indeterminate: j, icon: R, rootRef: A, iconColor: I, onChange: k, autoContrast: L, mod: P, attributes: _, readOnly: $, onClick: z, withErrorStyles: D, ref: B, ...M } = t, E = p.useRef(null), T = p.use(Ru), O = h || T?.size, V = Pe({
    name: "Checkbox",
    props: t,
    classes: Lm,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: _,
    vars: i,
    varsResolver: Om
  }), { styleProps: q, rest: F } = Gp(M), U = Rt(f), G = [
    b ? `${U}-description` : void 0,
    w && typeof w != "boolean" ? `${U}-error` : void 0,
    F["aria-describedby"]
  ].filter(Boolean).join(" ") || void 0, Q = {
    checked: T?.value.includes(F.value) ?? g,
    onChange: (H) => {
      $ || (T?.onChange(H), k?.(H));
    }
  }, ne = T?.isDisabled?.(F.value) ?? !1, se = C || ne;
  return p.useEffect(() => {
    E.current && (E.current.indeterminate = j || !1, j ? E.current.setAttribute("data-indeterminate", "true") : E.current.removeAttribute("data-indeterminate"));
  }, [j]), /* @__PURE__ */ c.jsx(Pu, {
    ...V("root"),
    __staticSelector: "Checkbox",
    __stylesApiProps: t,
    id: U,
    size: O,
    labelPosition: y,
    label: u,
    description: b,
    error: w,
    disabled: se,
    classNames: n,
    styles: s,
    unstyled: a,
    "data-checked": Q.checked || g || void 0,
    variant: x,
    ref: A,
    mod: P,
    attributes: _,
    inert: F.inert,
    ...q,
    ...m,
    children: /* @__PURE__ */ c.jsxs(ie, {
      ...V("inner"),
      mod: { labelPosition: y },
      children: [/* @__PURE__ */ c.jsx(ie, {
        component: "input",
        id: U,
        ref: ze(E, B),
        mod: {
          error: !!w,
          "with-error-styles": D
        },
        ...V("input", {
          focusable: !0,
          variant: x
        }),
        ...F,
        ...Q,
        "aria-describedby": G,
        disabled: se,
        inert: F.inert,
        type: "checkbox",
        onClick: (H) => {
          $ && Q.checked === void 0 && H.preventDefault(), z?.(H);
        }
      }), /* @__PURE__ */ c.jsx(R, {
        indeterminate: j,
        ...V("icon")
      })]
    })
  });
});
jn.classes = {
  ...Lm,
  ...cj
};
jn.varsResolver = Om;
jn.displayName = "@mantine/core/Checkbox";
jn.Group = Nu;
jn.Indicator = Ni;
jn.Card = Ei;
function gs(e) {
  return "group" in e;
}
function $m({ options: e, search: t, limit: n }) {
  const o = t.trim().toLowerCase(), r = [];
  for (let s = 0; s < e.length; s += 1) {
    const a = e[s];
    if (r.length === n) return r;
    gs(a) && r.push({
      group: a.group,
      items: $m({
        options: a.items,
        search: t,
        limit: n - r.length
      })
    }), gs(a) || a.label.toLowerCase().includes(o) && r.push(a);
  }
  return r;
}
function uj(e) {
  if (e.length === 0) return !0;
  for (const t of e)
    if (!("group" in t) || t.items.length > 0) return !1;
  return !0;
}
function zm(e, t = /* @__PURE__ */ new Set()) {
  if (Array.isArray(e))
    for (const n of e) if (gs(n)) zm(n.items, t);
    else {
      if (typeof n.value > "u") throw new Error("[@mantine/core] Each option must have value property");
      if (t.has(n.value)) throw new Error(`[@mantine/core] Duplicate options are not supported. Option with value "${n.value}" was provided more than once`);
      t.add(n.value);
    }
}
function dj(e, t) {
  return Array.isArray(e) ? e.includes(t) : e === t;
}
function Fm({ data: e, withCheckIcon: t, withAlignedLabels: n, value: o, checkIconPosition: r, unstyled: s, renderOption: a }) {
  if (!gs(e)) {
    const l = dj(o, e.value), u = t && (l ? /* @__PURE__ */ c.jsx(Ri, { className: wt.optionsDropdownCheckIcon }) : n ? /* @__PURE__ */ c.jsx("div", { className: wt.optionsDropdownCheckPlaceholder }) : null), f = /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
      r === "left" && u,
      /* @__PURE__ */ c.jsx("span", { children: e.label }),
      r === "right" && u
    ] });
    return /* @__PURE__ */ c.jsx(Re.Option, {
      value: e.value,
      disabled: e.disabled,
      className: wn({ [wt.optionsDropdownOption]: !s }),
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
  const i = e.items.map((l) => /* @__PURE__ */ c.jsx(Fm, {
    data: l,
    value: o,
    unstyled: s,
    withCheckIcon: t,
    withAlignedLabels: n,
    checkIconPosition: r,
    renderOption: a
  }, `${l.value}`));
  return /* @__PURE__ */ c.jsx(Re.Group, {
    label: e.group,
    children: i
  });
}
function fj({ data: e, hidden: t, hiddenWhenEmpty: n, filter: o, search: r, limit: s, maxDropdownHeight: a, floatingHeight: i, withScrollArea: l = !0, filterOptions: u = !0, withCheckIcon: f = !1, withAlignedLabels: h = !1, value: d, checkIconPosition: m, nothingFoundMessage: g, unstyled: y, labelId: b, renderOption: w, scrollAreaProps: C, "aria-label": x }) {
  const j = Bt();
  zm(e);
  const R = typeof r == "string" ? (o || $m)({
    options: e,
    search: u ? r : "",
    limit: s ?? 1 / 0
  }) : e, A = uj(R), I = R.map((k, L) => /* @__PURE__ */ c.jsx(Fm, {
    data: k,
    withCheckIcon: f,
    withAlignedLabels: h,
    value: d,
    checkIconPosition: m,
    unstyled: y,
    renderOption: w
  }, gs(k) ? `group-${typeof k.group == "string" ? k.group : L}` : `${k.value}`));
  return /* @__PURE__ */ c.jsx(Re.Dropdown, {
    hidden: t || n && A,
    "data-composed": !0,
    children: /* @__PURE__ */ c.jsxs(Re.Options, {
      labelledBy: b,
      "aria-label": x,
      children: [l ? /* @__PURE__ */ c.jsx(Rn.Autosize, {
        mah: (i ?? j.floatingHeight) === "viewport" ? "var(--combobox-floating-options-max-height)" : a ?? 220,
        type: "scroll",
        scrollbarSize: "var(--combobox-padding)",
        offsetScrollbars: "y",
        ...C,
        children: I
      }) : I, A && g && /* @__PURE__ */ c.jsx(Re.Empty, { children: g })]
    })
  });
}
function pj(e) {
  const t = e.currentTarget;
  return pn(t).activeElement !== t;
}
var _m = {
  root: "m_de3d2490",
  colorOverlay: "m_862f3d1b",
  shadowOverlay: "m_98ae7f22",
  alphaOverlay: "m_95709ac0",
  childrenOverlay: "m_93e74e3"
};
const yf = { withShadow: !0 }, Bm = Fe((e, { radius: t, size: n }) => ({ root: {
  "--cs-radius": t === void 0 ? void 0 : xt(t),
  "--cs-size": Oe(n)
} })), Wo = ii((e) => {
  const t = ee("ColorSwatch", yf, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, color: l, radius: u, withShadow: f, children: h, attributes: d, ...m } = ee("ColorSwatch", yf, t), g = Pe({
    name: "ColorSwatch",
    props: t,
    classes: _m,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: d,
    vars: i,
    varsResolver: Bm
  });
  return /* @__PURE__ */ c.jsxs(ie, {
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
Wo.classes = _m;
Wo.varsResolver = Bm;
Wo.displayName = "@mantine/core/ColorSwatch";
function Wt(e, t = 0, n = 10 ** t) {
  return Math.round(n * e) / n;
}
function hj({ h: e, s: t, l: n, a: o }) {
  const r = t * ((n < 50 ? n : 100 - n) / 100);
  return {
    h: e,
    s: r > 0 ? 2 * r / (n + r) * 100 : 0,
    v: n + r,
    a: o
  };
}
const mj = {
  grad: 360 / 400,
  turn: 360,
  rad: 360 / (Math.PI * 2)
};
function gj(e, t = "deg") {
  return Number(e) * (mj[t] || 1);
}
const vj = /hsla?\(?\s*(-?\d*\.?\d+)(deg|rad|grad|turn)?[,\s]+(-?\d*\.?\d+)%?[,\s]+(-?\d*\.?\d+)%?,?\s*[/\s]*(-?\d*\.?\d+)?(%)?\s*\)?/i;
function bf(e) {
  const t = vj.exec(e);
  return t ? hj({
    h: gj(t[1], t[2]),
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
function sl({ r: e, g: t, b: n, a: o }) {
  const r = Math.max(e, t, n), s = r - Math.min(e, t, n), a = s ? r === e ? (t - n) / s : r === t ? 2 + (n - e) / s : 4 + (e - t) / s : 0;
  return {
    h: Wt(60 * (a < 0 ? a + 6 : a), 3),
    s: Wt(r ? s / r * 100 : 0, 3),
    v: Wt(r / 255 * 100, 3),
    a: o
  };
}
function al(e) {
  const t = e[0] === "#" ? e.slice(1) : e;
  return t.length === 3 ? sl({
    r: parseInt(t[0] + t[0], 16),
    g: parseInt(t[1] + t[1], 16),
    b: parseInt(t[2] + t[2], 16),
    a: 1
  }) : sl({
    r: parseInt(t.slice(0, 2), 16),
    g: parseInt(t.slice(2, 4), 16),
    b: parseInt(t.slice(4, 6), 16),
    a: 1
  });
}
function yj(e) {
  const t = e[0] === "#" ? e.slice(1) : e, n = (s) => Wt(parseInt(s, 16) / 255, 3);
  if (t.length === 4) {
    const s = t.slice(0, 3), a = n(t[3] + t[3]);
    return {
      ...al(s),
      a
    };
  }
  const o = t.slice(0, 6), r = n(t.slice(6, 8));
  return {
    ...al(o),
    a: r
  };
}
const bj = /rgba?\(?\s*(-?\d*\.?\d+)(%)?[,\s]+(-?\d*\.?\d+)(%)?[,\s]+(-?\d*\.?\d+)(%)?,?\s*[/\s]*(-?\d*\.?\d+)?(%)?\s*\)?/i;
function wf(e) {
  const t = bj.exec(e);
  return t ? sl({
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
}, wj = {
  hex: al,
  hexa: yj,
  rgb: wf,
  rgba: wf,
  hsl: bf,
  hsla: bf
};
function rs(e) {
  for (const [, t] of Object.entries(Vm)) if (t.test(e)) return !0;
  return !1;
}
function To(e) {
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
  for (const [n, o] of Object.entries(Vm)) if (o.test(t)) return wj[n](t);
  return {
    h: 0,
    s: 0,
    v: 0,
    a: 1
  };
}
const Pi = p.createContext(null);
function Tu({ position: e, ...t }) {
  return /* @__PURE__ */ c.jsx(ie, {
    __vars: {
      "--thumb-y-offset": `${e.y * 100}%`,
      "--thumb-x-offset": `${e.x * 100}%`
    },
    ...t
  });
}
Tu.displayName = "@mantine/core/ColorPickerThumb";
var Ti = {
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
const Ur = fe((e) => {
  const t = ee("ColorSlider", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, onChange: l, onChangeEnd: u, maxValue: f, round: h, size: d = "md", focusable: m = !0, value: g, overlays: y, thumbColor: b = "transparent", onScrubStart: w, onScrubEnd: C, __staticSelector: x = "ColorPicker", attributes: j, ref: R, ...A } = t, I = Pe({
    name: x,
    classes: Ti,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: j,
    rootSelector: "slider"
  }), k = p.use(Pi)?.getStyles || I, L = En(), [P, _] = p.useState({
    y: 0,
    x: g / f
  }), $ = p.useRef(P), z = (T) => h ? Math.round(T * f) : T * f, { ref: D } = rh(({ x: T, y: O }) => {
    $.current = {
      x: T,
      y: O
    }, l?.(z(T));
  }, {
    onScrubEnd: () => {
      const { x: T } = $.current;
      u?.(z(T)), C?.();
    },
    onScrubStart: w
  });
  po(() => {
    _({
      y: 0,
      x: g / f
    });
  }, [g]);
  const B = (T, O) => {
    T.preventDefault();
    const V = oh(O);
    l?.(z(V.x)), u?.(z(V.x));
  }, M = (T) => {
    switch (T.key) {
      case "ArrowRight":
        B(T, {
          x: P.x + 0.05,
          y: P.y
        });
        break;
      case "ArrowLeft":
        B(T, {
          x: P.x - 0.05,
          y: P.y
        });
    }
  }, E = y.map((T, O) => /* @__PURE__ */ p.createElement("div", {
    ...k("sliderOverlay"),
    style: T,
    key: O
  }));
  return /* @__PURE__ */ c.jsxs(ie, {
    ...A,
    ref: ze(D, R),
    ...k("slider"),
    size: d,
    role: "slider",
    "aria-valuenow": g,
    "aria-valuemax": f,
    "aria-valuemin": 0,
    tabIndex: m ? 0 : -1,
    onKeyDown: M,
    "data-focus-ring": L.focusRing,
    __vars: { "--cp-thumb-size": `var(--cp-thumb-size-${d})` },
    children: [E, /* @__PURE__ */ c.jsx(Tu, {
      position: P,
      ...k("thumb", { style: {
        top: Oe(1),
        background: b
      } })
    })]
  });
});
Ur.displayName = "@mantine/core/ColorSlider";
Ur.classes = Ti;
const xj = { __staticSelector: "AlphaSlider" }, Mu = fe((e) => {
  const { value: t, onChange: n, onChangeEnd: o, color: r, ...s } = ee("AlphaSlider", xj, e);
  return /* @__PURE__ */ c.jsx(Ur, {
    ...s,
    value: t,
    onChange: (a) => n?.(Wt(a, 2)),
    onChangeEnd: (a) => o?.(Wt(a, 2)),
    maxValue: 1,
    round: !1,
    "data-alpha": !0,
    overlays: [
      {
        backgroundImage: "linear-gradient(45deg, var(--slider-checkers) 25%, transparent 25%), linear-gradient(-45deg, var(--slider-checkers) 25%, transparent 25%), linear-gradient(45deg, transparent 75%, var(--slider-checkers) 75%), linear-gradient(-45deg, var(--mantine-color-body) 75%, var(--slider-checkers) 75%)",
        backgroundSize: `${Oe(8)} ${Oe(8)}`,
        backgroundPosition: `0 0, 0 ${Oe(4)}, ${Oe(4)} ${Oe(-4)}, ${Oe(-4)} 0`
      },
      { backgroundImage: `linear-gradient(90deg, transparent, ${r})` },
      { boxShadow: `rgba(0, 0, 0, .1) 0 0 0 ${Oe(1)} inset, rgb(0, 0, 0, .15) 0 0 ${Oe(4)} inset` }
    ]
  });
});
Mu.displayName = "@mantine/core/AlphaSlider";
Mu.classes = Ur.classes;
function Hm({ h: e, s: t, v: n, a: o }) {
  const r = e / 360 * 6, s = t / 100, a = n / 100, i = Math.floor(r), l = a * (1 - s), u = a * (1 - (r - i) * s), f = a * (1 - (1 - r + i) * s), h = i % 6;
  return {
    r: Wt([
      a,
      u,
      l,
      l,
      f,
      a
    ][h] * 255),
    g: Wt([
      f,
      a,
      a,
      u,
      l,
      l
    ][h] * 255),
    b: Wt([
      l,
      l,
      f,
      a,
      a,
      u
    ][h] * 255),
    a: Wt(o, 2)
  };
}
function xf(e, t) {
  const { r: n, g: o, b: r, a: s } = Hm(e);
  return t ? `rgba(${n}, ${o}, ${r}, ${Wt(s, 2)})` : `rgb(${n}, ${o}, ${r})`;
}
function Sf({ h: e, s: t, v: n, a: o }, r) {
  const s = (200 - t) * n / 100, a = {
    h: Math.round(e),
    s: Math.round(s > 0 && s < 200 ? t * n / 100 / (s <= 100 ? s : 200 - s) * 100 : 0),
    l: Math.round(s / 2)
  };
  return r ? `hsla(${a.h}, ${a.s}%, ${a.l}%, ${Wt(o, 2)})` : `hsl(${a.h}, ${a.s}%, ${a.l}%)`;
}
function Ca(e) {
  const t = e.toString(16);
  return t.length < 2 ? `0${t}` : t;
}
function Wm(e) {
  const { r: t, g: n, b: o } = Hm(e);
  return `#${Ca(t)}${Ca(n)}${Ca(o)}`;
}
function Sj(e) {
  const t = Math.round(e.a * 255);
  return `${Wm(e)}${Ca(t)}`;
}
const jc = {
  hex: Wm,
  hexa: (e) => Sj(e),
  rgb: (e) => xf(e, !1),
  rgba: (e) => xf(e, !0),
  hsl: (e) => Sf(e, !1),
  hsla: (e) => Sf(e, !0)
};
function en(e, t) {
  return t ? e in jc ? jc[e](t) : jc.hex(t) : "#000000";
}
const jj = { __staticSelector: "HueSlider" }, Au = fe((e) => {
  const { value: t, onChange: n, onChangeEnd: o, color: r, ...s } = ee("HueSlider", jj, e);
  return /* @__PURE__ */ c.jsx(Ur, {
    ...s,
    value: t,
    onChange: n,
    onChangeEnd: o,
    maxValue: 360,
    thumbColor: `hsl(${t}, 100%, 50%)`,
    round: !0,
    "data-hue": !0,
    overlays: [{ backgroundImage: "linear-gradient(to right,hsl(0,100%,50%),hsl(60,100%,50%),hsl(120,100%,50%),hsl(170,100%,50%),hsl(240,100%,50%),hsl(300,100%,50%),hsl(360,100%,50%))" }, { boxShadow: `rgba(0, 0, 0, .1) 0 0 0 ${Oe(1)} inset, rgb(0, 0, 0, .15) 0 0 ${Oe(4)} inset` }]
  });
});
Au.displayName = "@mantine/core/HueSlider";
Au.classes = Ur.classes;
function qm({ className: e, onChange: t, onChangeEnd: n, value: o, saturationLabel: r, focusable: s = !0, size: a, color: i, onScrubStart: l, onScrubEnd: u, ...f }) {
  const { getStyles: h } = p.use(Pi), [d, m] = p.useState({
    x: o.s / 100,
    y: 1 - o.v / 100
  }), g = p.useRef(d), { ref: y } = rh(({ x: C, y: x }) => {
    g.current = {
      x: C,
      y: x
    }, t({
      s: Math.round(C * 100),
      v: Math.round((1 - x) * 100)
    });
  }, {
    onScrubEnd: () => {
      const { x: C, y: x } = g.current;
      n({
        s: Math.round(C * 100),
        v: Math.round((1 - x) * 100)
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
  const b = (C, x) => {
    C.preventDefault();
    const j = oh(x);
    t({
      s: Math.round(j.x * 100),
      v: Math.round((1 - j.y) * 100)
    }), n({
      s: Math.round(j.x * 100),
      v: Math.round((1 - j.y) * 100)
    });
  }, w = (C) => {
    switch (C.key) {
      case "ArrowUp":
        b(C, {
          y: d.y - 0.05,
          x: d.x
        });
        break;
      case "ArrowDown":
        b(C, {
          y: d.y + 0.05,
          x: d.x
        });
        break;
      case "ArrowRight":
        b(C, {
          x: d.x + 0.05,
          y: d.y
        });
        break;
      case "ArrowLeft":
        b(C, {
          x: d.x - 0.05,
          y: d.y
        });
    }
  };
  return /* @__PURE__ */ c.jsxs(ie, {
    ...h("saturation"),
    ref: y,
    ...f,
    role: "slider",
    "aria-label": r,
    "aria-valuenow": d.x,
    "aria-valuetext": en("rgba", o),
    tabIndex: s ? 0 : -1,
    onKeyDown: w,
    children: [
      /* @__PURE__ */ c.jsx("div", { ...h("saturationOverlay", { style: { backgroundColor: `hsl(${o.h}, 100%, 50%)` } }) }),
      /* @__PURE__ */ c.jsx("div", { ...h("saturationOverlay", { style: { backgroundImage: "linear-gradient(90deg, #fff, transparent)" } }) }),
      /* @__PURE__ */ c.jsx("div", { ...h("saturationOverlay", { style: { backgroundImage: "linear-gradient(0deg, #000, transparent)" } }) }),
      /* @__PURE__ */ c.jsx(Tu, {
        position: d,
        ...h("thumb", { style: { backgroundColor: i } })
      })
    ]
  });
}
qm.displayName = "@mantine/core/Saturation";
function Um({ className: e, datatype: t, setValue: n, onChangeEnd: o, size: r, focusable: s, data: a, swatchesPerRow: i, value: l, ...u }) {
  const f = p.use(Pi), h = a.map((d, m) => /* @__PURE__ */ p.createElement(Wo, {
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
  }, l === d && /* @__PURE__ */ c.jsx(Ri, {
    size: "35%",
    color: aw(d) < 0.5 ? "white" : "black"
  })));
  return /* @__PURE__ */ c.jsx(ie, {
    ...f.getStyles("swatches"),
    ...u,
    children: h
  });
}
Um.displayName = "@mantine/core/Swatches";
const Cj = {
  swatchesPerRow: 7,
  withPicker: !0,
  focusable: !0,
  size: "md",
  __staticSelector: "ColorPicker"
}, Km = Fe((e, { size: t, swatchesPerRow: n }) => ({ wrapper: {
  "--cp-preview-size": Ue(t, "cp-preview-size"),
  "--cp-width": Ue(t, "cp-width"),
  "--cp-body-spacing": Lt(t),
  "--cp-swatch-size": `${100 / n}%`,
  "--cp-thumb-size": Ue(t, "cp-thumb-size"),
  "--cp-saturation-height": Ue(t, "cp-saturation-height")
} })), Mi = fe((e) => {
  const t = ee("ColorPicker", Cj, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, format: l = "hex", value: u, defaultValue: f, onChange: h, onChangeEnd: d, withPicker: m, size: g, saturationLabel: y, hueLabel: b, alphaLabel: w, focusable: C, swatches: x, swatchesPerRow: j, fullWidth: R, onColorSwatchClick: A, __staticSelector: I, mod: k, attributes: L, name: P, hiddenInputProps: _, ...$ } = t, z = Pe({
    name: I,
    props: t,
    classes: Ti,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: L,
    rootSelector: "wrapper",
    vars: i,
    varsResolver: Km
  }), D = p.useRef(l || "hex"), B = p.useRef(""), M = p.useRef(-1), E = p.useRef(!1), T = l === "hexa" || l === "rgba" || l === "hsla", [O, V, q] = Ye({
    value: u,
    defaultValue: f,
    finalValue: "#FFFFFF",
    onChange: h
  }), [F, U] = p.useState(To(O)), G = () => {
    window.clearTimeout(M.current), E.current = !0;
  }, Q = () => {
    window.clearTimeout(M.current), M.current = window.setTimeout(() => {
      E.current = !1;
    }, 200);
  }, ne = (se) => {
    U((H) => {
      const oe = {
        ...H,
        ...se
      };
      return B.current = en(D.current, oe), oe;
    }), V(B.current);
  };
  return po(() => {
    typeof u == "string" && rs(u) && !E.current && U(To(u));
  }, [u]), po(() => {
    D.current = l || "hex", V(en(D.current, F));
  }, [l]), /* @__PURE__ */ c.jsx(Pi, {
    value: {
      getStyles: z,
      unstyled: a
    },
    children: /* @__PURE__ */ c.jsxs(ie, {
      ...z("wrapper"),
      size: g,
      mod: [{ "full-width": R }, k],
      ...$,
      children: [
        P && /* @__PURE__ */ c.jsx("input", {
          type: "hidden",
          name: P,
          value: O,
          ..._
        }),
        m && /* @__PURE__ */ c.jsxs(c.Fragment, { children: [/* @__PURE__ */ c.jsx(qm, {
          value: F,
          onChange: ne,
          onChangeEnd: ({ s: se, v: H }) => d?.(en(D.current, {
            ...F,
            s: se,
            v: H
          })),
          color: O,
          size: g,
          focusable: C,
          saturationLabel: y,
          onScrubStart: G,
          onScrubEnd: Q
        }), /* @__PURE__ */ c.jsxs("div", {
          ...z("body"),
          children: [/* @__PURE__ */ c.jsxs("div", {
            ...z("sliders"),
            children: [/* @__PURE__ */ c.jsx(Au, {
              value: F.h,
              onChange: (se) => ne({ h: se }),
              onChangeEnd: (se) => d?.(en(D.current, {
                ...F,
                h: se
              })),
              size: g,
              focusable: C,
              "aria-label": b,
              onScrubStart: G,
              onScrubEnd: Q
            }), T && /* @__PURE__ */ c.jsx(Mu, {
              value: F.a,
              onChange: (se) => ne({ a: se }),
              onChangeEnd: (se) => {
                d?.(en(D.current, {
                  ...F,
                  a: se
                }));
              },
              size: g,
              color: en("hex", F),
              focusable: C,
              "aria-label": w,
              onScrubStart: G,
              onScrubEnd: Q
            })]
          }), T && /* @__PURE__ */ c.jsx(Wo, {
            color: O,
            radius: "sm",
            size: "var(--cp-preview-size)",
            ...z("preview")
          })]
        })] }),
        Array.isArray(x) && /* @__PURE__ */ c.jsx(Um, {
          data: x,
          swatchesPerRow: j,
          focusable: C,
          setValue: V,
          value: O,
          onChangeEnd: (se) => {
            const H = en(l, To(se));
            A?.(H), d?.(H), q || U(To(se));
          }
        })
      ]
    })
  });
});
Mi.classes = Ti;
Mi.varsResolver = Km;
Mi.displayName = "@mantine/core/ColorPicker";
function kj({ style: e, ...t }) {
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
var jf = {
  eyeDropperIcon: "m_b077c2bc",
  eyeDropperButton: "m_66a028b5",
  colorPreview: "m_c5ccdcab",
  dropdown: "m_5ece2cd7"
};
const Cf = {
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
}, Ym = Fe((e, { size: t }) => ({
  eyeDropperIcon: { "--ci-eye-dropper-icon-size": Ue(t, "ci-eye-dropper-icon-size") },
  eyeDropperButton: { "--ci-button-size": Ue(t, "ci-button-size") },
  colorPreview: { "--ci-preview-size": Ue(t, "ci-preview-size") }
})), Bs = fe((e) => {
  const t = ee([
    "Input",
    "InputWrapper",
    "ColorInput"
  ], Cf, e), { classNames: n, styles: o, unstyled: r, disallowInput: s, fixOnBlur: a, popoverProps: i, withPreview: l, withEyeDropper: u, eyeDropperIcon: f, closeOnColorSwatchClick: h, eyeDropperButtonProps: d, value: m, defaultValue: g, onChange: y, onChangeEnd: b, onClick: w, onFocus: C, onBlur: x, inputProps: j, format: R = "hex", wrapperProps: A, readOnly: I, withPicker: k, swatches: L, disabled: P, leftSection: _, rightSection: $, swatchesPerRow: z, fullWidth: D, ...B } = lw("ColorInput", Cf, e), M = Pe({
    name: "ColorInput",
    props: t,
    classes: jf,
    classNames: n,
    styles: o,
    unstyled: r,
    rootSelector: "wrapper",
    vars: t.vars,
    varsResolver: Ym
  }), { resolvedClassNames: E, resolvedStyles: T } = Br({
    classNames: n,
    styles: o,
    props: t
  }), [O, V] = p.useState(!1), [q, F] = p.useState(""), [U, G] = Ye({
    value: m,
    defaultValue: g,
    finalValue: "",
    onChange: y
  }), { supported: Q, open: ne } = Aw(), se = /* @__PURE__ */ c.jsx(yn, {
    ...d,
    ...M("eyeDropperButton", {
      className: d?.className,
      style: d?.style
    }),
    variant: "subtle",
    color: "gray",
    unstyled: r,
    onClick: () => ne().then((W) => {
      if (W?.sRGBHex) {
        const ae = en(R, To(W.sRGBHex));
        G(ae), b?.(ae);
      }
    }).catch(() => {
    }),
    children: f || /* @__PURE__ */ c.jsx(kj, { ...M("eyeDropperIcon") })
  }), H = (W) => {
    C?.(W), V(!0);
  }, oe = (W) => {
    a && G(q), x?.(W), V(!1);
  }, J = (W) => {
    w?.(W), V(!0);
  };
  return p.useEffect(() => {
    (rs(U) || U.trim() === "") && F(U);
  }, [U]), po(() => {
    rs(U) && G(en(R, To(U)));
  }, [R]), /* @__PURE__ */ c.jsx(zt.Wrapper, {
    ...A,
    classNames: E,
    styles: T,
    __staticSelector: "ColorInput",
    children: /* @__PURE__ */ c.jsxs($e, {
      __staticSelector: "ColorInput",
      position: "bottom-start",
      offset: 5,
      opened: O,
      width: D ? "target" : void 0,
      ...i,
      classNames: E,
      styles: T,
      unstyled: r,
      withRoles: !1,
      disabled: I || k === !1 && (!Array.isArray(L) || L.length === 0),
      children: [/* @__PURE__ */ c.jsx($e.Target, { children: /* @__PURE__ */ c.jsx(zt, {
        autoComplete: "off",
        ...B,
        ...j,
        classNames: E,
        styles: T,
        disabled: P,
        __staticSelector: "ColorInput",
        onFocus: H,
        onBlur: oe,
        onClick: J,
        spellCheck: !1,
        value: U,
        onChange: (W) => {
          const ae = W.currentTarget.value;
          G(ae), rs(ae) && b?.(en(R, To(ae)));
        },
        leftSection: _ || (l ? /* @__PURE__ */ c.jsx(Wo, {
          color: rs(U) ? U : "#fff",
          size: "var(--ci-preview-size)",
          ...M("colorPreview")
        }) : null),
        readOnly: s || I,
        pointer: s,
        unstyled: r,
        rightSection: $ || (u && !P && !I && Q ? se : null)
      }) }), /* @__PURE__ */ c.jsx($e.Dropdown, {
        onMouseDown: (W) => W.preventDefault(),
        className: jf.dropdown,
        children: /* @__PURE__ */ c.jsx(Mi, {
          __staticSelector: "ColorInput",
          value: U,
          onChange: G,
          onChangeEnd: b,
          format: R,
          swatches: L,
          swatchesPerRow: z,
          withPicker: k,
          size: j.size,
          focusable: !1,
          unstyled: r,
          styles: T,
          classNames: E,
          onColorSwatchClick: () => h && V(!1),
          attributes: A.attributes,
          fullWidth: D
        })
      })]
    })
  });
});
Bs.classes = _t.classes;
Bs.varsResolver = Ym;
Bs.displayName = "@mantine/core/ColorInput";
var Xm = {
  root: "m_3eebeb36",
  label: "m_9e365f20"
};
const Ej = { orientation: "horizontal" }, Gm = Fe((e, { color: t, variant: n, size: o }) => ({ root: {
  "--divider-color": t ? it(t, e) : void 0,
  "--divider-border-style": n,
  "--divider-size": Ue(o, "divider-size")
} })), Ai = fe((e) => {
  const t = ee("Divider", Ej, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, color: l, orientation: u, label: f, labelPosition: h, mod: d, attributes: m, ...g } = t, y = Pe({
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
    varsResolver: Gm
  });
  return /* @__PURE__ */ c.jsx(ie, {
    mod: [{
      orientation: u,
      withLabel: !!f
    }, d],
    role: "separator",
    ...y("root"),
    ...g,
    children: f && /* @__PURE__ */ c.jsx(ie, {
      component: "span",
      mod: { position: h },
      ...y("label"),
      children: f
    })
  });
});
Ai.classes = Xm;
Ai.varsResolver = Gm;
Ai.displayName = "@mantine/core/Divider";
const Jm = xo((e) => {
  const { onChange: t, children: n, multiple: o, accept: r, name: s, form: a, resetRef: i, disabled: l, capture: u, inputProps: f, ref: h, ...d } = ee("FileButton", null, e), m = p.useRef(null), g = () => {
    !l && m.current?.click();
  }, y = (w) => {
    if (w.currentTarget.files === null) return t(o ? [] : null);
    t(o ? Array.from(w.currentTarget.files) : w.currentTarget.files[0] || null);
  };
  return Tp(i, () => {
    m.current && (m.current.value = "");
  }), /* @__PURE__ */ c.jsxs(c.Fragment, { children: [/* @__PURE__ */ c.jsx("input", {
    style: { display: "none" },
    type: "file",
    accept: r,
    multiple: o,
    onChange: y,
    ref: ze(h, m),
    name: s,
    form: a,
    capture: u,
    ...f
  }), n({
    onClick: g,
    ...d
  })] });
});
Jm.displayName = "@mantine/core/FileButton";
const Rj = ({ value: e }) => /* @__PURE__ */ c.jsx("div", {
  style: {
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap"
  },
  children: Array.isArray(e) ? e.map((t) => t.name).join(", ") : e?.name
}), Nj = {
  valueComponent: Rj,
  size: "sm"
}, Ii = xo((e) => {
  const t = ee([
    "Input",
    "InputWrapper",
    "FileInput"
  ], Nj, e), { unstyled: n, vars: o, onChange: r, value: s, defaultValue: a, multiple: i, accept: l, name: u, form: f, valueComponent: h, clearable: d, clearSectionMode: m, clearButtonProps: g, readOnly: y, capture: b, fileInputProps: w, rightSection: C, size: x, placeholder: j, component: R, resetRef: A, classNames: I, styles: k, attributes: L, ...P } = t, _ = p.useRef(null), { resolvedClassNames: $, resolvedStyles: z } = Br({
    classNames: I,
    styles: k,
    props: t
  }), [D, B] = Ye({
    value: s,
    defaultValue: a,
    onChange: r,
    finalValue: i ? [] : null
  }), M = Array.isArray(D) ? D.length !== 0 : D !== null, E = /* @__PURE__ */ c.jsx(ci, {
    ...g,
    variant: "subtle",
    onClick: () => B(i ? [] : null),
    size: x,
    unstyled: n
  }), T = d && M && !y;
  return p.useEffect(() => {
    (Array.isArray(D) && D.length === 0 || D === null) && _.current?.();
  }, [D]), /* @__PURE__ */ c.jsx(Jm, {
    onChange: B,
    multiple: i,
    accept: l,
    name: u,
    form: f,
    resetRef: ze(_, A),
    disabled: y,
    capture: b,
    inputProps: w,
    children: (O) => /* @__PURE__ */ c.jsx(_t, {
      component: R || "button",
      rightSection: C,
      __clearSection: E,
      __clearable: T,
      __clearSectionMode: m,
      ...O,
      ...P,
      __staticSelector: "FileInput",
      multiline: !0,
      type: "button",
      pointer: !0,
      __stylesApiProps: t,
      unstyled: n,
      size: x,
      classNames: I,
      styles: k,
      attributes: L,
      children: M ? /* @__PURE__ */ c.jsx(h, { value: D }) : /* @__PURE__ */ c.jsx(zt.Placeholder, {
        __staticSelector: "FileInput",
        classNames: $,
        styles: z,
        attributes: L,
        children: j
      })
    })
  });
});
Ii.classes = _t.classes;
Ii.displayName = "@mantine/core/FileInput";
const Pj = [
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
function Ef(e) {
  Object.keys(kf).forEach((t) => {
    e.style.setProperty(t, kf[t], "important");
  });
}
function Tj(e) {
  const t = window.getComputedStyle(e);
  if (t === null) return null;
  const n = {};
  for (const o of Pj) n[o] = t[o];
  return n.boxSizing === "" ? null : {
    sizingStyle: n,
    paddingSize: parseFloat(n.paddingBottom) + parseFloat(n.paddingTop),
    borderSize: parseFloat(n.borderBottomWidth) + parseFloat(n.borderTopWidth)
  };
}
let nt = null;
function Mj(e, t, n = 1, o = 1 / 0) {
  nt || (nt = document.createElement("textarea"), nt.setAttribute("tabindex", "-1"), nt.setAttribute("aria-hidden", "true"), nt.setAttribute("aria-label", "autosize measurement"), Ef(nt)), nt.parentNode === null && document.body.appendChild(nt);
  const { paddingSize: r, borderSize: s, sizingStyle: a } = e, { boxSizing: i } = a;
  Object.keys(a).forEach((d) => {
    nt.style[d] = a[d];
  }), Ef(nt), nt.value = t;
  let l = i === "border-box" ? nt.scrollHeight + s : nt.scrollHeight - r;
  nt.value = t, l = i === "border-box" ? nt.scrollHeight + s : nt.scrollHeight - r, nt.value = "x";
  const u = nt.scrollHeight - r;
  let f = u * n;
  i === "border-box" && (f = f + r + s), l = Math.max(f, l);
  let h = u * o;
  return i === "border-box" && (h = h + r + s), l = Math.min(h, l), [l, u];
}
function Aj({ maxRows: e, minRows: t, onChange: n, ref: o, ...r }) {
  const s = r.value !== void 0, a = p.useRef(null), i = ze(a, o), l = p.useRef(0), u = p.useRef(0), f = () => {
    const m = a.current;
    if (!m) return;
    const g = Tj(m);
    if (!g) return;
    const [y] = Mj(g, m.value || m.placeholder || "x", t, e);
    l.current !== y && (l.current = y, m.style.setProperty("height", `${y}px`, "important"));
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
    const y = new ResizeObserver(() => {
      a.current && a.current.offsetWidth !== u.current && (u.current = a.current.offsetWidth, cancelAnimationFrame(g), g = requestAnimationFrame(h));
    });
    return y.observe(m), () => {
      cancelAnimationFrame(g), y.disconnect();
    };
  }, []), p.useEffect(() => {
    const m = () => f();
    return document.fonts.addEventListener("loadingdone", m), () => document.fonts.removeEventListener("loadingdone", m);
  }, []), p.useEffect(() => {
    const m = (g) => {
      if (a.current?.form === g.target && !s) {
        const y = a.current.value;
        requestAnimationFrame(() => {
          a.current && y !== a.current.value && f();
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
const Fo = fe((e) => {
  const { autosize: t, maxRows: n, minRows: o, __staticSelector: r, resize: s, bottomSection: a, bottomSectionProps: i, ...l } = ee([
    "Input",
    "InputWrapper",
    "Textarea"
  ], null, e), u = t && sh() !== "test", f = u ? {
    maxRows: n,
    minRows: o
  } : {};
  return /* @__PURE__ */ c.jsx(_t, {
    component: u ? Aj : "textarea",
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
Fo.classes = _t.classes;
Fo.displayName = "@mantine/core/Textarea";
var Zm = { root: "m_dc6f14e2" };
const Qm = Fe((e, { size: t }) => ({ root: { "--kbd-fz": Ue(t, "kbd-fz") } })), lo = fe((e) => {
  const t = ee("Kbd", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, attributes: l, ...u } = t, f = Pe({
    name: "Kbd",
    classes: Zm,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: l,
    vars: i,
    varsResolver: Qm
  });
  return /* @__PURE__ */ c.jsx(ie, {
    component: "kbd",
    ...f("root"),
    ...u
  });
});
lo.classes = Zm;
lo.varsResolver = Qm;
lo.displayName = "@mantine/core/Kbd";
const [Ij, Nt] = cn("Menu component was not found in the tree"), eg = p.createContext(null);
function tg(e) {
  const { value: t, defaultValue: n, onChange: o, children: r } = ee("MenuCheckboxGroup", null, e), [s, a] = Ye({
    value: t,
    defaultValue: n,
    finalValue: [],
    onChange: o
  }), i = p.useCallback((l) => {
    a(s.includes(l) ? s.filter((u) => u !== l) : [...s, l]);
  }, [s, a]);
  return /* @__PURE__ */ c.jsx(eg, {
    value: {
      values: s,
      onChange: i
    },
    children: r
  });
}
tg.displayName = "@mantine/core/MenuCheckboxGroup";
const Nr = p.createContext(null);
function ng({ role: e, checked: t, indicator: n, onSelect: o, color: r, closeMenuOnClick: s, rightSection: a, children: i, disabled: l, dataDisabled: u, className: f, style: h, styles: d, classNames: m, buttonRef: g, others: y }) {
  const b = Nt(), w = p.use(Nr), C = En(), { dir: x } = ln(), j = p.useRef(null), R = We(y.onClick, () => {
    u || (o(), s && b.closeDropdownImmediately());
  }), A = We(y.onMouseMove, () => {
    if (!b.hasSearch) return;
    const _ = j.current?.closest("[data-menu-dropdown]");
    _ && _.querySelectorAll("[data-menu-active]").forEach(($) => {
      $ !== j.current && $.closest("[data-menu-dropdown]") === _ && $.removeAttribute("data-menu-active");
    });
  }), I = We(y.onKeyDown, (_) => {
    _.key === "ArrowLeft" && w && (w.close(), w.focusParentItem());
  }), k = r ? C.variantColorResolver({
    color: r,
    theme: C,
    variant: "light"
  }) : void 0, L = r ? Ho({
    color: r,
    theme: C
  }) : null, P = b.alignItemsLabels !== "none" || t;
  return /* @__PURE__ */ c.jsxs($t, {
    onMouseDown: (_) => _.preventDefault(),
    ...y,
    unstyled: b.unstyled,
    tabIndex: b.menuItemTabIndex,
    ...b.getStyles("item", {
      className: f,
      style: h,
      styles: d,
      classNames: m
    }),
    ref: ze(j, g),
    role: e,
    "aria-checked": t,
    disabled: l,
    "data-menu-item": !0,
    "data-checked": t || void 0,
    "data-disabled": l || u || void 0,
    "data-mantine-stop-propagation": !0,
    onClick: R,
    onMouseMove: A,
    onKeyDown: $s({
      siblingSelector: "[data-menu-item]:not([data-disabled])",
      parentSelector: "[data-menu-dropdown]",
      activateOnFocus: !1,
      loop: b.loop,
      dir: x,
      orientation: "vertical",
      onKeyDown: I
    }),
    __vars: {
      "--menu-item-color": L?.isThemeColor && L?.shade === void 0 ? `var(--mantine-color-${L.color}-6)` : k?.color,
      "--menu-item-hover": k?.hover
    },
    children: [
      P && /* @__PURE__ */ c.jsx("div", {
        ...b.getStyles("itemIndicator", {
          styles: d,
          classNames: m
        }),
        "data-checked": t || void 0,
        children: t ? n : null
      }),
      i && /* @__PURE__ */ c.jsx("div", {
        ...b.getStyles("itemLabel", {
          styles: d,
          classNames: m
        }),
        "data-menu-item-label": !0,
        children: i
      }),
      a && /* @__PURE__ */ c.jsx("div", {
        ...b.getStyles("itemSection", {
          styles: d,
          classNames: m
        }),
        "data-position": "right",
        children: a
      })
    ]
  });
}
var dn = {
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
const Iu = fe((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, color: a, closeMenuOnClick: i, rightSection: l, children: u, disabled: f, "data-disabled": h, value: d, checked: m, defaultChecked: g, onChange: y, checkIcon: b, ref: w, ...C } = ee("MenuCheckboxItem", null, e), x = Nt(), j = p.use(eg), R = j && d !== void 0 ? j.values.includes(d) : void 0, [A, I] = Ye({
    value: m ?? R,
    defaultValue: g,
    finalValue: !1,
    onChange: y
  }), k = b ?? x.checkIcon ?? /* @__PURE__ */ c.jsx(Ri, { size: 10 });
  return /* @__PURE__ */ c.jsx(ng, {
    role: "menuitemcheckbox",
    checked: A,
    indicator: k,
    onSelect: () => {
      y ? I(!A) : j && d !== void 0 ? j.onChange(d) : I(!A);
    },
    color: a,
    closeMenuOnClick: i,
    rightSection: l,
    disabled: f,
    dataDisabled: h,
    className: n,
    style: o,
    styles: r,
    classNames: t,
    buttonRef: w,
    others: C,
    children: u
  });
});
Iu.classes = dn;
Iu.displayName = "@mantine/core/MenuCheckboxItem";
function og(e) {
  const { children: t, disabled: n, longPressDelay: o } = ee("MenuContextMenu", null, e), r = Hn(t);
  if (!r) throw new Error("Menu.ContextMenu component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const s = Nt(), a = wi(), i = Hh({
    childProps: r.props,
    disabled: n || a.disabled,
    opened: s.opened,
    longPressDelay: o,
    setReference: a.reference,
    open: () => s.openDropdown()
  });
  return p.cloneElement(r, i);
}
og.displayName = "@mantine/core/MenuContextMenu";
const Du = fe((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ee("MenuDivider", null, e), i = Nt();
  return /* @__PURE__ */ c.jsx(ie, {
    ...i.getStyles("divider", {
      className: n,
      style: o,
      styles: r,
      classNames: t
    }),
    ...a
  });
});
Du.classes = dn;
Du.displayName = "@mantine/core/MenuDivider";
const Dj = 500;
function Rf(e) {
  return ((e.querySelector("[data-menu-item-label]") ?? e).textContent ?? "").trim().toLowerCase();
}
function Lj(e) {
  return e.length > 1 && e.split("").every((t) => t === e[0]);
}
function rg({ enabled: e, opened: t, getDropdown: n }) {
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
    const l = o.current;
    l.buffer = (l.buffer + r.key).toLowerCase(), l.timeoutId !== null && window.clearTimeout(l.timeoutId), l.timeoutId = window.setTimeout(() => {
      l.buffer = "", l.timeoutId = null;
    }, Dj);
    const u = document.activeElement, f = u ? i.indexOf(u) : -1;
    let h = null;
    if (l.buffer.length === 1 || Lj(l.buffer)) {
      const d = l.buffer[0], m = f + 1;
      for (let g = 0; g < i.length; g += 1) {
        const y = (m + g) % i.length;
        if (Rf(i[y]).startsWith(d)) {
          h = i[y];
          break;
        }
      }
    } else for (let d = 0; d < i.length; d += 1) if (Rf(i[d]).startsWith(l.buffer)) {
      h = i[d];
      break;
    }
    h && (r.preventDefault(), h.focus());
  };
}
const Lu = fe((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, onMouseEnter: a, onMouseLeave: i, onKeyDown: l, children: u, ref: f, ...h } = ee("MenuDropdown", null, e), d = p.useRef(null), m = Nt(), g = rg({
    enabled: !m.hasSearch,
    opened: m.opened,
    getDropdown: () => d.current
  }), y = We(l, (C) => {
    g(C), !(C.defaultPrevented || m.hasSearch) && (C.key === "ArrowUp" || C.key === "ArrowDown") && (C.preventDefault(), d.current?.querySelectorAll("[data-menu-item]:not(:disabled)")[0]?.focus());
  }), b = We(a, () => (m.trigger === "hover" || m.trigger === "click-hover") && m.openDropdown()), w = We(i, () => (m.trigger === "hover" || m.trigger === "click-hover") && m.closeDropdown());
  return /* @__PURE__ */ c.jsxs($e.Dropdown, {
    ...h,
    onMouseEnter: b,
    onMouseLeave: w,
    role: "menu",
    "aria-orientation": "vertical",
    ref: ze(f, d),
    ...m.getStyles("dropdown", {
      className: n,
      style: o,
      styles: r,
      classNames: t,
      withStaticClass: !1
    }),
    tabIndex: -1,
    "data-menu-dropdown": !0,
    onKeyDown: y,
    children: [m.withInitialFocusPlaceholder && !m.hasSearch && /* @__PURE__ */ c.jsx("div", {
      role: "presentation",
      tabIndex: -1,
      "data-autofocus": !0,
      "data-mantine-stop-propagation": !0,
      style: { outline: 0 }
    }), u]
  });
});
Lu.classes = dn;
Lu.displayName = "@mantine/core/MenuDropdown";
const Ou = ii((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, color: a, closeMenuOnClick: i, leftSection: l, rightSection: u, children: f, disabled: h, "data-disabled": d, ref: m, ...g } = ee("MenuItem", null, e), y = Nt(), b = p.use(Nr), w = En(), { dir: C } = ln(), x = p.useRef(null), j = g, R = We(j.onClick, () => {
    d || (typeof i == "boolean" ? i && y.closeDropdownImmediately() : y.closeOnItemClick && y.closeDropdownImmediately());
  }), A = We(j.onMouseMove, () => {
    if (!y.hasSearch) return;
    const P = x.current?.closest("[data-menu-dropdown]");
    P && P.querySelectorAll("[data-menu-active]").forEach((_) => {
      _ !== x.current && _.closest("[data-menu-dropdown]") === P && _.removeAttribute("data-menu-active");
    });
  }), I = a ? w.variantColorResolver({
    color: a,
    theme: w,
    variant: "light"
  }) : void 0, k = a ? Ho({
    color: a,
    theme: w
  }) : null, L = We(j.onKeyDown, (P) => {
    P.key === "ArrowLeft" && b && (b.close(), b.focusParentItem());
  });
  return /* @__PURE__ */ c.jsxs($t, {
    onMouseDown: (P) => P.preventDefault(),
    ...g,
    unstyled: y.unstyled,
    tabIndex: y.menuItemTabIndex,
    ...y.getStyles("item", {
      className: n,
      style: o,
      styles: r,
      classNames: t
    }),
    ref: ze(x, m),
    role: "menuitem",
    disabled: h,
    "data-menu-item": !0,
    "data-disabled": h || d || void 0,
    "data-mantine-stop-propagation": !0,
    onClick: R,
    onMouseMove: A,
    onKeyDown: $s({
      siblingSelector: "[data-menu-item]:not([data-disabled])",
      parentSelector: "[data-menu-dropdown]",
      activateOnFocus: !1,
      loop: y.loop,
      dir: C,
      orientation: "vertical",
      onKeyDown: L
    }),
    __vars: {
      "--menu-item-color": k?.isThemeColor && k?.shade === void 0 ? `var(--mantine-color-${k.color}-6)` : I?.color,
      "--menu-item-hover": I?.hover
    },
    children: [
      y.alignItemsLabels === "all" && /* @__PURE__ */ c.jsx("div", {
        ...y.getStyles("itemIndicator", {
          styles: r,
          classNames: t
        }),
        "data-placeholder": !0
      }),
      l && /* @__PURE__ */ c.jsx("div", {
        ...y.getStyles("itemSection", {
          styles: r,
          classNames: t
        }),
        "data-position": "left",
        children: l
      }),
      f && /* @__PURE__ */ c.jsx("div", {
        ...y.getStyles("itemLabel", {
          styles: r,
          classNames: t
        }),
        "data-menu-item-label": !0,
        children: f
      }),
      u && /* @__PURE__ */ c.jsx("div", {
        ...y.getStyles("itemSection", {
          styles: r,
          classNames: t
        }),
        "data-position": "right",
        children: u
      })
    ]
  });
});
Ou.classes = dn;
Ou.displayName = "@mantine/core/MenuItem";
const $u = fe((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ee("MenuLabel", null, e), i = Nt();
  return /* @__PURE__ */ c.jsx(ie, {
    ...i.getStyles("label", {
      className: n,
      style: o,
      styles: r,
      classNames: t
    }),
    ...a
  });
});
$u.classes = dn;
$u.displayName = "@mantine/core/MenuLabel";
const sg = p.createContext(null);
function ag(e) {
  const { value: t, defaultValue: n, onChange: o, children: r } = ee("MenuRadioGroup", null, e), [s, a] = Ye({
    value: t,
    defaultValue: n,
    finalValue: null,
    onChange: o
  });
  return /* @__PURE__ */ c.jsx(sg, {
    value: {
      value: s,
      onChange: (i) => a(i)
    },
    children: r
  });
}
ag.displayName = "@mantine/core/MenuRadioGroup";
function zu({ size: e, style: t, ...n }) {
  return /* @__PURE__ */ c.jsx("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 5 5",
    style: {
      width: Oe(e),
      height: Oe(e),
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
const Fu = fe((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, color: a, closeMenuOnClick: i, rightSection: l, children: u, disabled: f, "data-disabled": h, value: d, checked: m, onChange: g, checkIcon: y, ref: b, ...w } = ee("MenuRadioItem", null, e), C = Nt(), x = p.use(sg), j = m ?? (x ? x.value === d : !1), R = y ?? C.checkIcon ?? /* @__PURE__ */ c.jsx(zu, { size: 5 });
  return /* @__PURE__ */ c.jsx(ng, {
    role: "menuitemradio",
    checked: j,
    indicator: R,
    onSelect: () => {
      j || (g ? g(d) : x && x.onChange(d));
    },
    color: a,
    closeMenuOnClick: i,
    rightSection: l,
    disabled: f,
    dataDisabled: h,
    className: n,
    style: o,
    styles: r,
    classNames: t,
    buttonRef: b,
    others: w,
    children: u
  });
});
Fu.classes = dn;
Fu.displayName = "@mantine/core/MenuRadioItem";
const Oj = "[data-menu-item]:not([data-disabled])", $j = "[data-menu-active]";
function Cc(e) {
  return e?.closest("[data-menu-dropdown]");
}
function zj(e) {
  return e ? Array.from(e.querySelectorAll(Oj)).filter((t) => t.closest("[data-menu-dropdown]") === e) : [];
}
function il(e) {
  e && e.querySelectorAll($j).forEach((t) => {
    t.closest("[data-menu-dropdown]") === e && t.removeAttribute("data-menu-active");
  });
}
function la(e, t) {
  il(t), e && (e.setAttribute("data-menu-active", "true"), e.scrollIntoView({ block: "nearest" }));
}
function kc(e) {
  return e.findIndex((t) => t.hasAttribute("data-menu-active"));
}
const Fj = { clearSearchOnClose: !0 }, _u = fe((e) => {
  const { classNames: t, styles: n, onKeyDown: o, onChange: r, size: s, clearSearchOnClose: a, ref: i, ...l } = ee("MenuSearch", Fj, e), u = Nt(), f = p.useRef(null), h = ze(i, f), d = p.useRef(r);
  d.current = r, p.useEffect(() => u.registerSearch(), [u.registerSearch]), p.useEffect(() => {
    a ? u.searchExitClearRef.current = () => {
      d.current?.({ currentTarget: { value: "" } });
    } : u.searchExitClearRef.current = null;
  }, [a, u.searchExitClearRef]), p.useEffect(() => {
    u.opened || il(Cc(f.current));
  }, [u.opened]);
  const m = We(r, (b) => {
    il(Cc(b.currentTarget));
  }), g = We(o, (b) => {
    if (b.defaultPrevented) return;
    const w = Cc(b.currentTarget), C = zj(w);
    if (b.key === "ArrowDown") {
      if (b.preventDefault(), C.length === 0) return;
      const x = kc(C);
      la(C[x >= C.length - 1 ? u.loop ? 0 : x : x + 1] ?? null, w);
    } else if (b.key === "ArrowUp") {
      if (b.preventDefault(), C.length === 0) return;
      const x = kc(C);
      la(C[x <= 0 ? x === -1 || u.loop ? C.length - 1 : 0 : x - 1] ?? null, w);
    } else if (b.key === "Home")
      b.preventDefault(), C.length > 0 && la(C[0], w);
    else if (b.key === "End")
      b.preventDefault(), C.length > 0 && la(C[C.length - 1], w);
    else if (b.key === "Enter") {
      if (b.nativeEvent.isComposing || b.nativeEvent.keyCode === 229) return;
      const x = C[kc(C)];
      x && (b.preventDefault(), x.hasAttribute("data-sub-menu-item") ? (x.focus(), x.dispatchEvent(new KeyboardEvent("keydown", {
        key: "ArrowRight",
        bubbles: !0
      }))) : x.click());
    }
  }), y = u.getStyles("search");
  return /* @__PURE__ */ c.jsx(zt, {
    "data-autofocus": !0,
    "data-mantine-stop-propagation": !0,
    type: "search",
    size: s,
    ...l,
    ref: h,
    classNames: [{ input: y.className }, t],
    styles: [{ input: y.style }, n],
    onKeyDown: g,
    onChange: m,
    __staticSelector: "Menu"
  });
});
_u.classes = dn;
_u.displayName = "@mantine/core/MenuSearch";
const Bu = fe((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, onMouseEnter: a, onMouseLeave: i, onPointerEnter: l, onPointerLeave: u, onKeyDown: f, children: h, ref: d, ...m } = ee("MenuSubDropdown", null, e), g = p.useRef(null), y = Nt(), b = p.use(Nr), w = rg({
    enabled: !y.hasSearch,
    opened: b?.opened ?? !1,
    getDropdown: () => g.current
  }), C = We(f, (j) => {
    w(j), !j.ctrlKey && !j.metaKey && !j.altKey && j.key.length === 1 && j.key !== " " && j.stopPropagation();
  }), x = b?.getFloatingProps({
    onMouseEnter: a,
    onMouseLeave: i,
    onPointerEnter: l,
    onPointerLeave: u
  });
  return /* @__PURE__ */ c.jsx($e.Dropdown, {
    ...m,
    ...x,
    role: "menu",
    "aria-orientation": "vertical",
    ref: ze(d, g, b?.setFloating),
    ...y.getStyles("dropdown", {
      className: n,
      style: o,
      styles: r,
      classNames: t,
      withStaticClass: !1
    }),
    tabIndex: -1,
    "data-menu-dropdown": !0,
    onKeyDown: C,
    children: h
  });
});
Bu.classes = dn;
Bu.displayName = "@mantine/core/MenuSubDropdown";
const Vu = ii((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, color: a, leftSection: i, rightSection: l, children: u, disabled: f, "data-disabled": h, closeMenuOnClick: d, ref: m, ...g } = ee("MenuSubItem", null, e), y = Nt(), b = p.use(Nr), w = En(), { dir: C } = ln(), x = p.useRef(null), j = g, R = a ? w.variantColorResolver({
    color: a,
    theme: w,
    variant: "light"
  }) : void 0, A = a ? Ho({
    color: a,
    theme: w
  }) : null, I = We(j.onKeyDown, (_) => {
    _.key === "ArrowRight" && (b?.open(), b?.focusFirstItem()), _.key === "ArrowLeft" && b?.parentContext && (b.parentContext.close(), b.parentContext.focusParentItem());
  }), k = We(j.onClick, () => {
    !h && d && y.closeDropdownImmediately();
  }), L = We(j.onMouseMove, () => {
    if (!y.hasSearch) return;
    const _ = x.current?.closest("[data-menu-dropdown]");
    _ && _.querySelectorAll("[data-menu-active]").forEach(($) => {
      $ !== x.current && $.closest("[data-menu-dropdown]") === _ && $.removeAttribute("data-menu-active");
    });
  }), P = b?.getReferenceProps({
    onMouseEnter: j.onMouseEnter,
    onMouseLeave: j.onMouseLeave,
    onPointerEnter: j.onPointerEnter,
    onPointerLeave: j.onPointerLeave
  });
  return /* @__PURE__ */ c.jsxs($t, {
    onMouseDown: (_) => _.preventDefault(),
    ...g,
    ...P,
    unstyled: y.unstyled,
    tabIndex: y.menuItemTabIndex,
    ...y.getStyles("item", {
      className: n,
      style: o,
      styles: r,
      classNames: t
    }),
    ref: ze(x, m, b?.setReference),
    role: "menuitem",
    disabled: f,
    "data-menu-item": !0,
    "data-sub-menu-item": !0,
    "data-disabled": f || h || void 0,
    "data-mantine-stop-propagation": !0,
    onClick: k,
    onMouseMove: L,
    onKeyDown: $s({
      siblingSelector: "[data-menu-item]:not([data-disabled])",
      parentSelector: "[data-menu-dropdown]",
      activateOnFocus: !1,
      loop: y.loop,
      dir: C,
      orientation: "vertical",
      onKeyDown: I
    }),
    __vars: {
      "--menu-item-color": A?.isThemeColor && A?.shade === void 0 ? `var(--mantine-color-${A.color}-6)` : R?.color,
      "--menu-item-hover": R?.hover
    },
    children: [
      y.alignItemsLabels === "all" && /* @__PURE__ */ c.jsx("div", {
        ...y.getStyles("itemIndicator", {
          styles: r,
          classNames: t
        }),
        "data-placeholder": !0
      }),
      i && /* @__PURE__ */ c.jsx("div", {
        ...y.getStyles("itemSection", {
          styles: r,
          classNames: t
        }),
        "data-position": "left",
        children: i
      }),
      u && /* @__PURE__ */ c.jsx("div", {
        ...y.getStyles("itemLabel", {
          styles: r,
          classNames: t
        }),
        "data-menu-item-label": !0,
        children: u
      }),
      /* @__PURE__ */ c.jsx("div", {
        ...y.getStyles("itemSection", {
          styles: r,
          classNames: t
        }),
        "data-position": "right",
        children: l || /* @__PURE__ */ c.jsx(Ci, {
          ...y.getStyles("chevron"),
          size: 14
        })
      })
    ]
  });
});
Vu.classes = dn;
Vu.displayName = "@mantine/core/MenuSubItem";
function ig({ children: e, refProp: t }) {
  if (!_l(e)) throw new Error("Menu.Sub.Target component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  return Nt(), /* @__PURE__ */ c.jsx($e.Target, {
    refProp: t,
    popupType: "menu",
    children: e
  });
}
ig.displayName = "@mantine/core/MenuSubTarget";
const _j = {
  offset: 0,
  position: "right-start",
  safeAreaPolygon: !0,
  transitionProps: { duration: 0 },
  openDelay: 0,
  middlewares: { shift: { crossAxis: !0 } }
};
function Kr(e) {
  const { children: t, closeDelay: n, openDelay: o, position: r, safeAreaPolygon: s, opened: a, onChange: i, ...l } = ee("MenuSub", _j, e), u = Rt(), [f, h] = Ye({
    value: a,
    finalValue: !1,
    onChange: i
  }), d = p.use(Nr), m = Nt(), { dir: g } = ln(), y = du(g, r), b = d?.registerOpenSub ?? m.registerOpenSub, w = p.useRef(null), C = p.useCallback(($) => {
    const z = w.current;
    return z && z !== $ && z(), w.current = $, () => {
      w.current === $ && (w.current = null);
    };
  }, []), x = p.useRef(h);
  x.current = h;
  const j = p.useCallback(() => x.current(!0), []), R = p.useCallback(() => x.current(!1), []);
  p.useEffect(() => {
    if (f)
      return b(R);
  }, [
    f,
    b,
    R
  ]);
  const { context: A, refs: I } = bi({
    placement: y,
    open: f,
    onOpenChange: ($) => {
      $ ? j() : R();
    }
  }), { getReferenceProps: k, getFloatingProps: L } = Oh([Dh(A, {
    handleClose: s ? zh(typeof s == "object" ? s : void 0) : void 0,
    delay: {
      open: o,
      close: n
    }
  })]), P = () => window.setTimeout(() => {
    document.getElementById(`${u}-dropdown`)?.querySelectorAll("[data-menu-item]:not([data-disabled])")[0]?.focus();
  }, 16), _ = () => window.setTimeout(() => {
    document.getElementById(`${u}-target`)?.focus();
  }, 16);
  return /* @__PURE__ */ c.jsx(Nr, {
    value: {
      opened: f,
      close: R,
      open: j,
      focusFirstItem: P,
      focusParentItem: _,
      parentContext: d,
      setReference: I.setReference,
      setFloating: I.setFloating,
      getReferenceProps: k,
      getFloatingProps: L,
      registerOpenSub: C
    },
    children: /* @__PURE__ */ c.jsx($e, {
      opened: f,
      onChange: ($) => $ ? j() : R(),
      withArrow: !1,
      id: u,
      position: r,
      ...l,
      withinPortal: !1,
      children: t
    })
  });
}
Kr.extend = (e) => e;
Kr.displayName = "@mantine/core/MenuSub";
Kr.Target = ig;
Kr.Dropdown = Bu;
Kr.Item = Vu;
const Bj = { refProp: "ref" };
function cg(e) {
  const { children: t, refProp: n, ...o } = ee("MenuTarget", Bj, e), r = Hn(t);
  if (!r) throw new Error("Menu.Target component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const s = Nt(), a = r.props, i = We(a.onClick, () => {
    s.trigger === "click" ? s.toggleDropdown() : s.trigger === "click-hover" && (s.setOpenedViaClick(!0), s.opened || s.openDropdown());
  }), l = We(a.onMouseEnter, () => (s.trigger === "hover" || s.trigger === "click-hover") && s.openDropdown()), u = We(a.onMouseLeave, () => {
    (s.trigger === "hover" || s.trigger === "click-hover" && !s.openedViaClick) && s.closeDropdown();
  });
  return /* @__PURE__ */ c.jsx($e.Target, {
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
cg.displayName = "@mantine/core/MenuTarget";
const Vj = {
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
}, qe = fe((e) => {
  const t = ee("Menu", Vj, e), { children: n, onOpen: o, onClose: r, opened: s, defaultOpened: a, trapFocus: i, onChange: l, closeOnItemClick: u, loop: f, closeOnEscape: h, trigger: d, openDelay: m, closeDelay: g, classNames: y, styles: b, unstyled: w, variant: C, vars: x, menuItemTabIndex: j, keepMounted: R, withInitialFocusPlaceholder: A, attributes: I, onExitTransitionEnd: k, alignItemsLabels: L, checkIcon: P, ..._ } = t, $ = Pe({
    name: "Menu",
    classes: dn,
    props: t,
    classNames: y,
    styles: b,
    unstyled: w,
    attributes: I
  }), [z, D] = Ye({
    value: s,
    defaultValue: a,
    finalValue: !1,
    onChange: l
  }), [B, M] = p.useState(!1), E = () => {
    D(!1), M(!1), z && r?.();
  }, T = () => {
    D(!0), !z && o?.();
  }, O = () => {
    z ? E() : T();
  }, { openDropdown: V, closeDropdown: q } = W0({
    open: T,
    close: E,
    closeDelay: g,
    openDelay: m
  }), F = p.useRef(null), U = p.useCallback((ue) => {
    const ye = F.current;
    return ye && ye !== ue && ye(), F.current = ue, () => {
      F.current === ue && (F.current = null);
    };
  }, []), G = p.useRef(0), [Q, ne] = p.useState(!1), se = p.useCallback(() => (G.current += 1, G.current === 1 && ne(!0), () => {
    G.current -= 1, G.current === 0 && ne(!1);
  }), []), H = p.useRef(null), oe = () => {
    H.current?.(), k?.();
  }, J = (ue) => mw("[data-menu-item]", "[data-menu-dropdown]", ue), { resolvedClassNames: W, resolvedStyles: ae } = Br({
    classNames: y,
    styles: b,
    props: t
  });
  return /* @__PURE__ */ c.jsx(Ij, {
    value: {
      getStyles: $,
      opened: z,
      toggleDropdown: O,
      getItemIndex: J,
      openedViaClick: B,
      setOpenedViaClick: M,
      closeOnItemClick: u,
      closeDropdown: d === "click" ? E : q,
      openDropdown: d === "click" ? T : V,
      closeDropdownImmediately: E,
      loop: f,
      trigger: d,
      unstyled: w,
      menuItemTabIndex: j,
      withInitialFocusPlaceholder: A,
      registerOpenSub: U,
      hasSearch: Q,
      registerSearch: se,
      searchExitClearRef: H,
      alignItemsLabels: L,
      checkIcon: P
    },
    children: /* @__PURE__ */ c.jsx($e, {
      returnFocus: !0,
      ..._,
      opened: z,
      onChange: O,
      defaultOpened: a,
      trapFocus: R ? !1 : i,
      closeOnEscape: h,
      __staticSelector: "Menu",
      classNames: W,
      styles: ae,
      unstyled: w,
      variant: C,
      keepMounted: R,
      onExitTransitionEnd: oe,
      children: n
    })
  });
});
qe.displayName = "@mantine/core/Menu";
qe.classes = dn;
qe.Item = Ou;
qe.Label = $u;
qe.Dropdown = Lu;
qe.Target = cg;
qe.Divider = Du;
qe.Search = _u;
qe.Sub = Kr;
qe.CheckboxItem = Iu;
qe.CheckboxGroup = tg;
qe.RadioItem = Fu;
qe.RadioGroup = ag;
qe.ContextMenu = og;
const [Hj, Yr] = cn("Modal component was not found in tree");
var Un = {
  root: "m_9df02822",
  content: "m_54c44539",
  inner: "m_1f958f16",
  header: "m_d0e2b9cd"
};
const Di = fe((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ee("ModalBody", null, e), i = Yr();
  return /* @__PURE__ */ c.jsx(rm, {
    ...i.getStyles("body", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
Di.classes = Un;
Di.displayName = "@mantine/core/ModalBody";
const Li = fe((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ee("ModalCloseButton", null, e), i = Yr();
  return /* @__PURE__ */ c.jsx(sm, {
    ...i.getStyles("close", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
Li.classes = Un;
Li.displayName = "@mantine/core/ModalCloseButton";
const Oi = fe((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: a, __hidden: i, ...l } = ee("ModalContent", null, e), u = Yr(), f = u.scrollAreaComponent || BS;
  return /* @__PURE__ */ c.jsx(am, {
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
      style: { maxHeight: u.fullScreen ? "100dvh" : `calc(100dvh - (${Oe(u.yOffset)} * 2))` },
      children: a
    })
  });
});
Oi.classes = Un;
Oi.displayName = "@mantine/core/ModalContent";
const $i = fe((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ee("ModalHeader", null, e), i = Yr();
  return /* @__PURE__ */ c.jsx(im, {
    ...i.getStyles("header", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
$i.classes = Un;
$i.displayName = "@mantine/core/ModalHeader";
const zi = fe((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ee("ModalOverlay", null, e), i = Yr();
  return /* @__PURE__ */ c.jsx(cm, {
    ...i.getStyles("overlay", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
zi.classes = Un;
zi.displayName = "@mantine/core/ModalOverlay";
const Wj = {
  __staticSelector: "Modal",
  closeOnClickOutside: !0,
  withinPortal: !0,
  lockScroll: !0,
  trapFocus: !0,
  returnFocus: !0,
  closeOnEscape: !0,
  keepMounted: !1,
  zIndex: bo("modal"),
  transitionProps: {
    duration: 200,
    transition: "fade-down"
  },
  yOffset: "5dvh"
}, lg = Fe((e, { radius: t, size: n, yOffset: o, xOffset: r }) => ({ root: {
  "--modal-radius": t === void 0 ? void 0 : xt(t),
  "--modal-size": Ue(n, "modal-size"),
  "--modal-y-offset": Oe(o),
  "--modal-x-offset": Oe(r)
} })), Vs = fe((e) => {
  const t = ee("ModalRoot", Wj, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, yOffset: l, scrollAreaComponent: u, radius: f, fullScreen: h, centered: d, xOffset: m, __staticSelector: g, attributes: y, ...b } = t, w = Pe({
    name: g,
    classes: Un,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: y,
    vars: i,
    varsResolver: lg
  });
  return /* @__PURE__ */ c.jsx(Hj, {
    value: {
      yOffset: l,
      scrollAreaComponent: u,
      getStyles: w,
      fullScreen: h
    },
    children: /* @__PURE__ */ c.jsx(om, {
      ...w("root"),
      "data-full-screen": h || void 0,
      "data-centered": d || void 0,
      "data-offset-scrollbars": u === Rn.Autosize || void 0,
      unstyled: a,
      ...b
    })
  });
});
Vs.classes = Un;
Vs.varsResolver = lg;
Vs.displayName = "@mantine/core/ModalRoot";
const ug = p.createContext(null);
function dg({ children: e }) {
  const [t, n] = p.useState([]), [o, r] = p.useState(bo("modal")), [s] = p.useState(() => /* @__PURE__ */ new WeakSet());
  return /* @__PURE__ */ c.jsx(ug, {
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
dg.displayName = "@mantine/core/ModalStack";
const Fi = fe((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ee("ModalTitle", null, e), i = Yr();
  return /* @__PURE__ */ c.jsx(lm, {
    ...i.getStyles("title", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
Fi.classes = Un;
Fi.displayName = "@mantine/core/ModalTitle";
const qj = {
  closeOnClickOutside: !0,
  withinPortal: !0,
  lockScroll: !0,
  trapFocus: !0,
  returnFocus: !0,
  closeOnEscape: !0,
  keepMounted: !1,
  zIndex: bo("modal"),
  transitionProps: {
    duration: 200,
    transition: "fade-down"
  },
  withOverlay: !0,
  withCloseButton: !0
}, st = fe((e) => {
  const { title: t, withOverlay: n, overlayProps: o, withCloseButton: r, closeButtonProps: s, children: a, radius: i, opened: l, stackId: u, zIndex: f, ...h } = ee("Modal", qj, e), d = p.use(ug), m = !!t || r, g = d && u ? {
    closeOnEscape: d.currentId === u,
    trapFocus: d.currentId === u,
    zIndex: d.getZIndex(u),
    __handledEscapeEvents: d.handledEscapeEvents
  } : {}, y = n === !1 ? !1 : u && d ? d.currentId === u : l;
  return p.useEffect(() => {
    d && u && (l ? d.addModal(u, f || bo("modal")) : d.removeModal(u));
  }, [
    l,
    u,
    f
  ]), /* @__PURE__ */ c.jsxs(Vs, {
    radius: i,
    opened: l,
    zIndex: d && u ? d.getZIndex(u) : f,
    ...h,
    ...g,
    children: [n && /* @__PURE__ */ c.jsx(zi, {
      visible: y,
      transitionProps: d && u ? { duration: 0 } : void 0,
      ...o
    }), /* @__PURE__ */ c.jsxs(Oi, {
      radius: i,
      __hidden: d && u && l ? u !== d.currentId : !1,
      children: [m && /* @__PURE__ */ c.jsxs($i, { children: [t && /* @__PURE__ */ c.jsx(Fi, { children: t }), r && /* @__PURE__ */ c.jsx(Li, { ...s })] }), /* @__PURE__ */ c.jsx(Di, { children: a })]
    })]
  });
});
st.classes = Un;
st.displayName = "@mantine/core/Modal";
st.Root = Vs;
st.Overlay = zi;
st.Content = Oi;
st.Body = Di;
st.Header = $i;
st.Title = Fi;
st.CloseButton = Li;
st.Stack = dg;
function Uj(e, t) {
  const n = t.trim().toLowerCase();
  if (n === "") return;
  const o = Object.values(e).filter((r) => !r.disabled && r.label.trim().toLowerCase() === n);
  return o.length === 1 ? o[0] : void 0;
}
function Kj(e) {
  return "group" in e;
}
function Hu({ data: e }) {
  if (Kj(e)) {
    const r = e.items.map((s) => /* @__PURE__ */ c.jsx(Hu, { data: s }, s.value));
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
Hu.displayName = "@mantine/core/NativeSelectOption";
const Yj = {
  size: "sm",
  rightSectionPointerEvents: "none"
}, go = fe((e) => {
  const { data: t, children: n, size: o, error: r, rightSection: s, unstyled: a, ...i } = ee([
    "Input",
    "InputWrapper",
    "NativeSelect"
  ], Yj, e), l = ym(t).map((u, f) => /* @__PURE__ */ c.jsx(Hu, { data: u }, f));
  return /* @__PURE__ */ c.jsx(_t, {
    component: "select",
    ...i,
    __staticSelector: "NativeSelect",
    size: o,
    pointer: !0,
    error: r,
    unstyled: a,
    rightSection: s || /* @__PURE__ */ c.jsx(_s, {
      size: o,
      error: r,
      unstyled: a
    }),
    children: n || l
  });
});
go.classes = _t.classes;
go.displayName = "@mantine/core/NativeSelect";
function fg(e, t) {
  var n = {};
  for (var o in e)
    Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++)
      t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
  return n;
}
var Pr;
(function(e) {
  e.event = "event", e.props = "prop";
})(Pr || (Pr = {}));
function Zn() {
}
function Xj(e) {
  var t, n = void 0;
  return function() {
    for (var o = [], r = arguments.length; r--; ) o[r] = arguments[r];
    return t && o.length === t.length && o.every(function(s, a) {
      return s === t[a];
    }) || (t = o, n = e.apply(void 0, o)), n;
  };
}
function vs(e) {
  return !!(e || "").match(/\d/);
}
function no(e) {
  return e == null;
}
function Gj(e) {
  return typeof e == "number" && isNaN(e);
}
function pg(e) {
  return no(e) || Gj(e) || typeof e == "number" && !isFinite(e);
}
function hg(e) {
  return e.replace(/[-[\]/{}()*+?.\\^$|]/g, "\\$&");
}
function Jj(e) {
  switch (e) {
    case "lakh":
      return /(\d+?)(?=(\d\d)+(\d)(?!\d))(\.\d+)?/g;
    case "wan":
      return /(\d)(?=(\d{4})+(?!\d))/g;
    default:
      return /(\d)(?=(\d{3})+(?!\d))/g;
  }
}
function Zj(e, t, n) {
  var o = Jj(n), r = e.search(/[1-9]/);
  return r = r === -1 ? e.length : r, e.substring(0, r) + e.substring(r, e.length).replace(o, "$1" + t);
}
function Nf(e) {
  var t = p.useRef(e);
  t.current = e;
  var n = p.useRef(function() {
    for (var o = [], r = arguments.length; r--; ) o[r] = arguments[r];
    return t.current.apply(t, o);
  });
  return n.current;
}
function Wu(e, t) {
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
function Qj(e) {
  if (!e)
    return e;
  var t = e[0] === "-";
  t && (e = e.substring(1, e.length));
  var n = e.split("."), o = n[0].replace(/^0+/, "") || "0", r = n[1] || "";
  return (t ? "-" : "") + o + (r ? "." + r : "");
}
function mg(e, t, n) {
  for (var o = "", r = n ? "0" : "", s = 0; s <= t - 1; s++)
    o += e[s] || r;
  return o;
}
function Pf(e, t) {
  return Array(t + 1).join(e);
}
function gg(e) {
  var t = e + "", n = t[0] === "-" ? "-" : "";
  n && (t = t.substring(1));
  var o = t.split(/[eE]/g), r = o[0], s = o[1];
  if (s = Number(s), !s)
    return n + r;
  r = r.replace(".", "");
  var a = 1 + s, i = r.length;
  return a < 0 ? r = "0." + Pf("0", Math.abs(a)) + r : a >= i ? r = r + Pf("0", a - i) : r = (r.substring(0, a) || "0") + "." + r.substring(a), n + r;
}
function Tf(e, t, n) {
  if (["", "-"].indexOf(e) !== -1)
    return e;
  var o = (e.indexOf(".") !== -1 || n) && t, r = Wu(e), s = r.beforeDecimal, a = r.afterDecimal, i = r.hasNegation, l = parseFloat("0." + (a || "0")), u = a.length <= t ? "0." + a : l.toFixed(t), f = u.split("."), h = s;
  s && Number(f[0]) && (h = s.split("").reverse().reduce(function(y, b, w) {
    return y.length > w ? (Number(y[0]) + Number(b)).toString() + y.substring(1, y.length) : b + y;
  }, f[0]));
  var d = mg(f[1] || "", t, n), m = i ? "-" : "", g = o ? "." : "";
  return "" + m + h + g + d;
}
function Ro(e, t) {
  if (e.value = e.value, e !== null) {
    if (e.createTextRange) {
      var n = e.createTextRange();
      return n.move("character", t), n.select(), !0;
    }
    return e.selectionStart || e.selectionStart === 0 ? (e.focus(), e.setSelectionRange(t, t), !0) : (e.focus(), !1);
  }
}
var vg = Xj(function(e, t) {
  for (var n = 0, o = 0, r = e.length, s = t.length; e[n] === t[n] && n < r; )
    n++;
  for (; e[r - 1 - o] === t[s - 1 - o] && s - o > n && r - o > n; )
    o++;
  return {
    from: { start: n, end: r - o },
    to: { start: n, end: s - o }
  };
}), eC = function(e, t) {
  var n = Math.min(e.selectionStart, t);
  return {
    from: { start: n, end: e.selectionEnd },
    to: { start: n, end: t }
  };
};
function tC(e, t, n) {
  return Math.min(Math.max(e, t), n);
}
function Ec(e) {
  return Math.max(e.selectionStart, e.selectionEnd);
}
function nC() {
  return typeof navigator < "u" && !(navigator.platform && /iPhone|iPod/.test(navigator.platform));
}
function oC(e) {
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
function rC(e) {
  var t = e.currentValue, n = e.formattedValue, o = e.currentValueIndex, r = e.formattedValueIndex;
  return t[o] === n[r];
}
function sC(e, t, n, o, r, s, a) {
  a === void 0 && (a = rC);
  var i = r.findIndex(function(j) {
    return j;
  }), l = e.slice(0, i);
  !t && !n.startsWith(l) && (t = l, n = l + n, o = o + l.length);
  for (var u = n.length, f = e.length, h = {}, d = new Array(u), m = 0; m < u; m++) {
    d[m] = -1;
    for (var g = 0, y = f; g < y; g++) {
      var b = a({
        currentValue: n,
        lastValue: t,
        formattedValue: e,
        currentValueIndex: m,
        formattedValueIndex: g
      });
      if (b && h[g] !== !0) {
        d[m] = g, h[g] = !0;
        break;
      }
    }
  }
  for (var w = o; w < u && (d[w] === -1 || !s(n[w])); )
    w++;
  var C = w === u || d[w] === -1 ? f : d[w];
  for (w = o - 1; w > 0 && d[w] === -1; )
    w--;
  var x = w === -1 || d[w] === -1 ? 0 : d[w] + 1;
  return x > C ? C : o - x < C - o ? x : C;
}
function Mf(e, t, n, o) {
  var r = e.length;
  if (t = tC(t, 0, r), o === "left") {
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
function aC(e) {
  for (var t = Array.from({ length: e.length + 1 }).map(function() {
    return !0;
  }), n = 0, o = t.length; n < o; n++)
    t[n] = !!(vs(e[n]) || vs(e[n - 1]));
  return t;
}
function yg(e, t, n, o, r, s) {
  s === void 0 && (s = Zn);
  var a = Nf(function(g, y) {
    var b, w;
    return pg(g) ? (w = "", b = "") : typeof g == "number" || y ? (w = typeof g == "number" ? gg(g) : g, b = o(w)) : (w = r(g, void 0), b = o(w)), { formattedValue: b, numAsString: w };
  }), i = p.useState(function() {
    return a(no(e) ? t : e, n);
  }), l = i[0], u = i[1], f = Nf(function(g, y) {
    g.formattedValue !== l.formattedValue && u({
      formattedValue: g.formattedValue,
      numAsString: g.value
    }), s(g, y);
  }), h = e, d = n;
  no(e) && (h = l.numAsString, d = !0);
  var m = a(h, d);
  return p.useMemo(function() {
    u(m);
  }, [m.formattedValue]), p.useEffect(function() {
    if (!no(t) && no(e) && l.formattedValue !== "") {
      var g = parseFloat(l.numAsString);
      f({
        formattedValue: l.formattedValue,
        value: l.numAsString,
        floatValue: isNaN(g) ? void 0 : g
      }, { event: void 0, source: Pr.props });
    }
  }, []), [l, f];
}
function iC(e) {
  return e.replace(/[^0-9]/g, "");
}
function cC(e) {
  return e;
}
function lC(e) {
  var t = e.type;
  t === void 0 && (t = "text");
  var n = e.displayType;
  n === void 0 && (n = "input");
  var o = e.customInput, r = e.renderText, s = e.getInputRef, a = e.format;
  a === void 0 && (a = cC);
  var i = e.removeFormatting;
  i === void 0 && (i = iC);
  var l = e.defaultValue, u = e.valueIsNumericString, f = e.onValueChange, h = e.isAllowed, d = e.onChange;
  d === void 0 && (d = Zn);
  var m = e.onKeyDown;
  m === void 0 && (m = Zn);
  var g = e.onMouseUp;
  g === void 0 && (g = Zn);
  var y = e.onFocus;
  y === void 0 && (y = Zn);
  var b = e.onBlur;
  b === void 0 && (b = Zn);
  var w = e.value, C = e.getCaretBoundary;
  C === void 0 && (C = aC);
  var x = e.isValidInputCharacter;
  x === void 0 && (x = vs);
  var j = e.isCharacterSame, R = fg(e, ["type", "displayType", "customInput", "renderText", "getInputRef", "format", "removeFormatting", "defaultValue", "valueIsNumericString", "onValueChange", "isAllowed", "onChange", "onKeyDown", "onMouseUp", "onFocus", "onBlur", "value", "getCaretBoundary", "isValidInputCharacter", "isCharacterSame"]), A = yg(w, l, !!u, a, i, f), I = A[0], k = I.formattedValue, L = I.numAsString, P = A[1], _ = p.useRef(), $ = p.useRef({ formattedValue: k, numAsString: L }), z = function(K, X) {
    $.current = { formattedValue: K.formattedValue, numAsString: K.value }, P(K, X);
  }, D = p.useState(!1), B = D[0], M = D[1], E = p.useRef(null), T = p.useRef({
    setCaretTimeout: null,
    focusTimeout: null
  });
  p.useEffect(function() {
    return M(!0), function() {
      clearTimeout(T.current.setCaretTimeout), clearTimeout(T.current.focusTimeout);
    };
  }, []);
  var O = a, V = function(K, X) {
    var pe = parseFloat(X);
    return {
      formattedValue: K,
      value: X,
      floatValue: isNaN(pe) ? void 0 : pe
    };
  }, q = function(K, X, pe) {
    K.selectionStart === 0 && K.selectionEnd === K.value.length || (Ro(K, X), T.current.setCaretTimeout = setTimeout(function() {
      K.value === pe && K.selectionStart !== X && Ro(K, X);
    }, 0));
  }, F = function(K, X, pe) {
    return Mf(K, X, C(K), pe);
  }, U = function(K, X, pe) {
    var ke = C(X), Ie = sC(X, k, K, pe, ke, x, j);
    return Ie = Mf(X, Ie, ke), Ie;
  }, G = function(K) {
    var X = K.formattedValue;
    X === void 0 && (X = "");
    var pe = K.input, ke = K.source, Ie = K.event, be = K.numAsString, je;
    if (pe) {
      var Ee = K.inputValue || pe.value, _e = Ec(pe);
      pe.value = X, je = U(Ee, X, _e), je !== void 0 && q(pe, je, X);
    }
    X !== k && z(V(X, be), { event: Ie, source: ke });
  };
  p.useEffect(function() {
    var K = $.current, X = K.formattedValue, pe = K.numAsString;
    (k !== X || L !== pe) && z(V(k, L), {
      event: void 0,
      source: Pr.props
    });
  }, [k, L]);
  var Q = E.current ? Ec(E.current) : void 0, ne = typeof window < "u" ? p.useLayoutEffect : p.useEffect;
  ne(function() {
    var K = E.current;
    if (k !== $.current.formattedValue && K) {
      var X = U($.current.formattedValue, k, Q);
      K.value = k, q(K, X, k);
    }
  }, [k]);
  var se = function(K, X, pe) {
    var ke = X.target, Ie = _.current ? eC(_.current, ke.selectionEnd) : vg(k, K), be = Object.assign(Object.assign({}, Ie), { lastValue: k }), je = i(K, be), Ee = O(je);
    if (je = i(Ee, void 0), h && !h(V(Ee, je))) {
      var _e = X.target, Se = Ec(_e), Pt = U(K, k, Se);
      return _e.value = k, q(_e, Pt, k), !1;
    }
    return G({
      formattedValue: Ee,
      numAsString: je,
      inputValue: K,
      event: X,
      source: pe,
      input: X.target
    }), !0;
  }, H = function(K, X) {
    X === void 0 && (X = 0);
    var pe = K.selectionStart, ke = K.selectionEnd;
    _.current = { selectionStart: pe, selectionEnd: ke + X };
  }, oe = function(K) {
    var X = K.target, pe = X.value, ke = se(pe, K, Pr.event);
    ke && d(K), _.current = void 0;
  }, J = function(K) {
    var X = K.target, pe = K.key, ke = X.selectionStart, Ie = X.selectionEnd, be = X.value;
    be === void 0 && (be = "");
    var je;
    pe === "ArrowLeft" || pe === "Backspace" ? je = Math.max(ke - 1, 0) : pe === "ArrowRight" ? je = Math.min(ke + 1, be.length) : pe === "Delete" && (je = ke);
    var Ee = 0;
    pe === "Delete" && ke === Ie && (Ee = 1);
    var _e = pe === "ArrowLeft" || pe === "ArrowRight";
    if (je === void 0 || ke !== Ie && !_e) {
      m(K), H(X, Ee);
      return;
    }
    var Se = je;
    if (_e) {
      var Pt = pe === "ArrowLeft" ? "left" : "right";
      Se = F(be, je, Pt), Se !== je && K.preventDefault();
    } else pe === "Delete" && !x(be[je]) ? Se = F(be, je, "right") : pe === "Backspace" && !x(be[je]) && (Se = F(be, je, "left"));
    Se !== je && q(X, Se, be), m(K), H(X, Ee);
  }, W = function(K) {
    var X = K.target, pe = function() {
      var ke = X.selectionStart, Ie = X.selectionEnd, be = X.value;
      if (be === void 0 && (be = ""), ke === Ie) {
        var je = F(be, ke);
        je !== ke && q(X, je, be);
      }
    };
    pe(), requestAnimationFrame(function() {
      pe();
    }), g(K), H(X);
  }, ae = function(K) {
    K.persist && K.persist();
    var X = K.target, pe = K.currentTarget;
    E.current = X, T.current.focusTimeout = setTimeout(function() {
      var ke = X.selectionStart, Ie = X.selectionEnd, be = X.value;
      be === void 0 && (be = "");
      var je = F(be, ke);
      je !== ke && !(ke === 0 && Ie === be.length) && q(X, je, be), y(Object.assign(Object.assign({}, K), { currentTarget: pe }));
    }, 0);
  }, ue = function(K) {
    E.current = null, clearTimeout(T.current.focusTimeout), clearTimeout(T.current.setCaretTimeout), b(K);
  }, ye = B && nC() ? "numeric" : void 0, re = Object.assign({ inputMode: ye }, R, {
    type: t,
    value: k,
    onChange: oe,
    onKeyDown: J,
    onMouseUp: W,
    onFocus: ae,
    onBlur: ue
  });
  if (n === "text")
    return r ? Jn.createElement(Jn.Fragment, null, r(k, R) || null) : Jn.createElement("span", Object.assign({}, R, { ref: s }), k);
  if (o) {
    var Y = o;
    return Jn.createElement(Y, Object.assign({}, re, { ref: s }));
  }
  return Jn.createElement("input", Object.assign({}, re, { ref: s }));
}
function Af(e, t) {
  var n = t.decimalScale, o = t.fixedDecimalScale, r = t.prefix;
  r === void 0 && (r = "");
  var s = t.suffix;
  s === void 0 && (s = "");
  var a = t.allowNegative, i = t.thousandsGroupStyle;
  if (i === void 0 && (i = "thousand"), e === "" || e === "-")
    return e;
  var l = _i(t), u = l.thousandSeparator, f = l.decimalSeparator, h = n !== 0 && e.indexOf(".") !== -1 || n && o, d = Wu(e, a), m = d.beforeDecimal, g = d.afterDecimal, y = d.addNegation;
  return n !== void 0 && (g = mg(g, n, !!o)), u && (m = Zj(m, u, i)), r && (m = r + m), s && (g = g + s), y && (m = "-" + m), e = m + (h && f || "") + g, e;
}
function _i(e) {
  var t = e.decimalSeparator;
  t === void 0 && (t = ".");
  var n = e.thousandSeparator, o = e.allowedDecimalSeparators;
  return n === !0 && (n = ","), o || (o = [t, "."]), {
    decimalSeparator: t,
    thousandSeparator: n,
    allowedDecimalSeparators: o
  };
}
function uC(e, t) {
  e === void 0 && (e = "");
  var n = new RegExp("(-)"), o = new RegExp("(-)(.)*(-)"), r = n.test(e), s = o.test(e);
  return e = e.replace(/-/g, ""), r && !s && t && (e = "-" + e), e;
}
function dC(e, t) {
  return new RegExp("(^-)|[0-9]|" + hg(e), "g");
}
function fC(e, t, n) {
  return e === "" ? !0 : !t?.match(/\d/) && !n?.match(/\d/) && typeof e == "string" && !isNaN(Number(e));
}
function pC(e, t, n) {
  var o;
  t === void 0 && (t = oC(e));
  var r = n.allowNegative, s = n.prefix;
  s === void 0 && (s = "");
  var a = n.suffix;
  a === void 0 && (a = "");
  var i = n.decimalScale, l = t.from, u = t.to, f = u.start, h = u.end, d = _i(n), m = d.allowedDecimalSeparators, g = d.decimalSeparator, y = e[h] === g;
  if (vs(e) && (e === s || e === a) && t.lastValue === "")
    return e;
  if (h - f === 1 && m.indexOf(e[f]) !== -1) {
    var b = i === 0 ? "" : g;
    e = e.substring(0, f) + b + e.substring(f + 1, e.length);
  }
  var w = function(E, T, O) {
    var V = !1, q = !1;
    s.startsWith("-") ? V = !1 : E.startsWith("--") ? (V = !1, q = !0) : a.startsWith("-") && E.length === a.length ? V = !1 : E[0] === "-" && (V = !0);
    var F = V ? 1 : 0;
    return q && (F = 2), F && (E = E.substring(F), T -= F, O -= F), { value: E, start: T, end: O, hasNegation: V };
  }, C = w(e, f, h), x = C.hasNegation;
  o = C, e = o.value, f = o.start, h = o.end;
  var j = w(t.lastValue, l.start, l.end), R = j.start, A = j.end, I = j.value, k = e.substring(f, h);
  e.length && I.length && (R > I.length - a.length || A < s.length) && !(k && a.startsWith(k)) && (e = I);
  var L = 0;
  e.startsWith(s) ? L += s.length : f < s.length && (L = f), e = e.substring(L), h -= L;
  var P = e.length, _ = e.length - a.length;
  e.endsWith(a) ? P = _ : (h > _ || h > e.length - a.length) && (P = h), e = e.substring(0, P), e = uC(x ? "-" + e : e, r), e = (e.match(dC(g)) || []).join("");
  var $ = e.indexOf(g);
  e = e.replace(new RegExp(hg(g), "g"), function(E, T) {
    return T === $ ? "." : "";
  });
  var z = Wu(e, r), D = z.beforeDecimal, B = z.afterDecimal, M = z.addNegation;
  return u.end - u.start < l.end - l.start && D === "" && y && !parseFloat(B) && (e = M ? "-" : ""), e;
}
function hC(e, t) {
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
function mC(e) {
  var t = _i(e), n = t.thousandSeparator, o = t.decimalSeparator, r = e.prefix;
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
function gC(e) {
  e = mC(e), e.decimalSeparator, e.allowedDecimalSeparators, e.thousandsGroupStyle;
  var t = e.suffix, n = e.allowNegative, o = e.allowLeadingZeros, r = e.onKeyDown;
  r === void 0 && (r = Zn);
  var s = e.onBlur;
  s === void 0 && (s = Zn);
  var a = e.thousandSeparator, i = e.decimalScale, l = e.fixedDecimalScale, u = e.prefix;
  u === void 0 && (u = "");
  var f = e.defaultValue, h = e.value, d = e.valueIsNumericString, m = e.onValueChange, g = fg(e, ["decimalSeparator", "allowedDecimalSeparators", "thousandsGroupStyle", "suffix", "allowNegative", "allowLeadingZeros", "onKeyDown", "onBlur", "thousandSeparator", "decimalScale", "fixedDecimalScale", "prefix", "defaultValue", "value", "valueIsNumericString", "onValueChange"]), y = _i(e), b = y.decimalSeparator, w = y.allowedDecimalSeparators, C = function(M) {
    return Af(M, e);
  }, x = function(M, E) {
    return pC(M, E, e);
  }, j = no(h) ? f : h, R = d ?? fC(j, u, t);
  no(h) ? no(f) || (R = R || typeof f == "number") : R = R || typeof h == "number";
  var A = function(M) {
    return pg(M) ? M : (typeof M == "number" && (M = gg(M)), R && typeof i == "number" ? Tf(M, i, !!l) : M);
  }, I = yg(A(h), A(f), !!R, C, x, m), k = I[0], L = k.numAsString, P = k.formattedValue, _ = I[1], $ = function(M) {
    var E = M.target, T = M.key, O = E.selectionStart, V = E.selectionEnd, q = E.value;
    if (q === void 0 && (q = ""), (T === "Backspace" || T === "Delete") && V < u.length && q !== "-") {
      M.preventDefault();
      return;
    }
    if (O !== V) {
      r(M);
      return;
    }
    T === "Backspace" && q[0] === "-" && O === u.length + 1 && n && Ro(E, 1), i && l && (T === "Backspace" && q[O - 1] === b ? (Ro(E, O - 1), M.preventDefault()) : T === "Delete" && q[O] === b && M.preventDefault()), w?.includes(T) && q[O] === b && Ro(E, O + 1);
    var F = a === !0 ? "," : a;
    T === "Backspace" && q[O - 1] === F && Ro(E, O - 1), T === "Delete" && q[O] === F && Ro(E, O + 1), r(M);
  }, z = function(M) {
    var E = L;
    if (E.match(/\d/g) || (E = ""), o || (E = Qj(E)), l && i && (E = Tf(E, i, l)), E !== L) {
      var T = Af(E, e);
      _({
        formattedValue: T,
        value: E,
        floatValue: parseFloat(E)
      }, {
        event: M,
        source: Pr.event
      });
    }
    s(M);
  }, D = function(M) {
    return M === b ? !0 : vs(M);
  }, B = function(M) {
    var E = M.currentValue, T = M.lastValue, O = M.formattedValue, V = M.currentValueIndex, q = M.formattedValueIndex, F = E[V], U = O[q], G = vg(T, E), Q = G.to, ne = function(se) {
      return x(se).indexOf(".") + u.length;
    };
    return h === 0 && l && i && E[Q.start] === b && ne(E) < V && ne(O) > q ? !1 : V >= Q.start && V < Q.end && w && w.includes(F) && U === b ? !0 : F === U;
  };
  return Object.assign(Object.assign({}, g), {
    value: P,
    valueIsNumericString: !1,
    isValidInputCharacter: D,
    isCharacterSame: B,
    onValueChange: _,
    format: C,
    removeFormatting: x,
    getCaretBoundary: function(M) {
      return hC(M, e);
    },
    onKeyDown: $,
    onBlur: z
  });
}
function vC(e) {
  var t = gC(e);
  return Jn.createElement(lC, Object.assign({}, t));
}
function If(e, t) {
  return /\d/.test(e) || e === t;
}
function yC(e, t, n, o) {
  let r = 0;
  for (let s = 0; s < t && s < e.length; s += 1) If(e[s], o) && (r += 1);
  if (r === 0) return Math.min(t, n.length);
  for (let s = 0; s < n.length; s += 1) if (If(n[s], o) && (r -= 1, r === 0))
    return s + 1;
  return n.length;
}
function bC(e, t) {
  let n = 0;
  for (; t + n < e.length && /\d/.test(e[t + n]); ) n += 1;
  return n;
}
function wC(e, { decimalSeparator: t, thousandSeparator: n, allowedDecimalSeparators: o, thousandsGroupStyle: r }) {
  const s = new Set([...o, t].filter((m) => m.length === 1)), a = e.split(""), i = a.reduce((m, g, y) => (s.has(g) && m.push(y), m), []);
  if (i.length === 0) return e;
  const l = i[i.length - 1], u = a[l], f = i.filter((m) => a[m] === u).length, h = r === "wan" ? 4 : 3;
  let d = -1;
  return f === 1 && (u === t ? d = l : u === n ? d = bC(e, l + 1) === h ? -1 : l : d = l), a.map((m, g) => g === d ? t : s.has(m) && m !== n ? "" : m).join("");
}
function Df({ direction: e, style: t, ...n }) {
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
var cl = {
  root: "m_e2f5cd4e",
  controls: "m_95e17d22",
  control: "m_80b4b171"
};
const xC = /^(0\.0*|-0(\.0*)?)$/, Lf = /^-?0\d+(\.\d+)?\.?$/, SC = /\.\d*0$/, bg = /^-?\d+\.$/;
function ll(e) {
  return typeof e == "string" && e !== "" && !Number.isNaN(Number(e));
}
function Rc(e) {
  return typeof e == "bigint";
}
function Nc(e) {
  return typeof e == "number" ? e < Number.MAX_SAFE_INTEGER : e === "" || ll(e) && Number(e) < Number.MAX_SAFE_INTEGER;
}
function wg(e, t) {
  return e === "" || e === "-" || !t && e.startsWith("-") ? !1 : /^-?\d+$/.test(e);
}
function Pc(e, t) {
  return typeof e == "bigint" ? !0 : e === "" || wg(e, t);
}
function ss(e) {
  if (!/^-?\d+$/.test(e)) return null;
  try {
    return BigInt(e);
  } catch {
    return null;
  }
}
function ua(e) {
  if (typeof e == "bigint") return e;
  if (typeof e == "number" && Number.isFinite(e) && Number.isInteger(e)) return BigInt(e);
}
function ka(e, t, n) {
  return t !== void 0 && e < t ? t : n !== void 0 && e > n ? n : e;
}
function jC(e) {
  return e.toString().replace(".", "").length;
}
function CC(e, t) {
  return (typeof e == "number" ? e < Number.MAX_SAFE_INTEGER : !Number.isNaN(Number(e))) && !Number.isNaN(e) && jC(t) < 14 && t !== "";
}
function kC(e, t, n) {
  return e === void 0 ? !0 : (t === void 0 || e >= t) && (n === void 0 || e <= n);
}
const Tc = {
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
}, xg = Fe((e, { size: t }) => ({ controls: { "--ni-chevron-size": Ue(t, "ni-chevron-size") } }));
function Of(e, t) {
  return t ? `${e}.` : e;
}
function EC(e, t) {
  const n = bg.test(e), o = t.trim ? e.replace(/^0+(?=\d)/, "") : e, r = parseFloat(o);
  if (Number.isNaN(r)) return o;
  if (!t.clamp) return t.trim ? Of(r, n) : e;
  const s = r > Number.MAX_SAFE_INTEGER && t.max !== void 0 ? t.max : ao(r, t.min, t.max);
  return !t.trim && s === r ? e : Of(s, n);
}
function RC(e, t) {
  if (e === "" || e === "-") return e;
  const n = ss(e);
  return n === null ? e : t.clampBehavior === "blur" ? ka(n, t.min, t.max) : n;
}
const Tr = xo((e) => {
  const t = ee([
    "Input",
    "InputWrapper",
    "NumberInput"
  ], Tc, e), { className: n, classNames: o, styles: r, unstyled: s, vars: a, onChange: i, onValueChange: l, value: u, defaultValue: f, max: h, min: d, step: m, hideControls: g, rightSection: y, isAllowed: b, clampBehavior: w, onBlur: C, allowDecimal: x, decimalScale: j, onKeyDown: R, onKeyDownCapture: A, handlersRef: I, startValue: k, disabled: L, rightSectionPointerEvents: P, allowNegative: _, readOnly: $, size: z, rightSectionWidth: D, stepHoldInterval: B, stepHoldDelay: M, allowLeadingZeros: E, withKeyboardEvents: T, trimLeadingZeroesOnBlur: O, allowedDecimalSeparators: V, selectAllOnFocus: q, onMinReached: F, onMaxReached: U, onFocus: G, attributes: Q, ref: ne, ...se } = t, H = _ ?? !0, oe = E ?? !0, J = Pe({
    name: "NumberInput",
    classes: cl,
    props: t,
    classNames: o,
    styles: r,
    unstyled: s,
    attributes: Q,
    vars: a,
    varsResolver: xg
  }), { resolvedClassNames: W, resolvedStyles: ae } = Br({
    classNames: o,
    styles: r,
    props: t
  }), ue = p.useRef(Rc(u) || Rc(f) ? "bigint" : "number");
  Rc(u) ? ue.current = "bigint" : typeof u == "number" && (ue.current = "number");
  const ye = ue.current === "bigint", [re, Y] = Ye({
    value: u,
    defaultValue: f,
    finalValue: "",
    onChange: i
  }), K = M !== void 0 && B !== void 0, X = p.useRef(null), pe = p.useRef(null), ke = p.useRef(0), Ie = typeof d == "number" ? d : void 0, be = typeof h == "number" ? h : void 0, je = typeof m == "number" ? m : Tc.step, Ee = typeof k == "number" ? k : Tc.startValue, _e = ua(d), Se = ua(h), Pt = ua(m) ?? BigInt(1), Le = ua(k) ?? BigInt(0), Tt = (le) => !wg(le, H) || oe && Lf.test(le) ? le : ss(le) ?? le, Xo = (le) => {
    const ge = Number(le);
    return Number.isSafeInteger(ge) ? ge : void 0;
  }, Zt = (le, ge) => {
    ge.source === "event" && Y(ye ? Tt(le.value) : CC(le.floatValue, le.value) && !xC.test(le.value) && !(oe && Lf.test(le.value)) && !SC.test(le.value) && !bg.test(le.value) ? le.floatValue : le.value), l?.(le, ge);
  }, Kn = (le) => {
    const ge = String(le).match(/(?:\.(\d+))?(?:[eE]([+-]?\d+))?$/);
    return ge ? Math.max(0, (ge[1] ? ge[1].length : 0) - (ge[2] ? +ge[2] : 0)) : 0;
  }, Qt = (le) => {
    X.current && typeof le < "u" && X.current.setSelectionRange(le, le);
  }, Go = p.useRef(Fa);
  Go.current = () => {
    if (ye) {
      if (!Pc(re, H)) return;
      let et;
      const tt = re;
      if (typeof tt == "bigint") {
        const gt = tt + Pt;
        Se !== void 0 && gt > Se && U?.(), et = Se !== void 0 && gt > Se ? Se : gt;
      } else if (typeof tt == "string" && tt !== "") {
        const gt = ss(tt);
        if (gt === null) return;
        const Xn = gt + Pt;
        Se !== void 0 && Xn > Se && U?.(), et = Se !== void 0 && Xn > Se ? Se : Xn;
      } else et = ka(Le, _e, Se);
      const at = et.toString();
      Y(et), l?.({
        floatValue: Xo(et),
        formattedValue: at,
        value: at
      }, { source: "increment" }), setTimeout(() => Qt(X.current?.value.length), 0);
      return;
    }
    if (!Nc(re)) return;
    let le;
    const ge = Kn(re), Zo = Kn(je), Qo = Math.max(ge, Zo), Mt = 10 ** Qo;
    if (!ll(re) && (typeof re != "number" || Number.isNaN(re))) le = ao(Ee, Ie, be);
    else if (be !== void 0) {
      const et = (Math.round(Number(re) * Mt) + Math.round(je * Mt)) / Mt;
      et > be && U?.(), le = et <= be ? et : be;
    } else le = (Math.round(Number(re) * Mt) + Math.round(je * Mt)) / Mt;
    const ut = le.toFixed(Qo);
    Y(parseFloat(ut)), l?.({
      floatValue: parseFloat(ut),
      formattedValue: ut,
      value: ut
    }, { source: "increment" }), setTimeout(() => Qt(X.current?.value.length), 0);
  };
  const Jo = p.useRef(Fa);
  Jo.current = () => {
    if (ye) {
      if (!Pc(re, H)) return;
      let tt;
      const at = _e !== void 0 ? _e : H ? void 0 : BigInt(0), gt = re;
      if (typeof gt == "bigint") {
        const er = gt - Pt;
        at !== void 0 && er < at && F?.(), tt = at !== void 0 && er < at ? at : er;
      } else if (typeof gt == "string" && gt !== "") {
        const er = ss(gt);
        if (er === null) return;
        const lc = er - Pt;
        at !== void 0 && lc < at && F?.(), tt = at !== void 0 && lc < at ? at : lc;
      } else tt = ka(Le, at, Se);
      const Xn = tt.toString();
      Y(tt), l?.({
        floatValue: Xo(tt),
        formattedValue: Xn,
        value: Xn
      }, { source: "decrement" }), setTimeout(() => Qt(X.current?.value.length), 0);
      return;
    }
    if (!Nc(re)) return;
    let le;
    const ge = Ie !== void 0 ? Ie : H ? Number.MIN_SAFE_INTEGER : 0, Zo = Kn(re), Qo = Kn(je), Mt = Math.max(Zo, Qo), ut = 10 ** Mt;
    if (!ll(re) && typeof re != "number" || Number.isNaN(re)) le = ao(Ee, ge, be);
    else {
      const tt = (Math.round(Number(re) * ut) - Math.round(je * ut)) / ut;
      ge !== void 0 && tt < ge && F?.(), le = ge !== void 0 && tt < ge ? ge : tt;
    }
    const et = le.toFixed(Mt);
    Y(parseFloat(et)), l?.({
      floatValue: parseFloat(et),
      formattedValue: et,
      value: et
    }, { source: "decrement" }), setTimeout(() => Qt(X.current?.value.length), 0);
  };
  const ct = (le) => {
    const ge = le.clipboardData.getData("text"), Zo = se.decimalSeparator || ".", Qo = se.thousandSeparator === !0 ? "," : se.thousandSeparator === !1 ? void 0 : se.thousandSeparator, Mt = wC(ge, {
      decimalSeparator: Zo,
      thousandSeparator: Qo,
      allowedDecimalSeparators: V || [".", ","],
      thousandsGroupStyle: se.thousandsGroupStyle
    });
    if (Mt !== ge) {
      le.preventDefault();
      const ut = X.current;
      if (ut) {
        const et = ut.selectionStart ?? 0, tt = ut.selectionEnd ?? 0, at = ut.value, gt = at.substring(0, et) + Mt + at.substring(tt);
        Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value")?.set?.call(ut, gt), ut.dispatchEvent(new Event("change", { bubbles: !0 }));
        const Xn = et + Mt.length;
        setTimeout(() => Qt(yC(gt, Xn, ut.value, Zo)), 0);
      }
    }
    se.onPaste?.(le);
  }, fn = (le) => {
    R?.(le), !($ || !T) && (le.key === "ArrowUp" && (le.preventDefault(), Go.current?.()), le.key === "ArrowDown" && (le.preventDefault(), Jo.current?.()));
  }, na = (le) => {
    if (A?.(le), le.key === "Backspace") {
      const ge = X.current;
      ge && ge.selectionStart === 0 && ge.selectionStart === ge.selectionEnd && (le.preventDefault(), window.setTimeout(() => Qt(0), 0));
    }
  }, oa = (le) => {
    q && window.setTimeout(() => X.current?.select(), 0), G?.(le);
  }, cc = (le) => {
    let ge = re;
    ye ? (w === "blur" && typeof ge == "bigint" && (ge = ka(ge, _e, Se)), O && typeof ge == "string" && (ge = RC(ge, {
      min: _e,
      max: Se,
      clampBehavior: w
    }))) : typeof ge == "number" ? w === "blur" && (ge = ao(ge, Ie, be)) : typeof ge == "string" && (ge = EC(ge, {
      min: Ie,
      max: be,
      trim: !!O && Kn(ge) < 15,
      clamp: w === "blur"
    })), re !== ge && Y(ge), C?.(le);
  };
  Tp(I, {
    increment: Go.current,
    decrement: Jo.current
  });
  const ra = (le) => {
    le ? Go.current?.() : Jo.current?.(), ke.current += 1;
  }, Ge = (le) => {
    if (ra(le), K) {
      const ge = typeof B == "number" ? B : B(ke.current);
      pe.current = window.setTimeout(() => Ge(le), ge);
    }
  }, lt = (le, ge) => {
    le.preventDefault(), X.current?.focus(), ra(ge), K && (pe.current = window.setTimeout(() => Ge(ge), M));
  }, Yn = () => {
    pe.current && window.clearTimeout(pe.current), pe.current = null, ke.current = 0;
  }, Vy = /* @__PURE__ */ c.jsxs("div", {
    ...J("controls"),
    children: [/* @__PURE__ */ c.jsx($t, {
      ...J("control"),
      tabIndex: -1,
      "aria-hidden": !0,
      disabled: L || typeof re == "number" && be !== void 0 && re >= be || typeof re == "bigint" && Se !== void 0 && re >= Se,
      mod: { direction: "up" },
      onMouseDown: (le) => le.preventDefault(),
      onPointerDown: (le) => {
        lt(le, !0);
      },
      onPointerUp: Yn,
      onPointerLeave: Yn,
      children: /* @__PURE__ */ c.jsx(Df, { direction: "up" })
    }), /* @__PURE__ */ c.jsx($t, {
      ...J("control"),
      tabIndex: -1,
      "aria-hidden": !0,
      disabled: L || typeof re == "number" && Ie !== void 0 && re <= Ie || typeof re == "bigint" && _e !== void 0 && re <= _e,
      mod: { direction: "down" },
      onMouseDown: (le) => le.preventDefault(),
      onPointerDown: (le) => {
        lt(le, !1);
      },
      onPointerUp: Yn,
      onPointerLeave: Yn,
      children: /* @__PURE__ */ c.jsx(Df, { direction: "down" })
    })]
  });
  return /* @__PURE__ */ c.jsx(_t, {
    component: vC,
    allowNegative: _,
    className: wn(cl.root, n),
    size: z,
    ...se,
    inputMode: ye ? "numeric" : "decimal",
    readOnly: $,
    disabled: L,
    value: typeof re == "bigint" ? re.toString() : re,
    getInputRef: ze(ne, X),
    onValueChange: Zt,
    rightSection: g || $ || !(ye ? Pc(re, H) : Nc(re)) ? y : y || Vy,
    classNames: W,
    styles: ae,
    unstyled: s,
    __staticSelector: "NumberInput",
    decimalScale: ye ? 0 : x ? j : 0,
    onPaste: ct,
    onFocus: oa,
    onKeyDown: fn,
    onKeyDownCapture: na,
    rightSectionPointerEvents: P ?? (L ? "none" : void 0),
    rightSectionWidth: D ?? `var(--ni-right-section-width-${z || "sm"})`,
    allowLeadingZeros: E,
    allowedDecimalSeparators: V,
    onBlur: cc,
    attributes: Q,
    isAllowed: (le) => {
      if (!(!b || b(le))) return !1;
      if (w !== "strict") return !0;
      if (!ye) return kC(le.floatValue, Ie, be);
      if (le.value === "" || le.value === "-") return !0;
      const ge = ss(le.value);
      return ge === null ? !0 : (_e === void 0 || ge >= _e) && (Se === void 0 || ge <= Se);
    }
  });
});
Tr.classes = {
  ..._t.classes,
  ...cl
};
Tr.varsResolver = xg;
Tr.displayName = "@mantine/core/NumberInput";
const qu = p.createContext(null), Uu = xo(((e) => {
  const { value: t, defaultValue: n, onChange: o, size: r, wrapperProps: s, children: a, name: i, readOnly: l, disabled: u, ...f } = ee("RadioGroup", null, e), h = Rt(i), [d, m] = Ye({
    value: t,
    defaultValue: n,
    finalValue: "",
    onChange: o
  }), g = (y) => !l && m(typeof y == "string" ? y : y.currentTarget.value);
  return /* @__PURE__ */ c.jsx(qu, {
    value: {
      value: d,
      onChange: g,
      size: r,
      name: h,
      disabled: u
    },
    children: /* @__PURE__ */ c.jsx(zt.Wrapper, {
      size: r,
      ...s,
      ...f,
      labelElement: "div",
      __staticSelector: "RadioGroup",
      children: /* @__PURE__ */ c.jsx(Rm, {
        role: "radiogroup",
        children: a
      })
    })
  });
}));
Uu.classes = zt.Wrapper.classes;
Uu.displayName = "@mantine/core/RadioGroup";
var Sg = { card: "m_9dc8ae12" };
const jg = p.createContext(null), NC = { withBorder: !0 }, Cg = Fe((e, { radius: t }) => ({ card: { "--card-radius": xt(t) } })), Bi = fe((e) => {
  const t = ee("RadioCard", NC, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, checked: l, mod: u, withBorder: f, value: h, onClick: d, name: m, onKeyDown: g, attributes: y, ...b } = t, w = Pe({
    name: "RadioCard",
    classes: Sg,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: y,
    vars: i,
    varsResolver: Cg,
    rootSelector: "card"
  }), { dir: C } = ln(), x = p.use(qu), j = typeof l == "boolean" ? l : x?.value === h || !1, R = m || x?.name, A = (I) => {
    if (g?.(I), !!R && [
      "ArrowDown",
      "ArrowUp",
      "ArrowLeft",
      "ArrowRight"
    ].includes(I.nativeEvent.code)) {
      I.preventDefault();
      const k = Array.from(document.querySelectorAll(`[role="radio"][name="${R}"]`)), L = k.findIndex(($) => $ === I.target), P = L + 1 >= k.length ? 0 : L + 1, _ = L - 1 < 0 ? k.length - 1 : L - 1;
      I.nativeEvent.code === "ArrowDown" && (k[P].focus(), k[P].click()), I.nativeEvent.code === "ArrowUp" && (k[_].focus(), k[_].click()), I.nativeEvent.code === "ArrowLeft" && (k[C === "ltr" ? _ : P].focus(), k[C === "ltr" ? _ : P].click()), I.nativeEvent.code === "ArrowRight" && (k[C === "ltr" ? P : _].focus(), k[C === "ltr" ? P : _].click());
    }
  };
  return /* @__PURE__ */ c.jsx(jg, {
    value: { checked: j },
    children: /* @__PURE__ */ c.jsx($t, {
      mod: [{
        "with-border": f,
        checked: j
      }, u],
      ...w("card"),
      ...b,
      role: "radio",
      "aria-checked": j,
      name: R,
      onClick: (I) => {
        d?.(I), x?.onChange(h || "");
      },
      onKeyDown: A
    })
  });
});
Bi.displayName = "@mantine/core/RadioCard";
Bi.classes = Sg;
Bi.varsResolver = Cg;
var kg = {
  indicator: "m_717d7ff6",
  icon: "m_3e4da632",
  "indicator--outline": "m_2980836c"
};
const PC = { icon: zu }, Eg = Fe((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = Ho({
    color: n || e.primaryColor,
    theme: e
  }), l = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { indicator: {
    "--radio-size": Ue(o, "radio-size"),
    "--radio-radius": t === void 0 ? void 0 : xt(t),
    "--radio-color": s === "outline" ? l : it(n, e),
    "--radio-icon-size": typeof o == "number" ? `calc(${Ue(o, "radio-size")} * 0.4)` : Ue(o, "radio-icon-size"),
    "--radio-icon-color": r ? it(r, e) : zs(a, e) ? Vr({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), Vi = fe((e) => {
  const t = ee("RadioIndicator", PC, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, icon: l, radius: u, color: f, iconColor: h, autoContrast: d, checked: m, mod: g, variant: y, disabled: b, attributes: w, ...C } = t, x = Pe({
    name: "RadioIndicator",
    classes: kg,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: w,
    vars: i,
    varsResolver: Eg,
    rootSelector: "indicator"
  }), j = p.use(jg), R = typeof m == "boolean" ? m : j?.checked || !1;
  return /* @__PURE__ */ c.jsx(ie, {
    ...x("indicator", { variant: y }),
    variant: y,
    mod: [{
      checked: R,
      disabled: b
    }, g],
    ...C,
    children: /* @__PURE__ */ c.jsx(l, { ...x("icon") })
  });
});
Vi.displayName = "@mantine/core/RadioIndicator";
Vi.classes = kg;
Vi.varsResolver = Eg;
var Rg = {
  root: "m_f3f1af94",
  inner: "m_89c4f5e4",
  icon: "m_f3ed6b2b",
  radio: "m_8a3dbb89",
  "radio--outline": "m_1bfe9d39"
};
const TC = {
  labelPosition: "right",
  withErrorStyles: !0
}, Ng = Fe((e, { size: t, radius: n, color: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = Ho({
    color: o || e.primaryColor,
    theme: e
  }), l = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { root: {
    "--radio-size": Ue(t, "radio-size"),
    "--radio-radius": n === void 0 ? void 0 : xt(n),
    "--radio-color": s === "outline" ? l : it(o, e),
    "--radio-icon-color": r ? it(r, e) : zs(a, e) ? Vr({
      color: o,
      theme: e,
      autoContrast: a
    }) : void 0,
    "--radio-icon-size": Ue(t, "radio-icon-size")
  } };
}), vo = fe((e) => {
  const t = ee("Radio", TC, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, id: l, size: u, label: f, labelPosition: h, description: d, error: m, radius: g, color: y, variant: b, disabled: w, wrapperProps: C, icon: x = zu, rootRef: j, iconColor: R, onChange: A, mod: I, attributes: k, withErrorStyles: L, checked: P, ..._ } = t, $ = Pe({
    name: "Radio",
    classes: Rg,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: k,
    vars: i,
    varsResolver: Ng
  }), z = p.use(qu), D = z?.size ?? u, B = t.size ? u : D, { styleProps: M, rest: E } = Gp(_), T = Rt(l), O = [
    d ? `${T}-description` : void 0,
    m && typeof m != "boolean" ? `${T}-error` : void 0,
    E["aria-describedby"]
  ].filter(Boolean).join(" ") || void 0, V = z ? z.value === E.value : void 0, q = {
    checked: V ?? P,
    name: E.name ?? z?.name,
    onChange: (F) => {
      z?.onChange(F), A?.(F);
    },
    disabled: z?.disabled ?? w
  };
  return /* @__PURE__ */ c.jsx(Pu, {
    ...$("root"),
    __staticSelector: "Radio",
    __stylesApiProps: t,
    id: T,
    size: B,
    labelPosition: h,
    label: f,
    description: d,
    error: m,
    disabled: q.disabled,
    classNames: n,
    styles: s,
    unstyled: a,
    "data-checked": (V ?? P) || void 0,
    variant: b,
    ref: j,
    mod: I,
    attributes: k,
    ...M,
    ...C,
    children: /* @__PURE__ */ c.jsxs(ie, {
      ...$("inner"),
      mod: { "label-position": h },
      children: [/* @__PURE__ */ c.jsx(ie, {
        ...$("radio", {
          focusable: !0,
          variant: b
        }),
        ...E,
        ...q,
        component: "input",
        mod: {
          error: !!m,
          "with-error-styles": L
        },
        id: T,
        type: "radio",
        "aria-describedby": O
      }), /* @__PURE__ */ c.jsx(x, {
        ...$("icon"),
        "aria-hidden": !0
      })]
    })
  });
});
vo.classes = Rg;
vo.varsResolver = Ng;
vo.displayName = "@mantine/core/Radio";
vo.Group = Uu;
vo.Card = Bi;
vo.Indicator = Vi;
function MC({ offset: e, position: t, defaultOpened: n }) {
  const [o, r] = p.useState(n), s = p.useRef(null), { x: a, y: i, elements: l, refs: u, update: f, placement: h } = bi({
    placement: t,
    middleware: [su({
      crossAxis: !0,
      padding: 5,
      rootBoundary: "document"
    })]
  }), d = h.includes("right") ? e : t.includes("left") ? e * -1 : 0, m = h.includes("bottom") ? e : t.includes("top") ? e * -1 : 0, g = p.useCallback(({ clientX: y, clientY: b }) => {
    !Number.isFinite(y) || !Number.isFinite(b) || u.setPositionReference({ getBoundingClientRect() {
      return {
        width: 0,
        height: 0,
        x: y,
        y: b,
        left: y + d,
        top: b + m,
        right: y,
        bottom: b
      };
    } });
  }, [l.reference]);
  return p.useEffect(() => {
    if (u.floating.current) {
      const y = s.current;
      y.addEventListener("mousemove", g);
      const b = In(u.floating.current);
      return b.forEach((w) => {
        w.addEventListener("scroll", f);
      }), () => {
        y.removeEventListener("mousemove", g), b.forEach((w) => {
          w.removeEventListener("scroll", f);
        });
      };
    }
  }, [
    l.reference,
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
var Hi = {
  tooltip: "m_1b3c8819",
  arrow: "m_f898399f"
};
const AC = {
  refProp: "ref",
  withinPortal: !0,
  offset: 10,
  position: "right",
  zIndex: bo("popover")
}, Pg = Fe((e, { radius: t, color: n }) => ({ tooltip: {
  "--tooltip-radius": t === void 0 ? void 0 : xt(t),
  "--tooltip-bg": n ? it(n, e) : void 0,
  "--tooltip-color": n ? "var(--mantine-color-white)" : void 0
} })), Wi = fe((e) => {
  const t = ee("TooltipFloating", AC, e), { children: n, refProp: o, withinPortal: r, style: s, className: a, classNames: i, styles: l, unstyled: u, radius: f, color: h, label: d, offset: m, position: g, multiline: y, zIndex: b, disabled: w, defaultOpened: C, variant: x, vars: j, portalProps: R, attributes: A, ref: I, ...k } = t, L = En(), P = Pe({
    name: "TooltipFloating",
    props: t,
    classes: Hi,
    className: a,
    style: s,
    classNames: i,
    styles: l,
    unstyled: u,
    attributes: A,
    rootSelector: "tooltip",
    vars: j,
    varsResolver: Pg
  }), { handleMouseMove: _, x: $, y: z, opened: D, boundaryRef: B, floating: M, setOpened: E } = MC({
    offset: m,
    position: g,
    defaultOpened: C
  }), T = Hn(n);
  if (!T) throw new Error("[@mantine/core] Tooltip.Floating component children should be an element or a component that accepts ref, fragments, strings, numbers and other primitive values are not supported");
  const O = ze(B, ui(T), I), V = T.props, q = (U) => {
    V.onMouseEnter?.(U), _(U), E(!0);
  }, F = (U) => {
    V.onMouseLeave?.(U), E(!1);
  };
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [/* @__PURE__ */ c.jsx(Sr, {
    ...R,
    withinPortal: r,
    children: /* @__PURE__ */ c.jsx(ie, {
      ...k,
      ...P("tooltip", { style: {
        ...Ba(s, L),
        zIndex: b,
        display: !w && D ? "block" : "none",
        top: Number.isFinite(z) ? Math.round(z) : "",
        left: Number.isFinite($) ? Math.round($) : ""
      } }),
      variant: x,
      ref: M,
      mod: { multiline: y },
      children: d
    })
  }), p.cloneElement(T, {
    ...V,
    [o]: O,
    onMouseEnter: q,
    onMouseLeave: F
  })] });
});
Wi.classes = Hi;
Wi.varsResolver = Pg;
Wi.displayName = "@mantine/core/TooltipFloating";
const Tg = p.createContext({ withinGroup: !1 }), IC = {
  openDelay: 0,
  closeDelay: 0
};
function Ku(e) {
  const { openDelay: t, closeDelay: n, children: o } = ee("TooltipGroup", IC, e);
  return /* @__PURE__ */ c.jsx(Tg, {
    value: { withinGroup: !0 },
    children: /* @__PURE__ */ c.jsx(T0, {
      delay: {
        open: t,
        close: n
      },
      children: o
    })
  });
}
Ku.displayName = "@mantine/core/TooltipGroup";
Ku.extend = (e) => e;
function DC(e) {
  if (e === void 0) return {
    shift: !0,
    flip: !0
  };
  const t = { ...e };
  return e.shift === void 0 && (t.shift = !0), e.flip === void 0 && (t.flip = !0), t;
}
function LC(e) {
  const t = DC(e.middlewares), n = [Th(e.offset)];
  return t.shift && n.push(su(typeof t.shift == "boolean" ? { padding: 8 } : {
    padding: 8,
    ...t.shift
  })), t.flip && n.push(typeof t.flip == "boolean" ? nl() : nl(t.flip)), n.push(Mh({
    element: e.arrowRef,
    padding: e.arrowOffset
  })), t.inline ? n.push(typeof t.inline == "boolean" ? ls() : ls(t.inline)) : e.inline && n.push(ls()), n;
}
function OC(e) {
  const [t, n] = p.useState(e.defaultOpened), o = typeof e.opened == "boolean" ? e.opened : t, r = p.use(Tg).withinGroup, s = Rt(), a = p.useCallback((R) => {
    n(R), R && b(s);
  }, [s]), { x: i, y: l, context: u, refs: f, placement: h, middlewareData: { arrow: { x: d, y: m } = {} } } = bi({
    strategy: e.strategy,
    placement: e.position,
    open: o,
    onOpenChange: a,
    middleware: LC(e),
    whileElementsMounted: tl
  }), { delay: g, currentId: y, setCurrentId: b } = M0(u, { id: s }), { getReferenceProps: w, getFloatingProps: C } = Oh([
    Dh(u, {
      enabled: e.events?.hover,
      delay: r ? g : {
        open: e.openDelay,
        close: e.closeDelay
      },
      mouseOnly: !e.events?.touch,
      handleClose: e.interactive ? zh() : null
    }),
    $0(u, {
      enabled: e.events?.focus,
      visibleOnly: !0
    }),
    F0(u, { role: "tooltip" }),
    L0(u, { enabled: typeof e.opened > "u" })
  ]), x = p.useRef(h);
  Cr(() => {
    x.current !== h && (x.current = h, e.onPositionChange?.(h));
  }, [h]);
  const j = o && y && y !== s;
  return {
    x: i,
    y: l,
    arrowX: d,
    arrowY: m,
    reference: f.setReference,
    floating: f.setFloating,
    getFloatingProps: C,
    getReferenceProps: w,
    isGroupPhase: j,
    opened: o,
    placement: h
  };
}
const $C = {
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
  zIndex: bo("popover"),
  middlewares: {
    flip: !0,
    shift: !0,
    inline: !1
  }
}, Mg = Fe((e, { radius: t, color: n, variant: o, autoContrast: r }) => {
  const s = e.variantColorResolver({
    theme: e,
    color: n || e.primaryColor,
    autoContrast: r,
    variant: o || "filled"
  });
  return { tooltip: {
    "--tooltip-radius": t === void 0 ? void 0 : xt(t),
    "--tooltip-bg": n ? s.background : void 0,
    "--tooltip-color": n ? s.color : void 0
  } };
}), qo = fe((e) => {
  const t = ee("Tooltip", $C, e), { children: n, position: o, refProp: r, label: s, openDelay: a, closeDelay: i, onPositionChange: l, opened: u, defaultOpened: f, withinPortal: h, radius: d, color: m, classNames: g, styles: y, unstyled: b, style: w, className: C, withArrow: x, arrowSize: j, arrowOffset: R, arrowRadius: A, arrowPosition: I, offset: k, transitionProps: L, multiline: P, events: _, interactive: $, zIndex: z, disabled: D, onClick: B, onMouseEnter: M, onMouseLeave: E, inline: T, variant: O, keepMounted: V, vars: q, portalProps: F, mod: U, floatingStrategy: G, middlewares: Q, autoContrast: ne, attributes: se, target: H, ref: oe, ...J } = t, { dir: W } = ln(), ae = p.useRef(null), ue = OC({
    position: du(W, o),
    closeDelay: i,
    openDelay: a,
    onPositionChange: l,
    opened: u,
    defaultOpened: f,
    events: _,
    interactive: $,
    arrowRef: ae,
    arrowOffset: R,
    offset: typeof k == "number" ? k + (x ? j / 2 : 0) : k,
    inline: T,
    strategy: G,
    middlewares: Q
  });
  p.useEffect(() => {
    const be = H instanceof HTMLElement ? H : typeof H == "string" ? document.querySelector(H) : H?.current || null;
    be && ue.reference(be);
  }, [H, ue]);
  const ye = Pe({
    name: "Tooltip",
    props: t,
    classes: Hi,
    className: C,
    style: w,
    classNames: g,
    styles: y,
    unstyled: b,
    attributes: se,
    rootSelector: "tooltip",
    vars: q,
    varsResolver: Mg
  }), re = Hn(n);
  if (!H && !re) throw new Error("[@mantine/core] Tooltip component children should be an element or a component that accepts ref, fragments, strings, numbers and other primitive values are not supported");
  const Y = ye("tooltip"), K = $ && !D && !!ue.opened, X = I === "merge" && x ? Vh({
    position: ue.placement,
    dir: W
  }) : void 0;
  if (H) {
    const be = ff(L, {
      duration: 100,
      transition: "fade"
    });
    return /* @__PURE__ */ c.jsx(c.Fragment, { children: /* @__PURE__ */ c.jsx(Sr, {
      ...F,
      withinPortal: h,
      children: /* @__PURE__ */ c.jsx(kr, {
        ...be,
        keepMounted: V,
        mounted: !D && !!ue.opened,
        duration: ue.isGroupPhase ? 10 : be.duration,
        children: (je) => /* @__PURE__ */ c.jsxs(ie, {
          ...J,
          "data-fixed": G === "fixed" || void 0,
          variant: O,
          mod: [{
            multiline: P,
            interactive: K
          }, U],
          ...Y,
          ...ue.getFloatingProps({
            ref: ue.floating,
            className: Y.className,
            style: {
              ...Y.style,
              ...je,
              ...X,
              zIndex: z,
              top: ue.y ?? 0,
              left: ue.x ?? 0
            }
          }),
          children: [s, /* @__PURE__ */ c.jsx(Ua, {
            ref: ae,
            arrowX: ue.arrowX,
            arrowY: ue.arrowY,
            visible: x,
            position: ue.placement,
            arrowSize: j,
            arrowOffset: R,
            arrowRadius: A,
            arrowPosition: I,
            ...ye("arrow")
          })]
        })
      })
    }) });
  }
  const pe = re.props, ke = ze(ue.reference, ui(re), oe), Ie = ff(L, {
    duration: 100,
    transition: "fade"
  });
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [/* @__PURE__ */ c.jsx(Sr, {
    ...F,
    withinPortal: h,
    children: /* @__PURE__ */ c.jsx(kr, {
      ...Ie,
      keepMounted: V,
      mounted: !D && !!ue.opened,
      duration: ue.isGroupPhase ? 10 : Ie.duration,
      children: (be) => /* @__PURE__ */ c.jsxs(ie, {
        ...J,
        "data-fixed": G === "fixed" || void 0,
        variant: O,
        mod: [{
          multiline: P,
          interactive: K
        }, U],
        ...ue.getFloatingProps({
          ref: ue.floating,
          className: ye("tooltip").className,
          style: {
            ...ye("tooltip").style,
            ...be,
            ...X,
            zIndex: z,
            top: ue.y ?? 0,
            left: ue.x ?? 0
          }
        }),
        children: [s, /* @__PURE__ */ c.jsx(Ua, {
          ref: ae,
          arrowX: ue.arrowX,
          arrowY: ue.arrowY,
          visible: x,
          position: ue.placement,
          arrowSize: j,
          arrowOffset: R,
          arrowRadius: A,
          arrowPosition: I,
          ...ye("arrow")
        })]
      })
    })
  }), p.cloneElement(re, ue.getReferenceProps({
    onClick: B,
    onMouseEnter: M,
    onMouseLeave: E,
    onMouseMove: t.onMouseMove,
    onPointerDown: t.onPointerDown,
    onPointerEnter: t.onPointerEnter,
    ...pe,
    className: wn(C, pe.className),
    [r]: ke
  }))] });
});
qo.classes = Hi;
qo.varsResolver = Mg;
qo.displayName = "@mantine/core/Tooltip";
qo.Floating = Wi;
qo.Group = Ku;
var Ag = {
  root: "m_cf365364",
  indicator: "m_9e182ccd",
  label: "m_1738fcb2",
  input: "m_1714d588",
  control: "m_69686b9b",
  innerLabel: "m_78882f40"
};
const zC = { withItemsBorders: !0 }, Ig = Fe((e, { radius: t, color: n, transitionDuration: o, size: r, transitionTimingFunction: s }) => ({ root: {
  "--sc-radius": t === void 0 ? void 0 : xt(t),
  "--sc-color": n ? it(n, e) : void 0,
  "--sc-shadow": n ? void 0 : "var(--mantine-shadow-xs)",
  "--sc-transition-duration": o === void 0 ? void 0 : `${o}ms`,
  "--sc-transition-timing-function": s,
  "--sc-padding": Ue(r, "sc-padding"),
  "--sc-font-size": $a(r)
} })), _o = xo((e) => {
  const t = ee("SegmentedControl", zC, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, data: l, value: u, defaultValue: f, onChange: h, size: d, name: m, disabled: g, readOnly: y, fullWidth: b, orientation: w, radius: C, color: x, transitionDuration: j, transitionTimingFunction: R, variant: A, autoContrast: I, withItemsBorders: k, mod: L, attributes: P, ref: _, ...$ } = t, z = Pe({
    name: "SegmentedControl",
    props: t,
    classes: Ag,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: P,
    vars: i,
    varsResolver: Ig
  }), D = En(), B = l.map((J) => Hw(J) ? {
    label: `${J}`,
    value: J
  } : J), M = Lw(), [E, T] = p.useState(Od()), [O, V] = p.useState(null), [q, F] = p.useState({}), U = (J, W) => {
    J === null || q[W] === J || (q[W] = J, F({ ...q }));
  }, [G, Q] = Ye({
    value: u,
    defaultValue: f,
    finalValue: Array.isArray(l) ? B.find((J) => !J.disabled)?.value ?? l[0]?.value ?? null : null,
    onChange: h
  }), ne = Rt(m), se = B.map((J) => `${J.value}`), H = B.map((J) => /* @__PURE__ */ p.createElement(ie, {
    ...z("control"),
    mod: {
      active: G === J.value,
      orientation: w
    },
    key: `${J.value}`
  }, /* @__PURE__ */ p.createElement("input", {
    ...z("input"),
    disabled: g || J.disabled,
    type: "radio",
    name: ne,
    value: `${J.value}`,
    id: `${ne}-${J.value}`,
    checked: G === J.value,
    onChange: () => !y && Q(J.value),
    "data-focus-ring": D.focusRing,
    key: `${J.value}-input`
  }), /* @__PURE__ */ p.createElement(ie, {
    component: "label",
    ...z("label"),
    mod: {
      active: G === J.value && !(g || J.disabled),
      disabled: g || J.disabled,
      "read-only": y
    },
    htmlFor: `${ne}-${J.value}`,
    ref: (W) => U(W, `${J.value}`),
    __vars: { "--sc-label-color": x !== void 0 ? Vr({
      color: x,
      theme: D,
      autoContrast: I
    }) : void 0 },
    key: `${J.value}-label`
  }, /* @__PURE__ */ c.jsx("span", {
    ...z("innerLabel"),
    children: J.label
  })))), oe = ze(_, V);
  return _d(() => {
    T(Od());
  }, [l.length]), _d(() => {
    F((J) => {
      const W = {};
      return se.forEach((ae) => {
        ae in J && (W[ae] = J[ae]);
      }), Object.keys(W).length === Object.keys(J).length ? J : W;
    });
  }, [se]), l.length === 0 ? null : /* @__PURE__ */ c.jsxs(ie, {
    ...z("root"),
    variant: A,
    size: d,
    ref: oe,
    mod: [{
      "full-width": b,
      orientation: w,
      initialized: M,
      "with-items-borders": k
    }, L],
    ...$,
    role: "radiogroup",
    "data-disabled": g,
    children: [typeof G < "u" && /* @__PURE__ */ c.jsx(ji, {
      target: q[`${G}`],
      parent: O,
      component: "span",
      transitionDuration: "var(--sc-transition-duration)",
      ...z("indicator")
    }, E), H]
  });
});
_o.classes = Ag;
_o.varsResolver = Ig;
_o.displayName = "@mantine/core/SegmentedControl";
const FC = {
  size: "sm",
  withCheckIcon: !0,
  allowDeselect: !0,
  checkIconPosition: "left",
  openOnFocus: !0
}, mr = xo((e) => {
  const t = ee([
    "Input",
    "InputWrapper",
    "Select"
  ], FC, e), { classNames: n, styles: o, unstyled: r, vars: s, dropdownOpened: a, defaultDropdownOpened: i, onDropdownClose: l, onDropdownOpen: u, onFocus: f, onBlur: h, onClick: d, onChange: m, data: g, value: y, defaultValue: b, selectFirstOptionOnChange: w, selectFirstOptionOnDropdownOpen: C, onOptionSubmit: x, comboboxProps: j, readOnly: R, disabled: A, filter: I, limit: k, withScrollArea: L, maxDropdownHeight: P, floatingHeight: _, size: $, searchable: z, rightSection: D, checkIconPosition: B, withCheckIcon: M, withAlignedLabels: E, nothingFoundMessage: T, name: O, form: V, searchValue: q, defaultSearchValue: F, onSearchChange: U, allowDeselect: G, error: Q, rightSectionPointerEvents: ne, id: se, clearable: H, clearSectionMode: oe, clearButtonProps: J, hiddenInputProps: W, renderOption: ae, onClear: ue, autoComplete: ye, scrollAreaProps: re, __defaultRightSection: Y, __clearSection: K, __clearable: X, chevronColor: pe, autoSelectOnBlur: ke, openOnFocus: Ie, attributes: be, ...je } = t, Ee = p.useMemo(() => ym(g), [g]), _e = p.useRef({}), Se = p.useMemo(() => bm(Ee), [Ee]), Pt = Rt(se), [Le, Tt, Xo] = Ye({
    value: y,
    defaultValue: b,
    finalValue: null,
    onChange: m
  }), Zt = Le != null ? `${Le}` in Se ? Se[`${Le}`] : _e.current[`${Le}`] : void 0, Kn = Mw(Zt), [Qt, Go, Jo] = Ye({
    value: q,
    defaultValue: F,
    finalValue: Zt ? Zt.label : "",
    onChange: U
  }), ct = Eu({
    opened: a,
    defaultOpened: i,
    onDropdownOpen: () => {
      u?.(), C ? ct.selectFirstOption() : ct.updateSelectedOptionIndex("active", { scrollIntoView: !0 });
    },
    onDropdownClose: () => {
      l?.(), setTimeout(ct.resetSelectedOption, 0);
    }
  }), fn = (Ge) => {
    Go(Ge), ct.resetSelectedOption();
  }, { resolvedClassNames: na, resolvedStyles: oa } = Br({
    props: t,
    styles: o,
    classNames: n
  });
  p.useEffect(() => {
    w && ct.selectFirstOption();
  }, [w, Qt]), p.useEffect(() => {
    y === null && fn(""), y != null && Zt && (Kn?.value !== Zt.value || Kn?.label !== Zt.label) && fn(Zt.label);
  }, [y, Zt]), p.useEffect(() => {
    !Xo && !Jo && fn(Le != null ? `${Le}` in Se ? Se[`${Le}`]?.label : _e.current[`${Le}`]?.label || "" : "");
  }, [Se, Le]), p.useEffect(() => {
    Le && `${Le}` in Se && (_e.current[`${Le}`] = Se[`${Le}`]);
  }, [Se, Le]);
  const cc = /* @__PURE__ */ c.jsx(Re.ClearButton, {
    ...J,
    onClear: () => {
      Tt(null, null), fn(""), ue?.();
    }
  }), ra = H && Le != null && !A && !R;
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [/* @__PURE__ */ c.jsxs(Re, {
    store: ct,
    __staticSelector: "Select",
    classNames: na,
    styles: oa,
    unstyled: r,
    readOnly: R,
    size: $,
    attributes: be,
    floatingHeight: _,
    keepMounted: ke,
    onOptionSubmit: (Ge) => {
      x?.(Ge);
      const lt = G && `${Se[Ge].value}` == `${Le}` ? null : Se[Ge], Yn = lt ? lt.value : null;
      Yn !== Le && Tt(Yn, lt), !Xo && fn(Yn != null && lt?.label || ""), ct.closeDropdown();
    },
    ...j,
    children: [/* @__PURE__ */ c.jsx(Re.Target, {
      targetType: z ? "input" : "button",
      autoComplete: ye,
      withExpandedAttribute: !0,
      children: /* @__PURE__ */ c.jsx(_t, {
        id: Pt,
        __defaultRightSection: /* @__PURE__ */ c.jsx(Re.Chevron, {
          size: $,
          error: Q,
          unstyled: r,
          color: pe
        }),
        __clearSection: cc,
        __clearable: ra,
        __clearSectionMode: oe,
        rightSection: D,
        rightSectionPointerEvents: ne || "none",
        ...je,
        size: $,
        __staticSelector: "Select",
        disabled: A,
        readOnly: R || !z,
        value: Qt,
        onChange: (Ge) => {
          if (pj(Ge)) {
            if (!R) {
              const lt = Uj(Se, Ge.currentTarget.value);
              lt && `${lt.value}` != `${Le}` && (Tt(lt.value, lt), !Xo && fn(lt.label));
            }
            return;
          }
          fn(Ge.currentTarget.value), ct.openDropdown(), w && ct.selectFirstOption();
        },
        onFocus: (Ge) => {
          Ie && z && ct.openDropdown(), f?.(Ge);
        },
        onBlur: (Ge) => {
          ke && ct.clickSelectedOption(), ct.closeDropdown();
          const lt = Le != null && (`${Le}` in Se ? Se[`${Le}`] : _e.current[`${Le}`]);
          fn(lt && lt.label || ""), h?.(Ge);
        },
        onClick: (Ge) => {
          z ? ct.openDropdown() : ct.toggleDropdown(), d?.(Ge);
        },
        classNames: na,
        styles: oa,
        unstyled: r,
        pointer: !z,
        error: Q,
        attributes: be
      })
    }), /* @__PURE__ */ c.jsx(fj, {
      data: Ee,
      hidden: R || A,
      filter: I,
      search: Qt,
      limit: k,
      hiddenWhenEmpty: !T,
      withScrollArea: L,
      maxDropdownHeight: P,
      filterOptions: !!z && Zt?.label !== Qt,
      value: Le,
      checkIconPosition: B,
      withCheckIcon: M,
      withAlignedLabels: E,
      nothingFoundMessage: T,
      unstyled: r,
      labelId: je.label ? `${Pt}-label` : void 0,
      "aria-label": je.label ? void 0 : je["aria-label"],
      renderOption: ae,
      scrollAreaProps: re
    })]
  }), /* @__PURE__ */ c.jsx(Re.HiddenInput, {
    value: Le,
    name: O,
    form: V,
    disabled: A,
    ...W
  })] });
});
mr.classes = {
  ..._t.classes,
  ...Re.classes
};
mr.displayName = "@mantine/core/Select";
function Dg(e) {
  if (e !== void 0)
    return typeof e == "number" ? Oe(e) : e;
}
function _C({ spacing: e, verticalSpacing: t, cols: n, minColWidth: o, autoRows: r, selector: s }) {
  const a = En(), i = t === void 0 ? e : t, l = o !== void 0, u = Xl({
    "--sg-spacing-x": Lt(fr(e)),
    "--sg-spacing-y": Lt(fr(i)),
    "--sg-auto-rows": r,
    ...l ? { "--sg-min-col-width": Dg(o) } : { "--sg-cols": fr(n)?.toString() }
  }), f = va(a.breakpoints).reduce((d, m) => (d[m] || (d[m] = {}), typeof e == "object" && e[m] !== void 0 && (d[m]["--sg-spacing-x"] = Lt(e[m])), typeof i == "object" && i[m] !== void 0 && (d[m]["--sg-spacing-y"] = Lt(i[m])), !l && typeof n == "object" && n[m] !== void 0 && (d[m]["--sg-cols"] = n[m]), d), {}), h = hw(va(f), a.breakpoints).filter((d) => va(f[d.value]).length > 0).map((d) => ({
    query: `(min-width: ${a.breakpoints[d.value]})`,
    styles: f[d.value]
  }));
  return /* @__PURE__ */ c.jsx(Yl, {
    styles: u,
    media: h,
    selector: s
  });
}
function Mc(e) {
  return typeof e == "object" && e !== null ? va(e) : [];
}
function BC(e) {
  return e.sort((t, n) => Oa(t) - Oa(n));
}
function VC({ spacing: e, verticalSpacing: t, cols: n, minColWidth: o }) {
  return BC(Array.from(/* @__PURE__ */ new Set([
    ...Mc(e),
    ...Mc(t),
    ...o !== void 0 ? [] : Mc(n)
  ])));
}
function HC({ spacing: e, verticalSpacing: t, cols: n, minColWidth: o, autoRows: r, selector: s }) {
  const a = t === void 0 ? e : t, i = o !== void 0, l = Xl({
    "--sg-spacing-x": Lt(fr(e)),
    "--sg-spacing-y": Lt(fr(a)),
    "--sg-auto-rows": r,
    ...i ? { "--sg-min-col-width": Dg(o) } : { "--sg-cols": fr(n)?.toString() }
  }), u = VC({
    spacing: e,
    verticalSpacing: t,
    cols: n,
    minColWidth: o
  }), f = u.reduce((d, m) => (d[m] || (d[m] = {}), typeof e == "object" && e[m] !== void 0 && (d[m]["--sg-spacing-x"] = Lt(e[m])), typeof a == "object" && a[m] !== void 0 && (d[m]["--sg-spacing-y"] = Lt(a[m])), !i && typeof n == "object" && n[m] !== void 0 && (d[m]["--sg-cols"] = n[m]), d), {}), h = u.map((d) => ({
    query: `simple-grid (min-width: ${d})`,
    styles: f[d]
  }));
  return /* @__PURE__ */ c.jsx(Yl, {
    styles: l,
    container: h,
    selector: s
  });
}
var Lg = {
  container: "m_925c2d2c",
  root: "m_2415a157"
};
const WC = {
  cols: 1,
  spacing: "md",
  type: "media"
}, Ln = fe((e) => {
  const t = ee("SimpleGrid", WC, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, cols: l, verticalSpacing: u, spacing: f, type: h, minColWidth: d, autoFlow: m, autoRows: g, attributes: y, ...b } = t, w = Pe({
    name: "SimpleGrid",
    classes: Lg,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: y,
    vars: i
  }), C = Xp(), x = d !== void 0 ? m || "auto-fill" : void 0;
  return h === "container" ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [/* @__PURE__ */ c.jsx(HC, {
    ...t,
    selector: `.${C}`
  }), /* @__PURE__ */ c.jsx("div", {
    ...w("container"),
    children: /* @__PURE__ */ c.jsx(ie, {
      ...w("root", { className: C }),
      ...b,
      "data-auto-cols": x
    })
  })] }) : /* @__PURE__ */ c.jsxs(c.Fragment, { children: [/* @__PURE__ */ c.jsx(_C, {
    ...t,
    selector: `.${C}`
  }), /* @__PURE__ */ c.jsx(ie, {
    ...w("root", { className: C }),
    ...b,
    "data-auto-cols": x
  })] });
});
Ln.classes = Lg;
Ln.displayName = "@mantine/core/SimpleGrid";
const [qC, UC] = cn("Table component was not found in the tree");
var Hs = {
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
function KC(e, t) {
  if (!t) return;
  const n = {};
  return t.columnBorder && e.withColumnBorders && (n["data-with-column-border"] = !0), t.rowBorder && e.withRowBorders && (n["data-with-row-border"] = !0), t.striped && e.striped && (n["data-striped"] = e.striped), t.highlightOnHover && e.highlightOnHover && (n["data-hover"] = !0), t.captionSide && e.captionSide && (n["data-side"] = e.captionSide), t.stickyHeader && e.stickyHeader && (n["data-sticky"] = !0), n;
}
function Uo(e, t) {
  const n = `Table${e.charAt(0).toUpperCase()}${e.slice(1)}`, o = fe((r) => {
    const s = ee(n, {}, r), { classNames: a, className: i, style: l, styles: u, ...f } = s, h = UC();
    return /* @__PURE__ */ c.jsx(ie, {
      component: e,
      ...KC(h, t),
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
  return o.displayName = `@mantine/core/${n}`, o.classes = Hs, o;
}
const ul = Uo("th", { columnBorder: !0 }), Og = Uo("td", { columnBorder: !0 }), Ea = Uo("tr", {
  rowBorder: !0,
  striped: !0,
  highlightOnHover: !0
}), $g = Uo("thead", { stickyHeader: !0 }), zg = Uo("tbody"), Fg = Uo("tfoot"), _g = Uo("caption", { captionSide: !0 }), YC = { type: "scrollarea" }, Bg = Fe((e, { minWidth: t, maxHeight: n, type: o }) => ({ scrollContainer: {
  "--table-min-width": Oe(t),
  "--table-max-height": Oe(n),
  "--table-overflow": o === "native" ? "auto" : void 0
} })), qi = fe((e) => {
  const t = ee("TableScrollContainer", YC, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, children: l, minWidth: u, maxHeight: f, type: h, scrollAreaProps: d, attributes: m, ...g } = t, y = Pe({
    name: "TableScrollContainer",
    classes: Hs,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: m,
    vars: i,
    varsResolver: Bg,
    rootSelector: "scrollContainer"
  });
  return /* @__PURE__ */ c.jsx(ie, {
    component: h === "scrollarea" ? Rn : "div",
    ...h === "scrollarea" ? f ? {
      offsetScrollbars: "xy",
      ...d
    } : {
      offsetScrollbars: "x",
      ...d
    } : {},
    ...y("scrollContainer"),
    ...g,
    children: /* @__PURE__ */ c.jsx("div", {
      ...y("scrollContainerInner"),
      children: l
    })
  });
});
qi.classes = Hs;
qi.varsResolver = Bg;
qi.displayName = "@mantine/core/TableScrollContainer";
function Yu({ data: e }) {
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    e.caption && /* @__PURE__ */ c.jsx(_g, { children: e.caption }),
    e.head && /* @__PURE__ */ c.jsx($g, { children: /* @__PURE__ */ c.jsx(Ea, { children: e.head.map((t, n) => /* @__PURE__ */ c.jsx(ul, { children: t }, n)) }) }),
    e.body && /* @__PURE__ */ c.jsx(zg, { children: e.body.map((t, n) => /* @__PURE__ */ c.jsx(Ea, { children: t.map((o, r) => /* @__PURE__ */ c.jsx(Og, { children: o }, r)) }, n)) }),
    e.foot && /* @__PURE__ */ c.jsx(Fg, { children: /* @__PURE__ */ c.jsx(Ea, { children: e.foot.map((t, n) => /* @__PURE__ */ c.jsx(ul, { children: t }, n)) }) })
  ] });
}
Yu.displayName = "@mantine/core/TableDataRenderer";
const XC = {
  withRowBorders: !0,
  verticalSpacing: 7
}, Vg = Fe((e, { layout: t, captionSide: n, horizontalSpacing: o, verticalSpacing: r, borderColor: s, stripedColor: a, highlightOnHoverColor: i, striped: l, highlightOnHover: u, stickyHeaderOffset: f, stickyHeader: h }) => ({ table: {
  "--table-layout": t,
  "--table-caption-side": n,
  "--table-horizontal-spacing": Lt(o),
  "--table-vertical-spacing": Lt(r),
  "--table-border-color": s ? it(s, e) : void 0,
  "--table-striped-color": l && a ? it(a, e) : void 0,
  "--table-highlight-on-hover-color": u && i ? it(i, e) : void 0,
  "--table-sticky-header-offset": h ? Oe(f) : void 0
} })), pt = fe((e) => {
  const t = ee("Table", XC, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, horizontalSpacing: l, verticalSpacing: u, captionSide: f, stripedColor: h, highlightOnHoverColor: d, striped: m, highlightOnHover: g, withColumnBorders: y, withRowBorders: b, withTableBorder: w, borderColor: C, layout: x, data: j, children: R, stickyHeader: A, stickyHeaderOffset: I, mod: k, tabularNums: L, attributes: P, ..._ } = t, $ = Pe({
    name: "Table",
    props: t,
    className: o,
    style: r,
    classes: Hs,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: P,
    rootSelector: "table",
    vars: i,
    varsResolver: Vg,
    stable: !0
  }), z = m === !0 ? "odd" : m || void 0, D = f || "bottom", B = p.useMemo(() => ({
    getStyles: $,
    stickyHeader: A,
    striped: z,
    highlightOnHover: g,
    withColumnBorders: y,
    withRowBorders: b,
    captionSide: D
  }), [
    $,
    A,
    z,
    g,
    y,
    b,
    D
  ]);
  return /* @__PURE__ */ c.jsx(qC, {
    value: B,
    children: /* @__PURE__ */ c.jsx(ie, {
      component: "table",
      mod: [{
        withTableBorder: w,
        tabularNums: L
      }, k],
      ...$("table"),
      ..._,
      children: R || !!j && /* @__PURE__ */ c.jsx(Yu, { data: j })
    })
  });
});
pt.classes = Hs;
pt.varsResolver = Vg;
pt.displayName = "@mantine/core/Table";
pt.Td = Og;
pt.Th = ul;
pt.Tr = Ea;
pt.Thead = $g;
pt.Tbody = zg;
pt.Tfoot = Fg;
pt.Caption = _g;
pt.ScrollContainer = qi;
pt.DataRenderer = Yu;
const [GC, Xu] = cn("Tabs component was not found in the tree");
var Ws = {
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
const Gu = fe((e) => {
  const t = ee("TabsList", null, e), { children: n, className: o, grow: r, justify: s, classNames: a, styles: i, style: l, mod: u, ...f } = t, h = Xu();
  return /* @__PURE__ */ c.jsx(ie, {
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
Gu.classes = Ws;
Gu.displayName = "@mantine/core/TabsList";
const Ju = fe((e) => {
  const t = ee("TabsPanel", null, e), { children: n, className: o, value: r, classNames: s, styles: a, style: i, mod: l, keepMounted: u, ...f } = t, h = Ul(), d = Xu();
  p.useEffect(() => (d.setMountedPanel(r, !0), () => {
    d.setMountedPanel(r, !1);
  }), [r]);
  const m = d.value === r, g = d.keepMounted || u, y = d.keepMountedMode !== "display-none", b = g && y && h !== "test" ? /* @__PURE__ */ c.jsx(p.Activity, {
    mode: m ? "visible" : "hidden",
    children: n
  }) : g || m ? n : null;
  return /* @__PURE__ */ c.jsx(ie, {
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
    children: b
  });
});
Ju.classes = Ws;
Ju.displayName = "@mantine/core/TabsPanel";
const Zu = fe((e) => {
  const t = ee("TabsTab", null, e), { className: n, children: o, rightSection: r, leftSection: s, value: a, onClick: i, onKeyDown: l, disabled: u, color: f, style: h, classNames: d, styles: m, vars: g, mod: y, tabIndex: b, ...w } = t, C = En(), { dir: x } = ln(), j = Xu(), R = a === j.value, A = (k) => {
    j.onChange(j.allowTabDeactivation && a === j.value ? null : a), i?.(k);
  }, I = {
    classNames: d,
    styles: m,
    props: t
  };
  return /* @__PURE__ */ c.jsxs($t, {
    ...j.getStyles("tab", {
      className: n,
      style: h,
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
    }, y],
    role: "tab",
    id: j.getTabId(a),
    "aria-selected": R,
    tabIndex: b !== void 0 ? b : R || j.value === null ? 0 : -1,
    "aria-controls": j.mountedPanels.current.has(a) ? j.getPanelId(a) : void 0,
    onClick: A,
    __vars: { "--tabs-color": f ? it(f, C) : void 0 },
    onKeyDown: $s({
      siblingSelector: '[role="tab"]',
      parentSelector: '[role="tablist"]',
      activateOnFocus: j.activateTabWithKeyboard,
      loop: j.loop,
      orientation: j.orientation || "horizontal",
      dir: x,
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
Zu.classes = Ws;
Zu.displayName = "@mantine/core/TabsTab";
const $f = "Tabs.Tab or Tabs.Panel component was rendered with invalid value or without value", JC = {
  keepMounted: !0,
  keepMountedMode: "activity",
  orientation: "horizontal",
  loop: !0,
  activateTabWithKeyboard: !0,
  variant: "default",
  placement: "left"
}, Hg = Fe((e, { radius: t, color: n, autoContrast: o }) => ({ root: {
  "--tabs-radius": xt(t),
  "--tabs-color": it(n, e),
  "--tabs-text-color": zs(o, e) ? Vr({
    color: n,
    theme: e,
    autoContrast: o
  }) : void 0
} })), dt = fe((e) => {
  const t = ee("Tabs", JC, e), { defaultValue: n, value: o, onChange: r, orientation: s, children: a, loop: i, id: l, activateTabWithKeyboard: u, allowTabDeactivation: f, variant: h, color: d, radius: m, inverted: g, placement: y, keepMounted: b, keepMountedMode: w, classNames: C, styles: x, unstyled: j, className: R, style: A, vars: I, autoContrast: k, mod: L, attributes: P, ..._ } = t, $ = Rt(l), z = p.useRef(/* @__PURE__ */ new Set()), D = Ew(), B = p.useCallback((O, V) => {
    const q = z.current;
    V && !q.has(O) ? (q.add(O), D()) : !V && q.has(O) && (q.delete(O), D());
  }, []), [M, E] = Ye({
    value: o,
    defaultValue: n,
    finalValue: null,
    onChange: r
  }), T = Pe({
    name: "Tabs",
    props: t,
    classes: Ws,
    className: R,
    style: A,
    classNames: C,
    styles: x,
    unstyled: j,
    attributes: P,
    vars: I,
    varsResolver: Hg
  });
  return /* @__PURE__ */ c.jsx(GC, {
    value: {
      placement: y,
      value: M,
      orientation: s,
      id: $,
      loop: i,
      activateTabWithKeyboard: u,
      getTabId: za(`${$}-tab`, $f),
      getPanelId: za(`${$}-panel`, $f),
      onChange: E,
      allowTabDeactivation: f,
      variant: h,
      color: d,
      radius: m,
      inverted: g,
      keepMounted: b,
      keepMountedMode: w,
      unstyled: j,
      getStyles: T,
      mountedPanels: z,
      setMountedPanel: B
    },
    children: /* @__PURE__ */ c.jsx(ie, {
      id: $,
      variant: h,
      mod: [{
        orientation: s,
        inverted: s === "horizontal" && g,
        placement: s === "vertical" && y
      }, L],
      ...T("root"),
      ..._,
      children: a
    })
  });
});
dt.classes = Ws;
dt.varsResolver = Hg;
dt.displayName = "@mantine/core/Tabs";
dt.Tab = Zu;
dt.Panel = Ju;
dt.List = Gu;
const Je = fe((e) => {
  const t = ee([
    "Input",
    "InputWrapper",
    "TextInput"
  ], null, e);
  return /* @__PURE__ */ c.jsx(_t, {
    component: "input",
    ...t,
    __staticSelector: "TextInput"
  });
});
Je.classes = _t.classes;
Je.displayName = "@mantine/core/TextInput";
function ys(e, t) {
  for (const n of t) {
    if (n.value === e) return n;
    if (Array.isArray(n.children)) {
      const o = ys(e, n.children);
      if (o) return o;
    }
  }
  return null;
}
function Ka(e, t, n = []) {
  const o = ys(e, t);
  return o ? !Array.isArray(o.children) || o.children.length === 0 ? [o.value] : (o.children.forEach((r) => {
    Array.isArray(r.children) && r.children.length > 0 ? Ka(r.value, t, n) : n.push(r.value);
  }), n) : n;
}
function Wg(e) {
  return e.reduce((t, n) => (Array.isArray(n.children) && n.children.length > 0 ? t.push(...Wg(n.children)) : t.push(n.value), t), []);
}
function Ui(e, t, n = []) {
  const o = [];
  for (const r of e) if (Array.isArray(r.children) && r.children.length > 0) {
    const s = Ui(r.children, t, n);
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
function ZC(e, t, n) {
  return n.length === 0 ? !1 : n.includes(e) ? !0 : Ui(t, n).result.some((o) => o.value === e && o.checked);
}
const QC = ah(ZC);
function ek(e, t, n) {
  return n.length === 0 ? !1 : Ui(t, n).result.some((o) => o.value === e && o.indeterminate);
}
const tk = ah(ek);
function qg(e, t, n, o = {}) {
  return t.forEach((r) => {
    o[r.value] = r.value in e ? e[r.value] : r.value === n, Array.isArray(r.children) && qg(e, r.children, n, o);
  }), o;
}
function nk(e, t, n) {
  if (n) return e;
  const o = [];
  return e.forEach((r) => o.push(...Ka(r, t))), Array.from(new Set(o));
}
function Ug(e) {
  const t = [];
  for (const n of e)
    t.push(n.value), Array.isArray(n.children) && n.children.length > 0 && t.push(...Ug(n.children));
  return t;
}
function Kg({ initialSelectedState: e = [], expandedState: t, initialCheckedState: n = [], checkedState: o, initialExpandedState: r = {}, selectedState: s, multiple: a = !1, onNodeCollapse: i, onNodeExpand: l, onCheckedStateChange: u, onSelectedStateChange: f, onExpandedStateChange: h, onLoadChildren: d, checkStrictly: m = !1 } = {}) {
  const [g, y] = p.useState([]), [b, w] = Ye({
    value: t,
    defaultValue: r,
    finalValue: {},
    onChange: h
  }), [C, x] = Ye({
    value: s,
    defaultValue: e,
    finalValue: [],
    onChange: f
  }), [j, R] = Ye({
    value: o,
    defaultValue: n,
    finalValue: [],
    onChange: u
  }), [A, I] = p.useState(null), k = p.useRef(/* @__PURE__ */ new Set()), L = p.useRef(/* @__PURE__ */ new Set()), [P, _] = p.useState([]), [$, z] = p.useState({}), D = p.useCallback((Y) => {
    w(qg(b, Y, C)), R(nk(j, Y, m)), y(Y);
  }, [
    C,
    j,
    b,
    m
  ]), B = p.useCallback(async (Y) => {
    if (d && !(k.current.has(Y) || L.current.has(Y))) {
      k.current.add(Y), _(Array.from(k.current)), z((K) => {
        if (!(Y in K)) return K;
        const X = { ...K };
        return delete X[Y], X;
      });
      try {
        await d(Y), L.current.add(Y);
      } catch (K) {
        const X = K instanceof Error ? K : new Error(String(K));
        z((pe) => ({
          ...pe,
          [Y]: X
        }));
      } finally {
        k.current.delete(Y), _(Array.from(k.current));
      }
    }
  }, [d]), M = p.useCallback((Y) => {
    if (!d) return;
    const K = ys(Y, g);
    K && K.hasChildren && !Array.isArray(K.children) && B(Y);
  }, [
    d,
    g,
    B
  ]), E = p.useCallback((Y) => {
    const K = {
      ...b,
      [Y]: !b[Y]
    };
    K[Y] ? l?.(Y) : i?.(Y), K[Y] && M(Y), w(K);
  }, [
    i,
    l,
    b,
    M
  ]), T = p.useCallback((Y) => {
    b[Y] !== !1 && i?.(Y), w({
      ...b,
      [Y]: !1
    });
  }, [i, b]), O = p.useCallback((Y) => {
    b[Y] !== !0 && l?.(Y), M(Y), w({
      ...b,
      [Y]: !0
    });
  }, [
    l,
    b,
    M
  ]), V = p.useCallback(() => {
    const Y = { ...b };
    Object.keys(Y).forEach((K) => {
      Y[K] = !0, M(K);
    }), w(Y);
  }, [b, M]), q = p.useCallback(() => {
    const Y = { ...b };
    Object.keys(Y).forEach((K) => {
      Y[K] = !1;
    }), w(Y);
  }, [b]), F = p.useCallback((Y) => {
    if (!a)
      return C.includes(Y) ? (I(null), []) : (I(Y), [Y]);
    if (C.includes(Y))
      return I(null), C.filter((K) => K !== Y);
    I(Y), x([...C, Y]);
  }, [C]), U = p.useCallback((Y) => {
    I(Y), x(a ? C.includes(Y) ? C : [...C, Y] : [Y]);
  }, [C]), G = p.useCallback((Y) => {
    A === Y && I(null), x(C.filter((K) => K !== Y));
  }, [C]), Q = p.useCallback(() => {
    x([]), I(null);
  }, []), ne = p.useCallback((Y) => {
    if (m)
      j.includes(Y) || R([...j, Y]);
    else {
      const K = Ka(Y, g);
      R(Array.from(/* @__PURE__ */ new Set([...j, ...K])));
    }
  }, [
    g,
    j,
    m
  ]), se = p.useCallback((Y) => {
    if (m) R(j.filter((K) => K !== Y));
    else {
      const K = Ka(Y, g);
      R(j.filter((X) => !K.includes(X)));
    }
  }, [
    g,
    j,
    m
  ]), H = p.useCallback(() => {
    R(m ? Ug(g) : Wg(g));
  }, [g, m]), oe = p.useCallback(() => {
    R([]);
  }, []), J = p.useCallback(() => m ? j.map((Y) => {
    const K = ys(Y, g);
    return {
      checked: !0,
      indeterminate: !1,
      value: Y,
      hasChildren: K ? Array.isArray(K.children) && K.children.length > 0 || !!K.hasChildren : !1
    };
  }) : Ui(g, j).result, [
    m,
    j,
    g
  ]), W = p.useCallback((Y) => m ? j.includes(Y) : QC(Y, g, j), [
    m,
    j,
    g
  ]), ae = p.useCallback((Y) => m ? !1 : tk(Y, g, j), [
    m,
    j,
    g
  ]), ue = p.useCallback((Y) => P.includes(Y), [P]), ye = p.useCallback((Y) => $[Y] || null, [$]), re = p.useCallback((Y) => {
    L.current.delete(Y), z((K) => {
      if (!(Y in K)) return K;
      const X = { ...K };
      return delete X[Y], X;
    });
  }, []);
  return p.useMemo(() => ({
    checkStrictly: m,
    multiple: a,
    expandedState: b,
    selectedState: C,
    checkedState: j,
    anchorNode: A,
    initialize: D,
    toggleExpanded: E,
    collapse: T,
    expand: O,
    expandAllNodes: V,
    collapseAllNodes: q,
    setExpandedState: w,
    checkNode: ne,
    uncheckNode: se,
    checkAllNodes: H,
    uncheckAllNodes: oe,
    setCheckedState: R,
    toggleSelected: F,
    select: U,
    deselect: G,
    clearSelected: Q,
    setSelectedState: x,
    getCheckedNodes: J,
    isNodeChecked: W,
    isNodeIndeterminate: ae,
    isNodeLoading: ue,
    getNodeLoadError: ye,
    loadNode: B,
    invalidateNode: re
  }), [
    m,
    a,
    b,
    C,
    j,
    A,
    D,
    E,
    T,
    O,
    V,
    q,
    w,
    ne,
    se,
    H,
    oe,
    R,
    F,
    U,
    G,
    Q,
    x,
    J,
    W,
    ae,
    ue,
    ye,
    B,
    re
  ]);
}
function ok(e, t, n) {
  const o = ys(t, e);
  if (!o || !o.children) return !1;
  function r(s) {
    for (const a of s)
      if (a.value === n || a.children && r(a.children)) return !0;
    return !1;
  }
  return r(o.children);
}
function rk(e, t, n, o) {
  const r = t.getBoundingClientRect(), s = e.clientY - r.top, a = r.height;
  return n ? o ? s < a * 0.5 ? "before" : "inside" : s < a * 0.25 ? "before" : s > a * 0.75 ? "after" : "inside" : s < a * 0.5 ? "before" : "after";
}
const sk = {
  elementProps: {},
  dragHandleProps: void 0
};
function ak({ nodeValue: e, hasChildren: t, isExpanded: n, data: o, onDragDrop: r, dragStateRef: s, allowDrop: a, withDragHandle: i }) {
  const [l, u] = p.useState(!1);
  return p.useEffect(() => {
    if (!i || !l) return;
    const y = () => u(!1);
    return window.addEventListener("mouseup", y), () => window.removeEventListener("mouseup", y);
  }, [i, l]), r ? {
    elementProps: {
      draggable: i ? l : !0,
      onDragStart: (y) => {
        if (i && !l) return;
        y.stopPropagation(), y.dataTransfer.effectAllowed = "move", y.dataTransfer.setData("text/plain", e), s.current.draggedValue = e;
        const b = y.currentTarget, w = b.closest("[role=treeitem]");
        w && w.setAttribute("data-dragging", "true"), requestAnimationFrame(() => {
          b.setAttribute("data-dragging", "true");
        });
      },
      onDragOver: (y) => {
        const b = s.current.draggedValue;
        if (!b || b === e || ok(o, b, e)) return;
        const w = y.currentTarget, C = rk(y, w, t, n);
        if (a && !a({
          draggedNode: b,
          targetNode: e,
          position: C
        })) {
          const j = s.current.currentDropTarget;
          j && j !== w && j.removeAttribute("data-drag-over"), w.removeAttribute("data-drag-over"), s.current.currentDropTarget = null;
          return;
        }
        y.preventDefault(), y.stopPropagation(), y.dataTransfer.dropEffect = "move";
        const x = s.current.currentDropTarget;
        x && x !== w && x.removeAttribute("data-drag-over"), w.setAttribute("data-drag-over", C), s.current.currentDropTarget = w;
      },
      onDragLeave: (y) => {
        const b = y.currentTarget, w = y.relatedTarget;
        w && b.contains(w) || (b.removeAttribute("data-drag-over"), s.current.currentDropTarget === b && (s.current.currentDropTarget = null));
      },
      onDrop: (y) => {
        y.preventDefault(), y.stopPropagation();
        const b = y.currentTarget, w = b.getAttribute("data-drag-over");
        b.removeAttribute("data-drag-over");
        const C = s.current.draggedValue;
        if (C && w && C !== e) {
          const x = {
            draggedNode: C,
            targetNode: e,
            position: w
          };
          (!a || a(x)) && r(x);
        }
        s.current.draggedValue = null, s.current.currentDropTarget = null;
      },
      onDragEnd: (y) => {
        const b = y.currentTarget;
        b.removeAttribute("data-dragging");
        const w = b.closest("[role=treeitem]");
        w && w.removeAttribute("data-dragging");
        const C = s.current.currentDropTarget;
        C && C.removeAttribute("data-drag-over"), s.current.draggedValue = null, s.current.currentDropTarget = null, i && u(!1);
      }
    },
    dragHandleProps: i ? { onMouseDown: () => u(!0) } : void 0
  } : sk;
}
function zf(e, t, n) {
  if (!e || !t) return [];
  const o = n.indexOf(e), r = n.indexOf(t), s = Math.min(o, r), a = Math.max(o, r);
  return n.slice(s, a + 1);
}
function ik(e, t) {
  for (let n = e; n && n !== t; ) {
    if (n.style.display === "none") return !1;
    n = n.parentElement;
  }
  return !0;
}
function Qu({ node: e, getStyles: t, rootIndex: n, controller: o, expandOnClick: r, selectOnClick: s, isSubtree: a, level: i = 1, renderNode: l, flatValues: u, allowRangeSelection: f, expandOnSpace: h, checkOnSpace: d, keepMounted: m, onDragDrop: g, allowDrop: y, withDragHandle: b, dragStateRef: w, data: C }) {
  const x = p.useRef(null), j = Array.isArray(e.children) && e.children.length > 0, R = !!e.hasChildren && !j, A = j || R, I = o.isNodeLoading(e.value), k = o.getNodeLoadError(e.value), L = o.expandedState[e.value] || !1, P = (e.children || []).map((T) => /* @__PURE__ */ c.jsx(Qu, {
    node: T,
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
    allowDrop: y,
    withDragHandle: b,
    dragStateRef: w,
    data: C
  }, T.value)), { elementProps: _, dragHandleProps: $ } = ak({
    nodeValue: e.value,
    hasChildren: A,
    isExpanded: L,
    data: C,
    onDragDrop: g,
    dragStateRef: w,
    allowDrop: y,
    withDragHandle: b
  }), z = (T) => {
    if (T.nativeEvent.code === "ArrowRight")
      if (T.stopPropagation(), T.preventDefault(), L) {
        const O = T.currentTarget.querySelector("[role=treeitem]");
        O?.setAttribute("data-focus-ring", "true"), O?.focus();
      } else o.expand(e.value);
    if (T.nativeEvent.code === "ArrowLeft") {
      if (T.stopPropagation(), T.preventDefault(), L && A) o.collapse(e.value);
      else if (a) {
        const O = Er(T.currentTarget, "[role=treeitem]");
        O?.setAttribute("data-focus-ring", "true"), O?.focus();
      }
    }
    if (T.nativeEvent.code === "ArrowDown" || T.nativeEvent.code === "ArrowUp") {
      const O = Er(T.currentTarget, "[data-tree-root]");
      if (!O) return;
      T.stopPropagation(), T.preventDefault();
      const V = Array.from(O.querySelectorAll("[role=treeitem]")).filter((G) => ik(G, O)), q = V.indexOf(T.currentTarget);
      if (q === -1) return;
      const F = T.nativeEvent.code === "ArrowDown" ? q + 1 : q - 1, U = V[F];
      if (U?.setAttribute("data-focus-ring", "true"), U?.focus(), T.shiftKey) {
        const G = V[F];
        G && o.setSelectedState(zf(o.anchorNode, G.dataset.value, u));
      }
    }
    T.nativeEvent.code === "Space" && (h && (T.stopPropagation(), T.preventDefault(), o.toggleExpanded(e.value)), d && (T.stopPropagation(), T.preventDefault(), o.isNodeChecked(e.value) ? o.uncheckNode(e.value) : o.checkNode(e.value)));
  }, D = (T) => {
    T.stopPropagation(), f && T.shiftKey && o.anchorNode ? (o.setSelectedState(zf(o.anchorNode, e.value, u)), x.current?.focus()) : (r && o.toggleExpanded(e.value), s && o.select(e.value), x.current?.focus());
  }, B = o.selectedState.includes(e.value), M = {
    ...t("label"),
    onClick: D,
    "data-selected": B || void 0,
    "data-value": e.value,
    ..._
  }, E = L && I && P.length === 0;
  return /* @__PURE__ */ c.jsxs("li", {
    ...t("node", { style: { "--label-offset": `calc(var(--level-offset) * ${i - 1})` } }),
    role: "treeitem",
    "aria-selected": B,
    "data-value": e.value,
    "data-selected": B || void 0,
    "data-level": i,
    tabIndex: n === 0 ? 0 : -1,
    onKeyDown: z,
    onBlur: (T) => {
      T.currentTarget.contains(T.relatedTarget) || T.currentTarget.removeAttribute("data-focus-ring");
    },
    ref: x,
    children: [
      typeof l == "function" ? l({
        node: e,
        level: i,
        selected: B,
        isRoot: i === 1,
        tree: o,
        expanded: L,
        hasChildren: A,
        isLoading: I,
        loadError: k,
        elementProps: M,
        dragHandleProps: $
      }) : /* @__PURE__ */ c.jsx("div", {
        ...M,
        children: e.label
      }),
      E && /* @__PURE__ */ c.jsx(ie, {
        component: "ul",
        role: "group",
        ...t("subtree"),
        "data-level": i,
        children: /* @__PURE__ */ c.jsx("li", {
          ...t("node", { style: { "--label-offset": `calc(var(--level-offset) * ${i})` } }),
          children: /* @__PURE__ */ c.jsx("div", {
            ...t("label"),
            children: /* @__PURE__ */ c.jsx(Jp, {
              size: 16,
              style: { marginInlineStart: 4 }
            })
          })
        })
      }),
      m && P.length > 0 ? /* @__PURE__ */ c.jsx(p.Activity, {
        mode: L ? "visible" : "hidden",
        children: /* @__PURE__ */ c.jsx(ie, {
          component: "ul",
          role: "group",
          ...t("subtree"),
          "data-level": i,
          children: P
        })
      }) : L && P.length > 0 && /* @__PURE__ */ c.jsx(ie, {
        component: "ul",
        role: "group",
        ...t("subtree"),
        "data-level": i,
        children: P
      })
    ]
  });
}
Qu.displayName = "@mantine/core/TreeNode";
var Yg = {
  root: "m_f698e191",
  subtree: "m_75f3ecf",
  node: "m_f6970eb1",
  label: "m_dc283425",
  flatLine: "m_c03b303c",
  flatLineClosing: "m_bf7448d9"
};
function Xg(e) {
  return e.reduce((t, n) => (t.push(n.value), n.children && t.push(...Xg(n.children)), t), []);
}
const ck = {
  expandOnClick: !0,
  allowRangeSelection: !0,
  expandOnSpace: !0
}, Gg = Fe((e, { levelOffset: t }) => ({ root: { "--level-offset": Lt(t) } })), Ki = fe((e) => {
  const t = ee("Tree", ck, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, data: l, expandOnClick: u, tree: f, renderNode: h, selectOnClick: d, clearSelectionOnOutsideClick: m, allowRangeSelection: g, expandOnSpace: y, levelOffset: b, checkOnSpace: w, keepMounted: C, onDragDrop: x, allowDrop: j, withDragHandle: R, withLines: A, attributes: I, ref: k, ...L } = t, P = Kg(), _ = f || P, $ = p.useRef({
    draggedValue: null,
    currentDropTarget: null
  }), z = Pe({
    name: "Tree",
    classes: Yg,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: I,
    vars: i,
    varsResolver: Gg
  }), D = Zp(() => m && _.clearSelected()), B = ze(k, D), M = p.useMemo(() => Xg(l), [l]);
  p.useEffect(() => {
    _.initialize(l);
  }, [l]);
  const E = l.map((T, O) => /* @__PURE__ */ c.jsx(Qu, {
    node: T,
    getStyles: z,
    rootIndex: O,
    expandOnClick: u,
    selectOnClick: d,
    controller: _,
    renderNode: h,
    flatValues: M,
    allowRangeSelection: g,
    expandOnSpace: y,
    checkOnSpace: w,
    keepMounted: C,
    onDragDrop: x,
    allowDrop: j,
    withDragHandle: R,
    dragStateRef: $,
    data: l
  }, T.value));
  return /* @__PURE__ */ c.jsx(ie, {
    component: "ul",
    ref: B,
    ...z("root"),
    ...L,
    role: "tree",
    "aria-multiselectable": _.multiple,
    "data-tree-root": !0,
    "data-with-lines": A || void 0,
    children: E
  });
});
Ki.displayName = "@mantine/core/Tree";
Ki.classes = Yg;
Ki.varsResolver = Gg;
function lk(e) {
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
function Jg(e, t) {
  const { created: n = [], changed: o = [], removed: r = [] } = e ?? {}, s = (l) => t ? t.has(l) : !r.includes(l), a = n.find(s) ?? o.find(s), i = a ?? r[0] ?? n[0] ?? o[0];
  return { layerId: i, layerName: i && t?.get(i), canFocus: !!a };
}
function Zg(e, t, n) {
  const { project: o, documentId: r, transaction: s, version: a, actor: i, source: l, recordedAt: u, operation: f } = e, h = lk(f);
  return {
    project: o,
    documentId: r,
    transaction: s,
    version: a,
    actor: i,
    source: l,
    recordedAt: u,
    operation: f,
    kind: h,
    ...Jg(e, n),
    canUndo: t && i.kind === "agent" && (h === "applied" || h === "batchApplied")
  };
}
function uk(e, t) {
  return [t, ...e.filter(
    (n) => n.transaction !== t.transaction || n.documentId !== t.documentId || n.project !== t.project
  ).slice(0, 49)];
}
function dk(e, t, n) {
  const o = e.slice().reverse();
  if (t === n) return o;
  const r = [];
  for (const s of n) {
    if (t.includes(s) || o.some((a) => a.project === s.project && a.documentId === s.documentId && a.transaction === s.transaction)) break;
    r.push(s);
  }
  return r.concat(o).slice(0, 50);
}
function fk(e, t, n) {
  const o = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Set();
  return e.map((a) => {
    const i = Zg(a, !o.has(a.project), n?.(a));
    i.projectName = t.get(a.project), o.add(a.project);
    const l = r.get(a.project) ?? /* @__PURE__ */ new Set();
    if (i.layerId && l.has(i.layerId) && (i.canFocus = !1), (a.operation === "undo" || a.operation === "redo") && s.add(a.project), !s.has(a.project)) for (const u of a.removed) l.add(u);
    return r.set(a.project, l), i;
  });
}
function pk(e, t, n, o, r) {
  const s = e.filter((u) => u.project === t && u.documentId === n), a = new Map(s.map((u) => [u.transaction, u])), i = o?.sequence ?? 0, l = s.filter((u) => u.sequence > i).map((u, f) => Zg(u, f === 0, r));
  if (o)
    for (let u = o.entries.length - 1; u >= 0 && l.length < 50; u--) {
      const f = o.entries[u], { transaction: h, position: d, actor: m, kind: g, recordedAt: y, operation: b, outcome: w } = f, C = a.get(h), x = l.length === 0;
      l.push({
        project: t,
        documentId: n,
        transaction: h,
        version: d,
        actor: m,
        kind: g,
        recordedAt: y,
        operation: C?.operation ?? b?.op,
        source: C?.source,
        ...Jg(w ?? C, r),
        canUndo: x && o.sequence === void 0 ? void 0 : x && m.kind === "agent" && (g === "applied" || g === "batchApplied")
      });
    }
  return l;
}
function hk(e) {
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
    const f = t;
    f.onopen = () => {
      f === t && (window.clearTimeout(r), r = window.setTimeout(i, 3e3));
    }, f.onerror = () => {
      f === t && l();
    }, f.onmessage = ({ data: h }) => {
      if (f !== t) return;
      let d;
      try {
        d = JSON.parse(h);
      } catch {
        return;
      }
      switch (d?.type) {
        case "snapshot":
        case "agents":
        case "project":
        case "workspace":
        case "assets":
          i(), e.receive(d);
      }
    };
  }
  return u(), () => {
    a = !0, window.clearTimeout(n), window.clearTimeout(r), window.clearInterval(o), t?.close(), t = null;
  };
}
function Ff(e) {
  return !e.includes("'") && !/[\r\n]/.test(e) ? `'${e}'` : JSON.stringify(e);
}
function Qg(e) {
  const t = ["mcp", "--workspace", e.workspace], n = JSON.stringify(
    { mcpServers: { assemblash: { command: e.executable, args: t } } },
    null,
    2
  ), o = [
    "[mcp_servers.assemblash]",
    `command = ${Ff(e.executable)}`,
    `args = [${t.map(Ff).join(", ")}]`
  ].join(`
`);
  return [
    { id: "json", title: v("agents.jsonTitle"), hint: v("agents.jsonHint"), text: n },
    { id: "codex", title: v("agents.codexTitle"), hint: v("agents.codexHint"), text: o },
    { id: "url", title: v("agents.urlTitle"), hint: v("agents.urlHint"), text: e.mcpUrl }
  ];
}
async function ev(e) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(e);
    return;
  }
  const t = document.createElement("textarea");
  t.value = e, t.setAttribute("readonly", ""), t.style.position = "fixed", t.style.opacity = "0", document.body.append(t), t.select();
  const n = document.execCommand("copy");
  if (t.remove(), !n) throw new Error(v("agents.copyRefused"));
}
function mk({
  host: e,
  controller: t
}) {
  Te();
  const [n, o] = p.useState(null), [r, s] = p.useState(!1), a = p.useRef(e);
  a.current = e, p.useEffect(() => (t.current = (l) => {
    o(l), s(!0);
  }, () => {
    t.current = null;
  }), [t]);
  const i = n === null ? [] : Qg(n);
  return /* @__PURE__ */ c.jsxs(
    st,
    {
      id: "agents-dialog",
      "data-state": r ? "open" : "closed",
      opened: r,
      onClose: () => s(!1),
      title: v("agents.dialogTitle"),
      centered: !0,
      size: "min(720px, calc(100vw - 2rem))",
      padding: "lg",
      trapFocus: !0,
      closeOnEscape: !0,
      returnFocus: !0,
      children: [
        /* @__PURE__ */ c.jsx(Ao, { align: "center", justify: "between", gap: "3", mb: "md", children: /* @__PURE__ */ c.jsxs("div", { children: [
          /* @__PURE__ */ c.jsx(Z, { component: "p", size: "xs", fw: 600, mb: 4, style: { letterSpacing: "0.08em" }, children: v("agents.protocol") }),
          /* @__PURE__ */ c.jsx($d, { order: 2, size: "h2", m: 0, children: v("agents.dialogTitle") })
        ] }) }),
        /* @__PURE__ */ c.jsx(Z, { component: "p", size: "sm", c: "dimmed", mb: "sm", children: v("agents.introLocal") }),
        /* @__PURE__ */ c.jsx(Z, { component: "p", size: "sm", c: "dimmed", mb: "md", children: v("agents.introConfig") }),
        /* @__PURE__ */ c.jsxs("p", { id: "agents-token", hidden: n?.tokenRequired !== !0, children: [
          v("agents.tokenBeforeCommand"),
          " ",
          /* @__PURE__ */ c.jsx("code", { children: "assemblash token show" }),
          " ",
          v("agents.tokenBetweenCommands"),
          " ",
          /* @__PURE__ */ c.jsx("code", { children: "Authorization: Bearer <token>" }),
          v("agents.tokenAfterCommand")
        ] }),
        /* @__PURE__ */ c.jsx(he, { id: "agents-blocks", gap: "md", children: i.map((l) => /* @__PURE__ */ c.jsxs(he, { component: "section", className: "agent-block", "data-block": l.id, gap: "xs", children: [
          /* @__PURE__ */ c.jsxs(Ao, { align: "center", justify: "between", gap: "md", my: "sm", children: [
            /* @__PURE__ */ c.jsx($d, { order: 3, size: "h4", m: 0, children: l.title }),
            /* @__PURE__ */ c.jsxs(
              ce,
              {
                size: "xs",
                variant: "light",
                className: "agent-copy",
                onClick: () => {
                  ev(l.text).then(
                    () => a.current.say(v("agents.copied", { title: l.title })),
                    (u) => a.current.say(
                      v("agents.copyError", { error: String(u) }),
                      "error"
                    )
                  );
                },
                children: [
                  /* @__PURE__ */ c.jsx("i", { className: "ph ph-copy", "aria-hidden": "true" }),
                  " ",
                  v("agents.copyButton")
                ]
              }
            )
          ] }),
          /* @__PURE__ */ c.jsx(Z, { component: "p", size: "xs", c: "dimmed", mb: "xs", children: l.hint }),
          /* @__PURE__ */ c.jsx("pre", { className: "agents-config", children: /* @__PURE__ */ c.jsx("code", { children: l.text }) })
        ] }, l.id)) }),
        /* @__PURE__ */ c.jsx(Ao, { justify: "flex-end", gap: "md", mt: "lg", children: /* @__PURE__ */ c.jsx(ce, { id: "agents-done", onClick: () => s(!1), children: v("common.done") }) })
      ]
    }
  );
}
function gk(e) {
  const t = document.createElement("div");
  t.dataset.island = "agents", document.body.append(t);
  const n = { current: null };
  He("agents", t, /* @__PURE__ */ c.jsx(mk, { host: e, controller: n }));
  async function o() {
    try {
      const s = await Da();
      n.current?.(s);
    } catch (s) {
      const a = s instanceof Ze ? s.message : String(s);
      e.say(v("agents.openError", { error: a }), "error");
      return;
    }
  }
  async function r() {
    try {
      const a = Qg(await Da()).find((i) => i.id === "json");
      await ev(a.text), e.say(v("agents.copied", { title: v("home.mcpConfig") }));
    } catch (s) {
      e.say(v("agents.copyError", { error: String(s) }), "error");
    }
  }
  return { open: o, copyConfig: r };
}
const tv = [
  { id: "png", label: "PNG", detail: "export.pngDetail", icon: "ph-image" },
  { id: "svg", label: "SVG", detail: "export.svgDetail", icon: "ph-file-svg" },
  { id: "pdf", label: "PDF", detail: "export.pdfDetail", icon: "ph-file-pdf" },
  { id: "jpeg", label: "JPEG", detail: "export.jpegDetail", icon: "ph-file-jpg" },
  { id: "webp", label: "WebP", detail: "export.webpDetail", icon: "ph-file-image" }
];
function vk(e) {
  return e === "jpeg" ? "jpg" : e;
}
const da = 90, Ra = "raster", Na = "canvas", _f = 25.4 / 72, fa = 0.1, yk = [
  { id: "raster", label: "export.pdfModeRaster", detail: "export.pdfModeRasterDetail", icon: "ph-image" },
  { id: "vector", label: "export.pdfModeVector", detail: "export.pdfModeVectorDetail", icon: "ph-bezier-curve" }
], bk = [
  { id: "canvas", label: "export.pageSizeCanvas", icon: "ph-frame-corners" },
  { id: "a4", label: "export.pageSizeA4", icon: "ph-file" },
  { id: "a3", label: "export.pageSizeA3", icon: "ph-files" },
  { id: "letter", label: "export.pageSizeLetter", icon: "ph-file-text" }
], wk = {
  a4: [210, 297],
  a3: [297, 420],
  letter: [215.9, 279.4]
};
function Ac(e, t) {
  const n = e.canvas.width, o = e.canvas.height, r = n > o;
  if (t === "canvas") {
    const y = n * _f, b = o * _f;
    return {
      pageSize: t,
      pageWidthMm: y,
      pageHeightMm: b,
      artworkWidthMm: y,
      artworkHeightMm: b,
      padXMm: 0,
      padYMm: 0,
      hasPadding: !1,
      landscape: r
    };
  }
  const [s, a] = wk[t], i = r ? a : s, l = r ? s : a;
  if (n <= 0 || o <= 0)
    return {
      pageSize: t,
      pageWidthMm: i,
      pageHeightMm: l,
      artworkWidthMm: i,
      artworkHeightMm: l,
      padXMm: 0,
      padYMm: 0,
      hasPadding: !1,
      landscape: r
    };
  const u = Math.min(i / n, l / o), f = n * u, h = o * u, d = Math.max(0, (i - f) / 2), m = Math.max(0, (l - h) / 2), g = d >= fa || m >= fa;
  return {
    pageSize: t,
    pageWidthMm: i,
    pageHeightMm: l,
    artworkWidthMm: f,
    artworkHeightMm: h,
    padXMm: g && d >= fa ? d : 0,
    padYMm: g && m >= fa ? m : 0,
    hasPadding: g,
    landscape: r
  };
}
function xk(e) {
  return Math.round(e * 10) / 10;
}
const Sk = /^page\s+(\d+)(?:,\s*layer\s+([^:]+))?:\s*rasterized effect\s*\((.+)\)$/;
function jk(e) {
  if (!e || e.length === 0) return [];
  const t = [];
  for (const n of e) {
    if (n.code !== "pdfVectorFallback") continue;
    const o = Sk.exec(n.message.trim()), r = o ? Number(o[1]) : null, s = o?.[2]?.trim() || null, a = n.layerId ?? s, i = o?.[3]?.trim() || null, l = n.project ?? null;
    t.push({ page: r, layerId: a, project: l, reason: i, message: n.message });
  }
  return t;
}
function nv(e) {
  const t = e.canvas.bleed;
  return t ? [t.top, t.right, t.bottom, t.left].some((n) => typeof n == "number" && n > 0) : !1;
}
function Ck(e, t) {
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
        pdfMode: e.pdfMode ?? Ra,
        pageSize: e.pageSize ?? Na
      };
      return e.pageSet && (n.pages = e.pageSet), e.print && nv(t) && (n.print = !0), n;
    }
  }
}
function kk(e, t, n, o) {
  if (e === "svg")
    return {
      url: Hy(t, Me(n)),
      filename: `${o}.svg`
    };
  const r = vk(e);
  return { url: Wc(t, o, r), filename: `${o}.${r}` };
}
const Ic = [
  {
    id: "original",
    label: v("export.original"),
    detail: v("export.documentSize"),
    longEdge: null,
    icon: "ph-frame-corners"
  },
  { id: "2k", label: "2K", detail: v("export.longEdge2k"), longEdge: 2048, icon: "ph-image" },
  { id: "4k", label: "4K", detail: v("export.longEdge4k"), longEdge: 3840, icon: "ph-image-square" },
  { id: "8k", label: v("export.resolution8k"), detail: v("export.longEdge8k"), longEdge: 7680, icon: "ph-sparkle" }
];
function Qr(e, t) {
  const n = e.canvas.width, o = e.canvas.height, r = t.longEdge === null ? 1 : t.longEdge / Math.max(n, o);
  return {
    width: Math.max(1, Math.round(n * r)),
    height: Math.max(1, Math.round(o * r)),
    scale: r
  };
}
const Ek = {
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
function Bf(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function Eo(e, t = "?") {
  return typeof e == "string" && e.length > 0 ? e : t;
}
function ov(e) {
  const t = Ek[e.code];
  if (t) return v(t);
  const n = Bf(e.details);
  switch (e.code) {
    case "pageSetNotFound":
      return v("refusals.pageSetNotFound", { set: Eo(n.name) });
    case "pageSetMalformed":
      return v("refusals.pageSetMalformed", { set: Eo(n.set) });
    case "pageSetMemberMissing": {
      const r = (Array.isArray(n.missing) ? n.missing : []).map((s) => Eo(Bf(s).name)).join(", ");
      return v("refusals.pageSetMemberMissing", { set: Eo(n.set), names: r || "?" });
    }
    case "pageSetLoop": {
      const o = Array.isArray(n.chain) ? n.chain.map((r) => Eo(r)) : [];
      return v("refusals.pageSetLoop", { set: o[0] ?? "?", chain: o.join(" → ") || "?" });
    }
    case "pageSetDuplicatePage": {
      const o = (r) => typeof r == "number" ? String(r + 1) : "?";
      return v("refusals.pageSetDuplicatePage", {
        set: Eo(n.set),
        project: Eo(n.project),
        first: o(n.first),
        second: o(n.second)
      });
    }
    default:
      return null;
  }
}
const Rk = 0.5;
function es(e, t = !1) {
  return {
    textAlign: "left",
    cursor: t ? "not-allowed" : "pointer",
    // A disabled choice must look disabled, not only act disabled (1.17.0).
    // The same factor applies in both themes: it dims the label and the box.
    opacity: t ? Rk : 1,
    ...e ? {
      backgroundColor: "var(--color-accent-soft)",
      color: "var(--color-ink)",
      borderColor: "var(--color-accent)",
      boxShadow: "inset 3px 0 var(--color-accent)"
    } : {}
  };
}
function Nk(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function Vf(e) {
  return e.trim().toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "assemblash-export";
}
function Hf(e) {
  return e < 1024 ? v("export.bytes", { count: we(e) }) : e < 1024 * 1024 ? `${we(Math.round(e / 102.4) / 10)} KB` : `${we(Math.round(e / (1024 * 1024) * 10) / 10)} MB`;
}
function pa(e) {
  return tv.find((t) => t.id === e)?.label ?? e.toUpperCase();
}
function Pk(e) {
  return e instanceof Ze ? ov(e) ?? `${e.message} (${e.code})` : v("errors.unexpected", { message: String(e) });
}
function jt(e) {
  return we(xk(e));
}
function Tk(e) {
  if (e.page !== null && e.reason !== null) {
    const t = we(e.page);
    return e.project && e.layerId ? v("export.vectorFallbackPageProjectLayer", {
      page: t,
      project: e.project,
      layer: e.layerId,
      reason: e.reason
    }) : e.layerId ? v("export.vectorFallbackPageLayer", { page: t, layer: e.layerId, reason: e.reason }) : e.project ? v("export.vectorFallbackPageProject", { page: t, project: e.project, reason: e.reason }) : v("export.vectorFallbackPage", { page: t, reason: e.reason });
  }
  return e.project ? `${e.project}: ${e.message}` : e.message;
}
function ts(e) {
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
function Mk({ layout: e, document: t }) {
  const a = e.pageWidthMm > 0 && e.pageHeightMm > 0 ? Math.min(44 / e.pageWidthMm, 36 / e.pageHeightMm) : 1, i = Math.max(4, e.pageWidthMm * a), l = Math.max(4, e.pageHeightMm * a), u = (52 - i) / 2, f = (44 - l) / 2, h = Math.max(2, e.artworkWidthMm * a), d = Math.max(2, e.artworkHeightMm * a), m = (52 - h) / 2, g = (44 - d) / 2, y = e.pageSize === "canvas" ? v("export.pagePreviewCanvasSize", {
    width: jt(e.pageWidthMm),
    height: jt(e.pageHeightMm),
    ptWidth: we(t.canvas.width),
    ptHeight: we(t.canvas.height)
  }) : v("export.pagePreviewSize", {
    width: jt(e.pageWidthMm),
    height: jt(e.pageHeightMm)
  }), b = e.hasPadding ? e.padYMm > 0 ? v("export.pagePreviewPadVertical", {
    width: jt(e.artworkWidthMm),
    height: jt(e.artworkHeightMm),
    pad: jt(e.padYMm)
  }) : v("export.pagePreviewPadHorizontal", {
    width: jt(e.artworkWidthMm),
    height: jt(e.artworkHeightMm),
    pad: jt(e.padXMm)
  }) : v("export.pagePreviewExact");
  return /* @__PURE__ */ c.jsx(Vt, { id: "export-page-preview", "data-has-padding": e.hasPadding ? "true" : "false", withBorder: !0, p: "xs", style: {
    backgroundColor: "var(--color-surface-subtle)",
    color: "var(--color-ink)",
    borderColor: "var(--color-line)"
  }, children: /* @__PURE__ */ c.jsxs(xe, { gap: "sm", align: "center", wrap: "nowrap", children: [
    /* @__PURE__ */ c.jsxs("svg", { width: 52, height: 44, viewBox: "0 0 52 44", role: "img", "aria-label": v("export.pagePreviewAlt"), style: { flexShrink: 0 }, children: [
      /* @__PURE__ */ c.jsx("rect", { x: u, y: f, width: i, height: l, fill: "#ffffff", stroke: "var(--color-line-strong)", strokeWidth: 1, rx: 1 }),
      /* @__PURE__ */ c.jsx("rect", { x: m, y: g, width: h, height: d, fill: "var(--color-accent-soft)", stroke: "var(--color-accent)", strokeWidth: 1 })
    ] }),
    /* @__PURE__ */ c.jsxs(he, { gap: 2, style: { minWidth: 0 }, children: [
      /* @__PURE__ */ c.jsx(Z, { id: "export-page-size-mm", size: "sm", fw: 600, children: y }),
      /* @__PURE__ */ c.jsx(Z, { id: "export-page-padding", size: "xs", children: b })
    ] })
  ] }) });
}
function Ak({ host: e, controller: t }) {
  const [n, o] = p.useState("png"), [r, s] = p.useState("8k"), [a, i] = p.useState(da), [l, u] = p.useState(!1), [f, h] = p.useState(!1), [d, m] = p.useState(Ra), [g, y] = p.useState(Na), [b, w] = p.useState("assemblash-export"), [C, x] = p.useState(null), [j, R] = p.useState([]), [A, I] = p.useState(null), [k, L] = p.useState(!1), [P, _] = p.useState(!1), [$, z] = p.useState(null);
  Te();
  const D = p.useRef(null), B = e.document(), M = e.pageSet(), E = n === "svg" || n === "pdf" && d === "vector", T = B ? nv(B) : !1, O = n === "pdf" && f && M !== null, V = Ic.find((H) => H.id === r) ?? Ic[0], q = n === "pdf" && B ? Ac(B, g) : null;
  function F() {
    D.current && URL.revokeObjectURL(D.current), D.current = null, z(null), I(null), x(null), R([]);
  }
  function U() {
    const H = e.document();
    if (!H) return v("export.noProject");
    if (O && M)
      return d === "vector" ? v("export.pageSetVectorSummary", { count: we(M.count), set: M.set }) : v("export.pageSetSummary", { count: we(M.count), set: M.set });
    const oe = E ? { width: H.canvas.width, height: H.canvas.height } : Qr(H, V), J = `${we(oe.width)} × ${we(oe.height)}`;
    if (n === "svg") return `${J} ${v("export.svgSummary")}`;
    if (n === "png") return `${J} ${v("export.pngSummary")}`;
    if (n === "pdf") {
      const W = Ac(H, g), ae = jt(W.pageWidthMm), ue = jt(W.pageHeightMm);
      return d === "vector" ? v("export.vectorPdfSummary", { width: ae, height: ue }) : v("export.rasterPdfSummary", { pixels: J, width: ae, height: ue });
    }
    return `${J} ${v("export.rasterSummary", { format: pa(n) })}`;
  }
  p.useEffect(() => {
    const H = () => {
      const oe = e.document(), J = e.project();
      if (!oe || !J) {
        e.say(v("export.projectRequired"), "error");
        return;
      }
      F(), w(Vf(oe.name ?? J)), o("png"), s("8k"), i(da), u(!1), h(!1), m(Ra), y(Na), _(!0);
    };
    return t.current = H, window.addEventListener("assemblash:export-open", H), () => {
      window.removeEventListener("assemblash:export-open", H), t.current = null, D.current && URL.revokeObjectURL(D.current);
    };
  }, [t, e]);
  function G(H) {
    H !== n && (F(), o(H), H === "pdf" && s("original"));
  }
  async function Q(H) {
    if (H.preventDefault(), !H.currentTarget.reportValidity()) return;
    const oe = e.project(), J = e.document();
    if (!oe || !J) return;
    const W = n, ue = W === "svg" || W === "pdf" && d === "vector" ? { width: J.canvas.width, height: J.canvas.height, scale: 1 } : Qr(J, V), ye = Vf(b);
    w(ye);
    const re = kk(W, oe, J, ye), Y = Ck({
      format: W,
      quality: a,
      print: l,
      pageSet: O && M ? M.set : null,
      pdfMode: d,
      pageSize: g
    }, J), K = pa(W);
    await e.guard(v("export.openButton"), async () => {
      F(), L(!0);
      try {
        const X = W === "svg" ? { width: ue.width, height: ue.height, bytes: 0, pages: void 0, warnings: void 0 } : await Wy(oe, ye, ue.scale, Y), pe = await Os(re.url);
        D.current = URL.createObjectURL(pe), z({ url: D.current, filename: re.filename }), R(jk(X.warnings));
        const ke = W === "svg" ? pe.size : X.bytes;
        X.pages !== void 0 ? (I(v("export.readyPages", { format: K, pages: we(X.pages), size: Hf(ke) })), e.say(v("export.exportedPages", { pages: we(X.pages), format: K }))) : (I(`${we(X.width)} × ${we(X.height)} ${v("export.ready", { format: K, size: Hf(ke) })}`), e.say(v("export.exported", { width: we(X.width), height: we(X.height), format: K })));
      } catch (X) {
        throw x({ code: X instanceof Ze ? X.code : "unexpected", text: Pk(X) }), X;
      } finally {
        L(!1);
      }
    });
  }
  const ne = k ? O && M ? d === "vector" ? v("export.pageSetVectorSummary", { count: we(M.count), set: M.set }) : v("export.pageSetSummary", { count: we(M.count), set: M.set }) : v("export.renderingSize", {
    width: we(E || !B ? B?.canvas.width ?? 0 : Qr(B, V).width),
    height: we(E || !B ? B?.canvas.height ?? 0 : Qr(B, V).height)
  }) : A ?? (C ? "" : U()), se = () => {
    _(!1), F();
  };
  return /* @__PURE__ */ c.jsx(st, { id: "export-dialog", "data-state": P ? "open" : "closed", opened: P, onClose: se, title: null, withCloseButton: !1, centered: !0, size: "lg", withinPortal: !1, keepMounted: !0, children: /* @__PURE__ */ c.jsx("div", { className: "export-mantine-root", children: /* @__PURE__ */ c.jsx("form", { id: "export-form", onSubmit: (H) => {
    Q(H);
  }, children: /* @__PURE__ */ c.jsxs(he, { gap: "md", children: [
    /* @__PURE__ */ c.jsxs(xe, { justify: "space-between", align: "flex-start", children: [
      /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsx(Z, { size: "xs", c: "dimmed", children: v("export.eyebrow") }),
        /* @__PURE__ */ c.jsx(Z, { component: "h2", fw: 700, size: "lg", children: v("export.title") })
      ] }),
      /* @__PURE__ */ c.jsx(ce, { type: "button", variant: "subtle", "aria-label": v("common.close"), onClick: se, children: "×" })
    ] }),
    /* @__PURE__ */ c.jsxs(he, { gap: "xs", children: [
      /* @__PURE__ */ c.jsxs(xe, { gap: "xs", role: "group", "aria-label": v("export.presets"), id: "export-presets", children: [
        /* @__PURE__ */ c.jsx(Z, { size: "xs", c: "dimmed", children: v("export.presets") }),
        [
          ["png", "original", v("export.original")],
          ["jpeg", "2k", "2K"],
          ["png", "4k", "4K"],
          ["pdf", "original", v("export.original")]
        ].map(([H, oe, J]) => /* @__PURE__ */ c.jsxs(
          ce,
          {
            "data-preset": H + "-" + oe,
            type: "button",
            size: "compact-xs",
            disabled: k,
            variant: "light",
            onClick: () => {
              G(H), s(oe), i(da), u(!1), h(!1), m(Ra), y(Na), F();
            },
            children: [
              pa(H),
              " · ",
              J
            ]
          },
          H + oe
        ))
      ] }),
      /* @__PURE__ */ c.jsx(Z, { fw: 600, children: v("export.format") }),
      /* @__PURE__ */ c.jsx(Ln, { id: "export-formats", role: "radiogroup", "aria-label": v("export.format"), cols: { base: 2, xs: 3 }, spacing: "xs", onKeyDown: ts, children: tv.map((H) => /* @__PURE__ */ c.jsx(Vt, { component: "button", type: "button", "data-format": H.id, role: "radio", "aria-checked": n === H.id, withBorder: !0, p: "sm", style: es(n === H.id), onClick: () => G(H.id), children: /* @__PURE__ */ c.jsxs(he, { gap: 4, children: [
        /* @__PURE__ */ c.jsxs(xe, { gap: "xs", children: [
          /* @__PURE__ */ c.jsx("i", { className: `ph ${H.icon}`, "aria-hidden": "true" }),
          /* @__PURE__ */ c.jsx("b", { children: H.label })
        ] }),
        /* @__PURE__ */ c.jsx(Z, { size: "sm", children: v(H.detail) })
      ] }) }, H.id)) })
    ] }),
    n === "pdf" ? /* @__PURE__ */ c.jsxs(he, { gap: "xs", children: [
      /* @__PURE__ */ c.jsx(Z, { fw: 600, children: v("export.pdfMode") }),
      /* @__PURE__ */ c.jsx(Ln, { id: "export-pdf-mode", role: "radiogroup", "aria-label": v("export.pdfMode"), cols: 2, spacing: "xs", onKeyDown: ts, children: yk.map((H) => /* @__PURE__ */ c.jsx(Vt, { component: "button", type: "button", "data-pdf-mode": H.id, role: "radio", "aria-checked": d === H.id, withBorder: !0, p: "sm", style: es(d === H.id), onClick: () => {
        F(), m(H.id);
      }, children: /* @__PURE__ */ c.jsxs(he, { gap: 4, children: [
        /* @__PURE__ */ c.jsxs(xe, { gap: "xs", children: [
          /* @__PURE__ */ c.jsx("i", { className: `ph ${H.icon}`, "aria-hidden": "true" }),
          /* @__PURE__ */ c.jsx("b", { children: v(H.label) })
        ] }),
        /* @__PURE__ */ c.jsx(Z, { size: "sm", children: v(H.detail) })
      ] }) }, H.id)) })
    ] }) : null,
    n === "pdf" ? /* @__PURE__ */ c.jsxs(he, { gap: "xs", children: [
      /* @__PURE__ */ c.jsx(Z, { fw: 600, children: v("export.pageSize") }),
      /* @__PURE__ */ c.jsx(Ln, { id: "export-page-size", role: "radiogroup", "aria-label": v("export.pageSize"), cols: { base: 2, xs: 4 }, spacing: "xs", onKeyDown: ts, children: bk.map((H) => {
        const oe = B ? Ac(B, H.id) : null;
        return /* @__PURE__ */ c.jsx(Vt, { component: "button", type: "button", "data-page-size": H.id, role: "radio", "aria-checked": g === H.id, withBorder: !0, p: "sm", style: es(g === H.id), onClick: () => {
          F(), y(H.id);
        }, children: /* @__PURE__ */ c.jsxs(he, { gap: 4, children: [
          /* @__PURE__ */ c.jsxs(xe, { gap: "xs", wrap: "nowrap", children: [
            /* @__PURE__ */ c.jsx("i", { className: `ph ${H.icon}`, "aria-hidden": "true" }),
            /* @__PURE__ */ c.jsx("b", { children: v(H.label) })
          ] }),
          /* @__PURE__ */ c.jsx(Z, { size: "xs", children: oe ? v("export.pageSizeMm", { width: jt(oe.pageWidthMm), height: jt(oe.pageHeightMm) }) : "" })
        ] }) }, H.id);
      }) }),
      q && B ? /* @__PURE__ */ c.jsx(Mk, { layout: q, document: B }) : null
    ] }) : null,
    n === "pdf" && M ? /* @__PURE__ */ c.jsxs(he, { gap: "xs", children: [
      /* @__PURE__ */ c.jsx(Z, { fw: 600, children: v("export.pages") }),
      /* @__PURE__ */ c.jsx(xe, { id: "export-pages", role: "radiogroup", "aria-label": v("export.pages"), grow: !0, onKeyDown: ts, children: [["this", v("export.pagesThis")], ["set", v("export.pagesSet", { count: we(M.count), set: M.set })]].map(([H, oe]) => {
        const J = H === "set" === f;
        return /* @__PURE__ */ c.jsx(Vt, { component: "button", type: "button", "data-pages": H, role: "radio", "aria-checked": J, withBorder: !0, p: "sm", style: es(J), onClick: () => {
          F(), h(H === "set");
        }, children: /* @__PURE__ */ c.jsxs(xe, { gap: "xs", children: [
          /* @__PURE__ */ c.jsx("i", { className: `ph ${H === "set" ? "ph-files" : "ph-file"}`, "aria-hidden": "true" }),
          /* @__PURE__ */ c.jsx("b", { children: oe })
        ] }) }, H);
      }) })
    ] }) : null,
    /* @__PURE__ */ c.jsxs(he, { id: "export-resolution-row", "aria-disabled": E, gap: "xs", children: [
      /* @__PURE__ */ c.jsx(Z, { fw: 600, children: v("export.resolution") }),
      /* @__PURE__ */ c.jsx(xe, { id: "export-options", role: "radiogroup", "aria-label": v("export.resolution"), "aria-disabled": E, grow: !0, onKeyDown: ts, children: Ic.map((H) => {
        const oe = B ? Qr(B, H) : null;
        return /* @__PURE__ */ c.jsx(Vt, { component: "button", type: "button", "data-resolution": H.id, disabled: E, role: "radio", "aria-checked": r === H.id && !E, withBorder: !0, p: "sm", style: es(r === H.id && !E, E), onClick: () => {
          s(H.id), F();
        }, children: /* @__PURE__ */ c.jsxs(he, { gap: 4, children: [
          /* @__PURE__ */ c.jsxs(xe, { gap: "xs", children: [
            /* @__PURE__ */ c.jsx("i", { className: `ph ${H.icon}`, "aria-hidden": "true" }),
            /* @__PURE__ */ c.jsx("b", { children: H.id === "original" ? v("export.original") : H.id === "8k" ? v("export.resolution8k") : H.label })
          ] }),
          /* @__PURE__ */ c.jsx(Z, { size: "sm", children: oe ? `${we(oe.width)} × ${we(oe.height)}` : v(H.id === "original" ? "export.documentSize" : `export.longEdge${H.id}`) })
        ] }) }, H.id);
      }) })
    ] }),
    n === "jpeg" ? /* @__PURE__ */ c.jsx(Tr, { id: "export-quality", label: v("export.quality"), description: v("export.qualityHint"), value: a, min: 1, max: 100, step: 1, clampBehavior: "strict", allowDecimal: !1, required: !0, onChange: (H) => {
      F(), i(typeof H == "number" ? H : Number(H) || da);
    } }) : null,
    n === "pdf" && T ? /* @__PURE__ */ c.jsx(jn, { id: "export-print", label: v("export.print"), description: v("export.printHint"), checked: l, onChange: (H) => {
      F(), u(H.currentTarget.checked);
    } }) : null,
    /* @__PURE__ */ c.jsx(Je, { id: "export-name", label: v("export.fileName"), value: b, onChange: (H) => w(H.currentTarget.value), pattern: "[A-Za-z0-9_-]+", maxLength: 60, required: !0 }),
    /* @__PURE__ */ c.jsx(Z, { id: "export-summary", "aria-live": "polite", fw: 500, children: ne }),
    j.length > 0 ? /* @__PURE__ */ c.jsx(Vt, { id: "export-warnings", role: "status", "aria-label": v("export.warningsLabel"), withBorder: !0, p: "sm", style: {
      backgroundColor: "var(--color-surface-subtle)",
      color: "var(--color-ink)",
      borderColor: "var(--color-line)",
      borderLeft: "3px solid var(--color-accent)"
    }, children: /* @__PURE__ */ c.jsxs(he, { gap: 6, children: [
      /* @__PURE__ */ c.jsxs(xe, { gap: "xs", wrap: "nowrap", children: [
        /* @__PURE__ */ c.jsx("i", { className: "ph ph-warning", "aria-hidden": "true", style: { color: "var(--color-accent)" } }),
        /* @__PURE__ */ c.jsx(Z, { size: "sm", fw: 600, children: yt("export.vectorFallbackHeading", j.length) })
      ] }),
      /* @__PURE__ */ c.jsx("ul", { style: { margin: 0, paddingLeft: "1.25rem", fontSize: "var(--text-sm)" }, children: j.map((H, oe) => /* @__PURE__ */ c.jsx(
        "li",
        {
          "data-warning-code": "pdfVectorFallback",
          "data-warning-page": H.page ?? "",
          "data-warning-layer": H.layerId ?? "",
          "data-warning-project": H.project ?? "",
          children: Tk(H)
        },
        `${H.page ?? ""}-${H.project ?? ""}-${H.layerId ?? ""}-${oe}`
      )) })
    ] }) }) : null,
    C ? /* @__PURE__ */ c.jsx(Z, { id: "export-error", role: "alert", c: "red", fw: 500, "data-error-code": C.code, children: C.text }) : null,
    /* @__PURE__ */ c.jsxs(xe, { justify: "flex-end", children: [
      /* @__PURE__ */ c.jsxs(ce, { id: "export-download", component: "a", href: $?.url ?? "#", download: $?.filename, hidden: !$, variant: "default", children: [
        /* @__PURE__ */ c.jsx("i", { className: "ph ph-download-simple", "aria-hidden": "true" }),
        " ",
        v("common.download")
      ] }),
      /* @__PURE__ */ c.jsx(ce, { id: "export-cancel", type: "button", variant: "default", onClick: se, children: v("common.cancel") }),
      /* @__PURE__ */ c.jsxs(ce, { id: "export-confirm", type: "submit", loading: k, value: "default", children: [
        /* @__PURE__ */ c.jsx("i", { className: `ph ${k ? "ph-circle-notch" : "ph-export"}`, "aria-hidden": "true" }),
        " ",
        k ? v("export.rendering") : v("export.confirm", { format: pa(n) })
      ] })
    ] })
  ] }) }) }) });
}
function Ik(e) {
  const t = Nk("export-dialog-mount"), n = { current: null };
  return He("export", t, /* @__PURE__ */ c.jsx(Ak, { host: e, controller: n })), { open: () => {
    n.current ? n.current() : queueMicrotask(() => n.current?.());
  } };
}
function Wf(e, t, n) {
  const o = n * Math.PI / 180, r = Math.sin(o), s = Math.cos(o);
  return { x: e * s - t * r, y: e * r + t * s };
}
function Ya(e) {
  const t = e.rotation * Math.PI / 180, n = Math.abs(Math.sin(t)), o = Math.abs(Math.cos(t)), r = e.width * o + e.height * n, s = e.width * n + e.height * o, a = e.x + e.width / 2, i = e.y + e.height / 2;
  return {
    x: a - r / 2,
    y: i - s / 2,
    width: r,
    height: s
  };
}
function ed(e) {
  if (e.length === 0) return { x: 0, y: 0, width: 0, height: 0 };
  const t = e.map(Ya), n = Math.min(...t.map((a) => a.x)), o = Math.min(...t.map((a) => a.y)), r = Math.max(...t.map((a) => a.x + a.width)), s = Math.max(...t.map((a) => a.y + a.height));
  return { x: n, y: o, width: r - n, height: s - o };
}
function rv(e, t) {
  const n = e.width ?? 0, o = e.height ?? 0;
  if (!(n > 0) || !(o > 0)) return { width: 300, height: 200 };
  const r = Math.min(t.width / n, t.height / o, 1);
  return {
    width: Math.max(1, Math.round(n * r)),
    height: Math.max(1, Math.round(o * r))
  };
}
function sv(e, t, n, o = !1) {
  const r = n.width / (o ? t.width : Math.max(1, t.width)), s = n.height / (o ? t.height : Math.max(1, t.height)), a = n.x + (e.x + e.width / 2 - t.x) * r, i = n.y + (e.y + e.height / 2 - t.y) * s, l = o ? e.width * r : Math.max(1, e.width * r), u = o ? e.height * s : Math.max(1, e.height * s);
  return {
    x: a - l / 2,
    y: i - u / 2,
    width: l,
    height: u
  };
}
function Dc(e) {
  const t = new DataView(new ArrayBuffer(8));
  return t.setFloat64(0, e), t.setBigUint64(0, t.getBigUint64(0) + 1n), t.getFloat64(0);
}
function Dk(e, t, n, o, r, s, a = [e]) {
  if (![e.x, e.y, e.width, e.height, t, o, r].every(Number.isFinite)) return null;
  const i = n.includes("e") ? 1 : n.includes("w") ? -1 : 0, l = n.includes("s") ? 1 : n.includes("n") ? -1 : 0, u = Wf(o, r, -t), f = i * u.x * (s.centre ? 2 : 1), h = l * u.y * (s.centre ? 2 : 1);
  if (f === 0 && h === 0) return { ...e };
  if (!(e.width > 0 && e.height > 0) || a.length === 0 || a.some((k) => !Number.isFinite(k.width) || !Number.isFinite(k.height) || k.width <= 0 || k.height <= 0)) return null;
  const d = 1 + f / e.width, m = 1 + h / e.height;
  if (![d, m].every(Number.isFinite)) return null;
  const g = Math.max(...a.map((k) => Math.min(1, k.width) / k.width)), y = Math.max(...a.map((k) => Math.min(1, k.height) / k.height));
  let b, w;
  if (s.ratio) {
    const k = i && l ? Math.abs(d - 1) >= Math.abs(m - 1) ? d : m : i ? d : m;
    b = w = Math.max(k, g, y);
  } else
    b = i ? Math.max(d, g) : 1, w = l ? Math.max(m, y) : 1;
  for (let k = 0; k < 4; k += 1) {
    const L = a.some((_) => _.width * b < Math.min(1, _.width)), P = a.some((_) => _.height * w < Math.min(1, _.height));
    if (!L && !P) break;
    s.ratio ? b = w = Dc(b) : (L && (b = Dc(b)), P && (w = Dc(w)));
  }
  if (b === 1 && w === 1) return { ...e };
  const C = e.width * b, x = e.height * w, j = Wf(
    s.centre ? 0 : i * (C - e.width) / 2,
    s.centre ? 0 : l * (x - e.height) / 2,
    t
  ), R = {
    x: e.x + e.width / 2 + j.x - C / 2,
    y: e.y + e.height / 2 + j.y - x / 2,
    width: C,
    height: x
  };
  if (t === 0 && (R.x = s.centre || i === 0 ? e.x + (e.width - C) / 2 : i > 0 ? e.x : e.x + e.width - C, R.y = s.centre || l === 0 ? e.y + (e.height - x) / 2 : l > 0 ? e.y : e.y + e.height - x), !Object.values(R).every(Number.isFinite) || C <= 0 || x <= 0) return null;
  const A = R.width / e.width, I = R.height / e.height;
  return a.some((k) => {
    const L = k.width * A, P = k.height * I;
    return !Number.isFinite(L) || !Number.isFinite(P) || L < Math.min(1, k.width) || P < Math.min(1, k.height);
  }) ? null : R;
}
function Lk(e, t) {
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
function Ok(e, t, n) {
  const o = (e.transform.rotation ?? 0) * Math.PI / 180, r = Math.cos(o), s = Math.sin(o), a = e.transform.flipHorizontal ? -1 : 1, i = e.transform.flipVertical ? -1 : 1, l = (n.width - t.width) / 2, u = (n.height - t.height) / 2, f = n.x - t.x, h = n.y - t.y;
  if (e.type === "text" || e.type === "group") {
    const j = r * a * l - s * i * u, R = s * a * l + r * i * u, A = e.type === "group" && (a < 0 || i < 0), I = [1, 0, 0, 1, f + (A ? 0 : l) - j, h + (A ? 0 : u) - R];
    return I.every(Number.isFinite) ? I : null;
  }
  const d = n.width / t.width, m = n.height / t.height, g = r * r * d + s * s * m, y = r * s * (d - m), b = s * s * d + r * r * m, w = t.x + t.width / 2, C = t.y + t.height / 2, x = [g, y, y, b, n.x + n.width / 2 - g * w - y * C, n.y + n.height / 2 - y * w - b * C];
  return x.every(Number.isFinite) ? x : null;
}
class av {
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
function $k(e, t, n, o) {
  let r = null;
  const s = (a) => a === e || a === t;
  return e.addEventListener("pointerdown", (a) => {
    if (r) {
      r();
      return;
    }
    if (!s(a.target) || a.button !== 0 || !a.isPrimary || !n()) return;
    a.preventDefault();
    const i = a.target === t, l = t.getBoundingClientRect(), u = { x: a.clientX, y: a.clientY }, f = new AbortController(), h = { signal: f.signal };
    let d;
    const m = () => {
      f.abort(), d?.remove(), r = null;
    };
    r = m;
    const g = (b) => Math.hypot(b.clientX - u.x, b.clientY - u.y) > 3, y = (b) => {
      const w = Math.min(l.right, Math.max(l.left, b.clientX)), C = Math.min(l.bottom, Math.max(l.top, b.clientY));
      return {
        left: Math.min(u.x, w),
        top: Math.min(u.y, C),
        right: Math.max(u.x, w),
        bottom: Math.max(u.y, C)
      };
    };
    window.addEventListener("pointermove", (b) => {
      if (b.pointerId !== a.pointerId || !d && !g(b)) return;
      if (!i || !n()) return m();
      d || (d = document.createElement("div"), d.className = "selection-marquee", t.append(d));
      const w = y(b);
      d.style.left = `${100 * (w.left - l.left) / l.width}%`, d.style.top = `${100 * (w.top - l.top) / l.height}%`, d.style.width = `${100 * (w.right - w.left) / l.width}%`, d.style.height = `${100 * (w.bottom - w.top) / l.height}%`;
    }, h), window.addEventListener("pointerup", (b) => {
      if (b.pointerId !== a.pointerId || (m(), b.button !== 0 || !n())) return;
      if (!d && !g(b)) {
        s(document.elementFromPoint(b.clientX, b.clientY)) && o([], !1);
        return;
      }
      if (!i) return;
      const w = y(b), C = [...t.querySelectorAll(".layer-hitbox")].filter((x) => {
        const j = x.getBoundingClientRect();
        return j.right >= w.left && j.left <= w.right && j.bottom >= w.top && j.top <= w.bottom;
      }).map((x) => x.dataset.id).filter((x) => !!x);
      o(C, a.shiftKey);
    }, h), window.addEventListener("pointercancel", m, h), window.addEventListener("blur", m, h), window.addEventListener("wheel", m, { ...h, capture: !0, passive: !0 }), window.addEventListener("pointerdown", m, { ...h, capture: !0 });
  }), () => r?.();
}
const Lc = ["context.duplicate", "context.lock", "context.unlock", "context.bringForward", "context.sendBackward", "context.delete"];
function zk({ commands: e, protectedLayer: t }) {
  return Te(), /* @__PURE__ */ c.jsx("div", { role: "group", "aria-label": v("editor.selectionTools"), className: "selection-tools float-surface", children: e.map((n) => {
    const o = t && (n.key === "context.lock" || n.key === "context.unlock"), r = v(o ? "layers.protectedMark" : n.key);
    return /* @__PURE__ */ c.jsx(qo, { label: r, openDelay: 350, withArrow: !0, children: /* @__PURE__ */ c.jsx(
      yn,
      {
        size: 30,
        variant: "subtle",
        color: n.key === "context.delete" ? "red" : "gray",
        "aria-label": r,
        "data-selection-action": n.key,
        disabled: n.disabled,
        onClick: () => n.run(),
        children: /* @__PURE__ */ c.jsx("i", { className: `ph ${o ? "ph-shield-check" : n.icon}`, "aria-hidden": "true" })
      }
    ) }, n.key);
  }) });
}
function Fk(e, t, n) {
  let o = 0;
  const r = () => {
    o = 0;
    const i = t.querySelector(".handle-box")?.getBoundingClientRect(), l = e.firstElementChild;
    if (!i || !l) {
      e.hidden = !0;
      return;
    }
    e.hidden = !1;
    const u = t.getBoundingClientRect(), f = n(), h = u.left + f.left, d = u.left + t.clientWidth - f.right, m = u.top + f.top, g = u.top + t.clientHeight - f.bottom, { width: y, height: b } = l.getBoundingClientRect(), w = i.top - b - 46, C = i.bottom + 14, x = w >= m ? w : C;
    if (i.right <= h || i.left >= d || i.bottom <= m || i.top >= g || y > d - h || x + b > g) {
      e.hidden = !0;
      return;
    }
    const j = Math.max(h, Math.min(d - y, (i.left + i.right - y) / 2));
    e.style.left = `${Math.round(j - u.left)}px`, e.style.top = `${Math.round(x - u.top)}px`;
  }, s = () => {
    !o && e.firstElementChild && (o = requestAnimationFrame(r));
  };
  t.addEventListener("scroll", s, { passive: !0 }), window.addEventListener("resize", s);
  let a;
  return {
    reposition: s,
    set(i, l) {
      if (!i.length) {
        e.hidden = !0, a?.(), a = void 0;
        return;
      }
      const u = i.filter((f) => f.kind === "item" && Lc.includes(f.key));
      u.sort((f, h) => Lc.indexOf(f.key) - Lc.indexOf(h.key)), a = He("selection-tools", e, /* @__PURE__ */ c.jsx(zk, { commands: u, protectedLayer: l })), o || (o = requestAnimationFrame(r));
    }
  };
}
const _k = 0.1, Bk = 8, Vk = [0.125, 0.1768, 0.25, 0.3536, 0.5, 0.7071, 1], Hk = 2048, Wk = 4096, qk = 32;
function Xa(e) {
  return Number.isFinite(e) ? Math.min(Bk, Math.max(_k, e)) : 1;
}
function Uk(e, t, n = Hk) {
  const o = Math.max(e.width, e.height), r = Vk, s = Number.isFinite(t) && t > 0 ? Math.min(1, t) : 1;
  let a = r.find((i) => i >= s - 1e-9) ?? 1;
  if (Number.isFinite(o) && o > 0 && o * a > n) {
    const i = r.filter((l) => o * l <= n);
    a = i.length > 0 ? i[i.length - 1] : Math.max(1e-4, Math.floor(n / o * 1e4) / 1e4);
  }
  return a;
}
function Kk(e, t) {
  return Number.isFinite(t) && t > e * 1.001;
}
function Yk(e, t, n) {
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
function Xk(e, t, n, o = 0, r = Wk) {
  if (![e.width, e.height, t.x, t.y, t.width, t.height, n].every(Number.isFinite) || e.width <= 0 || e.height <= 0 || t.width <= 0 || t.height <= 0 || n <= 0) return null;
  let s = Math.fround(Math.min(n, qk));
  const a = Math.min(e.width, t.x + t.width) - Math.max(0, t.x), i = Math.min(e.height, t.y + t.height) - Math.max(0, t.y);
  if (a <= 0 || i <= 0) return null;
  const l = Math.max(a, i) * s;
  if (l > r - 2 && (s = Math.fround(s * ((r - 2) / l))), !(s > 0)) return null;
  const u = (y, b, w) => {
    const C = Math.floor(w * s + 1e-9);
    if (C < 1) return null;
    const x = Math.min(C, Math.max(0, Math.floor(y * s + 1e-9))), j = Math.min(C, Math.max(0, Math.ceil((y + b) * s - 1e-9)));
    if (j <= x) return null;
    const R = Math.max(0, Math.floor((r - (j - x)) / 2)), A = Math.max(0, Math.min(Math.round(o), R));
    return { from: Math.max(0, x - A), to: Math.min(C, j + A) };
  }, f = u(t.x, t.width, e.width), h = u(t.y, t.height, e.height);
  if (!f || !h) return null;
  const d = (y, b, w) => {
    const C = y / s;
    let x = (b - y) / s;
    for (let j = 0; j < 8 && C + x > w; j += 1) x *= 1 - 2 ** -52;
    return C + x > w && (x = Math.max(0, w - C) * (1 - 2 ** -40)), { start: C, length: x };
  }, m = d(f.from, f.to, e.width), g = d(h.from, h.to, e.height);
  return m.length <= 0 || g.length <= 0 ? null : {
    x: m.start,
    y: g.start,
    w: m.length,
    h: g.length,
    scale: s,
    pixels: {
      x: f.from,
      y: h.from,
      width: f.to - f.from,
      height: h.to - h.from
    }
  };
}
function Gk(e, t, n, o = 0) {
  const r = Math.max(0, t.x), s = Math.max(0, t.y), a = Math.min(n.width, t.x + t.width), i = Math.min(n.height, t.y + t.height);
  return e.x <= r + o && e.y <= s + o && e.x + e.w >= a - o && e.y + e.h >= i - o;
}
function td(e, t) {
  const n = e.width >= e.height, o = n ? e.width : e.height, r = Math.max(1, Math.round(o * t)), s = r / o;
  return {
    width: n ? r : e.width * s,
    height: n ? e.height * s : r,
    scale: s
  };
}
function iv(e, t, n, o) {
  const r = Number.isFinite(o) && o > 0 ? o : 1, s = (u) => Math.floor(u * r + 1e-6) / r, a = (u, f, h, d) => {
    const m = Math.max(0, f - h - d), g = Math.max(0, m - Math.max(0, Math.min(n, m / 2))), y = u + h;
    return { before: Math.max(0, s(y + g) - y), after: s(g) };
  }, i = a(e.left, e.width, t.left, t.right), l = a(e.top, e.height, t.top, t.bottom);
  return { left: i.before, right: i.after, top: l.before, bottom: l.after };
}
function Jk(e, t, n, o) {
  const r = (s, a, i, l, u) => {
    const f = s + l;
    return { min: Math.min(f, s + a - u - i), max: f };
  };
  return {
    left: r(e.left, e.width, t.width, n.left + o.left, n.right + o.right),
    top: r(e.top, e.height, t.height, n.top + o.top, n.bottom + o.bottom)
  };
}
function Zk(e) {
  if (typeof e != "string") return !1;
  const t = /^v?(\d+)\.(\d+)\.(\d+)(?![\d.])/.exec(e.trim());
  if (!t) return !1;
  const [n, o, r] = [Number(t[1]), Number(t[2]), Number(t[3])];
  return n !== 1 ? n > 1 : o !== 16 ? o > 16 : r >= 1;
}
function Qk(e) {
  const t = [137, 80, 78, 71, 13, 10, 26, 10, 0, 0, 0, 13, 73, 72, 68, 82];
  if (e.length < 24 || t.some((o, r) => e[r] !== o)) return null;
  const n = (o) => (e[o] << 24 | e[o + 1] << 16 | e[o + 2] << 8 | e[o + 3]) >>> 0;
  return { width: n(16), height: n(20) };
}
function qf(e, t) {
  return Math.abs(e.width - t.width) <= 1 && Math.abs(e.height - t.height) <= 1;
}
const eE = "Aa Bb 0123", or = /* @__PURE__ */ new Map(), dl = /* @__PURE__ */ new WeakMap(), fl = /* @__PURE__ */ new WeakSet();
function tE(e) {
  let t = or.get(e);
  if (!t && (t = Os(e).catch((n) => {
    throw or.delete(e), n;
  }), or.set(e, t), or.size > 64)) {
    const n = or.keys().next().value;
    n && or.delete(n);
  }
  return t;
}
function pl(e) {
  for (const t of e.querySelectorAll("img[data-font-specimen]")) {
    const n = dl.get(t);
    n && URL.revokeObjectURL(n), dl.delete(t), fl.add(t), t.removeAttribute("src");
  }
}
function nE(e, t, n) {
  const o = window.document.createElement("span");
  o.className = "font-specimen";
  const r = window.document.createElement("img");
  r.className = "font-specimen-image", r.dataset.fontSpecimen = "", r.alt = "", r.setAttribute("aria-hidden", "true");
  const s = window.document.createElement("span");
  s.className = "font-specimen-status", s.hidden = !0, o.append(r, s), e.append(o), tE(t).then((a) => {
    if (!r.isConnected || fl.has(r)) return;
    const i = URL.createObjectURL(a);
    dl.set(r, i), r.src = i, s.hidden = !0;
  }).catch(() => {
    !r.isConnected || fl.has(r) || (s.textContent = v(n), s.hidden = !1);
  });
}
function oE(e) {
  return e.find((t) => t.weight === 400 && t.style === "normal") ?? e.find((t) => t.style === "normal") ?? e[0] ?? null;
}
function cv(e, t, n = eE) {
  nE(e, qc(t, n), "fonts.previewUnavailable");
}
function lv(e, t) {
  return t.filter((n) => n.family === e).sort((n, o) => n.weight - o.weight);
}
let rE = 0;
function sE({ host: e, value: t, disabled: n, label: o, onCommit: r }) {
  const s = p.useMemo(() => ({ initialFamily: t, initialDisabled: n }), []);
  return p.useEffect(() => {
    s.setFamily?.(t), s.setDisabled?.(n);
  }, [s, t, n]), s.label = o, /* @__PURE__ */ c.jsx("span", { className: "font-selector", children: /* @__PURE__ */ c.jsx(uv, { host: e, actions: s, onCommit: r }) });
}
let aE = 0;
function iE(e, t) {
  const n = e.trim().toLowerCase();
  return n ? t.families.find((o) => o.toLowerCase() === n) ?? null : null;
}
function cE({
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
      return t && cv(i, t), () => pl(i);
  }, [t]), /* @__PURE__ */ c.jsx("li", { ref: a, id: r, "data-family": e, className: n ? "active" : void 0, "aria-selected": o, onMouseDown: s, children: /* @__PURE__ */ c.jsxs(Re.Option, { value: e, active: n, selected: o, children: [
    /* @__PURE__ */ c.jsx("span", { className: "font-selector-family", children: e }),
    /* @__PURE__ */ c.jsx(Z, { component: "span", size: "xs", c: "dimmed", className: "font-selector-faces", children: t ? `${t.style === "italic" ? v("fonts.styleItalic") : v("fonts.styleNormal")} ${we(t.weight)}` : v("fonts.facesUnknown") }),
    !t && /* @__PURE__ */ c.jsx("span", { className: "font-specimen-status", children: v("fonts.previewUnavailable") })
  ] }) });
}
function uv({
  host: e,
  onCommit: t,
  actions: n
}) {
  Te();
  const [o, r] = p.useState(n.initialFamily), [s, a] = p.useState(!1), [i, l] = p.useState(n.initialDisabled), [u, f] = p.useState(-1), h = p.useRef(null), d = p.useRef(""), m = p.useMemo(() => `font-selector-options-${++aE}`, []), g = Eu({
    loop: !0,
    onDropdownClose: () => f(-1)
  }), y = e.store(), b = o.trim().toLowerCase(), w = b ? y.families.filter((k) => k.toLowerCase().includes(b)) : y.families, C = p.useCallback(() => {
    g.closeDropdown(), f(-1);
  }, [g]), x = p.useCallback((k) => {
    d.current = k, r(k), a(!1), C(), h.current?.blur(), t(k);
  }, [C, t]), j = p.useCallback(() => {
    C();
    const k = h.current?.value.trim() ?? "";
    if (!k || k.toLowerCase() === d.current.toLowerCase()) return;
    const L = iE(k, e.store());
    if (!L) {
      a(!0);
      return;
    }
    d.current = L, r(L), a(!1), t(L);
  }, [C, e, t]), R = p.useCallback(() => {
    r(h.current?.value ?? ""), a(!1), f(-1), g.openDropdown();
  }, [g]), A = p.useCallback((k) => {
    h.current = k, k && (k.onfocus = () => vn.flushSync(() => R()), k.onblur = j, k.oninput = () => {
      vn.flushSync(() => {
        r(k.value), a(!1), f(-1), g.openDropdown();
      });
    }, k.onkeydown = (L) => vn.flushSync(() => I(L)));
  }, [n, j, R, I]);
  n.setFamily = (k) => {
    d.current = k, r(k), a(!1);
  }, n.setDisabled = (k) => {
    l(k), k && C();
  };
  function I(k) {
    if (k.key === "ArrowDown" || k.key === "ArrowUp") {
      k.preventDefault(), g.dropdownOpened || g.openDropdown(), w.length && f((L) => {
        const P = k.key === "ArrowDown" ? 1 : -1;
        return (L + P + w.length) % w.length;
      });
      return;
    }
    if (k.key === "Enter" && g.dropdownOpened && u >= 0) {
      const L = w[u];
      L && (k.preventDefault(), x(L));
      return;
    }
    k.key === "Escape" && g.dropdownOpened && (k.preventDefault(), k.stopPropagation(), C());
  }
  return p.useLayoutEffect(() => {
    u < 0 || document.getElementById(`${m}-${u}`)?.scrollIntoView({ block: "nearest" });
  }, [u, m]), /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsxs(
      Re,
      {
        store: g,
        onOptionSubmit: x,
        position: "bottom-start",
        offset: 4,
        withinPortal: !1,
        floatingStrategy: "fixed",
        shadow: "md",
        onDismiss: () => C(),
        children: [
          /* @__PURE__ */ c.jsx(Re.Target, { withKeyboardNavigation: !1, withAriaAttributes: !1, children: /* @__PURE__ */ c.jsx(
            Je,
            {
              ref: A,
              value: o,
              autoComplete: "off",
              disabled: i,
              role: "combobox",
              "aria-autocomplete": "list",
              "aria-label": n.label ?? v("editor.fontFamily"),
              "aria-expanded": g.dropdownOpened,
              "aria-controls": m,
              "aria-activedescendant": u >= 0 ? `${m}-${u}` : void 0,
              onChange: (k) => {
                r(k.currentTarget.value), a(!1), f(-1), g.openDropdown();
              }
            }
          ) }),
          /* @__PURE__ */ c.jsxs(
            Re.Dropdown,
            {
              className: "font-selector-list",
              hidden: !g.dropdownOpened,
              "aria-labelledby": `${m}-heading`,
              children: [
                /* @__PURE__ */ c.jsx(Z, { component: "p", size: "xs", fw: 700, c: "dimmed", id: `${m}-heading`, className: "font-selector-heading", "data-i18n": "fonts.selectorHeading", children: v("fonts.selectorHeading") }),
                /* @__PURE__ */ c.jsxs(Re.Options, { id: m, role: "listbox", children: [
                  w.map((k, L) => {
                    const P = lv(k, y.faces);
                    return /* @__PURE__ */ c.jsx(
                      cE,
                      {
                        id: `${m}-${L}`,
                        family: k,
                        face: oE(P),
                        active: L === u,
                        selected: L === u,
                        onMouseDown: (_) => {
                          _.preventDefault(), x(k);
                        }
                      },
                      k
                    );
                  }),
                  w.length === 0 && /* @__PURE__ */ c.jsx(Re.Empty, { className: "font-selector-none", children: /* @__PURE__ */ c.jsx(Z, { component: "span", size: "xs", c: "dimmed", "data-i18n": "fonts.noFamilyMatches", children: v("fonts.noFamilyMatches") }) })
                ] })
              ]
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ c.jsx(Z, { component: "p", size: "xs", c: "dimmed", className: "font-selector-message", "data-i18n": "fonts.notInstalled", hidden: !s, children: v("fonts.notInstalled") })
  ] });
}
function lE(e, t) {
  const n = window.document.createElement("span");
  n.className = "font-selector";
  const o = {
    initialFamily: "",
    initialDisabled: !1
  }, r = He(
    `font-selector-${++rE}`,
    n,
    /* @__PURE__ */ c.jsx(uv, { host: e, onCommit: t, actions: o })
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
const Uf = "Aa Bb 0123";
function ns(e) {
  if (e.length <= 1) return e[0] ?? "";
  const t = Hr();
  return new Intl.ListFormat(t === "pseudo" ? "en" : t, {
    style: "long",
    type: "conjunction"
  }).format(e);
}
function Kf(e) {
  const t = e / 1048576;
  return t >= 10 ? `${we(Math.round(t))} MB` : `${we(Math.max(0.1, Math.round(t * 10) / 10))} MB`;
}
const rr = /* @__PURE__ */ new Map();
function uE(e) {
  let t = rr.get(e);
  if (!t && (t = Os(e).catch((n) => {
    throw rr.delete(e), n;
  }), rr.set(e, t), rr.size > 64)) {
    const n = rr.keys().next().value;
    n && rr.delete(n);
  }
  return t;
}
function Yf({
  url: e,
  unavailable: t,
  generation: n
}) {
  const [o, r] = p.useState(""), [s, a] = p.useState(!1);
  return p.useEffect(() => {
    let i = !0, l = "";
    return r(""), a(!1), uE(e).then((u) => {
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
    /* @__PURE__ */ c.jsx("span", { className: "font-specimen-status", hidden: !s, children: v(t) })
  ] });
}
function dE({ host: e, controller: t }) {
  const [n, o] = p.useState([]), [r, s] = p.useState([]), [a, i] = p.useState(Uf), [l, u] = p.useState(Uf), [f, h] = p.useState([]), [d, m] = p.useState(null), [g, y] = p.useState(null), [b, w] = p.useState(!1), [C, x] = p.useState(""), [j, R] = p.useState(!1), [A, I] = p.useState(0), [k, L] = p.useState(null), P = Te(), [_, $] = p.useState(!1), z = p.useRef(n), D = p.useRef(null), B = p.useRef(null), M = p.useRef(void 0);
  z.current = n;
  const E = p.useCallback((W, ae) => {
    z.current = W, o(W), s(ae), e.fontsChanged({ families: W, faces: ae });
  }, [e]), T = p.useCallback(async () => {
    const W = await qy();
    E([...W.families], [...W.faces]);
  }, [E]);
  p.useLayoutEffect(() => (t.reload = T, t.focusInstall = () => D.current?.focus(), t.hasFamilies = () => z.current.length > 0, t.setVisible = $, () => {
    window.clearTimeout(M.current), t.reload = async () => {
    }, t.focusInstall = () => {
    }, t.hasFamilies = () => !1, t.setVisible = () => {
    };
  }), [t, T]);
  const O = p.useRef(null), V = p.useCallback(() => (O.current ??= Mp().then((W) => (m(W), W)).catch((W) => {
    throw O.current = null, W;
  }), O.current), []);
  p.useEffect(() => {
    V().catch(() => m(null));
  }, [V]);
  const q = p.useCallback(async () => {
    try {
      const W = await V(), ae = W.packs.default ?? [], ue = W.families.filter((ye) => ae.includes(ye.family)).reduce((ye, re) => ye + re.bytes, 0);
      x(ae.length ? v("fonts.defaultPackDescription", { names: ns(ae), bytes: Kf(ue) }) : v("fonts.noDefaultPack")), R(!1);
    } catch (W) {
      x(W instanceof Ze ? v("fonts.packDescribeErrorCode", { error: W.message, code: W.code }) : v("fonts.packDescribeError")), R(!0);
    }
  }, [V]);
  p.useEffect(() => {
    n.length || q();
  }, [n.length, q, P]), p.useEffect(() => {
    if (!_ || g) return;
    let W = !0;
    return Uy().then((ae) => {
      W && y(ae);
    }).catch(() => {
      W && y({});
    }), () => {
      W = !1;
    };
  }, [_, g]);
  const F = p.useCallback(async () => {
    e.project() && await e.refresh();
  }, [e]), U = p.useCallback(async () => {
    await e.guard(v("fonts.installFonts"), async () => {
      w(!0), e.say(v("fonts.downloadingDefault"));
      try {
        const W = await Pd("default");
        await T(), await F(), e.say(v("fonts.installedFamilies", { names: ns(W.families) }));
      } finally {
        w(!1);
      }
    });
  }, [e, F, T]), G = b || d !== null && (d.packs.default ?? []).length === 0;
  if (p.useEffect(() => {
    Ky({
      description: C,
      error: j,
      disabled: G,
      installing: b,
      install: U
    });
  }, [C, j, G, b, U]), !_) return null;
  const Q = (W) => {
    e.guard(v("fonts.installNamedPack", { pack: W }), async () => {
      try {
        await Pd(W), await T(), await F(), e.say(v("fonts.installedNamedPack", { pack: W }));
      } finally {
        I((ae) => ae + 1);
      }
    });
  }, ne = (W) => {
    const ae = [...W ?? []];
    B.current && (B.current.value = ""), ae.length && e.guard(v("fonts.importFont"), async () => {
      h([]);
      let ue = 0;
      const ye = [];
      for (const Y of ae)
        try {
          const K = await Xy(Y);
          ue += 1;
          const X = [...new Set(K.imported.map((pe) => pe.family))];
          ye.push(X.length ? `${Y.name} → ${ns(X)}` : v("fonts.importedFile", { file: Y.name }));
        } catch (K) {
          ye.push(K instanceof Ze ? `${Y.name}: ${K.message} (${K.code})` : `${Y.name}: ${String(K)}`);
        }
      h(ye), await T(), ue && await F();
      const re = ae.length - ue;
      ue ? e.say(yt("fonts.importResult", ue, {
        refused: re ? yt("fonts.refusedCount", re) : ""
      })) : e.say(v("fonts.noneImported", { refused: yt("fonts.refusedCount", re) }), "error");
    });
  }, se = (W) => {
    window.confirm(v("fonts.confirmRemove", { family: W })) && e.guard(v("fonts.removeAction", { family: W }), async () => {
      h([]);
      const ae = await Yy(W);
      h([yt("fonts.removedFiles", ae.removed, { family: W })]), await T(), await F(), e.say(v("fonts.removedFromStore", { family: W }));
    });
  }, H = (W) => {
    u(W), window.clearTimeout(M.current), M.current = window.setTimeout(() => {
      const ae = W.trim();
      !ae || [...ae].some((ue) => /[\u0000-\u001f\u007f]/u.test(ue)) || i(ae);
    }, 180);
  }, oe = d ? ["text", "display", "mono", ...Object.keys(d.packs).filter((W) => !["default", "text", "display", "mono"].includes(W)).sort()] : [], J = n.length === 0;
  return /* @__PURE__ */ c.jsxs(he, { gap: "md", "data-testid": "font-manager", children: [
    /* @__PURE__ */ c.jsx(ie, { id: "font-empty", "data-testid": "font-empty", hidden: !J, children: /* @__PURE__ */ c.jsxs(he, { gap: "sm", children: [
      /* @__PURE__ */ c.jsx(Z, { component: "p", size: "sm", children: v("fonts.noneInstalled") }),
      /* @__PURE__ */ c.jsx(Z, { component: "p", className: "font-install-copy", size: "sm", c: "dimmed", children: v("fonts.defaultPackCopy") }),
      /* @__PURE__ */ c.jsx(
        ce,
        {
          id: "install-default",
          "data-testid": "install-default",
          ref: D,
          disabled: G,
          onClick: () => {
            U();
          },
          children: /* @__PURE__ */ c.jsxs(he, { gap: 2, children: [
            /* @__PURE__ */ c.jsx("span", { id: "install-default-label", children: b ? v("fonts.installingDefault") : v("fonts.installDefaultPack") }),
            /* @__PURE__ */ c.jsx(Z, { id: "install-default-detail", component: "span", size: "xs", c: j ? "red" : void 0, children: C })
          ] })
        }
      )
    ] }) }),
    /* @__PURE__ */ c.jsx(
      Je,
      {
        className: "font-sample-field",
        ref: (W) => {
          W && (W.oninput = () => H(W.value));
        },
        "data-testid": "font-sample",
        label: v("fonts.customSample"),
        "aria-label": v("fonts.customSample"),
        value: l,
        maxLength: 64,
        hidden: J,
        onChange: (W) => H(W.currentTarget.value)
      }
    ),
    /* @__PURE__ */ c.jsx("ul", { id: "font-list", "data-testid": "font-list", className: "font-list", hidden: J, children: n.map((W) => {
      const ae = r.filter((re) => re.family === W), ue = ae.map(
        (re) => `${re.style === "italic" ? v("fonts.styleItalic") : v("fonts.styleNormal")} ${we(re.weight)}`
      ).join(", "), ye = ae.find((re) => re.weight === 400 && re.style === "normal") ?? ae.find((re) => re.style === "normal") ?? ae[0];
      return /* @__PURE__ */ c.jsxs("li", { className: "font-family", "data-family": W, children: [
        /* @__PURE__ */ c.jsxs(xe, { className: "font-family-head", justify: "space-between", align: "flex-start", gap: "sm", wrap: "nowrap", children: [
          /* @__PURE__ */ c.jsxs("div", { className: "font-family-text", children: [
            /* @__PURE__ */ c.jsx("strong", { children: W }),
            /* @__PURE__ */ c.jsx("span", { className: "font-faces", children: yt("fonts.faceCount", ae.length, { described: ue }) })
          ] }),
          /* @__PURE__ */ c.jsx(
            ce,
            {
              size: "xs",
              color: "red",
              variant: "subtle",
              className: "small danger-action",
              "data-remove-family": W,
              "data-testid": `remove-font-${W}`,
              "aria-label": v("fonts.removeFamily", { family: W }),
              onClick: () => se(W),
              children: v("fonts.removeButton")
            }
          )
        ] }),
        ye ? /* @__PURE__ */ c.jsx(
          Yf,
          {
            url: qc(ye, a),
            unavailable: "fonts.previewUnavailable",
            generation: A + P
          }
        ) : /* @__PURE__ */ c.jsx("span", { className: "font-specimen-status", children: v("fonts.previewUnavailable") })
      ] }, W);
    }) }),
    /* @__PURE__ */ c.jsx(
      Ae,
      {
        id: "font-pack-section",
        "data-testid": "font-pack-section",
        className: "font-pack-section",
        hidden: oe.length === 0,
        value: k,
        onChange: L,
        keepMounted: !0,
        keepMountedMode: "display-none",
        children: /* @__PURE__ */ c.jsxs(Ae.Item, { value: "packs", children: [
          /* @__PURE__ */ c.jsx(Ae.Control, { children: v("fonts.morePacks") }),
          /* @__PURE__ */ c.jsx(Ae.Panel, { children: /* @__PURE__ */ c.jsx(he, { id: "font-pack-options", "data-testid": "font-pack-options", className: "font-pack-options", gap: "sm", children: oe.map((W) => {
            const ae = d?.packs[W] ?? [], ue = ae.filter((re) => !n.includes(re)), ye = d?.families.filter((re) => ue.includes(re.family)).reduce((re, Y) => re + Y.bytes, 0) ?? 0;
            return /* @__PURE__ */ c.jsx(
              ce,
              {
                "data-pack": W,
                "data-testid": `font-pack-${W}`,
                className: "font-pack-button",
                variant: "default",
                disabled: ue.length === 0,
                onClick: () => Q(W),
                children: /* @__PURE__ */ c.jsxs(he, { gap: "xs", align: "stretch", children: [
                  /* @__PURE__ */ c.jsx("strong", { children: v("fonts.namedPackTitle", { pack: W }) }),
                  /* @__PURE__ */ c.jsx(Z, { component: "span", size: "xs", c: "dimmed", children: ue.length ? v("fonts.namedPackDownload", { names: ns(ae), bytes: Kf(ye) }) : v("fonts.namedPackInstalled", { names: ns(ae) }) }),
                  /* @__PURE__ */ c.jsx(xe, { gap: "xs", wrap: "wrap", className: "font-pack-samples", children: ae.map((re) => {
                    const Y = r.filter((pe) => pe.family === re).find((pe) => pe.weight === 400 && pe.style === "normal") ?? r.find((pe) => pe.family === re), K = g?.[re], X = Y ? qc(Y) : K ? `/catalogue-specimens/${K.src.replace(/^\.\//u, "")}` : null;
                    return /* @__PURE__ */ c.jsxs("span", { className: "font-pack-family", children: [
                      /* @__PURE__ */ c.jsx(Z, { component: "span", size: "xs", fw: 700, className: "font-pack-family-name", children: re }),
                      X ? /* @__PURE__ */ c.jsx(
                        Yf,
                        {
                          url: X,
                          unavailable: Y ? "fonts.previewUnavailable" : "fonts.cataloguePreviewUnavailable",
                          generation: A + P
                        }
                      ) : g ? /* @__PURE__ */ c.jsx("span", { className: "font-specimen-status", children: v("fonts.cataloguePreviewUnavailable") }) : null
                    ] }, re);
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
      ce,
      {
        id: "import-font",
        "data-testid": "import-font",
        variant: "default",
        leftSection: /* @__PURE__ */ c.jsx("i", { className: "ph ph-upload-simple", "aria-hidden": "true" }),
        onClick: () => B.current?.click(),
        children: v("fonts.importFile")
      }
    ),
    /* @__PURE__ */ c.jsx(
      "input",
      {
        id: "font-file",
        ref: B,
        type: "file",
        accept: ".ttf,.otf,.ttc,.otc,.woff,.woff2",
        multiple: !0,
        hidden: !0,
        onChange: (W) => ne(W.currentTarget.files)
      }
    ),
    /* @__PURE__ */ c.jsx("div", { id: "font-feedback", "data-testid": "font-feedback", className: "font-feedback", "aria-live": "polite", children: f.map((W, ae) => /* @__PURE__ */ c.jsx("p", { children: W }, `${ae}-${W}`)) })
  ] });
}
function fE(e, t) {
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
  return He("font-manager", t, /* @__PURE__ */ c.jsx(dE, { host: e, controller: n })), n;
}
class pE {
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
const dv = { size: "1080x1080", width: 1080, height: 1080, label: "common.square" }, fv = { size: "1920x1080", width: 1920, height: 1080, label: "common.landscape" }, pv = { size: "2480x3508", width: 2480, height: 3508, label: "home.a4" }, hv = { size: "1200x1800", width: 1200, height: 1800, label: "home.poster" }, hE = [
  { id: "square", label: "home.instagram", preset: dv },
  { id: "slide", label: "home.slide", preset: fv },
  { id: "a4", label: "home.a4", preset: pv },
  { id: "poster", label: "home.poster", preset: hv },
  { id: "custom", label: "home.custom", preset: null }
], Xf = [
  dv,
  fv,
  { size: "1080x1350", width: 1080, height: 1350, label: "common.portrait" },
  { size: "1080x1920", width: 1080, height: 1920, label: "common.story" },
  pv,
  hv
];
function mE({
  host: e,
  controller: t
}) {
  const [n, o] = p.useState(!1), [r, s] = p.useState(""), [a, i] = p.useState(1080), [l, u] = p.useState(1080), [f, h] = p.useState("#ffffff"), [d, m] = p.useState("1080x1080"), [g, y] = p.useState(!1);
  Te(), p.useEffect(() => (t.current = (w = Xf[0]) => {
    s(""), i(w?.width ?? 1080), u(w?.height ?? 1080), h("#ffffff"), m(w?.size ?? ""), o(!0);
  }, () => {
    t.current = null;
  }), [t]);
  async function b(w) {
    w.preventDefault();
    const C = r.trim(), x = Number(a), j = Number(l);
    if (!(!C || !Number.isFinite(x) || !Number.isFinite(j)) && !(x <= 0 || j <= 0 || g)) {
      y(!0);
      try {
        await e.create(C, x, j, f) && o(!1);
      } finally {
        y(!1);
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
      title: v("dialogs.newProjectTitle"),
      centered: !0,
      size: "lg",
      children: /* @__PURE__ */ c.jsx("form", { id: "new-project-form", onSubmit: (w) => {
        b(w);
      }, children: /* @__PURE__ */ c.jsxs(he, { gap: "md", children: [
        /* @__PURE__ */ c.jsx(
          Je,
          {
            id: "new-project-name",
            label: v("common.name"),
            placeholder: v("dialogs.projectNamePlaceholder"),
            value: r,
            onChange: (w) => s(w.currentTarget.value),
            autoComplete: "off",
            required: !0,
            "data-autofocus": !0
          }
        ),
        /* @__PURE__ */ c.jsxs(he, { gap: "xs", children: [
          /* @__PURE__ */ c.jsx(Z, { fw: 600, children: v("canvas.label") }),
          /* @__PURE__ */ c.jsx(Ln, { id: "canvas-presets", cols: { base: 2, sm: 3 }, children: Xf.map((w) => /* @__PURE__ */ c.jsx(
            ce,
            {
              type: "button",
              "data-size": w.size,
              variant: d === w.size ? "light" : "default",
              onClick: () => {
                i(w.width), u(w.height), m(w.size);
              },
              children: v(w.label)
            },
            w.size
          )) })
        ] }),
        /* @__PURE__ */ c.jsxs(xe, { grow: !0, align: "start", children: [
          /* @__PURE__ */ c.jsx(
            Tr,
            {
              id: "new-project-width",
              label: v("common.width"),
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
            Tr,
            {
              id: "new-project-height",
              label: v("common.height"),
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
            Bs,
            {
              id: "new-project-background",
              label: v("common.background"),
              value: f,
              onChange: h,
              format: "hex",
              required: !0
            }
          )
        ] }),
        /* @__PURE__ */ c.jsxs(xe, { justify: "flex-end", children: [
          /* @__PURE__ */ c.jsx(ce, { id: "new-project-cancel", type: "button", variant: "default", onClick: () => o(!1), children: v("common.cancel") }),
          /* @__PURE__ */ c.jsx(ce, { id: "create-project-confirm", type: "submit", loading: g, children: v("dialogs.createProject") })
        ] })
      ] }) })
    }
  );
}
function gE(e) {
  const t = document.getElementById("new-project-dialog-mount");
  if (!t) throw new Error("missing element #new-project-dialog-mount");
  const n = { current: null };
  return He("project-create", t, /* @__PURE__ */ c.jsx(mE, { host: e, controller: n })), { open: (o) => n.current?.(o) };
}
function vE({ controller: e }) {
  const [t, n] = p.useState(null), [o, r] = p.useState(!1);
  Te();
  const [s, a] = p.useState(""), i = p.useRef(null), l = p.useRef(null), u = p.useRef(null), f = p.useCallback(() => {
    r(!1), n(null), a("");
  }, []), h = p.useCallback((m) => {
    m.preventDefault();
    const g = i.current;
    if (!g?.reportValidity()) return;
    const y = g.value.trim();
    if (!y) return;
    const b = t?.submit;
    f(), b?.(y);
  }, [f, t]), d = p.useCallback((m) => {
    n(m), a(""), r(!0);
  }, []);
  return e.open = d, /* @__PURE__ */ c.jsxs(
    st,
    {
      id: "name-dialog",
      "data-state": o ? "open" : "closed",
      opened: o,
      onClose: f,
      title: t ? v(t.titleKey) : v("dialogs.nameItem"),
      centered: !0,
      size: "min(32rem, calc(100vw - 2rem))",
      padding: "lg",
      trapFocus: !0,
      closeOnEscape: !0,
      closeOnClickOutside: !1,
      returnFocus: !0,
      keepMounted: !0,
      keepMountedMode: "display-none",
      closeButtonProps: { "aria-label": v("common.close") },
      onEnterTransitionEnd: () => i.current?.focus(),
      ref: (m) => {
        m && Object.defineProperty(m, "open", {
          configurable: !0,
          get: () => o
        });
      },
      children: [
        /* @__PURE__ */ c.jsx(Z, { component: "p", size: "xs", fw: 600, mb: "xs", style: { letterSpacing: "0.08em" }, children: v("dialogs.documentSetup") }),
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
                Je,
                {
                  id: "name-dialog-input",
                  ref: i,
                  label: /* @__PURE__ */ c.jsx("span", { id: "name-dialog-label", children: t ? v(t.labelKey) : v("common.name") }),
                  value: s,
                  onChange: (m) => a(m.currentTarget.value),
                  autoComplete: "off",
                  maxLength: 80,
                  required: !0,
                  autoFocus: !0
                }
              ),
              /* @__PURE__ */ c.jsxs(Ao, { justify: "flex-end", gap: "sm", mt: "lg", children: [
                /* @__PURE__ */ c.jsx(ce, { type: "button", variant: "default", onClick: f, children: v("common.cancel") }),
                /* @__PURE__ */ c.jsx(ce, { id: "name-dialog-confirm", ref: u, type: "submit", children: t ? v(t.confirmKey) : v("common.save") })
              ] })
            ]
          }
        )
      ]
    }
  );
}
function yE() {
  const e = window.document.createElement("div");
  e.dataset.island = "name-prompt", window.document.body.append(e);
  const t = {};
  He("name-prompt", e, /* @__PURE__ */ c.jsx(vE, { controller: t }));
  const n = t.open;
  if (!n) throw new Error("Mantine name prompt failed to mount");
  return {
    request(o, r, s, a) {
      n({ titleKey: o, labelKey: r, confirmKey: s, submit: a });
    }
  };
}
const bE = {
  chart: "generated.kindChart",
  table: "generated.kindTable",
  qr: "generated.kindQr"
}, mv = {
  bar: "generated.typeBar",
  column: "generated.typeColumn",
  line: "generated.typeLine",
  area: "generated.typeArea",
  pie: "generated.typePie",
  donut: "generated.typeDonut",
  scatter: "generated.typeScatter"
};
function Gf(e) {
  return e === "qr" ? "data" : "csv";
}
function wE({ controller: e }) {
  Te();
  const [t, n] = p.useState(null), [o, r] = p.useState(!1), [s, a] = p.useState("chart"), [i, l] = p.useState("csv"), [u, f] = p.useState("bar"), [h, d] = p.useState(""), [m, g] = p.useState(null), [y, b] = p.useState(""), [w, C] = p.useState(""), [x, j] = p.useState(null), [R, A] = p.useState(!1), I = p.useCallback(() => {
    r(!1), n(null), j(null), A(!1);
  }, []);
  e.open = ($) => {
    n($), a($.kind), l($.mode === "replace" ? "json" : Gf($.kind)), f("bar"), d(""), g(null), b($.spec), C(""), j(null), A(!1), r(!0);
  };
  const k = async () => {
    if (i === "json") {
      let z;
      try {
        z = JSON.parse(y);
      } catch {
        throw new Error(v("generated.invalidJson"));
      }
      if (!z || typeof z != "object" || Array.isArray(z))
        throw new Error(v("generated.invalidJson"));
      return { spec: { ...z, kind: s } };
    }
    if (i === "data") {
      if (!w) throw new Error(v("generated.dataRequired"));
      return { spec: { kind: "qr", data: w } };
    }
    if (!m) throw new Error(v("generated.fileRequired"));
    const $ = await m.text();
    return s === "chart" ? { csv: { kind: "chart", chartType: u, text: $, ...h.trim() ? { title: h.trim() } : {} } } : { csv: { kind: "table", text: $ } };
  }, L = async ($) => {
    if ($.preventDefault(), !t || R) return;
    j(null);
    let z;
    try {
      z = await k();
    } catch (D) {
      j(D instanceof Error ? D.message : String(D));
      return;
    }
    A(!0);
    try {
      await t.submit(z), I();
    } catch (D) {
      A(!1), j(D instanceof Error ? D.message : String(D));
    }
  }, P = t?.mode === "replace", _ = s === "qr" ? [{ value: "data", label: v("generated.sourceData") }, { value: "json", label: v("generated.sourceJson") }] : [{ value: "csv", label: v("generated.sourceCsv") }, { value: "json", label: v("generated.sourceJson") }];
  return /* @__PURE__ */ c.jsx(
    st,
    {
      id: "generated-dialog",
      "data-state": o ? "open" : "closed",
      opened: o,
      onClose: I,
      title: v(P ? "generated.replaceTitle" : "generated.insertTitle"),
      centered: !0,
      size: "min(36rem, calc(100vw - 2rem))",
      padding: "lg",
      trapFocus: !0,
      closeOnEscape: !0,
      closeOnClickOutside: !1,
      returnFocus: !0,
      keepMounted: !0,
      keepMountedMode: "display-none",
      closeButtonProps: { "aria-label": v("common.close") },
      children: /* @__PURE__ */ c.jsx("form", { onSubmit: ($) => {
        L($);
      }, children: /* @__PURE__ */ c.jsxs(he, { gap: "sm", children: [
        P ? null : /* @__PURE__ */ c.jsx(
          _o,
          {
            id: "generated-kind",
            fullWidth: !0,
            value: s,
            onChange: ($) => {
              const z = $;
              a(z), l(Gf(z)), j(null);
            },
            data: ["chart", "table", "qr"].map(($) => ({ value: $, label: v(bE[$]) }))
          }
        ),
        P ? null : /* @__PURE__ */ c.jsx(
          _o,
          {
            id: "generated-source",
            fullWidth: !0,
            size: "xs",
            value: i,
            onChange: ($) => {
              l($), j(null);
            },
            data: _
          }
        ),
        i === "csv" ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
          /* @__PURE__ */ c.jsx(
            Ii,
            {
              id: "generated-csv",
              label: v("generated.csvFile"),
              description: v(s === "chart" ? "generated.csvChartHint" : "generated.csvTableHint"),
              accept: ".csv,text/csv",
              value: m,
              onChange: g,
              clearable: !0
            }
          ),
          s === "chart" ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
            /* @__PURE__ */ c.jsx(
              go,
              {
                id: "generated-chart-type",
                label: v("generated.chartType"),
                value: u,
                onChange: ($) => f($.currentTarget.value),
                data: Ap.map(($) => ({ value: $, label: v(mv[$]) }))
              }
            ),
            /* @__PURE__ */ c.jsx(
              Je,
              {
                id: "generated-title",
                label: v("generated.chartTitle"),
                value: h,
                onChange: ($) => d($.currentTarget.value),
                maxLength: 200
              }
            )
          ] }) : null
        ] }) : null,
        i === "data" ? /* @__PURE__ */ c.jsx(
          Je,
          {
            id: "generated-qr-data",
            label: v("generated.qrData"),
            description: v("generated.qrDataHint"),
            value: w,
            onChange: ($) => C($.currentTarget.value),
            autoComplete: "off"
          }
        ) : null,
        i === "json" ? /* @__PURE__ */ c.jsx(
          Fo,
          {
            id: "generated-spec",
            label: v("generated.specJson"),
            description: v("generated.specJsonHint"),
            value: y,
            onChange: ($) => b($.currentTarget.value),
            autosize: !0,
            minRows: 8,
            maxRows: 18,
            styles: { input: { fontFamily: "var(--mantine-font-family-monospace)", fontSize: "0.8rem" } }
          }
        ) : null,
        x ? /* @__PURE__ */ c.jsx(ki, { id: "generated-error", color: "red", variant: "light", children: x }) : null,
        /* @__PURE__ */ c.jsxs(Ao, { justify: "flex-end", gap: "sm", mt: "sm", children: [
          /* @__PURE__ */ c.jsx(ce, { type: "button", variant: "default", onClick: I, children: v("common.cancel") }),
          /* @__PURE__ */ c.jsx(ce, { id: "generated-confirm", type: "submit", loading: R, children: v(P ? "generated.replaceConfirm" : "generated.insertConfirm") })
        ] })
      ] }) })
    }
  );
}
function xE() {
  const e = window.document.createElement("div");
  e.dataset.island = "generated-dialog", window.document.body.append(e);
  const t = {};
  He("generated-dialog", e, /* @__PURE__ */ c.jsx(wE, { controller: t }));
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
let No, Mr = { phase: "idle" };
const hl = /* @__PURE__ */ new Set();
let Pa = null;
const gn = {
  configure(e) {
    No = e;
  },
  subscribe(e) {
    return hl.add(e), () => {
      hl.delete(e);
    };
  },
  snapshot: () => Mr,
  busy: () => Mr.phase !== "idle",
  status(e) {
    tn({ status: e });
  },
  cancel() {
    Pa?.abort();
  }
};
function tn(e) {
  Mr = { ...Mr, ...e };
  for (const t of hl) t();
}
function gv(e) {
  switch (e instanceof Ze ? e.code : "") {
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
async function SE() {
  if (!gn.busy()) {
    tn({ phase: "checking", error: void 0, note: void 0 });
    try {
      const e = await ga("check");
      No.status(e), tn({ phase: "idle", note: e.newer ? void 0 : "updates.current" });
    } catch (e) {
      tn({ phase: "idle", error: gv(e) });
    }
  }
}
function vv(e, t, n) {
  const o = t.studio?.restart;
  return !!o && e.requestId === o.requestId && t.current === (o.rolledBack ? e.current : e.target) && e.workspace === n.workspace && e.executable === n.executable && !n.tokenRequired;
}
async function jE(e) {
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
      if (vv(e, o, r)) return !0;
    } catch {
    }
  }
  return !1;
}
async function CE() {
  const e = Mr.status;
  if (gn.busy() || !e?.studio?.canInstall || !e.newer || !e.latest) return;
  if (No.canSave && !No.canSave()) {
    tn({ phase: "idle", error: "updates.saveFailed", note: void 0 });
    return;
  }
  const t = [...crypto.getRandomValues(new Uint8Array(16))].map((r) => r.toString(16).padStart(2, "0")).join(""), n = new AbortController(), o = No.failedWrites();
  Pa = n, tn({ phase: "downloading", error: void 0, note: void 0 });
  try {
    const r = await Da(), s = { requestId: t, current: e.current, target: e.latest, workspace: r.workspace, executable: r.executable };
    if ((await ga("install", t, e.latest, n.signal)).phase !== "ready") throw new Error();
    n.signal.throwIfAborted(), Pa = null, tn({ phase: "saving" }), await No.save(s, o), tn({ phase: "restarting" });
    try {
      await ga("restart", t);
    } catch (i) {
      if (i instanceof Ze) throw i;
    }
    if (tn({ phase: "reconnecting" }), await jE(s)) {
      window.location.reload();
      return;
    }
    tn({ phase: "idle", error: "updates.reconnectFailed" });
  } catch (r) {
    await ga("cancel", t).catch(() => {
    }), No.discard();
    const s = n.signal.aborted;
    tn({
      phase: "idle",
      error: s ? void 0 : Mr.phase === "saving" ? "updates.saveFailed" : gv(r),
      note: s ? "updates.cancelled" : void 0
    });
  } finally {
    Pa = null;
  }
}
function kE(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function EE({ controller: e }) {
  const { status: t, phase: n, error: o, note: r } = p.useSyncExternalStore(gn.subscribe, gn.snapshot), s = t?.studio, a = n !== "idle", { colorScheme: i, setColorScheme: l } = Ww(), [u, f] = p.useState(!1), [h, d] = p.useState("settings-agents");
  Te();
  const m = p.useRef(null), g = p.useRef(null), y = p.useRef(null);
  function b(x = "settings-agents", j) {
    d(x), j && (m.current && (m.current.checked = j.follow), g.current && (g.current.value = j.language)), f(!0);
  }
  function w() {
    gn.busy() || f(!1);
  }
  p.useLayoutEffect(() => {
    e.current = { open: b, close: w, isOpen: () => u };
  }), p.useLayoutEffect(() => {
    const x = y.current;
    if (x)
      return Object.defineProperty(x, "open", {
        configurable: !0,
        get: () => u
      }), Object.defineProperty(x, "close", {
        configurable: !0,
        value: (j) => w()
      }), () => {
        delete x.open, delete x.close;
      };
  }, [u]), p.useEffect(() => () => {
    e.current = null;
  }, [e]);
  function C(x) {
    x.preventDefault(), x.nativeEvent.submitter?.value === "cancel" && w();
  }
  return /* @__PURE__ */ c.jsx(st, { ref: y, id: "settings-dialog", "data-state": u ? "open" : "closed", opened: u, onClose: w, title: null, withCloseButton: !1, centered: !0, size: "xl", withinPortal: !1, keepMounted: !0, keepMountedMode: "display-none", children: /* @__PURE__ */ c.jsx("form", { id: "settings-form", onSubmit: C, children: /* @__PURE__ */ c.jsxs(he, { gap: "md", children: [
    /* @__PURE__ */ c.jsxs(xe, { justify: "space-between", align: "flex-start", children: [
      /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsx(Z, { size: "xs", c: "dimmed", children: v("settings.preferences") }),
        /* @__PURE__ */ c.jsx(Z, { component: "h2", fw: 700, children: v("settings.openButton") })
      ] }),
      /* @__PURE__ */ c.jsx(ce, { id: "settings-close", type: "submit", value: "cancel", variant: "subtle", disabled: a, title: v("common.close"), "aria-label": v("common.close"), children: "×" })
    ] }),
    /* @__PURE__ */ c.jsxs(Ae, { value: h, onChange: (x) => {
      a || d(x);
    }, variant: "separated", keepMounted: !0, keepMountedMode: "display-none", children: [
      /* @__PURE__ */ c.jsxs(Ae.Item, { id: "settings-agents", className: "settings-section", value: "settings-agents", children: [
        /* @__PURE__ */ c.jsx(Ae.Control, { children: /* @__PURE__ */ c.jsxs(xe, { gap: "sm", children: [
          /* @__PURE__ */ c.jsx("i", { className: "ph ph-robot", "aria-hidden": "true" }),
          /* @__PURE__ */ c.jsxs(he, { gap: 0, children: [
            /* @__PURE__ */ c.jsx(Z, { size: "xs", c: "dimmed", children: v("settings.collaboration") }),
            /* @__PURE__ */ c.jsx(Z, { id: "settings-agents-heading", fw: 600, children: v("settings.aiAgents") })
          ] })
        ] }) }),
        /* @__PURE__ */ c.jsx(Ae.Panel, { children: /* @__PURE__ */ c.jsxs(he, { gap: "sm", children: [
          /* @__PURE__ */ c.jsx(ce, { id: "agents", type: "button", leftSection: /* @__PURE__ */ c.jsx("i", { className: "ph ph-plugs-connected", "aria-hidden": "true" }), children: v("agents.dialogTitle") }),
          /* @__PURE__ */ c.jsx(jn, { id: "setting-follow", ref: m, defaultChecked: !0, label: v("agents.followChanges") }),
          /* @__PURE__ */ c.jsx(Z, { size: "sm", c: "dimmed", children: v("agents.followHint") })
        ] }) })
      ] }),
      /* @__PURE__ */ c.jsxs(Ae.Item, { id: "settings-document", className: "settings-section", value: "settings-document", children: [
        /* @__PURE__ */ c.jsx(Ae.Control, { children: /* @__PURE__ */ c.jsxs(xe, { gap: "sm", children: [
          /* @__PURE__ */ c.jsx("i", { className: "ph ph-file", "aria-hidden": "true" }),
          /* @__PURE__ */ c.jsxs(he, { gap: 0, children: [
            /* @__PURE__ */ c.jsx(Z, { size: "xs", c: "dimmed", children: v("settings.project") }),
            /* @__PURE__ */ c.jsx(Z, { id: "settings-document-heading", fw: 600, children: v("settings.projectActions") })
          ] })
        ] }) }),
        /* @__PURE__ */ c.jsx(Ae.Panel, { children: /* @__PURE__ */ c.jsxs(he, { gap: "sm", children: [
          /* @__PURE__ */ c.jsx(ce, { id: "rename-project", type: "button", variant: "default", disabled: !0, leftSection: /* @__PURE__ */ c.jsx("i", { className: "ph ph-pencil-simple", "aria-hidden": "true" }), children: v("projects.renameButton") }),
          /* @__PURE__ */ c.jsx(ce, { id: "duplicate-project", type: "button", variant: "default", disabled: !0, leftSection: /* @__PURE__ */ c.jsx("i", { className: "ph ph-copy", "aria-hidden": "true" }), children: v("projects.duplicateButton") }),
          /* @__PURE__ */ c.jsx(ce, { id: "reload", type: "button", variant: "default", disabled: !0, leftSection: /* @__PURE__ */ c.jsx("i", { className: "ph ph-arrows-clockwise", "aria-hidden": "true" }), children: v("projects.reloadButton") }),
          /* @__PURE__ */ c.jsx(ce, { id: "delete-project", type: "button", color: "red", variant: "light", disabled: !0, leftSection: /* @__PURE__ */ c.jsx("i", { className: "ph ph-trash", "aria-hidden": "true" }), children: v("projects.deleteButton") })
        ] }) })
      ] }),
      /* @__PURE__ */ c.jsxs(Ae.Item, { id: "settings-fonts", className: "settings-section", value: "settings-fonts", children: [
        /* @__PURE__ */ c.jsx(Ae.Control, { children: /* @__PURE__ */ c.jsxs(xe, { gap: "sm", children: [
          /* @__PURE__ */ c.jsx("i", { className: "ph ph-text-aa", "aria-hidden": "true" }),
          /* @__PURE__ */ c.jsxs(he, { gap: 0, children: [
            /* @__PURE__ */ c.jsx(Z, { size: "xs", c: "dimmed", children: v("settings.workspace") }),
            /* @__PURE__ */ c.jsx(Z, { id: "settings-fonts-heading", fw: 600, children: v("toolbar.fontsButton") })
          ] })
        ] }) }),
        /* @__PURE__ */ c.jsx(Ae.Panel, { children: /* @__PURE__ */ c.jsxs(he, { gap: "sm", children: [
          /* @__PURE__ */ c.jsx(Z, { className: "hint", size: "sm", c: "dimmed", children: v("fonts.settingsHint") }),
          /* @__PURE__ */ c.jsx(ce, { id: "settings-fonts-open", type: "button", variant: "default", leftSection: /* @__PURE__ */ c.jsx("i", { className: "ph ph-arrow-square-out", "aria-hidden": "true" }), children: v("fonts.openTools") })
        ] }) })
      ] }),
      /* @__PURE__ */ c.jsxs(Ae.Item, { id: "settings-application", className: "settings-section", value: "settings-application", children: [
        /* @__PURE__ */ c.jsx(Ae.Control, { children: /* @__PURE__ */ c.jsxs(xe, { gap: "sm", children: [
          /* @__PURE__ */ c.jsx("i", { className: "ph ph-gear-six", "aria-hidden": "true" }),
          /* @__PURE__ */ c.jsxs(he, { gap: 0, children: [
            /* @__PURE__ */ c.jsx(Z, { size: "xs", c: "dimmed", children: v("settings.application") }),
            /* @__PURE__ */ c.jsx(Z, { id: "settings-application-heading", fw: 600, children: v("settings.updatesControl") })
          ] })
        ] }) }),
        /* @__PURE__ */ c.jsx(Ae.Panel, { children: /* @__PURE__ */ c.jsxs(he, { gap: "sm", children: [
          /* @__PURE__ */ c.jsx(go, { id: "setting-language", ref: g, label: /* @__PURE__ */ c.jsx("span", { "data-i18n": "settings.languageLabel", children: v("settings.languageLabel") }), defaultValue: "en", data: [
            { value: "en", label: v("settings.languageEnglish") },
            { value: "fr", label: v("settings.languageFrench") },
            { value: "de", label: v("settings.languageGerman") }
          ] }),
          /* @__PURE__ */ c.jsx(
            zt.Wrapper,
            {
              id: "setting-appearance-wrapper",
              label: v("settings.appearance"),
              labelElement: "div",
              labelProps: { id: "setting-appearance-label" },
              children: /* @__PURE__ */ c.jsx(
                _o,
                {
                  id: "setting-appearance",
                  name: "setting-appearance",
                  "aria-labelledby": "setting-appearance-label",
                  fullWidth: !0,
                  value: i === "auto" ? "system" : i,
                  onChange: (x) => {
                    x === "system" ? l("auto") : (x === "light" || x === "dark") && l(x);
                  },
                  data: [
                    { value: "system", label: v("settings.appearanceSystem") },
                    { value: "light", label: v("settings.appearanceLight") },
                    { value: "dark", label: v("settings.appearanceDark") }
                  ]
                }
              )
            }
          ),
          /* @__PURE__ */ c.jsxs(he, { id: "setting-program", gap: 2, children: [
            /* @__PURE__ */ c.jsxs(Z, { size: "sm", children: [
              /* @__PURE__ */ c.jsx("span", { "data-i18n": "settings.version", children: v("settings.version") }),
              " ",
              /* @__PURE__ */ c.jsx("code", { id: "setting-version" })
            ] }),
            /* @__PURE__ */ c.jsxs(Z, { size: "sm", children: [
              /* @__PURE__ */ c.jsx("span", { "data-i18n": "settings.executable", children: v("settings.executable") }),
              " ",
              /* @__PURE__ */ c.jsx("code", { id: "setting-executable", style: { wordBreak: "break-all" } })
            ] })
          ] }),
          /* @__PURE__ */ c.jsx(ce, { id: "shutdown", type: "button", color: "red", variant: "light", hidden: !0, leftSection: /* @__PURE__ */ c.jsx("i", { className: "ph ph-power", "aria-hidden": "true" }), children: v("app.stop") })
        ] }) })
      ] }),
      /* @__PURE__ */ c.jsxs(Ae.Item, { id: "settings-updates", className: "settings-section", value: "settings-updates", children: [
        /* @__PURE__ */ c.jsx(Ae.Control, { children: /* @__PURE__ */ c.jsxs(xe, { gap: "sm", children: [
          /* @__PURE__ */ c.jsx("i", { className: "ph ph-download-simple", "aria-hidden": "true" }),
          /* @__PURE__ */ c.jsx(Z, { fw: 600, children: v("updates.title") })
        ] }) }),
        /* @__PURE__ */ c.jsx(Ae.Panel, { children: /* @__PURE__ */ c.jsxs(he, { gap: "sm", "aria-busy": a, children: [
          /* @__PURE__ */ c.jsxs(xe, { gap: "lg", children: [
            /* @__PURE__ */ c.jsxs(he, { gap: 0, children: [
              /* @__PURE__ */ c.jsx(Z, { size: "xs", c: "dimmed", children: v("updates.installed") }),
              /* @__PURE__ */ c.jsx(Z, { fw: 600, id: "update-installed", children: t?.current ?? "—" })
            ] }),
            /* @__PURE__ */ c.jsxs(he, { gap: 0, children: [
              /* @__PURE__ */ c.jsx(Z, { size: "xs", c: "dimmed", children: v("updates.available") }),
              /* @__PURE__ */ c.jsx(Z, { fw: 600, id: "update-available", children: t?.latest ?? v("updates.unknown") })
            ] }),
            /* @__PURE__ */ c.jsxs(he, { gap: 0, children: [
              /* @__PURE__ */ c.jsx(Z, { size: "xs", c: "dimmed", children: v("updates.installation") }),
              /* @__PURE__ */ c.jsx(Z, { fw: 600, id: "update-owner", children: s ? v(`updates.owner.${s.owner}`) : v("updates.owner.hosted") })
            ] })
          ] }),
          s?.owner === "managed" && /* @__PURE__ */ c.jsx(Z, { size: "sm", children: v("updates.managed", { manager: s.manager ?? "" }) }),
          s?.owner === "repair" && /* @__PURE__ */ c.jsx(Z, { size: "sm", children: v("updates.repair") }),
          !s && /* @__PURE__ */ c.jsx(Z, { size: "sm", children: v("updates.unavailable") }),
          s?.canInstall && t?.newer && /* @__PURE__ */ c.jsx(Z, { size: "sm", children: v("updates.explain") }),
          /* @__PURE__ */ c.jsxs(xe, { gap: "xs", children: [
            /* @__PURE__ */ c.jsx(
              ce,
              {
                id: "update-check-now",
                type: "button",
                variant: "default",
                disabled: !s || a,
                onClick: () => {
                  SE();
                },
                children: v("updates.checkNow")
              }
            ),
            s?.canInstall && t?.newer && /* @__PURE__ */ c.jsx(
              ce,
              {
                id: "update-restart",
                type: "button",
                disabled: a,
                onClick: () => {
                  CE();
                },
                children: v("updates.install")
              }
            ),
            n === "downloading" && /* @__PURE__ */ c.jsx(
              ce,
              {
                type: "button",
                variant: "subtle",
                id: "update-cancel",
                onClick: gn.cancel,
                children: v("common.cancel")
              }
            )
          ] }),
          /* @__PURE__ */ c.jsxs(xe, { gap: "xs", "aria-live": "polite", hidden: !a && !o && !r, children: [
            a && /* @__PURE__ */ c.jsx(Jp, { size: "xs" }),
            /* @__PURE__ */ c.jsx(Z, { id: "update-note", size: "sm", role: o ? "alert" : "status", c: o ? "red" : void 0, children: a ? v(`updates.phase.${n}`) : o ? v(o) : r ? v(r) : "" })
          ] }),
          /* @__PURE__ */ c.jsx(
            jn,
            {
              id: "setting-update-check",
              disabled: a,
              label: v("updates.dailyCheckSetting"),
              description: v("updates.schedule")
            }
          )
        ] }) })
      ] })
    ] })
  ] }) }) });
}
function RE() {
  const e = kE("settings-dialog-mount"), t = { current: null };
  return He("settings", e, /* @__PURE__ */ c.jsx(EE, { controller: t })), {
    open: (n, o) => t.current?.open(n, o),
    close: () => t.current?.close(),
    isOpen: () => t.current?.isOpen() ?? !1
  };
}
const bs = "assemblash-restart-v1";
function NE(e) {
  const t = JSON.stringify(e);
  if (sessionStorage.setItem(bs, t), sessionStorage.getItem(bs) !== t) throw new Error("could not save the view");
}
function PE() {
  const e = `${bs}.probe`;
  try {
    sessionStorage.setItem(e, "1");
    const t = sessionStorage.getItem(e) === "1";
    return sessionStorage.removeItem(e), t;
  } catch {
    return !1;
  }
}
function yv() {
  try {
    sessionStorage.removeItem(bs);
  } catch {
  }
}
async function TE() {
  try {
    const e = sessionStorage.getItem(bs);
    if (!e) return null;
    const t = JSON.parse(e);
    if (!t.identity || !Array.isArray(t.tabs) || !Array.isArray(t.runs)) return null;
    const [n, o] = await Promise.all([Ip(), Da()]);
    if (!vv(t.identity, n, o)) return null;
    for (const r of t.tabs)
      if (!Array.isArray(r.selection) || !r.selection.every((s) => typeof s == "string") || typeof r.layerQuery != "string" || !["history", "properties", "activity", "layers"].includes(r.activeDock) || r.pan && (!Number.isFinite(r.pan.x) || !Number.isFinite(r.pan.y)) || r.zoom !== null && !Number.isFinite(r.zoom) || r.template && (!Array.isArray(r.template.batch) || !Array.isArray(r.template.values) || !r.template.values.every((s) => Array.isArray(s) && s.every((a) => typeof a == "string")))) return null;
    return { view: t, rolledBack: n.studio?.restart?.rolledBack ?? !1 };
  } catch {
    return null;
  }
}
function ME(e, t) {
  const n = new Set(t), o = e.filter((a) => !n.has(a)), r = e.findIndex((a) => n.has(a)), s = r < 0 ? o.length : e.slice(0, r).filter((a) => !n.has(a)).length;
  return [...o.slice(0, s), ...t, ...o.slice(s)];
}
const Ar = 64;
class AE {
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
    if (this.entries.length >= Ar) throw new RangeError(`at most ${Ar} tabs`);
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
function nd(e) {
  const t = { projects: [], active: null };
  if (!e || typeof e != "object" || Array.isArray(e)) return t;
  const n = e.projects;
  if (!Array.isArray(n)) return t;
  const o = [];
  for (const s of n)
    if (!(typeof s != "string" || s.length === 0 || o.includes(s)) && (o.push(s), o.length === Ar))
      break;
  const r = e.active;
  return {
    projects: o,
    active: typeof r == "string" && o.includes(r) ? r : o[0] ?? null
  };
}
function IE(e, t) {
  const n = t.trim().toLocaleLowerCase();
  return e.filter((o) => !n || o.toLocaleLowerCase().includes(n));
}
function DE(e, t, n = Ar) {
  if (e.length === 0) return { kind: "empty" };
  const o = e.filter((r) => !t.includes(r));
  return t.length + o.length > n ? { kind: "tooMany", count: e.length, max: n } : { kind: "open", pages: [...e], toOpen: o, order: ME(t, e) };
}
const Oc = {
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
function LE({ host: e, controller: t, boundary: n }) {
  const [o, r] = p.useState({
    projects: [],
    query: "",
    currentProject: null,
    unreadable: []
  }), [s, a] = p.useState(""), i = p.useRef(""), [l, u] = p.useState(v("projects.searchPlaceholder")), [f, h] = p.useState(!1), [d, m] = p.useState(-1), [g, y] = p.useState(t.pageSets), b = Te(), w = p.useRef(null), C = p.useRef(!1), x = p.useRef(void 0), j = p.useRef(o);
  j.current = o, p.useEffect(() => (t.setProjects = (E) => {
    if (j.current = E, r(E), m(-1), !E.query) {
      const T = E.currentProject ? E.projects.find((O) => O.id === E.currentProject) : void 0;
      u(T?.name ?? T?.id ?? (E.projects.length ? v("projects.searchPlaceholder") : v("projects.none")));
    }
  }, t.setCurrentProject = (E) => {
    const T = j.current, O = { ...T, currentProject: E };
    j.current = O, r(O);
    const V = E ? T.projects.find((q) => q.id === E) : void 0;
    u(V?.name ?? V?.id ?? (T.projects.length ? v("projects.searchPlaceholder") : v("projects.none")));
  }, t.setPageSets = (E) => y(E), y(t.pageSets), t.focus = () => w.current?.focus(), t.setOpen = (E) => {
    h((T) => {
      const O = E ?? !T;
      return O && !T && (C.current = !0), O;
    }), E === !1 && m(-1);
  }, () => {
    window.clearTimeout(x.current), t.setProjects = () => {
    }, t.setCurrentProject = () => {
    }, t.setPageSets = () => {
    }, t.focus = () => {
    }, t.setOpen = () => {
    };
  }), [t]), p.useEffect(() => {
    e.openChanged?.(f), f && C.current && w.current?.focus(), C.current = !1;
  }, [f]), p.useEffect(() => {
    if (s) return;
    const E = o.currentProject ? o.projects.find((T) => T.id === o.currentProject) : void 0;
    u(E?.name ?? E?.id ?? (o.projects.length ? v("projects.searchPlaceholder") : v("projects.none")));
  }, [b]), p.useEffect(() => {
    const E = (T) => {
      (!(T.target instanceof Node) || !n.contains(T.target)) && (h(!1), m(-1));
    };
    return document.addEventListener("pointerdown", E), () => document.removeEventListener("pointerdown", E);
  }, [n]);
  function R(E) {
    h(E), E || m(-1);
  }
  function A(E) {
    const T = { ...j.current, currentProject: E.id };
    j.current = T, r(T), u(E.name ?? E.id), i.current = "", a(""), w.current && (w.current.value = ""), w.current?.blur(), R(!1), e.openProject(E.id);
  }
  function I(E) {
    i.current = E, a(E), window.clearTimeout(x.current), x.current = window.setTimeout(() => e.search(E.trim()), 150);
  }
  function k(E) {
    i.current = "", a(""), w.current && (w.current.value = ""), w.current?.blur(), R(!1), e.openPageSet(E);
  }
  const L = IE(g, s), P = o.projects.length + L.length, _ = (E) => E < o.projects.length ? `project-option-${E}` : `page-set-option-${E - o.projects.length}`;
  function $(E) {
    if (f || R(!0), P === 0) return;
    const T = E > 0 ? 0 : P - 1, O = d < 0 ? T : Math.max(0, Math.min(P - 1, d + E));
    m(O), window.requestAnimationFrame(() => {
      document.getElementById(_(O))?.scrollIntoView({ block: "nearest" });
    });
  }
  const z = s.trim().toLocaleLowerCase(), D = o.unreadable.filter((E) => !z || E.id.toLocaleLowerCase().includes(z)), B = o.projects.length === 0 && L.length === 0 && D.length === 0 ? o.query ? v("projects.noMatching") : v("projects.none") : "", M = f && d >= 0 && d < P ? _(d) : void 0;
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx("i", { className: "ph ph-magnifying-glass", "aria-hidden": "true" }),
    /* @__PURE__ */ c.jsx(
      Je,
      {
        id: "project-search",
        "data-current-project": o.currentProject ?? "",
        ref: w,
        type: "search",
        autoComplete: "off",
        defaultValue: "",
        placeholder: l,
        "aria-label": v("projects.searchPlaceholder"),
        "aria-controls": "project-options",
        "aria-expanded": f,
        "aria-autocomplete": "list",
        "aria-activedescendant": M,
        role: "combobox",
        onChange: (E) => I(E.currentTarget.value),
        onFocus: () => R(!0),
        onKeyDown: (E) => {
          if (E.key === "ArrowDown" || E.key === "ArrowUp") {
            E.preventDefault(), $(E.key === "ArrowDown" ? 1 : -1);
            return;
          }
          if (E.key === "Escape") {
            R(!1);
            return;
          }
          if (E.key !== "Enter") return;
          const T = w.current?.value ?? i.current;
          T !== i.current && (i.current = T, a(T));
          const O = d >= o.projects.length ? L[d - o.projects.length] : void 0;
          if (O) {
            E.preventDefault(), k(O);
            return;
          }
          const V = o.projects[d], q = T.trim().toLocaleLowerCase(), U = o.projects.find(
            (G) => G.id.toLocaleLowerCase() === q || (G.name ?? G.id).toLocaleLowerCase() === q
          ) ?? V;
          U && (E.preventDefault(), A(U));
        }
      }
    ),
    /* @__PURE__ */ c.jsx(
      ce,
      {
        id: "project-picker-toggle",
        className: "project-picker-toggle",
        type: "button",
        variant: "subtle",
        "aria-label": v("projects.showButton"),
        "aria-controls": "project-options",
        "aria-expanded": f,
        onClick: () => {
          const E = !f;
          E && (C.current = !0), R(E);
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
        "aria-label": v("projects.optionsLabel"),
        hidden: !f,
        children: [
          f && o.projects.map((E, T) => /* @__PURE__ */ c.jsxs(
            ce,
            {
              id: `project-option-${T}`,
              className: `project-option${T === d ? " active" : ""}`,
              styles: Oc,
              type: "button",
              variant: "subtle",
              title: E.name ?? E.id,
              "data-project-id": E.id,
              role: "option",
              "aria-selected": E.id === o.currentProject,
              onClick: () => A(E),
              children: [
                /* @__PURE__ */ c.jsx("strong", { children: E.name ?? E.id }),
                /* @__PURE__ */ c.jsx(
                  "span",
                  {
                    className: "project-option-count",
                    "data-i18n-count": "projects.layerCount",
                    "data-count": String(E.layers),
                    children: yt("projects.layerCount", E.layers)
                  }
                )
              ]
            },
            E.id
          )),
          f && D.map((E) => /* @__PURE__ */ c.jsxs(
            ce,
            {
              className: "project-option project-option-unreadable",
              styles: Oc,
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
                /* @__PURE__ */ c.jsx("span", { className: "project-option-count", children: v("projects.unreadable") })
              ]
            },
            `unreadable:${E.id}`
          )),
          f && L.length > 0 ? /* @__PURE__ */ c.jsx("p", { className: "project-options-heading", role: "presentation", children: v("pageSets.heading") }) : null,
          f && L.map((E, T) => /* @__PURE__ */ c.jsxs(
            ce,
            {
              id: `page-set-option-${T}`,
              className: `project-option page-set-option${o.projects.length + T === d ? " active" : ""}`,
              styles: Oc,
              type: "button",
              variant: "subtle",
              title: v("pageSets.openLabel", { set: E }),
              "data-page-set": E,
              role: "option",
              "aria-selected": !1,
              onClick: () => k(E),
              children: [
                /* @__PURE__ */ c.jsxs("strong", { children: [
                  /* @__PURE__ */ c.jsx("i", { className: "ph ph-files", "aria-hidden": "true" }),
                  " ",
                  E
                ] }),
                /* @__PURE__ */ c.jsx("span", { className: "project-option-count", children: v("pageSets.option") })
              ]
            },
            `set:${E}`
          )),
          f && B ? /* @__PURE__ */ c.jsx("p", { className: "project-options-empty", children: B }) : null
        ]
      }
    )
  ] });
}
function OE(e, t) {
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
  }, o = He(
    "project-picker",
    t,
    /* @__PURE__ */ c.jsx(
      LE,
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
function $E(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function Jf(e) {
  return e.kind ?? "text";
}
const zE = 384;
function FE({ host: e, projectController: t }) {
  const [n, o] = p.useState([]), [r, s] = p.useState(() => /* @__PURE__ */ new Map()), [a, i] = p.useState([]), [l, u] = p.useState(""), [f, h] = p.useState([]), [d, m] = p.useState(!1), [g, y] = p.useState(!1);
  Te();
  const [b, w] = p.useState(null), C = p.useRef([]), x = p.useRef(d);
  x.current = d;
  const j = p.useRef(null), R = p.useRef(null);
  function A() {
    for (const M of C.current) URL.revokeObjectURL(M);
    C.current = [];
  }
  function I() {
    const M = {};
    for (const E of n) {
      const T = r.get(E.name);
      T && (M[E.name] = T);
    }
    return M;
  }
  function k(M, E) {
    s((T) => new Map(T).set(M, E));
  }
  async function L(M, E) {
    A(), h([]);
    const T = E.previews;
    if (T && T.length === E.variants.length) {
      h(E.variants.map((V, q) => ({ variant: V, url: T[q] ?? "" })));
      return;
    }
    const O = await Promise.all(E.variants.map(async (V) => {
      const q = await jr(Wc(M, V.name));
      return C.current.push(q), { variant: V, url: q };
    }));
    h(O);
  }
  async function P(M) {
    await e.guard(v("templates.downloadButton"), async () => {
      const E = e.project();
      if (!E) return;
      const T = URL.createObjectURL(await Os(Wc(E, M))), O = document.createElement("a");
      O.href = T, O.download = `${M}.png`, O.click(), setTimeout(() => URL.revokeObjectURL(T), 1e3);
    });
  }
  async function _(M, E) {
    await e.guard(M, async () => {
      const T = e.project();
      if (!T) return;
      const O = await Jy(T, E, 1, zE);
      await L(T, O), e.say(yt("templates.renderedCount", O.variants.length, {
        what: M,
        version: we(O.templateVersion)
      }));
    });
  }
  async function $(M = null) {
    const E = e.project();
    if (s(/* @__PURE__ */ new Map()), i([]), u(""), A(), h([]), !E) {
      o([]), x.current = !1, m(!1);
      return;
    }
    const T = await Gy(E), O = T.isTemplate ? T.slots : [];
    o(O), x.current = O.length > 0, m(O.length > 0);
    const V = /* @__PURE__ */ new Map();
    for (const q of O)
      Jf(q) === "color" && V.set(q.name, "#000000");
    if (M) {
      for (const [q, F] of M.values)
        O.some((U) => U.name === q) && V.set(q, F);
      i([...M.batch]), u(M.variantName);
    }
    s(V);
  }
  p.useLayoutEffect(() => {
    t.current = {
      projectChanged: $,
      draft: () => ({ values: new Map(r), batch: [...a], variantName: l }),
      setOpen: y,
      isVisible: () => x.current
    };
  }), p.useEffect(() => () => {
    t.current = null, A();
  }, [t]);
  async function z(M) {
    const E = M.currentTarget.files?.[0];
    M.currentTarget.value = "", E && await e.guard(v("templates.loadValues"), async () => {
      if (E.name.toLowerCase().endsWith(".csv")) {
        const V = e.project();
        if (!V) return;
        const q = await Zy(V, await E.text());
        i(q), e.say(yt("templates.loadedVariants", q.length, { file: E.name }));
        return;
      }
      const T = JSON.parse(await E.text());
      if (!Array.isArray(T)) throw new Error(v("templates.expectedArray"));
      const O = [];
      for (const V of T) {
        const q = V;
        if (typeof q.name != "string") throw new Error(v("templates.missingName"));
        const F = {};
        for (const [U, G] of Object.entries(q.values ?? {})) F[U] = String(G);
        O.push({ name: q.name, values: F });
      }
      i(O), e.say(yt("templates.loadedVariants", O.length, { file: E.name }));
    });
  }
  async function D(M) {
    const E = M.currentTarget.files?.[0];
    M.currentTarget.value = "";
    const T = b;
    w(null), !(!E || !T) && await e.guard(v("templates.importImage"), async () => {
      const O = e.project();
      if (!O) return;
      const V = await Bl(O, E);
      k(T, V.asset.id), await e.refresh(), s((q) => new Map(q)), e.say(v("templates.importedImage", { file: E.name, slot: T }));
    });
  }
  const B = e.document()?.assets ?? [];
  return /* @__PURE__ */ c.jsxs(he, { component: "section", id: "templates", className: g ? "templates open" : "templates", hidden: !d, gap: "md", "aria-label": v("templates.drawerLabel"), children: [
    /* @__PURE__ */ c.jsxs(xe, { justify: "space-between", align: "flex-start", children: [
      /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsx(Z, { size: "xs", c: "dimmed", children: v("templates.workspace") }),
        /* @__PURE__ */ c.jsx(Z, { component: "h2", fw: 700, children: v("templates.buildVariants") })
      ] }),
      /* @__PURE__ */ c.jsx(ce, { id: "templates-close", type: "button", variant: "subtle", title: v("templates.close"), "aria-label": v("common.close"), children: "×" })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 18rem), 1fr))", gap: "var(--mantine-spacing-md)" }, children: [
      /* @__PURE__ */ c.jsxs(he, { gap: "sm", children: [
        /* @__PURE__ */ c.jsx(Z, { component: "h3", fw: 600, children: v("templates.fillSlots") }),
        /* @__PURE__ */ c.jsx(he, { id: "slot-form", gap: "sm", children: n.map((M) => {
          const E = Jf(M), T = r.get(M.name) ?? (E === "color" ? "#000000" : "");
          return /* @__PURE__ */ c.jsxs(he, { gap: 4, "data-slot": M.name, children: [
            E === "image" ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
              /* @__PURE__ */ c.jsx(mr, { label: `${M.name}${M.required ? " *" : ""}`, title: M.description ?? void 0, "data-slot": M.name, value: r.get(M.name) ?? "", onChange: (O) => k(M.name, O ?? ""), data: [{ value: "", label: v(B.length ? "templates.leaveAsIs" : "templates.noImages") }, ...B.map((O) => ({ value: O.id, label: O.path }))] }),
              /* @__PURE__ */ c.jsx(ce, { type: "button", size: "xs", variant: "default", onClick: () => {
                w(M.name), j.current?.click();
              }, children: v("templates.importButton") })
            ] }) : E === "color" ? /* @__PURE__ */ c.jsx(Je, { type: "color", label: `${M.name}${M.required ? " *" : ""}`, title: M.description ?? void 0, "data-slot": M.name, value: T, onChange: (O) => k(M.name, O.currentTarget.value) }) : /* @__PURE__ */ c.jsx(Je, { label: `${M.name}${M.required ? " *" : ""}`, title: M.description ?? void 0, "data-slot": M.name, value: T, onChange: (O) => k(M.name, O.currentTarget.value) }),
            M.description && /* @__PURE__ */ c.jsx(Z, { size: "xs", c: "dimmed", children: M.description })
          ] }, M.name);
        }) }),
        /* @__PURE__ */ c.jsx("input", { ref: j, id: "slot-image-file", type: "file", accept: "image/*,.svg", hidden: !0, onChange: (M) => {
          D(M);
        } }),
        /* @__PURE__ */ c.jsxs(xe, { align: "end", wrap: "wrap", children: [
          /* @__PURE__ */ c.jsx(ce, { id: "preview-variant", type: "button", onClick: () => {
            _(v("templates.preview"), [{ name: "preview", values: I() }]);
          }, children: v("templates.preview") }),
          /* @__PURE__ */ c.jsx(Je, { id: "variant-name", label: v("templates.variantName"), value: l, onChange: (M) => u(M.currentTarget.value) }),
          /* @__PURE__ */ c.jsx(ce, { id: "add-variant", type: "button", variant: "default", onClick: () => {
            const M = l.trim();
            if (!M) {
              e.say(v("templates.variantNameRequired"), "error");
              return;
            }
            i((E) => [...E, { name: M, values: I() }]), u(""), e.say(v("templates.addedToBatch", { name: M }));
          }, children: v("templates.addToBatch") })
        ] })
      ] }),
      /* @__PURE__ */ c.jsxs(he, { gap: "sm", children: [
        /* @__PURE__ */ c.jsx(Z, { component: "h3", fw: 600, children: v("templates.batch") }),
        /* @__PURE__ */ c.jsx(he, { component: "ol", id: "variant-rows", gap: "xs", m: 0, p: 0, children: a.map((M, E) => /* @__PURE__ */ c.jsx(Vt, { component: "li", withBorder: !0, p: "xs", children: /* @__PURE__ */ c.jsxs(xe, { justify: "space-between", align: "flex-start", wrap: "nowrap", children: [
          /* @__PURE__ */ c.jsxs(he, { gap: 2, style: { minWidth: 0 }, children: [
            /* @__PURE__ */ c.jsx(Z, { fw: 600, children: M.name }),
            /* @__PURE__ */ c.jsx(Z, { size: "xs", c: "dimmed", children: Object.entries(M.values).map(([T, O]) => `${T}=${O}`).join("  ") })
          ] }),
          /* @__PURE__ */ c.jsx(ce, { type: "button", size: "xs", variant: "subtle", onClick: () => i((T) => T.filter((O, V) => V !== E)), children: v("templates.removeButton") })
        ] }) }, `${E}-${M.name}`)) }),
        /* @__PURE__ */ c.jsx("input", { ref: R, id: "values-file", type: "file", accept: "application/json,.json,text/csv,.csv", hidden: !0, onChange: (M) => {
          z(M);
        } }),
        /* @__PURE__ */ c.jsxs(xe, { wrap: "wrap", children: [
          /* @__PURE__ */ c.jsx(ce, { id: "load-values", type: "button", variant: "default", onClick: () => R.current?.click(), children: v("templates.loadJson") }),
          /* @__PURE__ */ c.jsx(ce, { id: "render-batch", type: "button", disabled: !a.length, onClick: () => {
            _(v("templates.renderBatch"), a);
          }, children: a.length ? yt("templates.renderVariants", a.length) : v("templates.renderBatch") }),
          /* @__PURE__ */ c.jsx(ce, { id: "clear-batch", type: "button", variant: "default", disabled: !a.length, onClick: () => i([]), children: v("templates.clear") })
        ] })
      ] }),
      /* @__PURE__ */ c.jsxs(he, { gap: "sm", children: [
        /* @__PURE__ */ c.jsx(Z, { component: "h3", fw: 600, children: v("templates.renderedVariants") }),
        /* @__PURE__ */ c.jsx("div", { id: "gallery", style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(12rem, 1fr))", gap: "var(--mantine-spacing-sm)" }, children: f.map(({ variant: M, url: E }) => /* @__PURE__ */ c.jsxs(Vt, { component: "figure", withBorder: !0, p: "sm", m: 0, children: [
          /* @__PURE__ */ c.jsx("img", { src: E, alt: v("templates.variantAlt", { name: M.name }), decoding: "async", style: { display: "block", width: "100%", height: "auto" } }),
          /* @__PURE__ */ c.jsxs(he, { component: "figcaption", gap: 4, mt: "sm", children: [
            /* @__PURE__ */ c.jsx(Z, { component: "strong", children: M.name }),
            /* @__PURE__ */ c.jsx(Z, { size: "xs", children: v("templates.bytesSize", { width: we(M.width), height: we(M.height), bytes: we(M.bytes) }) }),
            /* @__PURE__ */ c.jsx(Z, { component: "code", size: "xs", title: M.hash, children: M.hash.replace(/^sha256:/, "").slice(0, 12) }),
            /* @__PURE__ */ c.jsx(ce, { type: "button", variant: "default", size: "xs", onClick: () => {
              P(M.name);
            }, children: v("templates.downloadButton") })
          ] })
        ] }, `${M.name}-${M.hash}`)) })
      ] })
    ] })
  ] });
}
function _E(e) {
  const t = $E("templates-mantine-mount"), n = { current: null };
  return He("templates", t, /* @__PURE__ */ c.jsx(FE, { host: e, projectController: n })), {
    projectChanged: async (o) => {
      await n.current?.projectChanged(o);
    },
    draft: () => n.current?.draft() ?? { values: /* @__PURE__ */ new Map(), batch: [], variantName: "" },
    setOpen: (o) => n.current?.setOpen(o),
    isVisible: () => n.current?.isVisible() ?? !1
  };
}
function Zf(e, t) {
  return !!(e?.group && t?.group && e.group.set === t.group.set);
}
const $c = "application/x-assemblash-tab";
function BE({ images: e, id: t, revision: n }) {
  const o = p.useRef(null);
  return p.useEffect(() => {
    if (n !== null && o.current)
      return e.watch(o.current, t, `${Qy(t)}?view=tab`);
  }, [e, t, n]), /* @__PURE__ */ c.jsx("span", { className: "project-tab-thumb", "aria-hidden": "true", children: /* @__PURE__ */ c.jsx("img", { ref: o, alt: "", "data-tab-thumbnail": t, draggable: !1 }) });
}
function VE({ host: e, bind: t }) {
  Te();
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
  const u = n.some((g) => g.active), f = (g) => {
    const y = n[(g + n.length) % n.length];
    y && i.current?.querySelector(`[data-tab-id="${CSS.escape(y.id)}"]`)?.focus();
  }, h = (g, y, b) => {
    const w = g.key === "ArrowLeft" ? -1 : g.key === "ArrowRight" ? 1 : 0;
    if ((w !== 0 || ["Home", "End", "Delete"].includes(g.key)) && g.stopPropagation(), w !== 0 && g.altKey && g.shiftKey) {
      g.preventDefault(), a.current = b.id, e.move(b.id, y + w);
      return;
    }
    w !== 0 ? (g.preventDefault(), f(y + w)) : g.key === "Home" || g.key === "End" ? (g.preventDefault(), f(g.key === "Home" ? 0 : n.length - 1)) : g.key === "Delete" && (g.preventDefault(), e.close(b.id));
  }, d = (g, y) => {
    g.button === 1 && (g.preventDefault(), e.close(y));
  }, m = (g, y) => {
    const b = g.currentTarget.getBoundingClientRect();
    return g.clientX > b.left + b.width / 2 ? y + 1 : y;
  };
  return /* @__PURE__ */ c.jsx(
    "div",
    {
      ref: i,
      className: "project-tabs",
      role: "tablist",
      "aria-label": v("tabs.label"),
      title: v("tabs.reorderHint"),
      onDragLeave: (g) => {
        g.currentTarget.contains(g.relatedTarget) || s(null);
      },
      children: n.map((g, y) => {
        const b = g.group, w = !!b && !Zf(n[y - 1], g), C = !!b && !Zf(g, n[y + 1]), x = b ? v("tabs.page", { page: b.page, count: b.count, set: b.set }) : "", j = [g.name, x, g.changed ? v("tabs.changed") : ""].filter(Boolean).join(" — ");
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
            "data-drop": r === y ? "before" : r === y + 1 && y === n.length - 1 ? "after" : void 0,
            draggable: !0,
            onDragStart: (R) => {
              R.dataTransfer.setData($c, g.id), R.dataTransfer.effectAllowed = "move";
            },
            onDragOver: (R) => {
              R.dataTransfer.types.includes($c) && (R.preventDefault(), R.dataTransfer.dropEffect = "move", s(m(R, y)));
            },
            onDrop: (R) => {
              const A = R.dataTransfer.getData($c);
              if (s(null), !A) return;
              R.preventDefault();
              const I = n.findIndex((L) => L.id === A);
              let k = m(R, y);
              I >= 0 && I < k && (k -= 1), e.move(A, k);
            },
            onDragEnd: () => s(null),
            children: [
              w && b ? /* @__PURE__ */ c.jsxs("span", { className: "project-tab-group-label", "data-group-label": b.set, title: v("tabs.groupLabel", { set: b.set }), children: [
                /* @__PURE__ */ c.jsx("i", { className: "ph ph-files", "aria-hidden": "true" }),
                b.set
              ] }) : null,
              /* @__PURE__ */ c.jsxs(
                $t,
                {
                  className: "project-tab-button",
                  role: "tab",
                  id: `project-tab-${g.id}`,
                  "data-tab-id": g.id,
                  "aria-selected": g.active,
                  tabIndex: g.active || !u && y === 0 ? 0 : -1,
                  title: j,
                  onClick: () => e.activate(g.id),
                  onAuxClick: (R) => d(R, g.id),
                  onMouseDown: (R) => {
                    R.button === 1 && R.preventDefault();
                  },
                  onKeyDown: (R) => h(R, y, g),
                  children: [
                    b && /* @__PURE__ */ c.jsx("span", { className: "project-tab-page", "data-tab-page": b.page, "aria-hidden": "true", children: b.page }),
                    /* @__PURE__ */ c.jsx(BE, { id: g.id, revision: g.revision, images: e.images }),
                    /* @__PURE__ */ c.jsx("span", { className: "project-tab-name", children: g.name }),
                    x ? /* @__PURE__ */ c.jsx("span", { className: "sr-only", children: `, ${x}` }) : null,
                    g.changed ? /* @__PURE__ */ c.jsx("span", { className: "project-tab-marker", "data-tab-marker": g.id, role: "img", "aria-label": v("tabs.changed") }) : null
                  ]
                }
              ),
              /* @__PURE__ */ c.jsx(
                ci,
                {
                  size: "sm",
                  className: "project-tab-close",
                  "data-tab-close": g.id,
                  tabIndex: -1,
                  "aria-label": v("tabs.close", { name: g.name }),
                  title: v("tabs.close", { name: g.name }),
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
function HE(e, t) {
  let n = [], o = null;
  const r = (s) => {
    o = s, s(n);
  };
  return He("project-tabs", t, /* @__PURE__ */ c.jsx(VE, { host: e, bind: r })), {
    setTabs(s) {
      n = s, o?.(s);
    }
  };
}
const ml = /* @__PURE__ */ new Map();
function od(e) {
  const t = ml.get(e);
  if (t !== void 0) return t;
  try {
    return window.localStorage.getItem(e);
  } catch {
    return null;
  }
}
function rd(e, t) {
  try {
    window.localStorage.setItem(e, t), ml.delete(e);
  } catch {
    ml.set(e, t);
  }
}
const bv = (e) => `assemblash-layout-v1-${e}`, as = (e) => od(bv(e)), Xr = (e, t) => rd(bv(e), t), gl = (e) => e.normalize("NFD").replace(new RegExp("\\p{M}", "gu"), "").toLowerCase();
function WE(e) {
  return e.map((t) => ({
    item: t,
    text: gl(t.label),
    extra: gl(`${t.group} ${t.keywords ?? ""}`)
  }));
}
function Qf(e, t) {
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
function qE(e, t, n = 60) {
  const o = gl(t.trim()).split(/\s+/).filter(Boolean);
  if (!o.length) return e.slice(0, n).map((s) => s.item);
  const r = [];
  for (const { item: s, text: a, extra: i } of e) {
    let l = 0;
    for (const u of o)
      if (l += Math.min(Qf(a, u), 4 + Qf(i, u)), !Number.isFinite(l)) break;
    Number.isFinite(l) && r.push({ item: s, rank: l });
  }
  return r.sort((s, a) => s.rank - a.rank).slice(0, n).map((s) => s.item);
}
function UE(e) {
  return e === "canvas" ? v("shortcuts.canvasOnly") : e === "tabs" ? v("shortcuts.inTabs") : e === "tree" ? v("shortcuts.inTree") : e === "text" ? v("shortcuts.inText") : "";
}
function KE() {
  return /* @__PURE__ */ c.jsxs(he, { gap: "sm", id: "shortcut-list", children: [
    Dp.map(({ id: e, label: t, bindings: n }) => /* @__PURE__ */ c.jsxs(xe, { gap: "xs", justify: "space-between", className: "shortcut-row", children: [
      /* @__PURE__ */ c.jsx(Z, { size: "sm", children: v(t) }),
      /* @__PURE__ */ c.jsx(xe, { gap: 4, children: n.map(({ keys: o, scope: r }) => /* @__PURE__ */ c.jsxs("span", { className: "shortcut-binding", children: [
        UE(r),
        " ",
        /* @__PURE__ */ c.jsx(lo, { size: "sm", children: Td(o) })
      ] }, o)) })
    ] }, e)),
    /* @__PURE__ */ c.jsx(Z, { size: "sm", children: v("canvas.resizeHelp") }),
    /* @__PURE__ */ c.jsx(Z, { size: "sm", children: v("properties.scrub") }),
    /* @__PURE__ */ c.jsxs(xe, { justify: "space-between", children: [
      /* @__PURE__ */ c.jsx(Z, { size: "sm", children: v("canvas.zoomLabel") }),
      /* @__PURE__ */ c.jsxs(lo, { size: "sm", children: [
        Td("Mod"),
        " + ",
        v("shortcuts.wheel")
      ] })
    ] })
  ] });
}
function YE({ commands: e, choose: t }) {
  const [n, o] = p.useState(""), [r, s] = p.useState(0), a = p.useRef(null), i = p.useMemo(() => WE(e), [e]), l = p.useMemo(() => qE(i, n), [i, n]);
  return p.useLayoutEffect(() => {
    a.current?.children[r]?.scrollIntoView({ block: "nearest" });
  }, [r, l]), /* @__PURE__ */ c.jsxs(he, { gap: "sm", children: [
    /* @__PURE__ */ c.jsx(
      Je,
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
        "aria-label": v("commands.title"),
        placeholder: v("commands.placeholder"),
        leftSection: /* @__PURE__ */ c.jsx("i", { className: "ph ph-magnifying-glass", "aria-hidden": "true" }),
        onChange: (u) => {
          o(u.currentTarget.value), s(0);
        },
        onKeyDown: (u) => {
          u.nativeEvent.isComposing || !l.length || (u.key === "ArrowUp" || u.key === "ArrowDown" ? (u.preventDefault(), s((r + (u.key === "ArrowUp" ? -1 : 1) + l.length) % l.length)) : u.key === "Enter" && l[r] && (u.preventDefault(), t(l[r])));
        }
      }
    ),
    /* @__PURE__ */ c.jsx("div", { id: "command-results", ref: a, role: "listbox", "aria-label": v("commands.title"), children: l.map((u, f) => /* @__PURE__ */ c.jsxs(
      $t,
      {
        type: "button",
        className: "command-option",
        role: "option",
        "aria-selected": r === f,
        id: `command-option-${f}`,
        tabIndex: -1,
        "data-command-id": u.id,
        onMouseMove: () => s(f),
        onClick: () => t(u),
        children: [
          /* @__PURE__ */ c.jsx("i", { className: `ph ${u.icon}`, "aria-hidden": "true" }),
          /* @__PURE__ */ c.jsx(Z, { component: "span", size: "sm", truncate: !0, title: u.label, children: u.label }),
          /* @__PURE__ */ c.jsx(Z, { component: "span", size: "xs", c: "dimmed", truncate: !0, children: u.group }),
          u.hint && /* @__PURE__ */ c.jsx(lo, { size: "xs", children: u.hint })
        ]
      },
      u.id
    )) }),
    !l.length && /* @__PURE__ */ c.jsx(Z, { role: "status", size: "sm", c: "dimmed", children: v("commands.empty") }),
    /* @__PURE__ */ c.jsxs(xe, { gap: "xs", justify: "flex-end", children: [
      /* @__PURE__ */ c.jsx(lo, { children: "↵" }),
      /* @__PURE__ */ c.jsx(Z, { size: "xs", c: "dimmed", children: v("commands.choose") }),
      /* @__PURE__ */ c.jsx(lo, { children: "Esc" }),
      /* @__PURE__ */ c.jsx(Z, { size: "xs", c: "dimmed", children: v("common.close") })
    ] })
  ] });
}
function XE(e) {
  let t = !1, n = () => {
  };
  function o() {
    Te();
    const [r, s] = p.useState(null);
    p.useLayoutEffect(() => {
      n = (i) => {
        t = i !== null, s(i);
      };
    }, []);
    const a = () => n(null);
    return /* @__PURE__ */ c.jsx(
      st,
      {
        opened: r !== null,
        onClose: a,
        size: "lg",
        id: "command-dialog",
        transitionProps: { duration: 0 },
        title: v(r === "shortcuts" ? "shortcuts.title" : "commands.title"),
        closeButtonProps: { "aria-label": v("common.close") },
        children: r === "shortcuts" ? /* @__PURE__ */ c.jsx(KE, {}) : r && /* @__PURE__ */ c.jsx(YE, { commands: r, choose: (i) => {
          a(), requestAnimationFrame(() => i.run());
        } })
      }
    );
  }
  return He("command-palette", e, /* @__PURE__ */ c.jsx(o, {})), {
    isOpen: () => t,
    open: (r) => n(r),
    shortcuts: () => n("shortcuts")
  };
}
const ws = (e) => /* @__PURE__ */ c.jsx("i", { className: `ph ph-${e}`, "aria-hidden": "true" }), ep = {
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
function wv({ kind: e, operation: t }) {
  return e === "undone" ? v("activity.undone") : e === "redone" ? v("activity.redone") : e === "batchApplied" ? v("activity.batch") : t && Object.hasOwn(ep, t) ? v(ep[t]) : v("activity.changed");
}
function xv(e) {
  switch (e) {
    case "agent":
      return v("activity.agent");
    case "human":
      return v("activity.you");
    case "cli":
      return v("activity.cli");
    case "script":
      return v("activity.script");
    case "adapter":
      return v("activity.adapter");
    default:
      return v("activity.otherClient");
  }
}
function GE() {
  Te();
  const e = Lp("agents");
  return e.length === 0 ? null : /* @__PURE__ */ c.jsxs("section", { className: "activity-presence", children: [
    /* @__PURE__ */ c.jsx("strong", { children: yt("agents.connected", e.length) }),
    /* @__PURE__ */ c.jsx("ul", { children: e.map(({ name: t, tool: n }, o) => /* @__PURE__ */ c.jsxs("li", { children: [
      ws(n ? "pulse" : "robot"),
      /* @__PURE__ */ c.jsx("bdi", { title: t, children: t || v("activity.agent") }),
      n && /* @__PURE__ */ c.jsx("bdi", { className: "activity-tool", title: n, children: n })
    ] }, o)) })
  ] });
}
function Sv(e) {
  const t = e === "pseudo" ? "en" : e;
  return {
    short: new Intl.DateTimeFormat(t, { timeStyle: "medium" }),
    full: new Intl.DateTimeFormat(t, { dateStyle: "medium", timeStyle: "medium" })
  };
}
const JE = p.memo(function({ entry: t, workspace: n, dates: o, onAction: r }) {
  Te();
  const s = p.useId(), a = t.source === "cli" ? "cli" : t.actor.kind, i = xv(a), l = a === "human" && t.actor.detail === "reference UI" ? null : t.actor.detail, u = t.recordedAt ? new Date(t.recordedAt) : null, f = t.layerName || t.layerId, h = t.actor.kind === "agent" && (t.kind === "applied" || t.kind === "batchApplied"), d = f && v("activity.focus", { layer: f });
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
          a === "cli" && t.actor.kind === "agent" && /* @__PURE__ */ c.jsx("span", { className: "activity-badge", children: v("activity.agent") }),
          l && l !== i && /* @__PURE__ */ c.jsx("bdi", { className: "activity-name", title: l, children: l }),
          u && Number.isFinite(u.valueOf()) && /* @__PURE__ */ c.jsx("time", { dateTime: u.toISOString(), title: o.full.format(u), children: o.short.format(u) })
        ] }),
        n && /* @__PURE__ */ c.jsx("bdi", { className: "activity-project", title: t.project, children: t.projectName || t.project }),
        /* @__PURE__ */ c.jsx("strong", { className: "activity-operation", children: wv(t) }),
        t.layerId && d && /* @__PURE__ */ c.jsx(
          ce,
          {
            className: "activity-focus",
            type: "button",
            size: "compact-xs",
            color: "gray",
            variant: "subtle",
            title: t.canFocus ? d : v("activity.layerMissing"),
            "aria-label": d,
            disabled: !t.canFocus,
            leftSection: ws("crosshair"),
            onClick: () => {
              r?.(), Md().focus(t);
            },
            children: /* @__PURE__ */ c.jsx("bdi", { children: f })
          }
        ),
        h && /* @__PURE__ */ c.jsxs("div", { className: "activity-revert", children: [
          /* @__PURE__ */ c.jsx(
            ce,
            {
              className: "activity-undo",
              type: "button",
              size: "compact-xs",
              variant: "default",
              disabled: !t.canUndo,
              "aria-describedby": t.canUndo ? void 0 : s,
              leftSection: ws("arrow-counter-clockwise"),
              onClick: () => {
                r?.(), Md().undo(t);
              },
              children: v("activity.undo")
            }
          ),
          !t.canUndo && /* @__PURE__ */ c.jsx("small", { id: s, children: v(t.canUndo === void 0 ? "activity.unsupported" : "activity.laterChanges") })
        ] })
      ]
    }
  );
});
function jv({ scope: e, onAction: t }) {
  Te();
  const n = Lp(e), o = Hr(), r = p.useMemo(() => Sv(o), [o]);
  return /* @__PURE__ */ c.jsxs("div", { className: "activity-view", children: [
    /* @__PURE__ */ c.jsx(GE, {}),
    n.length === 0 ? /* @__PURE__ */ c.jsxs("p", { className: "activity-empty", children: [
      ws("pulse"),
      v(e === "workspace" ? "activity.emptyWorkspace" : "activity.emptyProject")
    ] }) : /* @__PURE__ */ c.jsx("ol", { className: "activity-feed", "aria-label": v(e === "workspace" ? "activity.workspace" : "activity.tab"), children: n.map((s) => /* @__PURE__ */ c.jsx(
      JE,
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
function ZE() {
  Te();
  const [e, t] = p.useState(!1), n = p.useCallback(() => t(!1), []);
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx(
      ce,
      {
        id: "home-activity-toggle",
        type: "button",
        variant: "default",
        leftSection: ws("pulse"),
        "aria-haspopup": "dialog",
        "aria-expanded": e,
        onClick: () => t(!0),
        children: v("activity.tab")
      }
    ),
    /* @__PURE__ */ c.jsx(
      st,
      {
        opened: e,
        onClose: n,
        title: v("activity.workspace"),
        closeButtonProps: { "aria-label": v("common.close") },
        size: "sm",
        centered: !0,
        children: e && /* @__PURE__ */ c.jsx("div", { id: "home-activity", children: /* @__PURE__ */ c.jsx(jv, { scope: "workspace", onAction: n }) })
      }
    )
  ] });
}
const uo = (e) => /* @__PURE__ */ c.jsx("i", { className: `ph ${e}`, "aria-hidden": "true" });
function xs(e) {
  return e.name ?? (e.type === "text" ? e.text : e.type) ?? e.type;
}
function QE(e) {
  return e.type === "shape" ? { rect: "ph-square", ellipse: "ph-circle", line: "ph-line-segment", path: "ph-bezier-curve" }[Vl(e) ?? ""] ?? "ph-shapes" : { text: "ph-text-t", image: "ph-image", svg: "ph-pen-nib", group: "ph-stack" }[e.type] ?? "ph-square";
}
function e1({ layer: e, offset: t, source: n }) {
  const o = p.useRef(null), r = p.useRef(n);
  r.current = n;
  const s = n && eb(e) ? tb(e, n, t) : null, [a, i] = p.useState(!1), [l, u] = p.useState(() => s ? Ad(s) : null);
  return p.useEffect(() => {
    if (!o.current || typeof IntersectionObserver > "u") return;
    const f = new IntersectionObserver((h) => i(h.some((d) => d.isIntersecting)));
    return f.observe(o.current), () => f.disconnect();
  }, []), p.useEffect(() => {
    if (!s) {
      u(null);
      return;
    }
    const f = Ad(s);
    if (f) {
      u(f);
      return;
    }
    if (!a) return;
    const h = n.project;
    return nb(h, s, () => {
      const d = r.current;
      return d && d.project === h ? ob(e, d, t) : null;
    }, u);
  }, [s, a]), /* @__PURE__ */ c.jsxs(ie, { ref: o, className: "layer-icon", "data-thumbnail": l ? "" : void 0, children: [
    uo(QE(e)),
    l ? /* @__PURE__ */ c.jsx("img", { className: "layer-thumb", src: l, alt: "", draggable: !1 }) : null
  ] });
}
function ha({ name: e, label: t }) {
  return /* @__PURE__ */ c.jsx("span", { className: "layer-mark", role: "img", title: v(t), "aria-label": v(t), children: uo(e) });
}
function t1({ layer: e, finish: t }) {
  const n = p.useRef(null), o = p.useRef(!1);
  p.useEffect(() => {
    n.current?.focus(), n.current?.select();
  }, []);
  const r = (s) => {
    o.current || (o.current = !0, t(s ? n.current?.value.trim() ?? "" : null));
  };
  return /* @__PURE__ */ c.jsx(
    Je,
    {
      ref: n,
      size: "xs",
      autoFocus: !0,
      defaultValue: xs(e),
      classNames: { input: "layer-rename" },
      "aria-label": v("layers.renameHint"),
      onClick: (s) => s.stopPropagation(),
      onBlur: () => r(!0),
      onKeyDown: (s) => {
        s.stopPropagation(), (s.key === "Enter" || s.key === "Escape") && (s.preventDefault(), r(s.key === "Enter"));
      }
    }
  );
}
function n1({ layer: e, depth: t, parent: n, offset: o, inheritedGuard: r, snapshot: s, commands: a, elementProps: i, renaming: l, startRename: u, finishRename: f, expanded: h, hasChildren: d, toggleExpanded: m }) {
  const [g, y] = p.useState(!1), [b, w] = p.useState(!1), C = p.useRef(null);
  p.useEffect(() => () => {
    C.current && clearTimeout(C.current.timer);
  }, []);
  const x = s.selectedIds.includes(e.id), j = !r && ps(e), R = r || !!La(e), A = !r && !e.protected && !e.readOnly, I = (L, P) => {
    x || a.select(e.id, !1), a.contextMenu?.(e.id, L, P);
  }, k = () => {
    C.current && clearTimeout(C.current.timer);
  };
  return /* @__PURE__ */ c.jsx(
    ie,
    {
      ...i,
      className: `${i.className} layer${x ? " selected" : ""}${R ? " guarded" : ""}${e.visible === !1 ? " hidden-layer" : ""}${g ? " dragging" : ""}${b ? " drop-target" : ""}`,
      "data-id": e.id,
      "data-type": e.type,
      "data-parent": n ?? "",
      style: { ...i.style, "--layer-depth": t },
      draggable: j,
      onClick: (L) => {
        if (C.current?.fired) {
          C.current = null;
          return;
        }
        i.onClick(L), a.select(e.id, L.shiftKey || L.ctrlKey || L.metaKey);
      },
      onContextMenu: (L) => {
        L.preventDefault(), I(L.clientX, L.clientY);
      },
      onPointerDown: (L) => {
        if (L.pointerType !== "touch" || !a.contextMenu) return;
        k();
        const P = L.clientX, _ = L.clientY;
        C.current = { x: P, y: _, fired: !1, timer: setTimeout(() => {
          C.current && (C.current.fired = !0), I(P, _);
        }, 450) };
      },
      onPointerMove: (L) => {
        C.current && Math.hypot(L.clientX - C.current.x, L.clientY - C.current.y) > 8 && k();
      },
      onPointerUp: k,
      onPointerCancel: k,
      onDragStart: (L) => {
        L.dataTransfer.setData("text/plain", e.id), y(!0);
      },
      onDragEnd: () => {
        y(!1), w(!1);
      },
      onDragOver: (L) => {
        L.preventDefault(), w(!0);
      },
      onDragLeave: () => w(!1),
      onDrop: (L) => {
        L.preventDefault(), w(!1);
        const P = L.dataTransfer.getData("text/plain");
        if (!P || P === e.id || !s.document) return;
        const _ = Ve(De(s.document)), $ = n ? _.find((B) => B.layer.id === n)?.layer : null, z = $?.type === "group" ? $.children ?? [] : De(s.document), D = Math.max(0, z.findIndex((B) => B.id === e.id) + 1);
        a.reorder(P, e.id, e.type === "group" ? { at: "in", parent: e.id } : n ? { at: "in", parent: n, index: D } : { at: "root", index: D });
      },
      children: /* @__PURE__ */ c.jsxs(xe, { gap: 6, wrap: "nowrap", children: [
        d ? /* @__PURE__ */ c.jsx(
          yn,
          {
            className: "layer-control layer-caret",
            size: "sm",
            variant: "subtle",
            color: "gray",
            "data-layer-toggle": e.id,
            title: v(h ? "layers.collapseGroup" : "layers.expandGroup"),
            "aria-label": v(h ? "layers.collapseGroup" : "layers.expandGroup"),
            "aria-expanded": h,
            onClick: (L) => {
              L.stopPropagation(), m();
            },
            children: uo(h ? "ph-caret-down" : "ph-caret-right")
          }
        ) : /* @__PURE__ */ c.jsx("span", { className: "layer-caret", "aria-hidden": "true" }),
        /* @__PURE__ */ c.jsx(e1, { layer: e, offset: o, source: s.thumbnails ?? null }),
        /* @__PURE__ */ c.jsx(ie, { style: { flex: 1, minWidth: 0 }, children: l ? /* @__PURE__ */ c.jsx(t1, { layer: e, finish: (L) => {
          f(), L !== null && L !== (e.name ?? "") && a.rename(e.id, L);
        } }) : /* @__PURE__ */ c.jsx(
          Z,
          {
            component: "span",
            className: "name",
            size: "sm",
            truncate: !0,
            title: La(e) ?? v("layers.renameHint"),
            onDoubleClick: (L) => {
              L.stopPropagation(), j && u();
            },
            children: xs(e)
          }
        ) }),
        /* @__PURE__ */ c.jsx("span", { className: "layer-slot", children: A ? /* @__PURE__ */ c.jsx(
          yn,
          {
            className: "layer-control layer-lock",
            size: "sm",
            variant: "subtle",
            color: "gray",
            "data-on": e.locked ? "" : void 0,
            title: v(e.locked ? "layers.unlock" : "layers.lock"),
            "aria-label": v(e.locked ? "layers.unlock" : "layers.lock"),
            "aria-pressed": !!e.locked,
            onClick: (L) => {
              L.stopPropagation(), a.toggleLocked(e.id);
            },
            children: uo(e.locked ? "ph-lock" : "ph-lock-open")
          }
        ) : e.protected ? /* @__PURE__ */ c.jsx(ha, { name: "ph-shield-check", label: "layers.protectedMark" }) : e.readOnly ? /* @__PURE__ */ c.jsx(ha, { name: "ph-shield", label: "layers.readOnlyMark" }) : e.locked ? /* @__PURE__ */ c.jsx(ha, { name: "ph-lock", label: "layers.lockedMark" }) : null }),
        /* @__PURE__ */ c.jsx("span", { className: "layer-slot", children: j ? /* @__PURE__ */ c.jsx(
          yn,
          {
            className: "layer-control layer-eye",
            size: "sm",
            variant: "subtle",
            color: "gray",
            "data-on": e.visible === !1 ? "" : void 0,
            title: v(e.visible === !1 ? "layers.show" : "layers.hide"),
            "aria-label": v(e.visible === !1 ? "layers.show" : "layers.hide"),
            onClick: (L) => {
              L.stopPropagation(), a.toggleVisibility(e.id);
            },
            children: uo(e.visible === !1 ? "ph-eye-slash" : "ph-eye")
          }
        ) : e.visible === !1 ? /* @__PURE__ */ c.jsx(ha, { name: "ph-eye-slash", label: "layers.hiddenMark" }) : null })
      ] })
    }
  );
}
function o1({ snapshot: e, commands: t }) {
  Te();
  const [n, o] = p.useState(null), [r, s] = p.useState({}), a = e.document ? De(e.document) : [], i = p.useMemo(() => {
    const h = e.query.trim().toLowerCase(), d = (y) => xs(y).toLowerCase().includes(h) || y.type === "group" && (y.children ?? []).some(d), m = (y, b) => {
      const w = y.transform;
      return b && !w.rotation && !w.flipHorizontal && !w.flipVertical ? { x: b.x + w.x, y: b.y + w.y } : null;
    }, g = (y, b, w, C) => [...y].reverse().filter((x) => !h || d(x)).map((x) => ({
      value: x.id,
      label: xs(x),
      layer: x,
      parent: b,
      guarded: w,
      offset: C,
      ...x.type === "group" ? { children: g(x.children ?? [], x.id, w || !ps(x), m(x, C)) } : {}
    }));
    return g(e.document ? De(e.document) : [], null, !1, { x: 0, y: 0 });
  }, [e.document, e.query]), l = p.useMemo(() => {
    const h = /* @__PURE__ */ new Map(), d = (m) => {
      for (const g of m)
        h.set(g.value, g), g.children && d(g.children);
    };
    return d(i), h;
  }, [i]), u = p.useMemo(() => Object.fromEntries([...l.keys()].map((h) => [h, r[h] ?? !0])), [l, r]), f = Kg({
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
    Ki,
    {
      id: "layers",
      "aria-label": v("layers.tab"),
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
        if (m && (h.key === "F2" && (h.preventDefault(), h.stopPropagation(), !m.guarded && ps(m.layer) && o(m.value)), (h.key === "Enter" || h.key === " ") && (h.preventDefault(), h.stopPropagation(), t.select(m.value, h.shiftKey || h.ctrlKey || h.metaKey)), h.key === "F10" && h.shiftKey)) {
          h.preventDefault(), h.stopPropagation(), e.selectedIds.includes(m.value) || t.select(m.value, !1);
          const g = (d.classList.contains("layer") ? d : d.querySelector(".layer")).getBoundingClientRect();
          t.contextMenu?.(m.value, g.left + 24, g.top + 24);
        }
      },
      renderNode: ({ node: h, level: d, elementProps: m, expanded: g, hasChildren: y }) => {
        const { layer: b, parent: w, guarded: C, offset: x } = h;
        return /* @__PURE__ */ c.jsx(
          n1,
          {
            layer: b,
            depth: d - 1,
            parent: w,
            offset: x,
            inheritedGuard: C,
            snapshot: e,
            commands: t,
            elementProps: m,
            renaming: n === b.id,
            startRename: () => o(b.id),
            finishRename: () => o(null),
            expanded: g,
            hasChildren: y,
            toggleExpanded: () => f.toggleExpanded(b.id)
          }
        );
      }
    }
  ) : /* @__PURE__ */ c.jsx(ie, { component: "ul", id: "layers", role: "tree", "aria-label": v("layers.tab"), m: 0, p: 0, style: { listStyle: "none" }, children: /* @__PURE__ */ c.jsx(ie, { component: "li", className: `layers-empty${a.length ? " compact" : ""}`, p: "md", children: /* @__PURE__ */ c.jsxs(he, { gap: "xs", align: "center", children: [
    /* @__PURE__ */ c.jsx(ie, { children: uo(a.length ? "ph-magnifying-glass" : "ph-stack-simple") }),
    /* @__PURE__ */ c.jsx(Z, { fw: 600, children: v(a.length ? "layers.noMatching" : "layers.none") }),
    /* @__PURE__ */ c.jsx(Z, { size: "sm", c: "dimmed", children: v(a.length ? "layers.trySearch" : "layers.emptyHint") })
  ] }) }) });
}
function r1({ snapshot: e }) {
  Te();
  const t = [...e.history?.entries ?? []].reverse(), n = e.history?.position ?? 0, o = t.find((i) => i.position === n), r = Hr(), s = p.useMemo(() => Sv(r), [r]), a = new Map(e.document ? Ve(De(e.document)).map(({ layer: i }) => [i.id, xs(i).slice(0, 100)]) : []);
  return /* @__PURE__ */ c.jsxs(ie, { component: "ol", id: "history", m: 0, children: [
    t.length === 0 ? /* @__PURE__ */ c.jsx(ie, { component: "li", className: "history-empty", children: /* @__PURE__ */ c.jsx(Z, { size: "sm", c: "dimmed", children: v("history.empty") }) }) : null,
    t.map((i) => {
      const l = i.position > n, u = i === o, f = i.recordedAt ? new Date(i.recordedAt) : null, h = wv({ kind: i.kind, operation: i.operation?.op }), d = i.outcome, m = [.../* @__PURE__ */ new Set([...d?.created ?? [], ...d?.changed ?? [], ...d?.removed ?? []])], g = m.length === 1 ? a.get(m[0]) : null, y = g ? `${h} · ${g}` : h, b = i.actor.detail === "reference UI" ? null : i.actor.detail, w = [xv(i.actor.kind), b].filter(Boolean).join(" · ");
      return /* @__PURE__ */ c.jsxs(
        ie,
        {
          component: "li",
          "aria-current": u ? "step" : void 0,
          className: `history-entry${l ? " undone" : ""}${u ? " current" : ""}`,
          children: [
            /* @__PURE__ */ c.jsx("span", { className: "history-position", children: i.position }),
            /* @__PURE__ */ c.jsxs("span", { className: "history-text", children: [
              /* @__PURE__ */ c.jsx(Z, { component: "span", className: "history-kind", size: "sm", truncate: !0, title: y, children: h }),
              g && /* @__PURE__ */ c.jsx(Z, { component: "span", size: "xs", truncate: !0, title: g, children: g }),
              /* @__PURE__ */ c.jsxs(Z, { component: "span", className: "history-actor", size: "xs", truncate: !0, title: w, children: [
                w,
                f && Number.isFinite(f.getTime()) ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
                  " · ",
                  /* @__PURE__ */ c.jsx(
                    "time",
                    {
                      title: s.full.format(f),
                      dateTime: f.toISOString(),
                      children: s.short.format(f)
                    }
                  )
                ] }) : null
              ] })
            ] }),
            u ? /* @__PURE__ */ c.jsx("span", { className: "history-now", children: v("history.current") }) : null
          ]
        },
        i.transaction
      );
    })
  ] });
}
function s1({ snapshot: e, commands: t }) {
  Te();
  const [n, o] = p.useState(e.dock ?? "properties");
  p.useEffect(() => {
    e.dock && o(e.dock);
  }, [e.dock]);
  const r = e.document ? Ve(De(e.document)) : [], s = r.filter((u) => e.selectedIds.includes(u.layer.id)), a = s.length > 0 && s.every((u) => {
    if (!ps(u.layer)) return !1;
    let f = u.parent;
    for (; f; ) {
      const h = r.find((d) => d.layer.id === f);
      if (!h || !ps(h.layer)) return !1;
      f = h.parent;
    }
    return !0;
  }), i = a && s.length > 1, l = (u) => {
    (u === "properties" || u === "layers" || u === "history" || u === "activity") && (o(u), t.showDock(u));
  };
  return /* @__PURE__ */ c.jsxs(
    dt,
    {
      value: n,
      onChange: l,
      keepMounted: !0,
      keepMountedMode: "display-none",
      className: "structure-tabs",
      classNames: { root: "structure-tabs-root", list: "structure-tab-list", tab: "structure-tab", panel: "structure-tab-panel" },
      children: [
        /* @__PURE__ */ c.jsxs(dt.List, { "aria-label": v("structure.tabsLabel"), children: [
          /* @__PURE__ */ c.jsx(dt.Tab, { id: "properties-tab", value: "properties", children: v("properties.tab") }),
          /* @__PURE__ */ c.jsx(dt.Tab, { id: "layers-tab", value: "layers", children: v("layers.tab") }),
          /* @__PURE__ */ c.jsx(dt.Tab, { id: "history-tab", value: "history", children: v("history.tab") }),
          /* @__PURE__ */ c.jsx(dt.Tab, { id: "activity-tab", value: "activity", "aria-controls": "activity-view", children: v("activity.tab") })
        ] }),
        /* @__PURE__ */ c.jsx(dt.Panel, { value: "properties", id: "properties-panel", className: "dock-view", children: /* @__PURE__ */ c.jsx("div", { id: "advanced-inspector" }) }),
        /* @__PURE__ */ c.jsx(dt.Panel, { value: "layers", id: "layers-view", className: "dock-view", children: /* @__PURE__ */ c.jsxs(he, { className: "layers-content", gap: "xs", children: [
          /* @__PURE__ */ c.jsx(
            Je,
            {
              id: "layer-search",
              value: e.query,
              disabled: tp(e.document),
              placeholder: v(tp(e.document) ? "layers.noSearch" : "layers.searchPlaceholder"),
              "aria-label": v("layers.searchPlaceholder"),
              onChange: (u) => t.setQuery(u.currentTarget.value)
            }
          ),
          /* @__PURE__ */ c.jsx(o1, { snapshot: e, commands: t }),
          /* @__PURE__ */ c.jsxs(xe, { className: "structure-actions", gap: "xs", wrap: "nowrap", hidden: !a, children: [
            /* @__PURE__ */ c.jsx(
              ce,
              {
                id: "group-layers",
                variant: "default",
                size: "xs",
                hidden: !i,
                disabled: !i,
                leftSection: uo("ph-stack"),
                onClick: t.groupSelection,
                children: v("layers.groupButton")
              }
            ),
            /* @__PURE__ */ c.jsx(
              ce,
              {
                id: "delete-layer",
                variant: "subtle",
                color: "red",
                size: "xs",
                hidden: !a,
                disabled: !a,
                leftSection: uo("ph-trash"),
                onClick: t.deleteSelection,
                children: v("layers.deleteButton")
              }
            )
          ] })
        ] }) }),
        /* @__PURE__ */ c.jsx(dt.Panel, { value: "history", id: "history-view", className: "dock-view", children: /* @__PURE__ */ c.jsx(r1, { snapshot: e }) }),
        /* @__PURE__ */ c.jsx(dt.Panel, { value: "activity", id: "activity-view", "aria-labelledby": "activity-tab", className: "dock-view", children: n === "activity" && /* @__PURE__ */ c.jsx(jv, { scope: "project" }) })
      ]
    }
  );
}
function tp(e) {
  return !e || De(e).length === 0;
}
function a1(e, t, n) {
  let o = (a) => {
  };
  function r() {
    const [a, i] = p.useState(t);
    return p.useEffect(() => (o = (l) => i({ ...l }), () => {
      o = () => {
      };
    }), []), /* @__PURE__ */ c.jsx(s1, { snapshot: a, commands: n });
  }
  const s = He("structure", e, /* @__PURE__ */ c.jsx(r, {}));
  return { setSnapshot: (a) => o(a), destroy: s };
}
function Cv(e) {
  return typeof e != "string" || !/^#[\da-f]{6}([\da-f]{2})?$/i.test(e) ? null : e.toLowerCase().replace(/^(#[\da-f]{6})ff$/, "$1");
}
function i1(e) {
  const t = /* @__PURE__ */ new Set(), n = (r) => {
    const s = Cv(r);
    s && t.add(s);
  }, o = (r) => {
    if (typeof r == "string" && n(r), r && typeof r == "object" && "stops" in r && Array.isArray(r.stops))
      for (const s of r.stops) n(s?.color);
  };
  o(e.canvas.background);
  for (const { layer: r } of Ve(De(e))) {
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
function c1(e, t) {
  const n = Cv(t);
  return n ? [n, ...e.filter((o) => o !== n)].slice(0, 8) : e;
}
let vl = [], Ga = null, kv = null;
function Ev(e) {
  Ga !== e && (Ga = e, kv = null);
}
function l1({ choose: e }) {
  const t = kv ??= Ga ? i1(Ga) : [];
  return /* @__PURE__ */ c.jsx(Rn.Autosize, { mah: 144, children: [["recent", vl], ["document", t]].map(([n, o]) => o.length > 0 && /* @__PURE__ */ c.jsxs(he, { gap: 4, mb: 4, "data-swatches": n, children: [
    /* @__PURE__ */ c.jsx(Z, { size: "xs", c: "dimmed", children: v(n === "recent" ? "paint.recent" : "paint.document") }),
    /* @__PURE__ */ c.jsx(xe, { gap: 4, role: "group", "aria-label": v(n === "recent" ? "paint.recent" : "paint.document"), children: o.map((r) => /* @__PURE__ */ c.jsx(
      Wo,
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
function np(e) {
  return typeof e == "string" ? e : JSON.stringify(e, null, 2);
}
function Ja(e) {
  return Array.isArray(e) ? `[${e.map(Ja).join(",")}]` : e && typeof e == "object" ? `{${Object.keys(e).sort().map(
    (t) => `${JSON.stringify(t)}:${Ja(e[t])}`
  ).join(",")}}` : JSON.stringify(e);
}
function op(e, t) {
  if (typeof e == "string" && typeof t == "string") {
    const n = (o) => {
      const r = /^#([\da-f]{6})([\da-f]{2})?$/i.exec(o);
      return r ? `${r[1].toLowerCase()}${(r[2] ?? "ff").toLowerCase()}` : o;
    };
    return n(e) === n(t);
  }
  return Ja(e) === Ja(t);
}
function Rv({ id: e, label: t, value: n, className: o, compact: r = !1, disabled: s = !1, onCommit: a, clear: i }) {
  Te();
  const l = typeof n == "string" ? n : "#000000", [u, f] = p.useState(typeof n == "string" ? "solid" : "json"), [h, d] = p.useState(l), [m, g] = p.useState(np(n)), [y, b] = p.useState(!1), [w, C] = p.useState(""), [x, j] = p.useState(!1), [R, A] = p.useState(!1), I = p.useRef(n);
  function k($) {
    let z = $.trim();
    if (!/^#[\da-f]{6}(?:[\da-f]{2})?$/i.test(z)) {
      b(!0);
      return;
    }
    b(!1), typeof I.current == "string" && /^#[\da-f]{6}$/i.test(I.current) && /^#([\da-f]{6})ff$/i.test(z) && (z = z.slice(0, 7)), C(""), !op(I.current, z) && (vl = c1(vl, z), I.current = z, a(z));
  }
  function L() {
    let $;
    try {
      $ = JSON.parse(m);
    } catch {
      C(v("paint.jsonSyntaxError"));
      return;
    }
    if (!$ || typeof $ != "object" || Array.isArray($) || !("kind" in $)) {
      C(v("paint.jsonObjectError"));
      return;
    }
    C("");
    const z = $;
    b(!1), !op(I.current, z) && (I.current = z, a(z));
  }
  const P = /* @__PURE__ */ c.jsxs(he, { gap: "xs", className: "paint-input", "data-paint-editor": e, "data-unapplied-paint": y || void 0, children: [
    /* @__PURE__ */ c.jsx(
      _o,
      {
        "aria-label": t,
        value: u,
        onChange: ($) => f($),
        data: [
          { value: "solid", label: v("paint.solid") },
          { value: "json", label: v("paint.json") }
        ],
        disabled: s,
        size: "xs"
      }
    ),
    u === "solid" ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
      /* @__PURE__ */ c.jsxs(xe, { align: "end", wrap: "nowrap", gap: "xs", children: [
        /* @__PURE__ */ c.jsx(
          Bs,
          {
            id: `${e}-solid`,
            classNames: o ? { input: o } : void 0,
            label: t,
            value: h,
            format: "hexa",
            fixOnBlur: !1,
            disabled: s,
            onChange: ($) => d($),
            onChangeEnd: k,
            onBlur: ($) => k($.currentTarget.value),
            "aria-label": t,
            "data-paint-solid": e,
            rightSection: /* @__PURE__ */ c.jsx(
              yn,
              {
                variant: "subtle",
                size: "sm",
                type: "button",
                disabled: s,
                "aria-expanded": R,
                "data-swatches-trigger": e,
                "aria-label": v("paint.swatches"),
                title: v("paint.swatches"),
                onClick: () => A(!R),
                children: /* @__PURE__ */ c.jsx("i", { className: "ph ph-swatches", "aria-hidden": "true" })
              }
            ),
            style: { flex: 1 }
          }
        ),
        i ? /* @__PURE__ */ c.jsx(
          ce,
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
      ] }),
      R && !s && /* @__PURE__ */ c.jsx(l1, { choose: ($) => {
        d($), k($), A(!1);
      } })
    ] }) : /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
      /* @__PURE__ */ c.jsx(
        Fo,
        {
          id: `${e}-json`,
          classNames: { input: o ? `${o} paint-json` : "paint-json" },
          label: t,
          value: m,
          onChange: ($) => {
            g($.currentTarget.value), b($.currentTarget.value !== np(I.current));
          },
          minRows: 4,
          autosize: !0,
          disabled: s,
          error: w || void 0,
          "aria-label": t,
          "data-paint-json": e
        }
      ),
      /* @__PURE__ */ c.jsxs(xe, { justify: "space-between", align: "center", children: [
        /* @__PURE__ */ c.jsx(Z, { size: "xs", c: "dimmed", children: v("paint.jsonHint") }),
        /* @__PURE__ */ c.jsxs(xe, { gap: "xs", children: [
          /* @__PURE__ */ c.jsx(ce, { id: `${e}-apply-json`, type: "button", size: "xs", variant: "light", disabled: s, onClick: L, children: v("paint.applyJson") }),
          i ? /* @__PURE__ */ c.jsx(
            ce,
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
    w ? /* @__PURE__ */ c.jsx(Z, { size: "xs", c: "red", role: "alert", children: w }) : null
  ] });
  if (!r) return P;
  const _ = typeof n == "string" ? { backgroundColor: n } : { background: "linear-gradient(135deg, var(--color-accent) 0 50%, var(--color-surface-subtle) 50% 100%)" };
  return /* @__PURE__ */ c.jsxs(
    $e,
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
        /* @__PURE__ */ c.jsx($e.Target, { children: /* @__PURE__ */ c.jsx(
          yn,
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
            "data-unapplied-paint": y || void 0,
            onClick: () => j(($) => !$),
            children: /* @__PURE__ */ c.jsx("span", { className: "paint-swatch", "aria-hidden": "true", style: _ })
          }
        ) }),
        /* @__PURE__ */ c.jsx($e.Dropdown, { className: "paint-popover", "data-paint-popover": e, children: P })
      ]
    }
  );
}
let u1 = 0;
function d1(e, t) {
  return He(`paint-${++u1}`, e, /* @__PURE__ */ c.jsx(Rv, { ...t }));
}
let Nv = 0;
function Yi(e) {
  return JSON.stringify([e.project, e.document, e.layer]);
}
function Pv(e) {
  const t = e.runs.every(bl) && e.runs.map((n) => n.text).join("") === e.text;
  return { capture: structuredClone(e), rows: e.runs.map((n) => ({ key: ++Nv, raw: structuredClone(n), legacy: !t || !bl(n) })), error: "", pending: !1 };
}
function yl(e = "") {
  return { key: ++Nv, raw: { text: e } };
}
function Ta(e) {
  return !e.legacy && !!e.raw && typeof e.raw == "object" && !Array.isArray(e.raw) && typeof e.raw.text == "string";
}
function bl(e) {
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
  return !(n != null && !f1(n));
}
function f1(e) {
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
function p1(e, t, n) {
  const o = structuredClone(e);
  return n === void 0 ? delete o[t] : o[t] = structuredClone(n), o;
}
function cr(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function zc(e, t) {
  return Object.fromEntries(Object.entries(structuredClone(e)).filter(([n]) => !t.includes(n)));
}
function rp(e) {
  const t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Set();
  for (const o of e) {
    if (!cr(o) || typeof o.offset != "number" || !Number.isFinite(o.offset)) continue;
    const r = o.offset;
    t.has(r) && n.add(r), t.set(r, o);
  }
  for (const o of n) t.delete(o);
  return t;
}
function h1(e, t) {
  if (!cr(e) || !cr(t) || e.kind !== t.kind || !["linear", "radial"].includes(String(t.kind))) return structuredClone(t);
  const n = t.kind === "radial", o = {
    ...zc(e, n ? ["kind", "center", "radius", "stops"] : ["kind", "angle", "stops"]),
    ...structuredClone(t)
  };
  if (Array.isArray(e.stops) && Array.isArray(t.stops)) {
    const r = rp(e.stops), s = rp(t.stops);
    o.stops = t.stops.map((a) => {
      if (!cr(a) || typeof a.offset != "number" || !s.has(a.offset)) return structuredClone(a);
      const i = r.get(a.offset);
      return { ...i ? zc(i, ["offset", "color", "alpha"]) : {}, ...structuredClone(a) };
    });
  }
  if (n && cr(e.center)) {
    const r = zc(e.center, ["x", "y"]);
    cr(t.center) ? o.center = { ...r, ...structuredClone(t.center) } : !Object.hasOwn(t, "center") && Object.keys(r).length && (o.center = { ...r, x: 0.5, y: 0.5 });
  }
  return o;
}
function wl(e) {
  return JSON.stringify(e.rows.map((t) => t.raw)) !== JSON.stringify(e.capture.runs);
}
function m1(e) {
  if (!wl(e)) return null;
  const t = e.rows.map((o) => structuredClone(o.raw)), n = { op: "update", id: e.capture.layer, runs: t };
  if (t.length && e.rows.every(Ta) && t.every(bl)) {
    const o = t.map((r) => r.text).join("");
    o !== e.capture.text && Object.assign(n, { text: o });
  }
  return n;
}
function g1(e) {
  Te();
  const [, t] = p.useState(0), n = p.useRef(null), o = Yi(e.capture), r = e.drafts.get(o), s = e.disabled || !!r?.pending || !!r?.reconcile, a = () => t((g) => g + 1), i = (g) => requestAnimationFrame(() => {
    (n.current ?? [...document.querySelectorAll("[data-runs-editor]")].find((b) => b.dataset.runsIdentity === o))?.querySelector(g)?.focus();
  }), l = (g) => {
    e.drafts.set(o, g), a();
  }, u = () => {
    l(Pv(e.capture)), i("#runs-add");
  }, f = (g, y, b) => {
    if (!r || s) return;
    const w = r.rows[g];
    Ta(w) && (w.raw = p1(w.raw, y, b), r.error = "", l(r));
  };
  async function h() {
    if (!r || s || !wl(r)) return;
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
  function m(g, y, b, w, C) {
    const x = g[b], j = x != null, R = `run-${r.rows[y].key}-${b}`, A = `${v("runs.row", { number: y + 1 })}: ${v(w)}`;
    return /* @__PURE__ */ c.jsxs(he, { gap: 4, style: { minWidth: 0 }, children: [
      /* @__PURE__ */ c.jsx(
        mr,
        {
          "aria-label": `${A}: ${v("runs.mode")}`,
          label: v(w),
          size: "xs",
          value: j ? "value" : "inherit",
          data: [{ value: "inherit", label: v("runs.inherit") }, { value: "value", label: v("runs.override") }],
          disabled: s,
          onChange: (I) => f(y, b, I === "inherit" ? void 0 : C)
        }
      ),
      b === "fontFamily" ? /* @__PURE__ */ c.jsx(sE, { host: e.fonts, label: A, value: String(j ? x : C), disabled: s || !j, onCommit: (I) => f(y, b, I) }) : b === "fontStyle" ? /* @__PURE__ */ c.jsx(
        mr,
        {
          id: R,
          "aria-label": A,
          size: "xs",
          value: String(j ? x : C),
          disabled: s || !j,
          data: [{ value: "normal", label: v("runs.normal") }, { value: "italic", label: v("runs.italic") }],
          onChange: (I) => f(y, b, I)
        }
      ) : /* @__PURE__ */ c.jsx(
        Je,
        {
          id: R,
          "aria-label": A,
          size: "xs",
          type: "number",
          value: String(j ? x : C),
          disabled: s || !j,
          onChange: (I) => {
            const k = I.currentTarget.value;
            f(y, b, k === "" ? "" : Number(k));
          }
        }
      )
    ] }, b);
  }
  return /* @__PURE__ */ c.jsx("div", { ref: n, className: "runs-editor", "data-runs-editor": !0, "data-runs-identity": o, onKeyDown: (g) => g.stopPropagation(), children: /* @__PURE__ */ c.jsxs(he, { gap: "xs", children: [
    /* @__PURE__ */ c.jsx(Z, { fw: 600, children: v("runs.title") }),
    /* @__PURE__ */ c.jsx(Z, { size: "xs", c: "dimmed", children: v("runs.help") }),
    r ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
      r.capture.version !== e.capture.version && /* @__PURE__ */ c.jsx(Z, { size: "xs", c: "orange", role: "status", children: v("runs.conflict") }),
      /* @__PURE__ */ c.jsx(pt, { "aria-label": v("runs.title"), style: { tableLayout: "fixed", width: "100%" }, children: /* @__PURE__ */ c.jsx(pt.Tbody, { children: r.rows.map((g, y) => /* @__PURE__ */ c.jsx(pt.Tr, { "data-run-row": g.key, children: /* @__PURE__ */ c.jsx(pt.Td, { style: { padding: "8px 0" }, children: /* @__PURE__ */ c.jsxs(he, { gap: "xs", children: [
        /* @__PURE__ */ c.jsxs(xe, { justify: "space-between", gap: 4, children: [
          /* @__PURE__ */ c.jsx(Z, { size: "sm", fw: 600, children: v("runs.row", { number: y + 1 }) }),
          /* @__PURE__ */ c.jsxs(xe, { gap: 4, wrap: "wrap", children: [
            [[-1, "runs.up"], [1, "runs.down"]].map(([b, w]) => /* @__PURE__ */ c.jsx(
              ce,
              {
                size: "compact-xs",
                variant: "subtle",
                "aria-label": `${v(w)}: ${y + 1}`,
                "data-run-move": b,
                disabled: s || y + b < 0 || y + b >= r.rows.length,
                onClick: () => {
                  [r.rows[y], r.rows[y + b]] = [r.rows[y + b], r.rows[y]], l(r), i(`[data-run-row="${g.key}"] textarea`);
                },
                children: v(w)
              },
              b
            )),
            /* @__PURE__ */ c.jsx(
              ce,
              {
                size: "compact-xs",
                variant: "subtle",
                color: "red",
                "aria-label": `${v("runs.delete")}: ${y + 1}`,
                "data-run-delete": !0,
                disabled: s,
                onClick: () => {
                  r.rows.splice(y, 1), l(r), i(r.rows.length ? `[data-run-row="${r.rows[Math.min(y, r.rows.length - 1)].key}"] textarea` : "#runs-add");
                },
                children: v("runs.delete")
              }
            )
          ] })
        ] }),
        Ta(g) ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
          /* @__PURE__ */ c.jsx(
            Fo,
            {
              "data-run-text": !0,
              "aria-label": `${v("runs.text")}: ${y + 1}`,
              label: v("runs.text"),
              value: g.raw.text,
              autosize: !0,
              minRows: 2,
              disabled: s,
              onChange: (b) => f(y, "text", b.currentTarget.value)
            }
          ),
          /* @__PURE__ */ c.jsxs(Ln, { cols: 2, spacing: "xs", children: [
            m(g.raw, y, "fontFamily", "editor.fontFamily", e.layer.fontFamily),
            m(g.raw, y, "fontSize", "properties.fontSize", e.layer.fontSize),
            m(g.raw, y, "fontWeight", "properties.weight", e.layer.fontWeight ?? 400),
            m(g.raw, y, "fontStyle", "properties.style", e.layer.fontStyle ?? "normal"),
            m(g.raw, y, "letterSpacing", "properties.letterSpacing", e.layer.letterSpacing ?? 0)
          ] }),
          /* @__PURE__ */ c.jsx(
            mr,
            {
              size: "xs",
              label: v("properties.colour"),
              "aria-label": `${v("runs.fillMode")}: ${y + 1}`,
              "data-run-fill-mode": !0,
              value: Object.hasOwn(g.raw, "color") ? g.raw.color === null ? "none" : "value" : "inherit",
              disabled: s,
              data: [{ value: "inherit", label: v("runs.inherit") }, { value: "none", label: v("runs.noFill") }, { value: "value", label: v("runs.override") }],
              onChange: (b) => f(y, "color", b === "inherit" ? void 0 : b === "none" ? null : e.layer.color ?? "#000000")
            }
          ),
          Object.hasOwn(g.raw, "color") && g.raw.color !== null && /* @__PURE__ */ c.jsx(
            Rv,
            {
              id: `run-${g.key}-paint`,
              label: `${v("properties.colour")}: ${y + 1}`,
              value: g.raw.color,
              disabled: s,
              onCommit: (b) => f(y, "color", h1(r.rows[y].raw.color, b))
            },
            `${g.key}-${typeof g.raw.color}`
          )
        ] }) : /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
          /* @__PURE__ */ c.jsx(Z, { size: "xs", c: "orange", children: v("runs.unsupported") }),
          /* @__PURE__ */ c.jsx(Fo, { "aria-label": `${v("runs.raw")}: ${y + 1}`, value: JSON.stringify(g.raw, null, 2), readOnly: !0, autosize: !0, maxRows: 6 })
        ] })
      ] }) }) }, g.key)) }) }),
      /* @__PURE__ */ c.jsxs(xe, { gap: "xs", children: [
        /* @__PURE__ */ c.jsx(ce, { id: "runs-add", size: "xs", variant: "light", disabled: s, onClick: () => {
          const g = yl(r.rows.length === 0 && r.capture.runs.length === 0 ? r.capture.text : "");
          r.rows.push(g), l(r), i(`[data-run-row="${g.key}"] textarea`);
        }, children: v("runs.add") }),
        /* @__PURE__ */ c.jsx(ce, { id: "runs-clear", size: "xs", variant: "light", disabled: s || !r.rows.length, onClick: () => {
          r.rows = [], l(r), i("#runs-add");
        }, children: v("runs.clear") }),
        r.rows.some((g) => !Ta(g)) && /* @__PURE__ */ c.jsx(ce, { id: "runs-replace", size: "xs", variant: "light", disabled: s, onClick: () => {
          const g = yl(r.capture.text);
          r.rows = [g], l(r), i(`[data-run-row="${g.key}"] textarea`);
        }, children: v("runs.replace") })
      ] }),
      r.error && /* @__PURE__ */ c.jsx(Z, { id: "runs-error", role: "alert", tabIndex: -1, size: "xs", c: "red", children: r.error }),
      (r.error || r.capture.version !== e.capture.version) && /* @__PURE__ */ c.jsx(ce, { id: "runs-reload", size: "xs", variant: "light", disabled: r.pending, onClick: () => {
        d();
      }, children: v("runs.reload") }),
      /* @__PURE__ */ c.jsxs(xe, { gap: "xs", children: [
        /* @__PURE__ */ c.jsx(ce, { id: "runs-apply", size: "xs", disabled: s || !wl(r), loading: r.pending, onClick: () => {
          h();
        }, children: v("runs.apply") }),
        /* @__PURE__ */ c.jsx(ce, { id: "runs-cancel", size: "xs", variant: "default", disabled: r.pending, onClick: () => {
          e.drafts.delete(o), a(), i("#runs-edit");
        }, children: v("runs.cancel") })
      ] })
    ] }) : /* @__PURE__ */ c.jsx(ce, { id: "runs-edit", size: "xs", variant: "light", disabled: e.disabled, onClick: u, children: v("runs.edit") })
  ] }) });
}
let v1 = 0;
function y1(e, t) {
  return He(`text-runs-${++v1}`, e, /* @__PURE__ */ c.jsx(g1, { ...t }));
}
function b1({ assets: e, value: t, disabled: n = !1, onChange: o, onUpload: r }) {
  Te();
  const [s, a] = p.useState(null), [i, l] = p.useState(t);
  p.useEffect(() => l(t), [t]);
  const u = e.filter((h) => h.mediaType.startsWith("image/")), f = [
    { value: "", label: v("canvas.backgroundImageNone") },
    ...u.map((h) => ({
      value: h.id,
      label: `${h.path.split("/").at(-1) ?? h.path} (${h.mediaType})`
    }))
  ];
  return /* @__PURE__ */ c.jsxs(he, { gap: "xs", className: "canvas-image-input", children: [
    /* @__PURE__ */ c.jsx(
      go,
      {
        id: "canvas-background-image",
        label: v("canvas.backgroundImage"),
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
      go,
      {
        id: "canvas-background-image-fit",
        label: v("canvas.backgroundImageFit"),
        value: i?.fit ?? "fill",
        disabled: n || !i,
        data: [
          { value: "fill", label: v("canvas.imageFitFill") },
          { value: "contain", label: v("canvas.imageFitContain") },
          { value: "cover", label: v("canvas.imageFitCover") }
        ],
        onChange: (h) => {
          if (!i) return;
          const d = { ...i, fit: h.currentTarget.value };
          l(d), o(d);
        }
      }
    ),
    /* @__PURE__ */ c.jsxs(xe, { align: "end", gap: "xs", children: [
      /* @__PURE__ */ c.jsx(
        Ii,
        {
          id: "canvas-background-upload",
          label: v("canvas.backgroundImageUpload"),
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
        ce,
        {
          id: "canvas-background-image-clear",
          type: "button",
          variant: "light",
          color: "red",
          disabled: n,
          onClick: () => {
            l(null), o(null);
          },
          children: v("canvas.removeBackgroundImage")
        }
      ) : null
    ] })
  ] });
}
let w1 = 0;
function x1(e, t) {
  return He(
    `canvas-image-${++w1}`,
    e,
    /* @__PURE__ */ c.jsx(b1, { ...t })
  );
}
const S1 = [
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
function j1({ value: e, disabled: t, onChange: n }) {
  return Te(), /* @__PURE__ */ c.jsx(
    vo.Group,
    {
      id: "canvas-anchor-group",
      name: "canvas-anchor",
      value: e,
      onChange: (o) => n(o),
      children: /* @__PURE__ */ c.jsx(Ln, { cols: 3, className: "canvas-size-anchor-grid", children: S1.map((o) => /* @__PURE__ */ c.jsx(
        vo,
        {
          value: o.value,
          label: /* @__PURE__ */ c.jsx("span", { title: v(o.key), children: o.glyph }),
          "aria-label": v(o.key),
          disabled: t,
          className: "canvas-anchor"
        },
        o.value
      )) })
    }
  );
}
function C1(e, t, n, o) {
  let r = (i, l) => {
  };
  function s() {
    const [i, l] = p.useState(t), [u, f] = p.useState(n);
    return p.useEffect(() => (r = (h, d) => {
      l(h), f(d);
    }, () => {
      r = () => {
      };
    }), []), /* @__PURE__ */ c.jsx(j1, { value: i, disabled: u, onChange: o });
  }
  const a = He("canvas-anchor-picker", e, /* @__PURE__ */ c.jsx(s, {}));
  return { setState: (i, l) => r(i, l), destroy: a };
}
function k1(e, t, n, o) {
  const r = o.altKey ? 0.1 : o.shiftKey ? 10 : 1, s = e + Math.trunc(t / 3) * (n.step ?? 1) * r;
  return Math.max(n.min ?? -1 / 0, Math.min(n.max ?? 1 / 0, Number(s.toFixed(6))));
}
function E1(e, t, n, o, r) {
  const s = n.value, a = n.valueAsNumber;
  if (!Number.isFinite(a) || n.disabled || e.button !== 0 || !e.isPrimary) return () => {
  };
  e.preventDefault();
  const i = new AbortController(), l = { signal: i.signal }, u = (d) => {
    i.signal.aborted || (i.abort(), delete t.dataset.scrubbing, t.hasPointerCapture(e.pointerId) && t.releasePointerCapture(e.pointerId), !d || !n.isConnected || n.disabled || n.valueAsNumber === a ? n.value = s : r(n.value));
  }, f = () => u(!1), h = (d) => {
    if (d.pointerId !== e.pointerId) return;
    const m = d.clientX - e.clientX;
    n.value = Math.abs(m) < 3 ? s : String(k1(a, m, o, d));
  };
  return t.dataset.scrubbing = "", t.setPointerCapture(e.pointerId), t.addEventListener("pointermove", h, l), t.addEventListener("pointerup", (d) => {
    d.pointerId === e.pointerId && (h(d), u(!0));
  }, l), t.addEventListener("lostpointercapture", f, l), t.addEventListener("pointercancel", f, l), window.addEventListener("blur", f, l), window.addEventListener("keydown", (d) => {
    d.key === "Escape" && (d.preventDefault(), d.stopImmediatePropagation(), f());
  }, { ...l, capture: !0 }), f;
}
const gr = (e) => typeof e == "function" ? e() : e;
function R1(e) {
  Te();
  const t = gr(e.label), n = e.title === void 0 ? void 0 : gr(e.title), o = p.useRef(e.value), r = p.useRef(null), s = p.useRef(null);
  p.useEffect(() => () => s.current?.(), []);
  const a = (l) => {
    l !== o.current && (o.current = l, e.onCommit(l));
  };
  if (e.options)
    return /* @__PURE__ */ c.jsx(
      go,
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
        data: e.options.map((l) => ({ value: l.value, label: gr(l.label) })),
        classNames: e.className ? { input: e.className } : void 0,
        onChange: (l) => a(l.currentTarget.value)
      }
    );
  if (e.type === "textarea")
    return /* @__PURE__ */ c.jsx(
      Fo,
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
          l.nativeEvent.type === "change" && a(l.currentTarget.value);
        },
        onBlur: (l) => a(l.currentTarget.value),
        onKeyDown: (l) => {
          l.key !== "Enter" || !(l.ctrlKey || l.metaKey) || (l.preventDefault(), a(l.currentTarget.value));
        }
      }
    );
  const i = e.scrub && !e.disabled ? /* @__PURE__ */ c.jsx(
    "span",
    {
      className: "scrub-label",
      "data-scrub": e.id,
      title: v("properties.scrub"),
      onPointerDown: (l) => {
        !r.current || !e.scrub || (s.current?.(), s.current = E1(l.nativeEvent, l.currentTarget, r.current, e.scrub, a));
      },
      children: t
    }
  ) : t;
  return /* @__PURE__ */ c.jsx(
    Je,
    {
      ref: (l) => {
        r.current = l, l && e.onMount?.(l);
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
      onChange: (l) => {
        l.nativeEvent.type === "change" && a(l.currentTarget.value);
      },
      onBlur: (l) => a(l.currentTarget.value),
      onKeyDown: (l) => {
        l.key === "Enter" && (l.preventDefault(), a(l.currentTarget.value));
      }
    }
  );
}
function N1(e) {
  Te();
  const t = gr(e.label), n = e.title === void 0 ? void 0 : gr(e.title), o = /* @__PURE__ */ c.jsx(
    ce,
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
  return e.tooltip ? /* @__PURE__ */ c.jsx(qo, { label: t, openDelay: 350, position: "bottom", withArrow: !0, children: o }) : o;
}
let sd = 0;
function P1(e) {
  Te();
  const [t, n] = p.useState(e.checked);
  return p.useEffect(() => {
    n(e.checked);
  }, [e.checked]), /* @__PURE__ */ c.jsx(
    jn,
    {
      id: e.id,
      label: gr(e.label),
      checked: t,
      disabled: e.disabled,
      classNames: e.className ? { input: e.className } : void 0,
      onChange: (o) => {
        n(o.currentTarget.checked), e.onChange(o.currentTarget.checked);
      }
    }
  );
}
function us(e, t) {
  return He(`inspector-checkbox-${++sd}`, e, /* @__PURE__ */ c.jsx(P1, { ...t }));
}
function vt(e, t) {
  return He(`inspector-field-${++sd}`, e, /* @__PURE__ */ c.jsx(R1, { ...t }));
}
function ft(e, t) {
  return He(`inspector-button-${++sd}`, e, /* @__PURE__ */ c.jsx(N1, { ...t }));
}
const sp = {
  brightness: "brightness(1.45)",
  contrast: "contrast(2)",
  saturation: "saturate(0.1)",
  blur: "blur(2px)",
  dropShadow: "drop-shadow(3px 4px 2px #172033aa)",
  hueRotate: "hue-rotate(135deg)",
  invert: "invert(1)",
  grain: "none"
};
function ap({ blend: e = "normal", effect: t }) {
  return /* @__PURE__ */ c.jsxs("div", { "aria-hidden": "true", style: {
    width: "100%",
    height: 38,
    position: "relative",
    isolation: "isolate",
    borderRadius: 4,
    background: "linear-gradient(115deg,#273760 0%,#488bc5 52%,#c9e6d7 100%)",
    filter: t && t !== "dropShadow" ? sp[t] : void 0
  }, children: [
    /* @__PURE__ */ c.jsx("div", { style: {
      position: "absolute",
      inset: "10% 18%",
      borderRadius: "100% 20% 85% 20%",
      background: "linear-gradient(135deg,#ffd25c,#dc3952)",
      mixBlendMode: e,
      filter: t === "dropShadow" ? sp.dropShadow : void 0
    } }),
    t === "grain" && /* @__PURE__ */ c.jsx("div", { style: {
      position: "absolute",
      inset: 0,
      background: "radial-gradient(#fff9 15%, transparent 36%) 0 0/3px 3px, radial-gradient(#0008 12%, transparent 35%) 0 0/5px 5px"
    } })
  ] });
}
function T1(e) {
  Te();
  const [t, n] = p.useState(!1), o = v(e.kind === "blend" ? "blend.preview" : "effects.preview");
  return /* @__PURE__ */ c.jsxs(
    $e,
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
        /* @__PURE__ */ c.jsx($e.Target, { children: /* @__PURE__ */ c.jsx(
          ce,
          {
            type: "button",
            size: "compact-xs",
            variant: "subtle",
            disabled: e.disabled,
            "data-picker": e.kind,
            leftSection: /* @__PURE__ */ c.jsx("i", { className: "ph ph-squares-four", "aria-hidden": "true" }),
            onClick: () => n(!t),
            children: o
          }
        ) }),
        /* @__PURE__ */ c.jsx($e.Dropdown, { "aria-label": o, children: /* @__PURE__ */ c.jsxs(Rn.Autosize, { mah: "min(25rem, 65dvh)", children: [
          e.kind === "effects" && /* @__PURE__ */ c.jsx(Z, { size: "xs", c: "dimmed", mb: "xs", children: v("effects.sampleHint") }),
          /* @__PURE__ */ c.jsx(Ln, { cols: 3, spacing: 4, children: (e.kind === "blend" ? Op : cs).map((r) => {
            const s = e.kind === "blend" ? v(`blend.${r}`) : v(`effects.${r}`);
            return /* @__PURE__ */ c.jsx(
              Vt,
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
                children: /* @__PURE__ */ c.jsxs(he, { gap: 4, children: [
                  e.kind === "blend" ? /* @__PURE__ */ c.jsx(ap, { blend: r }) : /* @__PURE__ */ c.jsx(ap, { effect: r }),
                  /* @__PURE__ */ c.jsx(Z, { component: "span", size: "xs", style: { overflowWrap: "anywhere" }, children: s })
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
let M1 = 0;
function Tv(e, t) {
  const n = document.createElement("div");
  return e.append(n), He(`appearance-${++M1}`, n, /* @__PURE__ */ c.jsx(T1, { ...t }));
}
function A1({ state: e, onClose: t }) {
  return Te(), p.useEffect(() => {
    e.open && document.querySelector("#context-menu button[role=menuitem]:not(:disabled)")?.focus();
  }, [e.open, e.items]), /* @__PURE__ */ c.jsx(
    Vt,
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
      children: /* @__PURE__ */ c.jsx(he, { gap: 4, children: e.items.map((n, o) => n.kind === "separator" ? /* @__PURE__ */ c.jsx(Ai, { role: "separator" }, `separator-${o}`) : /* @__PURE__ */ c.jsx(
        ce,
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
          children: v(n.key)
        },
        `${n.key}-${o}`
      )) })
    }
  );
}
function I1(e) {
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
    }), []), /* @__PURE__ */ c.jsx(A1, { state: a, onClose: () => o({ ...n, open: !1 }) });
  }
  const s = He("context-menu", e, /* @__PURE__ */ c.jsx(r, {}));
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
const Qn = 200, Mv = "assemblash-home-v1";
function D1() {
  try {
    const e = JSON.parse(localStorage.getItem(Mv) ?? "null");
    return { sort: e?.sort === "name" ? "name" : "modified", templatesOnly: e?.templatesOnly === !0 };
  } catch {
    return { sort: "modified", templatesOnly: !1 };
  }
}
function ad(e) {
  return JSON.stringify([e.projects, e.unreadable]);
}
class L1 {
  state = {
    visible: !1,
    ...D1(),
    query: "",
    limit: Qn,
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
    const n = t?.projects.some((o) => Uc(o) === null);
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
    if (this.scrollTop = 0, this.update({ ...t, limit: Qn }), t.sort !== void 0 || t.templatesOnly !== void 0) {
      const { sort: n, templatesOnly: o } = this.state;
      try {
        localStorage.setItem(Mv, JSON.stringify({ sort: n, templatesOnly: o }));
      } catch {
      }
    }
    this.refresh();
  }
  showMore() {
    this.update({ limit: this.state.limit + Qn }), this.refresh();
  }
  /** Reuse the unfiltered workspace list for the default view. It has one
   * extra row so Show more does not require a separate count request. */
  async refresh(t, n = !1) {
    if (!this.state.visible || n && this.request) return;
    this.request?.abort();
    const o = new AbortController();
    this.request = o, n || this.update({ loading: !0, error: null });
    const { query: r, sort: s, templatesOnly: a, limit: i } = this.state, l = t && !r.trim() && s === "modified" && !a && (i === Qn || t.projects.length < Qn + 1);
    try {
      const u = l ? t : await si(r.trim(), i + 1, {
        sort: s,
        templatesOnly: a,
        signal: o.signal
      });
      if (o.signal.aborted) return;
      const f = ad(u), h = u.projects.length > i;
      if (f === this.key && h === this.state.more && this.state.list?.projects.length === Math.min(i, u.projects.length)) {
        (this.state.loading || this.state.error) && this.update({ loading: !1, error: null });
        return;
      }
      this.key = f;
      const d = u.projects.length > 0 ? u.projects.some((m) => Uc(m) === null) : this.state.legacy;
      this.update({
        list: { projects: u.projects.slice(0, i), unreadable: u.unreadable },
        more: h,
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
class Av {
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
        const o = jr(t.source, n.signal).then((r) => {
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
const Xe = (e) => /* @__PURE__ */ c.jsx("i", { className: `ph ph-${e}`, "aria-hidden": "true" });
function O1(e) {
  return e ? e.consent === null ? v("home.ask") : e.consent === "off" ? v("home.off") : e.latest ? e.newer ? v("home.newer", { version: e.latest }) : v("home.current") : v("home.unchecked") : v("home.unavailable");
}
function $1({ host: e, first: t }) {
  Te();
  const { agents: n, update: o, fontCount: r, defaultPack: s } = rb(), a = (i) => i === null ? v("home.unavailable") : we(i);
  return /* @__PURE__ */ c.jsxs("aside", { className: "home-workspace", "aria-labelledby": "home-workspace-title", children: [
    /* @__PURE__ */ c.jsx("h2", { id: "home-workspace-title", children: v("home.workspace") }),
    /* @__PURE__ */ c.jsxs("dl", { children: [
      /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsxs("dt", { children: [
          Xe("robot"),
          v("home.agents")
        ] }),
        /* @__PURE__ */ c.jsx("dd", { id: "home-agents", children: a(n) })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsxs("dt", { children: [
          Xe("text-aa"),
          v("home.families")
        ] }),
        /* @__PURE__ */ c.jsx("dd", { id: "home-fonts", children: a(r) })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsxs("dt", { children: [
          Xe("arrows-clockwise"),
          v("home.updates")
        ] }),
        /* @__PURE__ */ c.jsx("dd", { id: "home-updates", children: O1(o) })
      ] })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: "home-connect", children: [
      t && /* @__PURE__ */ c.jsx("p", { children: v("home.mcpHelp") }),
      /* @__PURE__ */ c.jsx(ce, { id: "home-copy", type: "button", variant: "default", leftSection: Xe("copy"), onClick: e.copyConfig, children: v("home.copy") }),
      /* @__PURE__ */ c.jsx(ce, { id: "home-connect", type: "button", variant: "subtle", color: "gray", onClick: e.agents, children: v("home.connect") })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: "home-font-actions", children: [
      r === 0 && s && /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
        /* @__PURE__ */ c.jsx("p", { children: v("fonts.noneInstalled") }),
        /* @__PURE__ */ c.jsx(
          ce,
          {
            id: "home-install-default",
            type: "button",
            variant: "default",
            disabled: s.disabled,
            leftSection: Xe("download-simple"),
            onClick: () => {
              s.install();
            },
            children: s.installing ? v("fonts.installingDefault") : v("fonts.installDefaultPack")
          }
        ),
        /* @__PURE__ */ c.jsx("small", { className: s.error ? "home-error" : "", children: s.description })
      ] }),
      /* @__PURE__ */ c.jsx(ce, { id: "home-manage-fonts", type: "button", color: "gray", variant: "subtle", onClick: e.fonts, children: v("home.manageFonts") })
    ] })
  ] });
}
function z1({ host: e }) {
  return /* @__PURE__ */ c.jsxs("section", { className: "home-start", "aria-labelledby": "home-start-title", children: [
    /* @__PURE__ */ c.jsx("h2", { id: "home-start-title", children: v("home.quickStart") }),
    /* @__PURE__ */ c.jsx("div", { className: "home-presets", children: hE.map(({ id: t, preset: n, label: o }) => /* @__PURE__ */ c.jsxs(
      $t,
      {
        type: "button",
        className: "home-preset",
        "data-preset": t,
        onClick: () => e.create(n),
        children: [
          /* @__PURE__ */ c.jsx("span", { className: "home-format", "aria-hidden": "true", children: n ? /* @__PURE__ */ c.jsx("span", { style: { aspectRatio: `${n.width} / ${n.height}` } }) : Xe("sliders-horizontal") }),
          /* @__PURE__ */ c.jsxs("span", { children: [
            /* @__PURE__ */ c.jsx("strong", { children: v(o) }),
            /* @__PURE__ */ c.jsx("small", { children: n ? `${n.width} × ${n.height} px` : v("home.dimensions") })
          ] })
        ]
      },
      t
    )) })
  ] });
}
const F1 = p.memo(function({ project: t, host: n, thumbnails: o, date: r, disambiguate: s }) {
  Te();
  const { id: a, width: i, height: l, layers: u, modifiedMs: f, version: h, documentId: d } = t, m = t.name || a, g = f == null ? null : new Date(f), y = s && m !== a ? `${m} (${a})` : m, b = p.useRef(null), [w, C] = p.useState(!1), [x, j] = p.useState(!1);
  p.useEffect(() => {
    w && j(!0);
  }, [w]);
  const [R, A] = p.useState(!1), I = v("home.actions", { name: y }), k = Uc(t);
  p.useLayoutEffect(() => {
    if (b.current && k) return o.watch(b.current, a, k);
  }, [o, k, a, d, h, f, i, l]);
  const L = () => n.duplicate(a, t.name ?? null), P = () => n.export(a), _ = () => n.open(a), $ = () => n.remove(a, t.name ?? null), z = /* @__PURE__ */ c.jsx(
    yn,
    {
      type: "button",
      className: "home-menu",
      variant: "default",
      size: 30,
      title: I,
      "aria-label": I,
      "aria-haspopup": "menu",
      autoFocus: w,
      "aria-expanded": w ? void 0 : !1,
      onClick: w ? void 0 : () => C(!0),
      onKeyDown: (D) => {
        D.key === "ArrowDown" && !x && (D.preventDefault(), D.currentTarget.click());
      },
      children: Xe("dots-three")
    }
  );
  return /* @__PURE__ */ c.jsxs(
    "article",
    {
      className: "home-card",
      "data-home-project": a,
      onPointerEnter: (D) => A(D.pointerType === "mouse"),
      onPointerLeave: () => A(!1),
      children: [
        /* @__PURE__ */ c.jsxs($t, { type: "button", className: "home-open", title: y, "aria-label": v("home.open", { name: y }), onClick: _, children: [
          /* @__PURE__ */ c.jsxs("span", { className: "home-preview", children: [
            Xe("image-square"),
            /* @__PURE__ */ c.jsx("img", { ref: b, alt: "", decoding: "async" })
          ] }),
          /* @__PURE__ */ c.jsxs("span", { className: "home-caption", children: [
            /* @__PURE__ */ c.jsx("strong", { children: y }),
            /* @__PURE__ */ c.jsxs("span", { className: "home-meta", children: [
              i !== void 0 && l !== void 0 && /* @__PURE__ */ c.jsxs("span", { children: [
                we(i),
                " × ",
                we(l),
                " px"
              ] }),
              /* @__PURE__ */ c.jsx("span", { children: yt("projects.layerCount", u) })
            ] }),
            g && Number.isFinite(g.valueOf()) && /* @__PURE__ */ c.jsx("time", { dateTime: g.toISOString(), children: r.format(g) })
          ] })
        ] }),
        R && /* @__PURE__ */ c.jsx("div", { className: "home-quick", children: /* @__PURE__ */ c.jsx(yn.Group, { "aria-label": I, children: [
          ["open", "folder-open", v("projects.openLabel"), _],
          ["duplicate", "copy", v("home.duplicate"), L],
          ["export", "export", v("export.openButton"), P],
          ["delete", "trash", v("common.delete"), $]
        ].map(([D, B, M, E]) => /* @__PURE__ */ c.jsx(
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
            children: Xe(B)
          },
          D
        )) }) }),
        t.isTemplate && /* @__PURE__ */ c.jsx(
          ce,
          {
            className: "home-use-template",
            type: "button",
            size: "compact-xs",
            variant: "default",
            onClick: L,
            leftSection: Xe("copy"),
            children: v("home.useTemplate")
          }
        ),
        /* @__PURE__ */ c.jsx("div", { className: "home-actions", children: w ? /* @__PURE__ */ c.jsxs(qe, { position: "bottom-end", shadow: "md", opened: x, onChange: j, withinPortal: !0, returnFocus: !0, children: [
          /* @__PURE__ */ c.jsx(qe.Target, { children: z }),
          /* @__PURE__ */ c.jsxs(qe.Dropdown, { children: [
            /* @__PURE__ */ c.jsx(qe.Item, { "data-home-action": "open", leftSection: Xe("folder-open"), onClick: _, children: v("projects.openLabel") }),
            /* @__PURE__ */ c.jsx(qe.Item, { "data-home-action": "duplicate", leftSection: Xe("copy"), onClick: L, children: v("home.duplicate") }),
            /* @__PURE__ */ c.jsx(qe.Item, { "data-home-action": "rename", leftSection: Xe("pencil-simple"), onClick: () => n.rename(a, t.name ?? null), children: v("projects.rename") }),
            /* @__PURE__ */ c.jsx(qe.Item, { "data-home-action": "export", leftSection: Xe("export"), onClick: P, children: v("export.openButton") }),
            /* @__PURE__ */ c.jsx(qe.Divider, {}),
            /* @__PURE__ */ c.jsx(qe.Item, { "data-home-action": "delete", leftSection: Xe("trash"), color: "red", onClick: $, children: v("common.delete") })
          ] })
        ] }) : z })
      ]
    }
  );
});
function _1({ model: e, host: t, thumbnails: n, root: o }) {
  Te();
  const r = p.useSyncExternalStore(e.subscribe, e.snapshot), { visible: s, query: a, sort: i, templatesOnly: l, list: u, more: f, loading: h, error: d, legacy: m } = r, g = p.useRef(!0), y = Hr(), b = p.useMemo(() => new Intl.DateTimeFormat(
    y === "pseudo" ? "en" : y,
    { dateStyle: "medium", timeStyle: "short" }
  ), [y]), w = p.useMemo(() => {
    const R = /* @__PURE__ */ new Set(), A = /* @__PURE__ */ new Set();
    for (const I of u?.projects ?? []) {
      const k = I.name || I.id;
      R.has(k) && A.add(k), R.add(k);
    }
    return A;
  }, [u]);
  if (p.useLayoutEffect(() => {
    if (!s) return;
    g.current || (o.scrollTop = e.scrollTop), g.current = !1;
    const R = () => {
      e.scrollTop = o.scrollTop;
    };
    return o.addEventListener("scroll", R), () => o.removeEventListener("scroll", R);
  }, [s, e, o, a, i, l]), !s) return null;
  const C = u !== null && !u.projects.length && !u.unreadable.length && !d && !h, x = C && !a.trim() && !l, j = !!a.trim() || l;
  return /* @__PURE__ */ c.jsxs("div", { className: "home-content", "data-first-use": x || void 0, children: [
    /* @__PURE__ */ c.jsxs("header", { className: "home-heading", children: [
      /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsx("h1", { children: x ? v("home.welcome") : v("home.title") }),
        x && /* @__PURE__ */ c.jsx("p", { children: v("home.welcomeHelp") })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: "home-heading-actions", children: [
        /* @__PURE__ */ c.jsx(ZE, {}),
        /* @__PURE__ */ c.jsx(
          ce,
          {
            id: "empty-create",
            type: "button",
            className: "button button-primary",
            variant: "filled",
            leftSection: Xe("plus"),
            onClick: () => t.create(null),
            children: v("editor.createProject")
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ c.jsx(z1, { host: t }),
    /* @__PURE__ */ c.jsxs("div", { className: "home-columns", children: [
      /* @__PURE__ */ c.jsxs("section", { className: "home-gallery", "aria-labelledby": "home-projects-title", "aria-busy": h, children: [
        /* @__PURE__ */ c.jsxs("div", { className: "home-toolbar", children: [
          /* @__PURE__ */ c.jsx("h2", { id: "home-projects-title", children: v("home.projects") }),
          /* @__PURE__ */ c.jsx(
            Je,
            {
              id: "home-search",
              type: "search",
              autoComplete: "off",
              leftSection: Xe("magnifying-glass"),
              placeholder: v("home.search"),
              "aria-label": v("home.search"),
              value: a,
              onChange: (R) => e.setQuery({ query: R.currentTarget.value })
            }
          ),
          !m && /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
            /* @__PURE__ */ c.jsx(
              ce,
              {
                id: "home-templates",
                type: "button",
                variant: l ? "light" : "default",
                "aria-pressed": l,
                leftSection: Xe(l ? "check" : "squares-four"),
                onClick: () => e.setQuery({ templatesOnly: !l }),
                children: v("home.filter")
              }
            ),
            /* @__PURE__ */ c.jsx(
              go,
              {
                id: "home-sort",
                "aria-label": v("home.sort"),
                value: i,
                data: [{ value: "modified", label: v("home.modified") }, { value: "name", label: v("home.name") }],
                onChange: (R) => e.setQuery({ sort: R.currentTarget.value === "name" ? "name" : "modified" })
              }
            )
          ] })
        ] }),
        h && /* @__PURE__ */ c.jsx("p", { className: "home-loading", role: "status", children: v("home.loading") }),
        d && /* @__PURE__ */ c.jsxs("div", { role: "alert", className: "home-message home-error", children: [
          /* @__PURE__ */ c.jsx("p", { children: v("home.failed", { reason: d }) }),
          /* @__PURE__ */ c.jsx(ce, { type: "button", variant: "default", onClick: () => {
            e.refresh();
          }, children: v("home.retry") })
        ] }),
        C && /* @__PURE__ */ c.jsxs("div", { className: "home-message", children: [
          Xe(j ? "magnifying-glass" : "folder-open"),
          /* @__PURE__ */ c.jsx("p", { children: j ? v("home.noResults") : v("home.empty") }),
          j && /* @__PURE__ */ c.jsx(
            ce,
            {
              id: "home-clear",
              type: "button",
              variant: "default",
              onClick: () => e.setQuery({ query: "", templatesOnly: !1 }),
              children: v("home.clear")
            }
          )
        ] }),
        /* @__PURE__ */ c.jsxs("div", { className: "home-grid", children: [
          u?.unreadable.map(({ id: R, reason: A }) => /* @__PURE__ */ c.jsxs("article", { className: "home-card home-unreadable", "data-home-unreadable": R, "aria-disabled": "true", children: [
            Xe("warning-circle"),
            /* @__PURE__ */ c.jsx("strong", { children: R }),
            /* @__PURE__ */ c.jsx("span", { children: v("projects.unreadable") }),
            /* @__PURE__ */ c.jsx("small", { children: A })
          ] }, R)),
          u?.projects.map((R) => /* @__PURE__ */ c.jsx(
            F1,
            {
              project: R,
              disambiguate: w.has(R.name || R.id),
              host: t,
              thumbnails: n,
              date: b
            },
            R.id
          ))
        ] }),
        f && /* @__PURE__ */ c.jsx(
          ce,
          {
            type: "button",
            id: "home-more",
            variant: "default",
            disabled: h,
            onClick: () => e.showMore(),
            children: v("home.more")
          }
        )
      ] }),
      /* @__PURE__ */ c.jsx($1, { host: t, first: x })
    ] })
  ] });
}
function B1(e) {
  He("studio-home", e.root, /* @__PURE__ */ c.jsx(_1, { ...e }));
}
const V1 = {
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
}, H1 = {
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
function W1({ title: e, initiallyOpen: t, bodyElement: n }) {
  Te();
  const o = `section-${e}`, [r, s] = p.useState(() => {
    const l = as(o);
    return l === "open" || l !== "closed" && t ? e : null;
  }), a = V1[e], i = a ? v(a) : e;
  return /* @__PURE__ */ c.jsx(
    Ae,
    {
      value: r,
      onChange: (l) => {
        s(l), Xr(o, l ? "open" : "closed");
      },
      keepMounted: !0,
      keepMountedMode: "display-none",
      className: "dock-accordion",
      classNames: { item: "dock-section", control: "dock-section-control", panel: "dock-section-panel", content: "dock-section-content" },
      children: /* @__PURE__ */ c.jsxs(Ae.Item, { value: e, children: [
        /* @__PURE__ */ c.jsx(Ae.Control, { children: /* @__PURE__ */ c.jsxs(xe, { gap: "xs", wrap: "nowrap", children: [
          /* @__PURE__ */ c.jsx("span", { className: "dock-section-icon", children: /* @__PURE__ */ c.jsx("i", { className: `ph ${H1[e] ?? "ph-sliders-horizontal"}`, "aria-hidden": "true" }) }),
          /* @__PURE__ */ c.jsx(Z, { component: "span", className: "dock-section-heading", children: i })
        ] }) }),
        /* @__PURE__ */ c.jsx(Ae.Panel, { children: /* @__PURE__ */ c.jsx("div", { ref: (l) => {
          l && n.parentElement !== l && l.append(n);
        } }) })
      ] })
    }
  );
}
let q1 = 0;
function U1(e, t, n) {
  const o = document.createElement("div");
  o.className = "dock-section-host", e.append(o);
  const r = document.createElement("div");
  r.className = "dock-section-body";
  const s = `inspector-section-${++q1}`, a = He(
    s,
    o,
    /* @__PURE__ */ c.jsx(W1, { title: t, initiallyOpen: n, bodyElement: r })
  );
  return {
    body: r,
    destroy() {
      a(), o.remove();
    }
  };
}
const K1 = oi().catch((e) => ({ error: e })), Y1 = $p().catch(() => null), X1 = sb();
function id(e) {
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
let S = id(null);
function cd(e) {
  return {
    state: id(e),
    layerQuery: "",
    historySnapshot: null,
    activeDock: "layers",
    templateDraft: null,
    thumbnailRevision: 0
  };
}
const de = new AE(), Et = new pE(), Ir = /* @__PURE__ */ new Map(), On = [];
let xl = 0;
Et.onSettled = (e) => {
  !e.ok && !e.superseded && xl++, On.push({
    label: e.label,
    ok: e.ok,
    superseded: e.superseded,
    at: performance.now() - e.waitedMs,
    waitedMs: e.waitedMs,
    ranMs: e.ranMs,
    previewSettledAt: null
  }), On.length > 50 && On.shift(), Dv();
};
function Sl(e, t) {
  db(e, t);
}
let Iv = !1;
Et.onActiveChange = (e, t) => {
  Iv = e, !t && (e ? (ab("info"), Sl("ph-circle-notch", "save.working")) : ib() !== "error" && Sl("ph-check-circle", "save.allChangesSaved"));
};
function G1() {
  for (let e = On.length - 1; e >= 0; e--) {
    const t = On[e];
    if (t && t.previewSettledAt === null) {
      t.previewSettledAt = performance.now();
      break;
    }
  }
  Dv();
}
const J1 = new URLSearchParams(window.location.search).has("perf");
window.__assemblashPerf = On;
function Dv() {
  if (!J1) return;
  let e = document.getElementById("assemblash-perf");
  e || (e = document.createElement("div"), e.id = "assemblash-perf", e.setAttribute(
    "style",
    "position:fixed;bottom:8px;left:8px;z-index:9999;font:11px/1.5 ui-monospace,monospace;background:rgba(0,0,0,.82);color:#eee;padding:6px 9px;border-radius:6px;pointer-events:none;white-space:pre"
  ), document.body.append(e));
  const t = On[On.length - 1], n = t && t.previewSettledAt !== null ? `${Math.round(t.previewSettledAt - t.at)}ms` : "…";
  e.textContent = t ? `${t.label}: waited ${t.waitedMs}ms, ran ${t.ranMs ?? "–"}ms, settled ${n}
queue ${Et.size}, records ${On.length}` : "no interactions yet";
}
const ld = "#3366cc";
function Z1(e) {
  return typeof e == "string" ? e : null;
}
const Lv = "#111111", Ov = 2, Q1 = ["rect", "ellipse"];
function eR(e) {
  const t = e.clip;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t.shape;
    if (typeof n == "string") return n;
  }
  return null;
}
function ip(e) {
  const t = e.clip;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t.cornerRadius;
    if (typeof n == "number") return n;
  }
  return 0;
}
function tR(e) {
  if (e.type !== "image") return null;
  const t = e.crop;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t, o = n.x, r = n.y, s = n.width, a = n.height;
    if (typeof o == "number" && typeof r == "number" && typeof s == "number" && typeof a == "number")
      return { x: o, y: r, width: s, height: a };
  }
  return null;
}
function nR(e) {
  return e.type !== "image" && e.type !== "svg" ? null : (S.document?.assets ?? []).find((t) => t.id === e.asset) ?? null;
}
let At = null, ud = 0, Ct = null, Io = [], on = null, Ss = null;
function te(e) {
  const t = document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function cp(e) {
  const t = document.createElement("span");
  return t.dataset.i18n = e, t.textContent = v(e), t;
}
const ot = RE(), vr = XE(te("command-palette-root"));
let js = "", Ko = null, Dr = "layers";
const oR = a1(te("structure-panel"), {
  document: null,
  selectedIds: [],
  query: js,
  history: Ko,
  dock: Dr
}, {
  setQuery(e) {
    js = e, Ft();
  },
  select(e, t) {
    S.selection = t ? S.selection.includes(e) ? S.selection.filter((n) => n !== e) : [...S.selection, e] : [e], Ft(), mt(), ht(), window.matchMedia("(max-width: 720px)").matches && ks()?.type !== "text" && Nn(!1);
  },
  toggleVisibility(e) {
    const t = S.document && Ve(De(S.document)).find((n) => n.layer.id === e)?.layer;
    t && me(t.visible === !1 ? "show layer" : "hide layer", { op: "setVisible", id: e, visible: t.visible === !1 });
  },
  toggleLocked(e) {
    const t = S.document && Ve(De(S.document)).find((n) => n.layer.id === e)?.layer;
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
    S.selection.length < 2 || me("group", { op: "group", ids: [...S.selection] });
  },
  deleteSelection() {
    As();
  },
  undo() {
    N.undo.click();
  },
  redo() {
    N.redo.click();
  },
  showDock(e) {
    Co(e);
  },
  contextMenu(e, t, n) {
    mt(), ht(), Is(t, n);
  }
});
function $v() {
  return N.canvas.dataset.view !== "moving" && N.canvas.dataset.view !== "loading" && !S.drag && !Ct && !S.editingText && !N.overlay.querySelector(".selection-marquee");
}
Ab($v);
Ib(() => Et.active);
const It = I1(te("context-menu-root")), N = {
  newProject: te("new-project"),
  home: te("home-button"),
  projectAdd: te("project-add"),
  projectMenu: te("project-menu"),
  workspace: te("workspace"),
  renameProject: te("rename-project"),
  duplicateProject: te("duplicate-project"),
  deleteProject: te("delete-project"),
  reload: te("reload"),
  get search() {
    return te("project-search");
  },
  canvasEmpty: te("canvas-empty"),
  canvas: te("canvas"),
  canvasImage: te("canvas-image"),
  overlay: te("overlay"),
  structure: te("structure-panel"),
  layers: te("layers"),
  layerSearch: te("layer-search"),
  inspector: te("inspector"),
  advancedInspector: te("advanced-inspector"),
  propertiesPanel: te("properties-panel"),
  propertiesTab: te("properties-tab"),
  history: te("history"),
  layersTab: te("layers-tab"),
  historyTab: te("history-tab"),
  layersView: te("layers-view"),
  historyView: te("history-view"),
  historyShortcut: te("history-shortcut"),
  statusChromeRoot: te("status-chrome-root"),
  version: te("version"),
  selectTool: te("select-tool"),
  addPanel: te("add-panel"),
  addPanelTitle: te("add-panel-title"),
  addPanelClose: te("add-panel-close"),
  dockToggle: te("dock-toggle"),
  addText: te("add-text"),
  addShape: te("add-shape"),
  addImage: te("add-image"),
  addFonts: te("add-fonts"),
  uploadFeedback: te("upload-feedback"),
  openTemplates: te("open-templates"),
  deleteLayer: te("delete-layer"),
  groupLayers: te("group-layers"),
  undo: te("undo"),
  redo: te("redo"),
  exportButton: te("export"),
  shutdown: te("shutdown"),
  agents: te("agents"),
  positionPopover: te("position-popover"),
  positionClose: te("position-close"),
  positionFields: te("position-fields"),
  contextMenu: te("context-menu"),
  stageViewport: te("stage-viewport"),
  canvasControlsRoot: te("canvas-controls-root"),
  stage: te("stage"),
  zoomOut: te("zoom-out"),
  zoomValue: te("zoom-value"),
  zoomIn: te("zoom-in"),
  zoom100: te("zoom-100"),
  zoomFit: te("zoom-fit"),
  editCanvas: te("edit-canvas"),
  panelsToggle: te("panels-toggle"),
  get templatesPanel() {
    return te("templates");
  },
  templatesToggle: te("templates-toggle"),
  get templatesClose() {
    return te("templates-close");
  },
  settings: te("settings"),
  settingsForm: te("settings-form"),
  settingFollow: te("setting-follow"),
  settingLanguage: te("setting-language"),
  settingsFontsOpen: te("settings-fonts-open"),
  settingUpdateCheck: te("setting-update-check"),
  updateNote: te("update-note"),
  canvasHints: te("canvas-hints")
}, dd = Fk(te("selection-tools-root"), N.stageViewport, Ks);
cb(
  N.statusChromeRoot,
  (e) => {
    Wv(e);
  },
  (e) => {
    rd(Vv, e), Fp(null);
  }
);
lb(te("agents-indicator-root"));
const So = OE({
  openProject: (e) => ti(e),
  search: () => {
    Ne("search", async () => {
      await sc(void 0, !0);
    });
  },
  openPageSet: (e) => {
    Qe(), Ne("open page set", () => VR(e));
  },
  openChanged: (e) => {
    const t = N.projectMenu.parentElement, n = N.projectMenu.contains(document.activeElement);
    t.toggleAttribute("data-open", e), N.projectAdd.setAttribute("aria-expanded", String(e)), !e && n && N.projectAdd.focus();
  }
}, document.querySelector(".project-combobox"));
N.projectAdd.addEventListener("click", () => So.setOpen());
N.projectMenu.addEventListener("keydown", (e) => {
  e.key !== "Escape" || !N.projectMenu.parentElement.hasAttribute("data-open") || (e.preventDefault(), e.stopPropagation(), So.setOpen(!1), N.projectAdd.focus());
});
N.projectMenu.addEventListener("focusout", (e) => {
  if (!N.projectMenu.parentElement.hasAttribute("data-open")) return;
  const t = e.relatedTarget;
  !(t instanceof Node) || N.projectMenu.contains(t) || N.projectAdd.contains(t) || So.setOpen(!1);
});
const rR = yE(), zv = xE();
function qs(e, t, n, o) {
  rR.request(e, t, n, o);
}
function ve(e, t = "info") {
  mb(e, t);
}
const oo = { families: [], faces: [] };
let Ma = null;
const Gn = /* @__PURE__ */ new Map();
let lp = "";
async function Ne(e, t) {
  await Et.enqueue({ label: e, coalesceKey: null, run: t, onError: (n) => Cn(e, n) });
}
const sR = {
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
function Us(e) {
  const t = ov(e);
  if (t) return t;
  const n = sR[e.code];
  return n ? v(n) : `${e.message} (${e.code})`;
}
function Cn(e, t) {
  Sl("ph-warning-circle", "save.needsAttention"), t instanceof Ze ? ve(Us(t), "error") : ve(v("errors.unexpected", { message: String(t) }), "error");
}
te("add-template-section").append(te("templates-mantine-mount"));
const Fn = _E({
  project: () => S.project,
  document: () => S.document,
  say: ve,
  guard: Ne,
  refresh: () => Ke()
}), rn = new L1(), ds = new Av(N.canvasEmpty), Lr = fE({
  project: () => S.project,
  document: () => S.document,
  say: ve,
  guard: Ne,
  refresh: () => Ke(),
  fontsChanged: (e) => {
    fb(e.families.length);
    const t = JSON.stringify(e);
    Ma !== null && Ma !== t && (ds.invalidate(), Oo.invalidate()), Ma = t, oo.families = [...e.families], oo.faces = [...e.faces], ht();
  }
}, te("fonts-mantine-mount")), aR = Lr.reload().catch(() => {
  Ma = "";
}), Fv = Ik({
  project: () => S.project,
  document: () => S.document,
  pageSet: () => {
    const e = de.active?.group;
    return e ? { set: e.set, count: e.count } : null;
  },
  say: ve,
  guard: Ne
}), _v = gE({
  create: async (e, t, n, o) => {
    let r = !1;
    return await Ne("create", async () => {
      kd() && (await hb(e, t, n, o, e), r = !0, await Ay(e) && ve(v("projects.created", { id: e })));
    }), r;
  }
}), jl = gk({ say: ve });
B1({
  root: N.canvasEmpty,
  model: rn,
  thumbnails: ds,
  host: {
    create: (e) => _v.open(e),
    open: ti,
    duplicate: Ed,
    rename: Dy,
    remove: Ly,
    export: (e) => {
      Ne("export project", async () => {
        await ea(e), de.active?.id === e && S.project === e && S.document && Fv.open();
      });
    },
    fonts: () => {
      Ne("fonts", () => Vo());
    },
    agents: () => {
      jl.open();
    },
    copyConfig: () => {
      jl.copyConfig();
    }
  }
});
N.agents.addEventListener("click", () => {
  ot.isOpen() && ot.close();
}, { capture: !0 });
const Bv = "assemblash-follow-v1";
function Cs() {
  return od(Bv) !== "off";
}
function iR(e = "settings-agents") {
  N.settingFollow.checked = Cs();
  const t = Hr(), n = t === "pseudo" ? "en" : t;
  N.settingLanguage.value = n, ot.open(e, { follow: Cs(), language: n });
}
N.settings.addEventListener("click", () => iR());
N.settingLanguage.value = Hr();
N.settingLanguage.addEventListener("change", () => {
  uw(N.settingLanguage.value);
});
iw(() => {
  Yo();
  for (const t of document.querySelectorAll("[data-effect-action]")) {
    const n = t.dataset.effectAction, o = v(n, { effect: t.dataset.effectType ?? "" });
    t.title = o;
    const r = t.querySelector(".sr-only");
    r && (r.textContent = o);
  }
  for (const t of document.querySelectorAll("[data-paint-label-key]")) {
    const n = v(t.dataset.paintLabelKey).toLowerCase();
    t.title = t instanceof HTMLInputElement ? v("canvas.noColor", { label: n }) : v("canvas.removeColor", { label: n });
  }
  for (const t of document.querySelectorAll("[data-resize-handle]"))
    t.setAttribute("aria-label", v("canvas.resizeHandle", { handle: t.dataset.resizeHandle ?? "" }));
  for (const t of document.querySelectorAll("[data-slot-name]"))
    t.title = v("slots.editHint", { name: t.dataset.slotName ?? "" });
  const e = N.canvasImage.dataset.previewName;
  e && (N.canvasImage.alt = v("canvas.previewAlt", { name: e })), S.document && (N.version.textContent = we(Me(S.document)), Hl(
    `${we(Math.round(S.document.canvas.width))} × ${we(Math.round(S.document.canvas.height))}`
  ), Ms());
});
N.settingFollow.addEventListener("change", () => {
  rd(Bv, N.settingFollow.checked ? "on" : "off"), N.settingFollow.checked && so(!0);
});
N.settingsFontsOpen.addEventListener("click", () => {
  ot.close(), Ne("fonts", () => Vo(!0));
});
const Vv = "assemblash-update-banner-v1";
async function Hv() {
  let e;
  try {
    e = await Ip();
  } catch {
    return;
  }
  fd(e);
}
function fd(e) {
  gn.status(e), yb(e), N.settingUpdateCheck.checked = e.consent === "notify", bb(e.consent === null);
  const t = od(Vv), n = e.newer && !!e.latest && t !== e.latest;
  Fp(n && e.latest ? {
    version: e.latest,
    text: v("updates.versionAvailable", { latest: e.latest, current: e.current }),
    notesUrl: e.notesUrl ?? null
  } : null);
}
async function Wv(e) {
  try {
    const t = await pb(e);
    fd(t), ve(t.consent === "notify" ? v("updates.checkOn") : v("updates.checkOff"));
  } catch (t) {
    Cn(v("updates.saveChoiceFailed"), t), Hv();
  }
}
N.settingUpdateCheck.addEventListener("change", () => {
  Wv(N.settingUpdateCheck.checked ? "notify" : "off");
});
N.settingsForm.addEventListener("submit", (e) => {
  e.submitter?.value === "cancel" && ot.close();
});
function ks() {
  if (!S.document || S.selection.length !== 1) return null;
  const e = S.selection[0];
  return Ve(De(S.document)).find(({ layer: t }) => t.id === e)?.layer ?? null;
}
function qt() {
  if (!S.document) return [];
  const e = new Set(S.selection);
  return Ve(De(S.document)).map(({ layer: t }) => t).filter((t) => e.has(t.id));
}
function Or(e, t = !1) {
  const n = La(e);
  if (n && (!t || e.protected || e.readOnly)) return n;
  if (!S.document) return null;
  const o = Ve(De(S.document));
  let r = o.find((s) => s.layer.id === e.id)?.parent;
  for (; r; ) {
    const s = o.find((i) => i.layer.id === r);
    if (!s) break;
    const a = La(s.layer);
    if (a) return a;
    r = s.parent;
  }
  return null;
}
function rt(e) {
  return Or(e) === null;
}
function Cl() {
  if (!S.document || S.selection.length === 0) return !1;
  const e = Ve(De(S.document)), t = new Set(S.selection);
  return S.selection.every((n) => {
    const o = e.find((s) => s.layer.id === n);
    if (!o || !rt(o.layer) || !md(e, o.parent) || o.layer.transform.width <= 0 || o.layer.transform.height <= 0) return !1;
    let r = o.parent;
    for (; r; ) {
      if (t.has(r)) return !1;
      r = e.find((s) => s.layer.id === r)?.parent ?? null;
    }
    return !0;
  });
}
function cR(e, t) {
  let n = 0, o = { x: 0, y: 0 };
  const r = () => {
    window.clearTimeout(n), n = 0;
  };
  e.addEventListener("pointerdown", (s) => {
    s.pointerType !== "touch" && s.pointerType !== "pen" || (o = { x: s.clientX, y: s.clientY }, n = window.setTimeout(() => {
      Is(o.x, o.y), navigator.vibrate?.(20);
    }, 550));
  }), e.addEventListener("pointermove", (s) => {
    Math.hypot(s.clientX - o.x, s.clientY - o.y) > 8 && r();
  }), e.addEventListener("pointerup", r), e.addEventListener("pointercancel", r);
}
let up = null, kl;
const qv = "assemblash-pan-hint-v1";
function lR() {
  try {
    return window.sessionStorage.getItem(qv) !== null;
  } catch {
    return !1;
  }
}
function uR() {
  window.clearTimeout(kl), N.canvasHints.hidden = !0;
  try {
    window.sessionStorage.setItem(qv, "panned");
  } catch {
  }
}
function dR() {
  !S.project || up === S.project || lR() || (up = S.project, N.canvasHints.hidden = !1, window.clearTimeout(kl), kl = window.setTimeout(() => {
    N.canvasHints.hidden = !0;
  }, 5e3));
}
let El = 0;
async function Ke() {
  if (Qe(), !S.project) return;
  const e = ++El, t = await _r(S.project);
  e !== El || !S.project || jo(t);
}
function jo(e, t = !1) {
  const n = t && !S.selection.length && S.document?.id === e.id && JSON.stringify(S.document.canvas) === JSON.stringify(e.canvas) && JSON.stringify(S.document.assets) === JSON.stringify(e.assets), o = S.drag?.mode === "resize" ? S.drag : Ct;
  o && (e.id !== S.document?.id || Me(e) !== o.version) && Qe(), e !== fp && (fp = e, Bo += 1, qp());
  const r = S.document;
  S.document = e, Ev(e), de.active && r !== e && (!r || Me(r) !== Me(e) || JSON.stringify(r) !== JSON.stringify(e)) && (de.active.record.thumbnailRevision++, Jt()), _p(S.project, e), S.selection = S.selection.filter(
    (i) => Ve(De(e)).some(({ layer: l }) => l.id === i)
  ), N.version.textContent = we(Me(e)), N.canvasEmpty.hidden = !0, N.canvas.hidden = !1, N.canvasControlsRoot.hidden = !1, Il && (Il = !1, yo(!0, !1)), dR(), Hl(
    `${we(Math.round(e.canvas.width))} × ${we(Math.round(e.canvas.height))}`
  ), S.slots = e.slots ?? [], on !== null && Me(e) !== on && Yt();
  const s = `${S.project ?? ""}
${e.canvas.width}
${e.canvas.height}`, a = s !== Nl;
  Nl = s, Ms(), Gv(), a ? _n() : ey(), Ft(), mt(), n || ht(), Uv();
}
function Uv() {
  fR().catch((e) => Cn("presets", e)), kR().catch((e) => Cn("history", e));
}
let Rl = 0;
async function fR() {
  if (!S.project) return;
  const e = ++Rl, t = await Eb(S.project);
  e === Rl && (S.presets = t);
}
const pR = 110, Kv = 96, hR = 96;
let Kt = null, $n = 0, yr = 0, Yv = 1, Es = { x: 0, y: 0 }, pd = null, ur = null, Nl = null;
function Ht() {
  N.canvas.dataset.view = Kt !== null || yr !== 0 ? "moving" : Xi.pendingKey !== null || eo.pendingKey !== null ? "loading" : "settled";
}
const Xi = new av({ onIdle: Ht }), eo = new av({ onIdle: Ht });
let dp = 0, hd = null, Bo = 0, fp = null, Rs = !1, pp = null, Do = null, Lo = null;
async function Xv() {
  await Promise.all([Xi.idle(), eo.idle()]);
}
function Gv() {
  if (!S.project || !S.document) return;
  const e = S.project, t = Me(S.document), n = Bo, o = Gr();
  hd = o, dp += 1, Xi.request(`${e}
${t}
${o}
${dp}`, async (r) => {
    let s;
    try {
      s = await jr(hs(e, t, o, { encode: "fast" }), r);
    } catch (l) {
      !r.aborted && !Bp(l) && Cn("preview", l);
      return;
    }
    const a = S.document;
    if (r.aborted || S.project !== e || !a || Bo !== n) {
      URL.revokeObjectURL(s);
      return;
    }
    const i = N.canvasImage.src;
    N.canvasImage.src = s, i.startsWith("blob:") && URL.revokeObjectURL(i), Do = { project: e, revision: n, scale: o }, !S.drag && (on === null || t >= on) && Yt(), N.canvasImage.dataset.previewName = a.name ?? e, N.canvasImage.alt = v("canvas.previewAlt", { name: a.name ?? e }), Lo && !Zv() && Gi(), Qv(), G1();
  }), Ht();
}
function mR() {
  !S.document || Gr() === hd || Gv();
}
function Ks() {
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
function Ys(e = Ks()) {
  if (!S.document) return 1;
  const t = Math.max(1, N.stageViewport.clientWidth - e.left - e.right), n = Math.max(1, N.stageViewport.clientHeight - e.top - e.bottom);
  return Math.min(
    t / S.document.canvas.width,
    n / S.document.canvas.height,
    1
  );
}
function Xs() {
  return S.zoom ?? Ys();
}
function Gr() {
  if (!S.document) return 1;
  const e = Math.max(1, window.devicePixelRatio || 1);
  return Uk(S.document.canvas, Xs() * e);
}
function Jv() {
  return Yv * (window.devicePixelRatio || 1);
}
function Zv() {
  return !Rs || !S.document || N.canvas.hidden ? !1 : Kk(Gr(), Jv());
}
function Gi() {
  const e = Lo;
  Lo = null, e && (e.image.remove(), URL.revokeObjectURL(e.url));
}
function Qv() {
  const e = Lo;
  if (!e) return;
  const t = S.document !== null && e.project === S.project && e.revision === Bo, n = Do !== null && Do.project === e.project && Do.revision === e.revision;
  e.image.hidden = !(t || n);
}
function hp() {
  Rs && (Rs = !1, console.warn("the engine does not render preview regions; the editor shows the whole-canvas preview only"), Gi());
}
function ey() {
  if (!S.project || !S.document || N.canvas.hidden || !Zv()) {
    eo.cancel();
    const f = S.document ? Gr() : 0;
    (!Rs || !S.document || N.canvas.hidden || Do !== null && Do.scale >= f) && Gi(), Ht();
    return;
  }
  const e = S.project, t = { width: S.document.canvas.width, height: S.document.canvas.height }, n = Me(S.document), o = Bo, r = window.devicePixelRatio || 1, s = Jv(), a = Yk(t, dy(N.canvas), Ts()), i = a && Xk(t, a, s, Math.round(hR * r));
  if (!a || !i) {
    eo.cancel(), Ht();
    return;
  }
  const l = Lo;
  if (l && l.project === e && l.revision === o && Math.abs(l.region.scale - i.scale) <= i.scale * 1e-9 && Gk(l.region, a, t, 0.5 / i.scale)) {
    eo.cancel(), Ht();
    return;
  }
  const u = [e, o, i.scale, i.x, i.y, i.w, i.h].join(`
`);
  if (u === pp) {
    eo.cancel(), Ht();
    return;
  }
  eo.request(u, async (f) => {
    let h;
    try {
      const w = await Os(
        hs(e, n, i.scale, { region: i, encode: "fast" }),
        f
      ), C = Qk(new Uint8Array(await w.slice(0, 24).arrayBuffer()));
      if (C && !qf(C, i.pixels)) {
        hp();
        return;
      }
      h = URL.createObjectURL(w);
    } catch (w) {
      if (f.aborted || Bp(w)) return;
      w instanceof Ze && w.code === "previewTooLarge" ? pp = u : Cn("preview", w);
      return;
    }
    const d = document.createElement("img");
    d.id = "canvas-region", d.alt = "", d.draggable = !1, d.src = h;
    const m = await d.decode().then(() => !0, () => !1), g = f.aborted || S.project !== e || !S.document || Bo !== o, y = m && qf({ width: d.naturalWidth, height: d.naturalHeight }, i.pixels);
    if (m && !y && hp(), g || !y) {
      URL.revokeObjectURL(h);
      return;
    }
    d.style.left = `${i.x / t.width * 100}%`, d.style.top = `${i.y / t.height * 100}%`, d.style.width = `${i.w / t.width * 100}%`, d.style.height = `${i.h / t.height * 100}%`, d.dataset.version = String(n), d.dataset.scale = String(i.scale), d.dataset.region = [i.x, i.y, i.w, i.h].join(",");
    const b = Lo;
    Lo = { project: e, revision: o, region: i, url: h, image: d }, Qv(), N.canvasImage.after(d), b && (b.image.remove(), URL.revokeObjectURL(b.url));
  }), Ht();
}
function gR() {
  mR(), ey();
}
function Ft() {
  oR.setSnapshot({
    document: S.document,
    selectedIds: S.selection,
    query: js,
    history: Ko,
    dock: Dr,
    thumbnails: vR()
  });
}
let mp = null, gp = null;
function vR() {
  return S.project !== mp && (mp = S.project, Db(S.project)), !S.project || !S.document || (S.document !== gp && (gp = S.document, qp()), Ve(De(S.document)).length > Lb) ? null : {
    project: S.project,
    version: Me(S.document),
    canvas: { width: S.document.canvas.width, height: S.document.canvas.height }
  };
}
function Ns(e, t) {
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
function md(e, t) {
  let n = t;
  for (; n; ) {
    const o = e.find((r) => r.layer.id === n);
    if (!o || o.layer.transform.flipHorizontal || o.layer.transform.flipVertical) return null;
    n = o.parent;
  }
  return Ns(e, t);
}
function mt() {
  if (dd.reposition(), N.overlay.replaceChildren(), !S.document) return;
  const { width: e, height: t } = S.document.canvas, n = Ve(De(S.document)), o = n.flatMap(({ layer: l, parent: u }) => {
    const f = md(n, u);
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
      f.shiftKey || f.ctrlKey || f.metaKey ? S.selection = S.selection.includes(l.layer.id) ? S.selection.filter((h) => h !== l.layer.id) : [...S.selection, l.layer.id] : S.selection.includes(l.layer.id) || (S.selection = [l.layer.id]), Ft(), ht(), mt();
    }), u.addEventListener("dblclick", (f) => {
      f.stopPropagation(), l.layer.type === "text" && $r(l.layer);
    }), u.addEventListener("contextmenu", (f) => {
      f.preventDefault(), S.selection.includes(l.layer.id) || (S.selection = [l.layer.id]), Ft(), ht(), mt(), Is(f.clientX, f.clientY);
    }), cR(u), N.overlay.append(u);
  }
  const r = o.filter(({ layer: l }) => S.selection.includes(l.id));
  if (r.length === 0) return;
  ay(r.map(({ layer: l }) => l.id));
  const s = r.length === 1 ? {
    x: r[0].x,
    y: r[0].y,
    width: r[0].width,
    height: r[0].height
  } : ed(r.map((l) => ({
    x: l.x,
    y: l.y,
    width: l.width,
    height: l.height,
    rotation: l.layer.transform.rotation ?? 0
  }))), a = document.createElement("div");
  if (a.className = "handle-box", a.style.left = `${s.x / e * 100}%`, a.style.top = `${s.y / t * 100}%`, a.style.width = `${s.width / e * 100}%`, a.style.height = `${s.height / t * 100}%`, a.style.transformOrigin = "center", r.length === 1 && (a.style.transform = `rotate(${r[0]?.layer.transform.rotation ?? 0}deg)`), a.dataset.ids = S.selection.join(","), a.addEventListener("contextmenu", (l) => {
    l.preventDefault(), l.stopPropagation(), Is(l.clientX, l.clientY);
  }), r.every(({ layer: l }) => rt(l))) {
    a.addEventListener("pointerdown", (u) => _c(u, r, s, "move")), a.addEventListener("dblclick", (u) => {
      u.stopPropagation();
      const f = r.length === 1 && r[0]?.layer.type === "text" ? r[0].layer : null;
      f && $r(f);
    }), Cl() || (a.title = v("canvas.resizeUnavailable"));
    for (const u of Cl() ? ["nw", "n", "ne", "e", "se", "s", "sw", "w"] : []) {
      const f = document.createElement("button");
      f.type = "button", f.className = `resize-handle handle-${u}`, f.dataset.handle = u, f.dataset.resizeHandle = u, f.setAttribute("aria-label", v("canvas.resizeHandle", { handle: u })), f.title = v("canvas.resizeHelp"), f.setAttribute("aria-description", f.title), f.dataset.i18nAttr = "title:canvas.resizeHelp;aria-description:canvas.resizeHelp", f.addEventListener("pointerdown", (h) => {
        h.stopPropagation(), _c(h, r, s, "resize", u);
      }), a.append(f);
    }
    const l = document.createElement("button");
    l.type = "button", l.className = "rotation-handle", l.setAttribute("aria-label", v("canvas.rotateSelection")), l.dataset.i18nAttr = "aria-label:canvas.rotateSelection", l.innerHTML = '<i class="ph ph-arrow-clockwise" aria-hidden="true"></i>', l.addEventListener("pointerdown", (u) => {
      u.stopPropagation(), _c(u, r, s, "rotate");
    }), a.append(l);
  } else
    a.classList.add("guarded"), a.title = r.map(({ layer: l }) => Or(l)).filter(Boolean).join("; ");
  N.overlay.append(a);
}
let gd = null;
function yR(e) {
  if (!S.document) return;
  const t = S.document.canvas, n = de.active?.record.canvasDraft, o = document.createElement("form");
  o.id = "canvas-settings", o.className = "canvas-settings", o.setAttribute("aria-label", v("canvas.settingsLabel")), o.innerHTML = [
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
  const r = o.querySelector("#canvas-width-mount"), s = o.querySelector("#canvas-height-mount");
  let a = null, i = null, l = null;
  Ce.push(vt(r, {
    id: "canvas-width",
    label: () => v("canvas.widthPx"),
    value: n?.width ?? String(t.width),
    type: "number",
    min: 0,
    step: "any",
    onMount: (I) => {
      a = I, A();
    },
    onCommit: () => {
    }
  })), Ce.push(vt(s, {
    id: "canvas-height",
    label: () => v("canvas.heightPx"),
    value: n?.height ?? String(t.height),
    type: "number",
    min: 0,
    step: "any",
    onMount: (I) => {
      i = I, A();
    },
    onCommit: () => {
    }
  }));
  const u = o.querySelector("#canvas-transparent-mount"), f = o.querySelector("#canvas-size-anchor-grid"), h = o.querySelector(".canvas-anchor-fieldset"), d = o.querySelector("#canvas-apply-mount");
  let m = n?.background ?? t.background ?? "#ffffff", g = t.backgroundImage ?? null, y = n?.transparent ?? t.background == null, b = n?.anchor ?? "top-left";
  gd = () => a && i && l && !l.disabled ? { width: a.value, height: i.value, background: m, transparent: y, anchor: b } : void 0, Aa(
    o.querySelector("#canvas-background-paint"),
    "canvas-background",
    v("common.background"),
    m,
    !1,
    (I) => {
      m = I, y = !1, x(), A();
    }
  );
  const w = () => ({
    id: "canvas-transparent",
    label: () => v("canvas.transparentBackground"),
    checked: y,
    onChange(I) {
      y = I, A();
    }
  });
  let C = us(u, w());
  Ce.push(() => C());
  function x() {
    Gl(() => {
      C(), C = us(u, w());
    });
  }
  const j = C1(f, b, !0, (I) => {
    b = I, A();
  });
  Ce.push(j.destroy), Ce.push(x1(o.querySelector("#canvas-background-image-mount"), {
    assets: S.document.assets ?? [],
    value: g,
    onChange(I) {
      g = I, me(I ? "set canvas background image" : "clear canvas background image", I ? { op: "updateCanvas", backgroundImage: I } : { op: "updateCanvas", clearBackgroundImage: !0 });
    },
    onUpload(I) {
      const k = S.project;
      k && Ne("upload canvas background image", async () => {
        const L = await Bl(k, I), P = {
          op: "updateCanvas",
          backgroundImage: { asset: L.asset.id, fit: g?.fit ?? "fill" }
        }, _ = await wo(k, P, L.version);
        ve(v("status.editDone", { version: _.version })), _.document ? jo(_.document) : await Ke();
      });
    }
  })), Ce.push(ft(d, {
    id: "canvas-apply",
    type: "submit",
    label: () => v("canvas.applyChanges"),
    className: "primary",
    disabled: !0,
    onMount: (I) => {
      l = I, A();
    },
    onClick: () => {
    }
  }));
  const R = () => !!(a && i && (Number(a.value) !== t.width || Number(i.value) !== t.height));
  function A() {
    if (!(!a || !i || !l)) {
      for (const I of [a, i])
        I.setCustomValidity(Number.isFinite(I.valueAsNumber) && I.valueAsNumber > 0 ? "" : v("canvas.invalidDimension"));
      h.disabled = !R(), j.setState(b, !R()), l.disabled = !R() && vp(y ? null : m, t.background ?? null);
    }
  }
  o.addEventListener("input", A), o.addEventListener("change", A), o.addEventListener("submit", (I) => {
    if (I.preventDefault(), A(), !l || l.disabled || !o.reportValidity() || !a || !i) return;
    const k = y ? null : m, L = {
      op: "updateCanvas",
      ...R() ? { width: Number(a.value), height: Number(i.value), anchor: b } : {},
      ...vp(k, t.background ?? null) ? {} : { background: k }
    };
    l.disabled = !0, de.active && (de.active.record.canvasDraft = void 0), me("update canvas", L);
  }), A(), e.append(o);
}
function Ps(e, t) {
  const n = U1(
    e,
    t,
    !["Clip and mirror", "Appearance", "Effects", "Presets", "Slots"].includes(t)
  );
  return ny.push(n.destroy), n.body;
}
const ty = [], Ce = [], ny = [];
let ro = 0;
function Aa(e, t, n, o, r, s, a, i, l = !1) {
  Ce.push(d1(e, { id: t, label: n, value: o, disabled: r, onCommit: s, className: a, clear: i, compact: l }));
}
function vp(e, t) {
  return JSON.stringify(e) === JSON.stringify(t);
}
function yp(e, t) {
  const n = lE({ store: () => oo }, (o) => {
    me("change font", { op: "update", id: e.id, fontFamily: o });
  });
  return ty.push(n), n.setFamily(e.fontFamily), n.setDisabled(t), n;
}
let bp = "";
function bR(e) {
  const t = e.map((n) => n.id).join(",");
  t !== bp && e.length === 1 && e[0]?.type === "text" && (Co("properties"), window.matchMedia("(max-width: 720px)").matches && !br() && Nn(!0)), bp = t;
}
function ht() {
  Gl(wR);
}
function wR() {
  gd = null;
  for (const P of ty.splice(0)) P.destroy();
  for (const P of Ce.splice(0)) P();
  for (const P of ny.splice(0)) P();
  pl(N.inspector), pl(N.advancedInspector), N.inspector.replaceChildren(), N.advancedInspector.replaceChildren();
  let e = N.advancedInspector;
  const t = (P) => (e = Ps(N.advancedInspector, P), e), n = qt(), o = n.length === 1 ? n[0] ?? null : null;
  bR(n);
  const r = n.map((P) => P.id).join(",");
  if (r !== lp && (Gn.clear(), lp = r), N.deleteLayer.disabled = n.length === 0 || n.some((P) => !rt(P)), N.groupLayers.disabled = n.length < 2 || n.some((P) => !rt(P)), xd(n), N.inspector.hidden = n.length === 0, dd.set(n.length ? Sd(n) : [], n.some((P) => !!P.protected)), n.length === 0) {
    const P = document.createElement("p");
    if (P.className = "empty-panel-copy", P.dataset.i18n = S.document ? "editor.setCanvasHint" : "editor.openProjectHint", P.textContent = v(S.document ? "editor.setCanvasHint" : "editor.openProjectHint"), e.append(P), S.document) {
      const _ = Ps(N.advancedInspector, "Canvas");
      yR(_);
    }
    return;
  }
  const s = n.some((P) => !rt(P));
  let a = 0;
  const i = (P, _, $, z = s, D = "toolbar-action", B, M = !1) => {
    const E = document.createElement("span");
    return E.className = "inspector-button-host", E.style.display = "contents", Ce.push(ft(E, {
      id: `inspector-action-${++a}`,
      label: () => v(P),
      icon: _,
      className: D,
      iconOnly: M,
      tooltip: !0,
      disabled: z,
      onMount(T) {
        B?.(T);
      },
      onClick: $
    })), E;
  };
  if (o?.type === "text") {
    const P = document.createElement("label");
    P.className = "toolbar-field toolbar-font", P.append(cp("editor.fontFamily")), P.firstElementChild?.classList.add("sr-only");
    const _ = yp(o, s);
    P.append(_.root), N.inspector.append(P);
    const $ = document.createElement("span");
    $.className = "toolbar-field toolbar-number", Ce.push(vt($, {
      id: "toolbar-font-size",
      label: () => v("editor.fontSize"),
      title: () => v("editor.fontSize"),
      value: String(o.fontSize),
      type: "number",
      size: "xs",
      min: 1,
      disabled: s,
      className: "toolbar-font-size",
      onCommit: (B) => {
        me("change font size", {
          op: "update",
          id: o.id,
          fontSize: Number(B)
        });
      }
    })), N.inspector.append($);
    const z = document.createElement("div");
    z.className = "toolbar-paint", Aa(
      z,
      "text-color",
      v("editor.textColour"),
      o.color ?? "#000000",
      s,
      (B) => {
        me("change colour", { op: "update", id: o.id, color: B });
      },
      "toolbar-colour",
      void 0,
      !0
    ), N.inspector.append(z);
    for (const [B, M] of [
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
      }[B], T = i(E, M, () => {
        me(`align text ${B}`, { op: "update", id: o.id, align: B });
      }, s, "icon-button toolbar-icon", (O) => {
        const V = (o.align ?? "left") === B;
        O.dataset.textAlign = B, O.classList.toggle("selected", V), O.setAttribute("aria-pressed", String(V));
      }, !0);
      N.inspector.append(T);
    }
    const D = document.createElement("span");
    D.className = "toolbar-divider", N.inspector.append(D);
  } else {
    const P = document.createElement("span");
    P.className = "selection-label", n.length === 1 ? P.textContent = o?.type ?? v("editor.layerGeneric") : (P.dataset.i18nCount = "editor.layerCount", P.dataset.count = String(n.length), P.textContent = yt("editor.layerCount", n.length)), N.inspector.append(P);
  }
  const l = n.map((P) => P.id);
  if (N.inspector.append(
    i("editor.centreHorizontally", "ph-align-center-horizontal", () => {
      me("centre horizontally", { op: "centerOnCanvas", ids: l, axis: "horizontal" });
    }, s, "toolbar-action toolbar-compact"),
    i("editor.centreVertically", "ph-align-center-vertical", () => {
      me("centre vertically", { op: "centerOnCanvas", ids: l, axis: "vertical" });
    }, s, "toolbar-action toolbar-compact"),
    i("position.title", "ph-bounding-box", () => Vn(), !1, "toolbar-action position-button")
  ), l.length > 1 && N.inspector.append(i("layers.groupButton", "ph-stack", () => {
    me("group", { op: "group", ids: l });
  })), N.inspector.append(i("editor.duplicate", "ph-copy", () => {
    kt("duplicate", l.map((P) => ({ op: "duplicate", id: P })));
  })), !o) {
    const P = document.createElement("p");
    P.className = "empty-panel-copy";
    const _ = n.filter((z) => z.type === "text"), $ = _.length > 1 && new Set(_.map((z) => z.fontFamily)).size > 1;
    P.dataset.i18n = $ ? "properties.mixedFonts" : "editor.selectionCountHint", P.textContent = $ ? v("properties.mixedFonts") : v("editor.selectionCountHint", { count: n.length }), e.append(P);
    return;
  }
  const u = Or(o);
  if (u) {
    const P = document.createElement("p");
    P.className = "guarded-note", P.textContent = u, e.append(P);
  }
  const f = (P, _, $, z = "number", D, B, M = !1) => {
    const E = document.createElement("div");
    E.className = "field", Ce.push(vt(E, {
      id: B ?? `field-${P.replaceAll(".", "-")}`,
      label: () => v(P),
      value: _,
      type: z,
      className: B,
      disabled: u !== null || M,
      list: D,
      scrub: P === "properties.fontSize" ? { min: 1 } : P === "properties.cornerRadius" || P === "properties.clipRadius" ? { min: 0 } : void 0,
      onCommit(T) {
        if (T === _) return;
        const O = $(T);
        O && me(`change ${v(P)}`, O);
      }
    })), e.append(E);
  }, h = (P, _, $, z, D, B = !1) => {
    const M = document.createElement("div");
    M.className = "field", Ce.push(vt(M, {
      id: _,
      label: () => v(P),
      value: $,
      className: _,
      disabled: u !== null || B,
      options: z,
      onCommit: D
    })), e.append(M);
  }, d = (P, _, $, z, D) => {
    const B = document.createElement("div");
    B.className = "field paint-field", Aa(
      B,
      _,
      v(P),
      $,
      u !== null,
      (M) => {
        me(`change ${v(P)}`, z(M));
      },
      _,
      D ? {
        label: v("canvas.none"),
        className: D.className,
        title: v("canvas.removeColor", { label: v(P).toLowerCase() }),
        disabled: D.disabled,
        onClear: D.onClear
      } : void 0
    ), e.append(B);
  };
  if (o.type === "text") {
    e = t("Typography");
    const P = document.createElement("span");
    P.style.display = "contents", Ce.push(ft(P, {
      id: "edit-layer-text",
      label: () => v("canvas.editText"),
      icon: "ph-pencil-simple",
      className: "wide-action edit-text-button",
      disabled: u !== null,
      onClick: () => $r(o)
    })), e.append(P);
    const _ = oo.families.includes(o.fontFamily), $ = document.createElement("div");
    $.className = "current-font-summary";
    const z = document.createElement("strong");
    z.className = "current-font-family", z.textContent = o.fontFamily;
    const D = document.createElement("span");
    if (D.className = "current-font-face", D.textContent = `${o.fontWeight ?? 400} · ${o.fontStyle ?? "normal"} · ${o.fontSize} px`, $.append(z, D), _) {
      const F = document.createElement("span");
      F.className = "current-font-specimen";
      const U = oo.faces.find(
        (G) => G.family === o.fontFamily && G.weight === (o.fontWeight ?? 400) && G.style === (o.fontStyle ?? "normal")
      );
      if (U)
        cv(F, U);
      else {
        const G = document.createElement("span");
        G.className = "font-specimen-status", G.textContent = v("fonts.previewUnavailable"), F.append(G);
      }
      $.append(F);
    } else {
      const F = document.createElement("p");
      F.className = "current-font-status", F.dataset.i18n = "properties.fontMissing", F.textContent = v("properties.fontMissing");
      const U = document.createElement("span");
      U.style.display = "contents", Ce.push(ft(U, {
        id: "install-fonts",
        label: () => v("fonts.installFonts"),
        className: "small",
        onClick: () => {
          Ne("fonts", () => Vo(!0));
        }
      })), $.append(F, U);
    }
    e.append($);
    const B = document.createElement("label");
    B.className = "field", B.append(cp("properties.font"));
    const M = yp(o, u !== null);
    B.append(M.root), e.append(B), f("properties.fontSize", String(o.fontSize), (F) => ({ op: "update", id: o.id, fontSize: Number(F) })), f("properties.lineHeight", String(o.lineHeight ?? 1.2), (F) => ({ op: "update", id: o.id, lineHeight: Number(F) })), f("properties.paragraphSpacing", String(o.paragraphSpacing ?? 0), (F) => ({ op: "update", id: o.id, paragraphSpacing: Number(F) }));
    const E = lv(o.fontFamily, oo.faces);
    if (E.length) {
      const F = o.fontWeight ?? 400, U = o.fontStyle ?? "normal", G = [.../* @__PURE__ */ new Set([
        ...E.filter((Q) => Q.style === U).map((Q) => Q.weight),
        F
      ])].sort((Q, ne) => Q - ne);
      h(
        "properties.weight",
        "font-weight",
        String(F),
        G.map((Q) => ({ value: String(Q), label: String(Q) })),
        (Q) => {
          me("change Weight", { op: "update", id: o.id, fontWeight: Number(Q) });
        }
      );
    } else
      f("properties.weight", String(o.fontWeight ?? 400), (F) => ({ op: "update", id: o.id, fontWeight: Number(F) }));
    f("properties.letterSpacing", String(o.letterSpacing ?? 0), (F) => ({ op: "update", id: o.id, letterSpacing: Number(F) }));
    const T = o.fontStyle ?? "normal", O = o.fontWeight ?? 400, V = E.filter((F) => F.weight === O).map((F) => F.style === "oblique" ? "italic" : F.style), q = E.length ? [.../* @__PURE__ */ new Set([...V, T])] : [T];
    if (h(
      "properties.style",
      "font-style",
      o.fontStyle ?? "normal",
      q.map((F) => ({ value: F, label: F })),
      (F) => {
        me("change font style", { op: "update", id: o.id, fontStyle: F });
      }
    ), h(
      "properties.verticalAlign",
      "vertical-align",
      o.verticalAlign ?? "top",
      ["top", "middle", "bottom"].map((F) => ({ value: F, label: F })),
      (F) => {
        me("change vertical align", { op: "update", id: o.id, verticalAlign: F });
      }
    ), d(
      "properties.colour",
      "text-fill",
      o.color ?? "#000000",
      (F) => ({ op: "update", id: o.id, color: F })
    ), d(
      "properties.strokeColour",
      "text-stroke",
      o.stroke?.color ?? "#000000",
      (F) => ({ op: "update", id: o.id, stroke: { color: F, width: o.stroke?.width ?? 1 } }),
      { className: "text-stroke-none", disabled: !o.stroke, onClear: () => {
        me("clear text stroke", { op: "update", id: o.id, stroke: null });
      } }
    ), f("properties.strokeWidth", String(o.stroke?.width ?? 1), (F) => ({ op: "update", id: o.id, stroke: { color: o.stroke?.color ?? "#000000", width: Number(F) } })), S.project && S.document) {
      const F = Sp(S.project, S.document, o), U = document.createElement("div");
      e.append(U), Ce.push(y1(U, {
        capture: F,
        layer: o,
        drafts: Ir,
        disabled: u !== null,
        fonts: { store: () => oo },
        submit: RR,
        reload: async () => {
          const G = await Et.outcome("reload runs", async () => {
            if (S.project !== F.project || S.document?.id !== F.document) throw new Error(v("runs.notSent"));
            const Q = await _r(F.project);
            if (S.project !== F.project || S.document?.id !== F.document) throw new Error(v("runs.notSent"));
            const ne = Ve(De(Q)).find((se) => se.layer.id === F.layer)?.layer;
            if (!ne || ne.type !== "text") throw new Error(v("runs.notSent"));
            Ir.set(Yi(F), Pv(Sp(F.project, Q, ne))), jo(Q);
          });
          return G.status === "refused" ? String(G.error) : null;
        }
      }));
    }
  }
  t("Transform");
  const m = document.createElement("div");
  m.className = "property-grid";
  const g = (P, _, $) => {
    const z = `transform-${P.split(".").at(-1)}`, D = document.createElement("div");
    D.className = "field", Ce.push(vt(D, {
      id: z,
      label: () => v(P),
      value: _,
      type: "number",
      scrub: P === "properties.opacity" ? { min: 0, max: 1, step: 0.01 } : P === "properties.width" || P === "properties.height" ? { min: 1 } : {},
      className: z,
      disabled: u !== null,
      onCommit(B) {
        const M = $(B);
        M && me(`change ${v(P)}`, M);
      }
    })), m.append(D);
  }, y = o.transform;
  if (g("properties.x", String(y.x), (P) => wp(o, Number(P), y.y)), g("properties.y", String(y.y), (P) => wp(o, y.x, Number(P))), g("properties.width", String(y.width), (P) => xp(o, Number(P), y.height)), g("properties.height", String(y.height), (P) => xp(o, y.width, Number(P))), g("properties.rotation", String(y.rotation ?? 0), (P) => ({ op: "rotate", id: o.id, degrees: Number(P) })), g("properties.opacity", String(o.opacity ?? 1), (P) => ({ op: "update", id: o.id, opacity: Number(P) })), e.append(m), (o.type === "image" || o.type === "svg") && (e = t("Media"), h(
    "properties.fit",
    "layer-fit",
    o.fit ?? "fill",
    Ob.map((P) => ({ value: P, label: P })),
    (P) => {
      me("change fit", { op: "update", id: o.id, fit: P });
    }
  ), o.type === "image")) {
    const P = tR(o), _ = nR(o), $ = _?.width ?? null, z = _?.height ?? null, D = typeof $ == "number" && $ > 0 && typeof z == "number" && z > 0, B = document.createElement("p");
    B.className = "hint";
    const M = D ? "canvas.cropAvailableHint" : "canvas.cropUnavailableHint";
    B.dataset.i18n = M, B.textContent = v(M), e.append(B);
    const E = P ?? { x: 0, y: 0, width: $ ?? 0, height: z ?? 0 }, T = (F, U, G, Q) => {
      f(F, String(G), (ne) => Q(Number(ne)), "number", void 0, U, !D);
    }, O = (F) => !Number.isFinite(F.x) || !Number.isFinite(F.y) || !(F.width > 0) || !(F.height > 0) ? null : { op: "update", id: o.id, crop: F };
    T("canvas.cropX", "crop-x", E.x, (F) => O({ ...E, x: F })), T("canvas.cropY", "crop-y", E.y, (F) => O({ ...E, y: F })), T("canvas.cropWidth", "crop-width", E.width, (F) => O({ ...E, width: F })), T("canvas.cropHeight", "crop-height", E.height, (F) => O({ ...E, height: F }));
    const V = document.createElement("div");
    V.className = "field";
    const q = document.createElement("span");
    q.style.display = "contents", Ce.push(ft(q, {
      id: "clear-image-crop",
      label: () => v("canvas.clearCrop"),
      title: () => v("canvas.wholeImage"),
      className: "small crop-clear",
      disabled: u !== null || P === null,
      onClick: () => {
        me("clear crop", { op: "update", id: o.id, crop: null });
      }
    })), V.append(q), e.append(V);
  }
  const b = wb(o);
  if (b) {
    e = t("Generated");
    const P = document.createElement("p");
    if (P.className = "hint", P.dataset.i18n = "generated.inspectorHint", P.textContent = v("generated.inspectorHint"), e.append(P), b.kind === "chart") {
      const z = typeof b.spec.type == "string" ? b.spec.type : "bar";
      h(
        "generated.chartType",
        "generated-layer-chart-type",
        z,
        Ap.map((D) => ({ value: D, label: v(mv[D]) })),
        (D) => {
          D !== z && Ne("change chart type", async () => {
            if (!S.project || !S.document) return;
            const B = await Dd(
              S.project,
              o.id,
              { chartType: D },
              Me(S.document)
            );
            ve(v("generated.regeneratedVersion", { version: B.version })), await Ke();
          });
        }
      );
    }
    const _ = document.createElement("div");
    _.className = "field";
    const $ = document.createElement("span");
    $.style.display = "contents", Ce.push(ft($, {
      id: "generated-layer-replace-spec",
      label: () => v("generated.replaceSpec"),
      title: () => v("generated.replaceSpecTitle"),
      className: "small",
      disabled: u !== null,
      onClick: () => zv.replace(b.kind, b.spec, (z) => Ry("replace generated spec", async () => {
        if (!S.project || !S.document || !("spec" in z)) return;
        const D = await Dd(
          S.project,
          o.id,
          { spec: z.spec },
          Me(S.document)
        );
        ve(v("generated.regeneratedVersion", { version: D.version })), await Ke();
      }))
    })), _.append($), e.append(_);
  }
  if (o.type === "shape") {
    e = t("Shape");
    const P = Vl(o), _ = o.stroke?.color ?? Lv, $ = o.stroke?.width ?? Ov, z = (F, U, G, Q, ne, se) => {
      const H = document.createElement("div");
      H.className = "field shape-field";
      const oe = document.createElement("span");
      oe.dataset.i18n = F, oe.textContent = v(F);
      const J = document.createElement("span");
      J.className = "shape-paint", Aa(
        J,
        U,
        v(F),
        G,
        u !== null,
        (W) => {
          me(`change ${v(F)}`, ne(W));
        },
        U,
        {
          label: v("canvas.none"),
          className: `small ${U}-none`,
          title: v("canvas.removeColor", { label: v(F).toLowerCase() }),
          disabled: !Q,
          onClear: () => {
            me(`clear ${v(F)}`, se());
          }
        }
      ), Q || (J.title = v("canvas.noColor", { label: v(F).toLowerCase() })), H.append(oe, J), e.append(H);
    };
    z(
      "properties.fill",
      "shape-fill",
      o.fill ?? ld,
      !!o.fill,
      (F) => ({ op: "update", id: o.id, fill: F }),
      () => ({ op: "update", id: o.id, fill: null })
    ), z(
      "properties.stroke",
      "shape-stroke",
      _,
      !!o.stroke,
      (F) => ({ op: "update", id: o.id, stroke: { color: F, width: $ } }),
      () => ({ op: "update", id: o.id, stroke: null })
    ), f(
      "properties.strokeWidth",
      String($),
      (F) => ({
        op: "update",
        id: o.id,
        stroke: { color: _, width: Number(F) }
      }),
      "number",
      void 0,
      "shape-stroke-width"
    ), P === "rect" && f(
      "properties.cornerRadius",
      String(xb(o)),
      (F) => ({ op: "update", id: o.id, cornerRadius: Number(F) }),
      "number",
      void 0,
      "shape-corner-radius"
    );
    const D = (F, U) => {
      const G = Gn.get(U);
      if (!G) return;
      const Q = document.createElement("span");
      Q.className = `control-error ${U}-note`, Q.textContent = G, F.append(Q);
    }, B = (F) => (U) => {
      Gn.set(
        F,
        U instanceof Ze ? Us(U) : String(U)
      ), ht();
    }, M = document.createElement("div");
    M.className = "field shape-field shape-path";
    const E = o.shape, T = P === "path" && typeof E.d == "string" ? E.d : "";
    Ce.push(vt(M, {
      id: "shape-path-d",
      label: () => v("canvas.pathData"),
      type: "textarea",
      value: T,
      className: "shape-path-d",
      rows: 3,
      maxLength: 2048,
      disabled: u !== null,
      onCommit: (F) => {
        const U = F.trim();
        !U || U === T || (Gn.delete("path-d"), me("set path data", {
          op: "update",
          id: o.id,
          shape: { kind: "path", d: U }
        }, B("path-d")));
      }
    })), D(M, "path-d"), e.append(M);
    const O = document.createElement("div");
    O.className = "field shape-field shape-dash-row";
    const V = (o.stroke?.dashArray ?? []).join(", ");
    Ce.push(vt(O, {
      id: "shape-dash",
      label: () => v("canvas.dashPattern"),
      type: "text",
      value: V,
      className: "shape-dash",
      placeholder: v("canvas.dashExample"),
      disabled: u !== null,
      onCommit: (F) => {
        const U = F.trim();
        Gn.delete("dash");
        const G = U ? U.split(",").map((ne) => Number(ne.trim())) : [];
        if (G.some((ne) => !Number.isFinite(ne) || ne <= 0)) {
          Gn.set("dash", v("canvas.dashPositiveError")), ht();
          return;
        }
        if (G.length > Ld) {
          Gn.set("dash", v("canvas.dashMaxError", { count: Ld })), ht();
          return;
        }
        const Q = {
          ...o.stroke ?? { color: _, width: $ },
          dashArray: G.length ? G : null
        };
        me("change dash pattern", { op: "update", id: o.id, stroke: Q }, B("dash"));
      }
    })), D(O, "dash"), e.append(O);
    const q = (F, U, G, Q) => {
      const ne = o.stroke?.[G], se = typeof ne == "string" ? ne : null, H = se && !Q.includes(se) ? [...Q, se] : [...Q];
      h(F, U, se ?? Q[0] ?? "", H.map((oe) => ({ value: oe, label: oe })), (oe) => {
        const J = {
          ...o.stroke ?? { color: _, width: $ },
          [G]: oe
        };
        me(`change ${v(F).toLowerCase()}`, { op: "update", id: o.id, stroke: J });
      });
    };
    if (q("properties.lineCap", "shape-stroke-cap", "lineCap", ["butt", "round", "square"]), q("properties.lineJoin", "shape-stroke-join", "lineJoin", ["miter", "round", "bevel"]), P === "line") {
      const F = (U, G, Q) => {
        const ne = E[Q], se = typeof ne == "string" && ne !== "none" && !["arrow", "circle"].includes(ne) ? ["none", "arrow", "circle", ne] : ["none", "arrow", "circle"];
        h(
          U,
          G,
          typeof ne == "string" ? ne : "none",
          se.map((H) => ({ value: H, label: H })),
          (H) => {
            me(`change ${v(U).toLowerCase()}`, {
              op: "update",
              id: o.id,
              [Q]: H
            });
          }
        );
      };
      F("properties.markerStart", "shape-marker-start", "markerStart"), F("properties.markerEnd", "shape-marker-end", "markerEnd");
    }
  }
  e = t("Clip and mirror");
  const w = eR(o), C = [...Q1];
  w && !C.includes(w) && C.push(w), h("properties.clip", "clip-shape", w ?? "none", ["none", ...C].map((P) => ({ value: P, label: P })), (P) => {
    if (P === (w ?? "none")) return;
    const _ = P === "none" ? null : P === "rect" ? { shape: "rect", cornerRadius: ip(o) } : { shape: P };
    me("change clip", { op: "update", id: o.id, clip: _ });
  }), w === "rect" && f(
    "properties.clipRadius",
    String(ip(o)),
    (P) => ({
      op: "update",
      id: o.id,
      clip: { shape: "rect", cornerRadius: Number(P) }
    }),
    "number",
    void 0,
    "clip-radius"
  );
  const x = document.createElement("div");
  x.className = "property-flags";
  const j = (P, _, $, z) => {
    const D = document.createElement("div");
    D.className = "field checkbox", Ce.push(us(D, {
      id: _,
      label: () => v(P),
      checked: z,
      disabled: u !== null,
      className: _,
      onChange: (B) => {
        me(v(P).toLowerCase(), { op: "update", id: o.id, [$]: B });
      }
    })), x.append(D);
  };
  j("properties.flipHorizontal", "flip-horizontal", "flipHorizontal", o.transform.flipHorizontal ?? !1), j("properties.flipVertical", "flip-vertical", "flipVertical", o.transform.flipVertical ?? !1), e.append(x), e = t("Appearance");
  const R = o.blendMode ?? "normal", A = (P) => {
    me("change blend mode", { op: "update", id: o.id, blendMode: P });
  };
  h(
    "properties.blendMode",
    "blend-mode",
    R,
    Op.map((P) => ({ value: P, label: () => v(`blend.${P}`) })),
    A
  ), Ce.push(Tv(e, {
    kind: "blend",
    current: R,
    disabled: u !== null,
    choose: A
  })), xR(N.advancedInspector, o, u !== null), SR(N.advancedInspector, o, u !== null), jR(N.advancedInspector, o);
  const I = document.createElement("div");
  I.className = "property-flags";
  const k = document.createElement("div");
  k.className = "field checkbox", Ce.push(us(k, {
    id: "layer-visible",
    label: () => v("properties.visible"),
    checked: o.visible ?? !0,
    disabled: u !== null,
    onChange: (P) => {
      me("show/hide", { op: "setVisible", id: o.id, visible: P });
    }
  }));
  const L = document.createElement("div");
  L.className = "field checkbox", Ce.push(us(L, {
    id: "layer-locked",
    label: () => v("properties.locked"),
    checked: o.locked ?? !1,
    disabled: Or(o, !0) !== null,
    onChange: (P) => {
      me(P ? "lock layer" : "unlock layer", { op: "setLocked", id: o.id, locked: P });
    }
  })), I.append(k, L), e.append(I);
}
function Fc(e) {
  const t = cs.find((n) => n === e);
  return t ? v(`effects.${t}`) : e.replace(/([A-Z])/g, " $1").replace(/^./, (n) => n.toUpperCase());
}
function xR(e, t, n) {
  const o = t.effects ?? [], r = Ps(e, "Effects"), s = (h) => {
    me("effects", { op: "update", id: t.id, effects: h });
  };
  for (const [h, d] of o.entries()) {
    const m = document.createElement("div");
    m.className = "effect-row", m.dataset.effect = d.type;
    const g = document.createElement("span");
    g.className = "effect-name", g.textContent = Fc(d.type), cs.some((x) => x === d.type) && (g.dataset.i18n = `effects.${d.type}`), m.append(g);
    const y = Cb(d);
    y.length > 1 && m.classList.add("multi");
    const b = (x) => {
      const j = document.createElement("span");
      j.className = "effect-input-host";
      const R = `effect-${t.id}-${h}-${x.name}`;
      return Ce.push(vt(j, {
        id: R,
        label: () => `${Fc(d.type)} ${x.name === "degrees" ? v("effects.degrees") : d.type === "invert" && x.name === "amount" ? v("effects.amount") : x.name}`,
        value: String(x.value),
        type: x.kind === "color" ? "text" : "number",
        step: x.kind === "number" ? x.name === "degrees" ? "1" : "0.05" : void 0,
        disabled: n,
        onMount: (A) => {
          A.dataset.field = x.name;
        },
        onCommit: (A) => {
          const I = x.kind === "color" ? A.trim() : Number(A);
          typeof I == "number" && !Number.isFinite(I) || I !== x.value && s(o.map((k, L) => L === h ? { ...k, [x.name]: I } : k));
        }
      })), j;
    };
    if (y.length === 1 && y[0])
      m.append(b(y[0]));
    else if (y.length > 1) {
      const x = document.createElement("span");
      x.className = "effect-fields";
      for (const j of y) {
        const R = document.createElement("label");
        R.className = "effect-field";
        const A = document.createElement("span");
        A.textContent = j.name, R.append(A, b(j)), x.append(R);
      }
      m.append(x);
    }
    const w = (x) => {
      const j = [...o], R = j[h], A = j[x];
      !R || !A || (j[h] = A, j[x] = R, s(j));
    }, C = (x, j, R, A, I) => {
      const k = document.createElement("span");
      return k.style.display = "contents", Ce.push(ft(k, {
        id: `effect-action-${t.id}-${h}-${x}`,
        className: x,
        label: j,
        title: j,
        icon: R,
        disabled: A,
        onClick: I
      })), k;
    };
    m.append(
      C("small effect-up", v("effects.moveUp", { effect: d.type }), "ph-arrow-up", n || h === 0, () => w(h - 1)),
      C("small effect-down", v("effects.moveDown", { effect: d.type }), "ph-arrow-down", n || h === o.length - 1, () => w(h + 1)),
      C("small effect-remove", v("effects.remove"), "ph-trash", n, () => s(o.filter((x, j) => j !== h)))
    ), r.append(m);
  }
  const a = document.createElement("div");
  a.className = "effect-add-row";
  const i = (h) => s([...o, Mb(h)]);
  let l = cs[0] ?? "brightness";
  const u = document.createElement("span");
  Ce.push(vt(u, {
    id: `effect-chooser-${t.id}`,
    label: () => v("effects.choose"),
    value: l,
    className: "effect-chooser",
    disabled: n,
    options: cs.map((h) => ({ value: h, label: () => Fc(h) })),
    onCommit: (h) => {
      l = h;
    }
  }));
  const f = document.createElement("span");
  f.style.display = "contents", Ce.push(ft(f, {
    id: `effect-add-${t.id}`,
    className: "effect-add",
    icon: "ph-plus",
    label: () => v("effects.add"),
    disabled: n,
    onClick: () => {
      const h = N.advancedInspector.querySelector(".effect-chooser");
      h && (l = h.value), i(l);
    }
  })), a.append(u, f), r.append(a), Ce.push(Tv(r, { kind: "effects", disabled: n, choose: i }));
}
function SR(e, t, n) {
  const o = Ps(e, "Presets");
  if (S.presets.length === 0) {
    const a = document.createElement("p");
    a.className = "hint", a.dataset.i18n = "presets.none", a.textContent = v("presets.none"), o.append(a);
  }
  for (const a of S.presets) {
    const i = document.createElement("div");
    i.className = "preset-row";
    const l = document.createElement("span");
    l.className = "effect-name", l.textContent = a.name, a.description && (l.title = a.description), i.append(l);
    const u = document.createElement("span");
    u.style.display = "contents", Ce.push(ft(u, {
      id: `preset-apply-${++ro}`,
      label: () => v("common.apply"),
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
    const f = document.createElement("span");
    f.style.display = "contents", Ce.push(ft(f, {
      id: `preset-remove-${++ro}`,
      label: () => v("common.delete"),
      className: "small",
      onClick: () => {
        me(`delete ${a.name}`, {
          op: "deletePreset",
          name: a.name
        });
      }
    })), i.append(f), o.append(i);
  }
  const r = document.createElement("div");
  r.className = "inspector-add-row";
  const s = document.createElement("span");
  s.style.display = "contents", Ce.push(ft(s, {
    id: `preset-save-${++ro}`,
    label: () => v("presets.saveStyle"),
    onClick: () => {
      qs("presets.saveTitle", "presets.name", "presets.saveButton", (a) => {
        me(`define ${a}`, {
          op: "definePreset",
          preset: { name: a, properties: kb(t) }
        });
      });
    }
  })), r.append(s), o.append(r);
}
function jR(e, t) {
  const n = Ps(e, "Slots");
  for (const i of S.slots) {
    const l = document.createElement("div");
    l.className = "slot-row";
    const u = document.createElement("span");
    u.className = "effect-name", u.textContent = `${i.name}${i.required ? " *" : ""}`, u.title = i.description ?? `${i.kind ?? "text"} → ${i.layer}`, i.layer === t.id && u.classList.add("slot-on-this-layer"), l.append(u);
    const f = document.createElement("span");
    f.style.display = "contents", Ce.push(ft(f, {
      id: `slot-edit-${++ro}`,
      label: () => v("common.edit"),
      className: "small slot-edit",
      title: () => v("slots.editHint", { name: i.name }),
      onMount(d) {
        d.dataset.slot = i.name, d.dataset.slotName = i.name;
      },
      onClick: () => CR(l, i)
    })), l.append(f);
    const h = document.createElement("span");
    h.style.display = "contents", Ce.push(ft(h, {
      id: `slot-remove-${++ro}`,
      label: () => v("common.remove"),
      className: "small",
      onClick: () => {
        me(`remove slot ${i.name}`, {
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
  s.style.display = "contents", Ce.push(vt(s, {
    id: `slot-kind-${++ro}`,
    label: () => v("slots.kind"),
    value: r,
    className: "slot-kind-select",
    options: ["text", "image", "color"].map((i) => ({ value: i, label: i })),
    onCommit: (i) => {
      r = i;
    }
  }));
  const a = document.createElement("span");
  a.style.display = "contents", Ce.push(ft(a, {
    id: `slot-offer-${++ro}`,
    label: () => v("slots.offer"),
    onClick: () => {
      qs("slots.createTitle", "slots.name", "slots.createButton", (i) => {
        me(`offer ${i}`, {
          op: "defineSlot",
          slot: { name: i, layer: t.id, kind: r }
        });
      });
    }
  })), o.append(s, a), n.append(o);
}
function CR(e, t) {
  e.replaceChildren();
  const n = document.createElement("span"), o = document.createElement("span"), r = document.createElement("span"), s = document.createElement("span"), a = document.createElement("span");
  for (const u of [n, o, r, s, a]) u.style.display = "contents";
  e.append(n, o, r, s, a);
  const i = ++ro;
  Ce.push(vt(n, {
    id: `slot-edit-name-${i}`,
    label: () => v("slots.name"),
    value: t.name,
    className: "slot-edit-name",
    onCommit: () => {
    }
  })), Ce.push(vt(o, {
    id: `slot-edit-kind-${i}`,
    label: () => v("slots.kind"),
    value: t.kind ?? "text",
    className: "slot-edit-kind",
    options: ["text", "image", "color"].map((u) => ({ value: u, label: u })),
    onCommit: () => {
    }
  })), Ce.push(vt(r, {
    id: `slot-edit-layer-${i}`,
    label: () => v("slots.layerId"),
    title: () => v("slots.layerIdHint"),
    value: t.layer,
    className: "slot-edit-layer",
    onCommit: () => {
    }
  }));
  const l = (u) => {
    if (!u) {
      ht();
      return;
    }
    const f = e.querySelector(".slot-edit-name")?.value.trim() ?? "";
    f && me(`update slot ${t.name}`, {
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
  Ce.push(ft(s, {
    id: `slot-edit-save-${i}`,
    label: () => v("common.save"),
    className: "small slot-edit-save",
    onClick: () => l(!0)
  })), Ce.push(ft(a, {
    id: `slot-edit-cancel-${i}`,
    label: () => v("common.cancel"),
    className: "small",
    onClick: () => l(!1)
  })), e.addEventListener("keydown", (u) => {
    u.key === "Enter" && (u.preventDefault(), l(!0)), u.key === "Escape" && (u.preventDefault(), u.stopPropagation(), l(!1));
  }), e.querySelector(".slot-edit-name")?.focus();
}
let Pl = 0;
async function kR() {
  if (!S.project) return;
  const e = ++Pl, t = await Rb(S.project);
  e === Pl && (Ko = t, Yo(), Ft(), N.undo.disabled = t.position === 0, N.redo.disabled = t.position >= t.head);
}
function wp(e, t, n) {
  const o = t - e.transform.x, r = n - e.transform.y;
  return o === 0 && r === 0 ? null : { op: "move", id: e.id, dx: o, dy: r };
}
function xp(e, t, n) {
  return t === e.transform.width && n === e.transform.height ? null : { op: "resize", id: e.id, width: t, height: n };
}
function ER(e) {
  if (!("id" in e) || e.op !== "update") return null;
  const t = e.id;
  if (typeof t != "string") return null;
  const n = Object.keys(e).filter((o) => o !== "op" && o !== "id" && o !== "expectedVersion").sort();
  return n.length > 0 ? `update:${t}:${n.join(",")}` : null;
}
function oy(e) {
  if (!S.document) return !1;
  let t = !1;
  for (const n of e)
    if (n.op === "move" || n.op === "resize" || n.op === "rotate") {
      const o = Ve(De(S.document)).find(({ layer: r }) => r.id === n.id)?.layer;
      if (!o) continue;
      n.op === "move" ? (o.transform.x += n.dx, o.transform.y += n.dy) : n.op === "resize" ? (o.transform.width = n.width, o.transform.height = n.height) : o.transform.rotation = n.degrees, t = !0;
    }
  return t && (mt(), ai() && xd(qt())), t;
}
function ry() {
  const e = S.project, t = S.document ? structuredClone(S.document) : null;
  return () => {
    if (!t || S.project !== e) return;
    const n = S.document;
    if (n && Me(n) === Me(t)) {
      Yt(), S.document = t, Ft(), mt(), ht();
      return;
    }
    Ne("reload", Ke);
  };
}
function Sp(e, t, n) {
  return { project: e, document: t.id, layer: n.id, version: Me(t), text: n.text, runs: n.runs ?? [] };
}
async function RR(e) {
  const t = m1(e);
  if (!t) return { status: "applied" };
  let n = !1;
  const o = await Et.outcome("apply runs", async () => {
    const r = e.capture;
    if (S.project !== r.project || S.document?.id !== r.document || S.selection.length !== 1 || S.selection[0] !== r.layer) throw new Error(v("runs.notSent"));
    const s = Ve(De(S.document)).find((l) => l.layer.id === r.layer)?.layer;
    if (!s || Or(s)) throw new Error(v("runs.notSent"));
    const a = await wo(r.project, t, r.version);
    n = !0;
    const i = a.document ?? await _r(r.project);
    if (S.project !== r.project || S.document?.id !== r.document) throw new Error(v("runs.notSent"));
    Ir.delete(Yi(r)), jo(i), ve(v("status.editDone", { version: a.version }));
  });
  return o.status === "applied" ? { status: "applied" } : (Cn("apply runs", o.error), { status: n ? "committed" : o.error instanceof Ze ? "refused" : "unknown", error: n ? v("runs.committed") : o.error instanceof Ze ? Us(o.error) : `${v("runs.failed")} ${String(o.error)}` });
}
async function me(e, t, n) {
  if (!S.project || !S.document) return;
  const o = S.project, r = ry();
  let s = !1;
  oy([t]), await Et.enqueue({
    label: e,
    coalesceKey: ER(t),
    run: async () => {
      if (S.project !== o || !S.document) {
        ve(v("status.editNotSent"), "error");
        return;
      }
      const a = await wo(
        o,
        t,
        Me(S.document)
      );
      s = !0, ve(v("status.editDone", { version: a.version })), a.created?.length && (S.selection = a.created), a.document ? jo(a.document) : await Ke();
    },
    onError: (a) => {
      s || r(), n && n(a), Cn(e, a);
    },
    onSuperseded: r
  });
}
async function NR(e, t) {
  await kt(e, t);
}
async function kt(e, t, n) {
  if (!S.project || !S.document || t.length === 0) return;
  const o = S.project, r = ry();
  let s = !1;
  oy(t), await Et.enqueue({
    label: e,
    coalesceKey: null,
    run: async () => {
      if (S.project !== o || !S.document || n && !Gs(n)) {
        r(), Yt(), ve(v("status.editNotSent"), "error");
        return;
      }
      const a = await $b(
        o,
        e,
        t,
        n?.version ?? Me(S.document)
      );
      s = !0, a.created?.length && (S.selection = a.created), ve(v("status.editDone", { version: a.version })), a.document ? jo(a.document) : await Ke();
    },
    onError: (a) => {
      s || r(), Cn(e, a);
    }
  });
}
function _c(e, t, n, o, r) {
  if (e.preventDefault(), !S.document || N.canvas.getBoundingClientRect().width === 0 || S.drag && S.drag.pointerId !== e.pointerId || o === "resize" && !Cl()) return;
  Qe();
  const s = N.canvas;
  if (S.drag = {
    ids: t.map(({ layer: a }) => a.id),
    mode: o,
    handle: r,
    startX: e.clientX,
    startY: e.clientY,
    pointerId: e.pointerId,
    capture: s,
    project: S.project,
    version: Me(S.document),
    generation: ++ud,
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
  }, !PR(S.drag)) {
    on !== null && Yt(), jp(S.drag);
    const a = At;
    !S.drag.previewActive && a && a.pending.then(() => {
      S.drag && At === a && jp(S.drag);
    });
  }
  try {
    s.setPointerCapture?.(e.pointerId);
  } catch {
    e.isTrusted && Qe();
  }
}
function PR(e) {
  return e.mode !== "move" || !S.document || Ss === null || on !== Me(S.document) ? !1 : (e.adoptedDelta = Ss, e.previewActive = !0, yd(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0), !0);
}
function vd(e) {
  return !S.project || !S.document ? null : `${S.project}:${Bo}:${[...e].sort().join(",")}`;
}
function sy() {
  const e = At;
  if (At = null, !!e) {
    e.baseUrl && !Io.includes(e.baseUrl) && URL.revokeObjectURL(e.baseUrl), e.selectionUrl && !Io.includes(e.selectionUrl) && URL.revokeObjectURL(e.selectionUrl);
    for (const t of e.items ?? []) Io.includes(t.url) || URL.revokeObjectURL(t.url);
  }
}
async function ay(e) {
  const t = vd(e);
  if (!t || !S.project || !S.document) return;
  if (At?.key === t) return At.pending;
  sy();
  const n = S.project, o = Me(S.document), r = Gr(), s = {
    key: t,
    pending: Promise.resolve()
  };
  return At = s, s.pending = Promise.all([
    jr(hs(n, o, r, { exclude: e, encode: "fast" })),
    jr(hs(n, o, r, { only: e, encode: "fast" }))
  ]).then(([a, i]) => {
    if (At !== s) {
      URL.revokeObjectURL(a), URL.revokeObjectURL(i);
      return;
    }
    s.baseUrl = a, s.selectionUrl = i;
  }).catch(() => {
    At === s && (At = null);
  }), s.pending;
}
function jp(e) {
  if (e.mode === "resize") {
    Qa(e);
    return;
  }
  const t = At;
  if (e.previewActive || t?.key !== vd(e.ids) || !t.baseUrl || !t.selectionUrl) return;
  const n = document.createElement("img");
  n.id = "drag-preview-base", n.className = "drag-preview-image", n.alt = "", n.src = t.baseUrl;
  const o = document.createElement("img");
  o.id = "drag-preview-selection", o.className = "drag-preview-image drag-preview-selection", o.alt = "", o.src = t.selectionUrl, N.overlay.before(n, o), N.canvasImage.classList.add("drag-preview-hidden"), Io = [t.baseUrl, t.selectionUrl], e.previewActive = !0, yd(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0);
}
function Yt() {
  document.getElementById("drag-preview-base")?.remove(), document.getElementById("drag-preview-selection")?.remove(), document.querySelectorAll("[data-resize-preview-item]").forEach((e) => e.remove()), N.canvasImage.classList.remove("drag-preview-hidden");
  for (const e of Io) URL.revokeObjectURL(e);
  Io = [], on = null, Ss = null, sy();
}
function Za(e) {
  return e.handle?.length === 2 && e.origins.length === 1 && e.origins[0]?.layer.type === "image" ? !e.shift : e.shift;
}
function Gs(e) {
  if (e.cancelled || e.generation !== ud || S.project !== e.project || !S.document || Me(S.document) !== e.version) return !1;
  const t = Ve(De(S.document));
  return e.ids.every((n) => {
    const o = t.find((r) => r.layer.id === n);
    return o && rt(o.layer) && md(t, o.parent) !== null;
  });
}
function Tl(e) {
  e.capture.hasPointerCapture?.(e.pointerId) && e.capture.releasePointerCapture(e.pointerId);
}
function Qe() {
  const e = S.drag?.mode === "resize" ? S.drag : Ct;
  e && (e.cancelled = !0, ud += 1, S.drag === e && (S.drag = null), Ct = null, Tl(e), Yt(), delete N.canvas.dataset.resizePreview, mt());
}
function iy(e, t, n) {
  const o = Dk(
    e.bounds,
    e.origins.length === 1 ? e.origins[0].rotation : 0,
    e.handle ?? "se",
    t,
    n,
    { ratio: Za(e), centre: e.alt },
    e.origins
  ), r = e.measurement;
  return o && r?.height !== void 0 && r.width === o.width && r.epoch === e.epoch && !Za(e) && (o.y += (o.height - r.height) / 2, o.height = r.height), o && Object.values(o).every(Number.isFinite) ? o : null;
}
function cy(e, t) {
  return e.origins.map((n) => ({ origin: n, next: e.origins.length === 1 ? t : sv(
    { x: n.absoluteX, y: n.absoluteY, width: n.width, height: n.height },
    e.bounds,
    t,
    !0
  ) }));
}
function TR(e, t) {
  const n = e.origins[0];
  if (e.origins.length !== 1 || n?.layer.type !== "text" || Za(e) || e.handle !== "e" && e.handle !== "w" || t.width === e.bounds.width || e.measurement?.width === t.width && e.measurement.epoch === e.epoch) return;
  const o = { width: t.width, epoch: e.epoch, pending: Promise.resolve(), height: void 0 };
  e.measurement = o, o.pending = Hp(e.project, n.id, t.width).then((r) => {
    if (!Gs(e) || e.measurement !== o || e.epoch !== o.epoch || Za(e)) return;
    const s = Math.max(1, Math.ceil(r.height));
    Number.isFinite(s) && (o.height = s, S.drag === e && Ji(e));
  }).catch(() => {
  });
}
function is(e) {
  (e.previewActive || on !== null || document.querySelector(".drag-preview-image")) && Yt(), e.previewActive = !1, N.canvas.dataset.resizePreview = "handles-only";
}
function Qa(e) {
  if (!S.document || e.cancelled || !Gs(e)) return;
  const t = e.next, n = Lk(S.document, e.ids), o = t ? cy(e, t) : [], r = o.some(({ origin: u, next: f }) => [
    { x: u.absoluteX, y: u.absoluteY, width: u.width, height: u.height },
    f
  ].some((h) => {
    const d = Ya({ ...h, rotation: u.rotation });
    return d.x < 0 || d.y < 0 || d.x + d.width > S.document.canvas.width || d.y + d.height > S.document.canvas.height;
  })), s = N.canvasImage.getBoundingClientRect(), a = s.width === S.document.canvas.width && s.height === S.document.canvas.height;
  if (!t || !n || r || !a) {
    is(e);
    return;
  }
  const i = At;
  if (!i || i.key !== vd(e.ids) || !i.baseUrl) {
    is(e), ay(e.ids).then(() => {
      S.drag === e && Qa(e);
    });
    return;
  }
  if (!i.items) {
    is(e), i.itemsPending ??= (async () => {
      const u = [];
      try {
        for (const f of n) u.push({ id: f.id, url: await jr(hs(e.project, e.version, Gr(), { only: [f.id], encode: "fast" })) });
        if (At !== i) {
          for (const f of u) URL.revokeObjectURL(f.url);
          return;
        }
        i.items = u, S.drag === e && Qa(e);
      } catch {
        for (const f of u) URL.revokeObjectURL(f.url);
      }
    })();
    return;
  }
  const l = i.items.map((u) => {
    const f = o.find(({ origin: h }) => h.id === u.id);
    return Ok(
      f.origin.layer,
      { x: f.origin.absoluteX, y: f.origin.absoluteY, width: f.origin.width, height: f.origin.height },
      f.next
    );
  });
  if (l.some((u) => !u)) {
    is(e);
    return;
  }
  if (!e.previewActive) {
    const u = document.createElement("img");
    u.id = "drag-preview-base", u.className = "drag-preview-image", u.alt = "", u.src = i.baseUrl, u.style.objectFit = "contain", N.overlay.before(u);
    for (const f of i.items) {
      const h = document.createElement("img");
      h.className = "drag-preview-image drag-preview-selection", h.dataset.resizePreviewItem = f.id, h.alt = "", h.src = f.url, h.style.objectFit = "contain", N.overlay.before(h);
    }
    N.canvasImage.classList.add("drag-preview-hidden"), Io = [i.baseUrl, ...i.items.map((f) => f.url)], e.previewActive = !0;
  }
  for (let u = 0; u < i.items.length; u += 1) {
    const f = document.querySelector(`[data-resize-preview-item="${CSS.escape(i.items[u].id)}"]`), h = l[u];
    f.style.transformOrigin = "0 0", f.style.transform = `matrix(${h[0]},${h[1]},${h[2]},${h[3]},${h[4] * s.width / S.document.canvas.width},${h[5] * s.height / S.document.canvas.height})`;
  }
  N.canvas.dataset.resizePreview = "items";
}
function Ji(e) {
  if (!Gs(e)) {
    Qe();
    return;
  }
  const t = iy(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0);
  if (e.invalid = t === null, e.next = t ?? void 0, !t) {
    is(e);
    return;
  }
  TR(e, t);
  const n = N.overlay.querySelector(".handle-box");
  n && S.document && (n.style.left = `${t.x / S.document.canvas.width * 100}%`, n.style.top = `${t.y / S.document.canvas.height * 100}%`, n.style.width = `${t.width / S.document.canvas.width * 100}%`, n.style.height = `${t.height / S.document.canvas.height * 100}%`), Qa(e);
}
function yd(e, t, n) {
  if (e.mode === "resize") {
    Ji(e);
    return;
  }
  if (!S.document || !e.previewActive) return;
  const o = document.getElementById("drag-preview-selection");
  if (!o) return;
  const r = S.document.canvas;
  if (o.style.transformOrigin = "0 0", e.mode === "move")
    o.style.transform = `translate(${((e.adoptedDelta?.x ?? 0) + t) / r.width * 100}%, ${((e.adoptedDelta?.y ?? 0) + n) / r.height * 100}%)`;
  else {
    const s = N.canvas.getBoundingClientRect(), a = s.left + (e.bounds.x + e.bounds.width / 2) / r.width * s.width, i = s.top + (e.bounds.y + e.bounds.height / 2) / r.height * s.height, l = Math.atan2(e.startY - i, e.startX - a), u = Math.atan2(e.startY + n / Tn() - i, e.startX + t / Tn() - a);
    o.style.transformOrigin = `${(e.bounds.x + e.bounds.width / 2) / r.width * 100}% ${(e.bounds.y + e.bounds.height / 2) / r.height * 100}%`, o.style.transform = `rotate(${(u - l) * 180 / Math.PI}deg)`;
  }
}
function Tn() {
  const e = N.canvas.getBoundingClientRect();
  return S.document && e.width !== 0 ? S.document.canvas.width / e.width : 1;
}
function ly(e) {
  const t = S.drag;
  if (t?.mode !== "resize") return !1;
  if (e.key === "Escape")
    return e.preventDefault(), Qe(), !0;
  if (e.key !== "Shift" && e.key !== "Alt") return !1;
  const n = e.key === "Shift" ? e.type === "keydown" : e.shiftKey, o = e.key === "Alt" ? e.type === "keydown" : e.altKey;
  return (n !== t.shift || o !== t.alt) && (t.shift = n, t.alt = o, t.epoch += 1, t.measurement = void 0, Ji(t)), !0;
}
window.addEventListener("pointermove", (e) => {
  const t = S.drag;
  if (!t || !S.document || e.pointerId !== t.pointerId) return;
  let n = (e.clientX - t.startX) * Tn(), o = (e.clientY - t.startY) * Tn();
  N.overlay.querySelectorAll(".smart-guide").forEach((s) => s.remove()), t.mode === "move" && ({ dx: n, dy: o } = MR(n, o, t.bounds, t.ids, Tn())), t.mode === "resize" && (t.shift !== e.shiftKey || t.alt !== e.altKey) && (t.shift = e.shiftKey, t.alt = e.altKey, t.epoch += 1, t.measurement = void 0), t.lastDelta = { x: n, y: o }, yd(t, n, o);
  const r = N.overlay.querySelector(".handle-box");
  if (r) {
    if (t.mode === "move")
      r.style.left = `${(t.bounds.x + n) / S.document.canvas.width * 100}%`, r.style.top = `${(t.bounds.y + o) / S.document.canvas.height * 100}%`;
    else if (t.mode === "rotate") {
      const s = N.canvas.getBoundingClientRect(), a = s.left + (t.bounds.x + t.bounds.width / 2) / S.document.canvas.width * s.width, i = s.top + (t.bounds.y + t.bounds.height / 2) / S.document.canvas.height * s.height, l = (Math.atan2(e.clientY - i, e.clientX - a) - Math.atan2(t.startY - i, t.startX - a)) * 180 / Math.PI;
      r.style.transform = `rotate(${(t.origins.length === 1 ? t.origins[0].rotation : 0) + l}deg)`;
    }
  }
});
window.addEventListener("pointerup", async (e) => {
  const t = S.drag;
  if (!t || e.pointerId !== t.pointerId) return;
  if (t.mode === "resize") {
    if ((t.shift !== e.shiftKey || t.alt !== e.altKey) && (t.shift = e.shiftKey, t.alt = e.altKey, t.epoch += 1, t.measurement = void 0), t.lastDelta = { x: (e.clientX - t.startX) * Tn(), y: (e.clientY - t.startY) * Tn() }, Ji(t), S.drag = null, Ct = t, Tl(t), await t.measurement?.pending, !Gs(t) || t.invalid) {
      Ct === t && Qe();
      return;
    }
    const r = iy(t, t.lastDelta.x, t.lastDelta.y);
    if (!r) {
      Qe();
      return;
    }
    if (r.x === t.bounds.x && r.y === t.bounds.y && r.width === t.bounds.width && r.height === t.bounds.height) {
      Ct = null, Yt(), mt();
      return;
    }
    const s = [];
    for (const { origin: a, next: i } of cy(t, r)) {
      const l = i.x - a.absoluteX, u = i.y - a.absoluteY;
      (l !== 0 || u !== 0) && s.push({ op: "move", id: a.id, dx: l, dy: u }), (i.width !== a.width || i.height !== a.height) && s.push({ op: "resize", id: a.id, width: i.width, height: i.height });
    }
    if (Ct = null, !s.length) {
      Yt(), mt();
      return;
    }
    on = t.previewActive ? t.version + 1 : null, Ss = null, await kt("resize selection", s, t), delete N.canvas.dataset.resizePreview;
    return;
  }
  S.drag = null, Tl(t);
  const n = Math.round(t.lastDelta?.x ?? (e.clientX - t.startX) * Tn()), o = Math.round(t.lastDelta?.y ?? (e.clientY - t.startY) * Tn());
  if (n === 0 && o === 0) {
    on === null && Yt();
    return;
  }
  if (on = Me(S.document) + 1, Ss = t.mode === "move" ? { x: (t.adoptedDelta?.x ?? 0) + n, y: (t.adoptedDelta?.y ?? 0) + o } : null, t.mode === "move")
    kt("move selection", t.ids.map((r) => ({ op: "move", id: r, dx: n, dy: o })));
  else {
    const r = N.canvas.getBoundingClientRect(), s = r.left + (t.bounds.x + t.bounds.width / 2) / S.document.canvas.width * r.width, a = r.top + (t.bounds.y + t.bounds.height / 2) / S.document.canvas.height * r.height, i = (Math.atan2(e.clientY - a, e.clientX - s) - Math.atan2(t.startY - a, t.startX - s)) * 180 / Math.PI;
    kt("rotate selection", t.origins.map((l) => ({ op: "rotate", id: l.id, degrees: Math.round((l.rotation + i) * 10) / 10 })));
  }
});
window.addEventListener("pointercancel", (e) => {
  S.drag?.pointerId === e.pointerId && Qe();
});
window.addEventListener("lostpointercapture", (e) => {
  S.drag?.pointerId === e.pointerId && Qe();
}, !0);
window.addEventListener("blur", Qe);
function MR(e, t, n, o, r) {
  if (!S.document) return { dx: e, dy: t };
  const s = 6 * r, a = Ve(De(S.document));
  let i = n;
  if (o.length === 1) {
    const k = a.find(({ layer: P }) => P.id === o[0]), L = k ? Ns(a, k.parent) : null;
    k && L && (i = Ya({
      x: k.layer.transform.x + L.x,
      y: k.layer.transform.y + L.y,
      width: k.layer.transform.width,
      height: k.layer.transform.height,
      rotation: k.layer.transform.rotation ?? 0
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
  ], f = [0, S.document.canvas.width / 2, S.document.canvas.width], h = [0, S.document.canvas.height / 2, S.document.canvas.height], d = [];
  for (const { layer: k, parent: L } of a) {
    if (o.includes(k.id)) continue;
    const P = Ns(a, L);
    if (!P) continue;
    const _ = Ya({
      x: k.transform.x + P.x,
      y: k.transform.y + P.y,
      width: k.transform.width,
      height: k.transform.height,
      rotation: k.transform.rotation ?? 0
    });
    d.push({
      left: _.x,
      right: _.x + _.width,
      top: _.y,
      bottom: _.y + _.height
    }), f.push(_.x, _.x + _.width / 2, _.x + _.width), h.push(_.y, _.y + _.height / 2, _.y + _.height);
  }
  const m = (k, L) => {
    let P = null;
    for (const _ of k) for (const $ of L) {
      const z = $ - _;
      Math.abs(z) <= s && (!P || Math.abs(z) < Math.abs(P.delta)) && (P = { delta: z, target: $ });
    }
    return P;
  }, g = m(l, f), y = m(u, h);
  g && (e += g.delta, sr("vertical", g.target)), y && (t += y.delta, sr("horizontal", y.target));
  const b = i.x + e, w = b + i.width, C = d.filter((k) => k.right <= b + s).sort((k, L) => L.right - k.right)[0], x = d.filter((k) => k.left >= w - s).sort((k, L) => k.left - L.left)[0];
  if (C && x) {
    const L = C.right + (x.left - C.right - i.width) / 2 - b;
    Math.abs(L) <= s && (e += L, sr("vertical", C.right), sr("vertical", x.left));
  }
  const j = i.y + t, R = j + i.height, A = d.filter((k) => k.bottom <= j + s).sort((k, L) => L.bottom - k.bottom)[0], I = d.filter((k) => k.top >= R - s).sort((k, L) => k.top - L.top)[0];
  if (A && I) {
    const L = A.bottom + (I.top - A.bottom - i.height) / 2 - j;
    Math.abs(L) <= s && (t += L, sr("horizontal", A.bottom), sr("horizontal", I.top));
  }
  return { dx: e, dy: t };
}
function sr(e, t) {
  if (!S.document) return;
  const n = document.createElement("div");
  n.className = `smart-guide ${e}`, e === "vertical" ? n.style.left = `${t / S.document.canvas.width * 100}%` : n.style.top = `${t / S.document.canvas.height * 100}%`, N.overlay.append(n);
}
function Js() {
  if (!S.document) return [];
  const e = Ve(De(S.document));
  return e.flatMap(({ layer: t, parent: n }) => {
    if (!S.selection.includes(t.id)) return [];
    const o = Ns(e, n);
    return o ? [{
      layer: t,
      x: t.transform.x + o.x,
      y: t.transform.y + o.y,
      width: t.transform.width,
      height: t.transform.height
    }] : [];
  });
}
function AR(e = Js()) {
  if (e.length === 0) return null;
  if (e.length === 1) {
    const t = e[0];
    return { x: t.x, y: t.y, width: t.width, height: t.height };
  }
  return ed(e.map((t) => ({
    x: t.x,
    y: t.y,
    width: t.width,
    height: t.height,
    rotation: t.layer.transform.rotation ?? 0
  })));
}
function uy(e = Js()) {
  return e.length === 0 ? null : ed(e.map((t) => ({
    x: t.x,
    y: t.y,
    width: t.width,
    height: t.height,
    rotation: t.layer.transform.rotation ?? 0
  })));
}
function dy(e) {
  const t = e.getBoundingClientRect();
  return { left: t.left, top: t.top, width: t.width, height: t.height };
}
function Ts() {
  const e = N.stageViewport.getBoundingClientRect();
  return {
    left: e.left + N.stageViewport.clientLeft,
    top: e.top + N.stageViewport.clientTop,
    width: N.stageViewport.clientWidth,
    height: N.stageViewport.clientHeight
  };
}
function IR() {
  const e = Ts();
  return { x: e.left + e.width / 2, y: e.top + e.height / 2 };
}
function fy() {
  if (!S.document) return;
  dd.reposition(), N.stageViewport.classList.add("has-canvas"), N.stageViewport.classList.toggle("at-fit", S.zoom === null), N.stage.classList.add("has-canvas");
  const e = Ks(), t = td(S.document.canvas, S.zoom ?? Ys(e)), n = iv(Ts(), e, Kv, window.devicePixelRatio || 1);
  pd = { insets: e, margins: n }, Yv = t.scale, Es = { x: e.left + n.left, y: e.top + n.top }, N.canvas.style.width = `${t.width}px`, N.canvas.style.height = `${t.height}px`, N.canvas.style.margin = `${n.top}px ${n.right}px ${n.bottom}px ${n.left}px`, N.canvas.style.setProperty("--canvas-scale", String(t.scale)), N.stage.style.width = `${e.left + n.left + t.width + n.right + e.right}px`, N.stage.style.height = `${e.top + n.top + t.height + n.bottom + e.bottom}px`;
}
function DR() {
  N.stageViewport.classList.remove("has-canvas", "at-fit"), N.stage.classList.remove("has-canvas"), N.stage.style.width = "", N.stage.style.height = "", N.canvas.style.margin = "";
}
let Bc = null;
function LR() {
  const e = window.devicePixelRatio || 1;
  if (Bc?.density !== e) {
    const t = document.createElement("div");
    t.className = "stage-scroll-probe", t.style.cssText = "position:absolute;top:0;left:0;width:100px;height:100px;overflow:scroll;visibility:hidden;contain:strict", document.body.append(t), Bc = { density: e, x: t.offsetWidth - t.clientWidth, y: t.offsetHeight - t.clientHeight }, t.remove();
  }
  return Bc;
}
function OR() {
  if (!S.document) return { x: 0, y: 0 };
  const e = Ks(), t = td(S.document.canvas, S.zoom ?? Ys(e));
  return {
    x: e.left + (N.stageViewport.clientWidth - e.left - e.right - t.width) / 2,
    y: e.top + (N.stageViewport.clientHeight - e.top - e.bottom - t.height) / 2
  };
}
function bd(e) {
  const t = window.devicePixelRatio || 1, n = (o) => Math.round(o * t) / t;
  N.stageViewport.scrollLeft = n(Es.x - e.x), N.stageViewport.scrollTop = n(Es.y - e.y), ur = { left: N.stageViewport.scrollLeft, top: N.stageViewport.scrollTop };
}
function Zi() {
  if (!S.document || !ur) return !1;
  const e = N.stageViewport.scrollLeft, t = N.stageViewport.scrollTop;
  return Math.abs(e - ur.left) < 0.75 && Math.abs(t - ur.top) < 0.75 ? !1 : (ur = { left: e, top: t }, S.pan = { x: Es.x - e, y: Es.y - t }, !0);
}
function wd(e) {
  const t = e === null ? v("canvas.zoomFit") : `${we(Math.round(e * 100))}%`;
  N.zoomValue.textContent !== t && (N.zoomValue.textContent = t);
}
function Ms() {
  S.document && (Bn(), Zi(), fy(), bd(S.pan ?? OR()), wd(S.zoom), N.zoomValue.title = S.zoom === null ? v("canvas.zoomFitPercent", { percent: we(Math.round(Ys() * 100)) }) : v("canvas.zoomResetFit"));
}
function Qi() {
  !S.document || N.canvas.hidden || (S.zoom === null && (S.pan = null), Ms(), _n());
}
function py() {
  $n !== 0 && window.cancelAnimationFrame($n), $n = 0, Kt = null, N.canvas.style.transform = "", N.canvas.classList.remove("camera-moving"), window.clearTimeout(yr), yr = 0, Xi.clearWaiting(), eo.clearWaiting(), Nl = null, ur = null, pd = null, Ht();
}
function _n() {
  window.clearTimeout(yr), yr = window.setTimeout(() => {
    yr = 0, Bn(), gR(), Ht();
  }, pR), Ht();
}
function ec() {
  if (!S.document || N.canvas.hidden) return null;
  const e = Kt;
  if (e) {
    if (e.stale) {
      const o = N.canvas.getBoundingClientRect();
      e.left = o.left - e.painted.x, e.top = o.top - e.painted.y, e.view = Ts(), e.stale = !1;
    }
    return e;
  }
  const t = dy(N.canvas);
  if (t.width <= 0 || t.height <= 0) return null;
  const n = Xs();
  return Kt = {
    left: t.left,
    top: t.top,
    width: t.width,
    height: t.height,
    view: Ts(),
    from: n,
    zoom: n,
    x: 0,
    y: 0,
    painted: { x: 0, y: 0 },
    zoomed: !1,
    stale: !1
  }, N.canvas.classList.add("camera-moving"), Kt;
}
function hy(e) {
  const t = pd;
  if (!t || !S.document) return;
  const n = e.zoomed ? td(S.document.canvas, e.zoom) : { width: e.width, height: e.height };
  let o = e.view, r = t.margins;
  if (e.zoomed && S.zoom === null) {
    const i = LR();
    o = { ...o, width: Math.max(1, o.width - i.x), height: Math.max(1, o.height - i.y) }, r = iv(o, t.insets, Kv, window.devicePixelRatio || 1);
  }
  const s = Jk(o, n, t.insets, r), a = (i, l) => Math.min(l.max, Math.max(l.min, i));
  e.x = a(e.left + e.x, s.left) - e.left, e.y = a(e.top + e.y, s.top) - e.top;
}
function my() {
  $n === 0 && ($n = window.requestAnimationFrame(() => {
    $n = 0, $R();
  }));
}
function $R() {
  const e = Kt;
  e && (N.canvas.style.transform = `translate3d(${e.x}px, ${e.y}px, 0) scale(${e.zoom / e.from})`, e.painted = { x: e.x, y: e.y }, e.zoomed && wd(e.zoom));
}
function zR(e, t, n) {
  const o = ec();
  o && (gy(o, o.zoom * e, t, n), my(), _n());
}
function gy(e, t, n, o) {
  const r = Xa(t), s = r / e.zoom;
  s !== 1 && (e.x = n - e.left - (n - e.left - e.x) * s, e.y = o - e.top - (o - e.top - e.y) * s, e.zoom = r, e.zoomed = !0), hy(e);
}
function FR(e, t) {
  const n = ec();
  if (!n) {
    N.stageViewport.scrollLeft -= e, N.stageViewport.scrollTop -= t;
    return;
  }
  (e !== 0 || t !== 0) && uR(), n.x += e, n.y += t, hy(n), my(), _n();
}
function Bn() {
  const e = Kt;
  e && (e.stale && ec(), Kt = null, $n !== 0 && window.cancelAnimationFrame($n), $n = 0, N.canvas.style.transform = "", N.canvas.classList.remove("camera-moving"), S.document && (e.zoomed && (S.zoom = e.zoom), S.pan = {
    x: e.left + e.x - e.view.left,
    y: e.top + e.y - e.view.top
  }, fy(), bd(S.pan), wd(S.zoom), N.zoomValue.title = S.zoom === null ? v("canvas.zoomFitPercent", { percent: we(Math.round(Ys() * 100)) }) : v("canvas.zoomResetFit"), Ht()));
}
function Jr(e, t = IR()) {
  if (!S.document) return;
  if (Bn(), e === null) {
    S.zoom = null, S.pan = null, Ms(), _n();
    return;
  }
  const n = ec();
  n ? (gy(n, e, t.x, t.y), n.zoomed = !0, n.zoom = Xa(n.zoom), Bn()) : (S.zoom = Xa(e), Ms()), _n();
}
function $r(e) {
  if (!S.document || !rt(e)) return;
  N.overlay.querySelector(".inline-text-editor")?.remove();
  const t = Ve(De(S.document)), n = t.find(({ layer: i }) => i.id === e.id), o = Ns(t, n?.parent ?? null);
  if (!o) return;
  const r = document.createElement("textarea");
  r.className = "inline-text-editor", r.value = e.text, r.setAttribute("aria-label", v("canvas.editText")), r.dataset.i18nAttr = "aria-label:canvas.editText", r.style.left = `${(e.transform.x + o.x) / S.document.canvas.width * 100}%`, r.style.top = `${(e.transform.y + o.y) / S.document.canvas.height * 100}%`, r.style.width = `${e.transform.width / S.document.canvas.width * 100}%`, r.style.height = `${e.transform.height / S.document.canvas.height * 100}%`, r.style.transformOrigin = "center", r.style.transform = `rotate(${e.transform.rotation ?? 0}deg)`, r.style.fontFamily = e.fontFamily, r.style.fontSize = `max(12px, calc(${e.fontSize}px * var(--canvas-scale, 1)))`, r.style.lineHeight = String(e.lineHeight ?? 1.2), r.style.textAlign = e.align ?? "left", r.style.color = Z1(e.color) ?? "#000000", N.overlay.append(r), S.editingText = { id: e.id, original: e.text }, r.focus(), r.select();
  let s = !1;
  const a = (i) => {
    if (s) return;
    s = !0;
    const l = r.value;
    r.remove(), S.editingText = null, i && l !== e.text ? me("edit text", { op: "update", id: e.id, text: l }) : mt();
  };
  r.addEventListener("keydown", (i) => {
    i.key === "Escape" ? (i.preventDefault(), a(!1)) : i.key === "Enter" && (i.ctrlKey || i.metaKey) && (i.preventDefault(), a(!0));
  }), r.addEventListener("blur", () => a(!0));
}
function xd(e) {
  Gl(() => _R(e));
}
function _R(e) {
  for (const r of Vc) r();
  Vc = [];
  const t = Js(), n = AR(t);
  if (!n || e.length === 0) return;
  const o = [
    ["X", n.x, "x"],
    ["Y", n.y, "y"],
    ["W", n.width, "width"],
    ["H", n.height, "height"],
    ["°", e.length === 1 ? e[0]?.transform.rotation ?? 0 : 0, "rotation"]
  ];
  for (const [r, s, a] of o) {
    const i = vt(N.positionFields, {
      id: `position-${a}`,
      label: r,
      type: "number",
      scrub: a === "width" || a === "height" ? { min: 1 } : {},
      value: String(Math.round(s * 10) / 10),
      className: "position-field-input",
      disabled: e.some((l) => !rt(l)) || a === "rotation" && e.length > 1,
      onCommit: async (l) => {
        const u = Number(l);
        if (Number.isFinite(u))
          if (a === "x" || a === "y") {
            const f = a === "x" ? u - n.x : 0, h = a === "y" ? u - n.y : 0;
            kt("position selection", e.map((d) => ({ op: "move", id: d.id, dx: f, dy: h })));
          } else if (a === "rotation" && e[0])
            me("rotate layer", { op: "rotate", id: e[0].id, degrees: u });
          else {
            if (a === "width" && e.length === 1 && e[0]?.type === "text" && S.project)
              try {
                const d = await Hp(S.project, e[0].id, u);
                kt("resize text box", [{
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
              } : sv(d, n, f), g = m.x - d.x, y = m.y - d.y;
              (g || y) && h.push({ op: "move", id: d.layer.id, dx: g, dy: y }), h.push({
                op: "resize",
                id: d.layer.id,
                width: m.width,
                height: m.height
              });
            }
            kt("resize selection", h);
          }
      }
    });
    Vc.push(i);
  }
}
let Vc = [];
function Vn(e) {
  const t = e ?? !ai();
  if (zb(t), !t) return;
  xd(qt());
  const o = N.inspector.querySelector(".position-button")?.getBoundingClientRect(), r = N.inspector.getBoundingClientRect().left + 8, s = N.structure.getBoundingClientRect().left, a = (o?.right ?? r + 320) - 320;
  N.positionPopover.style.left = `${Math.max(r, Math.min(s - 332, a))}px`, N.positionPopover.style.top = `${Math.min(window.innerHeight - 520, (o?.bottom ?? 100) + 8)}px`, N.positionPopover.querySelector("[data-canvas-anchor]")?.focus();
}
const vy = "assemblash-layer-clipboard-v1";
function ei() {
  if (!S.project || !S.document || S.selection.length === 0) return !1;
  const e = Ve(De(S.document)), t = new Set(S.selection), n = e.filter(({ layer: o, parent: r }) => t.has(o.id) && (!r || !t.has(r))).map(({ layer: o }) => structuredClone(o));
  return sessionStorage.setItem(vy, JSON.stringify({ project: S.project, layers: n })), ve(yt("editor.copiedLayers", n.length)), n.length > 0;
}
function yy() {
  if (!S.project) return null;
  try {
    const e = JSON.parse(sessionStorage.getItem(vy) ?? "null");
    return e?.project === S.project && Array.isArray(e.layers) ? e.layers : null;
  } catch {
    return null;
  }
}
function by() {
  const e = yy();
  if (!e || !S.project) {
    ve(v("editor.nothingToPaste"), "error");
    return;
  }
  kt("paste layers", [{
    op: "insertLayerTree",
    sourceProject: S.project,
    layers: e,
    position: { at: "root" },
    offsetX: 20,
    offsetY: 20
  }]);
}
function As(e = "delete selection") {
  const t = qt();
  t.length === 0 || t.some((n) => !rt(n)) || kt(e, t.map((n) => ({ op: "delete", id: n.id })));
}
function ma(e) {
  if (!S.document || S.selection.length !== 1) return;
  const t = S.selection[0], n = Ve(De(S.document)), o = n.find(({ layer: u }) => u.id === t);
  if (!o || !rt(o.layer)) return;
  const r = o.parent ? n.find(({ layer: u }) => u.id === o.parent)?.layer : null, s = r?.type === "group" ? r.children ?? [] : De(S.document), a = s.findIndex((u) => u.id === t);
  let i = a;
  if (e === "front" && (i = s.length - 1), e === "forward" && (i = Math.min(s.length - 1, a + 1)), e === "backward" && (i = Math.max(0, a - 1)), e === "back" && (i = 0), i === a) return;
  const l = o.parent ? { at: "in", parent: o.parent, index: i } : { at: "root", index: i };
  me(`send ${e}`, { op: "reorder", id: t, to: l });
}
function Is(e, t) {
  It.open(Sd(qt()), e, t);
}
function Sd(e) {
  const t = e.length > 0 && e.every(rt), n = e.length === 1 ? e[0] : null, o = [], r = (i, l, u, f = !1) => {
    o.push({ kind: "item", key: i, icon: l, disabled: f, run: u });
  }, s = () => {
    o.push({ kind: "separator" });
  };
  n?.type === "text" && (r("context.editText", "ph-pencil-simple", () => $r(n), !t), s()), r("context.cut", "ph-scissors", () => {
    ei() && As("cut layers");
  }, !t), r("context.copy", "ph-copy", () => {
    ei();
  }, e.length === 0), r("context.paste", "ph-clipboard-text", by, !yy()), r("context.duplicate", "ph-copy-simple", () => {
    kt("duplicate", e.map((i) => ({ op: "duplicate", id: i.id })));
  }, !t), r("context.delete", "ph-trash", () => As(), !t), s(), r("context.bringFront", "ph-arrow-line-up", () => ma("front"), !n || !t), r("context.bringForward", "ph-arrow-up", () => ma("forward"), !n || !t), r("context.sendBackward", "ph-arrow-down", () => ma("backward"), !n || !t), r("context.sendBack", "ph-arrow-line-down", () => ma("back"), !n || !t), s(), r("context.group", "ph-stack", () => {
    me("group", { op: "group", ids: e.map((i) => i.id) });
  }, e.length < 2 || !t), r("context.ungroup", "ph-stack-minus", () => {
    n && me("ungroup", { op: "ungroup", id: n.id });
  }, n?.type !== "group" || !t);
  const a = e.length > 0 && e.every((i) => i.locked);
  return r(a ? "context.unlock" : "context.lock", a ? "ph-lock-open" : "ph-lock", () => {
    const i = e.filter((l) => !!l.locked === a).map((l) => ({ op: "setLocked", id: l.id, locked: !a }));
    n && i[0] ? me(a ? "unlock layer" : "lock layer", i[0]) : i.length && kt(a ? "unlock layers" : "lock layers", i);
  }, !e.length || e.some((i) => Or(i, !0) !== null)), r(n?.visible === !1 ? "context.show" : "context.hide", n?.visible === !1 ? "ph-eye" : "ph-eye-slash", () => {
    n && me(n.visible === !1 ? "show layer" : "hide layer", { op: "setVisible", id: n.id, visible: n.visible === !1 });
  }, !n || !t), r("context.rename", "ph-pencil-simple", () => {
    if (!n) return;
    Co("layers");
    const i = N.layers.querySelector(`[data-id="${CSS.escape(n.id)}"]`);
    i && (i.focus(), i.dispatchEvent(new KeyboardEvent("keydown", { key: "F2", bubbles: !0 })));
  }, !n || !t), s(), r("context.alignLeft", "ph-align-left-simple", () => ar("left"), !t), r("context.alignHorizontalCenters", "ph-align-center-horizontal", () => ar("centerHorizontal"), !t), r("context.alignRight", "ph-align-right-simple", () => ar("right"), !t), r("context.alignTop", "ph-align-top-simple", () => ar("top"), !t), r("context.alignVerticalMiddles", "ph-align-center-vertical", () => ar("centerVertical"), !t), r("context.alignBottom", "ph-align-bottom-simple", () => ar("bottom"), !t), r("context.distributeHorizontally", "ph-columns", () => {
    me("distribute horizontally", { op: "distribute", ids: e.map((i) => i.id), axis: "horizontal" });
  }, !t || e.length < 3), r("context.distributeVertically", "ph-rows", () => {
    me("distribute vertically", { op: "distribute", ids: e.map((i) => i.id), axis: "vertical" });
  }, !t || e.length < 3), o;
}
function ar(e) {
  if (!S.document) return;
  const t = qt(), n = t.map((a) => a.id);
  if (t.length !== 1) {
    me("align selection", { op: "align", ids: n, edge: e });
    return;
  }
  const o = uy(Js());
  if (!o) return;
  let r = 0, s = 0;
  e === "left" && (r = -o.x), e === "centerHorizontal" && (r = S.document.canvas.width / 2 - (o.x + o.width / 2)), e === "right" && (r = S.document.canvas.width - (o.x + o.width)), e === "top" && (s = -o.y), e === "centerVertical" && (s = S.document.canvas.height / 2 - (o.y + o.height / 2)), e === "bottom" && (s = S.document.canvas.height - (o.y + o.height)), (r !== 0 || s !== 0) && me("align layer to canvas", { op: "move", id: t[0].id, dx: r, dy: s });
}
function ti(e) {
  Qe(), Ne("open", () => ea(e));
}
const Zs = /* @__PURE__ */ new Map();
let wy = [];
function tc(e) {
  return e.record.state.document?.name ?? Zs.get(e.id) ?? e.id;
}
const xy = te("project-tabs-root"), Oo = new Av(xy, () => !Et.active && $v()), BR = HE({
  images: Oo,
  activate: (e) => {
    de.active?.id !== e && (Qe(), Ne("switch tab", () => ea(e)));
  },
  close: (e) => {
    Qe(), Ne("close tab", () => HR(e));
  },
  move: (e, t) => {
    de.move(e, t) && (Jt(), zn());
  }
}, xy);
function Jt() {
  BR.setTabs(de.all.map((e) => ({
    id: e.id,
    name: tc(e),
    active: e === de.active,
    changed: e.changed,
    group: e.group,
    revision: e.record.state.document ? e.record.thumbnailRevision : null
  }))), N.home.setAttribute("aria-pressed", String(de.active === null));
}
async function VR(e) {
  const n = (await Fb(e)).pages.map((s) => s.project), o = DE(n, de.all.map((s) => s.id));
  if (o.kind === "empty") {
    ve(v("pageSets.empty", { set: e }), "error");
    return;
  }
  if (o.kind === "tooMany") {
    ve(v("pageSets.tooMany", { set: e, count: o.count, max: o.max }), "error");
    return;
  }
  const r = [];
  try {
    for (const s of o.toOpen) r.push([s, await _r(s)]);
  } catch (s) {
    for (const [a] of r) await Wp(a).catch(() => !1);
    throw s;
  }
  Qs();
  for (const [s, a] of r) {
    const { entry: i } = de.open(s, () => cd(s));
    i.record.state.document = a, i.record.thumbnailRevision++;
  }
  de.arrange(o.order), de.setGroup(e, o.pages), await zr(de.find(o.pages[0])), zn(), ve(v("pageSets.opened", { set: e, count: o.pages.length }));
}
let Ml = Promise.resolve();
function Sy(e) {
  e.layerQuery = js, e.historySnapshot = Ko, e.activeDock = Dr, e.addSection = N.addPanel.classList.contains("collapsed") ? null : Ls, e.templateDraft = Fn.draft(), e.templateOpen = e.addSection === "add-template-section" && N.openTemplates.hidden, e.canvasDraft = gd?.();
}
gn.configure({
  status: fd,
  discard: yv,
  canSave: PE,
  failedWrites: () => xl,
  async save(e, t) {
    const n = await Et.outcome("save tabs", async () => {
      if (xl !== t || S.drag || Ct || S.editingText || document.querySelector("[data-scrubbing], [data-unapplied-paint]") || [...Ir.values()].some((s) => s.pending))
        throw new Error("unfinished edit");
      Bn(), Zi(), de.active && Sy(de.active.record);
      const o = jy();
      await Ml, await Vp(o);
      const r = nd(await $p());
      if (r.active !== o.active || JSON.stringify(r.projects) !== JSON.stringify(o.projects))
        throw new Error("the workspace did not confirm the open tabs");
      NE({
        identity: e,
        active: o.active,
        home: !de.active,
        runs: [...Ir.values()],
        tabs: de.all.map(({ id: s, changed: a, group: i, record: l }) => {
          if (!l.state.document) throw new Error("tab still loading");
          const { selection: u, zoom: f, pan: h } = l.state, d = l.templateDraft;
          return {
            id: s,
            document: l.state.document.id,
            changed: a,
            group: i,
            selection: u,
            zoom: f,
            pan: h,
            layerQuery: l.layerQuery,
            activeDock: l.activeDock,
            addSection: l.addSection,
            templateOpen: l.templateOpen,
            canvas: l.canvasDraft,
            template: d ? { ...d, values: [...d.values] } : void 0
          };
        })
      });
    }, { background: !0 });
    if (n.status !== "applied") throw n.error;
  }
});
function jy() {
  const e = de.serialize();
  return e.active === null && Ot !== null && de.has(Ot) && (e.active = Ot), e;
}
function zn() {
  const e = jy();
  Ml = Ml.then(() => Vp(e)).catch((t) => {
    console.error("could not save the open tabs", t);
  });
}
function Qs() {
  nN();
  const e = de.active;
  if (!e) return;
  const t = e.record;
  Qe(), Bn(), Zi(), py(), Sy(t), S.drag = null, It.close(), Vn(!1), Yt(), Cy(), El++, Rl++, Pl++, Gn.clear();
}
function Cy() {
  const e = N.canvasImage.src;
  N.canvasImage.removeAttribute("src"), delete N.canvasImage.dataset.previewName, e.startsWith("blob:") && URL.revokeObjectURL(e), hd = null, Do = null, Gi();
}
function $o(e) {
  de.activate(e?.id ?? null), e && (Wl(e.id), rn.snapshot().visible && (rn.hide(), Ls === "add-fonts-section" && kn()), N.canvasEmpty.hidden = !0), Ot = null;
  const t = e?.record;
  if (S = t?.state ?? id(null), Ev(S.document), _p(S.project, S.document), js = t?.layerQuery ?? "", Ko = t?.historySnapshot ?? null, Dr = t?.activeDock ?? "layers", t && !Cp) {
    Cp = !0;
    const n = as("view");
    if ((n === "history" || n === "activity" || n === "properties") && (Dr = n), !Xt()) {
      const o = as("drawer");
      o === "closed" ? t.addSection = null : o && Ds.some(([r]) => r === o) && (t.addSection = o);
    }
    N.structure.classList.toggle("dock-closed", as("dock") === "closed"), N.dockToggle.setAttribute("aria-expanded", String(oc())), Il = as("panels") === "hidden";
  }
  if (Yo(), So.setCurrentProject(e?.id ?? null), t && t.addSection !== void 0) {
    if (t.addSection === null) kn();
    else if (t.addSection !== Ls || N.addPanel.classList.contains("collapsed")) {
      const n = Ds.find(([o]) => o === t.addSection);
      n && Zr(n[0], n[2]);
    }
  }
  Jt();
}
async function ea(e) {
  const t = de.active, n = Ot;
  if (e && !de.has(e) && !kd()) return;
  if (t && t.id === e) {
    S.selection = [], Yt(), await Al();
    return;
  }
  if (Qs(), e === null) {
    $o(null), xr(), zn();
    return;
  }
  const o = de.find(e);
  if (o) {
    await zr(o), zn();
    return;
  }
  const { entry: r } = de.open(e, () => cd(e));
  try {
    $o(r), await Al();
  } catch (s) {
    throw de.close(r.id), $o(null), Ot = n, t && de.has(t.id) ? await zr(t).catch(() => xr()) : xr(), s;
  }
  Jt(), zn();
}
async function zr(e) {
  $o(e);
  const t = e.record;
  if (!S.document) {
    await Al(t.templateDraft);
    return;
  }
  try {
    await Ke();
  } catch (n) {
    throw jo(S.document), n;
  }
  await Fn.projectChanged(t.templateDraft), t.addSection === "add-template-section" && rc(t.templateOpen), nc(), Jt(), ve(v("projects.opened", { name: tc(e) }));
}
async function HR(e) {
  const t = de.find(e);
  if (!t) return;
  const n = tc(t), o = de.active === t;
  o && Qs();
  const { next: r } = de.close(e);
  Ot === e && (Ot = de.all[0]?.id ?? null), Oo.forget(e), Jt();
  const s = ql(e);
  o && await Xv(), await s, await Wp(e), o && (r ? await zr(r) : ($o(null), xr())), zn(), ve(v("tabs.closed", { name: n }));
}
async function WR(e) {
  const t = de.find(e);
  if (!t) return;
  const n = de.active === t;
  n && Qs();
  const { next: o } = de.close(e);
  Ot === e && (Ot = de.all[0]?.id ?? null), Oo.forget(e), ql(e), n && (o ? await zr(o) : ($o(null), xr())), Jt(), zn();
}
async function qR(e, t, n) {
  const o = n ? { projects: n.tabs.map((s) => s.id), active: n.active } : nd(t);
  for (const s of o.projects)
    if (!(de.has(s) || e && e.size <= Qn && !e.has(s)))
      try {
        const a = await _r(s), { entry: i } = de.open(s, () => cd(s));
        i.record.state.document = a;
        const l = n?.tabs.find((u) => u.id === s && u.document === a.id);
        if (l && n) {
          i.changed = l.changed, i.group = l.group, i.record.state.selection = l.selection, i.record.state.pan = l.pan, i.record.state.zoom = l.zoom === null ? null : Xa(l.zoom), i.record.layerQuery = l.layerQuery, i.record.activeDock = l.activeDock, i.record.addSection = l.addSection, i.record.templateOpen = l.templateOpen, i.record.canvasDraft = l.canvas, l.template && (i.record.templateDraft = { ...l.template, values: new Map(l.template.values) });
          for (const u of n.runs)
            u.capture?.project !== s || u.capture.document !== a.id || !Array.isArray(u.rows) || (u.rows = u.rows.map((f) => ({ ...f, key: yl().key })), Ir.set(Yi(u.capture), u));
        }
      } catch (a) {
        console.error(`could not restore the tab of ${s}`, a);
      }
  if (de.size === 0) return;
  const r = de.find(o.active) ?? de.all[0];
  try {
    await zr(r);
  } catch (s) {
    Cn("open", s);
  }
  Jt(), zn();
}
function nc() {
  N.renameProject.disabled = !S.project, N.duplicateProject.disabled = !S.project, N.deleteProject.disabled = !S.project, N.reload.disabled = !S.project;
}
async function Al(e = null) {
  try {
    await Ke();
  } catch (t) {
    const n = t instanceof Ze ? t.details : null, o = n && typeof n.pid == "number" ? n.pid : null;
    if (!(t instanceof Ze) || t.code !== "projectLocked" || o === null || !S.project)
      throw t;
    const r = Zs.get(S.project) ?? S.project;
    if (!window.confirm(v("projects.recoverLockConfirm", { pid: o, tab: r }))) throw t;
    await Nb(S.project, o), await Ke(), ve(v("projects.recovered"));
  }
  if (await Fn.projectChanged(e), nc(), Jt(), ve(v("projects.opened", { name: S.document?.name ?? S.project ?? "" })), S.project)
    try {
      const t = await Pb(S.project);
      if (t.reclaimedLock) {
        const { pid: n, host: o } = t.reclaimedLock;
        ve(
          v("projects.reclaimedLock", { pid: n, host: o })
        );
      }
    } catch (t) {
      console.error("could not check for an automatically reclaimed lock", t);
    }
}
N.reload.addEventListener("click", () => {
  Ne("reload", async () => {
    await Ke(), ve(v("projects.refreshed"));
  });
});
N.newProject.addEventListener("click", () => {
  So.setOpen(!1), _v.open();
});
let Ot = null;
async function ky() {
  const e = de.active;
  e && (Qs(), $o(null), Ot = e.id, xr());
}
function jd() {
  if (!de.active) {
    N.canvasEmpty.scrollTop = 0;
    return;
  }
  Qe(), Ne("home", ky);
}
N.home.addEventListener("click", jd);
te("home-logo").addEventListener("click", jd);
N.agents.addEventListener("click", () => {
  jl.open();
});
const Ds = [
  ["add-text-section", "toolbar.textButton", N.addText],
  ["add-shape-section", "toolbar.elementsButton", N.addShape],
  ["add-upload-section", "toolbar.uploadsButton", N.addImage],
  ["add-template-section", "toolbar.templatesButton", N.templatesToggle],
  ["add-fonts-section", "toolbar.fontsButton", N.addFonts]
];
function Ey(e) {
  for (const t of [N.selectTool, N.addText, N.addShape, N.addImage, N.templatesToggle, N.addFonts]) {
    const n = t === e;
    t.classList.toggle("active", n), t.setAttribute("aria-pressed", String(n));
  }
}
let Ls = "add-text-section", Cp = !1, Il = !1;
function Xt() {
  return window.matchMedia("(max-width: 900px)").matches;
}
function oc() {
  return Xt() ? N.structure.classList.contains("mobile-open") : !N.structure.classList.contains("dock-closed");
}
function Nn(e) {
  e && yo(!1, !1), Xt() ? N.structure.classList.toggle("mobile-open", e) : (N.structure.classList.toggle("dock-closed", !e), S.project && Xr("dock", e ? "open" : "closed")), N.dockToggle.setAttribute("aria-expanded", String(oc()));
}
function br() {
  return N.workspace.classList.contains("panels-hidden");
}
function yo(e, t = !0) {
  if (e === br() || e && N.canvas.hidden) return;
  const n = document.activeElement, o = N.templatesPanel, r = n instanceof HTMLElement && [N.addPanel, N.structure, N.inspector, document.getElementById("selection-tools-root"), N.selectTool.closest(".toolrail"), N.positionPopover, o].some((s) => s?.contains(n));
  N.workspace.classList.toggle("panels-hidden", e), S.project && Xr("panels", e ? "hidden" : "shown"), gb(e), e && (Vn(!1), o.classList.contains("open") && (Fn.setOpen(!1), N.openTemplates.hidden = !1), r && (N.canvas.hidden ? N.panelsToggle.getClientRects().length > 0 ? N.panelsToggle : N.home : N.canvas).focus()), t && ve(e ? v("panels.hiddenStatus", { keys: zp("panels.toggle") }) : v("panels.shownStatus"));
}
let fs = null;
function Zr(e = "add-text-section", t = N.addText) {
  yo(!1, !1), Ls = e, S.project && !Xt() && Xr("drawer", e), Lr.setVisible(e === "add-fonts-section");
  const n = document.activeElement;
  n instanceof HTMLButtonElement && !N.addPanel.contains(n) ? fs = n : (N.addPanel.classList.contains("collapsed") || !fs) && (fs = t), N.addPanel.classList.remove("collapsed"), Xt() && Nn(!1);
  const o = Ds.find(([r]) => r === e)?.[1] ?? "toolbar.textButton";
  N.addPanelTitle.dataset.i18n = o, N.addPanelTitle.textContent = v(o);
  for (const [r] of Ds) {
    const s = document.getElementById(r);
    s && (s.hidden = r !== e);
  }
  rc(e === "add-template-section"), N.addPanel.scrollTop = 0, Ey(t);
}
function rc(e = !0) {
  const t = e && Fn.isVisible();
  Fn.setOpen(t), N.openTemplates.hidden = t;
}
function kn() {
  S.project && !Xt() && Xr("drawer", "closed"), Lr.setVisible(!1), N.addPanel.classList.add("collapsed"), Ey(N.selectTool);
}
function UR() {
  const e = fs;
  kn(), fs = null, e && e.isConnected && e.getClientRects().length > 0 ? e.focus() : N.canvas.hidden || N.canvas.focus();
}
N.addPanelClose.addEventListener("click", kn);
N.addText.addEventListener("click", () => Zr("add-text-section", N.addText));
N.addShape.addEventListener("click", () => Zr("add-shape-section", N.addShape));
N.addImage.addEventListener("click", () => Zr("add-upload-section", N.addImage));
N.templatesToggle.addEventListener("click", () => Zr("add-template-section", N.templatesToggle));
N.addFonts.addEventListener("click", () => {
  Ne("fonts", () => Vo());
});
async function Vo(e = !1) {
  Zr("add-fonts-section", N.addFonts), await Lr.reload(), e && Lr.focusInstall();
}
async function KR(e) {
  try {
    return ((await Mp()).packs.mono ?? []).find((n) => e.includes(n));
  } catch {
    return;
  }
}
async function YR(e) {
  const t = await Xb(), n = (e === "caption" ? await KR(t) : void 0) ?? t[0];
  if (!n) {
    ve(v("fonts.noneInstalled"), "error"), await Vo(!0);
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
  }, a = (await wo(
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
    Me(S.document)
  )).created?.[0];
  a && (S.selection = [a]);
  const i = { plain: "text.plain", heading: "text.heading", subheading: "text.subheading", body: "text.body", caption: "text.caption" }[e];
  ve(v("editor.addedText", { preset: v(i) })), await Ke();
  const l = ks();
  l?.type === "text" && $r(l);
}
async function XR(e) {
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
  }, o = e === "line" ? { stroke: { color: Lv, width: Ov } } : { fill: ld }, r = e === "rect" ? { kind: "rect", cornerRadius: 0 } : { kind: e }, a = (await wo(
    S.project,
    {
      op: "create",
      position: { at: "root" },
      transform: n,
      type: "shape",
      shape: r,
      ...o
    },
    Me(S.document)
  )).created?.[0];
  a && (S.selection = [a]);
  const i = { rect: "shapes.rectangle", ellipse: "shapes.ellipse", line: "shapes.line" }[e];
  ve(v("editor.addedShape", { kind: v(i) })), await Ke();
}
async function GR(e) {
  if (!S.project || !S.document) return;
  const t = 320, n = 240, o = {
    x: Math.round((S.document.canvas.width - t) / 2),
    y: Math.round((S.document.canvas.height - n) / 2),
    width: t,
    height: n
  }, s = (await wo(
    S.project,
    {
      op: "create",
      position: { at: "root" },
      transform: o,
      type: "shape",
      shape: { kind: "path", d: e },
      fill: ld
    },
    Me(S.document)
  )).created?.[0];
  s && (S.selection = [s]), ve(v("editor.addedPath")), await Ke();
}
N.addPanel.addEventListener("click", (e) => {
  const t = e.target, o = t.closest("[data-text-preset]")?.dataset.textPreset;
  o && Ne(`add ${o}`, () => YR(o));
  const r = t.closest("[data-shape]")?.dataset.shape;
  (r === "rect" || r === "ellipse" || r === "line") && Ne(`add ${r}`, () => XR(r)), r === "path" && qs("editor.addPathTitle", "editor.pathDataLabel", "editor.addPathButton", (s) => {
    Ne("add path", () => GR(s));
  });
});
N.undo.addEventListener("click", () => {
  Ne("undo", async () => {
    if (!S.project) return;
    const e = await Up(S.project);
    ve(v("status.undoDone", { version: e.version })), await Ke();
  });
});
N.redo.addEventListener("click", () => {
  Ne("redo", async () => {
    if (!S.project) return;
    const e = await _b(S.project);
    ve(v("status.redoDone", { version: e.version })), await Ke();
  });
});
N.exportButton.addEventListener("click", () => Fv.open());
Bb((e) => Dl(
  e,
  e.type === "image/svg+xml" || e.name.toLowerCase().endsWith(".svg") ? "svg" : "image"
));
Vb(JR);
function JR(e) {
  Ne("add asset", async () => {
    if (!S.project || !S.document) return;
    const { width: t, height: n } = rv(e, S.document.canvas), o = {
      x: Math.round((S.document.canvas.width - t) / 2),
      y: Math.round((S.document.canvas.height - n) / 2),
      width: t,
      height: n
    }, r = e.mediaType === "image/svg+xml" ? { op: "create", position: { at: "root" }, transform: o, type: "svg", asset: e.id } : { op: "create", position: { at: "root" }, transform: o, type: "image", asset: e.id, fit: "contain" }, s = await wo(S.project, r, Me(S.document));
    s.created?.length && (S.selection = s.created), ve(v("uploads.addedVersion", { name: Zb(e), version: s.version })), await Ke();
  });
}
function Ry(e, t) {
  return new Promise((n, o) => {
    Et.enqueue({
      label: e,
      coalesceKey: null,
      run: async () => {
        try {
          await t(), n();
        } catch (r) {
          const s = r instanceof Ze ? r.code === "malformedRequest" ? r.message : Us(r) : String(r);
          o(new Error(s));
        }
      },
      onError: (r) => o(r instanceof Error ? r : new Error(String(r)))
    });
  });
}
te("open-generated").addEventListener("click", () => {
  if (!S.project) {
    ve(v("generated.needsProject"), "error");
    return;
  }
  zv.insert((e) => Ry("insert generated layer", async () => {
    if (!S.project || !S.document) return;
    const t = await Hb(S.project, e, Me(S.document));
    S.selection = [t.layer], ve(v("generated.addedVersion", { version: t.version })), await Ke();
  }));
});
function Dl(e, t, n) {
  e && Ne(t === "svg" ? "add vector" : "add image", async () => {
    if (!(!S.project || !S.document)) {
      N.uploadFeedback.textContent = v("uploads.uploading", { name: e.name });
      try {
        const o = await Bl(S.project, e), r = o.asset.mediaType === "image/svg+xml" || t === "svg", { width: s, height: a } = rv(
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
        }, f = await wo(
          S.project,
          u,
          o.version
        );
        f.created?.length && (S.selection = f.created), ve(v("uploads.addedVersion", { name: e.name, version: f.version })), N.uploadFeedback.textContent = v("uploads.added", { name: e.name }), await Ke();
      } catch (o) {
        throw N.uploadFeedback.textContent = v("uploads.failed", { name: e.name }), o;
      }
    }
  });
}
for (const e of ["dragenter", "dragover"])
  N.stageViewport.addEventListener(e, (t) => t.preventDefault());
N.stageViewport.addEventListener("drop", (e) => {
  e.preventDefault();
  const t = e.dataTransfer?.files[0];
  if (!t || !S.document) return;
  const n = N.canvas.getBoundingClientRect();
  if (e.clientX < n.left || e.clientX > n.right || e.clientY < n.top || e.clientY > n.bottom) {
    Dl(t, t.type === "image/svg+xml" ? "svg" : "image");
    return;
  }
  const o = {
    x: (e.clientX - n.left) / n.width * S.document.canvas.width - 150,
    y: (e.clientY - n.top) / n.height * S.document.canvas.height - 100
  };
  Dl(t, t.type === "image/svg+xml" ? "svg" : "image", o);
});
function Co(e) {
  Dr = e, S.project && Xr("view", e), Ft();
}
N.historyShortcut.addEventListener("click", () => Co("history"));
N.dockToggle.addEventListener("click", () => {
  const e = !oc();
  Nn(e), e && (Xt() && kn(), N.layersTab.focus());
});
N.selectTool.addEventListener("click", () => {
  S.document && (kn(), Fn.setOpen(!1), Xt() && Nn(!1), N.canvas.focus());
});
N.positionClose.addEventListener("click", () => Vn(!1));
N.positionPopover.addEventListener("click", (e) => {
  const t = e.target.closest(
    "[data-canvas-anchor], [data-layout]"
  ), n = t?.dataset.canvasAnchor;
  if (n && !t.disabled && S.selection.length > 0 && S.document) {
    const a = Js(), i = uy(a);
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
    const f = [], h = u.horizontal === "left" ? 0 : u.horizontal === "right" ? S.document.canvas.width - i.width : (S.document.canvas.width - i.width) / 2, d = u.vertical === "top" ? 0 : u.vertical === "bottom" ? S.document.canvas.height - i.height : (S.document.canvas.height - i.height) / 2;
    for (const m of qt())
      f.push({ op: "move", id: m.id, dx: h - i.x, dy: d - i.y });
    Vn(!1), NR(`place layer ${t.title.toLowerCase()}`, f);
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
  s && (Vn(!1), me("arrange layers", s));
});
document.addEventListener("pointerdown", (e) => {
  const t = e.target;
  ai() && !N.positionPopover.contains(t) && !N.inspector.contains(t) && Vn(!1), It.isOpen() && !N.contextMenu.contains(t) && It.close();
});
N.openTemplates.addEventListener("click", () => {
  if (!Fn.isVisible()) {
    ve(v("editor.noSlotsHint")), kn(), Co("properties"), Nn(!0);
    return;
  }
  rc(!0), N.templatesPanel.scrollIntoView({ block: "nearest" });
});
N.templatesClose.addEventListener("click", () => rc(!1));
N.zoomOut.addEventListener("click", () => Jr(Xs() / 1.2));
N.zoomIn.addEventListener("click", () => Jr(Xs() * 1.2));
N.zoomValue.addEventListener("click", () => Jr(null));
N.zoom100.addEventListener("click", () => Jr(1));
N.zoomFit.addEventListener("click", () => Jr(null));
N.panelsToggle.addEventListener("click", () => yo(!br()));
N.editCanvas.addEventListener("click", () => {
  It.close(), S.selection = [], Ft(), mt(), ht(), Co("properties"), yo(!1, !1), Nn(!0);
});
N.stageViewport.addEventListener("wheel", (e) => {
  if (!(e.ctrlKey || e.metaKey) || (e.preventDefault(), S.drag || N.overlay.querySelector(".selection-marquee"))) return;
  const t = e.deltaMode === WheelEvent.DOM_DELTA_LINE ? e.deltaY * 16 : e.deltaMode === WheelEvent.DOM_DELTA_PAGE ? e.deltaY * N.stageViewport.clientHeight : e.deltaY, n = Math.exp(-t * Math.log(1.1) / 100);
  zR(n, e.clientX, e.clientY);
}, { passive: !1 });
N.stageViewport.addEventListener("scroll", () => {
  !S.document || N.canvas.hidden || !Zi() || (Kt && (Kt.stale = !0), _n());
}, { passive: !0 });
function Ny() {
  N.structure.classList.remove("mobile-open"), Xt() && (Lr.setVisible(!1), N.addPanel.classList.add("collapsed")), N.dockToggle.setAttribute("aria-expanded", String(oc()));
}
const ZR = new MutationObserver(Qi);
for (const e of [N.workspace, N.addPanel, N.structure])
  ZR.observe(e, { attributes: !0, attributeFilter: ["class"] });
const Hc = N.statusChromeRoot.querySelector(".notice-stack");
Hc && new ResizeObserver(() => {
  const e = Hc.offsetHeight;
  N.workspace.style.setProperty("--notice-height", `${e}px`), N.workspace.toggleAttribute("data-notice", e > 0), Qi();
}).observe(Hc);
window.addEventListener("resize", () => {
  Qi(), Ny();
});
const QR = new ResizeObserver(Qi);
QR.observe(N.stageViewport);
Ny();
let Fr = !1, dr = null, Cd = !1, Py = !1, wr = null;
window.addEventListener("keydown", (e) => {
  ["Shift", "Control", "Alt", "Meta"].includes(e.key) || (Cd = !0);
}, { capture: !0 });
window.addEventListener("pointerdown", () => {
  Cd = !1;
}, { capture: !0 });
window.addEventListener("focusin", () => {
  Py = Cd;
}, { capture: !0 });
N.stageViewport.addEventListener("pointermove", (e) => {
  e.pointerType !== "touch" && (wr = { x: e.clientX, y: e.clientY });
}, { passive: !0 });
N.stageViewport.addEventListener("pointerleave", () => {
  wr = null;
});
N.canvas.addEventListener("blur", () => {
  delete N.canvas.dataset.pointerFocus;
});
function eN() {
  if (!wr) return !1;
  const e = document.elementFromPoint(wr.x, wr.y);
  return e !== null && N.stageViewport.contains(e);
}
function tN(e) {
  e.pointerType !== "touch" && (wr = { x: e.clientX, y: e.clientY }), !(!S.document || N.canvas.hidden) && (ni(e.target) || (N.canvas.dataset.pointerFocus = "", document.activeElement !== N.canvas && N.canvas.focus({ preventScroll: !0 })));
}
window.addEventListener("keyup", (e) => {
  ly(e) || e.code === "Space" && (Fr && e.preventDefault(), Fr = !1, N.stageViewport.classList.remove("pan-ready"));
});
window.addEventListener("blur", () => {
  Fr = !1, N.stageViewport.classList.remove("pan-ready"), dr?.();
});
N.stageViewport.addEventListener("pointerdown", (e) => {
  if (tN(e), e.button !== 1 && !(Fr && e.button === 0)) {
    Bn();
    return;
  }
  e.preventDefault(), e.stopPropagation(), dr?.();
  let t = { x: e.clientX, y: e.clientY };
  N.stageViewport.classList.add("panning");
  const n = (s) => {
    s.pointerId === e.pointerId && (FR(s.clientX - t.x, s.clientY - t.y), t = { x: s.clientX, y: s.clientY });
  }, o = () => {
    window.removeEventListener("pointermove", n), window.removeEventListener("pointerup", r), window.removeEventListener("pointercancel", r), window.removeEventListener("blur", o), N.stageViewport.classList.remove("panning"), dr === o && (dr = null), Kt && (Bn(), _n());
  }, r = (s) => {
    s.pointerId === e.pointerId && o();
  };
  dr = o, window.addEventListener("pointermove", n), window.addEventListener("pointerup", r), window.addEventListener("pointercancel", r), window.addEventListener("blur", o, { once: !0 });
}, { capture: !0 });
const nN = $k(
  N.stage,
  N.overlay,
  () => !!(S.document && !S.drag && !Ct && !S.editingText && !Fr && !dr && !It.isOpen() && !ai()),
  (e, t) => {
    !e.length && !S.selection.length || (S.selection = t ? [.../* @__PURE__ */ new Set([...S.selection, ...e])] : e, Ft(), ht(), mt());
  }
), oN = 'button, a[href], summary, [role="button"], [role="link"], [role="menuitem"], [role="option"], [role="tab"], [role="treeitem"]', Ty = 'dialog, [role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"]';
function rN(e) {
  if (!S.document || N.canvas.hidden || S.editingText || ot.isOpen() || It.isOpen()) return !1;
  const t = e instanceof Element ? e : null;
  return !t || t === document.body || t === document.documentElement ? !0 : ni(t) || t.closest(Ty) ? !1 : t === N.canvas || !Py && eN() ? !0 : N.stageViewport.contains(t) && !t.closest(oN);
}
function ni(e) {
  const t = e;
  return t ? t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable : !1;
}
function My() {
  if (S.drag || Ct || S.editingText || ot.isOpen() || vr.isOpen()) return;
  const e = [], t = (s, a, i, l = "commands.actions") => {
    const u = Dp.find((f) => f.label === s);
    e.push({
      id: s,
      label: v(s),
      group: v(l),
      icon: a,
      run: i,
      hint: u ? zp(u.id) : void 0
    });
  };
  t("projects.newButton", "ph-plus", () => N.newProject.click()), t("settings.openButton", "ph-gear-six", () => N.settings.click()), t("shortcuts.title", "ph-keyboard", vr.shortcuts), t("agents.dialogTitle", "ph-plugs-connected", () => N.agents.click()), t("fonts.openTools", "ph-text-aa", () => {
    Ne("fonts", () => Vo());
  });
  const n = S.document;
  if (n) {
    t("home.button", "ph-house", jd), t("export.openButton", "ph-export", () => N.exportButton.click()), t("projects.reloadButton", "ph-arrows-clockwise", () => N.reload.click()), N.undo.disabled || t("history.undo", "ph-arrow-counter-clockwise", () => N.undo.click()), N.redo.disabled || t("history.redo", "ph-arrow-clockwise", () => N.redo.click()), t("shortcuts.panelsToggle", "ph-sidebar", () => N.panelsToggle.click()), t("editor.canvasSizeBackground", "ph-frame-corners", () => N.editCanvas.click());
    for (const [s, a] of [
      ["properties", "properties.tab"],
      ["layers", "layers.tab"],
      ["history", "history.tab"],
      ["activity", "activity.tab"]
    ])
      t(a, "ph-sidebar-simple", () => {
        Xt() && kn(), Nn(!0), Co(s);
      });
    for (const [, s, a] of Ds)
      a !== N.addFonts && t(s, "ph-plus", () => a.click());
    for (const s of Sd(qt()))
      s.kind === "item" && !s.disabled && t(s.key, s.icon, s.run, "editor.selectionTools");
    t("canvas.zoomFitButton", "ph-corners-out", () => N.zoomFit.click(), "canvas.zoomLabel");
    for (const s of [25, 50, 100, 200, 400, 800])
      e.push({
        id: `zoom-${s}`,
        group: v("canvas.zoomLabel"),
        label: `${s}%`,
        icon: "ph-magnifying-glass",
        run: () => Jr(s / 100)
      });
  }
  for (const s of de.all)
    e.push({
      id: `tab-${s.id}`,
      group: v("commands.open"),
      label: tc(s),
      icon: "ph-tabs",
      keywords: s.id,
      run: () => {
        s !== de.active && ti(s.id);
      }
    });
  for (const s of wy) {
    const a = s.name || s.id;
    de.has(s.id) || e.push({
      id: `project-${s.id}`,
      group: v("projects.recentLabel"),
      label: a,
      keywords: s.id,
      icon: "ph-folder-open",
      run: () => ti(s.id)
    }), s.isTemplate && e.push({
      id: `template-${s.id}`,
      group: v("home.useTemplate"),
      label: a,
      keywords: s.id,
      icon: "ph-copy",
      run: () => Ed(s.id, a)
    });
  }
  if (n)
    for (const [s, { layer: a }] of Ve(De(n)).entries())
      e.push({
        id: `layer-${a.id}`,
        group: v("layers.tab"),
        icon: "ph-stack",
        label: $y(a, s),
        keywords: a.type === "text" ? a.text.slice(0, 160) : a.type,
        run: () => {
          S.document?.id === n.id && zy(a.id);
        }
      });
  const o = ks(), r = o?.type === "text" && rt(o);
  for (const s of oo.families)
    e.push({
      id: `font-${s}`,
      group: v(r ? "commands.font" : "commands.browseFont"),
      label: s,
      icon: "ph-text-aa",
      run: () => {
        r && o === ks() && rt(o) ? o.fontFamily !== s && me("change font", { op: "update", id: o.id, fontFamily: s }) : Ne("fonts", async () => {
          await Vo();
          const a = document.querySelector(`#font-list [data-family="${CSS.escape(s)}"]`);
          a && (a.tabIndex = -1, a.focus());
        });
      }
    });
  It.close(), Vn(!1), vr.open(e);
}
te("command-palette").addEventListener("click", My);
window.addEventListener("keydown", (e) => {
  if (vr.isOpen() || gn.busy() || e.isComposing || e.defaultPrevented) return;
  const t = (u) => Id(u, e).length > 0, n = e.target instanceof Element && e.target.closest(Ty);
  if (!n && !ot.isOpen() && !S.editingText && !S.drag && !Ct && (t("commands") || t("shortcuts") && !ni(e.target))) {
    e.preventDefault(), t("commands") ? My() : vr.shortcuts();
    return;
  }
  if (!S.project && e.key !== "Escape" || n && !ot.isOpen() && !It.isOpen() || ly(e)) return;
  if (e.key === "Escape" && Ct) {
    e.preventDefault(), Qe();
    return;
  }
  const o = Id("panels.toggle", e);
  if (o.includes("global")) {
    e.preventDefault(), yo(!br());
    return;
  }
  if (ni(e.target)) return;
  if (o.includes("canvas") && e.target === N.canvas && !N.canvas.hidden && !S.editingText && !ot.isOpen() && !It.isOpen() && !N.templatesPanel.classList.contains("open") && !(document.activeElement instanceof Element && document.activeElement.closest("[data-resize-handle], .rotation-handle"))) {
    e.preventDefault(), yo(!br());
    return;
  }
  if (e.target instanceof Element && e.target.closest("button[data-text-align]") && (e.key === "Enter" || e.code === "Space")) return;
  if (e.code === "Space") {
    if (!rN(e.target)) return;
    Fr = !0, N.stageViewport.classList.add("pan-ready"), e.preventDefault();
    return;
  }
  if (t("undo") || t("redo")) {
    e.preventDefault(), (e.shiftKey ? N.redo : N.undo).click();
    return;
  }
  if (t("copy")) {
    e.preventDefault(), ei();
    return;
  }
  if (t("cut")) {
    e.preventDefault(), qt().every(rt) && ei() && As("cut layers");
    return;
  }
  if (t("paste")) {
    e.preventDefault(), by();
    return;
  }
  if (t("duplicate")) {
    e.preventDefault();
    const u = qt();
    u.length && u.every(rt) && kt("duplicate", u.map((f) => ({ op: "duplicate", id: f.id })));
    return;
  }
  if (t("group") || t("ungroup")) {
    e.preventDefault();
    const u = qt();
    if (e.shiftKey) {
      const f = u.length === 1 && u[0]?.type === "group" ? u[0] : null;
      f && me("ungroup", { op: "ungroup", id: f.id });
    } else u.length > 1 && u.every(rt) && me("group", { op: "group", ids: u.map((f) => f.id) });
    return;
  }
  if (t("context")) {
    e.preventDefault();
    const u = N.canvas.getBoundingClientRect();
    Is(u.left + u.width / 2, u.top + u.height / 2);
    return;
  }
  if (e.key === "Escape") {
    if (It.isOpen()) {
      It.close(), N.canvas.focus();
      return;
    }
    if (ot.isOpen()) {
      ot.close();
      return;
    }
    if (!N.addPanel.classList.contains("collapsed") && !br()) {
      e.preventDefault(), UR();
      return;
    }
    S.selection = [], It.close(), Vn(!1), Ft(), mt(), ht();
    return;
  }
  const r = ks(), s = qt();
  if (t("edit") && r?.type === "text" && rt(r)) {
    e.preventDefault(), $r(r);
    return;
  }
  if (s.length === 0 || s.some((u) => !rt(u))) return;
  if (t("delete")) {
    e.preventDefault(), As();
    return;
  }
  const a = e.shiftKey ? 10 : 1, l = {
    ArrowLeft: [-a, 0],
    ArrowRight: [a, 0],
    ArrowUp: [0, -a],
    ArrowDown: [0, a]
  }[e.key];
  l && (t("nudge") || t("nudgeLarge")) && (e.preventDefault(), kt("nudge selection", s.map((u) => ({
    op: "move",
    id: u.id,
    dx: l[0],
    dy: l[1]
  }))));
});
function xr() {
  Qe(), yo(!1, !1), Hl(null), N.canvas.hidden = !0, N.canvasControlsRoot.hidden = !0, N.canvasHints.hidden = !0, py(), DR(), Cy(), Ls === "add-fonts-section" && kn(), Fn.setOpen(!1), N.canvasEmpty.hidden = !1, rn.show(), nc(), N.undo.disabled = !0, N.redo.disabled = !0, N.version.textContent = "–", Ft(), mt(), ht();
}
function kd() {
  return de.size < Ar ? !0 : (ve(v("home.tabLimit", { max: Ar }), "error"), !1);
}
async function Ay(e) {
  try {
    return await sc(e), !0;
  } catch (t) {
    const n = t instanceof Ze ? Us(t) : String(t);
    return ve(v("home.createdClosed", { id: e, error: n }), "error"), rn.refresh(), !1;
  }
}
async function Iy(e, t) {
  try {
    await Promise.all([ds.pause(e), Oo.pause(e), ql(e), Xv()]);
    const n = await t();
    return ds.forget(e), Oo.forget(e), rn.forget(e), Zs.delete(e), n;
  } catch (n) {
    throw Wl(e), ds.resume(e), Oo.resume(e), n;
  }
}
function Dy(e, t) {
  qs("projects.renameTitle", "common.name", "projects.rename", (n) => {
    Ne("rename project", async () => {
      const o = await Iy(e, () => Gb(e, n));
      ve(v("projects.renamed", { oldName: t ?? e, newName: n }));
      const r = de.find(e);
      r && de.rename(e, o.project) && (r.record.state.project = o.project, Ot === e && (Ot = o.project), Wl(o.project), zn()), await sc(), r && de.active === r && (So.setCurrentProject(o.project), await Ke()), Jt();
    });
  });
}
function Ed(e, t) {
  qs("projects.duplicateTitle", "common.name", "projects.duplicate", (n) => {
    Ne("copy project", async () => {
      if (!kd()) return;
      const o = await Sb(e, n);
      await Ay(o.id) && ve(v("projects.duplicated", { name: t ?? e, newName: o.id }));
    });
  });
}
function Ly(e, t) {
  const n = t && t !== e ? `${t} (${e})` : e, o = v("projects.deleteConfirm", { name: n });
  window.confirm(o) && Ne("delete project", async () => {
    await Iy(e, () => Qb(e)), await WR(e), ve(v("projects.deleted", { name: n })), await sc();
  });
}
N.renameProject.addEventListener("click", () => {
  const e = S.project;
  e && (ot.isOpen() && ot.close(), Dy(e, S.document?.name ?? null));
});
N.duplicateProject.addEventListener("click", () => {
  const e = S.project;
  e && (ot.isOpen() && ot.close(), Ed(e, S.document?.name ?? null));
});
N.deleteProject.addEventListener("click", () => {
  const e = S.project;
  e && (ot.isOpen() && ot.close(), Ly(e, S.document?.name ?? null));
});
function oi(e = Qn + 1) {
  return si("", e, { sort: "modified" });
}
async function Oy() {
  try {
    So.setPageSets(await Tb());
  } catch (e) {
    console.error("could not read the page sets", e);
  }
}
async function sc(e, t = !1) {
  e && (N.search.value = "");
  const n = N.search.value.trim(), o = await (n ? si(n) : oi());
  Rd(o.projects, n, o.unreadable), t || (Oy(), e ? await ea(e) : await rn.refresh(n ? void 0 : o));
}
function Rd(e, t, n = []) {
  Fy = ad({ projects: [...e], unreadable: [...n] }), t || (wy = e);
  for (const o of e) o.name && Zs.set(o.id, o.name);
  So.setProjects(e, t, S.project, n);
}
let ri = [], Mn = [], ac = !1, Ia = 0, Ll = !1;
function $y(e, t) {
  if (e.name) return e.name;
  const n = Vl(e), o = n === "rect" ? "shapes.rectangle" : n === "ellipse" ? "shapes.ellipse" : n === "path" ? "shapes.path" : n === "line" ? "shapes.line" : e.type === "text" ? "toolbar.textButton" : "editor.layerGeneric";
  return `${v(o)} ${we(t + 1)}`;
}
function kp(e) {
  const t = /* @__PURE__ */ new Map();
  for (const [n, { layer: o }] of Ve(De(e)).entries())
    t.set(o.id, $y(o, n));
  return t;
}
function Yo() {
  const e = S.document, t = /* @__PURE__ */ new Map();
  function n(o) {
    const r = de.find(o.project)?.record.state.document;
    if (!(!r || r.id !== o.documentId))
      return t.has(r) || t.set(r, kp(r)), t.get(r);
  }
  jb({
    agents: ri,
    polling: ac,
    workspace: fk(Mn, Zs, e ? void 0 : n),
    project: e && S.project ? pk(Mn, S.project, e.id, Ko, kp(e)) : []
  });
}
function Ol(e) {
  ri = e, Kc(e.length);
}
async function Ep(e) {
  return S.project !== e.project && await ea(e.project), S.project !== e.project ? !1 : !S.document || S.document.id !== e.documentId ? (ve(v("activity.layerMissing"), "error"), !1) : !0;
}
function zy(e) {
  const t = S.document && Wb(S.document, e);
  if (!t) {
    ve(v("activity.layerMissing"), "error");
    return;
  }
  S.selection = [e], mt(), ht(), Ft(), Xt() && Nn(!1), Bn();
  const n = Xs(), o = Ks();
  S.pan = {
    x: (N.stageViewport.clientWidth + o.left - o.right) / 2 - (t.x + t.width / 2) * n,
    y: (N.stageViewport.clientHeight + o.top - o.bottom) / 2 - (t.y + t.height / 2) * n
  }, bd(S.pan), _n(), N.canvas.focus({ preventScroll: !0 });
}
ub({
  open() {
    if (!S.project) {
      qb();
      return;
    }
    Xt() && kn(), Nn(!0), Co("activity"), document.getElementById("activity-tab")?.focus();
  },
  focus(e) {
    Ne("focus layer", async () => {
      !e.canFocus || !e.layerId || !await Ep(e) || zy(e.layerId);
    });
  },
  undo(e) {
    Ne("undo agent step", async () => {
      if (!(!e.canUndo || !await Ep(e))) {
        try {
          const t = await Up(e.project, {
            agentTransaction: e.transaction,
            expectedVersion: e.version
          });
          ve(v("status.undoDone", { version: t.version }));
        } catch (t) {
          if (t instanceof Ze && (t.code === "agentStepChanged" || t.code === "versionConflict")) {
            await Ke(), Nd(), ve(v("activity.agentStepChanged"), "error");
            return;
          }
          throw t;
        }
        await Ke();
      }
    });
  }
});
async function Nd() {
  const e = ++Ia, t = Mn, n = ri;
  try {
    const o = await Ub();
    if (e !== Ia || o.type !== "snapshot") return;
    n === ri && Ol(o.agents);
    const r = Mn;
    Mn = dk(o.activity, t, r);
    for (const { id: s, record: a } of de.all) {
      const i = Mn.find((l) => l.project === s && l.documentId === a.state.document?.id);
      i && !r.some((l) => l.transaction === i.transaction && l.project === s) && so(!1, { project: s, documentId: i.documentId, edit: i });
    }
    Yo();
  } catch {
    e === Ia && ac && _y();
  }
}
function sN(e) {
  switch (e.type) {
    case "agents":
      Ol(e.agents), Jb(e.agents);
      return;
    case "snapshot":
      Ia++, Ol(e.agents), Mn = e.activity.slice().reverse(), so(Ll), Ll = !0;
      break;
    case "project": {
      const t = e.activity;
      Mn = uk(Mn, t);
      const n = S.project === t.project && fo();
      if (so(!1, { project: t.project, documentId: t.documentId, edit: t }), n) return;
      break;
    }
    case "assets":
      so(!1, e);
      break;
    case "workspace":
      Nd(), so(!0);
      return;
  }
  Yo();
}
let Fy = "", Rp = !0;
async function _y() {
  if (Rp)
    try {
      const { count: e } = await Kb();
      (!Ll || ac) && Kc(e);
    } catch (e) {
      e instanceof Ze && e.code.startsWith("http4") && (Rp = !1, Kc(null));
    }
}
let An = null;
function aN(e) {
  return e instanceof HTMLInputElement || e instanceof HTMLTextAreaElement || e instanceof HTMLElement && e.isContentEditable;
}
document.addEventListener("input", (e) => {
  e.target === N.search || e.target instanceof Node && N.canvasEmpty.contains(e.target) || aN(e.target) && (An = e.target);
}, !0);
document.addEventListener("change", (e) => {
  e.target === An && (An = null);
}, !0);
document.addEventListener("focusout", (e) => {
  e.target === An && (An = null);
}, !0);
function iN() {
  return An instanceof Node && !An.isConnected && (An = null), An !== null;
}
function By() {
  return document.visibilityState === "visible" && !gn.busy() && !vr.isOpen() && !document.querySelector("[data-scrubbing]") && !S.drag && !Ct && !Kt && !S.editingText && !iN() && Cs() && !document.body.classList.contains("stopped");
}
function fo() {
  return !Iv && By();
}
const Dt = /* @__PURE__ */ new Map();
let ta = !1, $l = 0, zl, Fl = !1, os = 0;
function so(e, t) {
  if (Cs()) {
    if (e)
      for (const { id: n, record: o } of de.all) {
        const r = o.state.document;
        r && !Dt.has(n) && Dt.set(n, { project: n, documentId: r.id });
      }
    t && de.has(t.project) && Dt.set(t.project, t), (!t || t.project !== S.project) && (ta = !0, $l++), ic();
  }
}
function ic(e = 0) {
  Fl || document.visibilityState !== "visible" || !Cs() || !ta && !Dt.size || (window.clearTimeout(zl), !e && fo() ? uN() : zl = window.setTimeout(() => ic(), e || 100));
}
document.addEventListener("visibilitychange", () => {
  !S.project && document.visibilityState === "visible" ? so(!1) : ic();
});
async function cN(e) {
  const { project: t, documentId: n, edit: o } = e, r = de.find(t), s = r?.record.state.document;
  if (!r || !s || n !== s.id) return;
  const a = r === de.active, i = a ? Ko : r.record.historySnapshot;
  if (o && o.transaction === i?.entries.at(-1)?.transaction && o.version === Me(s)) return;
  const l = await Et.outcome(a ? "follow" : "follow tab", async () => {
    const u = await _r(t);
    if (de.find(t) !== r || u.id !== n) return;
    if (!By() || Et.size) {
      Dt.get(t) === e && Dt.set(t, { ...e });
      return;
    }
    const f = Me(s) === Me(u) && JSON.stringify(s) === JSON.stringify(u);
    if (r === de.active)
      f ? Uv() : jo(u, !0), o?.actor.kind === "agent" && o.version === Me(u) && vb([...o.created, ...o.changed], o.actor.detail ?? null, f ? s : u);
    else {
      if (f) return;
      const h = r.record;
      h.state.document = u, h.thumbnailRevision++;
      const d = new Set(Ve(De(u)).map(({ layer: m }) => m.id));
      h.state.selection = h.state.selection.filter((m) => d.has(m)), h.historySnapshot = null, de.markChanged(t), S.project || Yo(), Jt();
    }
  }, { background: !0 });
  if (l.status === "refused") {
    const u = l.error;
    if (u instanceof Ze && u.code === "noSuchProject") {
      ta = !0;
      return;
    }
    throw u;
  }
}
async function lN() {
  const e = $l, t = N.search.value.trim(), n = await oi();
  if (!fo()) return;
  if (rn.refresh(n, !0), !N.projectMenu.parentElement.hasAttribute("data-open")) {
    const s = t ? await si(t) : n;
    if (!fo() || t !== N.search.value.trim()) return;
    ad(s) !== Fy && Rd(s.projects, t, s.unreadable);
  }
  let o = n.projects, r = Qn + 1;
  for (; o.length === r && de.all.some((s) => !o.some((a) => a.id === s.id)); )
    if (r *= 2, o = (await oi(r)).projects, !fo()) return;
  for (const { id: s, record: a } of de.all) {
    const i = a.state.document, l = o.find((u) => u.id === s);
    i && l && l.documentId === i.id && l.version !== Me(i) && !Dt.has(s) && Dt.set(s, { project: s, documentId: i.id });
  }
  e === $l && (ta = !1);
}
async function uN() {
  Fl = !0;
  try {
    const e = S.project && Dt.get(S.project), t = [...Dt.values()];
    e && t.sort((n, o) => +(o === e) - +(n === e));
    for (const n of t) {
      if (!fo()) break;
      Dt.get(n.project) === n && (await cN(n), Dt.get(n.project) === n && fo() && Dt.delete(n.project));
    }
    ta && fo() && await lN(), os = 0;
  } catch {
    os = Math.min(5e3, os ? os * 2 : 300);
  } finally {
    Fl = !1, ic(os);
  }
}
const dN = hk({
  receive: sN,
  polling(e) {
    ac = e, Yo();
  },
  poll() {
    document.visibilityState === "visible" && (Nd(), so(!1));
  }
});
N.shutdown.addEventListener("click", () => {
  window.confirm(v("projects.stopConfirm")) && Ne("stop", async () => {
    await Yb(), dN(), window.clearTimeout(zl), N.shutdown.disabled = !0, document.body.classList.add("stopped"), ve(v("app.stopped"));
  });
});
Ne("start", async () => {
  const [e, t] = await Promise.all([X1, Y1]), n = nd(t).projects.length === 0 ? requestAnimationFrame(() => rn.showLoading()) : null, o = await K1;
  n !== null && cancelAnimationFrame(n), N.shutdown.hidden = !e.canShutdown, Rs = Zk(e.version), te("setting-version").textContent = e.version, te("setting-executable").textContent = e.executable ?? "—";
  const r = Oy();
  _y(), Hv();
  const s = "error" in o ? null : o;
  s && Rd(s.projects, "", s.unreadable);
  const a = await TE();
  await qR(s ? new Set(s.projects.map((i) => i.id)) : null, t, a?.view), a?.view.home && de.active && await ky(), de.active || (Jt(), nc(), "error" in o ? rn.showError(o.error) : rn.show(o)), await Promise.all([r, aR]), a ? a.view.tabs.some((i) => de.find(i.id)?.record.state.document?.id !== i.document) ? ve(v("updates.partial"), "error") : (yv(), ve(
    v(a.rolledBack ? "updates.restored" : "updates.completed", { version: e.version }),
    a.rolledBack ? "error" : "info"
  )) : ve(v("status.ready", { version: e.version }));
});
