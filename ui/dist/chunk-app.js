import { m as xp, i as Dl, c as sn, u as ze, O as xr, a as Sp, g as vo, b as jp, d as Na, A as Ze, s as Oy, v as Me, e as zc, f as $y, h as Is, j as Fc, k as zy, l as Cp, n as Fy, o as jd, p as _y, r as By, q as Vy, C as kp, t as fa, w as Ep, x as Hy, y as Ll, z as qy, B as Wy, D as Sr, E as Uy, S as Rp, F as Cd, G as kd, H as Np, I as Ve, J as De, K as us, L as Pa, M as Ky, N as Gy, P as Ed, Q as Xy, R as Ol, T as Yy, U as Pp, V as ss, W as _c, X as Qa, Y as Jy, Z as Tp, _ as Zy, $ as Qy, a0 as eb, a1 as tb, a2 as nb, a3 as ei, a4 as Rd, a5 as ob, a6 as rb, a7 as sb, a8 as ab, a9 as ib, aa as cb, ab as lb, ac as Mp, ad as Fr, ae as ub, af as db, ag as fb, ah as Ap, ai as pb, aj as mb, ak as hb, al as Ip, am as $l, an as gb, ao as zl, ap as vb, aq as yb, ar as bb, as as wb, at as ds, au as Dp, av as xb, aw as Sb, ax as Lp, ay as jb, az as Op, aA as Cb, aB as Fl, aC as $p, aD as kb, aE as Eb, aF as zp, aG as Rb, aH as Nb, aI as Pb, aJ as Nd, aK as Pd, aL as yo, aM as Tb, aN as Mb, aO as Ab, aP as Fp, aQ as Ib, aR as Db, aS as Lb, aT as Ob, aU as $b, aV as zb, aW as Fb, aX as _b, aY as Bc, aZ as Bb, a_ as Vb, a$ as Hb, b0 as qb, b1 as Wb, b2 as Ub } from "./chunk-main.js";
import { z as Ta, r as p, C as Kb, D as uo, q as jr, t as hn, R as Gn, M as Gb, E as Xb, f as ue, u as Q, v as _l, w as Cn, F as Bl, j as c, B as se, H as _p, a as Pe, c as Fe, n as Oe, x as Cr, d as yn, b as _r, I as Bp, l as wt, J as Dt, P as oo, p as ti, K as Vp, N as Yb, O as Jb, Q as Zb, S as Vl, V as Hl, U as Ot, W as bo, g as it, h as Ue, X as Ma, Y as Bo, Z as Br, e as Hp, _ as Qb, A as gn, $ as pa, L as qp, m as He, i as Te, T as Z, k as ie, G as je, a0 as ew, y as ql } from "./chunk-mantine-root.js";
import { a as Ge, u as Et, C as ni, I as $t, b as tw, d as nw, c as Ft, r as Td, T as Md, S as ve } from "./chunk-Title.js";
import { t as y, formatNumber as Ce, formatCount as St, getLocale as Vr, setLocale as ow } from "./i18n.js";
function Aa(e, t) {
  return (n) => {
    if (typeof n != "string" || n.trim().length === 0) throw new Error(t);
    return `${e}-${n}`;
  };
}
function kr(e, t) {
  let n = e;
  for (; (n = n.parentElement) && !n.matches(t); ) ;
  return n;
}
function Ad(e, t, n) {
  for (let o = e - 1; o >= 0; o -= 1) if (!t[o].disabled) return o;
  if (n) {
    for (let o = t.length - 1; o > -1; o -= 1) if (!t[o].disabled) return o;
  }
  return e;
}
function Id(e, t, n) {
  for (let o = e + 1; o < t.length; o += 1) if (!t[o].disabled) return o;
  if (n) {
    for (let o = 0; o < t.length; o += 1) if (!t[o].disabled) return o;
  }
  return e;
}
function rw(e, t, n) {
  return kr(e, n) === kr(t, n);
}
function Ds({ parentSelector: e, siblingSelector: t, onKeyDown: n, loop: o = !0, activateOnFocus: r = !1, dir: s = "rtl", orientation: a }) {
  return (i) => {
    n?.(i);
    const l = Array.from(kr(i.currentTarget, e)?.querySelectorAll(t) || []).filter((g) => rw(i.currentTarget, g, e)), u = l.findIndex((g) => i.currentTarget === g), f = Id(u, l, o), m = Ad(u, l, o), d = s === "rtl" ? m : f, h = s === "rtl" ? f : m;
    switch (i.key) {
      case "ArrowRight":
        a === "horizontal" && (i.stopPropagation(), i.preventDefault(), l[d].focus(), r && l[d].click());
        break;
      case "ArrowLeft":
        a === "horizontal" && (i.stopPropagation(), i.preventDefault(), l[h].focus(), r && l[h].click());
        break;
      case "ArrowUp":
        a === "vertical" && (i.stopPropagation(), i.preventDefault(), l[m].focus(), r && l[m].click());
        break;
      case "ArrowDown":
        a === "vertical" && (i.stopPropagation(), i.preventDefault(), l[f].focus(), r && l[f].click());
        break;
      case "Home":
        i.stopPropagation(), i.preventDefault(), l[Id(-1, l, !1)]?.focus();
        break;
      case "End":
        i.stopPropagation(), i.preventDefault(), l[Ad(l.length, l, !1)]?.focus();
    }
  };
}
const Ia = () => {
};
function sw(e, t = { active: !0 }) {
  return typeof e != "function" || !t.active ? t.onKeyDown || Ia : (n) => {
    n.key === "Escape" && (e(n), t.onTrigger?.());
  };
}
function qe(e, t) {
  return (n) => {
    e?.(n), t?.(n);
  };
}
function aw(e, t) {
  return e in t ? Ta(t[e]) : Ta(e);
}
function iw(e, t) {
  const n = e.map((o) => ({
    value: o,
    px: aw(o, t)
  }));
  return n.sort((o, r) => o.px - r.px), n;
}
function dr(e) {
  return typeof e == "object" && e !== null ? "base" in e ? e.base : void 0 : e;
}
function cw(e, t, n) {
  return n ? Array.from(kr(n, t)?.querySelectorAll(e) || []).findIndex((o) => o === n) : null;
}
function ro(e, t, n) {
  return t === void 0 && n === void 0 ? e : t !== void 0 && n === void 0 ? Math.max(e, t) : Math.min(t === void 0 && n !== void 0 ? e : Math.max(e, t), n);
}
function lw(e, t) {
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
function cr(e) {
  const t = p.useRef(e);
  return p.useEffect(() => {
    t.current = e;
  }), p.useMemo(() => ((...n) => t.current?.(...n)), []);
}
function oi(e, t) {
  const { delay: n, flushOnUnmount: o, leading: r, maxWait: s } = typeof t == "number" ? {
    delay: t,
    flushOnUnmount: !1,
    leading: !1,
    maxWait: void 0
  } : t, a = cr(e), i = p.useRef(0), l = p.useRef(0), u = p.useRef(null), f = p.useMemo(() => {
    const m = Object.assign((...d) => {
      window.clearTimeout(i.current), u.current = d;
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
        a(...d);
        const C = () => {
          g();
        }, x = () => {
          i.current !== 0 && (g(), a(...d));
        }, j = () => {
          g();
        };
        m.flush = x, m.cancel = j, i.current = window.setTimeout(C, n), v();
        return;
      }
      if (r && !h) {
        m._hasPendingCallback = !0;
        const C = () => {
          i.current !== 0 && (g(), a(...d));
        }, x = () => {
          g();
        };
        m.flush = C, m.cancel = x;
        const j = () => {
          g();
        };
        i.current = window.setTimeout(j, n), v();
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
const uw = ["mousedown", "touchstart"];
function Wp(e, t, n, o = !0, r = !1) {
  const s = p.useRef(null), a = t || uw, i = p.useEffectEvent((u) => {
    const { target: f } = u ?? {};
    if (!document.body.contains(f) && f?.tagName !== "HTML") return;
    const m = u.composedPath();
    Array.isArray(n) ? n.every((d) => !!d && !m.includes(d)) && e(u) : s.current && !m.includes(s.current) && e(u);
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
function dw(e, t) {
  return Kb("(prefers-color-scheme: dark)", e === "dark", t) ? "dark" : "light";
}
function Up({ opened: e, shouldReturnFocus: t = !0 }) {
  const n = p.useRef(null), o = () => {
    n.current && "focus" in n.current && typeof n.current.focus == "function" && n.current?.focus({ preventScroll: !0 });
  };
  return uo(() => {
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
const fw = /input|select|textarea|button|object/, Kp = "a, input, select, textarea, button, object, [tabindex]";
function pw(e) {
  return e.style.display === "none";
}
function mw(e) {
  if (e.getAttribute("aria-hidden") || e.getAttribute("hidden") || e.getAttribute("type") === "hidden") return !1;
  let t = e;
  for (; t && !(t === document.body || t.nodeType === 11); ) {
    if (pw(t)) return !1;
    t = t.parentNode;
  }
  return !0;
}
function Gp(e) {
  let t = e.getAttribute("tabindex");
  return t === null && (t = void 0), parseInt(t, 10);
}
function Vc(e) {
  const t = e.nodeName.toLowerCase(), n = !Number.isNaN(Gp(e));
  return (fw.test(t) && !e.disabled || e instanceof HTMLAnchorElement && e.href || n) && mw(e);
}
function Xp(e) {
  const t = Gp(e);
  return (Number.isNaN(t) || t >= 0) && Vc(e);
}
function hw(e) {
  return Array.from(e.querySelectorAll(Kp)).filter(Xp);
}
function gw(e, t) {
  const n = hw(e);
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
function vw(e = !0) {
  const t = p.useRef(null), n = (r) => {
    let s = r.querySelector("[data-autofocus]");
    if (!s) {
      const a = Array.from(r.querySelectorAll(Kp));
      s = a.find(Xp) || a.find(Vc) || null, !s && Vc(r) && (s = r);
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
      s.key === "Tab" && t.current && gw(t.current, s);
    };
    return document.addEventListener("keydown", r), () => document.removeEventListener("keydown", r);
  }, [e]), o;
}
const yw = (e) => (e + 1) % 1e6;
function bw() {
  const [, e] = p.useReducer(yw, 0);
  return e;
}
function ww(e, t, n) {
  const o = p.useEffectEvent(t);
  p.useEffect(() => (window.addEventListener(e, o, n), () => window.removeEventListener(e, o, n)), [e]);
}
function Yp(e) {
  return {
    x: ro(e.x, 0, 1),
    y: ro(e.y, 0, 1)
  };
}
function Jp(e, t, n = "ltr") {
  const o = p.useRef(!1), r = p.useRef(!1), s = p.useRef(0), a = p.useRef(null), [i, l] = p.useState(!1);
  return p.useEffect(() => (o.current = !0, () => {
    a.current?.();
  }), []), {
    ref: p.useCallback((u) => {
      const f = ({ x, y: j }) => {
        cancelAnimationFrame(s.current), s.current = requestAnimationFrame(() => {
          if (o.current && u) {
            u.style.userSelect = "none";
            const E = u.getBoundingClientRect();
            if (E.width && E.height) {
              const M = ro((x - E.left) / E.width, 0, 1);
              e({
                x: n === "ltr" ? M : 1 - M,
                y: ro((j - E.top) / E.height, 0, 1)
              });
            }
          }
        });
      }, m = () => {
        document.addEventListener("mousemove", b), document.addEventListener("mouseup", g), document.addEventListener("touchmove", C, { passive: !1 }), document.addEventListener("touchend", g);
      }, d = () => {
        document.removeEventListener("mousemove", b), document.removeEventListener("mouseup", g), document.removeEventListener("touchmove", C), document.removeEventListener("touchend", g);
      }, h = () => {
        !r.current && o.current && (r.current = !0, typeof t?.onScrubStart == "function" && t.onScrubStart(), l(!0), m());
      }, g = () => {
        r.current && o.current && (r.current = !1, l(!1), d(), setTimeout(() => {
          typeof t?.onScrubEnd == "function" && t.onScrubEnd();
        }, 0));
      }, v = (x) => {
        h(), x.preventDefault(), b(x);
      }, b = (x) => f({
        x: x.clientX,
        y: x.clientY
      }), w = (x) => {
        x.cancelable && x.preventDefault(), h(), C(x);
      }, C = (x) => {
        x.cancelable && x.preventDefault(), f({
          x: x.changedTouches[0].clientX,
          y: x.changedTouches[0].clientY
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
function xw(e, t) {
  if (!e || !t) return !1;
  if (e === t) return !0;
  if (e.length !== t.length) return !1;
  for (let n = 0; n < e.length; n += 1) if (!lw(e[n], t[n])) return !1;
  return !0;
}
function Sw(e) {
  const t = p.useRef([]), n = p.useRef(0);
  return xw(t.current, e) || (t.current = e, n.current += 1), [n.current];
}
function Dd(e, t) {
  p.useEffect(e, Sw(t));
}
function jw(e, t, n = { autoInvoke: !1 }) {
  const o = p.useRef(null), r = cr(e), s = p.useCallback((...i) => {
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
function Cw(e) {
  const t = p.useRef(void 0);
  return p.useEffect(() => {
    t.current = e;
  }, [e]), t.current;
}
function kw() {
  const [e, t] = p.useState(!1);
  return jr(() => {
    t(typeof window < "u" && !Ew() && "EyeDropper" in window);
  }, []), {
    supported: e,
    open: p.useCallback((n = {}) => e ? new window.EyeDropper().open(n) : Promise.resolve(void 0), [e])
  };
}
function Ew() {
  return navigator.userAgent.includes("OPR");
}
function Rw(e, t, n) {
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
function Nw() {
  const [e, t] = p.useState(!1);
  return p.useEffect(() => t(!0), []), e;
}
const Pw = ["mouse", "touch"], Tw = 10;
function Mw(e, t = {}) {
  const { threshold: n = 400, events: o = Pw, cancelOnMove: r = !1, onStart: s, onFinish: a, onCancel: i } = t, l = p.useRef(!1), u = p.useRef(!1), f = p.useRef(-1), m = p.useRef(null);
  p.useEffect(() => () => window.clearTimeout(f.current), []);
  const d = o.join(",");
  return p.useMemo(() => {
    if (typeof e != "function") return {};
    const h = r !== !1, g = r === !0 ? Tw : r === !1 ? 0 : r, v = (x) => {
      !Od(x) && !Hc(x) || (s && s(x), m.current = Ld(x), u.current = !0, f.current = window.setTimeout(() => {
        e(x), l.current = !0;
      }, n));
    }, b = (x) => {
      !Od(x) && !Hc(x) || (l.current ? a && a(x) : u.current && i && i(x), l.current = !1, u.current = !1, m.current = null, f.current !== -1 && (window.clearTimeout(f.current), f.current = -1));
    }, w = (x) => {
      if (!h || !u.current || l.current) return;
      const j = Ld(x);
      if (!j || !m.current) return;
      const E = j.x - m.current.x, M = j.y - m.current.y;
      Math.sqrt(E * E + M * M) > g && b(x);
    }, C = {};
    return o.includes("mouse") && (C.onMouseDown = v, C.onMouseUp = b, C.onMouseLeave = b, h && (C.onMouseMove = w)), o.includes("touch") && (C.onTouchStart = v, C.onTouchEnd = b, C.onTouchCancel = b, h && (C.onTouchMove = w)), C;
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
function Ld(e) {
  if (Hc(e)) {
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
function Hc(e) {
  return window.TouchEvent ? e.nativeEvent instanceof TouchEvent : "touches" in e.nativeEvent;
}
function Od(e) {
  return e.nativeEvent instanceof MouseEvent;
}
function Aw(e) {
  if (!e || typeof e == "string") return 0;
  const t = e / 36;
  return Math.round((4 + 15 * t ** 0.25 + t / 5) * 10);
}
function rc(e) {
  return e.current ? e.current.scrollHeight : "auto";
}
function Da(e) {
  return typeof e == "number" && e > 0;
}
function Iw({ transitionDuration: e, transitionTimingFunction: t = "ease", onTransitionEnd: n, onTransitionStart: o, expanded: r, keepMounted: s }) {
  const a = {
    height: 0,
    overflow: "hidden",
    ...s ? {} : { display: "none" }
  }, i = p.useEffectEvent(() => o?.()), l = p.useEffectEvent(() => n?.()), u = p.useRef(null), [f, m] = p.useState(r ? {} : a), [d, h] = p.useState(r ? "entered" : "exited"), g = (x) => {
    hn.flushSync(() => m(x));
  }, v = (x) => {
    g((j) => ({
      ...j,
      ...x
    }));
  }, b = (x) => {
    const j = e ?? Aw(x);
    return { transition: `height ${j}ms ${t}, opacity ${j}ms ${t}` };
  }, w = p.useRef(0);
  uo(() => {
    w.current += 1;
    const x = w.current, j = () => w.current === x;
    e !== 0 && i(), r ? window.requestAnimationFrame(() => {
      !j() || !u.current || (hn.flushSync(() => h("entering")), v({
        willChange: "height",
        display: "block",
        overflow: "hidden"
      }), window.requestAnimationFrame(() => {
        if (!j() || !u.current) return;
        const E = rc(u);
        if (!Da(E)) {
          g({}), h("entered"), l();
          return;
        }
        v({
          ...b(E),
          height: E
        });
      }));
    }) : window.requestAnimationFrame(() => {
      if (!j() || !u.current) return;
      hn.flushSync(() => h("exiting"));
      const E = rc(u);
      if (!Da(E)) {
        g(a), h("exited"), l();
        return;
      }
      v({
        ...b(E),
        willChange: "height",
        height: E
      }), window.requestAnimationFrame(() => {
        !j() || !u.current || v({
          height: 0,
          overflow: "hidden"
        });
      });
    });
  }, [r]);
  const C = (x) => {
    if (!(x.target !== u.current || x.propertyName !== "height"))
      if (r) {
        const j = rc(u);
        j === f.height ? g({}) : v({ height: j }), h("entered"), l();
      } else f.height === 0 && (g(a), h("exited"), l());
  };
  return {
    state: d,
    getCollapseProps: (x) => ({
      "aria-hidden": !r,
      inert: !r,
      ref: xp(u, x?.ref),
      onTransitionEnd: C,
      style: {
        boxSizing: "border-box",
        ...x?.style,
        ...f
      }
    })
  };
}
function Dw(e) {
  if (!e || typeof e == "string") return 0;
  const t = e / 36;
  return Math.round((4 + 15 * t ** 0.25 + t / 5) * 10);
}
function sc(e) {
  return e.current ? e.current.scrollWidth : "auto";
}
function Lw({ transitionDuration: e, transitionTimingFunction: t = "ease", onTransitionEnd: n, onTransitionStart: o, expanded: r, keepMounted: s }) {
  const a = {
    width: 0,
    overflow: "hidden",
    ...s ? {} : { display: "none" }
  }, i = p.useEffectEvent(() => o?.()), l = p.useEffectEvent(() => n?.()), u = p.useRef(null), [f, m] = p.useState(r ? {} : a), [d, h] = p.useState(r ? "entered" : "exited"), g = (x) => {
    hn.flushSync(() => m(x));
  }, v = (x) => {
    g((j) => ({
      ...j,
      ...x
    }));
  }, b = (x) => {
    const j = e ?? Dw(x);
    return { transition: `width ${j}ms ${t}, opacity ${j}ms ${t}` };
  }, w = p.useRef(0);
  uo(() => {
    w.current += 1;
    const x = w.current, j = () => w.current === x;
    e !== 0 && i(), r ? window.requestAnimationFrame(() => {
      !j() || !u.current || (hn.flushSync(() => h("entering")), v({
        willChange: "width",
        display: "block",
        overflow: "hidden"
      }), window.requestAnimationFrame(() => {
        if (!j() || !u.current) return;
        const E = sc(u);
        if (!Da(E)) {
          g({}), h("entered"), l();
          return;
        }
        v({
          ...b(E),
          width: E
        });
      }));
    }) : window.requestAnimationFrame(() => {
      if (!j() || !u.current) return;
      hn.flushSync(() => h("exiting"));
      const E = sc(u);
      if (!Da(E)) {
        g(a), h("exited"), l();
        return;
      }
      v({
        ...b(E),
        willChange: "width",
        width: E
      }), window.requestAnimationFrame(() => {
        !j() || !u.current || v({
          width: 0,
          overflow: "hidden"
        });
      });
    });
  }, [r]);
  const C = (x) => {
    if (!(x.target !== u.current || x.propertyName !== "width"))
      if (r) {
        const j = sc(u);
        j === f.width ? g({}) : v({ width: j }), h("entered"), l();
      } else f.width === 0 && (g(a), h("exited"), l());
  };
  return {
    state: d,
    getCollapseProps: (x) => ({
      "aria-hidden": !r,
      inert: !r,
      ref: xp(u, x?.ref),
      onTransitionEnd: C,
      style: {
        boxSizing: "border-box",
        ...x?.style,
        ...f
      }
    })
  };
}
function Zp() {
  return typeof process < "u" && process.env, "development";
}
function Qp(e) {
  const t = /* @__PURE__ */ new Map();
  return (...n) => {
    const o = JSON.stringify(n);
    if (t.has(o)) return t.get(o);
    const r = e(...n);
    return t.set(o, r), r;
  };
}
function ri(e) {
  const t = Gn.version;
  return typeof Gn.version != "string" || t.startsWith("18.") ? e?.ref : e?.props?.ref;
}
function Ow(e) {
  return typeof e == "string" || typeof e == "number" || typeof e == "boolean" || typeof e == "bigint";
}
function ma(e, t = document) {
  const n = t.querySelector(e);
  if (n) return n;
  const o = t.querySelectorAll("*");
  for (let r = 0; r < o.length; r += 1) {
    const s = o[r];
    if (s.shadowRoot) {
      const a = ma(e, s.shadowRoot);
      if (a) return a;
    }
  }
  return null;
}
function Rn(e, t = document) {
  const n = [], o = t.querySelectorAll(e);
  n.push(...Array.from(o));
  const r = t.querySelectorAll("*");
  for (let s = 0; s < r.length; s += 1) {
    const a = r[s];
    if (a.shadowRoot) {
      const i = Rn(e, a.shadowRoot);
      n.push(...i);
    }
  }
  return n;
}
function dn(e) {
  if (!e) return document;
  const t = e.getRootNode();
  return t instanceof ShadowRoot || t instanceof Document ? t : document;
}
function _n(e) {
  const t = p.Children.toArray(e);
  return t.length !== 1 || !Dl(t[0]) ? null : t[0];
}
function Ls(e, t) {
  return typeof e == "boolean" ? e : t.autoContrast;
}
function $d(e) {
  const t = document.createElement("style");
  return t.setAttribute("data-mantine-styles", "inline"), t.innerHTML = "*, *::before, *::after {transition: none !important;}", t.setAttribute("data-mantine-disable-transition", "true"), e && t.setAttribute("nonce", e), document.head.appendChild(t), () => document.querySelectorAll("[data-mantine-disable-transition]").forEach((o) => o.remove());
}
function $w({ keepTransitions: e } = {}) {
  const t = p.useRef(Ia), n = p.useRef(-1), o = p.use(Gb), r = Xb(), s = p.useRef(r?.());
  if (!o) throw new Error("[@mantine/core] MantineProvider was not found in tree");
  const a = (m) => {
    o.setColorScheme(m), t.current = e ? () => {
    } : $d(s.current), window.clearTimeout(n.current), n.current = window.setTimeout(() => {
      t.current?.();
    }, 10);
  }, i = () => {
    o.clearColorScheme(), t.current = e ? () => {
    } : $d(s.current), window.clearTimeout(n.current), n.current = window.setTimeout(() => {
      t.current?.();
    }, 10);
  }, l = dw("light", { getInitialValueInEffect: !1 }), u = o.colorScheme === "auto" ? l : o.colorScheme, f = p.useCallback(() => a(u === "light" ? "dark" : "light"), [a, u]);
  return p.useEffect(() => () => {
    t.current?.(), window.clearTimeout(n.current);
  }, []), {
    colorScheme: o.colorScheme,
    setColorScheme: a,
    clearColorScheme: i,
    toggleColorScheme: f
  };
}
function La(e, t) {
  return Array.isArray(e) ? [...e].reduce((n, o) => ({
    ...n,
    ...La(o, t)
  }), {}) : typeof e == "function" ? e(t) : e ?? {};
}
const zw = p.createContext({
  dir: "ltr",
  toggleDirection: () => {
  },
  setDirection: () => {
  }
});
function an() {
  return p.use(zw);
}
const Fw = {
  transitionDuration: 200,
  transitionTimingFunction: "ease",
  animateOpacity: !0,
  orientation: "vertical",
  keepMounted: !0,
  keepMountedMode: "activity"
}, em = ue((e) => {
  const { children: t, expanded: n, transitionDuration: o, transitionTimingFunction: r, style: s, onTransitionEnd: a, onTransitionStart: i, animateOpacity: l, keepMounted: u, keepMountedMode: f, ref: m, orientation: d, ...h } = Q("Collapse", Fw, e), g = _l(), v = Cn(), b = Bl(), w = v.respectReducedMotion && b ? 0 : o, C = (d === "horizontal" ? Lw : Iw)({
    expanded: n,
    transitionDuration: w,
    transitionTimingFunction: r,
    onTransitionEnd: a,
    onTransitionStart: i,
    keepMounted: !1
  });
  if (w === 0)
    return u === !0 && (f === "display-none" || g !== "test") ? f === "display-none" ? /* @__PURE__ */ c.jsx(se, {
      ...h,
      style: {
        ...La(s, v),
        ...n ? {} : { display: "none" }
      },
      ref: m,
      children: t
    }) : /* @__PURE__ */ c.jsx(p.Activity, {
      mode: n ? "visible" : "hidden",
      children: /* @__PURE__ */ c.jsx(se, {
        ...h,
        style: s,
        ref: m,
        children: t
      })
    }) : n ? /* @__PURE__ */ c.jsx(se, {
      ...h,
      style: s,
      ref: m,
      children: t
    }) : null;
  const x = C.state === "exited";
  let j;
  return u === !1 ? j = x ? null : t : u === !0 ? j = f === "display-none" ? t : /* @__PURE__ */ c.jsx(p.Activity, {
    mode: x ? "hidden" : "visible",
    children: t
  }) : j = t, /* @__PURE__ */ c.jsx(se, {
    ...h,
    ...C.getCollapseProps({
      style: {
        opacity: n || !l ? 1 : 0,
        transition: l ? `opacity ${w}ms ${r}` : "none",
        ...La(s, v),
        ...u && f === "display-none" && x ? { display: "none" } : {}
      },
      ref: m
    }),
    children: j
  });
});
em.displayName = "@mantine/core/Collapse";
const [_w, Gt] = sn("ScrollArea.Root component was not found in tree");
function fo(e, t) {
  const n = p.useEffectEvent(t);
  jr(() => {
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
function Bw(e) {
  const { style: t, ...n } = e, o = Gt(), [r, s] = p.useState(0), [a, i] = p.useState(0), l = !!(r && a);
  return fo(o.scrollbarX, () => {
    const u = o.scrollbarX?.offsetHeight || 0;
    o.onCornerHeightChange(u), i(u);
  }), fo(o.scrollbarY, () => {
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
function Vw(e) {
  const t = Gt(), n = !!(t.scrollbarX && t.scrollbarY);
  return t.type !== "scroll" && n ? /* @__PURE__ */ c.jsx(Bw, { ...e }) : null;
}
const Hw = {
  scrollHideDelay: 1e3,
  type: "hover"
};
function tm(e) {
  const { type: t, scrollHideDelay: n, scrollbars: o, getStyles: r, ref: s, ...a } = Q("ScrollAreaRoot", Hw, e), [i, l] = p.useState(null), [u, f] = p.useState(null), [m, d] = p.useState(null), [h, g] = p.useState(null), [v, b] = p.useState(null), [w, C] = p.useState(0), [x, j] = p.useState(0), [E, M] = p.useState(!1), [A, k] = p.useState(!1), L = ze(s, l);
  return /* @__PURE__ */ c.jsx(_w, {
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
      onScrollbarXEnabledChange: M,
      scrollbarY: v,
      onScrollbarYChange: b,
      scrollbarYEnabled: A,
      onScrollbarYEnabledChange: k,
      onCornerWidthChange: C,
      onCornerHeightChange: j,
      getStyles: r
    },
    children: /* @__PURE__ */ c.jsx(se, {
      ...a,
      ref: L,
      __vars: {
        "--sa-corner-width": o !== "xy" ? "0px" : `${w}px`,
        "--sa-corner-height": o !== "xy" ? "0px" : `${x}px`
      }
    })
  });
}
tm.displayName = "@mantine/core/ScrollAreaRoot";
function nm(e, t) {
  const n = e / t;
  return Number.isNaN(n) ? 0 : n;
}
function si(e) {
  const t = nm(e.viewport, e.content), n = e.scrollbar.paddingStart + e.scrollbar.paddingEnd, o = (e.scrollbar.size - n) * t;
  return Math.max(o, 18);
}
function om(e, t) {
  return (n) => {
    if (e[0] === e[1] || t[0] === t[1]) return t[0];
    const o = (t[1] - t[0]) / (e[1] - e[0]);
    return t[0] + o * (n - e[0]);
  };
}
function qw(e, [t, n]) {
  return Math.min(n, Math.max(t, e));
}
function zd(e, t, n = "ltr") {
  const o = si(t), r = t.scrollbar.paddingStart + t.scrollbar.paddingEnd, s = t.scrollbar.size - r, a = t.content - t.viewport, i = s - o, l = qw(e, n === "ltr" ? [0, a] : [a * -1, 0]);
  return om([0, a], [0, i])(l);
}
function Ww(e, t, n, o = "ltr") {
  const r = si(n), s = r / 2, a = t || s, i = r - a, l = n.scrollbar.paddingStart + a, u = n.scrollbar.size - n.scrollbar.paddingEnd - i, f = n.content - n.viewport, m = o === "ltr" ? [0, f] : [f * -1, 0];
  return om([l, u], m)(e);
}
function rm(e, t) {
  return e > 0 && e < t;
}
function Zn(e) {
  return e ? parseInt(e, 10) : 0;
}
function Po(e, t, { checkForDefaultPrevented: n = !0 } = {}) {
  return (o) => {
    e?.(o), (n === !1 || !o.defaultPrevented) && t?.(o);
  };
}
const [Uw, sm] = sn("ScrollAreaScrollbar was not found in tree");
function am(e) {
  const { sizes: t, hasThumb: n, onThumbChange: o, onThumbPointerUp: r, onThumbPointerDown: s, onThumbPositionChange: a, onDragScroll: i, onWheelScroll: l, onResize: u, ref: f, ...m } = e, d = Gt(), [h, g] = p.useState(null), v = ze(f, g), b = p.useRef(null), w = p.useRef(""), { viewport: C } = d, x = t.content - t.viewport, j = p.useEffectEvent(l), E = cr(a), M = oi(u, 10), A = (k) => {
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
      h?.contains(P) && j(L, x);
    };
    return document.addEventListener("wheel", k, { passive: !1 }), () => document.removeEventListener("wheel", k, { passive: !1 });
  }, [
    C,
    h,
    x
  ]), p.useEffect(E, [t, E]), fo(h, M), fo(d.content, M), /* @__PURE__ */ c.jsx(Uw, {
    value: {
      scrollbar: h,
      hasThumb: n,
      onThumbChange: cr(o),
      onThumbPointerUp: cr(r),
      onThumbPositionChange: E,
      onThumbPointerDown: cr(s)
    },
    children: /* @__PURE__ */ c.jsx("div", {
      ...m,
      ref: v,
      "data-mantine-scrollbar": !0,
      style: {
        position: "absolute",
        ...m.style
      },
      onPointerDown: Po(e.onPointerDown, (k) => {
        k.preventDefault(), k.button === 0 && (k.target.setPointerCapture(k.pointerId), b.current = h.getBoundingClientRect(), w.current = document.body.style.webkitUserSelect, document.body.style.webkitUserSelect = "none", A(k));
      }),
      onPointerMove: Po(e.onPointerMove, A),
      onPointerUp: Po(e.onPointerUp, (k) => {
        const L = k.target;
        L.hasPointerCapture(k.pointerId) && (k.preventDefault(), L.releasePointerCapture(k.pointerId));
      }),
      onLostPointerCapture: () => {
        document.body.style.webkitUserSelect = w.current, b.current = null;
      }
    })
  });
}
const im = (e) => {
  const { sizes: t, onSizesChange: n, style: o, ref: r, ...s } = e, a = Gt(), [i, l] = p.useState(), u = p.useRef(null), f = ze(r, u, a.onScrollbarXChange);
  return p.useEffect(() => {
    u.current && l(getComputedStyle(u.current));
  }, [u]), /* @__PURE__ */ c.jsx(am, {
    "data-orientation": "horizontal",
    ...s,
    ref: f,
    sizes: t,
    style: {
      ...o,
      "--sa-thumb-width": `${si(t)}px`
    },
    onThumbPointerDown: (m) => e.onThumbPointerDown(m.x),
    onDragScroll: (m) => e.onDragScroll(m.x),
    onWheelScroll: (m, d) => {
      if (a.viewport) {
        const h = a.viewport.scrollLeft + m.deltaX;
        e.onWheelScroll(h), rm(h, d) && m.preventDefault();
      }
    },
    onResize: () => {
      u.current && a.viewport && i && n({
        content: a.viewport.scrollWidth,
        viewport: a.viewport.offsetWidth,
        scrollbar: {
          size: u.current.clientWidth,
          paddingStart: Zn(i.paddingLeft),
          paddingEnd: Zn(i.paddingRight)
        }
      });
    }
  });
};
im.displayName = "@mantine/core/ScrollAreaScrollbarX";
function cm(e) {
  const { sizes: t, onSizesChange: n, style: o, ref: r, ...s } = e, a = Gt(), [i, l] = p.useState(), u = p.useRef(null), f = ze(r, u, a.onScrollbarYChange);
  return p.useEffect(() => {
    u.current && l(window.getComputedStyle(u.current));
  }, []), /* @__PURE__ */ c.jsx(am, {
    ...s,
    "data-orientation": "vertical",
    ref: f,
    sizes: t,
    style: {
      "--sa-thumb-height": `${si(t)}px`,
      ...o
    },
    onThumbPointerDown: (m) => e.onThumbPointerDown(m.y),
    onDragScroll: (m) => e.onDragScroll(m.y),
    onWheelScroll: (m, d) => {
      if (a.viewport) {
        const h = a.viewport.scrollTop + m.deltaY;
        e.onWheelScroll(h), rm(h, d) && m.preventDefault();
      }
    },
    onResize: () => {
      u.current && a.viewport && i && n({
        content: a.viewport.scrollHeight,
        viewport: a.viewport.offsetHeight,
        scrollbar: {
          size: u.current.clientHeight,
          paddingStart: Zn(i.paddingTop),
          paddingEnd: Zn(i.paddingBottom)
        }
      });
    }
  });
}
cm.displayName = "@mantine/core/ScrollAreaScrollbarY";
function ai(e) {
  const { orientation: t = "vertical", ...n } = e, { dir: o } = an(), r = Gt(), s = p.useRef(null), a = p.useRef(0), [i, l] = p.useState({
    content: 0,
    viewport: 0,
    scrollbar: {
      size: 0,
      paddingStart: 0,
      paddingEnd: 0
    }
  }), u = nm(i.viewport, i.content), f = {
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
  }, m = (d, h) => Ww(d, a.current, i, h);
  return t === "horizontal" ? /* @__PURE__ */ c.jsx(im, {
    ...f,
    onThumbPositionChange: () => {
      if (r.viewport && s.current) {
        const d = r.viewport.scrollLeft, h = zd(d, i, o);
        s.current.style.transform = `translate3d(${h}px, 0, 0)`;
      }
    },
    onWheelScroll: (d) => {
      r.viewport && (r.viewport.scrollLeft = d);
    },
    onDragScroll: (d) => {
      r.viewport && (r.viewport.scrollLeft = m(d, o));
    }
  }) : t === "vertical" ? /* @__PURE__ */ c.jsx(cm, {
    ...f,
    onThumbPositionChange: () => {
      if (r.viewport && s.current) {
        const d = r.viewport.scrollTop, h = zd(d, i);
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
ai.displayName = "@mantine/core/ScrollAreaScrollbarVisible";
function Wl(e) {
  const t = Gt(), { forceMount: n, ...o } = e, [r, s] = p.useState(!1), a = e.orientation === "horizontal", i = oi(() => {
    if (t.viewport) {
      const l = t.viewport.offsetWidth < t.viewport.scrollWidth, u = t.viewport.offsetHeight < t.viewport.scrollHeight;
      s(a ? l : u);
    }
  }, 10);
  return fo(t.viewport, i), fo(t.content, i), n || r ? /* @__PURE__ */ c.jsx(ai, {
    "data-state": r ? "visible" : "hidden",
    ...o
  }) : null;
}
Wl.displayName = "@mantine/core/ScrollAreaScrollbarAuto";
function lm(e) {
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
  }, [o.scrollArea, o.scrollHideDelay]), t || r ? /* @__PURE__ */ c.jsx(Wl, {
    "data-state": r ? "visible" : "hidden",
    ...n
  }) : null;
}
lm.displayName = "@mantine/core/ScrollAreaScrollbarHover";
function Kw(e) {
  const { forceMount: t, ...n } = e, o = Gt(), r = e.orientation === "horizontal", [s, a] = p.useState("hidden"), i = oi(() => a("idle"), 100);
  return p.useEffect(() => {
    if (s === "idle") {
      const l = window.setTimeout(() => a("hidden"), o.scrollHideDelay);
      return () => window.clearTimeout(l);
    }
  }, [s, o.scrollHideDelay]), p.useEffect(() => {
    const { viewport: l } = o, u = r ? "scrollLeft" : "scrollTop";
    if (l) {
      let f = l[u];
      const m = () => {
        const d = l[u];
        f !== d && (a("scrolling"), i()), f = d;
      };
      return l.addEventListener("scroll", m), () => l.removeEventListener("scroll", m);
    }
  }, [
    o.viewport,
    r,
    i
  ]), t || s !== "hidden" ? /* @__PURE__ */ c.jsx(ai, {
    "data-state": s === "hidden" ? "hidden" : "visible",
    ...n,
    onPointerEnter: Po(e.onPointerEnter, () => a("interacting")),
    onPointerLeave: Po(e.onPointerLeave, () => a("idle"))
  }) : null;
}
function qc(e) {
  const { forceMount: t, ...n } = e, o = Gt(), { onScrollbarXEnabledChange: r, onScrollbarYEnabledChange: s } = o, a = e.orientation === "horizontal";
  return p.useEffect(() => (a ? r(!0) : s(!0), () => {
    a ? r(!1) : s(!1);
  }), [
    a,
    r,
    s
  ]), o.type === "hover" ? /* @__PURE__ */ c.jsx(lm, {
    ...n,
    forceMount: t
  }) : o.type === "scroll" ? /* @__PURE__ */ c.jsx(Kw, {
    ...n,
    forceMount: t
  }) : o.type === "auto" ? /* @__PURE__ */ c.jsx(Wl, {
    ...n,
    forceMount: t
  }) : o.type === "always" ? /* @__PURE__ */ c.jsx(ai, { ...n }) : null;
}
qc.displayName = "@mantine/core/ScrollAreaScrollbar";
function Gw(e, t = () => {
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
function um(e) {
  const { style: t, ref: n, ...o } = e, r = Gt(), s = sm(), { onThumbPositionChange: a } = s, i = ze(n, s.onThumbChange), l = p.useRef(void 0), u = oi(() => {
    l.current && (l.current(), l.current = void 0);
  }, 100);
  return p.useEffect(() => {
    const { viewport: f } = r;
    if (f) {
      const m = () => {
        if (u(), !l.current) {
          const d = Gw(f, a);
          l.current = d, a();
        }
      };
      return a(), f.addEventListener("scroll", m), () => f.removeEventListener("scroll", m);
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
    onPointerDownCapture: Po(e.onPointerDownCapture, (f) => {
      const m = f.target.getBoundingClientRect(), d = f.clientX - m.left, h = f.clientY - m.top;
      s.onThumbPointerDown({
        x: d,
        y: h
      });
    }),
    onPointerUp: Po(e.onPointerUp, s.onThumbPointerUp)
  });
}
um.displayName = "@mantine/core/ScrollAreaThumb";
function Wc(e) {
  const { forceMount: t, ...n } = e, o = sm();
  return t || o.hasThumb ? /* @__PURE__ */ c.jsx(um, { ...n }) : null;
}
Wc.displayName = "@mantine/core/ScrollAreaThumb";
function dm({ children: e, style: t, ref: n, onWheel: o, ...r }) {
  const s = Gt(), a = ze(n, s.onViewportChange), i = (l) => {
    if (o?.(l), s.scrollbarXEnabled && s.viewport && l.shiftKey) {
      const { scrollTop: u, scrollHeight: f, clientHeight: m, scrollWidth: d, clientWidth: h } = s.viewport, g = u < 1, v = u >= f - m - 1;
      d > h && (g || v) && l.stopPropagation();
    }
  };
  return /* @__PURE__ */ c.jsx(se, {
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
dm.displayName = "@mantine/core/ScrollAreaViewport";
var Ul = {
  root: "m_d57069b5",
  content: "m_b1336c6",
  viewport: "m_c0783ff9",
  viewportInner: "m_f8f631dd",
  scrollbar: "m_c44ba933",
  thumb: "m_d8b5e363",
  corner: "m_21657268"
};
function ii() {
  return typeof window < "u";
}
function Hr(e) {
  return fm(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function yt(e) {
  var t;
  return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function Bn(e) {
  var t;
  return (t = (fm(e) ? e.ownerDocument : e.document) || window.document) == null ? void 0 : t.documentElement;
}
function fm(e) {
  return ii() ? e instanceof Node || e instanceof yt(e).Node : !1;
}
function Be(e) {
  return ii() ? e instanceof Element || e instanceof yt(e).Element : !1;
}
function cn(e) {
  return ii() ? e instanceof HTMLElement || e instanceof yt(e).HTMLElement : !1;
}
function Oa(e) {
  return !ii() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof yt(e).ShadowRoot;
}
function ci(e) {
  const {
    overflow: t,
    overflowX: n,
    overflowY: o,
    display: r
  } = on(e);
  return /auto|scroll|overlay|hidden|clip/.test(t + o + n) && r !== "inline" && r !== "contents";
}
function Xw(e) {
  return /^(table|td|th)$/.test(Hr(e));
}
function li(e) {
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
const Yw = /transform|translate|scale|rotate|perspective|filter/, Jw = /paint|layout|strict|content/, jo = (e) => !!e && e !== "none";
let ac;
function Kl(e) {
  const t = Be(e) ? on(e) : e;
  return jo(t.transform) || jo(t.translate) || jo(t.scale) || jo(t.rotate) || jo(t.perspective) || !ui() && (jo(t.backdropFilter) || jo(t.filter)) || Yw.test(t.willChange || "") || Jw.test(t.contain || "");
}
function Zw(e) {
  let t = po(e);
  for (; cn(t) && !so(t); ) {
    if (Kl(t))
      return t;
    if (li(t))
      return null;
    t = po(t);
  }
  return null;
}
function ui() {
  return ac == null && (ac = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), ac;
}
function so(e) {
  return /^(html|body|#document)$/.test(Hr(e));
}
function on(e) {
  return yt(e).getComputedStyle(e);
}
function di(e) {
  return Be(e) ? {
    scrollLeft: e.scrollLeft,
    scrollTop: e.scrollTop
  } : {
    scrollLeft: e.scrollX,
    scrollTop: e.scrollY
  };
}
function po(e) {
  if (Hr(e) === "html")
    return e;
  const t = (
    // Step into the shadow DOM of the parent of a slotted node.
    e.assignedSlot || // DOM Element detected.
    e.parentNode || // ShadowRoot detected.
    Oa(e) && e.host || // Fallback.
    Bn(e)
  );
  return Oa(t) ? t.host : t;
}
function pm(e) {
  const t = po(e);
  return so(t) ? (e.ownerDocument || e).body : cn(t) && ci(t) ? t : pm(t);
}
function Mn(e, t, n) {
  var o;
  t === void 0 && (t = []), n === void 0 && (n = !0);
  const r = pm(e), s = r === ((o = e.ownerDocument) == null ? void 0 : o.body), a = yt(r);
  if (s) {
    const i = Uc(a);
    return t.concat(a, a.visualViewport || [], ci(r) ? r : [], i && n ? Mn(i) : []);
  } else
    return t.concat(r, Mn(r, [], n));
}
function Uc(e) {
  return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
const Qw = ["top", "right", "bottom", "left"], rn = Math.min, qt = Math.max, $a = Math.round, na = Math.floor, An = (e) => ({
  x: e,
  y: e
}), ex = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function mm(e, t, n) {
  return qt(e, rn(t, n));
}
function bn(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function wn(e) {
  return e.split("-")[0];
}
function qr(e) {
  return e.split("-")[1];
}
function Gl(e) {
  return e === "x" ? "y" : "x";
}
function Xl(e) {
  return e === "y" ? "height" : "width";
}
function en(e) {
  const t = e[0];
  return t === "t" || t === "b" ? "y" : "x";
}
function Yl(e) {
  return Gl(en(e));
}
function tx(e, t, n) {
  n === void 0 && (n = !1);
  const o = qr(e), r = Yl(e), s = Xl(r);
  let a = r === "x" ? o === (n ? "end" : "start") ? "right" : "left" : o === "start" ? "bottom" : "top";
  return t.reference[s] > t.floating[s] && (a = za(a)), [a, za(a)];
}
function nx(e) {
  const t = za(e);
  return [Kc(e), t, Kc(t)];
}
function Kc(e) {
  return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
const Fd = ["left", "right"], _d = ["right", "left"], ox = ["top", "bottom"], rx = ["bottom", "top"];
function sx(e, t, n) {
  switch (e) {
    case "top":
    case "bottom":
      return n ? t ? _d : Fd : t ? Fd : _d;
    case "left":
    case "right":
      return t ? ox : rx;
    default:
      return [];
  }
}
function ax(e, t, n, o) {
  const r = qr(e);
  let s = sx(wn(e), n === "start", o);
  return r && (s = s.map((a) => a + "-" + r), t && (s = s.concat(s.map(Kc)))), s;
}
function za(e) {
  const t = wn(e);
  return ex[t] + e.slice(t.length);
}
function ix(e) {
  var t, n, o, r;
  return {
    top: (t = e.top) != null ? t : 0,
    right: (n = e.right) != null ? n : 0,
    bottom: (o = e.bottom) != null ? o : 0,
    left: (r = e.left) != null ? r : 0
  };
}
function Jl(e) {
  return typeof e != "number" ? ix(e) : {
    top: e,
    right: e,
    bottom: e,
    left: e
  };
}
function ao(e) {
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
function cx() {
  const e = navigator.userAgentData;
  return e != null && e.platform ? e.platform : navigator.platform;
}
function lx() {
  const e = navigator.userAgentData;
  return e && Array.isArray(e.brands) ? e.brands.map((t) => {
    let {
      brand: n,
      version: o
    } = t;
    return n + "/" + o;
  }).join(" ") : navigator.userAgent;
}
function ux() {
  return /apple/i.test(navigator.vendor);
}
function dx() {
  return cx().toLowerCase().startsWith("mac") && !navigator.maxTouchPoints;
}
function fx() {
  return lx().includes("jsdom/");
}
const Bd = "data-floating-ui-focusable", px = "input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])";
function Vd(e) {
  let t = e.activeElement;
  for (; ((n = t) == null || (n = n.shadowRoot) == null ? void 0 : n.activeElement) != null; ) {
    var n;
    t = t.shadowRoot.activeElement;
  }
  return t;
}
function fs(e, t) {
  if (!e || !t)
    return !1;
  const n = t.getRootNode == null ? void 0 : t.getRootNode();
  if (e.contains(t))
    return !0;
  if (n && Oa(n)) {
    let o = t;
    for (; o; ) {
      if (e === o)
        return !0;
      o = o.parentNode || o.host;
    }
  }
  return !1;
}
function ar(e) {
  return "composedPath" in e ? e.composedPath()[0] : e.target;
}
function ic(e, t) {
  if (t == null)
    return !1;
  if ("composedPath" in e)
    return e.composedPath().includes(t);
  const n = e;
  return n.target != null && t.contains(n.target);
}
function mx(e) {
  return e.matches("html,body");
}
function Ro(e) {
  return e?.ownerDocument || document;
}
function hx(e) {
  return cn(e) && e.matches(px);
}
function gx(e) {
  if (!e || fx()) return !0;
  try {
    return e.matches(":focus-visible");
  } catch {
    return !0;
  }
}
function vx(e) {
  return e ? e.hasAttribute(Bd) ? e : e.querySelector("[" + Bd + "]") || e : null;
}
function ha(e, t, n) {
  return n === void 0 && (n = !0), e.filter((r) => {
    var s;
    return r.parentId === t && (!n || ((s = r.context) == null ? void 0 : s.open));
  }).flatMap((r) => [r, ...ha(e, r.id, n)]);
}
function yx(e) {
  return "nativeEvent" in e;
}
function Gc(e, t) {
  const n = ["mouse", "pen"];
  return n.push("", void 0), n.includes(e);
}
var bx = typeof document < "u", wx = function() {
}, vn = bx ? p.useLayoutEffect : wx;
const xx = {
  ..._p
};
function oa(e) {
  const t = p.useRef(e);
  return vn(() => {
    t.current = e;
  }), t;
}
const Sx = xx.useInsertionEffect, jx = Sx || ((e) => e());
function fn(e) {
  const t = p.useRef(() => {
  });
  return jx(() => {
    t.current = e;
  }), p.useCallback(function() {
    for (var n = arguments.length, o = new Array(n), r = 0; r < n; r++)
      o[r] = arguments[r];
    return t.current == null ? void 0 : t.current(...o);
  }, []);
}
function Hd(e, t, n) {
  let {
    reference: o,
    floating: r
  } = e;
  const s = en(t), a = Yl(t), i = Xl(a), l = wn(t), u = s === "y", f = o.x + o.width / 2 - r.width / 2, m = o.y + o.height / 2 - r.height / 2, d = o[i] / 2 - r[i] / 2;
  let h;
  switch (l) {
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
  const g = qr(t);
  return g && (h[a] += d * (g === "end" ? 1 : -1) * (n && u ? -1 : 1)), h;
}
async function Cx(e, t) {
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
    elementContext: m = "floating",
    altBoundary: d = !1,
    padding: h = 0
  } = bn(t, e), g = Jl(h), b = i[d ? m === "floating" ? "reference" : "floating" : m], w = ao(await s.getClippingRect({
    element: (n = await (s.isElement == null ? void 0 : s.isElement(b))) == null || n ? b : b.contextElement || await (s.getDocumentElement == null ? void 0 : s.getDocumentElement(i.floating)),
    boundary: u,
    rootBoundary: f,
    strategy: l
  })), C = m === "floating" ? {
    x: o,
    y: r,
    width: a.floating.width,
    height: a.floating.height
  } : a.reference, x = await (s.getOffsetParent == null ? void 0 : s.getOffsetParent(i.floating)), j = await (s.isElement == null ? void 0 : s.isElement(x)) && await (s.getScale == null ? void 0 : s.getScale(x)) || {
    x: 1,
    y: 1
  }, E = ao(s.convertOffsetParentRelativeRectToViewportRelativeRect ? await s.convertOffsetParentRelativeRectToViewportRelativeRect({
    elements: i,
    rect: C,
    offsetParent: x,
    strategy: l
  }) : C);
  return {
    top: (w.top - E.top + g.top) / j.y,
    bottom: (E.bottom - w.bottom + g.bottom) / j.y,
    left: (w.left - E.left + g.left) / j.x,
    right: (E.right - w.right + g.right) / j.x
  };
}
const kx = 50, Ex = async (e, t, n) => {
  const {
    placement: o = "bottom",
    strategy: r = "absolute",
    middleware: s = [],
    platform: a
  } = n, i = a.detectOverflow ? a : {
    ...a,
    detectOverflow: Cx
  }, l = await (a.isRTL == null ? void 0 : a.isRTL(t));
  let u = await a.getElementRects({
    reference: e,
    floating: t,
    strategy: r
  }), {
    x: f,
    y: m
  } = Hd(u, o, l), d = o, h = 0;
  const g = {};
  for (let v = 0; v < s.length; v++) {
    const b = s[v];
    if (!b)
      continue;
    const {
      name: w,
      fn: C
    } = b, {
      x,
      y: j,
      data: E,
      reset: M
    } = await C({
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
    f = x ?? f, m = j ?? m, g[w] = {
      ...g[w],
      ...E
    }, M && h < kx && (h++, typeof M == "object" && (M.placement && (d = M.placement), M.rects && (u = M.rects === !0 ? await a.getElementRects({
      reference: e,
      floating: t,
      strategy: r
    }) : M.rects), {
      x: f,
      y: m
    } = Hd(u, d, l)), v = -1);
  }
  return {
    x: f,
    y: m,
    placement: d,
    strategy: r,
    middlewareData: g
  };
}, Rx = (e) => ({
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
    } = bn(e, t) || {};
    if (u == null)
      return {};
    const m = Jl(f), d = {
      x: n,
      y: o
    }, h = Yl(r), g = Xl(h), v = await a.getDimensions(u), b = h === "y", w = b ? "top" : "left", C = b ? "bottom" : "right", x = b ? "clientHeight" : "clientWidth", j = s.reference[g] + s.reference[h] - d[h] - s.floating[g], E = d[h] - s.reference[h], M = await (a.getOffsetParent == null ? void 0 : a.getOffsetParent(u));
    let A = M ? M[x] : 0;
    (!A || !await (a.isElement == null ? void 0 : a.isElement(M))) && (A = i.floating[x] || s.floating[g]);
    const k = j / 2 - E / 2, L = A / 2 - v[g] / 2 - 1, P = rn(m[w], L), z = rn(m[C], L), F = A - v[g] - z, _ = A / 2 - v[g] / 2 + k, D = mm(P, _, F), H = !l.arrow && qr(r) != null && _ !== D && s.reference[g] / 2 - (_ < P ? P : z) - v[g] / 2 < 0, I = H ? _ < P ? _ - P : _ - F : 0;
    return {
      [h]: d[h] + I,
      data: {
        [h]: D,
        centerOffset: _ - D - I,
        ...H && {
          alignmentOffset: I
        }
      },
      reset: H
    };
  }
}), Nx = function(e) {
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
        crossAxis: m = !0,
        fallbackPlacements: d,
        fallbackStrategy: h = "bestFit",
        fallbackAxisSideDirection: g = "none",
        flipAlignment: v = !0,
        ...b
      } = bn(e, t);
      if ((n = s.arrow) != null && n.alignmentOffset)
        return {};
      const w = wn(r), C = en(i), x = wn(i) === i, j = await (l.isRTL == null ? void 0 : l.isRTL(u.floating)), E = d || (x || !v ? [za(i)] : nx(i)), M = g !== "none";
      !d && M && E.push(...ax(i, v, g, j));
      const A = [i, ...E], k = await l.detectOverflow(t, b), L = [];
      let P = ((o = s.flip) == null ? void 0 : o.overflows) || [];
      if (f && L.push(k[w]), m) {
        const D = tx(r, a, j);
        L.push(k[D[0]], k[D[1]]);
      }
      if (P = [...P, {
        placement: r,
        overflows: L
      }], !L.every((D) => D <= 0)) {
        var z, F;
        const D = (((z = s.flip) == null ? void 0 : z.index) || 0) + 1, H = A[D];
        if (H && (!(m === "alignment" ? C !== en(H) : !1) || // We leave the current main axis only if every placement on that axis
        // overflows the main axis.
        P.every((T) => en(T.placement) === C ? T.overflows[0] > 0 : !0)))
          return {
            data: {
              index: D,
              overflows: P
            },
            reset: {
              placement: H
            }
          };
        let I = (F = P.filter((N) => N.overflows[0] <= 0).sort((N, T) => N.overflows[1] - T.overflows[1])[0]) == null ? void 0 : F.placement;
        if (!I)
          switch (h) {
            case "bestFit": {
              var _;
              const N = (_ = P.filter((T) => {
                if (M) {
                  const O = en(T.placement);
                  return O === C || // Create a bias to the `y` side axis due to horizontal
                  // reading directions favoring greater width.
                  O === "y";
                }
                return !0;
              }).map((T) => [T.placement, T.overflows.filter((O) => O > 0).reduce((O, V) => O + V, 0)]).sort((T, O) => T[1] - O[1])[0]) == null ? void 0 : _[0];
              N && (I = N);
              break;
            }
            case "initialPlacement":
              I = i;
              break;
          }
        if (r !== I)
          return {
            reset: {
              placement: I
            }
          };
      }
      return {};
    }
  };
};
function qd(e, t) {
  return {
    top: e.top - t.height,
    right: e.right - t.width,
    bottom: e.bottom - t.height,
    left: e.left - t.width
  };
}
function Wd(e) {
  return Qw.some((t) => e[t] >= 0);
}
const Px = function(e) {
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
      } = bn(e, t);
      switch (r) {
        case "referenceHidden": {
          const a = await o.detectOverflow(t, {
            ...s,
            elementContext: "reference"
          }), i = qd(a, n.reference);
          return {
            data: {
              referenceHiddenOffsets: i,
              referenceHidden: Wd(i)
            }
          };
        }
        case "escaped": {
          const a = await o.detectOverflow(t, {
            ...s,
            altBoundary: !0
          }), i = qd(a, n.floating);
          return {
            data: {
              escapedOffsets: i,
              escaped: Wd(i)
            }
          };
        }
        default:
          return {};
      }
    }
  };
};
function hm(e) {
  const t = rn(...e.map((s) => s.left)), n = rn(...e.map((s) => s.top)), o = qt(...e.map((s) => s.right)), r = qt(...e.map((s) => s.bottom));
  return {
    x: t,
    y: n,
    width: o - t,
    height: r - n
  };
}
function Tx(e) {
  const t = e.slice().sort((r, s) => r.y - s.y), n = [];
  let o = null;
  for (let r = 0; r < t.length; r++) {
    const s = t[r];
    !o || s.y - o.y > o.height / 2 ? n.push([s]) : n[n.length - 1].push(s), o = s;
  }
  return n.map((r) => ao(hm(r)));
}
const Mx = function(e) {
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
      } = bn(e, t), f = Array.from(await (s.getClientRects == null ? void 0 : s.getClientRects(o.reference)) || []);
      if (!f.length)
        return {};
      const m = Tx(f), d = ao(hm(f)), h = Jl(i);
      function g() {
        if (m.length === 2 && (m[0].left > m[1].right || m[1].left > m[0].right) && l != null && u != null)
          return m.find((b) => l > b.left - h.left && l < b.right + h.right && u > b.top - h.top && u < b.bottom + h.bottom) || d;
        if (m.length >= 2) {
          if (en(n) === "y") {
            const M = m[0], A = m[m.length - 1], k = wn(n) === "top", L = M.top, P = A.bottom, z = k ? M.left : A.left, F = k ? M.right : A.right;
            return ao({
              x: z,
              y: L,
              width: F - z,
              height: P - L
            });
          }
          const b = wn(n) === "left", w = qt(...m.map((M) => M.right)), C = rn(...m.map((M) => M.left)), x = m.filter((M) => b ? M.left === C : M.right === w), j = x[0].top, E = x[x.length - 1].bottom;
          return ao({
            x: C,
            y: j,
            width: w - C,
            height: E - j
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
}, gm = /* @__PURE__ */ new Set(["left", "top"]);
async function Ax(e, t) {
  const {
    placement: n,
    platform: o,
    elements: r
  } = e, s = await (o.isRTL == null ? void 0 : o.isRTL(r.floating)), a = wn(n), i = qr(n), l = en(n) === "y", u = gm.has(a) ? -1 : 1, f = s && l ? -1 : 1, m = bn(t, e);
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
  return i && typeof g == "number" && (h = i === "end" ? g * -1 : g), l ? {
    x: h * f,
    y: d * u
  } : {
    x: d * u,
    y: h * f
  };
}
const Ix = function(e) {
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
      } = t, l = await Ax(t, e);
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
}, Dx = function(e) {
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
      } = bn(e, t), f = {
        x: n,
        y: o
      }, m = await s.detectOverflow(t, u), d = en(r), h = Gl(d);
      let g = f[h], v = f[d];
      const b = (C, x) => mm(x + m[C === "y" ? "top" : "left"], x, x - m[C === "y" ? "bottom" : "right"]);
      a && (g = b(h, g)), i && (v = b(d, v));
      const w = l.fn({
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
}, Lx = function(e) {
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
        crossAxis: m = !0
      } = bn(e, t), d = {
        x: r,
        y: s
      }, h = en(a), g = Gl(h);
      let v = d[g], b = d[h];
      const w = bn(u, t), C = typeof w == "number" ? {
        mainAxis: w,
        crossAxis: 0
      } : {
        mainAxis: (n = w.mainAxis) != null ? n : 0,
        crossAxis: (o = w.crossAxis) != null ? o : 0
      };
      if (f) {
        const E = g === "y" ? "height" : "width", M = i.reference[g] - i.floating[E] + C.mainAxis, A = i.reference[g] + i.reference[E] - C.mainAxis;
        v < M ? v = M : v > A && (v = A);
      }
      if (m) {
        var x, j;
        const E = g === "y" ? "width" : "height", M = gm.has(wn(a)), A = i.reference[h] - i.floating[E] + (M && ((x = l.offset) == null ? void 0 : x[h]) || 0) + (M ? 0 : C.crossAxis), k = i.reference[h] + i.reference[E] + (M ? 0 : ((j = l.offset) == null ? void 0 : j[h]) || 0) - (M ? C.crossAxis : 0);
        b < A ? b = A : b > k && (b = k);
      }
      return {
        [g]: v,
        [h]: b
      };
    }
  };
}, Ox = function(e) {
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
      } = bn(e, t), l = await r.detectOverflow(t, i), u = wn(n), f = qr(n), m = en(n) === "y", {
        width: d,
        height: h
      } = o.floating;
      let g, v;
      u === "top" || u === "bottom" ? (g = u, v = f === (await (r.isRTL == null ? void 0 : r.isRTL(s.floating)) ? "start" : "end") ? "left" : "right") : (v = u, g = f === "end" ? "top" : "bottom");
      const b = h - l.top - l.bottom, w = d - l.left - l.right, C = rn(h - l[g], b), x = rn(d - l[v], w), j = t.middlewareData.shift, E = !j;
      let M = C, A = x;
      j != null && j.enabled.x && (A = w), j != null && j.enabled.y && (M = b), E && !f && (m ? A = d - 2 * qt(l.left, l.right) : M = h - 2 * qt(l.top, l.bottom)), await a({
        ...t,
        availableWidth: A,
        availableHeight: M
      });
      const k = await r.getDimensions(s.floating);
      return d !== k.width || h !== k.height ? {
        reset: {
          rects: !0
        }
      } : {};
    }
  };
};
function vm(e) {
  const t = on(e);
  let n = parseFloat(t.width) || 0, o = parseFloat(t.height) || 0;
  const r = cn(e), s = r ? e.offsetWidth : n, a = r ? e.offsetHeight : o, i = $a(n) !== s || $a(o) !== a;
  return i && (n = s, o = a), {
    width: n,
    height: o,
    $: i
  };
}
function Zl(e) {
  return Be(e) ? e : e.contextElement;
}
function fr(e) {
  const t = Zl(e);
  if (!cn(t))
    return An(1);
  const n = t.getBoundingClientRect(), {
    width: o,
    height: r,
    $: s
  } = vm(t);
  let a = (s ? $a(n.width) : n.width) / o, i = (s ? $a(n.height) : n.height) / r;
  return (!a || !Number.isFinite(a)) && (a = 1), (!i || !Number.isFinite(i)) && (i = 1), {
    x: a,
    y: i
  };
}
const $x = /* @__PURE__ */ An(0);
function ym(e) {
  const t = yt(e);
  return !ui() || !t.visualViewport ? $x : {
    x: t.visualViewport.offsetLeft,
    y: t.visualViewport.offsetTop
  };
}
function zx(e, t, n) {
  return t === void 0 && (t = !1), !!n && t && n === yt(e);
}
function Oo(e, t, n, o) {
  t === void 0 && (t = !1), n === void 0 && (n = !1);
  const r = e.getBoundingClientRect(), s = Zl(e);
  let a = An(1);
  t && (o ? Be(o) && (a = fr(o)) : a = fr(e));
  const i = zx(s, n, o) ? ym(s) : An(0);
  let l = (r.left + i.x) / a.x, u = (r.top + i.y) / a.y, f = r.width / a.x, m = r.height / a.y;
  if (s && o) {
    const d = yt(s), h = Be(o) ? yt(o) : o;
    let g = d, v = Uc(g);
    for (; v && h !== g; ) {
      const b = fr(v), w = v.getBoundingClientRect(), C = on(v), x = w.left + (v.clientLeft + parseFloat(C.paddingLeft)) * b.x, j = w.top + (v.clientTop + parseFloat(C.paddingTop)) * b.y;
      l *= b.x, u *= b.y, f *= b.x, m *= b.y, l += x, u += j, g = yt(v), v = Uc(g);
    }
  }
  return ao({
    width: f,
    height: m,
    x: l,
    y: u
  });
}
function fi(e, t) {
  const n = di(e).scrollLeft;
  return t ? t.left + n : Oo(Bn(e)).left + n;
}
function bm(e, t) {
  const n = e.getBoundingClientRect(), o = n.left + t.scrollLeft - fi(e, n), r = n.top + t.scrollTop;
  return {
    x: o,
    y: r
  };
}
function Fx(e) {
  let {
    elements: t,
    rect: n,
    offsetParent: o,
    strategy: r
  } = e;
  const s = r === "fixed", a = Bn(o), i = t ? li(t.floating) : !1;
  if (o === a || i && s)
    return n;
  let l = {
    scrollLeft: 0,
    scrollTop: 0
  }, u = An(1);
  const f = An(0), m = cn(o);
  if ((m || !s) && ((Hr(o) !== "body" || ci(a)) && (l = di(o)), m)) {
    const h = Oo(o);
    u = fr(o), f.x = h.x + o.clientLeft, f.y = h.y + o.clientTop;
  }
  const d = a && !m && !s ? bm(a, l) : An(0);
  return {
    width: n.width * u.x,
    height: n.height * u.y,
    x: n.x * u.x - l.scrollLeft * u.x + f.x + d.x,
    y: n.y * u.y - l.scrollTop * u.y + f.y + d.y
  };
}
function _x(e) {
  return e.getClientRects ? Array.from(e.getClientRects()) : [];
}
function Bx(e) {
  const t = di(e), n = e.ownerDocument.body, o = qt(e.scrollWidth, e.clientWidth, n.scrollWidth, n.clientWidth), r = qt(e.scrollHeight, e.clientHeight, n.scrollHeight, n.clientHeight);
  let s = -t.scrollLeft + fi(e);
  const a = -t.scrollTop;
  return on(n).direction === "rtl" && (s += qt(e.clientWidth, n.clientWidth) - o), {
    width: o,
    height: r,
    x: s,
    y: a
  };
}
const Vx = 25;
function Hx(e, t, n) {
  n === void 0 && (n = "viewport");
  const o = n === "layoutViewport", r = yt(e), s = Bn(e), a = r.visualViewport;
  let i = s.clientWidth, l = s.clientHeight, u = 0, f = 0;
  if (a) {
    const d = !ui() || t === "fixed";
    o ? d || (u = -a.offsetLeft, f = -a.offsetTop) : (i = a.width, l = a.height, d && (u = a.offsetLeft, f = a.offsetTop));
  }
  if (fi(s) <= 0) {
    const d = s.ownerDocument, h = d.body, g = getComputedStyle(h), v = d.compatMode === "CSS1Compat" && parseFloat(g.marginLeft) + parseFloat(g.marginRight) || 0, b = Math.abs(s.clientWidth - h.clientWidth - v), w = getComputedStyle(s).scrollbarGutter === "stable both-edges" ? b / 2 : b;
    w <= Vx && (i -= w);
  }
  return {
    width: i,
    height: l,
    x: u,
    y: f
  };
}
function qx(e, t) {
  const n = Oo(e, !0, t === "fixed"), o = n.top + e.clientTop, r = n.left + e.clientLeft, s = fr(e), a = e.clientWidth * s.x, i = e.clientHeight * s.y, l = r * s.x, u = o * s.y;
  return {
    width: a,
    height: i,
    x: l,
    y: u
  };
}
function Ud(e, t, n) {
  let o;
  if (t === "viewport" || t === "layoutViewport")
    o = Hx(e, n, t);
  else if (t === "document")
    o = Bx(Bn(e));
  else if (Be(t))
    o = qx(t, n);
  else {
    const r = ym(e);
    o = {
      x: t.x - r.x,
      y: t.y - r.y,
      width: t.width,
      height: t.height
    };
  }
  return ao(o);
}
function Wx(e, t) {
  const n = t.get(e);
  if (n)
    return n;
  let o = Mn(e, [], !1).filter((i) => Be(i) && Hr(i) !== "body"), r = null;
  const s = on(e).position === "fixed";
  let a = s ? po(e) : e;
  for (; Be(a) && !so(a); ) {
    const i = on(a), l = Kl(a), u = r ? r.position : s ? "fixed" : "";
    !l && (u === "fixed" || u === "absolute" && i.position === "static") ? o = o.filter((m) => m !== a) : r = i, a = po(a);
  }
  return t.set(e, o), o;
}
function Ux(e) {
  let {
    element: t,
    boundary: n,
    rootBoundary: o,
    strategy: r
  } = e;
  const a = [...n === "clippingAncestors" ? li(t) ? [] : Wx(t, this._c) : [].concat(n), o], i = Ud(t, a[0], r);
  let l = i.top, u = i.right, f = i.bottom, m = i.left;
  for (let d = 1; d < a.length; d++) {
    const h = Ud(t, a[d], r);
    l = qt(h.top, l), u = rn(h.right, u), f = rn(h.bottom, f), m = qt(h.left, m);
  }
  return {
    width: u - m,
    height: f - l,
    x: m,
    y: l
  };
}
function Kx(e) {
  const {
    width: t,
    height: n
  } = vm(e);
  return {
    width: t,
    height: n
  };
}
function Gx(e, t, n) {
  const o = cn(t), r = Bn(t), s = n === "fixed", a = Oo(e, !0, s, t);
  let i = {
    scrollLeft: 0,
    scrollTop: 0
  };
  const l = An(0);
  if ((o || !s) && ((Hr(t) !== "body" || ci(r)) && (i = di(t)), o)) {
    const d = Oo(t, !0, s, t);
    l.x = d.x + t.clientLeft, l.y = d.y + t.clientTop;
  }
  !o && r && (l.x = fi(r));
  const u = r && !o && !s ? bm(r, i) : An(0), f = a.left + i.scrollLeft - l.x - u.x, m = a.top + i.scrollTop - l.y - u.y;
  return {
    x: f,
    y: m,
    width: a.width,
    height: a.height
  };
}
function cc(e) {
  return on(e).position === "static";
}
function Kd(e, t) {
  if (!cn(e) || on(e).position === "fixed")
    return null;
  if (t)
    return t(e);
  let n = e.offsetParent;
  return Bn(e) === n && (n = n.ownerDocument.body), n;
}
function wm(e, t) {
  const n = yt(e);
  if (li(e))
    return n;
  if (!cn(e)) {
    let r = po(e);
    for (; r && !so(r); ) {
      if (Be(r) && !cc(r))
        return r;
      r = po(r);
    }
    return n;
  }
  let o = Kd(e, t);
  for (; o && Xw(o) && cc(o); )
    o = Kd(o, t);
  return o && so(o) && cc(o) && !Kl(o) ? n : o || Zw(e) || n;
}
const Xx = async function(e) {
  const t = this.getOffsetParent || wm, n = this.getDimensions, o = await n(e.floating);
  return {
    reference: Gx(e.reference, await t(e.floating), e.strategy),
    floating: {
      x: 0,
      y: 0,
      width: o.width,
      height: o.height
    }
  };
};
function Yx(e) {
  return on(e).direction === "rtl";
}
const Jx = {
  convertOffsetParentRelativeRectToViewportRelativeRect: Fx,
  getDocumentElement: Bn,
  getClippingRect: Ux,
  getOffsetParent: wm,
  getElementRects: Xx,
  getClientRects: _x,
  getDimensions: Kx,
  getScale: fr,
  isElement: Be,
  isRTL: Yx
};
function xm(e, t) {
  return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function Zx(e, t, n) {
  let o = null, r;
  const s = Bn(e);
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
    const w = na(g), C = na(s.clientWidth - (h + v)), x = na(s.clientHeight - (g + b)), j = na(h), M = {
      rootMargin: -w + "px " + -C + "px " + -x + "px " + -j + "px",
      threshold: qt(0, rn(1, m)) || 1
    };
    let A = !0;
    function k(L) {
      const P = L[0].intersectionRatio;
      if (!xm(d, e.getBoundingClientRect()))
        return i();
      if (P !== m) {
        if (!A)
          return i();
        P ? i(!1, P) : r = setTimeout(() => {
          i(!1, 1e-7);
        }, 1e3);
      }
      A = !1;
    }
    try {
      o = new IntersectionObserver(k, {
        ...M,
        // Handle <iframe>s
        root: s.ownerDocument
      });
    } catch {
      o = new IntersectionObserver(k, M);
    }
    o.observe(e);
  }
  const l = yt(e), u = () => i(n);
  return l.addEventListener("resize", u), i(!0), () => {
    l.removeEventListener("resize", u), a();
  };
}
function Xc(e, t, n, o) {
  o === void 0 && (o = {});
  const {
    ancestorScroll: r = !0,
    ancestorResize: s = !0,
    elementResize: a = typeof ResizeObserver == "function",
    layoutShift: i = typeof IntersectionObserver == "function",
    animationFrame: l = !1
  } = o, u = Zl(e), f = r || s ? [...u ? Mn(u) : [], ...t ? Mn(t) : []] : [];
  f.forEach((w) => {
    r && w.addEventListener("scroll", n), s && w.addEventListener("resize", n);
  });
  const m = u && i ? Zx(u, n, s) : null;
  let d = -1, h = null;
  a && (h = new ResizeObserver((w) => {
    let [C] = w;
    C && C.target === u && h && t && (h.unobserve(t), cancelAnimationFrame(d), d = requestAnimationFrame(() => {
      var x;
      (x = h) == null || x.observe(t);
    })), n();
  }), u && !l && h.observe(u), t && h.observe(t));
  let g, v = l ? Oo(e) : null;
  l && b();
  function b() {
    const w = Oo(e);
    v && !xm(v, w) && n(), v = w, g = requestAnimationFrame(b);
  }
  return n(), () => {
    var w;
    f.forEach((C) => {
      r && C.removeEventListener("scroll", n), s && C.removeEventListener("resize", n);
    }), m?.(), (w = h) == null || w.disconnect(), h = null, l && cancelAnimationFrame(g);
  };
}
const Qx = Ix, e0 = Dx, t0 = Nx, n0 = Ox, o0 = Px, Gd = Rx, r0 = Mx, s0 = Lx, a0 = (e, t, n) => {
  const o = /* @__PURE__ */ new Map(), r = n ?? {}, s = {
    ...Jx,
    ...r.platform,
    _c: o
  };
  return Ex(e, t, {
    ...r,
    platform: s
  });
};
var i0 = typeof document < "u", c0 = function() {
}, ga = i0 ? p.useLayoutEffect : c0;
function Fa(e, t) {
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
        if (!Fa(e[o], t[o]))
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
      if (!(s === "_owner" && e.$$typeof) && !Fa(e[s], t[s]))
        return !1;
    }
    return !0;
  }
  return e !== e && t !== t;
}
function Sm(e) {
  return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function Xd(e, t) {
  const n = Sm(e);
  return Math.round(t * n) / n;
}
function lc(e) {
  const t = p.useRef(e);
  return ga(() => {
    t.current = e;
  }), t;
}
function l0(e) {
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
  } = e, [f, m] = p.useState({
    x: 0,
    y: 0,
    strategy: n,
    placement: t,
    middlewareData: {},
    isPositioned: !1
  }), [d, h] = p.useState(o);
  Fa(d, o) || h(o);
  const [g, v] = p.useState(null), [b, w] = p.useState(null), C = p.useCallback((T) => {
    T !== M.current && (M.current = T, v(T));
  }, []), x = p.useCallback((T) => {
    T !== A.current && (A.current = T, w(T));
  }, []), j = s || g, E = a || b, M = p.useRef(null), A = p.useRef(null), k = p.useRef(f), L = l != null, P = lc(l), z = lc(r), F = lc(u), _ = p.useCallback(() => {
    if (!M.current || !A.current)
      return;
    const T = {
      placement: t,
      strategy: n,
      middleware: d
    };
    z.current && (T.platform = z.current), a0(M.current, A.current, T).then((O) => {
      const V = {
        ...O,
        // The floating element's position may be recomputed while it's closed
        // but still mounted (such as when transitioning out). To ensure
        // `isPositioned` will be `false` initially on the next open, avoid
        // setting it to `true` when `open === false` (must be specified).
        isPositioned: F.current !== !1
      };
      D.current && !Fa(k.current, V) && (k.current = V, hn.flushSync(() => {
        m(V);
      }));
    });
  }, [d, t, n, z, F]);
  ga(() => {
    u === !1 && k.current.isPositioned && (k.current.isPositioned = !1, m((T) => ({
      ...T,
      isPositioned: !1
    })));
  }, [u]);
  const D = p.useRef(!1);
  ga(() => (D.current = !0, () => {
    D.current = !1;
  }), []), ga(() => {
    if (j && (M.current = j), E && (A.current = E), j && E) {
      if (P.current)
        return P.current(j, E, _);
      _();
    }
  }, [j, E, _, P, L]);
  const H = p.useMemo(() => ({
    reference: M,
    floating: A,
    setReference: C,
    setFloating: x
  }), [C, x]), I = p.useMemo(() => ({
    reference: j,
    floating: E
  }), [j, E]), N = p.useMemo(() => {
    const T = {
      position: n,
      left: 0,
      top: 0
    };
    if (!I.floating)
      return T;
    const O = Xd(I.floating, f.x), V = Xd(I.floating, f.y);
    return i ? {
      ...T,
      transform: "translate(" + O + "px, " + V + "px)",
      ...Sm(I.floating) >= 1.5 && {
        willChange: "transform"
      }
    } : {
      position: n,
      left: O,
      top: V
    };
  }, [n, i, I.floating, f.x, f.y]);
  return p.useMemo(() => ({
    ...f,
    update: _,
    refs: H,
    elements: I,
    floatingStyles: N
  }), [f, _, H, I, N]);
}
const u0 = (e) => {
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
      return o && t(o) ? o.current != null ? Gd({
        element: o.current,
        padding: r
      }).fn(n) : {} : o ? Gd({
        element: o,
        padding: r
      }).fn(n) : {};
    }
  };
}, jm = (e, t) => {
  const n = Qx(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, Ql = (e, t) => {
  const n = e0(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, d0 = (e, t) => ({
  fn: s0(e).fn,
  options: [e, t]
}), Yc = (e, t) => {
  const n = t0(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, f0 = (e, t) => {
  const n = n0(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, p0 = (e, t) => {
  const n = o0(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, as = (e, t) => {
  const n = r0(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, Cm = (e, t) => {
  const n = u0(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
};
function km(e) {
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
const m0 = "data-floating-ui-focusable", Yd = "active", Jd = "selected", h0 = {
  ..._p
};
let Zd = !1, g0 = 0;
const Qd = () => (
  // Ensure the id is unique with multiple independent versions of Floating UI
  // on <React 18
  "floating-ui-" + Math.random().toString(36).slice(2, 6) + g0++
);
function v0() {
  const [e, t] = p.useState(() => Zd ? Qd() : void 0);
  return vn(() => {
    e == null && t(Qd());
  }, []), p.useEffect(() => {
    Zd = !0;
  }, []), e;
}
const y0 = h0.useId, Em = y0 || v0;
function b0() {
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
const w0 = /* @__PURE__ */ p.createContext(null), x0 = /* @__PURE__ */ p.createContext(null), eu = () => {
  var e;
  return ((e = p.useContext(w0)) == null ? void 0 : e.id) || null;
}, tu = () => p.useContext(x0);
function nu(e) {
  return "data-floating-ui-" + e;
}
function xt(e) {
  e.current !== -1 && (clearTimeout(e.current), e.current = -1);
}
const ef = /* @__PURE__ */ nu("safe-polygon");
function va(e, t, n) {
  if (n && !Gc(n))
    return 0;
  if (typeof e == "number")
    return e;
  if (typeof e == "function") {
    const o = e();
    return typeof o == "number" ? o : o?.[t];
  }
  return e?.[t];
}
function uc(e) {
  return typeof e == "function" ? e() : e;
}
function Rm(e, t) {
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
    restMs: m = 0,
    move: d = !0
  } = t, h = tu(), g = eu(), v = oa(u), b = oa(l), w = oa(n), C = oa(m), x = p.useRef(), j = p.useRef(-1), E = p.useRef(), M = p.useRef(-1), A = p.useRef(!0), k = p.useRef(!1), L = p.useRef(() => {
  }), P = p.useRef(!1), z = fn(() => {
    var N;
    const T = (N = r.current.openEvent) == null ? void 0 : N.type;
    return T?.includes("mouse") && T !== "mousedown";
  });
  p.useEffect(() => {
    if (!i) return;
    function N(T) {
      let {
        open: O
      } = T;
      O || (xt(j), xt(M), A.current = !0, P.current = !1);
    }
    return s.on("openchange", N), () => {
      s.off("openchange", N);
    };
  }, [i, s]), p.useEffect(() => {
    if (!i || !v.current || !n) return;
    function N(O) {
      z() && o(!1, O, "hover");
    }
    const T = Ro(a.floating).documentElement;
    return T.addEventListener("mouseleave", N), () => {
      T.removeEventListener("mouseleave", N);
    };
  }, [a.floating, n, o, i, v, z]);
  const F = p.useCallback(function(N, T, O) {
    T === void 0 && (T = !0), O === void 0 && (O = "hover");
    const V = va(b.current, "close", x.current);
    V && !E.current ? (xt(j), j.current = window.setTimeout(() => o(!1, N, O), V)) : T && (xt(j), o(!1, N, O));
  }, [b, o]), _ = fn(() => {
    L.current(), E.current = void 0;
  }), D = fn(() => {
    if (k.current) {
      const N = Ro(a.floating).body;
      N.style.pointerEvents = "", N.removeAttribute(ef), k.current = !1;
    }
  }), H = fn(() => r.current.openEvent ? ["click", "mousedown"].includes(r.current.openEvent.type) : !1);
  p.useEffect(() => {
    if (!i) return;
    function N($) {
      if (xt(j), A.current = !1, f && !Gc(x.current) || uc(C.current) > 0 && !va(b.current, "open"))
        return;
      const q = va(b.current, "open", x.current);
      q ? j.current = window.setTimeout(() => {
        w.current || o(!0, $, "hover");
      }, q) : n || o(!0, $, "hover");
    }
    function T($) {
      if (H()) {
        D();
        return;
      }
      L.current();
      const q = Ro(a.floating);
      if (xt(M), P.current = !1, v.current && r.current.floatingContext) {
        n || xt(j), E.current = v.current({
          ...r.current.floatingContext,
          tree: h,
          x: $.clientX,
          y: $.clientY,
          onClose() {
            D(), _(), H() || F($, !0, "safe-polygon");
          }
        });
        const X = E.current;
        q.addEventListener("mousemove", X), L.current = () => {
          q.removeEventListener("mousemove", X);
        };
        return;
      }
      (x.current !== "touch" || !fs(a.floating, $.relatedTarget)) && F($);
    }
    function O($) {
      H() || r.current.floatingContext && (v.current == null || v.current({
        ...r.current.floatingContext,
        tree: h,
        x: $.clientX,
        y: $.clientY,
        onClose() {
          D(), _(), H() || F($);
        }
      })($));
    }
    function V() {
      xt(j);
    }
    function B($) {
      H() || F($, !1);
    }
    if (Be(a.domReference)) {
      const $ = a.domReference, q = a.floating;
      return n && $.addEventListener("mouseleave", O), d && $.addEventListener("mousemove", N, {
        once: !0
      }), $.addEventListener("mouseenter", N), $.addEventListener("mouseleave", T), q && (q.addEventListener("mouseleave", O), q.addEventListener("mouseenter", V), q.addEventListener("mouseleave", B)), () => {
        n && $.removeEventListener("mouseleave", O), d && $.removeEventListener("mousemove", N), $.removeEventListener("mouseenter", N), $.removeEventListener("mouseleave", T), q && (q.removeEventListener("mouseleave", O), q.removeEventListener("mouseenter", V), q.removeEventListener("mouseleave", B));
      };
    }
  }, [a, i, e, f, d, F, _, D, o, n, w, h, b, v, r, H, C]), vn(() => {
    var N;
    if (i && n && (N = v.current) != null && (N = N.__options) != null && N.blockPointerEvents && z()) {
      k.current = !0;
      const O = a.floating;
      if (Be(a.domReference) && O) {
        var T;
        const V = Ro(a.floating).body;
        V.setAttribute(ef, "");
        const B = a.domReference, $ = h == null || (T = h.nodesRef.current.find((q) => q.id === g)) == null || (T = T.context) == null ? void 0 : T.elements.floating;
        return $ && ($.style.pointerEvents = ""), V.style.pointerEvents = "none", B.style.pointerEvents = "auto", O.style.pointerEvents = "auto", () => {
          V.style.pointerEvents = "", B.style.pointerEvents = "", O.style.pointerEvents = "";
        };
      }
    }
  }, [i, n, g, a, h, v, z]), vn(() => {
    n || (x.current = void 0, P.current = !1, _(), D());
  }, [n, _, D]), p.useEffect(() => () => {
    _(), xt(j), xt(M), D();
  }, [i, a.domReference, _, D]);
  const I = p.useMemo(() => {
    function N(T) {
      x.current = T.pointerType;
    }
    return {
      onPointerDown: N,
      onPointerEnter: N,
      onMouseMove(T) {
        const {
          nativeEvent: O
        } = T;
        function V() {
          !A.current && !w.current && o(!0, O, "hover");
        }
        f && !Gc(x.current) || n || uc(C.current) === 0 || P.current && T.movementX ** 2 + T.movementY ** 2 < 2 || (xt(M), x.current === "touch" ? V() : (P.current = !0, M.current = window.setTimeout(V, uc(C.current))));
      }
    };
  }, [f, o, n, w, C]);
  return p.useMemo(() => i ? {
    reference: I
  } : {}, [i, I]);
}
const Jc = () => {
}, Nm = /* @__PURE__ */ p.createContext({
  delay: 0,
  initialDelay: 0,
  timeoutMs: 0,
  currentId: null,
  setCurrentId: Jc,
  setState: Jc,
  isInstantPhase: !1
}), S0 = () => p.useContext(Nm);
function j0(e) {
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
  return vn(() => {
    r.currentId ? a.current === null ? a.current = r.currentId : r.isInstantPhase || s({
      isInstantPhase: !0
    }) : (r.isInstantPhase && s({
      isInstantPhase: !1
    }), a.current = null);
  }, [r.currentId, r.isInstantPhase]), /* @__PURE__ */ c.jsx(Nm.Provider, {
    value: p.useMemo(() => ({
      ...r,
      setState: s,
      setCurrentId: i
    }), [r, i]),
    children: t
  });
}
function C0(e, t) {
  t === void 0 && (t = {});
  const {
    open: n,
    onOpenChange: o,
    floatingId: r
  } = e, {
    id: s,
    enabled: a = !0
  } = t, i = s ?? r, l = S0(), {
    currentId: u,
    setCurrentId: f,
    initialDelay: m,
    setState: d,
    timeoutMs: h
  } = l;
  return vn(() => {
    a && u && (d({
      delay: {
        open: 1,
        close: va(m, "close")
      }
    }), u !== i && o(!1));
  }, [a, i, o, d, u, m]), vn(() => {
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
  }, [a, n, d, u, i, o, m, h]), vn(() => {
    a && (f === Jc || !n || f(i));
  }, [a, n, f, i]), l;
}
function dc(e, t) {
  if (!e || !t)
    return !1;
  const n = t.getRootNode == null ? void 0 : t.getRootNode();
  if (e.contains(t))
    return !0;
  if (n && Oa(n)) {
    let o = t;
    for (; o; ) {
      if (e === o)
        return !0;
      o = o.parentNode || o.host;
    }
  }
  return !1;
}
function k0(e) {
  return "composedPath" in e ? e.composedPath()[0] : e.target;
}
const E0 = {
  pointerdown: "onPointerDown",
  mousedown: "onMouseDown",
  click: "onClick"
}, R0 = {
  pointerdown: "onPointerDownCapture",
  mousedown: "onMouseDownCapture",
  click: "onClickCapture"
}, tf = (e) => {
  var t, n;
  return {
    escapeKey: typeof e == "boolean" ? e : (t = e?.escapeKey) != null ? t : !1,
    outsidePress: typeof e == "boolean" ? e : (n = e?.outsidePress) != null ? n : !0
  };
};
function N0(e, t) {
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
    referencePressEvent: m = "pointerdown",
    ancestorScroll: d = !1,
    bubbles: h,
    capture: g
  } = t, v = tu(), b = fn(typeof l == "function" ? l : () => !1), w = typeof l == "function" ? b : l, C = p.useRef(!1), {
    escapeKey: x,
    outsidePress: j
  } = tf(h), {
    escapeKey: E,
    outsidePress: M
  } = tf(g), A = p.useRef(!1), k = fn((D) => {
    var H;
    if (!n || !a || !i || D.key !== "Escape" || A.current)
      return;
    const I = (H = s.current.floatingContext) == null ? void 0 : H.nodeId, N = v ? ha(v.nodesRef.current, I) : [];
    if (!x && (D.stopPropagation(), N.length > 0)) {
      let T = !0;
      if (N.forEach((O) => {
        var V;
        if ((V = O.context) != null && V.open && !O.context.dataRef.current.__escapeKeyBubbles) {
          T = !1;
          return;
        }
      }), !T)
        return;
    }
    o(!1, yx(D) ? D.nativeEvent : D, "escape-key");
  }), L = fn((D) => {
    var H;
    const I = () => {
      var N;
      k(D), (N = ar(D)) == null || N.removeEventListener("keydown", I);
    };
    (H = ar(D)) == null || H.addEventListener("keydown", I);
  }), P = fn((D) => {
    var H;
    const I = s.current.insideReactTree;
    s.current.insideReactTree = !1;
    const N = C.current;
    if (C.current = !1, u === "click" && N || I || typeof w == "function" && !w(D))
      return;
    const T = ar(D), O = "[" + nu("inert") + "]", V = Ro(r.floating).querySelectorAll(O);
    let B = Be(T) ? T : null;
    for (; B && !so(B); ) {
      const X = po(B);
      if (so(X) || !Be(X))
        break;
      B = X;
    }
    if (V.length && Be(T) && !mx(T) && // Clicked on a direct ancestor (e.g. FloatingOverlay).
    !fs(T, r.floating) && // If the target root element contains none of the markers, then the
    // element was injected after the floating element rendered.
    Array.from(V).every((X) => !fs(B, X)))
      return;
    if (cn(T) && _) {
      const X = so(T), ee = on(T), oe = /auto|scroll/, ne = X || oe.test(ee.overflowX), fe = X || oe.test(ee.overflowY), Y = ne && T.clientWidth > 0 && T.scrollWidth > T.clientWidth, W = fe && T.clientHeight > 0 && T.scrollHeight > T.clientHeight, ae = ee.direction === "rtl", de = W && (ae ? D.offsetX <= T.offsetWidth - T.clientWidth : D.offsetX > T.clientWidth), be = Y && D.offsetY > T.clientHeight;
      if (de || be)
        return;
    }
    const $ = (H = s.current.floatingContext) == null ? void 0 : H.nodeId, q = v && ha(v.nodesRef.current, $).some((X) => {
      var ee;
      return ic(D, (ee = X.context) == null ? void 0 : ee.elements.floating);
    });
    if (ic(D, r.floating) || ic(D, r.domReference) || q)
      return;
    const G = v ? ha(v.nodesRef.current, $) : [];
    if (G.length > 0) {
      let X = !0;
      if (G.forEach((ee) => {
        var oe;
        if ((oe = ee.context) != null && oe.open && !ee.context.dataRef.current.__outsidePressBubbles) {
          X = !1;
          return;
        }
      }), !X)
        return;
    }
    o(!1, D, "outside-press");
  }), z = fn((D) => {
    var H;
    const I = () => {
      var N;
      P(D), (N = ar(D)) == null || N.removeEventListener(u, I);
    };
    (H = ar(D)) == null || H.addEventListener(u, I);
  });
  p.useEffect(() => {
    if (!n || !a)
      return;
    s.current.__escapeKeyBubbles = x, s.current.__outsidePressBubbles = j;
    let D = -1;
    function H(V) {
      o(!1, V, "ancestor-scroll");
    }
    function I() {
      window.clearTimeout(D), A.current = !0;
    }
    function N() {
      D = window.setTimeout(
        () => {
          A.current = !1;
        },
        // 0ms or 1ms don't work in Safari. 5ms appears to consistently work.
        // Only apply to WebKit for the test to remain 0ms.
        ui() ? 5 : 0
      );
    }
    const T = Ro(r.floating);
    i && (T.addEventListener("keydown", E ? L : k, E), T.addEventListener("compositionstart", I), T.addEventListener("compositionend", N)), w && T.addEventListener(u, M ? z : P, M);
    let O = [];
    return d && (Be(r.domReference) && (O = Mn(r.domReference)), Be(r.floating) && (O = O.concat(Mn(r.floating))), !Be(r.reference) && r.reference && r.reference.contextElement && (O = O.concat(Mn(r.reference.contextElement)))), O = O.filter((V) => {
      var B;
      return V !== ((B = T.defaultView) == null ? void 0 : B.visualViewport);
    }), O.forEach((V) => {
      V.addEventListener("scroll", H);
    }), () => {
      i && (T.removeEventListener("keydown", E ? L : k, E), T.removeEventListener("compositionstart", I), T.removeEventListener("compositionend", N)), w && T.removeEventListener(u, M ? z : P, M), O.forEach((V) => {
        V.removeEventListener("scroll", H);
      }), window.clearTimeout(D);
    };
  }, [s, r, i, w, u, n, o, d, a, x, j, k, E, L, P, M, z]), p.useEffect(() => {
    s.current.insideReactTree = !1;
  }, [s, w, u]);
  const F = p.useMemo(() => ({
    onKeyDown: k,
    ...f && {
      [E0[m]]: (D) => {
        o(!1, D.nativeEvent, "reference-press");
      },
      ...m !== "click" && {
        onClick(D) {
          o(!1, D.nativeEvent, "reference-press");
        }
      }
    }
  }), [k, o, f, m]), _ = p.useMemo(() => {
    function D(H) {
      H.button === 0 && (C.current = !0);
    }
    return {
      onKeyDown: k,
      onMouseDown: D,
      onMouseUp: D,
      [R0[u]]: () => {
        s.current.insideReactTree = !0;
      }
    };
  }, [k, u, s]);
  return p.useMemo(() => a ? {
    reference: F,
    floating: _
  } : {}, [a, F, _]);
}
function P0(e) {
  const {
    open: t = !1,
    onOpenChange: n,
    elements: o
  } = e, r = Em(), s = p.useRef({}), [a] = p.useState(() => b0()), i = eu() != null, [l, u] = p.useState(o.reference), f = fn((h, g, v) => {
    s.current.openEvent = h ? g : void 0, a.emit("openchange", {
      open: h,
      event: g,
      reason: v,
      nested: i
    }), n?.(h, g, v);
  }), m = p.useMemo(() => ({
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
    refs: m
  }), [t, f, d, a, r, m]);
}
function pi(e) {
  var t, n;
  let {
    elements: o,
    ...r
  } = e === void 0 ? {} : e;
  const {
    nodeId: s
  } = r, a = P0({
    ...r,
    elements: {
      reference: (t = o?.reference) != null ? t : null,
      floating: (n = o?.floating) != null ? n : null
    }
  }), i = r.rootContext || a, l = i.elements, [u, f] = p.useState(null), [m, d] = p.useState(null), g = l?.domReference || u, v = p.useRef(null), b = tu();
  vn(() => {
    g && (v.current = g);
  }, [g]);
  const w = l0({
    ...r,
    elements: {
      ...l,
      ...m && {
        reference: m
      }
    }
  }), C = p.useCallback((A) => {
    const k = Be(A) ? {
      getBoundingClientRect: () => A.getBoundingClientRect(),
      getClientRects: () => A.getClientRects(),
      contextElement: A
    } : A;
    d(k), w.refs.setReference(k);
  }, [w.refs]), x = p.useCallback((A) => {
    (Be(A) || A === null) && (v.current = A, f(A)), (Be(w.refs.reference.current) || w.refs.reference.current === null || // Don't allow setting virtual elements using the old technique back to
    // `null` to support `positionReference` + an unstable `reference`
    // callback ref.
    A !== null && !Be(A)) && w.refs.setReference(A);
  }, [w.refs]), j = p.useMemo(() => ({
    ...w.refs,
    setReference: x,
    setPositionReference: C,
    domReference: v
  }), [w.refs, x, C]), E = p.useMemo(() => ({
    ...w.elements,
    domReference: g
  }), [w.elements, g]), M = p.useMemo(() => ({
    ...w,
    ...i,
    refs: j,
    elements: E,
    nodeId: s
  }), [w, j, E, s, i]);
  return vn(() => {
    i.dataRef.current.floatingContext = M;
    const A = b?.nodesRef.current.find((k) => k.id === s);
    A && (A.context = M);
  }), p.useMemo(() => ({
    ...w,
    context: M,
    refs: j,
    elements: E
  }), [w, j, E, M]);
}
function fc() {
  return dx() && ux();
}
function T0(e, t) {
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
  } = t, u = p.useRef(!1), f = p.useRef(-1), m = p.useRef(!0);
  p.useEffect(() => {
    if (!i) return;
    const h = yt(a.domReference);
    function g() {
      !n && cn(a.domReference) && a.domReference === Vd(Ro(a.domReference)) && (u.current = !0);
    }
    function v() {
      m.current = !0;
    }
    function b() {
      m.current = !1;
    }
    return h.addEventListener("blur", g), fc() && (h.addEventListener("keydown", v, !0), h.addEventListener("pointerdown", b, !0)), () => {
      h.removeEventListener("blur", g), fc() && (h.removeEventListener("keydown", v, !0), h.removeEventListener("pointerdown", b, !0));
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
    xt(f);
  }, []);
  const d = p.useMemo(() => ({
    onMouseLeave() {
      u.current = !1;
    },
    onFocus(h) {
      if (u.current) return;
      const g = ar(h.nativeEvent);
      if (l && Be(g)) {
        if (fc() && !h.relatedTarget) {
          if (!m.current && !hx(g))
            return;
        } else if (!gx(g))
          return;
      }
      o(!0, h.nativeEvent, "focus");
    },
    onBlur(h) {
      u.current = !1;
      const g = h.relatedTarget, v = h.nativeEvent, b = Be(g) && g.hasAttribute(nu("focus-guard")) && g.getAttribute("data-type") === "outside";
      f.current = window.setTimeout(() => {
        var w;
        const C = Vd(a.domReference ? a.domReference.ownerDocument : document);
        !g && C === a.domReference || fs((w = s.current.floatingContext) == null ? void 0 : w.refs.floating.current, C) || fs(a.domReference, C) || b || o(!1, v, "focus");
      });
    }
  }), [s, a.domReference, o, l]);
  return p.useMemo(() => i ? {
    reference: d
  } : {}, [i, d]);
}
function pc(e, t, n) {
  const o = /* @__PURE__ */ new Map(), r = n === "item";
  let s = e;
  if (r && e) {
    const {
      [Yd]: a,
      [Jd]: i,
      ...l
    } = e;
    s = l;
  }
  return {
    ...n === "floating" && {
      tabIndex: -1,
      [m0]: ""
    },
    ...s,
    ...t.map((a) => {
      const i = a ? a[n] : null;
      return typeof i == "function" ? e ? i(e) : null : i;
    }).concat(e).reduce((a, i) => (i && Object.entries(i).forEach((l) => {
      let [u, f] = l;
      if (!(r && [Yd, Jd].includes(u)))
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
function Pm(e) {
  e === void 0 && (e = []);
  const t = e.map((i) => i?.reference), n = e.map((i) => i?.floating), o = e.map((i) => i?.item), r = p.useCallback(
    (i) => pc(i, e, "reference"),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    t
  ), s = p.useCallback(
    (i) => pc(i, e, "floating"),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    n
  ), a = p.useCallback(
    (i) => pc(i, e, "item"),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    o
  );
  return p.useMemo(() => ({
    getReferenceProps: r,
    getFloatingProps: s,
    getItemProps: a
  }), [r, s, a]);
}
const M0 = /* @__PURE__ */ new Map([["select", "listbox"], ["combobox", "listbox"], ["label", !1]]);
function A0(e, t) {
  var n, o;
  t === void 0 && (t = {});
  const {
    open: r,
    elements: s,
    floatingId: a
  } = e, {
    enabled: i = !0,
    role: l = "dialog"
  } = t, u = Em(), f = ((n = s.domReference) == null ? void 0 : n.id) || u, m = p.useMemo(() => {
    var C;
    return ((C = vx(s.floating)) == null ? void 0 : C.id) || a;
  }, [s.floating, a]), d = (o = M0.get(l)) != null ? o : l, g = eu() != null, v = p.useMemo(() => d === "tooltip" || l === "label" ? {
    ["aria-" + (l === "label" ? "labelledby" : "describedby")]: r ? m : void 0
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
    ...l === "select" && {
      "aria-autocomplete": "none"
    },
    ...l === "combobox" && {
      "aria-autocomplete": "list"
    }
  }, [d, m, g, r, f, l]), b = p.useMemo(() => {
    const C = {
      id: m,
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
  }, [d, m, f, l]), w = p.useCallback((C) => {
    let {
      active: x,
      selected: j
    } = C;
    const E = {
      role: "option",
      ...x && {
        id: m + "-fui-option"
      }
    };
    switch (l) {
      case "select":
      case "combobox":
        return {
          ...E,
          "aria-selected": j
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
function Tm(e, t, n) {
  return n === void 0 && (n = !0), e.filter((r) => {
    var s;
    return r.parentId === t && (!n || ((s = r.context) == null ? void 0 : s.open));
  }).flatMap((r) => [r, ...Tm(e, r.id, n)]);
}
function nf(e, t) {
  const [n, o] = e;
  let r = !1;
  const s = t.length;
  for (let a = 0, i = s - 1; a < s; i = a++) {
    const [l, u] = t[a] || [0, 0], [f, m] = t[i] || [0, 0];
    u >= o != m >= o && n <= (f - l) * (o - u) / (m - u) + l && (r = !r);
  }
  return r;
}
function I0(e, t) {
  return e[0] >= t.x && e[0] <= t.x + t.width && e[1] >= t.y && e[1] <= t.y + t.height;
}
function Mm(e) {
  e === void 0 && (e = {});
  const {
    buffer: t = 0.5,
    blockPointerEvents: n = !1,
    requireIntent: o = !0
  } = e, r = {
    current: -1
  };
  let s = !1, a = null, i = null, l = typeof performance < "u" ? performance.now() : 0;
  function u(m, d) {
    const h = performance.now(), g = h - l;
    if (a === null || i === null || g === 0)
      return a = m, i = d, l = h, null;
    const v = m - a, b = d - i, C = Math.sqrt(v * v + b * b) / g;
    return a = m, i = d, l = h, C;
  }
  const f = (m) => {
    let {
      x: d,
      y: h,
      placement: g,
      elements: v,
      onClose: b,
      nodeId: w,
      tree: C
    } = m;
    return function(j) {
      function E() {
        xt(r), b();
      }
      if (xt(r), !v.domReference || !v.floating || g == null || d == null || h == null)
        return;
      const {
        clientX: M,
        clientY: A
      } = j, k = [M, A], L = k0(j), P = j.type === "mouseleave", z = dc(v.floating, L), F = dc(v.domReference, L), _ = v.domReference.getBoundingClientRect(), D = v.floating.getBoundingClientRect(), H = g.split("-")[0], I = d > D.right - D.width / 2, N = h > D.bottom - D.height / 2, T = I0(k, _), O = D.width > _.width, V = D.height > _.height, B = (O ? _ : D).left, $ = (O ? _ : D).right, q = (V ? _ : D).top, G = (V ? _ : D).bottom;
      if (z && (s = !0, !P))
        return;
      if (F && (s = !1), F && !P) {
        s = !0;
        return;
      }
      if (P && Be(j.relatedTarget) && dc(v.floating, j.relatedTarget) || C && Tm(C.nodesRef.current, w).length)
        return;
      if (H === "top" && h >= _.bottom - 1 || H === "bottom" && h <= _.top + 1 || H === "left" && d >= _.right - 1 || H === "right" && d <= _.left + 1)
        return E();
      let X = [];
      switch (H) {
        case "top":
          X = [[B, _.top + 1], [B, D.bottom - 1], [$, D.bottom - 1], [$, _.top + 1]];
          break;
        case "bottom":
          X = [[B, D.top + 1], [B, _.bottom - 1], [$, _.bottom - 1], [$, D.top + 1]];
          break;
        case "left":
          X = [[D.right - 1, G], [D.right - 1, q], [_.left + 1, q], [_.left + 1, G]];
          break;
        case "right":
          X = [[_.right - 1, G], [_.right - 1, q], [D.left + 1, q], [D.left + 1, G]];
          break;
      }
      function ee(oe) {
        let [ne, fe] = oe;
        switch (H) {
          case "top": {
            const Y = [O ? ne + t / 2 : I ? ne + t * 4 : ne - t * 4, fe + t + 1], W = [O ? ne - t / 2 : I ? ne + t * 4 : ne - t * 4, fe + t + 1], ae = [[D.left, I || O ? D.bottom - t : D.top], [D.right, I ? O ? D.bottom - t : D.top : D.bottom - t]];
            return [Y, W, ...ae];
          }
          case "bottom": {
            const Y = [O ? ne + t / 2 : I ? ne + t * 4 : ne - t * 4, fe - t], W = [O ? ne - t / 2 : I ? ne + t * 4 : ne - t * 4, fe - t], ae = [[D.left, I || O ? D.top + t : D.bottom], [D.right, I ? O ? D.top + t : D.bottom : D.top + t]];
            return [Y, W, ...ae];
          }
          case "left": {
            const Y = [ne + t + 1, V ? fe + t / 2 : N ? fe + t * 4 : fe - t * 4], W = [ne + t + 1, V ? fe - t / 2 : N ? fe + t * 4 : fe - t * 4];
            return [...[[N || V ? D.right - t : D.left, D.top], [N ? V ? D.right - t : D.left : D.right - t, D.bottom]], Y, W];
          }
          case "right": {
            const Y = [ne - t, V ? fe + t / 2 : N ? fe + t * 4 : fe - t * 4], W = [ne - t, V ? fe - t / 2 : N ? fe + t * 4 : fe - t * 4], ae = [[N || V ? D.left + t : D.right, D.top], [N ? V ? D.left + t : D.right : D.left + t, D.bottom]];
            return [Y, W, ...ae];
          }
        }
      }
      if (!nf([M, A], X)) {
        if (s && !T)
          return E();
        if (!P && o) {
          const oe = u(j.clientX, j.clientY);
          if (oe !== null && oe < 0.1)
            return E();
        }
        nf([M, A], ee([d, h])) ? !s && o && (r.current = window.setTimeout(E, 40)) : E();
      }
    };
  };
  return f.__options = {
    blockPointerEvents: n
  }, f;
}
const Am = {
  scrollHideDelay: 1e3,
  type: "hover",
  scrollbars: "xy"
}, Im = Fe((e, { scrollbarSize: t, overscrollBehavior: n, scrollbars: o }) => {
  let r = n;
  return n && o && (o === "x" ? r = `${n} auto` : o === "y" && (r = `auto ${n}`)), { root: {
    "--scrollarea-scrollbar-size": Oe(t),
    "--scrollarea-over-scroll-behavior": r
  } };
}), kn = ue((e) => {
  const t = Q("ScrollArea", Am, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, scrollbarSize: i, vars: l, type: u, scrollHideDelay: f, viewportProps: m, viewportRef: d, onScrollPositionChange: h, children: g, offsetScrollbars: v, scrollbars: b, onBottomReached: w, onTopReached: C, onLeftReached: x, onRightReached: j, overscrollBehavior: E, startScrollPosition: M, verticalScrollbarPosition: A, attributes: k, ...L } = t, [P, z] = p.useState(!1), [F, _] = p.useState(!1), [D, H] = p.useState(!1), I = p.useRef(!0), N = p.useRef(!1), T = p.useRef(!0), O = p.useRef(!1), V = Pe({
    name: "ScrollArea",
    props: t,
    classes: Ul,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: k,
    vars: l,
    varsResolver: Im
  }), B = p.useRef(null), [$, q] = p.useState(null), G = p.useCallback((ee) => {
    q((oe) => oe === ee ? oe : ee);
  }, []), X = km([
    d,
    B,
    G
  ]);
  return fo(v === "present" ? $ : null, () => {
    const ee = B.current;
    ee && (_(ee.scrollHeight > ee.clientHeight), H(ee.scrollWidth > ee.clientWidth));
  }), jr(() => {
    M && B.current && B.current.scrollTo({
      left: M.x ?? 0,
      top: M.y ?? 0
    });
  }, []), /* @__PURE__ */ c.jsxs(tm, {
    getStyles: V,
    type: u === "never" ? "always" : u,
    scrollHideDelay: f,
    scrollbars: b,
    ...V("root"),
    ...L,
    children: [
      /* @__PURE__ */ c.jsx(dm, {
        ...m,
        ...V("viewport", { style: m?.style }),
        ref: X,
        "data-offset-scrollbars": v === !0 ? "xy" : v || void 0,
        "data-scrollbars": b || void 0,
        "data-vertical-scrollbar-position": A || void 0,
        "data-horizontal-hidden": v === "present" && !D ? "true" : void 0,
        "data-vertical-hidden": v === "present" && !F ? "true" : void 0,
        onScroll: (ee) => {
          m?.onScroll?.(ee), h?.({
            x: ee.currentTarget.scrollLeft,
            y: ee.currentTarget.scrollTop
          });
          const { scrollTop: oe, scrollHeight: ne, clientHeight: fe, scrollLeft: Y, scrollWidth: W, clientWidth: ae } = ee.currentTarget, de = oe - (ne - fe) >= -0.8, be = oe === 0;
          de && !N.current && w?.(), be && !I.current && C?.(), N.current = de, I.current = be;
          const re = Y - (W - ae) >= -0.8, K = Y === 0;
          re && !O.current && j?.(), K && !T.current && x?.(), O.current = re, T.current = K;
        },
        children: g
      }),
      (b === "xy" || b === "x") && /* @__PURE__ */ c.jsx(qc, {
        ...V("scrollbar"),
        orientation: "horizontal",
        "data-vertical-scrollbar-position": A || void 0,
        "data-hidden": u === "never" || v === "present" && !D ? !0 : void 0,
        forceMount: !0,
        onMouseEnter: () => z(!0),
        onMouseLeave: () => z(!1),
        children: /* @__PURE__ */ c.jsx(Wc, { ...V("thumb") })
      }),
      (b === "xy" || b === "y") && /* @__PURE__ */ c.jsx(qc, {
        ...V("scrollbar"),
        orientation: "vertical",
        "data-vertical-scrollbar-position": A || void 0,
        "data-hidden": u === "never" || v === "present" && !F ? !0 : void 0,
        forceMount: !0,
        onMouseEnter: () => z(!0),
        onMouseLeave: () => z(!1),
        children: /* @__PURE__ */ c.jsx(Wc, { ...V("thumb") })
      }),
      /* @__PURE__ */ c.jsx(Vw, {
        ...V("corner"),
        "data-vertical-scrollbar-position": A || void 0,
        "data-hovered": P || void 0,
        "data-hidden": u === "never" || void 0
      })
    ]
  });
});
kn.displayName = "@mantine/core/ScrollArea";
const ou = ue((e) => {
  const { children: t, classNames: n, styles: o, scrollbarSize: r, scrollHideDelay: s, type: a, dir: i, offsetScrollbars: l, overscrollBehavior: u, viewportRef: f, onScrollPositionChange: m, unstyled: d, variant: h, viewportProps: g, scrollbars: v, style: b, vars: w, onBottomReached: C, onTopReached: x, startScrollPosition: j, verticalScrollbarPosition: E, onOverflowChange: M, ...A } = Q("ScrollAreaAutosize", Am, e), k = p.useRef(null), [L, P] = p.useState(null), z = p.useCallback((I) => {
    P((N) => N === I ? N : I);
  }, []), F = km([
    f,
    k,
    z
  ]), _ = p.useRef(!1), D = p.useRef(!1), H = p.useEffectEvent(() => {
    const I = k.current;
    if (!I || !M) return;
    const N = I.scrollHeight > I.clientHeight;
    N !== _.current && (D.current ? M(N) : (D.current = !0, N && M(!0)), _.current = N);
  });
  return fo(M ? L : null, H), /* @__PURE__ */ c.jsx(se, {
    ...A,
    variant: h,
    style: [{
      display: "flex",
      overflow: "hidden"
    }, b],
    children: /* @__PURE__ */ c.jsx(se, {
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
      children: /* @__PURE__ */ c.jsx(kn, {
        classNames: n,
        styles: o,
        scrollHideDelay: s,
        scrollbarSize: r,
        type: a,
        dir: i,
        offsetScrollbars: l,
        overscrollBehavior: u,
        viewportRef: F,
        onScrollPositionChange: m,
        unstyled: d,
        variant: h,
        viewportProps: g,
        vars: w,
        scrollbars: v,
        onBottomReached: C,
        onTopReached: x,
        startScrollPosition: j,
        verticalScrollbarPosition: E,
        "data-autosize": "true",
        children: t
      })
    })
  });
});
kn.classes = Ul;
kn.varsResolver = Im;
ou.displayName = "@mantine/core/ScrollAreaAutosize";
ou.classes = Ul;
kn.Autosize = ou;
var Dm = { root: "m_515a97f8" };
const ru = ue((e) => {
  const t = Q("VisuallyHidden", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, attributes: l, ...u } = t, f = Pe({
    name: "VisuallyHidden",
    classes: Dm,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: l
  });
  return /* @__PURE__ */ c.jsx(se, {
    component: "span",
    ...f("root"),
    ...u
  });
});
ru.classes = Dm;
ru.displayName = "@mantine/core/VisuallyHidden";
function of(e, t, n, o) {
  return e === "center" || o === "center" ? { top: t } : e === "end" ? { bottom: n } : e === "start" ? { top: n } : {};
}
function rf(e, t, n, o, r) {
  return e === "center" || o === "center" ? { left: t } : e === "end" ? { [r === "ltr" ? "right" : "left"]: n } : e === "start" ? { [r === "ltr" ? "left" : "right"]: n } : {};
}
const D0 = {
  bottom: "borderTopLeftRadius",
  left: "borderTopRightRadius",
  right: "borderBottomLeftRadius",
  top: "borderBottomRightRadius"
};
function L0({ position: e, arrowSize: t, dir: n }) {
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
function O0({ position: e, arrowSize: t, arrowOffset: n, arrowRadius: o, arrowPosition: r, arrowX: s, arrowY: a, dir: i }) {
  if (r === "merge") {
    const d = L0({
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
    [D0[l]]: o
  }, m = -t / 2;
  return l === "left" ? {
    ...f,
    ...of(u, a, n, r),
    right: m,
    borderLeftColor: "transparent",
    borderBottomColor: "transparent",
    clipPath: "polygon(100% 0, 0 0, 100% 100%)"
  } : l === "right" ? {
    ...f,
    ...of(u, a, n, r),
    left: m,
    borderRightColor: "transparent",
    borderTopColor: "transparent",
    clipPath: "polygon(0 100%, 0 0, 100% 100%)"
  } : l === "top" ? {
    ...f,
    ...rf(u, s, n, r, i),
    bottom: m,
    borderTopColor: "transparent",
    borderLeftColor: "transparent",
    clipPath: "polygon(0 100%, 100% 100%, 100% 0)"
  } : l === "bottom" ? {
    ...f,
    ...rf(u, s, n, r, i),
    top: m,
    borderBottomColor: "transparent",
    borderRightColor: "transparent",
    clipPath: "polygon(0 100%, 0 0, 100% 0)"
  } : {};
}
function Lm({ position: e, dir: t }) {
  const [n, o] = e.split("-");
  if (!o) return;
  const r = o === "start" && t === "ltr" || o === "end" && t === "rtl";
  if (n === "bottom") return r ? { borderTopLeftRadius: 0 } : { borderTopRightRadius: 0 };
  if (n === "top") return r ? { borderBottomLeftRadius: 0 } : { borderBottomRightRadius: 0 };
  if (n === "left") return o === "start" ? { borderTopRightRadius: 0 } : { borderBottomRightRadius: 0 };
  if (n === "right") return o === "start" ? { borderTopLeftRadius: 0 } : { borderBottomLeftRadius: 0 };
}
function _a({ position: e, arrowSize: t, arrowOffset: n, arrowRadius: o, arrowPosition: r, visible: s, arrowX: a, arrowY: i, style: l, ...u }) {
  const { dir: f } = an();
  return s ? /* @__PURE__ */ c.jsx("div", {
    role: "presentation",
    ...u,
    style: {
      ...l,
      ...O0({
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
_a.displayName = "@mantine/core/FloatingArrow";
function su(e, t) {
  if (e === "rtl" && (t.includes("right") || t.includes("left"))) {
    const [n, o] = t.split("-"), r = n === "right" ? "left" : "right";
    return o === void 0 ? r : `${r}-${o}`;
  }
  return t;
}
function $0({ open: e, close: t, openDelay: n, closeDelay: o }) {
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
const z0 = {
  duration: 100,
  transition: "fade"
};
function sf(e, t) {
  return {
    ...z0,
    ...t,
    ...e
  };
}
const [F0, mi] = sn("Popover component was not found in the tree");
function Om({ childProps: e, disabled: t, opened: n, longPressDelay: o = 500, setReference: r, open: s }) {
  const a = p.useRef(!1), i = p.useRef(!1), l = p.useRef(null), u = p.useRef(t);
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
  }, m = qe(e.onMouseDown, (g) => {
    t || g.button === 2 && g.stopPropagation();
  }), d = qe(e.onContextMenu, (g) => {
    t || g.defaultPrevented || (g.preventDefault(), !i.current && (f(g.clientX, g.clientY, g.currentTarget), a.current && (i.current = !0)));
  }), h = Mw((g) => {
    if (u.current || i.current) return;
    const v = g, b = v.touches[0] ?? v.changedTouches[0];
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
    onMouseDown: m,
    onTouchStart: qe(e.onTouchStart, h.onTouchStart),
    onTouchEnd: qe(e.onTouchEnd, h.onTouchEnd),
    onTouchCancel: qe(e.onTouchCancel, h.onTouchCancel),
    onTouchMove: qe(e.onTouchMove, h.onTouchMove),
    style: t ? e.style : {
      ...e.style,
      WebkitTouchCallout: "none",
      WebkitUserSelect: "none",
      userSelect: "none"
    },
    "data-expanded": n ? !0 : void 0
  };
}
function $m(e) {
  const { children: t, disabled: n, longPressDelay: o } = Q("PopoverContextMenu", null, e), r = _n(t);
  if (!r) throw new Error("Popover.ContextMenu component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const s = mi(), a = Om({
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
$m.displayName = "@mantine/core/PopoverContextMenu";
function hi({ children: e, active: t = !0, refProp: n = "ref", innerRef: o }) {
  const r = vw(t), s = ze(r, o), a = _n(e);
  return a ? p.cloneElement(a, { [n]: s }) : e;
}
function zm(e) {
  return /* @__PURE__ */ c.jsx(ru, {
    tabIndex: -1,
    "data-autofocus": !0,
    ...e
  });
}
hi.displayName = "@mantine/core/FocusTrap";
zm.displayName = "@mantine/core/FocusTrapInitialFocus";
hi.InitialFocus = zm;
var Fm = {
  dropdown: "m_38a85659",
  arrow: "m_a31dc6c1",
  overlay: "m_3d7bc908"
};
const au = ue((e) => {
  const t = Q("PopoverDropdown", null, e), { className: n, style: o, vars: r, children: s, onKeyDownCapture: a, variant: i, classNames: l, styles: u, ref: f, ...m } = t, d = mi(), { dir: h } = an(), g = d.arrowPosition === "merge" && d.withArrow ? Lm({
    position: d.placement,
    dir: h
  }) : void 0, v = Up({
    opened: d.opened,
    shouldReturnFocus: d.returnFocus
  }), b = d.withRoles ? {
    "aria-labelledby": d.getTargetId(),
    id: d.getDropdownId(),
    role: "dialog",
    tabIndex: -1
  } : {}, w = ze(f, d.floating);
  return d.disabled ? null : /* @__PURE__ */ c.jsx(xr, {
    ...d.portalProps,
    withinPortal: d.withinPortal,
    children: /* @__PURE__ */ c.jsx(Cr, {
      mounted: d.opened,
      ...d.transitionProps,
      transition: d.transitionProps?.transition || "fade",
      duration: d.transitionProps?.duration ?? 150,
      keepMounted: d.keepMounted,
      keepMountedMode: d.keepMountedMode,
      exitDuration: typeof d.transitionProps?.exitDuration == "number" ? d.transitionProps.exitDuration : d.transitionProps?.duration,
      children: (C) => /* @__PURE__ */ c.jsx(hi, {
        active: d.trapFocus && d.opened,
        innerRef: w,
        children: /* @__PURE__ */ c.jsxs(se, {
          ...b,
          ...m,
          variant: i,
          onKeyDownCapture: sw(() => {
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
          children: [s, /* @__PURE__ */ c.jsx(_a, {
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
au.classes = Fm;
au.displayName = "@mantine/core/PopoverDropdown";
const _0 = {
  refProp: "ref",
  popupType: "dialog"
}, _m = ue((e) => {
  const { children: t, refProp: n, popupType: o, ref: r, ...s } = Q("PopoverTarget", _0, e), a = _n(t);
  if (!a) throw new Error("Popover.Target component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const i = s, l = mi(), u = ze(l.reference, ri(a), r), f = l.withRoles ? {
    "aria-haspopup": o,
    "aria-expanded": l.opened,
    "aria-controls": l.opened ? l.getDropdownId() : void 0,
    id: l.getTargetId()
  } : {}, m = a.props;
  return p.cloneElement(a, {
    ...i,
    ...f,
    ...l.targetProps,
    className: yn(l.targetProps.className, i.className, m.className),
    [n]: u,
    ...l.controlled ? null : { onClick: (d) => {
      l.onToggle(), m.onClick?.(d);
    } }
  });
});
_m.displayName = "@mantine/core/PopoverTarget";
function B0(e) {
  if (e === void 0) return {
    shift: !0,
    flip: !0
  };
  const t = { ...e };
  return e.shift === void 0 && (t.shift = !0), e.flip === void 0 && (t.flip = !0), t;
}
function V0(e, t, n, o) {
  const r = B0(e.middlewares), s = [jm(e.offset), p0()];
  if (r.flip && !n) {
    const a = typeof r.flip == "boolean" ? {} : r.flip, i = o ? {
      fallbackStrategy: "initialPlacement",
      ...a
    } : a;
    s.push(Yc(i));
  }
  if (r.shift) {
    const a = typeof r.shift == "boolean" ? {} : r.shift;
    s.push(Ql((i) => {
      const l = i.placement.startsWith("top") || i.placement.startsWith("bottom");
      return {
        limiter: d0(),
        padding: 5,
        ...e.width === "target" && l ? { mainAxis: !1 } : null,
        ...a
      };
    }));
  }
  return r.inline && s.push(typeof r.inline == "boolean" ? as() : as(r.inline)), s.push(Cm({
    element: e.arrowRef,
    padding: e.arrowOffset
  })), (r.size || e.width === "target") && s.push(f0({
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
function H0(e) {
  const [t, n] = Ge({
    value: e.opened,
    defaultValue: e.defaultOpened,
    finalValue: !1,
    onChange: e.onChange
  }), o = p.useRef(t), r = p.useRef(!1), [s, a] = p.useState(null), i = e.preventPositionChangeWhenVisible !== !1, l = p.useRef(t);
  t !== l.current && (l.current = t, t && s !== null && a(null));
  const u = p.useRef(e.position);
  e.position !== u.current && (u.current = e.position, r.current = !1, s !== null && a(null));
  const f = p.useCallback(() => a(null), []), m = () => {
    t && !e.disabled && n(!1);
  }, d = () => {
    e.disabled || n(!t);
  }, h = pi({
    open: t,
    strategy: e.strategy,
    placement: i ? s ?? e.position : e.position,
    middleware: V0(e, () => h, i && s !== null, i),
    whileElementsMounted: e.keepMounted ? void 0 : Xc
  });
  p.useEffect(() => {
    if (!e.keepMounted) return;
    const v = h.refs.reference.current, b = h.refs.floating.current;
    if (t && v && b) return Xc(v, b, h.update);
  }, [
    e.keepMounted,
    t,
    h.update,
    h.elements.reference,
    h.elements.floating
  ]), jr(() => {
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
  return jr(() => {
    g.current !== h.placement && (g.current = h.placement, e.onPositionChange?.(h.placement));
  }, [h.placement]), uo(() => {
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
const q0 = {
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
  zIndex: vo("popover"),
  __staticSelector: "Popover",
  width: "max-content"
}, Bm = Fe((e, { radius: t, shadow: n }) => ({ dropdown: {
  "--popover-radius": t === void 0 ? void 0 : wt(t),
  "--popover-shadow": Bp(n)
} }));
function $e(e) {
  const t = Q("Popover", q0, e), { children: n, position: o, offset: r, onPositionChange: s, opened: a, transitionProps: i, onExitTransitionEnd: l, onEnterTransitionEnd: u, width: f, middlewares: m, withArrow: d, arrowSize: h, arrowOffset: g, arrowRadius: v, arrowPosition: b, unstyled: w, classNames: C, styles: x, closeOnClickOutside: j, withinPortal: E, portalProps: M, closeOnEscape: A, clickOutsideEvents: k, trapFocus: L, onClose: P, onDismiss: z, onOpen: F, onChange: _, zIndex: D, radius: H, shadow: I, id: N, defaultOpened: T, __staticSelector: O, withRoles: V, disabled: B, returnFocus: $, variant: q, keepMounted: G, keepMountedMode: X, vars: ee, floatingStrategy: oe, withOverlay: ne, overlayProps: fe, hideDetached: Y, attributes: W, preventPositionChangeWhenVisible: ae, ...de } = t, be = Pe({
    name: O,
    props: t,
    classes: Fm,
    classNames: C,
    styles: x,
    unstyled: w,
    attributes: W,
    rootSelector: "dropdown",
    vars: ee,
    varsResolver: Bm
  }), { resolvedStyles: re } = _r({
    classNames: C,
    styles: x,
    props: t
  }), K = p.useRef(null), [U, J] = p.useState(null), [pe, ke] = p.useState(null), { dir: Ie } = an(), ye = _l(), xe = Et(N), Ee = H0({
    middlewares: m,
    width: f,
    position: su(Ie, o),
    offset: typeof r == "number" ? r + (d ? h / 2 : 0) : r,
    arrowRef: K,
    arrowOffset: g,
    onPositionChange: s,
    opened: a,
    defaultOpened: T,
    onChange: _,
    onOpen: F,
    onClose: P,
    onDismiss: z,
    strategy: oe,
    disabled: B,
    preventPositionChangeWhenVisible: ae,
    keepMounted: G
  });
  Wp(() => {
    j && (Ee.onClose(), z?.());
  }, k, [U, pe]);
  const _e = p.useCallback((Pt) => {
    J(Pt), Ee.floating.refs.setReference(Pt);
  }, [Ee.floating.refs.setReference]), we = p.useCallback((Pt) => {
    ke(Pt), Ee.floating.refs.setFloating(Pt);
  }, [Ee.floating.refs.setFloating]), Nt = p.useCallback(() => {
    i?.onExited?.(), l?.(), Ee.resetLockedPlacement();
  }, [
    i?.onExited,
    l,
    Ee.resetLockedPlacement
  ]), Le = p.useCallback(() => {
    i?.onEntered?.(), u?.();
  }, [i?.onEntered, u]);
  return /* @__PURE__ */ c.jsxs(F0, {
    value: {
      returnFocus: $,
      disabled: B,
      controlled: Ee.controlled,
      reference: _e,
      floating: we,
      x: Ee.floating.x,
      y: Ee.floating.y,
      arrowX: Ee.floating?.middlewareData?.arrow?.x,
      arrowY: Ee.floating?.middlewareData?.arrow?.y,
      opened: Ee.opened,
      arrowRef: K,
      transitionProps: {
        ...i,
        onExited: Nt,
        onEntered: Le
      },
      width: f,
      withArrow: d,
      arrowSize: h,
      arrowOffset: g,
      arrowRadius: v,
      arrowPosition: b,
      placement: Ee.floating.placement,
      trapFocus: L,
      withinPortal: E,
      portalProps: M,
      zIndex: D,
      radius: H,
      shadow: I,
      closeOnEscape: A,
      onDismiss: z,
      onClose: Ee.onClose,
      onToggle: Ee.onToggle,
      getTargetId: () => xe,
      getDropdownId: () => `${xe}-dropdown`,
      withRoles: V,
      targetProps: de,
      __staticSelector: O,
      classNames: C,
      styles: x,
      unstyled: w,
      variant: q,
      keepMounted: G,
      keepMountedMode: X,
      getStyles: be,
      resolvedStyles: re,
      floatingStrategy: oe,
      referenceHidden: Y && ye !== "test" ? Ee.floating.middlewareData.hide?.referenceHidden : !1
    },
    children: [n, ne && /* @__PURE__ */ c.jsx(Cr, {
      transition: "fade",
      mounted: Ee.opened,
      duration: i?.duration || 250,
      exitDuration: i?.exitDuration || 250,
      children: (Pt) => /* @__PURE__ */ c.jsx(xr, {
        withinPortal: E,
        children: /* @__PURE__ */ c.jsx(Sp, {
          ...fe,
          ...be("overlay", {
            className: fe?.className,
            style: [Pt, fe?.style]
          })
        })
      })
    })]
  });
}
$e.Target = _m;
$e.Dropdown = au;
$e.ContextMenu = $m;
$e.varsResolver = Bm;
$e.displayName = "@mantine/core/Popover";
$e.extend = (e) => e;
$e.withProps = (e) => {
  const t = (n) => /* @__PURE__ */ c.jsx($e, {
    ...e,
    ...n
  });
  return t.extend = $e.extend, t.displayName = `WithProps(${$e.displayName})`, t;
};
const [W0, Vn] = sn("ModalBase component was not found in tree");
function U0({ opened: e, transitionDuration: t }) {
  const [n, o] = p.useState(e), r = p.useRef(-1), s = Bl() ? 0 : t;
  return p.useEffect(() => (e ? (o(!0), window.clearTimeout(r.current)) : s === 0 ? o(!1) : r.current = window.setTimeout(() => o(!1), s), () => window.clearTimeout(r.current)), [e, s]), n;
}
function K0({ id: e, transitionProps: t, opened: n, trapFocus: o, closeOnEscape: r, onClose: s, returnFocus: a, handledEscapeEvents: i }) {
  const l = Et(e), [u, f] = p.useState(!1), [m, d] = p.useState(!1), h = typeof t?.duration == "number" ? t?.duration : 200, g = U0({
    opened: n,
    transitionDuration: h
  });
  return ww("keydown", (v) => {
    v.key === "Escape" && r && !v.isComposing && n && !i?.has(v) && v.target?.getAttribute("data-mantine-stop-propagation") !== "true" && (i?.add(v), s());
  }, { capture: !0 }), Up({
    opened: n,
    shouldReturnFocus: o && a
  }), {
    _id: l,
    titleMounted: u,
    bodyMounted: m,
    shouldLockScroll: g,
    setTitleMounted: f,
    setBodyMounted: d
  };
}
var pn = function() {
  return pn = Object.assign || function(t) {
    for (var n, o = 1, r = arguments.length; o < r; o++) {
      n = arguments[o];
      for (var s in n) Object.prototype.hasOwnProperty.call(n, s) && (t[s] = n[s]);
    }
    return t;
  }, pn.apply(this, arguments);
};
function Vm(e, t) {
  var n = {};
  for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++)
      t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
  return n;
}
function G0(e, t, n) {
  if (n || arguments.length === 2) for (var o = 0, r = t.length, s; o < r; o++)
    (s || !(o in t)) && (s || (s = Array.prototype.slice.call(t, 0, o)), s[o] = t[o]);
  return e.concat(s || Array.prototype.slice.call(t));
}
var ya = "right-scroll-bar-position", ba = "width-before-scroll-bar", X0 = "with-scroll-bars-hidden", Y0 = "--removed-body-scroll-bar-size";
function mc(e, t) {
  return typeof e == "function" ? e(t) : e && (e.current = t), e;
}
function J0(e, t) {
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
var Z0 = typeof window < "u" ? p.useLayoutEffect : p.useEffect, af = /* @__PURE__ */ new WeakMap();
function Q0(e, t) {
  var n = J0(null, function(o) {
    return e.forEach(function(r) {
      return mc(r, o);
    });
  });
  return Z0(function() {
    var o = af.get(n);
    if (o) {
      var r = new Set(o), s = new Set(e), a = n.current;
      r.forEach(function(i) {
        s.has(i) || mc(i, null);
      }), s.forEach(function(i) {
        r.has(i) || mc(i, a);
      });
    }
    af.set(n, e);
  }, [e]), n;
}
function eS(e) {
  return e;
}
function tS(e, t) {
  t === void 0 && (t = eS);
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
function nS(e) {
  e === void 0 && (e = {});
  var t = tS(null);
  return t.options = pn({ async: !0, ssr: !1 }, e), t;
}
var Hm = function(e) {
  var t = e.sideCar, n = Vm(e, ["sideCar"]);
  if (!t)
    throw new Error("Sidecar: please provide `sideCar` property to import the right car");
  var o = t.read();
  if (!o)
    throw new Error("Sidecar medium not found");
  return p.createElement(o, pn({}, n));
};
Hm.isSideCarExport = !0;
function oS(e, t) {
  return e.useMedium(t), Hm;
}
var qm = nS(), hc = function() {
}, gi = p.forwardRef(function(e, t) {
  var n = p.useRef(null), o = p.useState({
    onScrollCapture: hc,
    onWheelCapture: hc,
    onTouchMoveCapture: hc
  }), r = o[0], s = o[1], a = e.forwardProps, i = e.children, l = e.className, u = e.removeScrollBar, f = e.enabled, m = e.shards, d = e.sideCar, h = e.noRelative, g = e.noIsolation, v = e.inert, b = e.allowPinchZoom, w = e.as, C = w === void 0 ? "div" : w, x = e.gapMode, j = Vm(e, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noRelative", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]), E = d, M = Q0([n, t]), A = pn(pn({}, j), r);
  return p.createElement(
    p.Fragment,
    null,
    f && p.createElement(E, { sideCar: qm, removeScrollBar: u, shards: m, noRelative: h, noIsolation: g, inert: v, setCallbacks: s, allowPinchZoom: !!b, lockRef: n, gapMode: x }),
    a ? p.cloneElement(p.Children.only(i), pn(pn({}, A), { ref: M })) : p.createElement(C, pn({}, A, { className: l, ref: M }), i)
  );
});
gi.defaultProps = {
  enabled: !0,
  removeScrollBar: !0,
  inert: !1
};
gi.classNames = {
  fullWidth: ba,
  zeroRight: ya
};
var rS = function() {
  if (typeof __webpack_nonce__ < "u")
    return __webpack_nonce__;
};
function sS() {
  if (!document)
    return null;
  var e = document.createElement("style");
  e.type = "text/css";
  var t = rS();
  return t && e.setAttribute("nonce", t), e;
}
function aS(e, t) {
  e.styleSheet ? e.styleSheet.cssText = t : e.appendChild(document.createTextNode(t));
}
function iS(e) {
  var t = document.head || document.getElementsByTagName("head")[0];
  t.appendChild(e);
}
var cS = function() {
  var e = 0, t = null;
  return {
    add: function(n) {
      e == 0 && (t = sS()) && (aS(t, n), iS(t)), e++;
    },
    remove: function() {
      e--, !e && t && (t.parentNode && t.parentNode.removeChild(t), t = null);
    }
  };
}, lS = function() {
  var e = cS();
  return function(t, n) {
    p.useEffect(function() {
      return e.add(t), function() {
        e.remove();
      };
    }, [t && n]);
  };
}, Wm = function() {
  var e = lS(), t = function(n) {
    var o = n.styles, r = n.dynamic;
    return e(o, r), null;
  };
  return t;
}, uS = {
  left: 0,
  top: 0,
  right: 0,
  gap: 0
}, gc = function(e) {
  return parseInt(e || "", 10) || 0;
}, dS = function(e) {
  var t = window.getComputedStyle(document.body), n = t[e === "padding" ? "paddingLeft" : "marginLeft"], o = t[e === "padding" ? "paddingTop" : "marginTop"], r = t[e === "padding" ? "paddingRight" : "marginRight"];
  return [gc(n), gc(o), gc(r)];
}, fS = function(e) {
  if (e === void 0 && (e = "margin"), typeof window > "u")
    return uS;
  var t = dS(e), n = document.documentElement.clientWidth, o = window.innerWidth;
  return {
    left: t[0],
    top: t[1],
    right: t[2],
    gap: Math.max(0, o - n + t[2] - t[0])
  };
}, pS = Wm(), pr = "data-scroll-locked", mS = function(e, t, n, o) {
  var r = e.left, s = e.top, a = e.right, i = e.gap;
  return n === void 0 && (n = "margin"), `
  .`.concat(X0, ` {
   overflow: hidden `).concat(o, `;
   padding-right: `).concat(i, "px ").concat(o, `;
  }
  body[`).concat(pr, `] {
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
  
  .`).concat(ya, ` {
    right: `).concat(i, "px ").concat(o, `;
  }
  
  .`).concat(ba, ` {
    margin-right: `).concat(i, "px ").concat(o, `;
  }
  
  .`).concat(ya, " .").concat(ya, ` {
    right: 0 `).concat(o, `;
  }
  
  .`).concat(ba, " .").concat(ba, ` {
    margin-right: 0 `).concat(o, `;
  }
  
  body[`).concat(pr, `] {
    `).concat(Y0, ": ").concat(i, `px;
  }
`);
}, cf = function() {
  var e = parseInt(document.body.getAttribute(pr) || "0", 10);
  return isFinite(e) ? e : 0;
}, hS = function() {
  p.useEffect(function() {
    return document.body.setAttribute(pr, (cf() + 1).toString()), function() {
      var e = cf() - 1;
      e <= 0 ? document.body.removeAttribute(pr) : document.body.setAttribute(pr, e.toString());
    };
  }, []);
}, gS = function(e) {
  var t = e.noRelative, n = e.noImportant, o = e.gapMode, r = o === void 0 ? "margin" : o;
  hS();
  var s = p.useMemo(function() {
    return fS(r);
  }, [r]);
  return p.createElement(pS, { styles: mS(s, !t, r, n ? "" : "!important") });
}, Zc = !1;
if (typeof window < "u")
  try {
    var ra = Object.defineProperty({}, "passive", {
      get: function() {
        return Zc = !0, !0;
      }
    });
    window.addEventListener("test", ra, ra), window.removeEventListener("test", ra, ra);
  } catch {
    Zc = !1;
  }
var er = Zc ? { passive: !1 } : !1, vS = function(e) {
  return e.tagName === "TEXTAREA";
}, Um = function(e, t) {
  if (!(e instanceof Element))
    return !1;
  var n = window.getComputedStyle(e);
  return (
    // not-not-scrollable
    n[t] !== "hidden" && // contains scroll inside self
    !(n.overflowY === n.overflowX && !vS(e) && n[t] === "visible")
  );
}, yS = function(e) {
  return Um(e, "overflowY");
}, bS = function(e) {
  return Um(e, "overflowX");
}, lf = function(e, t) {
  var n = t.ownerDocument, o = t;
  do {
    typeof ShadowRoot < "u" && o instanceof ShadowRoot && (o = o.host);
    var r = Km(e, o);
    if (r) {
      var s = Gm(e, o), a = s[1], i = s[2];
      if (a > i)
        return !0;
    }
    o = o.parentNode;
  } while (o && o !== n.body);
  return !1;
}, wS = function(e) {
  var t = e.scrollTop, n = e.scrollHeight, o = e.clientHeight;
  return [
    t,
    n,
    o
  ];
}, xS = function(e) {
  var t = e.scrollLeft, n = e.scrollWidth, o = e.clientWidth;
  return [
    t,
    n,
    o
  ];
}, Km = function(e, t) {
  return e === "v" ? yS(t) : bS(t);
}, Gm = function(e, t) {
  return e === "v" ? wS(t) : xS(t);
}, SS = function(e, t) {
  return e === "h" && t === "rtl" ? -1 : 1;
}, jS = function(e, t, n, o, r) {
  var s = SS(e, window.getComputedStyle(t).direction), a = s * o, i = n.target, l = t.contains(i), u = !1, f = a > 0, m = 0, d = 0;
  do {
    if (!i)
      break;
    var h = Gm(e, i), g = h[0], v = h[1], b = h[2], w = v - b - s * g;
    (g || w) && Km(e, i) && (m += w, d += g);
    var C = i.parentNode;
    i = C && C.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? C.host : C;
  } while (
    // portaled content
    !l && i !== document.body || // self content
    l && (t.contains(i) || t === i)
  );
  return (f && Math.abs(m) < 1 || !f && Math.abs(d) < 1) && (u = !0), u;
}, sa = function(e) {
  return "changedTouches" in e ? [e.changedTouches[0].clientX, e.changedTouches[0].clientY] : [0, 0];
}, uf = function(e) {
  return [e.deltaX, e.deltaY];
}, df = function(e) {
  return e && "current" in e ? e.current : e;
}, CS = function(e, t) {
  return e[0] === t[0] && e[1] === t[1];
}, kS = function(e) {
  return `
  .block-interactivity-`.concat(e, ` {pointer-events: none;}
  .allow-interactivity-`).concat(e, ` {pointer-events: all;}
`);
}, ES = 0, tr = [];
function RS(e) {
  var t = p.useRef([]), n = p.useRef([0, 0]), o = p.useRef(), r = p.useState(ES++)[0], s = p.useState(Wm)[0], a = p.useRef(e);
  p.useEffect(function() {
    a.current = e;
  }, [e]), p.useEffect(function() {
    if (e.inert) {
      document.body.classList.add("block-interactivity-".concat(r));
      var v = G0([e.lockRef.current], (e.shards || []).map(df), !0).filter(Boolean);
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
    var w = sa(v), C = n.current, x = "deltaX" in v ? v.deltaX : C[0] - w[0], j = "deltaY" in v ? v.deltaY : C[1] - w[1], E, M = v.target, A = Math.abs(x) > Math.abs(j) ? "h" : "v";
    if ("touches" in v && A === "h" && M.type === "range")
      return !1;
    var k = window.getSelection(), L = k && k.anchorNode, P = L ? L === M || L.contains(M) : !1;
    if (P)
      return !1;
    var z = lf(A, M);
    if (!z)
      return !0;
    if (z ? E = A : (E = A === "v" ? "h" : "v", z = lf(A, M)), !z)
      return !1;
    if (!o.current && "changedTouches" in v && (x || j) && (o.current = E), !E)
      return !0;
    var F = o.current || E;
    return jS(F, b, v, F === "h" ? x : j);
  }, []), l = p.useCallback(function(v) {
    var b = v;
    if (!(!tr.length || tr[tr.length - 1] !== s)) {
      var w = "deltaY" in b ? uf(b) : sa(b), C = t.current.filter(function(E) {
        return E.name === b.type && (E.target === b.target || b.target === E.shadowParent) && CS(E.delta, w);
      })[0];
      if (C && C.should) {
        b.cancelable && b.preventDefault();
        return;
      }
      if (!C) {
        var x = (a.current.shards || []).map(df).filter(Boolean).filter(function(E) {
          return E.contains(b.target);
        }), j = x.length > 0 ? i(b, x[0]) : !a.current.noIsolation;
        j && b.cancelable && b.preventDefault();
      }
    }
  }, []), u = p.useCallback(function(v, b, w, C) {
    var x = { name: v, delta: b, target: w, should: C, shadowParent: NS(w) };
    t.current.push(x), setTimeout(function() {
      t.current = t.current.filter(function(j) {
        return j !== x;
      });
    }, 1);
  }, []), f = p.useCallback(function(v) {
    n.current = sa(v), o.current = void 0;
  }, []), m = p.useCallback(function(v) {
    u(v.type, uf(v), v.target, i(v, e.lockRef.current));
  }, []), d = p.useCallback(function(v) {
    u(v.type, sa(v), v.target, i(v, e.lockRef.current));
  }, []);
  p.useEffect(function() {
    return tr.push(s), e.setCallbacks({
      onScrollCapture: m,
      onWheelCapture: m,
      onTouchMoveCapture: d
    }), document.addEventListener("wheel", l, er), document.addEventListener("touchmove", l, er), document.addEventListener("touchstart", f, er), function() {
      tr = tr.filter(function(v) {
        return v !== s;
      }), document.removeEventListener("wheel", l, er), document.removeEventListener("touchmove", l, er), document.removeEventListener("touchstart", f, er);
    };
  }, []);
  var h = e.removeScrollBar, g = e.inert;
  return p.createElement(
    p.Fragment,
    null,
    g ? p.createElement(s, { styles: kS(r) }) : null,
    h ? p.createElement(gS, { noRelative: e.noRelative, gapMode: e.gapMode }) : null
  );
}
function NS(e) {
  for (var t = null; e !== null; )
    e instanceof ShadowRoot && (t = e.host, e = e.host), e = e.parentNode;
  return t;
}
const PS = oS(qm, RS);
var Xm = p.forwardRef(function(e, t) {
  return p.createElement(gi, pn({}, e, { ref: t, sideCar: PS }));
});
Xm.classNames = gi.classNames;
function Ym({ keepMounted: e, keepMountedMode: t = "activity", opened: n, onClose: o, id: r, transitionProps: s, onExitTransitionEnd: a, onEnterTransitionEnd: i, trapFocus: l, closeOnEscape: u, returnFocus: f, closeOnClickOutside: m, withinPortal: d, portalProps: h, lockScroll: g, children: v, zIndex: b, shadow: w, padding: C, __vars: x, unstyled: j, removeScrollProps: E, __handledEscapeEvents: M, ...A }) {
  const { _id: k, titleMounted: L, bodyMounted: P, shouldLockScroll: z, setTitleMounted: F, setBodyMounted: _ } = K0({
    id: r,
    transitionProps: s,
    opened: n,
    trapFocus: l,
    closeOnEscape: u,
    onClose: o,
    returnFocus: f,
    handledEscapeEvents: M
  }), { key: D, ...H } = E || {};
  return /* @__PURE__ */ c.jsx(xr, {
    ...h,
    withinPortal: d,
    children: /* @__PURE__ */ c.jsx(W0, {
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
        getTitleId: () => `${k}-title`,
        getBodyId: () => `${k}-body`,
        titleMounted: L,
        bodyMounted: P,
        setTitleMounted: F,
        setBodyMounted: _,
        trapFocus: l,
        closeOnEscape: u,
        zIndex: b,
        unstyled: j
      },
      children: /* @__PURE__ */ c.jsx(Xm, {
        enabled: z && g,
        ...H,
        children: /* @__PURE__ */ c.jsx(se, {
          ...A,
          id: k,
          __vars: {
            ...x,
            "--mb-z-index": (b || vo("modal")).toString(),
            "--mb-shadow": Bp(w),
            "--mb-padding": Dt(C)
          },
          children: v
        })
      }, D)
    })
  });
}
Ym.displayName = "@mantine/core/ModalBase";
function TS() {
  const e = Vn();
  return p.useEffect(() => (e.setBodyMounted(!0), () => e.setBodyMounted(!1)), []), e.getBodyId();
}
var Er = {
  title: "m_615af6c9",
  header: "m_b5489c3c",
  inner: "m_60c222c7",
  content: "m_fd1ab0aa",
  close: "m_606cb269",
  body: "m_5df29311"
};
function Jm({ className: e, ...t }) {
  const n = TS(), o = Vn();
  return /* @__PURE__ */ c.jsx(se, {
    id: n,
    className: yn({ [Er.body]: !o.unstyled }, e),
    ...t
  });
}
Jm.displayName = "@mantine/core/ModalBaseBody";
function Zm({ className: e, onClick: t, ...n }) {
  const o = Vn();
  return /* @__PURE__ */ c.jsx(ni, {
    ...n,
    onClick: (r) => {
      o.onClose(), t?.(r);
    },
    className: yn({ [Er.close]: !o.unstyled }, e),
    unstyled: o.unstyled
  });
}
Zm.displayName = "@mantine/core/ModalBaseCloseButton";
function Qm({ transitionProps: e, className: t, innerProps: n, onKeyDown: o, style: r, ref: s, ...a }) {
  const i = Vn();
  return /* @__PURE__ */ c.jsx(Cr, {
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
      className: yn({ [Er.inner]: !i.unstyled }, n.className),
      children: /* @__PURE__ */ c.jsx(hi, {
        active: i.opened && i.trapFocus,
        innerRef: s,
        children: /* @__PURE__ */ c.jsx(oo, {
          ...a,
          component: "section",
          role: "dialog",
          tabIndex: -1,
          "aria-modal": !0,
          "aria-describedby": i.bodyMounted ? i.getBodyId() : void 0,
          "aria-labelledby": i.titleMounted ? i.getTitleId() : void 0,
          style: [r, l],
          className: yn({ [Er.content]: !i.unstyled }, t),
          unstyled: i.unstyled,
          children: a.children
        })
      })
    })
  });
}
Qm.displayName = "@mantine/core/ModalBaseContent";
function eh({ className: e, ...t }) {
  const n = Vn();
  return /* @__PURE__ */ c.jsx(se, {
    component: "header",
    className: yn({ [Er.header]: !n.unstyled }, e),
    ...t
  });
}
eh.displayName = "@mantine/core/ModalBaseHeader";
const MS = {
  duration: 200,
  timingFunction: "ease",
  transition: "fade"
};
function AS(e) {
  const t = Vn();
  return {
    ...MS,
    ...t.transitionProps,
    ...e
  };
}
function th({ onClick: e, transitionProps: t, style: n, visible: o, ...r }) {
  const s = Vn(), a = AS(t);
  return /* @__PURE__ */ c.jsx(Cr, {
    mounted: o !== void 0 ? o : s.opened,
    ...a,
    transition: "fade",
    children: (i) => /* @__PURE__ */ c.jsx(Sp, {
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
th.displayName = "@mantine/core/ModalBaseOverlay";
function IS() {
  const e = Vn();
  return p.useEffect(() => (e.setTitleMounted(!0), () => e.setTitleMounted(!1)), []), e.getTitleId();
}
function nh({ className: e, ...t }) {
  const n = IS(), o = Vn();
  return /* @__PURE__ */ c.jsx(se, {
    component: "h2",
    className: yn({ [Er.title]: !o.unstyled }, e),
    id: n,
    ...t
  });
}
nh.displayName = "@mantine/core/ModalBaseTitle";
function DS({ children: e }) {
  return /* @__PURE__ */ c.jsx(c.Fragment, { children: e });
}
const LS = {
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
var oh = { root: "m_8bffd616" };
const To = ti((e) => {
  const t = Q("Flex", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, gap: l, rowGap: u, columnGap: f, align: m, justify: d, wrap: h, direction: g, attributes: v, ...b } = t, w = Pe({
    name: "Flex",
    classes: oh,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: v,
    vars: i
  }), C = Cn(), x = Vp(), j = Yb({
    styleProps: {
      gap: l,
      rowGap: u,
      columnGap: f,
      align: m,
      justify: d,
      wrap: h,
      direction: g
    },
    theme: C,
    data: LS
  }), E = Jb(), M = E && j.hasResponsiveStyles ? Zb(j.styles, j.media) : x;
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [j.hasResponsiveStyles && /* @__PURE__ */ c.jsx(Vl, {
    selector: `.${M}`,
    styles: j.styles,
    media: j.media,
    deduplicate: E
  }), /* @__PURE__ */ c.jsx(se, {
    ...w("root", {
      className: M,
      style: Hl(j.inlineStyles)
    }),
    ...b
  })] });
});
To.classes = oh;
To.displayName = "@mantine/core/Flex";
function OS(e, t) {
  if (!t || !e) return !1;
  let n = t.parentNode;
  for (; n != null; ) {
    if (n === e) return !0;
    n = n.parentNode;
  }
  return !1;
}
function $S({ target: e, parent: t, ref: n, displayAfterTransitionEnd: o, onTransitionStart: r, onTransitionEnd: s }) {
  const a = p.useRef(-1), i = p.useRef(e), [l, u] = p.useState(!1), [f, m] = p.useState(typeof o == "boolean" ? o : !1), d = () => {
    if (!e || !t || !n.current) return;
    const b = e.getBoundingClientRect(), w = t.getBoundingClientRect(), C = t.offsetWidth === 0 ? 1 : w.width / t.offsetWidth, x = t.offsetHeight === 0 ? 1 : w.height / t.offsetHeight, j = window.getComputedStyle(e), E = window.getComputedStyle(t), M = Zn(j.borderTopWidth) + Zn(E.borderTopWidth), A = Zn(j.borderLeftWidth) + Zn(E.borderLeftWidth), k = {
      top: (b.top - w.top) / x - M,
      left: (b.left - w.left) / C - A,
      width: b.width / C,
      height: b.height / x
    };
    n.current.style.transform = `translateY(${k.top}px) translateX(${k.left}px)`, n.current.style.width = `${k.width}px`, n.current.style.height = `${k.height}px`;
  }, h = () => {
    window.clearTimeout(a.current), n.current && (n.current.style.transitionDuration = "0ms"), d(), a.current = window.setTimeout(() => {
      n.current && (n.current.style.transitionDuration = "");
    }, 30);
  }, g = p.useRef(null), v = p.useRef(null);
  return p.useEffect(() => {
    if (l && i.current !== e && r && r(), i.current = e, d(), e)
      return g.current = new ResizeObserver(h), g.current.observe(e), t && (v.current = new ResizeObserver(h), v.current.observe(t)), () => {
        g.current?.disconnect(), v.current?.disconnect();
      };
  }, [t, e]), p.useEffect(() => {
    if (t) {
      const b = (w) => {
        OS(w.target, t) && (h(), m(!1));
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
  }, [s]), jw(() => {
    Zp() !== "test" && u(!0);
  }, 20, { autoInvoke: !0 }), Rw((b) => {
    b.forEach((w) => {
      w.type === "attributes" && w.attributeName === "dir" && h();
    });
  }, {
    attributes: !0,
    attributeFilter: ["dir"]
  }, () => document.documentElement), {
    initialized: l,
    hidden: f
  };
}
var rh = { root: "m_96b553a6" };
const sh = Fe((e, { transitionDuration: t }, { shouldReduceMotion: n }) => ({ root: { "--transition-duration": e.respectReducedMotion && n ? "0ms" : typeof t == "number" ? `${t}ms` : t || "150ms" } })), vi = ue((e) => {
  const t = Q("FloatingIndicator", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, target: l, parent: u, transitionDuration: f, mod: m, displayAfterTransitionEnd: d, onTransitionStart: h, onTransitionEnd: g, attributes: v, ref: b, ...w } = t, C = Bl(), x = Pe({
    name: "FloatingIndicator",
    classes: rh,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: v,
    vars: i,
    varsResolver: sh,
    stylesCtx: { shouldReduceMotion: C }
  }), j = p.useRef(null), { initialized: E, hidden: M } = $S({
    target: l,
    parent: u,
    ref: j,
    displayAfterTransitionEnd: d,
    onTransitionStart: h,
    onTransitionEnd: g
  }), A = ze(b, j);
  return !l || !u ? null : /* @__PURE__ */ c.jsx(se, {
    ref: A,
    mod: [{
      initialized: E,
      hidden: M
    }, m],
    ...x("root"),
    ...w
  });
});
vi.displayName = "@mantine/core/FloatingIndicator";
vi.classes = rh;
vi.varsResolver = sh;
const [zS, iu] = sn("Accordion component was not found in the tree");
function yi({ style: e, size: t = 16, ...n }) {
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
yi.displayName = "@mantine/core/AccordionChevron";
const [FS, ah] = sn("Accordion.Item component was not found in the tree");
var Os = {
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
const cu = ue((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, chevron: a, icon: i, onClick: l, onKeyDown: u, children: f, disabled: m, mod: d, ...h } = Q("AccordionControl", null, e), { value: g } = ah(), v = iu(), b = v.isItemActive(g), w = typeof v.order == "number", C = `h${v.order}`, x = /* @__PURE__ */ c.jsxs(Ot, {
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
    onClick: (j) => {
      l?.(j), v.onChange(g);
    },
    type: "button",
    disabled: m,
    "aria-expanded": b,
    "aria-controls": v.getRegionId(g),
    id: v.getControlId(g),
    onKeyDown: Ds({
      siblingSelector: "[data-accordion-control]",
      parentSelector: "[data-accordion]",
      activateOnFocus: !1,
      loop: v.loop,
      orientation: "vertical",
      onKeyDown: u
    }),
    ...h,
    children: [
      /* @__PURE__ */ c.jsx(se, {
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
        children: f
      }),
      i && /* @__PURE__ */ c.jsx(se, {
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
    children: x
  }) : x;
});
cu.displayName = "@mantine/core/AccordionControl";
cu.classes = Os;
const lu = ue((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, value: a, mod: i, ...l } = Q("AccordionItem", null, e), u = iu();
  return /* @__PURE__ */ c.jsx(FS, {
    value: { value: a },
    children: /* @__PURE__ */ c.jsx(se, {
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
lu.displayName = "@mantine/core/AccordionItem";
lu.classes = Os;
const uu = ue((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: a, keepMounted: i, keepMountedMode: l, ...u } = Q("AccordionPanel", null, e), { value: f } = ah(), m = iu();
  return /* @__PURE__ */ c.jsx(em, {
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
uu.displayName = "@mantine/core/AccordionPanel";
uu.classes = Os;
const _S = {
  multiple: !1,
  loop: !0,
  disableChevronRotation: !1,
  disableCollapse: !1,
  chevronPosition: "right",
  variant: "default",
  chevronSize: "auto",
  chevronIconSize: 16,
  keepMountedMode: "activity"
}, ih = Fe((e, { transitionDuration: t, chevronSize: n, radius: o }) => ({ root: {
  "--accordion-transition-duration": t === void 0 ? void 0 : `${t}ms`,
  "--accordion-chevron-size": n === void 0 ? void 0 : Oe(n),
  "--accordion-radius": o === void 0 ? void 0 : wt(o)
} })), Ae = bo((e) => {
  const t = Q("Accordion", _S, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, children: l, multiple: u, value: f, defaultValue: m, onChange: d, id: h, loop: g, transitionDuration: v, disableChevronRotation: b, disableCollapse: w, chevronPosition: C, chevronSize: x, order: j, chevron: E, variant: M, radius: A, chevronIconSize: k, attributes: L, keepMounted: P, keepMountedMode: z, ...F } = t, _ = Et(h), [D, H] = Ge({
    value: f,
    defaultValue: m,
    finalValue: u ? [] : null,
    onChange: d
  }), I = (O) => Array.isArray(D) ? D.includes(O) : O === D, N = (O) => {
    if (!Array.isArray(D) && w && O === D) return;
    const V = Array.isArray(D) ? D.includes(O) ? D.filter((B) => B !== O) : [...D, O] : O === D ? null : O;
    H(V);
  }, T = Pe({
    name: "Accordion",
    classes: Os,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: L,
    vars: i,
    varsResolver: ih
  });
  return /* @__PURE__ */ c.jsx(zS, {
    value: {
      isItemActive: I,
      onChange: N,
      getControlId: Aa(`${_}-control`, "Accordion.Item component was rendered with invalid value or without value"),
      getRegionId: Aa(`${_}-panel`, "Accordion.Item component was rendered with invalid value or without value"),
      chevron: E === null ? null : E || /* @__PURE__ */ c.jsx(yi, { size: k }),
      transitionDuration: v,
      disableChevronRotation: b,
      chevronPosition: C,
      order: j,
      loop: g,
      getStyles: T,
      variant: M,
      unstyled: a,
      keepMounted: P,
      keepMountedMode: z
    },
    children: /* @__PURE__ */ c.jsx(se, {
      ...T("root"),
      id: _,
      ...F,
      variant: M,
      "data-accordion": !0,
      children: l
    })
  });
});
Ae.classes = Os;
Ae.varsResolver = ih;
Ae.displayName = "@mantine/core/Accordion";
Ae.Item = lu;
Ae.Panel = uu;
Ae.Control = cu;
Ae.Chevron = yi;
var ch = {
  root: "m_66836ed3",
  wrapper: "m_a5d60502",
  body: "m_667c2793",
  title: "m_6a03f287",
  label: "m_698f4f23",
  icon: "m_667f2a6a",
  message: "m_7fa78076",
  closeButton: "m_87f54839"
};
const lh = Fe((e, { radius: t, color: n, variant: o, autoContrast: r }) => {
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
}), bi = ue((e) => {
  const t = Q("Alert", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, radius: l, color: u, title: f, children: m, id: d, icon: h, withCloseButton: g, onClose: v, closeButtonLabel: b, variant: w, autoContrast: C, role: x, attributes: j, ...E } = t, M = Pe({
    name: "Alert",
    classes: ch,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: j,
    vars: i,
    varsResolver: lh
  }), A = Et(d), k = f && `${A}-title` || void 0, L = `${A}-body`;
  return /* @__PURE__ */ c.jsx(se, {
    id: A,
    ...M("root", { variant: w }),
    variant: w,
    ...E,
    role: x || "alert",
    "aria-describedby": m ? L : void 0,
    "aria-labelledby": f ? k : void 0,
    children: /* @__PURE__ */ c.jsxs("div", {
      ...M("wrapper"),
      children: [
        h && /* @__PURE__ */ c.jsx("div", {
          ...M("icon"),
          children: h
        }),
        /* @__PURE__ */ c.jsxs("div", {
          ...M("body"),
          children: [f && /* @__PURE__ */ c.jsx("div", {
            ...M("title"),
            "data-with-close-button": g || void 0,
            children: /* @__PURE__ */ c.jsx("span", {
              id: k,
              ...M("label"),
              children: f
            })
          }), m && /* @__PURE__ */ c.jsx("div", {
            id: L,
            ...M("message"),
            "data-variant": w,
            children: m
          })]
        }),
        g && /* @__PURE__ */ c.jsx(ni, {
          ...M("closeButton"),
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
bi.classes = ch;
bi.varsResolver = lh;
bi.displayName = "@mantine/core/Alert";
function uh(e) {
  return typeof e == "string" ? {
    value: e,
    label: e
  } : typeof e == "object" && "value" in e && !("label" in e) ? {
    value: e.value,
    label: `${e.value}`,
    disabled: e.disabled
  } : typeof e == "object" && "group" in e ? {
    group: e.group,
    items: e.items.map((t) => uh(t))
  } : typeof e == "number" || typeof e == "bigint" || typeof e == "boolean" ? {
    value: e,
    label: `${e}`
  } : e;
}
function dh(e) {
  return e ? e.map((t) => uh(t)) : [];
}
function fh(e) {
  return e.reduce((t, n) => "group" in n ? {
    ...t,
    ...fh(n.items)
  } : (t[`${n.value}`] = n, t), {});
}
var bt = {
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
const BS = { error: null }, ph = Fe((e, { size: t, color: n }) => ({ chevron: {
  "--combobox-chevron-size": Ue(t, "combobox-chevron-size"),
  "--combobox-chevron-color": n ? it(n, e) : void 0
} })), $s = ue((e) => {
  const t = Q("ComboboxChevron", BS, e), { size: n, error: o, style: r, className: s, classNames: a, styles: i, unstyled: l, vars: u, attributes: f, mod: m, ...d } = t, h = Pe({
    name: "ComboboxChevron",
    classes: bt,
    props: t,
    style: r,
    className: s,
    classNames: a,
    styles: i,
    unstyled: l,
    vars: u,
    varsResolver: ph,
    attributes: f,
    rootSelector: "chevron"
  });
  return /* @__PURE__ */ c.jsx(se, {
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
    children: /* @__PURE__ */ c.jsx("path", {
      d: "M4.93179 5.43179C4.75605 5.60753 4.75605 5.89245 4.93179 6.06819C5.10753 6.24392 5.39245 6.24392 5.56819 6.06819L7.49999 4.13638L9.43179 6.06819C9.60753 6.24392 9.89245 6.24392 10.0682 6.06819C10.2439 5.89245 10.2439 5.60753 10.0682 5.43179L7.81819 3.18179C7.73379 3.0974 7.61933 3.04999 7.49999 3.04999C7.38064 3.04999 7.26618 3.0974 7.18179 3.18179L4.93179 5.43179ZM10.0682 9.56819C10.2439 9.39245 10.2439 9.10753 10.0682 8.93179C9.89245 8.75606 9.60753 8.75606 9.43179 8.93179L7.49999 10.8636L5.56819 8.93179C5.39245 8.75606 5.10753 8.75606 4.93179 8.93179C4.75605 9.10753 4.75605 9.39245 4.93179 9.56819L7.18179 11.8182C7.35753 11.9939 7.64245 11.9939 7.81819 11.8182L10.0682 9.56819Z",
      fill: "currentColor",
      fillRule: "evenodd",
      clipRule: "evenodd"
    })
  });
});
$s.classes = bt;
$s.varsResolver = ph;
$s.displayName = "@mantine/core/ComboboxChevron";
const [VS, _t] = sn("Combobox component was not found in tree");
function mh({ onMouseDown: e, onClick: t, onClear: n, ...o }) {
  return /* @__PURE__ */ c.jsx($t.ClearButton, {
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
mh.displayName = "@mantine/core/ComboboxClearButton";
const du = ue((e) => {
  const { classNames: t, styles: n, className: o, style: r, hidden: s, ...a } = Q("ComboboxDropdown", null, e), i = _t();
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
du.classes = bt;
du.displayName = "@mantine/core/ComboboxDropdown";
const HS = { refProp: "ref" }, hh = ue((e) => {
  const { children: t, refProp: n, ref: o } = Q("ComboboxDropdownTarget", HS, e);
  if (_t(), !Dl(t)) throw new Error("Combobox.DropdownTarget component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  return /* @__PURE__ */ c.jsx($e.Target, {
    ref: o,
    refProp: n,
    children: t
  });
});
hh.displayName = "@mantine/core/ComboboxDropdownTarget";
const fu = ue((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = Q("ComboboxEmpty", null, e), i = _t();
  return /* @__PURE__ */ c.jsx(se, {
    ...i.getStyles("empty", {
      className: n,
      classNames: t,
      styles: r,
      style: o
    }),
    ...a
  });
});
fu.classes = bt;
fu.displayName = "@mantine/core/ComboboxEmpty";
function pu({ onKeyDown: e, onClick: t, withKeyboardNavigation: n, withAriaAttributes: o, withExpandedAttribute: r, targetType: s, autoComplete: a }) {
  const i = _t(), [l, u] = p.useState(null), f = (h) => {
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
    onKeyDown: f,
    onClick: (h) => {
      s === "button" && h.currentTarget.focus(), t?.(h);
    }
  };
}
const qS = {
  refProp: "ref",
  targetType: "input",
  withKeyboardNavigation: !0,
  withAriaAttributes: !0,
  withExpandedAttribute: !1,
  autoComplete: "off"
}, gh = ue((e) => {
  const { children: t, refProp: n, withKeyboardNavigation: o, withAriaAttributes: r, withExpandedAttribute: s, targetType: a, autoComplete: i, ref: l, ...u } = Q("ComboboxEventsTarget", qS, e), f = _n(t);
  if (!f) throw new Error("Combobox.EventsTarget component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const m = _t(), d = pu({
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
    [n]: ze(l, m.store.targetRef, ri(f))
  });
});
gh.displayName = "@mantine/core/ComboboxEventsTarget";
const mu = ue((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = Q("ComboboxFooter", null, e), i = _t();
  return /* @__PURE__ */ c.jsx(se, {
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
mu.classes = bt;
mu.displayName = "@mantine/core/ComboboxFooter";
const hu = ue((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: a, label: i, id: l, ...u } = Q("ComboboxGroup", null, e), f = _t(), m = Et(l), d = i != null && i !== !1 && i !== "";
  return /* @__PURE__ */ c.jsxs(se, {
    role: "group",
    "aria-labelledby": d ? m : void 0,
    ...f.getStyles("group", {
      className: n,
      classNames: t,
      style: o,
      styles: r
    }),
    ...u,
    children: [d && /* @__PURE__ */ c.jsx("div", {
      id: m,
      ...f.getStyles("groupLabel", {
        classNames: t,
        styles: r
      }),
      children: i
    }), a]
  });
});
hu.classes = bt;
hu.displayName = "@mantine/core/ComboboxGroup";
const gu = ue((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = Q("ComboboxHeader", null, e), i = _t();
  return /* @__PURE__ */ c.jsx(se, {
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
gu.classes = bt;
gu.displayName = "@mantine/core/ComboboxHeader";
function vh({ value: e, valuesDivider: t = ",", ...n }) {
  return /* @__PURE__ */ c.jsx("input", {
    type: "hidden",
    value: Array.isArray(e) ? e.join(t) : e ? `${e}` : "",
    ...n
  });
}
vh.displayName = "@mantine/core/ComboboxHiddenInput";
const vu = ue((e) => {
  const t = Q("ComboboxOption", null, e), { classNames: n, className: o, style: r, styles: s, vars: a, onClick: i, id: l, active: u, onMouseDown: f, onMouseOver: m, disabled: d, selected: h, mod: g, ...v } = t, b = _t(), w = p.useId(), C = l || w;
  return /* @__PURE__ */ c.jsx(se, {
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
        "combobox-disabled": d,
        "combobox-selected": h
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
      b.resetSelectionOnOptionHover && b.store.resetSelectedOption(), m?.(x);
    }
  });
});
vu.classes = bt;
vu.displayName = "@mantine/core/ComboboxOption";
const yu = ue((e) => {
  const { classNames: t, className: n, style: o, styles: r, id: s, onMouseDown: a, labelledBy: i, ...l } = Q("ComboboxOptions", null, e), u = _t(), f = Et(s);
  return p.useEffect(() => {
    u.store.setListId(f);
  }, [f]), /* @__PURE__ */ c.jsx(se, {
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
    onMouseDown: (m) => {
      m.preventDefault(), a?.(m);
    }
  });
});
yu.classes = bt;
yu.displayName = "@mantine/core/ComboboxOptions";
const WS = {
  withAriaAttributes: !0,
  withKeyboardNavigation: !0
}, bu = ue((e) => {
  const { classNames: t, styles: n, unstyled: o, vars: r, withAriaAttributes: s, onKeyDown: a, onClick: i, withKeyboardNavigation: l, size: u, ref: f, ...m } = Q("ComboboxSearch", WS, e), d = _t(), h = d.getStyles("search"), g = pu({
    targetType: "input",
    withAriaAttributes: s,
    withKeyboardNavigation: l,
    withExpandedAttribute: !1,
    onKeyDown: a,
    onClick: i,
    autoComplete: "off"
  });
  return /* @__PURE__ */ c.jsx($t, {
    ref: ze(f, d.store.searchRef),
    classNames: [{ input: h.className }, t],
    styles: [{ input: h.style }, n],
    size: u || d.size,
    ...g,
    ...m,
    __staticSelector: "Combobox"
  });
});
bu.classes = bt;
bu.displayName = "@mantine/core/ComboboxSearch";
const US = {
  refProp: "ref",
  targetType: "input",
  withKeyboardNavigation: !0,
  withAriaAttributes: !0,
  withExpandedAttribute: !1,
  autoComplete: "off"
}, yh = ue((e) => {
  const { children: t, refProp: n, withKeyboardNavigation: o, withAriaAttributes: r, withExpandedAttribute: s, targetType: a, autoComplete: i, ref: l, ...u } = Q("ComboboxTarget", US, e), f = _n(t);
  if (!f) throw new Error("Combobox.Target component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const m = _t(), d = pu({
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
  return /* @__PURE__ */ c.jsx($e.Target, {
    refProp: n,
    ref: ze(l, m.store.targetRef),
    children: h
  });
});
yh.displayName = "@mantine/core/ComboboxTarget";
function KS(e, t, n) {
  for (let o = e - 1; o >= 0; o -= 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  if (n) {
    for (let o = t.length - 1; o > -1; o -= 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  }
  return e;
}
function GS(e, t, n) {
  for (let o = e + 1; o < t.length; o += 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  if (n) {
    for (let o = 0; o < t.length; o += 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  }
  return e;
}
function XS(e) {
  for (let t = 0; t < e.length; t += 1) if (!e[t].hasAttribute("data-combobox-disabled")) return t;
  return -1;
}
function wu({ defaultOpened: e, opened: t, onOpenedChange: n, onDropdownClose: o, onDropdownOpen: r, loop: s = !0, scrollBehavior: a = "instant" } = {}) {
  const [i, l] = Ge({
    value: t,
    defaultValue: e,
    finalValue: !1,
    onChange: n
  }), u = p.useRef(null), f = p.useRef(-1), m = p.useRef(null), d = p.useRef(null), h = p.useRef(-1), g = p.useRef(-1), v = p.useRef(-1), b = p.useCallback((I = "unknown") => {
    i || (l(!0), r?.(I));
  }, [
    l,
    r,
    i
  ]), w = p.useCallback((I = "unknown") => {
    i && (l(!1), o?.(I));
  }, [
    l,
    o,
    i
  ]), C = p.useCallback((I = "unknown") => {
    i ? w(I) : b(I);
  }, [
    w,
    b,
    i
  ]), x = p.useCallback(() => {
    const I = dn(d.current);
    ma(`#${u.current} [data-combobox-selected]`, I)?.removeAttribute("data-combobox-selected");
  }, []), j = p.useCallback((I) => {
    const N = dn(d.current), T = ma(`#${u.current}`, N), O = T ? Rn("[data-combobox-option]", T) : null;
    if (!O) return null;
    const V = I >= O.length ? 0 : I < 0 ? O.length - 1 : I;
    return f.current = V, O?.[V] && !O[V].hasAttribute("data-combobox-disabled") ? (x(), O[V].setAttribute("data-combobox-selected", "true"), O[V].scrollIntoView({
      block: "nearest",
      behavior: a
    }), O[V].id) : null;
  }, [a, x]), E = p.useCallback(() => {
    const I = dn(d.current), N = ma(`#${u.current} [data-combobox-active]`, I);
    if (N) {
      const T = Rn(`#${u.current} [data-combobox-option]`, I).findIndex((O) => O === N);
      return j(T);
    }
    return j(0);
  }, [j]), M = p.useCallback(() => {
    const I = dn(d.current), N = Rn(`#${u.current} [data-combobox-option]`, I);
    return j(GS(f.current, N, s));
  }, [j, s]), A = p.useCallback(() => {
    const I = dn(d.current), N = Rn(`#${u.current} [data-combobox-option]`, I);
    return j(KS(f.current, N, s));
  }, [j, s]), k = p.useCallback(() => {
    const I = dn(d.current), N = Rn(`#${u.current} [data-combobox-option]`, I);
    return j(XS(N));
  }, [j]), L = p.useCallback((I = "selected", N) => {
    if (typeof I == "number") {
      f.current = I;
      const T = dn(d.current), O = Rn(`#${u.current} [data-combobox-option]`, T);
      N?.scrollIntoView && O[I]?.scrollIntoView({
        block: "nearest",
        behavior: a
      });
      return;
    }
    v.current = window.setTimeout(() => {
      const T = dn(d.current), O = Rn(`#${u.current} [data-combobox-option]`, T), V = O.findIndex((B) => B.hasAttribute(`data-combobox-${I}`));
      f.current = V, N?.scrollIntoView && O[V]?.scrollIntoView({
        block: "nearest",
        behavior: a
      });
    }, 0);
  }, []), P = p.useCallback(() => {
    f.current = -1, x();
  }, [x]), z = p.useCallback(() => {
    const I = dn(d.current);
    Rn(`#${u.current} [data-combobox-option]`, I)?.[f.current]?.click();
  }, []), F = p.useCallback((I) => {
    u.current = I;
  }, []), _ = p.useCallback(() => {
    h.current = window.setTimeout(() => m.current?.focus(), 0);
  }, []), D = p.useCallback(() => {
    g.current = window.setTimeout(() => d.current?.focus(), 0);
  }, []), H = p.useCallback(() => f.current, []);
  return p.useEffect(() => () => {
    window.clearTimeout(h.current), window.clearTimeout(g.current), window.clearTimeout(v.current);
  }, []), {
    dropdownOpened: i,
    openDropdown: b,
    closeDropdown: w,
    toggleDropdown: C,
    selectedOptionIndex: f.current,
    getSelectedOptionIndex: H,
    selectOption: j,
    selectFirstOption: k,
    selectActiveOption: E,
    selectNextOption: M,
    selectPreviousOption: A,
    resetSelectedOption: P,
    updateSelectedOptionIndex: L,
    listId: u.current,
    setListId: F,
    clickSelectedOption: z,
    searchRef: m,
    focusSearchInput: _,
    targetRef: d,
    focusTarget: D
  };
}
const YS = {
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
}, bh = Fe((e, { size: t, dropdownPadding: n }) => ({
  options: {
    "--combobox-option-fz": Ma(t),
    "--combobox-option-padding": Ue(t, "combobox-option-padding")
  },
  dropdown: {
    "--combobox-padding": n === void 0 ? void 0 : Oe(n),
    "--combobox-option-fz": Ma(t),
    "--combobox-option-padding": Ue(t, "combobox-option-padding")
  }
})), Re = (e) => {
  const t = Q("Combobox", YS, e), { classNames: n, styles: o, unstyled: r, children: s, store: a, vars: i, onOptionSubmit: l, onClose: u, size: f, dropdownPadding: m, resetSelectionOnOptionHover: d, __staticSelector: h, readOnly: g, attributes: v, floatingHeight: b, middlewares: w, ...C } = t, x = b === "viewport" ? {
    ...w,
    flip: !1,
    size: {
      ...typeof w?.size == "object" ? w.size : {},
      padding: typeof w?.size == "object" && w.size.padding !== void 0 ? w.size.padding : 10,
      apply: ({ availableHeight: k, availableWidth: L, elements: P, ...z }) => {
        P.floating.style.setProperty("--combobox-floating-max-height", `${k}px`);
        const F = w?.size;
        typeof F == "object" && F.apply ? F.apply({
          availableHeight: k,
          availableWidth: L,
          elements: P,
          ...z
        }) : F && Object.assign(P.floating.style, {
          maxWidth: `${L}px`,
          maxHeight: `${k}px`
        });
      }
    }
  } : w, j = wu(), E = a || j, M = Pe({
    name: h || "Combobox",
    classes: bt,
    props: t,
    classNames: n,
    styles: o,
    unstyled: r,
    attributes: v,
    vars: i,
    varsResolver: bh
  }), A = () => {
    u?.(), E.closeDropdown();
  };
  return /* @__PURE__ */ c.jsx(VS, {
    value: {
      getStyles: M,
      store: E,
      onOptionSubmit: l,
      size: f,
      resetSelectionOnOptionHover: d,
      readOnly: g,
      floatingHeight: b
    },
    children: /* @__PURE__ */ c.jsx($e, {
      opened: E.dropdownOpened,
      ...C,
      middlewares: x,
      onChange: (k) => !k && A(),
      withRoles: !1,
      unstyled: r,
      children: s
    })
  });
}, JS = (e) => e;
Re.extend = JS;
Re.classes = bt;
Re.varsResolver = bh;
Re.displayName = "@mantine/core/Combobox";
Re.Target = yh;
Re.Dropdown = du;
Re.Options = yu;
Re.Option = vu;
Re.Search = bu;
Re.Empty = fu;
Re.Chevron = $s;
Re.Footer = mu;
Re.Header = gu;
Re.EventsTarget = gh;
Re.DropdownTarget = hh;
Re.Group = hu;
Re.ClearButton = mh;
Re.HiddenInput = vh;
function wh({ children: e, role: t }) {
  const n = p.use(tw);
  return n ? /* @__PURE__ */ c.jsx("div", {
    role: t,
    "aria-labelledby": n.labelId,
    "aria-describedby": n.describedBy,
    children: e
  }) : /* @__PURE__ */ c.jsx(c.Fragment, { children: e });
}
const xu = p.createContext(null), ZS = { hiddenInputValuesSeparator: "," }, Su = bo(((e) => {
  const { value: t, defaultValue: n, onChange: o, size: r, wrapperProps: s, children: a, readOnly: i, name: l, hiddenInputValuesSeparator: u, hiddenInputProps: f, maxSelectedValues: m, disabled: d, ...h } = Q("CheckboxGroup", ZS, e), [g, v] = Ge({
    value: t,
    defaultValue: n,
    finalValue: [],
    onChange: o
  }), b = (x) => {
    const j = typeof x == "string" ? x : x.currentTarget.value;
    if (i) return;
    const E = g.includes(j);
    !E && m && g.length >= m || v(E ? g.filter((M) => M !== j) : [...g, j]);
  }, w = (x) => {
    if (d) return !0;
    if (!m) return !1;
    const j = g.includes(x), E = g.length >= m;
    return !j && E;
  }, C = g.join(u);
  return /* @__PURE__ */ c.jsx(xu, {
    value: {
      value: g,
      onChange: b,
      size: r,
      isDisabled: w
    },
    children: /* @__PURE__ */ c.jsxs($t.Wrapper, {
      size: r,
      ...s,
      ...h,
      labelElement: "div",
      __staticSelector: "CheckboxGroup",
      children: [/* @__PURE__ */ c.jsx(wh, {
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
Su.classes = $t.Wrapper.classes;
Su.displayName = "@mantine/core/CheckboxGroup";
var xh = { card: "m_26775b0a" };
const Sh = p.createContext(null), QS = { withBorder: !0 }, jh = Fe((e, { radius: t }) => ({ card: { "--card-radius": wt(t) } })), wi = ue((e) => {
  const t = Q("CheckboxCard", QS, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, checked: l, mod: u, withBorder: f, value: m, onClick: d, defaultChecked: h, onChange: g, indeterminate: v, attributes: b, ...w } = t, C = Pe({
    name: "CheckboxCard",
    classes: xh,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: b,
    vars: i,
    varsResolver: jh,
    rootSelector: "card"
  }), x = p.use(xu), j = typeof l == "boolean" ? l : x ? x.value.includes(m || "") : void 0, [E, M] = Ge({
    value: j,
    defaultValue: h,
    finalValue: !1,
    onChange: g
  });
  return /* @__PURE__ */ c.jsx(Sh, {
    value: {
      checked: E,
      indeterminate: v
    },
    children: /* @__PURE__ */ c.jsx(Ot, {
      mod: [{
        "with-border": f,
        checked: E,
        indeterminate: v
      }, u],
      ...C("card"),
      ...w,
      role: "checkbox",
      "aria-checked": v ? "mixed" : E,
      onClick: (A) => {
        d?.(A), x?.onChange(m || ""), M(!E);
      }
    })
  });
});
wi.displayName = "@mantine/core/CheckboxCard";
wi.classes = xh;
wi.varsResolver = jh;
function xi({ size: e, style: t, ...n }) {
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
function Ch({ indeterminate: e, ...t }) {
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
  }) : /* @__PURE__ */ c.jsx(xi, { ...t });
}
var kh = {
  indicator: "m_5e5256ee",
  icon: "m_1b1c543a",
  "indicator--outline": "m_76e20374"
};
const ej = {
  icon: Ch,
  variant: "filled",
  radius: "sm"
}, Eh = Fe((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = Bo({
    color: n || e.primaryColor,
    theme: e
  }), l = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { indicator: {
    "--checkbox-size": Ue(o, "checkbox-size"),
    "--checkbox-radius": t === void 0 ? void 0 : wt(t),
    "--checkbox-color": s === "outline" ? l : it(n, e),
    "--checkbox-icon-color": r ? it(r, e) : Ls(a, e) ? Br({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), Si = ue((e) => {
  const t = Q("CheckboxIndicator", ej, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, icon: l, indeterminate: u, radius: f, color: m, iconColor: d, autoContrast: h, checked: g, mod: v, variant: b, disabled: w, attributes: C, ...x } = t, j = Pe({
    name: "CheckboxIndicator",
    classes: kh,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: C,
    vars: i,
    varsResolver: Eh,
    rootSelector: "indicator"
  }), E = p.use(Sh), M = typeof u == "boolean" ? u : E?.indeterminate, A = typeof g == "boolean" || typeof u == "boolean" ? g || u : E?.checked || E?.indeterminate || !1;
  return /* @__PURE__ */ c.jsx(se, {
    ...j("indicator", { variant: b }),
    variant: b,
    mod: [{
      checked: A,
      disabled: w
    }, v],
    ...x,
    children: /* @__PURE__ */ c.jsx(l, {
      indeterminate: M,
      ...j("icon")
    })
  });
});
Si.displayName = "@mantine/core/CheckboxIndicator";
Si.classes = kh;
Si.varsResolver = Eh;
var Rh = {
  root: "m_5f75b09e",
  body: "m_5f6e695e",
  labelWrapper: "m_d3ea56bb",
  label: "m_8ee546b8",
  description: "m_328f68c0",
  error: "m_8e8a99cc"
};
const tj = Rh;
function ju({ __staticSelector: e, __stylesApiProps: t, className: n, classNames: o, styles: r, unstyled: s, children: a, label: i, description: l, id: u, disabled: f, error: m, size: d, labelPosition: h = "left", bodyElement: g = "div", labelElement: v = "label", variant: b, style: w, vars: C, mod: x, attributes: j, ...E }) {
  const M = Pe({
    name: e,
    props: t,
    className: n,
    style: w,
    classes: Rh,
    classNames: o,
    styles: r,
    unstyled: s,
    attributes: j
  }), A = l ? `${u}-description` : void 0, k = m && typeof m != "boolean" ? `${u}-error` : void 0;
  return /* @__PURE__ */ c.jsx(se, {
    ...M("root"),
    __vars: {
      "--label-fz": Ma(d),
      "--label-lh": Ue(d, "label-lh")
    },
    mod: [{ "label-position": h }, x],
    variant: b,
    size: d,
    ...E,
    children: /* @__PURE__ */ c.jsxs(se, {
      component: g,
      htmlFor: g === "label" ? u : void 0,
      ...M("body"),
      children: [a, /* @__PURE__ */ c.jsxs("div", {
        ...M("labelWrapper"),
        "data-disabled": f || void 0,
        children: [
          i && /* @__PURE__ */ c.jsx(se, {
            component: v,
            htmlFor: v === "label" ? u : void 0,
            ...M("label"),
            "data-disabled": f || void 0,
            children: i
          }),
          l && /* @__PURE__ */ c.jsx($t.Description, {
            id: A,
            size: d,
            __inheritStyles: !1,
            ...M("description"),
            children: l
          }),
          m && typeof m != "boolean" && /* @__PURE__ */ c.jsx($t.Error, {
            id: k,
            size: d,
            __inheritStyles: !1,
            ...M("error"),
            children: m
          })
        ]
      })]
    })
  });
}
ju.displayName = "@mantine/core/InlineInput";
var Nh = {
  root: "m_bf2d988c",
  inner: "m_26062bec",
  input: "m_26063560",
  icon: "m_bf295423",
  "input--outline": "m_215c4542"
};
const nj = {
  labelPosition: "right",
  icon: Ch,
  withErrorStyles: !0,
  variant: "filled",
  radius: "sm"
}, Ph = Fe((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = Bo({
    color: n || e.primaryColor,
    theme: e
  }), l = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { root: {
    "--checkbox-size": Ue(o, "checkbox-size"),
    "--checkbox-radius": t === void 0 ? void 0 : wt(t),
    "--checkbox-color": s === "outline" ? l : it(n, e),
    "--checkbox-icon-color": r ? it(r, e) : Ls(a, e) ? Br({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), xn = ue((e) => {
  const t = Q("Checkbox", nj, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, color: l, label: u, id: f, size: m, radius: d, wrapperProps: h, checked: g, labelPosition: v, description: b, error: w, disabled: C, variant: x, indeterminate: j, icon: E, rootRef: M, iconColor: A, onChange: k, autoContrast: L, mod: P, attributes: z, readOnly: F, onClick: _, withErrorStyles: D, ref: H, ...I } = t, N = p.useRef(null), T = p.use(xu), O = m || T?.size, V = Pe({
    name: "Checkbox",
    props: t,
    classes: Nh,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: z,
    vars: i,
    varsResolver: Ph
  }), { styleProps: B, rest: $ } = Hp(I), q = Et(f), G = [
    b ? `${q}-description` : void 0,
    w && typeof w != "boolean" ? `${q}-error` : void 0,
    $["aria-describedby"]
  ].filter(Boolean).join(" ") || void 0, X = {
    checked: T?.value.includes($.value) ?? g,
    onChange: (ne) => {
      F || (T?.onChange(ne), k?.(ne));
    }
  }, ee = T?.isDisabled?.($.value) ?? !1, oe = C || ee;
  return p.useEffect(() => {
    N.current && (N.current.indeterminate = j || !1, j ? N.current.setAttribute("data-indeterminate", "true") : N.current.removeAttribute("data-indeterminate"));
  }, [j]), /* @__PURE__ */ c.jsx(ju, {
    ...V("root"),
    __staticSelector: "Checkbox",
    __stylesApiProps: t,
    id: q,
    size: O,
    labelPosition: v,
    label: u,
    description: b,
    error: w,
    disabled: oe,
    classNames: n,
    styles: s,
    unstyled: a,
    "data-checked": X.checked || g || void 0,
    variant: x,
    ref: M,
    mod: P,
    attributes: z,
    inert: $.inert,
    ...B,
    ...h,
    children: /* @__PURE__ */ c.jsxs(se, {
      ...V("inner"),
      mod: { labelPosition: v },
      children: [/* @__PURE__ */ c.jsx(se, {
        component: "input",
        id: q,
        ref: ze(N, H),
        mod: {
          error: !!w,
          "with-error-styles": D
        },
        ...V("input", {
          focusable: !0,
          variant: x
        }),
        ...$,
        ...X,
        "aria-describedby": G,
        disabled: oe,
        inert: $.inert,
        type: "checkbox",
        onClick: (ne) => {
          F && X.checked === void 0 && ne.preventDefault(), _?.(ne);
        }
      }), /* @__PURE__ */ c.jsx(E, {
        indeterminate: j,
        ...V("icon")
      })]
    })
  });
});
xn.classes = {
  ...Nh,
  ...tj
};
xn.varsResolver = Ph;
xn.displayName = "@mantine/core/Checkbox";
xn.Group = Su;
xn.Indicator = Si;
xn.Card = wi;
function ps(e) {
  return "group" in e;
}
function Th({ options: e, search: t, limit: n }) {
  const o = t.trim().toLowerCase(), r = [];
  for (let s = 0; s < e.length; s += 1) {
    const a = e[s];
    if (r.length === n) return r;
    ps(a) && r.push({
      group: a.group,
      items: Th({
        options: a.items,
        search: t,
        limit: n - r.length
      })
    }), ps(a) || a.label.toLowerCase().includes(o) && r.push(a);
  }
  return r;
}
function oj(e) {
  if (e.length === 0) return !0;
  for (const t of e)
    if (!("group" in t) || t.items.length > 0) return !1;
  return !0;
}
function Mh(e, t = /* @__PURE__ */ new Set()) {
  if (Array.isArray(e))
    for (const n of e) if (ps(n)) Mh(n.items, t);
    else {
      if (typeof n.value > "u") throw new Error("[@mantine/core] Each option must have value property");
      if (t.has(n.value)) throw new Error(`[@mantine/core] Duplicate options are not supported. Option with value "${n.value}" was provided more than once`);
      t.add(n.value);
    }
}
function rj(e, t) {
  return Array.isArray(e) ? e.includes(t) : e === t;
}
function Ah({ data: e, withCheckIcon: t, withAlignedLabels: n, value: o, checkIconPosition: r, unstyled: s, renderOption: a }) {
  if (!ps(e)) {
    const l = rj(o, e.value), u = t && (l ? /* @__PURE__ */ c.jsx(xi, { className: bt.optionsDropdownCheckIcon }) : n ? /* @__PURE__ */ c.jsx("div", { className: bt.optionsDropdownCheckPlaceholder }) : null), f = /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
      r === "left" && u,
      /* @__PURE__ */ c.jsx("span", { children: e.label }),
      r === "right" && u
    ] });
    return /* @__PURE__ */ c.jsx(Re.Option, {
      value: e.value,
      disabled: e.disabled,
      className: yn({ [bt.optionsDropdownOption]: !s }),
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
  const i = e.items.map((l) => /* @__PURE__ */ c.jsx(Ah, {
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
function sj({ data: e, hidden: t, hiddenWhenEmpty: n, filter: o, search: r, limit: s, maxDropdownHeight: a, floatingHeight: i, withScrollArea: l = !0, filterOptions: u = !0, withCheckIcon: f = !1, withAlignedLabels: m = !1, value: d, checkIconPosition: h, nothingFoundMessage: g, unstyled: v, labelId: b, renderOption: w, scrollAreaProps: C, "aria-label": x }) {
  const j = _t();
  Mh(e);
  const E = typeof r == "string" ? (o || Th)({
    options: e,
    search: u ? r : "",
    limit: s ?? 1 / 0
  }) : e, M = oj(E), A = E.map((k, L) => /* @__PURE__ */ c.jsx(Ah, {
    data: k,
    withCheckIcon: f,
    withAlignedLabels: m,
    value: d,
    checkIconPosition: h,
    unstyled: v,
    renderOption: w
  }, ps(k) ? `group-${typeof k.group == "string" ? k.group : L}` : `${k.value}`));
  return /* @__PURE__ */ c.jsx(Re.Dropdown, {
    hidden: t || n && M,
    "data-composed": !0,
    children: /* @__PURE__ */ c.jsxs(Re.Options, {
      labelledBy: b,
      "aria-label": x,
      children: [l ? /* @__PURE__ */ c.jsx(kn.Autosize, {
        mah: (i ?? j.floatingHeight) === "viewport" ? "var(--combobox-floating-options-max-height)" : a ?? 220,
        type: "scroll",
        scrollbarSize: "var(--combobox-padding)",
        offsetScrollbars: "y",
        ...C,
        children: A
      }) : A, M && g && /* @__PURE__ */ c.jsx(Re.Empty, { children: g })]
    })
  });
}
function aj(e) {
  const t = e.currentTarget;
  return dn(t).activeElement !== t;
}
var Ih = {
  root: "m_de3d2490",
  colorOverlay: "m_862f3d1b",
  shadowOverlay: "m_98ae7f22",
  alphaOverlay: "m_95709ac0",
  childrenOverlay: "m_93e74e3"
};
const ff = { withShadow: !0 }, Dh = Fe((e, { radius: t, size: n }) => ({ root: {
  "--cs-radius": t === void 0 ? void 0 : wt(t),
  "--cs-size": Oe(n)
} })), Vo = ti((e) => {
  const t = Q("ColorSwatch", ff, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, color: l, radius: u, withShadow: f, children: m, attributes: d, ...h } = Q("ColorSwatch", ff, t), g = Pe({
    name: "ColorSwatch",
    props: t,
    classes: Ih,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: d,
    vars: i,
    varsResolver: Dh
  });
  return /* @__PURE__ */ c.jsxs(se, {
    ...g("root", { focusable: !0 }),
    ...h,
    children: [
      /* @__PURE__ */ c.jsx("span", { ...g("alphaOverlay") }),
      f && /* @__PURE__ */ c.jsx("span", { ...g("shadowOverlay") }),
      /* @__PURE__ */ c.jsx("span", { ...g("colorOverlay", { style: { backgroundColor: l } }) }),
      /* @__PURE__ */ c.jsx("span", {
        ...g("childrenOverlay"),
        children: m
      })
    ]
  });
});
Vo.classes = Ih;
Vo.varsResolver = Dh;
Vo.displayName = "@mantine/core/ColorSwatch";
function Vt(e, t = 0, n = 10 ** t) {
  return Math.round(n * e) / n;
}
function ij({ h: e, s: t, l: n, a: o }) {
  const r = t * ((n < 50 ? n : 100 - n) / 100);
  return {
    h: e,
    s: r > 0 ? 2 * r / (n + r) * 100 : 0,
    v: n + r,
    a: o
  };
}
const cj = {
  grad: 360 / 400,
  turn: 360,
  rad: 360 / (Math.PI * 2)
};
function lj(e, t = "deg") {
  return Number(e) * (cj[t] || 1);
}
const uj = /hsla?\(?\s*(-?\d*\.?\d+)(deg|rad|grad|turn)?[,\s]+(-?\d*\.?\d+)%?[,\s]+(-?\d*\.?\d+)%?,?\s*[/\s]*(-?\d*\.?\d+)?(%)?\s*\)?/i;
function pf(e) {
  const t = uj.exec(e);
  return t ? ij({
    h: lj(t[1], t[2]),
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
function Qc({ r: e, g: t, b: n, a: o }) {
  const r = Math.max(e, t, n), s = r - Math.min(e, t, n), a = s ? r === e ? (t - n) / s : r === t ? 2 + (n - e) / s : 4 + (e - t) / s : 0;
  return {
    h: Vt(60 * (a < 0 ? a + 6 : a), 3),
    s: Vt(r ? s / r * 100 : 0, 3),
    v: Vt(r / 255 * 100, 3),
    a: o
  };
}
function el(e) {
  const t = e[0] === "#" ? e.slice(1) : e;
  return t.length === 3 ? Qc({
    r: parseInt(t[0] + t[0], 16),
    g: parseInt(t[1] + t[1], 16),
    b: parseInt(t[2] + t[2], 16),
    a: 1
  }) : Qc({
    r: parseInt(t.slice(0, 2), 16),
    g: parseInt(t.slice(2, 4), 16),
    b: parseInt(t.slice(4, 6), 16),
    a: 1
  });
}
function dj(e) {
  const t = e[0] === "#" ? e.slice(1) : e, n = (s) => Vt(parseInt(s, 16) / 255, 3);
  if (t.length === 4) {
    const s = t.slice(0, 3), a = n(t[3] + t[3]);
    return {
      ...el(s),
      a
    };
  }
  const o = t.slice(0, 6), r = n(t.slice(6, 8));
  return {
    ...el(o),
    a: r
  };
}
const fj = /rgba?\(?\s*(-?\d*\.?\d+)(%)?[,\s]+(-?\d*\.?\d+)(%)?[,\s]+(-?\d*\.?\d+)(%)?,?\s*[/\s]*(-?\d*\.?\d+)?(%)?\s*\)?/i;
function mf(e) {
  const t = fj.exec(e);
  return t ? Qc({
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
const Lh = {
  hex: /^#?([0-9A-F]{3}){1,2}$/i,
  hexa: /^#?([0-9A-F]{4}){1,2}$/i,
  rgb: /^rgb\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d+(?:\.\d+)?))?\)$/i,
  rgba: /^rgba\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d+(?:\.\d+)?))?\)$/i,
  hsl: /hsl\(\s*(\d+)\s*,\s*(\d+(?:\.\d+)?%)\s*,\s*(\d+(?:\.\d+)?%)\)/i,
  hsla: /^hsla\((\d+),\s*([\d.]+)%,\s*([\d.]+)%,\s*(\d*(?:\.\d+)?)\)$/i
}, pj = {
  hex: el,
  hexa: dj,
  rgb: mf,
  rgba: mf,
  hsl: pf,
  hsla: pf
};
function ts(e) {
  for (const [, t] of Object.entries(Lh)) if (t.test(e)) return !0;
  return !1;
}
function No(e) {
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
  for (const [n, o] of Object.entries(Lh)) if (o.test(t)) return pj[n](t);
  return {
    h: 0,
    s: 0,
    v: 0,
    a: 1
  };
}
const ji = p.createContext(null);
function Cu({ position: e, ...t }) {
  return /* @__PURE__ */ c.jsx(se, {
    __vars: {
      "--thumb-y-offset": `${e.y * 100}%`,
      "--thumb-x-offset": `${e.x * 100}%`
    },
    ...t
  });
}
Cu.displayName = "@mantine/core/ColorPickerThumb";
var Ci = {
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
const Wr = ue((e) => {
  const t = Q("ColorSlider", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, onChange: l, onChangeEnd: u, maxValue: f, round: m, size: d = "md", focusable: h = !0, value: g, overlays: v, thumbColor: b = "transparent", onScrubStart: w, onScrubEnd: C, __staticSelector: x = "ColorPicker", attributes: j, ref: E, ...M } = t, A = Pe({
    name: x,
    classes: Ci,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: j,
    rootSelector: "slider"
  }), k = p.use(ji)?.getStyles || A, L = Cn(), [P, z] = p.useState({
    y: 0,
    x: g / f
  }), F = p.useRef(P), _ = (T) => m ? Math.round(T * f) : T * f, { ref: D } = Jp(({ x: T, y: O }) => {
    F.current = {
      x: T,
      y: O
    }, l?.(_(T));
  }, {
    onScrubEnd: () => {
      const { x: T } = F.current;
      u?.(_(T)), C?.();
    },
    onScrubStart: w
  });
  uo(() => {
    z({
      y: 0,
      x: g / f
    });
  }, [g]);
  const H = (T, O) => {
    T.preventDefault();
    const V = Yp(O);
    l?.(_(V.x)), u?.(_(V.x));
  }, I = (T) => {
    switch (T.key) {
      case "ArrowRight":
        H(T, {
          x: P.x + 0.05,
          y: P.y
        });
        break;
      case "ArrowLeft":
        H(T, {
          x: P.x - 0.05,
          y: P.y
        });
    }
  }, N = v.map((T, O) => /* @__PURE__ */ p.createElement("div", {
    ...k("sliderOverlay"),
    style: T,
    key: O
  }));
  return /* @__PURE__ */ c.jsxs(se, {
    ...M,
    ref: ze(D, E),
    ...k("slider"),
    size: d,
    role: "slider",
    "aria-valuenow": g,
    "aria-valuemax": f,
    "aria-valuemin": 0,
    tabIndex: h ? 0 : -1,
    onKeyDown: I,
    "data-focus-ring": L.focusRing,
    __vars: { "--cp-thumb-size": `var(--cp-thumb-size-${d})` },
    children: [N, /* @__PURE__ */ c.jsx(Cu, {
      position: P,
      ...k("thumb", { style: {
        top: Oe(1),
        background: b
      } })
    })]
  });
});
Wr.displayName = "@mantine/core/ColorSlider";
Wr.classes = Ci;
const mj = { __staticSelector: "AlphaSlider" }, ku = ue((e) => {
  const { value: t, onChange: n, onChangeEnd: o, color: r, ...s } = Q("AlphaSlider", mj, e);
  return /* @__PURE__ */ c.jsx(Wr, {
    ...s,
    value: t,
    onChange: (a) => n?.(Vt(a, 2)),
    onChangeEnd: (a) => o?.(Vt(a, 2)),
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
ku.displayName = "@mantine/core/AlphaSlider";
ku.classes = Wr.classes;
function Oh({ h: e, s: t, v: n, a: o }) {
  const r = e / 360 * 6, s = t / 100, a = n / 100, i = Math.floor(r), l = a * (1 - s), u = a * (1 - (r - i) * s), f = a * (1 - (1 - r + i) * s), m = i % 6;
  return {
    r: Vt([
      a,
      u,
      l,
      l,
      f,
      a
    ][m] * 255),
    g: Vt([
      f,
      a,
      a,
      u,
      l,
      l
    ][m] * 255),
    b: Vt([
      l,
      l,
      f,
      a,
      a,
      u
    ][m] * 255),
    a: Vt(o, 2)
  };
}
function hf(e, t) {
  const { r: n, g: o, b: r, a: s } = Oh(e);
  return t ? `rgba(${n}, ${o}, ${r}, ${Vt(s, 2)})` : `rgb(${n}, ${o}, ${r})`;
}
function gf({ h: e, s: t, v: n, a: o }, r) {
  const s = (200 - t) * n / 100, a = {
    h: Math.round(e),
    s: Math.round(s > 0 && s < 200 ? t * n / 100 / (s <= 100 ? s : 200 - s) * 100 : 0),
    l: Math.round(s / 2)
  };
  return r ? `hsla(${a.h}, ${a.s}%, ${a.l}%, ${Vt(o, 2)})` : `hsl(${a.h}, ${a.s}%, ${a.l}%)`;
}
function wa(e) {
  const t = e.toString(16);
  return t.length < 2 ? `0${t}` : t;
}
function $h(e) {
  const { r: t, g: n, b: o } = Oh(e);
  return `#${wa(t)}${wa(n)}${wa(o)}`;
}
function hj(e) {
  const t = Math.round(e.a * 255);
  return `${$h(e)}${wa(t)}`;
}
const vc = {
  hex: $h,
  hexa: (e) => hj(e),
  rgb: (e) => hf(e, !1),
  rgba: (e) => hf(e, !0),
  hsl: (e) => gf(e, !1),
  hsla: (e) => gf(e, !0)
};
function Zt(e, t) {
  return t ? e in vc ? vc[e](t) : vc.hex(t) : "#000000";
}
const gj = { __staticSelector: "HueSlider" }, Eu = ue((e) => {
  const { value: t, onChange: n, onChangeEnd: o, color: r, ...s } = Q("HueSlider", gj, e);
  return /* @__PURE__ */ c.jsx(Wr, {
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
Eu.displayName = "@mantine/core/HueSlider";
Eu.classes = Wr.classes;
function zh({ className: e, onChange: t, onChangeEnd: n, value: o, saturationLabel: r, focusable: s = !0, size: a, color: i, onScrubStart: l, onScrubEnd: u, ...f }) {
  const { getStyles: m } = p.use(ji), [d, h] = p.useState({
    x: o.s / 100,
    y: 1 - o.v / 100
  }), g = p.useRef(d), { ref: v } = Jp(({ x: C, y: x }) => {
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
    h({
      x: o.s / 100,
      y: 1 - o.v / 100
    });
  }, [o.s, o.v]);
  const b = (C, x) => {
    C.preventDefault();
    const j = Yp(x);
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
  return /* @__PURE__ */ c.jsxs(se, {
    ...m("saturation"),
    ref: v,
    ...f,
    role: "slider",
    "aria-label": r,
    "aria-valuenow": d.x,
    "aria-valuetext": Zt("rgba", o),
    tabIndex: s ? 0 : -1,
    onKeyDown: w,
    children: [
      /* @__PURE__ */ c.jsx("div", { ...m("saturationOverlay", { style: { backgroundColor: `hsl(${o.h}, 100%, 50%)` } }) }),
      /* @__PURE__ */ c.jsx("div", { ...m("saturationOverlay", { style: { backgroundImage: "linear-gradient(90deg, #fff, transparent)" } }) }),
      /* @__PURE__ */ c.jsx("div", { ...m("saturationOverlay", { style: { backgroundImage: "linear-gradient(0deg, #000, transparent)" } }) }),
      /* @__PURE__ */ c.jsx(Cu, {
        position: d,
        ...m("thumb", { style: { backgroundColor: i } })
      })
    ]
  });
}
zh.displayName = "@mantine/core/Saturation";
function Fh({ className: e, datatype: t, setValue: n, onChangeEnd: o, size: r, focusable: s, data: a, swatchesPerRow: i, value: l, ...u }) {
  const f = p.use(ji), m = a.map((d, h) => /* @__PURE__ */ p.createElement(Vo, {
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
  }, l === d && /* @__PURE__ */ c.jsx(xi, {
    size: "35%",
    color: Qb(d) < 0.5 ? "white" : "black"
  })));
  return /* @__PURE__ */ c.jsx(se, {
    ...f.getStyles("swatches"),
    ...u,
    children: m
  });
}
Fh.displayName = "@mantine/core/Swatches";
const vj = {
  swatchesPerRow: 7,
  withPicker: !0,
  focusable: !0,
  size: "md",
  __staticSelector: "ColorPicker"
}, _h = Fe((e, { size: t, swatchesPerRow: n }) => ({ wrapper: {
  "--cp-preview-size": Ue(t, "cp-preview-size"),
  "--cp-width": Ue(t, "cp-width"),
  "--cp-body-spacing": Dt(t),
  "--cp-swatch-size": `${100 / n}%`,
  "--cp-thumb-size": Ue(t, "cp-thumb-size"),
  "--cp-saturation-height": Ue(t, "cp-saturation-height")
} })), ki = ue((e) => {
  const t = Q("ColorPicker", vj, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, format: l = "hex", value: u, defaultValue: f, onChange: m, onChangeEnd: d, withPicker: h, size: g, saturationLabel: v, hueLabel: b, alphaLabel: w, focusable: C, swatches: x, swatchesPerRow: j, fullWidth: E, onColorSwatchClick: M, __staticSelector: A, mod: k, attributes: L, name: P, hiddenInputProps: z, ...F } = t, _ = Pe({
    name: A,
    props: t,
    classes: Ci,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: L,
    rootSelector: "wrapper",
    vars: i,
    varsResolver: _h
  }), D = p.useRef(l || "hex"), H = p.useRef(""), I = p.useRef(-1), N = p.useRef(!1), T = l === "hexa" || l === "rgba" || l === "hsla", [O, V, B] = Ge({
    value: u,
    defaultValue: f,
    finalValue: "#FFFFFF",
    onChange: m
  }), [$, q] = p.useState(No(O)), G = () => {
    window.clearTimeout(I.current), N.current = !0;
  }, X = () => {
    window.clearTimeout(I.current), I.current = window.setTimeout(() => {
      N.current = !1;
    }, 200);
  }, ee = (oe) => {
    q((ne) => {
      const fe = {
        ...ne,
        ...oe
      };
      return H.current = Zt(D.current, fe), fe;
    }), V(H.current);
  };
  return uo(() => {
    typeof u == "string" && ts(u) && !N.current && q(No(u));
  }, [u]), uo(() => {
    D.current = l || "hex", V(Zt(D.current, $));
  }, [l]), /* @__PURE__ */ c.jsx(ji, {
    value: {
      getStyles: _,
      unstyled: a
    },
    children: /* @__PURE__ */ c.jsxs(se, {
      ..._("wrapper"),
      size: g,
      mod: [{ "full-width": E }, k],
      ...F,
      children: [
        P && /* @__PURE__ */ c.jsx("input", {
          type: "hidden",
          name: P,
          value: O,
          ...z
        }),
        h && /* @__PURE__ */ c.jsxs(c.Fragment, { children: [/* @__PURE__ */ c.jsx(zh, {
          value: $,
          onChange: ee,
          onChangeEnd: ({ s: oe, v: ne }) => d?.(Zt(D.current, {
            ...$,
            s: oe,
            v: ne
          })),
          color: O,
          size: g,
          focusable: C,
          saturationLabel: v,
          onScrubStart: G,
          onScrubEnd: X
        }), /* @__PURE__ */ c.jsxs("div", {
          ..._("body"),
          children: [/* @__PURE__ */ c.jsxs("div", {
            ..._("sliders"),
            children: [/* @__PURE__ */ c.jsx(Eu, {
              value: $.h,
              onChange: (oe) => ee({ h: oe }),
              onChangeEnd: (oe) => d?.(Zt(D.current, {
                ...$,
                h: oe
              })),
              size: g,
              focusable: C,
              "aria-label": b,
              onScrubStart: G,
              onScrubEnd: X
            }), T && /* @__PURE__ */ c.jsx(ku, {
              value: $.a,
              onChange: (oe) => ee({ a: oe }),
              onChangeEnd: (oe) => {
                d?.(Zt(D.current, {
                  ...$,
                  a: oe
                }));
              },
              size: g,
              color: Zt("hex", $),
              focusable: C,
              "aria-label": w,
              onScrubStart: G,
              onScrubEnd: X
            })]
          }), T && /* @__PURE__ */ c.jsx(Vo, {
            color: O,
            radius: "sm",
            size: "var(--cp-preview-size)",
            ..._("preview")
          })]
        })] }),
        Array.isArray(x) && /* @__PURE__ */ c.jsx(Fh, {
          data: x,
          swatchesPerRow: j,
          focusable: C,
          setValue: V,
          value: O,
          onChangeEnd: (oe) => {
            const ne = Zt(l, No(oe));
            M?.(ne), d?.(ne), B || q(No(oe));
          }
        })
      ]
    })
  });
});
ki.classes = Ci;
ki.varsResolver = _h;
ki.displayName = "@mantine/core/ColorPicker";
function yj({ style: e, ...t }) {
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
var vf = {
  eyeDropperIcon: "m_b077c2bc",
  eyeDropperButton: "m_66a028b5",
  colorPreview: "m_c5ccdcab",
  dropdown: "m_5ece2cd7"
};
const yf = {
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
}, Bh = Fe((e, { size: t }) => ({
  eyeDropperIcon: { "--ci-eye-dropper-icon-size": Ue(t, "ci-eye-dropper-icon-size") },
  eyeDropperButton: { "--ci-button-size": Ue(t, "ci-button-size") },
  colorPreview: { "--ci-preview-size": Ue(t, "ci-preview-size") }
})), zs = ue((e) => {
  const t = Q([
    "Input",
    "InputWrapper",
    "ColorInput"
  ], yf, e), { classNames: n, styles: o, unstyled: r, disallowInput: s, fixOnBlur: a, popoverProps: i, withPreview: l, withEyeDropper: u, eyeDropperIcon: f, closeOnColorSwatchClick: m, eyeDropperButtonProps: d, value: h, defaultValue: g, onChange: v, onChangeEnd: b, onClick: w, onFocus: C, onBlur: x, inputProps: j, format: E = "hex", wrapperProps: M, readOnly: A, withPicker: k, swatches: L, disabled: P, leftSection: z, rightSection: F, swatchesPerRow: _, fullWidth: D, ...H } = nw("ColorInput", yf, e), I = Pe({
    name: "ColorInput",
    props: t,
    classes: vf,
    classNames: n,
    styles: o,
    unstyled: r,
    rootSelector: "wrapper",
    vars: t.vars,
    varsResolver: Bh
  }), { resolvedClassNames: N, resolvedStyles: T } = _r({
    classNames: n,
    styles: o,
    props: t
  }), [O, V] = p.useState(!1), [B, $] = p.useState(""), [q, G] = Ge({
    value: h,
    defaultValue: g,
    finalValue: "",
    onChange: v
  }), { supported: X, open: ee } = kw(), oe = /* @__PURE__ */ c.jsx(gn, {
    ...d,
    ...I("eyeDropperButton", {
      className: d?.className,
      style: d?.style
    }),
    variant: "subtle",
    color: "gray",
    unstyled: r,
    onClick: () => ee().then((W) => {
      if (W?.sRGBHex) {
        const ae = Zt(E, No(W.sRGBHex));
        G(ae), b?.(ae);
      }
    }).catch(() => {
    }),
    children: f || /* @__PURE__ */ c.jsx(yj, { ...I("eyeDropperIcon") })
  }), ne = (W) => {
    C?.(W), V(!0);
  }, fe = (W) => {
    a && G(B), x?.(W), V(!1);
  }, Y = (W) => {
    w?.(W), V(!0);
  };
  return p.useEffect(() => {
    (ts(q) || q.trim() === "") && $(q);
  }, [q]), uo(() => {
    ts(q) && G(Zt(E, No(q)));
  }, [E]), /* @__PURE__ */ c.jsx($t.Wrapper, {
    ...M,
    classNames: N,
    styles: T,
    __staticSelector: "ColorInput",
    children: /* @__PURE__ */ c.jsxs($e, {
      __staticSelector: "ColorInput",
      position: "bottom-start",
      offset: 5,
      opened: O,
      width: D ? "target" : void 0,
      ...i,
      classNames: N,
      styles: T,
      unstyled: r,
      withRoles: !1,
      disabled: A || k === !1 && (!Array.isArray(L) || L.length === 0),
      children: [/* @__PURE__ */ c.jsx($e.Target, { children: /* @__PURE__ */ c.jsx($t, {
        autoComplete: "off",
        ...H,
        ...j,
        classNames: N,
        styles: T,
        disabled: P,
        __staticSelector: "ColorInput",
        onFocus: ne,
        onBlur: fe,
        onClick: Y,
        spellCheck: !1,
        value: q,
        onChange: (W) => {
          const ae = W.currentTarget.value;
          G(ae), ts(ae) && b?.(Zt(E, No(ae)));
        },
        leftSection: z || (l ? /* @__PURE__ */ c.jsx(Vo, {
          color: ts(q) ? q : "#fff",
          size: "var(--ci-preview-size)",
          ...I("colorPreview")
        }) : null),
        readOnly: s || A,
        pointer: s,
        unstyled: r,
        rightSection: F || (u && !P && !A && X ? oe : null)
      }) }), /* @__PURE__ */ c.jsx($e.Dropdown, {
        onMouseDown: (W) => W.preventDefault(),
        className: vf.dropdown,
        children: /* @__PURE__ */ c.jsx(ki, {
          __staticSelector: "ColorInput",
          value: q,
          onChange: G,
          onChangeEnd: b,
          format: E,
          swatches: L,
          swatchesPerRow: _,
          withPicker: k,
          size: j.size,
          focusable: !1,
          unstyled: r,
          styles: T,
          classNames: N,
          onColorSwatchClick: () => m && V(!1),
          attributes: M.attributes,
          fullWidth: D
        })
      })]
    })
  });
});
zs.classes = Ft.classes;
zs.varsResolver = Bh;
zs.displayName = "@mantine/core/ColorInput";
var Vh = {
  root: "m_3eebeb36",
  label: "m_9e365f20"
};
const bj = { orientation: "horizontal" }, Hh = Fe((e, { color: t, variant: n, size: o }) => ({ root: {
  "--divider-color": t ? it(t, e) : void 0,
  "--divider-border-style": n,
  "--divider-size": Ue(o, "divider-size")
} })), Ei = ue((e) => {
  const t = Q("Divider", bj, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, color: l, orientation: u, label: f, labelPosition: m, mod: d, attributes: h, ...g } = t, v = Pe({
    name: "Divider",
    classes: Vh,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: h,
    vars: i,
    varsResolver: Hh
  });
  return /* @__PURE__ */ c.jsx(se, {
    mod: [{
      orientation: u,
      withLabel: !!f
    }, d],
    role: "separator",
    ...v("root"),
    ...g,
    children: f && /* @__PURE__ */ c.jsx(se, {
      component: "span",
      mod: { position: m },
      ...v("label"),
      children: f
    })
  });
});
Ei.classes = Vh;
Ei.varsResolver = Hh;
Ei.displayName = "@mantine/core/Divider";
const qh = bo((e) => {
  const { onChange: t, children: n, multiple: o, accept: r, name: s, form: a, resetRef: i, disabled: l, capture: u, inputProps: f, ref: m, ...d } = Q("FileButton", null, e), h = p.useRef(null), g = () => {
    !l && h.current?.click();
  }, v = (w) => {
    if (w.currentTarget.files === null) return t(o ? [] : null);
    t(o ? Array.from(w.currentTarget.files) : w.currentTarget.files[0] || null);
  };
  return jp(i, () => {
    h.current && (h.current.value = "");
  }), /* @__PURE__ */ c.jsxs(c.Fragment, { children: [/* @__PURE__ */ c.jsx("input", {
    style: { display: "none" },
    type: "file",
    accept: r,
    multiple: o,
    onChange: v,
    ref: ze(m, h),
    name: s,
    form: a,
    capture: u,
    ...f
  }), n({
    onClick: g,
    ...d
  })] });
});
qh.displayName = "@mantine/core/FileButton";
const wj = ({ value: e }) => /* @__PURE__ */ c.jsx("div", {
  style: {
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap"
  },
  children: Array.isArray(e) ? e.map((t) => t.name).join(", ") : e?.name
}), xj = {
  valueComponent: wj,
  size: "sm"
}, Ri = bo((e) => {
  const t = Q([
    "Input",
    "InputWrapper",
    "FileInput"
  ], xj, e), { unstyled: n, vars: o, onChange: r, value: s, defaultValue: a, multiple: i, accept: l, name: u, form: f, valueComponent: m, clearable: d, clearSectionMode: h, clearButtonProps: g, readOnly: v, capture: b, fileInputProps: w, rightSection: C, size: x, placeholder: j, component: E, resetRef: M, classNames: A, styles: k, attributes: L, ...P } = t, z = p.useRef(null), { resolvedClassNames: F, resolvedStyles: _ } = _r({
    classNames: A,
    styles: k,
    props: t
  }), [D, H] = Ge({
    value: s,
    defaultValue: a,
    onChange: r,
    finalValue: i ? [] : null
  }), I = Array.isArray(D) ? D.length !== 0 : D !== null, N = /* @__PURE__ */ c.jsx(ni, {
    ...g,
    variant: "subtle",
    onClick: () => H(i ? [] : null),
    size: x,
    unstyled: n
  }), T = d && I && !v;
  return p.useEffect(() => {
    (Array.isArray(D) && D.length === 0 || D === null) && z.current?.();
  }, [D]), /* @__PURE__ */ c.jsx(qh, {
    onChange: H,
    multiple: i,
    accept: l,
    name: u,
    form: f,
    resetRef: ze(z, M),
    disabled: v,
    capture: b,
    inputProps: w,
    children: (O) => /* @__PURE__ */ c.jsx(Ft, {
      component: E || "button",
      rightSection: C,
      __clearSection: N,
      __clearable: T,
      __clearSectionMode: h,
      ...O,
      ...P,
      __staticSelector: "FileInput",
      multiline: !0,
      type: "button",
      pointer: !0,
      __stylesApiProps: t,
      unstyled: n,
      size: x,
      classNames: A,
      styles: k,
      attributes: L,
      children: I ? /* @__PURE__ */ c.jsx(m, { value: D }) : /* @__PURE__ */ c.jsx($t.Placeholder, {
        __staticSelector: "FileInput",
        classNames: F,
        styles: _,
        attributes: L,
        children: j
      })
    })
  });
});
Ri.classes = Ft.classes;
Ri.displayName = "@mantine/core/FileInput";
const Sj = [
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
], bf = {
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
function wf(e) {
  Object.keys(bf).forEach((t) => {
    e.style.setProperty(t, bf[t], "important");
  });
}
function jj(e) {
  const t = window.getComputedStyle(e);
  if (t === null) return null;
  const n = {};
  for (const o of Sj) n[o] = t[o];
  return n.boxSizing === "" ? null : {
    sizingStyle: n,
    paddingSize: parseFloat(n.paddingBottom) + parseFloat(n.paddingTop),
    borderSize: parseFloat(n.borderBottomWidth) + parseFloat(n.borderTopWidth)
  };
}
let nt = null;
function Cj(e, t, n = 1, o = 1 / 0) {
  nt || (nt = document.createElement("textarea"), nt.setAttribute("tabindex", "-1"), nt.setAttribute("aria-hidden", "true"), nt.setAttribute("aria-label", "autosize measurement"), wf(nt)), nt.parentNode === null && document.body.appendChild(nt);
  const { paddingSize: r, borderSize: s, sizingStyle: a } = e, { boxSizing: i } = a;
  Object.keys(a).forEach((d) => {
    nt.style[d] = a[d];
  }), wf(nt), nt.value = t;
  let l = i === "border-box" ? nt.scrollHeight + s : nt.scrollHeight - r;
  nt.value = t, l = i === "border-box" ? nt.scrollHeight + s : nt.scrollHeight - r, nt.value = "x";
  const u = nt.scrollHeight - r;
  let f = u * n;
  i === "border-box" && (f = f + r + s), l = Math.max(f, l);
  let m = u * o;
  return i === "border-box" && (m = m + r + s), l = Math.min(m, l), [l, u];
}
function kj({ maxRows: e, minRows: t, onChange: n, ref: o, ...r }) {
  const s = r.value !== void 0, a = p.useRef(null), i = ze(a, o), l = p.useRef(0), u = p.useRef(0), f = () => {
    const h = a.current;
    if (!h) return;
    const g = jj(h);
    if (!g) return;
    const [v] = Cj(g, h.value || h.placeholder || "x", t, e);
    l.current !== v && (l.current = v, h.style.setProperty("height", `${v}px`, "important"));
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
  }, [s]), /* @__PURE__ */ c.jsx("textarea", {
    rows: t,
    ...r,
    onChange: d,
    ref: i
  });
}
const $o = ue((e) => {
  const { autosize: t, maxRows: n, minRows: o, __staticSelector: r, resize: s, bottomSection: a, bottomSectionProps: i, ...l } = Q([
    "Input",
    "InputWrapper",
    "Textarea"
  ], null, e), u = t && Zp() !== "test", f = u ? {
    maxRows: n,
    minRows: o
  } : {};
  return /* @__PURE__ */ c.jsx(Ft, {
    component: u ? kj : "textarea",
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
$o.classes = Ft.classes;
$o.displayName = "@mantine/core/Textarea";
var Wh = { root: "m_dc6f14e2" };
const Uh = Fe((e, { size: t }) => ({ root: { "--kbd-fz": Ue(t, "kbd-fz") } })), io = ue((e) => {
  const t = Q("Kbd", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, attributes: l, ...u } = t, f = Pe({
    name: "Kbd",
    classes: Wh,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: l,
    vars: i,
    varsResolver: Uh
  });
  return /* @__PURE__ */ c.jsx(se, {
    component: "kbd",
    ...f("root"),
    ...u
  });
});
io.classes = Wh;
io.varsResolver = Uh;
io.displayName = "@mantine/core/Kbd";
const [Ej, Rt] = sn("Menu component was not found in the tree"), Kh = p.createContext(null);
function Gh(e) {
  const { value: t, defaultValue: n, onChange: o, children: r } = Q("MenuCheckboxGroup", null, e), [s, a] = Ge({
    value: t,
    defaultValue: n,
    finalValue: [],
    onChange: o
  }), i = p.useCallback((l) => {
    a(s.includes(l) ? s.filter((u) => u !== l) : [...s, l]);
  }, [s, a]);
  return /* @__PURE__ */ c.jsx(Kh, {
    value: {
      values: s,
      onChange: i
    },
    children: r
  });
}
Gh.displayName = "@mantine/core/MenuCheckboxGroup";
const Rr = p.createContext(null);
function Xh({ role: e, checked: t, indicator: n, onSelect: o, color: r, closeMenuOnClick: s, rightSection: a, children: i, disabled: l, dataDisabled: u, className: f, style: m, styles: d, classNames: h, buttonRef: g, others: v }) {
  const b = Rt(), w = p.use(Rr), C = Cn(), { dir: x } = an(), j = p.useRef(null), E = qe(v.onClick, () => {
    u || (o(), s && b.closeDropdownImmediately());
  }), M = qe(v.onMouseMove, () => {
    if (!b.hasSearch) return;
    const z = j.current?.closest("[data-menu-dropdown]");
    z && z.querySelectorAll("[data-menu-active]").forEach((F) => {
      F !== j.current && F.closest("[data-menu-dropdown]") === z && F.removeAttribute("data-menu-active");
    });
  }), A = qe(v.onKeyDown, (z) => {
    z.key === "ArrowLeft" && w && (w.close(), w.focusParentItem());
  }), k = r ? C.variantColorResolver({
    color: r,
    theme: C,
    variant: "light"
  }) : void 0, L = r ? Bo({
    color: r,
    theme: C
  }) : null, P = b.alignItemsLabels !== "none" || t;
  return /* @__PURE__ */ c.jsxs(Ot, {
    onMouseDown: (z) => z.preventDefault(),
    ...v,
    unstyled: b.unstyled,
    tabIndex: b.menuItemTabIndex,
    ...b.getStyles("item", {
      className: f,
      style: m,
      styles: d,
      classNames: h
    }),
    ref: ze(j, g),
    role: e,
    "aria-checked": t,
    disabled: l,
    "data-menu-item": !0,
    "data-checked": t || void 0,
    "data-disabled": l || u || void 0,
    "data-mantine-stop-propagation": !0,
    onClick: E,
    onMouseMove: M,
    onKeyDown: Ds({
      siblingSelector: "[data-menu-item]:not([data-disabled])",
      parentSelector: "[data-menu-dropdown]",
      activateOnFocus: !1,
      loop: b.loop,
      dir: x,
      orientation: "vertical",
      onKeyDown: A
    }),
    __vars: {
      "--menu-item-color": L?.isThemeColor && L?.shade === void 0 ? `var(--mantine-color-${L.color}-6)` : k?.color,
      "--menu-item-hover": k?.hover
    },
    children: [
      P && /* @__PURE__ */ c.jsx("div", {
        ...b.getStyles("itemIndicator", {
          styles: d,
          classNames: h
        }),
        "data-checked": t || void 0,
        children: t ? n : null
      }),
      i && /* @__PURE__ */ c.jsx("div", {
        ...b.getStyles("itemLabel", {
          styles: d,
          classNames: h
        }),
        "data-menu-item-label": !0,
        children: i
      }),
      a && /* @__PURE__ */ c.jsx("div", {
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
var ln = {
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
const Ru = ue((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, color: a, closeMenuOnClick: i, rightSection: l, children: u, disabled: f, "data-disabled": m, value: d, checked: h, defaultChecked: g, onChange: v, checkIcon: b, ref: w, ...C } = Q("MenuCheckboxItem", null, e), x = Rt(), j = p.use(Kh), E = j && d !== void 0 ? j.values.includes(d) : void 0, [M, A] = Ge({
    value: h ?? E,
    defaultValue: g,
    finalValue: !1,
    onChange: v
  }), k = b ?? x.checkIcon ?? /* @__PURE__ */ c.jsx(xi, { size: 10 });
  return /* @__PURE__ */ c.jsx(Xh, {
    role: "menuitemcheckbox",
    checked: M,
    indicator: k,
    onSelect: () => {
      v ? A(!M) : j && d !== void 0 ? j.onChange(d) : A(!M);
    },
    color: a,
    closeMenuOnClick: i,
    rightSection: l,
    disabled: f,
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
Ru.classes = ln;
Ru.displayName = "@mantine/core/MenuCheckboxItem";
function Yh(e) {
  const { children: t, disabled: n, longPressDelay: o } = Q("MenuContextMenu", null, e), r = _n(t);
  if (!r) throw new Error("Menu.ContextMenu component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const s = Rt(), a = mi(), i = Om({
    childProps: r.props,
    disabled: n || a.disabled,
    opened: s.opened,
    longPressDelay: o,
    setReference: a.reference,
    open: () => s.openDropdown()
  });
  return p.cloneElement(r, i);
}
Yh.displayName = "@mantine/core/MenuContextMenu";
const Nu = ue((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = Q("MenuDivider", null, e), i = Rt();
  return /* @__PURE__ */ c.jsx(se, {
    ...i.getStyles("divider", {
      className: n,
      style: o,
      styles: r,
      classNames: t
    }),
    ...a
  });
});
Nu.classes = ln;
Nu.displayName = "@mantine/core/MenuDivider";
const Rj = 500;
function xf(e) {
  return ((e.querySelector("[data-menu-item-label]") ?? e).textContent ?? "").trim().toLowerCase();
}
function Nj(e) {
  return e.length > 1 && e.split("").every((t) => t === e[0]);
}
function Jh({ enabled: e, opened: t, getDropdown: n }) {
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
    }, Rj);
    const u = document.activeElement, f = u ? i.indexOf(u) : -1;
    let m = null;
    if (l.buffer.length === 1 || Nj(l.buffer)) {
      const d = l.buffer[0], h = f + 1;
      for (let g = 0; g < i.length; g += 1) {
        const v = (h + g) % i.length;
        if (xf(i[v]).startsWith(d)) {
          m = i[v];
          break;
        }
      }
    } else for (let d = 0; d < i.length; d += 1) if (xf(i[d]).startsWith(l.buffer)) {
      m = i[d];
      break;
    }
    m && (r.preventDefault(), m.focus());
  };
}
const Pu = ue((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, onMouseEnter: a, onMouseLeave: i, onKeyDown: l, children: u, ref: f, ...m } = Q("MenuDropdown", null, e), d = p.useRef(null), h = Rt(), g = Jh({
    enabled: !h.hasSearch,
    opened: h.opened,
    getDropdown: () => d.current
  }), v = qe(l, (C) => {
    g(C), !(C.defaultPrevented || h.hasSearch) && (C.key === "ArrowUp" || C.key === "ArrowDown") && (C.preventDefault(), d.current?.querySelectorAll("[data-menu-item]:not(:disabled)")[0]?.focus());
  }), b = qe(a, () => (h.trigger === "hover" || h.trigger === "click-hover") && h.openDropdown()), w = qe(i, () => (h.trigger === "hover" || h.trigger === "click-hover") && h.closeDropdown());
  return /* @__PURE__ */ c.jsxs($e.Dropdown, {
    ...m,
    onMouseEnter: b,
    onMouseLeave: w,
    role: "menu",
    "aria-orientation": "vertical",
    ref: ze(f, d),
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
Pu.classes = ln;
Pu.displayName = "@mantine/core/MenuDropdown";
const Tu = ti((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, color: a, closeMenuOnClick: i, leftSection: l, rightSection: u, children: f, disabled: m, "data-disabled": d, ref: h, ...g } = Q("MenuItem", null, e), v = Rt(), b = p.use(Rr), w = Cn(), { dir: C } = an(), x = p.useRef(null), j = g, E = qe(j.onClick, () => {
    d || (typeof i == "boolean" ? i && v.closeDropdownImmediately() : v.closeOnItemClick && v.closeDropdownImmediately());
  }), M = qe(j.onMouseMove, () => {
    if (!v.hasSearch) return;
    const P = x.current?.closest("[data-menu-dropdown]");
    P && P.querySelectorAll("[data-menu-active]").forEach((z) => {
      z !== x.current && z.closest("[data-menu-dropdown]") === P && z.removeAttribute("data-menu-active");
    });
  }), A = a ? w.variantColorResolver({
    color: a,
    theme: w,
    variant: "light"
  }) : void 0, k = a ? Bo({
    color: a,
    theme: w
  }) : null, L = qe(j.onKeyDown, (P) => {
    P.key === "ArrowLeft" && b && (b.close(), b.focusParentItem());
  });
  return /* @__PURE__ */ c.jsxs(Ot, {
    onMouseDown: (P) => P.preventDefault(),
    ...g,
    unstyled: v.unstyled,
    tabIndex: v.menuItemTabIndex,
    ...v.getStyles("item", {
      className: n,
      style: o,
      styles: r,
      classNames: t
    }),
    ref: ze(x, h),
    role: "menuitem",
    disabled: m,
    "data-menu-item": !0,
    "data-disabled": m || d || void 0,
    "data-mantine-stop-propagation": !0,
    onClick: E,
    onMouseMove: M,
    onKeyDown: Ds({
      siblingSelector: "[data-menu-item]:not([data-disabled])",
      parentSelector: "[data-menu-dropdown]",
      activateOnFocus: !1,
      loop: v.loop,
      dir: C,
      orientation: "vertical",
      onKeyDown: L
    }),
    __vars: {
      "--menu-item-color": k?.isThemeColor && k?.shade === void 0 ? `var(--mantine-color-${k.color}-6)` : A?.color,
      "--menu-item-hover": A?.hover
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
      f && /* @__PURE__ */ c.jsx("div", {
        ...v.getStyles("itemLabel", {
          styles: r,
          classNames: t
        }),
        "data-menu-item-label": !0,
        children: f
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
Tu.classes = ln;
Tu.displayName = "@mantine/core/MenuItem";
const Mu = ue((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = Q("MenuLabel", null, e), i = Rt();
  return /* @__PURE__ */ c.jsx(se, {
    ...i.getStyles("label", {
      className: n,
      style: o,
      styles: r,
      classNames: t
    }),
    ...a
  });
});
Mu.classes = ln;
Mu.displayName = "@mantine/core/MenuLabel";
const Zh = p.createContext(null);
function Qh(e) {
  const { value: t, defaultValue: n, onChange: o, children: r } = Q("MenuRadioGroup", null, e), [s, a] = Ge({
    value: t,
    defaultValue: n,
    finalValue: null,
    onChange: o
  });
  return /* @__PURE__ */ c.jsx(Zh, {
    value: {
      value: s,
      onChange: (i) => a(i)
    },
    children: r
  });
}
Qh.displayName = "@mantine/core/MenuRadioGroup";
function Au({ size: e, style: t, ...n }) {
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
const Iu = ue((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, color: a, closeMenuOnClick: i, rightSection: l, children: u, disabled: f, "data-disabled": m, value: d, checked: h, onChange: g, checkIcon: v, ref: b, ...w } = Q("MenuRadioItem", null, e), C = Rt(), x = p.use(Zh), j = h ?? (x ? x.value === d : !1), E = v ?? C.checkIcon ?? /* @__PURE__ */ c.jsx(Au, { size: 5 });
  return /* @__PURE__ */ c.jsx(Xh, {
    role: "menuitemradio",
    checked: j,
    indicator: E,
    onSelect: () => {
      j || (g ? g(d) : x && x.onChange(d));
    },
    color: a,
    closeMenuOnClick: i,
    rightSection: l,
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
Iu.classes = ln;
Iu.displayName = "@mantine/core/MenuRadioItem";
const Pj = "[data-menu-item]:not([data-disabled])", Tj = "[data-menu-active]";
function yc(e) {
  return e?.closest("[data-menu-dropdown]");
}
function Mj(e) {
  return e ? Array.from(e.querySelectorAll(Pj)).filter((t) => t.closest("[data-menu-dropdown]") === e) : [];
}
function tl(e) {
  e && e.querySelectorAll(Tj).forEach((t) => {
    t.closest("[data-menu-dropdown]") === e && t.removeAttribute("data-menu-active");
  });
}
function aa(e, t) {
  tl(t), e && (e.setAttribute("data-menu-active", "true"), e.scrollIntoView({ block: "nearest" }));
}
function bc(e) {
  return e.findIndex((t) => t.hasAttribute("data-menu-active"));
}
const Aj = { clearSearchOnClose: !0 }, Du = ue((e) => {
  const { classNames: t, styles: n, onKeyDown: o, onChange: r, size: s, clearSearchOnClose: a, ref: i, ...l } = Q("MenuSearch", Aj, e), u = Rt(), f = p.useRef(null), m = ze(i, f), d = p.useRef(r);
  d.current = r, p.useEffect(() => u.registerSearch(), [u.registerSearch]), p.useEffect(() => {
    a ? u.searchExitClearRef.current = () => {
      d.current?.({ currentTarget: { value: "" } });
    } : u.searchExitClearRef.current = null;
  }, [a, u.searchExitClearRef]), p.useEffect(() => {
    u.opened || tl(yc(f.current));
  }, [u.opened]);
  const h = qe(r, (b) => {
    tl(yc(b.currentTarget));
  }), g = qe(o, (b) => {
    if (b.defaultPrevented) return;
    const w = yc(b.currentTarget), C = Mj(w);
    if (b.key === "ArrowDown") {
      if (b.preventDefault(), C.length === 0) return;
      const x = bc(C);
      aa(C[x >= C.length - 1 ? u.loop ? 0 : x : x + 1] ?? null, w);
    } else if (b.key === "ArrowUp") {
      if (b.preventDefault(), C.length === 0) return;
      const x = bc(C);
      aa(C[x <= 0 ? x === -1 || u.loop ? C.length - 1 : 0 : x - 1] ?? null, w);
    } else if (b.key === "Home")
      b.preventDefault(), C.length > 0 && aa(C[0], w);
    else if (b.key === "End")
      b.preventDefault(), C.length > 0 && aa(C[C.length - 1], w);
    else if (b.key === "Enter") {
      if (b.nativeEvent.isComposing || b.nativeEvent.keyCode === 229) return;
      const x = C[bc(C)];
      x && (b.preventDefault(), x.hasAttribute("data-sub-menu-item") ? (x.focus(), x.dispatchEvent(new KeyboardEvent("keydown", {
        key: "ArrowRight",
        bubbles: !0
      }))) : x.click());
    }
  }), v = u.getStyles("search");
  return /* @__PURE__ */ c.jsx($t, {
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
Du.classes = ln;
Du.displayName = "@mantine/core/MenuSearch";
const Lu = ue((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, onMouseEnter: a, onMouseLeave: i, onPointerEnter: l, onPointerLeave: u, onKeyDown: f, children: m, ref: d, ...h } = Q("MenuSubDropdown", null, e), g = p.useRef(null), v = Rt(), b = p.use(Rr), w = Jh({
    enabled: !v.hasSearch,
    opened: b?.opened ?? !1,
    getDropdown: () => g.current
  }), C = qe(f, (j) => {
    w(j), !j.ctrlKey && !j.metaKey && !j.altKey && j.key.length === 1 && j.key !== " " && j.stopPropagation();
  }), x = b?.getFloatingProps({
    onMouseEnter: a,
    onMouseLeave: i,
    onPointerEnter: l,
    onPointerLeave: u
  });
  return /* @__PURE__ */ c.jsx($e.Dropdown, {
    ...h,
    ...x,
    role: "menu",
    "aria-orientation": "vertical",
    ref: ze(d, g, b?.setFloating),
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
Lu.classes = ln;
Lu.displayName = "@mantine/core/MenuSubDropdown";
const Ou = ti((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, color: a, leftSection: i, rightSection: l, children: u, disabled: f, "data-disabled": m, closeMenuOnClick: d, ref: h, ...g } = Q("MenuSubItem", null, e), v = Rt(), b = p.use(Rr), w = Cn(), { dir: C } = an(), x = p.useRef(null), j = g, E = a ? w.variantColorResolver({
    color: a,
    theme: w,
    variant: "light"
  }) : void 0, M = a ? Bo({
    color: a,
    theme: w
  }) : null, A = qe(j.onKeyDown, (z) => {
    z.key === "ArrowRight" && (b?.open(), b?.focusFirstItem()), z.key === "ArrowLeft" && b?.parentContext && (b.parentContext.close(), b.parentContext.focusParentItem());
  }), k = qe(j.onClick, () => {
    !m && d && v.closeDropdownImmediately();
  }), L = qe(j.onMouseMove, () => {
    if (!v.hasSearch) return;
    const z = x.current?.closest("[data-menu-dropdown]");
    z && z.querySelectorAll("[data-menu-active]").forEach((F) => {
      F !== x.current && F.closest("[data-menu-dropdown]") === z && F.removeAttribute("data-menu-active");
    });
  }), P = b?.getReferenceProps({
    onMouseEnter: j.onMouseEnter,
    onMouseLeave: j.onMouseLeave,
    onPointerEnter: j.onPointerEnter,
    onPointerLeave: j.onPointerLeave
  });
  return /* @__PURE__ */ c.jsxs(Ot, {
    onMouseDown: (z) => z.preventDefault(),
    ...g,
    ...P,
    unstyled: v.unstyled,
    tabIndex: v.menuItemTabIndex,
    ...v.getStyles("item", {
      className: n,
      style: o,
      styles: r,
      classNames: t
    }),
    ref: ze(x, h, b?.setReference),
    role: "menuitem",
    disabled: f,
    "data-menu-item": !0,
    "data-sub-menu-item": !0,
    "data-disabled": f || m || void 0,
    "data-mantine-stop-propagation": !0,
    onClick: k,
    onMouseMove: L,
    onKeyDown: Ds({
      siblingSelector: "[data-menu-item]:not([data-disabled])",
      parentSelector: "[data-menu-dropdown]",
      activateOnFocus: !1,
      loop: v.loop,
      dir: C,
      orientation: "vertical",
      onKeyDown: A
    }),
    __vars: {
      "--menu-item-color": M?.isThemeColor && M?.shade === void 0 ? `var(--mantine-color-${M.color}-6)` : E?.color,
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
        children: l || /* @__PURE__ */ c.jsx(yi, {
          ...v.getStyles("chevron"),
          size: 14
        })
      })
    ]
  });
});
Ou.classes = ln;
Ou.displayName = "@mantine/core/MenuSubItem";
function eg({ children: e, refProp: t }) {
  if (!Dl(e)) throw new Error("Menu.Sub.Target component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  return Rt(), /* @__PURE__ */ c.jsx($e.Target, {
    refProp: t,
    popupType: "menu",
    children: e
  });
}
eg.displayName = "@mantine/core/MenuSubTarget";
const Ij = {
  offset: 0,
  position: "right-start",
  safeAreaPolygon: !0,
  transitionProps: { duration: 0 },
  openDelay: 0,
  middlewares: { shift: { crossAxis: !0 } }
};
function Ur(e) {
  const { children: t, closeDelay: n, openDelay: o, position: r, safeAreaPolygon: s, opened: a, onChange: i, ...l } = Q("MenuSub", Ij, e), u = Et(), [f, m] = Ge({
    value: a,
    finalValue: !1,
    onChange: i
  }), d = p.use(Rr), h = Rt(), { dir: g } = an(), v = su(g, r), b = d?.registerOpenSub ?? h.registerOpenSub, w = p.useRef(null), C = p.useCallback((F) => {
    const _ = w.current;
    return _ && _ !== F && _(), w.current = F, () => {
      w.current === F && (w.current = null);
    };
  }, []), x = p.useRef(m);
  x.current = m;
  const j = p.useCallback(() => x.current(!0), []), E = p.useCallback(() => x.current(!1), []);
  p.useEffect(() => {
    if (f)
      return b(E);
  }, [
    f,
    b,
    E
  ]);
  const { context: M, refs: A } = pi({
    placement: v,
    open: f,
    onOpenChange: (F) => {
      F ? j() : E();
    }
  }), { getReferenceProps: k, getFloatingProps: L } = Pm([Rm(M, {
    handleClose: s ? Mm(typeof s == "object" ? s : void 0) : void 0,
    delay: {
      open: o,
      close: n
    }
  })]), P = () => window.setTimeout(() => {
    document.getElementById(`${u}-dropdown`)?.querySelectorAll("[data-menu-item]:not([data-disabled])")[0]?.focus();
  }, 16), z = () => window.setTimeout(() => {
    document.getElementById(`${u}-target`)?.focus();
  }, 16);
  return /* @__PURE__ */ c.jsx(Rr, {
    value: {
      opened: f,
      close: E,
      open: j,
      focusFirstItem: P,
      focusParentItem: z,
      parentContext: d,
      setReference: A.setReference,
      setFloating: A.setFloating,
      getReferenceProps: k,
      getFloatingProps: L,
      registerOpenSub: C
    },
    children: /* @__PURE__ */ c.jsx($e, {
      opened: f,
      onChange: (F) => F ? j() : E(),
      withArrow: !1,
      id: u,
      position: r,
      ...l,
      withinPortal: !1,
      children: t
    })
  });
}
Ur.extend = (e) => e;
Ur.displayName = "@mantine/core/MenuSub";
Ur.Target = eg;
Ur.Dropdown = Lu;
Ur.Item = Ou;
const Dj = { refProp: "ref" };
function tg(e) {
  const { children: t, refProp: n, ...o } = Q("MenuTarget", Dj, e), r = _n(t);
  if (!r) throw new Error("Menu.Target component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const s = Rt(), a = r.props, i = qe(a.onClick, () => {
    s.trigger === "click" ? s.toggleDropdown() : s.trigger === "click-hover" && (s.setOpenedViaClick(!0), s.opened || s.openDropdown());
  }), l = qe(a.onMouseEnter, () => (s.trigger === "hover" || s.trigger === "click-hover") && s.openDropdown()), u = qe(a.onMouseLeave, () => {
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
tg.displayName = "@mantine/core/MenuTarget";
const Lj = {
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
}, We = ue((e) => {
  const t = Q("Menu", Lj, e), { children: n, onOpen: o, onClose: r, opened: s, defaultOpened: a, trapFocus: i, onChange: l, closeOnItemClick: u, loop: f, closeOnEscape: m, trigger: d, openDelay: h, closeDelay: g, classNames: v, styles: b, unstyled: w, variant: C, vars: x, menuItemTabIndex: j, keepMounted: E, withInitialFocusPlaceholder: M, attributes: A, onExitTransitionEnd: k, alignItemsLabels: L, checkIcon: P, ...z } = t, F = Pe({
    name: "Menu",
    classes: ln,
    props: t,
    classNames: v,
    styles: b,
    unstyled: w,
    attributes: A
  }), [_, D] = Ge({
    value: s,
    defaultValue: a,
    finalValue: !1,
    onChange: l
  }), [H, I] = p.useState(!1), N = () => {
    D(!1), I(!1), _ && r?.();
  }, T = () => {
    D(!0), !_ && o?.();
  }, O = () => {
    _ ? N() : T();
  }, { openDropdown: V, closeDropdown: B } = $0({
    open: T,
    close: N,
    closeDelay: g,
    openDelay: h
  }), $ = p.useRef(null), q = p.useCallback((de) => {
    const be = $.current;
    return be && be !== de && be(), $.current = de, () => {
      $.current === de && ($.current = null);
    };
  }, []), G = p.useRef(0), [X, ee] = p.useState(!1), oe = p.useCallback(() => (G.current += 1, G.current === 1 && ee(!0), () => {
    G.current -= 1, G.current === 0 && ee(!1);
  }), []), ne = p.useRef(null), fe = () => {
    ne.current?.(), k?.();
  }, Y = (de) => cw("[data-menu-item]", "[data-menu-dropdown]", de), { resolvedClassNames: W, resolvedStyles: ae } = _r({
    classNames: v,
    styles: b,
    props: t
  });
  return /* @__PURE__ */ c.jsx(Ej, {
    value: {
      getStyles: F,
      opened: _,
      toggleDropdown: O,
      getItemIndex: Y,
      openedViaClick: H,
      setOpenedViaClick: I,
      closeOnItemClick: u,
      closeDropdown: d === "click" ? N : B,
      openDropdown: d === "click" ? T : V,
      closeDropdownImmediately: N,
      loop: f,
      trigger: d,
      unstyled: w,
      menuItemTabIndex: j,
      withInitialFocusPlaceholder: M,
      registerOpenSub: q,
      hasSearch: X,
      registerSearch: oe,
      searchExitClearRef: ne,
      alignItemsLabels: L,
      checkIcon: P
    },
    children: /* @__PURE__ */ c.jsx($e, {
      returnFocus: !0,
      ...z,
      opened: _,
      onChange: O,
      defaultOpened: a,
      trapFocus: E ? !1 : i,
      closeOnEscape: m,
      __staticSelector: "Menu",
      classNames: W,
      styles: ae,
      unstyled: w,
      variant: C,
      keepMounted: E,
      onExitTransitionEnd: fe,
      children: n
    })
  });
});
We.displayName = "@mantine/core/Menu";
We.classes = ln;
We.Item = Tu;
We.Label = Mu;
We.Dropdown = Pu;
We.Target = tg;
We.Divider = Nu;
We.Search = Du;
We.Sub = Ur;
We.CheckboxItem = Ru;
We.CheckboxGroup = Gh;
We.RadioItem = Iu;
We.RadioGroup = Qh;
We.ContextMenu = Yh;
const [Oj, Kr] = sn("Modal component was not found in tree");
var Hn = {
  root: "m_9df02822",
  content: "m_54c44539",
  inner: "m_1f958f16",
  header: "m_d0e2b9cd"
};
const Ni = ue((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = Q("ModalBody", null, e), i = Kr();
  return /* @__PURE__ */ c.jsx(Jm, {
    ...i.getStyles("body", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
Ni.classes = Hn;
Ni.displayName = "@mantine/core/ModalBody";
const Pi = ue((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = Q("ModalCloseButton", null, e), i = Kr();
  return /* @__PURE__ */ c.jsx(Zm, {
    ...i.getStyles("close", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
Pi.classes = Hn;
Pi.displayName = "@mantine/core/ModalCloseButton";
const Ti = ue((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: a, __hidden: i, ...l } = Q("ModalContent", null, e), u = Kr(), f = u.scrollAreaComponent || DS;
  return /* @__PURE__ */ c.jsx(Qm, {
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
Ti.classes = Hn;
Ti.displayName = "@mantine/core/ModalContent";
const Mi = ue((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = Q("ModalHeader", null, e), i = Kr();
  return /* @__PURE__ */ c.jsx(eh, {
    ...i.getStyles("header", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
Mi.classes = Hn;
Mi.displayName = "@mantine/core/ModalHeader";
const Ai = ue((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = Q("ModalOverlay", null, e), i = Kr();
  return /* @__PURE__ */ c.jsx(th, {
    ...i.getStyles("overlay", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
Ai.classes = Hn;
Ai.displayName = "@mantine/core/ModalOverlay";
const $j = {
  __staticSelector: "Modal",
  closeOnClickOutside: !0,
  withinPortal: !0,
  lockScroll: !0,
  trapFocus: !0,
  returnFocus: !0,
  closeOnEscape: !0,
  keepMounted: !1,
  zIndex: vo("modal"),
  transitionProps: {
    duration: 200,
    transition: "fade-down"
  },
  yOffset: "5dvh"
}, ng = Fe((e, { radius: t, size: n, yOffset: o, xOffset: r }) => ({ root: {
  "--modal-radius": t === void 0 ? void 0 : wt(t),
  "--modal-size": Ue(n, "modal-size"),
  "--modal-y-offset": Oe(o),
  "--modal-x-offset": Oe(r)
} })), Fs = ue((e) => {
  const t = Q("ModalRoot", $j, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, yOffset: l, scrollAreaComponent: u, radius: f, fullScreen: m, centered: d, xOffset: h, __staticSelector: g, attributes: v, ...b } = t, w = Pe({
    name: g,
    classes: Hn,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: v,
    vars: i,
    varsResolver: ng
  });
  return /* @__PURE__ */ c.jsx(Oj, {
    value: {
      yOffset: l,
      scrollAreaComponent: u,
      getStyles: w,
      fullScreen: m
    },
    children: /* @__PURE__ */ c.jsx(Ym, {
      ...w("root"),
      "data-full-screen": m || void 0,
      "data-centered": d || void 0,
      "data-offset-scrollbars": u === kn.Autosize || void 0,
      unstyled: a,
      ...b
    })
  });
});
Fs.classes = Hn;
Fs.varsResolver = ng;
Fs.displayName = "@mantine/core/ModalRoot";
const og = p.createContext(null);
function rg({ children: e }) {
  const [t, n] = p.useState([]), [o, r] = p.useState(vo("modal")), [s] = p.useState(() => /* @__PURE__ */ new WeakSet());
  return /* @__PURE__ */ c.jsx(og, {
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
rg.displayName = "@mantine/core/ModalStack";
const Ii = ue((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = Q("ModalTitle", null, e), i = Kr();
  return /* @__PURE__ */ c.jsx(nh, {
    ...i.getStyles("title", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
Ii.classes = Hn;
Ii.displayName = "@mantine/core/ModalTitle";
const zj = {
  closeOnClickOutside: !0,
  withinPortal: !0,
  lockScroll: !0,
  trapFocus: !0,
  returnFocus: !0,
  closeOnEscape: !0,
  keepMounted: !1,
  zIndex: vo("modal"),
  transitionProps: {
    duration: 200,
    transition: "fade-down"
  },
  withOverlay: !0,
  withCloseButton: !0
}, st = ue((e) => {
  const { title: t, withOverlay: n, overlayProps: o, withCloseButton: r, closeButtonProps: s, children: a, radius: i, opened: l, stackId: u, zIndex: f, ...m } = Q("Modal", zj, e), d = p.use(og), h = !!t || r, g = d && u ? {
    closeOnEscape: d.currentId === u,
    trapFocus: d.currentId === u,
    zIndex: d.getZIndex(u),
    __handledEscapeEvents: d.handledEscapeEvents
  } : {}, v = n === !1 ? !1 : u && d ? d.currentId === u : l;
  return p.useEffect(() => {
    d && u && (l ? d.addModal(u, f || vo("modal")) : d.removeModal(u));
  }, [
    l,
    u,
    f
  ]), /* @__PURE__ */ c.jsxs(Fs, {
    radius: i,
    opened: l,
    zIndex: d && u ? d.getZIndex(u) : f,
    ...m,
    ...g,
    children: [n && /* @__PURE__ */ c.jsx(Ai, {
      visible: v,
      transitionProps: d && u ? { duration: 0 } : void 0,
      ...o
    }), /* @__PURE__ */ c.jsxs(Ti, {
      radius: i,
      __hidden: d && u && l ? u !== d.currentId : !1,
      children: [h && /* @__PURE__ */ c.jsxs(Mi, { children: [t && /* @__PURE__ */ c.jsx(Ii, { children: t }), r && /* @__PURE__ */ c.jsx(Pi, { ...s })] }), /* @__PURE__ */ c.jsx(Ni, { children: a })]
    })]
  });
});
st.classes = Hn;
st.displayName = "@mantine/core/Modal";
st.Root = Fs;
st.Overlay = Ai;
st.Content = Ti;
st.Body = Ni;
st.Header = Mi;
st.Title = Ii;
st.CloseButton = Pi;
st.Stack = rg;
function Fj(e, t) {
  const n = t.trim().toLowerCase();
  if (n === "") return;
  const o = Object.values(e).filter((r) => !r.disabled && r.label.trim().toLowerCase() === n);
  return o.length === 1 ? o[0] : void 0;
}
function _j(e) {
  return "group" in e;
}
function $u({ data: e }) {
  if (_j(e)) {
    const r = e.items.map((s) => /* @__PURE__ */ c.jsx($u, { data: s }, s.value));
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
$u.displayName = "@mantine/core/NativeSelectOption";
const Bj = {
  size: "sm",
  rightSectionPointerEvents: "none"
}, mo = ue((e) => {
  const { data: t, children: n, size: o, error: r, rightSection: s, unstyled: a, ...i } = Q([
    "Input",
    "InputWrapper",
    "NativeSelect"
  ], Bj, e), l = dh(t).map((u, f) => /* @__PURE__ */ c.jsx($u, { data: u }, f));
  return /* @__PURE__ */ c.jsx(Ft, {
    component: "select",
    ...i,
    __staticSelector: "NativeSelect",
    size: o,
    pointer: !0,
    error: r,
    unstyled: a,
    rightSection: s || /* @__PURE__ */ c.jsx($s, {
      size: o,
      error: r,
      unstyled: a
    }),
    children: n || l
  });
});
mo.classes = Ft.classes;
mo.displayName = "@mantine/core/NativeSelect";
function sg(e, t) {
  var n = {};
  for (var o in e)
    Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++)
      t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
  return n;
}
var Nr;
(function(e) {
  e.event = "event", e.props = "prop";
})(Nr || (Nr = {}));
function Xn() {
}
function Vj(e) {
  var t, n = void 0;
  return function() {
    for (var o = [], r = arguments.length; r--; ) o[r] = arguments[r];
    return t && o.length === t.length && o.every(function(s, a) {
      return s === t[a];
    }) || (t = o, n = e.apply(void 0, o)), n;
  };
}
function ms(e) {
  return !!(e || "").match(/\d/);
}
function Qn(e) {
  return e == null;
}
function Hj(e) {
  return typeof e == "number" && isNaN(e);
}
function ag(e) {
  return Qn(e) || Hj(e) || typeof e == "number" && !isFinite(e);
}
function ig(e) {
  return e.replace(/[-[\]/{}()*+?.\\^$|]/g, "\\$&");
}
function qj(e) {
  switch (e) {
    case "lakh":
      return /(\d+?)(?=(\d\d)+(\d)(?!\d))(\.\d+)?/g;
    case "wan":
      return /(\d)(?=(\d{4})+(?!\d))/g;
    default:
      return /(\d)(?=(\d{3})+(?!\d))/g;
  }
}
function Wj(e, t, n) {
  var o = qj(n), r = e.search(/[1-9]/);
  return r = r === -1 ? e.length : r, e.substring(0, r) + e.substring(r, e.length).replace(o, "$1" + t);
}
function Sf(e) {
  var t = p.useRef(e);
  t.current = e;
  var n = p.useRef(function() {
    for (var o = [], r = arguments.length; r--; ) o[r] = arguments[r];
    return t.current.apply(t, o);
  });
  return n.current;
}
function zu(e, t) {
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
function Uj(e) {
  if (!e)
    return e;
  var t = e[0] === "-";
  t && (e = e.substring(1, e.length));
  var n = e.split("."), o = n[0].replace(/^0+/, "") || "0", r = n[1] || "";
  return (t ? "-" : "") + o + (r ? "." + r : "");
}
function cg(e, t, n) {
  for (var o = "", r = n ? "0" : "", s = 0; s <= t - 1; s++)
    o += e[s] || r;
  return o;
}
function jf(e, t) {
  return Array(t + 1).join(e);
}
function lg(e) {
  var t = e + "", n = t[0] === "-" ? "-" : "";
  n && (t = t.substring(1));
  var o = t.split(/[eE]/g), r = o[0], s = o[1];
  if (s = Number(s), !s)
    return n + r;
  r = r.replace(".", "");
  var a = 1 + s, i = r.length;
  return a < 0 ? r = "0." + jf("0", Math.abs(a)) + r : a >= i ? r = r + jf("0", a - i) : r = (r.substring(0, a) || "0") + "." + r.substring(a), n + r;
}
function Cf(e, t, n) {
  if (["", "-"].indexOf(e) !== -1)
    return e;
  var o = (e.indexOf(".") !== -1 || n) && t, r = zu(e), s = r.beforeDecimal, a = r.afterDecimal, i = r.hasNegation, l = parseFloat("0." + (a || "0")), u = a.length <= t ? "0." + a : l.toFixed(t), f = u.split("."), m = s;
  s && Number(f[0]) && (m = s.split("").reverse().reduce(function(v, b, w) {
    return v.length > w ? (Number(v[0]) + Number(b)).toString() + v.substring(1, v.length) : b + v;
  }, f[0]));
  var d = cg(f[1] || "", t, n), h = i ? "-" : "", g = o ? "." : "";
  return "" + h + m + g + d;
}
function ko(e, t) {
  if (e.value = e.value, e !== null) {
    if (e.createTextRange) {
      var n = e.createTextRange();
      return n.move("character", t), n.select(), !0;
    }
    return e.selectionStart || e.selectionStart === 0 ? (e.focus(), e.setSelectionRange(t, t), !0) : (e.focus(), !1);
  }
}
var ug = Vj(function(e, t) {
  for (var n = 0, o = 0, r = e.length, s = t.length; e[n] === t[n] && n < r; )
    n++;
  for (; e[r - 1 - o] === t[s - 1 - o] && s - o > n && r - o > n; )
    o++;
  return {
    from: { start: n, end: r - o },
    to: { start: n, end: s - o }
  };
}), Kj = function(e, t) {
  var n = Math.min(e.selectionStart, t);
  return {
    from: { start: n, end: e.selectionEnd },
    to: { start: n, end: t }
  };
};
function Gj(e, t, n) {
  return Math.min(Math.max(e, t), n);
}
function wc(e) {
  return Math.max(e.selectionStart, e.selectionEnd);
}
function Xj() {
  return typeof navigator < "u" && !(navigator.platform && /iPhone|iPod/.test(navigator.platform));
}
function Yj(e) {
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
function Jj(e) {
  var t = e.currentValue, n = e.formattedValue, o = e.currentValueIndex, r = e.formattedValueIndex;
  return t[o] === n[r];
}
function Zj(e, t, n, o, r, s, a) {
  a === void 0 && (a = Jj);
  var i = r.findIndex(function(j) {
    return j;
  }), l = e.slice(0, i);
  !t && !n.startsWith(l) && (t = l, n = l + n, o = o + l.length);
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
  var C = w === u || d[w] === -1 ? f : d[w];
  for (w = o - 1; w > 0 && d[w] === -1; )
    w--;
  var x = w === -1 || d[w] === -1 ? 0 : d[w] + 1;
  return x > C ? C : o - x < C - o ? x : C;
}
function kf(e, t, n, o) {
  var r = e.length;
  if (t = Gj(t, 0, r), o === "left") {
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
function Qj(e) {
  for (var t = Array.from({ length: e.length + 1 }).map(function() {
    return !0;
  }), n = 0, o = t.length; n < o; n++)
    t[n] = !!(ms(e[n]) || ms(e[n - 1]));
  return t;
}
function dg(e, t, n, o, r, s) {
  s === void 0 && (s = Xn);
  var a = Sf(function(g, v) {
    var b, w;
    return ag(g) ? (w = "", b = "") : typeof g == "number" || v ? (w = typeof g == "number" ? lg(g) : g, b = o(w)) : (w = r(g, void 0), b = o(w)), { formattedValue: b, numAsString: w };
  }), i = p.useState(function() {
    return a(Qn(e) ? t : e, n);
  }), l = i[0], u = i[1], f = Sf(function(g, v) {
    g.formattedValue !== l.formattedValue && u({
      formattedValue: g.formattedValue,
      numAsString: g.value
    }), s(g, v);
  }), m = e, d = n;
  Qn(e) && (m = l.numAsString, d = !0);
  var h = a(m, d);
  return p.useMemo(function() {
    u(h);
  }, [h.formattedValue]), p.useEffect(function() {
    if (!Qn(t) && Qn(e) && l.formattedValue !== "") {
      var g = parseFloat(l.numAsString);
      f({
        formattedValue: l.formattedValue,
        value: l.numAsString,
        floatValue: isNaN(g) ? void 0 : g
      }, { event: void 0, source: Nr.props });
    }
  }, []), [l, f];
}
function eC(e) {
  return e.replace(/[^0-9]/g, "");
}
function tC(e) {
  return e;
}
function nC(e) {
  var t = e.type;
  t === void 0 && (t = "text");
  var n = e.displayType;
  n === void 0 && (n = "input");
  var o = e.customInput, r = e.renderText, s = e.getInputRef, a = e.format;
  a === void 0 && (a = tC);
  var i = e.removeFormatting;
  i === void 0 && (i = eC);
  var l = e.defaultValue, u = e.valueIsNumericString, f = e.onValueChange, m = e.isAllowed, d = e.onChange;
  d === void 0 && (d = Xn);
  var h = e.onKeyDown;
  h === void 0 && (h = Xn);
  var g = e.onMouseUp;
  g === void 0 && (g = Xn);
  var v = e.onFocus;
  v === void 0 && (v = Xn);
  var b = e.onBlur;
  b === void 0 && (b = Xn);
  var w = e.value, C = e.getCaretBoundary;
  C === void 0 && (C = Qj);
  var x = e.isValidInputCharacter;
  x === void 0 && (x = ms);
  var j = e.isCharacterSame, E = sg(e, ["type", "displayType", "customInput", "renderText", "getInputRef", "format", "removeFormatting", "defaultValue", "valueIsNumericString", "onValueChange", "isAllowed", "onChange", "onKeyDown", "onMouseUp", "onFocus", "onBlur", "value", "getCaretBoundary", "isValidInputCharacter", "isCharacterSame"]), M = dg(w, l, !!u, a, i, f), A = M[0], k = A.formattedValue, L = A.numAsString, P = M[1], z = p.useRef(), F = p.useRef({ formattedValue: k, numAsString: L }), _ = function(U, J) {
    F.current = { formattedValue: U.formattedValue, numAsString: U.value }, P(U, J);
  }, D = p.useState(!1), H = D[0], I = D[1], N = p.useRef(null), T = p.useRef({
    setCaretTimeout: null,
    focusTimeout: null
  });
  p.useEffect(function() {
    return I(!0), function() {
      clearTimeout(T.current.setCaretTimeout), clearTimeout(T.current.focusTimeout);
    };
  }, []);
  var O = a, V = function(U, J) {
    var pe = parseFloat(J);
    return {
      formattedValue: U,
      value: J,
      floatValue: isNaN(pe) ? void 0 : pe
    };
  }, B = function(U, J, pe) {
    U.selectionStart === 0 && U.selectionEnd === U.value.length || (ko(U, J), T.current.setCaretTimeout = setTimeout(function() {
      U.value === pe && U.selectionStart !== J && ko(U, J);
    }, 0));
  }, $ = function(U, J, pe) {
    return kf(U, J, C(U), pe);
  }, q = function(U, J, pe) {
    var ke = C(J), Ie = Zj(J, k, U, pe, ke, x, j);
    return Ie = kf(J, Ie, ke), Ie;
  }, G = function(U) {
    var J = U.formattedValue;
    J === void 0 && (J = "");
    var pe = U.input, ke = U.source, Ie = U.event, ye = U.numAsString, xe;
    if (pe) {
      var Ee = U.inputValue || pe.value, _e = wc(pe);
      pe.value = J, xe = q(Ee, J, _e), xe !== void 0 && B(pe, xe, J);
    }
    J !== k && _(V(J, ye), { event: Ie, source: ke });
  };
  p.useEffect(function() {
    var U = F.current, J = U.formattedValue, pe = U.numAsString;
    (k !== J || L !== pe) && _(V(k, L), {
      event: void 0,
      source: Nr.props
    });
  }, [k, L]);
  var X = N.current ? wc(N.current) : void 0, ee = typeof window < "u" ? p.useLayoutEffect : p.useEffect;
  ee(function() {
    var U = N.current;
    if (k !== F.current.formattedValue && U) {
      var J = q(F.current.formattedValue, k, X);
      U.value = k, B(U, J, k);
    }
  }, [k]);
  var oe = function(U, J, pe) {
    var ke = J.target, Ie = z.current ? Kj(z.current, ke.selectionEnd) : ug(k, U), ye = Object.assign(Object.assign({}, Ie), { lastValue: k }), xe = i(U, ye), Ee = O(xe);
    if (xe = i(Ee, void 0), m && !m(V(Ee, xe))) {
      var _e = J.target, we = wc(_e), Nt = q(U, k, we);
      return _e.value = k, B(_e, Nt, k), !1;
    }
    return G({
      formattedValue: Ee,
      numAsString: xe,
      inputValue: U,
      event: J,
      source: pe,
      input: J.target
    }), !0;
  }, ne = function(U, J) {
    J === void 0 && (J = 0);
    var pe = U.selectionStart, ke = U.selectionEnd;
    z.current = { selectionStart: pe, selectionEnd: ke + J };
  }, fe = function(U) {
    var J = U.target, pe = J.value, ke = oe(pe, U, Nr.event);
    ke && d(U), z.current = void 0;
  }, Y = function(U) {
    var J = U.target, pe = U.key, ke = J.selectionStart, Ie = J.selectionEnd, ye = J.value;
    ye === void 0 && (ye = "");
    var xe;
    pe === "ArrowLeft" || pe === "Backspace" ? xe = Math.max(ke - 1, 0) : pe === "ArrowRight" ? xe = Math.min(ke + 1, ye.length) : pe === "Delete" && (xe = ke);
    var Ee = 0;
    pe === "Delete" && ke === Ie && (Ee = 1);
    var _e = pe === "ArrowLeft" || pe === "ArrowRight";
    if (xe === void 0 || ke !== Ie && !_e) {
      h(U), ne(J, Ee);
      return;
    }
    var we = xe;
    if (_e) {
      var Nt = pe === "ArrowLeft" ? "left" : "right";
      we = $(ye, xe, Nt), we !== xe && U.preventDefault();
    } else pe === "Delete" && !x(ye[xe]) ? we = $(ye, xe, "right") : pe === "Backspace" && !x(ye[xe]) && (we = $(ye, xe, "left"));
    we !== xe && B(J, we, ye), h(U), ne(J, Ee);
  }, W = function(U) {
    var J = U.target, pe = function() {
      var ke = J.selectionStart, Ie = J.selectionEnd, ye = J.value;
      if (ye === void 0 && (ye = ""), ke === Ie) {
        var xe = $(ye, ke);
        xe !== ke && B(J, xe, ye);
      }
    };
    pe(), requestAnimationFrame(function() {
      pe();
    }), g(U), ne(J);
  }, ae = function(U) {
    U.persist && U.persist();
    var J = U.target, pe = U.currentTarget;
    N.current = J, T.current.focusTimeout = setTimeout(function() {
      var ke = J.selectionStart, Ie = J.selectionEnd, ye = J.value;
      ye === void 0 && (ye = "");
      var xe = $(ye, ke);
      xe !== ke && !(ke === 0 && Ie === ye.length) && B(J, xe, ye), v(Object.assign(Object.assign({}, U), { currentTarget: pe }));
    }, 0);
  }, de = function(U) {
    N.current = null, clearTimeout(T.current.focusTimeout), clearTimeout(T.current.setCaretTimeout), b(U);
  }, be = H && Xj() ? "numeric" : void 0, re = Object.assign({ inputMode: be }, E, {
    type: t,
    value: k,
    onChange: fe,
    onKeyDown: Y,
    onMouseUp: W,
    onFocus: ae,
    onBlur: de
  });
  if (n === "text")
    return r ? Gn.createElement(Gn.Fragment, null, r(k, E) || null) : Gn.createElement("span", Object.assign({}, E, { ref: s }), k);
  if (o) {
    var K = o;
    return Gn.createElement(K, Object.assign({}, re, { ref: s }));
  }
  return Gn.createElement("input", Object.assign({}, re, { ref: s }));
}
function Ef(e, t) {
  var n = t.decimalScale, o = t.fixedDecimalScale, r = t.prefix;
  r === void 0 && (r = "");
  var s = t.suffix;
  s === void 0 && (s = "");
  var a = t.allowNegative, i = t.thousandsGroupStyle;
  if (i === void 0 && (i = "thousand"), e === "" || e === "-")
    return e;
  var l = Di(t), u = l.thousandSeparator, f = l.decimalSeparator, m = n !== 0 && e.indexOf(".") !== -1 || n && o, d = zu(e, a), h = d.beforeDecimal, g = d.afterDecimal, v = d.addNegation;
  return n !== void 0 && (g = cg(g, n, !!o)), u && (h = Wj(h, u, i)), r && (h = r + h), s && (g = g + s), v && (h = "-" + h), e = h + (m && f || "") + g, e;
}
function Di(e) {
  var t = e.decimalSeparator;
  t === void 0 && (t = ".");
  var n = e.thousandSeparator, o = e.allowedDecimalSeparators;
  return n === !0 && (n = ","), o || (o = [t, "."]), {
    decimalSeparator: t,
    thousandSeparator: n,
    allowedDecimalSeparators: o
  };
}
function oC(e, t) {
  e === void 0 && (e = "");
  var n = new RegExp("(-)"), o = new RegExp("(-)(.)*(-)"), r = n.test(e), s = o.test(e);
  return e = e.replace(/-/g, ""), r && !s && t && (e = "-" + e), e;
}
function rC(e, t) {
  return new RegExp("(^-)|[0-9]|" + ig(e), "g");
}
function sC(e, t, n) {
  return e === "" ? !0 : !t?.match(/\d/) && !n?.match(/\d/) && typeof e == "string" && !isNaN(Number(e));
}
function aC(e, t, n) {
  var o;
  t === void 0 && (t = Yj(e));
  var r = n.allowNegative, s = n.prefix;
  s === void 0 && (s = "");
  var a = n.suffix;
  a === void 0 && (a = "");
  var i = n.decimalScale, l = t.from, u = t.to, f = u.start, m = u.end, d = Di(n), h = d.allowedDecimalSeparators, g = d.decimalSeparator, v = e[m] === g;
  if (ms(e) && (e === s || e === a) && t.lastValue === "")
    return e;
  if (m - f === 1 && h.indexOf(e[f]) !== -1) {
    var b = i === 0 ? "" : g;
    e = e.substring(0, f) + b + e.substring(f + 1, e.length);
  }
  var w = function(N, T, O) {
    var V = !1, B = !1;
    s.startsWith("-") ? V = !1 : N.startsWith("--") ? (V = !1, B = !0) : a.startsWith("-") && N.length === a.length ? V = !1 : N[0] === "-" && (V = !0);
    var $ = V ? 1 : 0;
    return B && ($ = 2), $ && (N = N.substring($), T -= $, O -= $), { value: N, start: T, end: O, hasNegation: V };
  }, C = w(e, f, m), x = C.hasNegation;
  o = C, e = o.value, f = o.start, m = o.end;
  var j = w(t.lastValue, l.start, l.end), E = j.start, M = j.end, A = j.value, k = e.substring(f, m);
  e.length && A.length && (E > A.length - a.length || M < s.length) && !(k && a.startsWith(k)) && (e = A);
  var L = 0;
  e.startsWith(s) ? L += s.length : f < s.length && (L = f), e = e.substring(L), m -= L;
  var P = e.length, z = e.length - a.length;
  e.endsWith(a) ? P = z : (m > z || m > e.length - a.length) && (P = m), e = e.substring(0, P), e = oC(x ? "-" + e : e, r), e = (e.match(rC(g)) || []).join("");
  var F = e.indexOf(g);
  e = e.replace(new RegExp(ig(g), "g"), function(N, T) {
    return T === F ? "." : "";
  });
  var _ = zu(e, r), D = _.beforeDecimal, H = _.afterDecimal, I = _.addNegation;
  return u.end - u.start < l.end - l.start && D === "" && v && !parseFloat(H) && (e = I ? "-" : ""), e;
}
function iC(e, t) {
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
function cC(e) {
  var t = Di(e), n = t.thousandSeparator, o = t.decimalSeparator, r = e.prefix;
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
function lC(e) {
  e = cC(e), e.decimalSeparator, e.allowedDecimalSeparators, e.thousandsGroupStyle;
  var t = e.suffix, n = e.allowNegative, o = e.allowLeadingZeros, r = e.onKeyDown;
  r === void 0 && (r = Xn);
  var s = e.onBlur;
  s === void 0 && (s = Xn);
  var a = e.thousandSeparator, i = e.decimalScale, l = e.fixedDecimalScale, u = e.prefix;
  u === void 0 && (u = "");
  var f = e.defaultValue, m = e.value, d = e.valueIsNumericString, h = e.onValueChange, g = sg(e, ["decimalSeparator", "allowedDecimalSeparators", "thousandsGroupStyle", "suffix", "allowNegative", "allowLeadingZeros", "onKeyDown", "onBlur", "thousandSeparator", "decimalScale", "fixedDecimalScale", "prefix", "defaultValue", "value", "valueIsNumericString", "onValueChange"]), v = Di(e), b = v.decimalSeparator, w = v.allowedDecimalSeparators, C = function(I) {
    return Ef(I, e);
  }, x = function(I, N) {
    return aC(I, N, e);
  }, j = Qn(m) ? f : m, E = d ?? sC(j, u, t);
  Qn(m) ? Qn(f) || (E = E || typeof f == "number") : E = E || typeof m == "number";
  var M = function(I) {
    return ag(I) ? I : (typeof I == "number" && (I = lg(I)), E && typeof i == "number" ? Cf(I, i, !!l) : I);
  }, A = dg(M(m), M(f), !!E, C, x, h), k = A[0], L = k.numAsString, P = k.formattedValue, z = A[1], F = function(I) {
    var N = I.target, T = I.key, O = N.selectionStart, V = N.selectionEnd, B = N.value;
    if (B === void 0 && (B = ""), (T === "Backspace" || T === "Delete") && V < u.length && B !== "-") {
      I.preventDefault();
      return;
    }
    if (O !== V) {
      r(I);
      return;
    }
    T === "Backspace" && B[0] === "-" && O === u.length + 1 && n && ko(N, 1), i && l && (T === "Backspace" && B[O - 1] === b ? (ko(N, O - 1), I.preventDefault()) : T === "Delete" && B[O] === b && I.preventDefault()), w?.includes(T) && B[O] === b && ko(N, O + 1);
    var $ = a === !0 ? "," : a;
    T === "Backspace" && B[O - 1] === $ && ko(N, O - 1), T === "Delete" && B[O] === $ && ko(N, O + 1), r(I);
  }, _ = function(I) {
    var N = L;
    if (N.match(/\d/g) || (N = ""), o || (N = Uj(N)), l && i && (N = Cf(N, i, l)), N !== L) {
      var T = Ef(N, e);
      z({
        formattedValue: T,
        value: N,
        floatValue: parseFloat(N)
      }, {
        event: I,
        source: Nr.event
      });
    }
    s(I);
  }, D = function(I) {
    return I === b ? !0 : ms(I);
  }, H = function(I) {
    var N = I.currentValue, T = I.lastValue, O = I.formattedValue, V = I.currentValueIndex, B = I.formattedValueIndex, $ = N[V], q = O[B], G = ug(T, N), X = G.to, ee = function(oe) {
      return x(oe).indexOf(".") + u.length;
    };
    return m === 0 && l && i && N[X.start] === b && ee(N) < V && ee(O) > B ? !1 : V >= X.start && V < X.end && w && w.includes($) && q === b ? !0 : $ === q;
  };
  return Object.assign(Object.assign({}, g), {
    value: P,
    valueIsNumericString: !1,
    isValidInputCharacter: D,
    isCharacterSame: H,
    onValueChange: z,
    format: C,
    removeFormatting: x,
    getCaretBoundary: function(I) {
      return iC(I, e);
    },
    onKeyDown: F,
    onBlur: _
  });
}
function uC(e) {
  var t = lC(e);
  return Gn.createElement(nC, Object.assign({}, t));
}
function Rf(e, t) {
  return /\d/.test(e) || e === t;
}
function dC(e, t, n, o) {
  let r = 0;
  for (let s = 0; s < t && s < e.length; s += 1) Rf(e[s], o) && (r += 1);
  if (r === 0) return Math.min(t, n.length);
  for (let s = 0; s < n.length; s += 1) if (Rf(n[s], o) && (r -= 1, r === 0))
    return s + 1;
  return n.length;
}
function fC(e, t) {
  let n = 0;
  for (; t + n < e.length && /\d/.test(e[t + n]); ) n += 1;
  return n;
}
function pC(e, { decimalSeparator: t, thousandSeparator: n, allowedDecimalSeparators: o, thousandsGroupStyle: r }) {
  const s = new Set([...o, t].filter((h) => h.length === 1)), a = e.split(""), i = a.reduce((h, g, v) => (s.has(g) && h.push(v), h), []);
  if (i.length === 0) return e;
  const l = i[i.length - 1], u = a[l], f = i.filter((h) => a[h] === u).length, m = r === "wan" ? 4 : 3;
  let d = -1;
  return f === 1 && (u === t ? d = l : u === n ? d = fC(e, l + 1) === m ? -1 : l : d = l), a.map((h, g) => g === d ? t : s.has(h) && h !== n ? "" : h).join("");
}
function Nf({ direction: e, style: t, ...n }) {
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
var nl = {
  root: "m_e2f5cd4e",
  controls: "m_95e17d22",
  control: "m_80b4b171"
};
const mC = /^(0\.0*|-0(\.0*)?)$/, Pf = /^-?0\d+(\.\d+)?\.?$/, hC = /\.\d*0$/, fg = /^-?\d+\.$/;
function ol(e) {
  return typeof e == "string" && e !== "" && !Number.isNaN(Number(e));
}
function xc(e) {
  return typeof e == "bigint";
}
function Sc(e) {
  return typeof e == "number" ? e < Number.MAX_SAFE_INTEGER : e === "" || ol(e) && Number(e) < Number.MAX_SAFE_INTEGER;
}
function pg(e, t) {
  return e === "" || e === "-" || !t && e.startsWith("-") ? !1 : /^-?\d+$/.test(e);
}
function jc(e, t) {
  return typeof e == "bigint" ? !0 : e === "" || pg(e, t);
}
function ns(e) {
  if (!/^-?\d+$/.test(e)) return null;
  try {
    return BigInt(e);
  } catch {
    return null;
  }
}
function ia(e) {
  if (typeof e == "bigint") return e;
  if (typeof e == "number" && Number.isFinite(e) && Number.isInteger(e)) return BigInt(e);
}
function xa(e, t, n) {
  return t !== void 0 && e < t ? t : n !== void 0 && e > n ? n : e;
}
function gC(e) {
  return e.toString().replace(".", "").length;
}
function vC(e, t) {
  return (typeof e == "number" ? e < Number.MAX_SAFE_INTEGER : !Number.isNaN(Number(e))) && !Number.isNaN(e) && gC(t) < 14 && t !== "";
}
function yC(e, t, n) {
  return e === void 0 ? !0 : (t === void 0 || e >= t) && (n === void 0 || e <= n);
}
const Cc = {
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
}, mg = Fe((e, { size: t }) => ({ controls: { "--ni-chevron-size": Ue(t, "ni-chevron-size") } }));
function Tf(e, t) {
  return t ? `${e}.` : e;
}
function bC(e, t) {
  const n = fg.test(e), o = t.trim ? e.replace(/^0+(?=\d)/, "") : e, r = parseFloat(o);
  if (Number.isNaN(r)) return o;
  if (!t.clamp) return t.trim ? Tf(r, n) : e;
  const s = r > Number.MAX_SAFE_INTEGER && t.max !== void 0 ? t.max : ro(r, t.min, t.max);
  return !t.trim && s === r ? e : Tf(s, n);
}
function wC(e, t) {
  if (e === "" || e === "-") return e;
  const n = ns(e);
  return n === null ? e : t.clampBehavior === "blur" ? xa(n, t.min, t.max) : n;
}
const Pr = bo((e) => {
  const t = Q([
    "Input",
    "InputWrapper",
    "NumberInput"
  ], Cc, e), { className: n, classNames: o, styles: r, unstyled: s, vars: a, onChange: i, onValueChange: l, value: u, defaultValue: f, max: m, min: d, step: h, hideControls: g, rightSection: v, isAllowed: b, clampBehavior: w, onBlur: C, allowDecimal: x, decimalScale: j, onKeyDown: E, onKeyDownCapture: M, handlersRef: A, startValue: k, disabled: L, rightSectionPointerEvents: P, allowNegative: z, readOnly: F, size: _, rightSectionWidth: D, stepHoldInterval: H, stepHoldDelay: I, allowLeadingZeros: N, withKeyboardEvents: T, trimLeadingZeroesOnBlur: O, allowedDecimalSeparators: V, selectAllOnFocus: B, onMinReached: $, onMaxReached: q, onFocus: G, attributes: X, ref: ee, ...oe } = t, ne = z ?? !0, fe = N ?? !0, Y = Pe({
    name: "NumberInput",
    classes: nl,
    props: t,
    classNames: o,
    styles: r,
    unstyled: s,
    attributes: X,
    vars: a,
    varsResolver: mg
  }), { resolvedClassNames: W, resolvedStyles: ae } = _r({
    classNames: o,
    styles: r,
    props: t
  }), de = p.useRef(xc(u) || xc(f) ? "bigint" : "number");
  xc(u) ? de.current = "bigint" : typeof u == "number" && (de.current = "number");
  const be = de.current === "bigint", [re, K] = Ge({
    value: u,
    defaultValue: f,
    finalValue: "",
    onChange: i
  }), U = I !== void 0 && H !== void 0, J = p.useRef(null), pe = p.useRef(null), ke = p.useRef(0), Ie = typeof d == "number" ? d : void 0, ye = typeof m == "number" ? m : void 0, xe = typeof h == "number" ? h : Cc.step, Ee = typeof k == "number" ? k : Cc.startValue, _e = ia(d), we = ia(m), Nt = ia(h) ?? BigInt(1), Le = ia(k) ?? BigInt(0), Pt = (ce) => !pg(ce, ne) || fe && Pf.test(ce) ? ce : ns(ce) ?? ce, Go = (ce) => {
    const he = Number(ce);
    return Number.isSafeInteger(he) ? he : void 0;
  }, Yt = (ce, he) => {
    he.source === "event" && K(be ? Pt(ce.value) : vC(ce.floatValue, ce.value) && !mC.test(ce.value) && !(fe && Pf.test(ce.value)) && !hC.test(ce.value) && !fg.test(ce.value) ? ce.floatValue : ce.value), l?.(ce, he);
  }, qn = (ce) => {
    const he = String(ce).match(/(?:\.(\d+))?(?:[eE]([+-]?\d+))?$/);
    return he ? Math.max(0, (he[1] ? he[1].length : 0) - (he[2] ? +he[2] : 0)) : 0;
  }, Jt = (ce) => {
    J.current && typeof ce < "u" && J.current.setSelectionRange(ce, ce);
  }, Xo = p.useRef(Ia);
  Xo.current = () => {
    if (be) {
      if (!jc(re, ne)) return;
      let et;
      const tt = re;
      if (typeof tt == "bigint") {
        const gt = tt + Nt;
        we !== void 0 && gt > we && q?.(), et = we !== void 0 && gt > we ? we : gt;
      } else if (typeof tt == "string" && tt !== "") {
        const gt = ns(tt);
        if (gt === null) return;
        const Un = gt + Nt;
        we !== void 0 && Un > we && q?.(), et = we !== void 0 && Un > we ? we : Un;
      } else et = xa(Le, _e, we);
      const at = et.toString();
      K(et), l?.({
        floatValue: Go(et),
        formattedValue: at,
        value: at
      }, { source: "increment" }), setTimeout(() => Jt(J.current?.value.length), 0);
      return;
    }
    if (!Sc(re)) return;
    let ce;
    const he = qn(re), Jo = qn(xe), Zo = Math.max(he, Jo), Tt = 10 ** Zo;
    if (!ol(re) && (typeof re != "number" || Number.isNaN(re))) ce = ro(Ee, Ie, ye);
    else if (ye !== void 0) {
      const et = (Math.round(Number(re) * Tt) + Math.round(xe * Tt)) / Tt;
      et > ye && q?.(), ce = et <= ye ? et : ye;
    } else ce = (Math.round(Number(re) * Tt) + Math.round(xe * Tt)) / Tt;
    const ut = ce.toFixed(Zo);
    K(parseFloat(ut)), l?.({
      floatValue: parseFloat(ut),
      formattedValue: ut,
      value: ut
    }, { source: "increment" }), setTimeout(() => Jt(J.current?.value.length), 0);
  };
  const Yo = p.useRef(Ia);
  Yo.current = () => {
    if (be) {
      if (!jc(re, ne)) return;
      let tt;
      const at = _e !== void 0 ? _e : ne ? void 0 : BigInt(0), gt = re;
      if (typeof gt == "bigint") {
        const Qo = gt - Nt;
        at !== void 0 && Qo < at && $?.(), tt = at !== void 0 && Qo < at ? at : Qo;
      } else if (typeof gt == "string" && gt !== "") {
        const Qo = ns(gt);
        if (Qo === null) return;
        const oc = Qo - Nt;
        at !== void 0 && oc < at && $?.(), tt = at !== void 0 && oc < at ? at : oc;
      } else tt = xa(Le, at, we);
      const Un = tt.toString();
      K(tt), l?.({
        floatValue: Go(tt),
        formattedValue: Un,
        value: Un
      }, { source: "decrement" }), setTimeout(() => Jt(J.current?.value.length), 0);
      return;
    }
    if (!Sc(re)) return;
    let ce;
    const he = Ie !== void 0 ? Ie : ne ? Number.MIN_SAFE_INTEGER : 0, Jo = qn(re), Zo = qn(xe), Tt = Math.max(Jo, Zo), ut = 10 ** Tt;
    if (!ol(re) && typeof re != "number" || Number.isNaN(re)) ce = ro(Ee, he, ye);
    else {
      const tt = (Math.round(Number(re) * ut) - Math.round(xe * ut)) / ut;
      he !== void 0 && tt < he && $?.(), ce = he !== void 0 && tt < he ? he : tt;
    }
    const et = ce.toFixed(Tt);
    K(parseFloat(et)), l?.({
      floatValue: parseFloat(et),
      formattedValue: et,
      value: et
    }, { source: "decrement" }), setTimeout(() => Jt(J.current?.value.length), 0);
  };
  const ct = (ce) => {
    const he = ce.clipboardData.getData("text"), Jo = oe.decimalSeparator || ".", Zo = oe.thousandSeparator === !0 ? "," : oe.thousandSeparator === !1 ? void 0 : oe.thousandSeparator, Tt = pC(he, {
      decimalSeparator: Jo,
      thousandSeparator: Zo,
      allowedDecimalSeparators: V || [".", ","],
      thousandsGroupStyle: oe.thousandsGroupStyle
    });
    if (Tt !== he) {
      ce.preventDefault();
      const ut = J.current;
      if (ut) {
        const et = ut.selectionStart ?? 0, tt = ut.selectionEnd ?? 0, at = ut.value, gt = at.substring(0, et) + Tt + at.substring(tt);
        Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value")?.set?.call(ut, gt), ut.dispatchEvent(new Event("change", { bubbles: !0 }));
        const Un = et + Tt.length;
        setTimeout(() => Jt(dC(gt, Un, ut.value, Jo)), 0);
      }
    }
    oe.onPaste?.(ce);
  }, un = (ce) => {
    E?.(ce), !(F || !T) && (ce.key === "ArrowUp" && (ce.preventDefault(), Xo.current?.()), ce.key === "ArrowDown" && (ce.preventDefault(), Yo.current?.()));
  }, Qs = (ce) => {
    if (M?.(ce), ce.key === "Backspace") {
      const he = J.current;
      he && he.selectionStart === 0 && he.selectionStart === he.selectionEnd && (ce.preventDefault(), window.setTimeout(() => Jt(0), 0));
    }
  }, ea = (ce) => {
    B && window.setTimeout(() => J.current?.select(), 0), G?.(ce);
  }, nc = (ce) => {
    let he = re;
    be ? (w === "blur" && typeof he == "bigint" && (he = xa(he, _e, we)), O && typeof he == "string" && (he = wC(he, {
      min: _e,
      max: we,
      clampBehavior: w
    }))) : typeof he == "number" ? w === "blur" && (he = ro(he, Ie, ye)) : typeof he == "string" && (he = bC(he, {
      min: Ie,
      max: ye,
      trim: !!O && qn(he) < 15,
      clamp: w === "blur"
    })), re !== he && K(he), C?.(ce);
  };
  jp(A, {
    increment: Xo.current,
    decrement: Yo.current
  });
  const ta = (ce) => {
    ce ? Xo.current?.() : Yo.current?.(), ke.current += 1;
  }, Ye = (ce) => {
    if (ta(ce), U) {
      const he = typeof H == "number" ? H : H(ke.current);
      pe.current = window.setTimeout(() => Ye(ce), he);
    }
  }, lt = (ce, he) => {
    ce.preventDefault(), J.current?.focus(), ta(he), U && (pe.current = window.setTimeout(() => Ye(he), I));
  }, Wn = () => {
    pe.current && window.clearTimeout(pe.current), pe.current = null, ke.current = 0;
  }, Ly = /* @__PURE__ */ c.jsxs("div", {
    ...Y("controls"),
    children: [/* @__PURE__ */ c.jsx(Ot, {
      ...Y("control"),
      tabIndex: -1,
      "aria-hidden": !0,
      disabled: L || typeof re == "number" && ye !== void 0 && re >= ye || typeof re == "bigint" && we !== void 0 && re >= we,
      mod: { direction: "up" },
      onMouseDown: (ce) => ce.preventDefault(),
      onPointerDown: (ce) => {
        lt(ce, !0);
      },
      onPointerUp: Wn,
      onPointerLeave: Wn,
      children: /* @__PURE__ */ c.jsx(Nf, { direction: "up" })
    }), /* @__PURE__ */ c.jsx(Ot, {
      ...Y("control"),
      tabIndex: -1,
      "aria-hidden": !0,
      disabled: L || typeof re == "number" && Ie !== void 0 && re <= Ie || typeof re == "bigint" && _e !== void 0 && re <= _e,
      mod: { direction: "down" },
      onMouseDown: (ce) => ce.preventDefault(),
      onPointerDown: (ce) => {
        lt(ce, !1);
      },
      onPointerUp: Wn,
      onPointerLeave: Wn,
      children: /* @__PURE__ */ c.jsx(Nf, { direction: "down" })
    })]
  });
  return /* @__PURE__ */ c.jsx(Ft, {
    component: uC,
    allowNegative: z,
    className: yn(nl.root, n),
    size: _,
    ...oe,
    inputMode: be ? "numeric" : "decimal",
    readOnly: F,
    disabled: L,
    value: typeof re == "bigint" ? re.toString() : re,
    getInputRef: ze(ee, J),
    onValueChange: Yt,
    rightSection: g || F || !(be ? jc(re, ne) : Sc(re)) ? v : v || Ly,
    classNames: W,
    styles: ae,
    unstyled: s,
    __staticSelector: "NumberInput",
    decimalScale: be ? 0 : x ? j : 0,
    onPaste: ct,
    onFocus: ea,
    onKeyDown: un,
    onKeyDownCapture: Qs,
    rightSectionPointerEvents: P ?? (L ? "none" : void 0),
    rightSectionWidth: D ?? `var(--ni-right-section-width-${_ || "sm"})`,
    allowLeadingZeros: N,
    allowedDecimalSeparators: V,
    onBlur: nc,
    attributes: X,
    isAllowed: (ce) => {
      if (!(!b || b(ce))) return !1;
      if (w !== "strict") return !0;
      if (!be) return yC(ce.floatValue, Ie, ye);
      if (ce.value === "" || ce.value === "-") return !0;
      const he = ns(ce.value);
      return he === null ? !0 : (_e === void 0 || he >= _e) && (we === void 0 || he <= we);
    }
  });
});
Pr.classes = {
  ...Ft.classes,
  ...nl
};
Pr.varsResolver = mg;
Pr.displayName = "@mantine/core/NumberInput";
const Fu = p.createContext(null), _u = bo(((e) => {
  const { value: t, defaultValue: n, onChange: o, size: r, wrapperProps: s, children: a, name: i, readOnly: l, disabled: u, ...f } = Q("RadioGroup", null, e), m = Et(i), [d, h] = Ge({
    value: t,
    defaultValue: n,
    finalValue: "",
    onChange: o
  }), g = (v) => !l && h(typeof v == "string" ? v : v.currentTarget.value);
  return /* @__PURE__ */ c.jsx(Fu, {
    value: {
      value: d,
      onChange: g,
      size: r,
      name: m,
      disabled: u
    },
    children: /* @__PURE__ */ c.jsx($t.Wrapper, {
      size: r,
      ...s,
      ...f,
      labelElement: "div",
      __staticSelector: "RadioGroup",
      children: /* @__PURE__ */ c.jsx(wh, {
        role: "radiogroup",
        children: a
      })
    })
  });
}));
_u.classes = $t.Wrapper.classes;
_u.displayName = "@mantine/core/RadioGroup";
var hg = { card: "m_9dc8ae12" };
const gg = p.createContext(null), xC = { withBorder: !0 }, vg = Fe((e, { radius: t }) => ({ card: { "--card-radius": wt(t) } })), Li = ue((e) => {
  const t = Q("RadioCard", xC, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, checked: l, mod: u, withBorder: f, value: m, onClick: d, name: h, onKeyDown: g, attributes: v, ...b } = t, w = Pe({
    name: "RadioCard",
    classes: hg,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: v,
    vars: i,
    varsResolver: vg,
    rootSelector: "card"
  }), { dir: C } = an(), x = p.use(Fu), j = typeof l == "boolean" ? l : x?.value === m || !1, E = h || x?.name, M = (A) => {
    if (g?.(A), !!E && [
      "ArrowDown",
      "ArrowUp",
      "ArrowLeft",
      "ArrowRight"
    ].includes(A.nativeEvent.code)) {
      A.preventDefault();
      const k = Array.from(document.querySelectorAll(`[role="radio"][name="${E}"]`)), L = k.findIndex((F) => F === A.target), P = L + 1 >= k.length ? 0 : L + 1, z = L - 1 < 0 ? k.length - 1 : L - 1;
      A.nativeEvent.code === "ArrowDown" && (k[P].focus(), k[P].click()), A.nativeEvent.code === "ArrowUp" && (k[z].focus(), k[z].click()), A.nativeEvent.code === "ArrowLeft" && (k[C === "ltr" ? z : P].focus(), k[C === "ltr" ? z : P].click()), A.nativeEvent.code === "ArrowRight" && (k[C === "ltr" ? P : z].focus(), k[C === "ltr" ? P : z].click());
    }
  };
  return /* @__PURE__ */ c.jsx(gg, {
    value: { checked: j },
    children: /* @__PURE__ */ c.jsx(Ot, {
      mod: [{
        "with-border": f,
        checked: j
      }, u],
      ...w("card"),
      ...b,
      role: "radio",
      "aria-checked": j,
      name: E,
      onClick: (A) => {
        d?.(A), x?.onChange(m || "");
      },
      onKeyDown: M
    })
  });
});
Li.displayName = "@mantine/core/RadioCard";
Li.classes = hg;
Li.varsResolver = vg;
var yg = {
  indicator: "m_717d7ff6",
  icon: "m_3e4da632",
  "indicator--outline": "m_2980836c"
};
const SC = { icon: Au }, bg = Fe((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = Bo({
    color: n || e.primaryColor,
    theme: e
  }), l = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { indicator: {
    "--radio-size": Ue(o, "radio-size"),
    "--radio-radius": t === void 0 ? void 0 : wt(t),
    "--radio-color": s === "outline" ? l : it(n, e),
    "--radio-icon-size": typeof o == "number" ? `calc(${Ue(o, "radio-size")} * 0.4)` : Ue(o, "radio-icon-size"),
    "--radio-icon-color": r ? it(r, e) : Ls(a, e) ? Br({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), Oi = ue((e) => {
  const t = Q("RadioIndicator", SC, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, icon: l, radius: u, color: f, iconColor: m, autoContrast: d, checked: h, mod: g, variant: v, disabled: b, attributes: w, ...C } = t, x = Pe({
    name: "RadioIndicator",
    classes: yg,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: w,
    vars: i,
    varsResolver: bg,
    rootSelector: "indicator"
  }), j = p.use(gg), E = typeof h == "boolean" ? h : j?.checked || !1;
  return /* @__PURE__ */ c.jsx(se, {
    ...x("indicator", { variant: v }),
    variant: v,
    mod: [{
      checked: E,
      disabled: b
    }, g],
    ...C,
    children: /* @__PURE__ */ c.jsx(l, { ...x("icon") })
  });
});
Oi.displayName = "@mantine/core/RadioIndicator";
Oi.classes = yg;
Oi.varsResolver = bg;
var wg = {
  root: "m_f3f1af94",
  inner: "m_89c4f5e4",
  icon: "m_f3ed6b2b",
  radio: "m_8a3dbb89",
  "radio--outline": "m_1bfe9d39"
};
const jC = {
  labelPosition: "right",
  withErrorStyles: !0
}, xg = Fe((e, { size: t, radius: n, color: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = Bo({
    color: o || e.primaryColor,
    theme: e
  }), l = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { root: {
    "--radio-size": Ue(t, "radio-size"),
    "--radio-radius": n === void 0 ? void 0 : wt(n),
    "--radio-color": s === "outline" ? l : it(o, e),
    "--radio-icon-color": r ? it(r, e) : Ls(a, e) ? Br({
      color: o,
      theme: e,
      autoContrast: a
    }) : void 0,
    "--radio-icon-size": Ue(t, "radio-icon-size")
  } };
}), ho = ue((e) => {
  const t = Q("Radio", jC, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, id: l, size: u, label: f, labelPosition: m, description: d, error: h, radius: g, color: v, variant: b, disabled: w, wrapperProps: C, icon: x = Au, rootRef: j, iconColor: E, onChange: M, mod: A, attributes: k, withErrorStyles: L, checked: P, ...z } = t, F = Pe({
    name: "Radio",
    classes: wg,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: k,
    vars: i,
    varsResolver: xg
  }), _ = p.use(Fu), D = _?.size ?? u, H = t.size ? u : D, { styleProps: I, rest: N } = Hp(z), T = Et(l), O = [
    d ? `${T}-description` : void 0,
    h && typeof h != "boolean" ? `${T}-error` : void 0,
    N["aria-describedby"]
  ].filter(Boolean).join(" ") || void 0, V = _ ? _.value === N.value : void 0, B = {
    checked: V ?? P,
    name: N.name ?? _?.name,
    onChange: ($) => {
      _?.onChange($), M?.($);
    },
    disabled: _?.disabled ?? w
  };
  return /* @__PURE__ */ c.jsx(ju, {
    ...F("root"),
    __staticSelector: "Radio",
    __stylesApiProps: t,
    id: T,
    size: H,
    labelPosition: m,
    label: f,
    description: d,
    error: h,
    disabled: B.disabled,
    classNames: n,
    styles: s,
    unstyled: a,
    "data-checked": (V ?? P) || void 0,
    variant: b,
    ref: j,
    mod: A,
    attributes: k,
    ...I,
    ...C,
    children: /* @__PURE__ */ c.jsxs(se, {
      ...F("inner"),
      mod: { "label-position": m },
      children: [/* @__PURE__ */ c.jsx(se, {
        ...F("radio", {
          focusable: !0,
          variant: b
        }),
        ...N,
        ...B,
        component: "input",
        mod: {
          error: !!h,
          "with-error-styles": L
        },
        id: T,
        type: "radio",
        "aria-describedby": O
      }), /* @__PURE__ */ c.jsx(x, {
        ...F("icon"),
        "aria-hidden": !0
      })]
    })
  });
});
ho.classes = wg;
ho.varsResolver = xg;
ho.displayName = "@mantine/core/Radio";
ho.Group = _u;
ho.Card = Li;
ho.Indicator = Oi;
function CC({ offset: e, position: t, defaultOpened: n }) {
  const [o, r] = p.useState(n), s = p.useRef(null), { x: a, y: i, elements: l, refs: u, update: f, placement: m } = pi({
    placement: t,
    middleware: [Ql({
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
  }, [l.reference]);
  return p.useEffect(() => {
    if (u.floating.current) {
      const v = s.current;
      v.addEventListener("mousemove", g);
      const b = Mn(u.floating.current);
      return b.forEach((w) => {
        w.addEventListener("scroll", f);
      }), () => {
        v.removeEventListener("mousemove", g), b.forEach((w) => {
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
var $i = {
  tooltip: "m_1b3c8819",
  arrow: "m_f898399f"
};
const kC = {
  refProp: "ref",
  withinPortal: !0,
  offset: 10,
  position: "right",
  zIndex: vo("popover")
}, Sg = Fe((e, { radius: t, color: n }) => ({ tooltip: {
  "--tooltip-radius": t === void 0 ? void 0 : wt(t),
  "--tooltip-bg": n ? it(n, e) : void 0,
  "--tooltip-color": n ? "var(--mantine-color-white)" : void 0
} })), zi = ue((e) => {
  const t = Q("TooltipFloating", kC, e), { children: n, refProp: o, withinPortal: r, style: s, className: a, classNames: i, styles: l, unstyled: u, radius: f, color: m, label: d, offset: h, position: g, multiline: v, zIndex: b, disabled: w, defaultOpened: C, variant: x, vars: j, portalProps: E, attributes: M, ref: A, ...k } = t, L = Cn(), P = Pe({
    name: "TooltipFloating",
    props: t,
    classes: $i,
    className: a,
    style: s,
    classNames: i,
    styles: l,
    unstyled: u,
    attributes: M,
    rootSelector: "tooltip",
    vars: j,
    varsResolver: Sg
  }), { handleMouseMove: z, x: F, y: _, opened: D, boundaryRef: H, floating: I, setOpened: N } = CC({
    offset: h,
    position: g,
    defaultOpened: C
  }), T = _n(n);
  if (!T) throw new Error("[@mantine/core] Tooltip.Floating component children should be an element or a component that accepts ref, fragments, strings, numbers and other primitive values are not supported");
  const O = ze(H, ri(T), A), V = T.props, B = (q) => {
    V.onMouseEnter?.(q), z(q), N(!0);
  }, $ = (q) => {
    V.onMouseLeave?.(q), N(!1);
  };
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [/* @__PURE__ */ c.jsx(xr, {
    ...E,
    withinPortal: r,
    children: /* @__PURE__ */ c.jsx(se, {
      ...k,
      ...P("tooltip", { style: {
        ...La(s, L),
        zIndex: b,
        display: !w && D ? "block" : "none",
        top: Number.isFinite(_) ? Math.round(_) : "",
        left: Number.isFinite(F) ? Math.round(F) : ""
      } }),
      variant: x,
      ref: I,
      mod: { multiline: v },
      children: d
    })
  }), p.cloneElement(T, {
    ...V,
    [o]: O,
    onMouseEnter: B,
    onMouseLeave: $
  })] });
});
zi.classes = $i;
zi.varsResolver = Sg;
zi.displayName = "@mantine/core/TooltipFloating";
const jg = p.createContext({ withinGroup: !1 }), EC = {
  openDelay: 0,
  closeDelay: 0
};
function Bu(e) {
  const { openDelay: t, closeDelay: n, children: o } = Q("TooltipGroup", EC, e);
  return /* @__PURE__ */ c.jsx(jg, {
    value: { withinGroup: !0 },
    children: /* @__PURE__ */ c.jsx(j0, {
      delay: {
        open: t,
        close: n
      },
      children: o
    })
  });
}
Bu.displayName = "@mantine/core/TooltipGroup";
Bu.extend = (e) => e;
function RC(e) {
  if (e === void 0) return {
    shift: !0,
    flip: !0
  };
  const t = { ...e };
  return e.shift === void 0 && (t.shift = !0), e.flip === void 0 && (t.flip = !0), t;
}
function NC(e) {
  const t = RC(e.middlewares), n = [jm(e.offset)];
  return t.shift && n.push(Ql(typeof t.shift == "boolean" ? { padding: 8 } : {
    padding: 8,
    ...t.shift
  })), t.flip && n.push(typeof t.flip == "boolean" ? Yc() : Yc(t.flip)), n.push(Cm({
    element: e.arrowRef,
    padding: e.arrowOffset
  })), t.inline ? n.push(typeof t.inline == "boolean" ? as() : as(t.inline)) : e.inline && n.push(as()), n;
}
function PC(e) {
  const [t, n] = p.useState(e.defaultOpened), o = typeof e.opened == "boolean" ? e.opened : t, r = p.use(jg).withinGroup, s = Et(), a = p.useCallback((E) => {
    n(E), E && b(s);
  }, [s]), { x: i, y: l, context: u, refs: f, placement: m, middlewareData: { arrow: { x: d, y: h } = {} } } = pi({
    strategy: e.strategy,
    placement: e.position,
    open: o,
    onOpenChange: a,
    middleware: NC(e),
    whileElementsMounted: Xc
  }), { delay: g, currentId: v, setCurrentId: b } = C0(u, { id: s }), { getReferenceProps: w, getFloatingProps: C } = Pm([
    Rm(u, {
      enabled: e.events?.hover,
      delay: r ? g : {
        open: e.openDelay,
        close: e.closeDelay
      },
      mouseOnly: !e.events?.touch,
      handleClose: e.interactive ? Mm() : null
    }),
    T0(u, {
      enabled: e.events?.focus,
      visibleOnly: !0
    }),
    A0(u, { role: "tooltip" }),
    N0(u, { enabled: typeof e.opened > "u" })
  ]), x = p.useRef(m);
  jr(() => {
    x.current !== m && (x.current = m, e.onPositionChange?.(m));
  }, [m]);
  const j = o && v && v !== s;
  return {
    x: i,
    y: l,
    arrowX: d,
    arrowY: h,
    reference: f.setReference,
    floating: f.setFloating,
    getFloatingProps: C,
    getReferenceProps: w,
    isGroupPhase: j,
    opened: o,
    placement: m
  };
}
const TC = {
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
  zIndex: vo("popover"),
  middlewares: {
    flip: !0,
    shift: !0,
    inline: !1
  }
}, Cg = Fe((e, { radius: t, color: n, variant: o, autoContrast: r }) => {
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
}), Ho = ue((e) => {
  const t = Q("Tooltip", TC, e), { children: n, position: o, refProp: r, label: s, openDelay: a, closeDelay: i, onPositionChange: l, opened: u, defaultOpened: f, withinPortal: m, radius: d, color: h, classNames: g, styles: v, unstyled: b, style: w, className: C, withArrow: x, arrowSize: j, arrowOffset: E, arrowRadius: M, arrowPosition: A, offset: k, transitionProps: L, multiline: P, events: z, interactive: F, zIndex: _, disabled: D, onClick: H, onMouseEnter: I, onMouseLeave: N, inline: T, variant: O, keepMounted: V, vars: B, portalProps: $, mod: q, floatingStrategy: G, middlewares: X, autoContrast: ee, attributes: oe, target: ne, ref: fe, ...Y } = t, { dir: W } = an(), ae = p.useRef(null), de = PC({
    position: su(W, o),
    closeDelay: i,
    openDelay: a,
    onPositionChange: l,
    opened: u,
    defaultOpened: f,
    events: z,
    interactive: F,
    arrowRef: ae,
    arrowOffset: E,
    offset: typeof k == "number" ? k + (x ? j / 2 : 0) : k,
    inline: T,
    strategy: G,
    middlewares: X
  });
  p.useEffect(() => {
    const ye = ne instanceof HTMLElement ? ne : typeof ne == "string" ? document.querySelector(ne) : ne?.current || null;
    ye && de.reference(ye);
  }, [ne, de]);
  const be = Pe({
    name: "Tooltip",
    props: t,
    classes: $i,
    className: C,
    style: w,
    classNames: g,
    styles: v,
    unstyled: b,
    attributes: oe,
    rootSelector: "tooltip",
    vars: B,
    varsResolver: Cg
  }), re = _n(n);
  if (!ne && !re) throw new Error("[@mantine/core] Tooltip component children should be an element or a component that accepts ref, fragments, strings, numbers and other primitive values are not supported");
  const K = be("tooltip"), U = F && !D && !!de.opened, J = A === "merge" && x ? Lm({
    position: de.placement,
    dir: W
  }) : void 0;
  if (ne) {
    const ye = sf(L, {
      duration: 100,
      transition: "fade"
    });
    return /* @__PURE__ */ c.jsx(c.Fragment, { children: /* @__PURE__ */ c.jsx(xr, {
      ...$,
      withinPortal: m,
      children: /* @__PURE__ */ c.jsx(Cr, {
        ...ye,
        keepMounted: V,
        mounted: !D && !!de.opened,
        duration: de.isGroupPhase ? 10 : ye.duration,
        children: (xe) => /* @__PURE__ */ c.jsxs(se, {
          ...Y,
          "data-fixed": G === "fixed" || void 0,
          variant: O,
          mod: [{
            multiline: P,
            interactive: U
          }, q],
          ...K,
          ...de.getFloatingProps({
            ref: de.floating,
            className: K.className,
            style: {
              ...K.style,
              ...xe,
              ...J,
              zIndex: _,
              top: de.y ?? 0,
              left: de.x ?? 0
            }
          }),
          children: [s, /* @__PURE__ */ c.jsx(_a, {
            ref: ae,
            arrowX: de.arrowX,
            arrowY: de.arrowY,
            visible: x,
            position: de.placement,
            arrowSize: j,
            arrowOffset: E,
            arrowRadius: M,
            arrowPosition: A,
            ...be("arrow")
          })]
        })
      })
    }) });
  }
  const pe = re.props, ke = ze(de.reference, ri(re), fe), Ie = sf(L, {
    duration: 100,
    transition: "fade"
  });
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [/* @__PURE__ */ c.jsx(xr, {
    ...$,
    withinPortal: m,
    children: /* @__PURE__ */ c.jsx(Cr, {
      ...Ie,
      keepMounted: V,
      mounted: !D && !!de.opened,
      duration: de.isGroupPhase ? 10 : Ie.duration,
      children: (ye) => /* @__PURE__ */ c.jsxs(se, {
        ...Y,
        "data-fixed": G === "fixed" || void 0,
        variant: O,
        mod: [{
          multiline: P,
          interactive: U
        }, q],
        ...de.getFloatingProps({
          ref: de.floating,
          className: be("tooltip").className,
          style: {
            ...be("tooltip").style,
            ...ye,
            ...J,
            zIndex: _,
            top: de.y ?? 0,
            left: de.x ?? 0
          }
        }),
        children: [s, /* @__PURE__ */ c.jsx(_a, {
          ref: ae,
          arrowX: de.arrowX,
          arrowY: de.arrowY,
          visible: x,
          position: de.placement,
          arrowSize: j,
          arrowOffset: E,
          arrowRadius: M,
          arrowPosition: A,
          ...be("arrow")
        })]
      })
    })
  }), p.cloneElement(re, de.getReferenceProps({
    onClick: H,
    onMouseEnter: I,
    onMouseLeave: N,
    onMouseMove: t.onMouseMove,
    onPointerDown: t.onPointerDown,
    onPointerEnter: t.onPointerEnter,
    ...pe,
    className: yn(C, pe.className),
    [r]: ke
  }))] });
});
Ho.classes = $i;
Ho.varsResolver = Cg;
Ho.displayName = "@mantine/core/Tooltip";
Ho.Floating = zi;
Ho.Group = Bu;
var kg = {
  root: "m_cf365364",
  indicator: "m_9e182ccd",
  label: "m_1738fcb2",
  input: "m_1714d588",
  control: "m_69686b9b",
  innerLabel: "m_78882f40"
};
const MC = { withItemsBorders: !0 }, Eg = Fe((e, { radius: t, color: n, transitionDuration: o, size: r, transitionTimingFunction: s }) => ({ root: {
  "--sc-radius": t === void 0 ? void 0 : wt(t),
  "--sc-color": n ? it(n, e) : void 0,
  "--sc-shadow": n ? void 0 : "var(--mantine-shadow-xs)",
  "--sc-transition-duration": o === void 0 ? void 0 : `${o}ms`,
  "--sc-transition-timing-function": s,
  "--sc-padding": Ue(r, "sc-padding"),
  "--sc-font-size": Ma(r)
} })), zo = bo((e) => {
  const t = Q("SegmentedControl", MC, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, data: l, value: u, defaultValue: f, onChange: m, size: d, name: h, disabled: g, readOnly: v, fullWidth: b, orientation: w, radius: C, color: x, transitionDuration: j, transitionTimingFunction: E, variant: M, autoContrast: A, withItemsBorders: k, mod: L, attributes: P, ref: z, ...F } = t, _ = Pe({
    name: "SegmentedControl",
    props: t,
    classes: kg,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: P,
    vars: i,
    varsResolver: Eg
  }), D = Cn(), H = l.map((Y) => Ow(Y) ? {
    label: `${Y}`,
    value: Y
  } : Y), I = Nw(), [N, T] = p.useState(Td()), [O, V] = p.useState(null), [B, $] = p.useState({}), q = (Y, W) => {
    Y === null || B[W] === Y || (B[W] = Y, $({ ...B }));
  }, [G, X] = Ge({
    value: u,
    defaultValue: f,
    finalValue: Array.isArray(l) ? H.find((Y) => !Y.disabled)?.value ?? l[0]?.value ?? null : null,
    onChange: m
  }), ee = Et(h), oe = H.map((Y) => `${Y.value}`), ne = H.map((Y) => /* @__PURE__ */ p.createElement(se, {
    ..._("control"),
    mod: {
      active: G === Y.value,
      orientation: w
    },
    key: `${Y.value}`
  }, /* @__PURE__ */ p.createElement("input", {
    ..._("input"),
    disabled: g || Y.disabled,
    type: "radio",
    name: ee,
    value: `${Y.value}`,
    id: `${ee}-${Y.value}`,
    checked: G === Y.value,
    onChange: () => !v && X(Y.value),
    "data-focus-ring": D.focusRing,
    key: `${Y.value}-input`
  }), /* @__PURE__ */ p.createElement(se, {
    component: "label",
    ..._("label"),
    mod: {
      active: G === Y.value && !(g || Y.disabled),
      disabled: g || Y.disabled,
      "read-only": v
    },
    htmlFor: `${ee}-${Y.value}`,
    ref: (W) => q(W, `${Y.value}`),
    __vars: { "--sc-label-color": x !== void 0 ? Br({
      color: x,
      theme: D,
      autoContrast: A
    }) : void 0 },
    key: `${Y.value}-label`
  }, /* @__PURE__ */ c.jsx("span", {
    ..._("innerLabel"),
    children: Y.label
  })))), fe = ze(z, V);
  return Dd(() => {
    T(Td());
  }, [l.length]), Dd(() => {
    $((Y) => {
      const W = {};
      return oe.forEach((ae) => {
        ae in Y && (W[ae] = Y[ae]);
      }), Object.keys(W).length === Object.keys(Y).length ? Y : W;
    });
  }, [oe]), l.length === 0 ? null : /* @__PURE__ */ c.jsxs(se, {
    ..._("root"),
    variant: M,
    size: d,
    ref: fe,
    mod: [{
      "full-width": b,
      orientation: w,
      initialized: I,
      "with-items-borders": k
    }, L],
    ...F,
    role: "radiogroup",
    "data-disabled": g,
    children: [typeof G < "u" && /* @__PURE__ */ c.jsx(vi, {
      target: B[`${G}`],
      parent: O,
      component: "span",
      transitionDuration: "var(--sc-transition-duration)",
      ..._("indicator")
    }, N), ne]
  });
});
zo.classes = kg;
zo.varsResolver = Eg;
zo.displayName = "@mantine/core/SegmentedControl";
const AC = {
  size: "sm",
  withCheckIcon: !0,
  allowDeselect: !0,
  checkIconPosition: "left",
  openOnFocus: !0
}, mr = bo((e) => {
  const t = Q([
    "Input",
    "InputWrapper",
    "Select"
  ], AC, e), { classNames: n, styles: o, unstyled: r, vars: s, dropdownOpened: a, defaultDropdownOpened: i, onDropdownClose: l, onDropdownOpen: u, onFocus: f, onBlur: m, onClick: d, onChange: h, data: g, value: v, defaultValue: b, selectFirstOptionOnChange: w, selectFirstOptionOnDropdownOpen: C, onOptionSubmit: x, comboboxProps: j, readOnly: E, disabled: M, filter: A, limit: k, withScrollArea: L, maxDropdownHeight: P, floatingHeight: z, size: F, searchable: _, rightSection: D, checkIconPosition: H, withCheckIcon: I, withAlignedLabels: N, nothingFoundMessage: T, name: O, form: V, searchValue: B, defaultSearchValue: $, onSearchChange: q, allowDeselect: G, error: X, rightSectionPointerEvents: ee, id: oe, clearable: ne, clearSectionMode: fe, clearButtonProps: Y, hiddenInputProps: W, renderOption: ae, onClear: de, autoComplete: be, scrollAreaProps: re, __defaultRightSection: K, __clearSection: U, __clearable: J, chevronColor: pe, autoSelectOnBlur: ke, openOnFocus: Ie, attributes: ye, ...xe } = t, Ee = p.useMemo(() => dh(g), [g]), _e = p.useRef({}), we = p.useMemo(() => fh(Ee), [Ee]), Nt = Et(oe), [Le, Pt, Go] = Ge({
    value: v,
    defaultValue: b,
    finalValue: null,
    onChange: h
  }), Yt = Le != null ? `${Le}` in we ? we[`${Le}`] : _e.current[`${Le}`] : void 0, qn = Cw(Yt), [Jt, Xo, Yo] = Ge({
    value: B,
    defaultValue: $,
    finalValue: Yt ? Yt.label : "",
    onChange: q
  }), ct = wu({
    opened: a,
    defaultOpened: i,
    onDropdownOpen: () => {
      u?.(), C ? ct.selectFirstOption() : ct.updateSelectedOptionIndex("active", { scrollIntoView: !0 });
    },
    onDropdownClose: () => {
      l?.(), setTimeout(ct.resetSelectedOption, 0);
    }
  }), un = (Ye) => {
    Xo(Ye), ct.resetSelectedOption();
  }, { resolvedClassNames: Qs, resolvedStyles: ea } = _r({
    props: t,
    styles: o,
    classNames: n
  });
  p.useEffect(() => {
    w && ct.selectFirstOption();
  }, [w, Jt]), p.useEffect(() => {
    v === null && un(""), v != null && Yt && (qn?.value !== Yt.value || qn?.label !== Yt.label) && un(Yt.label);
  }, [v, Yt]), p.useEffect(() => {
    !Go && !Yo && un(Le != null ? `${Le}` in we ? we[`${Le}`]?.label : _e.current[`${Le}`]?.label || "" : "");
  }, [we, Le]), p.useEffect(() => {
    Le && `${Le}` in we && (_e.current[`${Le}`] = we[`${Le}`]);
  }, [we, Le]);
  const nc = /* @__PURE__ */ c.jsx(Re.ClearButton, {
    ...Y,
    onClear: () => {
      Pt(null, null), un(""), de?.();
    }
  }), ta = ne && Le != null && !M && !E;
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [/* @__PURE__ */ c.jsxs(Re, {
    store: ct,
    __staticSelector: "Select",
    classNames: Qs,
    styles: ea,
    unstyled: r,
    readOnly: E,
    size: F,
    attributes: ye,
    floatingHeight: z,
    keepMounted: ke,
    onOptionSubmit: (Ye) => {
      x?.(Ye);
      const lt = G && `${we[Ye].value}` == `${Le}` ? null : we[Ye], Wn = lt ? lt.value : null;
      Wn !== Le && Pt(Wn, lt), !Go && un(Wn != null && lt?.label || ""), ct.closeDropdown();
    },
    ...j,
    children: [/* @__PURE__ */ c.jsx(Re.Target, {
      targetType: _ ? "input" : "button",
      autoComplete: be,
      withExpandedAttribute: !0,
      children: /* @__PURE__ */ c.jsx(Ft, {
        id: Nt,
        __defaultRightSection: /* @__PURE__ */ c.jsx(Re.Chevron, {
          size: F,
          error: X,
          unstyled: r,
          color: pe
        }),
        __clearSection: nc,
        __clearable: ta,
        __clearSectionMode: fe,
        rightSection: D,
        rightSectionPointerEvents: ee || "none",
        ...xe,
        size: F,
        __staticSelector: "Select",
        disabled: M,
        readOnly: E || !_,
        value: Jt,
        onChange: (Ye) => {
          if (aj(Ye)) {
            if (!E) {
              const lt = Fj(we, Ye.currentTarget.value);
              lt && `${lt.value}` != `${Le}` && (Pt(lt.value, lt), !Go && un(lt.label));
            }
            return;
          }
          un(Ye.currentTarget.value), ct.openDropdown(), w && ct.selectFirstOption();
        },
        onFocus: (Ye) => {
          Ie && _ && ct.openDropdown(), f?.(Ye);
        },
        onBlur: (Ye) => {
          ke && ct.clickSelectedOption(), ct.closeDropdown();
          const lt = Le != null && (`${Le}` in we ? we[`${Le}`] : _e.current[`${Le}`]);
          un(lt && lt.label || ""), m?.(Ye);
        },
        onClick: (Ye) => {
          _ ? ct.openDropdown() : ct.toggleDropdown(), d?.(Ye);
        },
        classNames: Qs,
        styles: ea,
        unstyled: r,
        pointer: !_,
        error: X,
        attributes: ye
      })
    }), /* @__PURE__ */ c.jsx(sj, {
      data: Ee,
      hidden: E || M,
      filter: A,
      search: Jt,
      limit: k,
      hiddenWhenEmpty: !T,
      withScrollArea: L,
      maxDropdownHeight: P,
      filterOptions: !!_ && Yt?.label !== Jt,
      value: Le,
      checkIconPosition: H,
      withCheckIcon: I,
      withAlignedLabels: N,
      nothingFoundMessage: T,
      unstyled: r,
      labelId: xe.label ? `${Nt}-label` : void 0,
      "aria-label": xe.label ? void 0 : xe["aria-label"],
      renderOption: ae,
      scrollAreaProps: re
    })]
  }), /* @__PURE__ */ c.jsx(Re.HiddenInput, {
    value: Le,
    name: O,
    form: V,
    disabled: M,
    ...W
  })] });
});
mr.classes = {
  ...Ft.classes,
  ...Re.classes
};
mr.displayName = "@mantine/core/Select";
function Rg(e) {
  if (e !== void 0)
    return typeof e == "number" ? Oe(e) : e;
}
function IC({ spacing: e, verticalSpacing: t, cols: n, minColWidth: o, autoRows: r, selector: s }) {
  const a = Cn(), i = t === void 0 ? e : t, l = o !== void 0, u = Hl({
    "--sg-spacing-x": Dt(dr(e)),
    "--sg-spacing-y": Dt(dr(i)),
    "--sg-auto-rows": r,
    ...l ? { "--sg-min-col-width": Rg(o) } : { "--sg-cols": dr(n)?.toString() }
  }), f = pa(a.breakpoints).reduce((d, h) => (d[h] || (d[h] = {}), typeof e == "object" && e[h] !== void 0 && (d[h]["--sg-spacing-x"] = Dt(e[h])), typeof i == "object" && i[h] !== void 0 && (d[h]["--sg-spacing-y"] = Dt(i[h])), !l && typeof n == "object" && n[h] !== void 0 && (d[h]["--sg-cols"] = n[h]), d), {}), m = iw(pa(f), a.breakpoints).filter((d) => pa(f[d.value]).length > 0).map((d) => ({
    query: `(min-width: ${a.breakpoints[d.value]})`,
    styles: f[d.value]
  }));
  return /* @__PURE__ */ c.jsx(Vl, {
    styles: u,
    media: m,
    selector: s
  });
}
function kc(e) {
  return typeof e == "object" && e !== null ? pa(e) : [];
}
function DC(e) {
  return e.sort((t, n) => Ta(t) - Ta(n));
}
function LC({ spacing: e, verticalSpacing: t, cols: n, minColWidth: o }) {
  return DC(Array.from(/* @__PURE__ */ new Set([
    ...kc(e),
    ...kc(t),
    ...o !== void 0 ? [] : kc(n)
  ])));
}
function OC({ spacing: e, verticalSpacing: t, cols: n, minColWidth: o, autoRows: r, selector: s }) {
  const a = t === void 0 ? e : t, i = o !== void 0, l = Hl({
    "--sg-spacing-x": Dt(dr(e)),
    "--sg-spacing-y": Dt(dr(a)),
    "--sg-auto-rows": r,
    ...i ? { "--sg-min-col-width": Rg(o) } : { "--sg-cols": dr(n)?.toString() }
  }), u = LC({
    spacing: e,
    verticalSpacing: t,
    cols: n,
    minColWidth: o
  }), f = u.reduce((d, h) => (d[h] || (d[h] = {}), typeof e == "object" && e[h] !== void 0 && (d[h]["--sg-spacing-x"] = Dt(e[h])), typeof a == "object" && a[h] !== void 0 && (d[h]["--sg-spacing-y"] = Dt(a[h])), !i && typeof n == "object" && n[h] !== void 0 && (d[h]["--sg-cols"] = n[h]), d), {}), m = u.map((d) => ({
    query: `simple-grid (min-width: ${d})`,
    styles: f[d]
  }));
  return /* @__PURE__ */ c.jsx(Vl, {
    styles: l,
    container: m,
    selector: s
  });
}
var Ng = {
  container: "m_925c2d2c",
  root: "m_2415a157"
};
const $C = {
  cols: 1,
  spacing: "md",
  type: "media"
}, qo = ue((e) => {
  const t = Q("SimpleGrid", $C, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, cols: l, verticalSpacing: u, spacing: f, type: m, minColWidth: d, autoFlow: h, autoRows: g, attributes: v, ...b } = t, w = Pe({
    name: "SimpleGrid",
    classes: Ng,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: v,
    vars: i
  }), C = Vp(), x = d !== void 0 ? h || "auto-fill" : void 0;
  return m === "container" ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [/* @__PURE__ */ c.jsx(OC, {
    ...t,
    selector: `.${C}`
  }), /* @__PURE__ */ c.jsx("div", {
    ...w("container"),
    children: /* @__PURE__ */ c.jsx(se, {
      ...w("root", { className: C }),
      ...b,
      "data-auto-cols": x
    })
  })] }) : /* @__PURE__ */ c.jsxs(c.Fragment, { children: [/* @__PURE__ */ c.jsx(IC, {
    ...t,
    selector: `.${C}`
  }), /* @__PURE__ */ c.jsx(se, {
    ...w("root", { className: C }),
    ...b,
    "data-auto-cols": x
  })] });
});
qo.classes = Ng;
qo.displayName = "@mantine/core/SimpleGrid";
const [zC, FC] = sn("Table component was not found in the tree");
var _s = {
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
function _C(e, t) {
  if (!t) return;
  const n = {};
  return t.columnBorder && e.withColumnBorders && (n["data-with-column-border"] = !0), t.rowBorder && e.withRowBorders && (n["data-with-row-border"] = !0), t.striped && e.striped && (n["data-striped"] = e.striped), t.highlightOnHover && e.highlightOnHover && (n["data-hover"] = !0), t.captionSide && e.captionSide && (n["data-side"] = e.captionSide), t.stickyHeader && e.stickyHeader && (n["data-sticky"] = !0), n;
}
function Wo(e, t) {
  const n = `Table${e.charAt(0).toUpperCase()}${e.slice(1)}`, o = ue((r) => {
    const s = Q(n, {}, r), { classNames: a, className: i, style: l, styles: u, ...f } = s, m = FC();
    return /* @__PURE__ */ c.jsx(se, {
      component: e,
      ..._C(m, t),
      ...m.getStyles(e, {
        className: i,
        classNames: a,
        style: l,
        styles: u,
        props: s
      }),
      ...f
    });
  });
  return o.displayName = `@mantine/core/${n}`, o.classes = _s, o;
}
const rl = Wo("th", { columnBorder: !0 }), Pg = Wo("td", { columnBorder: !0 }), Sa = Wo("tr", {
  rowBorder: !0,
  striped: !0,
  highlightOnHover: !0
}), Tg = Wo("thead", { stickyHeader: !0 }), Mg = Wo("tbody"), Ag = Wo("tfoot"), Ig = Wo("caption", { captionSide: !0 }), BC = { type: "scrollarea" }, Dg = Fe((e, { minWidth: t, maxHeight: n, type: o }) => ({ scrollContainer: {
  "--table-min-width": Oe(t),
  "--table-max-height": Oe(n),
  "--table-overflow": o === "native" ? "auto" : void 0
} })), Fi = ue((e) => {
  const t = Q("TableScrollContainer", BC, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, children: l, minWidth: u, maxHeight: f, type: m, scrollAreaProps: d, attributes: h, ...g } = t, v = Pe({
    name: "TableScrollContainer",
    classes: _s,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: h,
    vars: i,
    varsResolver: Dg,
    rootSelector: "scrollContainer"
  });
  return /* @__PURE__ */ c.jsx(se, {
    component: m === "scrollarea" ? kn : "div",
    ...m === "scrollarea" ? f ? {
      offsetScrollbars: "xy",
      ...d
    } : {
      offsetScrollbars: "x",
      ...d
    } : {},
    ...v("scrollContainer"),
    ...g,
    children: /* @__PURE__ */ c.jsx("div", {
      ...v("scrollContainerInner"),
      children: l
    })
  });
});
Fi.classes = _s;
Fi.varsResolver = Dg;
Fi.displayName = "@mantine/core/TableScrollContainer";
function Vu({ data: e }) {
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    e.caption && /* @__PURE__ */ c.jsx(Ig, { children: e.caption }),
    e.head && /* @__PURE__ */ c.jsx(Tg, { children: /* @__PURE__ */ c.jsx(Sa, { children: e.head.map((t, n) => /* @__PURE__ */ c.jsx(rl, { children: t }, n)) }) }),
    e.body && /* @__PURE__ */ c.jsx(Mg, { children: e.body.map((t, n) => /* @__PURE__ */ c.jsx(Sa, { children: t.map((o, r) => /* @__PURE__ */ c.jsx(Pg, { children: o }, r)) }, n)) }),
    e.foot && /* @__PURE__ */ c.jsx(Ag, { children: /* @__PURE__ */ c.jsx(Sa, { children: e.foot.map((t, n) => /* @__PURE__ */ c.jsx(rl, { children: t }, n)) }) })
  ] });
}
Vu.displayName = "@mantine/core/TableDataRenderer";
const VC = {
  withRowBorders: !0,
  verticalSpacing: 7
}, Lg = Fe((e, { layout: t, captionSide: n, horizontalSpacing: o, verticalSpacing: r, borderColor: s, stripedColor: a, highlightOnHoverColor: i, striped: l, highlightOnHover: u, stickyHeaderOffset: f, stickyHeader: m }) => ({ table: {
  "--table-layout": t,
  "--table-caption-side": n,
  "--table-horizontal-spacing": Dt(o),
  "--table-vertical-spacing": Dt(r),
  "--table-border-color": s ? it(s, e) : void 0,
  "--table-striped-color": l && a ? it(a, e) : void 0,
  "--table-highlight-on-hover-color": u && i ? it(i, e) : void 0,
  "--table-sticky-header-offset": m ? Oe(f) : void 0
} })), pt = ue((e) => {
  const t = Q("Table", VC, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, horizontalSpacing: l, verticalSpacing: u, captionSide: f, stripedColor: m, highlightOnHoverColor: d, striped: h, highlightOnHover: g, withColumnBorders: v, withRowBorders: b, withTableBorder: w, borderColor: C, layout: x, data: j, children: E, stickyHeader: M, stickyHeaderOffset: A, mod: k, tabularNums: L, attributes: P, ...z } = t, F = Pe({
    name: "Table",
    props: t,
    className: o,
    style: r,
    classes: _s,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: P,
    rootSelector: "table",
    vars: i,
    varsResolver: Lg,
    stable: !0
  }), _ = h === !0 ? "odd" : h || void 0, D = f || "bottom", H = p.useMemo(() => ({
    getStyles: F,
    stickyHeader: M,
    striped: _,
    highlightOnHover: g,
    withColumnBorders: v,
    withRowBorders: b,
    captionSide: D
  }), [
    F,
    M,
    _,
    g,
    v,
    b,
    D
  ]);
  return /* @__PURE__ */ c.jsx(zC, {
    value: H,
    children: /* @__PURE__ */ c.jsx(se, {
      component: "table",
      mod: [{
        withTableBorder: w,
        tabularNums: L
      }, k],
      ...F("table"),
      ...z,
      children: E || !!j && /* @__PURE__ */ c.jsx(Vu, { data: j })
    })
  });
});
pt.classes = _s;
pt.varsResolver = Lg;
pt.displayName = "@mantine/core/Table";
pt.Td = Pg;
pt.Th = rl;
pt.Tr = Sa;
pt.Thead = Tg;
pt.Tbody = Mg;
pt.Tfoot = Ag;
pt.Caption = Ig;
pt.ScrollContainer = Fi;
pt.DataRenderer = Vu;
const [HC, Hu] = sn("Tabs component was not found in the tree");
var Bs = {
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
const qu = ue((e) => {
  const t = Q("TabsList", null, e), { children: n, className: o, grow: r, justify: s, classNames: a, styles: i, style: l, mod: u, ...f } = t, m = Hu();
  return /* @__PURE__ */ c.jsx(se, {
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
    ...f,
    children: n
  });
});
qu.classes = Bs;
qu.displayName = "@mantine/core/TabsList";
const Wu = ue((e) => {
  const t = Q("TabsPanel", null, e), { children: n, className: o, value: r, classNames: s, styles: a, style: i, mod: l, keepMounted: u, ...f } = t, m = _l(), d = Hu();
  p.useEffect(() => (d.setMountedPanel(r, !0), () => {
    d.setMountedPanel(r, !1);
  }), [r]);
  const h = d.value === r, g = d.keepMounted || u, v = d.keepMountedMode !== "display-none", b = g && v && m !== "test" ? /* @__PURE__ */ c.jsx(p.Activity, {
    mode: h ? "visible" : "hidden",
    children: n
  }) : g || h ? n : null;
  return /* @__PURE__ */ c.jsx(se, {
    ...d.getStyles("panel", {
      className: o,
      classNames: s,
      styles: a,
      style: [i, h ? void 0 : { display: "none" }],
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
Wu.classes = Bs;
Wu.displayName = "@mantine/core/TabsPanel";
const Uu = ue((e) => {
  const t = Q("TabsTab", null, e), { className: n, children: o, rightSection: r, leftSection: s, value: a, onClick: i, onKeyDown: l, disabled: u, color: f, style: m, classNames: d, styles: h, vars: g, mod: v, tabIndex: b, ...w } = t, C = Cn(), { dir: x } = an(), j = Hu(), E = a === j.value, M = (k) => {
    j.onChange(j.allowTabDeactivation && a === j.value ? null : a), i?.(k);
  }, A = {
    classNames: d,
    styles: h,
    props: t
  };
  return /* @__PURE__ */ c.jsxs(Ot, {
    ...j.getStyles("tab", {
      className: n,
      style: m,
      variant: j.variant,
      ...A
    }),
    disabled: u,
    unstyled: j.unstyled,
    variant: j.variant,
    mod: [{
      active: E,
      disabled: u,
      orientation: j.orientation,
      inverted: j.inverted,
      placement: j.orientation === "vertical" && j.placement
    }, v],
    role: "tab",
    id: j.getTabId(a),
    "aria-selected": E,
    tabIndex: b !== void 0 ? b : E || j.value === null ? 0 : -1,
    "aria-controls": j.mountedPanels.current.has(a) ? j.getPanelId(a) : void 0,
    onClick: M,
    __vars: { "--tabs-color": f ? it(f, C) : void 0 },
    onKeyDown: Ds({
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
Uu.classes = Bs;
Uu.displayName = "@mantine/core/TabsTab";
const Mf = "Tabs.Tab or Tabs.Panel component was rendered with invalid value or without value", qC = {
  keepMounted: !0,
  keepMountedMode: "activity",
  orientation: "horizontal",
  loop: !0,
  activateTabWithKeyboard: !0,
  variant: "default",
  placement: "left"
}, Og = Fe((e, { radius: t, color: n, autoContrast: o }) => ({ root: {
  "--tabs-radius": wt(t),
  "--tabs-color": it(n, e),
  "--tabs-text-color": Ls(o, e) ? Br({
    color: n,
    theme: e,
    autoContrast: o
  }) : void 0
} })), dt = ue((e) => {
  const t = Q("Tabs", qC, e), { defaultValue: n, value: o, onChange: r, orientation: s, children: a, loop: i, id: l, activateTabWithKeyboard: u, allowTabDeactivation: f, variant: m, color: d, radius: h, inverted: g, placement: v, keepMounted: b, keepMountedMode: w, classNames: C, styles: x, unstyled: j, className: E, style: M, vars: A, autoContrast: k, mod: L, attributes: P, ...z } = t, F = Et(l), _ = p.useRef(/* @__PURE__ */ new Set()), D = bw(), H = p.useCallback((O, V) => {
    const B = _.current;
    V && !B.has(O) ? (B.add(O), D()) : !V && B.has(O) && (B.delete(O), D());
  }, []), [I, N] = Ge({
    value: o,
    defaultValue: n,
    finalValue: null,
    onChange: r
  }), T = Pe({
    name: "Tabs",
    props: t,
    classes: Bs,
    className: E,
    style: M,
    classNames: C,
    styles: x,
    unstyled: j,
    attributes: P,
    vars: A,
    varsResolver: Og
  });
  return /* @__PURE__ */ c.jsx(HC, {
    value: {
      placement: v,
      value: I,
      orientation: s,
      id: F,
      loop: i,
      activateTabWithKeyboard: u,
      getTabId: Aa(`${F}-tab`, Mf),
      getPanelId: Aa(`${F}-panel`, Mf),
      onChange: N,
      allowTabDeactivation: f,
      variant: m,
      color: d,
      radius: h,
      inverted: g,
      keepMounted: b,
      keepMountedMode: w,
      unstyled: j,
      getStyles: T,
      mountedPanels: _,
      setMountedPanel: H
    },
    children: /* @__PURE__ */ c.jsx(se, {
      id: F,
      variant: m,
      mod: [{
        orientation: s,
        inverted: s === "horizontal" && g,
        placement: s === "vertical" && v
      }, L],
      ...T("root"),
      ...z,
      children: a
    })
  });
});
dt.classes = Bs;
dt.varsResolver = Og;
dt.displayName = "@mantine/core/Tabs";
dt.Tab = Uu;
dt.Panel = Wu;
dt.List = qu;
const Je = ue((e) => {
  const t = Q([
    "Input",
    "InputWrapper",
    "TextInput"
  ], null, e);
  return /* @__PURE__ */ c.jsx(Ft, {
    component: "input",
    ...t,
    __staticSelector: "TextInput"
  });
});
Je.classes = Ft.classes;
Je.displayName = "@mantine/core/TextInput";
function hs(e, t) {
  for (const n of t) {
    if (n.value === e) return n;
    if (Array.isArray(n.children)) {
      const o = hs(e, n.children);
      if (o) return o;
    }
  }
  return null;
}
function Ba(e, t, n = []) {
  const o = hs(e, t);
  return o ? !Array.isArray(o.children) || o.children.length === 0 ? [o.value] : (o.children.forEach((r) => {
    Array.isArray(r.children) && r.children.length > 0 ? Ba(r.value, t, n) : n.push(r.value);
  }), n) : n;
}
function $g(e) {
  return e.reduce((t, n) => (Array.isArray(n.children) && n.children.length > 0 ? t.push(...$g(n.children)) : t.push(n.value), t), []);
}
function _i(e, t, n = []) {
  const o = [];
  for (const r of e) if (Array.isArray(r.children) && r.children.length > 0) {
    const s = _i(r.children, t, n);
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
function WC(e, t, n) {
  return n.length === 0 ? !1 : n.includes(e) ? !0 : _i(t, n).result.some((o) => o.value === e && o.checked);
}
const UC = Qp(WC);
function KC(e, t, n) {
  return n.length === 0 ? !1 : _i(t, n).result.some((o) => o.value === e && o.indeterminate);
}
const GC = Qp(KC);
function zg(e, t, n, o = {}) {
  return t.forEach((r) => {
    o[r.value] = r.value in e ? e[r.value] : r.value === n, Array.isArray(r.children) && zg(e, r.children, n, o);
  }), o;
}
function XC(e, t, n) {
  if (n) return e;
  const o = [];
  return e.forEach((r) => o.push(...Ba(r, t))), Array.from(new Set(o));
}
function Fg(e) {
  const t = [];
  for (const n of e)
    t.push(n.value), Array.isArray(n.children) && n.children.length > 0 && t.push(...Fg(n.children));
  return t;
}
function _g({ initialSelectedState: e = [], expandedState: t, initialCheckedState: n = [], checkedState: o, initialExpandedState: r = {}, selectedState: s, multiple: a = !1, onNodeCollapse: i, onNodeExpand: l, onCheckedStateChange: u, onSelectedStateChange: f, onExpandedStateChange: m, onLoadChildren: d, checkStrictly: h = !1 } = {}) {
  const [g, v] = p.useState([]), [b, w] = Ge({
    value: t,
    defaultValue: r,
    finalValue: {},
    onChange: m
  }), [C, x] = Ge({
    value: s,
    defaultValue: e,
    finalValue: [],
    onChange: f
  }), [j, E] = Ge({
    value: o,
    defaultValue: n,
    finalValue: [],
    onChange: u
  }), [M, A] = p.useState(null), k = p.useRef(/* @__PURE__ */ new Set()), L = p.useRef(/* @__PURE__ */ new Set()), [P, z] = p.useState([]), [F, _] = p.useState({}), D = p.useCallback((K) => {
    w(zg(b, K, C)), E(XC(j, K, h)), v(K);
  }, [
    C,
    j,
    b,
    h
  ]), H = p.useCallback(async (K) => {
    if (d && !(k.current.has(K) || L.current.has(K))) {
      k.current.add(K), z(Array.from(k.current)), _((U) => {
        if (!(K in U)) return U;
        const J = { ...U };
        return delete J[K], J;
      });
      try {
        await d(K), L.current.add(K);
      } catch (U) {
        const J = U instanceof Error ? U : new Error(String(U));
        _((pe) => ({
          ...pe,
          [K]: J
        }));
      } finally {
        k.current.delete(K), z(Array.from(k.current));
      }
    }
  }, [d]), I = p.useCallback((K) => {
    if (!d) return;
    const U = hs(K, g);
    U && U.hasChildren && !Array.isArray(U.children) && H(K);
  }, [
    d,
    g,
    H
  ]), N = p.useCallback((K) => {
    const U = {
      ...b,
      [K]: !b[K]
    };
    U[K] ? l?.(K) : i?.(K), U[K] && I(K), w(U);
  }, [
    i,
    l,
    b,
    I
  ]), T = p.useCallback((K) => {
    b[K] !== !1 && i?.(K), w({
      ...b,
      [K]: !1
    });
  }, [i, b]), O = p.useCallback((K) => {
    b[K] !== !0 && l?.(K), I(K), w({
      ...b,
      [K]: !0
    });
  }, [
    l,
    b,
    I
  ]), V = p.useCallback(() => {
    const K = { ...b };
    Object.keys(K).forEach((U) => {
      K[U] = !0, I(U);
    }), w(K);
  }, [b, I]), B = p.useCallback(() => {
    const K = { ...b };
    Object.keys(K).forEach((U) => {
      K[U] = !1;
    }), w(K);
  }, [b]), $ = p.useCallback((K) => {
    if (!a)
      return C.includes(K) ? (A(null), []) : (A(K), [K]);
    if (C.includes(K))
      return A(null), C.filter((U) => U !== K);
    A(K), x([...C, K]);
  }, [C]), q = p.useCallback((K) => {
    A(K), x(a ? C.includes(K) ? C : [...C, K] : [K]);
  }, [C]), G = p.useCallback((K) => {
    M === K && A(null), x(C.filter((U) => U !== K));
  }, [C]), X = p.useCallback(() => {
    x([]), A(null);
  }, []), ee = p.useCallback((K) => {
    if (h)
      j.includes(K) || E([...j, K]);
    else {
      const U = Ba(K, g);
      E(Array.from(/* @__PURE__ */ new Set([...j, ...U])));
    }
  }, [
    g,
    j,
    h
  ]), oe = p.useCallback((K) => {
    if (h) E(j.filter((U) => U !== K));
    else {
      const U = Ba(K, g);
      E(j.filter((J) => !U.includes(J)));
    }
  }, [
    g,
    j,
    h
  ]), ne = p.useCallback(() => {
    E(h ? Fg(g) : $g(g));
  }, [g, h]), fe = p.useCallback(() => {
    E([]);
  }, []), Y = p.useCallback(() => h ? j.map((K) => {
    const U = hs(K, g);
    return {
      checked: !0,
      indeterminate: !1,
      value: K,
      hasChildren: U ? Array.isArray(U.children) && U.children.length > 0 || !!U.hasChildren : !1
    };
  }) : _i(g, j).result, [
    h,
    j,
    g
  ]), W = p.useCallback((K) => h ? j.includes(K) : UC(K, g, j), [
    h,
    j,
    g
  ]), ae = p.useCallback((K) => h ? !1 : GC(K, g, j), [
    h,
    j,
    g
  ]), de = p.useCallback((K) => P.includes(K), [P]), be = p.useCallback((K) => F[K] || null, [F]), re = p.useCallback((K) => {
    L.current.delete(K), _((U) => {
      if (!(K in U)) return U;
      const J = { ...U };
      return delete J[K], J;
    });
  }, []);
  return p.useMemo(() => ({
    checkStrictly: h,
    multiple: a,
    expandedState: b,
    selectedState: C,
    checkedState: j,
    anchorNode: M,
    initialize: D,
    toggleExpanded: N,
    collapse: T,
    expand: O,
    expandAllNodes: V,
    collapseAllNodes: B,
    setExpandedState: w,
    checkNode: ee,
    uncheckNode: oe,
    checkAllNodes: ne,
    uncheckAllNodes: fe,
    setCheckedState: E,
    toggleSelected: $,
    select: q,
    deselect: G,
    clearSelected: X,
    setSelectedState: x,
    getCheckedNodes: Y,
    isNodeChecked: W,
    isNodeIndeterminate: ae,
    isNodeLoading: de,
    getNodeLoadError: be,
    loadNode: H,
    invalidateNode: re
  }), [
    h,
    a,
    b,
    C,
    j,
    M,
    D,
    N,
    T,
    O,
    V,
    B,
    w,
    ee,
    oe,
    ne,
    fe,
    E,
    $,
    q,
    G,
    X,
    x,
    Y,
    W,
    ae,
    de,
    be,
    H,
    re
  ]);
}
function YC(e, t, n) {
  const o = hs(t, e);
  if (!o || !o.children) return !1;
  function r(s) {
    for (const a of s)
      if (a.value === n || a.children && r(a.children)) return !0;
    return !1;
  }
  return r(o.children);
}
function JC(e, t, n, o) {
  const r = t.getBoundingClientRect(), s = e.clientY - r.top, a = r.height;
  return n ? o ? s < a * 0.5 ? "before" : "inside" : s < a * 0.25 ? "before" : s > a * 0.75 ? "after" : "inside" : s < a * 0.5 ? "before" : "after";
}
const ZC = {
  elementProps: {},
  dragHandleProps: void 0
};
function QC({ nodeValue: e, hasChildren: t, isExpanded: n, data: o, onDragDrop: r, dragStateRef: s, allowDrop: a, withDragHandle: i }) {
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
        if (!b || b === e || YC(o, b, e)) return;
        const w = v.currentTarget, C = JC(v, w, t, n);
        if (a && !a({
          draggedNode: b,
          targetNode: e,
          position: C
        })) {
          const j = s.current.currentDropTarget;
          j && j !== w && j.removeAttribute("data-drag-over"), w.removeAttribute("data-drag-over"), s.current.currentDropTarget = null;
          return;
        }
        v.preventDefault(), v.stopPropagation(), v.dataTransfer.dropEffect = "move";
        const x = s.current.currentDropTarget;
        x && x !== w && x.removeAttribute("data-drag-over"), w.setAttribute("data-drag-over", C), s.current.currentDropTarget = w;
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
          const x = {
            draggedNode: C,
            targetNode: e,
            position: w
          };
          (!a || a(x)) && r(x);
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
  } : ZC;
}
function Af(e, t, n) {
  if (!e || !t) return [];
  const o = n.indexOf(e), r = n.indexOf(t), s = Math.min(o, r), a = Math.max(o, r);
  return n.slice(s, a + 1);
}
function ek(e, t) {
  for (let n = e; n && n !== t; ) {
    if (n.style.display === "none") return !1;
    n = n.parentElement;
  }
  return !0;
}
function Ku({ node: e, getStyles: t, rootIndex: n, controller: o, expandOnClick: r, selectOnClick: s, isSubtree: a, level: i = 1, renderNode: l, flatValues: u, allowRangeSelection: f, expandOnSpace: m, checkOnSpace: d, keepMounted: h, onDragDrop: g, allowDrop: v, withDragHandle: b, dragStateRef: w, data: C }) {
  const x = p.useRef(null), j = Array.isArray(e.children) && e.children.length > 0, E = !!e.hasChildren && !j, M = j || E, A = o.isNodeLoading(e.value), k = o.getNodeLoadError(e.value), L = o.expandedState[e.value] || !1, P = (e.children || []).map((T) => /* @__PURE__ */ c.jsx(Ku, {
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
    expandOnSpace: m,
    checkOnSpace: d,
    keepMounted: h,
    onDragDrop: g,
    allowDrop: v,
    withDragHandle: b,
    dragStateRef: w,
    data: C
  }, T.value)), { elementProps: z, dragHandleProps: F } = QC({
    nodeValue: e.value,
    hasChildren: M,
    isExpanded: L,
    data: C,
    onDragDrop: g,
    dragStateRef: w,
    allowDrop: v,
    withDragHandle: b
  }), _ = (T) => {
    if (T.nativeEvent.code === "ArrowRight")
      if (T.stopPropagation(), T.preventDefault(), L) {
        const O = T.currentTarget.querySelector("[role=treeitem]");
        O?.setAttribute("data-focus-ring", "true"), O?.focus();
      } else o.expand(e.value);
    if (T.nativeEvent.code === "ArrowLeft") {
      if (T.stopPropagation(), T.preventDefault(), L && M) o.collapse(e.value);
      else if (a) {
        const O = kr(T.currentTarget, "[role=treeitem]");
        O?.setAttribute("data-focus-ring", "true"), O?.focus();
      }
    }
    if (T.nativeEvent.code === "ArrowDown" || T.nativeEvent.code === "ArrowUp") {
      const O = kr(T.currentTarget, "[data-tree-root]");
      if (!O) return;
      T.stopPropagation(), T.preventDefault();
      const V = Array.from(O.querySelectorAll("[role=treeitem]")).filter((G) => ek(G, O)), B = V.indexOf(T.currentTarget);
      if (B === -1) return;
      const $ = T.nativeEvent.code === "ArrowDown" ? B + 1 : B - 1, q = V[$];
      if (q?.setAttribute("data-focus-ring", "true"), q?.focus(), T.shiftKey) {
        const G = V[$];
        G && o.setSelectedState(Af(o.anchorNode, G.dataset.value, u));
      }
    }
    T.nativeEvent.code === "Space" && (m && (T.stopPropagation(), T.preventDefault(), o.toggleExpanded(e.value)), d && (T.stopPropagation(), T.preventDefault(), o.isNodeChecked(e.value) ? o.uncheckNode(e.value) : o.checkNode(e.value)));
  }, D = (T) => {
    T.stopPropagation(), f && T.shiftKey && o.anchorNode ? (o.setSelectedState(Af(o.anchorNode, e.value, u)), x.current?.focus()) : (r && o.toggleExpanded(e.value), s && o.select(e.value), x.current?.focus());
  }, H = o.selectedState.includes(e.value), I = {
    ...t("label"),
    onClick: D,
    "data-selected": H || void 0,
    "data-value": e.value,
    ...z
  }, N = L && A && P.length === 0;
  return /* @__PURE__ */ c.jsxs("li", {
    ...t("node", { style: { "--label-offset": `calc(var(--level-offset) * ${i - 1})` } }),
    role: "treeitem",
    "aria-selected": H,
    "data-value": e.value,
    "data-selected": H || void 0,
    "data-level": i,
    tabIndex: n === 0 ? 0 : -1,
    onKeyDown: _,
    onBlur: (T) => {
      T.currentTarget.contains(T.relatedTarget) || T.currentTarget.removeAttribute("data-focus-ring");
    },
    ref: x,
    children: [
      typeof l == "function" ? l({
        node: e,
        level: i,
        selected: H,
        isRoot: i === 1,
        tree: o,
        expanded: L,
        hasChildren: M,
        isLoading: A,
        loadError: k,
        elementProps: I,
        dragHandleProps: F
      }) : /* @__PURE__ */ c.jsx("div", {
        ...I,
        children: e.label
      }),
      N && /* @__PURE__ */ c.jsx(se, {
        component: "ul",
        role: "group",
        ...t("subtree"),
        "data-level": i,
        children: /* @__PURE__ */ c.jsx("li", {
          ...t("node", { style: { "--label-offset": `calc(var(--level-offset) * ${i})` } }),
          children: /* @__PURE__ */ c.jsx("div", {
            ...t("label"),
            children: /* @__PURE__ */ c.jsx(qp, {
              size: 16,
              style: { marginInlineStart: 4 }
            })
          })
        })
      }),
      h && P.length > 0 ? /* @__PURE__ */ c.jsx(p.Activity, {
        mode: L ? "visible" : "hidden",
        children: /* @__PURE__ */ c.jsx(se, {
          component: "ul",
          role: "group",
          ...t("subtree"),
          "data-level": i,
          children: P
        })
      }) : L && P.length > 0 && /* @__PURE__ */ c.jsx(se, {
        component: "ul",
        role: "group",
        ...t("subtree"),
        "data-level": i,
        children: P
      })
    ]
  });
}
Ku.displayName = "@mantine/core/TreeNode";
var Bg = {
  root: "m_f698e191",
  subtree: "m_75f3ecf",
  node: "m_f6970eb1",
  label: "m_dc283425",
  flatLine: "m_c03b303c",
  flatLineClosing: "m_bf7448d9"
};
function Vg(e) {
  return e.reduce((t, n) => (t.push(n.value), n.children && t.push(...Vg(n.children)), t), []);
}
const tk = {
  expandOnClick: !0,
  allowRangeSelection: !0,
  expandOnSpace: !0
}, Hg = Fe((e, { levelOffset: t }) => ({ root: { "--level-offset": Dt(t) } })), Bi = ue((e) => {
  const t = Q("Tree", tk, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, data: l, expandOnClick: u, tree: f, renderNode: m, selectOnClick: d, clearSelectionOnOutsideClick: h, allowRangeSelection: g, expandOnSpace: v, levelOffset: b, checkOnSpace: w, keepMounted: C, onDragDrop: x, allowDrop: j, withDragHandle: E, withLines: M, attributes: A, ref: k, ...L } = t, P = _g(), z = f || P, F = p.useRef({
    draggedValue: null,
    currentDropTarget: null
  }), _ = Pe({
    name: "Tree",
    classes: Bg,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: A,
    vars: i,
    varsResolver: Hg
  }), D = Wp(() => h && z.clearSelected()), H = ze(k, D), I = p.useMemo(() => Vg(l), [l]);
  p.useEffect(() => {
    z.initialize(l);
  }, [l]);
  const N = l.map((T, O) => /* @__PURE__ */ c.jsx(Ku, {
    node: T,
    getStyles: _,
    rootIndex: O,
    expandOnClick: u,
    selectOnClick: d,
    controller: z,
    renderNode: m,
    flatValues: I,
    allowRangeSelection: g,
    expandOnSpace: v,
    checkOnSpace: w,
    keepMounted: C,
    onDragDrop: x,
    allowDrop: j,
    withDragHandle: E,
    dragStateRef: F,
    data: l
  }, T.value));
  return /* @__PURE__ */ c.jsx(se, {
    component: "ul",
    ref: H,
    ..._("root"),
    ...L,
    role: "tree",
    "aria-multiselectable": z.multiple,
    "data-tree-root": !0,
    "data-with-lines": M || void 0,
    children: N
  });
});
Bi.displayName = "@mantine/core/Tree";
Bi.classes = Bg;
Bi.varsResolver = Hg;
function nk(e) {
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
function qg(e, t) {
  const { created: n = [], changed: o = [], removed: r = [] } = e ?? {}, s = (l) => t ? t.has(l) : !r.includes(l), a = n.find(s) ?? o.find(s), i = a ?? r[0] ?? n[0] ?? o[0];
  return { layerId: i, layerName: i && t?.get(i), canFocus: !!a };
}
function Wg(e, t, n) {
  const { project: o, documentId: r, transaction: s, version: a, actor: i, source: l, recordedAt: u, operation: f } = e, m = nk(f);
  return {
    project: o,
    documentId: r,
    transaction: s,
    version: a,
    actor: i,
    source: l,
    recordedAt: u,
    operation: f,
    kind: m,
    ...qg(e, n),
    canUndo: t && i.kind === "agent" && (m === "applied" || m === "batchApplied")
  };
}
function ok(e, t) {
  return [t, ...e.filter(
    (n) => n.transaction !== t.transaction || n.documentId !== t.documentId || n.project !== t.project
  ).slice(0, 49)];
}
function rk(e, t, n) {
  const o = e.slice().reverse();
  if (t === n) return o;
  const r = [];
  for (const s of n) {
    if (t.includes(s) || o.some((a) => a.project === s.project && a.documentId === s.documentId && a.transaction === s.transaction)) break;
    r.push(s);
  }
  return r.concat(o).slice(0, 50);
}
function sk(e, t, n) {
  const o = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Set();
  return e.map((a) => {
    const i = Wg(a, !o.has(a.project), n?.(a));
    i.projectName = t.get(a.project), o.add(a.project);
    const l = r.get(a.project) ?? /* @__PURE__ */ new Set();
    if (i.layerId && l.has(i.layerId) && (i.canFocus = !1), (a.operation === "undo" || a.operation === "redo") && s.add(a.project), !s.has(a.project)) for (const u of a.removed) l.add(u);
    return r.set(a.project, l), i;
  });
}
function ak(e, t, n, o, r) {
  const s = e.filter((u) => u.project === t && u.documentId === n), a = new Map(s.map((u) => [u.transaction, u])), i = o?.sequence ?? 0, l = s.filter((u) => u.sequence > i).map((u, f) => Wg(u, f === 0, r));
  if (o)
    for (let u = o.entries.length - 1; u >= 0 && l.length < 50; u--) {
      const f = o.entries[u], { transaction: m, position: d, actor: h, kind: g, recordedAt: v, operation: b, outcome: w } = f, C = a.get(m), x = l.length === 0;
      l.push({
        project: t,
        documentId: n,
        transaction: m,
        version: d,
        actor: h,
        kind: g,
        recordedAt: v,
        operation: C?.operation ?? b?.op,
        source: C?.source,
        ...qg(w ?? C, r),
        canUndo: x && o.sequence === void 0 ? void 0 : x && h.kind === "agent" && (g === "applied" || g === "batchApplied")
      });
    }
  return l;
}
function ik(e) {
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
    }, f.onmessage = ({ data: m }) => {
      if (f !== t) return;
      let d;
      try {
        d = JSON.parse(m);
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
function If(e) {
  return !e.includes("'") && !/[\r\n]/.test(e) ? `'${e}'` : JSON.stringify(e);
}
function Ug(e) {
  const t = ["mcp", "--workspace", e.workspace], n = JSON.stringify(
    { mcpServers: { assemblash: { command: e.executable, args: t } } },
    null,
    2
  ), o = [
    "[mcp_servers.assemblash]",
    `command = ${If(e.executable)}`,
    `args = [${t.map(If).join(", ")}]`
  ].join(`
`);
  return [
    { id: "json", title: y("agents.jsonTitle"), hint: y("agents.jsonHint"), text: n },
    { id: "codex", title: y("agents.codexTitle"), hint: y("agents.codexHint"), text: o },
    { id: "url", title: y("agents.urlTitle"), hint: y("agents.urlHint"), text: e.mcpUrl }
  ];
}
async function Kg(e) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(e);
    return;
  }
  const t = document.createElement("textarea");
  t.value = e, t.setAttribute("readonly", ""), t.style.position = "fixed", t.style.opacity = "0", document.body.append(t), t.select();
  const n = document.execCommand("copy");
  if (t.remove(), !n) throw new Error(y("agents.copyRefused"));
}
function ck({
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
  const i = n === null ? [] : Ug(n);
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
        /* @__PURE__ */ c.jsx(To, { align: "center", justify: "between", gap: "3", mb: "md", children: /* @__PURE__ */ c.jsxs("div", { children: [
          /* @__PURE__ */ c.jsx(Z, { component: "p", size: "xs", fw: 600, mb: 4, style: { letterSpacing: "0.08em" }, children: y("agents.protocol") }),
          /* @__PURE__ */ c.jsx(Md, { order: 2, size: "h2", m: 0, children: y("agents.dialogTitle") })
        ] }) }),
        /* @__PURE__ */ c.jsx(Z, { component: "p", size: "sm", c: "dimmed", mb: "sm", children: y("agents.introLocal") }),
        /* @__PURE__ */ c.jsx(Z, { component: "p", size: "sm", c: "dimmed", mb: "md", children: y("agents.introConfig") }),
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
        /* @__PURE__ */ c.jsx(ve, { id: "agents-blocks", gap: "md", children: i.map((l) => /* @__PURE__ */ c.jsxs(ve, { component: "section", className: "agent-block", "data-block": l.id, gap: "xs", children: [
          /* @__PURE__ */ c.jsxs(To, { align: "center", justify: "between", gap: "md", my: "sm", children: [
            /* @__PURE__ */ c.jsx(Md, { order: 3, size: "h4", m: 0, children: l.title }),
            /* @__PURE__ */ c.jsxs(
              ie,
              {
                size: "xs",
                variant: "light",
                className: "agent-copy",
                onClick: () => {
                  Kg(l.text).then(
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
          /* @__PURE__ */ c.jsx(Z, { component: "p", size: "xs", c: "dimmed", mb: "xs", children: l.hint }),
          /* @__PURE__ */ c.jsx("pre", { className: "agents-config", children: /* @__PURE__ */ c.jsx("code", { children: l.text }) })
        ] }, l.id)) }),
        /* @__PURE__ */ c.jsx(To, { justify: "flex-end", gap: "md", mt: "lg", children: /* @__PURE__ */ c.jsx(ie, { id: "agents-done", onClick: () => s(!1), children: y("common.done") }) })
      ]
    }
  );
}
function lk(e) {
  const t = document.createElement("div");
  t.dataset.island = "agents", document.body.append(t);
  const n = { current: null };
  He("agents", t, /* @__PURE__ */ c.jsx(ck, { host: e, controller: n }));
  async function o() {
    try {
      const s = await Na();
      n.current?.(s);
    } catch (s) {
      const a = s instanceof Ze ? s.message : String(s);
      e.say(y("agents.openError", { error: a }), "error");
      return;
    }
  }
  async function r() {
    try {
      const a = Ug(await Na()).find((i) => i.id === "json");
      await Kg(a.text), e.say(y("agents.copied", { title: y("home.mcpConfig") }));
    } catch (s) {
      e.say(y("agents.copyError", { error: String(s) }), "error");
    }
  }
  return { open: o, copyConfig: r };
}
const Gg = [
  { id: "png", label: "PNG", detail: "export.pngDetail", icon: "ph-image" },
  { id: "svg", label: "SVG", detail: "export.svgDetail", icon: "ph-file-svg" },
  { id: "pdf", label: "PDF", detail: "export.pdfDetail", icon: "ph-file-pdf" },
  { id: "jpeg", label: "JPEG", detail: "export.jpegDetail", icon: "ph-file-jpg" },
  { id: "webp", label: "WebP", detail: "export.webpDetail", icon: "ph-file-image" }
];
function uk(e) {
  return e === "jpeg" ? "jpg" : e;
}
const ca = 90;
function Xg(e) {
  const t = e.canvas.bleed;
  return t ? [t.top, t.right, t.bottom, t.left].some((n) => typeof n == "number" && n > 0) : !1;
}
function dk(e, t) {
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
      return e.pageSet && (n.pages = e.pageSet), e.print && Xg(t) && (n.print = !0), n;
    }
  }
}
function fk(e, t, n, o) {
  if (e === "svg")
    return {
      url: Oy(t, Me(n)),
      filename: `${o}.svg`
    };
  const r = uk(e);
  return { url: zc(t, o, r), filename: `${o}.${r}` };
}
const Ec = [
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
function Zr(e, t) {
  const n = e.canvas.width, o = e.canvas.height, r = t.longEdge === null ? 1 : t.longEdge / Math.max(n, o);
  return {
    width: Math.max(1, Math.round(n * r)),
    height: Math.max(1, Math.round(o * r)),
    scale: r
  };
}
const pk = {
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
function Df(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function Co(e, t = "?") {
  return typeof e == "string" && e.length > 0 ? e : t;
}
function Yg(e) {
  const t = pk[e.code];
  if (t) return y(t);
  const n = Df(e.details);
  switch (e.code) {
    case "pageSetNotFound":
      return y("refusals.pageSetNotFound", { set: Co(n.name) });
    case "pageSetMalformed":
      return y("refusals.pageSetMalformed", { set: Co(n.set) });
    case "pageSetMemberMissing": {
      const r = (Array.isArray(n.missing) ? n.missing : []).map((s) => Co(Df(s).name)).join(", ");
      return y("refusals.pageSetMemberMissing", { set: Co(n.set), names: r || "?" });
    }
    case "pageSetLoop": {
      const o = Array.isArray(n.chain) ? n.chain.map((r) => Co(r)) : [];
      return y("refusals.pageSetLoop", { set: o[0] ?? "?", chain: o.join(" → ") || "?" });
    }
    case "pageSetDuplicatePage": {
      const o = (r) => typeof r == "number" ? String(r + 1) : "?";
      return y("refusals.pageSetDuplicatePage", {
        set: Co(n.set),
        project: Co(n.project),
        first: o(n.first),
        second: o(n.second)
      });
    }
    default:
      return null;
  }
}
function Rc(e, t = !1) {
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
function mk(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function Lf(e) {
  return e.trim().toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "assemblash-export";
}
function Of(e) {
  return e < 1024 ? y("export.bytes", { count: Ce(e) }) : e < 1024 * 1024 ? `${Ce(Math.round(e / 102.4) / 10)} KB` : `${Ce(Math.round(e / (1024 * 1024) * 10) / 10)} MB`;
}
function la(e) {
  return Gg.find((t) => t.id === e)?.label ?? e.toUpperCase();
}
function hk(e) {
  return e instanceof Ze ? Yg(e) ?? `${e.message} (${e.code})` : y("errors.unexpected", { message: String(e) });
}
function gk({ host: e, controller: t }) {
  const [n, o] = p.useState("png"), [r, s] = p.useState("8k"), [a, i] = p.useState(ca), [l, u] = p.useState(!1), [f, m] = p.useState(!1), [d, h] = p.useState("assemblash-export"), [g, v] = p.useState(null), [b, w] = p.useState(null), [C, x] = p.useState(!1), [j, E] = p.useState(!1), [M, A] = p.useState(null);
  Te();
  const k = p.useRef(null), L = e.document(), P = e.pageSet(), z = n === "svg", F = L ? Xg(L) : !1, _ = n === "pdf" && f && P !== null, D = Ec.find((B) => B.id === r) ?? Ec[0];
  function H() {
    k.current && URL.revokeObjectURL(k.current), k.current = null, A(null), w(null), v(null);
  }
  function I() {
    const B = e.document();
    if (!B) return y("export.noProject");
    if (_ && P) return y("export.pageSetSummary", { count: Ce(P.count), set: P.set });
    const $ = z ? { width: B.canvas.width, height: B.canvas.height } : Zr(B, D), q = `${Ce($.width)} × ${Ce($.height)}`;
    return n === "svg" ? `${q} ${y("export.svgSummary")}` : n === "png" ? `${q} ${y("export.pngSummary")}` : `${q} ${y("export.rasterSummary", { format: la(n) })}`;
  }
  p.useEffect(() => {
    const B = () => {
      const $ = e.document(), q = e.project();
      if (!$ || !q) {
        e.say(y("export.projectRequired"), "error");
        return;
      }
      H(), h(Lf($.name ?? q)), o("png"), s("8k"), i(ca), u(!1), m(!1), E(!0);
    };
    return t.current = B, window.addEventListener("assemblash:export-open", B), () => {
      window.removeEventListener("assemblash:export-open", B), t.current = null, k.current && URL.revokeObjectURL(k.current);
    };
  }, [t, e]);
  function N(B) {
    B !== n && (H(), o(B), B === "pdf" && s("original"));
  }
  async function T(B) {
    if (B.preventDefault(), !B.currentTarget.reportValidity()) return;
    const $ = e.project(), q = e.document();
    if (!$ || !q) return;
    const G = n, X = G === "svg" ? { width: q.canvas.width, height: q.canvas.height, scale: 1 } : Zr(q, D), ee = Lf(d);
    h(ee);
    const oe = fk(G, $, q, ee), ne = dk({
      format: G,
      quality: a,
      print: l,
      pageSet: _ && P ? P.set : null
    }, q), fe = la(G);
    await e.guard(y("export.openButton"), async () => {
      H(), x(!0);
      try {
        const Y = G === "svg" ? { width: X.width, height: X.height, bytes: 0, pages: void 0 } : await $y($, ee, X.scale, ne), W = await Is(oe.url);
        k.current = URL.createObjectURL(W), A({ url: k.current, filename: oe.filename });
        const ae = G === "svg" ? W.size : Y.bytes;
        Y.pages !== void 0 ? (w(y("export.readyPages", { format: fe, pages: Ce(Y.pages), size: Of(ae) })), e.say(y("export.exportedPages", { pages: Ce(Y.pages), format: fe }))) : (w(`${Ce(Y.width)} × ${Ce(Y.height)} ${y("export.ready", { format: fe, size: Of(ae) })}`), e.say(y("export.exported", { width: Ce(Y.width), height: Ce(Y.height), format: fe })));
      } catch (Y) {
        throw v({ code: Y instanceof Ze ? Y.code : "unexpected", text: hk(Y) }), Y;
      } finally {
        x(!1);
      }
    });
  }
  const O = C ? _ && P ? y("export.pageSetSummary", { count: Ce(P.count), set: P.set }) : y("export.renderingSize", {
    width: Ce(z || !L ? L?.canvas.width ?? 0 : Zr(L, D).width),
    height: Ce(z || !L ? L?.canvas.height ?? 0 : Zr(L, D).height)
  }) : b ?? (g ? "" : I()), V = () => {
    E(!1), H();
  };
  return /* @__PURE__ */ c.jsx(st, { id: "export-dialog", "data-state": j ? "open" : "closed", opened: j, onClose: V, title: null, withCloseButton: !1, centered: !0, size: "lg", withinPortal: !1, keepMounted: !0, children: /* @__PURE__ */ c.jsx("div", { className: "export-mantine-root", children: /* @__PURE__ */ c.jsx("form", { id: "export-form", onSubmit: (B) => {
    T(B);
  }, children: /* @__PURE__ */ c.jsxs(ve, { gap: "md", children: [
    /* @__PURE__ */ c.jsxs(je, { justify: "space-between", align: "flex-start", children: [
      /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsx(Z, { size: "xs", c: "dimmed", children: y("export.eyebrow") }),
        /* @__PURE__ */ c.jsx(Z, { component: "h2", fw: 700, size: "lg", children: y("export.title") })
      ] }),
      /* @__PURE__ */ c.jsx(ie, { type: "button", variant: "subtle", "aria-label": y("common.close"), onClick: V, children: "×" })
    ] }),
    /* @__PURE__ */ c.jsxs(ve, { gap: "xs", children: [
      /* @__PURE__ */ c.jsxs(je, { gap: "xs", role: "group", "aria-label": y("export.presets"), id: "export-presets", children: [
        /* @__PURE__ */ c.jsx(Z, { size: "xs", c: "dimmed", children: y("export.presets") }),
        [
          ["png", "original", y("export.original")],
          ["jpeg", "2k", "2K"],
          ["png", "4k", "4K"],
          ["pdf", "original", y("export.original")]
        ].map(([B, $, q]) => /* @__PURE__ */ c.jsxs(
          ie,
          {
            "data-preset": B + "-" + $,
            type: "button",
            size: "compact-xs",
            disabled: C,
            variant: "light",
            onClick: () => {
              N(B), s($), i(ca), u(!1), m(!1), H();
            },
            children: [
              la(B),
              " · ",
              q
            ]
          },
          B + $
        ))
      ] }),
      /* @__PURE__ */ c.jsx(Z, { fw: 600, children: y("export.format") }),
      /* @__PURE__ */ c.jsx(qo, { id: "export-formats", role: "radiogroup", "aria-label": y("export.format"), cols: { base: 2, xs: 3 }, spacing: "xs", children: Gg.map((B) => /* @__PURE__ */ c.jsx(oo, { component: "button", type: "button", "data-format": B.id, role: "radio", "aria-checked": n === B.id, withBorder: !0, p: "sm", style: Rc(n === B.id), onClick: () => N(B.id), children: /* @__PURE__ */ c.jsxs(ve, { gap: 4, children: [
        /* @__PURE__ */ c.jsxs(je, { gap: "xs", children: [
          /* @__PURE__ */ c.jsx("i", { className: `ph ${B.icon}`, "aria-hidden": "true" }),
          /* @__PURE__ */ c.jsx("b", { children: B.label })
        ] }),
        /* @__PURE__ */ c.jsx(Z, { size: "sm", children: y(B.detail) })
      ] }) }, B.id)) })
    ] }),
    n === "pdf" && P ? /* @__PURE__ */ c.jsxs(ve, { gap: "xs", children: [
      /* @__PURE__ */ c.jsx(Z, { fw: 600, children: y("export.pages") }),
      /* @__PURE__ */ c.jsx(je, { id: "export-pages", role: "radiogroup", "aria-label": y("export.pages"), grow: !0, children: [["this", y("export.pagesThis")], ["set", y("export.pagesSet", { count: Ce(P.count), set: P.set })]].map(([B, $]) => {
        const q = B === "set" === f;
        return /* @__PURE__ */ c.jsx(oo, { component: "button", type: "button", "data-pages": B, role: "radio", "aria-checked": q, withBorder: !0, p: "sm", style: Rc(q), onClick: () => {
          H(), m(B === "set");
        }, children: /* @__PURE__ */ c.jsxs(je, { gap: "xs", children: [
          /* @__PURE__ */ c.jsx("i", { className: `ph ${B === "set" ? "ph-files" : "ph-file"}`, "aria-hidden": "true" }),
          /* @__PURE__ */ c.jsx("b", { children: $ })
        ] }) }, B);
      }) })
    ] }) : null,
    /* @__PURE__ */ c.jsxs(ve, { id: "export-resolution-row", "aria-disabled": z, gap: "xs", children: [
      /* @__PURE__ */ c.jsx(Z, { fw: 600, children: y("export.resolution") }),
      /* @__PURE__ */ c.jsx(je, { id: "export-options", role: "radiogroup", "aria-label": y("export.resolution"), "aria-disabled": z, grow: !0, children: Ec.map((B) => {
        const $ = L ? Zr(L, B) : null;
        return /* @__PURE__ */ c.jsx(oo, { component: "button", type: "button", "data-resolution": B.id, disabled: z, role: "radio", "aria-checked": r === B.id && !z, withBorder: !0, p: "sm", style: Rc(r === B.id && !z, z), onClick: () => {
          s(B.id), H();
        }, children: /* @__PURE__ */ c.jsxs(ve, { gap: 4, children: [
          /* @__PURE__ */ c.jsxs(je, { gap: "xs", children: [
            /* @__PURE__ */ c.jsx("i", { className: `ph ${B.icon}`, "aria-hidden": "true" }),
            /* @__PURE__ */ c.jsx("b", { children: B.id === "original" ? y("export.original") : B.id === "8k" ? y("export.resolution8k") : B.label })
          ] }),
          /* @__PURE__ */ c.jsx(Z, { size: "sm", children: $ ? `${Ce($.width)} × ${Ce($.height)}` : y(B.id === "original" ? "export.documentSize" : `export.longEdge${B.id}`) })
        ] }) }, B.id);
      }) })
    ] }),
    n === "jpeg" ? /* @__PURE__ */ c.jsx(Pr, { id: "export-quality", label: y("export.quality"), description: y("export.qualityHint"), value: a, min: 1, max: 100, step: 1, clampBehavior: "strict", allowDecimal: !1, required: !0, onChange: (B) => {
      H(), i(typeof B == "number" ? B : Number(B) || ca);
    } }) : null,
    n === "pdf" && F ? /* @__PURE__ */ c.jsx(xn, { id: "export-print", label: y("export.print"), description: y("export.printHint"), checked: l, onChange: (B) => {
      H(), u(B.currentTarget.checked);
    } }) : null,
    /* @__PURE__ */ c.jsx(Je, { id: "export-name", label: y("export.fileName"), value: d, onChange: (B) => h(B.currentTarget.value), pattern: "[A-Za-z0-9_-]+", maxLength: 60, required: !0 }),
    /* @__PURE__ */ c.jsx(Z, { id: "export-summary", "aria-live": "polite", fw: 500, children: O }),
    g ? /* @__PURE__ */ c.jsx(Z, { id: "export-error", role: "alert", c: "red", fw: 500, "data-error-code": g.code, children: g.text }) : null,
    /* @__PURE__ */ c.jsxs(je, { justify: "flex-end", children: [
      /* @__PURE__ */ c.jsxs(ie, { id: "export-download", component: "a", href: M?.url ?? "#", download: M?.filename, hidden: !M, variant: "default", children: [
        /* @__PURE__ */ c.jsx("i", { className: "ph ph-download-simple", "aria-hidden": "true" }),
        " ",
        y("common.download")
      ] }),
      /* @__PURE__ */ c.jsx(ie, { id: "export-cancel", type: "button", variant: "default", onClick: V, children: y("common.cancel") }),
      /* @__PURE__ */ c.jsxs(ie, { id: "export-confirm", type: "submit", loading: C, value: "default", children: [
        /* @__PURE__ */ c.jsx("i", { className: `ph ${C ? "ph-circle-notch" : "ph-export"}`, "aria-hidden": "true" }),
        " ",
        C ? y("export.rendering") : y("export.confirm", { format: la(n) })
      ] })
    ] })
  ] }) }) }) });
}
function vk(e) {
  const t = mk("export-dialog-mount"), n = { current: null };
  return He("export", t, /* @__PURE__ */ c.jsx(gk, { host: e, controller: n })), { open: () => {
    n.current ? n.current() : queueMicrotask(() => n.current?.());
  } };
}
function $f(e, t, n) {
  const o = n * Math.PI / 180, r = Math.sin(o), s = Math.cos(o);
  return { x: e * s - t * r, y: e * r + t * s };
}
function Va(e) {
  const t = e.rotation * Math.PI / 180, n = Math.abs(Math.sin(t)), o = Math.abs(Math.cos(t)), r = e.width * o + e.height * n, s = e.width * n + e.height * o, a = e.x + e.width / 2, i = e.y + e.height / 2;
  return {
    x: a - r / 2,
    y: i - s / 2,
    width: r,
    height: s
  };
}
function Gu(e) {
  if (e.length === 0) return { x: 0, y: 0, width: 0, height: 0 };
  const t = e.map(Va), n = Math.min(...t.map((a) => a.x)), o = Math.min(...t.map((a) => a.y)), r = Math.max(...t.map((a) => a.x + a.width)), s = Math.max(...t.map((a) => a.y + a.height));
  return { x: n, y: o, width: r - n, height: s - o };
}
function Jg(e, t) {
  const n = e.width ?? 0, o = e.height ?? 0;
  if (!(n > 0) || !(o > 0)) return { width: 300, height: 200 };
  const r = Math.min(t.width / n, t.height / o, 1);
  return {
    width: Math.max(1, Math.round(n * r)),
    height: Math.max(1, Math.round(o * r))
  };
}
function Zg(e, t, n, o = !1) {
  const r = n.width / (o ? t.width : Math.max(1, t.width)), s = n.height / (o ? t.height : Math.max(1, t.height)), a = n.x + (e.x + e.width / 2 - t.x) * r, i = n.y + (e.y + e.height / 2 - t.y) * s, l = o ? e.width * r : Math.max(1, e.width * r), u = o ? e.height * s : Math.max(1, e.height * s);
  return {
    x: a - l / 2,
    y: i - u / 2,
    width: l,
    height: u
  };
}
function Nc(e) {
  const t = new DataView(new ArrayBuffer(8));
  return t.setFloat64(0, e), t.setBigUint64(0, t.getBigUint64(0) + 1n), t.getFloat64(0);
}
function yk(e, t, n, o, r, s, a = [e]) {
  if (![e.x, e.y, e.width, e.height, t, o, r].every(Number.isFinite)) return null;
  const i = n.includes("e") ? 1 : n.includes("w") ? -1 : 0, l = n.includes("s") ? 1 : n.includes("n") ? -1 : 0, u = $f(o, r, -t), f = i * u.x * (s.centre ? 2 : 1), m = l * u.y * (s.centre ? 2 : 1);
  if (f === 0 && m === 0) return { ...e };
  if (!(e.width > 0 && e.height > 0) || a.length === 0 || a.some((k) => !Number.isFinite(k.width) || !Number.isFinite(k.height) || k.width <= 0 || k.height <= 0)) return null;
  const d = 1 + f / e.width, h = 1 + m / e.height;
  if (![d, h].every(Number.isFinite)) return null;
  const g = Math.max(...a.map((k) => Math.min(1, k.width) / k.width)), v = Math.max(...a.map((k) => Math.min(1, k.height) / k.height));
  let b, w;
  if (s.ratio) {
    const k = i && l ? Math.abs(d - 1) >= Math.abs(h - 1) ? d : h : i ? d : h;
    b = w = Math.max(k, g, v);
  } else
    b = i ? Math.max(d, g) : 1, w = l ? Math.max(h, v) : 1;
  for (let k = 0; k < 4; k += 1) {
    const L = a.some((z) => z.width * b < Math.min(1, z.width)), P = a.some((z) => z.height * w < Math.min(1, z.height));
    if (!L && !P) break;
    s.ratio ? b = w = Nc(b) : (L && (b = Nc(b)), P && (w = Nc(w)));
  }
  if (b === 1 && w === 1) return { ...e };
  const C = e.width * b, x = e.height * w, j = $f(
    s.centre ? 0 : i * (C - e.width) / 2,
    s.centre ? 0 : l * (x - e.height) / 2,
    t
  ), E = {
    x: e.x + e.width / 2 + j.x - C / 2,
    y: e.y + e.height / 2 + j.y - x / 2,
    width: C,
    height: x
  };
  if (t === 0 && (E.x = s.centre || i === 0 ? e.x + (e.width - C) / 2 : i > 0 ? e.x : e.x + e.width - C, E.y = s.centre || l === 0 ? e.y + (e.height - x) / 2 : l > 0 ? e.y : e.y + e.height - x), !Object.values(E).every(Number.isFinite) || C <= 0 || x <= 0) return null;
  const M = E.width / e.width, A = E.height / e.height;
  return a.some((k) => {
    const L = k.width * M, P = k.height * A;
    return !Number.isFinite(L) || !Number.isFinite(P) || L < Math.min(1, k.width) || P < Math.min(1, k.height);
  }) ? null : E;
}
function bk(e, t) {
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
function wk(e, t, n) {
  const o = (e.transform.rotation ?? 0) * Math.PI / 180, r = Math.cos(o), s = Math.sin(o), a = e.transform.flipHorizontal ? -1 : 1, i = e.transform.flipVertical ? -1 : 1, l = (n.width - t.width) / 2, u = (n.height - t.height) / 2, f = n.x - t.x, m = n.y - t.y;
  if (e.type === "text" || e.type === "group") {
    const j = r * a * l - s * i * u, E = s * a * l + r * i * u, M = e.type === "group" && (a < 0 || i < 0), A = [1, 0, 0, 1, f + (M ? 0 : l) - j, m + (M ? 0 : u) - E];
    return A.every(Number.isFinite) ? A : null;
  }
  const d = n.width / t.width, h = n.height / t.height, g = r * r * d + s * s * h, v = r * s * (d - h), b = s * s * d + r * r * h, w = t.x + t.width / 2, C = t.y + t.height / 2, x = [g, v, v, b, n.x + n.width / 2 - g * w - v * C, n.y + n.height / 2 - v * w - b * C];
  return x.every(Number.isFinite) ? x : null;
}
class Qg {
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
function xk(e, t, n, o) {
  let r = null;
  const s = (a) => a === e || a === t;
  return e.addEventListener("pointerdown", (a) => {
    if (r) {
      r();
      return;
    }
    if (!s(a.target) || a.button !== 0 || !a.isPrimary || !n()) return;
    a.preventDefault();
    const i = a.target === t, l = t.getBoundingClientRect(), u = { x: a.clientX, y: a.clientY }, f = new AbortController(), m = { signal: f.signal };
    let d;
    const h = () => {
      f.abort(), d?.remove(), r = null;
    };
    r = h;
    const g = (b) => Math.hypot(b.clientX - u.x, b.clientY - u.y) > 3, v = (b) => {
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
      if (!i || !n()) return h();
      d || (d = document.createElement("div"), d.className = "selection-marquee", t.append(d));
      const w = v(b);
      d.style.left = `${100 * (w.left - l.left) / l.width}%`, d.style.top = `${100 * (w.top - l.top) / l.height}%`, d.style.width = `${100 * (w.right - w.left) / l.width}%`, d.style.height = `${100 * (w.bottom - w.top) / l.height}%`;
    }, m), window.addEventListener("pointerup", (b) => {
      if (b.pointerId !== a.pointerId || (h(), b.button !== 0 || !n())) return;
      if (!d && !g(b)) {
        s(document.elementFromPoint(b.clientX, b.clientY)) && o([], !1);
        return;
      }
      if (!i) return;
      const w = v(b), C = [...t.querySelectorAll(".layer-hitbox")].filter((x) => {
        const j = x.getBoundingClientRect();
        return j.right >= w.left && j.left <= w.right && j.bottom >= w.top && j.top <= w.bottom;
      }).map((x) => x.dataset.id).filter((x) => !!x);
      o(C, a.shiftKey);
    }, m), window.addEventListener("pointercancel", h, m), window.addEventListener("blur", h, m), window.addEventListener("wheel", h, { ...m, capture: !0, passive: !0 }), window.addEventListener("pointerdown", h, { ...m, capture: !0 });
  }), () => r?.();
}
const Pc = ["context.duplicate", "context.lock", "context.unlock", "context.bringForward", "context.sendBackward", "context.delete"];
function Sk({ commands: e, protectedLayer: t }) {
  return Te(), /* @__PURE__ */ c.jsx("div", { role: "group", "aria-label": y("editor.selectionTools"), className: "selection-tools float-surface", children: e.map((n) => {
    const o = t && (n.key === "context.lock" || n.key === "context.unlock"), r = y(o ? "layers.protectedMark" : n.key);
    return /* @__PURE__ */ c.jsx(Ho, { label: r, openDelay: 350, withArrow: !0, children: /* @__PURE__ */ c.jsx(
      gn,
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
function jk(e, t, n) {
  let o = 0;
  const r = () => {
    o = 0;
    const i = t.querySelector(".handle-box")?.getBoundingClientRect(), l = e.firstElementChild;
    if (!i || !l) {
      e.hidden = !0;
      return;
    }
    e.hidden = !1;
    const u = t.getBoundingClientRect(), f = n(), m = u.left + f.left, d = u.left + t.clientWidth - f.right, h = u.top + f.top, g = u.top + t.clientHeight - f.bottom, { width: v, height: b } = l.getBoundingClientRect(), w = i.top - b - 46, C = i.bottom + 14, x = w >= h ? w : C;
    if (i.right <= m || i.left >= d || i.bottom <= h || i.top >= g || v > d - m || x + b > g) {
      e.hidden = !0;
      return;
    }
    const j = Math.max(m, Math.min(d - v, (i.left + i.right - v) / 2));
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
      const u = i.filter((f) => f.kind === "item" && Pc.includes(f.key));
      u.sort((f, m) => Pc.indexOf(f.key) - Pc.indexOf(m.key)), a = He("selection-tools", e, /* @__PURE__ */ c.jsx(Sk, { commands: u, protectedLayer: l })), o || (o = requestAnimationFrame(r));
    }
  };
}
const Ck = 0.1, kk = 8, Ek = [0.125, 0.1768, 0.25, 0.3536, 0.5, 0.7071, 1], Rk = 2048, Nk = 4096, Pk = 32;
function Ha(e) {
  return Number.isFinite(e) ? Math.min(kk, Math.max(Ck, e)) : 1;
}
function Tk(e, t, n = Rk) {
  const o = Math.max(e.width, e.height), r = Ek, s = Number.isFinite(t) && t > 0 ? Math.min(1, t) : 1;
  let a = r.find((i) => i >= s - 1e-9) ?? 1;
  if (Number.isFinite(o) && o > 0 && o * a > n) {
    const i = r.filter((l) => o * l <= n);
    a = i.length > 0 ? i[i.length - 1] : Math.max(1e-4, Math.floor(n / o * 1e4) / 1e4);
  }
  return a;
}
function Mk(e, t) {
  return Number.isFinite(t) && t > e * 1.001;
}
function Ak(e, t, n) {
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
function Ik(e, t, n, o = 0, r = Nk) {
  if (![e.width, e.height, t.x, t.y, t.width, t.height, n].every(Number.isFinite) || e.width <= 0 || e.height <= 0 || t.width <= 0 || t.height <= 0 || n <= 0) return null;
  let s = Math.fround(Math.min(n, Pk));
  const a = Math.min(e.width, t.x + t.width) - Math.max(0, t.x), i = Math.min(e.height, t.y + t.height) - Math.max(0, t.y);
  if (a <= 0 || i <= 0) return null;
  const l = Math.max(a, i) * s;
  if (l > r - 2 && (s = Math.fround(s * ((r - 2) / l))), !(s > 0)) return null;
  const u = (v, b, w) => {
    const C = Math.floor(w * s + 1e-9);
    if (C < 1) return null;
    const x = Math.min(C, Math.max(0, Math.floor(v * s + 1e-9))), j = Math.min(C, Math.max(0, Math.ceil((v + b) * s - 1e-9)));
    if (j <= x) return null;
    const E = Math.max(0, Math.floor((r - (j - x)) / 2)), M = Math.max(0, Math.min(Math.round(o), E));
    return { from: Math.max(0, x - M), to: Math.min(C, j + M) };
  }, f = u(t.x, t.width, e.width), m = u(t.y, t.height, e.height);
  if (!f || !m) return null;
  const d = (v, b, w) => {
    const C = v / s;
    let x = (b - v) / s;
    for (let j = 0; j < 8 && C + x > w; j += 1) x *= 1 - 2 ** -52;
    return C + x > w && (x = Math.max(0, w - C) * (1 - 2 ** -40)), { start: C, length: x };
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
function Dk(e, t, n, o = 0) {
  const r = Math.max(0, t.x), s = Math.max(0, t.y), a = Math.min(n.width, t.x + t.width), i = Math.min(n.height, t.y + t.height);
  return e.x <= r + o && e.y <= s + o && e.x + e.w >= a - o && e.y + e.h >= i - o;
}
function Xu(e, t) {
  const n = e.width >= e.height, o = n ? e.width : e.height, r = Math.max(1, Math.round(o * t)), s = r / o;
  return {
    width: n ? r : e.width * s,
    height: n ? e.height * s : r,
    scale: s
  };
}
function ev(e, t, n, o) {
  const r = Number.isFinite(o) && o > 0 ? o : 1, s = (u) => Math.floor(u * r + 1e-6) / r, a = (u, f, m, d) => {
    const h = Math.max(0, f - m - d), g = Math.max(0, h - Math.max(0, Math.min(n, h / 2))), v = u + m;
    return { before: Math.max(0, s(v + g) - v), after: s(g) };
  }, i = a(e.left, e.width, t.left, t.right), l = a(e.top, e.height, t.top, t.bottom);
  return { left: i.before, right: i.after, top: l.before, bottom: l.after };
}
function Lk(e, t, n, o) {
  const r = (s, a, i, l, u) => {
    const f = s + l;
    return { min: Math.min(f, s + a - u - i), max: f };
  };
  return {
    left: r(e.left, e.width, t.width, n.left + o.left, n.right + o.right),
    top: r(e.top, e.height, t.height, n.top + o.top, n.bottom + o.bottom)
  };
}
function Ok(e) {
  if (typeof e != "string") return !1;
  const t = /^v?(\d+)\.(\d+)\.(\d+)(?![\d.])/.exec(e.trim());
  if (!t) return !1;
  const [n, o, r] = [Number(t[1]), Number(t[2]), Number(t[3])];
  return n !== 1 ? n > 1 : o !== 16 ? o > 16 : r >= 1;
}
function $k(e) {
  const t = [137, 80, 78, 71, 13, 10, 26, 10, 0, 0, 0, 13, 73, 72, 68, 82];
  if (e.length < 24 || t.some((o, r) => e[r] !== o)) return null;
  const n = (o) => (e[o] << 24 | e[o + 1] << 16 | e[o + 2] << 8 | e[o + 3]) >>> 0;
  return { width: n(16), height: n(20) };
}
function zf(e, t) {
  return Math.abs(e.width - t.width) <= 1 && Math.abs(e.height - t.height) <= 1;
}
const zk = "Aa Bb 0123", nr = /* @__PURE__ */ new Map(), sl = /* @__PURE__ */ new WeakMap(), al = /* @__PURE__ */ new WeakSet();
function Fk(e) {
  let t = nr.get(e);
  if (!t && (t = Is(e).catch((n) => {
    throw nr.delete(e), n;
  }), nr.set(e, t), nr.size > 64)) {
    const n = nr.keys().next().value;
    n && nr.delete(n);
  }
  return t;
}
function il(e) {
  for (const t of e.querySelectorAll("img[data-font-specimen]")) {
    const n = sl.get(t);
    n && URL.revokeObjectURL(n), sl.delete(t), al.add(t), t.removeAttribute("src");
  }
}
function _k(e, t, n) {
  const o = window.document.createElement("span");
  o.className = "font-specimen";
  const r = window.document.createElement("img");
  r.className = "font-specimen-image", r.dataset.fontSpecimen = "", r.alt = "", r.setAttribute("aria-hidden", "true");
  const s = window.document.createElement("span");
  s.className = "font-specimen-status", s.hidden = !0, o.append(r, s), e.append(o), Fk(t).then((a) => {
    if (!r.isConnected || al.has(r)) return;
    const i = URL.createObjectURL(a);
    sl.set(r, i), r.src = i, s.hidden = !0;
  }).catch(() => {
    !r.isConnected || al.has(r) || (s.textContent = y(n), s.hidden = !1);
  });
}
function Bk(e) {
  return e.find((t) => t.weight === 400 && t.style === "normal") ?? e.find((t) => t.style === "normal") ?? e[0] ?? null;
}
function tv(e, t, n = zk) {
  _k(e, Fc(t, n), "fonts.previewUnavailable");
}
function nv(e, t) {
  return t.filter((n) => n.family === e).sort((n, o) => n.weight - o.weight);
}
let Vk = 0;
function Hk({ host: e, value: t, disabled: n, label: o, onCommit: r }) {
  const s = p.useMemo(() => ({ initialFamily: t, initialDisabled: n }), []);
  return p.useEffect(() => {
    s.setFamily?.(t), s.setDisabled?.(n);
  }, [s, t, n]), s.label = o, /* @__PURE__ */ c.jsx("span", { className: "font-selector", children: /* @__PURE__ */ c.jsx(ov, { host: e, actions: s, onCommit: r }) });
}
let qk = 0;
function Wk(e, t) {
  const n = e.trim().toLowerCase();
  return n ? t.families.find((o) => o.toLowerCase() === n) ?? null : null;
}
function Uk({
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
      return t && tv(i, t), () => il(i);
  }, [t]), /* @__PURE__ */ c.jsx("li", { ref: a, id: r, "data-family": e, className: n ? "active" : void 0, "aria-selected": o, onMouseDown: s, children: /* @__PURE__ */ c.jsxs(Re.Option, { value: e, active: n, selected: o, children: [
    /* @__PURE__ */ c.jsx("span", { className: "font-selector-family", children: e }),
    /* @__PURE__ */ c.jsx(Z, { component: "span", size: "xs", c: "dimmed", className: "font-selector-faces", children: t ? `${t.style === "italic" ? y("fonts.styleItalic") : y("fonts.styleNormal")} ${Ce(t.weight)}` : y("fonts.facesUnknown") }),
    !t && /* @__PURE__ */ c.jsx("span", { className: "font-specimen-status", children: y("fonts.previewUnavailable") })
  ] }) });
}
function ov({
  host: e,
  onCommit: t,
  actions: n
}) {
  Te();
  const [o, r] = p.useState(n.initialFamily), [s, a] = p.useState(!1), [i, l] = p.useState(n.initialDisabled), [u, f] = p.useState(-1), m = p.useRef(null), d = p.useRef(""), h = p.useMemo(() => `font-selector-options-${++qk}`, []), g = wu({
    loop: !0,
    onDropdownClose: () => f(-1)
  }), v = e.store(), b = o.trim().toLowerCase(), w = b ? v.families.filter((k) => k.toLowerCase().includes(b)) : v.families, C = p.useCallback(() => {
    g.closeDropdown(), f(-1);
  }, [g]), x = p.useCallback((k) => {
    d.current = k, r(k), a(!1), C(), m.current?.blur(), t(k);
  }, [C, t]), j = p.useCallback(() => {
    C();
    const k = m.current?.value.trim() ?? "";
    if (!k || k.toLowerCase() === d.current.toLowerCase()) return;
    const L = Wk(k, e.store());
    if (!L) {
      a(!0);
      return;
    }
    d.current = L, r(L), a(!1), t(L);
  }, [C, e, t]), E = p.useCallback(() => {
    r(m.current?.value ?? ""), a(!1), f(-1), g.openDropdown();
  }, [g]), M = p.useCallback((k) => {
    m.current = k, k && (k.onfocus = () => hn.flushSync(() => E()), k.onblur = j, k.oninput = () => {
      hn.flushSync(() => {
        r(k.value), a(!1), f(-1), g.openDropdown();
      });
    }, k.onkeydown = (L) => hn.flushSync(() => A(L)));
  }, [n, j, E, A]);
  n.setFamily = (k) => {
    d.current = k, r(k), a(!1);
  }, n.setDisabled = (k) => {
    l(k), k && C();
  };
  function A(k) {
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
    u < 0 || document.getElementById(`${h}-${u}`)?.scrollIntoView({ block: "nearest" });
  }, [u, h]), /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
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
              ref: M,
              value: o,
              autoComplete: "off",
              disabled: i,
              role: "combobox",
              "aria-autocomplete": "list",
              "aria-label": n.label ?? y("editor.fontFamily"),
              "aria-expanded": g.dropdownOpened,
              "aria-controls": h,
              "aria-activedescendant": u >= 0 ? `${h}-${u}` : void 0,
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
              "aria-labelledby": `${h}-heading`,
              children: [
                /* @__PURE__ */ c.jsx(Z, { component: "p", size: "xs", fw: 700, c: "dimmed", id: `${h}-heading`, className: "font-selector-heading", "data-i18n": "fonts.selectorHeading", children: y("fonts.selectorHeading") }),
                /* @__PURE__ */ c.jsxs(Re.Options, { id: h, role: "listbox", children: [
                  w.map((k, L) => {
                    const P = nv(k, v.faces);
                    return /* @__PURE__ */ c.jsx(
                      Uk,
                      {
                        id: `${h}-${L}`,
                        family: k,
                        face: Bk(P),
                        active: L === u,
                        selected: L === u,
                        onMouseDown: (z) => {
                          z.preventDefault(), x(k);
                        }
                      },
                      k
                    );
                  }),
                  w.length === 0 && /* @__PURE__ */ c.jsx(Re.Empty, { className: "font-selector-none", children: /* @__PURE__ */ c.jsx(Z, { component: "span", size: "xs", c: "dimmed", "data-i18n": "fonts.noFamilyMatches", children: y("fonts.noFamilyMatches") }) })
                ] })
              ]
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ c.jsx(Z, { component: "p", size: "xs", c: "dimmed", className: "font-selector-message", "data-i18n": "fonts.notInstalled", hidden: !s, children: y("fonts.notInstalled") })
  ] });
}
function Kk(e, t) {
  const n = window.document.createElement("span");
  n.className = "font-selector";
  const o = {
    initialFamily: "",
    initialDisabled: !1
  }, r = He(
    `font-selector-${++Vk}`,
    n,
    /* @__PURE__ */ c.jsx(ov, { host: e, onCommit: t, actions: o })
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
const Ff = "Aa Bb 0123";
function Qr(e) {
  if (e.length <= 1) return e[0] ?? "";
  const t = Vr();
  return new Intl.ListFormat(t === "pseudo" ? "en" : t, {
    style: "long",
    type: "conjunction"
  }).format(e);
}
function _f(e) {
  const t = e / 1048576;
  return t >= 10 ? `${Ce(Math.round(t))} MB` : `${Ce(Math.max(0.1, Math.round(t * 10) / 10))} MB`;
}
const or = /* @__PURE__ */ new Map();
function Gk(e) {
  let t = or.get(e);
  if (!t && (t = Is(e).catch((n) => {
    throw or.delete(e), n;
  }), or.set(e, t), or.size > 64)) {
    const n = or.keys().next().value;
    n && or.delete(n);
  }
  return t;
}
function Bf({
  url: e,
  unavailable: t,
  generation: n
}) {
  const [o, r] = p.useState(""), [s, a] = p.useState(!1);
  return p.useEffect(() => {
    let i = !0, l = "";
    return r(""), a(!1), Gk(e).then((u) => {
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
function Xk({ host: e, controller: t }) {
  const [n, o] = p.useState([]), [r, s] = p.useState([]), [a, i] = p.useState(Ff), [l, u] = p.useState(Ff), [f, m] = p.useState([]), [d, h] = p.useState(null), [g, v] = p.useState(null), [b, w] = p.useState(!1), [C, x] = p.useState(""), [j, E] = p.useState(!1), [M, A] = p.useState(0), [k, L] = p.useState(null), P = Te(), [z, F] = p.useState(!1), _ = p.useRef(n), D = p.useRef(null), H = p.useRef(null), I = p.useRef(void 0);
  _.current = n;
  const N = p.useCallback((W, ae) => {
    _.current = W, o(W), s(ae), e.fontsChanged({ families: W, faces: ae });
  }, [e]), T = p.useCallback(async () => {
    const W = await zy();
    N([...W.families], [...W.faces]);
  }, [N]);
  p.useLayoutEffect(() => (t.reload = T, t.focusInstall = () => D.current?.focus(), t.hasFamilies = () => _.current.length > 0, t.setVisible = F, () => {
    window.clearTimeout(I.current), t.reload = async () => {
    }, t.focusInstall = () => {
    }, t.hasFamilies = () => !1, t.setVisible = () => {
    };
  }), [t, T]);
  const O = p.useRef(null), V = p.useCallback(() => (O.current ??= Cp().then((W) => (h(W), W)).catch((W) => {
    throw O.current = null, W;
  }), O.current), []);
  p.useEffect(() => {
    V().catch(() => h(null));
  }, [V]);
  const B = p.useCallback(async () => {
    try {
      const W = await V(), ae = W.packs.default ?? [], de = W.families.filter((be) => ae.includes(be.family)).reduce((be, re) => be + re.bytes, 0);
      x(ae.length ? y("fonts.defaultPackDescription", { names: Qr(ae), bytes: _f(de) }) : y("fonts.noDefaultPack")), E(!1);
    } catch (W) {
      x(W instanceof Ze ? y("fonts.packDescribeErrorCode", { error: W.message, code: W.code }) : y("fonts.packDescribeError")), E(!0);
    }
  }, [V]);
  p.useEffect(() => {
    n.length || B();
  }, [n.length, B, P]), p.useEffect(() => {
    if (!z || g) return;
    let W = !0;
    return Fy().then((ae) => {
      W && v(ae);
    }).catch(() => {
      W && v({});
    }), () => {
      W = !1;
    };
  }, [z, g]);
  const $ = p.useCallback(async () => {
    e.project() && await e.refresh();
  }, [e]), q = p.useCallback(async () => {
    await e.guard(y("fonts.installFonts"), async () => {
      w(!0), e.say(y("fonts.downloadingDefault"));
      try {
        const W = await jd("default");
        await T(), await $(), e.say(y("fonts.installedFamilies", { names: Qr(W.families) }));
      } finally {
        w(!1);
      }
    });
  }, [e, $, T]), G = b || d !== null && (d.packs.default ?? []).length === 0;
  if (p.useEffect(() => {
    _y({
      description: C,
      error: j,
      disabled: G,
      installing: b,
      install: q
    });
  }, [C, j, G, b, q]), !z) return null;
  const X = (W) => {
    e.guard(y("fonts.installNamedPack", { pack: W }), async () => {
      try {
        await jd(W), await T(), await $(), e.say(y("fonts.installedNamedPack", { pack: W }));
      } finally {
        A((ae) => ae + 1);
      }
    });
  }, ee = (W) => {
    const ae = [...W ?? []];
    H.current && (H.current.value = ""), ae.length && e.guard(y("fonts.importFont"), async () => {
      m([]);
      let de = 0;
      const be = [];
      for (const K of ae)
        try {
          const U = await Vy(K);
          de += 1;
          const J = [...new Set(U.imported.map((pe) => pe.family))];
          be.push(J.length ? `${K.name} → ${Qr(J)}` : y("fonts.importedFile", { file: K.name }));
        } catch (U) {
          be.push(U instanceof Ze ? `${K.name}: ${U.message} (${U.code})` : `${K.name}: ${String(U)}`);
        }
      m(be), await T(), de && await $();
      const re = ae.length - de;
      de ? e.say(St("fonts.importResult", de, {
        refused: re ? St("fonts.refusedCount", re) : ""
      })) : e.say(y("fonts.noneImported", { refused: St("fonts.refusedCount", re) }), "error");
    });
  }, oe = (W) => {
    window.confirm(y("fonts.confirmRemove", { family: W })) && e.guard(y("fonts.removeAction", { family: W }), async () => {
      m([]);
      const ae = await By(W);
      m([St("fonts.removedFiles", ae.removed, { family: W })]), await T(), await $(), e.say(y("fonts.removedFromStore", { family: W }));
    });
  }, ne = (W) => {
    u(W), window.clearTimeout(I.current), I.current = window.setTimeout(() => {
      const ae = W.trim();
      !ae || [...ae].some((de) => /[\u0000-\u001f\u007f]/u.test(de)) || i(ae);
    }, 180);
  }, fe = d ? ["text", "display", "mono", ...Object.keys(d.packs).filter((W) => !["default", "text", "display", "mono"].includes(W)).sort()] : [], Y = n.length === 0;
  return /* @__PURE__ */ c.jsxs(ve, { gap: "md", "data-testid": "font-manager", children: [
    /* @__PURE__ */ c.jsx(se, { id: "font-empty", "data-testid": "font-empty", hidden: !Y, children: /* @__PURE__ */ c.jsxs(ve, { gap: "sm", children: [
      /* @__PURE__ */ c.jsx(Z, { component: "p", size: "sm", children: y("fonts.noneInstalled") }),
      /* @__PURE__ */ c.jsx(Z, { component: "p", className: "font-install-copy", size: "sm", c: "dimmed", children: y("fonts.defaultPackCopy") }),
      /* @__PURE__ */ c.jsx(
        ie,
        {
          id: "install-default",
          "data-testid": "install-default",
          ref: D,
          disabled: G,
          onClick: () => {
            q();
          },
          children: /* @__PURE__ */ c.jsxs(ve, { gap: 2, children: [
            /* @__PURE__ */ c.jsx("span", { id: "install-default-label", children: b ? y("fonts.installingDefault") : y("fonts.installDefaultPack") }),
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
          W && (W.oninput = () => ne(W.value));
        },
        "data-testid": "font-sample",
        label: y("fonts.customSample"),
        "aria-label": y("fonts.customSample"),
        value: l,
        maxLength: 64,
        hidden: Y,
        onChange: (W) => ne(W.currentTarget.value)
      }
    ),
    /* @__PURE__ */ c.jsx("ul", { id: "font-list", "data-testid": "font-list", className: "font-list", hidden: Y, children: n.map((W) => {
      const ae = r.filter((re) => re.family === W), de = ae.map(
        (re) => `${re.style === "italic" ? y("fonts.styleItalic") : y("fonts.styleNormal")} ${Ce(re.weight)}`
      ).join(", "), be = ae.find((re) => re.weight === 400 && re.style === "normal") ?? ae.find((re) => re.style === "normal") ?? ae[0];
      return /* @__PURE__ */ c.jsxs("li", { className: "font-family", "data-family": W, children: [
        /* @__PURE__ */ c.jsxs(je, { className: "font-family-head", justify: "space-between", align: "flex-start", gap: "sm", wrap: "nowrap", children: [
          /* @__PURE__ */ c.jsxs("div", { className: "font-family-text", children: [
            /* @__PURE__ */ c.jsx("strong", { children: W }),
            /* @__PURE__ */ c.jsx("span", { className: "font-faces", children: St("fonts.faceCount", ae.length, { described: de }) })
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
              onClick: () => oe(W),
              children: y("fonts.removeButton")
            }
          )
        ] }),
        be ? /* @__PURE__ */ c.jsx(
          Bf,
          {
            url: Fc(be, a),
            unavailable: "fonts.previewUnavailable",
            generation: M + P
          }
        ) : /* @__PURE__ */ c.jsx("span", { className: "font-specimen-status", children: y("fonts.previewUnavailable") })
      ] }, W);
    }) }),
    /* @__PURE__ */ c.jsx(
      Ae,
      {
        id: "font-pack-section",
        "data-testid": "font-pack-section",
        className: "font-pack-section",
        hidden: fe.length === 0,
        value: k,
        onChange: L,
        keepMounted: !0,
        keepMountedMode: "display-none",
        children: /* @__PURE__ */ c.jsxs(Ae.Item, { value: "packs", children: [
          /* @__PURE__ */ c.jsx(Ae.Control, { children: y("fonts.morePacks") }),
          /* @__PURE__ */ c.jsx(Ae.Panel, { children: /* @__PURE__ */ c.jsx(ve, { id: "font-pack-options", "data-testid": "font-pack-options", className: "font-pack-options", gap: "sm", children: fe.map((W) => {
            const ae = d?.packs[W] ?? [], de = ae.filter((re) => !n.includes(re)), be = d?.families.filter((re) => de.includes(re.family)).reduce((re, K) => re + K.bytes, 0) ?? 0;
            return /* @__PURE__ */ c.jsx(
              ie,
              {
                "data-pack": W,
                "data-testid": `font-pack-${W}`,
                className: "font-pack-button",
                variant: "default",
                disabled: de.length === 0,
                onClick: () => X(W),
                children: /* @__PURE__ */ c.jsxs(ve, { gap: "xs", align: "stretch", children: [
                  /* @__PURE__ */ c.jsx("strong", { children: y("fonts.namedPackTitle", { pack: W }) }),
                  /* @__PURE__ */ c.jsx(Z, { component: "span", size: "xs", c: "dimmed", children: de.length ? y("fonts.namedPackDownload", { names: Qr(ae), bytes: _f(be) }) : y("fonts.namedPackInstalled", { names: Qr(ae) }) }),
                  /* @__PURE__ */ c.jsx(je, { gap: "xs", wrap: "wrap", className: "font-pack-samples", children: ae.map((re) => {
                    const K = r.filter((pe) => pe.family === re).find((pe) => pe.weight === 400 && pe.style === "normal") ?? r.find((pe) => pe.family === re), U = g?.[re], J = K ? Fc(K) : U ? `/catalogue-specimens/${U.src.replace(/^\.\//u, "")}` : null;
                    return /* @__PURE__ */ c.jsxs("span", { className: "font-pack-family", children: [
                      /* @__PURE__ */ c.jsx(Z, { component: "span", size: "xs", fw: 700, className: "font-pack-family-name", children: re }),
                      J ? /* @__PURE__ */ c.jsx(
                        Bf,
                        {
                          url: J,
                          unavailable: K ? "fonts.previewUnavailable" : "fonts.cataloguePreviewUnavailable",
                          generation: M + P
                        }
                      ) : g ? /* @__PURE__ */ c.jsx("span", { className: "font-specimen-status", children: y("fonts.cataloguePreviewUnavailable") }) : null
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
      ie,
      {
        id: "import-font",
        "data-testid": "import-font",
        variant: "default",
        leftSection: /* @__PURE__ */ c.jsx("i", { className: "ph ph-upload-simple", "aria-hidden": "true" }),
        onClick: () => H.current?.click(),
        children: y("fonts.importFile")
      }
    ),
    /* @__PURE__ */ c.jsx(
      "input",
      {
        id: "font-file",
        ref: H,
        type: "file",
        accept: ".ttf,.otf,.ttc,.otc,.woff,.woff2",
        multiple: !0,
        hidden: !0,
        onChange: (W) => ee(W.currentTarget.files)
      }
    ),
    /* @__PURE__ */ c.jsx("div", { id: "font-feedback", "data-testid": "font-feedback", className: "font-feedback", "aria-live": "polite", children: f.map((W, ae) => /* @__PURE__ */ c.jsx("p", { children: W }, `${ae}-${W}`)) })
  ] });
}
function Yk(e, t) {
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
  return He("font-manager", t, /* @__PURE__ */ c.jsx(Xk, { host: e, controller: n })), n;
}
class Jk {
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
const rv = { size: "1080x1080", width: 1080, height: 1080, label: "common.square" }, sv = { size: "1920x1080", width: 1920, height: 1080, label: "common.landscape" }, av = { size: "2480x3508", width: 2480, height: 3508, label: "home.a4" }, iv = { size: "1200x1800", width: 1200, height: 1800, label: "home.poster" }, Zk = [
  { id: "square", label: "home.instagram", preset: rv },
  { id: "slide", label: "home.slide", preset: sv },
  { id: "a4", label: "home.a4", preset: av },
  { id: "poster", label: "home.poster", preset: iv },
  { id: "custom", label: "home.custom", preset: null }
], Vf = [
  rv,
  sv,
  { size: "1080x1350", width: 1080, height: 1350, label: "common.portrait" },
  { size: "1080x1920", width: 1080, height: 1920, label: "common.story" },
  av,
  iv
];
function Qk({
  host: e,
  controller: t
}) {
  const [n, o] = p.useState(!1), [r, s] = p.useState(""), [a, i] = p.useState(1080), [l, u] = p.useState(1080), [f, m] = p.useState("#ffffff"), [d, h] = p.useState("1080x1080"), [g, v] = p.useState(!1);
  Te(), p.useEffect(() => (t.current = (w = Vf[0]) => {
    s(""), i(w?.width ?? 1080), u(w?.height ?? 1080), m("#ffffff"), h(w?.size ?? ""), o(!0);
  }, () => {
    t.current = null;
  }), [t]);
  async function b(w) {
    w.preventDefault();
    const C = r.trim(), x = Number(a), j = Number(l);
    if (!(!C || !Number.isFinite(x) || !Number.isFinite(j)) && !(x <= 0 || j <= 0 || g)) {
      v(!0);
      try {
        await e.create(C, x, j, f) && o(!1);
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
      }, children: /* @__PURE__ */ c.jsxs(ve, { gap: "md", children: [
        /* @__PURE__ */ c.jsx(
          Je,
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
        /* @__PURE__ */ c.jsxs(ve, { gap: "xs", children: [
          /* @__PURE__ */ c.jsx(Z, { fw: 600, children: y("canvas.label") }),
          /* @__PURE__ */ c.jsx(qo, { id: "canvas-presets", cols: { base: 2, sm: 3 }, children: Vf.map((w) => /* @__PURE__ */ c.jsx(
            ie,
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
        /* @__PURE__ */ c.jsxs(je, { grow: !0, align: "start", children: [
          /* @__PURE__ */ c.jsx(
            Pr,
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
            Pr,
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
            zs,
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
        /* @__PURE__ */ c.jsxs(je, { justify: "flex-end", children: [
          /* @__PURE__ */ c.jsx(ie, { id: "new-project-cancel", type: "button", variant: "default", onClick: () => o(!1), children: y("common.cancel") }),
          /* @__PURE__ */ c.jsx(ie, { id: "create-project-confirm", type: "submit", loading: g, children: y("dialogs.createProject") })
        ] })
      ] }) })
    }
  );
}
function eE(e) {
  const t = document.getElementById("new-project-dialog-mount");
  if (!t) throw new Error("missing element #new-project-dialog-mount");
  const n = { current: null };
  return He("project-create", t, /* @__PURE__ */ c.jsx(Qk, { host: e, controller: n })), { open: (o) => n.current?.(o) };
}
function tE({ controller: e }) {
  const [t, n] = p.useState(null), [o, r] = p.useState(!1);
  Te();
  const [s, a] = p.useState(""), i = p.useRef(null), l = p.useRef(null), u = p.useRef(null), f = p.useCallback(() => {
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
  return e.open = d, /* @__PURE__ */ c.jsxs(
    st,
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
        /* @__PURE__ */ c.jsx(Z, { component: "p", size: "xs", fw: 600, mb: "xs", style: { letterSpacing: "0.08em" }, children: y("dialogs.documentSetup") }),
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
                Je,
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
              /* @__PURE__ */ c.jsxs(To, { justify: "flex-end", gap: "sm", mt: "lg", children: [
                /* @__PURE__ */ c.jsx(ie, { type: "button", variant: "default", onClick: f, children: y("common.cancel") }),
                /* @__PURE__ */ c.jsx(ie, { id: "name-dialog-confirm", ref: u, type: "submit", children: t ? y(t.confirmKey) : y("common.save") })
              ] })
            ]
          }
        )
      ]
    }
  );
}
function nE() {
  const e = window.document.createElement("div");
  e.dataset.island = "name-prompt", window.document.body.append(e);
  const t = {};
  He("name-prompt", e, /* @__PURE__ */ c.jsx(tE, { controller: t }));
  const n = t.open;
  if (!n) throw new Error("Mantine name prompt failed to mount");
  return {
    request(o, r, s, a) {
      n({ titleKey: o, labelKey: r, confirmKey: s, submit: a });
    }
  };
}
const oE = {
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
function Hf(e) {
  return e === "qr" ? "data" : "csv";
}
function rE({ controller: e }) {
  Te();
  const [t, n] = p.useState(null), [o, r] = p.useState(!1), [s, a] = p.useState("chart"), [i, l] = p.useState("csv"), [u, f] = p.useState("bar"), [m, d] = p.useState(""), [h, g] = p.useState(null), [v, b] = p.useState(""), [w, C] = p.useState(""), [x, j] = p.useState(null), [E, M] = p.useState(!1), A = p.useCallback(() => {
    r(!1), n(null), j(null), M(!1);
  }, []);
  e.open = (F) => {
    n(F), a(F.kind), l(F.mode === "replace" ? "json" : Hf(F.kind)), f("bar"), d(""), g(null), b(F.spec), C(""), j(null), M(!1), r(!0);
  };
  const k = async () => {
    if (i === "json") {
      let _;
      try {
        _ = JSON.parse(v);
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
    if (!h) throw new Error(y("generated.fileRequired"));
    const F = await h.text();
    return s === "chart" ? { csv: { kind: "chart", chartType: u, text: F, ...m.trim() ? { title: m.trim() } : {} } } : { csv: { kind: "table", text: F } };
  }, L = async (F) => {
    if (F.preventDefault(), !t || E) return;
    j(null);
    let _;
    try {
      _ = await k();
    } catch (D) {
      j(D instanceof Error ? D.message : String(D));
      return;
    }
    M(!0);
    try {
      await t.submit(_), A();
    } catch (D) {
      M(!1), j(D instanceof Error ? D.message : String(D));
    }
  }, P = t?.mode === "replace", z = s === "qr" ? [{ value: "data", label: y("generated.sourceData") }, { value: "json", label: y("generated.sourceJson") }] : [{ value: "csv", label: y("generated.sourceCsv") }, { value: "json", label: y("generated.sourceJson") }];
  return /* @__PURE__ */ c.jsx(
    st,
    {
      id: "generated-dialog",
      "data-state": o ? "open" : "closed",
      opened: o,
      onClose: A,
      title: y(P ? "generated.replaceTitle" : "generated.insertTitle"),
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
      children: /* @__PURE__ */ c.jsx("form", { onSubmit: (F) => {
        L(F);
      }, children: /* @__PURE__ */ c.jsxs(ve, { gap: "sm", children: [
        P ? null : /* @__PURE__ */ c.jsx(
          zo,
          {
            id: "generated-kind",
            fullWidth: !0,
            value: s,
            onChange: (F) => {
              const _ = F;
              a(_), l(Hf(_)), j(null);
            },
            data: ["chart", "table", "qr"].map((F) => ({ value: F, label: y(oE[F]) }))
          }
        ),
        P ? null : /* @__PURE__ */ c.jsx(
          zo,
          {
            id: "generated-source",
            fullWidth: !0,
            size: "xs",
            value: i,
            onChange: (F) => {
              l(F), j(null);
            },
            data: z
          }
        ),
        i === "csv" ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
          /* @__PURE__ */ c.jsx(
            Ri,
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
              mo,
              {
                id: "generated-chart-type",
                label: y("generated.chartType"),
                value: u,
                onChange: (F) => f(F.currentTarget.value),
                data: kp.map((F) => ({ value: F, label: y(cv[F]) }))
              }
            ),
            /* @__PURE__ */ c.jsx(
              Je,
              {
                id: "generated-title",
                label: y("generated.chartTitle"),
                value: m,
                onChange: (F) => d(F.currentTarget.value),
                maxLength: 200
              }
            )
          ] }) : null
        ] }) : null,
        i === "data" ? /* @__PURE__ */ c.jsx(
          Je,
          {
            id: "generated-qr-data",
            label: y("generated.qrData"),
            description: y("generated.qrDataHint"),
            value: w,
            onChange: (F) => C(F.currentTarget.value),
            autoComplete: "off"
          }
        ) : null,
        i === "json" ? /* @__PURE__ */ c.jsx(
          $o,
          {
            id: "generated-spec",
            label: y("generated.specJson"),
            description: y("generated.specJsonHint"),
            value: v,
            onChange: (F) => b(F.currentTarget.value),
            autosize: !0,
            minRows: 8,
            maxRows: 18,
            styles: { input: { fontFamily: "var(--mantine-font-family-monospace)", fontSize: "0.8rem" } }
          }
        ) : null,
        x ? /* @__PURE__ */ c.jsx(bi, { id: "generated-error", color: "red", variant: "light", children: x }) : null,
        /* @__PURE__ */ c.jsxs(To, { justify: "flex-end", gap: "sm", mt: "sm", children: [
          /* @__PURE__ */ c.jsx(ie, { type: "button", variant: "default", onClick: A, children: y("common.cancel") }),
          /* @__PURE__ */ c.jsx(ie, { id: "generated-confirm", type: "submit", loading: E, children: y(P ? "generated.replaceConfirm" : "generated.insertConfirm") })
        ] })
      ] }) })
    }
  );
}
function sE() {
  const e = window.document.createElement("div");
  e.dataset.island = "generated-dialog", window.document.body.append(e);
  const t = {};
  He("generated-dialog", e, /* @__PURE__ */ c.jsx(rE, { controller: t }));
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
let Eo, Tr = { phase: "idle" };
const cl = /* @__PURE__ */ new Set();
let ja = null;
const mn = {
  configure(e) {
    Eo = e;
  },
  subscribe(e) {
    return cl.add(e), () => {
      cl.delete(e);
    };
  },
  snapshot: () => Tr,
  busy: () => Tr.phase !== "idle",
  status(e) {
    Qt({ status: e });
  },
  cancel() {
    ja?.abort();
  }
};
function Qt(e) {
  Tr = { ...Tr, ...e };
  for (const t of cl) t();
}
function lv(e) {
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
async function aE() {
  if (!mn.busy()) {
    Qt({ phase: "checking", error: void 0, note: void 0 });
    try {
      const e = await fa("check");
      Eo.status(e), Qt({ phase: "idle", note: e.newer ? void 0 : "updates.current" });
    } catch (e) {
      Qt({ phase: "idle", error: lv(e) });
    }
  }
}
function uv(e, t, n) {
  const o = t.studio?.restart;
  return !!o && e.requestId === o.requestId && t.current === (o.rolledBack ? e.current : e.target) && e.workspace === n.workspace && e.executable === n.executable && !n.tokenRequired;
}
async function iE(e) {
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
async function cE() {
  const e = Tr.status;
  if (mn.busy() || !e?.studio?.canInstall || !e.newer || !e.latest) return;
  if (Eo.canSave && !Eo.canSave()) {
    Qt({ phase: "idle", error: "updates.saveFailed", note: void 0 });
    return;
  }
  const t = [...crypto.getRandomValues(new Uint8Array(16))].map((r) => r.toString(16).padStart(2, "0")).join(""), n = new AbortController(), o = Eo.failedWrites();
  ja = n, Qt({ phase: "downloading", error: void 0, note: void 0 });
  try {
    const r = await Na(), s = { requestId: t, current: e.current, target: e.latest, workspace: r.workspace, executable: r.executable };
    if ((await fa("install", t, e.latest, n.signal)).phase !== "ready") throw new Error();
    n.signal.throwIfAborted(), ja = null, Qt({ phase: "saving" }), await Eo.save(s, o), Qt({ phase: "restarting" });
    try {
      await fa("restart", t);
    } catch (i) {
      if (i instanceof Ze) throw i;
    }
    if (Qt({ phase: "reconnecting" }), await iE(s)) {
      window.location.reload();
      return;
    }
    Qt({ phase: "idle", error: "updates.reconnectFailed" });
  } catch (r) {
    await fa("cancel", t).catch(() => {
    }), Eo.discard();
    const s = n.signal.aborted;
    Qt({
      phase: "idle",
      error: s ? void 0 : Tr.phase === "saving" ? "updates.saveFailed" : lv(r),
      note: s ? "updates.cancelled" : void 0
    });
  } finally {
    ja = null;
  }
}
function lE(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function uE({ controller: e }) {
  const { status: t, phase: n, error: o, note: r } = p.useSyncExternalStore(mn.subscribe, mn.snapshot), s = t?.studio, a = n !== "idle", { colorScheme: i, setColorScheme: l } = $w(), [u, f] = p.useState(!1), [m, d] = p.useState("settings-agents");
  Te();
  const h = p.useRef(null), g = p.useRef(null), v = p.useRef(null);
  function b(x = "settings-agents", j) {
    d(x), j && (h.current && (h.current.checked = j.follow), g.current && (g.current.value = j.language)), f(!0);
  }
  function w() {
    mn.busy() || f(!1);
  }
  p.useLayoutEffect(() => {
    e.current = { open: b, close: w, isOpen: () => u };
  }), p.useLayoutEffect(() => {
    const x = v.current;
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
  return /* @__PURE__ */ c.jsx(st, { ref: v, id: "settings-dialog", "data-state": u ? "open" : "closed", opened: u, onClose: w, title: null, withCloseButton: !1, centered: !0, size: "xl", withinPortal: !1, keepMounted: !0, keepMountedMode: "display-none", children: /* @__PURE__ */ c.jsx("form", { id: "settings-form", onSubmit: C, children: /* @__PURE__ */ c.jsxs(ve, { gap: "md", children: [
    /* @__PURE__ */ c.jsxs(je, { justify: "space-between", align: "flex-start", children: [
      /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsx(Z, { size: "xs", c: "dimmed", children: y("settings.preferences") }),
        /* @__PURE__ */ c.jsx(Z, { component: "h2", fw: 700, children: y("settings.openButton") })
      ] }),
      /* @__PURE__ */ c.jsx(ie, { id: "settings-close", type: "submit", value: "cancel", variant: "subtle", disabled: a, title: y("common.close"), "aria-label": y("common.close"), children: "×" })
    ] }),
    /* @__PURE__ */ c.jsxs(Ae, { value: m, onChange: (x) => {
      a || d(x);
    }, variant: "separated", keepMounted: !0, keepMountedMode: "display-none", children: [
      /* @__PURE__ */ c.jsxs(Ae.Item, { id: "settings-agents", className: "settings-section", value: "settings-agents", children: [
        /* @__PURE__ */ c.jsx(Ae.Control, { children: /* @__PURE__ */ c.jsxs(je, { gap: "sm", children: [
          /* @__PURE__ */ c.jsx("i", { className: "ph ph-robot", "aria-hidden": "true" }),
          /* @__PURE__ */ c.jsxs(ve, { gap: 0, children: [
            /* @__PURE__ */ c.jsx(Z, { size: "xs", c: "dimmed", children: y("settings.collaboration") }),
            /* @__PURE__ */ c.jsx(Z, { id: "settings-agents-heading", fw: 600, children: y("settings.aiAgents") })
          ] })
        ] }) }),
        /* @__PURE__ */ c.jsx(Ae.Panel, { children: /* @__PURE__ */ c.jsxs(ve, { gap: "sm", children: [
          /* @__PURE__ */ c.jsx(ie, { id: "agents", type: "button", leftSection: /* @__PURE__ */ c.jsx("i", { className: "ph ph-plugs-connected", "aria-hidden": "true" }), children: y("agents.dialogTitle") }),
          /* @__PURE__ */ c.jsx(xn, { id: "setting-follow", ref: h, defaultChecked: !0, label: y("agents.followChanges") }),
          /* @__PURE__ */ c.jsx(Z, { size: "sm", c: "dimmed", children: y("agents.followHint") })
        ] }) })
      ] }),
      /* @__PURE__ */ c.jsxs(Ae.Item, { id: "settings-document", className: "settings-section", value: "settings-document", children: [
        /* @__PURE__ */ c.jsx(Ae.Control, { children: /* @__PURE__ */ c.jsxs(je, { gap: "sm", children: [
          /* @__PURE__ */ c.jsx("i", { className: "ph ph-file", "aria-hidden": "true" }),
          /* @__PURE__ */ c.jsxs(ve, { gap: 0, children: [
            /* @__PURE__ */ c.jsx(Z, { size: "xs", c: "dimmed", children: y("settings.project") }),
            /* @__PURE__ */ c.jsx(Z, { id: "settings-document-heading", fw: 600, children: y("settings.projectActions") })
          ] })
        ] }) }),
        /* @__PURE__ */ c.jsx(Ae.Panel, { children: /* @__PURE__ */ c.jsxs(ve, { gap: "sm", children: [
          /* @__PURE__ */ c.jsx(ie, { id: "rename-project", type: "button", variant: "default", disabled: !0, leftSection: /* @__PURE__ */ c.jsx("i", { className: "ph ph-pencil-simple", "aria-hidden": "true" }), children: y("projects.renameButton") }),
          /* @__PURE__ */ c.jsx(ie, { id: "duplicate-project", type: "button", variant: "default", disabled: !0, leftSection: /* @__PURE__ */ c.jsx("i", { className: "ph ph-copy", "aria-hidden": "true" }), children: y("projects.duplicateButton") }),
          /* @__PURE__ */ c.jsx(ie, { id: "reload", type: "button", variant: "default", disabled: !0, leftSection: /* @__PURE__ */ c.jsx("i", { className: "ph ph-arrows-clockwise", "aria-hidden": "true" }), children: y("projects.reloadButton") }),
          /* @__PURE__ */ c.jsx(ie, { id: "delete-project", type: "button", color: "red", variant: "light", disabled: !0, leftSection: /* @__PURE__ */ c.jsx("i", { className: "ph ph-trash", "aria-hidden": "true" }), children: y("projects.deleteButton") })
        ] }) })
      ] }),
      /* @__PURE__ */ c.jsxs(Ae.Item, { id: "settings-fonts", className: "settings-section", value: "settings-fonts", children: [
        /* @__PURE__ */ c.jsx(Ae.Control, { children: /* @__PURE__ */ c.jsxs(je, { gap: "sm", children: [
          /* @__PURE__ */ c.jsx("i", { className: "ph ph-text-aa", "aria-hidden": "true" }),
          /* @__PURE__ */ c.jsxs(ve, { gap: 0, children: [
            /* @__PURE__ */ c.jsx(Z, { size: "xs", c: "dimmed", children: y("settings.workspace") }),
            /* @__PURE__ */ c.jsx(Z, { id: "settings-fonts-heading", fw: 600, children: y("toolbar.fontsButton") })
          ] })
        ] }) }),
        /* @__PURE__ */ c.jsx(Ae.Panel, { children: /* @__PURE__ */ c.jsxs(ve, { gap: "sm", children: [
          /* @__PURE__ */ c.jsx(Z, { className: "hint", size: "sm", c: "dimmed", children: y("fonts.settingsHint") }),
          /* @__PURE__ */ c.jsx(ie, { id: "settings-fonts-open", type: "button", variant: "default", leftSection: /* @__PURE__ */ c.jsx("i", { className: "ph ph-arrow-square-out", "aria-hidden": "true" }), children: y("fonts.openTools") })
        ] }) })
      ] }),
      /* @__PURE__ */ c.jsxs(Ae.Item, { id: "settings-application", className: "settings-section", value: "settings-application", children: [
        /* @__PURE__ */ c.jsx(Ae.Control, { children: /* @__PURE__ */ c.jsxs(je, { gap: "sm", children: [
          /* @__PURE__ */ c.jsx("i", { className: "ph ph-gear-six", "aria-hidden": "true" }),
          /* @__PURE__ */ c.jsxs(ve, { gap: 0, children: [
            /* @__PURE__ */ c.jsx(Z, { size: "xs", c: "dimmed", children: y("settings.application") }),
            /* @__PURE__ */ c.jsx(Z, { id: "settings-application-heading", fw: 600, children: y("settings.updatesControl") })
          ] })
        ] }) }),
        /* @__PURE__ */ c.jsx(Ae.Panel, { children: /* @__PURE__ */ c.jsxs(ve, { gap: "sm", children: [
          /* @__PURE__ */ c.jsx(mo, { id: "setting-language", ref: g, label: /* @__PURE__ */ c.jsx("span", { "data-i18n": "settings.languageLabel", children: y("settings.languageLabel") }), defaultValue: "en", data: [
            { value: "en", label: y("settings.languageEnglish") },
            { value: "fr", label: y("settings.languageFrench") },
            { value: "de", label: y("settings.languageGerman") }
          ] }),
          /* @__PURE__ */ c.jsx(
            $t.Wrapper,
            {
              id: "setting-appearance-wrapper",
              label: y("settings.appearance"),
              labelElement: "div",
              labelProps: { id: "setting-appearance-label" },
              children: /* @__PURE__ */ c.jsx(
                zo,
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
                    { value: "system", label: y("settings.appearanceSystem") },
                    { value: "light", label: y("settings.appearanceLight") },
                    { value: "dark", label: y("settings.appearanceDark") }
                  ]
                }
              )
            }
          ),
          /* @__PURE__ */ c.jsxs(ve, { id: "setting-program", gap: 2, children: [
            /* @__PURE__ */ c.jsxs(Z, { size: "sm", children: [
              /* @__PURE__ */ c.jsx("span", { "data-i18n": "settings.version", children: y("settings.version") }),
              " ",
              /* @__PURE__ */ c.jsx("code", { id: "setting-version" })
            ] }),
            /* @__PURE__ */ c.jsxs(Z, { size: "sm", children: [
              /* @__PURE__ */ c.jsx("span", { "data-i18n": "settings.executable", children: y("settings.executable") }),
              " ",
              /* @__PURE__ */ c.jsx("code", { id: "setting-executable", style: { wordBreak: "break-all" } })
            ] })
          ] }),
          /* @__PURE__ */ c.jsx(ie, { id: "shutdown", type: "button", color: "red", variant: "light", hidden: !0, leftSection: /* @__PURE__ */ c.jsx("i", { className: "ph ph-power", "aria-hidden": "true" }), children: y("app.stop") })
        ] }) })
      ] }),
      /* @__PURE__ */ c.jsxs(Ae.Item, { id: "settings-updates", className: "settings-section", value: "settings-updates", children: [
        /* @__PURE__ */ c.jsx(Ae.Control, { children: /* @__PURE__ */ c.jsxs(je, { gap: "sm", children: [
          /* @__PURE__ */ c.jsx("i", { className: "ph ph-download-simple", "aria-hidden": "true" }),
          /* @__PURE__ */ c.jsx(Z, { fw: 600, children: y("updates.title") })
        ] }) }),
        /* @__PURE__ */ c.jsx(Ae.Panel, { children: /* @__PURE__ */ c.jsxs(ve, { gap: "sm", "aria-busy": a, children: [
          /* @__PURE__ */ c.jsxs(je, { gap: "lg", children: [
            /* @__PURE__ */ c.jsxs(ve, { gap: 0, children: [
              /* @__PURE__ */ c.jsx(Z, { size: "xs", c: "dimmed", children: y("updates.installed") }),
              /* @__PURE__ */ c.jsx(Z, { fw: 600, id: "update-installed", children: t?.current ?? "—" })
            ] }),
            /* @__PURE__ */ c.jsxs(ve, { gap: 0, children: [
              /* @__PURE__ */ c.jsx(Z, { size: "xs", c: "dimmed", children: y("updates.available") }),
              /* @__PURE__ */ c.jsx(Z, { fw: 600, id: "update-available", children: t?.latest ?? y("updates.unknown") })
            ] }),
            /* @__PURE__ */ c.jsxs(ve, { gap: 0, children: [
              /* @__PURE__ */ c.jsx(Z, { size: "xs", c: "dimmed", children: y("updates.installation") }),
              /* @__PURE__ */ c.jsx(Z, { fw: 600, id: "update-owner", children: s ? y(`updates.owner.${s.owner}`) : y("updates.owner.hosted") })
            ] })
          ] }),
          s?.owner === "managed" && /* @__PURE__ */ c.jsx(Z, { size: "sm", children: y("updates.managed", { manager: s.manager ?? "" }) }),
          s?.owner === "repair" && /* @__PURE__ */ c.jsx(Z, { size: "sm", children: y("updates.repair") }),
          !s && /* @__PURE__ */ c.jsx(Z, { size: "sm", children: y("updates.unavailable") }),
          s?.canInstall && t?.newer && /* @__PURE__ */ c.jsx(Z, { size: "sm", children: y("updates.explain") }),
          /* @__PURE__ */ c.jsxs(je, { gap: "xs", children: [
            /* @__PURE__ */ c.jsx(
              ie,
              {
                id: "update-check-now",
                type: "button",
                variant: "default",
                disabled: !s || a,
                onClick: () => {
                  aE();
                },
                children: y("updates.checkNow")
              }
            ),
            s?.canInstall && t?.newer && /* @__PURE__ */ c.jsx(
              ie,
              {
                id: "update-restart",
                type: "button",
                disabled: a,
                onClick: () => {
                  cE();
                },
                children: y("updates.install")
              }
            ),
            n === "downloading" && /* @__PURE__ */ c.jsx(
              ie,
              {
                type: "button",
                variant: "subtle",
                id: "update-cancel",
                onClick: mn.cancel,
                children: y("common.cancel")
              }
            )
          ] }),
          /* @__PURE__ */ c.jsxs(je, { gap: "xs", "aria-live": "polite", hidden: !a && !o && !r, children: [
            a && /* @__PURE__ */ c.jsx(qp, { size: "xs" }),
            /* @__PURE__ */ c.jsx(Z, { id: "update-note", size: "sm", role: o ? "alert" : "status", c: o ? "red" : void 0, children: a ? y(`updates.phase.${n}`) : o ? y(o) : r ? y(r) : "" })
          ] }),
          /* @__PURE__ */ c.jsx(
            xn,
            {
              id: "setting-update-check",
              disabled: a,
              label: y("updates.dailyCheckSetting"),
              description: y("updates.schedule")
            }
          )
        ] }) })
      ] })
    ] })
  ] }) }) });
}
function dE() {
  const e = lE("settings-dialog-mount"), t = { current: null };
  return He("settings", e, /* @__PURE__ */ c.jsx(uE, { controller: t })), {
    open: (n, o) => t.current?.open(n, o),
    close: () => t.current?.close(),
    isOpen: () => t.current?.isOpen() ?? !1
  };
}
const gs = "assemblash-restart-v1";
function fE(e) {
  const t = JSON.stringify(e);
  if (sessionStorage.setItem(gs, t), sessionStorage.getItem(gs) !== t) throw new Error("could not save the view");
}
function pE() {
  const e = `${gs}.probe`;
  try {
    sessionStorage.setItem(e, "1");
    const t = sessionStorage.getItem(e) === "1";
    return sessionStorage.removeItem(e), t;
  } catch {
    return !1;
  }
}
function dv() {
  try {
    sessionStorage.removeItem(gs);
  } catch {
  }
}
async function mE() {
  try {
    const e = sessionStorage.getItem(gs);
    if (!e) return null;
    const t = JSON.parse(e);
    if (!t.identity || !Array.isArray(t.tabs) || !Array.isArray(t.runs)) return null;
    const [n, o] = await Promise.all([Ep(), Na()]);
    if (!uv(t.identity, n, o)) return null;
    for (const r of t.tabs)
      if (!Array.isArray(r.selection) || !r.selection.every((s) => typeof s == "string") || typeof r.layerQuery != "string" || !["history", "properties", "activity", "layers"].includes(r.activeDock) || r.pan && (!Number.isFinite(r.pan.x) || !Number.isFinite(r.pan.y)) || r.zoom !== null && !Number.isFinite(r.zoom) || r.template && (!Array.isArray(r.template.batch) || !Array.isArray(r.template.values) || !r.template.values.every((s) => Array.isArray(s) && s.every((a) => typeof a == "string")))) return null;
    return { view: t, rolledBack: n.studio?.restart?.rolledBack ?? !1 };
  } catch {
    return null;
  }
}
function hE(e, t) {
  const n = new Set(t), o = e.filter((a) => !n.has(a)), r = e.findIndex((a) => n.has(a)), s = r < 0 ? o.length : e.slice(0, r).filter((a) => !n.has(a)).length;
  return [...o.slice(0, s), ...t, ...o.slice(s)];
}
const Mr = 64;
class gE {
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
    if (this.entries.length >= Mr) throw new RangeError(`at most ${Mr} tabs`);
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
function Yu(e) {
  const t = { projects: [], active: null };
  if (!e || typeof e != "object" || Array.isArray(e)) return t;
  const n = e.projects;
  if (!Array.isArray(n)) return t;
  const o = [];
  for (const s of n)
    if (!(typeof s != "string" || s.length === 0 || o.includes(s)) && (o.push(s), o.length === Mr))
      break;
  const r = e.active;
  return {
    projects: o,
    active: typeof r == "string" && o.includes(r) ? r : o[0] ?? null
  };
}
function vE(e, t) {
  const n = t.trim().toLocaleLowerCase();
  return e.filter((o) => !n || o.toLocaleLowerCase().includes(n));
}
function yE(e, t, n = Mr) {
  if (e.length === 0) return { kind: "empty" };
  const o = e.filter((r) => !t.includes(r));
  return t.length + o.length > n ? { kind: "tooMany", count: e.length, max: n } : { kind: "open", pages: [...e], toOpen: o, order: hE(t, e) };
}
const Tc = {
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
function bE({ host: e, controller: t, boundary: n }) {
  const [o, r] = p.useState({
    projects: [],
    query: "",
    currentProject: null,
    unreadable: []
  }), [s, a] = p.useState(""), i = p.useRef(""), [l, u] = p.useState(y("projects.searchPlaceholder")), [f, m] = p.useState(!1), [d, h] = p.useState(-1), [g, v] = p.useState(t.pageSets), b = Te(), w = p.useRef(null), C = p.useRef(!1), x = p.useRef(void 0), j = p.useRef(o);
  j.current = o, p.useEffect(() => (t.setProjects = (N) => {
    if (j.current = N, r(N), h(-1), !N.query) {
      const T = N.currentProject ? N.projects.find((O) => O.id === N.currentProject) : void 0;
      u(T?.name ?? T?.id ?? (N.projects.length ? y("projects.searchPlaceholder") : y("projects.none")));
    }
  }, t.setCurrentProject = (N) => {
    const T = j.current, O = { ...T, currentProject: N };
    j.current = O, r(O);
    const V = N ? T.projects.find((B) => B.id === N) : void 0;
    u(V?.name ?? V?.id ?? (T.projects.length ? y("projects.searchPlaceholder") : y("projects.none")));
  }, t.setPageSets = (N) => v(N), v(t.pageSets), t.focus = () => w.current?.focus(), t.setOpen = (N) => {
    m((T) => {
      const O = N ?? !T;
      return O && !T && (C.current = !0), O;
    }), N === !1 && h(-1);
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
    const N = o.currentProject ? o.projects.find((T) => T.id === o.currentProject) : void 0;
    u(N?.name ?? N?.id ?? (o.projects.length ? y("projects.searchPlaceholder") : y("projects.none")));
  }, [b]), p.useEffect(() => {
    const N = (T) => {
      (!(T.target instanceof Node) || !n.contains(T.target)) && (m(!1), h(-1));
    };
    return document.addEventListener("pointerdown", N), () => document.removeEventListener("pointerdown", N);
  }, [n]);
  function E(N) {
    m(N), N || h(-1);
  }
  function M(N) {
    const T = { ...j.current, currentProject: N.id };
    j.current = T, r(T), u(N.name ?? N.id), i.current = "", a(""), w.current && (w.current.value = ""), w.current?.blur(), E(!1), e.openProject(N.id);
  }
  function A(N) {
    i.current = N, a(N), window.clearTimeout(x.current), x.current = window.setTimeout(() => e.search(N.trim()), 150);
  }
  function k(N) {
    i.current = "", a(""), w.current && (w.current.value = ""), w.current?.blur(), E(!1), e.openPageSet(N);
  }
  const L = vE(g, s), P = o.projects.length + L.length, z = (N) => N < o.projects.length ? `project-option-${N}` : `page-set-option-${N - o.projects.length}`;
  function F(N) {
    if (f || E(!0), P === 0) return;
    const T = N > 0 ? 0 : P - 1, O = d < 0 ? T : Math.max(0, Math.min(P - 1, d + N));
    h(O), window.requestAnimationFrame(() => {
      document.getElementById(z(O))?.scrollIntoView({ block: "nearest" });
    });
  }
  const _ = s.trim().toLocaleLowerCase(), D = o.unreadable.filter((N) => !_ || N.id.toLocaleLowerCase().includes(_)), H = o.projects.length === 0 && L.length === 0 && D.length === 0 ? o.query ? y("projects.noMatching") : y("projects.none") : "", I = f && d >= 0 && d < P ? z(d) : void 0;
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
        "aria-label": y("projects.searchPlaceholder"),
        "aria-controls": "project-options",
        "aria-expanded": f,
        "aria-autocomplete": "list",
        "aria-activedescendant": I,
        role: "combobox",
        onChange: (N) => A(N.currentTarget.value),
        onFocus: () => E(!0),
        onKeyDown: (N) => {
          if (N.key === "ArrowDown" || N.key === "ArrowUp") {
            N.preventDefault(), F(N.key === "ArrowDown" ? 1 : -1);
            return;
          }
          if (N.key === "Escape") {
            E(!1);
            return;
          }
          if (N.key !== "Enter") return;
          const T = w.current?.value ?? i.current;
          T !== i.current && (i.current = T, a(T));
          const O = d >= o.projects.length ? L[d - o.projects.length] : void 0;
          if (O) {
            N.preventDefault(), k(O);
            return;
          }
          const V = o.projects[d], B = T.trim().toLocaleLowerCase(), q = o.projects.find(
            (G) => G.id.toLocaleLowerCase() === B || (G.name ?? G.id).toLocaleLowerCase() === B
          ) ?? V;
          q && (N.preventDefault(), M(q));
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
        "aria-expanded": f,
        onClick: () => {
          const N = !f;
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
        hidden: !f,
        children: [
          f && o.projects.map((N, T) => /* @__PURE__ */ c.jsxs(
            ie,
            {
              id: `project-option-${T}`,
              className: `project-option${T === d ? " active" : ""}`,
              styles: Tc,
              type: "button",
              variant: "subtle",
              title: N.name ?? N.id,
              "data-project-id": N.id,
              role: "option",
              "aria-selected": N.id === o.currentProject,
              onClick: () => M(N),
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
          f && D.map((N) => /* @__PURE__ */ c.jsxs(
            ie,
            {
              className: "project-option project-option-unreadable",
              styles: Tc,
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
          f && L.length > 0 ? /* @__PURE__ */ c.jsx("p", { className: "project-options-heading", role: "presentation", children: y("pageSets.heading") }) : null,
          f && L.map((N, T) => /* @__PURE__ */ c.jsxs(
            ie,
            {
              id: `page-set-option-${T}`,
              className: `project-option page-set-option${o.projects.length + T === d ? " active" : ""}`,
              styles: Tc,
              type: "button",
              variant: "subtle",
              title: y("pageSets.openLabel", { set: N }),
              "data-page-set": N,
              role: "option",
              "aria-selected": !1,
              onClick: () => k(N),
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
          f && H ? /* @__PURE__ */ c.jsx("p", { className: "project-options-empty", children: H }) : null
        ]
      }
    )
  ] });
}
function wE(e, t) {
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
      bE,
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
function xE(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function qf(e) {
  return e.kind ?? "text";
}
const SE = 384;
function jE({ host: e, projectController: t }) {
  const [n, o] = p.useState([]), [r, s] = p.useState(() => /* @__PURE__ */ new Map()), [a, i] = p.useState([]), [l, u] = p.useState(""), [f, m] = p.useState([]), [d, h] = p.useState(!1), [g, v] = p.useState(!1);
  Te();
  const [b, w] = p.useState(null), C = p.useRef([]), x = p.useRef(d);
  x.current = d;
  const j = p.useRef(null), E = p.useRef(null);
  function M() {
    for (const I of C.current) URL.revokeObjectURL(I);
    C.current = [];
  }
  function A() {
    const I = {};
    for (const N of n) {
      const T = r.get(N.name);
      T && (I[N.name] = T);
    }
    return I;
  }
  function k(I, N) {
    s((T) => new Map(T).set(I, N));
  }
  async function L(I, N) {
    M(), m([]);
    const T = N.previews;
    if (T && T.length === N.variants.length) {
      m(N.variants.map((V, B) => ({ variant: V, url: T[B] ?? "" })));
      return;
    }
    const O = await Promise.all(N.variants.map(async (V) => {
      const B = await Sr(zc(I, V.name));
      return C.current.push(B), { variant: V, url: B };
    }));
    m(O);
  }
  async function P(I) {
    await e.guard(y("templates.downloadButton"), async () => {
      const N = e.project();
      if (!N) return;
      const T = URL.createObjectURL(await Is(zc(N, I))), O = document.createElement("a");
      O.href = T, O.download = `${I}.png`, O.click(), setTimeout(() => URL.revokeObjectURL(T), 1e3);
    });
  }
  async function z(I, N) {
    await e.guard(I, async () => {
      const T = e.project();
      if (!T) return;
      const O = await qy(T, N, 1, SE);
      await L(T, O), e.say(St("templates.renderedCount", O.variants.length, {
        what: I,
        version: Ce(O.templateVersion)
      }));
    });
  }
  async function F(I = null) {
    const N = e.project();
    if (s(/* @__PURE__ */ new Map()), i([]), u(""), M(), m([]), !N) {
      o([]), x.current = !1, h(!1);
      return;
    }
    const T = await Hy(N), O = T.isTemplate ? T.slots : [];
    o(O), x.current = O.length > 0, h(O.length > 0);
    const V = /* @__PURE__ */ new Map();
    for (const B of O)
      qf(B) === "color" && V.set(B.name, "#000000");
    if (I) {
      for (const [B, $] of I.values)
        O.some((q) => q.name === B) && V.set(B, $);
      i([...I.batch]), u(I.variantName);
    }
    s(V);
  }
  p.useLayoutEffect(() => {
    t.current = {
      projectChanged: F,
      draft: () => ({ values: new Map(r), batch: [...a], variantName: l }),
      setOpen: v,
      isVisible: () => x.current
    };
  }), p.useEffect(() => () => {
    t.current = null, M();
  }, [t]);
  async function _(I) {
    const N = I.currentTarget.files?.[0];
    I.currentTarget.value = "", N && await e.guard(y("templates.loadValues"), async () => {
      if (N.name.toLowerCase().endsWith(".csv")) {
        const V = e.project();
        if (!V) return;
        const B = await Wy(V, await N.text());
        i(B), e.say(St("templates.loadedVariants", B.length, { file: N.name }));
        return;
      }
      const T = JSON.parse(await N.text());
      if (!Array.isArray(T)) throw new Error(y("templates.expectedArray"));
      const O = [];
      for (const V of T) {
        const B = V;
        if (typeof B.name != "string") throw new Error(y("templates.missingName"));
        const $ = {};
        for (const [q, G] of Object.entries(B.values ?? {})) $[q] = String(G);
        O.push({ name: B.name, values: $ });
      }
      i(O), e.say(St("templates.loadedVariants", O.length, { file: N.name }));
    });
  }
  async function D(I) {
    const N = I.currentTarget.files?.[0];
    I.currentTarget.value = "";
    const T = b;
    w(null), !(!N || !T) && await e.guard(y("templates.importImage"), async () => {
      const O = e.project();
      if (!O) return;
      const V = await Ll(O, N);
      k(T, V.asset.id), await e.refresh(), s((B) => new Map(B)), e.say(y("templates.importedImage", { file: N.name, slot: T }));
    });
  }
  const H = e.document()?.assets ?? [];
  return /* @__PURE__ */ c.jsxs(ve, { component: "section", id: "templates", className: g ? "templates open" : "templates", hidden: !d, gap: "md", "aria-label": y("templates.drawerLabel"), children: [
    /* @__PURE__ */ c.jsxs(je, { justify: "space-between", align: "flex-start", children: [
      /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsx(Z, { size: "xs", c: "dimmed", children: y("templates.workspace") }),
        /* @__PURE__ */ c.jsx(Z, { component: "h2", fw: 700, children: y("templates.buildVariants") })
      ] }),
      /* @__PURE__ */ c.jsx(ie, { id: "templates-close", type: "button", variant: "subtle", title: y("templates.close"), "aria-label": y("common.close"), children: "×" })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 18rem), 1fr))", gap: "var(--mantine-spacing-md)" }, children: [
      /* @__PURE__ */ c.jsxs(ve, { gap: "sm", children: [
        /* @__PURE__ */ c.jsx(Z, { component: "h3", fw: 600, children: y("templates.fillSlots") }),
        /* @__PURE__ */ c.jsx(ve, { id: "slot-form", gap: "sm", children: n.map((I) => {
          const N = qf(I), T = r.get(I.name) ?? (N === "color" ? "#000000" : "");
          return /* @__PURE__ */ c.jsxs(ve, { gap: 4, "data-slot": I.name, children: [
            N === "image" ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
              /* @__PURE__ */ c.jsx(mr, { label: `${I.name}${I.required ? " *" : ""}`, title: I.description ?? void 0, "data-slot": I.name, value: r.get(I.name) ?? "", onChange: (O) => k(I.name, O ?? ""), data: [{ value: "", label: y(H.length ? "templates.leaveAsIs" : "templates.noImages") }, ...H.map((O) => ({ value: O.id, label: O.path }))] }),
              /* @__PURE__ */ c.jsx(ie, { type: "button", size: "xs", variant: "default", onClick: () => {
                w(I.name), j.current?.click();
              }, children: y("templates.importButton") })
            ] }) : N === "color" ? /* @__PURE__ */ c.jsx(Je, { type: "color", label: `${I.name}${I.required ? " *" : ""}`, title: I.description ?? void 0, "data-slot": I.name, value: T, onChange: (O) => k(I.name, O.currentTarget.value) }) : /* @__PURE__ */ c.jsx(Je, { label: `${I.name}${I.required ? " *" : ""}`, title: I.description ?? void 0, "data-slot": I.name, value: T, onChange: (O) => k(I.name, O.currentTarget.value) }),
            I.description && /* @__PURE__ */ c.jsx(Z, { size: "xs", c: "dimmed", children: I.description })
          ] }, I.name);
        }) }),
        /* @__PURE__ */ c.jsx("input", { ref: j, id: "slot-image-file", type: "file", accept: "image/*,.svg", hidden: !0, onChange: (I) => {
          D(I);
        } }),
        /* @__PURE__ */ c.jsxs(je, { align: "end", wrap: "wrap", children: [
          /* @__PURE__ */ c.jsx(ie, { id: "preview-variant", type: "button", onClick: () => {
            z(y("templates.preview"), [{ name: "preview", values: A() }]);
          }, children: y("templates.preview") }),
          /* @__PURE__ */ c.jsx(Je, { id: "variant-name", label: y("templates.variantName"), value: l, onChange: (I) => u(I.currentTarget.value) }),
          /* @__PURE__ */ c.jsx(ie, { id: "add-variant", type: "button", variant: "default", onClick: () => {
            const I = l.trim();
            if (!I) {
              e.say(y("templates.variantNameRequired"), "error");
              return;
            }
            i((N) => [...N, { name: I, values: A() }]), u(""), e.say(y("templates.addedToBatch", { name: I }));
          }, children: y("templates.addToBatch") })
        ] })
      ] }),
      /* @__PURE__ */ c.jsxs(ve, { gap: "sm", children: [
        /* @__PURE__ */ c.jsx(Z, { component: "h3", fw: 600, children: y("templates.batch") }),
        /* @__PURE__ */ c.jsx(ve, { component: "ol", id: "variant-rows", gap: "xs", m: 0, p: 0, children: a.map((I, N) => /* @__PURE__ */ c.jsx(oo, { component: "li", withBorder: !0, p: "xs", children: /* @__PURE__ */ c.jsxs(je, { justify: "space-between", align: "flex-start", wrap: "nowrap", children: [
          /* @__PURE__ */ c.jsxs(ve, { gap: 2, style: { minWidth: 0 }, children: [
            /* @__PURE__ */ c.jsx(Z, { fw: 600, children: I.name }),
            /* @__PURE__ */ c.jsx(Z, { size: "xs", c: "dimmed", children: Object.entries(I.values).map(([T, O]) => `${T}=${O}`).join("  ") })
          ] }),
          /* @__PURE__ */ c.jsx(ie, { type: "button", size: "xs", variant: "subtle", onClick: () => i((T) => T.filter((O, V) => V !== N)), children: y("templates.removeButton") })
        ] }) }, `${N}-${I.name}`)) }),
        /* @__PURE__ */ c.jsx("input", { ref: E, id: "values-file", type: "file", accept: "application/json,.json,text/csv,.csv", hidden: !0, onChange: (I) => {
          _(I);
        } }),
        /* @__PURE__ */ c.jsxs(je, { wrap: "wrap", children: [
          /* @__PURE__ */ c.jsx(ie, { id: "load-values", type: "button", variant: "default", onClick: () => E.current?.click(), children: y("templates.loadJson") }),
          /* @__PURE__ */ c.jsx(ie, { id: "render-batch", type: "button", disabled: !a.length, onClick: () => {
            z(y("templates.renderBatch"), a);
          }, children: a.length ? St("templates.renderVariants", a.length) : y("templates.renderBatch") }),
          /* @__PURE__ */ c.jsx(ie, { id: "clear-batch", type: "button", variant: "default", disabled: !a.length, onClick: () => i([]), children: y("templates.clear") })
        ] })
      ] }),
      /* @__PURE__ */ c.jsxs(ve, { gap: "sm", children: [
        /* @__PURE__ */ c.jsx(Z, { component: "h3", fw: 600, children: y("templates.renderedVariants") }),
        /* @__PURE__ */ c.jsx("div", { id: "gallery", style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(12rem, 1fr))", gap: "var(--mantine-spacing-sm)" }, children: f.map(({ variant: I, url: N }) => /* @__PURE__ */ c.jsxs(oo, { component: "figure", withBorder: !0, p: "sm", m: 0, children: [
          /* @__PURE__ */ c.jsx("img", { src: N, alt: y("templates.variantAlt", { name: I.name }), decoding: "async", style: { display: "block", width: "100%", height: "auto" } }),
          /* @__PURE__ */ c.jsxs(ve, { component: "figcaption", gap: 4, mt: "sm", children: [
            /* @__PURE__ */ c.jsx(Z, { component: "strong", children: I.name }),
            /* @__PURE__ */ c.jsx(Z, { size: "xs", children: y("templates.bytesSize", { width: Ce(I.width), height: Ce(I.height), bytes: Ce(I.bytes) }) }),
            /* @__PURE__ */ c.jsx(Z, { component: "code", size: "xs", title: I.hash, children: I.hash.replace(/^sha256:/, "").slice(0, 12) }),
            /* @__PURE__ */ c.jsx(ie, { type: "button", variant: "default", size: "xs", onClick: () => {
              P(I.name);
            }, children: y("templates.downloadButton") })
          ] })
        ] }, `${I.name}-${I.hash}`)) })
      ] })
    ] })
  ] });
}
function CE(e) {
  const t = xE("templates-mantine-mount"), n = { current: null };
  return He("templates", t, /* @__PURE__ */ c.jsx(jE, { host: e, projectController: n })), {
    projectChanged: async (o) => {
      await n.current?.projectChanged(o);
    },
    draft: () => n.current?.draft() ?? { values: /* @__PURE__ */ new Map(), batch: [], variantName: "" },
    setOpen: (o) => n.current?.setOpen(o),
    isVisible: () => n.current?.isVisible() ?? !1
  };
}
function Wf(e, t) {
  return !!(e?.group && t?.group && e.group.set === t.group.set);
}
const Mc = "application/x-assemblash-tab";
function kE({ images: e, id: t, revision: n }) {
  const o = p.useRef(null);
  return p.useEffect(() => {
    if (n !== null && o.current)
      return e.watch(o.current, t, `${Uy(t)}?view=tab`);
  }, [e, t, n]), /* @__PURE__ */ c.jsx("span", { className: "project-tab-thumb", "aria-hidden": "true", children: /* @__PURE__ */ c.jsx("img", { ref: o, alt: "", "data-tab-thumbnail": t, draggable: !1 }) });
}
function EE({ host: e, bind: t }) {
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
        const b = g.group, w = !!b && !Wf(n[v - 1], g), C = !!b && !Wf(g, n[v + 1]), x = b ? y("tabs.page", { page: b.page, count: b.count, set: b.set }) : "", j = [g.name, x, g.changed ? y("tabs.changed") : ""].filter(Boolean).join(" — ");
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
              E.dataTransfer.setData(Mc, g.id), E.dataTransfer.effectAllowed = "move";
            },
            onDragOver: (E) => {
              E.dataTransfer.types.includes(Mc) && (E.preventDefault(), E.dataTransfer.dropEffect = "move", s(h(E, v)));
            },
            onDrop: (E) => {
              const M = E.dataTransfer.getData(Mc);
              if (s(null), !M) return;
              E.preventDefault();
              const A = n.findIndex((L) => L.id === M);
              let k = h(E, v);
              A >= 0 && A < k && (k -= 1), e.move(M, k);
            },
            onDragEnd: () => s(null),
            children: [
              w && b ? /* @__PURE__ */ c.jsxs("span", { className: "project-tab-group-label", "data-group-label": b.set, title: y("tabs.groupLabel", { set: b.set }), children: [
                /* @__PURE__ */ c.jsx("i", { className: "ph ph-files", "aria-hidden": "true" }),
                b.set
              ] }) : null,
              /* @__PURE__ */ c.jsxs(
                Ot,
                {
                  className: "project-tab-button",
                  role: "tab",
                  id: `project-tab-${g.id}`,
                  "data-tab-id": g.id,
                  "aria-selected": g.active,
                  tabIndex: g.active || !u && v === 0 ? 0 : -1,
                  title: j,
                  onClick: () => e.activate(g.id),
                  onAuxClick: (E) => d(E, g.id),
                  onMouseDown: (E) => {
                    E.button === 1 && E.preventDefault();
                  },
                  onKeyDown: (E) => m(E, v, g),
                  children: [
                    b && /* @__PURE__ */ c.jsx("span", { className: "project-tab-page", "data-tab-page": b.page, "aria-hidden": "true", children: b.page }),
                    /* @__PURE__ */ c.jsx(kE, { id: g.id, revision: g.revision, images: e.images }),
                    /* @__PURE__ */ c.jsx("span", { className: "project-tab-name", children: g.name }),
                    x ? /* @__PURE__ */ c.jsx("span", { className: "sr-only", children: `, ${x}` }) : null,
                    g.changed ? /* @__PURE__ */ c.jsx("span", { className: "project-tab-marker", "data-tab-marker": g.id, role: "img", "aria-label": y("tabs.changed") }) : null
                  ]
                }
              ),
              /* @__PURE__ */ c.jsx(
                ni,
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
function RE(e, t) {
  let n = [], o = null;
  const r = (s) => {
    o = s, s(n);
  };
  return He("project-tabs", t, /* @__PURE__ */ c.jsx(EE, { host: e, bind: r })), {
    setTabs(s) {
      n = s, o?.(s);
    }
  };
}
const ll = /* @__PURE__ */ new Map();
function Ju(e) {
  const t = ll.get(e);
  if (t !== void 0) return t;
  try {
    return window.localStorage.getItem(e);
  } catch {
    return null;
  }
}
function Zu(e, t) {
  try {
    window.localStorage.setItem(e, t), ll.delete(e);
  } catch {
    ll.set(e, t);
  }
}
const fv = (e) => `assemblash-layout-v1-${e}`, os = (e) => Ju(fv(e)), Gr = (e, t) => Zu(fv(e), t), ul = (e) => e.normalize("NFD").replace(new RegExp("\\p{M}", "gu"), "").toLowerCase();
function NE(e) {
  return e.map((t) => ({
    item: t,
    text: ul(t.label),
    extra: ul(`${t.group} ${t.keywords ?? ""}`)
  }));
}
function Uf(e, t) {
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
function PE(e, t, n = 60) {
  const o = ul(t.trim()).split(/\s+/).filter(Boolean);
  if (!o.length) return e.slice(0, n).map((s) => s.item);
  const r = [];
  for (const { item: s, text: a, extra: i } of e) {
    let l = 0;
    for (const u of o)
      if (l += Math.min(Uf(a, u), 4 + Uf(i, u)), !Number.isFinite(l)) break;
    Number.isFinite(l) && r.push({ item: s, rank: l });
  }
  return r.sort((s, a) => s.rank - a.rank).slice(0, n).map((s) => s.item);
}
function TE(e) {
  return e === "canvas" ? y("shortcuts.canvasOnly") : e === "tabs" ? y("shortcuts.inTabs") : e === "tree" ? y("shortcuts.inTree") : e === "text" ? y("shortcuts.inText") : "";
}
function ME() {
  return /* @__PURE__ */ c.jsxs(ve, { gap: "sm", id: "shortcut-list", children: [
    Rp.map(({ id: e, label: t, bindings: n }) => /* @__PURE__ */ c.jsxs(je, { gap: "xs", justify: "space-between", className: "shortcut-row", children: [
      /* @__PURE__ */ c.jsx(Z, { size: "sm", children: y(t) }),
      /* @__PURE__ */ c.jsx(je, { gap: 4, children: n.map(({ keys: o, scope: r }) => /* @__PURE__ */ c.jsxs("span", { className: "shortcut-binding", children: [
        TE(r),
        " ",
        /* @__PURE__ */ c.jsx(io, { size: "sm", children: Cd(o) })
      ] }, o)) })
    ] }, e)),
    /* @__PURE__ */ c.jsx(Z, { size: "sm", children: y("canvas.resizeHelp") }),
    /* @__PURE__ */ c.jsx(Z, { size: "sm", children: y("properties.scrub") }),
    /* @__PURE__ */ c.jsxs(je, { justify: "space-between", children: [
      /* @__PURE__ */ c.jsx(Z, { size: "sm", children: y("canvas.zoomLabel") }),
      /* @__PURE__ */ c.jsxs(io, { size: "sm", children: [
        Cd("Mod"),
        " + ",
        y("shortcuts.wheel")
      ] })
    ] })
  ] });
}
function AE({ commands: e, choose: t }) {
  const [n, o] = p.useState(""), [r, s] = p.useState(0), a = p.useRef(null), i = p.useMemo(() => NE(e), [e]), l = p.useMemo(() => PE(i, n), [i, n]);
  return p.useLayoutEffect(() => {
    a.current?.children[r]?.scrollIntoView({ block: "nearest" });
  }, [r, l]), /* @__PURE__ */ c.jsxs(ve, { gap: "sm", children: [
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
        "aria-label": y("commands.title"),
        placeholder: y("commands.placeholder"),
        leftSection: /* @__PURE__ */ c.jsx("i", { className: "ph ph-magnifying-glass", "aria-hidden": "true" }),
        onChange: (u) => {
          o(u.currentTarget.value), s(0);
        },
        onKeyDown: (u) => {
          u.nativeEvent.isComposing || !l.length || (u.key === "ArrowUp" || u.key === "ArrowDown" ? (u.preventDefault(), s((r + (u.key === "ArrowUp" ? -1 : 1) + l.length) % l.length)) : u.key === "Enter" && l[r] && (u.preventDefault(), t(l[r])));
        }
      }
    ),
    /* @__PURE__ */ c.jsx("div", { id: "command-results", ref: a, role: "listbox", "aria-label": y("commands.title"), children: l.map((u, f) => /* @__PURE__ */ c.jsxs(
      Ot,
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
          u.hint && /* @__PURE__ */ c.jsx(io, { size: "xs", children: u.hint })
        ]
      },
      u.id
    )) }),
    !l.length && /* @__PURE__ */ c.jsx(Z, { role: "status", size: "sm", c: "dimmed", children: y("commands.empty") }),
    /* @__PURE__ */ c.jsxs(je, { gap: "xs", justify: "flex-end", children: [
      /* @__PURE__ */ c.jsx(io, { children: "↵" }),
      /* @__PURE__ */ c.jsx(Z, { size: "xs", c: "dimmed", children: y("commands.choose") }),
      /* @__PURE__ */ c.jsx(io, { children: "Esc" }),
      /* @__PURE__ */ c.jsx(Z, { size: "xs", c: "dimmed", children: y("common.close") })
    ] })
  ] });
}
function IE(e) {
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
        title: y(r === "shortcuts" ? "shortcuts.title" : "commands.title"),
        closeButtonProps: { "aria-label": y("common.close") },
        children: r === "shortcuts" ? /* @__PURE__ */ c.jsx(ME, {}) : r && /* @__PURE__ */ c.jsx(AE, { commands: r, choose: (i) => {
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
const vs = (e) => /* @__PURE__ */ c.jsx("i", { className: `ph ph-${e}`, "aria-hidden": "true" }), Kf = {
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
function pv({ kind: e, operation: t }) {
  return e === "undone" ? y("activity.undone") : e === "redone" ? y("activity.redone") : e === "batchApplied" ? y("activity.batch") : t && Object.hasOwn(Kf, t) ? y(Kf[t]) : y("activity.changed");
}
function mv(e) {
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
function DE() {
  Te();
  const e = Np("agents");
  return e.length === 0 ? null : /* @__PURE__ */ c.jsxs("section", { className: "activity-presence", children: [
    /* @__PURE__ */ c.jsx("strong", { children: St("agents.connected", e.length) }),
    /* @__PURE__ */ c.jsx("ul", { children: e.map(({ name: t, tool: n }, o) => /* @__PURE__ */ c.jsxs("li", { children: [
      vs(n ? "pulse" : "robot"),
      /* @__PURE__ */ c.jsx("bdi", { title: t, children: t || y("activity.agent") }),
      n && /* @__PURE__ */ c.jsx("bdi", { className: "activity-tool", title: n, children: n })
    ] }, o)) })
  ] });
}
function hv(e) {
  const t = e === "pseudo" ? "en" : e;
  return {
    short: new Intl.DateTimeFormat(t, { timeStyle: "medium" }),
    full: new Intl.DateTimeFormat(t, { dateStyle: "medium", timeStyle: "medium" })
  };
}
const LE = p.memo(function({ entry: t, workspace: n, dates: o, onAction: r }) {
  Te();
  const s = p.useId(), a = t.source === "cli" ? "cli" : t.actor.kind, i = mv(a), l = a === "human" && t.actor.detail === "reference UI" ? null : t.actor.detail, u = t.recordedAt ? new Date(t.recordedAt) : null, f = t.layerName || t.layerId, m = t.actor.kind === "agent" && (t.kind === "applied" || t.kind === "batchApplied"), d = f && y("activity.focus", { layer: f });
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
        /* @__PURE__ */ c.jsx("strong", { className: "activity-operation", children: pv(t) }),
        t.layerId && d && /* @__PURE__ */ c.jsx(
          ie,
          {
            className: "activity-focus",
            type: "button",
            size: "compact-xs",
            color: "gray",
            variant: "subtle",
            title: t.canFocus ? d : y("activity.layerMissing"),
            "aria-label": d,
            disabled: !t.canFocus,
            leftSection: vs("crosshair"),
            onClick: () => {
              r?.(), kd().focus(t);
            },
            children: /* @__PURE__ */ c.jsx("bdi", { children: f })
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
              leftSection: vs("arrow-counter-clockwise"),
              onClick: () => {
                r?.(), kd().undo(t);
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
function gv({ scope: e, onAction: t }) {
  Te();
  const n = Np(e), o = Vr(), r = p.useMemo(() => hv(o), [o]);
  return /* @__PURE__ */ c.jsxs("div", { className: "activity-view", children: [
    /* @__PURE__ */ c.jsx(DE, {}),
    n.length === 0 ? /* @__PURE__ */ c.jsxs("p", { className: "activity-empty", children: [
      vs("pulse"),
      y(e === "workspace" ? "activity.emptyWorkspace" : "activity.emptyProject")
    ] }) : /* @__PURE__ */ c.jsx("ol", { className: "activity-feed", "aria-label": y(e === "workspace" ? "activity.workspace" : "activity.tab"), children: n.map((s) => /* @__PURE__ */ c.jsx(
      LE,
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
function OE() {
  Te();
  const [e, t] = p.useState(!1), n = p.useCallback(() => t(!1), []);
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx(
      ie,
      {
        id: "home-activity-toggle",
        type: "button",
        variant: "default",
        leftSection: vs("pulse"),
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
        children: e && /* @__PURE__ */ c.jsx("div", { id: "home-activity", children: /* @__PURE__ */ c.jsx(gv, { scope: "workspace", onAction: n }) })
      }
    )
  ] });
}
const co = (e) => /* @__PURE__ */ c.jsx("i", { className: `ph ${e}`, "aria-hidden": "true" });
function ys(e) {
  return e.name ?? (e.type === "text" ? e.text : e.type) ?? e.type;
}
function $E(e) {
  return e.type === "shape" ? { rect: "ph-square", ellipse: "ph-circle", line: "ph-line-segment", path: "ph-bezier-curve" }[Ol(e) ?? ""] ?? "ph-shapes" : { text: "ph-text-t", image: "ph-image", svg: "ph-pen-nib", group: "ph-stack" }[e.type] ?? "ph-square";
}
function zE({ layer: e, offset: t, source: n }) {
  const o = p.useRef(null), r = p.useRef(n);
  r.current = n;
  const s = n && Ky(e) ? Gy(e, n, t) : null, [a, i] = p.useState(!1), [l, u] = p.useState(() => s ? Ed(s) : null);
  return p.useEffect(() => {
    if (!o.current || typeof IntersectionObserver > "u") return;
    const f = new IntersectionObserver((m) => i(m.some((d) => d.isIntersecting)));
    return f.observe(o.current), () => f.disconnect();
  }, []), p.useEffect(() => {
    if (!s) {
      u(null);
      return;
    }
    const f = Ed(s);
    if (f) {
      u(f);
      return;
    }
    if (!a) return;
    const m = n.project;
    return Xy(m, s, () => {
      const d = r.current;
      return d && d.project === m ? Yy(e, d, t) : null;
    }, u);
  }, [s, a]), /* @__PURE__ */ c.jsxs(se, { ref: o, className: "layer-icon", "data-thumbnail": l ? "" : void 0, children: [
    co($E(e)),
    l ? /* @__PURE__ */ c.jsx("img", { className: "layer-thumb", src: l, alt: "", draggable: !1 }) : null
  ] });
}
function ua({ name: e, label: t }) {
  return /* @__PURE__ */ c.jsx("span", { className: "layer-mark", role: "img", title: y(t), "aria-label": y(t), children: co(e) });
}
function FE({ layer: e, finish: t }) {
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
      defaultValue: ys(e),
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
function _E({ layer: e, depth: t, parent: n, offset: o, inheritedGuard: r, snapshot: s, commands: a, elementProps: i, renaming: l, startRename: u, finishRename: f, expanded: m, hasChildren: d, toggleExpanded: h }) {
  const [g, v] = p.useState(!1), [b, w] = p.useState(!1), C = p.useRef(null);
  p.useEffect(() => () => {
    C.current && clearTimeout(C.current.timer);
  }, []);
  const x = s.selectedIds.includes(e.id), j = !r && us(e), E = r || !!Pa(e), M = !r && !e.protected && !e.readOnly, A = (L, P) => {
    x || a.select(e.id, !1), a.contextMenu?.(e.id, L, P);
  }, k = () => {
    C.current && clearTimeout(C.current.timer);
  };
  return /* @__PURE__ */ c.jsx(
    se,
    {
      ...i,
      className: `${i.className} layer${x ? " selected" : ""}${E ? " guarded" : ""}${e.visible === !1 ? " hidden-layer" : ""}${g ? " dragging" : ""}${b ? " drop-target" : ""}`,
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
        L.preventDefault(), A(L.clientX, L.clientY);
      },
      onPointerDown: (L) => {
        if (L.pointerType !== "touch" || !a.contextMenu) return;
        k();
        const P = L.clientX, z = L.clientY;
        C.current = { x: P, y: z, fired: !1, timer: setTimeout(() => {
          C.current && (C.current.fired = !0), A(P, z);
        }, 450) };
      },
      onPointerMove: (L) => {
        C.current && Math.hypot(L.clientX - C.current.x, L.clientY - C.current.y) > 8 && k();
      },
      onPointerUp: k,
      onPointerCancel: k,
      onDragStart: (L) => {
        L.dataTransfer.setData("text/plain", e.id), v(!0);
      },
      onDragEnd: () => {
        v(!1), w(!1);
      },
      onDragOver: (L) => {
        L.preventDefault(), w(!0);
      },
      onDragLeave: () => w(!1),
      onDrop: (L) => {
        L.preventDefault(), w(!1);
        const P = L.dataTransfer.getData("text/plain");
        if (!P || P === e.id || !s.document) return;
        const z = Ve(De(s.document)), F = n ? z.find((H) => H.layer.id === n)?.layer : null, _ = F?.type === "group" ? F.children ?? [] : De(s.document), D = Math.max(0, _.findIndex((H) => H.id === e.id) + 1);
        a.reorder(P, e.id, e.type === "group" ? { at: "in", parent: e.id } : n ? { at: "in", parent: n, index: D } : { at: "root", index: D });
      },
      children: /* @__PURE__ */ c.jsxs(je, { gap: 6, wrap: "nowrap", children: [
        d ? /* @__PURE__ */ c.jsx(
          gn,
          {
            className: "layer-control layer-caret",
            size: "sm",
            variant: "subtle",
            color: "gray",
            "data-layer-toggle": e.id,
            title: y(m ? "layers.collapseGroup" : "layers.expandGroup"),
            "aria-label": y(m ? "layers.collapseGroup" : "layers.expandGroup"),
            "aria-expanded": m,
            onClick: (L) => {
              L.stopPropagation(), h();
            },
            children: co(m ? "ph-caret-down" : "ph-caret-right")
          }
        ) : /* @__PURE__ */ c.jsx("span", { className: "layer-caret", "aria-hidden": "true" }),
        /* @__PURE__ */ c.jsx(zE, { layer: e, offset: o, source: s.thumbnails ?? null }),
        /* @__PURE__ */ c.jsx(se, { style: { flex: 1, minWidth: 0 }, children: l ? /* @__PURE__ */ c.jsx(FE, { layer: e, finish: (L) => {
          f(), L !== null && L !== (e.name ?? "") && a.rename(e.id, L);
        } }) : /* @__PURE__ */ c.jsx(
          Z,
          {
            component: "span",
            className: "name",
            size: "sm",
            truncate: !0,
            title: Pa(e) ?? y("layers.renameHint"),
            onDoubleClick: (L) => {
              L.stopPropagation(), j && u();
            },
            children: ys(e)
          }
        ) }),
        /* @__PURE__ */ c.jsx("span", { className: "layer-slot", children: M ? /* @__PURE__ */ c.jsx(
          gn,
          {
            className: "layer-control layer-lock",
            size: "sm",
            variant: "subtle",
            color: "gray",
            "data-on": e.locked ? "" : void 0,
            title: y(e.locked ? "layers.unlock" : "layers.lock"),
            "aria-label": y(e.locked ? "layers.unlock" : "layers.lock"),
            "aria-pressed": !!e.locked,
            onClick: (L) => {
              L.stopPropagation(), a.toggleLocked(e.id);
            },
            children: co(e.locked ? "ph-lock" : "ph-lock-open")
          }
        ) : e.protected ? /* @__PURE__ */ c.jsx(ua, { name: "ph-shield-check", label: "layers.protectedMark" }) : e.readOnly ? /* @__PURE__ */ c.jsx(ua, { name: "ph-shield", label: "layers.readOnlyMark" }) : e.locked ? /* @__PURE__ */ c.jsx(ua, { name: "ph-lock", label: "layers.lockedMark" }) : null }),
        /* @__PURE__ */ c.jsx("span", { className: "layer-slot", children: j ? /* @__PURE__ */ c.jsx(
          gn,
          {
            className: "layer-control layer-eye",
            size: "sm",
            variant: "subtle",
            color: "gray",
            "data-on": e.visible === !1 ? "" : void 0,
            title: y(e.visible === !1 ? "layers.show" : "layers.hide"),
            "aria-label": y(e.visible === !1 ? "layers.show" : "layers.hide"),
            onClick: (L) => {
              L.stopPropagation(), a.toggleVisibility(e.id);
            },
            children: co(e.visible === !1 ? "ph-eye-slash" : "ph-eye")
          }
        ) : e.visible === !1 ? /* @__PURE__ */ c.jsx(ua, { name: "ph-eye-slash", label: "layers.hiddenMark" }) : null })
      ] })
    }
  );
}
function BE({ snapshot: e, commands: t }) {
  Te();
  const [n, o] = p.useState(null), [r, s] = p.useState({}), a = e.document ? De(e.document) : [], i = p.useMemo(() => {
    const m = e.query.trim().toLowerCase(), d = (v) => ys(v).toLowerCase().includes(m) || v.type === "group" && (v.children ?? []).some(d), h = (v, b) => {
      const w = v.transform;
      return b && !w.rotation && !w.flipHorizontal && !w.flipVertical ? { x: b.x + w.x, y: b.y + w.y } : null;
    }, g = (v, b, w, C) => [...v].reverse().filter((x) => !m || d(x)).map((x) => ({
      value: x.id,
      label: ys(x),
      layer: x,
      parent: b,
      guarded: w,
      offset: C,
      ...x.type === "group" ? { children: g(x.children ?? [], x.id, w || !us(x), h(x, C)) } : {}
    }));
    return g(e.document ? De(e.document) : [], null, !1, { x: 0, y: 0 });
  }, [e.document, e.query]), l = p.useMemo(() => {
    const m = /* @__PURE__ */ new Map(), d = (h) => {
      for (const g of h)
        m.set(g.value, g), g.children && d(g.children);
    };
    return d(i), m;
  }, [i]), u = p.useMemo(() => Object.fromEntries([...l.keys()].map((m) => [m, r[m] ?? !0])), [l, r]), f = _g({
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
  return i.length ? /* @__PURE__ */ c.jsx(
    Bi,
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
        const h = l.get(d.dataset.value ?? "");
        if (h && (m.key === "F2" && (m.preventDefault(), m.stopPropagation(), !h.guarded && us(h.layer) && o(h.value)), (m.key === "Enter" || m.key === " ") && (m.preventDefault(), m.stopPropagation(), t.select(h.value, m.shiftKey || m.ctrlKey || m.metaKey)), m.key === "F10" && m.shiftKey)) {
          m.preventDefault(), m.stopPropagation(), e.selectedIds.includes(h.value) || t.select(h.value, !1);
          const g = (d.classList.contains("layer") ? d : d.querySelector(".layer")).getBoundingClientRect();
          t.contextMenu?.(h.value, g.left + 24, g.top + 24);
        }
      },
      renderNode: ({ node: m, level: d, elementProps: h, expanded: g, hasChildren: v }) => {
        const { layer: b, parent: w, guarded: C, offset: x } = m;
        return /* @__PURE__ */ c.jsx(
          _E,
          {
            layer: b,
            depth: d - 1,
            parent: w,
            offset: x,
            inheritedGuard: C,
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
  ) : /* @__PURE__ */ c.jsx(se, { component: "ul", id: "layers", role: "tree", "aria-label": y("layers.tab"), m: 0, p: 0, style: { listStyle: "none" }, children: /* @__PURE__ */ c.jsx(se, { component: "li", className: `layers-empty${a.length ? " compact" : ""}`, p: "md", children: /* @__PURE__ */ c.jsxs(ve, { gap: "xs", align: "center", children: [
    /* @__PURE__ */ c.jsx(se, { children: co(a.length ? "ph-magnifying-glass" : "ph-stack-simple") }),
    /* @__PURE__ */ c.jsx(Z, { fw: 600, children: y(a.length ? "layers.noMatching" : "layers.none") }),
    /* @__PURE__ */ c.jsx(Z, { size: "sm", c: "dimmed", children: y(a.length ? "layers.trySearch" : "layers.emptyHint") })
  ] }) }) });
}
function VE({ snapshot: e }) {
  Te();
  const t = [...e.history?.entries ?? []].reverse(), n = e.history?.position ?? 0, o = t.find((i) => i.position === n), r = Vr(), s = p.useMemo(() => hv(r), [r]), a = new Map(e.document ? Ve(De(e.document)).map(({ layer: i }) => [i.id, ys(i).slice(0, 100)]) : []);
  return /* @__PURE__ */ c.jsxs(se, { component: "ol", id: "history", m: 0, children: [
    t.length === 0 ? /* @__PURE__ */ c.jsx(se, { component: "li", className: "history-empty", children: /* @__PURE__ */ c.jsx(Z, { size: "sm", c: "dimmed", children: y("history.empty") }) }) : null,
    t.map((i) => {
      const l = i.position > n, u = i === o, f = i.recordedAt ? new Date(i.recordedAt) : null, m = pv({ kind: i.kind, operation: i.operation?.op }), d = i.outcome, h = [.../* @__PURE__ */ new Set([...d?.created ?? [], ...d?.changed ?? [], ...d?.removed ?? []])], g = h.length === 1 ? a.get(h[0]) : null, v = g ? `${m} · ${g}` : m, b = i.actor.detail === "reference UI" ? null : i.actor.detail, w = [mv(i.actor.kind), b].filter(Boolean).join(" · ");
      return /* @__PURE__ */ c.jsxs(
        se,
        {
          component: "li",
          "aria-current": u ? "step" : void 0,
          className: `history-entry${l ? " undone" : ""}${u ? " current" : ""}`,
          children: [
            /* @__PURE__ */ c.jsx("span", { className: "history-position", children: i.position }),
            /* @__PURE__ */ c.jsxs("span", { className: "history-text", children: [
              /* @__PURE__ */ c.jsx(Z, { component: "span", className: "history-kind", size: "sm", truncate: !0, title: v, children: m }),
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
            u ? /* @__PURE__ */ c.jsx("span", { className: "history-now", children: y("history.current") }) : null
          ]
        },
        i.transaction
      );
    })
  ] });
}
function HE({ snapshot: e, commands: t }) {
  Te();
  const [n, o] = p.useState(e.dock ?? "properties");
  p.useEffect(() => {
    e.dock && o(e.dock);
  }, [e.dock]);
  const r = e.document ? Ve(De(e.document)) : [], s = r.filter((u) => e.selectedIds.includes(u.layer.id)), a = s.length > 0 && s.every((u) => {
    if (!us(u.layer)) return !1;
    let f = u.parent;
    for (; f; ) {
      const m = r.find((d) => d.layer.id === f);
      if (!m || !us(m.layer)) return !1;
      f = m.parent;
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
        /* @__PURE__ */ c.jsxs(dt.List, { "aria-label": y("structure.tabsLabel"), children: [
          /* @__PURE__ */ c.jsx(dt.Tab, { id: "properties-tab", value: "properties", children: y("properties.tab") }),
          /* @__PURE__ */ c.jsx(dt.Tab, { id: "layers-tab", value: "layers", children: y("layers.tab") }),
          /* @__PURE__ */ c.jsx(dt.Tab, { id: "history-tab", value: "history", children: y("history.tab") }),
          /* @__PURE__ */ c.jsx(dt.Tab, { id: "activity-tab", value: "activity", "aria-controls": "activity-view", children: y("activity.tab") })
        ] }),
        /* @__PURE__ */ c.jsx(dt.Panel, { value: "properties", id: "properties-panel", className: "dock-view", children: /* @__PURE__ */ c.jsx("div", { id: "advanced-inspector" }) }),
        /* @__PURE__ */ c.jsx(dt.Panel, { value: "layers", id: "layers-view", className: "dock-view", children: /* @__PURE__ */ c.jsxs(ve, { className: "layers-content", gap: "xs", children: [
          /* @__PURE__ */ c.jsx(
            Je,
            {
              id: "layer-search",
              value: e.query,
              disabled: Gf(e.document),
              placeholder: y(Gf(e.document) ? "layers.noSearch" : "layers.searchPlaceholder"),
              "aria-label": y("layers.searchPlaceholder"),
              onChange: (u) => t.setQuery(u.currentTarget.value)
            }
          ),
          /* @__PURE__ */ c.jsx(BE, { snapshot: e, commands: t }),
          /* @__PURE__ */ c.jsxs(je, { className: "structure-actions", gap: "xs", wrap: "nowrap", hidden: !a, children: [
            /* @__PURE__ */ c.jsx(
              ie,
              {
                id: "group-layers",
                variant: "default",
                size: "xs",
                hidden: !i,
                disabled: !i,
                leftSection: co("ph-stack"),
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
                leftSection: co("ph-trash"),
                onClick: t.deleteSelection,
                children: y("layers.deleteButton")
              }
            )
          ] })
        ] }) }),
        /* @__PURE__ */ c.jsx(dt.Panel, { value: "history", id: "history-view", className: "dock-view", children: /* @__PURE__ */ c.jsx(VE, { snapshot: e }) }),
        /* @__PURE__ */ c.jsx(dt.Panel, { value: "activity", id: "activity-view", "aria-labelledby": "activity-tab", className: "dock-view", children: n === "activity" && /* @__PURE__ */ c.jsx(gv, { scope: "project" }) })
      ]
    }
  );
}
function Gf(e) {
  return !e || De(e).length === 0;
}
function qE(e, t, n) {
  let o = (a) => {
  };
  function r() {
    const [a, i] = p.useState(t);
    return p.useEffect(() => (o = (l) => i({ ...l }), () => {
      o = () => {
      };
    }), []), /* @__PURE__ */ c.jsx(HE, { snapshot: a, commands: n });
  }
  const s = He("structure", e, /* @__PURE__ */ c.jsx(r, {}));
  return { setSnapshot: (a) => o(a), destroy: s };
}
function vv(e) {
  return typeof e != "string" || !/^#[\da-f]{6}([\da-f]{2})?$/i.test(e) ? null : e.toLowerCase().replace(/^(#[\da-f]{6})ff$/, "$1");
}
function WE(e) {
  const t = /* @__PURE__ */ new Set(), n = (r) => {
    const s = vv(r);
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
function UE(e, t) {
  const n = vv(t);
  return n ? [n, ...e.filter((o) => o !== n)].slice(0, 8) : e;
}
let dl = [], qa = null, yv = null;
function bv(e) {
  qa !== e && (qa = e, yv = null);
}
function KE({ choose: e }) {
  const t = yv ??= qa ? WE(qa) : [];
  return /* @__PURE__ */ c.jsx(kn.Autosize, { mah: 144, children: [["recent", dl], ["document", t]].map(([n, o]) => o.length > 0 && /* @__PURE__ */ c.jsxs(ve, { gap: 4, mb: 4, "data-swatches": n, children: [
    /* @__PURE__ */ c.jsx(Z, { size: "xs", c: "dimmed", children: y(n === "recent" ? "paint.recent" : "paint.document") }),
    /* @__PURE__ */ c.jsx(je, { gap: 4, role: "group", "aria-label": y(n === "recent" ? "paint.recent" : "paint.document"), children: o.map((r) => /* @__PURE__ */ c.jsx(
      Vo,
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
function Xf(e) {
  return typeof e == "string" ? e : JSON.stringify(e, null, 2);
}
function Wa(e) {
  return Array.isArray(e) ? `[${e.map(Wa).join(",")}]` : e && typeof e == "object" ? `{${Object.keys(e).sort().map(
    (t) => `${JSON.stringify(t)}:${Wa(e[t])}`
  ).join(",")}}` : JSON.stringify(e);
}
function Yf(e, t) {
  if (typeof e == "string" && typeof t == "string") {
    const n = (o) => {
      const r = /^#([\da-f]{6})([\da-f]{2})?$/i.exec(o);
      return r ? `${r[1].toLowerCase()}${(r[2] ?? "ff").toLowerCase()}` : o;
    };
    return n(e) === n(t);
  }
  return Wa(e) === Wa(t);
}
function wv({ id: e, label: t, value: n, className: o, compact: r = !1, disabled: s = !1, onCommit: a, clear: i }) {
  Te();
  const l = typeof n == "string" ? n : "#000000", [u, f] = p.useState(typeof n == "string" ? "solid" : "json"), [m, d] = p.useState(l), [h, g] = p.useState(Xf(n)), [v, b] = p.useState(!1), [w, C] = p.useState(""), [x, j] = p.useState(!1), [E, M] = p.useState(!1), A = p.useRef(n);
  function k(F) {
    let _ = F.trim();
    if (!/^#[\da-f]{6}(?:[\da-f]{2})?$/i.test(_)) {
      b(!0);
      return;
    }
    b(!1), typeof A.current == "string" && /^#[\da-f]{6}$/i.test(A.current) && /^#([\da-f]{6})ff$/i.test(_) && (_ = _.slice(0, 7)), C(""), !Yf(A.current, _) && (dl = UE(dl, _), A.current = _, a(_));
  }
  function L() {
    let F;
    try {
      F = JSON.parse(h);
    } catch {
      C(y("paint.jsonSyntaxError"));
      return;
    }
    if (!F || typeof F != "object" || Array.isArray(F) || !("kind" in F)) {
      C(y("paint.jsonObjectError"));
      return;
    }
    C("");
    const _ = F;
    b(!1), !Yf(A.current, _) && (A.current = _, a(_));
  }
  const P = /* @__PURE__ */ c.jsxs(ve, { gap: "xs", className: "paint-input", "data-paint-editor": e, "data-unapplied-paint": v || void 0, children: [
    /* @__PURE__ */ c.jsx(
      zo,
      {
        "aria-label": t,
        value: u,
        onChange: (F) => f(F),
        data: [
          { value: "solid", label: y("paint.solid") },
          { value: "json", label: y("paint.json") }
        ],
        disabled: s,
        size: "xs"
      }
    ),
    u === "solid" ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
      /* @__PURE__ */ c.jsxs(je, { align: "end", wrap: "nowrap", gap: "xs", children: [
        /* @__PURE__ */ c.jsx(
          zs,
          {
            id: `${e}-solid`,
            classNames: o ? { input: o } : void 0,
            label: t,
            value: m,
            format: "hexa",
            fixOnBlur: !1,
            disabled: s,
            onChange: (F) => d(F),
            onChangeEnd: k,
            onBlur: (F) => k(F.currentTarget.value),
            "aria-label": t,
            "data-paint-solid": e,
            rightSection: /* @__PURE__ */ c.jsx(
              gn,
              {
                variant: "subtle",
                size: "sm",
                type: "button",
                disabled: s,
                "aria-expanded": E,
                "data-swatches-trigger": e,
                "aria-label": y("paint.swatches"),
                title: y("paint.swatches"),
                onClick: () => M(!E),
                children: /* @__PURE__ */ c.jsx("i", { className: "ph ph-swatches", "aria-hidden": "true" })
              }
            ),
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
      ] }),
      E && !s && /* @__PURE__ */ c.jsx(KE, { choose: (F) => {
        d(F), k(F), M(!1);
      } })
    ] }) : /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
      /* @__PURE__ */ c.jsx(
        $o,
        {
          id: `${e}-json`,
          classNames: { input: o ? `${o} paint-json` : "paint-json" },
          label: t,
          value: h,
          onChange: (F) => {
            g(F.currentTarget.value), b(F.currentTarget.value !== Xf(A.current));
          },
          minRows: 4,
          autosize: !0,
          disabled: s,
          error: w || void 0,
          "aria-label": t,
          "data-paint-json": e
        }
      ),
      /* @__PURE__ */ c.jsxs(je, { justify: "space-between", align: "center", children: [
        /* @__PURE__ */ c.jsx(Z, { size: "xs", c: "dimmed", children: y("paint.jsonHint") }),
        /* @__PURE__ */ c.jsxs(je, { gap: "xs", children: [
          /* @__PURE__ */ c.jsx(ie, { id: `${e}-apply-json`, type: "button", size: "xs", variant: "light", disabled: s, onClick: L, children: y("paint.applyJson") }),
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
    w ? /* @__PURE__ */ c.jsx(Z, { size: "xs", c: "red", role: "alert", children: w }) : null
  ] });
  if (!r) return P;
  const z = typeof n == "string" ? { backgroundColor: n } : { background: "linear-gradient(135deg, var(--color-accent) 0 50%, var(--color-surface-subtle) 50% 100%)" };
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
          gn,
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
            "data-unapplied-paint": v || void 0,
            onClick: () => j((F) => !F),
            children: /* @__PURE__ */ c.jsx("span", { className: "paint-swatch", "aria-hidden": "true", style: z })
          }
        ) }),
        /* @__PURE__ */ c.jsx($e.Dropdown, { className: "paint-popover", "data-paint-popover": e, children: P })
      ]
    }
  );
}
let GE = 0;
function XE(e, t) {
  return He(`paint-${++GE}`, e, /* @__PURE__ */ c.jsx(wv, { ...t }));
}
let xv = 0;
function Vi(e) {
  return JSON.stringify([e.project, e.document, e.layer]);
}
function Sv(e) {
  const t = e.runs.every(pl) && e.runs.map((n) => n.text).join("") === e.text;
  return { capture: structuredClone(e), rows: e.runs.map((n) => ({ key: ++xv, raw: structuredClone(n), legacy: !t || !pl(n) })), error: "", pending: !1 };
}
function fl(e = "") {
  return { key: ++xv, raw: { text: e } };
}
function Ca(e) {
  return !e.legacy && !!e.raw && typeof e.raw == "object" && !Array.isArray(e.raw) && typeof e.raw.text == "string";
}
function pl(e) {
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
  return !(n != null && !YE(n));
}
function YE(e) {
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
function JE(e, t, n) {
  const o = structuredClone(e);
  return n === void 0 ? delete o[t] : o[t] = structuredClone(n), o;
}
function ir(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function Ac(e, t) {
  return Object.fromEntries(Object.entries(structuredClone(e)).filter(([n]) => !t.includes(n)));
}
function Jf(e) {
  const t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Set();
  for (const o of e) {
    if (!ir(o) || typeof o.offset != "number" || !Number.isFinite(o.offset)) continue;
    const r = o.offset;
    t.has(r) && n.add(r), t.set(r, o);
  }
  for (const o of n) t.delete(o);
  return t;
}
function ZE(e, t) {
  if (!ir(e) || !ir(t) || e.kind !== t.kind || !["linear", "radial"].includes(String(t.kind))) return structuredClone(t);
  const n = t.kind === "radial", o = {
    ...Ac(e, n ? ["kind", "center", "radius", "stops"] : ["kind", "angle", "stops"]),
    ...structuredClone(t)
  };
  if (Array.isArray(e.stops) && Array.isArray(t.stops)) {
    const r = Jf(e.stops), s = Jf(t.stops);
    o.stops = t.stops.map((a) => {
      if (!ir(a) || typeof a.offset != "number" || !s.has(a.offset)) return structuredClone(a);
      const i = r.get(a.offset);
      return { ...i ? Ac(i, ["offset", "color", "alpha"]) : {}, ...structuredClone(a) };
    });
  }
  if (n && ir(e.center)) {
    const r = Ac(e.center, ["x", "y"]);
    ir(t.center) ? o.center = { ...r, ...structuredClone(t.center) } : !Object.hasOwn(t, "center") && Object.keys(r).length && (o.center = { ...r, x: 0.5, y: 0.5 });
  }
  return o;
}
function ml(e) {
  return JSON.stringify(e.rows.map((t) => t.raw)) !== JSON.stringify(e.capture.runs);
}
function QE(e) {
  if (!ml(e)) return null;
  const t = e.rows.map((o) => structuredClone(o.raw)), n = { op: "update", id: e.capture.layer, runs: t };
  if (t.length && e.rows.every(Ca) && t.every(pl)) {
    const o = t.map((r) => r.text).join("");
    o !== e.capture.text && Object.assign(n, { text: o });
  }
  return n;
}
function e1(e) {
  Te();
  const [, t] = p.useState(0), n = p.useRef(null), o = Vi(e.capture), r = e.drafts.get(o), s = e.disabled || !!r?.pending || !!r?.reconcile, a = () => t((g) => g + 1), i = (g) => requestAnimationFrame(() => {
    (n.current ?? [...document.querySelectorAll("[data-runs-editor]")].find((b) => b.dataset.runsIdentity === o))?.querySelector(g)?.focus();
  }), l = (g) => {
    e.drafts.set(o, g), a();
  }, u = () => {
    l(Sv(e.capture)), i("#runs-add");
  }, f = (g, v, b) => {
    if (!r || s) return;
    const w = r.rows[g];
    Ca(w) && (w.raw = JE(w.raw, v, b), r.error = "", l(r));
  };
  async function m() {
    if (!r || s || !ml(r)) return;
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
  function h(g, v, b, w, C) {
    const x = g[b], j = x != null, E = `run-${r.rows[v].key}-${b}`, M = `${y("runs.row", { number: v + 1 })}: ${y(w)}`;
    return /* @__PURE__ */ c.jsxs(ve, { gap: 4, style: { minWidth: 0 }, children: [
      /* @__PURE__ */ c.jsx(
        mr,
        {
          "aria-label": `${M}: ${y("runs.mode")}`,
          label: y(w),
          size: "xs",
          value: j ? "value" : "inherit",
          data: [{ value: "inherit", label: y("runs.inherit") }, { value: "value", label: y("runs.override") }],
          disabled: s,
          onChange: (A) => f(v, b, A === "inherit" ? void 0 : C)
        }
      ),
      b === "fontFamily" ? /* @__PURE__ */ c.jsx(Hk, { host: e.fonts, label: M, value: String(j ? x : C), disabled: s || !j, onCommit: (A) => f(v, b, A) }) : b === "fontStyle" ? /* @__PURE__ */ c.jsx(
        mr,
        {
          id: E,
          "aria-label": M,
          size: "xs",
          value: String(j ? x : C),
          disabled: s || !j,
          data: [{ value: "normal", label: y("runs.normal") }, { value: "italic", label: y("runs.italic") }],
          onChange: (A) => f(v, b, A)
        }
      ) : /* @__PURE__ */ c.jsx(
        Je,
        {
          id: E,
          "aria-label": M,
          size: "xs",
          type: "number",
          value: String(j ? x : C),
          disabled: s || !j,
          onChange: (A) => {
            const k = A.currentTarget.value;
            f(v, b, k === "" ? "" : Number(k));
          }
        }
      )
    ] }, b);
  }
  return /* @__PURE__ */ c.jsx("div", { ref: n, className: "runs-editor", "data-runs-editor": !0, "data-runs-identity": o, onKeyDown: (g) => g.stopPropagation(), children: /* @__PURE__ */ c.jsxs(ve, { gap: "xs", children: [
    /* @__PURE__ */ c.jsx(Z, { fw: 600, children: y("runs.title") }),
    /* @__PURE__ */ c.jsx(Z, { size: "xs", c: "dimmed", children: y("runs.help") }),
    r ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
      r.capture.version !== e.capture.version && /* @__PURE__ */ c.jsx(Z, { size: "xs", c: "orange", role: "status", children: y("runs.conflict") }),
      /* @__PURE__ */ c.jsx(pt, { "aria-label": y("runs.title"), style: { tableLayout: "fixed", width: "100%" }, children: /* @__PURE__ */ c.jsx(pt.Tbody, { children: r.rows.map((g, v) => /* @__PURE__ */ c.jsx(pt.Tr, { "data-run-row": g.key, children: /* @__PURE__ */ c.jsx(pt.Td, { style: { padding: "8px 0" }, children: /* @__PURE__ */ c.jsxs(ve, { gap: "xs", children: [
        /* @__PURE__ */ c.jsxs(je, { justify: "space-between", gap: 4, children: [
          /* @__PURE__ */ c.jsx(Z, { size: "sm", fw: 600, children: y("runs.row", { number: v + 1 }) }),
          /* @__PURE__ */ c.jsxs(je, { gap: 4, wrap: "wrap", children: [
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
        Ca(g) ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
          /* @__PURE__ */ c.jsx(
            $o,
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
          /* @__PURE__ */ c.jsxs(qo, { cols: 2, spacing: "xs", children: [
            h(g.raw, v, "fontFamily", "editor.fontFamily", e.layer.fontFamily),
            h(g.raw, v, "fontSize", "properties.fontSize", e.layer.fontSize),
            h(g.raw, v, "fontWeight", "properties.weight", e.layer.fontWeight ?? 400),
            h(g.raw, v, "fontStyle", "properties.style", e.layer.fontStyle ?? "normal"),
            h(g.raw, v, "letterSpacing", "properties.letterSpacing", e.layer.letterSpacing ?? 0)
          ] }),
          /* @__PURE__ */ c.jsx(
            mr,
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
          Object.hasOwn(g.raw, "color") && g.raw.color !== null && /* @__PURE__ */ c.jsx(
            wv,
            {
              id: `run-${g.key}-paint`,
              label: `${y("properties.colour")}: ${v + 1}`,
              value: g.raw.color,
              disabled: s,
              onCommit: (b) => f(v, "color", ZE(r.rows[v].raw.color, b))
            },
            `${g.key}-${typeof g.raw.color}`
          )
        ] }) : /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
          /* @__PURE__ */ c.jsx(Z, { size: "xs", c: "orange", children: y("runs.unsupported") }),
          /* @__PURE__ */ c.jsx($o, { "aria-label": `${y("runs.raw")}: ${v + 1}`, value: JSON.stringify(g.raw, null, 2), readOnly: !0, autosize: !0, maxRows: 6 })
        ] })
      ] }) }) }, g.key)) }) }),
      /* @__PURE__ */ c.jsxs(je, { gap: "xs", children: [
        /* @__PURE__ */ c.jsx(ie, { id: "runs-add", size: "xs", variant: "light", disabled: s, onClick: () => {
          const g = fl(r.rows.length === 0 && r.capture.runs.length === 0 ? r.capture.text : "");
          r.rows.push(g), l(r), i(`[data-run-row="${g.key}"] textarea`);
        }, children: y("runs.add") }),
        /* @__PURE__ */ c.jsx(ie, { id: "runs-clear", size: "xs", variant: "light", disabled: s || !r.rows.length, onClick: () => {
          r.rows = [], l(r), i("#runs-add");
        }, children: y("runs.clear") }),
        r.rows.some((g) => !Ca(g)) && /* @__PURE__ */ c.jsx(ie, { id: "runs-replace", size: "xs", variant: "light", disabled: s, onClick: () => {
          const g = fl(r.capture.text);
          r.rows = [g], l(r), i(`[data-run-row="${g.key}"] textarea`);
        }, children: y("runs.replace") })
      ] }),
      r.error && /* @__PURE__ */ c.jsx(Z, { id: "runs-error", role: "alert", tabIndex: -1, size: "xs", c: "red", children: r.error }),
      (r.error || r.capture.version !== e.capture.version) && /* @__PURE__ */ c.jsx(ie, { id: "runs-reload", size: "xs", variant: "light", disabled: r.pending, onClick: () => {
        d();
      }, children: y("runs.reload") }),
      /* @__PURE__ */ c.jsxs(je, { gap: "xs", children: [
        /* @__PURE__ */ c.jsx(ie, { id: "runs-apply", size: "xs", disabled: s || !ml(r), loading: r.pending, onClick: () => {
          m();
        }, children: y("runs.apply") }),
        /* @__PURE__ */ c.jsx(ie, { id: "runs-cancel", size: "xs", variant: "default", disabled: r.pending, onClick: () => {
          e.drafts.delete(o), a(), i("#runs-edit");
        }, children: y("runs.cancel") })
      ] })
    ] }) : /* @__PURE__ */ c.jsx(ie, { id: "runs-edit", size: "xs", variant: "light", disabled: e.disabled, onClick: u, children: y("runs.edit") })
  ] }) });
}
let t1 = 0;
function n1(e, t) {
  return He(`text-runs-${++t1}`, e, /* @__PURE__ */ c.jsx(e1, { ...t }));
}
function o1({ assets: e, value: t, disabled: n = !1, onChange: o, onUpload: r }) {
  Te();
  const [s, a] = p.useState(null), [i, l] = p.useState(t);
  p.useEffect(() => l(t), [t]);
  const u = e.filter((m) => m.mediaType.startsWith("image/")), f = [
    { value: "", label: y("canvas.backgroundImageNone") },
    ...u.map((m) => ({
      value: m.id,
      label: `${m.path.split("/").at(-1) ?? m.path} (${m.mediaType})`
    }))
  ];
  return /* @__PURE__ */ c.jsxs(ve, { gap: "xs", className: "canvas-image-input", children: [
    /* @__PURE__ */ c.jsx(
      mo,
      {
        id: "canvas-background-image",
        label: y("canvas.backgroundImage"),
        value: i?.asset ?? "",
        data: f,
        disabled: n,
        onChange: (m) => {
          const d = m.currentTarget.value, h = d ? { asset: d, fit: i?.fit ?? "fill" } : null;
          l(h), o(h);
        }
      }
    ),
    /* @__PURE__ */ c.jsx(
      mo,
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
          l(d), o(d);
        }
      }
    ),
    /* @__PURE__ */ c.jsxs(je, { align: "end", gap: "xs", children: [
      /* @__PURE__ */ c.jsx(
        Ri,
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
let r1 = 0;
function s1(e, t) {
  return He(
    `canvas-image-${++r1}`,
    e,
    /* @__PURE__ */ c.jsx(o1, { ...t })
  );
}
const a1 = [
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
function i1({ value: e, disabled: t, onChange: n }) {
  return Te(), /* @__PURE__ */ c.jsx(
    ho.Group,
    {
      id: "canvas-anchor-group",
      name: "canvas-anchor",
      value: e,
      onChange: (o) => n(o),
      children: /* @__PURE__ */ c.jsx(qo, { cols: 3, className: "canvas-size-anchor-grid", children: a1.map((o) => /* @__PURE__ */ c.jsx(
        ho,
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
function c1(e, t, n, o) {
  let r = (i, l) => {
  };
  function s() {
    const [i, l] = p.useState(t), [u, f] = p.useState(n);
    return p.useEffect(() => (r = (m, d) => {
      l(m), f(d);
    }, () => {
      r = () => {
      };
    }), []), /* @__PURE__ */ c.jsx(i1, { value: i, disabled: u, onChange: o });
  }
  const a = He("canvas-anchor-picker", e, /* @__PURE__ */ c.jsx(s, {}));
  return { setState: (i, l) => r(i, l), destroy: a };
}
function l1(e, t, n, o) {
  const r = o.altKey ? 0.1 : o.shiftKey ? 10 : 1, s = e + Math.trunc(t / 3) * (n.step ?? 1) * r;
  return Math.max(n.min ?? -1 / 0, Math.min(n.max ?? 1 / 0, Number(s.toFixed(6))));
}
function u1(e, t, n, o, r) {
  const s = n.value, a = n.valueAsNumber;
  if (!Number.isFinite(a) || n.disabled || e.button !== 0 || !e.isPrimary) return () => {
  };
  e.preventDefault();
  const i = new AbortController(), l = { signal: i.signal }, u = (d) => {
    i.signal.aborted || (i.abort(), delete t.dataset.scrubbing, t.hasPointerCapture(e.pointerId) && t.releasePointerCapture(e.pointerId), !d || !n.isConnected || n.disabled || n.valueAsNumber === a ? n.value = s : r(n.value));
  }, f = () => u(!1), m = (d) => {
    if (d.pointerId !== e.pointerId) return;
    const h = d.clientX - e.clientX;
    n.value = Math.abs(h) < 3 ? s : String(l1(a, h, o, d));
  };
  return t.dataset.scrubbing = "", t.setPointerCapture(e.pointerId), t.addEventListener("pointermove", m, l), t.addEventListener("pointerup", (d) => {
    d.pointerId === e.pointerId && (m(d), u(!0));
  }, l), t.addEventListener("lostpointercapture", f, l), t.addEventListener("pointercancel", f, l), window.addEventListener("blur", f, l), window.addEventListener("keydown", (d) => {
    d.key === "Escape" && (d.preventDefault(), d.stopImmediatePropagation(), f());
  }, { ...l, capture: !0 }), f;
}
const hr = (e) => typeof e == "function" ? e() : e;
function d1(e) {
  Te();
  const t = hr(e.label), n = e.title === void 0 ? void 0 : hr(e.title), o = p.useRef(e.value), r = p.useRef(null), s = p.useRef(null);
  p.useEffect(() => () => s.current?.(), []);
  const a = (l) => {
    l !== o.current && (o.current = l, e.onCommit(l));
  };
  if (e.options)
    return /* @__PURE__ */ c.jsx(
      mo,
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
        data: e.options.map((l) => ({ value: l.value, label: hr(l.label) })),
        classNames: e.className ? { input: e.className } : void 0,
        onChange: (l) => a(l.currentTarget.value)
      }
    );
  if (e.type === "textarea")
    return /* @__PURE__ */ c.jsx(
      $o,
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
      title: y("properties.scrub"),
      onPointerDown: (l) => {
        !r.current || !e.scrub || (s.current?.(), s.current = u1(l.nativeEvent, l.currentTarget, r.current, e.scrub, a));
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
function f1(e) {
  Te();
  const t = hr(e.label), n = e.title === void 0 ? void 0 : hr(e.title), o = /* @__PURE__ */ c.jsx(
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
  return e.tooltip ? /* @__PURE__ */ c.jsx(Ho, { label: t, openDelay: 350, position: "bottom", withArrow: !0, children: o }) : o;
}
let Qu = 0;
function p1(e) {
  Te();
  const [t, n] = p.useState(e.checked);
  return p.useEffect(() => {
    n(e.checked);
  }, [e.checked]), /* @__PURE__ */ c.jsx(
    xn,
    {
      id: e.id,
      label: hr(e.label),
      checked: t,
      disabled: e.disabled,
      classNames: e.className ? { input: e.className } : void 0,
      onChange: (o) => {
        n(o.currentTarget.checked), e.onChange(o.currentTarget.checked);
      }
    }
  );
}
function is(e, t) {
  return He(`inspector-checkbox-${++Qu}`, e, /* @__PURE__ */ c.jsx(p1, { ...t }));
}
function vt(e, t) {
  return He(`inspector-field-${++Qu}`, e, /* @__PURE__ */ c.jsx(d1, { ...t }));
}
function ft(e, t) {
  return He(`inspector-button-${++Qu}`, e, /* @__PURE__ */ c.jsx(f1, { ...t }));
}
const Zf = {
  brightness: "brightness(1.45)",
  contrast: "contrast(2)",
  saturation: "saturate(0.1)",
  blur: "blur(2px)",
  dropShadow: "drop-shadow(3px 4px 2px #172033aa)",
  hueRotate: "hue-rotate(135deg)",
  invert: "invert(1)",
  grain: "none"
};
function Qf({ blend: e = "normal", effect: t }) {
  return /* @__PURE__ */ c.jsxs("div", { "aria-hidden": "true", style: {
    width: "100%",
    height: 38,
    position: "relative",
    isolation: "isolate",
    borderRadius: 4,
    background: "linear-gradient(115deg,#273760 0%,#488bc5 52%,#c9e6d7 100%)",
    filter: t && t !== "dropShadow" ? Zf[t] : void 0
  }, children: [
    /* @__PURE__ */ c.jsx("div", { style: {
      position: "absolute",
      inset: "10% 18%",
      borderRadius: "100% 20% 85% 20%",
      background: "linear-gradient(135deg,#ffd25c,#dc3952)",
      mixBlendMode: e,
      filter: t === "dropShadow" ? Zf.dropShadow : void 0
    } }),
    t === "grain" && /* @__PURE__ */ c.jsx("div", { style: {
      position: "absolute",
      inset: 0,
      background: "radial-gradient(#fff9 15%, transparent 36%) 0 0/3px 3px, radial-gradient(#0008 12%, transparent 35%) 0 0/5px 5px"
    } })
  ] });
}
function m1(e) {
  Te();
  const [t, n] = p.useState(!1), o = y(e.kind === "blend" ? "blend.preview" : "effects.preview");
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
          ie,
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
        /* @__PURE__ */ c.jsx($e.Dropdown, { "aria-label": o, children: /* @__PURE__ */ c.jsxs(kn.Autosize, { mah: "min(25rem, 65dvh)", children: [
          e.kind === "effects" && /* @__PURE__ */ c.jsx(Z, { size: "xs", c: "dimmed", mb: "xs", children: y("effects.sampleHint") }),
          /* @__PURE__ */ c.jsx(qo, { cols: 3, spacing: 4, children: (e.kind === "blend" ? Pp : ss).map((r) => {
            const s = e.kind === "blend" ? y(`blend.${r}`) : y(`effects.${r}`);
            return /* @__PURE__ */ c.jsx(
              oo,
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
                children: /* @__PURE__ */ c.jsxs(ve, { gap: 4, children: [
                  e.kind === "blend" ? /* @__PURE__ */ c.jsx(Qf, { blend: r }) : /* @__PURE__ */ c.jsx(Qf, { effect: r }),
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
let h1 = 0;
function jv(e, t) {
  const n = document.createElement("div");
  return e.append(n), He(`appearance-${++h1}`, n, /* @__PURE__ */ c.jsx(m1, { ...t }));
}
function g1({ state: e, onClose: t }) {
  return Te(), p.useEffect(() => {
    e.open && document.querySelector("#context-menu button[role=menuitem]:not(:disabled)")?.focus();
  }, [e.open, e.items]), /* @__PURE__ */ c.jsx(
    oo,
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
      children: /* @__PURE__ */ c.jsx(ve, { gap: 4, children: e.items.map((n, o) => n.kind === "separator" ? /* @__PURE__ */ c.jsx(Ei, { role: "separator" }, `separator-${o}`) : /* @__PURE__ */ c.jsx(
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
function v1(e) {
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
    }), []), /* @__PURE__ */ c.jsx(g1, { state: a, onClose: () => o({ ...n, open: !1 }) });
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
const Yn = 200, Cv = "assemblash-home-v1";
function y1() {
  try {
    const e = JSON.parse(localStorage.getItem(Cv) ?? "null");
    return { sort: e?.sort === "name" ? "name" : "modified", templatesOnly: e?.templatesOnly === !0 };
  } catch {
    return { sort: "modified", templatesOnly: !1 };
  }
}
function ed(e) {
  return JSON.stringify([e.projects, e.unreadable]);
}
class b1 {
  state = {
    visible: !1,
    ...y1(),
    query: "",
    limit: Yn,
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
    const n = t?.projects.some((o) => _c(o) === null);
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
    if (this.scrollTop = 0, this.update({ ...t, limit: Yn }), t.sort !== void 0 || t.templatesOnly !== void 0) {
      const { sort: n, templatesOnly: o } = this.state;
      try {
        localStorage.setItem(Cv, JSON.stringify({ sort: n, templatesOnly: o }));
      } catch {
      }
    }
    this.refresh();
  }
  showMore() {
    this.update({ limit: this.state.limit + Yn }), this.refresh();
  }
  /** Reuse the unfiltered workspace list for the default view. It has one
   * extra row so Show more does not require a separate count request. */
  async refresh(t, n = !1) {
    if (!this.state.visible || n && this.request) return;
    this.request?.abort();
    const o = new AbortController();
    this.request = o, n || this.update({ loading: !0, error: null });
    const { query: r, sort: s, templatesOnly: a, limit: i } = this.state, l = t && !r.trim() && s === "modified" && !a && (i === Yn || t.projects.length < Yn + 1);
    try {
      const u = l ? t : await Qa(r.trim(), i + 1, {
        sort: s,
        templatesOnly: a,
        signal: o.signal
      });
      if (o.signal.aborted) return;
      const f = ed(u), m = u.projects.length > i;
      if (f === this.key && m === this.state.more && this.state.list?.projects.length === Math.min(i, u.projects.length)) {
        (this.state.loading || this.state.error) && this.update({ loading: !1, error: null });
        return;
      }
      this.key = f;
      const d = u.projects.length > 0 ? u.projects.some((h) => _c(h) === null) : this.state.legacy;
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
class kv {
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
        const o = Sr(t.source, n.signal).then((r) => {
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
function w1(e) {
  return e ? e.consent === null ? y("home.ask") : e.consent === "off" ? y("home.off") : e.latest ? e.newer ? y("home.newer", { version: e.latest }) : y("home.current") : y("home.unchecked") : y("home.unavailable");
}
function x1({ host: e, first: t }) {
  Te();
  const { agents: n, update: o, fontCount: r, defaultPack: s } = Jy(), a = (i) => i === null ? y("home.unavailable") : Ce(i);
  return /* @__PURE__ */ c.jsxs("aside", { className: "home-workspace", "aria-labelledby": "home-workspace-title", children: [
    /* @__PURE__ */ c.jsx("h2", { id: "home-workspace-title", children: y("home.workspace") }),
    /* @__PURE__ */ c.jsxs("dl", { children: [
      /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsxs("dt", { children: [
          Xe("robot"),
          y("home.agents")
        ] }),
        /* @__PURE__ */ c.jsx("dd", { id: "home-agents", children: a(n) })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsxs("dt", { children: [
          Xe("text-aa"),
          y("home.families")
        ] }),
        /* @__PURE__ */ c.jsx("dd", { id: "home-fonts", children: a(r) })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsxs("dt", { children: [
          Xe("arrows-clockwise"),
          y("home.updates")
        ] }),
        /* @__PURE__ */ c.jsx("dd", { id: "home-updates", children: w1(o) })
      ] })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: "home-connect", children: [
      t && /* @__PURE__ */ c.jsx("p", { children: y("home.mcpHelp") }),
      /* @__PURE__ */ c.jsx(ie, { id: "home-copy", type: "button", variant: "default", leftSection: Xe("copy"), onClick: e.copyConfig, children: y("home.copy") }),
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
            leftSection: Xe("download-simple"),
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
function S1({ host: e }) {
  return /* @__PURE__ */ c.jsxs("section", { className: "home-start", "aria-labelledby": "home-start-title", children: [
    /* @__PURE__ */ c.jsx("h2", { id: "home-start-title", children: y("home.quickStart") }),
    /* @__PURE__ */ c.jsx("div", { className: "home-presets", children: Zk.map(({ id: t, preset: n, label: o }) => /* @__PURE__ */ c.jsxs(
      Ot,
      {
        type: "button",
        className: "home-preset",
        "data-preset": t,
        onClick: () => e.create(n),
        children: [
          /* @__PURE__ */ c.jsx("span", { className: "home-format", "aria-hidden": "true", children: n ? /* @__PURE__ */ c.jsx("span", { style: { aspectRatio: `${n.width} / ${n.height}` } }) : Xe("sliders-horizontal") }),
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
const j1 = p.memo(function({ project: t, host: n, thumbnails: o, date: r, disambiguate: s }) {
  Te();
  const { id: a, width: i, height: l, layers: u, modifiedMs: f, version: m, documentId: d } = t, h = t.name || a, g = f == null ? null : new Date(f), v = s && h !== a ? `${h} (${a})` : h, b = p.useRef(null), [w, C] = p.useState(!1), [x, j] = p.useState(!1);
  p.useEffect(() => {
    w && j(!0);
  }, [w]);
  const [E, M] = p.useState(!1), A = y("home.actions", { name: v }), k = _c(t);
  p.useLayoutEffect(() => {
    if (b.current && k) return o.watch(b.current, a, k);
  }, [o, k, a, d, m, f, i, l]);
  const L = () => n.duplicate(a, t.name ?? null), P = () => n.export(a), z = () => n.open(a), F = () => n.remove(a, t.name ?? null), _ = /* @__PURE__ */ c.jsx(
    gn,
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
      onPointerEnter: (D) => M(D.pointerType === "mouse"),
      onPointerLeave: () => M(!1),
      children: [
        /* @__PURE__ */ c.jsxs(Ot, { type: "button", className: "home-open", title: v, "aria-label": y("home.open", { name: v }), onClick: z, children: [
          /* @__PURE__ */ c.jsxs("span", { className: "home-preview", children: [
            Xe("image-square"),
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
        E && /* @__PURE__ */ c.jsx("div", { className: "home-quick", children: /* @__PURE__ */ c.jsx(gn.Group, { "aria-label": A, children: [
          ["open", "folder-open", y("projects.openLabel"), z],
          ["duplicate", "copy", y("home.duplicate"), L],
          ["export", "export", y("export.openButton"), P],
          ["delete", "trash", y("common.delete"), F]
        ].map(([D, H, I, N]) => /* @__PURE__ */ c.jsx(
          gn,
          {
            "data-home-quick": D,
            type: "button",
            tabIndex: -1,
            title: I,
            "aria-label": I,
            variant: "default",
            size: 32,
            onClick: N,
            children: Xe(H)
          },
          D
        )) }) }),
        t.isTemplate && /* @__PURE__ */ c.jsx(
          ie,
          {
            className: "home-use-template",
            type: "button",
            size: "compact-xs",
            variant: "default",
            onClick: L,
            leftSection: Xe("copy"),
            children: y("home.useTemplate")
          }
        ),
        /* @__PURE__ */ c.jsx("div", { className: "home-actions", children: w ? /* @__PURE__ */ c.jsxs(We, { position: "bottom-end", shadow: "md", opened: x, onChange: j, withinPortal: !0, returnFocus: !0, children: [
          /* @__PURE__ */ c.jsx(We.Target, { children: _ }),
          /* @__PURE__ */ c.jsxs(We.Dropdown, { children: [
            /* @__PURE__ */ c.jsx(We.Item, { "data-home-action": "open", leftSection: Xe("folder-open"), onClick: z, children: y("projects.openLabel") }),
            /* @__PURE__ */ c.jsx(We.Item, { "data-home-action": "duplicate", leftSection: Xe("copy"), onClick: L, children: y("home.duplicate") }),
            /* @__PURE__ */ c.jsx(We.Item, { "data-home-action": "rename", leftSection: Xe("pencil-simple"), onClick: () => n.rename(a, t.name ?? null), children: y("projects.rename") }),
            /* @__PURE__ */ c.jsx(We.Item, { "data-home-action": "export", leftSection: Xe("export"), onClick: P, children: y("export.openButton") }),
            /* @__PURE__ */ c.jsx(We.Divider, {}),
            /* @__PURE__ */ c.jsx(We.Item, { "data-home-action": "delete", leftSection: Xe("trash"), color: "red", onClick: F, children: y("common.delete") })
          ] })
        ] }) : _ })
      ]
    }
  );
});
function C1({ model: e, host: t, thumbnails: n, root: o }) {
  Te();
  const r = p.useSyncExternalStore(e.subscribe, e.snapshot), { visible: s, query: a, sort: i, templatesOnly: l, list: u, more: f, loading: m, error: d, legacy: h } = r, g = p.useRef(!0), v = Vr(), b = p.useMemo(() => new Intl.DateTimeFormat(
    v === "pseudo" ? "en" : v,
    { dateStyle: "medium", timeStyle: "short" }
  ), [v]), w = p.useMemo(() => {
    const E = /* @__PURE__ */ new Set(), M = /* @__PURE__ */ new Set();
    for (const A of u?.projects ?? []) {
      const k = A.name || A.id;
      E.has(k) && M.add(k), E.add(k);
    }
    return M;
  }, [u]);
  if (p.useLayoutEffect(() => {
    if (!s) return;
    g.current || (o.scrollTop = e.scrollTop), g.current = !1;
    const E = () => {
      e.scrollTop = o.scrollTop;
    };
    return o.addEventListener("scroll", E), () => o.removeEventListener("scroll", E);
  }, [s, e, o, a, i, l]), !s) return null;
  const C = u !== null && !u.projects.length && !u.unreadable.length && !d && !m, x = C && !a.trim() && !l, j = !!a.trim() || l;
  return /* @__PURE__ */ c.jsxs("div", { className: "home-content", "data-first-use": x || void 0, children: [
    /* @__PURE__ */ c.jsxs("header", { className: "home-heading", children: [
      /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsx("h1", { children: x ? y("home.welcome") : y("home.title") }),
        x && /* @__PURE__ */ c.jsx("p", { children: y("home.welcomeHelp") })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: "home-heading-actions", children: [
        /* @__PURE__ */ c.jsx(OE, {}),
        /* @__PURE__ */ c.jsx(
          ie,
          {
            id: "empty-create",
            type: "button",
            className: "button button-primary",
            variant: "filled",
            leftSection: Xe("plus"),
            onClick: () => t.create(null),
            children: y("editor.createProject")
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ c.jsx(S1, { host: t }),
    /* @__PURE__ */ c.jsxs("div", { className: "home-columns", children: [
      /* @__PURE__ */ c.jsxs("section", { className: "home-gallery", "aria-labelledby": "home-projects-title", "aria-busy": m, children: [
        /* @__PURE__ */ c.jsxs("div", { className: "home-toolbar", children: [
          /* @__PURE__ */ c.jsx("h2", { id: "home-projects-title", children: y("home.projects") }),
          /* @__PURE__ */ c.jsx(
            Je,
            {
              id: "home-search",
              type: "search",
              autoComplete: "off",
              leftSection: Xe("magnifying-glass"),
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
                leftSection: Xe(l ? "check" : "squares-four"),
                onClick: () => e.setQuery({ templatesOnly: !l }),
                children: y("home.filter")
              }
            ),
            /* @__PURE__ */ c.jsx(
              mo,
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
        d && /* @__PURE__ */ c.jsxs("div", { role: "alert", className: "home-message home-error", children: [
          /* @__PURE__ */ c.jsx("p", { children: y("home.failed", { reason: d }) }),
          /* @__PURE__ */ c.jsx(ie, { type: "button", variant: "default", onClick: () => {
            e.refresh();
          }, children: y("home.retry") })
        ] }),
        C && /* @__PURE__ */ c.jsxs("div", { className: "home-message", children: [
          Xe(j ? "magnifying-glass" : "folder-open"),
          /* @__PURE__ */ c.jsx("p", { children: j ? y("home.noResults") : y("home.empty") }),
          j && /* @__PURE__ */ c.jsx(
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
          u?.unreadable.map(({ id: E, reason: M }) => /* @__PURE__ */ c.jsxs("article", { className: "home-card home-unreadable", "data-home-unreadable": E, "aria-disabled": "true", children: [
            Xe("warning-circle"),
            /* @__PURE__ */ c.jsx("strong", { children: E }),
            /* @__PURE__ */ c.jsx("span", { children: y("projects.unreadable") }),
            /* @__PURE__ */ c.jsx("small", { children: M })
          ] }, E)),
          u?.projects.map((E) => /* @__PURE__ */ c.jsx(
            j1,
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
        f && /* @__PURE__ */ c.jsx(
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
      /* @__PURE__ */ c.jsx(x1, { host: t, first: x })
    ] })
  ] });
}
function k1(e) {
  He("studio-home", e.root, /* @__PURE__ */ c.jsx(C1, { ...e }));
}
const E1 = {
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
}, R1 = {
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
function N1({ title: e, initiallyOpen: t, bodyElement: n }) {
  Te();
  const o = `section-${e}`, [r, s] = p.useState(() => {
    const l = os(o);
    return l === "open" || l !== "closed" && t ? e : null;
  }), a = E1[e], i = a ? y(a) : e;
  return /* @__PURE__ */ c.jsx(
    Ae,
    {
      value: r,
      onChange: (l) => {
        s(l), Gr(o, l ? "open" : "closed");
      },
      keepMounted: !0,
      keepMountedMode: "display-none",
      className: "dock-accordion",
      classNames: { item: "dock-section", control: "dock-section-control", panel: "dock-section-panel", content: "dock-section-content" },
      children: /* @__PURE__ */ c.jsxs(Ae.Item, { value: e, children: [
        /* @__PURE__ */ c.jsx(Ae.Control, { children: /* @__PURE__ */ c.jsxs(je, { gap: "xs", wrap: "nowrap", children: [
          /* @__PURE__ */ c.jsx("span", { className: "dock-section-icon", children: /* @__PURE__ */ c.jsx("i", { className: `ph ${R1[e] ?? "ph-sliders-horizontal"}`, "aria-hidden": "true" }) }),
          /* @__PURE__ */ c.jsx(Z, { component: "span", className: "dock-section-heading", children: i })
        ] }) }),
        /* @__PURE__ */ c.jsx(Ae.Panel, { children: /* @__PURE__ */ c.jsx("div", { ref: (l) => {
          l && n.parentElement !== l && l.append(n);
        } }) })
      ] })
    }
  );
}
let P1 = 0;
function T1(e, t, n) {
  const o = document.createElement("div");
  o.className = "dock-section-host", e.append(o);
  const r = document.createElement("div");
  r.className = "dock-section-body";
  const s = `inspector-section-${++P1}`, a = He(
    s,
    o,
    /* @__PURE__ */ c.jsx(N1, { title: t, initiallyOpen: n, bodyElement: r })
  );
  return {
    body: r,
    destroy() {
      a(), o.remove();
    }
  };
}
const M1 = Ja().catch((e) => ({ error: e })), A1 = Tp().catch(() => null), I1 = Zy();
function td(e) {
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
let S = td(null);
function nd(e) {
  return {
    state: td(e),
    layerQuery: "",
    historySnapshot: null,
    activeDock: "layers",
    templateDraft: null,
    thumbnailRevision: 0
  };
}
const le = new gE(), kt = new Jk(), Ar = /* @__PURE__ */ new Map(), In = [];
let hl = 0;
kt.onSettled = (e) => {
  !e.ok && !e.superseded && hl++, In.push({
    label: e.label,
    ok: e.ok,
    superseded: e.superseded,
    at: performance.now() - e.waitedMs,
    waitedMs: e.waitedMs,
    ranMs: e.ranMs,
    previewSettledAt: null
  }), In.length > 50 && In.shift(), Rv();
};
function gl(e, t) {
  rb(e, t);
}
let Ev = !1;
kt.onActiveChange = (e, t) => {
  Ev = e, !t && (e ? (Qy("info"), gl("ph-circle-notch", "save.working")) : eb() !== "error" && gl("ph-check-circle", "save.allChangesSaved"));
};
function D1() {
  for (let e = In.length - 1; e >= 0; e--) {
    const t = In[e];
    if (t && t.previewSettledAt === null) {
      t.previewSettledAt = performance.now();
      break;
    }
  }
  Rv();
}
const L1 = new URLSearchParams(window.location.search).has("perf");
window.__assemblashPerf = In;
function Rv() {
  if (!L1) return;
  let e = document.getElementById("assemblash-perf");
  e || (e = document.createElement("div"), e.id = "assemblash-perf", e.setAttribute(
    "style",
    "position:fixed;bottom:8px;left:8px;z-index:9999;font:11px/1.5 ui-monospace,monospace;background:rgba(0,0,0,.82);color:#eee;padding:6px 9px;border-radius:6px;pointer-events:none;white-space:pre"
  ), document.body.append(e));
  const t = In[In.length - 1], n = t && t.previewSettledAt !== null ? `${Math.round(t.previewSettledAt - t.at)}ms` : "…";
  e.textContent = t ? `${t.label}: waited ${t.waitedMs}ms, ran ${t.ranMs ?? "–"}ms, settled ${n}
queue ${kt.size}, records ${In.length}` : "no interactions yet";
}
const od = "#3366cc";
function O1(e) {
  return typeof e == "string" ? e : null;
}
const Nv = "#111111", Pv = 2, $1 = ["rect", "ellipse"];
function z1(e) {
  const t = e.clip;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t.shape;
    if (typeof n == "string") return n;
  }
  return null;
}
function ep(e) {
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
  return e.type !== "image" && e.type !== "svg" ? null : (S.document?.assets ?? []).find((t) => t.id === e.asset) ?? null;
}
let Mt = null, rd = 0, jt = null, Mo = [], tn = null, bs = null;
function te(e) {
  const t = document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function tp(e) {
  const t = document.createElement("span");
  return t.dataset.i18n = e, t.textContent = y(e), t;
}
const ot = dE(), gr = IE(te("command-palette-root"));
let ws = "", Uo = null, Ir = "layers";
const B1 = qE(te("structure-panel"), {
  document: null,
  selectedIds: [],
  query: ws,
  history: Uo,
  dock: Ir
}, {
  setQuery(e) {
    ws = e, zt();
  },
  select(e, t) {
    S.selection = t ? S.selection.includes(e) ? S.selection.filter((n) => n !== e) : [...S.selection, e] : [e], zt(), ht(), mt(), window.matchMedia("(max-width: 720px)").matches && Ss()?.type !== "text" && En(!1);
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
    Ps();
  },
  undo() {
    R.undo.click();
  },
  redo() {
    R.redo.click();
  },
  showDock(e) {
    So(e);
  },
  contextMenu(e, t, n) {
    ht(), mt(), Ts(t, n);
  }
});
function Tv() {
  return R.canvas.dataset.view !== "moving" && R.canvas.dataset.view !== "loading" && !S.drag && !jt && !S.editingText && !R.overlay.querySelector(".selection-marquee");
}
kb(Tv);
Eb(() => kt.active);
const At = v1(te("context-menu-root")), R = {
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
}, sd = jk(te("selection-tools-root"), R.stageViewport, qs);
tb(
  R.statusChromeRoot,
  (e) => {
    $v(e);
  },
  (e) => {
    Zu(Lv, e), Ap(null);
  }
);
nb(te("agents-indicator-root"));
const wo = wE({
  openProject: (e) => Xa(e),
  search: () => {
    Ne("search", async () => {
      await Qi(void 0, !0);
    });
  },
  openPageSet: (e) => {
    Qe(), Ne("open page set", () => ER(e));
  },
  openChanged: (e) => {
    const t = R.projectMenu.parentElement, n = R.projectMenu.contains(document.activeElement);
    t.toggleAttribute("data-open", e), R.projectAdd.setAttribute("aria-expanded", String(e)), !e && n && R.projectAdd.focus();
  }
}, document.querySelector(".project-combobox"));
R.projectAdd.addEventListener("click", () => wo.setOpen());
R.projectMenu.addEventListener("keydown", (e) => {
  e.key !== "Escape" || !R.projectMenu.parentElement.hasAttribute("data-open") || (e.preventDefault(), e.stopPropagation(), wo.setOpen(!1), R.projectAdd.focus());
});
R.projectMenu.addEventListener("focusout", (e) => {
  if (!R.projectMenu.parentElement.hasAttribute("data-open")) return;
  const t = e.relatedTarget;
  !(t instanceof Node) || R.projectMenu.contains(t) || R.projectAdd.contains(t) || wo.setOpen(!1);
});
const V1 = nE(), Mv = sE();
function Vs(e, t, n, o) {
  V1.request(e, t, n, o);
}
function ge(e, t = "info") {
  cb(e, t);
}
const eo = { families: [], faces: [] };
let ka = null;
const Kn = /* @__PURE__ */ new Map();
let np = "";
async function Ne(e, t) {
  await kt.enqueue({ label: e, coalesceKey: null, run: t, onError: (n) => Sn(e, n) });
}
const H1 = {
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
function Hs(e) {
  const t = Yg(e);
  if (t) return t;
  const n = H1[e.code];
  return n ? y(n) : `${e.message} (${e.code})`;
}
function Sn(e, t) {
  gl("ph-warning-circle", "save.needsAttention"), t instanceof Ze ? ge(Hs(t), "error") : ge(y("errors.unexpected", { message: String(t) }), "error");
}
te("add-template-section").append(te("templates-mantine-mount"));
const On = CE({
  project: () => S.project,
  document: () => S.document,
  say: ge,
  guard: Ne,
  refresh: () => Ke()
}), nn = new b1(), cs = new kv(R.canvasEmpty), Dr = Yk({
  project: () => S.project,
  document: () => S.document,
  say: ge,
  guard: Ne,
  refresh: () => Ke(),
  fontsChanged: (e) => {
    sb(e.families.length);
    const t = JSON.stringify(e);
    ka !== null && ka !== t && (cs.invalidate(), Do.invalidate()), ka = t, eo.families = [...e.families], eo.faces = [...e.faces], mt();
  }
}, te("fonts-mantine-mount")), q1 = Dr.reload().catch(() => {
  ka = "";
}), Av = vk({
  project: () => S.project,
  document: () => S.document,
  pageSet: () => {
    const e = le.active?.group;
    return e ? { set: e.set, count: e.count } : null;
  },
  say: ge,
  guard: Ne
}), Iv = eE({
  create: async (e, t, n, o) => {
    let r = !1;
    return await Ne("create", async () => {
      bd() && (await ib(e, t, n, o, e), r = !0, await ky(e) && ge(y("projects.created", { id: e })));
    }), r;
  }
}), vl = lk({ say: ge });
k1({
  root: R.canvasEmpty,
  model: nn,
  thumbnails: cs,
  host: {
    create: (e) => Iv.open(e),
    open: Xa,
    duplicate: wd,
    rename: Ry,
    remove: Ny,
    export: (e) => {
      Ne("export project", async () => {
        await Js(e), le.active?.id === e && S.project === e && S.document && Av.open();
      });
    },
    fonts: () => {
      Ne("fonts", () => _o());
    },
    agents: () => {
      vl.open();
    },
    copyConfig: () => {
      vl.copyConfig();
    }
  }
});
R.agents.addEventListener("click", () => {
  ot.isOpen() && ot.close();
}, { capture: !0 });
const Dv = "assemblash-follow-v1";
function xs() {
  return Ju(Dv) !== "off";
}
function W1(e = "settings-agents") {
  R.settingFollow.checked = xs();
  const t = Vr(), n = t === "pseudo" ? "en" : t;
  R.settingLanguage.value = n, ot.open(e, { follow: xs(), language: n });
}
R.settings.addEventListener("click", () => W1());
R.settingLanguage.value = Vr();
R.settingLanguage.addEventListener("change", () => {
  ow(R.settingLanguage.value);
});
ew(() => {
  Ko();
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
  e && (R.canvasImage.alt = y("canvas.previewAlt", { name: e })), S.document && (R.version.textContent = Ce(Me(S.document)), $l(
    `${Ce(Math.round(S.document.canvas.width))} × ${Ce(Math.round(S.document.canvas.height))}`
  ), Ns());
});
R.settingFollow.addEventListener("change", () => {
  Zu(Dv, R.settingFollow.checked ? "on" : "off"), R.settingFollow.checked && no(!0);
});
R.settingsFontsOpen.addEventListener("click", () => {
  ot.close(), Ne("fonts", () => _o(!0));
});
const Lv = "assemblash-update-banner-v1";
async function Ov() {
  let e;
  try {
    e = await Ep();
  } catch {
    return;
  }
  ad(e);
}
function ad(e) {
  mn.status(e), db(e), R.settingUpdateCheck.checked = e.consent === "notify", fb(e.consent === null);
  const t = Ju(Lv), n = e.newer && !!e.latest && t !== e.latest;
  Ap(n && e.latest ? {
    version: e.latest,
    text: y("updates.versionAvailable", { latest: e.latest, current: e.current }),
    notesUrl: e.notesUrl ?? null
  } : null);
}
async function $v(e) {
  try {
    const t = await ab(e);
    ad(t), ge(t.consent === "notify" ? y("updates.checkOn") : y("updates.checkOff"));
  } catch (t) {
    Sn(y("updates.saveChoiceFailed"), t), Ov();
  }
}
R.settingUpdateCheck.addEventListener("change", () => {
  $v(R.settingUpdateCheck.checked ? "notify" : "off");
});
R.settingsForm.addEventListener("submit", (e) => {
  e.submitter?.value === "cancel" && ot.close();
});
function Ss() {
  if (!S.document || S.selection.length !== 1) return null;
  const e = S.selection[0];
  return Ve(De(S.document)).find(({ layer: t }) => t.id === e)?.layer ?? null;
}
function Ht() {
  if (!S.document) return [];
  const e = new Set(S.selection);
  return Ve(De(S.document)).map(({ layer: t }) => t).filter((t) => e.has(t.id));
}
function Lr(e, t = !1) {
  const n = Pa(e);
  if (n && (!t || e.protected || e.readOnly)) return n;
  if (!S.document) return null;
  const o = Ve(De(S.document));
  let r = o.find((s) => s.layer.id === e.id)?.parent;
  for (; r; ) {
    const s = o.find((i) => i.layer.id === r);
    if (!s) break;
    const a = Pa(s.layer);
    if (a) return a;
    r = s.parent;
  }
  return null;
}
function rt(e) {
  return Lr(e) === null;
}
function yl() {
  if (!S.document || S.selection.length === 0) return !1;
  const e = Ve(De(S.document)), t = new Set(S.selection);
  return S.selection.every((n) => {
    const o = e.find((s) => s.layer.id === n);
    if (!o || !rt(o.layer) || !ld(e, o.parent) || o.layer.transform.width <= 0 || o.layer.transform.height <= 0) return !1;
    let r = o.parent;
    for (; r; ) {
      if (t.has(r)) return !1;
      r = e.find((s) => s.layer.id === r)?.parent ?? null;
    }
    return !0;
  });
}
function U1(e, t) {
  let n = 0, o = { x: 0, y: 0 };
  const r = () => {
    window.clearTimeout(n), n = 0;
  };
  e.addEventListener("pointerdown", (s) => {
    s.pointerType !== "touch" && s.pointerType !== "pen" || (o = { x: s.clientX, y: s.clientY }, n = window.setTimeout(() => {
      Ts(o.x, o.y), navigator.vibrate?.(20);
    }, 550));
  }), e.addEventListener("pointermove", (s) => {
    Math.hypot(s.clientX - o.x, s.clientY - o.y) > 8 && r();
  }), e.addEventListener("pointerup", r), e.addEventListener("pointercancel", r);
}
let op = null, bl;
const zv = "assemblash-pan-hint-v1";
function K1() {
  try {
    return window.sessionStorage.getItem(zv) !== null;
  } catch {
    return !1;
  }
}
function G1() {
  window.clearTimeout(bl), R.canvasHints.hidden = !0;
  try {
    window.sessionStorage.setItem(zv, "panned");
  } catch {
  }
}
function X1() {
  !S.project || op === S.project || K1() || (op = S.project, R.canvasHints.hidden = !1, window.clearTimeout(bl), bl = window.setTimeout(() => {
    R.canvasHints.hidden = !0;
  }, 5e3));
}
let wl = 0;
async function Ke() {
  if (Qe(), !S.project) return;
  const e = ++wl, t = await Fr(S.project);
  e !== wl || !S.project || xo(t);
}
function xo(e, t = !1) {
  const n = t && !S.selection.length && S.document?.id === e.id && JSON.stringify(S.document.canvas) === JSON.stringify(e.canvas) && JSON.stringify(S.document.assets) === JSON.stringify(e.assets), o = S.drag?.mode === "resize" ? S.drag : jt;
  o && (e.id !== S.document?.id || Me(e) !== o.version) && Qe(), e !== sp && (sp = e, Fo += 1, zp());
  const r = S.document;
  S.document = e, bv(e), le.active && r !== e && (!r || Me(r) !== Me(e) || JSON.stringify(r) !== JSON.stringify(e)) && (le.active.record.thumbnailRevision++, Xt()), Ip(S.project, e), S.selection = S.selection.filter(
    (i) => Ve(De(e)).some(({ layer: l }) => l.id === i)
  ), R.version.textContent = Ce(Me(e)), R.canvasEmpty.hidden = !0, R.canvas.hidden = !1, R.canvasControlsRoot.hidden = !1, Rl && (Rl = !1, go(!0, !1)), X1(), $l(
    `${Ce(Math.round(e.canvas.width))} × ${Ce(Math.round(e.canvas.height))}`
  ), S.slots = e.slots ?? [], tn !== null && Me(e) !== tn && Ut();
  const s = `${S.project ?? ""}
${e.canvas.width}
${e.canvas.height}`, a = s !== Sl;
  Sl = s, Ns(), Hv(), a ? $n() : Kv(), zt(), ht(), n || mt(), Fv();
}
function Fv() {
  Y1().catch((e) => Sn("presets", e)), lR().catch((e) => Sn("history", e));
}
let xl = 0;
async function Y1() {
  if (!S.project) return;
  const e = ++xl, t = await bb(S.project);
  e === xl && (S.presets = t);
}
const J1 = 110, _v = 96, Z1 = 96;
let Wt = null, Dn = 0, vr = 0, Bv = 1, js = { x: 0, y: 0 }, id = null, lr = null, Sl = null;
function Bt() {
  R.canvas.dataset.view = Wt !== null || vr !== 0 ? "moving" : Hi.pendingKey !== null || Jn.pendingKey !== null ? "loading" : "settled";
}
const Hi = new Qg({ onIdle: Bt }), Jn = new Qg({ onIdle: Bt });
let rp = 0, cd = null, Fo = 0, sp = null, Cs = !1, ap = null, Ao = null, Io = null;
async function Vv() {
  await Promise.all([Hi.idle(), Jn.idle()]);
}
function Hv() {
  if (!S.project || !S.document) return;
  const e = S.project, t = Me(S.document), n = Fo, o = Xr();
  cd = o, rp += 1, Hi.request(`${e}
${t}
${o}
${rp}`, async (r) => {
    let s;
    try {
      s = await Sr(ds(e, t, o, { encode: "fast" }), r);
    } catch (l) {
      !r.aborted && !Dp(l) && Sn("preview", l);
      return;
    }
    const a = S.document;
    if (r.aborted || S.project !== e || !a || Fo !== n) {
      URL.revokeObjectURL(s);
      return;
    }
    const i = R.canvasImage.src;
    R.canvasImage.src = s, i.startsWith("blob:") && URL.revokeObjectURL(i), Ao = { project: e, revision: n, scale: o }, !S.drag && (tn === null || t >= tn) && Ut(), R.canvasImage.dataset.previewName = a.name ?? e, R.canvasImage.alt = y("canvas.previewAlt", { name: a.name ?? e }), Io && !Wv() && qi(), Uv(), D1();
  }), Bt();
}
function Q1() {
  !S.document || Xr() === cd || Hv();
}
function qs() {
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
function Ws(e = qs()) {
  if (!S.document) return 1;
  const t = Math.max(1, R.stageViewport.clientWidth - e.left - e.right), n = Math.max(1, R.stageViewport.clientHeight - e.top - e.bottom);
  return Math.min(
    t / S.document.canvas.width,
    n / S.document.canvas.height,
    1
  );
}
function Us() {
  return S.zoom ?? Ws();
}
function Xr() {
  if (!S.document) return 1;
  const e = Math.max(1, window.devicePixelRatio || 1);
  return Tk(S.document.canvas, Us() * e);
}
function qv() {
  return Bv * (window.devicePixelRatio || 1);
}
function Wv() {
  return !Cs || !S.document || R.canvas.hidden ? !1 : Mk(Xr(), qv());
}
function qi() {
  const e = Io;
  Io = null, e && (e.image.remove(), URL.revokeObjectURL(e.url));
}
function Uv() {
  const e = Io;
  if (!e) return;
  const t = S.document !== null && e.project === S.project && e.revision === Fo, n = Ao !== null && Ao.project === e.project && Ao.revision === e.revision;
  e.image.hidden = !(t || n);
}
function ip() {
  Cs && (Cs = !1, console.warn("the engine does not render preview regions; the editor shows the whole-canvas preview only"), qi());
}
function Kv() {
  if (!S.project || !S.document || R.canvas.hidden || !Wv()) {
    Jn.cancel();
    const f = S.document ? Xr() : 0;
    (!Cs || !S.document || R.canvas.hidden || Ao !== null && Ao.scale >= f) && qi(), Bt();
    return;
  }
  const e = S.project, t = { width: S.document.canvas.width, height: S.document.canvas.height }, n = Me(S.document), o = Fo, r = window.devicePixelRatio || 1, s = qv(), a = Ak(t, ry(R.canvas), Rs()), i = a && Ik(t, a, s, Math.round(Z1 * r));
  if (!a || !i) {
    Jn.cancel(), Bt();
    return;
  }
  const l = Io;
  if (l && l.project === e && l.revision === o && Math.abs(l.region.scale - i.scale) <= i.scale * 1e-9 && Dk(l.region, a, t, 0.5 / i.scale)) {
    Jn.cancel(), Bt();
    return;
  }
  const u = [e, o, i.scale, i.x, i.y, i.w, i.h].join(`
`);
  if (u === ap) {
    Jn.cancel(), Bt();
    return;
  }
  Jn.request(u, async (f) => {
    let m;
    try {
      const w = await Is(
        ds(e, n, i.scale, { region: i, encode: "fast" }),
        f
      ), C = $k(new Uint8Array(await w.slice(0, 24).arrayBuffer()));
      if (C && !zf(C, i.pixels)) {
        ip();
        return;
      }
      m = URL.createObjectURL(w);
    } catch (w) {
      if (f.aborted || Dp(w)) return;
      w instanceof Ze && w.code === "previewTooLarge" ? ap = u : Sn("preview", w);
      return;
    }
    const d = document.createElement("img");
    d.id = "canvas-region", d.alt = "", d.draggable = !1, d.src = m;
    const h = await d.decode().then(() => !0, () => !1), g = f.aborted || S.project !== e || !S.document || Fo !== o, v = h && zf({ width: d.naturalWidth, height: d.naturalHeight }, i.pixels);
    if (h && !v && ip(), g || !v) {
      URL.revokeObjectURL(m);
      return;
    }
    d.style.left = `${i.x / t.width * 100}%`, d.style.top = `${i.y / t.height * 100}%`, d.style.width = `${i.w / t.width * 100}%`, d.style.height = `${i.h / t.height * 100}%`, d.dataset.version = String(n), d.dataset.scale = String(i.scale), d.dataset.region = [i.x, i.y, i.w, i.h].join(",");
    const b = Io;
    Io = { project: e, revision: o, region: i, url: m, image: d }, Uv(), R.canvasImage.after(d), b && (b.image.remove(), URL.revokeObjectURL(b.url));
  }), Bt();
}
function eR() {
  Q1(), Kv();
}
function zt() {
  B1.setSnapshot({
    document: S.document,
    selectedIds: S.selection,
    query: ws,
    history: Uo,
    dock: Ir,
    thumbnails: tR()
  });
}
let cp = null, lp = null;
function tR() {
  return S.project !== cp && (cp = S.project, Rb(S.project)), !S.project || !S.document || (S.document !== lp && (lp = S.document, zp()), Ve(De(S.document)).length > Nb) ? null : {
    project: S.project,
    version: Me(S.document),
    canvas: { width: S.document.canvas.width, height: S.document.canvas.height }
  };
}
function ks(e, t) {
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
function ld(e, t) {
  let n = t;
  for (; n; ) {
    const o = e.find((r) => r.layer.id === n);
    if (!o || o.layer.transform.flipHorizontal || o.layer.transform.flipVertical) return null;
    n = o.parent;
  }
  return ks(e, t);
}
function ht() {
  if (sd.reposition(), R.overlay.replaceChildren(), !S.document) return;
  const { width: e, height: t } = S.document.canvas, n = Ve(De(S.document)), o = n.flatMap(({ layer: l, parent: u }) => {
    const f = ld(n, u);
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
      f.shiftKey || f.ctrlKey || f.metaKey ? S.selection = S.selection.includes(l.layer.id) ? S.selection.filter((m) => m !== l.layer.id) : [...S.selection, l.layer.id] : S.selection.includes(l.layer.id) || (S.selection = [l.layer.id]), zt(), mt(), ht();
    }), u.addEventListener("dblclick", (f) => {
      f.stopPropagation(), l.layer.type === "text" && Or(l.layer);
    }), u.addEventListener("contextmenu", (f) => {
      f.preventDefault(), S.selection.includes(l.layer.id) || (S.selection = [l.layer.id]), zt(), mt(), ht(), Ts(f.clientX, f.clientY);
    }), U1(u), R.overlay.append(u);
  }
  const r = o.filter(({ layer: l }) => S.selection.includes(l.id));
  if (r.length === 0) return;
  Qv(r.map(({ layer: l }) => l.id));
  const s = r.length === 1 ? {
    x: r[0].x,
    y: r[0].y,
    width: r[0].width,
    height: r[0].height
  } : Gu(r.map((l) => ({
    x: l.x,
    y: l.y,
    width: l.width,
    height: l.height,
    rotation: l.layer.transform.rotation ?? 0
  }))), a = document.createElement("div");
  if (a.className = "handle-box", a.style.left = `${s.x / e * 100}%`, a.style.top = `${s.y / t * 100}%`, a.style.width = `${s.width / e * 100}%`, a.style.height = `${s.height / t * 100}%`, a.style.transformOrigin = "center", r.length === 1 && (a.style.transform = `rotate(${r[0]?.layer.transform.rotation ?? 0}deg)`), a.dataset.ids = S.selection.join(","), a.addEventListener("contextmenu", (l) => {
    l.preventDefault(), l.stopPropagation(), Ts(l.clientX, l.clientY);
  }), r.every(({ layer: l }) => rt(l))) {
    a.addEventListener("pointerdown", (u) => Dc(u, r, s, "move")), a.addEventListener("dblclick", (u) => {
      u.stopPropagation();
      const f = r.length === 1 && r[0]?.layer.type === "text" ? r[0].layer : null;
      f && Or(f);
    }), yl() || (a.title = y("canvas.resizeUnavailable"));
    for (const u of yl() ? ["nw", "n", "ne", "e", "se", "s", "sw", "w"] : []) {
      const f = document.createElement("button");
      f.type = "button", f.className = `resize-handle handle-${u}`, f.dataset.handle = u, f.dataset.resizeHandle = u, f.setAttribute("aria-label", y("canvas.resizeHandle", { handle: u })), f.title = y("canvas.resizeHelp"), f.setAttribute("aria-description", f.title), f.dataset.i18nAttr = "title:canvas.resizeHelp;aria-description:canvas.resizeHelp", f.addEventListener("pointerdown", (m) => {
        m.stopPropagation(), Dc(m, r, s, "resize", u);
      }), a.append(f);
    }
    const l = document.createElement("button");
    l.type = "button", l.className = "rotation-handle", l.setAttribute("aria-label", y("canvas.rotateSelection")), l.dataset.i18nAttr = "aria-label:canvas.rotateSelection", l.innerHTML = '<i class="ph ph-arrow-clockwise" aria-hidden="true"></i>', l.addEventListener("pointerdown", (u) => {
      u.stopPropagation(), Dc(u, r, s, "rotate");
    }), a.append(l);
  } else
    a.classList.add("guarded"), a.title = r.map(({ layer: l }) => Lr(l)).filter(Boolean).join("; ");
  R.overlay.append(a);
}
let ud = null;
function nR(e) {
  if (!S.document) return;
  const t = S.document.canvas, n = le.active?.record.canvasDraft, o = document.createElement("form");
  o.id = "canvas-settings", o.className = "canvas-settings", o.setAttribute("aria-label", y("canvas.settingsLabel")), o.innerHTML = [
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
  Se.push(vt(r, {
    id: "canvas-width",
    label: () => y("canvas.widthPx"),
    value: n?.width ?? String(t.width),
    type: "number",
    min: 0,
    step: "any",
    onMount: (A) => {
      a = A, M();
    },
    onCommit: () => {
    }
  })), Se.push(vt(s, {
    id: "canvas-height",
    label: () => y("canvas.heightPx"),
    value: n?.height ?? String(t.height),
    type: "number",
    min: 0,
    step: "any",
    onMount: (A) => {
      i = A, M();
    },
    onCommit: () => {
    }
  }));
  const u = o.querySelector("#canvas-transparent-mount"), f = o.querySelector("#canvas-size-anchor-grid"), m = o.querySelector(".canvas-anchor-fieldset"), d = o.querySelector("#canvas-apply-mount");
  let h = n?.background ?? t.background ?? "#ffffff", g = t.backgroundImage ?? null, v = n?.transparent ?? t.background == null, b = n?.anchor ?? "top-left";
  ud = () => a && i && l && !l.disabled ? { width: a.value, height: i.value, background: h, transparent: v, anchor: b } : void 0, Ea(
    o.querySelector("#canvas-background-paint"),
    "canvas-background",
    y("common.background"),
    h,
    !1,
    (A) => {
      h = A, v = !1, x(), M();
    }
  );
  const w = () => ({
    id: "canvas-transparent",
    label: () => y("canvas.transparentBackground"),
    checked: v,
    onChange(A) {
      v = A, M();
    }
  });
  let C = is(u, w());
  Se.push(() => C());
  function x() {
    ql(() => {
      C(), C = is(u, w());
    });
  }
  const j = c1(f, b, !0, (A) => {
    b = A, M();
  });
  Se.push(j.destroy), Se.push(s1(o.querySelector("#canvas-background-image-mount"), {
    assets: S.document.assets ?? [],
    value: g,
    onChange(A) {
      g = A, me(A ? "set canvas background image" : "clear canvas background image", A ? { op: "updateCanvas", backgroundImage: A } : { op: "updateCanvas", clearBackgroundImage: !0 });
    },
    onUpload(A) {
      const k = S.project;
      k && Ne("upload canvas background image", async () => {
        const L = await Ll(k, A), P = {
          op: "updateCanvas",
          backgroundImage: { asset: L.asset.id, fit: g?.fit ?? "fill" }
        }, z = await yo(k, P, L.version);
        ge(y("status.editDone", { version: z.version })), z.document ? xo(z.document) : await Ke();
      });
    }
  })), Se.push(ft(d, {
    id: "canvas-apply",
    type: "submit",
    label: () => y("canvas.applyChanges"),
    className: "primary",
    disabled: !0,
    onMount: (A) => {
      l = A, M();
    },
    onClick: () => {
    }
  }));
  const E = () => !!(a && i && (Number(a.value) !== t.width || Number(i.value) !== t.height));
  function M() {
    if (!(!a || !i || !l)) {
      for (const A of [a, i])
        A.setCustomValidity(Number.isFinite(A.valueAsNumber) && A.valueAsNumber > 0 ? "" : y("canvas.invalidDimension"));
      m.disabled = !E(), j.setState(b, !E()), l.disabled = !E() && up(v ? null : h, t.background ?? null);
    }
  }
  o.addEventListener("input", M), o.addEventListener("change", M), o.addEventListener("submit", (A) => {
    if (A.preventDefault(), M(), !l || l.disabled || !o.reportValidity() || !a || !i) return;
    const k = v ? null : h, L = {
      op: "updateCanvas",
      ...E() ? { width: Number(a.value), height: Number(i.value), anchor: b } : {},
      ...up(k, t.background ?? null) ? {} : { background: k }
    };
    l.disabled = !0, le.active && (le.active.record.canvasDraft = void 0), me("update canvas", L);
  }), M(), e.append(o);
}
function Es(e, t) {
  const n = T1(
    e,
    t,
    !["Clip and mirror", "Appearance", "Effects", "Presets", "Slots"].includes(t)
  );
  return Xv.push(n.destroy), n.body;
}
const Gv = [], Se = [], Xv = [];
let to = 0;
function Ea(e, t, n, o, r, s, a, i, l = !1) {
  Se.push(XE(e, { id: t, label: n, value: o, disabled: r, onCommit: s, className: a, clear: i, compact: l }));
}
function up(e, t) {
  return JSON.stringify(e) === JSON.stringify(t);
}
function dp(e, t) {
  const n = Kk({ store: () => eo }, (o) => {
    me("change font", { op: "update", id: e.id, fontFamily: o });
  });
  return Gv.push(n), n.setFamily(e.fontFamily), n.setDisabled(t), n;
}
let fp = "";
function oR(e) {
  const t = e.map((n) => n.id).join(",");
  t !== fp && e.length === 1 && e[0]?.type === "text" && (So("properties"), window.matchMedia("(max-width: 720px)").matches && !yr() && En(!0)), fp = t;
}
function mt() {
  ql(rR);
}
function rR() {
  ud = null;
  for (const P of Gv.splice(0)) P.destroy();
  for (const P of Se.splice(0)) P();
  for (const P of Xv.splice(0)) P();
  il(R.inspector), il(R.advancedInspector), R.inspector.replaceChildren(), R.advancedInspector.replaceChildren();
  let e = R.advancedInspector;
  const t = (P) => (e = Es(R.advancedInspector, P), e), n = Ht(), o = n.length === 1 ? n[0] ?? null : null;
  oR(n);
  const r = n.map((P) => P.id).join(",");
  if (r !== np && (Kn.clear(), np = r), R.deleteLayer.disabled = n.length === 0 || n.some((P) => !rt(P)), R.groupLayers.disabled = n.length < 2 || n.some((P) => !rt(P)), hd(n), R.inspector.hidden = n.length === 0, sd.set(n.length ? gd(n) : [], n.some((P) => !!P.protected)), n.length === 0) {
    const P = document.createElement("p");
    if (P.className = "empty-panel-copy", P.dataset.i18n = S.document ? "editor.setCanvasHint" : "editor.openProjectHint", P.textContent = y(S.document ? "editor.setCanvasHint" : "editor.openProjectHint"), e.append(P), S.document) {
      const z = Es(R.advancedInspector, "Canvas");
      nR(z);
    }
    return;
  }
  const s = n.some((P) => !rt(P));
  let a = 0;
  const i = (P, z, F, _ = s, D = "toolbar-action", H, I = !1) => {
    const N = document.createElement("span");
    return N.className = "inspector-button-host", N.style.display = "contents", Se.push(ft(N, {
      id: `inspector-action-${++a}`,
      label: () => y(P),
      icon: z,
      className: D,
      iconOnly: I,
      tooltip: !0,
      disabled: _,
      onMount(T) {
        H?.(T);
      },
      onClick: F
    })), N;
  };
  if (o?.type === "text") {
    const P = document.createElement("label");
    P.className = "toolbar-field toolbar-font", P.append(tp("editor.fontFamily")), P.firstElementChild?.classList.add("sr-only");
    const z = dp(o, s);
    P.append(z.root), R.inspector.append(P);
    const F = document.createElement("span");
    F.className = "toolbar-field toolbar-number", Se.push(vt(F, {
      id: "toolbar-font-size",
      label: () => y("editor.fontSize"),
      title: () => y("editor.fontSize"),
      value: String(o.fontSize),
      type: "number",
      size: "xs",
      min: 1,
      disabled: s,
      className: "toolbar-font-size",
      onCommit: (H) => {
        me("change font size", {
          op: "update",
          id: o.id,
          fontSize: Number(H)
        });
      }
    })), R.inspector.append(F);
    const _ = document.createElement("div");
    _.className = "toolbar-paint", Ea(
      _,
      "text-color",
      y("editor.textColour"),
      o.color ?? "#000000",
      s,
      (H) => {
        me("change colour", { op: "update", id: o.id, color: H });
      },
      "toolbar-colour",
      void 0,
      !0
    ), R.inspector.append(_);
    for (const [H, I] of [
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
      }[H], T = i(N, I, () => {
        me(`align text ${H}`, { op: "update", id: o.id, align: H });
      }, s, "icon-button toolbar-icon", (O) => {
        const V = (o.align ?? "left") === H;
        O.dataset.textAlign = H, O.classList.toggle("selected", V), O.setAttribute("aria-pressed", String(V));
      }, !0);
      R.inspector.append(T);
    }
    const D = document.createElement("span");
    D.className = "toolbar-divider", R.inspector.append(D);
  } else {
    const P = document.createElement("span");
    P.className = "selection-label", n.length === 1 ? P.textContent = o?.type ?? y("editor.layerGeneric") : (P.dataset.i18nCount = "editor.layerCount", P.dataset.count = String(n.length), P.textContent = St("editor.layerCount", n.length)), R.inspector.append(P);
  }
  const l = n.map((P) => P.id);
  if (R.inspector.append(
    i("editor.centreHorizontally", "ph-align-center-horizontal", () => {
      me("centre horizontally", { op: "centerOnCanvas", ids: l, axis: "horizontal" });
    }, s, "toolbar-action toolbar-compact"),
    i("editor.centreVertically", "ph-align-center-vertical", () => {
      me("centre vertically", { op: "centerOnCanvas", ids: l, axis: "vertical" });
    }, s, "toolbar-action toolbar-compact"),
    i("position.title", "ph-bounding-box", () => Fn(), !1, "toolbar-action position-button")
  ), l.length > 1 && R.inspector.append(i("layers.groupButton", "ph-stack", () => {
    me("group", { op: "group", ids: l });
  })), R.inspector.append(i("editor.duplicate", "ph-copy", () => {
    Ct("duplicate", l.map((P) => ({ op: "duplicate", id: P })));
  })), !o) {
    const P = document.createElement("p");
    P.className = "empty-panel-copy";
    const z = n.filter((_) => _.type === "text"), F = z.length > 1 && new Set(z.map((_) => _.fontFamily)).size > 1;
    P.dataset.i18n = F ? "properties.mixedFonts" : "editor.selectionCountHint", P.textContent = F ? y("properties.mixedFonts") : y("editor.selectionCountHint", { count: n.length }), e.append(P);
    return;
  }
  const u = Lr(o);
  if (u) {
    const P = document.createElement("p");
    P.className = "guarded-note", P.textContent = u, e.append(P);
  }
  const f = (P, z, F, _ = "number", D, H, I = !1) => {
    const N = document.createElement("div");
    N.className = "field", Se.push(vt(N, {
      id: H ?? `field-${P.replaceAll(".", "-")}`,
      label: () => y(P),
      value: z,
      type: _,
      className: H,
      disabled: u !== null || I,
      list: D,
      scrub: P === "properties.fontSize" ? { min: 1 } : P === "properties.cornerRadius" || P === "properties.clipRadius" ? { min: 0 } : void 0,
      onCommit(T) {
        if (T === z) return;
        const O = F(T);
        O && me(`change ${y(P)}`, O);
      }
    })), e.append(N);
  }, m = (P, z, F, _, D, H = !1) => {
    const I = document.createElement("div");
    I.className = "field", Se.push(vt(I, {
      id: z,
      label: () => y(P),
      value: F,
      className: z,
      disabled: u !== null || H,
      options: _,
      onCommit: D
    })), e.append(I);
  }, d = (P, z, F, _, D) => {
    const H = document.createElement("div");
    H.className = "field paint-field", Ea(
      H,
      z,
      y(P),
      F,
      u !== null,
      (I) => {
        me(`change ${y(P)}`, _(I));
      },
      z,
      D ? {
        label: y("canvas.none"),
        className: D.className,
        title: y("canvas.removeColor", { label: y(P).toLowerCase() }),
        disabled: D.disabled,
        onClear: D.onClear
      } : void 0
    ), e.append(H);
  };
  if (o.type === "text") {
    e = t("Typography");
    const P = document.createElement("span");
    P.style.display = "contents", Se.push(ft(P, {
      id: "edit-layer-text",
      label: () => y("canvas.editText"),
      icon: "ph-pencil-simple",
      className: "wide-action edit-text-button",
      disabled: u !== null,
      onClick: () => Or(o)
    })), e.append(P);
    const z = eo.families.includes(o.fontFamily), F = document.createElement("div");
    F.className = "current-font-summary";
    const _ = document.createElement("strong");
    _.className = "current-font-family", _.textContent = o.fontFamily;
    const D = document.createElement("span");
    if (D.className = "current-font-face", D.textContent = `${o.fontWeight ?? 400} · ${o.fontStyle ?? "normal"} · ${o.fontSize} px`, F.append(_, D), z) {
      const $ = document.createElement("span");
      $.className = "current-font-specimen";
      const q = eo.faces.find(
        (G) => G.family === o.fontFamily && G.weight === (o.fontWeight ?? 400) && G.style === (o.fontStyle ?? "normal")
      );
      if (q)
        tv($, q);
      else {
        const G = document.createElement("span");
        G.className = "font-specimen-status", G.textContent = y("fonts.previewUnavailable"), $.append(G);
      }
      F.append($);
    } else {
      const $ = document.createElement("p");
      $.className = "current-font-status", $.dataset.i18n = "properties.fontMissing", $.textContent = y("properties.fontMissing");
      const q = document.createElement("span");
      q.style.display = "contents", Se.push(ft(q, {
        id: "install-fonts",
        label: () => y("fonts.installFonts"),
        className: "small",
        onClick: () => {
          Ne("fonts", () => _o(!0));
        }
      })), F.append($, q);
    }
    e.append(F);
    const H = document.createElement("label");
    H.className = "field", H.append(tp("properties.font"));
    const I = dp(o, u !== null);
    H.append(I.root), e.append(H), f("properties.fontSize", String(o.fontSize), ($) => ({ op: "update", id: o.id, fontSize: Number($) })), f("properties.lineHeight", String(o.lineHeight ?? 1.2), ($) => ({ op: "update", id: o.id, lineHeight: Number($) })), f("properties.paragraphSpacing", String(o.paragraphSpacing ?? 0), ($) => ({ op: "update", id: o.id, paragraphSpacing: Number($) }));
    const N = nv(o.fontFamily, eo.faces);
    if (N.length) {
      const $ = o.fontWeight ?? 400, q = o.fontStyle ?? "normal", G = [.../* @__PURE__ */ new Set([
        ...N.filter((X) => X.style === q).map((X) => X.weight),
        $
      ])].sort((X, ee) => X - ee);
      m(
        "properties.weight",
        "font-weight",
        String($),
        G.map((X) => ({ value: String(X), label: String(X) })),
        (X) => {
          me("change Weight", { op: "update", id: o.id, fontWeight: Number(X) });
        }
      );
    } else
      f("properties.weight", String(o.fontWeight ?? 400), ($) => ({ op: "update", id: o.id, fontWeight: Number($) }));
    f("properties.letterSpacing", String(o.letterSpacing ?? 0), ($) => ({ op: "update", id: o.id, letterSpacing: Number($) }));
    const T = o.fontStyle ?? "normal", O = o.fontWeight ?? 400, V = N.filter(($) => $.weight === O).map(($) => $.style === "oblique" ? "italic" : $.style), B = N.length ? [.../* @__PURE__ */ new Set([...V, T])] : [T];
    if (m(
      "properties.style",
      "font-style",
      o.fontStyle ?? "normal",
      B.map(($) => ({ value: $, label: $ })),
      ($) => {
        me("change font style", { op: "update", id: o.id, fontStyle: $ });
      }
    ), m(
      "properties.verticalAlign",
      "vertical-align",
      o.verticalAlign ?? "top",
      ["top", "middle", "bottom"].map(($) => ({ value: $, label: $ })),
      ($) => {
        me("change vertical align", { op: "update", id: o.id, verticalAlign: $ });
      }
    ), d(
      "properties.colour",
      "text-fill",
      o.color ?? "#000000",
      ($) => ({ op: "update", id: o.id, color: $ })
    ), d(
      "properties.strokeColour",
      "text-stroke",
      o.stroke?.color ?? "#000000",
      ($) => ({ op: "update", id: o.id, stroke: { color: $, width: o.stroke?.width ?? 1 } }),
      { className: "text-stroke-none", disabled: !o.stroke, onClear: () => {
        me("clear text stroke", { op: "update", id: o.id, stroke: null });
      } }
    ), f("properties.strokeWidth", String(o.stroke?.width ?? 1), ($) => ({ op: "update", id: o.id, stroke: { color: o.stroke?.color ?? "#000000", width: Number($) } })), S.project && S.document) {
      const $ = hp(S.project, S.document, o), q = document.createElement("div");
      e.append(q), Se.push(n1(q, {
        capture: $,
        layer: o,
        drafts: Ar,
        disabled: u !== null,
        fonts: { store: () => eo },
        submit: dR,
        reload: async () => {
          const G = await kt.outcome("reload runs", async () => {
            if (S.project !== $.project || S.document?.id !== $.document) throw new Error(y("runs.notSent"));
            const X = await Fr($.project);
            if (S.project !== $.project || S.document?.id !== $.document) throw new Error(y("runs.notSent"));
            const ee = Ve(De(X)).find((oe) => oe.layer.id === $.layer)?.layer;
            if (!ee || ee.type !== "text") throw new Error(y("runs.notSent"));
            Ar.set(Vi($), Sv(hp($.project, X, ee))), xo(X);
          });
          return G.status === "refused" ? String(G.error) : null;
        }
      }));
    }
  }
  t("Transform");
  const h = document.createElement("div");
  h.className = "property-grid";
  const g = (P, z, F) => {
    const _ = `transform-${P.split(".").at(-1)}`, D = document.createElement("div");
    D.className = "field", Se.push(vt(D, {
      id: _,
      label: () => y(P),
      value: z,
      type: "number",
      scrub: P === "properties.opacity" ? { min: 0, max: 1, step: 0.01 } : P === "properties.width" || P === "properties.height" ? { min: 1 } : {},
      className: _,
      disabled: u !== null,
      onCommit(H) {
        const I = F(H);
        I && me(`change ${y(P)}`, I);
      }
    })), h.append(D);
  }, v = o.transform;
  if (g("properties.x", String(v.x), (P) => pp(o, Number(P), v.y)), g("properties.y", String(v.y), (P) => pp(o, v.x, Number(P))), g("properties.width", String(v.width), (P) => mp(o, Number(P), v.height)), g("properties.height", String(v.height), (P) => mp(o, v.width, Number(P))), g("properties.rotation", String(v.rotation ?? 0), (P) => ({ op: "rotate", id: o.id, degrees: Number(P) })), g("properties.opacity", String(o.opacity ?? 1), (P) => ({ op: "update", id: o.id, opacity: Number(P) })), e.append(h), (o.type === "image" || o.type === "svg") && (e = t("Media"), m(
    "properties.fit",
    "layer-fit",
    o.fit ?? "fill",
    Pb.map((P) => ({ value: P, label: P })),
    (P) => {
      me("change fit", { op: "update", id: o.id, fit: P });
    }
  ), o.type === "image")) {
    const P = F1(o), z = _1(o), F = z?.width ?? null, _ = z?.height ?? null, D = typeof F == "number" && F > 0 && typeof _ == "number" && _ > 0, H = document.createElement("p");
    H.className = "hint";
    const I = D ? "canvas.cropAvailableHint" : "canvas.cropUnavailableHint";
    H.dataset.i18n = I, H.textContent = y(I), e.append(H);
    const N = P ?? { x: 0, y: 0, width: F ?? 0, height: _ ?? 0 }, T = ($, q, G, X) => {
      f($, String(G), (ee) => X(Number(ee)), "number", void 0, q, !D);
    }, O = ($) => !Number.isFinite($.x) || !Number.isFinite($.y) || !($.width > 0) || !($.height > 0) ? null : { op: "update", id: o.id, crop: $ };
    T("canvas.cropX", "crop-x", N.x, ($) => O({ ...N, x: $ })), T("canvas.cropY", "crop-y", N.y, ($) => O({ ...N, y: $ })), T("canvas.cropWidth", "crop-width", N.width, ($) => O({ ...N, width: $ })), T("canvas.cropHeight", "crop-height", N.height, ($) => O({ ...N, height: $ }));
    const V = document.createElement("div");
    V.className = "field";
    const B = document.createElement("span");
    B.style.display = "contents", Se.push(ft(B, {
      id: "clear-image-crop",
      label: () => y("canvas.clearCrop"),
      title: () => y("canvas.wholeImage"),
      className: "small crop-clear",
      disabled: u !== null || P === null,
      onClick: () => {
        me("clear crop", { op: "update", id: o.id, crop: null });
      }
    })), V.append(B), e.append(V);
  }
  const b = pb(o);
  if (b) {
    e = t("Generated");
    const P = document.createElement("p");
    if (P.className = "hint", P.dataset.i18n = "generated.inspectorHint", P.textContent = y("generated.inspectorHint"), e.append(P), b.kind === "chart") {
      const _ = typeof b.spec.type == "string" ? b.spec.type : "bar";
      m(
        "generated.chartType",
        "generated-layer-chart-type",
        _,
        kp.map((D) => ({ value: D, label: y(cv[D]) })),
        (D) => {
          D !== _ && Ne("change chart type", async () => {
            if (!S.project || !S.document) return;
            const H = await Nd(
              S.project,
              o.id,
              { chartType: D },
              Me(S.document)
            );
            ge(y("generated.regeneratedVersion", { version: H.version })), await Ke();
          });
        }
      );
    }
    const z = document.createElement("div");
    z.className = "field";
    const F = document.createElement("span");
    F.style.display = "contents", Se.push(ft(F, {
      id: "generated-layer-replace-spec",
      label: () => y("generated.replaceSpec"),
      title: () => y("generated.replaceSpecTitle"),
      className: "small",
      disabled: u !== null,
      onClick: () => Mv.replace(b.kind, b.spec, (_) => wy("replace generated spec", async () => {
        if (!S.project || !S.document || !("spec" in _)) return;
        const D = await Nd(
          S.project,
          o.id,
          { spec: _.spec },
          Me(S.document)
        );
        ge(y("generated.regeneratedVersion", { version: D.version })), await Ke();
      }))
    })), z.append(F), e.append(z);
  }
  if (o.type === "shape") {
    e = t("Shape");
    const P = Ol(o), z = o.stroke?.color ?? Nv, F = o.stroke?.width ?? Pv, _ = ($, q, G, X, ee, oe) => {
      const ne = document.createElement("div");
      ne.className = "field shape-field";
      const fe = document.createElement("span");
      fe.dataset.i18n = $, fe.textContent = y($);
      const Y = document.createElement("span");
      Y.className = "shape-paint", Ea(
        Y,
        q,
        y($),
        G,
        u !== null,
        (W) => {
          me(`change ${y($)}`, ee(W));
        },
        q,
        {
          label: y("canvas.none"),
          className: `small ${q}-none`,
          title: y("canvas.removeColor", { label: y($).toLowerCase() }),
          disabled: !X,
          onClear: () => {
            me(`clear ${y($)}`, oe());
          }
        }
      ), X || (Y.title = y("canvas.noColor", { label: y($).toLowerCase() })), ne.append(fe, Y), e.append(ne);
    };
    _(
      "properties.fill",
      "shape-fill",
      o.fill ?? od,
      !!o.fill,
      ($) => ({ op: "update", id: o.id, fill: $ }),
      () => ({ op: "update", id: o.id, fill: null })
    ), _(
      "properties.stroke",
      "shape-stroke",
      z,
      !!o.stroke,
      ($) => ({ op: "update", id: o.id, stroke: { color: $, width: F } }),
      () => ({ op: "update", id: o.id, stroke: null })
    ), f(
      "properties.strokeWidth",
      String(F),
      ($) => ({
        op: "update",
        id: o.id,
        stroke: { color: z, width: Number($) }
      }),
      "number",
      void 0,
      "shape-stroke-width"
    ), P === "rect" && f(
      "properties.cornerRadius",
      String(mb(o)),
      ($) => ({ op: "update", id: o.id, cornerRadius: Number($) }),
      "number",
      void 0,
      "shape-corner-radius"
    );
    const D = ($, q) => {
      const G = Kn.get(q);
      if (!G) return;
      const X = document.createElement("span");
      X.className = `control-error ${q}-note`, X.textContent = G, $.append(X);
    }, H = ($) => (q) => {
      Kn.set(
        $,
        q instanceof Ze ? Hs(q) : String(q)
      ), mt();
    }, I = document.createElement("div");
    I.className = "field shape-field shape-path";
    const N = o.shape, T = P === "path" && typeof N.d == "string" ? N.d : "";
    Se.push(vt(I, {
      id: "shape-path-d",
      label: () => y("canvas.pathData"),
      type: "textarea",
      value: T,
      className: "shape-path-d",
      rows: 3,
      maxLength: 2048,
      disabled: u !== null,
      onCommit: ($) => {
        const q = $.trim();
        !q || q === T || (Kn.delete("path-d"), me("set path data", {
          op: "update",
          id: o.id,
          shape: { kind: "path", d: q }
        }, H("path-d")));
      }
    })), D(I, "path-d"), e.append(I);
    const O = document.createElement("div");
    O.className = "field shape-field shape-dash-row";
    const V = (o.stroke?.dashArray ?? []).join(", ");
    Se.push(vt(O, {
      id: "shape-dash",
      label: () => y("canvas.dashPattern"),
      type: "text",
      value: V,
      className: "shape-dash",
      placeholder: y("canvas.dashExample"),
      disabled: u !== null,
      onCommit: ($) => {
        const q = $.trim();
        Kn.delete("dash");
        const G = q ? q.split(",").map((ee) => Number(ee.trim())) : [];
        if (G.some((ee) => !Number.isFinite(ee) || ee <= 0)) {
          Kn.set("dash", y("canvas.dashPositiveError")), mt();
          return;
        }
        if (G.length > Pd) {
          Kn.set("dash", y("canvas.dashMaxError", { count: Pd })), mt();
          return;
        }
        const X = {
          ...o.stroke ?? { color: z, width: F },
          dashArray: G.length ? G : null
        };
        me("change dash pattern", { op: "update", id: o.id, stroke: X }, H("dash"));
      }
    })), D(O, "dash"), e.append(O);
    const B = ($, q, G, X) => {
      const ee = o.stroke?.[G], oe = typeof ee == "string" ? ee : null, ne = oe && !X.includes(oe) ? [...X, oe] : [...X];
      m($, q, oe ?? X[0] ?? "", ne.map((fe) => ({ value: fe, label: fe })), (fe) => {
        const Y = {
          ...o.stroke ?? { color: z, width: F },
          [G]: fe
        };
        me(`change ${y($).toLowerCase()}`, { op: "update", id: o.id, stroke: Y });
      });
    };
    if (B("properties.lineCap", "shape-stroke-cap", "lineCap", ["butt", "round", "square"]), B("properties.lineJoin", "shape-stroke-join", "lineJoin", ["miter", "round", "bevel"]), P === "line") {
      const $ = (q, G, X) => {
        const ee = N[X], oe = typeof ee == "string" && ee !== "none" && !["arrow", "circle"].includes(ee) ? ["none", "arrow", "circle", ee] : ["none", "arrow", "circle"];
        m(
          q,
          G,
          typeof ee == "string" ? ee : "none",
          oe.map((ne) => ({ value: ne, label: ne })),
          (ne) => {
            me(`change ${y(q).toLowerCase()}`, {
              op: "update",
              id: o.id,
              [X]: ne
            });
          }
        );
      };
      $("properties.markerStart", "shape-marker-start", "markerStart"), $("properties.markerEnd", "shape-marker-end", "markerEnd");
    }
  }
  e = t("Clip and mirror");
  const w = z1(o), C = [...$1];
  w && !C.includes(w) && C.push(w), m("properties.clip", "clip-shape", w ?? "none", ["none", ...C].map((P) => ({ value: P, label: P })), (P) => {
    if (P === (w ?? "none")) return;
    const z = P === "none" ? null : P === "rect" ? { shape: "rect", cornerRadius: ep(o) } : { shape: P };
    me("change clip", { op: "update", id: o.id, clip: z });
  }), w === "rect" && f(
    "properties.clipRadius",
    String(ep(o)),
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
  const j = (P, z, F, _) => {
    const D = document.createElement("div");
    D.className = "field checkbox", Se.push(is(D, {
      id: z,
      label: () => y(P),
      checked: _,
      disabled: u !== null,
      className: z,
      onChange: (H) => {
        me(y(P).toLowerCase(), { op: "update", id: o.id, [F]: H });
      }
    })), x.append(D);
  };
  j("properties.flipHorizontal", "flip-horizontal", "flipHorizontal", o.transform.flipHorizontal ?? !1), j("properties.flipVertical", "flip-vertical", "flipVertical", o.transform.flipVertical ?? !1), e.append(x), e = t("Appearance");
  const E = o.blendMode ?? "normal", M = (P) => {
    me("change blend mode", { op: "update", id: o.id, blendMode: P });
  };
  m(
    "properties.blendMode",
    "blend-mode",
    E,
    Pp.map((P) => ({ value: P, label: () => y(`blend.${P}`) })),
    M
  ), Se.push(jv(e, {
    kind: "blend",
    current: E,
    disabled: u !== null,
    choose: M
  })), sR(R.advancedInspector, o, u !== null), aR(R.advancedInspector, o, u !== null), iR(R.advancedInspector, o);
  const A = document.createElement("div");
  A.className = "property-flags";
  const k = document.createElement("div");
  k.className = "field checkbox", Se.push(is(k, {
    id: "layer-visible",
    label: () => y("properties.visible"),
    checked: o.visible ?? !0,
    disabled: u !== null,
    onChange: (P) => {
      me("show/hide", { op: "setVisible", id: o.id, visible: P });
    }
  }));
  const L = document.createElement("div");
  L.className = "field checkbox", Se.push(is(L, {
    id: "layer-locked",
    label: () => y("properties.locked"),
    checked: o.locked ?? !1,
    disabled: Lr(o, !0) !== null,
    onChange: (P) => {
      me(P ? "lock layer" : "unlock layer", { op: "setLocked", id: o.id, locked: P });
    }
  })), A.append(k, L), e.append(A);
}
function Ic(e) {
  const t = ss.find((n) => n === e);
  return t ? y(`effects.${t}`) : e.replace(/([A-Z])/g, " $1").replace(/^./, (n) => n.toUpperCase());
}
function sR(e, t, n) {
  const o = t.effects ?? [], r = Es(e, "Effects"), s = (m) => {
    me("effects", { op: "update", id: t.id, effects: m });
  };
  for (const [m, d] of o.entries()) {
    const h = document.createElement("div");
    h.className = "effect-row", h.dataset.effect = d.type;
    const g = document.createElement("span");
    g.className = "effect-name", g.textContent = Ic(d.type), ss.some((x) => x === d.type) && (g.dataset.i18n = `effects.${d.type}`), h.append(g);
    const v = vb(d);
    v.length > 1 && h.classList.add("multi");
    const b = (x) => {
      const j = document.createElement("span");
      j.className = "effect-input-host";
      const E = `effect-${t.id}-${m}-${x.name}`;
      return Se.push(vt(j, {
        id: E,
        label: () => `${Ic(d.type)} ${x.name === "degrees" ? y("effects.degrees") : d.type === "invert" && x.name === "amount" ? y("effects.amount") : x.name}`,
        value: String(x.value),
        type: x.kind === "color" ? "text" : "number",
        step: x.kind === "number" ? x.name === "degrees" ? "1" : "0.05" : void 0,
        disabled: n,
        onMount: (M) => {
          M.dataset.field = x.name;
        },
        onCommit: (M) => {
          const A = x.kind === "color" ? M.trim() : Number(M);
          typeof A == "number" && !Number.isFinite(A) || A !== x.value && s(o.map((k, L) => L === m ? { ...k, [x.name]: A } : k));
        }
      })), j;
    };
    if (v.length === 1 && v[0])
      h.append(b(v[0]));
    else if (v.length > 1) {
      const x = document.createElement("span");
      x.className = "effect-fields";
      for (const j of v) {
        const E = document.createElement("label");
        E.className = "effect-field";
        const M = document.createElement("span");
        M.textContent = j.name, E.append(M, b(j)), x.append(E);
      }
      h.append(x);
    }
    const w = (x) => {
      const j = [...o], E = j[m], M = j[x];
      !E || !M || (j[m] = M, j[x] = E, s(j));
    }, C = (x, j, E, M, A) => {
      const k = document.createElement("span");
      return k.style.display = "contents", Se.push(ft(k, {
        id: `effect-action-${t.id}-${m}-${x}`,
        className: x,
        label: j,
        title: j,
        icon: E,
        disabled: M,
        onClick: A
      })), k;
    };
    h.append(
      C("small effect-up", y("effects.moveUp", { effect: d.type }), "ph-arrow-up", n || m === 0, () => w(m - 1)),
      C("small effect-down", y("effects.moveDown", { effect: d.type }), "ph-arrow-down", n || m === o.length - 1, () => w(m + 1)),
      C("small effect-remove", y("effects.remove"), "ph-trash", n, () => s(o.filter((x, j) => j !== m)))
    ), r.append(h);
  }
  const a = document.createElement("div");
  a.className = "effect-add-row";
  const i = (m) => s([...o, Cb(m)]);
  let l = ss[0] ?? "brightness";
  const u = document.createElement("span");
  Se.push(vt(u, {
    id: `effect-chooser-${t.id}`,
    label: () => y("effects.choose"),
    value: l,
    className: "effect-chooser",
    disabled: n,
    options: ss.map((m) => ({ value: m, label: () => Ic(m) })),
    onCommit: (m) => {
      l = m;
    }
  }));
  const f = document.createElement("span");
  f.style.display = "contents", Se.push(ft(f, {
    id: `effect-add-${t.id}`,
    className: "effect-add",
    icon: "ph-plus",
    label: () => y("effects.add"),
    disabled: n,
    onClick: () => {
      const m = R.advancedInspector.querySelector(".effect-chooser");
      m && (l = m.value), i(l);
    }
  })), a.append(u, f), r.append(a), Se.push(jv(r, { kind: "effects", disabled: n, choose: i }));
}
function aR(e, t, n) {
  const o = Es(e, "Presets");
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
    u.style.display = "contents", Se.push(ft(u, {
      id: `preset-apply-${++to}`,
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
    const f = document.createElement("span");
    f.style.display = "contents", Se.push(ft(f, {
      id: `preset-remove-${++to}`,
      label: () => y("common.delete"),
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
  s.style.display = "contents", Se.push(ft(s, {
    id: `preset-save-${++to}`,
    label: () => y("presets.saveStyle"),
    onClick: () => {
      Vs("presets.saveTitle", "presets.name", "presets.saveButton", (a) => {
        me(`define ${a}`, {
          op: "definePreset",
          preset: { name: a, properties: yb(t) }
        });
      });
    }
  })), r.append(s), o.append(r);
}
function iR(e, t) {
  const n = Es(e, "Slots");
  for (const i of S.slots) {
    const l = document.createElement("div");
    l.className = "slot-row";
    const u = document.createElement("span");
    u.className = "effect-name", u.textContent = `${i.name}${i.required ? " *" : ""}`, u.title = i.description ?? `${i.kind ?? "text"} → ${i.layer}`, i.layer === t.id && u.classList.add("slot-on-this-layer"), l.append(u);
    const f = document.createElement("span");
    f.style.display = "contents", Se.push(ft(f, {
      id: `slot-edit-${++to}`,
      label: () => y("common.edit"),
      className: "small slot-edit",
      title: () => y("slots.editHint", { name: i.name }),
      onMount(d) {
        d.dataset.slot = i.name, d.dataset.slotName = i.name;
      },
      onClick: () => cR(l, i)
    })), l.append(f);
    const m = document.createElement("span");
    m.style.display = "contents", Se.push(ft(m, {
      id: `slot-remove-${++to}`,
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
  s.style.display = "contents", Se.push(vt(s, {
    id: `slot-kind-${++to}`,
    label: () => y("slots.kind"),
    value: r,
    className: "slot-kind-select",
    options: ["text", "image", "color"].map((i) => ({ value: i, label: i })),
    onCommit: (i) => {
      r = i;
    }
  }));
  const a = document.createElement("span");
  a.style.display = "contents", Se.push(ft(a, {
    id: `slot-offer-${++to}`,
    label: () => y("slots.offer"),
    onClick: () => {
      Vs("slots.createTitle", "slots.name", "slots.createButton", (i) => {
        me(`offer ${i}`, {
          op: "defineSlot",
          slot: { name: i, layer: t.id, kind: r }
        });
      });
    }
  })), o.append(s, a), n.append(o);
}
function cR(e, t) {
  e.replaceChildren();
  const n = document.createElement("span"), o = document.createElement("span"), r = document.createElement("span"), s = document.createElement("span"), a = document.createElement("span");
  for (const u of [n, o, r, s, a]) u.style.display = "contents";
  e.append(n, o, r, s, a);
  const i = ++to;
  Se.push(vt(n, {
    id: `slot-edit-name-${i}`,
    label: () => y("slots.name"),
    value: t.name,
    className: "slot-edit-name",
    onCommit: () => {
    }
  })), Se.push(vt(o, {
    id: `slot-edit-kind-${i}`,
    label: () => y("slots.kind"),
    value: t.kind ?? "text",
    className: "slot-edit-kind",
    options: ["text", "image", "color"].map((u) => ({ value: u, label: u })),
    onCommit: () => {
    }
  })), Se.push(vt(r, {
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
      mt();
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
  Se.push(ft(s, {
    id: `slot-edit-save-${i}`,
    label: () => y("common.save"),
    className: "small slot-edit-save",
    onClick: () => l(!0)
  })), Se.push(ft(a, {
    id: `slot-edit-cancel-${i}`,
    label: () => y("common.cancel"),
    className: "small",
    onClick: () => l(!1)
  })), e.addEventListener("keydown", (u) => {
    u.key === "Enter" && (u.preventDefault(), l(!0)), u.key === "Escape" && (u.preventDefault(), u.stopPropagation(), l(!1));
  }), e.querySelector(".slot-edit-name")?.focus();
}
let jl = 0;
async function lR() {
  if (!S.project) return;
  const e = ++jl, t = await wb(S.project);
  e === jl && (Uo = t, Ko(), zt(), R.undo.disabled = t.position === 0, R.redo.disabled = t.position >= t.head);
}
function pp(e, t, n) {
  const o = t - e.transform.x, r = n - e.transform.y;
  return o === 0 && r === 0 ? null : { op: "move", id: e.id, dx: o, dy: r };
}
function mp(e, t, n) {
  return t === e.transform.width && n === e.transform.height ? null : { op: "resize", id: e.id, width: t, height: n };
}
function uR(e) {
  if (!("id" in e) || e.op !== "update") return null;
  const t = e.id;
  if (typeof t != "string") return null;
  const n = Object.keys(e).filter((o) => o !== "op" && o !== "id" && o !== "expectedVersion").sort();
  return n.length > 0 ? `update:${t}:${n.join(",")}` : null;
}
function Yv(e) {
  if (!S.document) return !1;
  let t = !1;
  for (const n of e)
    if (n.op === "move" || n.op === "resize" || n.op === "rotate") {
      const o = Ve(De(S.document)).find(({ layer: r }) => r.id === n.id)?.layer;
      if (!o) continue;
      n.op === "move" ? (o.transform.x += n.dx, o.transform.y += n.dy) : n.op === "resize" ? (o.transform.width = n.width, o.transform.height = n.height) : o.transform.rotation = n.degrees, t = !0;
    }
  return t && (ht(), ei() && hd(Ht())), t;
}
function Jv() {
  const e = S.project, t = S.document ? structuredClone(S.document) : null;
  return () => {
    if (!t || S.project !== e) return;
    const n = S.document;
    if (n && Me(n) === Me(t)) {
      Ut(), S.document = t, zt(), ht(), mt();
      return;
    }
    Ne("reload", Ke);
  };
}
function hp(e, t, n) {
  return { project: e, document: t.id, layer: n.id, version: Me(t), text: n.text, runs: n.runs ?? [] };
}
async function dR(e) {
  const t = QE(e);
  if (!t) return { status: "applied" };
  let n = !1;
  const o = await kt.outcome("apply runs", async () => {
    const r = e.capture;
    if (S.project !== r.project || S.document?.id !== r.document || S.selection.length !== 1 || S.selection[0] !== r.layer) throw new Error(y("runs.notSent"));
    const s = Ve(De(S.document)).find((l) => l.layer.id === r.layer)?.layer;
    if (!s || Lr(s)) throw new Error(y("runs.notSent"));
    const a = await yo(r.project, t, r.version);
    n = !0;
    const i = a.document ?? await Fr(r.project);
    if (S.project !== r.project || S.document?.id !== r.document) throw new Error(y("runs.notSent"));
    Ar.delete(Vi(r)), xo(i), ge(y("status.editDone", { version: a.version }));
  });
  return o.status === "applied" ? { status: "applied" } : (Sn("apply runs", o.error), { status: n ? "committed" : o.error instanceof Ze ? "refused" : "unknown", error: n ? y("runs.committed") : o.error instanceof Ze ? Hs(o.error) : `${y("runs.failed")} ${String(o.error)}` });
}
async function me(e, t, n) {
  if (!S.project || !S.document) return;
  const o = S.project, r = Jv();
  let s = !1;
  Yv([t]), await kt.enqueue({
    label: e,
    coalesceKey: uR(t),
    run: async () => {
      if (S.project !== o || !S.document) {
        ge(y("status.editNotSent"), "error");
        return;
      }
      const a = await yo(
        o,
        t,
        Me(S.document)
      );
      s = !0, ge(y("status.editDone", { version: a.version })), a.created?.length && (S.selection = a.created), a.document ? xo(a.document) : await Ke();
    },
    onError: (a) => {
      s || r(), n && n(a), Sn(e, a);
    },
    onSuperseded: r
  });
}
async function fR(e, t) {
  await Ct(e, t);
}
async function Ct(e, t, n) {
  if (!S.project || !S.document || t.length === 0) return;
  const o = S.project, r = Jv();
  let s = !1;
  Yv(t), await kt.enqueue({
    label: e,
    coalesceKey: null,
    run: async () => {
      if (S.project !== o || !S.document || n && !Ks(n)) {
        r(), Ut(), ge(y("status.editNotSent"), "error");
        return;
      }
      const a = await Tb(
        o,
        e,
        t,
        n?.version ?? Me(S.document)
      );
      s = !0, a.created?.length && (S.selection = a.created), ge(y("status.editDone", { version: a.version })), a.document ? xo(a.document) : await Ke();
    },
    onError: (a) => {
      s || r(), Sn(e, a);
    }
  });
}
function Dc(e, t, n, o, r) {
  if (e.preventDefault(), !S.document || R.canvas.getBoundingClientRect().width === 0 || S.drag && S.drag.pointerId !== e.pointerId || o === "resize" && !yl()) return;
  Qe();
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
    version: Me(S.document),
    generation: ++rd,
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
  }, !pR(S.drag)) {
    tn !== null && Ut(), gp(S.drag);
    const a = Mt;
    !S.drag.previewActive && a && a.pending.then(() => {
      S.drag && Mt === a && gp(S.drag);
    });
  }
  try {
    s.setPointerCapture?.(e.pointerId);
  } catch {
    e.isTrusted && Qe();
  }
}
function pR(e) {
  return e.mode !== "move" || !S.document || bs === null || tn !== Me(S.document) ? !1 : (e.adoptedDelta = bs, e.previewActive = !0, fd(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0), !0);
}
function dd(e) {
  return !S.project || !S.document ? null : `${S.project}:${Fo}:${[...e].sort().join(",")}`;
}
function Zv() {
  const e = Mt;
  if (Mt = null, !!e) {
    e.baseUrl && !Mo.includes(e.baseUrl) && URL.revokeObjectURL(e.baseUrl), e.selectionUrl && !Mo.includes(e.selectionUrl) && URL.revokeObjectURL(e.selectionUrl);
    for (const t of e.items ?? []) Mo.includes(t.url) || URL.revokeObjectURL(t.url);
  }
}
async function Qv(e) {
  const t = dd(e);
  if (!t || !S.project || !S.document) return;
  if (Mt?.key === t) return Mt.pending;
  Zv();
  const n = S.project, o = Me(S.document), r = Xr(), s = {
    key: t,
    pending: Promise.resolve()
  };
  return Mt = s, s.pending = Promise.all([
    Sr(ds(n, o, r, { exclude: e, encode: "fast" })),
    Sr(ds(n, o, r, { only: e, encode: "fast" }))
  ]).then(([a, i]) => {
    if (Mt !== s) {
      URL.revokeObjectURL(a), URL.revokeObjectURL(i);
      return;
    }
    s.baseUrl = a, s.selectionUrl = i;
  }).catch(() => {
    Mt === s && (Mt = null);
  }), s.pending;
}
function gp(e) {
  if (e.mode === "resize") {
    Ka(e);
    return;
  }
  const t = Mt;
  if (e.previewActive || t?.key !== dd(e.ids) || !t.baseUrl || !t.selectionUrl) return;
  const n = document.createElement("img");
  n.id = "drag-preview-base", n.className = "drag-preview-image", n.alt = "", n.src = t.baseUrl;
  const o = document.createElement("img");
  o.id = "drag-preview-selection", o.className = "drag-preview-image drag-preview-selection", o.alt = "", o.src = t.selectionUrl, R.overlay.before(n, o), R.canvasImage.classList.add("drag-preview-hidden"), Mo = [t.baseUrl, t.selectionUrl], e.previewActive = !0, fd(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0);
}
function Ut() {
  document.getElementById("drag-preview-base")?.remove(), document.getElementById("drag-preview-selection")?.remove(), document.querySelectorAll("[data-resize-preview-item]").forEach((e) => e.remove()), R.canvasImage.classList.remove("drag-preview-hidden");
  for (const e of Mo) URL.revokeObjectURL(e);
  Mo = [], tn = null, bs = null, Zv();
}
function Ua(e) {
  return e.handle?.length === 2 && e.origins.length === 1 && e.origins[0]?.layer.type === "image" ? !e.shift : e.shift;
}
function Ks(e) {
  if (e.cancelled || e.generation !== rd || S.project !== e.project || !S.document || Me(S.document) !== e.version) return !1;
  const t = Ve(De(S.document));
  return e.ids.every((n) => {
    const o = t.find((r) => r.layer.id === n);
    return o && rt(o.layer) && ld(t, o.parent) !== null;
  });
}
function Cl(e) {
  e.capture.hasPointerCapture?.(e.pointerId) && e.capture.releasePointerCapture(e.pointerId);
}
function Qe() {
  const e = S.drag?.mode === "resize" ? S.drag : jt;
  e && (e.cancelled = !0, rd += 1, S.drag === e && (S.drag = null), jt = null, Cl(e), Ut(), delete R.canvas.dataset.resizePreview, ht());
}
function ey(e, t, n) {
  const o = yk(
    e.bounds,
    e.origins.length === 1 ? e.origins[0].rotation : 0,
    e.handle ?? "se",
    t,
    n,
    { ratio: Ua(e), centre: e.alt },
    e.origins
  ), r = e.measurement;
  return o && r?.height !== void 0 && r.width === o.width && r.epoch === e.epoch && !Ua(e) && (o.y += (o.height - r.height) / 2, o.height = r.height), o && Object.values(o).every(Number.isFinite) ? o : null;
}
function ty(e, t) {
  return e.origins.map((n) => ({ origin: n, next: e.origins.length === 1 ? t : Zg(
    { x: n.absoluteX, y: n.absoluteY, width: n.width, height: n.height },
    e.bounds,
    t,
    !0
  ) }));
}
function mR(e, t) {
  const n = e.origins[0];
  if (e.origins.length !== 1 || n?.layer.type !== "text" || Ua(e) || e.handle !== "e" && e.handle !== "w" || t.width === e.bounds.width || e.measurement?.width === t.width && e.measurement.epoch === e.epoch) return;
  const o = { width: t.width, epoch: e.epoch, pending: Promise.resolve(), height: void 0 };
  e.measurement = o, o.pending = Op(e.project, n.id, t.width).then((r) => {
    if (!Ks(e) || e.measurement !== o || e.epoch !== o.epoch || Ua(e)) return;
    const s = Math.max(1, Math.ceil(r.height));
    Number.isFinite(s) && (o.height = s, S.drag === e && Wi(e));
  }).catch(() => {
  });
}
function rs(e) {
  (e.previewActive || tn !== null || document.querySelector(".drag-preview-image")) && Ut(), e.previewActive = !1, R.canvas.dataset.resizePreview = "handles-only";
}
function Ka(e) {
  if (!S.document || e.cancelled || !Ks(e)) return;
  const t = e.next, n = bk(S.document, e.ids), o = t ? ty(e, t) : [], r = o.some(({ origin: u, next: f }) => [
    { x: u.absoluteX, y: u.absoluteY, width: u.width, height: u.height },
    f
  ].some((m) => {
    const d = Va({ ...m, rotation: u.rotation });
    return d.x < 0 || d.y < 0 || d.x + d.width > S.document.canvas.width || d.y + d.height > S.document.canvas.height;
  })), s = R.canvasImage.getBoundingClientRect(), a = s.width === S.document.canvas.width && s.height === S.document.canvas.height;
  if (!t || !n || r || !a) {
    rs(e);
    return;
  }
  const i = Mt;
  if (!i || i.key !== dd(e.ids) || !i.baseUrl) {
    rs(e), Qv(e.ids).then(() => {
      S.drag === e && Ka(e);
    });
    return;
  }
  if (!i.items) {
    rs(e), i.itemsPending ??= (async () => {
      const u = [];
      try {
        for (const f of n) u.push({ id: f.id, url: await Sr(ds(e.project, e.version, Xr(), { only: [f.id], encode: "fast" })) });
        if (Mt !== i) {
          for (const f of u) URL.revokeObjectURL(f.url);
          return;
        }
        i.items = u, S.drag === e && Ka(e);
      } catch {
        for (const f of u) URL.revokeObjectURL(f.url);
      }
    })();
    return;
  }
  const l = i.items.map((u) => {
    const f = o.find(({ origin: m }) => m.id === u.id);
    return wk(
      f.origin.layer,
      { x: f.origin.absoluteX, y: f.origin.absoluteY, width: f.origin.width, height: f.origin.height },
      f.next
    );
  });
  if (l.some((u) => !u)) {
    rs(e);
    return;
  }
  if (!e.previewActive) {
    const u = document.createElement("img");
    u.id = "drag-preview-base", u.className = "drag-preview-image", u.alt = "", u.src = i.baseUrl, u.style.objectFit = "contain", R.overlay.before(u);
    for (const f of i.items) {
      const m = document.createElement("img");
      m.className = "drag-preview-image drag-preview-selection", m.dataset.resizePreviewItem = f.id, m.alt = "", m.src = f.url, m.style.objectFit = "contain", R.overlay.before(m);
    }
    R.canvasImage.classList.add("drag-preview-hidden"), Mo = [i.baseUrl, ...i.items.map((f) => f.url)], e.previewActive = !0;
  }
  for (let u = 0; u < i.items.length; u += 1) {
    const f = document.querySelector(`[data-resize-preview-item="${CSS.escape(i.items[u].id)}"]`), m = l[u];
    f.style.transformOrigin = "0 0", f.style.transform = `matrix(${m[0]},${m[1]},${m[2]},${m[3]},${m[4] * s.width / S.document.canvas.width},${m[5] * s.height / S.document.canvas.height})`;
  }
  R.canvas.dataset.resizePreview = "items";
}
function Wi(e) {
  if (!Ks(e)) {
    Qe();
    return;
  }
  const t = ey(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0);
  if (e.invalid = t === null, e.next = t ?? void 0, !t) {
    rs(e);
    return;
  }
  mR(e, t);
  const n = R.overlay.querySelector(".handle-box");
  n && S.document && (n.style.left = `${t.x / S.document.canvas.width * 100}%`, n.style.top = `${t.y / S.document.canvas.height * 100}%`, n.style.width = `${t.width / S.document.canvas.width * 100}%`, n.style.height = `${t.height / S.document.canvas.height * 100}%`), Ka(e);
}
function fd(e, t, n) {
  if (e.mode === "resize") {
    Wi(e);
    return;
  }
  if (!S.document || !e.previewActive) return;
  const o = document.getElementById("drag-preview-selection");
  if (!o) return;
  const r = S.document.canvas;
  if (o.style.transformOrigin = "0 0", e.mode === "move")
    o.style.transform = `translate(${((e.adoptedDelta?.x ?? 0) + t) / r.width * 100}%, ${((e.adoptedDelta?.y ?? 0) + n) / r.height * 100}%)`;
  else {
    const s = R.canvas.getBoundingClientRect(), a = s.left + (e.bounds.x + e.bounds.width / 2) / r.width * s.width, i = s.top + (e.bounds.y + e.bounds.height / 2) / r.height * s.height, l = Math.atan2(e.startY - i, e.startX - a), u = Math.atan2(e.startY + n / Nn() - i, e.startX + t / Nn() - a);
    o.style.transformOrigin = `${(e.bounds.x + e.bounds.width / 2) / r.width * 100}% ${(e.bounds.y + e.bounds.height / 2) / r.height * 100}%`, o.style.transform = `rotate(${(u - l) * 180 / Math.PI}deg)`;
  }
}
function Nn() {
  const e = R.canvas.getBoundingClientRect();
  return S.document && e.width !== 0 ? S.document.canvas.width / e.width : 1;
}
function ny(e) {
  const t = S.drag;
  if (t?.mode !== "resize") return !1;
  if (e.key === "Escape")
    return e.preventDefault(), Qe(), !0;
  if (e.key !== "Shift" && e.key !== "Alt") return !1;
  const n = e.key === "Shift" ? e.type === "keydown" : e.shiftKey, o = e.key === "Alt" ? e.type === "keydown" : e.altKey;
  return (n !== t.shift || o !== t.alt) && (t.shift = n, t.alt = o, t.epoch += 1, t.measurement = void 0, Wi(t)), !0;
}
window.addEventListener("pointermove", (e) => {
  const t = S.drag;
  if (!t || !S.document || e.pointerId !== t.pointerId) return;
  let n = (e.clientX - t.startX) * Nn(), o = (e.clientY - t.startY) * Nn();
  R.overlay.querySelectorAll(".smart-guide").forEach((s) => s.remove()), t.mode === "move" && ({ dx: n, dy: o } = hR(n, o, t.bounds, t.ids, Nn())), t.mode === "resize" && (t.shift !== e.shiftKey || t.alt !== e.altKey) && (t.shift = e.shiftKey, t.alt = e.altKey, t.epoch += 1, t.measurement = void 0), t.lastDelta = { x: n, y: o }, fd(t, n, o);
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
    if ((t.shift !== e.shiftKey || t.alt !== e.altKey) && (t.shift = e.shiftKey, t.alt = e.altKey, t.epoch += 1, t.measurement = void 0), t.lastDelta = { x: (e.clientX - t.startX) * Nn(), y: (e.clientY - t.startY) * Nn() }, Wi(t), S.drag = null, jt = t, Cl(t), await t.measurement?.pending, !Ks(t) || t.invalid) {
      jt === t && Qe();
      return;
    }
    const r = ey(t, t.lastDelta.x, t.lastDelta.y);
    if (!r) {
      Qe();
      return;
    }
    if (r.x === t.bounds.x && r.y === t.bounds.y && r.width === t.bounds.width && r.height === t.bounds.height) {
      jt = null, Ut(), ht();
      return;
    }
    const s = [];
    for (const { origin: a, next: i } of ty(t, r)) {
      const l = i.x - a.absoluteX, u = i.y - a.absoluteY;
      (l !== 0 || u !== 0) && s.push({ op: "move", id: a.id, dx: l, dy: u }), (i.width !== a.width || i.height !== a.height) && s.push({ op: "resize", id: a.id, width: i.width, height: i.height });
    }
    if (jt = null, !s.length) {
      Ut(), ht();
      return;
    }
    tn = t.previewActive ? t.version + 1 : null, bs = null, await Ct("resize selection", s, t), delete R.canvas.dataset.resizePreview;
    return;
  }
  S.drag = null, Cl(t);
  const n = Math.round(t.lastDelta?.x ?? (e.clientX - t.startX) * Nn()), o = Math.round(t.lastDelta?.y ?? (e.clientY - t.startY) * Nn());
  if (n === 0 && o === 0) {
    tn === null && Ut();
    return;
  }
  if (tn = Me(S.document) + 1, bs = t.mode === "move" ? { x: (t.adoptedDelta?.x ?? 0) + n, y: (t.adoptedDelta?.y ?? 0) + o } : null, t.mode === "move")
    Ct("move selection", t.ids.map((r) => ({ op: "move", id: r, dx: n, dy: o })));
  else {
    const r = R.canvas.getBoundingClientRect(), s = r.left + (t.bounds.x + t.bounds.width / 2) / S.document.canvas.width * r.width, a = r.top + (t.bounds.y + t.bounds.height / 2) / S.document.canvas.height * r.height, i = (Math.atan2(e.clientY - a, e.clientX - s) - Math.atan2(t.startY - a, t.startX - s)) * 180 / Math.PI;
    Ct("rotate selection", t.origins.map((l) => ({ op: "rotate", id: l.id, degrees: Math.round((l.rotation + i) * 10) / 10 })));
  }
});
window.addEventListener("pointercancel", (e) => {
  S.drag?.pointerId === e.pointerId && Qe();
});
window.addEventListener("lostpointercapture", (e) => {
  S.drag?.pointerId === e.pointerId && Qe();
}, !0);
window.addEventListener("blur", Qe);
function hR(e, t, n, o, r) {
  if (!S.document) return { dx: e, dy: t };
  const s = 6 * r, a = Ve(De(S.document));
  let i = n;
  if (o.length === 1) {
    const k = a.find(({ layer: P }) => P.id === o[0]), L = k ? ks(a, k.parent) : null;
    k && L && (i = Va({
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
  ], f = [0, S.document.canvas.width / 2, S.document.canvas.width], m = [0, S.document.canvas.height / 2, S.document.canvas.height], d = [];
  for (const { layer: k, parent: L } of a) {
    if (o.includes(k.id)) continue;
    const P = ks(a, L);
    if (!P) continue;
    const z = Va({
      x: k.transform.x + P.x,
      y: k.transform.y + P.y,
      width: k.transform.width,
      height: k.transform.height,
      rotation: k.transform.rotation ?? 0
    });
    d.push({
      left: z.x,
      right: z.x + z.width,
      top: z.y,
      bottom: z.y + z.height
    }), f.push(z.x, z.x + z.width / 2, z.x + z.width), m.push(z.y, z.y + z.height / 2, z.y + z.height);
  }
  const h = (k, L) => {
    let P = null;
    for (const z of k) for (const F of L) {
      const _ = F - z;
      Math.abs(_) <= s && (!P || Math.abs(_) < Math.abs(P.delta)) && (P = { delta: _, target: F });
    }
    return P;
  }, g = h(l, f), v = h(u, m);
  g && (e += g.delta, rr("vertical", g.target)), v && (t += v.delta, rr("horizontal", v.target));
  const b = i.x + e, w = b + i.width, C = d.filter((k) => k.right <= b + s).sort((k, L) => L.right - k.right)[0], x = d.filter((k) => k.left >= w - s).sort((k, L) => k.left - L.left)[0];
  if (C && x) {
    const L = C.right + (x.left - C.right - i.width) / 2 - b;
    Math.abs(L) <= s && (e += L, rr("vertical", C.right), rr("vertical", x.left));
  }
  const j = i.y + t, E = j + i.height, M = d.filter((k) => k.bottom <= j + s).sort((k, L) => L.bottom - k.bottom)[0], A = d.filter((k) => k.top >= E - s).sort((k, L) => k.top - L.top)[0];
  if (M && A) {
    const L = M.bottom + (A.top - M.bottom - i.height) / 2 - j;
    Math.abs(L) <= s && (t += L, rr("horizontal", M.bottom), rr("horizontal", A.top));
  }
  return { dx: e, dy: t };
}
function rr(e, t) {
  if (!S.document) return;
  const n = document.createElement("div");
  n.className = `smart-guide ${e}`, e === "vertical" ? n.style.left = `${t / S.document.canvas.width * 100}%` : n.style.top = `${t / S.document.canvas.height * 100}%`, R.overlay.append(n);
}
function Gs() {
  if (!S.document) return [];
  const e = Ve(De(S.document));
  return e.flatMap(({ layer: t, parent: n }) => {
    if (!S.selection.includes(t.id)) return [];
    const o = ks(e, n);
    return o ? [{
      layer: t,
      x: t.transform.x + o.x,
      y: t.transform.y + o.y,
      width: t.transform.width,
      height: t.transform.height
    }] : [];
  });
}
function gR(e = Gs()) {
  if (e.length === 0) return null;
  if (e.length === 1) {
    const t = e[0];
    return { x: t.x, y: t.y, width: t.width, height: t.height };
  }
  return Gu(e.map((t) => ({
    x: t.x,
    y: t.y,
    width: t.width,
    height: t.height,
    rotation: t.layer.transform.rotation ?? 0
  })));
}
function oy(e = Gs()) {
  return e.length === 0 ? null : Gu(e.map((t) => ({
    x: t.x,
    y: t.y,
    width: t.width,
    height: t.height,
    rotation: t.layer.transform.rotation ?? 0
  })));
}
function ry(e) {
  const t = e.getBoundingClientRect();
  return { left: t.left, top: t.top, width: t.width, height: t.height };
}
function Rs() {
  const e = R.stageViewport.getBoundingClientRect();
  return {
    left: e.left + R.stageViewport.clientLeft,
    top: e.top + R.stageViewport.clientTop,
    width: R.stageViewport.clientWidth,
    height: R.stageViewport.clientHeight
  };
}
function vR() {
  const e = Rs();
  return { x: e.left + e.width / 2, y: e.top + e.height / 2 };
}
function sy() {
  if (!S.document) return;
  sd.reposition(), R.stageViewport.classList.add("has-canvas"), R.stageViewport.classList.toggle("at-fit", S.zoom === null), R.stage.classList.add("has-canvas");
  const e = qs(), t = Xu(S.document.canvas, S.zoom ?? Ws(e)), n = ev(Rs(), e, _v, window.devicePixelRatio || 1);
  id = { insets: e, margins: n }, Bv = t.scale, js = { x: e.left + n.left, y: e.top + n.top }, R.canvas.style.width = `${t.width}px`, R.canvas.style.height = `${t.height}px`, R.canvas.style.margin = `${n.top}px ${n.right}px ${n.bottom}px ${n.left}px`, R.canvas.style.setProperty("--canvas-scale", String(t.scale)), R.stage.style.width = `${e.left + n.left + t.width + n.right + e.right}px`, R.stage.style.height = `${e.top + n.top + t.height + n.bottom + e.bottom}px`;
}
function yR() {
  R.stageViewport.classList.remove("has-canvas", "at-fit"), R.stage.classList.remove("has-canvas"), R.stage.style.width = "", R.stage.style.height = "", R.canvas.style.margin = "";
}
let Lc = null;
function bR() {
  const e = window.devicePixelRatio || 1;
  if (Lc?.density !== e) {
    const t = document.createElement("div");
    t.className = "stage-scroll-probe", t.style.cssText = "position:absolute;top:0;left:0;width:100px;height:100px;overflow:scroll;visibility:hidden;contain:strict", document.body.append(t), Lc = { density: e, x: t.offsetWidth - t.clientWidth, y: t.offsetHeight - t.clientHeight }, t.remove();
  }
  return Lc;
}
function wR() {
  if (!S.document) return { x: 0, y: 0 };
  const e = qs(), t = Xu(S.document.canvas, S.zoom ?? Ws(e));
  return {
    x: e.left + (R.stageViewport.clientWidth - e.left - e.right - t.width) / 2,
    y: e.top + (R.stageViewport.clientHeight - e.top - e.bottom - t.height) / 2
  };
}
function pd(e) {
  const t = window.devicePixelRatio || 1, n = (o) => Math.round(o * t) / t;
  R.stageViewport.scrollLeft = n(js.x - e.x), R.stageViewport.scrollTop = n(js.y - e.y), lr = { left: R.stageViewport.scrollLeft, top: R.stageViewport.scrollTop };
}
function Ui() {
  if (!S.document || !lr) return !1;
  const e = R.stageViewport.scrollLeft, t = R.stageViewport.scrollTop;
  return Math.abs(e - lr.left) < 0.75 && Math.abs(t - lr.top) < 0.75 ? !1 : (lr = { left: e, top: t }, S.pan = { x: js.x - e, y: js.y - t }, !0);
}
function md(e) {
  const t = e === null ? y("canvas.zoomFit") : `${Ce(Math.round(e * 100))}%`;
  R.zoomValue.textContent !== t && (R.zoomValue.textContent = t);
}
function Ns() {
  S.document && (zn(), Ui(), sy(), pd(S.pan ?? wR()), md(S.zoom), R.zoomValue.title = S.zoom === null ? y("canvas.zoomFitPercent", { percent: Ce(Math.round(Ws() * 100)) }) : y("canvas.zoomResetFit"));
}
function Ki() {
  !S.document || R.canvas.hidden || (S.zoom === null && (S.pan = null), Ns(), $n());
}
function ay() {
  Dn !== 0 && window.cancelAnimationFrame(Dn), Dn = 0, Wt = null, R.canvas.style.transform = "", R.canvas.classList.remove("camera-moving"), window.clearTimeout(vr), vr = 0, Hi.clearWaiting(), Jn.clearWaiting(), Sl = null, lr = null, id = null, Bt();
}
function $n() {
  window.clearTimeout(vr), vr = window.setTimeout(() => {
    vr = 0, zn(), eR(), Bt();
  }, J1), Bt();
}
function Gi() {
  if (!S.document || R.canvas.hidden) return null;
  const e = Wt;
  if (e) {
    if (e.stale) {
      const o = R.canvas.getBoundingClientRect();
      e.left = o.left - e.painted.x, e.top = o.top - e.painted.y, e.view = Rs(), e.stale = !1;
    }
    return e;
  }
  const t = ry(R.canvas);
  if (t.width <= 0 || t.height <= 0) return null;
  const n = Us();
  return Wt = {
    left: t.left,
    top: t.top,
    width: t.width,
    height: t.height,
    view: Rs(),
    from: n,
    zoom: n,
    x: 0,
    y: 0,
    painted: { x: 0, y: 0 },
    zoomed: !1,
    stale: !1
  }, R.canvas.classList.add("camera-moving"), Wt;
}
function iy(e) {
  const t = id;
  if (!t || !S.document) return;
  const n = e.zoomed ? Xu(S.document.canvas, e.zoom) : { width: e.width, height: e.height };
  let o = e.view, r = t.margins;
  if (e.zoomed && S.zoom === null) {
    const i = bR();
    o = { ...o, width: Math.max(1, o.width - i.x), height: Math.max(1, o.height - i.y) }, r = ev(o, t.insets, _v, window.devicePixelRatio || 1);
  }
  const s = Lk(o, n, t.insets, r), a = (i, l) => Math.min(l.max, Math.max(l.min, i));
  e.x = a(e.left + e.x, s.left) - e.left, e.y = a(e.top + e.y, s.top) - e.top;
}
function cy() {
  Dn === 0 && (Dn = window.requestAnimationFrame(() => {
    Dn = 0, xR();
  }));
}
function xR() {
  const e = Wt;
  e && (R.canvas.style.transform = `translate3d(${e.x}px, ${e.y}px, 0) scale(${e.zoom / e.from})`, e.painted = { x: e.x, y: e.y }, e.zoomed && md(e.zoom));
}
function SR(e, t, n) {
  const o = Gi();
  o && (ly(o, o.zoom * e, t, n), cy(), $n());
}
function ly(e, t, n, o) {
  const r = Ha(t), s = r / e.zoom;
  s !== 1 && (e.x = n - e.left - (n - e.left - e.x) * s, e.y = o - e.top - (o - e.top - e.y) * s, e.zoom = r, e.zoomed = !0), iy(e);
}
function jR(e, t) {
  const n = Gi();
  if (!n) {
    R.stageViewport.scrollLeft -= e, R.stageViewport.scrollTop -= t;
    return;
  }
  (e !== 0 || t !== 0) && G1(), n.x += e, n.y += t, iy(n), cy(), $n();
}
function zn() {
  const e = Wt;
  e && (e.stale && Gi(), Wt = null, Dn !== 0 && window.cancelAnimationFrame(Dn), Dn = 0, R.canvas.style.transform = "", R.canvas.classList.remove("camera-moving"), S.document && (e.zoomed && (S.zoom = e.zoom), S.pan = {
    x: e.left + e.x - e.view.left,
    y: e.top + e.y - e.view.top
  }, sy(), pd(S.pan), md(S.zoom), R.zoomValue.title = S.zoom === null ? y("canvas.zoomFitPercent", { percent: Ce(Math.round(Ws() * 100)) }) : y("canvas.zoomResetFit"), Bt()));
}
function Yr(e, t = vR()) {
  if (!S.document) return;
  if (zn(), e === null) {
    S.zoom = null, S.pan = null, Ns(), $n();
    return;
  }
  const n = Gi();
  n ? (ly(n, e, t.x, t.y), n.zoomed = !0, n.zoom = Ha(n.zoom), zn()) : (S.zoom = Ha(e), Ns()), $n();
}
function Or(e) {
  if (!S.document || !rt(e)) return;
  R.overlay.querySelector(".inline-text-editor")?.remove();
  const t = Ve(De(S.document)), n = t.find(({ layer: i }) => i.id === e.id), o = ks(t, n?.parent ?? null);
  if (!o) return;
  const r = document.createElement("textarea");
  r.className = "inline-text-editor", r.value = e.text, r.setAttribute("aria-label", y("canvas.editText")), r.dataset.i18nAttr = "aria-label:canvas.editText", r.style.left = `${(e.transform.x + o.x) / S.document.canvas.width * 100}%`, r.style.top = `${(e.transform.y + o.y) / S.document.canvas.height * 100}%`, r.style.width = `${e.transform.width / S.document.canvas.width * 100}%`, r.style.height = `${e.transform.height / S.document.canvas.height * 100}%`, r.style.transformOrigin = "center", r.style.transform = `rotate(${e.transform.rotation ?? 0}deg)`, r.style.fontFamily = e.fontFamily, r.style.fontSize = `max(12px, calc(${e.fontSize}px * var(--canvas-scale, 1)))`, r.style.lineHeight = String(e.lineHeight ?? 1.2), r.style.textAlign = e.align ?? "left", r.style.color = O1(e.color) ?? "#000000", R.overlay.append(r), S.editingText = { id: e.id, original: e.text }, r.focus(), r.select();
  let s = !1;
  const a = (i) => {
    if (s) return;
    s = !0;
    const l = r.value;
    r.remove(), S.editingText = null, i && l !== e.text ? me("edit text", { op: "update", id: e.id, text: l }) : ht();
  };
  r.addEventListener("keydown", (i) => {
    i.key === "Escape" ? (i.preventDefault(), a(!1)) : i.key === "Enter" && (i.ctrlKey || i.metaKey) && (i.preventDefault(), a(!0));
  }), r.addEventListener("blur", () => a(!0));
}
function hd(e) {
  ql(() => CR(e));
}
function CR(e) {
  for (const r of Oc) r();
  Oc = [];
  const t = Gs(), n = gR(t);
  if (!n || e.length === 0) return;
  const o = [
    ["X", n.x, "x"],
    ["Y", n.y, "y"],
    ["W", n.width, "width"],
    ["H", n.height, "height"],
    ["°", e.length === 1 ? e[0]?.transform.rotation ?? 0 : 0, "rotation"]
  ];
  for (const [r, s, a] of o) {
    const i = vt(R.positionFields, {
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
            const f = a === "x" ? u - n.x : 0, m = a === "y" ? u - n.y : 0;
            Ct("position selection", e.map((d) => ({ op: "move", id: d.id, dx: f, dy: m })));
          } else if (a === "rotation" && e[0])
            me("rotate layer", { op: "rotate", id: e[0].id, degrees: u });
          else {
            if (a === "width" && e.length === 1 && e[0]?.type === "text" && S.project)
              try {
                const d = await Op(S.project, e[0].id, u);
                Ct("resize text box", [{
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
              } : Zg(d, n, f), g = h.x - d.x, v = h.y - d.y;
              (g || v) && m.push({ op: "move", id: d.layer.id, dx: g, dy: v }), m.push({
                op: "resize",
                id: d.layer.id,
                width: h.width,
                height: h.height
              });
            }
            Ct("resize selection", m);
          }
      }
    });
    Oc.push(i);
  }
}
let Oc = [];
function Fn(e) {
  const t = e ?? !ei();
  if (Mb(t), !t) return;
  hd(Ht());
  const o = R.inspector.querySelector(".position-button")?.getBoundingClientRect(), r = R.inspector.getBoundingClientRect().left + 8, s = R.structure.getBoundingClientRect().left, a = (o?.right ?? r + 320) - 320;
  R.positionPopover.style.left = `${Math.max(r, Math.min(s - 332, a))}px`, R.positionPopover.style.top = `${Math.min(window.innerHeight - 520, (o?.bottom ?? 100) + 8)}px`, R.positionPopover.querySelector("[data-canvas-anchor]")?.focus();
}
const uy = "assemblash-layer-clipboard-v1";
function Ga() {
  if (!S.project || !S.document || S.selection.length === 0) return !1;
  const e = Ve(De(S.document)), t = new Set(S.selection), n = e.filter(({ layer: o, parent: r }) => t.has(o.id) && (!r || !t.has(r))).map(({ layer: o }) => structuredClone(o));
  return sessionStorage.setItem(uy, JSON.stringify({ project: S.project, layers: n })), ge(St("editor.copiedLayers", n.length)), n.length > 0;
}
function dy() {
  if (!S.project) return null;
  try {
    const e = JSON.parse(sessionStorage.getItem(uy) ?? "null");
    return e?.project === S.project && Array.isArray(e.layers) ? e.layers : null;
  } catch {
    return null;
  }
}
function fy() {
  const e = dy();
  if (!e || !S.project) {
    ge(y("editor.nothingToPaste"), "error");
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
function Ps(e = "delete selection") {
  const t = Ht();
  t.length === 0 || t.some((n) => !rt(n)) || Ct(e, t.map((n) => ({ op: "delete", id: n.id })));
}
function da(e) {
  if (!S.document || S.selection.length !== 1) return;
  const t = S.selection[0], n = Ve(De(S.document)), o = n.find(({ layer: u }) => u.id === t);
  if (!o || !rt(o.layer)) return;
  const r = o.parent ? n.find(({ layer: u }) => u.id === o.parent)?.layer : null, s = r?.type === "group" ? r.children ?? [] : De(S.document), a = s.findIndex((u) => u.id === t);
  let i = a;
  if (e === "front" && (i = s.length - 1), e === "forward" && (i = Math.min(s.length - 1, a + 1)), e === "backward" && (i = Math.max(0, a - 1)), e === "back" && (i = 0), i === a) return;
  const l = o.parent ? { at: "in", parent: o.parent, index: i } : { at: "root", index: i };
  me(`send ${e}`, { op: "reorder", id: t, to: l });
}
function Ts(e, t) {
  At.open(gd(Ht()), e, t);
}
function gd(e) {
  const t = e.length > 0 && e.every(rt), n = e.length === 1 ? e[0] : null, o = [], r = (i, l, u, f = !1) => {
    o.push({ kind: "item", key: i, icon: l, disabled: f, run: u });
  }, s = () => {
    o.push({ kind: "separator" });
  };
  n?.type === "text" && (r("context.editText", "ph-pencil-simple", () => Or(n), !t), s()), r("context.cut", "ph-scissors", () => {
    Ga() && Ps("cut layers");
  }, !t), r("context.copy", "ph-copy", () => {
    Ga();
  }, e.length === 0), r("context.paste", "ph-clipboard-text", fy, !dy()), r("context.duplicate", "ph-copy-simple", () => {
    Ct("duplicate", e.map((i) => ({ op: "duplicate", id: i.id })));
  }, !t), r("context.delete", "ph-trash", () => Ps(), !t), s(), r("context.bringFront", "ph-arrow-line-up", () => da("front"), !n || !t), r("context.bringForward", "ph-arrow-up", () => da("forward"), !n || !t), r("context.sendBackward", "ph-arrow-down", () => da("backward"), !n || !t), r("context.sendBack", "ph-arrow-line-down", () => da("back"), !n || !t), s(), r("context.group", "ph-stack", () => {
    me("group", { op: "group", ids: e.map((i) => i.id) });
  }, e.length < 2 || !t), r("context.ungroup", "ph-stack-minus", () => {
    n && me("ungroup", { op: "ungroup", id: n.id });
  }, n?.type !== "group" || !t);
  const a = e.length > 0 && e.every((i) => i.locked);
  return r(a ? "context.unlock" : "context.lock", a ? "ph-lock-open" : "ph-lock", () => {
    const i = e.filter((l) => !!l.locked === a).map((l) => ({ op: "setLocked", id: l.id, locked: !a }));
    n && i[0] ? me(a ? "unlock layer" : "lock layer", i[0]) : i.length && Ct(a ? "unlock layers" : "lock layers", i);
  }, !e.length || e.some((i) => Lr(i, !0) !== null)), r(n?.visible === !1 ? "context.show" : "context.hide", n?.visible === !1 ? "ph-eye" : "ph-eye-slash", () => {
    n && me(n.visible === !1 ? "show layer" : "hide layer", { op: "setVisible", id: n.id, visible: n.visible === !1 });
  }, !n || !t), r("context.rename", "ph-pencil-simple", () => {
    if (!n) return;
    So("layers");
    const i = R.layers.querySelector(`[data-id="${CSS.escape(n.id)}"]`);
    i && (i.focus(), i.dispatchEvent(new KeyboardEvent("keydown", { key: "F2", bubbles: !0 })));
  }, !n || !t), s(), r("context.alignLeft", "ph-align-left-simple", () => sr("left"), !t), r("context.alignHorizontalCenters", "ph-align-center-horizontal", () => sr("centerHorizontal"), !t), r("context.alignRight", "ph-align-right-simple", () => sr("right"), !t), r("context.alignTop", "ph-align-top-simple", () => sr("top"), !t), r("context.alignVerticalMiddles", "ph-align-center-vertical", () => sr("centerVertical"), !t), r("context.alignBottom", "ph-align-bottom-simple", () => sr("bottom"), !t), r("context.distributeHorizontally", "ph-columns", () => {
    me("distribute horizontally", { op: "distribute", ids: e.map((i) => i.id), axis: "horizontal" });
  }, !t || e.length < 3), r("context.distributeVertically", "ph-rows", () => {
    me("distribute vertically", { op: "distribute", ids: e.map((i) => i.id), axis: "vertical" });
  }, !t || e.length < 3), o;
}
function sr(e) {
  if (!S.document) return;
  const t = Ht(), n = t.map((a) => a.id);
  if (t.length !== 1) {
    me("align selection", { op: "align", ids: n, edge: e });
    return;
  }
  const o = oy(Gs());
  if (!o) return;
  let r = 0, s = 0;
  e === "left" && (r = -o.x), e === "centerHorizontal" && (r = S.document.canvas.width / 2 - (o.x + o.width / 2)), e === "right" && (r = S.document.canvas.width - (o.x + o.width)), e === "top" && (s = -o.y), e === "centerVertical" && (s = S.document.canvas.height / 2 - (o.y + o.height / 2)), e === "bottom" && (s = S.document.canvas.height - (o.y + o.height)), (r !== 0 || s !== 0) && me("align layer to canvas", { op: "move", id: t[0].id, dx: r, dy: s });
}
function Xa(e) {
  Qe(), Ne("open", () => Js(e));
}
const Xs = /* @__PURE__ */ new Map();
let py = [];
function Xi(e) {
  return e.record.state.document?.name ?? Xs.get(e.id) ?? e.id;
}
const my = te("project-tabs-root"), Do = new kv(my, () => !kt.active && Tv()), kR = RE({
  images: Do,
  activate: (e) => {
    le.active?.id !== e && (Qe(), Ne("switch tab", () => Js(e)));
  },
  close: (e) => {
    Qe(), Ne("close tab", () => RR(e));
  },
  move: (e, t) => {
    le.move(e, t) && (Xt(), Ln());
  }
}, my);
function Xt() {
  kR.setTabs(le.all.map((e) => ({
    id: e.id,
    name: Xi(e),
    active: e === le.active,
    changed: e.changed,
    group: e.group,
    revision: e.record.state.document ? e.record.thumbnailRevision : null
  }))), R.home.setAttribute("aria-pressed", String(le.active === null));
}
async function ER(e) {
  const n = (await Ab(e)).pages.map((s) => s.project), o = yE(n, le.all.map((s) => s.id));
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
    for (const s of o.toOpen) r.push([s, await Fr(s)]);
  } catch (s) {
    for (const [a] of r) await $p(a).catch(() => !1);
    throw s;
  }
  Ys();
  for (const [s, a] of r) {
    const { entry: i } = le.open(s, () => nd(s));
    i.record.state.document = a, i.record.thumbnailRevision++;
  }
  le.arrange(o.order), le.setGroup(e, o.pages), await $r(le.find(o.pages[0])), Ln(), ge(y("pageSets.opened", { set: e, count: o.pages.length }));
}
let kl = Promise.resolve();
function hy(e) {
  e.layerQuery = ws, e.historySnapshot = Uo, e.activeDock = Ir, e.addSection = R.addPanel.classList.contains("collapsed") ? null : As, e.templateDraft = On.draft(), e.templateOpen = e.addSection === "add-template-section" && R.openTemplates.hidden, e.canvasDraft = ud?.();
}
mn.configure({
  status: ad,
  discard: dv,
  canSave: pE,
  failedWrites: () => hl,
  async save(e, t) {
    const n = await kt.outcome("save tabs", async () => {
      if (hl !== t || S.drag || jt || S.editingText || document.querySelector("[data-scrubbing], [data-unapplied-paint]") || [...Ar.values()].some((s) => s.pending))
        throw new Error("unfinished edit");
      zn(), Ui(), le.active && hy(le.active.record);
      const o = gy();
      await kl, await Lp(o);
      const r = Yu(await Tp());
      if (r.active !== o.active || JSON.stringify(r.projects) !== JSON.stringify(o.projects))
        throw new Error("the workspace did not confirm the open tabs");
      fE({
        identity: e,
        active: o.active,
        home: !le.active,
        runs: [...Ar.values()],
        tabs: le.all.map(({ id: s, changed: a, group: i, record: l }) => {
          if (!l.state.document) throw new Error("tab still loading");
          const { selection: u, zoom: f, pan: m } = l.state, d = l.templateDraft;
          return {
            id: s,
            document: l.state.document.id,
            changed: a,
            group: i,
            selection: u,
            zoom: f,
            pan: m,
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
function gy() {
  const e = le.serialize();
  return e.active === null && Lt !== null && le.has(Lt) && (e.active = Lt), e;
}
function Ln() {
  const e = gy();
  kl = kl.then(() => Lp(e)).catch((t) => {
    console.error("could not save the open tabs", t);
  });
}
function Ys() {
  _R();
  const e = le.active;
  if (!e) return;
  const t = e.record;
  Qe(), zn(), Ui(), ay(), hy(t), S.drag = null, At.close(), Fn(!1), Ut(), vy(), wl++, xl++, jl++, Kn.clear();
}
function vy() {
  const e = R.canvasImage.src;
  R.canvasImage.removeAttribute("src"), delete R.canvasImage.dataset.previewName, e.startsWith("blob:") && URL.revokeObjectURL(e), cd = null, Ao = null, qi();
}
function Lo(e) {
  le.activate(e?.id ?? null), e && (zl(e.id), nn.snapshot().visible && (nn.hide(), As === "add-fonts-section" && jn()), R.canvasEmpty.hidden = !0), Lt = null;
  const t = e?.record;
  if (S = t?.state ?? td(null), bv(S.document), Ip(S.project, S.document), ws = t?.layerQuery ?? "", Uo = t?.historySnapshot ?? null, Ir = t?.activeDock ?? "layers", t && !vp) {
    vp = !0;
    const n = os("view");
    if ((n === "history" || n === "activity" || n === "properties") && (Ir = n), !Kt()) {
      const o = os("drawer");
      o === "closed" ? t.addSection = null : o && Ms.some(([r]) => r === o) && (t.addSection = o);
    }
    R.structure.classList.toggle("dock-closed", os("dock") === "closed"), R.dockToggle.setAttribute("aria-expanded", String(Ji())), Rl = os("panels") === "hidden";
  }
  if (Ko(), wo.setCurrentProject(e?.id ?? null), t && t.addSection !== void 0) {
    if (t.addSection === null) jn();
    else if (t.addSection !== As || R.addPanel.classList.contains("collapsed")) {
      const n = Ms.find(([o]) => o === t.addSection);
      n && Jr(n[0], n[2]);
    }
  }
  Xt();
}
async function Js(e) {
  const t = le.active, n = Lt;
  if (e && !le.has(e) && !bd()) return;
  if (t && t.id === e) {
    S.selection = [], Ut(), await El();
    return;
  }
  if (Ys(), e === null) {
    Lo(null), wr(), Ln();
    return;
  }
  const o = le.find(e);
  if (o) {
    await $r(o), Ln();
    return;
  }
  const { entry: r } = le.open(e, () => nd(e));
  try {
    Lo(r), await El();
  } catch (s) {
    throw le.close(r.id), Lo(null), Lt = n, t && le.has(t.id) ? await $r(t).catch(() => wr()) : wr(), s;
  }
  Xt(), Ln();
}
async function $r(e) {
  Lo(e);
  const t = e.record;
  if (!S.document) {
    await El(t.templateDraft);
    return;
  }
  try {
    await Ke();
  } catch (n) {
    throw xo(S.document), n;
  }
  await On.projectChanged(t.templateDraft), t.addSection === "add-template-section" && Zi(t.templateOpen), Yi(), Xt(), ge(y("projects.opened", { name: Xi(e) }));
}
async function RR(e) {
  const t = le.find(e);
  if (!t) return;
  const n = Xi(t), o = le.active === t;
  o && Ys();
  const { next: r } = le.close(e);
  Lt === e && (Lt = le.all[0]?.id ?? null), Do.forget(e), Xt();
  const s = Fl(e);
  o && await Vv(), await s, await $p(e), o && (r ? await $r(r) : (Lo(null), wr())), Ln(), ge(y("tabs.closed", { name: n }));
}
async function NR(e) {
  const t = le.find(e);
  if (!t) return;
  const n = le.active === t;
  n && Ys();
  const { next: o } = le.close(e);
  Lt === e && (Lt = le.all[0]?.id ?? null), Do.forget(e), Fl(e), n && (o ? await $r(o) : (Lo(null), wr())), Xt(), Ln();
}
async function PR(e, t, n) {
  const o = n ? { projects: n.tabs.map((s) => s.id), active: n.active } : Yu(t);
  for (const s of o.projects)
    if (!(le.has(s) || e && e.size <= Yn && !e.has(s)))
      try {
        const a = await Fr(s), { entry: i } = le.open(s, () => nd(s));
        i.record.state.document = a;
        const l = n?.tabs.find((u) => u.id === s && u.document === a.id);
        if (l && n) {
          i.changed = l.changed, i.group = l.group, i.record.state.selection = l.selection, i.record.state.pan = l.pan, i.record.state.zoom = l.zoom === null ? null : Ha(l.zoom), i.record.layerQuery = l.layerQuery, i.record.activeDock = l.activeDock, i.record.addSection = l.addSection, i.record.templateOpen = l.templateOpen, i.record.canvasDraft = l.canvas, l.template && (i.record.templateDraft = { ...l.template, values: new Map(l.template.values) });
          for (const u of n.runs)
            u.capture?.project !== s || u.capture.document !== a.id || !Array.isArray(u.rows) || (u.rows = u.rows.map((f) => ({ ...f, key: fl().key })), Ar.set(Vi(u.capture), u));
        }
      } catch (a) {
        console.error(`could not restore the tab of ${s}`, a);
      }
  if (le.size === 0) return;
  const r = le.find(o.active) ?? le.all[0];
  try {
    await $r(r);
  } catch (s) {
    Sn("open", s);
  }
  Xt(), Ln();
}
function Yi() {
  R.renameProject.disabled = !S.project, R.duplicateProject.disabled = !S.project, R.deleteProject.disabled = !S.project, R.reload.disabled = !S.project;
}
async function El(e = null) {
  try {
    await Ke();
  } catch (t) {
    const n = t instanceof Ze ? t.details : null, o = n && typeof n.pid == "number" ? n.pid : null;
    if (!(t instanceof Ze) || t.code !== "projectLocked" || o === null || !S.project)
      throw t;
    const r = Xs.get(S.project) ?? S.project;
    if (!window.confirm(y("projects.recoverLockConfirm", { pid: o, tab: r }))) throw t;
    await xb(S.project, o), await Ke(), ge(y("projects.recovered"));
  }
  if (await On.projectChanged(e), Yi(), Xt(), ge(y("projects.opened", { name: S.document?.name ?? S.project ?? "" })), S.project)
    try {
      const t = await Sb(S.project);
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
  Ne("reload", async () => {
    await Ke(), ge(y("projects.refreshed"));
  });
});
R.newProject.addEventListener("click", () => {
  wo.setOpen(!1), Iv.open();
});
let Lt = null;
async function yy() {
  const e = le.active;
  e && (Ys(), Lo(null), Lt = e.id, wr());
}
function vd() {
  if (!le.active) {
    R.canvasEmpty.scrollTop = 0;
    return;
  }
  Qe(), Ne("home", yy);
}
R.home.addEventListener("click", vd);
te("home-logo").addEventListener("click", vd);
R.agents.addEventListener("click", () => {
  vl.open();
});
const Ms = [
  ["add-text-section", "toolbar.textButton", R.addText],
  ["add-shape-section", "toolbar.elementsButton", R.addShape],
  ["add-upload-section", "toolbar.uploadsButton", R.addImage],
  ["add-template-section", "toolbar.templatesButton", R.templatesToggle],
  ["add-fonts-section", "toolbar.fontsButton", R.addFonts]
];
function by(e) {
  for (const t of [R.selectTool, R.addText, R.addShape, R.addImage, R.templatesToggle, R.addFonts]) {
    const n = t === e;
    t.classList.toggle("active", n), t.setAttribute("aria-pressed", String(n));
  }
}
let As = "add-text-section", vp = !1, Rl = !1;
function Kt() {
  return window.matchMedia("(max-width: 900px)").matches;
}
function Ji() {
  return Kt() ? R.structure.classList.contains("mobile-open") : !R.structure.classList.contains("dock-closed");
}
function En(e) {
  e && go(!1, !1), Kt() ? R.structure.classList.toggle("mobile-open", e) : (R.structure.classList.toggle("dock-closed", !e), S.project && Gr("dock", e ? "open" : "closed")), R.dockToggle.setAttribute("aria-expanded", String(Ji()));
}
function yr() {
  return R.workspace.classList.contains("panels-hidden");
}
function go(e, t = !0) {
  if (e === yr() || e && R.canvas.hidden) return;
  const n = document.activeElement, o = R.templatesPanel, r = n instanceof HTMLElement && [R.addPanel, R.structure, R.inspector, document.getElementById("selection-tools-root"), R.selectTool.closest(".toolrail"), R.positionPopover, o].some((s) => s?.contains(n));
  R.workspace.classList.toggle("panels-hidden", e), S.project && Gr("panels", e ? "hidden" : "shown"), lb(e), e && (Fn(!1), o.classList.contains("open") && (On.setOpen(!1), R.openTemplates.hidden = !1), r && (R.canvas.hidden ? R.panelsToggle.getClientRects().length > 0 ? R.panelsToggle : R.home : R.canvas).focus()), t && ge(e ? y("panels.hiddenStatus", { keys: Mp("panels.toggle") }) : y("panels.shownStatus"));
}
let ls = null;
function Jr(e = "add-text-section", t = R.addText) {
  go(!1, !1), As = e, S.project && !Kt() && Gr("drawer", e), Dr.setVisible(e === "add-fonts-section");
  const n = document.activeElement;
  n instanceof HTMLButtonElement && !R.addPanel.contains(n) ? ls = n : (R.addPanel.classList.contains("collapsed") || !ls) && (ls = t), R.addPanel.classList.remove("collapsed"), Kt() && En(!1);
  const o = Ms.find(([r]) => r === e)?.[1] ?? "toolbar.textButton";
  R.addPanelTitle.dataset.i18n = o, R.addPanelTitle.textContent = y(o);
  for (const [r] of Ms) {
    const s = document.getElementById(r);
    s && (s.hidden = r !== e);
  }
  Zi(e === "add-template-section"), R.addPanel.scrollTop = 0, by(t);
}
function Zi(e = !0) {
  const t = e && On.isVisible();
  On.setOpen(t), R.openTemplates.hidden = t;
}
function jn() {
  S.project && !Kt() && Gr("drawer", "closed"), Dr.setVisible(!1), R.addPanel.classList.add("collapsed"), by(R.selectTool);
}
function TR() {
  const e = ls;
  jn(), ls = null, e && e.isConnected && e.getClientRects().length > 0 ? e.focus() : R.canvas.hidden || R.canvas.focus();
}
R.addPanelClose.addEventListener("click", jn);
R.addText.addEventListener("click", () => Jr("add-text-section", R.addText));
R.addShape.addEventListener("click", () => Jr("add-shape-section", R.addShape));
R.addImage.addEventListener("click", () => Jr("add-upload-section", R.addImage));
R.templatesToggle.addEventListener("click", () => Jr("add-template-section", R.templatesToggle));
R.addFonts.addEventListener("click", () => {
  Ne("fonts", () => _o());
});
async function _o(e = !1) {
  Jr("add-fonts-section", R.addFonts), await Dr.reload(), e && Dr.focusInstall();
}
async function MR(e) {
  try {
    return ((await Cp()).packs.mono ?? []).find((n) => e.includes(n));
  } catch {
    return;
  }
}
async function AR(e) {
  const t = await Vb(), n = (e === "caption" ? await MR(t) : void 0) ?? t[0];
  if (!n) {
    ge(y("fonts.noneInstalled"), "error"), await _o(!0);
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
  }, a = (await yo(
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
  ge(y("editor.addedText", { preset: y(i) })), await Ke();
  const l = Ss();
  l?.type === "text" && Or(l);
}
async function IR(e) {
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
  }, o = e === "line" ? { stroke: { color: Nv, width: Pv } } : { fill: od }, r = e === "rect" ? { kind: "rect", cornerRadius: 0 } : { kind: e }, a = (await yo(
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
  ge(y("editor.addedShape", { kind: y(i) })), await Ke();
}
async function DR(e) {
  if (!S.project || !S.document) return;
  const t = 320, n = 240, o = {
    x: Math.round((S.document.canvas.width - t) / 2),
    y: Math.round((S.document.canvas.height - n) / 2),
    width: t,
    height: n
  }, s = (await yo(
    S.project,
    {
      op: "create",
      position: { at: "root" },
      transform: o,
      type: "shape",
      shape: { kind: "path", d: e },
      fill: od
    },
    Me(S.document)
  )).created?.[0];
  s && (S.selection = [s]), ge(y("editor.addedPath")), await Ke();
}
R.addPanel.addEventListener("click", (e) => {
  const t = e.target, o = t.closest("[data-text-preset]")?.dataset.textPreset;
  o && Ne(`add ${o}`, () => AR(o));
  const r = t.closest("[data-shape]")?.dataset.shape;
  (r === "rect" || r === "ellipse" || r === "line") && Ne(`add ${r}`, () => IR(r)), r === "path" && Vs("editor.addPathTitle", "editor.pathDataLabel", "editor.addPathButton", (s) => {
    Ne("add path", () => DR(s));
  });
});
R.undo.addEventListener("click", () => {
  Ne("undo", async () => {
    if (!S.project) return;
    const e = await Fp(S.project);
    ge(y("status.undoDone", { version: e.version })), await Ke();
  });
});
R.redo.addEventListener("click", () => {
  Ne("redo", async () => {
    if (!S.project) return;
    const e = await Ib(S.project);
    ge(y("status.redoDone", { version: e.version })), await Ke();
  });
});
R.exportButton.addEventListener("click", () => Av.open());
Db((e) => Nl(
  e,
  e.type === "image/svg+xml" || e.name.toLowerCase().endsWith(".svg") ? "svg" : "image"
));
Lb(LR);
function LR(e) {
  Ne("add asset", async () => {
    if (!S.project || !S.document) return;
    const { width: t, height: n } = Jg(e, S.document.canvas), o = {
      x: Math.round((S.document.canvas.width - t) / 2),
      y: Math.round((S.document.canvas.height - n) / 2),
      width: t,
      height: n
    }, r = e.mediaType === "image/svg+xml" ? { op: "create", position: { at: "root" }, transform: o, type: "svg", asset: e.id } : { op: "create", position: { at: "root" }, transform: o, type: "image", asset: e.id, fit: "contain" }, s = await yo(S.project, r, Me(S.document));
    s.created?.length && (S.selection = s.created), ge(y("uploads.addedVersion", { name: Wb(e), version: s.version })), await Ke();
  });
}
function wy(e, t) {
  return new Promise((n, o) => {
    kt.enqueue({
      label: e,
      coalesceKey: null,
      run: async () => {
        try {
          await t(), n();
        } catch (r) {
          const s = r instanceof Ze ? r.code === "malformedRequest" ? r.message : Hs(r) : String(r);
          o(new Error(s));
        }
      },
      onError: (r) => o(r instanceof Error ? r : new Error(String(r)))
    });
  });
}
te("open-generated").addEventListener("click", () => {
  if (!S.project) {
    ge(y("generated.needsProject"), "error");
    return;
  }
  Mv.insert((e) => wy("insert generated layer", async () => {
    if (!S.project || !S.document) return;
    const t = await Ob(S.project, e, Me(S.document));
    S.selection = [t.layer], ge(y("generated.addedVersion", { version: t.version })), await Ke();
  }));
});
function Nl(e, t, n) {
  e && Ne(t === "svg" ? "add vector" : "add image", async () => {
    if (!(!S.project || !S.document)) {
      R.uploadFeedback.textContent = y("uploads.uploading", { name: e.name });
      try {
        const o = await Ll(S.project, e), r = o.asset.mediaType === "image/svg+xml" || t === "svg", { width: s, height: a } = Jg(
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
        }, f = await yo(
          S.project,
          u,
          o.version
        );
        f.created?.length && (S.selection = f.created), ge(y("uploads.addedVersion", { name: e.name, version: f.version })), R.uploadFeedback.textContent = y("uploads.added", { name: e.name }), await Ke();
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
    Nl(t, t.type === "image/svg+xml" ? "svg" : "image");
    return;
  }
  const o = {
    x: (e.clientX - n.left) / n.width * S.document.canvas.width - 150,
    y: (e.clientY - n.top) / n.height * S.document.canvas.height - 100
  };
  Nl(t, t.type === "image/svg+xml" ? "svg" : "image", o);
});
function So(e) {
  Ir = e, S.project && Gr("view", e), zt();
}
R.historyShortcut.addEventListener("click", () => So("history"));
R.dockToggle.addEventListener("click", () => {
  const e = !Ji();
  En(e), e && (Kt() && jn(), R.layersTab.focus());
});
R.selectTool.addEventListener("click", () => {
  S.document && (jn(), On.setOpen(!1), Kt() && En(!1), R.canvas.focus());
});
R.positionClose.addEventListener("click", () => Fn(!1));
R.positionPopover.addEventListener("click", (e) => {
  const t = e.target.closest(
    "[data-canvas-anchor], [data-layout]"
  ), n = t?.dataset.canvasAnchor;
  if (n && !t.disabled && S.selection.length > 0 && S.document) {
    const a = Gs(), i = oy(a);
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
    const f = [], m = u.horizontal === "left" ? 0 : u.horizontal === "right" ? S.document.canvas.width - i.width : (S.document.canvas.width - i.width) / 2, d = u.vertical === "top" ? 0 : u.vertical === "bottom" ? S.document.canvas.height - i.height : (S.document.canvas.height - i.height) / 2;
    for (const h of Ht())
      f.push({ op: "move", id: h.id, dx: m - i.x, dy: d - i.y });
    Fn(!1), fR(`place layer ${t.title.toLowerCase()}`, f);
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
  s && (Fn(!1), me("arrange layers", s));
});
document.addEventListener("pointerdown", (e) => {
  const t = e.target;
  ei() && !R.positionPopover.contains(t) && !R.inspector.contains(t) && Fn(!1), At.isOpen() && !R.contextMenu.contains(t) && At.close();
});
R.openTemplates.addEventListener("click", () => {
  if (!On.isVisible()) {
    ge(y("editor.noSlotsHint")), jn(), So("properties"), En(!0);
    return;
  }
  Zi(!0), R.templatesPanel.scrollIntoView({ block: "nearest" });
});
R.templatesClose.addEventListener("click", () => Zi(!1));
R.zoomOut.addEventListener("click", () => Yr(Us() / 1.2));
R.zoomIn.addEventListener("click", () => Yr(Us() * 1.2));
R.zoomValue.addEventListener("click", () => Yr(null));
R.zoom100.addEventListener("click", () => Yr(1));
R.zoomFit.addEventListener("click", () => Yr(null));
R.panelsToggle.addEventListener("click", () => go(!yr()));
R.editCanvas.addEventListener("click", () => {
  At.close(), S.selection = [], zt(), ht(), mt(), So("properties"), go(!1, !1), En(!0);
});
R.stageViewport.addEventListener("wheel", (e) => {
  if (!(e.ctrlKey || e.metaKey) || (e.preventDefault(), S.drag || R.overlay.querySelector(".selection-marquee"))) return;
  const t = e.deltaMode === WheelEvent.DOM_DELTA_LINE ? e.deltaY * 16 : e.deltaMode === WheelEvent.DOM_DELTA_PAGE ? e.deltaY * R.stageViewport.clientHeight : e.deltaY, n = Math.exp(-t * Math.log(1.1) / 100);
  SR(n, e.clientX, e.clientY);
}, { passive: !1 });
R.stageViewport.addEventListener("scroll", () => {
  !S.document || R.canvas.hidden || !Ui() || (Wt && (Wt.stale = !0), $n());
}, { passive: !0 });
function xy() {
  R.structure.classList.remove("mobile-open"), Kt() && (Dr.setVisible(!1), R.addPanel.classList.add("collapsed")), R.dockToggle.setAttribute("aria-expanded", String(Ji()));
}
const OR = new MutationObserver(Ki);
for (const e of [R.workspace, R.addPanel, R.structure])
  OR.observe(e, { attributes: !0, attributeFilter: ["class"] });
const $c = R.statusChromeRoot.querySelector(".notice-stack");
$c && new ResizeObserver(() => {
  const e = $c.offsetHeight;
  R.workspace.style.setProperty("--notice-height", `${e}px`), R.workspace.toggleAttribute("data-notice", e > 0), Ki();
}).observe($c);
window.addEventListener("resize", () => {
  Ki(), xy();
});
const $R = new ResizeObserver(Ki);
$R.observe(R.stageViewport);
xy();
let zr = !1, ur = null, yd = !1, Sy = !1, br = null;
window.addEventListener("keydown", (e) => {
  ["Shift", "Control", "Alt", "Meta"].includes(e.key) || (yd = !0);
}, { capture: !0 });
window.addEventListener("pointerdown", () => {
  yd = !1;
}, { capture: !0 });
window.addEventListener("focusin", () => {
  Sy = yd;
}, { capture: !0 });
R.stageViewport.addEventListener("pointermove", (e) => {
  e.pointerType !== "touch" && (br = { x: e.clientX, y: e.clientY });
}, { passive: !0 });
R.stageViewport.addEventListener("pointerleave", () => {
  br = null;
});
R.canvas.addEventListener("blur", () => {
  delete R.canvas.dataset.pointerFocus;
});
function zR() {
  if (!br) return !1;
  const e = document.elementFromPoint(br.x, br.y);
  return e !== null && R.stageViewport.contains(e);
}
function FR(e) {
  e.pointerType !== "touch" && (br = { x: e.clientX, y: e.clientY }), !(!S.document || R.canvas.hidden) && (Ya(e.target) || (R.canvas.dataset.pointerFocus = "", document.activeElement !== R.canvas && R.canvas.focus({ preventScroll: !0 })));
}
window.addEventListener("keyup", (e) => {
  ny(e) || e.code === "Space" && (zr && e.preventDefault(), zr = !1, R.stageViewport.classList.remove("pan-ready"));
});
window.addEventListener("blur", () => {
  zr = !1, R.stageViewport.classList.remove("pan-ready"), ur?.();
});
R.stageViewport.addEventListener("pointerdown", (e) => {
  if (FR(e), e.button !== 1 && !(zr && e.button === 0)) {
    zn();
    return;
  }
  e.preventDefault(), e.stopPropagation(), ur?.();
  let t = { x: e.clientX, y: e.clientY };
  R.stageViewport.classList.add("panning");
  const n = (s) => {
    s.pointerId === e.pointerId && (jR(s.clientX - t.x, s.clientY - t.y), t = { x: s.clientX, y: s.clientY });
  }, o = () => {
    window.removeEventListener("pointermove", n), window.removeEventListener("pointerup", r), window.removeEventListener("pointercancel", r), window.removeEventListener("blur", o), R.stageViewport.classList.remove("panning"), ur === o && (ur = null), Wt && (zn(), $n());
  }, r = (s) => {
    s.pointerId === e.pointerId && o();
  };
  ur = o, window.addEventListener("pointermove", n), window.addEventListener("pointerup", r), window.addEventListener("pointercancel", r), window.addEventListener("blur", o, { once: !0 });
}, { capture: !0 });
const _R = xk(
  R.stage,
  R.overlay,
  () => !!(S.document && !S.drag && !jt && !S.editingText && !zr && !ur && !At.isOpen() && !ei()),
  (e, t) => {
    !e.length && !S.selection.length || (S.selection = t ? [.../* @__PURE__ */ new Set([...S.selection, ...e])] : e, zt(), mt(), ht());
  }
), BR = 'button, a[href], summary, [role="button"], [role="link"], [role="menuitem"], [role="option"], [role="tab"], [role="treeitem"]', jy = 'dialog, [role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"]';
function VR(e) {
  if (!S.document || R.canvas.hidden || S.editingText || ot.isOpen() || At.isOpen()) return !1;
  const t = e instanceof Element ? e : null;
  return !t || t === document.body || t === document.documentElement ? !0 : Ya(t) || t.closest(jy) ? !1 : t === R.canvas || !Sy && zR() ? !0 : R.stageViewport.contains(t) && !t.closest(BR);
}
function Ya(e) {
  const t = e;
  return t ? t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable : !1;
}
function Cy() {
  if (S.drag || jt || S.editingText || ot.isOpen() || gr.isOpen()) return;
  const e = [], t = (s, a, i, l = "commands.actions") => {
    const u = Rp.find((f) => f.label === s);
    e.push({
      id: s,
      label: y(s),
      group: y(l),
      icon: a,
      run: i,
      hint: u ? Mp(u.id) : void 0
    });
  };
  t("projects.newButton", "ph-plus", () => R.newProject.click()), t("settings.openButton", "ph-gear-six", () => R.settings.click()), t("shortcuts.title", "ph-keyboard", gr.shortcuts), t("agents.dialogTitle", "ph-plugs-connected", () => R.agents.click()), t("fonts.openTools", "ph-text-aa", () => {
    Ne("fonts", () => _o());
  });
  const n = S.document;
  if (n) {
    t("home.button", "ph-house", vd), t("export.openButton", "ph-export", () => R.exportButton.click()), t("projects.reloadButton", "ph-arrows-clockwise", () => R.reload.click()), R.undo.disabled || t("history.undo", "ph-arrow-counter-clockwise", () => R.undo.click()), R.redo.disabled || t("history.redo", "ph-arrow-clockwise", () => R.redo.click()), t("shortcuts.panelsToggle", "ph-sidebar", () => R.panelsToggle.click()), t("editor.canvasSizeBackground", "ph-frame-corners", () => R.editCanvas.click());
    for (const [s, a] of [
      ["properties", "properties.tab"],
      ["layers", "layers.tab"],
      ["history", "history.tab"],
      ["activity", "activity.tab"]
    ])
      t(a, "ph-sidebar-simple", () => {
        Kt() && jn(), En(!0), So(s);
      });
    for (const [, s, a] of Ms)
      a !== R.addFonts && t(s, "ph-plus", () => a.click());
    for (const s of gd(Ht()))
      s.kind === "item" && !s.disabled && t(s.key, s.icon, s.run, "editor.selectionTools");
    t("canvas.zoomFitButton", "ph-corners-out", () => R.zoomFit.click(), "canvas.zoomLabel");
    for (const s of [25, 50, 100, 200, 400, 800])
      e.push({
        id: `zoom-${s}`,
        group: y("canvas.zoomLabel"),
        label: `${s}%`,
        icon: "ph-magnifying-glass",
        run: () => Yr(s / 100)
      });
  }
  for (const s of le.all)
    e.push({
      id: `tab-${s.id}`,
      group: y("commands.open"),
      label: Xi(s),
      icon: "ph-tabs",
      keywords: s.id,
      run: () => {
        s !== le.active && Xa(s.id);
      }
    });
  for (const s of py) {
    const a = s.name || s.id;
    le.has(s.id) || e.push({
      id: `project-${s.id}`,
      group: y("projects.recentLabel"),
      label: a,
      keywords: s.id,
      icon: "ph-folder-open",
      run: () => Xa(s.id)
    }), s.isTemplate && e.push({
      id: `template-${s.id}`,
      group: y("home.useTemplate"),
      label: a,
      keywords: s.id,
      icon: "ph-copy",
      run: () => wd(s.id, a)
    });
  }
  if (n)
    for (const [s, { layer: a }] of Ve(De(n)).entries())
      e.push({
        id: `layer-${a.id}`,
        group: y("layers.tab"),
        icon: "ph-stack",
        label: Ty(a, s),
        keywords: a.type === "text" ? a.text.slice(0, 160) : a.type,
        run: () => {
          S.document?.id === n.id && My(a.id);
        }
      });
  const o = Ss(), r = o?.type === "text" && rt(o);
  for (const s of eo.families)
    e.push({
      id: `font-${s}`,
      group: y(r ? "commands.font" : "commands.browseFont"),
      label: s,
      icon: "ph-text-aa",
      run: () => {
        r && o === Ss() && rt(o) ? o.fontFamily !== s && me("change font", { op: "update", id: o.id, fontFamily: s }) : Ne("fonts", async () => {
          await _o();
          const a = document.querySelector(`#font-list [data-family="${CSS.escape(s)}"]`);
          a && (a.tabIndex = -1, a.focus());
        });
      }
    });
  At.close(), Fn(!1), gr.open(e);
}
te("command-palette").addEventListener("click", Cy);
window.addEventListener("keydown", (e) => {
  if (gr.isOpen() || mn.busy() || e.isComposing || e.defaultPrevented) return;
  const t = (u) => Rd(u, e).length > 0, n = e.target instanceof Element && e.target.closest(jy);
  if (!n && !ot.isOpen() && !S.editingText && !S.drag && !jt && (t("commands") || t("shortcuts") && !Ya(e.target))) {
    e.preventDefault(), t("commands") ? Cy() : gr.shortcuts();
    return;
  }
  if (!S.project && e.key !== "Escape" || n && !ot.isOpen() && !At.isOpen() || ny(e)) return;
  if (e.key === "Escape" && jt) {
    e.preventDefault(), Qe();
    return;
  }
  const o = Rd("panels.toggle", e);
  if (o.includes("global")) {
    e.preventDefault(), go(!yr());
    return;
  }
  if (Ya(e.target)) return;
  if (o.includes("canvas") && e.target === R.canvas && !R.canvas.hidden && !S.editingText && !ot.isOpen() && !At.isOpen() && !R.templatesPanel.classList.contains("open") && !(document.activeElement instanceof Element && document.activeElement.closest("[data-resize-handle], .rotation-handle"))) {
    e.preventDefault(), go(!yr());
    return;
  }
  if (e.target instanceof Element && e.target.closest("button[data-text-align]") && (e.key === "Enter" || e.code === "Space")) return;
  if (e.code === "Space") {
    if (!VR(e.target)) return;
    zr = !0, R.stageViewport.classList.add("pan-ready"), e.preventDefault();
    return;
  }
  if (t("undo") || t("redo")) {
    e.preventDefault(), (e.shiftKey ? R.redo : R.undo).click();
    return;
  }
  if (t("copy")) {
    e.preventDefault(), Ga();
    return;
  }
  if (t("cut")) {
    e.preventDefault(), Ht().every(rt) && Ga() && Ps("cut layers");
    return;
  }
  if (t("paste")) {
    e.preventDefault(), fy();
    return;
  }
  if (t("duplicate")) {
    e.preventDefault();
    const u = Ht();
    u.length && u.every(rt) && Ct("duplicate", u.map((f) => ({ op: "duplicate", id: f.id })));
    return;
  }
  if (t("group") || t("ungroup")) {
    e.preventDefault();
    const u = Ht();
    if (e.shiftKey) {
      const f = u.length === 1 && u[0]?.type === "group" ? u[0] : null;
      f && me("ungroup", { op: "ungroup", id: f.id });
    } else u.length > 1 && u.every(rt) && me("group", { op: "group", ids: u.map((f) => f.id) });
    return;
  }
  if (t("context")) {
    e.preventDefault();
    const u = R.canvas.getBoundingClientRect();
    Ts(u.left + u.width / 2, u.top + u.height / 2);
    return;
  }
  if (e.key === "Escape") {
    if (At.isOpen()) {
      At.close(), R.canvas.focus();
      return;
    }
    if (ot.isOpen()) {
      ot.close();
      return;
    }
    if (!R.addPanel.classList.contains("collapsed") && !yr()) {
      e.preventDefault(), TR();
      return;
    }
    S.selection = [], At.close(), Fn(!1), zt(), ht(), mt();
    return;
  }
  const r = Ss(), s = Ht();
  if (t("edit") && r?.type === "text" && rt(r)) {
    e.preventDefault(), Or(r);
    return;
  }
  if (s.length === 0 || s.some((u) => !rt(u))) return;
  if (t("delete")) {
    e.preventDefault(), Ps();
    return;
  }
  const a = e.shiftKey ? 10 : 1, l = {
    ArrowLeft: [-a, 0],
    ArrowRight: [a, 0],
    ArrowUp: [0, -a],
    ArrowDown: [0, a]
  }[e.key];
  l && (t("nudge") || t("nudgeLarge")) && (e.preventDefault(), Ct("nudge selection", s.map((u) => ({
    op: "move",
    id: u.id,
    dx: l[0],
    dy: l[1]
  }))));
});
function wr() {
  Qe(), go(!1, !1), $l(null), R.canvas.hidden = !0, R.canvasControlsRoot.hidden = !0, R.canvasHints.hidden = !0, ay(), yR(), vy(), As === "add-fonts-section" && jn(), On.setOpen(!1), R.canvasEmpty.hidden = !1, nn.show(), Yi(), R.undo.disabled = !0, R.redo.disabled = !0, R.version.textContent = "–", zt(), ht(), mt();
}
function bd() {
  return le.size < Mr ? !0 : (ge(y("home.tabLimit", { max: Mr }), "error"), !1);
}
async function ky(e) {
  try {
    return await Qi(e), !0;
  } catch (t) {
    const n = t instanceof Ze ? Hs(t) : String(t);
    return ge(y("home.createdClosed", { id: e, error: n }), "error"), nn.refresh(), !1;
  }
}
async function Ey(e, t) {
  try {
    await Promise.all([cs.pause(e), Do.pause(e), Fl(e), Vv()]);
    const n = await t();
    return cs.forget(e), Do.forget(e), nn.forget(e), Xs.delete(e), n;
  } catch (n) {
    throw zl(e), cs.resume(e), Do.resume(e), n;
  }
}
function Ry(e, t) {
  Vs("projects.renameTitle", "common.name", "projects.rename", (n) => {
    Ne("rename project", async () => {
      const o = await Ey(e, () => Hb(e, n));
      ge(y("projects.renamed", { oldName: t ?? e, newName: n }));
      const r = le.find(e);
      r && le.rename(e, o.project) && (r.record.state.project = o.project, Lt === e && (Lt = o.project), zl(o.project), Ln()), await Qi(), r && le.active === r && (wo.setCurrentProject(o.project), await Ke()), Xt();
    });
  });
}
function wd(e, t) {
  Vs("projects.duplicateTitle", "common.name", "projects.duplicate", (n) => {
    Ne("copy project", async () => {
      if (!bd()) return;
      const o = await hb(e, n);
      await ky(o.id) && ge(y("projects.duplicated", { name: t ?? e, newName: o.id }));
    });
  });
}
function Ny(e, t) {
  const n = t && t !== e ? `${t} (${e})` : e, o = y("projects.deleteConfirm", { name: n });
  window.confirm(o) && Ne("delete project", async () => {
    await Ey(e, () => Ub(e)), await NR(e), ge(y("projects.deleted", { name: n })), await Qi();
  });
}
R.renameProject.addEventListener("click", () => {
  const e = S.project;
  e && (ot.isOpen() && ot.close(), Ry(e, S.document?.name ?? null));
});
R.duplicateProject.addEventListener("click", () => {
  const e = S.project;
  e && (ot.isOpen() && ot.close(), wd(e, S.document?.name ?? null));
});
R.deleteProject.addEventListener("click", () => {
  const e = S.project;
  e && (ot.isOpen() && ot.close(), Ny(e, S.document?.name ?? null));
});
function Ja(e = Yn + 1) {
  return Qa("", e, { sort: "modified" });
}
async function Py() {
  try {
    wo.setPageSets(await jb());
  } catch (e) {
    console.error("could not read the page sets", e);
  }
}
async function Qi(e, t = !1) {
  e && (R.search.value = "");
  const n = R.search.value.trim(), o = await (n ? Qa(n) : Ja());
  xd(o.projects, n, o.unreadable), t || (Py(), e ? await Js(e) : await nn.refresh(n ? void 0 : o));
}
function xd(e, t, n = []) {
  Ay = ed({ projects: [...e], unreadable: [...n] }), t || (py = e);
  for (const o of e) o.name && Xs.set(o.id, o.name);
  wo.setProjects(e, t, S.project, n);
}
let Za = [], Pn = [], ec = !1, Ra = 0, Pl = !1;
function Ty(e, t) {
  if (e.name) return e.name;
  const n = Ol(e), o = n === "rect" ? "shapes.rectangle" : n === "ellipse" ? "shapes.ellipse" : n === "path" ? "shapes.path" : n === "line" ? "shapes.line" : e.type === "text" ? "toolbar.textButton" : "editor.layerGeneric";
  return `${y(o)} ${Ce(t + 1)}`;
}
function yp(e) {
  const t = /* @__PURE__ */ new Map();
  for (const [n, { layer: o }] of Ve(De(e)).entries())
    t.set(o.id, Ty(o, n));
  return t;
}
function Ko() {
  const e = S.document, t = /* @__PURE__ */ new Map();
  function n(o) {
    const r = le.find(o.project)?.record.state.document;
    if (!(!r || r.id !== o.documentId))
      return t.has(r) || t.set(r, yp(r)), t.get(r);
  }
  gb({
    agents: Za,
    polling: ec,
    workspace: sk(Pn, Xs, e ? void 0 : n),
    project: e && S.project ? ak(Pn, S.project, e.id, Uo, yp(e)) : []
  });
}
function Tl(e) {
  Za = e, Bc(e.length);
}
async function bp(e) {
  return S.project !== e.project && await Js(e.project), S.project !== e.project ? !1 : !S.document || S.document.id !== e.documentId ? (ge(y("activity.layerMissing"), "error"), !1) : !0;
}
function My(e) {
  const t = S.document && $b(S.document, e);
  if (!t) {
    ge(y("activity.layerMissing"), "error");
    return;
  }
  S.selection = [e], ht(), mt(), zt(), Kt() && En(!1), zn();
  const n = Us(), o = qs();
  S.pan = {
    x: (R.stageViewport.clientWidth + o.left - o.right) / 2 - (t.x + t.width / 2) * n,
    y: (R.stageViewport.clientHeight + o.top - o.bottom) / 2 - (t.y + t.height / 2) * n
  }, pd(S.pan), $n(), R.canvas.focus({ preventScroll: !0 });
}
ob({
  open() {
    if (!S.project) {
      zb();
      return;
    }
    Kt() && jn(), En(!0), So("activity"), document.getElementById("activity-tab")?.focus();
  },
  focus(e) {
    Ne("focus layer", async () => {
      !e.canFocus || !e.layerId || !await bp(e) || My(e.layerId);
    });
  },
  undo(e) {
    Ne("undo agent step", async () => {
      if (!(!e.canUndo || !await bp(e))) {
        try {
          const t = await Fp(e.project, {
            agentTransaction: e.transaction,
            expectedVersion: e.version
          });
          ge(y("status.undoDone", { version: t.version }));
        } catch (t) {
          if (t instanceof Ze && (t.code === "agentStepChanged" || t.code === "versionConflict")) {
            await Ke(), Sd(), ge(y("activity.agentStepChanged"), "error");
            return;
          }
          throw t;
        }
        await Ke();
      }
    });
  }
});
async function Sd() {
  const e = ++Ra, t = Pn, n = Za;
  try {
    const o = await Fb();
    if (e !== Ra || o.type !== "snapshot") return;
    n === Za && Tl(o.agents);
    const r = Pn;
    Pn = rk(o.activity, t, r);
    for (const { id: s, record: a } of le.all) {
      const i = Pn.find((l) => l.project === s && l.documentId === a.state.document?.id);
      i && !r.some((l) => l.transaction === i.transaction && l.project === s) && no(!1, { project: s, documentId: i.documentId, edit: i });
    }
    Ko();
  } catch {
    e === Ra && ec && Iy();
  }
}
function HR(e) {
  switch (e.type) {
    case "agents":
      Tl(e.agents), qb(e.agents);
      return;
    case "snapshot":
      Ra++, Tl(e.agents), Pn = e.activity.slice().reverse(), no(Pl), Pl = !0;
      break;
    case "project": {
      const t = e.activity;
      Pn = ok(Pn, t);
      const n = S.project === t.project && lo();
      if (no(!1, { project: t.project, documentId: t.documentId, edit: t }), n) return;
      break;
    }
    case "assets":
      no(!1, e);
      break;
    case "workspace":
      Sd(), no(!0);
      return;
  }
  Ko();
}
let Ay = "", wp = !0;
async function Iy() {
  if (wp)
    try {
      const { count: e } = await _b();
      (!Pl || ec) && Bc(e);
    } catch (e) {
      e instanceof Ze && e.code.startsWith("http4") && (wp = !1, Bc(null));
    }
}
let Tn = null;
function qR(e) {
  return e instanceof HTMLInputElement || e instanceof HTMLTextAreaElement || e instanceof HTMLElement && e.isContentEditable;
}
document.addEventListener("input", (e) => {
  e.target === R.search || e.target instanceof Node && R.canvasEmpty.contains(e.target) || qR(e.target) && (Tn = e.target);
}, !0);
document.addEventListener("change", (e) => {
  e.target === Tn && (Tn = null);
}, !0);
document.addEventListener("focusout", (e) => {
  e.target === Tn && (Tn = null);
}, !0);
function WR() {
  return Tn instanceof Node && !Tn.isConnected && (Tn = null), Tn !== null;
}
function Dy() {
  return document.visibilityState === "visible" && !mn.busy() && !gr.isOpen() && !document.querySelector("[data-scrubbing]") && !S.drag && !jt && !Wt && !S.editingText && !WR() && xs() && !document.body.classList.contains("stopped");
}
function lo() {
  return !Ev && Dy();
}
const It = /* @__PURE__ */ new Map();
let Zs = !1, Ml = 0, Al, Il = !1, es = 0;
function no(e, t) {
  if (xs()) {
    if (e)
      for (const { id: n, record: o } of le.all) {
        const r = o.state.document;
        r && !It.has(n) && It.set(n, { project: n, documentId: r.id });
      }
    t && le.has(t.project) && It.set(t.project, t), (!t || t.project !== S.project) && (Zs = !0, Ml++), tc();
  }
}
function tc(e = 0) {
  Il || document.visibilityState !== "visible" || !xs() || !Zs && !It.size || (window.clearTimeout(Al), !e && lo() ? GR() : Al = window.setTimeout(() => tc(), e || 100));
}
document.addEventListener("visibilitychange", () => {
  !S.project && document.visibilityState === "visible" ? no(!1) : tc();
});
async function UR(e) {
  const { project: t, documentId: n, edit: o } = e, r = le.find(t), s = r?.record.state.document;
  if (!r || !s || n !== s.id) return;
  const a = r === le.active, i = a ? Uo : r.record.historySnapshot;
  if (o && o.transaction === i?.entries.at(-1)?.transaction && o.version === Me(s)) return;
  const l = await kt.outcome(a ? "follow" : "follow tab", async () => {
    const u = await Fr(t);
    if (le.find(t) !== r || u.id !== n) return;
    if (!Dy() || kt.size) {
      It.get(t) === e && It.set(t, { ...e });
      return;
    }
    const f = Me(s) === Me(u) && JSON.stringify(s) === JSON.stringify(u);
    if (r === le.active)
      f ? Fv() : xo(u, !0), o?.actor.kind === "agent" && o.version === Me(u) && ub([...o.created, ...o.changed], o.actor.detail ?? null, f ? s : u);
    else {
      if (f) return;
      const m = r.record;
      m.state.document = u, m.thumbnailRevision++;
      const d = new Set(Ve(De(u)).map(({ layer: h }) => h.id));
      m.state.selection = m.state.selection.filter((h) => d.has(h)), m.historySnapshot = null, le.markChanged(t), S.project || Ko(), Xt();
    }
  }, { background: !0 });
  if (l.status === "refused") {
    const u = l.error;
    if (u instanceof Ze && u.code === "noSuchProject") {
      Zs = !0;
      return;
    }
    throw u;
  }
}
async function KR() {
  const e = Ml, t = R.search.value.trim(), n = await Ja();
  if (!lo()) return;
  if (nn.refresh(n, !0), !R.projectMenu.parentElement.hasAttribute("data-open")) {
    const s = t ? await Qa(t) : n;
    if (!lo() || t !== R.search.value.trim()) return;
    ed(s) !== Ay && xd(s.projects, t, s.unreadable);
  }
  let o = n.projects, r = Yn + 1;
  for (; o.length === r && le.all.some((s) => !o.some((a) => a.id === s.id)); )
    if (r *= 2, o = (await Ja(r)).projects, !lo()) return;
  for (const { id: s, record: a } of le.all) {
    const i = a.state.document, l = o.find((u) => u.id === s);
    i && l && l.documentId === i.id && l.version !== Me(i) && !It.has(s) && It.set(s, { project: s, documentId: i.id });
  }
  e === Ml && (Zs = !1);
}
async function GR() {
  Il = !0;
  try {
    const e = S.project && It.get(S.project), t = [...It.values()];
    e && t.sort((n, o) => +(o === e) - +(n === e));
    for (const n of t) {
      if (!lo()) break;
      It.get(n.project) === n && (await UR(n), It.get(n.project) === n && lo() && It.delete(n.project));
    }
    Zs && lo() && await KR(), es = 0;
  } catch {
    es = Math.min(5e3, es ? es * 2 : 300);
  } finally {
    Il = !1, tc(es);
  }
}
const XR = ik({
  receive: HR,
  polling(e) {
    ec = e, Ko();
  },
  poll() {
    document.visibilityState === "visible" && (Sd(), no(!1));
  }
});
R.shutdown.addEventListener("click", () => {
  window.confirm(y("projects.stopConfirm")) && Ne("stop", async () => {
    await Bb(), XR(), window.clearTimeout(Al), R.shutdown.disabled = !0, document.body.classList.add("stopped"), ge(y("app.stopped"));
  });
});
Ne("start", async () => {
  const [e, t] = await Promise.all([I1, A1]), n = Yu(t).projects.length === 0 ? requestAnimationFrame(() => nn.showLoading()) : null, o = await M1;
  n !== null && cancelAnimationFrame(n), R.shutdown.hidden = !e.canShutdown, Cs = Ok(e.version), te("setting-version").textContent = e.version, te("setting-executable").textContent = e.executable ?? "—";
  const r = Py();
  Iy(), Ov();
  const s = "error" in o ? null : o;
  s && xd(s.projects, "", s.unreadable);
  const a = await mE();
  await PR(s ? new Set(s.projects.map((i) => i.id)) : null, t, a?.view), a?.view.home && le.active && await yy(), le.active || (Xt(), Yi(), "error" in o ? nn.showError(o.error) : nn.show(o)), await Promise.all([r, q1]), a ? a.view.tabs.some((i) => le.find(i.id)?.record.state.document?.id !== i.document) ? ge(y("updates.partial"), "error") : (dv(), ge(
    y(a.rolledBack ? "updates.restored" : "updates.completed", { version: e.version }),
    a.rolledBack ? "error" : "info"
  )) : ge(y("status.ready", { version: e.version }));
});
