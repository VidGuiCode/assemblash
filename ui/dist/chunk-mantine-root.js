function j1(i, o) {
  for (var r = 0; r < o.length; r++) {
    const f = o[r];
    if (typeof f != "string" && !Array.isArray(f)) {
      for (const d in f)
        if (d !== "default" && !(d in i)) {
          const v = Object.getOwnPropertyDescriptor(f, d);
          v && Object.defineProperty(i, d, v.get ? v : {
            enumerable: !0,
            get: () => f[d]
          });
        }
    }
  }
  return Object.freeze(Object.defineProperty(i, Symbol.toStringTag, { value: "Module" }));
}
function wv(i) {
  return i && i.__esModule && Object.prototype.hasOwnProperty.call(i, "default") ? i.default : i;
}
var vr = { exports: {} }, Du = {};
var Ev;
function B1() {
  if (Ev) return Du;
  Ev = 1;
  var i = /* @__PURE__ */ Symbol.for("react.transitional.element"), o = /* @__PURE__ */ Symbol.for("react.fragment");
  function r(f, d, v) {
    var T = null;
    if (v !== void 0 && (T = "" + v), d.key !== void 0 && (T = "" + d.key), "key" in d) {
      v = {};
      for (var _ in d)
        _ !== "key" && (v[_] = d[_]);
    } else v = d;
    return d = v.ref, {
      $$typeof: i,
      type: f,
      key: T,
      ref: d !== void 0 ? d : null,
      props: v
    };
  }
  return Du.Fragment = o, Du.jsx = r, Du.jsxs = r, Du;
}
var _v;
function Y1() {
  return _v || (_v = 1, vr.exports = B1()), vr.exports;
}
var H = Y1(), yr = { exports: {} }, at = {};
var zv;
function q1() {
  if (zv) return at;
  zv = 1;
  var i = /* @__PURE__ */ Symbol.for("react.transitional.element"), o = /* @__PURE__ */ Symbol.for("react.portal"), r = /* @__PURE__ */ Symbol.for("react.fragment"), f = /* @__PURE__ */ Symbol.for("react.strict_mode"), d = /* @__PURE__ */ Symbol.for("react.profiler"), v = /* @__PURE__ */ Symbol.for("react.consumer"), T = /* @__PURE__ */ Symbol.for("react.context"), _ = /* @__PURE__ */ Symbol.for("react.forward_ref"), O = /* @__PURE__ */ Symbol.for("react.suspense"), x = /* @__PURE__ */ Symbol.for("react.memo"), R = /* @__PURE__ */ Symbol.for("react.lazy"), h = /* @__PURE__ */ Symbol.for("react.activity"), M = /* @__PURE__ */ Symbol.for("react.view_transition"), q = Symbol.iterator;
  function B(g) {
    return g === null || typeof g != "object" ? null : (g = q && g[q] || g["@@iterator"], typeof g == "function" ? g : null);
  }
  var J = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, V = Object.assign, lt = {};
  function F(g, D, Z) {
    this.props = g, this.context = D, this.refs = lt, this.updater = Z || J;
  }
  F.prototype.isReactComponent = {}, F.prototype.setState = function(g, D) {
    if (typeof g != "object" && typeof g != "function" && g != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, g, D, "setState");
  }, F.prototype.forceUpdate = function(g) {
    this.updater.enqueueForceUpdate(this, g, "forceUpdate");
  };
  function et() {
  }
  et.prototype = F.prototype;
  function dt(g, D, Z) {
    this.props = g, this.context = D, this.refs = lt, this.updater = Z || J;
  }
  var nt = dt.prototype = new et();
  nt.constructor = dt, V(nt, F.prototype), nt.isPureReactComponent = !0;
  var ot = Array.isArray;
  function G() {
  }
  var w = { H: null, A: null, T: null, S: null }, xt = Object.prototype.hasOwnProperty;
  function Mt(g, D, Z) {
    var $ = Z.ref;
    return {
      $$typeof: i,
      type: g,
      key: D,
      ref: $ !== void 0 ? $ : null,
      props: Z
    };
  }
  function Zt(g, D) {
    return Mt(g.type, D, g.props);
  }
  function Et(g) {
    return typeof g == "object" && g !== null && g.$$typeof === i;
  }
  function Lt(g) {
    var D = { "=": "=0", ":": "=2" };
    return "$" + g.replace(/[=:]/g, function(Z) {
      return D[Z];
    });
  }
  var Wt = /\/+/g;
  function _t(g, D) {
    return typeof g == "object" && g !== null && g.key != null ? Lt("" + g.key) : D.toString(36);
  }
  function j(g) {
    switch (g.status) {
      case "fulfilled":
        return g.value;
      case "rejected":
        throw g.reason;
      default:
        switch (typeof g.status == "string" ? g.then(G, G) : (g.status = "pending", g.then(
          function(D) {
            g.status === "pending" && (g.status = "fulfilled", g.value = D);
          },
          function(D) {
            g.status === "pending" && (g.status = "rejected", g.reason = D);
          }
        )), g.status) {
          case "fulfilled":
            return g.value;
          case "rejected":
            throw g.reason;
        }
    }
    throw g;
  }
  function I(g, D, Z, $, ct) {
    var rt = typeof g;
    (rt === "undefined" || rt === "boolean") && (g = null);
    var st = !1;
    if (g === null) st = !0;
    else
      switch (rt) {
        case "bigint":
        case "string":
        case "number":
          st = !0;
          break;
        case "object":
          switch (g.$$typeof) {
            case i:
            case o:
              st = !0;
              break;
            case R:
              return st = g._init, I(
                st(g._payload),
                D,
                Z,
                $,
                ct
              );
          }
      }
    if (st)
      return ct = ct(g), st = $ === "" ? "." + _t(g, 0) : $, ot(ct) ? (Z = "", st != null && (Z = st.replace(Wt, "$&/") + "/"), I(ct, D, Z, "", function(yl) {
        return yl;
      })) : ct != null && (Et(ct) && (ct = Zt(
        ct,
        Z + (ct.key == null || g && g.key === ct.key ? "" : ("" + ct.key).replace(
          Wt,
          "$&/"
        ) + "/") + st
      )), D.push(ct)), 1;
    st = 0;
    var L = $ === "" ? "." : $ + ":";
    if (ot(g))
      for (var W = 0; W < g.length; W++)
        $ = g[W], rt = L + _t($, W), st += I(
          $,
          D,
          Z,
          rt,
          ct
        );
    else if (W = B(g), typeof W == "function")
      for (g = W.call(g), W = 0; !($ = g.next()).done; )
        $ = $.value, rt = L + _t($, W++), st += I(
          $,
          D,
          Z,
          rt,
          ct
        );
    else if (rt === "object") {
      if (typeof g.then == "function")
        return I(
          j(g),
          D,
          Z,
          $,
          ct
        );
      throw D = String(g), Error(
        "Objects are not valid as a React child (found: " + (D === "[object Object]" ? "object with keys {" + Object.keys(g).join(", ") + "}" : D) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return st;
  }
  function k(g, D, Z) {
    if (g == null) return g;
    var $ = [], ct = 0;
    return I(g, $, "", "", function(rt) {
      return D.call(Z, rt, ct++);
    }), $;
  }
  function pt(g) {
    if (g._status === -1) {
      var D = g._result, Z = D();
      Z.then(
        function($) {
          (g._status === 0 || g._status === -1) && (g._status = 1, g._result = $, Z.status === void 0 && (Z.status = "fulfilled", Z.value = $));
        },
        function($) {
          (g._status === 0 || g._status === -1) && (g._status = 2, g._result = $, Z.status === void 0 && (Z.status = "rejected", Z.reason = $));
        }
      ), g._status === -1 && (g._status = 0, g._result = Z);
    }
    if (g._status === 1) return g._result.default;
    throw g._result;
  }
  var mt = typeof reportError == "function" ? reportError : function(g) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var D = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof g == "object" && g !== null && typeof g.message == "string" ? String(g.message) : String(g),
        error: g
      });
      if (!window.dispatchEvent(D)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", g);
      return;
    }
    console.error(g);
  };
  function kt(g) {
    var D = w.T, Z = {};
    Z.types = D !== null ? D.types : null, w.T = Z;
    try {
      var $ = g(), ct = w.S;
      ct !== null && ct(Z, $), typeof $ == "object" && $ !== null && typeof $.then == "function" && $.then(G, mt);
    } catch (rt) {
      mt(rt);
    } finally {
      D !== null && Z.types !== null && (D.types = Z.types), w.T = D;
    }
  }
  function al(g) {
    var D = w.T;
    if (D !== null) {
      var Z = D.types;
      Z === null ? D.types = [g] : Z.indexOf(g) === -1 && Z.push(g);
    } else kt(al.bind(null, g));
  }
  var nl = {
    map: k,
    forEach: function(g, D, Z) {
      k(
        g,
        function() {
          D.apply(this, arguments);
        },
        Z
      );
    },
    count: function(g) {
      var D = 0;
      return k(g, function() {
        D++;
      }), D;
    },
    toArray: function(g) {
      return k(g, function(D) {
        return D;
      }) || [];
    },
    only: function(g) {
      if (!Et(g))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return g;
    }
  };
  return at.Activity = h, at.Children = nl, at.Component = F, at.Fragment = r, at.Profiler = d, at.PureComponent = dt, at.StrictMode = f, at.Suspense = O, at.ViewTransition = M, at.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = w, at.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(g) {
      return w.H.useMemoCache(g);
    }
  }, at.addTransitionType = al, at.cache = function(g) {
    return function() {
      return g.apply(null, arguments);
    };
  }, at.cacheSignal = function() {
    return null;
  }, at.cloneElement = function(g, D, Z) {
    if (g == null)
      throw Error(
        "The argument must be a React element, but you passed " + g + "."
      );
    var $ = V({}, g.props), ct = g.key;
    if (D != null)
      for (rt in D.key !== void 0 && (ct = "" + D.key), D)
        !xt.call(D, rt) || rt === "key" || rt === "__self" || rt === "__source" || rt === "ref" && D.ref === void 0 || ($[rt] = D[rt]);
    var rt = arguments.length - 2;
    if (rt === 1) $.children = Z;
    else if (1 < rt) {
      for (var st = Array(rt), L = 0; L < rt; L++)
        st[L] = arguments[L + 2];
      $.children = st;
    }
    return Mt(g.type, ct, $);
  }, at.createContext = function(g) {
    return g = {
      $$typeof: T,
      _currentValue: g,
      _currentValue2: g,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, g.Provider = g, g.Consumer = {
      $$typeof: v,
      _context: g
    }, g;
  }, at.createElement = function(g, D, Z) {
    var $, ct = {}, rt = null;
    if (D != null)
      for ($ in D.key !== void 0 && (rt = "" + D.key), D)
        xt.call(D, $) && $ !== "key" && $ !== "__self" && $ !== "__source" && (ct[$] = D[$]);
    var st = arguments.length - 2;
    if (st === 1) ct.children = Z;
    else if (1 < st) {
      for (var L = Array(st), W = 0; W < st; W++)
        L[W] = arguments[W + 2];
      ct.children = L;
    }
    if (g && g.defaultProps)
      for ($ in st = g.defaultProps, st)
        ct[$] === void 0 && (ct[$] = st[$]);
    return Mt(g, rt, ct);
  }, at.createRef = function() {
    return { current: null };
  }, at.forwardRef = function(g) {
    return { $$typeof: _, render: g };
  }, at.isValidElement = Et, at.lazy = function(g) {
    return {
      $$typeof: R,
      _payload: { _status: -1, _result: g },
      _init: pt
    };
  }, at.memo = function(g, D) {
    return {
      $$typeof: x,
      type: g,
      compare: D === void 0 ? null : D
    };
  }, at.startTransition = kt, at.unstable_useCacheRefresh = function() {
    return w.H.useCacheRefresh();
  }, at.use = function(g) {
    return w.H.use(g);
  }, at.useActionState = function(g, D, Z) {
    return w.H.useActionState(g, D, Z);
  }, at.useCallback = function(g, D) {
    return w.H.useCallback(g, D);
  }, at.useContext = function(g) {
    return w.H.useContext(g);
  }, at.useDebugValue = function() {
  }, at.useDeferredValue = function(g, D) {
    return w.H.useDeferredValue(g, D);
  }, at.useEffect = function(g, D) {
    return w.H.useEffect(g, D);
  }, at.useEffectEvent = function(g) {
    return w.H.useEffectEvent(g);
  }, at.useId = function() {
    return w.H.useId();
  }, at.useImperativeHandle = function(g, D, Z) {
    return w.H.useImperativeHandle(g, D, Z);
  }, at.useInsertionEffect = function(g, D) {
    return w.H.useInsertionEffect(g, D);
  }, at.useLayoutEffect = function(g, D) {
    return w.H.useLayoutEffect(g, D);
  }, at.useMemo = function(g, D) {
    return w.H.useMemo(g, D);
  }, at.useOptimistic = function(g, D) {
    return w.H.useOptimistic(g, D);
  }, at.useReducer = function(g, D, Z) {
    return w.H.useReducer(g, D, Z);
  }, at.useRef = function(g) {
    return w.H.useRef(g);
  }, at.useState = function(g) {
    return w.H.useState(g);
  }, at.useSyncExternalStore = function(g, D, Z) {
    return w.H.useSyncExternalStore(
      g,
      D,
      Z
    );
  }, at.useTransition = function() {
    return w.H.useTransition();
  }, at.version = "19.3.0", at;
}
var Nv;
function Br() {
  return Nv || (Nv = 1, yr.exports = q1()), yr.exports;
}
var P = Br();
const G1 = /* @__PURE__ */ wv(P), Lb = /* @__PURE__ */ j1({
  __proto__: null,
  default: G1
}, [P]);
function he(i) {
  return Object.keys(i);
}
function gr(i) {
  return i && typeof i == "object" && !Array.isArray(i);
}
function Yr(i, o) {
  const r = { ...i }, f = o;
  return gr(i) && gr(o) && Object.keys(o).forEach((d) => {
    gr(f[d]) && d in i ? r[d] = Yr(r[d], f[d]) : r[d] = f[d];
  }), r;
}
function V1(i) {
  return i.replace(/[A-Z]/g, (o) => `-${o.toLowerCase()}`);
}
function X1(i) {
  return typeof i != "string" || !i.includes("var(--mantine-scale)") ? i : i.match(/^calc\((.*?)\)$/)?.[1].split("*")[0].trim();
}
function L1(i) {
  const o = X1(i);
  return typeof o == "number" ? o : typeof o == "string" ? o.includes("calc") || o.includes("var") ? o : o.includes("px") ? Number(o.replace("px", "")) : o.includes("rem") ? Number(o.replace("rem", "")) * 16 : o.includes("em") ? Number(o.replace("em", "")) * 16 : Number(o) : NaN;
}
function Ov(i) {
  return i === "0rem" ? "0rem" : `calc(${i} * var(--mantine-scale))`;
}
function $v(i, { shouldScale: o = !1 } = {}) {
  function r(f) {
    if (f === 0 || f === "0") return `0${i}`;
    if (typeof f == "number") {
      const d = `${f / 16}${i}`;
      return o ? Ov(d) : d;
    }
    if (typeof f == "string") {
      if (f === "" || f.startsWith("calc(") || f.startsWith("clamp(") || f.includes("rgba(")) return f;
      if (f.includes(",")) return f.split(",").map((v) => r(v)).join(",");
      if (f.includes(" ")) return f.split(" ").map((v) => r(v)).join(" ");
      const d = f.replace("px", "");
      if (!Number.isNaN(Number(d))) {
        const v = `${Number(d) / 16}${i}`;
        return o ? Ov(v) : v;
      }
    }
    return f;
  }
  return r;
}
const U = $v("rem", { shouldScale: !0 }), Av = $v("em");
function qr(i) {
  return Object.keys(i).reduce((o, r) => (i[r] !== void 0 && (o[r] = i[r]), o), {});
}
function Kv(i) {
  if (typeof i == "number") return !0;
  if (typeof i == "string") {
    if (i.startsWith("calc(") || i.startsWith("var(") || i.includes(" ") && i.trim() !== "") return !0;
    const o = /^[+-]?[0-9]+(\.[0-9]+)?(px|em|rem|ex|ch|lh|rlh|vw|vh|vmin|vmax|vb|vi|svw|svh|lvw|lvh|dvw|dvh|cm|mm|in|pt|pc|q|cqw|cqh|cqi|cqb|cqmin|cqmax|%)?$/;
    return i.trim().split(/\s+/).every((r) => o.test(r));
  }
  return !1;
}
function vl(i, o = "size", r = !0) {
  if (i !== void 0)
    return Kv(i) ? r ? U(i) : i : `var(--${o}-${i})`;
}
function Jv(i) {
  return vl(i, "mantine-spacing");
}
function Ya(i) {
  return i === void 0 ? "var(--mantine-radius-default)" : vl(i, "mantine-radius");
}
function Sl(i) {
  return vl(i, "mantine-font-size");
}
function Q1(i) {
  return vl(i, "mantine-line-height", !1);
}
function Z1(i) {
  if (i)
    return vl(i, "mantine-shadow", !1);
}
function w1(i = "mantine-") {
  return `${i}${Math.random().toString(36).slice(2, 11)}`;
}
function $1(i, o) {
  if (typeof window < "u" && "matchMedia" in window) try {
    return window.matchMedia(i).matches;
  } catch {
    return !1;
  }
  return !1;
}
function K1(i, o, { getInitialValueInEffect: r } = { getInitialValueInEffect: !0 }) {
  const [f, d] = P.useState(r ? o : $1(i));
  return P.useEffect(() => {
    try {
      if ("matchMedia" in window) {
        const v = window.matchMedia(i);
        d(v.matches);
        const T = (_) => d(_.matches);
        return v.addEventListener("change", T), () => {
          v.removeEventListener("change", T);
        };
      }
    } catch {
      return;
    }
  }, [i]), f || !1;
}
const Gr = typeof document < "u" ? P.useLayoutEffect : P.useEffect;
function J1(i, o) {
  return i.length !== o.length || o.some((r, f) => !Object.is(r, i[f]));
}
function W1(i, o) {
  const r = P.useRef(!1), f = P.useRef(null), d = P.useRef(void 0), v = {};
  P.useEffect(() => {
    const T = f.current === v, _ = d.current;
    if (f.current = v, d.current = o, !r.current) {
      r.current = !0;
      return;
    }
    if (!T && !(o && _ && !J1(_, o)))
      return i();
  }, o);
}
function F1(i) {
  const o = P.useId(), [r, f] = P.useState(`mantine-${o.replace(/:/g, "")}`), d = P.useRef(!1);
  return Gr(() => {
    d.current || (d.current = !0, f(w1()));
  }, []), typeof i == "string" ? i : r;
}
function Qb({ value: i, defaultValue: o, finalValue: r, onChange: f = () => {
} }) {
  const [d, v] = P.useState(o !== void 0 ? o : r), T = (_, ...O) => {
    v(_), f?.(_, ...O);
  };
  return i !== void 0 ? [
    i,
    f,
    !0
  ] : [
    d,
    T,
    !1
  ];
}
function I1(i, o) {
  return K1("(prefers-reduced-motion: reduce)", i, o);
}
var hr = { exports: {} }, dl = {};
var Cv;
function k1() {
  if (Cv) return dl;
  Cv = 1;
  var i = Br();
  function o(R) {
    var h = "https://react.dev/errors/" + R;
    if (1 < arguments.length) {
      h += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var M = 2; M < arguments.length; M++)
        h += "&args[]=" + encodeURIComponent(arguments[M]);
    }
    return "Minified React error #" + R + "; visit " + h + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function r() {
  }
  var f = {
    d: {
      f: r,
      r: function() {
        throw Error(o(522));
      },
      D: r,
      C: r,
      L: r,
      m: r,
      X: r,
      S: r,
      M: r
    },
    p: 0,
    findDOMNode: null
  }, d = /* @__PURE__ */ Symbol.for("react.portal"), v = /* @__PURE__ */ Symbol.for("react.recoverable"), T = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function _(R, h, M) {
    var q = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: d,
      key: q == null ? null : q === T ? T : "" + q,
      children: R,
      containerInfo: h,
      implementation: M
    };
  }
  var O = i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function x(R, h) {
    if (R === "font") return "";
    if (typeof h == "string")
      return h === "use-credentials" ? h : "";
  }
  return dl.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = f, dl.browser = function(R) {
    return { $$typeof: v, _reason: R };
  }, dl.createPortal = function(R, h) {
    var M = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!h || h.nodeType !== 1 && h.nodeType !== 9 && h.nodeType !== 11)
      throw Error(o(299));
    return _(R, h, null, M);
  }, dl.flushSync = function(R) {
    var h = O.T, M = f.p;
    try {
      if (O.T = null, f.p = 2, R) return R();
    } finally {
      O.T = h, f.p = M, f.d.f();
    }
  }, dl.preconnect = function(R, h) {
    typeof R == "string" && (h ? (h = h.crossOrigin, h = typeof h == "string" ? h === "use-credentials" ? h : "" : void 0) : h = null, f.d.C(R, h));
  }, dl.prefetchDNS = function(R) {
    typeof R == "string" && f.d.D(R);
  }, dl.preinit = function(R, h) {
    if (typeof R == "string" && h && typeof h.as == "string") {
      var M = h.as, q = x(M, h.crossOrigin), B = typeof h.integrity == "string" ? h.integrity : void 0, J = typeof h.fetchPriority == "string" ? h.fetchPriority : void 0;
      M === "style" ? f.d.S(
        R,
        typeof h.precedence == "string" ? h.precedence : void 0,
        {
          crossOrigin: q,
          integrity: B,
          fetchPriority: J
        }
      ) : M === "script" && f.d.X(R, {
        crossOrigin: q,
        integrity: B,
        fetchPriority: J,
        nonce: typeof h.nonce == "string" ? h.nonce : void 0
      });
    }
  }, dl.preinitModule = function(R, h) {
    if (typeof R == "string")
      if (typeof h == "object" && h !== null) {
        if (h.as == null || h.as === "script") {
          var M = x(
            h.as,
            h.crossOrigin
          );
          f.d.M(R, {
            crossOrigin: M,
            integrity: typeof h.integrity == "string" ? h.integrity : void 0,
            nonce: typeof h.nonce == "string" ? h.nonce : void 0,
            fetchPriority: typeof h.fetchPriority == "string" ? h.fetchPriority : void 0
          });
        }
      } else h == null && f.d.M(R);
  }, dl.preload = function(R, h) {
    if (typeof R == "string" && typeof h == "object" && h !== null && typeof h.as == "string") {
      var M = h.as, q = x(M, h.crossOrigin);
      f.d.L(R, M, {
        crossOrigin: q,
        integrity: typeof h.integrity == "string" ? h.integrity : void 0,
        nonce: typeof h.nonce == "string" ? h.nonce : void 0,
        type: typeof h.type == "string" ? h.type : void 0,
        fetchPriority: typeof h.fetchPriority == "string" ? h.fetchPriority : void 0,
        referrerPolicy: typeof h.referrerPolicy == "string" ? h.referrerPolicy : void 0,
        imageSrcSet: typeof h.imageSrcSet == "string" ? h.imageSrcSet : void 0,
        imageSizes: typeof h.imageSizes == "string" ? h.imageSizes : void 0,
        media: typeof h.media == "string" ? h.media : void 0
      });
    }
  }, dl.preloadModule = function(R, h) {
    if (typeof R == "string")
      if (h) {
        var M = x(h.as, h.crossOrigin);
        f.d.m(R, {
          as: typeof h.as == "string" && h.as !== "script" ? h.as : void 0,
          crossOrigin: M,
          integrity: typeof h.integrity == "string" ? h.integrity : void 0,
          nonce: typeof h.nonce == "string" ? h.nonce : void 0,
          fetchPriority: typeof h.fetchPriority == "string" ? h.fetchPriority : void 0
        });
      } else f.d.m(R);
  }, dl.requestFormReset = function(R) {
    f.d.r(R);
  }, dl.unstable_batchedUpdates = function(R, h) {
    return R(h);
  }, dl.useFormState = function(R, h, M) {
    return O.H.useFormState(R, h, M);
  }, dl.useFormStatus = function() {
    return O.H.useHostTransitionStatus();
  }, dl.version = "19.3.0", dl;
}
var Rv;
function Wv() {
  if (Rv) return hr.exports;
  Rv = 1;
  function i() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i);
      } catch (o) {
        console.error(o);
      }
  }
  return i(), hr.exports = k1(), hr.exports;
}
var zc = Wv();
const P1 = /* @__PURE__ */ wv(zc);
function Zb(i) {
  return i;
}
function Fv(i) {
  var o, r, f = "";
  if (typeof i == "string" || typeof i == "number") f += i;
  else if (typeof i == "object") if (Array.isArray(i)) {
    var d = i.length;
    for (o = 0; o < d; o++) i[o] && (r = Fv(i[o])) && (f && (f += " "), f += r);
  } else for (r in i) i[r] && (f && (f += " "), f += r);
  return f;
}
function qa() {
  for (var i, o, r = 0, f = "", d = arguments.length; r < d; r++) (i = arguments[r]) && (o = Fv(i)) && (f && (f += " "), f += o);
  return f;
}
const tp = {};
function lp(i) {
  const o = {};
  return i.forEach((r) => {
    Object.entries(r).forEach(([f, d]) => {
      o[f] ? o[f] = qa(o[f], d) : o[f] = d;
    });
  }), o;
}
function Bu({ theme: i, classNames: o, props: r, stylesCtx: f }) {
  return lp((Array.isArray(o) ? o : [o]).map((d) => typeof d == "function" ? d(i, r, f) : d || tp));
}
function Nc({ theme: i, styles: o, props: r, stylesCtx: f }) {
  const d = Array.isArray(o) ? o : [o], v = {};
  for (const T of d) typeof T == "function" ? Object.assign(v, T(i, r, f)) : T && Object.assign(v, T);
  return v;
}
function Mv(i) {
  return i === "auto" || i === "dark" || i === "light";
}
function ep({ key: i = "mantine-color-scheme-value" } = {}) {
  let o;
  return {
    get: (r) => {
      if (typeof window > "u") return r;
      try {
        const f = window.localStorage.getItem(i);
        return Mv(f) ? f : r;
      } catch {
        return r;
      }
    },
    set: (r) => {
      try {
        window.localStorage.setItem(i, r);
      } catch (f) {
        console.warn("[@mantine/core] Local storage color scheme manager was unable to save color scheme.", f);
      }
    },
    subscribe: (r) => {
      o = (f) => {
        f.storageArea === window.localStorage && f.key === i && Mv(f.newValue) && r(f.newValue);
      }, window.addEventListener("storage", o);
    },
    unsubscribe: () => {
      window.removeEventListener("storage", o);
    },
    clear: () => {
      window.localStorage.removeItem(i);
    }
  };
}
function Yu(i, o) {
  return typeof i.primaryShade == "number" ? i.primaryShade : o === "dark" ? i.primaryShade.dark : i.primaryShade.light;
}
function ap(i) {
  return /^#?([0-9A-F]{3}){1,2}([0-9A-F]{2})?$/i.test(i);
}
function np(i) {
  let o = i.replace("#", "");
  if (o.length === 3) {
    const f = o.split("");
    o = [
      f[0],
      f[0],
      f[1],
      f[1],
      f[2],
      f[2]
    ].join("");
  }
  if (o.length === 8) {
    const f = parseInt(o.slice(6, 8), 16) / 255;
    return {
      r: parseInt(o.slice(0, 2), 16),
      g: parseInt(o.slice(2, 4), 16),
      b: parseInt(o.slice(4, 6), 16),
      a: f
    };
  }
  const r = parseInt(o, 16);
  return {
    r: r >> 16 & 255,
    g: r >> 8 & 255,
    b: r & 255,
    a: 1
  };
}
function up(i) {
  const [o, r, f, d] = i.replace(/[^0-9,./]/g, "").split(/[/,]/).map(Number);
  return {
    r: o,
    g: r,
    b: f,
    a: d === void 0 ? 1 : d
  };
}
function ip(i) {
  const o = i.match(/^hsla?\(\s*(\d+)\s*,\s*(\d+%)\s*,\s*(\d+%)\s*(,\s*(0?\.\d+|\d+(\.\d+)?))?\s*\)$/i);
  if (!o) return {
    r: 0,
    g: 0,
    b: 0,
    a: 1
  };
  const r = parseInt(o[1], 10), f = parseInt(o[2], 10) / 100, d = parseInt(o[3], 10) / 100, v = o[5] ? parseFloat(o[5]) : void 0, T = (1 - Math.abs(2 * d - 1)) * f, _ = r / 60, O = T * (1 - Math.abs(_ % 2 - 1)), x = d - T / 2;
  let R, h, M;
  return _ >= 0 && _ < 1 ? (R = T, h = O, M = 0) : _ >= 1 && _ < 2 ? (R = O, h = T, M = 0) : _ >= 2 && _ < 3 ? (R = 0, h = T, M = O) : _ >= 3 && _ < 4 ? (R = 0, h = O, M = T) : _ >= 4 && _ < 5 ? (R = O, h = 0, M = T) : (R = T, h = 0, M = O), {
    r: Math.round((R + x) * 255),
    g: Math.round((h + x) * 255),
    b: Math.round((M + x) * 255),
    a: v || 1
  };
}
function Vr(i) {
  return ap(i) ? np(i) : i.startsWith("rgb") ? up(i) : i.startsWith("hsl") ? ip(i) : {
    r: 0,
    g: 0,
    b: 0,
    a: 1
  };
}
function pr(i) {
  return i <= 0.03928 ? i / 12.92 : ((i + 0.055) / 1.055) ** 2.4;
}
function cp(i) {
  const o = i.match(/oklch\((.*?)%\s/);
  return o ? parseFloat(o[1]) : null;
}
function fp(i) {
  if (i.startsWith("oklch(")) return (cp(i) || 0) / 100;
  const { r: o, g: r, b: f } = Vr(i), d = o / 255, v = r / 255, T = f / 255, _ = pr(d), O = pr(v), x = pr(T);
  return 0.2126 * _ + 0.7152 * O + 0.0722 * x;
}
function Uu(i, o = 0.179) {
  return i.startsWith("var(") ? !1 : fp(i) > o;
}
function qu({ color: i, theme: o, colorScheme: r }) {
  if (typeof i != "string") throw new Error(`[@mantine/core] Failed to parse color. Expected color to be a string, instead got ${typeof i}`);
  if (i === "bright") return {
    color: i,
    value: r === "dark" ? o.white : o.black,
    shade: void 0,
    isThemeColor: !1,
    isLight: Uu(r === "dark" ? o.white : o.black, o.luminanceThreshold),
    variable: "--mantine-color-bright"
  };
  if (i === "dimmed") return {
    color: i,
    value: r === "dark" ? o.colors.dark[2] : o.colors.gray[7],
    shade: void 0,
    isThemeColor: !1,
    isLight: Uu(r === "dark" ? o.colors.dark[2] : o.colors.gray[6], o.luminanceThreshold),
    variable: "--mantine-color-dimmed"
  };
  if (i === "white" || i === "black") return {
    color: i,
    value: i === "white" ? o.white : o.black,
    shade: void 0,
    isThemeColor: !1,
    isLight: Uu(i === "white" ? o.white : o.black, o.luminanceThreshold),
    variable: `--mantine-color-${i}`
  };
  const [f, d] = i.split("."), v = d ? Number(d) : void 0, T = f in o.colors;
  if (T) {
    const _ = v !== void 0 ? o.colors[f][v] : o.colors[f][Yu(o, r || "light")];
    return {
      color: f,
      value: _,
      shade: v,
      isThemeColor: T,
      isLight: Uu(_, o.luminanceThreshold),
      variable: d ? `--mantine-color-${f}-${v}` : `--mantine-color-${f}-filled`
    };
  }
  return {
    color: i,
    value: i,
    isThemeColor: T,
    isLight: Uu(i, o.luminanceThreshold),
    shade: v,
    variable: void 0
  };
}
function Ar(i, o) {
  const r = qu({
    color: i || o.primaryColor,
    theme: o
  });
  return r.variable ? `var(${r.variable})` : i;
}
function Xr(i) {
  return !!i && typeof i == "object" && "mantine-virtual-color" in i;
}
function Ba(i, o) {
  if (i.startsWith("var(")) return `color-mix(in srgb, ${i}, black ${o * 100}%)`;
  const { r, g: f, b: d, a: v } = Vr(i), T = 1 - o, _ = (O) => Math.round(O * T);
  return `rgba(${_(r)}, ${_(f)}, ${_(d)}, ${v})`;
}
function Cr(i, o) {
  const r = {
    from: i?.from || o.defaultGradient.from,
    to: i?.to || o.defaultGradient.to,
    deg: i?.deg ?? o.defaultGradient.deg ?? 0
  }, f = Ar(r.from, o), d = Ar(r.to, o);
  return `linear-gradient(${r.deg}deg, ${f} 0%, ${d} 100%)`;
}
function ja(i, o) {
  if (typeof i != "string" || o > 1 || o < 0) return "rgba(0, 0, 0, 1)";
  if (i.startsWith("var(")) return `color-mix(in srgb, ${i}, transparent ${(1 - o) * 100}%)`;
  if (i.startsWith("oklch"))
    return i.includes("/") ? i.replace(/\/\s*[\d.]+\s*\)/, `/ ${o})`) : i.replace(")", ` / ${o})`);
  const { r, g: f, b: d } = Vr(i);
  return `rgba(${r}, ${f}, ${d}, ${o})`;
}
const Dv = ja, op = ({ color: i, theme: o, variant: r, gradient: f, autoContrast: d }) => {
  const v = qu({
    color: i,
    theme: o
  }), T = typeof d == "boolean" ? d : o.autoContrast;
  if (r === "none") return {
    background: "transparent",
    hover: "transparent",
    color: "inherit",
    border: "none"
  };
  if (r === "filled") {
    const _ = v.isThemeColor && v.shade === void 0 && Xr(o.colors[v.color]), O = T ? _ ? `var(--mantine-color-${v.color}-contrast)` : v.isLight ? "var(--mantine-color-black)" : "var(--mantine-color-white)" : "var(--mantine-color-white)";
    return v.isThemeColor ? v.shade === void 0 ? {
      background: `var(--mantine-color-${i}-filled)`,
      hover: `var(--mantine-color-${i}-filled-hover)`,
      color: O,
      border: `${U(1)} solid transparent`
    } : {
      background: `var(--mantine-color-${v.color}-${v.shade})`,
      hover: `var(--mantine-color-${v.color}-${v.shade === 9 ? 8 : v.shade + 1})`,
      color: O,
      border: `${U(1)} solid transparent`
    } : {
      background: i,
      hover: Ba(i, 0.1),
      color: O,
      border: `${U(1)} solid transparent`
    };
  }
  if (r === "light") {
    if (v.isThemeColor) {
      if (v.shade === void 0) return {
        background: `var(--mantine-color-${i}-light)`,
        hover: `var(--mantine-color-${i}-light-hover)`,
        color: `var(--mantine-color-${i}-light-color)`,
        border: `${U(1)} solid transparent`
      };
      const _ = o.colors[v.color][v.shade];
      return {
        background: _,
        hover: Ba(_, 0.1),
        color: `var(--mantine-color-${v.color}-light-color)`,
        border: `${U(1)} solid transparent`
      };
    }
    return {
      background: ja(i, 0.1),
      hover: ja(i, 0.12),
      color: i,
      border: `${U(1)} solid transparent`
    };
  }
  if (r === "outline")
    return v.isThemeColor ? v.shade === void 0 ? {
      background: "transparent",
      hover: `var(--mantine-color-${i}-outline-hover)`,
      color: `var(--mantine-color-${i}-outline)`,
      border: `${U(1)} solid var(--mantine-color-${i}-outline)`
    } : {
      background: "transparent",
      hover: ja(o.colors[v.color][v.shade], 0.05),
      color: `var(--mantine-color-${v.color}-${v.shade})`,
      border: `${U(1)} solid var(--mantine-color-${v.color}-${v.shade})`
    } : {
      background: "transparent",
      hover: ja(i, 0.05),
      color: i,
      border: `${U(1)} solid ${i}`
    };
  if (r === "subtle") {
    if (v.isThemeColor) {
      if (v.shade === void 0) return {
        background: "transparent",
        hover: `var(--mantine-color-${i}-light-hover)`,
        color: `var(--mantine-color-${i}-light-color)`,
        border: `${U(1)} solid transparent`
      };
      const _ = o.colors[v.color][v.shade];
      return {
        background: "transparent",
        hover: ja(_, 0.12),
        color: `var(--mantine-color-${v.color}-${Math.min(v.shade, 6)})`,
        border: `${U(1)} solid transparent`
      };
    }
    return {
      background: "transparent",
      hover: ja(i, 0.12),
      color: i,
      border: `${U(1)} solid transparent`
    };
  }
  return r === "transparent" ? v.isThemeColor ? v.shade === void 0 ? {
    background: "transparent",
    hover: "transparent",
    color: `var(--mantine-color-${i}-light-color)`,
    border: `${U(1)} solid transparent`
  } : {
    background: "transparent",
    hover: "transparent",
    color: `var(--mantine-color-${v.color}-${Math.min(v.shade, 6)})`,
    border: `${U(1)} solid transparent`
  } : {
    background: "transparent",
    hover: "transparent",
    color: i,
    border: `${U(1)} solid transparent`
  } : r === "white" ? v.isThemeColor ? v.shade === void 0 ? {
    background: "var(--mantine-color-white)",
    hover: Ba(o.white, 0.01),
    color: `var(--mantine-color-${i}-filled)`,
    border: `${U(1)} solid transparent`
  } : {
    background: "var(--mantine-color-white)",
    hover: Ba(o.white, 0.01),
    color: `var(--mantine-color-${v.color}-${v.shade})`,
    border: `${U(1)} solid transparent`
  } : {
    background: "var(--mantine-color-white)",
    hover: Ba(o.white, 0.01),
    color: i,
    border: `${U(1)} solid transparent`
  } : r === "gradient" ? {
    background: Cr(f, o),
    hover: Cr(f, o),
    color: "var(--mantine-color-white)",
    border: "none"
  } : r === "default" ? {
    background: "var(--mantine-color-default)",
    hover: "var(--mantine-color-default-hover)",
    color: "var(--mantine-color-default-color)",
    border: `${U(1)} solid var(--mantine-color-default-border)`
  } : {};
};
function Iv({ color: i, theme: o, autoContrast: r, colorScheme: f }) {
  return (typeof r == "boolean" ? r : o.autoContrast) && qu({
    color: i || o.primaryColor,
    theme: o,
    colorScheme: f
  }).isLight ? "var(--mantine-color-black)" : "var(--mantine-color-white)";
}
function Rr(i, o, r) {
  return Iv({
    color: r === "dark" ? i.dark : i.light,
    theme: o,
    colorScheme: r,
    autoContrast: !0
  });
}
function Uv(i, o) {
  const r = i.colors[i.primaryColor];
  return Xr(r) ? i.autoContrast ? Rr(r, i, o) : "var(--mantine-color-white)" : Iv({
    color: r[Yu(i, o)],
    theme: i,
    autoContrast: null
  });
}
const kv = P.createContext(null);
function He() {
  const i = P.use(kv);
  if (!i) throw new Error("[@mantine/core] MantineProvider was not found in tree");
  return i;
}
function rp() {
  return He().cssVariablesResolver;
}
function sp() {
  return He().classNamesPrefix;
}
function Lr() {
  return He().getStyleNonce;
}
function dp() {
  return He().withStaticClasses;
}
function mp() {
  return He().headless;
}
function vp() {
  return He().stylesTransform?.sx;
}
function yp() {
  return He().stylesTransform?.styles;
}
function gp() {
  return He().env || "default";
}
function hp() {
  return He().deduplicateInlineStyles;
}
function Hn(i, o) {
  const r = typeof window < "u" && "matchMedia" in window && window.matchMedia("(prefers-color-scheme: dark)")?.matches, f = i !== "auto" ? i : r ? "dark" : "light";
  o()?.setAttribute("data-mantine-color-scheme", f);
}
function pp({ manager: i, defaultColorScheme: o, getRootElement: r, forceColorScheme: f }) {
  const d = P.useRef(null), [v, T] = P.useState(() => i.get(o)), _ = f || v, O = P.useCallback((R) => {
    f || (Hn(R, r), T(R), i.set(R));
  }, [
    i.set,
    _,
    f
  ]), x = P.useCallback(() => {
    T(o), Hn(o, r), i.clear();
  }, [i.clear, o]);
  return P.useEffect(() => (i.subscribe(O), i.unsubscribe), [i.subscribe, i.unsubscribe]), Gr(() => {
    Hn(i.get(o), r);
  }, []), P.useEffect(() => {
    if (f)
      return Hn(f, r), () => {
      };
    f === void 0 && Hn(v, r), typeof window < "u" && "matchMedia" in window && (d.current = window.matchMedia("(prefers-color-scheme: dark)"));
    const R = (h) => {
      v === "auto" && Hn(h.matches ? "dark" : "light", r);
    };
    return d.current?.addEventListener("change", R), () => d.current?.removeEventListener("change", R);
  }, [v, f]), {
    colorScheme: _,
    setColorScheme: O,
    clearColorScheme: x
  };
}
const bp = {
  dark: [
    "#C9C9C9",
    "#b8b8b8",
    "#828282",
    "#696969",
    "#424242",
    "#3b3b3b",
    "#2e2e2e",
    "#242424",
    "#1f1f1f",
    "#141414"
  ],
  gray: [
    "#f8f9fa",
    "#f1f3f5",
    "#e9ecef",
    "#dee2e6",
    "#ced4da",
    "#adb5bd",
    "#868e96",
    "#495057",
    "#343a40",
    "#212529"
  ],
  red: [
    "#fff5f5",
    "#ffe3e3",
    "#ffc9c9",
    "#ffa8a8",
    "#ff8787",
    "#ff6b6b",
    "#fa5252",
    "#f03e3e",
    "#e03131",
    "#c92a2a"
  ],
  pink: [
    "#fff0f6",
    "#ffdeeb",
    "#fcc2d7",
    "#faa2c1",
    "#f783ac",
    "#f06595",
    "#e64980",
    "#d6336c",
    "#c2255c",
    "#a61e4d"
  ],
  grape: [
    "#f8f0fc",
    "#f3d9fa",
    "#eebefa",
    "#e599f7",
    "#da77f2",
    "#cc5de8",
    "#be4bdb",
    "#ae3ec9",
    "#9c36b5",
    "#862e9c"
  ],
  violet: [
    "#f3f0ff",
    "#e5dbff",
    "#d0bfff",
    "#b197fc",
    "#9775fa",
    "#845ef7",
    "#7950f2",
    "#7048e8",
    "#6741d9",
    "#5f3dc4"
  ],
  indigo: [
    "#edf2ff",
    "#dbe4ff",
    "#bac8ff",
    "#91a7ff",
    "#748ffc",
    "#5c7cfa",
    "#4c6ef5",
    "#4263eb",
    "#3b5bdb",
    "#364fc7"
  ],
  blue: [
    "#e7f5ff",
    "#d0ebff",
    "#a5d8ff",
    "#74c0fc",
    "#4dabf7",
    "#339af0",
    "#228be6",
    "#1c7ed6",
    "#1971c2",
    "#1864ab"
  ],
  cyan: [
    "#e3fafc",
    "#c5f6fa",
    "#99e9f2",
    "#66d9e8",
    "#3bc9db",
    "#22b8cf",
    "#15aabf",
    "#1098ad",
    "#0c8599",
    "#0b7285"
  ],
  teal: [
    "#e6fcf5",
    "#c3fae8",
    "#96f2d7",
    "#63e6be",
    "#38d9a9",
    "#20c997",
    "#12b886",
    "#0ca678",
    "#099268",
    "#087f5b"
  ],
  green: [
    "#ebfbee",
    "#d3f9d8",
    "#b2f2bb",
    "#8ce99a",
    "#69db7c",
    "#51cf66",
    "#40c057",
    "#37b24d",
    "#2f9e44",
    "#2b8a3e"
  ],
  lime: [
    "#f4fce3",
    "#e9fac8",
    "#d8f5a2",
    "#c0eb75",
    "#a9e34b",
    "#94d82d",
    "#82c91e",
    "#74b816",
    "#66a80f",
    "#5c940d"
  ],
  yellow: [
    "#fff9db",
    "#fff3bf",
    "#ffec99",
    "#ffe066",
    "#ffd43b",
    "#fcc419",
    "#fab005",
    "#f59f00",
    "#f08c00",
    "#e67700"
  ],
  orange: [
    "#fff4e6",
    "#ffe8cc",
    "#ffd8a8",
    "#ffc078",
    "#ffa94d",
    "#ff922b",
    "#fd7e14",
    "#f76707",
    "#e8590c",
    "#d9480f"
  ]
}, xv = "-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica, Arial, sans-serif, Apple Color Emoji, Segoe UI Emoji", Qr = {
  scale: 1,
  fontSmoothing: !0,
  focusRing: "auto",
  white: "#fff",
  black: "#000",
  colors: bp,
  primaryShade: {
    light: 6,
    dark: 8
  },
  primaryColor: "blue",
  variantColorResolver: op,
  autoContrast: !1,
  luminanceThreshold: 0.3,
  fontFamily: xv,
  fontFamilyMonospace: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, Liberation Mono, Courier New, monospace",
  respectReducedMotion: !1,
  cursorType: "default",
  defaultGradient: {
    from: "blue",
    to: "cyan",
    deg: 45
  },
  defaultRadius: "md",
  activeClassName: "mantine-active",
  focusClassName: "",
  headings: {
    fontFamily: xv,
    fontWeight: "700",
    textWrap: "wrap",
    sizes: {
      h1: {
        fontSize: U(34),
        lineHeight: "1.3"
      },
      h2: {
        fontSize: U(26),
        lineHeight: "1.35"
      },
      h3: {
        fontSize: U(22),
        lineHeight: "1.4"
      },
      h4: {
        fontSize: U(18),
        lineHeight: "1.45"
      },
      h5: {
        fontSize: U(16),
        lineHeight: "1.5"
      },
      h6: {
        fontSize: U(14),
        lineHeight: "1.5"
      }
    }
  },
  fontSizes: {
    xs: U(12),
    sm: U(14),
    md: U(16),
    lg: U(18),
    xl: U(20)
  },
  lineHeights: {
    xs: "1.4",
    sm: "1.45",
    md: "1.55",
    lg: "1.6",
    xl: "1.65"
  },
  fontWeights: {
    regular: "400",
    medium: "600",
    bold: "700"
  },
  radius: {
    xs: U(2),
    sm: U(4),
    md: U(8),
    lg: U(16),
    xl: U(32)
  },
  spacing: {
    xs: U(10),
    sm: U(12),
    md: U(16),
    lg: U(20),
    xl: U(32)
  },
  breakpoints: {
    xs: "36em",
    sm: "48em",
    md: "62em",
    lg: "75em",
    xl: "88em"
  },
  shadows: {
    xs: `0 ${U(1)} ${U(3)} rgba(0, 0, 0, 0.05), 0 ${U(1)} ${U(2)} rgba(0, 0, 0, 0.1)`,
    sm: `0 ${U(1)} ${U(3)} rgba(0, 0, 0, 0.05), rgba(0, 0, 0, 0.05) 0 ${U(10)} ${U(15)} ${U(-5)}, rgba(0, 0, 0, 0.04) 0 ${U(7)} ${U(7)} ${U(-5)}`,
    md: `0 ${U(1)} ${U(3)} rgba(0, 0, 0, 0.05), rgba(0, 0, 0, 0.05) 0 ${U(20)} ${U(25)} ${U(-5)}, rgba(0, 0, 0, 0.04) 0 ${U(10)} ${U(10)} ${U(-5)}`,
    lg: `0 ${U(1)} ${U(3)} rgba(0, 0, 0, 0.05), rgba(0, 0, 0, 0.05) 0 ${U(28)} ${U(23)} ${U(-7)}, rgba(0, 0, 0, 0.04) 0 ${U(12)} ${U(12)} ${U(-7)}`,
    xl: `0 ${U(1)} ${U(3)} rgba(0, 0, 0, 0.05), rgba(0, 0, 0, 0.05) 0 ${U(36)} ${U(28)} ${U(-7)}, rgba(0, 0, 0, 0.04) 0 ${U(17)} ${U(17)} ${U(-7)}`
  },
  other: {},
  components: {}
}, Sp = "[@mantine/core] MantineProvider: Invalid theme.primaryColor, it accepts only key of theme.colors, learn more – https://mantine.dev/theming/colors/#primary-color", Hv = "[@mantine/core] MantineProvider: Invalid theme.primaryShade, it accepts only 0-9 integers or an object { light: 0-9, dark: 0-9 }";
function br(i) {
  return i < 0 || i > 9 ? !1 : parseInt(i.toString(), 10) === i;
}
function jv(i) {
  if (!(i.primaryColor in i.colors)) throw new Error(Sp);
  if (typeof i.primaryShade == "object" && (!br(i.primaryShade.dark) || !br(i.primaryShade.light)))
    throw new Error(Hv);
  if (typeof i.primaryShade == "number" && !br(i.primaryShade)) throw new Error(Hv);
}
function Tp(i, o) {
  if (!o)
    return jv(i), i;
  const r = Yr(i, o);
  return o.fontFamily && !o.headings?.fontFamily && (r.headings = {
    ...r.headings,
    fontFamily: o.fontFamily
  }), jv(r), r;
}
const Zr = P.createContext(null), Ep = () => P.use(Zr) || Qr;
function Ga() {
  const i = P.use(Zr);
  if (!i) throw new Error("@mantine/core: MantineProvider was not found in component tree, make sure you have it in your app");
  return i;
}
function Pv({ theme: i, children: o, inherit: r = !0 }) {
  const f = Ep(), d = P.useMemo(() => Tp(r ? f : Qr, i), [
    i,
    f,
    r
  ]);
  return /* @__PURE__ */ H.jsx(Zr, {
    value: d,
    children: o
  });
}
Pv.displayName = "@mantine/core/MantineThemeProvider";
function Sr(i) {
  return Object.entries(i).map(([o, r]) => `${o}: ${r};`).join("");
}
function ty(i, o) {
  const r = o ? [o] : [":root", ":host"], f = Sr(i.variables), d = f ? `${r.join(", ")}{${f}}` : "", v = Sr(i.dark), T = Sr(i.light), _ = (O) => r.map((x) => x === ":host" ? `${x}([data-mantine-color-scheme="${O}"])` : `${x}[data-mantine-color-scheme="${O}"]`).join(", ");
  return `${d}

${v ? `${_("dark")}{${v}}` : ""}

${T ? `${_("light")}{${T}}` : ""}`;
}
function Sc({ theme: i, color: o, colorScheme: r, name: f = o, withColorValues: d = !0 }) {
  if (!i.colors[o]) return {};
  if (r === "light") {
    const _ = Yu(i, "light"), O = {
      [`--mantine-color-${f}-text`]: `var(--mantine-color-${f}-filled)`,
      [`--mantine-color-${f}-filled`]: `var(--mantine-color-${f}-${_})`,
      [`--mantine-color-${f}-filled-hover`]: `var(--mantine-color-${f}-${_ === 9 ? 8 : _ + 1})`,
      [`--mantine-color-${f}-light`]: `var(--mantine-color-${f}-1)`,
      [`--mantine-color-${f}-light-hover`]: `var(--mantine-color-${f}-2)`,
      [`--mantine-color-${f}-light-color`]: `var(--mantine-color-${f}-9)`,
      [`--mantine-color-${f}-outline`]: `var(--mantine-color-${f}-${_})`,
      [`--mantine-color-${f}-outline-hover`]: Dv(i.colors[o][_], 0.05)
    };
    return d ? {
      [`--mantine-color-${f}-0`]: i.colors[o][0],
      [`--mantine-color-${f}-1`]: i.colors[o][1],
      [`--mantine-color-${f}-2`]: i.colors[o][2],
      [`--mantine-color-${f}-3`]: i.colors[o][3],
      [`--mantine-color-${f}-4`]: i.colors[o][4],
      [`--mantine-color-${f}-5`]: i.colors[o][5],
      [`--mantine-color-${f}-6`]: i.colors[o][6],
      [`--mantine-color-${f}-7`]: i.colors[o][7],
      [`--mantine-color-${f}-8`]: i.colors[o][8],
      [`--mantine-color-${f}-9`]: i.colors[o][9],
      ...O
    } : O;
  }
  const v = Yu(i, "dark"), T = {
    [`--mantine-color-${f}-text`]: `var(--mantine-color-${f}-4)`,
    [`--mantine-color-${f}-filled`]: `var(--mantine-color-${f}-${v})`,
    [`--mantine-color-${f}-filled-hover`]: `var(--mantine-color-${f}-${v === 9 ? 8 : v + 1})`,
    [`--mantine-color-${f}-light`]: Ba(i.colors[o][9], 0.5),
    [`--mantine-color-${f}-light-hover`]: Ba(i.colors[o][9], 0.3),
    [`--mantine-color-${f}-light-color`]: `var(--mantine-color-${f}-0)`,
    [`--mantine-color-${f}-outline`]: `var(--mantine-color-${f}-${Math.max(v - 4, 0)})`,
    [`--mantine-color-${f}-outline-hover`]: Dv(i.colors[o][Math.max(v - 4, 0)], 0.05)
  };
  return d ? {
    [`--mantine-color-${f}-0`]: i.colors[o][0],
    [`--mantine-color-${f}-1`]: i.colors[o][1],
    [`--mantine-color-${f}-2`]: i.colors[o][2],
    [`--mantine-color-${f}-3`]: i.colors[o][3],
    [`--mantine-color-${f}-4`]: i.colors[o][4],
    [`--mantine-color-${f}-5`]: i.colors[o][5],
    [`--mantine-color-${f}-6`]: i.colors[o][6],
    [`--mantine-color-${f}-7`]: i.colors[o][7],
    [`--mantine-color-${f}-8`]: i.colors[o][8],
    [`--mantine-color-${f}-9`]: i.colors[o][9],
    ...T
  } : T;
}
function Ha(i, o, r) {
  he(o).forEach((f) => Object.assign(i, { [`--mantine-${r}-${f}`]: o[f] }));
}
const ly = (i) => {
  const o = Yu(i, "light"), r = i.defaultRadius in i.radius ? i.radius[i.defaultRadius] : U(i.defaultRadius), f = {
    variables: {
      "--mantine-z-index-app": "100",
      "--mantine-z-index-modal": "200",
      "--mantine-z-index-popover": "300",
      "--mantine-z-index-overlay": "400",
      "--mantine-z-index-max": "9999",
      "--mantine-scale": i.scale.toString(),
      "--mantine-cursor-type": i.cursorType,
      "--mantine-webkit-font-smoothing": i.fontSmoothing ? "antialiased" : "unset",
      "--mantine-moz-font-smoothing": i.fontSmoothing ? "grayscale" : "unset",
      "--mantine-color-white": i.white,
      "--mantine-color-black": i.black,
      "--mantine-line-height": i.lineHeights.md,
      "--mantine-font-family": i.fontFamily,
      "--mantine-font-family-monospace": i.fontFamilyMonospace,
      "--mantine-font-family-headings": i.headings.fontFamily,
      "--mantine-heading-font-weight": i.headings.fontWeight,
      "--mantine-heading-text-wrap": i.headings.textWrap,
      "--mantine-radius-default": r,
      "--mantine-primary-color-filled": `var(--mantine-color-${i.primaryColor}-filled)`,
      "--mantine-primary-color-filled-hover": `var(--mantine-color-${i.primaryColor}-filled-hover)`,
      "--mantine-primary-color-light": `var(--mantine-color-${i.primaryColor}-light)`,
      "--mantine-primary-color-light-hover": `var(--mantine-color-${i.primaryColor}-light-hover)`,
      "--mantine-primary-color-light-color": `var(--mantine-color-${i.primaryColor}-light-color)`
    },
    light: {
      "--mantine-color-scheme": "light",
      "--mantine-primary-color-contrast": Uv(i, "light"),
      "--mantine-color-bright": "var(--mantine-color-black)",
      "--mantine-color-text": i.black,
      "--mantine-color-body": i.white,
      "--mantine-color-error": "var(--mantine-color-red-6)",
      "--mantine-color-success": "var(--mantine-color-teal-8)",
      "--mantine-color-placeholder": "var(--mantine-color-gray-5)",
      "--mantine-color-anchor": `var(--mantine-color-${i.primaryColor}-${o})`,
      "--mantine-color-default": "var(--mantine-color-white)",
      "--mantine-color-default-hover": "var(--mantine-color-gray-0)",
      "--mantine-color-default-color": "var(--mantine-color-black)",
      "--mantine-color-default-border": "var(--mantine-color-gray-4)",
      "--mantine-color-dimmed": "var(--mantine-color-gray-6)",
      "--mantine-color-disabled": "var(--mantine-color-gray-2)",
      "--mantine-color-disabled-color": "var(--mantine-color-gray-5)",
      "--mantine-color-disabled-border": "var(--mantine-color-gray-3)"
    },
    dark: {
      "--mantine-color-scheme": "dark",
      "--mantine-primary-color-contrast": Uv(i, "dark"),
      "--mantine-color-bright": "var(--mantine-color-white)",
      "--mantine-color-text": "var(--mantine-color-dark-0)",
      "--mantine-color-body": "var(--mantine-color-dark-7)",
      "--mantine-color-error": "var(--mantine-color-red-8)",
      "--mantine-color-success": "var(--mantine-color-teal-8)",
      "--mantine-color-placeholder": "var(--mantine-color-dark-3)",
      "--mantine-color-anchor": `var(--mantine-color-${i.primaryColor}-4)`,
      "--mantine-color-default": "var(--mantine-color-dark-6)",
      "--mantine-color-default-hover": "var(--mantine-color-dark-5)",
      "--mantine-color-default-color": "var(--mantine-color-white)",
      "--mantine-color-default-border": "var(--mantine-color-dark-4)",
      "--mantine-color-dimmed": "var(--mantine-color-dark-2)",
      "--mantine-color-disabled": "var(--mantine-color-dark-6)",
      "--mantine-color-disabled-color": "var(--mantine-color-dark-3)",
      "--mantine-color-disabled-border": "var(--mantine-color-dark-4)"
    }
  };
  Ha(f.variables, i.breakpoints, "breakpoint"), Ha(f.variables, i.spacing, "spacing"), Ha(f.variables, i.fontSizes, "font-size"), Ha(f.variables, i.lineHeights, "line-height"), Ha(f.variables, i.shadows, "shadow"), Ha(f.variables, i.radius, "radius"), Ha(f.variables, i.fontWeights, "font-weight"), i.colors[i.primaryColor].forEach((v, T) => {
    f.variables[`--mantine-primary-color-${T}`] = `var(--mantine-color-${i.primaryColor}-${T})`;
  }), he(i.colors).forEach((v) => {
    const T = i.colors[v];
    if (Xr(T)) {
      Object.assign(f.light, Sc({
        theme: i,
        name: T.name,
        color: T.light,
        colorScheme: "light",
        withColorValues: !0
      })), Object.assign(f.dark, Sc({
        theme: i,
        name: T.name,
        color: T.dark,
        colorScheme: "dark",
        withColorValues: !0
      })), f.light[`--mantine-color-${T.name}-contrast`] = Rr(T, i, "light"), f.dark[`--mantine-color-${T.name}-contrast`] = Rr(T, i, "dark");
      return;
    }
    T.forEach((_, O) => {
      f.variables[`--mantine-color-${v}-${O}`] = _;
    }), Object.assign(f.light, Sc({
      theme: i,
      color: v,
      colorScheme: "light",
      withColorValues: !1
    })), Object.assign(f.dark, Sc({
      theme: i,
      color: v,
      colorScheme: "dark",
      withColorValues: !1
    }));
  });
  const d = i.headings.sizes;
  return he(d).forEach((v) => {
    f.variables[`--mantine-${v}-font-size`] = d[v].fontSize, f.variables[`--mantine-${v}-line-height`] = d[v].lineHeight, f.variables[`--mantine-${v}-font-weight`] = d[v].fontWeight || i.headings.fontWeight;
  }), f;
};
function _p() {
  const i = Ga(), o = Lr(), r = he(i.breakpoints).reduce((f, d) => {
    const v = i.breakpoints[d].includes("px"), T = L1(i.breakpoints[d]);
    return `${f}@media (max-width: ${v ? `${T - 0.1}px` : Av(T - 0.1)}) {.mantine-visible-from-${d} {display: none !important;}}@media (min-width: ${v ? `${T}px` : Av(T)}) {.mantine-hidden-from-${d} {display: none !important;}}`;
  }, "");
  return /* @__PURE__ */ H.jsx("style", {
    "data-mantine-styles": "classes",
    nonce: o?.(),
    dangerouslySetInnerHTML: { __html: r }
  });
}
function zp({ theme: i, generator: o }) {
  const r = ly(i), f = o?.(i);
  return f ? Yr(r, f) : r;
}
const Tr = ly(Qr);
function Np(i) {
  const o = {
    variables: {},
    light: {},
    dark: {}
  };
  return he(i.variables).forEach((r) => {
    Tr.variables[r] !== i.variables[r] && (o.variables[r] = i.variables[r]);
  }), he(i.light).forEach((r) => {
    Tr.light[r] !== i.light[r] && (o.light[r] = i.light[r]);
  }), he(i.dark).forEach((r) => {
    Tr.dark[r] !== i.dark[r] && (o.dark[r] = i.dark[r]);
  }), o;
}
function Op(i) {
  return ty({
    variables: {},
    dark: { "--mantine-color-scheme": "dark" },
    light: { "--mantine-color-scheme": "light" }
  }, i);
}
function ey({ cssVariablesSelector: i, deduplicateCssVariables: o }) {
  const r = Ga(), f = Lr(), d = rp(), v = zp({
    theme: r,
    generator: d
  }), T = (i === void 0 || i === ":root" || i === ":host") && o, _ = T ? Np(v) : v, O = ty(_, i);
  return O ? /* @__PURE__ */ H.jsx("style", {
    "data-mantine-styles": !0,
    nonce: f?.(),
    dangerouslySetInnerHTML: { __html: `${O}${T ? "" : Op(i)}` }
  }) : null;
}
ey.displayName = "@mantine/CssVariables";
function Ap({ respectReducedMotion: i, getRootElement: o }) {
  Gr(() => {
    i && o()?.setAttribute("data-respect-reduced-motion", "true");
  }, [i]);
}
function ay({ theme: i, children: o, getStyleNonce: r, withStaticClasses: f = !0, withGlobalClasses: d = !0, deduplicateCssVariables: v = !0, withCssVariables: T = !0, cssVariablesSelector: _, classNamesPrefix: O = "mantine", colorSchemeManager: x = ep(), defaultColorScheme: R = "light", getRootElement: h = () => document.documentElement, cssVariablesResolver: M, forceColorScheme: q, stylesTransform: B, env: J, deduplicateInlineStyles: V = !1 }) {
  const { colorScheme: lt, setColorScheme: F, clearColorScheme: et } = pp({
    defaultColorScheme: R,
    forceColorScheme: q,
    manager: x,
    getRootElement: h
  });
  return Ap({
    respectReducedMotion: i?.respectReducedMotion || !1,
    getRootElement: h
  }), /* @__PURE__ */ H.jsx(kv, {
    value: {
      colorScheme: lt,
      setColorScheme: F,
      clearColorScheme: et,
      getRootElement: h,
      classNamesPrefix: O,
      getStyleNonce: r,
      cssVariablesResolver: M,
      cssVariablesSelector: _ ?? ":root",
      withStaticClasses: f,
      stylesTransform: B,
      env: J,
      deduplicateInlineStyles: V
    },
    children: /* @__PURE__ */ H.jsxs(Pv, {
      theme: i,
      children: [
        T && /* @__PURE__ */ H.jsx(ey, {
          cssVariablesSelector: _,
          deduplicateCssVariables: v
        }),
        d && /* @__PURE__ */ H.jsx(_p, {}),
        o
      ]
    })
  });
}
ay.displayName = "@mantine/core/MantineProvider";
function Xt(i, o, r) {
  const f = Ga(), d = (Array.isArray(i) ? i : [i]).filter(Boolean);
  let v = {};
  for (const T of d) {
    const _ = f.components[T]?.defaultProps, O = typeof _ == "function" ? _(f) : _;
    O && (v = {
      ...v,
      ...O
    });
  }
  return {
    ...o,
    ...v,
    ...qr(r)
  };
}
function Cp({ classNames: i, styles: o, props: r, stylesCtx: f }) {
  const d = Ga();
  return {
    resolvedClassNames: i === void 0 ? void 0 : Bu({
      theme: d,
      classNames: i,
      props: r,
      stylesCtx: f || void 0
    }),
    resolvedStyles: o === void 0 ? void 0 : Nc({
      theme: d,
      styles: o,
      props: r,
      stylesCtx: f || void 0
    })
  };
}
const Rp = {
  always: "mantine-focus-always",
  auto: "mantine-focus-auto",
  never: "mantine-focus-never"
};
function Mp({ theme: i, options: o, unstyled: r }) {
  return qa(o?.focusable && !r && (i.focusClassName || Rp[i.focusRing]), o?.active && !r && i.activeClassName);
}
function Mr(i, o, r = 1) {
  if (Object.is(i, o)) return !0;
  if (r === 0 || typeof i != "object" || typeof o != "object" || i === null || o === null) return !1;
  if (Array.isArray(i) || Array.isArray(o)) {
    if (!Array.isArray(i) || !Array.isArray(o) || i.length !== o.length) return !1;
    for (let d = 0; d < i.length; d += 1) if (!Mr(i[d], o[d], r - 1)) return !1;
    return !0;
  }
  const f = Object.keys(i);
  if (f.length !== Object.keys(o).length) return !1;
  for (const d of f) if (!Object.hasOwn(o, d) || !Mr(i[d], o[d], r - 1)) return !1;
  return !0;
}
function Dp({ selector: i, stylesCtx: o, options: r, props: f, theme: d }) {
  return Bu({
    theme: d,
    classNames: r?.classNames,
    props: r?.props || f,
    stylesCtx: o
  })[i];
}
function Up({ selector: i, stylesCtx: o, theme: r, classNames: f, props: d }) {
  return Bu({
    theme: r,
    classNames: f,
    props: d,
    stylesCtx: o
  })[i];
}
function xp({ rootSelector: i, selector: o, className: r }) {
  return i === o ? r : void 0;
}
function Hp({ selector: i, classes: o, unstyled: r }) {
  return r ? void 0 : o[i];
}
function jp({ themeName: i, classNamesPrefix: o, selector: r, withStaticClass: f }) {
  return f === !1 ? [] : i.map((d) => `${o}-${d}-${r}`);
}
function Bp({ options: i, classes: o, selector: r, unstyled: f }) {
  return i?.variant && !f ? o[`${r}--${i.variant}`] : void 0;
}
function Yp({ theme: i, options: o, themeName: r, selector: f, classNamesPrefix: d, resolvedClassNames: v, resolvedThemeClassNames: T, classes: _, unstyled: O, className: x, rootSelector: R, props: h, stylesCtx: M, withStaticClasses: q, headless: B, transformedStyles: J }) {
  return qa(Mp({
    theme: i,
    options: o,
    unstyled: O || B
  }), T.map((V) => V[f]), Bp({
    options: o,
    classes: _,
    selector: f,
    unstyled: O || B
  }), v[f], Up({
    selector: f,
    stylesCtx: M,
    theme: i,
    classNames: J,
    props: h
  }), Dp({
    selector: f,
    stylesCtx: M,
    options: o,
    props: h,
    theme: i
  }), xp({
    rootSelector: R,
    selector: f,
    className: x
  }), Hp({
    selector: f,
    classes: _,
    unstyled: O || B
  }), q && !B && jp({
    themeName: r,
    classNamesPrefix: d,
    selector: f,
    withStaticClass: o?.withStaticClass
  }), o?.className);
}
function wr({ style: i, theme: o }) {
  return Array.isArray(i) ? i.reduce((r, f) => ({
    ...r,
    ...wr({
      style: f,
      theme: o
    })
  }), {}) : typeof i == "function" ? i(o) : i ?? {};
}
function qp({ theme: i, selector: o, options: r, props: f, stylesCtx: d, rootSelector: v, withStylesTransform: T, resolvedStyles: _, resolvedThemeStyles: O, resolvedVars: x, resolvedRootStyle: R }) {
  return {
    ...O[o],
    ..._[o],
    ...!T && Nc({
      theme: i,
      styles: r?.styles,
      props: r?.props || f,
      stylesCtx: d
    })[o],
    ...x[o],
    ...v === o ? R : null,
    ...wr({
      style: r?.style,
      theme: i
    })
  };
}
function Gp(i) {
  return i.reduce((o, r) => (r && Object.keys(r).forEach((f) => {
    o[f] = {
      ...o[f],
      ...qr(r[f])
    };
  }), o), {});
}
function Vp({ props: i, stylesCtx: o, themeName: r, theme: f }) {
  const d = yp()?.();
  return {
    getTransformedStyles: (T) => d ? [...T.map((_) => d(_, {
      props: i,
      theme: f,
      ctx: o
    })), ...r.map((_) => d(f.components[_]?.styles, {
      props: i,
      theme: f,
      ctx: o
    }))].filter(Boolean) : [],
    withStylesTransform: !!d
  };
}
function It({ name: i, classes: o, props: r, stylesCtx: f, className: d, style: v, rootSelector: T = "root", unstyled: _, classNames: O, styles: x, vars: R, varsResolver: h, attributes: M, stable: q }) {
  const B = Ga(), J = sp(), V = dp(), lt = mp(), F = (Array.isArray(i) ? i : [i]).filter((Et) => Et), { withStylesTransform: et, getTransformedStyles: dt } = Vp({
    props: r,
    stylesCtx: f,
    themeName: F,
    theme: B
  }), nt = Bu({
    theme: B,
    classNames: O,
    props: r,
    stylesCtx: f
  }), ot = F.map((Et) => Bu({
    theme: B,
    classNames: B.components[Et]?.classNames,
    props: r,
    stylesCtx: f
  })), G = et ? {} : Nc({
    theme: B,
    styles: x,
    props: r,
    stylesCtx: f
  }), w = {};
  if (!et) for (const Et of F) {
    const Lt = Nc({
      theme: B,
      styles: B.components[Et]?.styles,
      props: r,
      stylesCtx: f
    });
    for (const Wt of Object.keys(Lt)) w[Wt] = {
      ...w[Wt],
      ...Lt[Wt]
    };
  }
  const xt = Gp([
    lt ? {} : h?.(B, r, f),
    ...F.map((Et) => B.components?.[Et]?.vars?.(B, r, f)),
    R?.(B, r, f)
  ]), Mt = wr({
    style: v,
    theme: B
  });
  return Xp((Et, Lt) => ({
    ...M?.[Et],
    className: Yp({
      theme: B,
      options: Lt,
      themeName: F,
      selector: Et,
      classNamesPrefix: J,
      resolvedClassNames: nt,
      resolvedThemeClassNames: ot,
      classes: o,
      unstyled: _,
      className: d,
      rootSelector: T,
      props: r,
      stylesCtx: f,
      withStaticClasses: V,
      headless: lt,
      transformedStyles: dt([Lt?.styles, x])
    }),
    style: qp({
      theme: B,
      selector: Et,
      options: Lt,
      props: r,
      stylesCtx: f,
      rootSelector: T,
      withStylesTransform: et,
      resolvedStyles: G,
      resolvedThemeStyles: w,
      resolvedVars: xt,
      resolvedRootStyle: Mt
    })
  }), !!q, [
    B,
    J,
    V,
    lt,
    et ? r : null,
    o,
    _,
    d,
    T,
    M,
    f,
    nt,
    ot,
    G,
    w,
    xt,
    Mt
  ]);
}
function Xp(i, o, r) {
  const f = P.useRef(null);
  return o ? ((!f.current || !Mr(f.current.deps, r, 3)) && (f.current = {
    deps: r,
    getStyles: i
  }), f.current.getStyles) : i;
}
function ju(i) {
  return he(i).reduce((o, r) => i[r] !== void 0 ? `${o}${V1(r)}:${i[r]};` : o, "").trim();
}
function Lp({ selector: i, styles: o, media: r, container: f }) {
  const d = o ? ju(o) : "", v = Array.isArray(r) ? r.map((_) => `@media${_.query}{${i}{${ju(_.styles)}}}`) : [], T = Array.isArray(f) ? f.map((_) => `@container ${_.query}{${i}{${ju(_.styles)}}}`) : [];
  return `${d ? `${i}{${d}}` : ""}${v.join("")}${T.join("")}`.trim();
}
function Qp(i) {
  let o = 5381;
  for (let r = 0; r < i.length; r++) o = (o << 5) + o + i.charCodeAt(r) & 4294967295;
  return (o >>> 0).toString(36);
}
function Zp({ deduplicate: i, ...o }) {
  const r = Lr(), f = Lp(o);
  return i ? /* @__PURE__ */ H.jsx("style", {
    href: `mantine-${Qp(f)}`,
    precedence: "mantine",
    nonce: r?.(),
    children: f
  }) : /* @__PURE__ */ H.jsx("style", {
    "data-mantine-styles": "inline",
    nonce: r?.(),
    dangerouslySetInnerHTML: { __html: f }
  });
}
function wp(i) {
  let o = 5381;
  for (let r = 0; r < i.length; r++) o = (o << 5) + o + i.charCodeAt(r) & 4294967295;
  return (o >>> 0).toString(36);
}
function $p(i, o) {
  return `__mdi__-${wp(`${i ? ju(i) : ""}|${Array.isArray(o) ? o.map((r) => `${r.query}:${ju(r.styles)}`).join("|") : ""}`)}`;
}
function ny(i) {
  const { m: o, mx: r, my: f, mt: d, mb: v, ml: T, mr: _, me: O, ms: x, mis: R, mie: h, p: M, px: q, py: B, pt: J, pb: V, pl: lt, pr: F, pe: et, ps: dt, pis: nt, pie: ot, bd: G, bdrs: w, bg: xt, c: Mt, opacity: Zt, ff: Et, fz: Lt, fw: Wt, lts: _t, ta: j, lh: I, fs: k, tt: pt, td: mt, w: kt, miw: al, maw: nl, h: g, mih: D, mah: Z, bgsz: $, bgp: ct, bgr: rt, bga: st, pos: L, top: W, left: yl, bottom: Rl, right: Xl, inset: ul, display: Bt, flex: St, hiddenFrom: Ll, visibleFrom: ra, lightHidden: ue, darkHidden: La, sx: Qa, ...je } = i;
  return {
    styleProps: qr({
      m: o,
      mx: r,
      my: f,
      mt: d,
      mb: v,
      ml: T,
      mr: _,
      me: O,
      ms: x,
      mis: R,
      mie: h,
      p: M,
      px: q,
      py: B,
      pt: J,
      pb: V,
      pl: lt,
      pr: F,
      pis: nt,
      pie: ot,
      pe: et,
      ps: dt,
      bd: G,
      bg: xt,
      c: Mt,
      opacity: Zt,
      ff: Et,
      fz: Lt,
      fw: Wt,
      lts: _t,
      ta: j,
      lh: I,
      fs: k,
      tt: pt,
      td: mt,
      w: kt,
      miw: al,
      maw: nl,
      h: g,
      mih: D,
      mah: Z,
      bgsz: $,
      bgp: ct,
      bgr: rt,
      bga: st,
      pos: L,
      top: W,
      left: yl,
      bottom: Rl,
      right: Xl,
      inset: ul,
      display: Bt,
      flex: St,
      bdrs: w,
      hiddenFrom: Ll,
      visibleFrom: ra,
      lightHidden: ue,
      darkHidden: La,
      sx: Qa
    }),
    rest: je
  };
}
const Kp = {
  m: {
    type: "spacing",
    property: "margin"
  },
  mt: {
    type: "spacing",
    property: "marginTop"
  },
  mb: {
    type: "spacing",
    property: "marginBottom"
  },
  ml: {
    type: "spacing",
    property: "marginLeft"
  },
  mr: {
    type: "spacing",
    property: "marginRight"
  },
  ms: {
    type: "spacing",
    property: "marginInlineStart"
  },
  me: {
    type: "spacing",
    property: "marginInlineEnd"
  },
  mis: {
    type: "spacing",
    property: "marginInlineStart"
  },
  mie: {
    type: "spacing",
    property: "marginInlineEnd"
  },
  mx: {
    type: "spacing",
    property: "marginInline"
  },
  my: {
    type: "spacing",
    property: "marginBlock"
  },
  p: {
    type: "spacing",
    property: "padding"
  },
  pt: {
    type: "spacing",
    property: "paddingTop"
  },
  pb: {
    type: "spacing",
    property: "paddingBottom"
  },
  pl: {
    type: "spacing",
    property: "paddingLeft"
  },
  pr: {
    type: "spacing",
    property: "paddingRight"
  },
  ps: {
    type: "spacing",
    property: "paddingInlineStart"
  },
  pe: {
    type: "spacing",
    property: "paddingInlineEnd"
  },
  pis: {
    type: "spacing",
    property: "paddingInlineStart"
  },
  pie: {
    type: "spacing",
    property: "paddingInlineEnd"
  },
  px: {
    type: "spacing",
    property: "paddingInline"
  },
  py: {
    type: "spacing",
    property: "paddingBlock"
  },
  bd: {
    type: "border",
    property: "border"
  },
  bdrs: {
    type: "radius",
    property: "borderRadius"
  },
  bg: {
    type: "color",
    property: "background"
  },
  c: {
    type: "textColor",
    property: "color"
  },
  opacity: {
    type: "identity",
    property: "opacity"
  },
  ff: {
    type: "fontFamily",
    property: "fontFamily"
  },
  fz: {
    type: "fontSize",
    property: "fontSize"
  },
  fw: {
    type: "identity",
    property: "fontWeight"
  },
  lts: {
    type: "size",
    property: "letterSpacing"
  },
  ta: {
    type: "identity",
    property: "textAlign"
  },
  lh: {
    type: "lineHeight",
    property: "lineHeight"
  },
  fs: {
    type: "identity",
    property: "fontStyle"
  },
  tt: {
    type: "identity",
    property: "textTransform"
  },
  td: {
    type: "identity",
    property: "textDecoration"
  },
  w: {
    type: "spacing",
    property: "width"
  },
  miw: {
    type: "spacing",
    property: "minWidth"
  },
  maw: {
    type: "spacing",
    property: "maxWidth"
  },
  h: {
    type: "spacing",
    property: "height"
  },
  mih: {
    type: "spacing",
    property: "minHeight"
  },
  mah: {
    type: "spacing",
    property: "maxHeight"
  },
  bgsz: {
    type: "size",
    property: "backgroundSize"
  },
  bgp: {
    type: "identity",
    property: "backgroundPosition"
  },
  bgr: {
    type: "identity",
    property: "backgroundRepeat"
  },
  bga: {
    type: "identity",
    property: "backgroundAttachment"
  },
  pos: {
    type: "identity",
    property: "position"
  },
  top: {
    type: "size",
    property: "top"
  },
  left: {
    type: "size",
    property: "left"
  },
  bottom: {
    type: "size",
    property: "bottom"
  },
  right: {
    type: "size",
    property: "right"
  },
  inset: {
    type: "size",
    property: "inset"
  },
  display: {
    type: "identity",
    property: "display"
  },
  flex: {
    type: "identity",
    property: "flex"
  }
};
function $r(i, o) {
  const r = qu({
    color: i,
    theme: o
  });
  return r.color === "dimmed" ? "var(--mantine-color-dimmed)" : r.color === "bright" ? "var(--mantine-color-bright)" : r.variable ? `var(${r.variable})` : r.color;
}
function Jp(i, o) {
  const r = qu({
    color: i,
    theme: o
  });
  return r.isThemeColor && r.shade === void 0 ? `var(--mantine-color-${r.color}-text)` : $r(i, o);
}
function Wp(i, o) {
  if (typeof i == "number") return U(i);
  if (typeof i == "string") {
    const [r, f, ...d] = i.split(" ").filter((T) => T.trim() !== "");
    let v = `${U(r)}`;
    return f && (v += ` ${f}`), d.length > 0 && (v += ` ${$r(d.join(" "), o)}`), v.trim();
  }
  return i;
}
const Bv = {
  text: "var(--mantine-font-family)",
  mono: "var(--mantine-font-family-monospace)",
  monospace: "var(--mantine-font-family-monospace)",
  heading: "var(--mantine-font-family-headings)",
  headings: "var(--mantine-font-family-headings)"
};
function Fp(i) {
  return typeof i == "string" && i in Bv ? Bv[i] : i;
}
const Ip = [
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6"
];
function kp(i, o) {
  return typeof i == "string" && i in o.fontSizes ? `var(--mantine-font-size-${i})` : typeof i == "string" && Ip.includes(i) ? `var(--mantine-${i}-font-size)` : typeof i == "number" || typeof i == "string" ? U(i) : i;
}
function Pp(i) {
  return i;
}
const tb = [
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6"
];
function lb(i, o) {
  return typeof i == "string" && i in o.lineHeights ? `var(--mantine-line-height-${i})` : typeof i == "string" && tb.includes(i) ? `var(--mantine-${i}-line-height)` : i;
}
function eb(i, o) {
  return typeof i == "string" && i in o.radius ? `var(--mantine-radius-${i})` : typeof i == "number" || typeof i == "string" ? U(i) : i;
}
function ab(i) {
  return typeof i == "number" ? U(i) : i;
}
function nb(i, o) {
  if (typeof i == "number") return U(i);
  if (typeof i == "string") {
    const r = i.replace("-", "");
    if (!(r in o.spacing)) return U(i);
    const f = `--mantine-spacing-${r}`;
    return i.startsWith("-") ? `calc(var(${f}) * -1)` : `var(${f})`;
  }
  return i;
}
const Er = {
  color: $r,
  textColor: Jp,
  fontSize: kp,
  spacing: nb,
  radius: eb,
  identity: Pp,
  size: ab,
  lineHeight: lb,
  fontFamily: Fp,
  border: Wp
};
function Yv(i) {
  return i.replace("(min-width: ", "").replace("em)", "");
}
function ub({ media: i, ...o }) {
  const r = Object.keys(i).sort((f, d) => Number(Yv(f)) - Number(Yv(d))).map((f) => ({
    query: f,
    styles: i[f]
  }));
  return {
    ...o,
    media: r
  };
}
function ib(i) {
  if (typeof i != "object" || i === null) return !1;
  const o = Object.keys(i);
  return !(o.length === 1 && o[0] === "base");
}
function cb(i) {
  return typeof i == "object" && i !== null ? "base" in i ? i.base : void 0 : i;
}
function fb(i) {
  return typeof i == "object" && i !== null ? he(i).filter((o) => o !== "base") : [];
}
function ob(i, o) {
  return typeof i == "object" && i !== null && o in i ? i[o] : i;
}
function rb({ styleProps: i, data: o, theme: r }) {
  return ub(he(i).reduce((f, d) => {
    if (d === "hiddenFrom" || d === "visibleFrom" || d === "sx") return f;
    const v = o[d], T = Array.isArray(v.property) ? v.property : [v.property], _ = cb(i[d]);
    if (!ib(i[d]))
      return T.forEach((x) => {
        f.inlineStyles[x] = Er[v.type](_, r);
      }), f;
    f.hasResponsiveStyles = !0;
    const O = fb(i[d]);
    return T.forEach((x) => {
      _ != null && (f.styles[x] = Er[v.type](_, r)), O.forEach((R) => {
        const h = `(min-width: ${r.breakpoints[R]})`;
        f.media[h] = {
          ...f.media[h],
          [x]: Er[v.type](ob(i[d], R), r)
        };
      });
    }), f;
  }, {
    hasResponsiveStyles: !1,
    styles: {},
    inlineStyles: {},
    media: {}
  }));
}
function sb() {
  return `__m__-${P.useId().replace(/[:«»]/g, "")}`;
}
function db(i) {
  return i;
}
const mb = db;
function uy(i) {
  return i;
}
function Al(i) {
  const o = i;
  return o.extend = uy, o.withProps = (r) => {
    const f = (d) => /* @__PURE__ */ H.jsx(o, {
      ...r,
      ...d
    });
    return f.extend = o.extend, f.displayName = `WithProps(${o.displayName})`, f;
  }, o;
}
function wb(i) {
  return Al(i);
}
function Va(i) {
  const o = i;
  return o.withProps = (r) => {
    const f = (d) => /* @__PURE__ */ H.jsx(o, {
      ...r,
      ...d
    });
    return f.extend = o.extend, f.displayName = `WithProps(${o.displayName})`, f;
  }, o.extend = uy, o;
}
function iy(i) {
  return `data-${(i.startsWith("data-") ? i.slice(5) : i).replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase()}`;
}
function vb(i) {
  return Object.keys(i).reduce((o, r) => {
    const f = i[r];
    return f === void 0 || f === "" || f === !1 || f === null || (o[iy(r)] = i[r]), o;
  }, {});
}
function cy(i) {
  return i ? typeof i == "string" ? { [iy(i)]: !0 } : Array.isArray(i) ? [...i].reduce((o, r) => ({
    ...o,
    ...cy(r)
  }), {}) : vb(i) : null;
}
function Dr(i, o) {
  return Array.isArray(i) ? [...i].reduce((r, f) => ({
    ...r,
    ...Dr(f, o)
  }), {}) : typeof i == "function" ? i(o) : i ?? {};
}
function yb({ theme: i, style: o, vars: r, styleProps: f }) {
  const d = Dr(o, i), v = Dr(r, i);
  return {
    ...d,
    ...v,
    ...f
  };
}
function fy({ component: i, style: o, __vars: r, className: f, variant: d, mod: v, size: T, hiddenFrom: _, visibleFrom: O, lightHidden: x, darkHidden: R, renderRoot: h, __size: M, ref: q, ...B }) {
  const J = Ga(), V = i || "div", { styleProps: lt, rest: F } = ny(B), et = vp()?.()?.(lt.sx), dt = sb(), nt = rb({
    styleProps: lt,
    theme: J,
    data: Kp
  }), ot = hp(), G = ot && nt.hasResponsiveStyles ? $p(nt.styles, nt.media) : dt, w = {
    ref: q,
    style: yb({
      theme: J,
      style: o,
      vars: r,
      styleProps: nt.inlineStyles
    }),
    className: qa(f, et, {
      [G]: nt.hasResponsiveStyles,
      "mantine-light-hidden": x,
      "mantine-dark-hidden": R,
      [`mantine-hidden-from-${_}`]: _,
      [`mantine-visible-from-${O}`]: O
    }),
    "data-variant": d,
    "data-size": Kv(T) ? void 0 : T || void 0,
    size: M,
    ...cy(v),
    ...F
  };
  return /* @__PURE__ */ H.jsxs(H.Fragment, { children: [nt.hasResponsiveStyles && /* @__PURE__ */ H.jsx(Zp, {
    selector: `.${G}`,
    styles: nt.styles,
    media: nt.media,
    deduplicate: ot
  }), typeof h == "function" ? h(w) : /* @__PURE__ */ H.jsx(V, { ...w })] });
}
fy.displayName = "@mantine/core/Box";
const Ut = mb(fy);
var oy = { root: "m_87cf2631" };
const gb = { __staticSelector: "UnstyledButton" }, Gu = Va((i) => {
  const o = Xt("UnstyledButton", gb, i), { className: r, component: f = "button", __staticSelector: d, unstyled: v, classNames: T, styles: _, style: O, attributes: x, ...R } = o, h = It({
    name: d,
    props: o,
    classes: oy,
    className: r,
    style: O,
    classNames: T,
    styles: _,
    unstyled: v,
    attributes: x
  });
  return /* @__PURE__ */ H.jsx(Ut, {
    ...h("root", { focusable: !0 }),
    component: f,
    type: f === "button" ? "button" : void 0,
    ...R
  });
});
Gu.classes = oy;
Gu.displayName = "@mantine/core/UnstyledButton";
var ry = { root: "m_1b7284a3" };
const sy = (i, { radius: o, shadow: r }) => ({ root: {
  "--paper-radius": o === void 0 ? void 0 : Ya(o),
  "--paper-shadow": Z1(r)
} }), Kr = Va((i) => {
  const o = Xt("Paper", null, i), { classNames: r, className: f, style: d, styles: v, unstyled: T, withBorder: _, vars: O, radius: x, shadow: R, variant: h, mod: M, attributes: q, ...B } = o, J = It({
    name: "Paper",
    props: o,
    classes: ry,
    className: f,
    style: d,
    classNames: r,
    styles: v,
    unstyled: T,
    attributes: q,
    vars: O,
    varsResolver: sy
  });
  return /* @__PURE__ */ H.jsx(Ut, {
    mod: [{ withBorder: _ }, M],
    ...J("root"),
    variant: h,
    ...B
  });
});
Kr.classes = ry;
Kr.varsResolver = sy;
Kr.displayName = "@mantine/core/Paper";
const xu = (i) => ({
  in: {
    opacity: 1,
    transform: "scale(1)"
  },
  out: {
    opacity: 0,
    transform: `scale(.9) translateY(${i === "bottom" ? 10 : -10}px)`
  },
  transitionProperty: "transform, opacity"
}), Tc = {
  fade: {
    in: { opacity: 1 },
    out: { opacity: 0 },
    transitionProperty: "opacity"
  },
  "fade-up": {
    in: {
      opacity: 1,
      transform: "translateY(0)"
    },
    out: {
      opacity: 0,
      transform: "translateY(30px)"
    },
    transitionProperty: "opacity, transform"
  },
  "fade-down": {
    in: {
      opacity: 1,
      transform: "translateY(0)"
    },
    out: {
      opacity: 0,
      transform: "translateY(-30px)"
    },
    transitionProperty: "opacity, transform"
  },
  "fade-left": {
    in: {
      opacity: 1,
      transform: "translateX(0)"
    },
    out: {
      opacity: 0,
      transform: "translateX(30px)"
    },
    transitionProperty: "opacity, transform"
  },
  "fade-right": {
    in: {
      opacity: 1,
      transform: "translateX(0)"
    },
    out: {
      opacity: 0,
      transform: "translateX(-30px)"
    },
    transitionProperty: "opacity, transform"
  },
  scale: {
    in: {
      opacity: 1,
      transform: "scale(1)"
    },
    out: {
      opacity: 0,
      transform: "scale(0)"
    },
    common: { transformOrigin: "top" },
    transitionProperty: "transform, opacity"
  },
  "scale-y": {
    in: {
      opacity: 1,
      transform: "scaleY(1)"
    },
    out: {
      opacity: 0,
      transform: "scaleY(0)"
    },
    common: { transformOrigin: "top" },
    transitionProperty: "transform, opacity"
  },
  "scale-x": {
    in: {
      opacity: 1,
      transform: "scaleX(1)"
    },
    out: {
      opacity: 0,
      transform: "scaleX(0)"
    },
    common: { transformOrigin: "left" },
    transitionProperty: "transform, opacity"
  },
  "skew-up": {
    in: {
      opacity: 1,
      transform: "translateY(0) skew(0deg, 0deg)"
    },
    out: {
      opacity: 0,
      transform: "translateY(-20px) skew(-10deg, -5deg)"
    },
    common: { transformOrigin: "top" },
    transitionProperty: "transform, opacity"
  },
  "skew-down": {
    in: {
      opacity: 1,
      transform: "translateY(0) skew(0deg, 0deg)"
    },
    out: {
      opacity: 0,
      transform: "translateY(20px) skew(-10deg, -5deg)"
    },
    common: { transformOrigin: "bottom" },
    transitionProperty: "transform, opacity"
  },
  "rotate-left": {
    in: {
      opacity: 1,
      transform: "translateY(0) rotate(0deg)"
    },
    out: {
      opacity: 0,
      transform: "translateY(20px) rotate(-5deg)"
    },
    common: { transformOrigin: "bottom" },
    transitionProperty: "transform, opacity"
  },
  "rotate-right": {
    in: {
      opacity: 1,
      transform: "translateY(0) rotate(0deg)"
    },
    out: {
      opacity: 0,
      transform: "translateY(20px) rotate(5deg)"
    },
    common: { transformOrigin: "top" },
    transitionProperty: "transform, opacity"
  },
  "slide-down": {
    in: {
      opacity: 1,
      transform: "translateY(0)"
    },
    out: {
      opacity: 0,
      transform: "translateY(-100%)"
    },
    common: { transformOrigin: "top" },
    transitionProperty: "transform, opacity"
  },
  "slide-up": {
    in: {
      opacity: 1,
      transform: "translateY(0)"
    },
    out: {
      opacity: 0,
      transform: "translateY(100%)"
    },
    common: { transformOrigin: "bottom" },
    transitionProperty: "transform, opacity"
  },
  "slide-left": {
    in: {
      opacity: 1,
      transform: "translateX(0)"
    },
    out: {
      opacity: 0,
      transform: "translateX(100%)"
    },
    common: { transformOrigin: "left" },
    transitionProperty: "transform, opacity"
  },
  "slide-right": {
    in: {
      opacity: 1,
      transform: "translateX(0)"
    },
    out: {
      opacity: 0,
      transform: "translateX(-100%)"
    },
    common: { transformOrigin: "right" },
    transitionProperty: "transform, opacity"
  },
  pop: {
    ...xu("bottom"),
    common: { transformOrigin: "center center" }
  },
  "pop-bottom-left": {
    ...xu("bottom"),
    common: { transformOrigin: "bottom left" }
  },
  "pop-bottom-right": {
    ...xu("bottom"),
    common: { transformOrigin: "bottom right" }
  },
  "pop-top-left": {
    ...xu("top"),
    common: { transformOrigin: "top left" }
  },
  "pop-top-right": {
    ...xu("top"),
    common: { transformOrigin: "top right" }
  }
}, qv = {
  entering: "in",
  entered: "in",
  exiting: "out",
  exited: "out",
  "pre-exiting": "out",
  "pre-entering": "out"
};
function Gv({ transition: i, state: o, duration: r, timingFunction: f }) {
  const d = {
    WebkitBackfaceVisibility: "hidden",
    transitionDuration: `${r}ms`,
    transitionTimingFunction: f
  };
  return typeof i == "string" ? i in Tc ? {
    transitionProperty: Tc[i].transitionProperty,
    ...d,
    ...Tc[i].common,
    ...Tc[i][qv[o]]
  } : {} : {
    transitionProperty: i.transitionProperty,
    ...d,
    ...i.common,
    ...i[qv[o]]
  };
}
function hb({ duration: i, exitDuration: o, timingFunction: r, mounted: f, onEnter: d, onExit: v, onEntered: T, onExited: _, enterDelay: O, exitDelay: x }) {
  const R = Ga(), h = I1(), M = R.respectReducedMotion ? h : !1, [q, B] = P.useState(M ? 0 : i), [J, V] = P.useState(f ? "entered" : "exited"), lt = P.useRef(-1), F = P.useRef(-1), et = P.useRef(-1);
  function dt() {
    window.clearTimeout(lt.current), window.clearTimeout(F.current), cancelAnimationFrame(et.current);
  }
  const nt = (G) => {
    dt();
    const w = G ? d : v, xt = G ? T : _, Mt = M ? 0 : G ? i : o;
    B(Mt), Mt === 0 ? (typeof w == "function" && w(), typeof xt == "function" && xt(), V(G ? "entered" : "exited")) : et.current = requestAnimationFrame(() => {
      P1.flushSync(() => {
        V(G ? "pre-entering" : "pre-exiting");
      }), et.current = requestAnimationFrame(() => {
        typeof w == "function" && w(), V(G ? "entering" : "exiting"), lt.current = window.setTimeout(() => {
          typeof xt == "function" && xt(), V(G ? "entered" : "exited");
        }, Mt);
      });
    });
  }, ot = (G) => {
    if (dt(), typeof (G ? O : x) != "number") {
      nt(G);
      return;
    }
    F.current = window.setTimeout(() => {
      nt(G);
    }, G ? O : x);
  };
  return W1(() => {
    ot(f);
  }, [f]), P.useEffect(() => () => {
    dt();
  }, []), {
    transitionDuration: q,
    transitionStatus: J,
    transitionTimingFunction: r || "ease"
  };
}
function Jr({ keepMounted: i, keepMountedMode: o = "activity", transition: r = "fade", duration: f = 250, exitDuration: d = f, mounted: v, children: T, timingFunction: _ = "ease", onExit: O, onEntered: x, onEnter: R, onExited: h, enterDelay: M, exitDelay: q }) {
  const B = gp(), { transitionDuration: J, transitionStatus: V, transitionTimingFunction: lt } = hb({
    mounted: v,
    exitDuration: d,
    duration: f,
    timingFunction: _,
    onExit: O,
    onEntered: x,
    onEnter: R,
    onExited: h,
    enterDelay: M,
    exitDelay: q
  });
  if (B === "test") return v ? /* @__PURE__ */ H.jsx(H.Fragment, { children: T({}) }) : i ? T({ display: "none" }) : null;
  if (J === 0)
    return i ? o === "display-none" ? v ? /* @__PURE__ */ H.jsx(H.Fragment, { children: T({}) }) : T({ display: "none" }) : /* @__PURE__ */ H.jsx(P.Activity, {
      mode: v ? "visible" : "hidden",
      children: T({})
    }) : v ? /* @__PURE__ */ H.jsx(H.Fragment, { children: T({}) }) : null;
  const F = V === "exited";
  if (i) {
    const et = T(F ? o === "display-none" ? { display: "none" } : {} : Gv({
      transition: r,
      duration: J,
      state: V,
      timingFunction: lt
    }));
    return o === "display-none" ? et : /* @__PURE__ */ H.jsx(P.Activity, {
      mode: F ? "hidden" : "visible",
      children: et
    });
  }
  return F ? null : /* @__PURE__ */ H.jsx(H.Fragment, { children: T(Gv({
    transition: r,
    duration: J,
    state: V,
    timingFunction: lt
  })) });
}
Jr.displayName = "@mantine/core/Transition";
var ne = {
  root: "m_5ae2e3c",
  barsLoader: "m_7a2bd4cd",
  bar: "m_870bb79",
  "bars-loader-animation": "m_5d2b3b9d",
  dotsLoader: "m_4e3f22d7",
  dot: "m_870c4af",
  "loader-dots-animation": "m_aac34a1",
  ovalLoader: "m_b34414df",
  "oval-loader-animation": "m_f8e89c4b"
};
const dy = ({ className: i, ...o }) => /* @__PURE__ */ H.jsxs(Ut, {
  component: "span",
  className: qa(ne.barsLoader, i),
  ...o,
  children: [
    /* @__PURE__ */ H.jsx("span", { className: ne.bar }),
    /* @__PURE__ */ H.jsx("span", { className: ne.bar }),
    /* @__PURE__ */ H.jsx("span", { className: ne.bar })
  ]
});
dy.displayName = "@mantine/core/Bars";
const my = ({ className: i, ...o }) => /* @__PURE__ */ H.jsxs(Ut, {
  component: "span",
  className: qa(ne.dotsLoader, i),
  ...o,
  children: [
    /* @__PURE__ */ H.jsx("span", { className: ne.dot }),
    /* @__PURE__ */ H.jsx("span", { className: ne.dot }),
    /* @__PURE__ */ H.jsx("span", { className: ne.dot })
  ]
});
my.displayName = "@mantine/core/Dots";
const vy = ({ className: i, ...o }) => /* @__PURE__ */ H.jsx(Ut, {
  component: "span",
  className: qa(ne.ovalLoader, i),
  ...o
});
vy.displayName = "@mantine/core/Oval";
const yy = {
  bars: dy,
  oval: vy,
  dots: my
}, pb = {
  loaders: yy,
  type: "oval"
}, gy = (i, { size: o, color: r }) => ({ root: {
  "--loader-size": vl(o, "loader-size"),
  "--loader-color": r ? Ar(r, i) : void 0
} }), Xa = Al((i) => {
  const o = Xt("Loader", pb, i), { size: r, color: f, type: d, vars: v, className: T, style: _, classNames: O, styles: x, unstyled: R, loaders: h, variant: M, children: q, attributes: B, ...J } = o, V = It({
    name: "Loader",
    props: o,
    classes: ne,
    className: T,
    style: _,
    classNames: O,
    styles: x,
    unstyled: R,
    attributes: B,
    vars: v,
    varsResolver: gy
  });
  return q ? /* @__PURE__ */ H.jsx(Ut, {
    ...V("root"),
    ...J,
    children: q
  }) : /* @__PURE__ */ H.jsx(Ut, {
    ...V("root"),
    component: h[d],
    variant: M,
    size: r,
    ...J
  });
});
Xa.defaultLoaders = yy;
Xa.classes = ne;
Xa.varsResolver = gy;
Xa.displayName = "@mantine/core/Loader";
var jn = {
  root: "m_8d3f4000",
  icon: "m_8d3afb97",
  loader: "m_302b9fb1",
  group: "m_1a0f1b21",
  groupSection: "m_437b6484"
};
const bb = { orientation: "horizontal" }, hy = (i, { borderWidth: o }) => ({ group: { "--ai-border-width": U(o) } }), Oc = Al((i) => {
  const o = Xt("ActionIconGroup", bb, i), { className: r, style: f, classNames: d, styles: v, unstyled: T, orientation: _, vars: O, borderWidth: x, variant: R, mod: h, attributes: M, ...q } = o, B = It({
    name: "ActionIconGroup",
    props: o,
    classes: jn,
    className: r,
    style: f,
    classNames: d,
    styles: v,
    unstyled: T,
    attributes: M,
    vars: O,
    varsResolver: hy,
    rootSelector: "group"
  });
  return /* @__PURE__ */ H.jsx(Ut, {
    ...B("group"),
    variant: R,
    mod: [{ orientation: _ }, h],
    role: "group",
    ...q
  });
});
Oc.classes = jn;
Oc.varsResolver = hy;
Oc.displayName = "@mantine/core/ActionIconGroup";
const py = (i, { radius: o, color: r, gradient: f, variant: d, autoContrast: v, size: T }) => {
  const _ = i.variantColorResolver({
    color: r || i.primaryColor,
    theme: i,
    gradient: f,
    variant: d || "filled",
    autoContrast: v
  });
  return { groupSection: {
    "--section-height": vl(T, "section-height"),
    "--section-padding-x": vl(T, "section-padding-x"),
    "--section-fz": Sl(T),
    "--section-radius": o === void 0 ? void 0 : Ya(o),
    "--section-bg": r || d ? _.background : void 0,
    "--section-color": _.color,
    "--section-bd": r || d ? _.border : void 0
  } };
}, Ac = Al((i) => {
  const o = Xt("ActionIconGroupSection", null, i), { className: r, style: f, classNames: d, styles: v, unstyled: T, vars: _, variant: O, gradient: x, radius: R, autoContrast: h, attributes: M, ...q } = o, B = It({
    name: "ActionIconGroupSection",
    props: o,
    classes: jn,
    className: r,
    style: f,
    classNames: d,
    styles: v,
    unstyled: T,
    attributes: M,
    vars: _,
    varsResolver: py,
    rootSelector: "groupSection"
  });
  return /* @__PURE__ */ H.jsx(Ut, {
    ...B("groupSection"),
    variant: O,
    ...q
  });
});
Ac.classes = jn;
Ac.varsResolver = py;
Ac.displayName = "@mantine/core/ActionIconGroupSection";
const by = (i, { size: o, radius: r, variant: f, gradient: d, color: v, autoContrast: T }) => {
  const _ = i.variantColorResolver({
    color: v || i.primaryColor,
    theme: i,
    gradient: d,
    variant: f || "filled",
    autoContrast: T
  });
  return { root: {
    "--ai-size": vl(o, "ai-size"),
    "--ai-radius": r === void 0 ? void 0 : Ya(r),
    "--ai-bg": v || f ? _.background : void 0,
    "--ai-hover": v || f ? _.hover : void 0,
    "--ai-hover-color": v || f ? _.hoverColor : void 0,
    "--ai-color": _.color,
    "--ai-bd": v || f ? _.border : void 0
  } };
}, Vu = Va((i) => {
  const o = Xt("ActionIcon", null, i), { className: r, unstyled: f, variant: d, classNames: v, styles: T, style: _, loading: O, loaderProps: x, size: R, color: h, radius: M, __staticSelector: q, gradient: B, vars: J, children: V, disabled: lt, "data-disabled": F, autoContrast: et, mod: dt, attributes: nt, ...ot } = o, G = It({
    name: ["ActionIcon", q],
    props: o,
    className: r,
    style: _,
    classes: jn,
    classNames: v,
    styles: T,
    unstyled: f,
    attributes: nt,
    vars: J,
    varsResolver: by
  });
  return /* @__PURE__ */ H.jsxs(Gu, {
    ...G("root", { active: !lt && !O && !F }),
    "aria-busy": O || void 0,
    ...ot,
    unstyled: f,
    variant: d,
    size: R,
    disabled: lt || O,
    mod: [{
      loading: O,
      disabled: lt || F
    }, dt],
    children: [typeof O == "boolean" && /* @__PURE__ */ H.jsx(Jr, {
      mounted: O,
      transition: "slide-down",
      duration: 150,
      children: (w) => /* @__PURE__ */ H.jsx(Ut, {
        component: "span",
        ...G("loader", { style: w }),
        "aria-hidden": !0,
        children: /* @__PURE__ */ H.jsx(Xa, {
          color: "var(--ai-color)",
          size: "calc(var(--ai-size) * 0.55)",
          ...x
        })
      })
    }), /* @__PURE__ */ H.jsx(Ut, {
      component: "span",
      mod: { loading: O },
      ...G("icon"),
      children: V
    })]
  });
});
Vu.classes = jn;
Vu.varsResolver = by;
Vu.displayName = "@mantine/core/ActionIcon";
Vu.Group = Oc;
Vu.GroupSection = Ac;
function Sy({ size: i = "var(--cb-icon-size, 70%)", style: o, ...r }) {
  return /* @__PURE__ */ H.jsx("svg", {
    viewBox: "0 0 15 15",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    style: {
      ...o,
      width: i,
      height: i
    },
    ...r,
    children: /* @__PURE__ */ H.jsx("path", {
      d: "M11.7816 4.03157C12.0062 3.80702 12.0062 3.44295 11.7816 3.2184C11.5571 2.99385 11.193 2.99385 10.9685 3.2184L7.50005 6.68682L4.03164 3.2184C3.80708 2.99385 3.44301 2.99385 3.21846 3.2184C2.99391 3.44295 2.99391 3.80702 3.21846 4.03157L6.68688 7.49999L3.21846 10.9684C2.99391 11.193 2.99391 11.557 3.21846 11.7816C3.44301 12.0061 3.80708 12.0061 4.03164 11.7816L7.50005 8.31316L10.9685 11.7816C11.193 12.0061 11.5571 12.0061 11.7816 11.7816C12.0062 11.557 12.0062 11.193 11.7816 10.9684L8.31322 7.49999L11.7816 4.03157Z",
      fill: "currentColor",
      fillRule: "evenodd",
      clipRule: "evenodd"
    })
  });
}
Sy.displayName = "@mantine/core/CloseIcon";
var Ty = {
  root: "m_86a44da5",
  "root--subtle": "m_220c80f2"
};
const Sb = { variant: "subtle" }, Ey = (i, { size: o, radius: r, iconSize: f }) => ({ root: {
  "--cb-size": vl(o, "cb-size"),
  "--cb-radius": r === void 0 ? void 0 : Ya(r),
  "--cb-icon-size": U(f)
} }), Cc = Va((i) => {
  const o = Xt("CloseButton", Sb, i), { iconSize: r, children: f, vars: d, radius: v, className: T, classNames: _, style: O, styles: x, unstyled: R, "data-disabled": h, disabled: M, variant: q, icon: B, mod: J, attributes: V, __staticSelector: lt, ...F } = o, et = It({
    name: lt || "CloseButton",
    props: o,
    className: T,
    style: O,
    classes: Ty,
    classNames: _,
    styles: x,
    unstyled: R,
    attributes: V,
    vars: d,
    varsResolver: Ey
  });
  return /* @__PURE__ */ H.jsxs(Gu, {
    ...F,
    unstyled: R,
    variant: q,
    disabled: M,
    mod: [{ disabled: M || h }, J],
    ...et("root", {
      variant: q,
      active: !M && !h
    }),
    children: [B || /* @__PURE__ */ H.jsx(Sy, {}), f]
  });
});
Cc.classes = Ty;
Cc.varsResolver = Ey;
Cc.displayName = "@mantine/core/CloseButton";
function Tb(i) {
  return P.Children.toArray(i).filter(Boolean);
}
var _y = { root: "m_4081bf90" };
const Eb = {
  preventGrowOverflow: !0,
  gap: "md",
  align: "center",
  justify: "flex-start",
  wrap: "wrap"
}, zy = (i, { grow: o, preventGrowOverflow: r, gap: f, align: d, justify: v, wrap: T }, { childWidth: _ }) => ({ root: {
  "--group-child-width": o && r ? _ : void 0,
  "--group-gap": Jv(f),
  "--group-align": d,
  "--group-justify": v,
  "--group-wrap": T
} }), Wr = Al((i) => {
  const o = Xt("Group", Eb, i), { classNames: r, className: f, style: d, styles: v, unstyled: T, children: _, gap: O, align: x, justify: R, wrap: h, grow: M, preventGrowOverflow: q, vars: B, variant: J, __size: V, mod: lt, attributes: F, ...et } = o, dt = Tb(_), nt = dt.length, ot = Jv(O ?? "md"), G = { childWidth: `calc(${100 / nt}% - (${ot} - ${ot} / ${nt}))` }, w = It({
    name: "Group",
    props: o,
    stylesCtx: G,
    className: f,
    style: d,
    classes: _y,
    classNames: r,
    styles: v,
    unstyled: T,
    attributes: F,
    vars: B,
    varsResolver: zy
  });
  return /* @__PURE__ */ H.jsx(Ut, {
    ...w("root"),
    variant: J,
    mod: [{ grow: M }, lt],
    size: V,
    ...et,
    children: dt
  });
});
Wr.classes = _y;
Wr.varsResolver = zy;
Wr.displayName = "@mantine/core/Group";
const Ny = P.createContext({ size: "sm" }), Oy = Al((i) => {
  const o = Xt("InputClearButton", null, i), { size: r, variant: f, vars: d, classNames: v, styles: T, ..._ } = o, O = P.use(Ny), { resolvedClassNames: x, resolvedStyles: R } = Cp({
    classNames: v,
    styles: T,
    props: o
  });
  return /* @__PURE__ */ H.jsx(Cc, {
    variant: f || "transparent",
    size: r || O?.size || "sm",
    classNames: x,
    styles: R,
    __staticSelector: "InputClearButton",
    style: {
      pointerEvents: "all",
      background: "var(--input-bg)",
      ..._.style
    },
    ..._
  });
});
Oy.displayName = "@mantine/core/InputClearButton";
const _b = {
  xs: 7,
  sm: 8,
  md: 10,
  lg: 12,
  xl: 15
};
function zb({ __clearable: i, __clearSection: o, rightSection: r, __defaultRightSection: f, size: d = "sm", __clearSectionMode: v = "both" }) {
  const T = i && o;
  return v === "rightSection" ? r === null ? null : r || f : v === "clear" ? r === null ? null : T || f : T && (r || f) ? /* @__PURE__ */ H.jsxs("div", {
    "data-combined-clear-section": !0,
    style: {
      display: "flex",
      gap: 2,
      alignItems: "center",
      paddingInlineEnd: _b[d]
    },
    children: [T, r || f]
  }) : r === null ? null : r || T || f;
}
const Bn = P.createContext({
  offsetBottom: !1,
  offsetTop: !1,
  describedBy: void 0,
  getStyles: null,
  inputId: void 0,
  labelId: void 0
});
var Cl = {
  wrapper: "m_6c018570",
  input: "m_8fb7ebe7",
  bottomSection: "m_93f4ed57",
  section: "m_82577fc2",
  placeholder: "m_88bacfd0",
  root: "m_46b77525",
  label: "m_8fdc1311",
  required: "m_78a94662",
  error: "m_8f816625",
  success: "m_9d9d40e0",
  description: "m_fe47ce59"
};
const Ay = (i, { size: o }) => ({ description: { "--input-description-size": o === void 0 ? void 0 : `calc(${Sl(o)} - ${U(2)})` } }), Xu = Al((i) => {
  const o = Xt("InputDescription", null, i), { classNames: r, className: f, style: d, styles: v, unstyled: T, vars: _, __staticSelector: O, __inheritStyles: x = !0, attributes: R, ...h } = Xt("InputDescription", null, o), M = P.use(Bn), q = It({
    name: ["InputWrapper", O],
    props: o,
    classes: Cl,
    className: f,
    style: d,
    classNames: r,
    styles: v,
    unstyled: T,
    attributes: R,
    rootSelector: "description",
    vars: _,
    varsResolver: Ay
  }), B = x && M?.getStyles || q;
  return /* @__PURE__ */ H.jsx(Ut, {
    component: "p",
    ...B("description", M?.getStyles ? {
      className: f,
      style: d
    } : void 0),
    ...h
  });
});
Xu.classes = Cl;
Xu.varsResolver = Ay;
Xu.displayName = "@mantine/core/InputDescription";
const Cy = (i, { size: o }) => ({ error: { "--input-error-size": o === void 0 ? void 0 : `calc(${Sl(o)} - ${U(2)})` } }), Lu = Al((i) => {
  const o = Xt("InputError", null, i), { classNames: r, className: f, style: d, styles: v, unstyled: T, vars: _, attributes: O, __staticSelector: x, __inheritStyles: R = !0, ...h } = o, M = It({
    name: ["InputWrapper", x],
    props: o,
    classes: Cl,
    className: f,
    style: d,
    classNames: r,
    styles: v,
    unstyled: T,
    attributes: O,
    rootSelector: "error",
    vars: _,
    varsResolver: Cy
  }), q = P.use(Bn), B = R && q?.getStyles || M;
  return /* @__PURE__ */ H.jsx(Ut, {
    component: "p",
    ...B("error", q?.getStyles ? {
      className: f,
      style: d
    } : void 0),
    ...h
  });
});
Lu.classes = Cl;
Lu.varsResolver = Cy;
Lu.displayName = "@mantine/core/InputError";
const Nb = { labelElement: "label" }, Ry = (i, { size: o }) => ({ label: {
  "--input-label-size": Sl(o),
  "--input-asterisk-color": void 0
} }), Qu = Al((i) => {
  const o = Xt("InputLabel", Nb, i), { classNames: r, className: f, style: d, styles: v, unstyled: T, vars: _, labelElement: O, required: x, htmlFor: R, onMouseDown: h, children: M, __staticSelector: q, mod: B, attributes: J, ...V } = o, lt = It({
    name: ["InputWrapper", q],
    props: o,
    classes: Cl,
    className: f,
    style: d,
    classNames: r,
    styles: v,
    unstyled: T,
    attributes: J,
    rootSelector: "label",
    vars: _,
    varsResolver: Ry
  }), F = P.use(Bn), et = F?.getStyles || lt, dt = V.component || O, nt = typeof dt != "string" || dt === "label";
  return /* @__PURE__ */ H.jsxs(Ut, {
    ...et("label", F?.getStyles ? {
      className: f,
      style: d
    } : void 0),
    component: O,
    htmlFor: nt ? R : void 0,
    mod: [{ required: x }, B],
    onMouseDown: (ot) => {
      h?.(ot), !ot.defaultPrevented && ot.detail > 1 && ot.preventDefault();
    },
    ...V,
    children: [M, x && /* @__PURE__ */ H.jsx("span", {
      ...et("required"),
      "aria-hidden": !0,
      children: " *"
    })]
  });
});
Qu.classes = Cl;
Qu.varsResolver = Ry;
Qu.displayName = "@mantine/core/InputLabel";
const Fr = Al((i) => {
  const o = Xt("InputPlaceholder", null, i), { classNames: r, className: f, style: d, styles: v, unstyled: T, vars: _, __staticSelector: O, error: x, mod: R, attributes: h, ...M } = o, q = It({
    name: ["InputPlaceholder", O],
    props: o,
    classes: Cl,
    className: f,
    style: d,
    classNames: r,
    styles: v,
    unstyled: T,
    attributes: h,
    rootSelector: "placeholder"
  });
  return /* @__PURE__ */ H.jsx(Ut, {
    ...q("placeholder"),
    mod: [{ error: !!x }, R],
    component: "span",
    ...M
  });
});
Fr.classes = Cl;
Fr.displayName = "@mantine/core/InputPlaceholder";
const My = (i, { size: o }) => ({ success: { "--input-success-size": o === void 0 ? void 0 : `calc(${Sl(o)} - ${U(2)})` } }), Zu = Al((i) => {
  const o = Xt("InputSuccess", null, i), { classNames: r, className: f, style: d, styles: v, unstyled: T, vars: _, attributes: O, __staticSelector: x, __inheritStyles: R = !0, ...h } = o, M = It({
    name: ["InputWrapper", x],
    props: o,
    classes: Cl,
    className: f,
    style: d,
    classNames: r,
    styles: v,
    unstyled: T,
    attributes: O,
    rootSelector: "success",
    vars: _,
    varsResolver: My
  }), q = P.use(Bn), B = R && q?.getStyles || M;
  return /* @__PURE__ */ H.jsx(Ut, {
    component: "p",
    ...B("success", q?.getStyles ? {
      className: f,
      style: d
    } : void 0),
    ...h
  });
});
Zu.classes = Cl;
Zu.varsResolver = My;
Zu.displayName = "@mantine/core/InputSuccess";
function Ob(i, { hasDescription: o, hasError: r }) {
  const f = i.findIndex((_) => _ === "input"), d = i.slice(0, f), v = i.slice(f + 1), T = o && d.includes("description") || r && d.includes("error");
  return {
    offsetBottom: o && v.includes("description") || r && v.includes("error"),
    offsetTop: T
  };
}
const Ab = {
  labelElement: "label",
  inputContainer: (i) => i,
  inputWrapperOrder: [
    "label",
    "description",
    "input",
    "error"
  ]
}, Dy = (i, { size: o }) => ({
  label: {
    "--input-label-size": Sl(o),
    "--input-asterisk-color": void 0
  },
  error: { "--input-error-size": o === void 0 ? void 0 : `calc(${Sl(o)} - ${U(2)})` },
  success: { "--input-success-size": o === void 0 ? void 0 : `calc(${Sl(o)} - ${U(2)})` },
  description: { "--input-description-size": o === void 0 ? void 0 : `calc(${Sl(o)} - ${U(2)})` }
}), Rc = Al((i) => {
  const o = Xt("InputWrapper", Ab, i), { classNames: r, className: f, style: d, styles: v, unstyled: T, vars: _, size: O, variant: x, __staticSelector: R, inputContainer: h, inputWrapperOrder: M, label: q, error: B, success: J, description: V, labelProps: lt, descriptionProps: F, errorProps: et, successProps: dt, labelElement: nt, children: ot, withAsterisk: G, id: w, required: xt, __stylesApiProps: Mt, mod: Zt, attributes: Et, ...Lt } = o, Wt = It({
    name: ["InputWrapper", R],
    props: Mt || o,
    classes: Cl,
    className: f,
    style: d,
    classNames: r,
    styles: v,
    unstyled: T,
    attributes: Et,
    vars: _,
    varsResolver: Dy
  }), _t = {
    size: O,
    variant: x,
    __staticSelector: R
  }, j = F1(w), I = typeof G == "boolean" ? G : xt, k = et?.id || `${j}-error`, pt = dt?.id || `${j}-success`, mt = F?.id || `${j}-description`, kt = j, al = !!B && typeof B != "boolean", nl = !!J && typeof J != "boolean" && !B, g = !!V, D = al && M.includes("error"), Z = nl && M.includes("error"), $ = g && M.includes("description"), ct = `${D ? k : ""} ${Z ? pt : ""} ${$ ? mt : ""}`, rt = ct.trim().length > 0 ? ct.trim() : void 0, st = lt?.id || `${j}-label`, L = q && /* @__PURE__ */ H.jsx(Qu, {
    labelElement: nt,
    id: st,
    htmlFor: kt,
    required: I,
    ..._t,
    ...lt,
    children: q
  }, "label"), W = g && /* @__PURE__ */ H.jsx(Xu, {
    ...F,
    ..._t,
    size: F?.size || _t.size,
    id: F?.id || mt,
    children: V
  }, "description"), yl = /* @__PURE__ */ H.jsx(P.Fragment, { children: h(ot) }, "input"), Rl = al && /* @__PURE__ */ P.createElement(Lu, {
    ...et,
    ..._t,
    size: et?.size || _t.size,
    key: "error",
    id: et?.id || k
  }, B), Xl = nl && /* @__PURE__ */ P.createElement(Zu, {
    ...dt,
    ..._t,
    size: dt?.size || _t.size,
    key: "success",
    id: dt?.id || pt
  }, J), ul = M.map((Bt) => {
    switch (Bt) {
      case "label":
        return L;
      case "input":
        return yl;
      case "description":
        return W;
      case "error":
        return Rl || Xl;
      default:
        return null;
    }
  });
  return /* @__PURE__ */ H.jsx(Bn, {
    value: {
      getStyles: Wt,
      describedBy: rt,
      inputId: kt,
      labelId: L && M.includes("label") ? st : void 0,
      ...Ob(M, {
        hasDescription: g,
        hasError: al || nl
      })
    },
    children: /* @__PURE__ */ H.jsx(Ut, {
      variant: x,
      size: O,
      mod: [{
        error: !!B,
        success: !!J && !B
      }, Zt],
      id: nt === "label" ? void 0 : w,
      ...Wt("root"),
      ...Lt,
      children: ul
    })
  });
});
Rc.classes = Cl;
Rc.varsResolver = Dy;
Rc.displayName = "@mantine/core/InputWrapper";
const Cb = {
  variant: "default",
  leftSectionPointerEvents: "none",
  rightSectionPointerEvents: "none",
  withAria: !0,
  withErrorStyles: !0,
  withSuccessStyles: !0,
  size: "sm",
  loading: !1,
  loadingPosition: "right"
}, Uy = (i, o, r) => ({ wrapper: {
  "--input-margin-top": r.offsetTop ? "calc(var(--mantine-spacing-xs) / 2)" : void 0,
  "--input-margin-bottom": r.offsetBottom ? "calc(var(--mantine-spacing-xs) / 2)" : void 0,
  "--input-height": vl(o.size, "input-height"),
  "--input-fz": Sl(o.size),
  "--input-radius": o.radius === void 0 ? void 0 : Ya(o.radius),
  "--input-left-section-width": o.leftSectionWidth !== void 0 ? U(o.leftSectionWidth) : void 0,
  "--input-right-section-width": o.rightSectionWidth !== void 0 ? U(o.rightSectionWidth) : void 0,
  "--input-padding-y": o.multiline ? vl(o.size, "input-padding-y") : void 0,
  "--input-left-section-pointer-events": o.leftSectionPointerEvents,
  "--input-right-section-pointer-events": o.rightSectionPointerEvents
} }), pe = Va((i) => {
  const o = Xt("Input", Cb, i), { classNames: r, className: f, style: d, styles: v, unstyled: T, required: _, __staticSelector: O, __stylesApiProps: x, size: R, wrapperProps: h, error: M, success: q, disabled: B, leftSection: J, leftSectionProps: V, leftSectionWidth: lt, rightSection: F, rightSectionProps: et, rightSectionWidth: dt, rightSectionPointerEvents: nt, leftSectionPointerEvents: ot, variant: G, vars: w, pointer: xt, multiline: Mt, radius: Zt, id: Et, withAria: Lt, withErrorStyles: Wt, withSuccessStyles: _t, mod: j, inputSize: I, attributes: k, __clearSection: pt, __clearable: mt, __clearSectionMode: kt, __defaultRightSection: al, loading: nl, loadingPosition: g, __bottomSection: D, __bottomSectionProps: Z, rootRef: $, dir: ct, ...rt } = o, { styleProps: st, rest: L } = ny(rt), W = P.use(Bn), yl = {
    offsetBottom: W?.offsetBottom,
    offsetTop: W?.offsetTop
  }, Rl = It({
    name: ["Input", O],
    props: x || o,
    classes: Cl,
    className: f,
    style: d,
    classNames: r,
    styles: v,
    unstyled: T,
    attributes: k,
    stylesCtx: yl,
    rootSelector: "wrapper",
    vars: w,
    varsResolver: Uy
  }), Xl = Lt ? {
    required: _,
    disabled: B,
    "aria-invalid": M ? !0 : void 0,
    "aria-describedby": W?.describedBy,
    id: W?.inputId || Et
  } : {}, ul = nl ? /* @__PURE__ */ H.jsx(Xa, { size: g === "left" ? "calc(var(--input-left-section-size) / 2)" : "calc(var(--input-right-section-size) / 2)" }) : null, Bt = nl && g === "left" ? ul : J, St = zb({
    __clearable: mt,
    __clearSection: pt,
    rightSection: nl && g === "right" ? ul : F,
    __defaultRightSection: al,
    size: R,
    __clearSectionMode: kt
  });
  return /* @__PURE__ */ H.jsx(Ny, {
    value: { size: R || "sm" },
    children: /* @__PURE__ */ H.jsxs(Ut, {
      ref: $,
      dir: ct,
      ...Rl("wrapper"),
      ...st,
      ...h,
      mod: [{
        error: !!M && Wt,
        success: !!q && !M && _t,
        pointer: xt,
        disabled: B,
        multiline: Mt,
        withRightSection: !!St,
        withLeftSection: !!Bt,
        withBottomSection: !!D
      }, j],
      variant: G,
      size: R,
      children: [
        Bt && /* @__PURE__ */ H.jsx("div", {
          ...V,
          "data-position": "left",
          ...Rl("section", {
            className: V?.className,
            style: V?.style
          }),
          children: Bt
        }),
        /* @__PURE__ */ H.jsx(Ut, {
          component: "input",
          ...L,
          ...Xl,
          required: _,
          mod: {
            disabled: B,
            error: !!M && Wt,
            success: !!q && !M && _t
          },
          variant: G,
          __size: I,
          ...Rl("input")
        }),
        D && /* @__PURE__ */ H.jsx("div", {
          ...Z,
          ...Rl("bottomSection", {
            className: Z?.className,
            style: Z?.style
          }),
          children: D
        }),
        St && /* @__PURE__ */ H.jsx("div", {
          ...et,
          "data-position": "right",
          ...Rl("section", {
            className: et?.className,
            style: et?.style
          }),
          children: St
        })
      ]
    })
  });
});
pe.classes = Cl;
pe.varsResolver = Uy;
pe.Wrapper = Rc;
pe.Label = Qu;
pe.Error = Lu;
pe.Success = Zu;
pe.Description = Xu;
pe.Placeholder = Fr;
pe.ClearButton = Oy;
pe.displayName = "@mantine/core/Input";
var xy = { root: "m_b6d8b162" };
function Rb(i) {
  if (i === "start") return "start";
  if (i === "end" || i) return "end";
}
const Mb = { inherit: !1 }, Hy = (i, { variant: o, lineClamp: r, gradient: f, size: d, textWrap: v }) => ({ root: {
  "--text-fz": Sl(d),
  "--text-lh": Q1(d),
  "--text-gradient": o === "gradient" ? Cr(f, i) : void 0,
  "--text-line-clamp": typeof r == "number" ? r.toString() : void 0,
  "--text-text-wrap": v
} }), Ir = Va((i) => {
  const o = Xt("Text", Mb, i), { lineClamp: r, truncate: f, inline: d, inherit: v, gradient: T, span: _, textWrap: O, __staticSelector: x, vars: R, className: h, style: M, classNames: q, styles: B, unstyled: J, variant: V, mod: lt, size: F, attributes: et, ...dt } = o, nt = It({
    name: ["Text", x],
    props: o,
    classes: xy,
    className: h,
    style: M,
    classNames: q,
    styles: B,
    unstyled: J,
    attributes: et,
    vars: R,
    varsResolver: Hy
  });
  return /* @__PURE__ */ H.jsx(Ut, {
    ...nt("root", { focusable: !0 }),
    component: _ ? "span" : "p",
    variant: V,
    mod: [{
      truncate: Rb(f),
      lineClamp: typeof r == "number",
      inline: d,
      inherit: v
    }, lt],
    size: F,
    ...dt
  });
});
Ir.classes = xy;
Ir.varsResolver = Hy;
Ir.displayName = "@mantine/core/Text";
var Yn = {
  root: "m_77c9d27d",
  inner: "m_80f1301b",
  label: "m_811560b9",
  section: "m_a74036a",
  loader: "m_a25b86ee",
  group: "m_80d6d844",
  groupSection: "m_70be2a01"
};
const Vv = { orientation: "horizontal" }, jy = (i, { borderWidth: o }) => ({ group: { "--button-border-width": U(o) } }), Mc = Al((i) => {
  const o = Xt("ButtonGroup", Vv, i), { className: r, style: f, classNames: d, styles: v, unstyled: T, orientation: _, vars: O, borderWidth: x, mod: R, attributes: h, ...M } = Xt("ButtonGroup", Vv, i), q = It({
    name: "ButtonGroup",
    props: o,
    classes: Yn,
    className: r,
    style: f,
    classNames: d,
    styles: v,
    unstyled: T,
    attributes: h,
    vars: O,
    varsResolver: jy,
    rootSelector: "group"
  });
  return /* @__PURE__ */ H.jsx(Ut, {
    ...q("group"),
    mod: [{ orientation: _ }, R],
    role: "group",
    ...M
  });
});
Mc.classes = Yn;
Mc.varsResolver = jy;
Mc.displayName = "@mantine/core/ButtonGroup";
const By = (i, { radius: o, color: r, gradient: f, variant: d, autoContrast: v, size: T }) => {
  const _ = i.variantColorResolver({
    color: r || i.primaryColor,
    theme: i,
    gradient: f,
    variant: d || "filled",
    autoContrast: v
  });
  return { groupSection: {
    "--section-height": vl(T, "section-height"),
    "--section-padding-x": vl(T, "section-padding-x"),
    "--section-fz": T?.includes("compact") ? Sl(T.replace("compact-", "")) : Sl(T),
    "--section-radius": o === void 0 ? void 0 : Ya(o),
    "--section-bg": r || d ? _.background : void 0,
    "--section-color": _.color,
    "--section-bd": r || d ? _.border : void 0
  } };
}, Dc = Al((i) => {
  const o = Xt("ButtonGroupSection", null, i), { className: r, style: f, classNames: d, styles: v, unstyled: T, vars: _, gradient: O, radius: x, autoContrast: R, attributes: h, ...M } = o, q = It({
    name: "ButtonGroupSection",
    props: o,
    classes: Yn,
    className: r,
    style: f,
    classNames: d,
    styles: v,
    unstyled: T,
    attributes: h,
    vars: _,
    varsResolver: By,
    rootSelector: "groupSection"
  });
  return /* @__PURE__ */ H.jsx(Ut, {
    ...q("groupSection"),
    ...M
  });
});
Dc.classes = Yn;
Dc.varsResolver = By;
Dc.displayName = "@mantine/core/ButtonGroupSection";
const Db = {
  in: {
    opacity: 1,
    transform: `translate(-50%, calc(-50% + ${U(1)}))`
  },
  out: {
    opacity: 0,
    transform: "translate(-50%, -200%)"
  },
  common: { transformOrigin: "center" },
  transitionProperty: "transform, opacity"
}, Yy = (i, { radius: o, color: r, gradient: f, variant: d, size: v, justify: T, autoContrast: _ }) => {
  const O = i.variantColorResolver({
    color: r || i.primaryColor,
    theme: i,
    gradient: f,
    variant: d || "filled",
    autoContrast: _
  });
  return { root: {
    "--button-justify": T,
    "--button-height": vl(v, "button-height"),
    "--button-padding-x": vl(v, "button-padding-x"),
    "--button-fz": v?.includes("compact") ? Sl(v.replace("compact-", "")) : Sl(v),
    "--button-radius": o === void 0 ? void 0 : Ya(o),
    "--button-bg": r || d ? O.background : void 0,
    "--button-hover": r || d ? O.hover : void 0,
    "--button-color": O.color,
    "--button-bd": r || d ? O.border : void 0,
    "--button-hover-color": r || d ? O.hoverColor : void 0
  } };
}, wu = Va((i) => {
  const o = Xt("Button", null, i), { style: r, vars: f, className: d, color: v, disabled: T, children: _, leftSection: O, rightSection: x, fullWidth: R, variant: h, radius: M, loading: q, loaderProps: B, gradient: J, classNames: V, styles: lt, unstyled: F, "data-disabled": et, autoContrast: dt, mod: nt, attributes: ot, ...G } = o, w = It({
    name: "Button",
    props: o,
    classes: Yn,
    className: d,
    style: r,
    classNames: V,
    styles: lt,
    unstyled: F,
    attributes: ot,
    vars: f,
    varsResolver: Yy
  }), xt = !!O, Mt = !!x;
  return /* @__PURE__ */ H.jsxs(Gu, {
    ...w("root", { active: !T && !q && !et }),
    unstyled: F,
    variant: h,
    disabled: T || q,
    mod: [{
      disabled: T || et,
      loading: q,
      block: R,
      "with-left-section": xt,
      "with-right-section": Mt
    }, nt],
    ...G,
    children: [typeof q == "boolean" && /* @__PURE__ */ H.jsx(Jr, {
      mounted: q,
      transition: Db,
      duration: 150,
      children: (Zt) => /* @__PURE__ */ H.jsx(Ut, {
        component: "span",
        ...w("loader", { style: Zt }),
        "aria-hidden": !0,
        children: /* @__PURE__ */ H.jsx(Xa, {
          color: "var(--button-color)",
          size: "calc(var(--button-height) / 1.8)",
          ...B
        })
      })
    }), /* @__PURE__ */ H.jsxs("span", {
      ...w("inner"),
      children: [
        O && /* @__PURE__ */ H.jsx(Ut, {
          component: "span",
          ...w("section"),
          mod: { position: "left" },
          children: O
        }),
        /* @__PURE__ */ H.jsx(Ut, {
          component: "span",
          mod: { loading: q },
          ...w("label"),
          children: _
        }),
        x && /* @__PURE__ */ H.jsx(Ut, {
          component: "span",
          ...w("section"),
          mod: { position: "right" },
          children: x
        })
      ]
    })]
  });
});
wu.classes = Yn;
wu.varsResolver = Yy;
wu.displayName = "@mantine/core/Button";
wu.Group = Mc;
wu.GroupSection = Dc;
var _r = { exports: {} }, Hu = {}, zr = { exports: {} }, Nr = {};
var Xv;
function Ub() {
  return Xv || (Xv = 1, (function(i) {
    function o(j, I) {
      var k = j.length;
      j.push(I);
      t: for (; 0 < k; ) {
        var pt = k - 1 >>> 1, mt = j[pt];
        if (0 < d(mt, I))
          j[pt] = I, j[k] = mt, k = pt;
        else break t;
      }
    }
    function r(j) {
      return j.length === 0 ? null : j[0];
    }
    function f(j) {
      if (j.length === 0) return null;
      var I = j[0], k = j.pop();
      if (k !== I) {
        j[0] = k;
        t: for (var pt = 0, mt = j.length, kt = mt >>> 1; pt < kt; ) {
          var al = 2 * (pt + 1) - 1, nl = j[al], g = al + 1, D = j[g];
          if (0 > d(nl, k))
            g < mt && 0 > d(D, nl) ? (j[pt] = D, j[g] = k, pt = g) : (j[pt] = nl, j[al] = k, pt = al);
          else if (g < mt && 0 > d(D, k))
            j[pt] = D, j[g] = k, pt = g;
          else break t;
        }
      }
      return I;
    }
    function d(j, I) {
      var k = j.sortIndex - I.sortIndex;
      return k !== 0 ? k : j.id - I.id;
    }
    if (i.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var v = performance;
      i.unstable_now = function() {
        return v.now();
      };
    } else {
      var T = Date, _ = T.now();
      i.unstable_now = function() {
        return T.now() - _;
      };
    }
    var O = [], x = [], R = 1, h = null, M = 3, q = !1, B = !1, J = !1, V = !1, lt = typeof setTimeout == "function" ? setTimeout : null, F = typeof clearTimeout == "function" ? clearTimeout : null, et = typeof setImmediate < "u" ? setImmediate : null;
    function dt(j) {
      for (var I = r(x); I !== null; ) {
        if (I.callback === null) f(x);
        else if (I.startTime <= j)
          f(x), I.sortIndex = I.expirationTime, o(O, I);
        else break;
        I = r(x);
      }
    }
    function nt(j) {
      if (J = !1, dt(j), !B)
        if (r(O) !== null)
          B = !0, ot || (ot = !0, Et());
        else {
          var I = r(x);
          I !== null && _t(nt, I.startTime - j);
        }
    }
    var ot = !1, G = -1, w = 5, xt = -1;
    function Mt() {
      return V ? !0 : !(i.unstable_now() - xt < w);
    }
    function Zt() {
      if (V = !1, ot) {
        var j = i.unstable_now();
        xt = j;
        var I = !0;
        try {
          t: {
            B = !1, J && (J = !1, F(G), G = -1), q = !0;
            var k = M;
            try {
              l: {
                for (dt(j), h = r(O); h !== null && !(h.expirationTime > j && Mt()); ) {
                  var pt = h.callback;
                  if (typeof pt == "function") {
                    h.callback = null, M = h.priorityLevel;
                    var mt = pt(
                      h.expirationTime <= j
                    );
                    if (j = i.unstable_now(), typeof mt == "function") {
                      h.callback = mt, dt(j), I = !0;
                      break l;
                    }
                    h === r(O) && f(O), dt(j);
                  } else f(O);
                  h = r(O);
                }
                if (h !== null) I = !0;
                else {
                  var kt = r(x);
                  kt !== null && _t(
                    nt,
                    kt.startTime - j
                  ), I = !1;
                }
              }
              break t;
            } finally {
              h = null, M = k, q = !1;
            }
            I = void 0;
          }
        } finally {
          I ? Et() : ot = !1;
        }
      }
    }
    var Et;
    if (typeof et == "function")
      Et = function() {
        et(Zt);
      };
    else if (typeof MessageChannel < "u") {
      var Lt = new MessageChannel(), Wt = Lt.port2;
      Lt.port1.onmessage = Zt, Et = function() {
        Wt.postMessage(null);
      };
    } else
      Et = function() {
        lt(Zt, 0);
      };
    function _t(j, I) {
      G = lt(function() {
        j(i.unstable_now());
      }, I);
    }
    i.unstable_IdlePriority = 5, i.unstable_ImmediatePriority = 1, i.unstable_LowPriority = 4, i.unstable_NormalPriority = 3, i.unstable_Profiling = null, i.unstable_UserBlockingPriority = 2, i.unstable_cancelCallback = function(j) {
      j.callback = null;
    }, i.unstable_forceFrameRate = function(j) {
      0 > j || 125 < j ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : w = 0 < j ? Math.floor(1e3 / j) : 5;
    }, i.unstable_getCurrentPriorityLevel = function() {
      return M;
    }, i.unstable_next = function(j) {
      switch (M) {
        case 1:
        case 2:
        case 3:
          var I = 3;
          break;
        default:
          I = M;
      }
      var k = M;
      M = I;
      try {
        return j();
      } finally {
        M = k;
      }
    }, i.unstable_requestPaint = function() {
      V = !0;
    }, i.unstable_runWithPriority = function(j, I) {
      switch (j) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          j = 3;
      }
      var k = M;
      M = j;
      try {
        return I();
      } finally {
        M = k;
      }
    }, i.unstable_scheduleCallback = function(j, I, k) {
      var pt = i.unstable_now();
      switch (typeof k == "object" && k !== null ? (k = k.delay, k = typeof k == "number" && 0 < k ? pt + k : pt) : k = pt, j) {
        case 1:
          var mt = -1;
          break;
        case 2:
          mt = 250;
          break;
        case 5:
          mt = 1073741823;
          break;
        case 4:
          mt = 1e4;
          break;
        default:
          mt = 5e3;
      }
      return mt = k + mt, j = {
        id: R++,
        callback: I,
        priorityLevel: j,
        startTime: k,
        expirationTime: mt,
        sortIndex: -1
      }, k > pt ? (j.sortIndex = k, o(x, j), r(O) === null && j === r(x) && (J ? (F(G), G = -1) : J = !0, _t(nt, k - pt))) : (j.sortIndex = mt, o(O, j), B || q || (B = !0, ot || (ot = !0, Et()))), j;
    }, i.unstable_shouldYield = Mt, i.unstable_wrapCallback = function(j) {
      var I = M;
      return function() {
        var k = M;
        M = I;
        try {
          return j.apply(this, arguments);
        } finally {
          M = k;
        }
      };
    };
  })(Nr)), Nr;
}
var Lv;
function xb() {
  return Lv || (Lv = 1, zr.exports = Ub()), zr.exports;
}
var Qv;
function Hb() {
  if (Qv) return Hu;
  Qv = 1;
  var i = xb(), o = Br(), r = Wv();
  function f(t) {
    var l = "https://react.dev/errors/" + t;
    if (1 < arguments.length) {
      l += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var e = 2; e < arguments.length; e++)
        l += "&args[]=" + encodeURIComponent(arguments[e]);
    }
    return "Minified React error #" + t + "; visit " + l + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function d(t) {
    return !(!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11);
  }
  function v(t) {
    for (var l = t, e = l; e && !e.alternate; )
      l = e, (l.flags & 4098) !== 0 && (t = l.return), e = l.return;
    for (; l.return; ) l = l.return;
    return l.tag === 3 ? t : null;
  }
  function T(t) {
    if (t.tag === 13) {
      var l = t.memoizedState;
      if (l === null && (t = t.alternate, t !== null && (l = t.memoizedState)), l !== null) return l.dehydrated;
    }
    return null;
  }
  function _(t) {
    if (t.tag === 31) {
      var l = t.memoizedState;
      if (l === null && (t = t.alternate, t !== null && (l = t.memoizedState)), l !== null) return l.dehydrated;
    }
    return null;
  }
  function O(t) {
    if (v(t) !== t)
      throw Error(f(188));
  }
  function x(t) {
    var l = t.alternate;
    if (!l) {
      if (l = v(t), l === null) throw Error(f(188));
      return l !== t ? null : t;
    }
    for (var e = t, a = l; ; ) {
      var n = e.return;
      if (n === null) break;
      var u = n.alternate;
      if (u === null) {
        if (a = n.return, a !== null) {
          e = a;
          continue;
        }
        break;
      }
      if (n.child === u.child) {
        for (u = n.child; u; ) {
          if (u === e) return O(n), t;
          if (u === a) return O(n), l;
          u = u.sibling;
        }
        throw Error(f(188));
      }
      if (e.return !== a.return) e = n, a = u;
      else {
        for (var c = !1, s = n.child; s; ) {
          if (s === e) {
            c = !0, e = n, a = u;
            break;
          }
          if (s === a) {
            c = !0, a = n, e = u;
            break;
          }
          s = s.sibling;
        }
        if (!c) {
          for (s = u.child; s; ) {
            if (s === e) {
              c = !0, e = u, a = n;
              break;
            }
            if (s === a) {
              c = !0, a = u, e = n;
              break;
            }
            s = s.sibling;
          }
          if (!c) throw Error(f(189));
        }
      }
      if (e.alternate !== a) throw Error(f(190));
    }
    if (e.tag !== 3) throw Error(f(188));
    return e.stateNode.current === e ? t : l;
  }
  function R(t) {
    var l = t.tag;
    if (l === 5 || l === 26 || l === 27 || l === 6) return t;
    for (t = t.child; t !== null; ) {
      if (l = R(t), l !== null) return l;
      t = t.sibling;
    }
    return null;
  }
  function h(t, l, e, a, n, u) {
    for (; t !== null; ) {
      if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && e(t, a, n, u) || (t.tag !== 22 || t.memoizedState === null) && (l || t.tag !== 5 && t.tag !== 27) && h(
        t.child,
        l,
        e,
        a,
        n,
        u
      ))
        return !0;
      t = t.sibling;
    }
    return !1;
  }
  function M(t) {
    for (t = t.return; t !== null; ) {
      if (t.tag === 3 || t.tag === 5 || t.tag === 27) return t;
      t = t.return;
    }
    return null;
  }
  function q(t) {
    var l = !1;
    for (t = t.return; t !== null && (t.tag === 4 && (l = !0), !(t.tag === 3 || t.tag === 5 || t.tag === 27)); )
      t = t.return;
    return l;
  }
  function B(t) {
    var l = [null, null], e = M(t);
    return e === null || J(
      l,
      t,
      e.child,
      { foundSelf: !1 }
    ), l;
  }
  function J(t, l, e, a) {
    for (; e !== null; ) {
      if (e === l) a.foundSelf = !0;
      else if (e.tag === 5 || e.tag === 27 || e.tag === 6) {
        if (a.foundSelf) return t[1] = e, !0;
        t[0] = e;
      } else if ((e.tag !== 22 || e.memoizedState === null) && J(
        t,
        l,
        e.child,
        a
      ))
        return !0;
      e = e.sibling;
    }
    return !1;
  }
  function V(t) {
    switch (t.tag) {
      case 5:
      case 27:
      case 6:
        return t.stateNode;
      case 3:
        return t.stateNode.containerInfo;
      default:
        throw Error(f(559));
    }
  }
  var lt = null, F = null;
  function et(t, l, e) {
    return t === e ? !0 : t === l ? (lt = t, !0) : !1;
  }
  function dt(t, l, e) {
    return t === e ? (F = t, !1) : t === l ? (F !== null && (lt = t), !0) : !1;
  }
  function nt(t) {
    if (t === null) return null;
    do
      t = t === null ? null : t.return;
    while (t && t.tag !== 5 && t.tag !== 27 && t.tag !== 3);
    return t || null;
  }
  function ot(t, l, e) {
    for (var a = 0, n = t; n; n = e(n)) a++;
    n = 0;
    for (var u = l; u; u = e(u)) n++;
    for (; 0 < a - n; ) t = e(t), a--;
    for (; 0 < n - a; ) l = e(l), n--;
    for (; a--; ) {
      if (t === l || l !== null && t === l.alternate)
        return t;
      t = e(t), l = e(l);
    }
    return null;
  }
  var G = Object.assign, w = /* @__PURE__ */ Symbol.for("react.element"), xt = /* @__PURE__ */ Symbol.for("react.transitional.element"), Mt = /* @__PURE__ */ Symbol.for("react.portal"), Zt = /* @__PURE__ */ Symbol.for("react.fragment"), Et = /* @__PURE__ */ Symbol.for("react.strict_mode"), Lt = /* @__PURE__ */ Symbol.for("react.profiler"), Wt = /* @__PURE__ */ Symbol.for("react.consumer"), _t = /* @__PURE__ */ Symbol.for("react.context"), j = /* @__PURE__ */ Symbol.for("react.forward_ref"), I = /* @__PURE__ */ Symbol.for("react.suspense"), k = /* @__PURE__ */ Symbol.for("react.suspense_list"), pt = /* @__PURE__ */ Symbol.for("react.memo"), mt = /* @__PURE__ */ Symbol.for("react.lazy"), kt = /* @__PURE__ */ Symbol.for("react.activity"), al = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), nl = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), g = /* @__PURE__ */ Symbol.for("react.view_transition"), D = /* @__PURE__ */ Symbol.for("react.recoverable"), Z = Symbol.iterator;
  function $(t) {
    return t === null || typeof t != "object" ? null : (t = Z && t[Z] || t["@@iterator"], typeof t == "function" ? t : null);
  }
  var ct = /* @__PURE__ */ Symbol.for("react.client.reference");
  function rt(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === ct ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case Zt:
        return "Fragment";
      case Lt:
        return "Profiler";
      case Et:
        return "StrictMode";
      case I:
        return "Suspense";
      case k:
        return "SuspenseList";
      case kt:
        return "Activity";
      case g:
        return "ViewTransition";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case Mt:
          return "Portal";
        case _t:
          return t.displayName || "Context";
        case Wt:
          return (t._context.displayName || "Context") + ".Consumer";
        case j:
          var l = t.render;
          return t = t.displayName, t || (t = l.displayName || l.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
        case pt:
          return l = t.displayName || null, l !== null ? l : rt(t.type) || "Memo";
        case mt:
          l = t._payload, t = t._init;
          try {
            return rt(t(l));
          } catch {
          }
      }
    return null;
  }
  var st = Array.isArray, L = o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, W = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, yl = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Rl = [], Xl = -1;
  function ul(t) {
    return { current: t };
  }
  function Bt(t) {
    0 > Xl || (t.current = Rl[Xl], Rl[Xl] = null, Xl--);
  }
  function St(t, l) {
    Xl++, Rl[Xl] = t.current, t.current = l;
  }
  var Ll = ul(null), ra = ul(null), ue = ul(null), La = ul(null);
  function Qa(t, l) {
    switch (St(ue, l), St(ra, t), St(Ll, null), l.nodeType) {
      case 9:
      case 11:
        t = (t = l.documentElement) && (t = t.namespaceURI) ? D0(t) : 0;
        break;
      default:
        if (t = l.tagName, l = l.namespaceURI)
          l = D0(l), t = U0(l, t);
        else
          switch (t) {
            case "svg":
              t = 1;
              break;
            case "math":
              t = 2;
              break;
            default:
              t = 0;
          }
    }
    Bt(Ll), St(Ll, t);
  }
  function je() {
    Bt(Ll), Bt(ra), Bt(ue);
  }
  function Uc(t) {
    var l = t.memoizedState;
    l !== null && (Dn._currentValue = l.memoizedState, St(La, t)), l = Ll.current;
    var e = U0(l, t.type);
    l !== e && (St(ra, t), St(Ll, e));
  }
  function $u(t) {
    ra.current === t && (Bt(Ll), Bt(ra)), La.current === t && (Bt(La), Dn._currentValue = yl);
  }
  var xc, kr;
  function Be(t) {
    if (xc === void 0)
      try {
        throw Error();
      } catch (e) {
        var l = e.stack.trim().match(/\n( *(at )?)/);
        xc = l && l[1] || "", kr = -1 < e.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + xc + t + kr;
  }
  var Hc = !1;
  function jc(t, l) {
    if (!t || Hc) return "";
    Hc = !0;
    var e = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (l) {
              var C = function() {
                throw Error();
              };
              if (Object.defineProperty(C.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(C, []);
                } catch (Y) {
                  var p = Y;
                }
                Reflect.construct(t, [], C);
              } else {
                try {
                  C.call();
                } catch (Y) {
                  p = Y;
                }
                C = !1;
                try {
                  var z = Object.getOwnPropertyDescriptor(
                    t.prototype,
                    "props"
                  );
                  Object.defineProperty(t.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), C = !0, new t();
                } finally {
                  C && (z !== void 0 ? Object.defineProperty(t.prototype, "props", z) : delete t.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (Y) {
                p = Y;
              }
              (C = t()) && typeof C.catch == "function" && C.catch(function() {
              });
            }
          } catch (Y) {
            if (Y && p && typeof Y.stack == "string")
              return [Y.stack, p.stack];
          }
          return [null, null];
        }
      };
      a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var n = Object.getOwnPropertyDescriptor(
        a.DetermineComponentFrameRoot,
        "name"
      );
      n && n.configurable && Object.defineProperty(
        a.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var u = a.DetermineComponentFrameRoot(), c = u[0], s = u[1];
      if (c && s) {
        var m = c.split(`
`), S = s.split(`
`);
        for (n = a = 0; a < m.length && !m[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; n < S.length && !S[n].includes(
          "DetermineComponentFrameRoot"
        ); )
          n++;
        if (a === m.length || n === S.length)
          for (a = m.length - 1, n = S.length - 1; 1 <= a && 0 <= n && m[a] !== S[n]; )
            n--;
        for (; 1 <= a && 0 <= n; a--, n--)
          if (m[a] !== S[n]) {
            if (a !== 1 || n !== 1)
              do
                if (a--, n--, 0 > n || m[a] !== S[n]) {
                  var N = `
` + m[a].replace(" at new ", " at ");
                  return t.displayName && N.includes("<anonymous>") && (N = N.replace("<anonymous>", t.displayName)), N;
                }
              while (1 <= a && 0 <= n);
            break;
          }
      }
    } finally {
      Hc = !1, Error.prepareStackTrace = e;
    }
    return (e = t ? t.displayName || t.name : "") ? Be(e) : "";
  }
  function Gy(t, l) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return Be(t.type);
      case 16:
        return Be("Lazy");
      case 13:
        return t.child !== l && l !== null ? Be("Suspense Fallback") : Be("Suspense");
      case 19:
        return Be("SuspenseList");
      case 0:
      case 15:
        return jc(t.type, !1);
      case 11:
        return jc(t.type.render, !1);
      case 1:
        return jc(t.type, !0);
      case 31:
        return Be("Activity");
      case 30:
        return Be("ViewTransition");
      default:
        return "";
    }
  }
  function Pr(t) {
    try {
      var l = "", e = null;
      do
        l += Gy(t, e), e = t, t = t.return;
      while (t);
      return l;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var Bc = Object.prototype.hasOwnProperty, Yc = i.unstable_scheduleCallback, qc = i.unstable_cancelCallback, Vy = i.unstable_shouldYield, Xy = i.unstable_requestPaint, Ml = i.unstable_now, Ly = i.unstable_getCurrentPriorityLevel, ts = i.unstable_ImmediatePriority, ls = i.unstable_UserBlockingPriority, Ku = i.unstable_NormalPriority, Qy = i.unstable_LowPriority, es = i.unstable_IdlePriority, Zy = i.log, wy = i.unstable_setDisableYieldValue, qn = null, Dl = null;
  function Ye(t) {
    if (typeof Zy == "function" && wy(t), Dl && typeof Dl.setStrictMode == "function")
      try {
        Dl.setStrictMode(qn, t);
      } catch {
      }
  }
  var Ul = Math.clz32 ? Math.clz32 : Jy, $y = Math.log, Ky = Math.LN2;
  function Jy(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - ($y(t) / Ky | 0) | 0;
  }
  var Ju = 256, Wu = 262144, Fu = 4194304;
  function sa(t) {
    var l = t & 42;
    if (l !== 0) return l;
    switch (t & -t) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
        return t & -t;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return t & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return t;
    }
  }
  function Iu(t, l, e) {
    var a = t.pendingLanes;
    if (a === 0) return 0;
    var n = 0, u = t.suspendedLanes, c = t.pingedLanes;
    t = t.warmLanes;
    var s = a & 134217727;
    return s !== 0 ? (a = s & ~u, a !== 0 ? n = sa(a) : (c &= s, c !== 0 ? n = sa(c) : e || (e = s & ~t, e !== 0 && (n = sa(e))))) : (s = a & ~u, s !== 0 ? n = sa(s) : c !== 0 ? n = sa(c) : e || (e = a & ~t, e !== 0 && (n = sa(e)))), n === 0 ? 0 : l !== 0 && l !== n && (l & u) === 0 && (u = n & -n, e = l & -l, u >= e || u === 32 && (e & 4194048) !== 0) ? l : n;
  }
  function Gn(t, l) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & l) === 0;
  }
  function as(t, l) {
    (l & 8) !== 0 && (l |= l & 32);
    var e = t.entangledLanes;
    if (e !== 0)
      for (t = t.entanglements, e &= l; 0 < e; ) {
        var a = 31 - Ul(e), n = 1 << a;
        l |= t[a], e &= ~n;
      }
    return l;
  }
  function Wy(t, l) {
    switch (t) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return l + 250;
      case 16:
      case 32:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return l + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function ns() {
    var t = Fu;
    return Fu <<= 1, (Fu & 62914560) === 0 && (Fu = 4194304), t;
  }
  function Gc(t) {
    for (var l = [], e = 0; 31 > e; e++) l.push(t);
    return l;
  }
  function Vn(t, l) {
    t.pendingLanes |= l, l !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
  }
  function Fy(t, l, e, a, n, u) {
    var c = t.pendingLanes;
    t.pendingLanes = e, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= e, t.entangledLanes &= e, t.errorRecoveryDisabledLanes &= e, t.shellSuspendCounter = 0;
    var s = t.entanglements, m = t.expirationTimes, S = t.hiddenUpdates;
    for (e = c & ~e; 0 < e; ) {
      var N = 31 - Ul(e), C = 1 << N;
      s[N] = 0, m[N] = -1;
      var p = S[N];
      if (p !== null)
        for (S[N] = null, N = 0; N < p.length; N++) {
          var z = p[N];
          z !== null && (z.lane &= -536870913);
        }
      e &= ~C;
    }
    a !== 0 && us(t, a, 0), u !== 0 && n === 0 && t.tag !== 0 && (t.suspendedLanes |= u & ~(c & ~l));
  }
  function us(t, l, e) {
    t.pendingLanes |= l, t.suspendedLanes &= ~l;
    var a = 31 - Ul(l);
    t.entangledLanes |= l, t.entanglements[a] = t.entanglements[a] | 1073741824 | e & 261930;
  }
  function is(t, l) {
    var e = t.entangledLanes |= l;
    for (t = t.entanglements; e; ) {
      var a = 31 - Ul(e), n = 1 << a;
      n & l | t[a] & l && (t[a] |= l), e &= ~n;
    }
  }
  function cs(t, l) {
    var e = l & -l;
    return e = (e & 42) !== 0 ? 1 : Vc(e), (e & (t.suspendedLanes | l)) !== 0 ? 0 : e;
  }
  function Vc(t) {
    switch (t) {
      case 2:
        t = 1;
        break;
      case 8:
        t = 4;
        break;
      case 32:
        t = 16;
        break;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        t = 128;
        break;
      case 268435456:
        t = 134217728;
        break;
      default:
        t = 0;
    }
    return t;
  }
  function Xc(t) {
    return t &= -t, 2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function fs() {
    var t = W.p;
    return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : yv(t.type));
  }
  function os(t, l) {
    var e = W.p;
    try {
      return W.p = t, l();
    } finally {
      W.p = e;
    }
  }
  var be = Math.random().toString(36).slice(2), il = "__reactFiber$" + be, Tl = "__reactProps$" + be, Za = "__reactContainer$" + be, rs = "__reactEvents$" + be, Iy = "__reactListeners$" + be, ky = "__reactHandles$" + be, ss = "__reactResources$" + be, Xn = "__reactMarker$" + be, ku = "__reactLoad$" + be;
  function Pu(t) {
    delete t[il], delete t[Tl], delete t[Iy], delete t[ky];
  }
  function da(t) {
    var l;
    if (l = t[il]) return l;
    for (var e = t.parentNode; e; ) {
      if (l = e[Za] || e[il]) {
        if (e = l.alternate, l.child !== null || e !== null && e.child !== null)
          for (t = W0(t); t !== null; ) {
            if (e = t[il]) return e;
            t = W0(t);
          }
        return l;
      }
      t = e, e = t.parentNode;
    }
    return null;
  }
  function wa(t) {
    if (t = t[il] || t[Za]) {
      var l = t.tag;
      if (l === 5 || l === 6 || l === 13 || l === 31 || l === 26 || l === 27 || l === 3)
        return t;
    }
    return null;
  }
  function Ln(t) {
    var l = t.tag;
    if (l === 5 || l === 26 || l === 27 || l === 6) return t.stateNode;
    throw Error(f(33));
  }
  function $a(t) {
    var l = t[ss];
    return l || (l = t[ss] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), l;
  }
  function Pt(t) {
    t[Xn] = !0;
  }
  function ds(t) {
    t[ku] = void 0;
  }
  var ms = /* @__PURE__ */ new Set(), vs = {};
  function ma(t, l) {
    Ka(t, l), Ka(t + "Capture", l);
  }
  function Ka(t, l) {
    for (vs[t] = l, t = 0; t < l.length; t++)
      ms.add(l[t]);
  }
  var Py = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), ys = {}, gs = {};
  function tg(t) {
    return Bc.call(gs, t) ? !0 : Bc.call(ys, t) ? !1 : Py.test(t) ? gs[t] = !0 : (ys[t] = !0, !1);
  }
  var Tt = !1;
  function hs() {
    var t = Tt;
    return Tt = !1, t;
  }
  function ti(t, l, e) {
    if (tg(l))
      if (e === null) t.removeAttribute(l);
      else {
        switch (typeof e) {
          case "undefined":
          case "function":
          case "symbol":
            t.removeAttribute(l);
            return;
          case "boolean":
            var a = l.toLowerCase().slice(0, 5);
            if (a !== "data-" && a !== "aria-") {
              t.removeAttribute(l);
              return;
            }
        }
        t.setAttribute(l, e);
      }
  }
  function li(t, l, e) {
    if (e === null) t.removeAttribute(l);
    else {
      switch (typeof e) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(l);
          return;
      }
      t.setAttribute(l, e);
    }
  }
  function Se(t, l, e, a) {
    if (a === null) t.removeAttribute(e);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(e);
          return;
      }
      t.setAttributeNS(l, e, a);
    }
  }
  function xl(t) {
    switch (typeof t) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return t;
      case "object":
        return t;
      default:
        return "";
    }
  }
  function ps(t) {
    var l = t.type;
    return (t = t.nodeName) && t.toLowerCase() === "input" && (l === "checkbox" || l === "radio");
  }
  function lg(t, l, e) {
    var a = Object.getOwnPropertyDescriptor(
      t.constructor.prototype,
      l
    );
    if (!t.hasOwnProperty(l) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var n = a.get, u = a.set;
      return Object.defineProperty(t, l, {
        configurable: !0,
        get: function() {
          return n.call(this);
        },
        set: function(c) {
          e = "" + c, u.call(this, c);
        }
      }), Object.defineProperty(t, l, {
        enumerable: a.enumerable
      }), {
        getValue: function() {
          return e;
        },
        setValue: function(c) {
          e = "" + c;
        },
        stopTracking: function() {
          t._valueTracker = null, delete t[l];
        }
      };
    }
  }
  function Lc(t) {
    if (!t._valueTracker) {
      var l = ps(t) ? "checked" : "value";
      t._valueTracker = lg(
        t,
        l,
        "" + t[l]
      );
    }
  }
  function bs(t) {
    if (!t) return !1;
    var l = t._valueTracker;
    if (!l) return !0;
    var e = l.getValue(), a = "";
    return t && (a = ps(t) ? t.checked ? "true" : "false" : t.value), t = a, t !== e ? (l.setValue(t), !0) : !1;
  }
  var eg = /[\n"\\]/g;
  function Ql(t) {
    return t.replace(
      eg,
      function(l) {
        return "\\" + l.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Qc(t, l, e, a, n, u, c, s) {
    t.name = "", c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" ? t.type = c : t.removeAttribute("type"), l != null ? c === "number" ? (l === 0 && t.value === "" || t.value != l) && (t.value = "" + xl(l)) : t.value !== "" + xl(l) && (t.value = "" + xl(l)) : c !== "submit" && c !== "reset" || t.removeAttribute("value"), l != null ? c === "number" && t.value == l ? Zc(t, xl(t.value)) : Zc(t, xl(l)) : e != null ? Zc(t, xl(e)) : a != null && t.removeAttribute("value"), n == null && u != null && (t.defaultChecked = !!u), n != null && (t.checked = n && typeof n != "function" && typeof n != "symbol"), s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? t.name = "" + xl(s) : t.removeAttribute("name");
  }
  function Ss(t, l, e, a, n, u, c, s) {
    if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (t.type = u), l != null || e != null) {
      if (!(u !== "submit" && u !== "reset" || l != null)) {
        Lc(t);
        return;
      }
      e = e != null ? "" + xl(e) : "", l = l != null ? "" + xl(l) : e, s || l === t.value || (t.value = l), t.defaultValue = l;
    }
    a = a ?? n, a = typeof a != "function" && typeof a != "symbol" && !!a, t.checked = s ? t.checked : !!a, t.defaultChecked = !!a, c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" && (t.name = c), Lc(t);
  }
  function Zc(t, l) {
    t.defaultValue !== "" + l && (t.defaultValue = "" + l);
  }
  function Ja(t, l, e, a) {
    if (t = t.options, l) {
      l = {};
      for (var n = 0; n < e.length; n++)
        l["$" + e[n]] = !0;
      for (e = 0; e < t.length; e++)
        n = l.hasOwnProperty("$" + t[e].value), t[e].selected !== n && (t[e].selected = n), n && a && (t[e].defaultSelected = !0);
    } else {
      for (e = "" + xl(e), l = null, n = 0; n < t.length; n++) {
        if (t[n].value === e) {
          t[n].selected = !0, a && (t[n].defaultSelected = !0);
          return;
        }
        l !== null || t[n].disabled || (l = t[n]);
      }
      l !== null && (l.selected = !0);
    }
  }
  function Ts(t, l, e) {
    if (l != null && (l = "" + xl(l), l !== t.value && (t.value = l), e == null)) {
      t.defaultValue !== l && (t.defaultValue = l);
      return;
    }
    t.defaultValue = e != null ? "" + xl(e) : "";
  }
  function Es(t, l, e, a) {
    if (l == null) {
      if (a != null) {
        if (e != null) throw Error(f(92));
        if (st(a)) {
          if (1 < a.length) throw Error(f(93));
          a = a[0];
        }
        e = a;
      }
      e == null && (e = ""), l = e;
    }
    e = xl(l), t.defaultValue = e, a = t.textContent, a === e && a !== "" && a !== null && (t.value = a), Lc(t);
  }
  function Wa(t, l) {
    if (l) {
      var e = t.firstChild;
      if (e && e === t.lastChild && e.nodeType === 3) {
        e.nodeValue = l;
        return;
      }
    }
    t.textContent = l;
  }
  var ag = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function _s(t, l, e) {
    var a = l.indexOf("--") === 0;
    e == null || typeof e == "boolean" || e === "" ? a ? t.setProperty(l, "") : l === "float" ? t.cssFloat = "" : t[l] = "" : a ? t.setProperty(l, e) : typeof e != "number" || e === 0 || ag.has(l) ? l === "float" ? t.cssFloat = e : t[l] = ("" + e).trim() : t[l] = e + "px";
  }
  function zs(t, l, e) {
    if (l != null && typeof l != "object")
      throw Error(f(62));
    if (t = t.style, e != null) {
      for (var a in e)
        !e.hasOwnProperty(a) || l != null && l.hasOwnProperty(a) || (a.indexOf("--") === 0 ? t.setProperty(a, "") : a === "float" ? t.cssFloat = "" : t[a] = "", Tt = !0);
      for (var n in l)
        a = l[n], l.hasOwnProperty(n) && e[n] !== a && (_s(t, n, a), Tt = !0);
    } else
      for (var u in l)
        l.hasOwnProperty(u) && _s(t, u, l[u]);
  }
  function wc(t) {
    if (t.indexOf("-") === -1) return !1;
    switch (t) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var ng = /* @__PURE__ */ new Map([
    ["acceptCharset", "accept-charset"],
    ["htmlFor", "for"],
    ["httpEquiv", "http-equiv"],
    ["crossOrigin", "crossorigin"],
    ["accentHeight", "accent-height"],
    ["alignmentBaseline", "alignment-baseline"],
    ["arabicForm", "arabic-form"],
    ["baselineShift", "baseline-shift"],
    ["capHeight", "cap-height"],
    ["clipPath", "clip-path"],
    ["clipRule", "clip-rule"],
    ["colorInterpolation", "color-interpolation"],
    ["colorInterpolationFilters", "color-interpolation-filters"],
    ["colorProfile", "color-profile"],
    ["colorRendering", "color-rendering"],
    ["dominantBaseline", "dominant-baseline"],
    ["enableBackground", "enable-background"],
    ["fillOpacity", "fill-opacity"],
    ["fillRule", "fill-rule"],
    ["floodColor", "flood-color"],
    ["floodOpacity", "flood-opacity"],
    ["fontFamily", "font-family"],
    ["fontSize", "font-size"],
    ["fontSizeAdjust", "font-size-adjust"],
    ["fontStretch", "font-stretch"],
    ["fontStyle", "font-style"],
    ["fontVariant", "font-variant"],
    ["fontWeight", "font-weight"],
    ["glyphName", "glyph-name"],
    ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
    ["glyphOrientationVertical", "glyph-orientation-vertical"],
    ["horizAdvX", "horiz-adv-x"],
    ["horizOriginX", "horiz-origin-x"],
    ["imageRendering", "image-rendering"],
    ["letterSpacing", "letter-spacing"],
    ["lightingColor", "lighting-color"],
    ["markerEnd", "marker-end"],
    ["markerMid", "marker-mid"],
    ["markerStart", "marker-start"],
    ["maskType", "mask-type"],
    ["overlinePosition", "overline-position"],
    ["overlineThickness", "overline-thickness"],
    ["paintOrder", "paint-order"],
    ["panose-1", "panose-1"],
    ["pointerEvents", "pointer-events"],
    ["renderingIntent", "rendering-intent"],
    ["shapeRendering", "shape-rendering"],
    ["stopColor", "stop-color"],
    ["stopOpacity", "stop-opacity"],
    ["strikethroughPosition", "strikethrough-position"],
    ["strikethroughThickness", "strikethrough-thickness"],
    ["strokeDasharray", "stroke-dasharray"],
    ["strokeDashoffset", "stroke-dashoffset"],
    ["strokeLinecap", "stroke-linecap"],
    ["strokeLinejoin", "stroke-linejoin"],
    ["strokeMiterlimit", "stroke-miterlimit"],
    ["strokeOpacity", "stroke-opacity"],
    ["strokeWidth", "stroke-width"],
    ["textAnchor", "text-anchor"],
    ["textDecoration", "text-decoration"],
    ["textRendering", "text-rendering"],
    ["transformOrigin", "transform-origin"],
    ["underlinePosition", "underline-position"],
    ["underlineThickness", "underline-thickness"],
    ["unicodeBidi", "unicode-bidi"],
    ["unicodeRange", "unicode-range"],
    ["unitsPerEm", "units-per-em"],
    ["vAlphabetic", "v-alphabetic"],
    ["vHanging", "v-hanging"],
    ["vIdeographic", "v-ideographic"],
    ["vMathematical", "v-mathematical"],
    ["vectorEffect", "vector-effect"],
    ["vertAdvY", "vert-adv-y"],
    ["vertOriginX", "vert-origin-x"],
    ["vertOriginY", "vert-origin-y"],
    ["wordSpacing", "word-spacing"],
    ["writingMode", "writing-mode"],
    ["xmlnsXlink", "xmlns:xlink"],
    ["xHeight", "x-height"]
  ]), ug = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function ei(t) {
    return ug.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
  }
  function ie() {
  }
  var $c = null;
  function Kc(t) {
    return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
  }
  var Fa = null, Ia = null;
  function Ns(t) {
    var l = wa(t);
    if (l && (t = l.stateNode)) {
      var e = t[Tl] || null;
      t: switch (t = l.stateNode, l.type) {
        case "input":
          if (Qc(
            t,
            e.value,
            e.defaultValue,
            e.defaultValue,
            e.checked,
            e.defaultChecked,
            e.type,
            e.name
          ), l = e.name, e.type === "radio" && l != null) {
            for (e = t; e.parentNode; ) e = e.parentNode;
            for (e = e.querySelectorAll(
              'input[name="' + Ql(
                "" + l
              ) + '"][type="radio"]'
            ), l = 0; l < e.length; l++) {
              var a = e[l];
              if (a !== t && a.form === t.form) {
                var n = a[Tl] || null;
                if (!n) throw Error(f(90));
                Qc(
                  a,
                  n.value,
                  n.defaultValue,
                  n.defaultValue,
                  n.checked,
                  n.defaultChecked,
                  n.type,
                  n.name
                );
              }
            }
            for (l = 0; l < e.length; l++)
              a = e[l], a.form === t.form && bs(a);
          }
          break t;
        case "textarea":
          Ts(t, e.value, e.defaultValue);
          break t;
        case "select":
          l = e.value, l != null && Ja(t, !!e.multiple, l, !1);
      }
    }
  }
  var Jc = !1;
  function Os(t, l, e) {
    if (Jc) return t(l, e);
    Jc = !0;
    try {
      var a = t(l);
      return a;
    } finally {
      if (Jc = !1, (Fa !== null || Ia !== null) && (ec(), Fa && (l = Fa, t = Ia, Ia = Fa = null, Ns(l), t)))
        for (l = 0; l < t.length; l++) Ns(t[l]);
    }
  }
  function Qn(t, l) {
    var e = t.stateNode;
    if (e === null) return null;
    var a = e[Tl] || null;
    if (a === null) return null;
    e = a[l];
    t: switch (l) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (a = !a.disabled) || (t = t.type, a = !(t === "button" || t === "input" || t === "select" || t === "textarea")), t = !a;
        break t;
      default:
        t = !1;
    }
    if (t) return null;
    if (e && typeof e != "function")
      throw Error(
        f(231, l, typeof e)
      );
    return e;
  }
  var Te = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Wc = !1;
  if (Te)
    try {
      var Zn = {};
      Object.defineProperty(Zn, "passive", {
        get: function() {
          Wc = !0;
        }
      }), window.addEventListener("test", Zn, Zn), window.removeEventListener("test", Zn, Zn);
    } catch {
      Wc = !1;
    }
  var qe = null, Fc = null, ai = null;
  function As() {
    if (ai) return ai;
    var t, l = Fc, e = l.length, a, n = "value" in qe ? qe.value : qe.textContent, u = n.length;
    for (t = 0; t < e && l[t] === n[t]; t++) ;
    var c = e - t;
    for (a = 1; a <= c && l[e - a] === n[u - a]; a++) ;
    return ai = n.slice(t, 1 < a ? 1 - a : void 0);
  }
  function ni(t) {
    var l = t.keyCode;
    return "charCode" in t ? (t = t.charCode, t === 0 && l === 13 && (t = 13)) : t = l, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0;
  }
  function ui() {
    return !0;
  }
  function Cs() {
    return !1;
  }
  function gl(t) {
    function l(e, a, n, u, c) {
      this._reactName = e, this._targetInst = n, this.type = a, this.nativeEvent = u, this.target = c, this.currentTarget = null;
      for (var s in t)
        t.hasOwnProperty(s) && (e = t[s], this[s] = e ? e(u) : u[s]);
      return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? ui : Cs, this.isPropagationStopped = Cs, this;
    }
    return G(l.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var e = this.nativeEvent;
        e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = ui);
      },
      stopPropagation: function() {
        var e = this.nativeEvent;
        e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = ui);
      },
      persist: function() {
      },
      isPersistent: ui
    }), l;
  }
  var Ge = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(t) {
      return t.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, ii = gl(Ge), wn = G({}, Ge, { view: 0, detail: 0 }), ig = gl(wn), Ic, kc, $n, ci = G({}, wn, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: tf,
    button: 0,
    buttons: 0,
    relatedTarget: function(t) {
      return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget;
    },
    movementX: function(t) {
      return "movementX" in t ? t.movementX : (t !== $n && ($n && t.type === "mousemove" ? (Ic = t.screenX - $n.screenX, kc = t.screenY - $n.screenY) : kc = Ic = 0, $n = t), Ic);
    },
    movementY: function(t) {
      return "movementY" in t ? t.movementY : kc;
    }
  }), Rs = gl(ci), cg = G({}, ci, { dataTransfer: 0 }), fg = gl(cg), og = G({}, wn, { relatedTarget: 0 }), Pc = gl(og), rg = G({}, Ge, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), sg = gl(rg), dg = G({}, Ge, {
    clipboardData: function(t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }), mg = gl(dg), vg = G({}, Ge, { data: 0 }), Ms = gl(vg), yg = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
  }, gg = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
  }, hg = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function pg(t) {
    var l = this.nativeEvent;
    return l.getModifierState ? l.getModifierState(t) : (t = hg[t]) ? !!l[t] : !1;
  }
  function tf() {
    return pg;
  }
  var bg = G({}, wn, {
    key: function(t) {
      if (t.key) {
        var l = yg[t.key] || t.key;
        if (l !== "Unidentified") return l;
      }
      return t.type === "keypress" ? (t = ni(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? gg[t.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: tf,
    charCode: function(t) {
      return t.type === "keypress" ? ni(t) : 0;
    },
    keyCode: function(t) {
      return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    },
    which: function(t) {
      return t.type === "keypress" ? ni(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    }
  }), Sg = gl(bg), Tg = G({}, ci, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0
  }), Ds = gl(Tg), Eg = G({}, Ge, { submitter: 0 }), _g = gl(Eg), zg = G({}, wn, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: tf
  }), Ng = gl(zg), Og = G({}, Ge, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Ag = gl(Og), Cg = G({}, ci, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Rg = gl(Cg), Mg = G({}, Ge, {
    newState: 0,
    oldState: 0,
    source: 0
  }), Dg = gl(Mg), Ug = [9, 13, 27, 32], lf = Te && "CompositionEvent" in window, Kn = null;
  Te && "documentMode" in document && (Kn = document.documentMode);
  var xg = Te && "TextEvent" in window && !Kn, Us = Te && (!lf || Kn && 8 < Kn && 11 >= Kn), xs = " ", Hs = !1;
  function js(t, l) {
    switch (t) {
      case "keyup":
        return Ug.indexOf(l.keyCode) !== -1;
      case "keydown":
        return l.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function Bs(t) {
    return t = t.detail, typeof t == "object" && "data" in t ? t.data : null;
  }
  var ka = !1;
  function Hg(t, l) {
    switch (t) {
      case "compositionend":
        return Bs(l);
      case "keypress":
        return l.which !== 32 ? null : (Hs = !0, xs);
      case "textInput":
        return t = l.data, t === xs && Hs ? null : t;
      default:
        return null;
    }
  }
  function jg(t, l) {
    if (ka)
      return t === "compositionend" || !lf && js(t, l) ? (t = As(), ai = Fc = qe = null, ka = !1, t) : null;
    switch (t) {
      case "paste":
        return null;
      case "keypress":
        if (!(l.ctrlKey || l.altKey || l.metaKey) || l.ctrlKey && l.altKey) {
          if (l.char && 1 < l.char.length)
            return l.char;
          if (l.which) return String.fromCharCode(l.which);
        }
        return null;
      case "compositionend":
        return Us && l.locale !== "ko" ? null : l.data;
      default:
        return null;
    }
  }
  var Bg = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0
  };
  function Ys(t) {
    var l = t && t.nodeName && t.nodeName.toLowerCase();
    return l === "input" ? !!Bg[t.type] : l === "textarea";
  }
  function qs(t, l, e, a) {
    Fa ? Ia ? Ia.push(a) : Ia = [a] : Fa = a, l = fc(l, "onChange"), 0 < l.length && (e = new ii(
      "onChange",
      "change",
      null,
      e,
      a
    ), t.push({ event: e, listeners: l }));
  }
  var Jn = null, Wn = null;
  function Yg(t) {
    N0(t, 0);
  }
  function fi(t) {
    var l = Ln(t);
    if (bs(l)) return t;
  }
  function Gs(t, l) {
    if (t === "change") return l;
  }
  var Vs = !1;
  if (Te) {
    var ef;
    if (Te) {
      var af = "oninput" in document;
      if (!af) {
        var Xs = document.createElement("div");
        Xs.setAttribute("oninput", "return;"), af = typeof Xs.oninput == "function";
      }
      ef = af;
    } else ef = !1;
    Vs = ef && (!document.documentMode || 9 < document.documentMode);
  }
  function Ls() {
    Jn && (Jn.detachEvent("onpropertychange", Qs), Wn = Jn = null);
  }
  function Qs(t) {
    if (t.propertyName === "value" && fi(Wn)) {
      var l = [];
      qs(
        l,
        Wn,
        t,
        Kc(t)
      ), Os(Yg, l);
    }
  }
  function qg(t, l, e) {
    t === "focusin" ? (Ls(), Jn = l, Wn = e, Jn.attachEvent("onpropertychange", Qs)) : t === "focusout" && Ls();
  }
  function Gg(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return fi(Wn);
  }
  function Vg(t, l) {
    if (t === "click") return fi(l);
  }
  function Xg(t, l) {
    if (t === "input" || t === "change")
      return fi(l);
  }
  function Lg(t, l) {
    return t === l && (t !== 0 || 1 / t === 1 / l) || t !== t && l !== l;
  }
  var Hl = typeof Object.is == "function" ? Object.is : Lg;
  function Fn(t, l) {
    if (Hl(t, l)) return !0;
    if (typeof t != "object" || t === null || typeof l != "object" || l === null)
      return !1;
    var e = Object.keys(t), a = Object.keys(l);
    if (e.length !== a.length) return !1;
    for (a = 0; a < e.length; a++) {
      var n = e[a];
      if (!Bc.call(l, n) || !Hl(t[n], l[n]))
        return !1;
    }
    return !0;
  }
  function nf(t) {
    if (t = t || (typeof document < "u" ? document : void 0), typeof t > "u") return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  function Zs(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function ws(t, l) {
    var e = Zs(t);
    t = 0;
    for (var a; e; ) {
      if (e.nodeType === 3) {
        if (a = t + e.textContent.length, t <= l && a >= l)
          return { node: e, offset: l - t };
        t = a;
      }
      t: {
        for (; e; ) {
          if (e.nextSibling) {
            e = e.nextSibling;
            break t;
          }
          e = e.parentNode;
        }
        e = void 0;
      }
      e = Zs(e);
    }
  }
  function $s(t, l) {
    return t && l ? t === l ? !0 : t && t.nodeType === 3 ? !1 : l && l.nodeType === 3 ? $s(t, l.parentNode) : "contains" in t ? t.contains(l) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(l) & 16) : !1 : !1;
  }
  function Ks(t) {
    t = t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null ? t.ownerDocument.defaultView : window;
    for (var l = nf(t.document); l instanceof t.HTMLIFrameElement; ) {
      try {
        var e = typeof l.contentWindow.location.href == "string";
      } catch {
        e = !1;
      }
      if (e) t = l.contentWindow;
      else break;
      l = nf(t.document);
    }
    return l;
  }
  function uf(t) {
    var l = t && t.nodeName && t.nodeName.toLowerCase();
    return l && (l === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || l === "textarea" || t.contentEditable === "true");
  }
  var Qg = Te && "documentMode" in document && 11 >= document.documentMode, Pa = null, cf = null, In = null, ff = !1;
  function Js(t, l, e) {
    var a = e.window === e ? e.document : e.nodeType === 9 ? e : e.ownerDocument;
    ff || Pa == null || Pa !== nf(a) || (a = Pa, "selectionStart" in a && uf(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), In && Fn(In, a) || (In = a, a = fc(cf, "onSelect"), 0 < a.length && (l = new ii(
      "onSelect",
      "select",
      null,
      l,
      e
    ), t.push({ event: l, listeners: a }), l.target = Pa)));
  }
  function va(t, l) {
    var e = {};
    return e[t.toLowerCase()] = l.toLowerCase(), e["Webkit" + t] = "webkit" + l, e["Moz" + t] = "moz" + l, e;
  }
  var tn = {
    animationend: va("Animation", "AnimationEnd"),
    animationiteration: va("Animation", "AnimationIteration"),
    animationstart: va("Animation", "AnimationStart"),
    transitionrun: va("Transition", "TransitionRun"),
    transitionstart: va("Transition", "TransitionStart"),
    transitioncancel: va("Transition", "TransitionCancel"),
    transitionend: va("Transition", "TransitionEnd")
  }, of = {}, Ws = {};
  Te && (Ws = document.createElement("div").style, "AnimationEvent" in window || (delete tn.animationend.animation, delete tn.animationiteration.animation, delete tn.animationstart.animation), "TransitionEvent" in window || delete tn.transitionend.transition);
  function ya(t) {
    if (of[t]) return of[t];
    if (!tn[t]) return t;
    var l = tn[t], e;
    for (e in l)
      if (l.hasOwnProperty(e) && e in Ws)
        return of[t] = l[e];
    return t;
  }
  var Fs = ya("animationend"), Is = ya("animationiteration"), ks = ya("animationstart"), Zg = ya("transitionrun"), wg = ya("transitionstart"), $g = ya("transitioncancel"), Ps = ya("transitionend"), td = /* @__PURE__ */ new Map(), rf = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  rf.push("scrollEnd");
  function kl(t, l) {
    td.set(t, l), ma(l, [t]);
  }
  var Kg = 0;
  function Ee(t, l) {
    if (t.name != null && t.name !== "auto") return t.name;
    if (l.autoName !== null) return l.autoName;
    t = ee.identifierPrefix;
    var e = Kg++;
    return t = "_" + t + "t_" + e.toString(32) + "_", l.autoName = t;
  }
  function ld(t) {
    if (t == null || typeof t == "string")
      return t;
    var l = null, e = Tn;
    if (e !== null)
      for (var a = 0; a < e.length; a++) {
        var n = t[e[a]];
        if (n != null) {
          if (n === "none") return "none";
          l = l == null ? n : l + (" " + n);
        }
      }
    return l ?? t.default;
  }
  function _e(t, l) {
    return t = ld(t), l = ld(l), l == null ? t === "auto" ? null : t : l === "auto" ? null : l;
  }
  var oi = typeof reportError == "function" ? reportError : function(t) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var l = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof t == "object" && t !== null && typeof t.message == "string" ? String(t.message) : String(t),
        error: t
      });
      if (!window.dispatchEvent(l)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", t);
      return;
    }
    console.error(t);
  }, Zl = [], ln = 0, sf = 0;
  function ri() {
    for (var t = ln, l = sf = ln = 0; l < t; ) {
      var e = Zl[l];
      Zl[l++] = null;
      var a = Zl[l];
      Zl[l++] = null;
      var n = Zl[l];
      Zl[l++] = null;
      var u = Zl[l];
      if (Zl[l++] = null, a !== null && n !== null) {
        var c = a.pending;
        c === null ? n.next = n : (n.next = c.next, c.next = n), a.pending = n;
      }
      u !== 0 && ed(e, n, u);
    }
  }
  function si(t, l, e, a) {
    Zl[ln++] = t, Zl[ln++] = l, Zl[ln++] = e, Zl[ln++] = a, sf |= a, t.lanes |= a, t = t.alternate, t !== null && (t.lanes |= a);
  }
  function df(t, l, e, a) {
    return si(t, l, e, a), di(t);
  }
  function ga(t, l) {
    return si(t, null, null, l), di(t);
  }
  function ed(t, l, e) {
    t.lanes |= e;
    var a = t.alternate;
    a !== null && (a.lanes |= e);
    for (var n = !1, u = t.return; u !== null; )
      u.childLanes |= e, a = u.alternate, a !== null && (a.childLanes |= e), u.tag === 22 && (t = u.stateNode, t === null || t._visibility & 1 || (n = !0)), t = u, u = u.return;
    return t.tag === 3 ? (u = t.stateNode, n && l !== null && (n = 31 - Ul(e), t = u.hiddenUpdates, a = t[n], a === null ? t[n] = [l] : a.push(l), l.lane = e | 536870912), u) : null;
  }
  function di(t) {
    if (50 < bu)
      throw bu = 0, lc = null, Error(f(185));
    for (var l = t.return; l !== null; )
      t = l, l = t.return;
    return t.tag === 3 ? t.stateNode : null;
  }
  var en = {};
  function Jg(t, l, e, a) {
    this.tag = t, this.key = e, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = l, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function El(t, l, e, a) {
    return new Jg(t, l, e, a);
  }
  function mf(t) {
    return t = t.prototype, !(!t || !t.isReactComponent);
  }
  function ze(t, l) {
    var e = t.alternate;
    return e === null ? (e = El(
      t.tag,
      l,
      t.key,
      t.mode
    ), e.elementType = t.elementType, e.type = t.type, e.stateNode = t.stateNode, e.alternate = t, t.alternate = e) : (e.pendingProps = l, e.type = t.type, e.flags = 0, e.subtreeFlags = 0, e.deletions = null), e.flags = t.flags & 1206910976, e.childLanes = t.childLanes, e.lanes = t.lanes, e.child = t.child, e.memoizedProps = t.memoizedProps, e.memoizedState = t.memoizedState, e.updateQueue = t.updateQueue, l = t.dependencies, e.dependencies = l === null ? null : { lanes: l.lanes, firstContext: l.firstContext }, e.sibling = t.sibling, e.index = t.index, e.ref = t.ref, e.refCleanup = t.refCleanup, e;
  }
  function ad(t, l) {
    t.flags &= 1206910978;
    var e = t.alternate;
    return e === null ? (t.childLanes = 0, t.lanes = l, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = e.childLanes, t.lanes = e.lanes, t.child = e.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = e.memoizedProps, t.memoizedState = e.memoizedState, t.updateQueue = e.updateQueue, t.type = e.type, l = e.dependencies, t.dependencies = l === null ? null : {
      lanes: l.lanes,
      firstContext: l.firstContext
    }), t;
  }
  function mi(t, l, e, a, n, u) {
    var c = 0;
    if (a = t, typeof a == "function") mf(a) && (c = 1);
    else if (typeof a == "string")
      c = E1(
        t,
        e,
        Ll.current
      ) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else
      t: switch (a) {
        case kt:
          return t = El(31, e, l, n), t.elementType = kt, t.lanes = u, t;
        case Zt:
          return ha(e.children, n, u, l);
        case Et:
          c = 8, n |= 24;
          break;
        case Lt:
          return t = El(12, e, l, n | 2), t.elementType = Lt, t.lanes = u, t;
        case I:
          return t = El(13, e, l, n), t.elementType = I, t.lanes = u, t;
        case k:
          return t = El(19, e, l, n), t.elementType = k, t.lanes = u, t;
        case al:
        case g:
          return t = n | 32, t = El(30, e, l, t), t.elementType = g, t.lanes = u, t.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, t;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case _t:
                c = 10;
                break t;
              case Wt:
                c = 9;
                break t;
              case j:
                c = 11;
                break t;
              case pt:
                c = 14;
                break t;
              case mt:
                c = 16, a = null;
                break t;
            }
          c = 29, e = Error(
            f(130, t === null ? "null" : typeof t, "")
          ), a = null;
      }
    return l = El(c, e, l, n), l.elementType = t, l.type = a, l.lanes = u, l;
  }
  function ha(t, l, e, a) {
    return t = El(7, t, a, l), t.lanes = e, t;
  }
  function vf(t, l, e) {
    return t = El(6, t, null, l), t.lanes = e, t;
  }
  function nd(t) {
    var l = El(18, null, null, 0);
    return l.stateNode = t, l;
  }
  function yf(t, l, e) {
    return l = El(
      4,
      t.children !== null ? t.children : [],
      t.key,
      l
    ), l.lanes = e, l.stateNode = {
      containerInfo: t.containerInfo,
      pendingChildren: null,
      implementation: t.implementation
    }, l;
  }
  var ud = /* @__PURE__ */ new WeakMap();
  function wl(t, l) {
    if (typeof t == "object" && t !== null) {
      var e = ud.get(t);
      return e !== void 0 ? e : (l = {
        value: t,
        source: l,
        stack: Pr(l)
      }, ud.set(t, l), l);
    }
    return {
      value: t,
      source: l,
      stack: Pr(l)
    };
  }
  var an = [], nn = 0, vi = null, kn = 0, $l = [], Kl = 0, Ve = null, ce = 1, fe = "";
  function Ne(t, l) {
    an[nn++] = kn, an[nn++] = vi, vi = t, kn = l;
  }
  function id(t, l, e) {
    $l[Kl++] = ce, $l[Kl++] = fe, $l[Kl++] = Ve, Ve = t;
    var a = ce;
    t = fe;
    var n = 32 - Ul(a) - 1;
    a &= ~(1 << n), e += 1;
    var u = 32 - Ul(l) + n;
    if (30 < u) {
      var c = n - n % 5;
      u = (a & (1 << c) - 1).toString(32), a >>= c, n -= c, ce = 1 << 32 - Ul(l) + n | e << n | a, fe = u + t;
    } else
      ce = 1 << u | e << n | a, fe = t;
  }
  function yi(t) {
    t.return !== null && (Ne(t, 1), id(t, 1, 0));
  }
  function gf(t) {
    for (; t === vi; )
      vi = an[--nn], an[nn] = null, kn = an[--nn], an[nn] = null;
    for (; t === Ve; )
      Ve = $l[--Kl], $l[Kl] = null, fe = $l[--Kl], $l[Kl] = null, ce = $l[--Kl], $l[Kl] = null;
  }
  function cd(t, l) {
    $l[Kl++] = ce, $l[Kl++] = fe, $l[Kl++] = Ve, ce = l.id, fe = l.overflow, Ve = t;
  }
  var tl = null, Ht = null, ft = !1, Xe = null, Jl = !1, hf = Error(f(519));
  function Le(t) {
    var l = Error(
      f(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Pn(wl(l, t)), hf;
  }
  function fd(t) {
    var l = t.stateNode, e = t.type, a = t.memoizedProps;
    switch (l[il] = t, l[Tl] = a, e) {
      case "dialog":
        yt("cancel", l), yt("close", l);
        break;
      case "iframe":
      case "object":
      case "embed":
        yt("load", l);
        break;
      case "video":
      case "audio":
        for (e = 0; e < Tu.length; e++)
          yt(Tu[e], l);
        break;
      case "source":
        yt("error", l);
        break;
      case "img":
      case "image":
      case "link":
        yt("error", l), yt("load", l);
        break;
      case "details":
        yt("toggle", l);
        break;
      case "input":
        yt("invalid", l), Ss(
          l,
          a.value,
          a.defaultValue,
          a.checked,
          a.defaultChecked,
          a.type,
          a.name,
          !0
        );
        break;
      case "select":
        yt("invalid", l);
        break;
      case "textarea":
        yt("invalid", l), Es(l, a.value, a.defaultValue, a.children);
    }
    e = a.children, typeof e != "string" && typeof e != "number" && typeof e != "bigint" || l.textContent === "" + e || a.suppressHydrationWarning === !0 || R0(l.textContent, e) ? (a.popover != null && (yt("beforetoggle", l), yt("toggle", l)), a.onScroll != null && yt("scroll", l), a.onScrollEnd != null && yt("scrollend", l), a.onClick != null && (l.onclick = ie), l = !0) : l = !1, l || Le(t, !0);
  }
  function gi(t) {
    for (tl = t.return; tl; )
      switch (tl.tag) {
        case 5:
        case 31:
        case 13:
          Jl = !1;
          return;
        case 27:
        case 3:
          Jl = !0;
          return;
        default:
          tl = tl.return;
      }
  }
  function un(t) {
    if (t !== tl) return !1;
    if (!ft) return gi(t), ft = !0, !1;
    var l = t.tag, e;
    if ((e = l !== 3 && l !== 27) && ((e = l === 5) && (e = t.type, e = !(e !== "form" && e !== "button") || Jo(t.type, t.memoizedProps)), e = !e), e && Ht && Le(t), gi(t), l === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(f(317));
      Ht = J0(t);
    } else if (l === 31) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(f(317));
      Ht = J0(t);
    } else
      l === 27 ? (l = Ht, na(t.type) ? (t = ar, ar = null, Ht = t) : Ht = l) : Ht = tl ? Fl(t.stateNode.nextSibling) : null;
    return !0;
  }
  function pa() {
    Ht = tl = null, ft = !1;
  }
  function pf() {
    var t = Xe;
    return t !== null && (Nl === null ? Nl = t : Nl.push.apply(
      Nl,
      t
    ), Xe = null), t;
  }
  function Pn(t) {
    Xe === null ? Xe = [t] : Xe.push(t);
  }
  var bf = ul(null), ba = null, Oe = null;
  function Qe(t, l, e) {
    St(bf, l._currentValue), l._currentValue = e;
  }
  function Ae(t) {
    t._currentValue = bf.current, Bt(bf);
  }
  function hi(t, l, e) {
    for (; t !== null; ) {
      var a = t.alternate;
      if ((t.childLanes & l) !== l ? (t.childLanes |= l, a !== null && (a.childLanes |= l)) : a !== null && (a.childLanes & l) !== l && (a.childLanes |= l), t === e) break;
      t = t.return;
    }
  }
  function Sf(t, l, e, a) {
    var n = t.child;
    for (n !== null && (n.return = t); n !== null; ) {
      var u = n.dependencies;
      if (u !== null) {
        var c = n.child;
        u = u.firstContext;
        t: for (; u !== null; ) {
          var s = u;
          u = n;
          for (var m = 0; m < l.length; m++)
            if (s.context === l[m]) {
              u.lanes |= e, s = u.alternate, s !== null && (s.lanes |= e), hi(
                u.return,
                e,
                t
              ), a || (c = null);
              break t;
            }
          u = s.next;
        }
      } else if (n.tag === 18) {
        if (c = n.return, c === null) throw Error(f(341));
        c.lanes |= e, u = c.alternate, u !== null && (u.lanes |= e), hi(c, e, t), c = null;
      } else
        n.tag === 13 && n.memoizedState !== null && n.memoizedState.dehydrated === null ? (n.lanes |= e, c = n.alternate, c !== null && (c.lanes |= e), hi(
          n.return,
          e,
          t
        ), c = n.child, c = c !== null ? c.sibling : null) : c = n.child;
      if (c !== null) c.return = n;
      else
        for (c = n; c !== null; ) {
          if (c === t) {
            c = null;
            break;
          }
          if (n = c.sibling, n !== null) {
            n.return = c.return, c = n;
            break;
          }
          c = c.return;
        }
      n = c;
    }
  }
  function Sa(t, l, e, a) {
    t = null;
    for (var n = l, u = !1; n !== null; ) {
      if (!u) {
        if ((n.flags & 524288) !== 0) u = !0;
        else if ((n.flags & 262144) !== 0) break;
      }
      if (n.tag === 10) {
        var c = n.alternate;
        if (c === null) throw Error(f(387));
        if (c = c.memoizedProps, c !== null) {
          var s = n.type;
          Hl(n.pendingProps.value, c.value) || (t !== null ? t.push(s) : t = [s]);
        }
      } else if (n === La.current) {
        if (c = n.alternate, c === null) throw Error(f(387));
        c.memoizedState.memoizedState !== n.memoizedState.memoizedState && (t !== null ? t.push(Dn) : t = [Dn]);
      }
      n = n.return;
    }
    return t !== null && Sf(
      l,
      t,
      e,
      a
    ), l.flags |= 262144, t !== null;
  }
  function pi(t) {
    for (t = t.firstContext; t !== null; ) {
      if (!Hl(
        t.context._currentValue,
        t.memoizedValue
      ))
        return !0;
      t = t.next;
    }
    return !1;
  }
  function Ta(t) {
    ba = t, Oe = null, t = t.dependencies, t !== null && (t.firstContext = null);
  }
  function cl(t) {
    return od(ba, t);
  }
  function bi(t, l) {
    return ba === null && Ta(t), od(t, l);
  }
  function od(t, l) {
    var e = l._currentValue;
    if (l = { context: l, memoizedValue: e, next: null }, Oe === null) {
      if (t === null) throw Error(f(308));
      Oe = l, t.dependencies = { lanes: 0, firstContext: l }, t.flags |= 524288;
    } else Oe = Oe.next = l;
    return e;
  }
  var Wg = typeof AbortController < "u" ? AbortController : function() {
    var t = [], l = this.signal = {
      aborted: !1,
      addEventListener: function(e, a) {
        t.push(a);
      }
    };
    this.abort = function() {
      l.aborted = !0, t.forEach(function(e) {
        return e();
      });
    };
  }, Fg = i.unstable_scheduleCallback, Ig = i.unstable_NormalPriority, wt = {
    $$typeof: _t,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Tf() {
    return {
      controller: new Wg(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function tu(t) {
    t.refCount--, t.refCount === 0 && Fg(Ig, function() {
      t.controller.abort();
    });
  }
  function rd(t, l) {
    if ((t.pendingLanes & 4194048) !== 0) {
      var e = t.transitionTypes;
      for (e === null && (e = t.transitionTypes = []), t = 0; t < l.length; t++) {
        var a = l[t];
        e.indexOf(a) === -1 && e.push(a);
      }
    }
  }
  var lu = null;
  function kg(t) {
    var l = t.transitionTypes;
    return t.transitionTypes = null, l;
  }
  var eu = null, Ef = 0, Ea = 0, cn = null;
  function Pg(t, l) {
    if (eu === null) {
      var e = eu = [];
      Ef = 0, Ea = Go(), cn = {
        status: "pending",
        value: void 0,
        then: function(a) {
          e.push(a);
        }
      };
    }
    return Ef++, l.then(sd, sd), l;
  }
  function sd() {
    if (--Ef === 0 && (lu = null, eu !== null)) {
      cn !== null && (cn.status = "fulfilled");
      var t = eu;
      eu = null, Ea = 0, cn = null;
      for (var l = 0; l < t.length; l++) (0, t[l])();
    }
  }
  function th(t, l) {
    var e = [], a = {
      status: "pending",
      value: null,
      reason: null,
      then: function(n) {
        e.push(n);
      }
    };
    return t.then(
      function() {
        a.status = "fulfilled", a.value = l;
        for (var n = 0; n < e.length; n++) (0, e[n])(l);
      },
      function(n) {
        for (a.status = "rejected", a.reason = n, n = 0; n < e.length; n++)
          (0, e[n])(void 0);
      }
    ), a;
  }
  var dd = L.S;
  L.S = function(t, l) {
    if (n0 = Ml(), typeof l == "object" && l !== null && typeof l.then == "function" && Pg(t, l), lu !== null)
      for (var e = Nn; e !== null; )
        rd(e, lu), e = e.next;
    if (e = t.types, e !== null) {
      for (var a = Nn; a !== null; )
        rd(a, e), a = a.next;
      if (Ea !== 0) {
        a = lu, a === null && (a = lu = []);
        for (var n = 0; n < e.length; n++) {
          var u = e[n];
          a.indexOf(u) === -1 && a.push(u);
        }
      }
    }
    dd !== null && dd(t, l);
  };
  var _a = ul(null);
  function _f() {
    var t = _a.current;
    return t !== null ? t : Dt.pooledCache;
  }
  function Si(t, l) {
    l === null ? St(_a, _a.current) : St(_a, l.pool);
  }
  function md() {
    var t = _f();
    return t === null ? null : { parent: wt._currentValue, pool: t };
  }
  var fn = Error(f(460)), zf = Error(f(474)), Ti = Error(f(542)), Ei = { then: function() {
  } };
  function vd(t) {
    return t = t.status, t === "fulfilled" || t === "rejected";
  }
  function yd(t, l, e) {
    switch (e = t[e], e === void 0 ? t.push(l) : e !== l && (l.then(ie, ie), l = e), l.status) {
      case "fulfilled":
        return l.value;
      case "rejected":
        throw t = l.reason, hd(t), t === void 0 && !("reason" in l) ? Error(f(600)) : t;
      default:
        if (typeof l.status == "string") l.then(ie, ie);
        else {
          if (t = Dt, t !== null && 100 < t.shellSuspendCounter)
            throw Error(f(482));
          t = l, t.status = "pending", t.then(
            function(a) {
              if (l.status === "pending") {
                var n = l;
                n.status = "fulfilled", n.value = a;
              }
            },
            function(a) {
              if (l.status === "pending") {
                var n = l;
                n.status = "rejected", n.reason = a;
              }
            }
          );
        }
        switch (l.status) {
          case "fulfilled":
            return l.value;
          case "rejected":
            throw t = l.reason, hd(t), t;
        }
        throw Na = l, fn;
    }
  }
  function za(t) {
    try {
      var l = t._init;
      return l(t._payload);
    } catch (e) {
      throw e !== null && typeof e == "object" && typeof e.then == "function" ? (Na = e, fn) : e;
    }
  }
  var Na = null;
  function gd() {
    if (Na === null) throw Error(f(459));
    var t = Na;
    return Na = null, t;
  }
  function hd(t) {
    if (t === fn || t === Ti)
      throw Error(f(483));
  }
  var on = null, au = 0;
  function _i(t) {
    var l = au;
    return au += 1, on === null && (on = []), yd(on, t, l);
  }
  function Ze(t, l) {
    l = l.props.ref, t.ref = l !== void 0 ? l : null;
  }
  function zi(t, l) {
    throw l.$$typeof === w ? Error(f(525)) : (t = Object.prototype.toString.call(l), Error(
      f(
        31,
        t === "[object Object]" ? "object with keys {" + Object.keys(l).join(", ") + "}" : t
      )
    ));
  }
  function pd(t) {
    function l(b, y) {
      if (t) {
        var E = b.deletions;
        E === null ? (b.deletions = [y], b.flags |= 16) : E.push(y);
      }
    }
    function e(b, y) {
      if (!t) return null;
      for (; y !== null; )
        l(b, y), y = y.sibling;
      return null;
    }
    function a(b) {
      for (var y = /* @__PURE__ */ new Map(); b !== null; )
        b.key === null ? y.set(b.index, b) : y.set(b.key, b), b = b.sibling;
      return y;
    }
    function n(b, y) {
      return b = ze(b, y), b.index = 0, b.sibling = null, b;
    }
    function u(b, y, E) {
      return b.index = E, t ? (E = b.alternate, E !== null ? (E = E.index, E < y ? (b.flags |= 2, y) : E) : (b.flags |= 134217730, y)) : (b.flags |= 1048576, y);
    }
    function c(b) {
      return t && b.alternate === null && (b.flags |= 134217730), b;
    }
    function s(b, y, E, A) {
      return y === null || y.tag !== 6 ? (y = vf(E, b.mode, A), y.return = b, y) : (y = n(y, E), y.return = b, y);
    }
    function m(b, y, E, A) {
      var X = E.type;
      return X === Zt ? (b = N(
        b,
        y,
        E.props.children,
        A,
        E.key
      ), Ze(b, E), b) : y !== null && (y.elementType === X || typeof X == "object" && X !== null && X.$$typeof === mt && za(X) === y.type) ? (y = n(y, E.props), Ze(y, E), y.return = b, y) : (y = mi(
        E.type,
        E.key,
        E.props,
        null,
        b.mode,
        A
      ), Ze(y, E), y.return = b, y);
    }
    function S(b, y, E, A) {
      return y === null || y.tag !== 4 || y.stateNode.containerInfo !== E.containerInfo || y.stateNode.implementation !== E.implementation ? (y = yf(E, b.mode, A), y.return = b, y) : (y = n(y, E.children || []), y.return = b, y);
    }
    function N(b, y, E, A, X) {
      return y === null || y.tag !== 7 ? (y = ha(
        E,
        b.mode,
        A,
        X
      ), y.return = b, y) : (y = n(y, E), y.return = b, y);
    }
    function C(b, y, E) {
      if (typeof y == "string" && y !== "" || typeof y == "number" || typeof y == "bigint")
        return y = vf(
          "" + y,
          b.mode,
          E
        ), y.return = b, y;
      if (typeof y == "object" && y !== null) {
        switch (y.$$typeof) {
          case xt:
            return E = mi(
              y.type,
              y.key,
              y.props,
              null,
              b.mode,
              E
            ), Ze(E, y), E.return = b, E;
          case Mt:
            return y = yf(
              y,
              b.mode,
              E
            ), y.return = b, y;
          case mt:
            return y = za(y), C(b, y, E);
        }
        if (st(y) || $(y))
          return y = ha(
            y,
            b.mode,
            E,
            null
          ), y.return = b, y;
        if (typeof y.then == "function")
          return C(b, _i(y), E);
        if (y.$$typeof === _t)
          return C(
            b,
            bi(b, y),
            E
          );
        zi(b, y);
      }
      return null;
    }
    function p(b, y, E, A) {
      var X = y !== null ? y.key : null;
      if (typeof E == "string" && E !== "" || typeof E == "number" || typeof E == "bigint")
        return X !== null ? null : s(b, y, "" + E, A);
      if (typeof E == "object" && E !== null) {
        switch (E.$$typeof) {
          case xt:
            return E.key === X ? m(b, y, E, A) : null;
          case Mt:
            return E.key === X ? S(b, y, E, A) : null;
          case mt:
            return E = za(E), p(b, y, E, A);
        }
        if (st(E) || $(E))
          return X !== null ? null : N(b, y, E, A, null);
        if (typeof E.then == "function")
          return p(
            b,
            y,
            _i(E),
            A
          );
        if (E.$$typeof === _t)
          return p(
            b,
            y,
            bi(b, E),
            A
          );
        zi(b, E);
      }
      return null;
    }
    function z(b, y, E, A, X) {
      if (typeof A == "string" && A !== "" || typeof A == "number" || typeof A == "bigint")
        return b = b.get(E) || null, s(y, b, "" + A, X);
      if (typeof A == "object" && A !== null) {
        switch (A.$$typeof) {
          case xt:
            return b = b.get(
              A.key === null ? E : A.key
            ) || null, m(y, b, A, X);
          case Mt:
            return b = b.get(
              A.key === null ? E : A.key
            ) || null, S(y, b, A, X);
          case mt:
            return A = za(A), z(
              b,
              y,
              E,
              A,
              X
            );
        }
        if (st(A) || $(A))
          return b = b.get(E) || null, N(y, b, A, X, null);
        if (typeof A.then == "function")
          return z(
            b,
            y,
            E,
            _i(A),
            X
          );
        if (A.$$typeof === _t)
          return z(
            b,
            y,
            E,
            bi(y, A),
            X
          );
        zi(y, A);
      }
      return null;
    }
    function Y(b, y, E, A) {
      for (var X = null, ht = null, K = y, tt = y = 0, Jt = null; K !== null && tt < E.length; tt++) {
        K.index > tt ? (Jt = K, K = null) : Jt = K.sibling;
        var bt = p(
          b,
          K,
          E[tt],
          A
        );
        if (bt === null) {
          K === null && (K = Jt);
          break;
        }
        t && K && bt.alternate === null && l(b, K), y = u(bt, y, tt), ht === null ? X = bt : ht.sibling = bt, ht = bt, K = Jt;
      }
      if (tt === E.length)
        return e(b, K), ft && Ne(b, tt), X;
      if (K === null) {
        for (; tt < E.length; tt++)
          K = C(b, E[tt], A), K !== null && (y = u(
            K,
            y,
            tt
          ), ht === null ? X = K : ht.sibling = K, ht = K);
        return ft && Ne(b, tt), X;
      }
      for (K = a(K); tt < E.length; tt++)
        Jt = z(
          K,
          b,
          tt,
          E[tt],
          A
        ), Jt !== null && (t && (bt = Jt.alternate, bt !== null && K.delete(bt.key === null ? tt : bt.key)), y = u(
          Jt,
          y,
          tt
        ), ht === null ? X = Jt : ht.sibling = Jt, ht = Jt);
      return t && K.forEach(function(oa) {
        return l(b, oa);
      }), ft && Ne(b, tt), X;
    }
    function Q(b, y, E, A) {
      if (E == null) throw Error(f(151));
      for (var X = null, ht = null, K = y, tt = y = 0, Jt = null, bt = E.next(); K !== null && !bt.done; tt++, bt = E.next()) {
        K.index > tt ? (Jt = K, K = null) : Jt = K.sibling;
        var oa = p(b, K, bt.value, A);
        if (oa === null) {
          K === null && (K = Jt);
          break;
        }
        t && K && oa.alternate === null && l(b, K), y = u(oa, y, tt), ht === null ? X = oa : ht.sibling = oa, ht = oa, K = Jt;
      }
      if (bt.done)
        return e(b, K), ft && Ne(b, tt), X;
      if (K === null) {
        for (; !bt.done; tt++, bt = E.next())
          bt = C(b, bt.value, A), bt !== null && (y = u(bt, y, tt), ht === null ? X = bt : ht.sibling = bt, ht = bt);
        return ft && Ne(b, tt), X;
      }
      for (K = a(K); !bt.done; tt++, bt = E.next())
        bt = z(K, b, tt, bt.value, A), bt !== null && (t && (Jt = bt.alternate, Jt !== null && K.delete(
          Jt.key === null ? tt : Jt.key
        )), y = u(bt, y, tt), ht === null ? X = bt : ht.sibling = bt, ht = bt);
      return t && K.forEach(function(H1) {
        return l(b, H1);
      }), ft && Ne(b, tt), X;
    }
    function it(b, y, E, A) {
      if (typeof E == "object" && E !== null && E.type === Zt && E.key === null && E.props.ref === void 0 && (E = E.props.children), typeof E == "object" && E !== null) {
        switch (E.$$typeof) {
          case xt:
            t: {
              for (var X = E.key; y !== null; ) {
                if (y.key === X) {
                  if (X = E.type, X === Zt) {
                    if (y.tag === 7) {
                      e(
                        b,
                        y.sibling
                      ), A = n(
                        y,
                        E.props.children
                      ), Ze(A, E), A.return = b, b = A;
                      break t;
                    }
                  } else if (y.elementType === X || typeof X == "object" && X !== null && X.$$typeof === mt && za(X) === y.type) {
                    e(
                      b,
                      y.sibling
                    ), A = n(y, E.props), Ze(A, E), A.return = b, b = A;
                    break t;
                  }
                  e(b, y);
                  break;
                } else l(b, y);
                y = y.sibling;
              }
              E.type === Zt ? (A = ha(
                E.props.children,
                b.mode,
                A,
                E.key
              ), Ze(A, E), A.return = b, b = A) : (A = mi(
                E.type,
                E.key,
                E.props,
                null,
                b.mode,
                A
              ), Ze(A, E), A.return = b, b = A);
            }
            return c(b);
          case Mt:
            t: {
              for (X = E.key; y !== null; ) {
                if (y.key === X)
                  if (y.tag === 4 && y.stateNode.containerInfo === E.containerInfo && y.stateNode.implementation === E.implementation) {
                    e(
                      b,
                      y.sibling
                    ), A = n(y, E.children || []), A.return = b, b = A;
                    break t;
                  } else {
                    e(b, y);
                    break;
                  }
                else l(b, y);
                y = y.sibling;
              }
              A = yf(E, b.mode, A), A.return = b, b = A;
            }
            return c(b);
          case mt:
            return E = za(E), it(
              b,
              y,
              E,
              A
            );
        }
        if (st(E))
          return Y(
            b,
            y,
            E,
            A
          );
        if ($(E)) {
          if (X = $(E), typeof X != "function") throw Error(f(150));
          return E = X.call(E), Q(
            b,
            y,
            E,
            A
          );
        }
        if (typeof E.then == "function")
          return it(
            b,
            y,
            _i(E),
            A
          );
        if (E.$$typeof === _t)
          return it(
            b,
            y,
            bi(b, E),
            A
          );
        zi(b, E);
      }
      return typeof E == "string" && E !== "" || typeof E == "number" || typeof E == "bigint" ? (E = "" + E, y !== null && y.tag === 6 ? (e(b, y.sibling), A = n(y, E), A.return = b, b = A) : (e(b, y), A = vf(E, b.mode, A), A.return = b, b = A), c(b)) : e(b, y);
    }
    return function(b, y, E, A) {
      try {
        au = 0;
        var X = it(
          b,
          y,
          E,
          A
        );
        return on = null, X;
      } catch (K) {
        if (K === fn || K === Ti) throw K;
        var ht = El(29, K, null, b.mode);
        return ht.lanes = A, ht.return = b, ht;
      }
    };
  }
  var Oa = pd(!0), bd = pd(!1), we = !1;
  function Nf(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Of(t, l) {
    t = t.updateQueue, l.updateQueue === t && (l.updateQueue = {
      baseState: t.baseState,
      firstBaseUpdate: t.firstBaseUpdate,
      lastBaseUpdate: t.lastBaseUpdate,
      shared: t.shared,
      callbacks: null
    });
  }
  function $e(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function Ke(t, l, e) {
    var a = t.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (zt & 2) !== 0) {
      var n = a.pending;
      return n === null ? l.next = l : (l.next = n.next, n.next = l), a.pending = l, l = di(t), ed(t, null, e), l;
    }
    return si(t, a, l, e), di(t);
  }
  function nu(t, l, e) {
    if (l = l.updateQueue, l !== null && (l = l.shared, (e & 4194048) !== 0)) {
      var a = l.lanes;
      a &= t.pendingLanes, e |= a, l.lanes = e, is(t, e);
    }
  }
  function Af(t, l) {
    var e = t.updateQueue, a = t.alternate;
    if (a !== null && (a = a.updateQueue, e === a)) {
      var n = null, u = null;
      if (e = e.firstBaseUpdate, e !== null) {
        do {
          var c = {
            lane: e.lane,
            tag: e.tag,
            payload: e.payload,
            callback: null,
            next: null
          };
          u === null ? n = u = c : u = u.next = c, e = e.next;
        } while (e !== null);
        u === null ? n = u = l : u = u.next = l;
      } else n = u = l;
      e = {
        baseState: a.baseState,
        firstBaseUpdate: n,
        lastBaseUpdate: u,
        shared: a.shared,
        callbacks: a.callbacks
      }, t.updateQueue = e;
      return;
    }
    t = e.lastBaseUpdate, t === null ? e.firstBaseUpdate = l : t.next = l, e.lastBaseUpdate = l;
  }
  var Cf = !1;
  function uu() {
    if (Cf) {
      var t = cn;
      if (t !== null) throw t;
    }
  }
  function iu(t, l, e, a) {
    Cf = !1;
    var n = t.updateQueue;
    we = !1;
    var u = n.firstBaseUpdate, c = n.lastBaseUpdate, s = n.shared.pending;
    if (s !== null) {
      n.shared.pending = null;
      var m = s, S = m.next;
      m.next = null, c === null ? u = S : c.next = S, c = m;
      var N = t.alternate;
      N !== null && (N = N.updateQueue, s = N.lastBaseUpdate, s !== c && (s === null ? N.firstBaseUpdate = S : s.next = S, N.lastBaseUpdate = m));
    }
    if (u !== null) {
      var C = n.baseState;
      c = 0, N = S = m = null, s = u;
      do {
        var p = s.lane & -536870913, z = p !== s.lane;
        if (z ? (gt & p) === p : (a & p) === p) {
          p !== 0 && p === Ea && (Cf = !0), N !== null && (N = N.next = {
            lane: 0,
            tag: s.tag,
            payload: s.payload,
            callback: null,
            next: null
          });
          t: {
            var Y = t, Q = s;
            p = l;
            var it = e;
            switch (Q.tag) {
              case 1:
                if (Y = Q.payload, typeof Y == "function") {
                  C = Y.call(it, C, p);
                  break t;
                }
                C = Y;
                break t;
              case 3:
                Y.flags = Y.flags & -65537 | 128;
              case 0:
                if (Y = Q.payload, p = typeof Y == "function" ? Y.call(it, C, p) : Y, p == null) break t;
                C = G({}, C, p);
                break t;
              case 2:
                we = !0;
            }
          }
          p = s.callback, p !== null && (t.flags |= 64, z && (t.flags |= 8192), z = n.callbacks, z === null ? n.callbacks = [p] : z.push(p));
        } else
          z = {
            lane: p,
            tag: s.tag,
            payload: s.payload,
            callback: s.callback,
            next: null
          }, N === null ? (S = N = z, m = C) : N = N.next = z, c |= p;
        if (s = s.next, s === null) {
          if (s = n.shared.pending, s === null)
            break;
          z = s, s = z.next, z.next = null, n.lastBaseUpdate = z, n.shared.pending = null;
        }
      } while (!0);
      N === null && (m = C), n.baseState = m, n.firstBaseUpdate = S, n.lastBaseUpdate = N, u === null && (n.shared.lanes = 0), ta |= c, t.lanes = c, t.memoizedState = C;
    }
  }
  function Sd(t, l) {
    if (typeof t != "function")
      throw Error(f(191, t));
    t.call(l);
  }
  function Td(t, l) {
    var e = t.callbacks;
    if (e !== null)
      for (t.callbacks = null, t = 0; t < e.length; t++)
        Sd(e[t], l);
  }
  var Je = ul(null), Ni = ul(0);
  function Ed(t, l) {
    t = Ue, St(Ni, t), St(Je, l), Ue = t | l.baseLanes;
  }
  function Rf() {
    St(Ni, Ue), St(Je, Je.current);
  }
  function Mf() {
    Ue = Ni.current, Bt(Je), Bt(Ni);
  }
  var fl = ul(null), ml = null;
  function We(t) {
    var l = t.alternate;
    St(ol, ol.current & 1), St(fl, t), ml === null && (l === null || Je.current !== null || l.memoizedState !== null) && (ml = t);
  }
  function Df(t) {
    St(ol, ol.current), St(fl, t), ml === null && (ml = t);
  }
  function _d(t) {
    t.tag === 22 ? (St(ol, ol.current), St(fl, t), ml === null && (ml = t)) : Fe();
  }
  function Fe() {
    St(ol, ol.current), St(fl, fl.current);
  }
  function jl(t) {
    Bt(fl), ml === t && (ml = null), Bt(ol);
  }
  var ol = ul(0);
  function cu(t, l) {
    St(fl, fl.current), St(ol, l);
  }
  function Uf(t) {
    Bt(ol), Bt(fl), ml === t && (ml = null);
  }
  function Oi(t) {
    for (var l = t; l !== null; ) {
      if (l.tag === 13) {
        var e = l.memoizedState;
        if (e !== null && (e = e.dehydrated, e === null || lr(e) || er(e)))
          return l;
      } else if (l.tag === 19 && l.memoizedProps.revealOrder !== "independent") {
        if ((l.flags & 128) !== 0) return l;
      } else if (l.child !== null) {
        l.child.return = l, l = l.child;
        continue;
      }
      if (l === t) break;
      for (; l.sibling === null; ) {
        if (l.return === null || l.return === t) return null;
        l = l.return;
      }
      l.sibling.return = l.return, l = l.sibling;
    }
    return null;
  }
  var Ce = 0, ut = null, Rt = null, $t = null, Ai = !1, rn = !1, Aa = !1, Ci = 0, fu = 0, sn = null, lh = 0;
  function Gt() {
    throw Error(f(321));
  }
  function xf(t, l) {
    if (l === null) return !1;
    for (var e = 0; e < l.length && e < t.length; e++)
      if (!Hl(t[e], l[e])) return !1;
    return !0;
  }
  function Hf(t, l, e, a, n, u) {
    return Ce = u, ut = l, l.memoizedState = null, l.updateQueue = null, l.lanes = 0, L.H = t === null || t.memoizedState === null ? im : cm, Aa = !1, u = e(a, n), Aa = !1, rn && (u = Nd(
      l,
      e,
      a,
      n
    )), zd(t), u;
  }
  function zd(t) {
    L.H = ji;
    var l = Rt !== null && Rt.next !== null;
    if (Ce = 0, $t = Rt = ut = null, Ai = !1, fu = 0, sn = null, l) throw Error(f(300));
    t === null || Kt || (t = t.dependencies, t !== null && pi(t) && (Kt = !0));
  }
  function Nd(t, l, e, a) {
    ut = t;
    var n = 0;
    do {
      if (rn && (sn = null), fu = 0, rn = !1, 25 <= n) throw Error(f(301));
      if (n += 1, $t = Rt = null, t.updateQueue != null) {
        var u = t.updateQueue;
        u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0);
      }
      L.H = oh, u = l(e, a);
    } while (rn);
    return u;
  }
  function eh() {
    var t = L.H, l = t.useState()[0];
    return l = typeof l.then == "function" ? ou(l) : l, t = t.useState()[0], (Rt !== null ? Rt.memoizedState : null) !== t && (ut.flags |= 1024), l;
  }
  function jf() {
    var t = Ci !== 0;
    return Ci = 0, t;
  }
  function Bf(t, l, e) {
    l.updateQueue = t.updateQueue, l.flags &= -2053, t.lanes &= ~e;
  }
  function Yf(t) {
    if (Ai) {
      for (t = t.memoizedState; t !== null; ) {
        var l = t.queue;
        l !== null && (l.pending = null), t = t.next;
      }
      Ai = !1;
    }
    Ce = 0, $t = Rt = ut = null, rn = !1, fu = Ci = 0, sn = null;
  }
  function hl() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return $t === null ? ut.memoizedState = $t = t : $t = $t.next = t, $t;
  }
  function Qt() {
    if (Rt === null) {
      var t = ut.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = Rt.next;
    var l = $t === null ? ut.memoizedState : $t.next;
    if (l !== null)
      $t = l, Rt = t;
    else {
      if (t === null)
        throw ut.alternate === null ? Error(f(467)) : Error(f(310));
      Rt = t, t = {
        memoizedState: Rt.memoizedState,
        baseState: Rt.baseState,
        baseQueue: Rt.baseQueue,
        queue: Rt.queue,
        next: null
      }, $t === null ? ut.memoizedState = $t = t : $t = $t.next = t;
    }
    return $t;
  }
  function Ri() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function ou(t) {
    var l = fu;
    return fu += 1, sn === null && (sn = []), t = yd(sn, t, l), l = ut, ($t === null ? l.memoizedState : $t.next) === null && (l = l.alternate, L.H = l === null || l.memoizedState === null ? im : cm), t;
  }
  function Mi(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return ou(t);
      if (t.$$typeof === D) return;
      if (t.$$typeof === _t) return cl(t);
    }
    throw Error(f(438, String(t)));
  }
  function qf(t) {
    var l = null, e = ut.updateQueue;
    if (e !== null && (l = e.memoCache), l == null) {
      var a = ut.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (l = {
        data: a.data.map(function(n) {
          return n.slice();
        }),
        index: 0
      })));
    }
    if (l == null && (l = { data: [], index: 0 }), e === null && (e = Ri(), ut.updateQueue = e), e.memoCache = l, e = l.data[l.index], e === void 0)
      for (e = l.data[l.index] = Array(t), a = 0; a < t; a++)
        e[a] = nl;
    return l.index++, e;
  }
  function Re(t, l) {
    return typeof l == "function" ? l(t) : l;
  }
  function Di(t) {
    var l = Qt();
    return Gf(l, Rt, t);
  }
  function Gf(t, l, e) {
    var a = t.queue;
    if (a === null) throw Error(f(311));
    a.lastRenderedReducer = e;
    var n = t.baseQueue, u = a.pending;
    if (u !== null) {
      if (n !== null) {
        var c = n.next;
        n.next = u.next, u.next = c;
      }
      l.baseQueue = n = u, a.pending = null;
    }
    if (u = t.baseState, n === null) t.memoizedState = u;
    else {
      l = n.next;
      var s = c = null, m = null, S = l, N = !1;
      do {
        var C = S.lane & -536870913;
        if (C !== S.lane ? (gt & C) === C : (Ce & C) === C) {
          var p = S.revertLane;
          if (p === 0)
            m !== null && (m = m.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: S.action,
              hasEagerState: S.hasEagerState,
              eagerState: S.eagerState,
              next: null
            }), C === Ea && (N = !0);
          else if ((Ce & p) === p) {
            S = S.next, p === Ea && (N = !0);
            continue;
          } else
            C = {
              lane: 0,
              revertLane: S.revertLane,
              gesture: null,
              action: S.action,
              hasEagerState: S.hasEagerState,
              eagerState: S.eagerState,
              next: null
            }, m === null ? (s = m = C, c = u) : m = m.next = C, ut.lanes |= p, ta |= p;
          C = S.action, Aa && e(u, C), u = S.hasEagerState ? S.eagerState : e(u, C);
        } else
          p = {
            lane: C,
            revertLane: S.revertLane,
            gesture: S.gesture,
            action: S.action,
            hasEagerState: S.hasEagerState,
            eagerState: S.eagerState,
            next: null
          }, m === null ? (s = m = p, c = u) : m = m.next = p, ut.lanes |= C, ta |= C;
        S = S.next;
      } while (S !== null && S !== l);
      if (m === null ? c = u : m.next = s, !Hl(u, t.memoizedState) && (Kt = !0, N && (e = cn, e !== null)))
        throw e;
      t.memoizedState = u, t.baseState = c, t.baseQueue = m, a.lastRenderedState = u;
    }
    return n === null && (a.lanes = 0), [t.memoizedState, a.dispatch];
  }
  function Vf(t) {
    var l = Qt(), e = l.queue;
    if (e === null) throw Error(f(311));
    e.lastRenderedReducer = t;
    var a = e.dispatch, n = e.pending, u = l.memoizedState;
    if (n !== null) {
      e.pending = null;
      var c = n = n.next;
      do
        u = t(u, c.action), c = c.next;
      while (c !== n);
      Hl(u, l.memoizedState) || (Kt = !0), l.memoizedState = u, l.baseQueue === null && (l.baseState = u), e.lastRenderedState = u;
    }
    return [u, a];
  }
  function Od(t, l, e) {
    var a = ut, n = Qt(), u = ft;
    if (u) {
      if (e === void 0) throw Error(f(407));
      e = e();
    } else e = l();
    var c = !Hl(
      (Rt || n).memoizedState,
      e
    );
    if (c && (n.memoizedState = e, Kt = !0), n = n.queue, Qf(Rd.bind(null, a, n, t), [
      t
    ]), t = n.getSnapshot !== l || c || $t !== null && ($t.memoizedState.tag & 1) !== 0, dn(
      t ? 9 : 8,
      { destroy: void 0 },
      Cd.bind(null, a, n, e, l),
      null
    ), t) {
      if (a.flags |= 2048, Dt === null) throw Error(f(349));
      u || (Ce & 127) !== 0 || Ad(a, l, e);
    }
    return e;
  }
  function Ad(t, l, e) {
    t.flags |= 16384, t = { getSnapshot: l, value: e }, l = ut.updateQueue, l === null ? (l = Ri(), ut.updateQueue = l, l.stores = [t]) : (e = l.stores, e === null ? l.stores = [t] : e.push(t));
  }
  function Cd(t, l, e, a) {
    l.value = e, l.getSnapshot = a, Md(l) && Dd(t);
  }
  function Rd(t, l, e) {
    return e(function() {
      Md(l) && Dd(t);
    });
  }
  function Md(t) {
    var l = t.getSnapshot;
    t = t.value;
    try {
      var e = l();
      return !Hl(t, e);
    } catch {
      return !0;
    }
  }
  function Dd(t) {
    var l = ga(t, 2);
    l !== null && Ol(l, t, 2);
  }
  function Xf(t) {
    var l = hl();
    if (typeof t == "function") {
      var e = t;
      if (t = e(), Aa) {
        Ye(!0);
        try {
          e();
        } finally {
          Ye(!1);
        }
      }
    }
    return l.memoizedState = l.baseState = t, l.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Re,
      lastRenderedState: t
    }, l;
  }
  function Ud(t, l, e, a) {
    return t.baseState = e, Gf(
      t,
      Rt,
      typeof a == "function" ? a : Re
    );
  }
  function ah(t, l, e, a, n) {
    if (Hi(t)) throw Error(f(485));
    if (t = l.action, t !== null) {
      var u = {
        payload: n,
        action: t,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(c) {
          u.listeners.push(c);
        }
      };
      L.T !== null ? e(!0) : u.isTransition = !1, a(u), e = l.pending, e === null ? (u.next = l.pending = u, xd(l, u)) : (u.next = e.next, l.pending = e.next = u);
    }
  }
  function xd(t, l) {
    var e = l.action, a = l.payload, n = t.state;
    if (l.isTransition) {
      var u = L.T, c = {};
      c.types = u !== null ? u.types : null, L.T = c;
      try {
        var s = e(n, a), m = L.S;
        m !== null && m(c, s), Hd(t, l, s);
      } catch (S) {
        Lf(t, l, S);
      } finally {
        u !== null && c.types !== null && (u.types = c.types), L.T = u;
      }
    } else
      try {
        u = e(n, a), Hd(t, l, u);
      } catch (S) {
        Lf(t, l, S);
      }
  }
  function Hd(t, l, e) {
    e !== null && typeof e == "object" && typeof e.then == "function" ? e.then(
      function(a) {
        jd(t, l, a);
      },
      function(a) {
        return Lf(t, l, a);
      }
    ) : jd(t, l, e);
  }
  function jd(t, l, e) {
    l.status = "fulfilled", l.value = e, Bd(l), t.state = e, l = t.pending, l !== null && (e = l.next, e === l ? t.pending = null : (e = e.next, l.next = e, xd(t, e)));
  }
  function Lf(t, l, e) {
    var a = t.pending;
    if (t.pending = null, a !== null) {
      a = a.next;
      do
        l.status = "rejected", l.reason = e, Bd(l), l = l.next;
      while (l !== a);
    }
    t.action = null;
  }
  function Bd(t) {
    t = t.listeners;
    for (var l = 0; l < t.length; l++) (0, t[l])();
  }
  function Yd(t, l) {
    return l;
  }
  function qd(t, l) {
    if (ft) {
      var e = Dt.formState;
      if (e !== null) {
        t: {
          var a = ut;
          if (ft) {
            if (Ht) {
              l: {
                for (var n = Ht, u = Jl; n.nodeType !== 8; ) {
                  if (!u) {
                    n = null;
                    break l;
                  }
                  if (n = Fl(
                    n.nextSibling
                  ), n === null) {
                    n = null;
                    break l;
                  }
                }
                u = n.data, n = u === "F!" || u === "F" ? n : null;
              }
              if (n) {
                Ht = Fl(
                  n.nextSibling
                ), a = n.data === "F!";
                break t;
              }
            }
            Le(a);
          }
          a = !1;
        }
        a && (l = e[0]);
      }
    }
    return e = hl(), e.memoizedState = e.baseState = l, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Yd,
      lastRenderedState: l
    }, e.queue = a, e = am.bind(
      null,
      ut,
      a
    ), a.dispatch = e, a = Xf(!1), u = Jf.bind(
      null,
      ut,
      !1,
      a.queue
    ), a = hl(), n = {
      state: l,
      dispatch: null,
      action: t,
      pending: null
    }, a.queue = n, e = ah.bind(
      null,
      ut,
      n,
      u,
      e
    ), n.dispatch = e, a.memoizedState = t, [l, e, !1];
  }
  function Gd(t) {
    var l = Qt();
    return Vd(l, Rt, t);
  }
  function Vd(t, l, e) {
    if (l = Gf(
      t,
      l,
      Yd
    )[0], t = Di(Re)[0], typeof l == "object" && l !== null && typeof l.then == "function")
      try {
        var a = ou(l);
      } catch (c) {
        throw c === fn ? Ti : c;
      }
    else a = l;
    l = Qt();
    var n = l.queue, u = n.dispatch;
    return e !== l.memoizedState && (ut.flags |= 2048, dn(
      9,
      { destroy: void 0 },
      nh.bind(null, n, e),
      null
    )), [a, u, t];
  }
  function nh(t, l) {
    t.action = l;
  }
  function Xd(t) {
    var l = Qt(), e = Rt;
    if (e !== null)
      return Vd(l, e, t);
    Qt(), l = l.memoizedState, e = Qt();
    var a = e.queue.dispatch;
    return e.memoizedState = t, [l, a, !1];
  }
  function dn(t, l, e, a) {
    return t = { tag: t, create: e, deps: a, inst: l, next: null }, l = ut.updateQueue, l === null && (l = Ri(), ut.updateQueue = l), e = l.lastEffect, e === null ? l.lastEffect = t.next = t : (a = e.next, e.next = t, t.next = a, l.lastEffect = t), t;
  }
  function Ld() {
    return Qt().memoizedState;
  }
  function Ui(t, l, e, a) {
    var n = hl();
    ut.flags |= t, n.memoizedState = dn(
      1 | l,
      { destroy: void 0 },
      e,
      a === void 0 ? null : a
    );
  }
  function xi(t, l, e, a) {
    var n = Qt();
    a = a === void 0 ? null : a;
    var u = n.memoizedState.inst;
    Rt !== null && a !== null && xf(a, Rt.memoizedState.deps) ? n.memoizedState = dn(l, u, e, a) : (ut.flags |= t, n.memoizedState = dn(
      1 | l,
      u,
      e,
      a
    ));
  }
  function Qd(t, l) {
    Ui(8390656, 8, t, l);
  }
  function Qf(t, l) {
    xi(2048, 8, t, l);
  }
  function uh(t) {
    ut.flags |= 4;
    var l = ut.updateQueue;
    if (l === null)
      l = Ri(), ut.updateQueue = l, l.events = [t];
    else {
      var e = l.events;
      e === null ? l.events = [t] : e.push(t);
    }
  }
  function Zd(t) {
    var l = Qt().memoizedState;
    return uh({ ref: l, nextImpl: t }), function() {
      if ((zt & 2) !== 0) throw Error(f(440));
      return l.impl.apply(void 0, arguments);
    };
  }
  function wd(t, l) {
    return xi(4, 2, t, l);
  }
  function $d(t, l) {
    return xi(4, 4, t, l);
  }
  function Kd(t, l) {
    if (typeof l == "function") {
      t = t();
      var e = l(t);
      return function() {
        typeof e == "function" ? e() : l(null);
      };
    }
    if (l != null)
      return t = t(), l.current = t, function() {
        l.current = null;
      };
  }
  function Jd(t, l, e) {
    e = e != null ? e.concat([t]) : null, xi(4, 4, Kd.bind(null, l, t), e);
  }
  function Zf() {
  }
  function Wd(t, l) {
    var e = Qt();
    l = l === void 0 ? null : l;
    var a = e.memoizedState;
    return l !== null && xf(l, a[1]) ? a[0] : (e.memoizedState = [t, l], t);
  }
  function Fd(t, l) {
    var e = Qt();
    l = l === void 0 ? null : l;
    var a = e.memoizedState;
    if (l !== null && xf(l, a[1]))
      return a[0];
    if (a = t(), Aa) {
      Ye(!0);
      try {
        t();
      } finally {
        Ye(!1);
      }
    }
    return e.memoizedState = [a, l], a;
  }
  function wf(t, l, e) {
    return e === void 0 || (Ce & 1073741824) !== 0 && (gt & 261930) === 0 ? t.memoizedState = l : (t.memoizedState = e, t = i0(), ut.lanes |= t, ta |= t, e);
  }
  function Id(t, l, e, a) {
    return Hl(e, l) ? e : Je.current !== null ? (t = wf(t, e, a), Hl(t, l) || (Kt = !0), t) : (Ce & 106) === 0 || (Ce & 1073741824) !== 0 && (gt & 261930) === 0 ? (Kt = !0, t.memoizedState = e) : (t = i0(), ut.lanes |= t, ta |= t, l);
  }
  function kd(t, l, e, a, n) {
    var u = W.p;
    W.p = u !== 0 && 8 > u ? u : 8;
    var c = L.T, s = {};
    s.types = c !== null ? c.types : null, L.T = s, Jf(t, !1, l, e);
    try {
      var m = n(), S = L.S;
      if (S !== null && S(s, m), m !== null && typeof m == "object" && typeof m.then == "function") {
        var N = th(
          m,
          a
        );
        ru(
          t,
          l,
          N,
          Gl(t)
        );
      } else
        ru(
          t,
          l,
          a,
          Gl(t)
        );
    } catch (C) {
      ru(
        t,
        l,
        { then: function() {
        }, status: "rejected", reason: C },
        Gl()
      );
    } finally {
      W.p = u, c !== null && s.types !== null && (c.types = s.types), L.T = c;
    }
  }
  function ih() {
  }
  function $f(t, l, e, a) {
    if (t.tag !== 5) throw Error(f(476));
    var n = Pd(t).queue;
    kd(
      t,
      n,
      l,
      yl,
      e === null ? ih : function() {
        return tm(t), e(a);
      }
    );
  }
  function Pd(t) {
    var l = t.memoizedState;
    if (l !== null) return l;
    l = {
      memoizedState: yl,
      baseState: yl,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Re,
        lastRenderedState: yl
      },
      next: null
    };
    var e = {};
    return l.next = {
      memoizedState: e,
      baseState: e,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Re,
        lastRenderedState: e
      },
      next: null
    }, t.memoizedState = l, t = t.alternate, t !== null && (t.memoizedState = l), l;
  }
  function tm(t) {
    var l = Pd(t);
    l.next === null && (l = t.alternate.memoizedState), ru(
      t,
      l.next.queue,
      {},
      Gl()
    );
  }
  function Kf() {
    return cl(Dn);
  }
  function lm() {
    return Qt().memoizedState;
  }
  function em() {
    return Qt().memoizedState;
  }
  function ch(t) {
    for (var l = t.return; l !== null; ) {
      switch (l.tag) {
        case 24:
        case 3:
          var e = Gl();
          t = $e(e);
          var a = Ke(l, t, e);
          a !== null && (Ol(a, l, e), nu(a, l, e)), l = { cache: Tf() }, t.payload = l;
          return;
      }
      l = l.return;
    }
  }
  function fh(t, l, e) {
    var a = Gl();
    e = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: e,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Hi(t) ? nm(l, e) : (e = df(t, l, e, a), e !== null && (Ol(e, t, a), um(e, l, a)));
  }
  function am(t, l, e) {
    var a = Gl();
    ru(t, l, e, a);
  }
  function ru(t, l, e, a) {
    var n = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: e,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (Hi(t)) nm(l, n);
    else {
      var u = t.alternate;
      if (t.lanes === 0 && (u === null || u.lanes === 0) && (u = l.lastRenderedReducer, u !== null))
        try {
          var c = l.lastRenderedState, s = u(c, e);
          if (n.hasEagerState = !0, n.eagerState = s, Hl(s, c))
            return si(t, l, n, 0), Dt === null && ri(), !1;
        } catch {
        }
      if (e = df(t, l, n, a), e !== null)
        return Ol(e, t, a), um(e, l, a), !0;
    }
    return !1;
  }
  function Jf(t, l, e, a) {
    if (a = {
      lane: 2,
      revertLane: Go(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Hi(t)) {
      if (l) throw Error(f(479));
    } else
      l = df(
        t,
        e,
        a,
        2
      ), l !== null && Ol(l, t, 2);
  }
  function Hi(t) {
    var l = t.alternate;
    return t === ut || l !== null && l === ut;
  }
  function nm(t, l) {
    rn = Ai = !0;
    var e = t.pending;
    e === null ? l.next = l : (l.next = e.next, e.next = l), t.pending = l;
  }
  function um(t, l, e) {
    if ((e & 4194048) !== 0) {
      var a = l.lanes;
      a &= t.pendingLanes, e |= a, l.lanes = e, is(t, e);
    }
  }
  var ji = {
    readContext: cl,
    use: Mi,
    useCallback: Gt,
    useContext: Gt,
    useEffect: Gt,
    useImperativeHandle: Gt,
    useLayoutEffect: Gt,
    useInsertionEffect: Gt,
    useMemo: Gt,
    useReducer: Gt,
    useRef: Gt,
    useState: Gt,
    useDebugValue: Gt,
    useDeferredValue: Gt,
    useTransition: Gt,
    useSyncExternalStore: Gt,
    useId: Gt,
    useHostTransitionStatus: Gt,
    useFormState: Gt,
    useActionState: Gt,
    useOptimistic: Gt,
    useMemoCache: Gt,
    useCacheRefresh: Gt,
    useEffectEvent: Gt
  }, im = {
    readContext: cl,
    use: Mi,
    useCallback: function(t, l) {
      return hl().memoizedState = [
        t,
        l === void 0 ? null : l
      ], t;
    },
    useContext: cl,
    useEffect: Qd,
    useImperativeHandle: function(t, l, e) {
      e = e != null ? e.concat([t]) : null, Ui(
        4194308,
        4,
        Kd.bind(null, l, t),
        e
      );
    },
    useLayoutEffect: function(t, l) {
      return Ui(4194308, 4, t, l);
    },
    useInsertionEffect: function(t, l) {
      Ui(4, 2, t, l);
    },
    useMemo: function(t, l) {
      var e = hl();
      l = l === void 0 ? null : l;
      var a = t();
      if (Aa) {
        Ye(!0);
        try {
          t();
        } finally {
          Ye(!1);
        }
      }
      return e.memoizedState = [a, l], a;
    },
    useReducer: function(t, l, e) {
      var a = hl();
      if (e !== void 0) {
        var n = e(l);
        if (Aa) {
          Ye(!0);
          try {
            e(l);
          } finally {
            Ye(!1);
          }
        }
      } else n = l;
      return a.memoizedState = a.baseState = n, t = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: t,
        lastRenderedState: n
      }, a.queue = t, t = t.dispatch = fh.bind(
        null,
        ut,
        t
      ), [a.memoizedState, t];
    },
    useRef: function(t) {
      var l = hl();
      return t = { current: t }, l.memoizedState = t;
    },
    useState: function(t) {
      t = Xf(t);
      var l = t.queue, e = am.bind(null, ut, l);
      return l.dispatch = e, [t.memoizedState, e];
    },
    useDebugValue: Zf,
    useDeferredValue: function(t, l) {
      var e = hl();
      return wf(e, t, l);
    },
    useTransition: function() {
      var t = Xf(!1);
      return t = kd.bind(
        null,
        ut,
        t.queue,
        !0,
        !1
      ), hl().memoizedState = t, [!1, t];
    },
    useSyncExternalStore: function(t, l, e) {
      var a = ut, n = hl();
      if (ft) {
        if (e === void 0)
          throw Error(f(407));
        e = e();
      } else {
        if (e = l(), Dt === null)
          throw Error(f(349));
        (gt & 127) !== 0 || Ad(a, l, e);
      }
      n.memoizedState = e;
      var u = { value: e, getSnapshot: l };
      return n.queue = u, Qd(Rd.bind(null, a, u, t), [
        t
      ]), a.flags |= 2048, dn(
        9,
        { destroy: void 0 },
        Cd.bind(
          null,
          a,
          u,
          e,
          l
        ),
        null
      ), e;
    },
    useId: function() {
      var t = hl(), l = Dt.identifierPrefix;
      if (ft) {
        var e = fe, a = ce;
        e = (a & ~(1 << 32 - Ul(a) - 1)).toString(32) + e, l = "_" + l + "R_" + e, e = Ci++, 0 < e && (l += "H" + e.toString(32)), l += "_";
      } else
        e = lh++, l = "_" + l + "r_" + e.toString(32) + "_";
      return t.memoizedState = l;
    },
    useHostTransitionStatus: Kf,
    useFormState: qd,
    useActionState: qd,
    useOptimistic: function(t) {
      var l = hl();
      l.memoizedState = l.baseState = t;
      var e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return l.queue = e, l = Jf.bind(
        null,
        ut,
        !0,
        e
      ), e.dispatch = l, [t, l];
    },
    useMemoCache: qf,
    useCacheRefresh: function() {
      return hl().memoizedState = ch.bind(
        null,
        ut
      );
    },
    useEffectEvent: function(t) {
      var l = hl(), e = { impl: t };
      return l.memoizedState = e, function() {
        if ((zt & 2) !== 0)
          throw Error(f(440));
        return e.impl.apply(void 0, arguments);
      };
    }
  }, cm = {
    readContext: cl,
    use: Mi,
    useCallback: Wd,
    useContext: cl,
    useEffect: Qf,
    useImperativeHandle: Jd,
    useInsertionEffect: wd,
    useLayoutEffect: $d,
    useMemo: Fd,
    useReducer: Di,
    useRef: Ld,
    useState: function() {
      return Di(Re);
    },
    useDebugValue: Zf,
    useDeferredValue: function(t, l) {
      var e = Qt();
      return Id(
        e,
        Rt.memoizedState,
        t,
        l
      );
    },
    useTransition: function() {
      var t = Di(Re)[0], l = Qt().memoizedState;
      return [
        typeof t == "boolean" ? t : ou(t),
        l
      ];
    },
    useSyncExternalStore: Od,
    useId: lm,
    useHostTransitionStatus: Kf,
    useFormState: Gd,
    useActionState: Gd,
    useOptimistic: function(t, l) {
      var e = Qt();
      return Ud(e, Rt, t, l);
    },
    useMemoCache: qf,
    useCacheRefresh: em,
    useEffectEvent: Zd
  }, oh = {
    readContext: cl,
    use: Mi,
    useCallback: Wd,
    useContext: cl,
    useEffect: Qf,
    useImperativeHandle: Jd,
    useInsertionEffect: wd,
    useLayoutEffect: $d,
    useMemo: Fd,
    useReducer: Vf,
    useRef: Ld,
    useState: function() {
      return Vf(Re);
    },
    useDebugValue: Zf,
    useDeferredValue: function(t, l) {
      var e = Qt();
      return Rt === null ? wf(e, t, l) : Id(
        e,
        Rt.memoizedState,
        t,
        l
      );
    },
    useTransition: function() {
      var t = Vf(Re)[0], l = Qt().memoizedState;
      return [
        typeof t == "boolean" ? t : ou(t),
        l
      ];
    },
    useSyncExternalStore: Od,
    useId: lm,
    useHostTransitionStatus: Kf,
    useFormState: Xd,
    useActionState: Xd,
    useOptimistic: function(t, l) {
      var e = Qt();
      return Rt !== null ? Ud(e, Rt, t, l) : (e.baseState = t, [t, e.queue.dispatch]);
    },
    useMemoCache: qf,
    useCacheRefresh: em,
    useEffectEvent: Zd
  };
  function Wf(t, l, e, a) {
    l = t.memoizedState, e = e(a, l), e = e == null ? l : G({}, l, e), t.memoizedState = e, t.lanes === 0 && (t.updateQueue.baseState = e);
  }
  var Ff = {
    enqueueSetState: function(t, l, e) {
      t = t._reactInternals;
      var a = Gl(), n = $e(a);
      n.payload = l, e != null && (n.callback = e), l = Ke(t, n, a), l !== null && (Ol(l, t, a), nu(l, t, a));
    },
    enqueueReplaceState: function(t, l, e) {
      t = t._reactInternals;
      var a = Gl(), n = $e(a);
      n.tag = 1, n.payload = l, e != null && (n.callback = e), l = Ke(t, n, a), l !== null && (Ol(l, t, a), nu(l, t, a));
    },
    enqueueForceUpdate: function(t, l) {
      t = t._reactInternals;
      var e = Gl(), a = $e(e);
      a.tag = 2, l != null && (a.callback = l), l = Ke(t, a, e), l !== null && (Ol(l, t, e), nu(l, t, e));
    }
  };
  function fm(t, l, e, a, n, u, c) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(a, u, c) : l.prototype && l.prototype.isPureReactComponent ? !Fn(e, a) || !Fn(n, u) : !0;
  }
  function om(t, l, e, a) {
    t = l.state, typeof l.componentWillReceiveProps == "function" && l.componentWillReceiveProps(e, a), typeof l.UNSAFE_componentWillReceiveProps == "function" && l.UNSAFE_componentWillReceiveProps(e, a), l.state !== t && Ff.enqueueReplaceState(l, l.state, null);
  }
  function Ca(t, l) {
    var e = l;
    if ("ref" in l) {
      e = {};
      for (var a in l)
        a !== "ref" && (e[a] = l[a]);
    }
    if (t = t.defaultProps) {
      e === l && (e = G({}, e));
      for (var n in t)
        e[n] === void 0 && (e[n] = t[n]);
    }
    return e;
  }
  function rm(t) {
    oi(t);
  }
  function sm(t) {
    console.error(t);
  }
  function dm(t) {
    oi(t);
  }
  function Bi(t, l) {
    try {
      var e = t.onUncaughtError;
      e(l.value, { componentStack: l.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function mm(t, l, e) {
    try {
      var a = t.onCaughtError;
      a(e.value, {
        componentStack: e.stack,
        errorBoundary: l.tag === 1 ? l.stateNode : null
      });
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  function If(t, l, e) {
    return e = $e(e), e.tag = 3, e.payload = { element: null }, e.callback = function() {
      Bi(t, l);
    }, e;
  }
  function vm(t) {
    return t = $e(t), t.tag = 3, t;
  }
  function ym(t, l, e, a) {
    var n = e.type.getDerivedStateFromError;
    if (typeof n == "function") {
      var u = a.value;
      t.payload = function() {
        return n(u);
      }, t.callback = function() {
        mm(l, e, a);
      };
    }
    var c = e.stateNode;
    c !== null && typeof c.componentDidCatch == "function" && (t.callback = function() {
      mm(l, e, a), typeof n != "function" && (la === null ? la = /* @__PURE__ */ new Set([this]) : la.add(this));
      var s = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: s !== null ? s : ""
      });
    });
  }
  function rh(t, l, e, a, n) {
    if (e.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (l = e.alternate, l !== null && Sa(
        l,
        e,
        n,
        !0
      ), e = fl.current, e !== null) {
        switch (e.tag) {
          case 31:
          case 13:
          case 19:
            return ml === null ? ac() : e.alternate === null && Vt === 0 && (Vt = 3), e.flags &= -257, e.flags |= 65536, e.lanes = n, a === Ei ? e.flags |= 16384 : (l = e.updateQueue, l === null ? e.updateQueue = /* @__PURE__ */ new Set([a]) : l.add(a), Bo(t, a, n)), !1;
          case 22:
            return e.flags |= 65536, a === Ei ? e.flags |= 16384 : (l = e.updateQueue, l === null ? (l = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, e.updateQueue = l) : (e = l.retryQueue, e === null ? l.retryQueue = /* @__PURE__ */ new Set([a]) : e.add(a)), Bo(t, a, n)), !1;
        }
        throw Error(f(435, e.tag));
      }
      return Bo(t, a, n), ac(), !1;
    }
    if (ft)
      return l = fl.current, l !== null ? ((l.flags & 65536) === 0 && (l.flags |= 256), l.flags |= 65536, l.lanes = n, a !== hf && (t = Error(f(422), { cause: a }), Pn(wl(t, e)))) : (a !== hf && (l = Error(f(423), {
        cause: a
      }), Pn(
        wl(l, e)
      )), t = t.current.alternate, t.flags |= 65536, n &= -n, t.lanes |= n, a = wl(a, e), n = If(
        t.stateNode,
        a,
        n
      ), Af(t, n), Vt !== 4 && (Vt = 2)), !1;
    var u = Error(f(520), { cause: a });
    if (u = wl(u, e), pu === null ? pu = [u] : pu.push(u), Vt !== 4 && (Vt = 2), l === null) return !0;
    a = wl(a, e), e = l;
    do {
      switch (e.tag) {
        case 3:
          return e.flags |= 65536, t = n & -n, e.lanes |= t, t = If(e.stateNode, a, t), Af(e, t), !1;
        case 1:
          if (l = e.type, u = e.stateNode, (e.flags & 128) === 0 && (typeof l.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && (la === null || !la.has(u))))
            return e.flags |= 65536, n &= -n, e.lanes |= n, n = vm(n), ym(
              n,
              t,
              e,
              a
            ), Af(e, n), !1;
          break;
        case 22:
          if (e.memoizedState !== null)
            return e.flags |= 65536, !1;
      }
      e = e.return;
    } while (e !== null);
    return !1;
  }
  var kf = Error(f(461)), Kt = !1;
  function Ft(t, l, e, a) {
    l.child = t === null ? bd(l, null, e, a) : Oa(
      l,
      t.child,
      e,
      a
    );
  }
  function gm(t, l, e, a, n) {
    e = e.render;
    var u = l.ref;
    if ("ref" in a) {
      var c = {};
      for (var s in a)
        s !== "ref" && (c[s] = a[s]);
    } else c = a;
    return Ta(l), a = Hf(
      t,
      l,
      e,
      c,
      u,
      n
    ), s = jf(), t !== null && !Kt ? (Bf(t, l, n), Me(t, l, n)) : (ft && s && yi(l), l.flags |= 1, Ft(t, l, a, n), l.child);
  }
  function hm(t, l, e, a, n) {
    if (t === null) {
      var u = e.type;
      return typeof u == "function" && !mf(u) && u.defaultProps === void 0 && e.compare === null ? (l.tag = 15, l.type = u, pm(
        t,
        l,
        u,
        a,
        n
      )) : (t = mi(
        e.type,
        null,
        a,
        l,
        l.mode,
        n
      ), t.ref = l.ref, t.return = l, l.child = t);
    }
    if (u = t.child, !io(t, n)) {
      var c = u.memoizedProps;
      if (e = e.compare, e = e !== null ? e : Fn, e(c, a) && t.ref === l.ref)
        return Me(t, l, n);
    }
    return l.flags |= 1, t = ze(u, a), t.ref = l.ref, t.return = l, l.child = t;
  }
  function pm(t, l, e, a, n) {
    if (t !== null) {
      var u = t.memoizedProps;
      if (Fn(u, a) && t.ref === l.ref)
        if (Kt = !1, l.pendingProps = a = u, io(t, n))
          (t.flags & 131072) !== 0 && (Kt = !0);
        else
          return l.lanes = t.lanes, Me(t, l, n);
    }
    return Pf(
      t,
      l,
      e,
      a,
      n
    );
  }
  function bm(t, l, e, a) {
    var n = a.children, u = t !== null ? t.memoizedState : null;
    if (t === null && l.stateNode === null && (l.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), a.mode === "hidden") {
      if ((l.flags & 128) !== 0) {
        if (u = u !== null ? u.baseLanes | e : e, t !== null) {
          for (a = l.child = t.child, n = 0; a !== null; )
            n = n | a.lanes | a.childLanes, a = a.sibling;
          a = n & ~u;
        } else a = 0, l.child = null;
        return Sm(
          t,
          l,
          u,
          e,
          a
        );
      }
      if ((e & 536870912) !== 0)
        l.memoizedState = { baseLanes: 0, cachePool: null }, t !== null && Si(
          l,
          u !== null ? u.cachePool : null
        ), u !== null ? Ed(l, u) : Rf(), _d(l);
      else
        return a = l.lanes = 536870912, Sm(
          t,
          l,
          u !== null ? u.baseLanes | e : e,
          e,
          a
        );
    } else
      u !== null ? (Si(l, u.cachePool), Ed(l, u), Fe(), l.memoizedState = null) : (t !== null && Si(l, null), Rf(), Fe());
    return Ft(t, l, n, e), l.child;
  }
  function su(t, l) {
    return t !== null && t.tag === 22 || l.stateNode !== null || (l.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), l.sibling;
  }
  function Sm(t, l, e, a, n) {
    var u = _f();
    return u = u === null ? null : { parent: wt._currentValue, pool: u }, l.memoizedState = {
      baseLanes: e,
      cachePool: u
    }, t !== null && Si(l, null), Rf(), _d(l), t !== null && Sa(t, l, a, !0), l.childLanes = n, null;
  }
  function Yi(t, l) {
    return l = qi(
      { mode: l.mode, children: l.children },
      t.mode
    ), l.ref = t.ref, t.child = l, l.return = t, l;
  }
  function Tm(t, l, e) {
    return Oa(l, t.child, null, e), t = Yi(l, l.pendingProps), t.flags |= 2, jl(l), l.memoizedState = null, t;
  }
  function sh(t, l, e) {
    var a = l.pendingProps, n = (l.flags & 128) !== 0;
    if (l.flags &= -129, t === null) {
      if (ft) {
        if (a.mode === "hidden")
          return t = Yi(l, a), l.lanes = 536870912, t.memoizedState = { baseLanes: 0, cachePool: null }, su(null, t);
        if (Df(l), (t = Ht) ? (t = K0(
          t,
          Jl
        ), t = t !== null && t.data === "&" ? t : null, t !== null && (l.memoizedState = {
          dehydrated: t,
          treeContext: Ve !== null ? { id: ce, overflow: fe } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, e = nd(t), e.return = l, l.child = e, tl = l, Ht = null)) : t = null, t === null) throw Le(l);
        return l.lanes = 536870912, null;
      }
      return Yi(l, a);
    }
    var u = t.memoizedState;
    if (u !== null) {
      var c = u.dehydrated;
      if (Df(l), n)
        if (l.flags & 256)
          l.flags &= -257, l = Tm(
            t,
            l,
            e
          );
        else if (l.memoizedState !== null)
          l.child = t.child, l.flags |= 128, l = null;
        else throw Error(f(558));
      else if (Kt || Sa(t, l, e, !1), n = (e & t.childLanes) !== 0, Kt || n) {
        if (Je.current === null) {
          if (a = Dt, a !== null && (c = cs(a, e), c !== 0 && c !== u.retryLane))
            throw u.retryLane = c, ga(t, c), Ol(a, t, c), kf;
          ac();
        }
        l = Tm(
          t,
          l,
          e
        );
      } else
        t = u.treeContext, Ht = Fl(c.nextSibling), tl = l, ft = !0, Xe = null, Jl = !1, t !== null && cd(l, t), l = Yi(l, a), l.flags |= 134221824;
      return l;
    }
    return t = ze(t.child, {
      mode: a.mode,
      children: a.children
    }), t.ref = l.ref, l.child = t, t.return = l, t;
  }
  function mn(t, l) {
    var e = l.ref;
    if (e === null)
      t !== null && t.ref !== null && (l.flags |= 4194816);
    else {
      if (typeof e != "function" && typeof e != "object")
        throw Error(f(284));
      (t === null || t.ref !== e) && (l.flags |= 4194816);
    }
  }
  function Pf(t, l, e, a, n) {
    return Ta(l), e = Hf(
      t,
      l,
      e,
      a,
      void 0,
      n
    ), a = jf(), t !== null && !Kt ? (Bf(t, l, n), Me(t, l, n)) : (ft && a && yi(l), l.flags |= 1, Ft(t, l, e, n), l.child);
  }
  function Em(t, l, e, a, n, u) {
    return Ta(l), l.updateQueue = null, e = Nd(
      l,
      a,
      e,
      n
    ), zd(t), a = jf(), t !== null && !Kt ? (Bf(t, l, u), Me(t, l, u)) : (ft && a && yi(l), l.flags |= 1, Ft(t, l, e, u), l.child);
  }
  function _m(t, l, e, a, n) {
    if (Ta(l), l.stateNode === null) {
      var u = en, c = e.contextType;
      typeof c == "object" && c !== null && (u = cl(c)), u = new e(a, u), l.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, u.updater = Ff, l.stateNode = u, u._reactInternals = l, u = l.stateNode, u.props = a, u.state = l.memoizedState, u.refs = {}, Nf(l), c = e.contextType, u.context = typeof c == "object" && c !== null ? cl(c) : en, u.state = l.memoizedState, c = e.getDerivedStateFromProps, typeof c == "function" && (Wf(
        l,
        e,
        c,
        a
      ), u.state = l.memoizedState), typeof e.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (c = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), c !== u.state && Ff.enqueueReplaceState(u, u.state, null), iu(l, a, u, n), uu(), u.state = l.memoizedState), typeof u.componentDidMount == "function" && (l.flags |= 4194308), a = !0;
    } else if (t === null) {
      u = l.stateNode;
      var s = l.memoizedProps, m = Ca(e, s);
      u.props = m;
      var S = u.context, N = e.contextType;
      c = en, typeof N == "object" && N !== null && (c = cl(N));
      var C = e.getDerivedStateFromProps;
      N = typeof C == "function" || typeof u.getSnapshotBeforeUpdate == "function", s = l.pendingProps !== s, N || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (s || S !== c) && om(
        l,
        u,
        a,
        c
      ), we = !1;
      var p = l.memoizedState;
      u.state = p, iu(l, a, u, n), uu(), S = l.memoizedState, s || p !== S || we ? (typeof C == "function" && (Wf(
        l,
        e,
        C,
        a
      ), S = l.memoizedState), (m = we || fm(
        l,
        e,
        m,
        a,
        p,
        S,
        c
      )) ? (N || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (l.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (l.flags |= 4194308), l.memoizedProps = a, l.memoizedState = S), u.props = a, u.state = S, u.context = c, a = m) : (typeof u.componentDidMount == "function" && (l.flags |= 4194308), a = !1);
    } else {
      u = l.stateNode, Of(t, l), c = l.memoizedProps, N = Ca(e, c), u.props = N, C = l.pendingProps, p = u.context, S = e.contextType, m = en, typeof S == "object" && S !== null && (m = cl(S)), s = e.getDerivedStateFromProps, (S = typeof s == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (c !== C || p !== m) && om(
        l,
        u,
        a,
        m
      ), we = !1, p = l.memoizedState, u.state = p, iu(l, a, u, n), uu();
      var z = l.memoizedState;
      c !== C || p !== z || we || t !== null && t.dependencies !== null && pi(t.dependencies) ? (typeof s == "function" && (Wf(
        l,
        e,
        s,
        a
      ), z = l.memoizedState), (N = we || fm(
        l,
        e,
        N,
        a,
        p,
        z,
        m
      ) || t !== null && t.dependencies !== null && pi(t.dependencies)) ? (S || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(a, z, m), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(
        a,
        z,
        m
      )), typeof u.componentDidUpdate == "function" && (l.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (l.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || c === t.memoizedProps && p === t.memoizedState || (l.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || c === t.memoizedProps && p === t.memoizedState || (l.flags |= 1024), l.memoizedProps = a, l.memoizedState = z), u.props = a, u.state = z, u.context = m, a = N) : (typeof u.componentDidUpdate != "function" || c === t.memoizedProps && p === t.memoizedState || (l.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || c === t.memoizedProps && p === t.memoizedState || (l.flags |= 1024), a = !1);
    }
    return u = a, mn(t, l), a = (l.flags & 128) !== 0, u || a ? (u = l.stateNode, e = a && typeof e.getDerivedStateFromError != "function" ? null : u.render(), l.flags |= 1, t !== null && a ? (l.child = Oa(
      l,
      t.child,
      null,
      n
    ), l.child = Oa(
      l,
      null,
      e,
      n
    )) : Ft(t, l, e, n), l.memoizedState = u.state, t = l.child) : t = Me(
      t,
      l,
      n
    ), t;
  }
  function zm(t, l, e, a) {
    return pa(), l.flags |= 256, Ft(t, l, e, a), l.child;
  }
  var to = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function lo(t) {
    return { baseLanes: t, cachePool: md() };
  }
  function eo(t, l, e) {
    return t = t !== null ? t.childLanes & ~e : 0, l && (t |= ql), t;
  }
  function Nm(t, l, e) {
    var a = l.pendingProps, n = !1, u = (l.flags & 128) !== 0, c;
    if ((c = u) || (c = t !== null && t.memoizedState === null ? !1 : (ol.current & 2) !== 0), c && (n = !0, l.flags &= -129), c = (l.flags & 32) !== 0, l.flags &= -33, t === null) {
      if (ft) {
        if (n ? We(l) : Fe(), (t = Ht) ? (t = K0(
          t,
          Jl
        ), t = t !== null && t.data !== "&" ? t : null, t !== null && (l.memoizedState = {
          dehydrated: t,
          treeContext: Ve !== null ? { id: ce, overflow: fe } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, e = nd(t), e.return = l, l.child = e, tl = l, Ht = null)) : t = null, t === null) throw Le(l);
        return er(t) ? l.lanes = 32 : l.lanes = 536870912, null;
      }
      return u = a.children, a = a.fallback, n ? (Fe(), n = l.mode, u = qi(
        { mode: "hidden", children: u },
        n
      ), a = ha(
        a,
        n,
        e,
        null
      ), u.return = l, a.return = l, u.sibling = a, l.child = u, a = l.child, a.memoizedState = lo(e), a.childLanes = eo(
        t,
        c,
        e
      ), l.memoizedState = to, su(null, a)) : (We(l), ao(l, u));
    }
    var s = t.memoizedState;
    if (s !== null) {
      var m = s.dehydrated;
      if (m !== null)
        return dh(
          t,
          l,
          u,
          c,
          a,
          m,
          s,
          e
        );
    }
    return n ? (Fe(), n = a.fallback, u = l.mode, s = t.child, m = s.sibling, a = ze(s, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = s.subtreeFlags & 1206910976, m !== null ? n = ze(m, n) : (n = ha(
      n,
      u,
      e,
      null
    ), n.flags |= 2), n.return = l, a.return = l, a.sibling = n, l.child = a, su(null, a), a = l.child, n = t.child.memoizedState, n === null ? n = lo(e) : (u = n.cachePool, u !== null ? (s = wt._currentValue, u = u.parent !== s ? { parent: s, pool: s } : u) : u = md(), n = {
      baseLanes: n.baseLanes | e,
      cachePool: u
    }), a.memoizedState = n, a.childLanes = eo(
      t,
      c,
      e
    ), l.memoizedState = to, su(t.child, a)) : (We(l), e = t.child, t = e.sibling, e = ze(e, {
      mode: "visible",
      children: a.children
    }), e.return = l, e.sibling = null, t !== null && (c = l.deletions, c === null ? (l.deletions = [t], l.flags |= 16) : c.push(t)), l.child = e, l.memoizedState = null, e);
  }
  function ao(t, l) {
    return l = qi(
      { mode: "visible", children: l },
      t.mode
    ), l.return = t, t.child = l;
  }
  function qi(t, l) {
    return t = El(22, t, null, l), t.lanes = 0, t;
  }
  function Gi(t, l, e) {
    return Oa(l, t.child, null, e), t = ao(
      l,
      l.pendingProps.children
    ), t.flags |= 2, l.memoizedState = null, t;
  }
  function dh(t, l, e, a, n, u, c, s) {
    if (e)
      return l.flags & 256 ? (We(l), l.flags &= -257, Gi(
        t,
        l,
        s
      )) : l.memoizedState !== null ? (Fe(), l.child = t.child, l.flags |= 128, null) : (Fe(), u = n.fallback, c = l.mode, n = qi(
        { mode: "visible", children: n.children },
        c
      ), u = ha(
        u,
        c,
        s,
        null
      ), u.flags |= 2, n.return = l, u.return = l, n.sibling = u, l.child = n, Oa(l, t.child, null, s), n = l.child, n.memoizedState = lo(s), n.childLanes = eo(
        t,
        a,
        s
      ), l.memoizedState = to, su(null, n));
    if (We(l), er(u)) {
      if (a = u.nextSibling && u.nextSibling.dataset, a) var m = a.dgst;
      return a = m, a !== "" && (n = Error(f(419)), n.stack = "", n.digest = a, Pn({ value: n, source: null, stack: null })), Gi(
        t,
        l,
        s
      );
    }
    if (Kt || Sa(t, l, s, !1), a = (s & t.childLanes) !== 0, Kt || a) {
      if (Je.current !== null)
        return Gi(
          t,
          l,
          s
        );
      if (a = Dt, a !== null && (n = cs(
        a,
        s
      ), n !== 0 && n !== c.retryLane))
        throw c.retryLane = n, ga(t, n), Ol(a, t, n), kf;
      return lr(u) || ac(), Gi(
        t,
        l,
        s
      );
    }
    return lr(u) ? (l.flags |= 192, l.child = t.child, null) : (t = c.treeContext, Ht = Fl(u.nextSibling), tl = l, ft = !0, Xe = null, Jl = !1, t !== null && cd(l, t), l = ao(
      l,
      n.children
    ), l.flags |= 134221824, l);
  }
  function Om(t, l, e) {
    t.lanes |= l;
    var a = t.alternate;
    a !== null && (a.lanes |= l), hi(t.return, l, e);
  }
  function Am(t) {
    for (var l = null; t !== null; ) {
      var e = t.alternate;
      e !== null && Oi(e) === null && (l = t), t = t.sibling;
    }
    return l;
  }
  function Vi(t, l, e, a, n, u) {
    var c = t.memoizedState;
    c === null ? t.memoizedState = {
      isBackwards: l,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: e,
      tailMode: n,
      treeForkCount: u
    } : (c.isBackwards = l, c.rendering = null, c.renderingStartTime = 0, c.last = a, c.tail = e, c.tailMode = n, c.treeForkCount = u);
  }
  function no(t) {
    var l = t.child;
    for (t.child = null; l !== null; ) {
      var e = l.sibling;
      l.sibling = t.child, t.child = l, l = e;
    }
  }
  function uo(t, l, e) {
    var a = l.pendingProps, n = a.revealOrder, u = a.tail;
    a = a.children;
    var c = ol.current;
    if (l.flags & 128)
      return cu(l, c), null;
    var s = (c & 2) !== 0;
    if (s ? (c = c & 1 | 2, l.flags |= 128) : c &= 1, cu(l, c), n === "backwards" && t !== null ? (no(t), Ft(t, l, a, e), no(t)) : Ft(t, l, a, e), a = ft ? kn : 0, !s && t !== null && (t.flags & 128) !== 0)
      t: for (t = l.child; t !== null; ) {
        if (t.tag === 13)
          t.memoizedState !== null && Om(t, e, l);
        else if (t.tag === 19)
          Om(t, e, l);
        else if (t.child !== null) {
          t.child.return = t, t = t.child;
          continue;
        }
        if (t === l) break t;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === l)
            break t;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    switch (n) {
      case "backwards":
        e = Am(l.child), e === null ? (n = l.child, l.child = null) : (n = e.sibling, e.sibling = null, no(l)), Vi(
          l,
          !0,
          n,
          null,
          u,
          a
        );
        break;
      case "unstable_legacy-backwards":
        for (e = null, n = l.child, l.child = null; n !== null; ) {
          if (t = n.alternate, t !== null && Oi(t) === null) {
            l.child = n;
            break;
          }
          t = n.sibling, n.sibling = e, e = n, n = t;
        }
        Vi(
          l,
          !0,
          e,
          null,
          u,
          a
        );
        break;
      case "together":
        Vi(
          l,
          !1,
          null,
          null,
          void 0,
          a
        );
        break;
      case "independent":
        l.memoizedState = null;
        break;
      default:
        e = Am(l.child), e === null ? (n = l.child, l.child = null) : (n = e.sibling, e.sibling = null), Vi(
          l,
          !1,
          n,
          e,
          u,
          a
        );
    }
    return l.child;
  }
  function Cm(t, l, e) {
    var a = l.pendingProps;
    return Qe(l, l.type, a.value), Ft(t, l, a.children, e), l.child;
  }
  function Me(t, l, e) {
    if (t !== null && (l.dependencies = t.dependencies), ta |= l.lanes, (e & l.childLanes) === 0)
      if (t !== null) {
        if (Sa(
          t,
          l,
          e,
          !1
        ), (e & l.childLanes) === 0)
          return null;
      } else return null;
    if (t !== null && l.child !== t.child)
      throw Error(f(153));
    if (l.child !== null) {
      for (t = l.child, e = ze(t, t.pendingProps), l.child = e, e.return = l; t.sibling !== null; )
        t = t.sibling, e = e.sibling = ze(t, t.pendingProps), e.return = l;
      e.sibling = null;
    }
    return l.child;
  }
  function io(t, l) {
    return (t.lanes & l) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && pi(t)));
  }
  function mh(t, l, e) {
    switch (l.tag) {
      case 3:
        Qa(l, l.stateNode.containerInfo), Qe(l, wt, t.memoizedState.cache), pa();
        break;
      case 27:
      case 5:
        Uc(l);
        break;
      case 4:
        Qa(l, l.stateNode.containerInfo);
        break;
      case 10:
        Qe(
          l,
          l.type,
          l.memoizedProps.value
        );
        break;
      case 31:
        if (l.memoizedState !== null)
          return l.flags |= 128, Df(l), null;
        break;
      case 13:
        var a = l.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null)
            return We(l), l.flags |= 128, null;
          a = Sa(
            t,
            l,
            e,
            !1
          );
          var n = l.child.childLanes;
          return a || (e & n) !== 0 ? Nm(t, l, e) : (We(l), t = Me(
            t,
            l,
            e
          ), t !== null ? t.sibling : null);
        }
        We(l);
        break;
      case 19:
        if (l.flags & 128)
          return uo(
            t,
            l,
            e
          );
        if (n = (t.flags & 128) !== 0, a = (e & l.childLanes) !== 0, a || (Sa(
          t,
          l,
          e,
          !1
        ), a = (e & l.childLanes) !== 0), n) {
          if (a)
            return uo(
              t,
              l,
              e
            );
          l.flags |= 128;
        }
        if (n = l.memoizedState, n !== null && (n.rendering = null, n.tail = null, n.lastEffect = null), cu(l, ol.current), a) break;
        return null;
      case 22:
        return l.lanes = 0, bm(
          t,
          l,
          e,
          l.pendingProps
        );
      case 24:
        Qe(l, wt, t.memoizedState.cache);
    }
    return Me(t, l, e);
  }
  function Rm(t, l, e) {
    if (t !== null)
      if (t.memoizedProps !== l.pendingProps)
        Kt = !0;
      else {
        if (!io(t, e) && (l.flags & 128) === 0)
          return Kt = !1, mh(
            t,
            l,
            e
          );
        Kt = (t.flags & 131072) !== 0;
      }
    else
      Kt = !1, ft && (l.flags & 1048576) !== 0 && id(l, kn, l.index);
    switch (l.lanes = 0, l.tag) {
      case 16:
        t: {
          var a = l.pendingProps;
          if (t = za(l.elementType), l.type = t, typeof t == "function")
            mf(t) ? (a = Ca(t, a), l.tag = 1, l = _m(
              null,
              l,
              t,
              a,
              e
            )) : (l.tag = 0, l = Pf(
              null,
              l,
              t,
              a,
              e
            ));
          else {
            if (t != null) {
              var n = t.$$typeof;
              if (n === j) {
                l.tag = 11, l = gm(
                  null,
                  l,
                  t,
                  a,
                  e
                );
                break t;
              } else if (n === pt) {
                l.tag = 14, l = hm(
                  null,
                  l,
                  t,
                  a,
                  e
                );
                break t;
              } else if (n === _t) {
                l.tag = 10, l.type = t, l = Cm(
                  null,
                  l,
                  e
                );
                break t;
              }
            }
            throw l = rt(t) || t, Error(f(306, l, ""));
          }
        }
        return l;
      case 0:
        return Pf(
          t,
          l,
          l.type,
          l.pendingProps,
          e
        );
      case 1:
        return a = l.type, n = Ca(
          a,
          l.pendingProps
        ), _m(
          t,
          l,
          a,
          n,
          e
        );
      case 3:
        t: {
          if (Qa(
            l,
            l.stateNode.containerInfo
          ), t === null) throw Error(f(387));
          a = l.pendingProps;
          var u = l.memoizedState;
          n = u.element, Of(t, l), iu(l, a, null, e);
          var c = l.memoizedState;
          if (a = c.cache, Qe(l, wt, a), a !== u.cache && Sf(
            l,
            [wt],
            e,
            !0
          ), uu(), a = c.element, u.isDehydrated)
            if (u = {
              element: a,
              isDehydrated: !1,
              cache: c.cache
            }, l.updateQueue.baseState = u, l.memoizedState = u, l.flags & 256) {
              l = zm(
                t,
                l,
                a,
                e
              );
              break t;
            } else if (a !== n) {
              n = wl(
                Error(f(424)),
                l
              ), Pn(n), l = zm(
                t,
                l,
                a,
                e
              );
              break t;
            } else
              for (t = l.stateNode.containerInfo, t.nodeType === 9 ? t = t.body : t = t.nodeName === "HTML" ? t.ownerDocument.body : t, Ht = Fl(t.firstChild), tl = l, ft = !0, Xe = null, Jl = !0, e = bd(
                l,
                null,
                a,
                e
              ), l.child = e; e; )
                e.flags = e.flags & -3 | 134221824, e = e.sibling;
          else {
            if (pa(), a === n) {
              l = Me(
                t,
                l,
                e
              );
              break t;
            }
            Ft(t, l, a, e);
          }
          l = l.child;
        }
        return l;
      case 26:
        return mn(t, l), t === null ? (e = tv(
          l.type,
          null,
          l.pendingProps,
          null
        )) ? l.memoizedState = e : ft || (l.stateNode = x0(
          l.type,
          l.pendingProps,
          ue.current,
          l
        )) : l.memoizedState = tv(
          l.type,
          t.memoizedProps,
          l.pendingProps,
          t.memoizedState
        ), null;
      case 27:
        return Uc(l), t === null && ft && (a = l.stateNode = F0(
          l.type,
          l.pendingProps,
          ue.current
        ), tl = l, Jl = !0, n = Ht, na(l.type) ? (ar = n, Ht = Fl(a.firstChild)) : Ht = n), Ft(
          t,
          l,
          l.pendingProps.children,
          e
        ), mn(t, l), t === null && (l.flags |= 4194304), l.child;
      case 5:
        return t === null && ft && ((n = a = Ht) && (a = c1(
          a,
          l.type,
          l.pendingProps,
          Jl
        ), a !== null ? (l.stateNode = a, tl = l, Ht = Fl(a.firstChild), Jl = !1, n = !0) : n = !1), n || Le(l)), Uc(l), n = l.type, u = l.pendingProps, c = t !== null ? t.memoizedProps : null, a = u.children, Jo(n, u) ? a = null : c !== null && Jo(n, c) && (l.flags |= 32), l.memoizedState !== null && (n = Hf(
          t,
          l,
          eh,
          null,
          null,
          e
        ), Dn._currentValue = n), mn(t, l), Ft(t, l, a, e), l.child;
      case 6:
        return t === null && ft && ((t = e = Ht) && (e = f1(
          e,
          l.pendingProps,
          Jl
        ), e !== null ? (l.stateNode = e, tl = l, Ht = null, t = !0) : t = !1), t || Le(l)), null;
      case 13:
        return Nm(t, l, e);
      case 4:
        return Qa(
          l,
          l.stateNode.containerInfo
        ), a = l.pendingProps, t === null ? l.child = Oa(
          l,
          null,
          a,
          e
        ) : Ft(t, l, a, e), l.child;
      case 11:
        return gm(
          t,
          l,
          l.type,
          l.pendingProps,
          e
        );
      case 7:
        return a = l.pendingProps, mn(t, l), Ft(t, l, a, e), l.child;
      case 8:
        return Ft(
          t,
          l,
          l.pendingProps.children,
          e
        ), l.child;
      case 12:
        return Ft(
          t,
          l,
          l.pendingProps.children,
          e
        ), l.child;
      case 10:
        return Cm(t, l, e);
      case 9:
        return n = l.type._context, a = l.pendingProps.children, Ta(l), n = cl(n), a = a(n), l.flags |= 1, Ft(t, l, a, e), l.child;
      case 14:
        return hm(
          t,
          l,
          l.type,
          l.pendingProps,
          e
        );
      case 15:
        return pm(
          t,
          l,
          l.type,
          l.pendingProps,
          e
        );
      case 19:
        return uo(t, l, e);
      case 31:
        return sh(t, l, e);
      case 22:
        return bm(
          t,
          l,
          e,
          l.pendingProps
        );
      case 24:
        return Ta(l), a = cl(wt), t === null ? (n = _f(), n === null && (n = Dt, u = Tf(), n.pooledCache = u, u.refCount++, u !== null && (n.pooledCacheLanes |= e), n = u), l.memoizedState = { parent: a, cache: n }, Nf(l), Qe(l, wt, n)) : ((t.lanes & e) !== 0 && (Of(t, l), iu(l, null, null, e), uu()), n = t.memoizedState, u = l.memoizedState, n.parent !== a ? (n = { parent: a, cache: a }, l.memoizedState = n, l.lanes === 0 && (l.memoizedState = l.updateQueue.baseState = n), Qe(l, wt, a)) : (a = u.cache, Qe(l, wt, a), a !== n.cache && Sf(
          l,
          [wt],
          e,
          !0
        ))), Ft(
          t,
          l,
          l.pendingProps.children,
          e
        ), l.child;
      case 30:
        return l.stateNode === null && (l.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), a = l.pendingProps, a.name != null && a.name !== "auto" ? l.flags |= t === null ? 18882560 : 18874368 : ft && yi(l), t !== null && t.memoizedProps.name !== a.name ? l.flags |= 4194816 : mn(t, l), Ft(t, l, a.children, e), l.child;
      case 29:
        throw l.pendingProps;
    }
    throw Error(f(156, l.tag));
  }
  function De(t) {
    t.flags |= 4;
  }
  function co(t, l, e, a, n) {
    var u;
    if ((u = (t.mode & 32) !== 0) && (u = e === null ? nv(l, a) : nv(l, a) && (a.src !== e.src || a.srcSet !== e.srcSet)), u) {
      if (t.flags |= 16777216, (n & 335544128) === n)
        if (t.stateNode.complete) t.flags |= 8192;
        else if (r0()) t.flags |= 8192;
        else
          throw Na = Ei, zf;
    } else t.flags &= -16777217;
  }
  function Mm(t, l) {
    if (l.type !== "stylesheet" || (l.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (t.flags |= 16777216, !uv(l))
      if (r0()) t.flags |= 8192;
      else
        throw Na = Ei, zf;
  }
  function Xi(t, l) {
    l !== null && (t.flags |= 4), t.flags & 16384 && (l = t.tag !== 22 ? ns() : 536870912, t.lanes |= l, pn |= l);
  }
  function du(t, l) {
    if (!ft)
      switch (t.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var e = t.tail, a = null; e !== null; )
            e.alternate !== null && (a = e), e = e.sibling;
          a === null ? l || t.tail === null ? t.tail = null : t.tail.sibling = null : a.sibling = null;
          break;
        default:
          for (l = t.tail, e = null; l !== null; )
            l.alternate !== null && (e = l), l = l.sibling;
          e === null ? t.tail = null : e.sibling = null;
      }
  }
  function jt(t) {
    var l = t.alternate !== null && t.alternate.child === t.child, e = 0, a = 0;
    if (l)
      for (var n = t.child; n !== null; )
        e |= n.lanes | n.childLanes, a |= n.subtreeFlags & 1206910976, a |= n.flags & 1206910976, n.return = t, n = n.sibling;
    else
      for (n = t.child; n !== null; )
        e |= n.lanes | n.childLanes, a |= n.subtreeFlags, a |= n.flags, n.return = t, n = n.sibling;
    return t.subtreeFlags |= a, t.childLanes = e, l;
  }
  function vh(t, l, e) {
    var a = l.pendingProps;
    switch (gf(l), l.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return jt(l), null;
      case 1:
        return jt(l), null;
      case 3:
        return e = l.stateNode, a = null, t !== null && (a = t.memoizedState.cache), l.memoizedState.cache !== a && (l.flags |= 2048), Ae(wt), je(), e.pendingContext && (e.context = e.pendingContext, e.pendingContext = null), (t === null || t.child === null) && (un(l) ? De(l) : t === null || t.memoizedState.isDehydrated && (l.flags & 256) === 0 || (l.flags |= 1024, pf())), jt(l), null;
      case 26:
        var n = l.type, u = l.memoizedState;
        return t === null ? (De(l), u !== null ? (jt(l), Mm(l, u)) : (jt(l), co(
          l,
          n,
          null,
          a,
          e
        ))) : u ? u !== t.memoizedState ? (De(l), jt(l), Mm(l, u)) : (jt(l), l.flags &= -16777217) : (t = t.memoizedProps, t !== a && De(l), jt(l), co(
          l,
          n,
          t,
          a,
          e
        )), null;
      case 27:
        if ($u(l), e = ue.current, n = l.type, t !== null && l.stateNode != null)
          t.memoizedProps !== a && De(l);
        else {
          if (!a) {
            if (l.stateNode === null)
              throw Error(f(166));
            return jt(l), l.subtreeFlags &= -33554433, null;
          }
          t = Ll.current, un(l) ? fd(l) : (t = F0(n, a, e), l.stateNode = t, De(l));
        }
        return jt(l), l.subtreeFlags &= -33554433, null;
      case 5:
        if ($u(l), n = l.type, t !== null && l.stateNode != null)
          t.memoizedProps !== a && De(l);
        else {
          if (!a) {
            if (l.stateNode === null)
              throw Error(f(166));
            return jt(l), l.subtreeFlags &= -33554433, null;
          }
          if (u = Ll.current, un(l))
            fd(l);
          else {
            var c = _u(
              ue.current
            );
            switch (u) {
              case 1:
                u = c.createElementNS(
                  "http://www.w3.org/2000/svg",
                  n
                );
                break;
              case 2:
                u = c.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  n
                );
                break;
              default:
                switch (n) {
                  case "svg":
                    u = c.createElementNS(
                      "http://www.w3.org/2000/svg",
                      n
                    );
                    break;
                  case "math":
                    u = c.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      n
                    );
                    break;
                  case "script":
                    u = c.createElement("div"), u.innerHTML = "<script><\/script>", u = u.removeChild(
                      u.firstChild
                    );
                    break;
                  case "select":
                    u = typeof a.is == "string" ? c.createElement("select", {
                      is: a.is
                    }) : c.createElement("select"), a.multiple ? u.multiple = !0 : a.size && (u.size = a.size);
                    break;
                  default:
                    u = typeof a.is == "string" ? c.createElement(n, { is: a.is }) : c.createElement(n);
                }
            }
            u[il] = l, u[Tl] = a;
            t: for (c = l.child; c !== null; ) {
              if (c.tag === 5 || c.tag === 6)
                u.appendChild(c.stateNode);
              else if (c.tag !== 4 && c.tag !== 27 && c.child !== null) {
                c.child.return = c, c = c.child;
                continue;
              }
              if (c === l) break t;
              for (; c.sibling === null; ) {
                if (c.return === null || c.return === l)
                  break t;
                c = c.return;
              }
              c.sibling.return = c.return, c = c.sibling;
            }
            l.stateNode = u;
            t: switch (sl(u, n, a), n) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                a = !!a.autoFocus;
                break t;
              case "img":
                a = !0;
                break t;
              default:
                a = !1;
            }
            a && De(l);
          }
        }
        return jt(l), l.subtreeFlags &= -33554433, co(
          l,
          l.type,
          t === null ? null : t.memoizedProps,
          l.pendingProps,
          e
        ), null;
      case 6:
        if (t && l.stateNode != null)
          t.memoizedProps !== a && De(l);
        else {
          if (typeof a != "string" && l.stateNode === null)
            throw Error(f(166));
          if (t = ue.current, un(l)) {
            if (t = l.stateNode, e = l.memoizedProps, a = null, n = tl, n !== null)
              switch (n.tag) {
                case 27:
                case 5:
                  a = n.memoizedProps;
              }
            t[il] = l, t = !!(t.nodeValue === e || a !== null && a.suppressHydrationWarning === !0 || R0(t.nodeValue, e)), t || Le(l, !0);
          } else
            t = _u(t).createTextNode(
              a
            ), t[il] = l, l.stateNode = t;
        }
        return jt(l), null;
      case 31:
        if (e = l.memoizedState, t === null || t.memoizedState !== null) {
          if (a = un(l), e !== null) {
            if (t === null) {
              if (!a) throw Error(f(318));
              if (t = l.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(f(557));
              t[il] = l;
            } else
              pa(), (l.flags & 128) === 0 && (l.memoizedState = null), l.flags |= 4;
            jt(l), t = !1;
          } else
            e = pf(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = e), t = !0;
          if (!t)
            return l.flags & 256 ? (jl(l), l) : (jl(l), null);
          if ((l.flags & 128) !== 0)
            throw Error(f(558));
        }
        return jt(l), null;
      case 13:
        if (a = l.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (n = un(l), a !== null && a.dehydrated !== null) {
            if (t === null) {
              if (!n) throw Error(f(318));
              if (n = l.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(f(317));
              n[il] = l;
            } else
              pa(), (l.flags & 128) === 0 && (l.memoizedState = null), l.flags |= 4;
            jt(l), n = !1;
          } else
            n = pf(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = n), n = !0;
          if (!n)
            return l.flags & 256 ? (jl(l), l) : (jl(l), null);
        }
        return jl(l), (l.flags & 128) !== 0 ? (l.lanes = e, l) : (e = a !== null, t = t !== null && t.memoizedState !== null, e && (a = l.child, n = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (n = a.alternate.memoizedState.cachePool.pool), u = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (u = a.memoizedState.cachePool.pool), u !== n && (a.flags |= 2048)), e !== t && e && (l.child.flags |= 8192), Xi(l, l.updateQueue), jt(l), null);
      case 4:
        return je(), t === null && Qo(l.stateNode.containerInfo), l.flags |= 67108864, jt(l), null;
      case 10:
        return Ae(l.type), jt(l), null;
      case 19:
        if (Uf(l), a = l.memoizedState, a === null) return jt(l), null;
        if (n = (l.flags & 128) !== 0, u = a.rendering, u === null)
          if (n) du(a, !1);
          else {
            if (Vt !== 0 || t !== null && (t.flags & 128) !== 0)
              for (t = l.child; t !== null; ) {
                if (u = Oi(t), u !== null) {
                  for (l.flags |= 128, du(a, !1), t = u.updateQueue, l.updateQueue = t, Xi(l, t), l.subtreeFlags = 0, t = e, e = l.child; e !== null; )
                    ad(e, t), e = e.sibling;
                  return cu(
                    l,
                    ol.current & 1 | 2
                  ), ft && Ne(l, a.treeForkCount), l.child;
                }
                t = t.sibling;
              }
            a.tail !== null && Ml() > Pi && (l.flags |= 128, n = !0, du(a, !1), l.lanes = 4194304);
          }
        else {
          if (!n)
            if (t = Oi(u), t !== null) {
              if (l.flags |= 128, n = !0, t = t.updateQueue, l.updateQueue = t, Xi(l, t), du(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !u.alternate && !ft)
                return jt(l), null;
            } else
              2 * Ml() - a.renderingStartTime > Pi && e !== 536870912 && (l.flags |= 128, n = !0, du(a, !1), l.lanes = 4194304);
          a.isBackwards ? (u.sibling = l.child, l.child = u) : (t = a.last, t !== null ? t.sibling = u : l.child = u, a.last = u);
        }
        if (a.tail !== null) {
          t = a.tail;
          t: {
            for (e = t; e !== null; ) {
              if (e.alternate !== null) {
                e = !1;
                break t;
              }
              e = e.sibling;
            }
            e = !0;
          }
          return a.rendering = t, a.tail = t.sibling, a.renderingStartTime = Ml(), t.sibling = null, u = ol.current, u = n ? u & 1 | 2 : u & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !e || ft ? cu(l, u) : (e = u, St(fl, l), St(ol, e), ml === null && (ml = l)), ft && Ne(l, a.treeForkCount), t;
        }
        return jt(l), null;
      case 22:
      case 23:
        return jl(l), Mf(), a = l.memoizedState !== null, t !== null ? t.memoizedState !== null !== a && (l.flags |= 8192) : a && (l.flags |= 8192), a ? (e & 536870912) !== 0 && (l.flags & 128) === 0 && (jt(l), l.subtreeFlags & 6 && (l.flags |= 8192)) : jt(l), e = l.updateQueue, e !== null && Xi(l, e.retryQueue), e = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), a = null, l.memoizedState !== null && l.memoizedState.cachePool !== null && (a = l.memoizedState.cachePool.pool), a !== e && (l.flags |= 2048), t !== null && Bt(_a), null;
      case 24:
        return e = null, t !== null && (e = t.memoizedState.cache), l.memoizedState.cache !== e && (l.flags |= 2048), Ae(wt), jt(l), null;
      case 25:
        return null;
      case 30:
        return l.flags |= 33554432, jt(l), null;
    }
    throw Error(f(156, l.tag));
  }
  function yh(t, l) {
    switch (gf(l), l.tag) {
      case 1:
        return t = l.flags, t & 65536 ? (l.flags = t & -65537 | 128, l) : null;
      case 3:
        return Ae(wt), je(), t = l.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (l.flags = t & -65537 | 128, l) : null;
      case 26:
      case 27:
      case 5:
        return $u(l), null;
      case 31:
        if (l.memoizedState !== null) {
          if (jl(l), l.alternate === null)
            throw Error(f(340));
          pa();
        }
        return t = l.flags, t & 65536 ? (l.flags = t & -65537 | 128, l) : null;
      case 13:
        if (jl(l), t = l.memoizedState, t !== null && t.dehydrated !== null) {
          if (l.alternate === null)
            throw Error(f(340));
          pa();
        }
        return t = l.flags, t & 65536 ? (l.flags = t & -65537 | 128, l) : null;
      case 19:
        return Uf(l), t = l.flags, t & 65536 ? (l.flags = t & -65537 | 128, t = l.memoizedState, t !== null && (t.rendering = null, t.tail = null), l.flags |= 4, l) : null;
      case 4:
        return je(), null;
      case 10:
        return Ae(l.type), null;
      case 22:
      case 23:
        return jl(l), Mf(), t !== null && Bt(_a), t = l.flags, t & 65536 ? (l.flags = t & -65537 | 128, l) : null;
      case 24:
        return Ae(wt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Dm(t, l) {
    switch (gf(l), l.tag) {
      case 3:
        Ae(wt), je();
        break;
      case 26:
      case 27:
      case 5:
        $u(l);
        break;
      case 4:
        je();
        break;
      case 31:
        l.memoizedState !== null && jl(l);
        break;
      case 13:
        jl(l);
        break;
      case 19:
        Uf(l);
        break;
      case 10:
        Ae(l.type);
        break;
      case 22:
      case 23:
        jl(l), Mf(), t !== null && Bt(_a);
        break;
      case 24:
        Ae(wt);
    }
  }
  function mu(t, l) {
    try {
      var e = l.updateQueue, a = e !== null ? e.lastEffect : null;
      if (a !== null) {
        var n = a.next;
        e = n;
        do {
          if ((e.tag & t) === t) {
            a = void 0;
            var u = e.create, c = e.inst;
            a = u(), c.destroy = a;
          }
          e = e.next;
        } while (e !== n);
      }
    } catch (s) {
      At(l, l.return, s);
    }
  }
  function Ie(t, l, e) {
    try {
      var a = l.updateQueue, n = a !== null ? a.lastEffect : null;
      if (n !== null) {
        var u = n.next;
        a = u;
        do {
          if ((a.tag & t) === t) {
            var c = a.inst, s = c.destroy;
            if (s !== void 0) {
              c.destroy = void 0, n = l;
              var m = e, S = s;
              try {
                S();
              } catch (N) {
                At(
                  n,
                  m,
                  N
                );
              }
            }
          }
          a = a.next;
        } while (a !== u);
      }
    } catch (N) {
      At(l, l.return, N);
    }
  }
  function Um(t) {
    var l = t.updateQueue;
    if (l !== null) {
      var e = t.stateNode;
      try {
        Td(l, e);
      } catch (a) {
        At(t, t.return, a);
      }
    }
  }
  function xm(t, l, e) {
    e.props = Ca(
      t.type,
      t.memoizedProps
    ), e.state = t.memoizedState;
    try {
      e.componentWillUnmount();
    } catch (a) {
      At(t, l, a);
    }
  }
  function oe(t, l) {
    try {
      var e = t.ref;
      if (e !== null) {
        switch (t.tag) {
          case 26:
          case 27:
          case 5:
            var a = t.stateNode;
            break;
          case 30:
            var n = t.stateNode, u = Ee(t.memoizedProps, n);
            (n.ref === null || n.ref.name !== u) && (n.ref = V0(u)), a = n.ref;
            break;
          case 7:
            if (t.stateNode === null) {
              var c = new Vl(t);
              h(
                t.child,
                !1,
                u1,
                c,
                void 0,
                void 0
              ), t.stateNode = c;
            }
            a = t.stateNode;
            break;
          default:
            a = t.stateNode;
        }
        typeof e == "function" ? t.refCleanup = e(a) : e.current = a;
      }
    } catch (s) {
      At(t, l, s);
    }
  }
  function rl(t, l) {
    var e = t.ref, a = t.refCleanup;
    if (e !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (n) {
          At(t, l, n);
        } finally {
          t.refCleanup = null, t = t.alternate, t != null && (t.refCleanup = null);
        }
      else if (typeof e == "function")
        try {
          e(null);
        } catch (n) {
          At(t, l, n);
        }
      else e.current = null;
  }
  function Li(t, l) {
    if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && t.alternate === null && l !== null)
      for (var e = 0; e < l.length; e++)
        $0(
          t.stateNode,
          l[e]
        );
  }
  function Hm(t) {
    for (var l = t.return; l !== null && (oo(l) && $0(t.stateNode, l.stateNode), !fo(l)); )
      l = l.return;
  }
  function vu(t) {
    for (var l = t.return; l !== null && (oo(l) && i1(t.stateNode, l.stateNode), !fo(l)); )
      l = l.return;
  }
  function fo(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 27;
  }
  function oo(t) {
    return t && t.tag === 7 && t.stateNode !== null;
  }
  function ro(t) {
    var l = t.type, e = t.memoizedProps, a = t.stateNode;
    try {
      t: switch (l) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          e.autoFocus && a.focus();
          break t;
        case "img":
          e.src ? a.src = e.src : e.srcSet && (a.srcset = e.srcSet);
      }
    } catch (n) {
      At(t, t.return, n);
    }
  }
  function so(t, l, e) {
    try {
      var a = t.stateNode;
      Xh(a, t.type, e, l), a[Tl] = l;
    } catch (n) {
      At(t, t.return, n);
    }
  }
  function jm(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && na(t.type) || t.tag === 4;
  }
  function mo(t) {
    t: for (; ; ) {
      for (; t.sibling === null; ) {
        if (t.return === null || jm(t.return)) return null;
        t = t.return;
      }
      for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
        if (t.tag === 27 && na(t.type) || t.flags & 2 || t.child === null || t.tag === 4) continue t;
        t.child.return = t, t = t.child;
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function vo(t, l, e, a) {
    var n = t.tag;
    if (n === 5 || n === 6)
      n = t.stateNode, l ? (e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e).insertBefore(n, l) : (l = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, l.appendChild(n), e = e._reactRootContainer, e != null || l.onclick !== null || (l.onclick = ie)), Li(t, a), Tt = !0;
    else if (n !== 4 && (n === 27 && (Li(t, a), a = null, na(t.type) && (e = t.stateNode, l = null)), t = t.child, t !== null))
      for (vo(
        t,
        l,
        e,
        a
      ), t = t.sibling; t !== null; )
        vo(
          t,
          l,
          e,
          a
        ), t = t.sibling;
  }
  function Qi(t, l, e, a) {
    var n = t.tag;
    if (n === 5 || n === 6)
      n = t.stateNode, l ? e.insertBefore(n, l) : e.appendChild(n), Li(t, a), Tt = !0;
    else if (n !== 4 && (n === 27 && (Li(t, a), a = null, na(t.type) && (e = t.stateNode)), t = t.child, t !== null))
      for (Qi(
        t,
        l,
        e,
        a
      ), t = t.sibling; t !== null; )
        Qi(
          t,
          l,
          e,
          a
        ), t = t.sibling;
  }
  function Bm(t) {
    var l = t.stateNode, e = t.memoizedProps;
    try {
      for (var a = t.type, n = l.attributes; n.length; )
        l.removeAttributeNode(n[0]);
      sl(l, a, e), l[il] = t, l[Tl] = e;
    } catch (u) {
      At(t, t.return, u);
    }
  }
  var Zi = !1, Bl = null;
  function Ym(t) {
    (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && (Zi = !0);
  }
  var re = null;
  function qm() {
    var t = re;
    return re = null, t;
  }
  var _l = 0;
  function vn(t, l, e, a, n) {
    return _l = 0, Gm(
      t.child,
      l,
      e,
      a,
      n
    );
  }
  function Gm(t, l, e, a, n) {
    for (var u = !1; t !== null; ) {
      if (t.tag === 5) {
        var c = t.stateNode;
        if (a !== null) {
          var s = Io(c);
          a.push(s), s.view && (u = !0);
        } else
          u || Io(c).view && (u = !0);
        Zi = !0, q0(
          c,
          _l === 0 ? l : l + "_" + _l,
          e
        ), _l++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && n || Gm(
        t.child,
        l,
        e,
        a,
        n
      ) && (u = !0));
      t = t.sibling;
    }
    return u;
  }
  function se(t, l) {
    for (; t !== null; )
      t.tag === 5 ? G0(t.stateNode, t.memoizedProps) : (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && l || se(
        t.child,
        l
      )), t = t.sibling;
  }
  function wi(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if ((t.tag !== 22 || t.memoizedState === null) && (wi(t), t.tag === 30 && (t.flags & 18874368) !== 0 && t.stateNode.paired)) {
          var l = t.memoizedProps;
          if (l.name == null || l.name === "auto")
            throw Error(f(544));
          var e = l.name;
          l = _e(l.default, l.share), l !== "none" && (vn(
            t,
            e,
            l,
            null,
            !1
          ) || se(t.child, !1));
        }
        t = t.sibling;
      }
  }
  function yo(t, l) {
    if (t.tag === 30) {
      var e = t.stateNode, a = t.memoizedProps, n = Ee(a, e), u = _e(
        a.default,
        e.paired ? a.share : a.enter
      );
      u !== "none" ? vn(t, n, u, null, !1) ? (wi(t), e.paired || l || En(t, a.onEnter)) : se(t.child, !1) : wi(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        yo(t, l), t = t.sibling;
    else wi(t);
  }
  function go(t) {
    if (Bl !== null && Bl.size !== 0) {
      var l = Bl;
      if ((t.subtreeFlags & 18874368) !== 0)
        for (t = t.child; t !== null; ) {
          if (t.tag !== 22 || t.memoizedState === null) {
            if (t.tag === 30 && (t.flags & 18874368) !== 0) {
              var e = t.memoizedProps, a = e.name;
              if (a != null && a !== "auto") {
                var n = l.get(a);
                if (n !== void 0) {
                  var u = _e(
                    e.default,
                    e.share
                  );
                  if (u !== "none" && (vn(
                    t,
                    a,
                    u,
                    null,
                    !1
                  ) ? (u = t.stateNode, n.paired = u, u.paired = n, En(t, e.onShare)) : se(t.child, !1)), l.delete(a), l.size === 0) break;
                }
              }
            }
            go(t);
          }
          t = t.sibling;
        }
    }
  }
  function ho(t) {
    if (t.tag === 30) {
      var l = t.memoizedProps, e = Ee(l, t.stateNode), a = Bl !== null ? Bl.get(e) : void 0, n = _e(
        l.default,
        a !== void 0 ? l.share : l.exit
      );
      n !== "none" && (vn(t, e, n, null, !1) ? a !== void 0 ? (n = t.stateNode, a.paired = n, n.paired = a, Bl.delete(e), En(t, l.onShare)) : En(t, l.onExit) : se(t.child, !1)), Bl !== null && go(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        ho(t), t = t.sibling;
    else
      Bl !== null && go(t);
  }
  function Vm(t) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var l = t.memoizedProps, e = Ee(l, t.stateNode);
        l = _e(l.default, l.update), t.flags &= -5, l !== "none" && vn(
          t,
          e,
          l,
          t.memoizedState = [],
          !1
        );
      } else
        (t.subtreeFlags & 33554432) !== 0 && Vm(t);
      t = t.sibling;
    }
  }
  function po(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if (t.tag !== 22 || t.memoizedState === null) {
          if (t.tag === 30 && (t.flags & 18874368) !== 0) {
            var l = t.stateNode;
            l.paired !== null && (l.paired = null, se(t.child, !1));
          }
          po(t);
        }
        t = t.sibling;
      }
  }
  function $i(t) {
    if (t.tag === 30)
      t.stateNode.paired = null, se(t.child, !1), po(t);
    else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        $i(t), t = t.sibling;
    else po(t);
  }
  function Xm(t) {
    for (t = t.child; t !== null; )
      t.tag === 30 ? se(t.child, !1) : (t.subtreeFlags & 33554432) !== 0 && Xm(t), t = t.sibling;
  }
  function bo(t, l, e, a, n, u, c) {
    for (var s = !1; l !== null; ) {
      if (l.tag === 5) {
        var m = l.stateNode;
        if (u !== null && _l < u.length) {
          var S = u[_l], N = Io(m);
          (S.view || N.view) && (s = !0);
          var C;
          if (C = (t.flags & 4) === 0)
            if (N.clip) C = !0;
            else {
              C = S.rect;
              var p = N.rect;
              C = C.y !== p.y || C.x !== p.x || C.height !== p.height || C.width !== p.width;
            }
          C && (t.flags |= 4), N.abs ? N = !S.abs : (S = S.rect, N = N.rect, N = S.height !== N.height || S.width !== N.width), N && (t.flags |= 32);
        } else t.flags |= 32;
        (t.flags & 4) !== 0 && q0(
          m,
          _l === 0 ? e : e + "_" + _l,
          n
        ), s && (t.flags & 4) !== 0 || (re === null && (re = []), re.push(
          m,
          _l === 0 ? a : a + "_" + _l,
          l.memoizedProps
        )), _l++;
      } else (l.tag !== 22 || l.memoizedState === null) && (l.tag === 30 && c ? t.flags |= l.flags & 32 : bo(
        t,
        l.child,
        e,
        a,
        n,
        u,
        c
      ) && (s = !0));
      l = l.sibling;
    }
    return s;
  }
  function Lm(t, l) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var e = t.memoizedProps, a = t.stateNode, n = Ee(e, a), u = _e(e.default, e.update), c;
        c = t.memoizedState, t.memoizedState = null, a = t;
        var s = t.child;
        _l = 0, n = bo(
          a,
          s,
          n,
          n,
          u,
          c,
          !1
        ), (t.flags & 4) !== 0 && n && En(t, e.onUpdate);
      } else
        (t.subtreeFlags & 33554432) !== 0 && Lm(t);
      t = t.sibling;
    }
  }
  var ll = !1, Nt = !1, de = !1, So = !1, Qm = typeof WeakSet == "function" ? WeakSet : Set, el = null, me = !1, yu = !1, Ki = !1, To = !1;
  function gh(t, l, e) {
    if (t = t.containerInfo, $o = Un, t = Ks(t), uf(t)) {
      if ("selectionStart" in t)
        var a = {
          start: t.selectionStart,
          end: t.selectionEnd
        };
      else
        t: {
          a = (a = t.ownerDocument) && a.defaultView || window;
          var n = a.getSelection && a.getSelection();
          if (n && n.rangeCount !== 0) {
            a = n.anchorNode;
            var u = n.anchorOffset, c = n.focusNode;
            n = n.focusOffset;
            try {
              a.nodeType, c.nodeType;
            } catch {
              a = null;
              break t;
            }
            var s = 0, m = -1, S = -1, N = 0, C = 0, p = t, z = null;
            l: for (; ; ) {
              for (var Y; p !== a || u !== 0 && p.nodeType !== 3 || (m = s + u), p !== c || n !== 0 && p.nodeType !== 3 || (S = s + n), p.nodeType === 3 && (s += p.nodeValue.length), (Y = p.firstChild) !== null; )
                z = p, p = Y;
              for (; ; ) {
                if (p === t) break l;
                if (z === a && ++N === u && (m = s), z === c && ++C === n && (S = s), (Y = p.nextSibling) !== null) break;
                p = z, z = p.parentNode;
              }
              p = Y;
            }
            a = m === -1 || S === -1 ? null : { start: m, end: S };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (Ko = { focusedElem: t, selectionRange: a }, Un = !1, e = (e & 335544064) === e, el = l, l = e ? 9270 : 1024; el !== null; ) {
      if (t = el, e && (a = t.deletions, a !== null))
        for (u = 0; u < a.length; u++)
          e && ho(a[u]);
      if (t.alternate === null && (t.flags & 2) !== 0)
        e && Ym(t), Ji(e);
      else {
        if (t.tag === 22) {
          if (a = t.alternate, t.memoizedState !== null) {
            a !== null && a.memoizedState === null && e && ho(a), Ji(e);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            e && Ym(t), Ji(e);
            continue;
          }
        }
        a = t.child, (t.subtreeFlags & l) !== 0 && a !== null ? (a.return = t, el = a) : (e && Vm(t), Ji(e));
      }
    }
    Bl = null;
  }
  function Ji(t) {
    for (; el !== null; ) {
      var l = el, e = t, a = l.alternate, n = l.flags;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((n & 1024) !== 0 && a !== null) {
            e = void 0, n = a.memoizedProps, a = a.memoizedState;
            var u = l.stateNode;
            try {
              var c = Ca(
                l.type,
                n
              );
              e = u.getSnapshotBeforeUpdate(
                c,
                a
              ), u.__reactInternalSnapshotBeforeUpdate = e;
            } catch (s) {
              At(l, l.return, s);
            }
          }
          break;
        case 3:
          if ((n & 1024) !== 0) {
            if (a = l.stateNode.containerInfo, e = a.nodeType, e === 9)
              tr(a);
            else if (e === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  tr(a);
                  break;
                default:
                  a.textContent = "";
              }
          }
          break;
        case 5:
        case 26:
        case 27:
        case 6:
        case 4:
        case 17:
          break;
        case 30:
          e && a !== null && (e = Ee(
            a.memoizedProps,
            a.stateNode
          ), n = l.memoizedProps, n = _e(n.default, n.update), n !== "none" && vn(
            a,
            e,
            n,
            a.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((n & 1024) !== 0) throw Error(f(163));
      }
      if (a = l.sibling, a !== null) {
        a.return = l.return, el = a;
        break;
      }
      el = l.return;
    }
  }
  function Zm(t, l, e) {
    var a = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        ve(t, e), a & 4 && mu(5, e);
        break;
      case 1:
        if (ve(t, e), a & 4)
          if (t = e.stateNode, l === null)
            try {
              t.componentDidMount();
            } catch (c) {
              At(e, e.return, c);
            }
          else {
            var n = Ca(
              e.type,
              l.memoizedProps
            );
            l = l.memoizedState;
            try {
              t.componentDidUpdate(
                n,
                l,
                t.__reactInternalSnapshotBeforeUpdate
              );
            } catch (c) {
              At(
                e,
                e.return,
                c
              );
            }
          }
        a & 64 && Um(e), a & 512 && oe(e, e.return);
        break;
      case 3:
        if (ve(t, e), a & 64 && (t = e.updateQueue, t !== null)) {
          if (l = null, e.child !== null)
            switch (e.child.tag) {
              case 27:
              case 5:
                l = e.child.stateNode;
                break;
              case 1:
                l = e.child.stateNode;
            }
          try {
            Td(t, l);
          } catch (c) {
            At(e, e.return, c);
          }
        }
        break;
      case 27:
        l === null && a & 4 && Bm(e);
      case 26:
      case 5:
        ve(t, e), l === null && a & 4 && ro(e), a & 512 && oe(e, e.return);
        break;
      case 12:
        ve(t, e);
        break;
      case 31:
        ve(t, e), a & 4 && Jm(t, e);
        break;
      case 13:
        ve(t, e), a & 4 && Wm(t, e), a & 64 && (t = e.memoizedState, t !== null && (t = t.dehydrated, t !== null && (e = Ch.bind(
          null,
          e
        ), o1(t, e))));
        break;
      case 22:
        if (a = e.memoizedState !== null || ll, !a) {
          var u = l !== null && l.memoizedState !== null || Nt;
          l = ll, n = Nt, ll = a, (Nt = u) && !n ? (a = 2, (e.subtreeFlags & 8772) !== 0 && (a |= 1), le(
            t,
            e,
            a
          )) : ve(t, e), ll = l, Nt = n;
        }
        break;
      case 30:
        ve(t, e), a & 512 && oe(e, e.return);
        break;
      case 7:
        a & 512 && oe(e, e.return);
      default:
        ve(t, e);
    }
  }
  function Eo(t, l) {
    for (t = t.child; t !== null; )
      wm(t, l), t = t.sibling;
  }
  function wm(t, l) {
    switch (t.tag) {
      case 5:
      case 26:
        try {
          var e = t.stateNode;
          if (l) {
            var a = e.style;
            typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none";
          } else {
            var n = t.stateNode, u = t.memoizedProps.style, c = u != null && u.hasOwnProperty("display") ? u.display : null;
            n.style.display = c == null || typeof c == "boolean" ? "" : ("" + c).trim();
          }
        } catch (m) {
          At(t, t.return, m);
        }
        _o(t, l);
        break;
      case 6:
        try {
          t.stateNode.nodeValue = l ? "" : t.memoizedProps, Tt = !0;
        } catch (m) {
          At(t, t.return, m);
        }
        break;
      case 18:
        try {
          var s = t.stateNode;
          l ? Y0(s, !0) : Y0(t.stateNode, !1);
        } catch (m) {
          At(t, t.return, m);
        }
        break;
      case 22:
      case 23:
        t.memoizedState === null && Eo(t, l);
        break;
      default:
        Eo(t, l);
    }
  }
  function _o(t, l) {
    if (t.subtreeFlags & 67108864)
      for (t = t.child; t !== null; ) {
        t: {
          var e = t, a = l;
          switch (e.tag) {
            case 4:
              wm(e, a);
              break t;
            case 22:
              e.memoizedState === null && _o(e, a);
              break t;
            default:
              _o(e, a);
          }
        }
        t = t.sibling;
      }
  }
  function $m(t) {
    var l = t.alternate;
    l !== null && (t.alternate = null, $m(l)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (l = t.stateNode, l !== null && Pu(l)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  var Yt = null, zl = !1;
  function Pl(t, l, e) {
    for (e = e.child; e !== null; )
      Km(t, l, e), e = e.sibling;
  }
  function Km(t, l, e) {
    if (Dl && typeof Dl.onCommitFiberUnmount == "function")
      try {
        Dl.onCommitFiberUnmount(qn, e);
      } catch {
      }
    switch (e.tag) {
      case 26:
        Nt || rl(e, l), Pl(
          t,
          l,
          e
        ), e.memoizedState ? e.memoizedState.count-- : e.stateNode && !Nt && (e = e.stateNode, e.parentNode.removeChild(e));
        break;
      case 27:
        Nt || rl(e, l), vu(e);
        var a = Yt, n = zl;
        na(e.type) && (Yt = e.stateNode, zl = !1), Pl(
          t,
          l,
          e
        ), I0(
          e.stateNode,
          e.type,
          e.memoizedProps
        ), Yt = a, zl = n;
        break;
      case 5:
        Nt || rl(e, l), vu(e);
      case 6:
        if (e.tag === 6 && vu(e), a = Yt, n = zl, Yt = null, Pl(
          t,
          l,
          e
        ), Yt = a, zl = n, Yt !== null)
          if (zl)
            try {
              (Yt.nodeType === 9 ? Yt.body : Yt.nodeName === "HTML" ? Yt.ownerDocument.body : Yt).removeChild(e.stateNode), Tt = !0;
            } catch (u) {
              At(
                e,
                l,
                u
              );
            }
          else
            try {
              Yt.removeChild(e.stateNode), Tt = !0;
            } catch (u) {
              At(
                e,
                l,
                u
              );
            }
        break;
      case 18:
        Yt !== null && (zl ? (t = Yt, B0(
          t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t,
          e.stateNode
        ), xn(t)) : B0(Yt, e.stateNode));
        break;
      case 4:
        a = Yt, n = zl, Yt = e.stateNode.containerInfo, zl = !0, Pl(
          t,
          l,
          e
        ), Yt = a, zl = n;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Ie(2, e, l), Nt || Ie(4, e, l), Pl(
          t,
          l,
          e
        );
        break;
      case 1:
        Nt || (rl(e, l), a = e.stateNode, typeof a.componentWillUnmount == "function" && xm(
          e,
          l,
          a
        )), Pl(
          t,
          l,
          e
        );
        break;
      case 21:
        Pl(
          t,
          l,
          e
        );
        break;
      case 22:
        Nt = (a = Nt) || e.memoizedState !== null, Pl(
          t,
          l,
          e
        ), Nt = a;
        break;
      case 30:
        rl(e, l), Pl(
          t,
          l,
          e
        );
        break;
      case 7:
        Nt || rl(e, l), Pl(
          t,
          l,
          e
        );
        break;
      default:
        Pl(
          t,
          l,
          e
        );
    }
  }
  function Jm(t, l) {
    if (l.memoizedState === null && (t = l.alternate, t !== null && (t = t.memoizedState, t !== null))) {
      t = t.dehydrated;
      try {
        xn(t);
      } catch (e) {
        At(l, l.return, e);
      }
    }
  }
  function Wm(t, l) {
    if (l.memoizedState === null && (t = l.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null))))
      try {
        xn(t);
      } catch (e) {
        At(l, l.return, e);
      }
  }
  function hh(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var l = t.stateNode;
        return l === null && (l = t.stateNode = new Qm()), l;
      case 22:
        return t = t.stateNode, l = t._retryCache, l === null && (l = t._retryCache = new Qm()), l;
      default:
        throw Error(f(435, t.tag));
    }
  }
  function Wi(t, l) {
    var e = hh(t);
    l.forEach(function(a) {
      if (!e.has(a)) {
        e.add(a);
        var n = Rh.bind(null, t, a);
        a.then(n, n);
      }
    });
  }
  function pl(t, l, e) {
    var a = l.deletions;
    if (a !== null)
      for (var n = 0; n < a.length; n++) {
        var u = a[n], c = t, s = l, m = s;
        t: for (; m !== null; ) {
          switch (m.tag) {
            case 27:
              if (na(m.type)) {
                Yt = m.stateNode, zl = !1;
                break t;
              }
              break;
            case 5:
              Yt = m.stateNode, zl = !1;
              break t;
            case 3:
            case 4:
              Yt = m.stateNode.containerInfo, zl = !0;
              break t;
          }
          m = m.return;
        }
        if (Yt === null) throw Error(f(160));
        Km(c, s, u), Yt = null, zl = !1, c = u.alternate, c !== null && (c.return = null), u.return = null;
      }
    if (l.subtreeFlags & 13886)
      for (l = l.child; l !== null; )
        Fm(l, t, e), l = l.sibling;
  }
  var te = null;
  function Fm(t, l, e) {
    var a = t.alternate, n = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (n & 4 && (a = t.updateQueue, a = a !== null ? a.events : null, a !== null))
          for (var u = 0; u < a.length; u++) {
            var c = a[u];
            c.ref.impl = c.nextImpl;
          }
        pl(l, t, e), bl(t), n & 4 && (Ie(3, t, t.return), mu(3, t), Ie(5, t, t.return));
        break;
      case 1:
        pl(l, t, e), bl(t), n & 512 && (Nt || a === null || rl(a, a.return)), n & 64 && ll && (t = t.updateQueue, t !== null && (l = t.callbacks, l !== null && (e = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = e === null ? l : e.concat(l))));
        break;
      case 26:
        if (u = te, pl(l, t, e), bl(t), n & 512 && (Nt || a === null || rl(a, a.return)), n & 4)
          if (n = a !== null ? a.memoizedState : null, e = t.memoizedState, a === null)
            if (e === null)
              if (t.stateNode === null)
                if (ll)
                  t.stateNode = x0(
                    t.type,
                    t.memoizedProps,
                    l.containerInfo,
                    t
                  );
                else {
                  t: {
                    l = t.type, e = t.memoizedProps, n = u.ownerDocument || u;
                    l: switch (l) {
                      case "title":
                        a = n.getElementsByTagName("title")[0], (!a || a[Xn] || a[il] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = n.createElement(l), n.head.insertBefore(
                          a,
                          n.querySelector("head > title")
                        )), sl(a, l, e), a[il] = t, Pt(a), l = a;
                        break t;
                      case "link":
                        if (u = av(
                          "link",
                          "href",
                          n
                        ).get(l + (e.href || ""))) {
                          for (c = 0; c < u.length; c++)
                            if (a = u[c], a.getAttribute("href") === (e.href == null || e.href === "" ? null : e.href) && a.getAttribute("rel") === (e.rel == null ? null : e.rel) && a.getAttribute("title") === (e.title == null ? null : e.title) && a.getAttribute("crossorigin") === (e.crossOrigin == null ? null : e.crossOrigin)) {
                              u.splice(c, 1);
                              break l;
                            }
                        }
                        a = n.createElement(l), sl(a, l, e), n.head.appendChild(a);
                        break;
                      case "meta":
                        if (u = av(
                          "meta",
                          "content",
                          n
                        ).get(l + (e.content || ""))) {
                          for (c = 0; c < u.length; c++)
                            if (a = u[c], a.getAttribute("content") === (e.content == null ? null : "" + e.content) && a.getAttribute("name") === (e.name == null ? null : e.name) && a.getAttribute("property") === (e.property == null ? null : e.property) && a.getAttribute("http-equiv") === (e.httpEquiv == null ? null : e.httpEquiv) && a.getAttribute("charset") === (e.charSet == null ? null : e.charSet)) {
                              u.splice(c, 1);
                              break l;
                            }
                        }
                        a = n.createElement(l), sl(a, l, e), n.head.appendChild(a);
                        break;
                      default:
                        throw Error(f(468, l));
                    }
                    a[il] = t, Pt(a), l = a;
                  }
                  t.stateNode = l;
                }
              else
                ll || cr(u, t.type, t.stateNode);
            else
              t.stateNode = ev(
                u,
                e,
                t.memoizedProps
              );
          else
            n !== e ? (n === null ? (l = a.stateNode, l === null || Nt || l.parentNode.removeChild(l)) : n.count--, e === null ? ll || cr(u, t.type, t.stateNode) : ev(u, e, t.memoizedProps)) : e === null && t.stateNode !== null && so(
              t,
              t.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        pl(l, t, e), bl(t), n & 512 && (Nt || a === null || rl(a, a.return)), a !== null && n & 4 && so(
          t,
          t.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (u = de, de = !1, pl(l, t, e), de = u, bl(t), n & 512 && (Nt || a === null || rl(a, a.return)), t.flags & 32) {
          l = t.stateNode;
          try {
            Wa(l, ""), Tt = !0;
          } catch (N) {
            At(t, t.return, N);
          }
        }
        n & 4 && t.stateNode != null && (l = t.memoizedProps, so(
          t,
          l,
          a !== null ? a.memoizedProps : l
        )), n & 1024 && (So = !0);
        break;
      case 6:
        if (pl(l, t, e), bl(t), n & 4) {
          if (t.stateNode === null)
            throw Error(f(162));
          l = t.memoizedProps, e = t.stateNode;
          try {
            e.nodeValue = l, Tt = !0;
          } catch (N) {
            At(t, t.return, N);
          }
        }
        break;
      case 3:
        if (Tt = !1, rc = null, u = te, te = zu(l.containerInfo), pl(l, t, e), te = u, bl(t), n & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            xn(l.containerInfo);
          } catch (N) {
            At(t, t.return, N);
          }
        So && (So = !1, Im(t)), Tt = !1;
        break;
      case 4:
        n = de, de = ll, a = hs(), u = te, te = zu(
          t.stateNode.containerInfo
        ), pl(l, t, e), bl(t), te = u, Tt && yu && (Ki = !0), Tt = a, de = n;
        break;
      case 12:
        pl(l, t, e), bl(t);
        break;
      case 31:
        pl(l, t, e), bl(t), n & 4 && (l = t.updateQueue, l !== null && (t.updateQueue = null, Wi(t, l)));
        break;
      case 13:
        pl(l, t, e), bl(t), t.child.flags & 8192 && t.memoizedState !== null != (a !== null && a.memoizedState !== null) && (ki = Ml()), n & 4 && (l = t.updateQueue, l !== null && (t.updateQueue = null, Wi(t, l)));
        break;
      case 22:
        u = t.memoizedState !== null, c = a !== null && a.memoizedState !== null;
        var s = ll, m = Nt, S = de;
        ll = s || u, de = S || u, Nt = m || c, pl(l, t, e), Nt = m, de = S, ll = s, bl(t), n & 8192 && (l = t.stateNode, l._visibility = u ? l._visibility & -2 : l._visibility | 1, !u || a === null || c || ll || Nt || (l = c || Nt, e = ll, a = Nt, ll = u || ll, Nt = l, ke(t, 2), ll = e, Nt = a), !u && de || Eo(t, u)), n & 4 && (l = t.updateQueue, l !== null && (e = l.retryQueue, e !== null && (l.retryQueue = null, Wi(t, e))));
        break;
      case 19:
        pl(l, t, e), bl(t), n & 4 && (l = t.updateQueue, l !== null && (t.updateQueue = null, Wi(t, l)));
        break;
      case 30:
        n & 512 && (Nt || a === null || rl(a, a.return)), n = hs(), u = yu, c = (e & 335544064) === e, s = t.memoizedProps, yu = c && _e(
          s.default,
          s.update
        ) !== "none", pl(l, t, e), bl(t), c && a !== null && Tt && (t.flags |= 4), yu = u, Tt = n;
        break;
      case 21:
        break;
      case 7:
        n & 512 && (Nt || a === null || rl(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = t);
      default:
        pl(l, t, e), bl(t);
    }
  }
  function bl(t) {
    var l = t.flags;
    if (l & 2) {
      try {
        for (var e, a = t.return; a !== null; ) {
          if (jm(a)) {
            e = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var n = t.return; n !== null; ) {
          if (oo(n)) {
            var u = n.stateNode;
            a === null ? a = [u] : a.push(u);
          }
          if (fo(n)) break;
          n = n.return;
        }
        var c = a;
        if (e == null) throw Error(f(160));
        switch (e.tag) {
          case 27:
            var s = e.stateNode, m = mo(t);
            Qi(
              t,
              m,
              s,
              c
            );
            break;
          case 5:
            var S = e.stateNode;
            e.flags & 32 && (Wa(S, ""), e.flags &= -33);
            var N = mo(t);
            Qi(
              t,
              N,
              S,
              c
            );
            break;
          case 3:
          case 4:
            var C = e.stateNode.containerInfo, p = mo(t);
            vo(
              t,
              p,
              C,
              c
            );
            break;
          default:
            throw Error(f(161));
        }
      } catch (z) {
        At(t, t.return, z);
      }
      t.flags &= -3;
    }
    l & 4096 && (t.flags &= -4097);
  }
  function Im(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null; ) {
        var l = t;
        Im(l), l.tag === 5 && l.flags & 1024 && (l = l.stateNode, Un = !0, l.reset(), Un = !1), t = t.sibling;
      }
  }
  function yn(t, l) {
    if (l.subtreeFlags & 9270)
      for (l = l.child; l !== null; )
        km(l, t), l = l.sibling;
    else Lm(l);
  }
  function km(t, l) {
    var e = t.alternate;
    if (e === null) yo(t, !1);
    else
      switch (t.tag) {
        case 3:
          if (To = me = !1, qm(), yn(l, t), !me && !Ki) {
            if (t = re, t !== null)
              for (var a = 0; a < t.length; a += 3) {
                e = t[a];
                var n = t[a + 1];
                G0(e, t[a + 2]), e = e.ownerDocument.documentElement, e !== null && e.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + n + ")"
                  }
                );
              }
            t = l.containerInfo, t = t.nodeType === 9 ? t.documentElement : t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "" && (t.style.viewTransitionName = "none", t.animate(
              { opacity: [0, 0], pointerEvents: ["none", "none"] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition-group(root)"
              }
            ), t.animate(
              { width: [0, 0], height: [0, 0] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition"
              }
            )), To = !0;
          }
          re = null;
          break;
        case 5:
          yn(l, t);
          break;
        case 4:
          a = me, me = !1, yn(l, t), me && (Ki = !0), me = a;
          break;
        case 22:
          t.memoizedState === null && (e.memoizedState !== null ? yo(t, !1) : yn(l, t));
          break;
        case 30:
          a = me, n = qm(), me = !1, yn(l, t), me && (t.flags |= 4);
          var u = t.memoizedProps, c = t.stateNode;
          l = Ee(u, c), c = Ee(e.memoizedProps, c);
          var s = _e(u.default, u.update);
          s === "none" ? l = !1 : (u = e.memoizedState, e.memoizedState = null, e = t.child, _l = 0, l = bo(
            t,
            e,
            l,
            c,
            s,
            u,
            !0
          ), _l !== (u === null ? 0 : u.length) && (t.flags |= 32)), (t.flags & 4) !== 0 && l ? (En(
            t,
            t.memoizedProps.onUpdate
          ), re = n) : n !== null && (n.push.apply(n, re), re = n), me = (t.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          yn(l, t);
      }
  }
  function ve(t, l) {
    if (l.subtreeFlags & 8772)
      for (l = l.child; l !== null; )
        Zm(t, l.alternate, l), l = l.sibling;
  }
  function ke(t, l) {
    for (t = t.child; t !== null; ) {
      var e = t, a = l;
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Ie(4, e, e.return), ke(
            e,
            a
          );
          break;
        case 1:
          rl(e, e.return);
          var n = e.stateNode;
          typeof n.componentWillUnmount == "function" && xm(
            e,
            e.return,
            n
          ), ke(
            e,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && I0(
            e.stateNode,
            e.type,
            e.memoizedProps
          );
        case 5:
          rl(e, e.return), e.tag !== 5 && e.tag !== 27 || vu(e), ke(
            e,
            a
          );
          break;
        case 6:
          vu(e);
          break;
        case 26:
          rl(e, e.return), n = e.stateNode, e.memoizedState !== null || n === null || Nt || n.parentNode.removeChild(n), ke(
            e,
            a
          );
          break;
        case 22:
          e.memoizedState === null && ke(
            e,
            a
          );
          break;
        case 30:
          rl(e, e.return), ke(
            e,
            a
          );
          break;
        case 7:
          rl(e, e.return);
        default:
          ke(
            e,
            a
          );
      }
      t = t.sibling;
    }
  }
  function le(t, l, e) {
    for (e = (l.subtreeFlags & 8772) !== 0 ? e : e & -2, l = l.child; l !== null; ) {
      var a = l.alternate, n = t, u = l, c = u.flags, s = (e & 1) !== 0;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          le(
            n,
            u,
            e
          ), mu(4, u);
          break;
        case 1:
          if (le(
            n,
            u,
            e
          ), a = u, n = a.stateNode, typeof n.componentDidMount == "function")
            try {
              n.componentDidMount();
            } catch (N) {
              At(a, a.return, N);
            }
          if (a = u, n = a.updateQueue, n !== null) {
            var m = a.stateNode;
            try {
              var S = n.shared.hiddenCallbacks;
              if (S !== null)
                for (n.shared.hiddenCallbacks = null, n = 0; n < S.length; n++)
                  Sd(S[n], m);
            } catch (N) {
              At(a, a.return, N);
            }
          }
          s && c & 64 && Um(u), oe(u, u.return);
          break;
        case 27:
          (e & 2) !== 0 && Bm(u);
        case 5:
          u.tag !== 5 && u.tag !== 27 || Hm(u), le(
            n,
            u,
            e
          ), s && a === null && c & 4 && ro(u), oe(u, u.return);
          break;
        case 6:
          Hm(u);
          break;
        case 26:
          m = u.stateNode, u.memoizedState !== null || m === null || ll || cr(
            zu(m.ownerDocument),
            u.type,
            m
          ), le(
            n,
            u,
            e
          ), s && a === null && c & 4 && ro(u), oe(u, u.return);
          break;
        case 12:
          le(
            n,
            u,
            e
          );
          break;
        case 31:
          le(
            n,
            u,
            e
          ), s && c & 4 && Jm(n, u);
          break;
        case 13:
          le(
            n,
            u,
            e
          ), s && c & 4 && Wm(n, u);
          break;
        case 22:
          u.memoizedState === null && le(
            n,
            u,
            e
          ), oe(u, u.return);
          break;
        case 30:
          le(
            n,
            u,
            e
          ), oe(u, u.return);
          break;
        case 7:
          oe(u, u.return);
        default:
          le(
            n,
            u,
            e
          );
      }
      l = l.sibling;
    }
  }
  function zo(t, l) {
    var e = null;
    t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), t = null, l.memoizedState !== null && l.memoizedState.cachePool !== null && (t = l.memoizedState.cachePool.pool), t !== e && (t != null && t.refCount++, e != null && tu(e));
  }
  function No(t, l) {
    t = null, l.alternate !== null && (t = l.alternate.memoizedState.cache), l = l.memoizedState.cache, l !== t && (l.refCount++, t != null && tu(t));
  }
  function Wl(t, l, e, a) {
    var n = (e & 335544064) === e;
    if (l.subtreeFlags & (n ? 10262 : 10256))
      for (l = l.child; l !== null; )
        Pm(
          t,
          l,
          e,
          a
        ), l = l.sibling;
    else n && Xm(l);
  }
  function Pm(t, l, e, a) {
    var n = (e & 335544064) === e;
    n && l.alternate === null && l.return !== null && l.return.alternate !== null && $i(l);
    var u = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        Wl(
          t,
          l,
          e,
          a
        ), u & 2048 && mu(9, l);
        break;
      case 1:
        Wl(
          t,
          l,
          e,
          a
        );
        break;
      case 3:
        Wl(
          t,
          l,
          e,
          a
        ), n && To && (t = t.containerInfo, t = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, t.style.viewTransitionName === "root" && (t.style.viewTransitionName = ""), t = t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "none" && (t.style.viewTransitionName = "")), u & 2048 && (u = null, l.alternate !== null && (u = l.alternate.memoizedState.cache), l = l.memoizedState.cache, l !== u && (l.refCount++, u != null && tu(u)));
        break;
      case 12:
        if (u & 2048) {
          Wl(
            t,
            l,
            e,
            a
          ), u = l.stateNode;
          try {
            var c = l.memoizedProps, s = c.id, m = c.onPostCommit;
            typeof m == "function" && m(
              s,
              l.alternate === null ? "mount" : "update",
              u.passiveEffectDuration,
              -0
            );
          } catch (S) {
            At(l, l.return, S);
          }
        } else
          Wl(
            t,
            l,
            e,
            a
          );
        break;
      case 31:
        Wl(
          t,
          l,
          e,
          a
        );
        break;
      case 13:
        Wl(
          t,
          l,
          e,
          a
        );
        break;
      case 23:
        break;
      case 22:
        c = l.stateNode, s = l.alternate, l.memoizedState !== null ? (n && s !== null && s.memoizedState === null && $i(s), c._visibility & 2 ? Wl(
          t,
          l,
          e,
          a
        ) : gu(
          t,
          l
        )) : (n && s !== null && s.memoizedState !== null && $i(l), c._visibility & 2 ? Wl(
          t,
          l,
          e,
          a
        ) : (c._visibility |= 2, gn(
          t,
          l,
          e,
          a,
          (l.subtreeFlags & 10256) !== 0 || !1
        ))), u & 2048 && zo(s, l);
        break;
      case 24:
        Wl(
          t,
          l,
          e,
          a
        ), u & 2048 && No(l.alternate, l);
        break;
      case 30:
        n && (u = l.alternate, u !== null && (se(u.child, !0), se(l.child, !0))), Wl(
          t,
          l,
          e,
          a
        );
        break;
      default:
        Wl(
          t,
          l,
          e,
          a
        );
    }
  }
  function gn(t, l, e, a, n) {
    for (n = n && ((l.subtreeFlags & 10256) !== 0 || !1), l = l.child; l !== null; ) {
      var u = t, c = l, s = e, m = a, S = c.flags;
      switch (c.tag) {
        case 0:
        case 11:
        case 15:
          gn(
            u,
            c,
            s,
            m,
            n
          ), mu(8, c);
          break;
        case 23:
          break;
        case 22:
          var N = c.stateNode;
          c.memoizedState !== null ? N._visibility & 2 ? gn(
            u,
            c,
            s,
            m,
            n
          ) : gu(
            u,
            c
          ) : (N._visibility |= 2, gn(
            u,
            c,
            s,
            m,
            n
          )), n && S & 2048 && zo(
            c.alternate,
            c
          );
          break;
        case 24:
          gn(
            u,
            c,
            s,
            m,
            n
          ), n && S & 2048 && No(c.alternate, c);
          break;
        default:
          gn(
            u,
            c,
            s,
            m,
            n
          );
      }
      l = l.sibling;
    }
  }
  function gu(t, l) {
    if (l.subtreeFlags & 10256)
      for (l = l.child; l !== null; ) {
        var e = t, a = l, n = a.flags;
        switch (a.tag) {
          case 22:
            gu(e, a), n & 2048 && zo(
              a.alternate,
              a
            );
            break;
          case 24:
            gu(e, a), n & 2048 && No(a.alternate, a);
            break;
          default:
            gu(e, a);
        }
        l = l.sibling;
      }
  }
  var Ra = 8192;
  function Ma(t, l, e) {
    if (t.subtreeFlags & Ra)
      for (t = t.child; t !== null; )
        t0(
          t,
          l,
          e
        ), t = t.sibling;
  }
  function t0(t, l, e) {
    switch (t.tag) {
      case 26:
        Ma(
          t,
          l,
          e
        ), t.flags & Ra && (t.memoizedState !== null ? _1(
          e,
          te,
          t.memoizedState,
          t.memoizedProps
        ) : (t = t.stateNode, (l & 335544128) === l && cv(e, t)));
        break;
      case 5:
        Ma(
          t,
          l,
          e
        ), t.flags & Ra && (t = t.stateNode, (l & 335544128) === l && cv(e, t));
        break;
      case 3:
      case 4:
        var a = te;
        te = zu(t.stateNode.containerInfo), Ma(
          t,
          l,
          e
        ), te = a;
        break;
      case 22:
        t.memoizedState === null && (a = t.alternate, a !== null && a.memoizedState !== null ? (a = Ra, Ra = 16777216, Ma(
          t,
          l,
          e
        ), Ra = a) : Ma(
          t,
          l,
          e
        ));
        break;
      case 30:
        if ((t.flags & Ra) !== 0 && (a = t.memoizedProps.name, a != null && a !== "auto")) {
          var n = t.stateNode;
          n.paired = null, Bl === null && (Bl = /* @__PURE__ */ new Map()), Bl.set(a, n);
        }
        Ma(
          t,
          l,
          e
        );
        break;
      default:
        Ma(
          t,
          l,
          e
        );
    }
  }
  function l0(t) {
    var l = t.alternate;
    if (l !== null && (t = l.child, t !== null)) {
      l.child = null;
      do
        l = t.sibling, t.sibling = null, t = l;
      while (t !== null);
    }
  }
  function hu(t) {
    var l = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (l !== null)
        for (var e = 0; e < l.length; e++) {
          var a = l[e];
          el = a, a0(
            a,
            t
          );
        }
      l0(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        e0(t), t = t.sibling;
  }
  function e0(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        hu(t), t.flags & 2048 && Ie(9, t, t.return);
        break;
      case 3:
        hu(t);
        break;
      case 12:
        hu(t);
        break;
      case 22:
        var l = t.stateNode;
        t.memoizedState !== null && l._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (l._visibility &= -3, Fi(t)) : hu(t);
        break;
      default:
        hu(t);
    }
  }
  function Fi(t) {
    var l = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (l !== null)
        for (var e = 0; e < l.length; e++) {
          var a = l[e];
          el = a, a0(
            a,
            t
          );
        }
      l0(t);
    }
    for (t = t.child; t !== null; ) {
      switch (l = t, l.tag) {
        case 0:
        case 11:
        case 15:
          Ie(8, l, l.return), Fi(l);
          break;
        case 22:
          e = l.stateNode, e._visibility & 2 && (e._visibility &= -3, Fi(l));
          break;
        default:
          Fi(l);
      }
      t = t.sibling;
    }
  }
  function a0(t, l) {
    for (; el !== null; ) {
      var e = el;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          Ie(8, e, l);
          break;
        case 23:
        case 22:
          if (e.memoizedState !== null && e.memoizedState.cachePool !== null) {
            var a = e.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          tu(e.memoizedState.cache);
      }
      if (a = e.child, a !== null) a.return = e, el = a;
      else
        t: for (e = t; el !== null; ) {
          a = el;
          var n = a.sibling, u = a.return;
          if ($m(a), a === e) {
            el = null;
            break t;
          }
          if (n !== null) {
            n.return = u, el = n;
            break t;
          }
          el = u;
        }
    }
  }
  var ph = {
    getCacheForType: function(t) {
      var l = cl(wt), e = l.data.get(t);
      return e === void 0 && (e = t(), l.data.set(t, e)), e;
    },
    cacheSignal: function() {
      return cl(wt).controller.signal;
    }
  }, bh = typeof WeakMap == "function" ? WeakMap : Map, zt = 0, Dt = null, vt = null, gt = 0, Ot = 0, Yl = null, Pe = !1, hn = !1, Oo = !1, Ue = 0, Vt = 0, ta = 0, Da = 0, Ii = 0, ql = 0, pn = 0, pu = null, Nl = null, Ao = !1, ki = 0, n0 = 0, Pi = 1 / 0, tc = null, la = null, qt = 0, ee = null, Ua = null, ye = 0, Co = 0, Ro = null, u0 = null, bn = null, Sn = null, Tn = null, bu = 0, lc = null;
  function Gl() {
    return (zt & 2) !== 0 && gt !== 0 ? gt & -gt : L.T !== null ? Go() : fs();
  }
  function i0() {
    if (ql === 0)
      if ((gt & 536870912) === 0 || ft) {
        var t = Wu;
        Wu <<= 1, (Wu & 3932160) === 0 && (Wu = 262144), ql = t;
      } else ql = 536870912;
    return t = fl.current, t !== null && (t.flags |= 32), ql;
  }
  function En(t, l) {
    if (l != null) {
      var e = t.stateNode, a = e.ref;
      a === null && (a = e.ref = V0(
        Ee(t.memoizedProps, e)
      )), Sn === null && (Sn = []), Sn.push(l.bind(null, a));
    }
  }
  function Ol(t, l, e) {
    (t === Dt && (Ot === 2 || Ot === 9) || t.cancelPendingCommit !== null) && (_n(t, 0), ea(
      t,
      gt,
      ql,
      !1
    )), Vn(t, e), ((zt & 2) === 0 || t !== Dt) && (t === Dt && ((zt & 2) === 0 && (Da |= e), Vt === 4 && ea(
      t,
      gt,
      ql,
      !1
    )), ge(t));
  }
  function c0(t, l, e) {
    if ((zt & 6) !== 0) throw Error(f(327));
    var a = !e && (l & 127) === 0 && (l & t.expiredLanes) === 0 || Gn(t, l), n = a ? Eh(t, l) : Do(t, l, !0), u = a;
    do {
      if (n === 0) {
        hn && !a && ea(t, l, 0, !1);
        break;
      } else {
        if (e = t.current.alternate, u && !Sh(e)) {
          n = Do(t, l, !1), u = !1;
          continue;
        }
        if (n === 2) {
          if (u = l, t.errorRecoveryDisabledLanes & u)
            var c = 0;
          else
            c = t.pendingLanes & -536870913, c = c !== 0 ? c : c & 536870912 ? 536870912 : 0;
          if (c !== 0) {
            l = c;
            t: {
              var s = t;
              n = pu;
              var m = s.current.memoizedState.isDehydrated;
              if (m && (_n(s, c).flags |= 256), c = Do(
                s,
                c,
                !1
              ), c !== 2 && c !== 6) {
                if (Oo && !m) {
                  s.errorRecoveryDisabledLanes |= u, Da |= u, n = 4;
                  break t;
                }
                u = Nl, Nl = n, u !== null && (Nl === null ? Nl = u : Nl.push.apply(
                  Nl,
                  u
                ));
              }
              n = c;
            }
            if (u = !1, n !== 2) continue;
          }
        }
        if (n === 1) {
          _n(t, 0), ea(t, l, 0, !0);
          break;
        }
        t: {
          switch (a = t, u = n, u) {
            case 0:
            case 1:
              throw Error(f(345));
            case 4:
              if ((l & 4194048) !== l && (l & 62914560) !== l)
                break;
            case 6:
              ea(
                a,
                l,
                ql,
                !Pe
              );
              break t;
            case 2:
              Nl = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(f(329));
          }
          if ((l & 62914560) === l && (n = ki + 300 - Ml(), 10 < n)) {
            if (ea(
              a,
              l,
              ql,
              !Pe
            ), Iu(a, 0, !0) !== 0) break t;
            ye = l, a.timeoutHandle = Fo(
              f0.bind(
                null,
                a,
                e,
                Nl,
                tc,
                Ao,
                l,
                ql,
                Da,
                pn,
                Pe,
                u,
                "Throttled",
                -0,
                0
              ),
              n
            );
            break t;
          }
          f0(
            a,
            e,
            Nl,
            tc,
            Ao,
            l,
            ql,
            Da,
            pn,
            Pe,
            u,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    ge(t);
  }
  function f0(t, l, e, a, n, u, c, s, m, S, N, C, p, z) {
    t.timeoutHandle = -1;
    var Y = l.subtreeFlags, Q = (u & 335544064) === u;
    if (C = null, (Q || Y & 8192 || (Y & 16785408) === 16785408) && (C = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: ie
    }, Bl = null, t0(
      l,
      u,
      C
    ), Q && (Y = C, Q = t.containerInfo, Q = (Q.nodeType === 9 ? Q : Q.ownerDocument).__reactViewTransition, Q != null && (Y.count++, Y.waitingForViewTransition = !0, Y = Au.bind(Y), Q.finished.then(Y, Y))), Y = (u & 62914560) === u ? ki - Ml() : (u & 4194048) === u ? n0 - Ml() : 0, Y = z1(
      C,
      Y
    ), Y !== null)) {
      ye = u, t.cancelPendingCommit = Y(
        g0.bind(
          null,
          t,
          l,
          u,
          e,
          a,
          n,
          c,
          s,
          m,
          S,
          N,
          C,
          null,
          p,
          z
        )
      ), ea(t, u, c, !S);
      return;
    }
    g0(
      t,
      l,
      u,
      e,
      a,
      n,
      c,
      s,
      m,
      S,
      N,
      C
    );
  }
  function Sh(t) {
    for (var l = t; ; ) {
      var e = l.tag;
      if ((e === 0 || e === 11 || e === 15) && l.flags & 16384 && (e = l.updateQueue, e !== null && (e = e.stores, e !== null)))
        for (var a = 0; a < e.length; a++) {
          var n = e[a], u = n.getSnapshot;
          n = n.value;
          try {
            if (!Hl(u(), n)) return !1;
          } catch {
            return !1;
          }
        }
      if (e = l.child, l.subtreeFlags & 16384 && e !== null)
        e.return = l, l = e;
      else {
        if (l === t) break;
        for (; l.sibling === null; ) {
          if (l.return === null || l.return === t) return !0;
          l = l.return;
        }
        l.sibling.return = l.return, l = l.sibling;
      }
    }
    return !0;
  }
  function ea(t, l, e, a) {
    l = as(t, l), l &= ~Ii, l &= ~Da, t.suspendedLanes |= l, t.pingedLanes &= ~l, a && (t.warmLanes |= l), a = t.expirationTimes;
    for (var n = l; 0 < n; ) {
      var u = 31 - Ul(n), c = 1 << u;
      a[u] = -1, n &= ~c;
    }
    e !== 0 && us(t, e, l);
  }
  function ec() {
    return (zt & 6) === 0 ? (Su(0), !1) : !0;
  }
  function Mo() {
    if (vt !== null) {
      if (Ot === 0)
        var t = vt.return;
      else
        t = vt, Oe = ba = null, Yf(t), on = null, au = 0, t = vt;
      for (; t !== null; )
        Dm(t.alternate, t), t = t.return;
      vt = null;
    }
  }
  function _n(t, l) {
    var e = t.timeoutHandle;
    return e !== -1 && (t.timeoutHandle = -1, Zh(e)), e = t.cancelPendingCommit, e !== null && (t.cancelPendingCommit = null, e()), ye = 0, Mo(), Dt = t, vt = e = ze(t.current, null), gt = l, Ot = 0, Yl = null, Pe = !1, hn = Gn(t, l), Oo = !1, pn = ql = Ii = Da = ta = Vt = 0, Nl = pu = null, Ao = !1, Ue = as(t, l), ri(), e;
  }
  function o0(t, l) {
    ut = null, L.H = ji, l === fn || l === Ti ? (l = gd(), Ot = 3) : l === zf ? (l = gd(), Ot = 4) : Ot = l === kf ? 8 : l !== null && typeof l == "object" && typeof l.then == "function" ? 6 : 1, Yl = l, vt === null && (Vt = 1, Bi(
      t,
      wl(l, t.current)
    ));
  }
  function r0() {
    var t = fl.current;
    return t === null ? !0 : (gt & 4194048) === gt ? ml === null : (gt & 62914560) === gt || (gt & 536870912) !== 0 ? t === ml : !1;
  }
  function s0() {
    var t = L.H;
    return L.H = ji, t === null ? ji : t;
  }
  function d0() {
    var t = L.A;
    return L.A = ph, t;
  }
  function ac() {
    Vt = 4, Pe || (gt & 4194048) !== gt && fl.current !== null || (hn = !0), (ta & 134217727) === 0 && (Da & 134217727) === 0 || Dt === null || ea(
      Dt,
      gt,
      ql,
      !1
    );
  }
  function Do(t, l, e) {
    var a = zt;
    zt |= 2;
    var n = s0(), u = d0();
    (Dt !== t || gt !== l) && (tc = null, _n(t, l)), l = !1;
    var c = Vt;
    t: do
      try {
        if (Ot !== 0 && vt !== null) {
          var s = vt, m = Yl;
          switch (Ot) {
            case 8:
              Mo(), c = 6;
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              fl.current === null && (l = !0);
              var S = Ot;
              if (Ot = 0, Yl = null, zn(t, s, m, S), e && hn) {
                c = 0;
                break t;
              }
              break;
            default:
              S = Ot, Ot = 0, Yl = null, zn(t, s, m, S);
          }
        }
        Th(), c = Vt;
        break;
      } catch (N) {
        o0(t, N);
      }
    while (!0);
    return l && t.shellSuspendCounter++, Oe = ba = null, zt = a, L.H = n, L.A = u, vt === null && (Dt = null, gt = 0, ri()), c;
  }
  function Th() {
    for (; vt !== null; ) m0(vt);
  }
  function Eh(t, l) {
    var e = zt;
    zt |= 2;
    var a = s0(), n = d0();
    Dt !== t || gt !== l ? (tc = null, Pi = Ml() + 500, _n(t, l)) : hn = Gn(
      t,
      l
    );
    t: do
      try {
        if (Ot !== 0 && vt !== null) {
          l = vt;
          var u = Yl;
          l: switch (Ot) {
            case 1:
              Ot = 0, Yl = null, zn(t, l, u, 1);
              break;
            case 2:
            case 9:
              if (vd(u)) {
                Ot = 0, Yl = null, v0(l);
                break;
              }
              l = function() {
                Ot !== 2 && Ot !== 9 || Dt !== t || (Ot = 7), ge(t);
              }, u.then(l, l);
              break t;
            case 3:
              Ot = 7;
              break t;
            case 4:
              Ot = 5;
              break t;
            case 7:
              vd(u) ? (Ot = 0, Yl = null, v0(l)) : (Ot = 0, Yl = null, zn(t, l, u, 7));
              break;
            case 5:
              var c = null;
              switch (vt.tag) {
                case 26:
                  c = vt.memoizedState;
                case 5:
                case 27:
                  var s = vt;
                  if (c ? uv(c) : s.stateNode.complete) {
                    Ot = 0, Yl = null;
                    var m = s.sibling;
                    if (m !== null) vt = m;
                    else {
                      var S = s.return;
                      S !== null ? (vt = S, nc(S)) : vt = null;
                    }
                    break l;
                  }
              }
              Ot = 0, Yl = null, zn(t, l, u, 5);
              break;
            case 6:
              Ot = 0, Yl = null, zn(t, l, u, 6);
              break;
            case 8:
              Mo(), Vt = 6;
              break t;
            default:
              throw Error(f(462));
          }
        }
        _h();
        break;
      } catch (N) {
        o0(t, N);
      }
    while (!0);
    return Oe = ba = null, L.H = a, L.A = n, zt = e, vt !== null ? 0 : (Dt = null, gt = 0, ri(), Vt);
  }
  function _h() {
    for (; vt !== null && !Vy(); )
      m0(vt);
  }
  function m0(t) {
    var l = Rm(t.alternate, t, Ue);
    t.memoizedProps = t.pendingProps, l === null ? nc(t) : vt = l;
  }
  function v0(t) {
    var l = t, e = l.alternate;
    switch (l.tag) {
      case 15:
      case 0:
        l = Em(
          e,
          l,
          l.pendingProps,
          l.type,
          void 0,
          gt
        );
        break;
      case 11:
        l = Em(
          e,
          l,
          l.pendingProps,
          l.type.render,
          l.ref,
          gt
        );
        break;
      case 5:
        Yf(l);
        var a = l;
        a === tl && (ft ? (gi(a), a.tag === 5 && a.stateNode != null && (Ht = a.stateNode)) : (gi(a), ft = !0));
      default:
        Dm(e, l), l = vt = ad(l, Ue), l = Rm(e, l, Ue);
    }
    t.memoizedProps = t.pendingProps, l === null ? nc(t) : vt = l;
  }
  function zn(t, l, e, a) {
    Oe = ba = null, Yf(l), on = null, au = 0;
    var n = l.return;
    try {
      if (rh(
        t,
        n,
        l,
        e,
        gt
      )) {
        Vt = 1, Bi(
          t,
          wl(e, t.current)
        ), vt = null;
        return;
      }
    } catch (u) {
      if (n !== null) throw vt = n, u;
      Vt = 1, Bi(
        t,
        wl(e, t.current)
      ), vt = null;
      return;
    }
    l.flags & 32768 ? (ft || a === 1 ? t = !0 : hn || (gt & 536870912) !== 0 ? t = !1 : (Pe = t = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = fl.current, a !== null && a.tag === 13 && (a.flags |= 16384))), y0(l, t)) : nc(l);
  }
  function nc(t) {
    var l = t;
    do {
      if ((l.flags & 32768) !== 0) {
        y0(
          l,
          Pe
        );
        return;
      }
      t = l.return;
      var e = vh(
        l.alternate,
        l,
        Ue
      );
      if (e !== null) {
        vt = e;
        return;
      }
      if (l = l.sibling, l !== null) {
        vt = l;
        return;
      }
      vt = l = t;
    } while (l !== null);
    Vt === 0 && (Vt = 5);
  }
  function y0(t, l) {
    do {
      var e = yh(t.alternate, t);
      if (e !== null) {
        e.flags &= 32767, vt = e;
        return;
      }
      if (e = t.return, e !== null && (e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null), !l && (t = t.sibling, t !== null)) {
        vt = t;
        return;
      }
      vt = t = e;
    } while (t !== null);
    Vt = 6, vt = null;
  }
  function g0(t, l, e, a, n, u, c, s, m, S, N, C) {
    t.cancelPendingCommit = null;
    do
      uc();
    while (qt !== 0);
    if ((zt & 6) !== 0) throw Error(f(327));
    if (l !== null) {
      if (l === t.current) throw Error(f(177));
      t === Dt && (vt = Dt = null, gt = 0), Ua = l, ee = t, ye = e, Ro = n, u0 = a, zh(
        t,
        l,
        e,
        c,
        s,
        m,
        C
      );
    }
  }
  function zh(t, l, e, a, n, u, c) {
    var s = l.lanes | l.childLanes;
    if (Co = s, s |= sf, Fy(
      t,
      e,
      s,
      a,
      n,
      u
    ), Sn = null, (e & 335544064) === e ? (Tn = kg(t), a = 10262) : (Tn = null, a = 10256), (l.subtreeFlags & a) !== 0 || (l.flags & a) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, Mh(Ku, function() {
      return jo(), null;
    })) : (t.callbackNode = null, t.callbackPriority = 0), Zi = !1, a = (l.flags & 13878) !== 0, (l.subtreeFlags & 13878) !== 0 || a) {
      a = L.T, L.T = null, n = W.p, W.p = 2, u = zt, zt |= 4;
      try {
        gh(t, l, e);
      } finally {
        zt = u, W.p = n, L.T = a;
      }
    }
    qt = 1, Zi ? bn = Fh(
      c,
      t.containerInfo,
      Tn,
      Uo,
      xo,
      Oh,
      Ho,
      jo,
      Nh
    ) : (Uo(), xo(), Ho());
  }
  function Nh(t) {
    if (qt !== 0) {
      var l = ee.onRecoverableError;
      l(t, { componentStack: null });
    }
  }
  function Oh() {
    qt === 3 && (qt = 0, km(Ua, ee), qt = 4);
  }
  function Uo() {
    if (qt === 1) {
      qt = 0;
      var t = ee, l = Ua, e = ye, a = (l.flags & 13878) !== 0;
      if ((l.subtreeFlags & 13878) !== 0 || a) {
        a = L.T, L.T = null;
        var n = W.p;
        W.p = 2;
        var u = zt;
        zt |= 4;
        try {
          yu = Ki = !1, Fm(l, t, e), e = Ko;
          var c = Ks(t.containerInfo), s = e.focusedElem, m = e.selectionRange;
          if (c !== s && s && s.ownerDocument && $s(
            s.ownerDocument.documentElement,
            s
          )) {
            if (m !== null && uf(s)) {
              var S = m.start, N = m.end;
              if (N === void 0 && (N = S), "selectionStart" in s)
                s.selectionStart = S, s.selectionEnd = Math.min(
                  N,
                  s.value.length
                );
              else {
                var C = s.ownerDocument || document, p = C && C.defaultView || window;
                if (p.getSelection) {
                  var z = p.getSelection(), Y = s.textContent.length, Q = Math.min(m.start, Y), it = m.end === void 0 ? Q : Math.min(m.end, Y);
                  !z.extend && Q > it && (c = it, it = Q, Q = c);
                  var b = ws(
                    s,
                    Q
                  ), y = ws(
                    s,
                    it
                  );
                  if (b && y && (z.rangeCount !== 1 || z.anchorNode !== b.node || z.anchorOffset !== b.offset || z.focusNode !== y.node || z.focusOffset !== y.offset)) {
                    var E = C.createRange();
                    E.setStart(b.node, b.offset), z.removeAllRanges(), Q > it ? (z.addRange(E), z.extend(y.node, y.offset)) : (E.setEnd(y.node, y.offset), z.addRange(E));
                  }
                }
              }
            }
            for (C = [], z = s; z = z.parentNode; )
              z.nodeType === 1 && C.push({
                element: z,
                left: z.scrollLeft,
                top: z.scrollTop
              });
            for (typeof s.focus == "function" && s.focus(), s = 0; s < C.length; s++) {
              var A = C[s];
              A.element.scrollLeft = A.left, A.element.scrollTop = A.top;
            }
          }
          Un = !!$o, Ko = $o = null;
        } finally {
          zt = u, W.p = n, L.T = a;
        }
      }
      t.current = l, qt = 2;
    }
  }
  function xo() {
    if (qt === 2) {
      qt = 0;
      var t = ee, l = Ua, e = (l.flags & 8772) !== 0;
      if ((l.subtreeFlags & 8772) !== 0 || e) {
        e = L.T, L.T = null;
        var a = W.p;
        W.p = 2;
        var n = zt;
        zt |= 4;
        try {
          Zm(t, l.alternate, l);
        } finally {
          zt = n, W.p = a, L.T = e;
        }
      }
      qt = 3;
    }
  }
  function Ho() {
    if (qt === 4 || qt === 3) {
      qt = 0;
      var t = bn;
      bn = null, Xy();
      var l = ee, e = Ua, a = ye, n = u0, u = (a & 335544064) === a ? 10262 : 10256;
      if ((e.subtreeFlags & u) !== 0 || (e.flags & u) !== 0 ? qt = 5 : (qt = 0, Ua = ee = null, h0(l, l.pendingLanes)), u = l.pendingLanes, u === 0 && (la = null), Xc(a), e = e.stateNode, Dl && typeof Dl.onCommitFiberRoot == "function")
        try {
          Dl.onCommitFiberRoot(
            qn,
            e,
            void 0,
            (e.current.flags & 128) === 128
          );
        } catch {
        }
      if (n !== null) {
        e = L.T, u = W.p, W.p = 2, L.T = null;
        try {
          for (var c = l.onRecoverableError, s = 0; s < n.length; s++) {
            var m = n[s];
            c(m.value, {
              componentStack: m.stack
            });
          }
        } finally {
          L.T = e, W.p = u;
        }
      }
      if (n = Sn, c = Tn, Tn = null, n !== null && (Sn = null, c === null && (c = []), t !== null))
        for (m = 0; m < n.length; m++)
          e = (0, n[m])(
            c
          ), e !== void 0 && t.finished.finally(e);
      (ye & 3) !== 0 && uc(), ge(l), u = l.pendingLanes, (a & 261930) !== 0 && (u & 42) !== 0 ? l === lc ? bu++ : (bu = 0, lc = l) : (bu = 0, lc = null), Su(0);
    }
  }
  function h0(t, l) {
    (t.pooledCacheLanes &= l) === 0 && (l = t.pooledCache, l != null && (t.pooledCache = null, tu(l)));
  }
  function uc() {
    return bn !== null && (bn.skipTransition(), bn = null), Uo(), xo(), Ho(), jo();
  }
  function jo() {
    if (qt !== 5) return !1;
    var t = ee, l = Co;
    Co = 0;
    var e = Xc(ye), a = L.T, n = W.p;
    try {
      W.p = 32 > e ? 32 : e, L.T = null, e = Ro, Ro = null;
      var u = ee, c = ye;
      if (qt = 0, Ua = ee = null, ye = 0, (zt & 6) !== 0) throw Error(f(331));
      var s = zt;
      if (zt |= 4, e0(u.current), Pm(
        u,
        u.current,
        c,
        e
      ), zt = s, Su(0, !1), Dl && typeof Dl.onPostCommitFiberRoot == "function")
        try {
          Dl.onPostCommitFiberRoot(qn, u);
        } catch {
        }
      return !0;
    } finally {
      W.p = n, L.T = a, h0(t, l);
    }
  }
  function p0(t, l, e) {
    l = wl(e, l), l = If(t.stateNode, l, 2), t = Ke(t, l, 2), t !== null && (Vn(t, 2), ge(t));
  }
  function At(t, l, e) {
    if (t.tag === 3)
      p0(t, t, e);
    else
      for (; l !== null; ) {
        if (l.tag === 3) {
          p0(
            l,
            t,
            e
          );
          break;
        } else if (l.tag === 1) {
          var a = l.stateNode;
          if (typeof l.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (la === null || !la.has(a))) {
            t = wl(e, t), e = vm(2), a = Ke(l, e, 2), a !== null && (ym(
              e,
              a,
              l,
              t
            ), Vn(a, 2), ge(a));
            break;
          }
        }
        l = l.return;
      }
  }
  function Bo(t, l, e) {
    var a = t.pingCache;
    if (a === null) {
      a = t.pingCache = new bh();
      var n = /* @__PURE__ */ new Set();
      a.set(l, n);
    } else
      n = a.get(l), n === void 0 && (n = /* @__PURE__ */ new Set(), a.set(l, n));
    n.has(e) || (Oo = !0, n.add(e), t = Ah.bind(null, t, l, e), l.then(t, t));
  }
  function Ah(t, l, e) {
    var a = t.pingCache;
    a !== null && a.delete(l), t.pingedLanes |= t.suspendedLanes & e, t.warmLanes &= ~e, Dt === t && (gt & e) === e && ((Vt === 4 || Vt === 3 && (gt & 62914560) === gt && 300 > Ml() - ki) && (zt & 2) === 0 ? _n(t, 0) : Ii |= e, pn === gt && (pn = 0)), ge(t);
  }
  function b0(t, l) {
    l === 0 && (l = ns()), t = ga(t, l), t !== null && (Vn(t, l), ge(t));
  }
  function Ch(t) {
    var l = t.memoizedState, e = 0;
    l !== null && (e = l.retryLane), b0(t, e);
  }
  function Rh(t, l) {
    var e = 0;
    switch (t.tag) {
      case 31:
      case 13:
        var a = t.stateNode, n = t.memoizedState;
        n !== null && (e = n.retryLane);
        break;
      case 19:
        a = t.stateNode;
        break;
      case 22:
        a = t.stateNode._retryCache;
        break;
      default:
        throw Error(f(314));
    }
    a !== null && a.delete(l), b0(t, e);
  }
  function Mh(t, l) {
    return Yc(t, l);
  }
  var Nn = null, On = null, Yo = !1, ic = !1, qo = !1, aa = 0;
  function ge(t) {
    t !== On && t.next === null && (On === null ? Nn = On = t : On = On.next = t), ic = !0, Yo || (Yo = !0, Uh());
  }
  function Su(t, l) {
    if (!qo && ic) {
      qo = !0;
      do
        for (var e = !1, a = Nn; a !== null; ) {
          if (t !== 0) {
            var n = a.pendingLanes;
            if (n === 0) var u = 0;
            else {
              var c = a.suspendedLanes, s = a.pingedLanes;
              u = (1 << 31 - Ul(42 | t) + 1) - 1, u &= n & ~(c & ~s), u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0;
            }
            u !== 0 && (e = !0, _0(a, u));
          } else
            u = gt, u = Iu(
              a,
              a === Dt ? u : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (u & 3) === 0 || Gn(a, u) || (e = !0, _0(a, u));
          a = a.next;
        }
      while (e);
      qo = !1;
    }
  }
  function Dh() {
    S0();
  }
  function S0() {
    ic = Yo = !1;
    var t = 0;
    aa !== 0 && Qh() && (t = aa);
    for (var l = Ml(), e = null, a = Nn; a !== null; ) {
      var n = a.next, u = T0(a, l);
      u === 0 ? (a.next = null, e === null ? Nn = n : e.next = n, n === null && (On = e)) : (e = a, (t !== 0 || (u & 3) !== 0) && (ic = !0)), a = n;
    }
    qt !== 0 && qt !== 5 || Su(t), aa !== 0 && (aa = 0);
  }
  function T0(t, l) {
    for (var e = t.suspendedLanes, a = t.pingedLanes, n = t.expirationTimes, u = t.pendingLanes & -62914561; 0 < u; ) {
      var c = 31 - Ul(u), s = 1 << c, m = n[c];
      m === -1 ? ((s & e) === 0 || (s & a) !== 0) && (n[c] = Wy(s, l)) : m <= l && (t.expiredLanes |= s), u &= ~s;
    }
    if (l = Dt, e = gt, e = Iu(
      t,
      t === l ? e : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a = t.callbackNode, e === 0 || t === l && (Ot === 2 || Ot === 9) || t.cancelPendingCommit !== null)
      return a !== null && a !== null && qc(a), t.callbackNode = null, t.callbackPriority = 0;
    if ((e & 3) === 0 || Gn(t, e)) {
      if (l = e & -e, l === t.callbackPriority) return l;
      switch (a !== null && qc(a), Xc(e)) {
        case 2:
        case 8:
          e = ls;
          break;
        case 32:
          e = Ku;
          break;
        case 268435456:
          e = es;
          break;
        default:
          e = Ku;
      }
      return a = E0.bind(null, t), e = Yc(e, a), t.callbackPriority = l, t.callbackNode = e, l;
    }
    return a !== null && a !== null && qc(a), t.callbackPriority = 2, t.callbackNode = null, 2;
  }
  function E0(t, l) {
    if (qt !== 0 && qt !== 5)
      return t.callbackNode = null, t.callbackPriority = 0, null;
    var e = t.callbackNode;
    if (uc() && t.callbackNode !== e)
      return null;
    var a = gt;
    return a = Iu(
      t,
      t === Dt ? a : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a === 0 ? null : (c0(t, a, l), T0(t, Ml()), t.callbackNode != null && t.callbackNode === e ? E0.bind(null, t) : null);
  }
  function _0(t, l) {
    if (uc()) return null;
    c0(t, l, !0);
  }
  function Uh() {
    wh(function() {
      (zt & 6) !== 0 ? Yc(
        ts,
        Dh
      ) : S0();
    });
  }
  function Go() {
    if (aa === 0) {
      var t = Ea;
      t === 0 && (t = Ju, Ju <<= 1, (Ju & 261888) === 0 && (Ju = 256)), aa = t;
    }
    return aa;
  }
  function z0(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : ei(t);
  }
  function xh(t, l, e, a, n) {
    if (l === "submit" && e && e.stateNode === n) {
      var u = z0(
        (n[Tl] || null).action
      ), c = a.submitter;
      c && (l = (l = c[Tl] || null) ? z0(l.formAction) : c.getAttribute("formAction"), l !== null && (u = l, c = null));
      var s = new ii(
        "action",
        "action",
        null,
        a,
        n
      );
      t.push({
        event: s,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (aa !== 0) {
                  var m = new FormData(n, c);
                  $f(
                    e,
                    {
                      pending: !0,
                      data: m,
                      method: n.method,
                      action: u
                    },
                    null,
                    m
                  );
                }
              } else
                typeof u == "function" && (s.preventDefault(), m = new FormData(n, c), $f(
                  e,
                  {
                    pending: !0,
                    data: m,
                    method: n.method,
                    action: u
                  },
                  u,
                  m
                ));
            },
            currentTarget: n
          }
        ]
      });
    }
  }
  for (var Vo = 0; Vo < rf.length; Vo++) {
    var Xo = rf[Vo], Hh = Xo.toLowerCase(), jh = Xo[0].toUpperCase() + Xo.slice(1);
    kl(
      Hh,
      "on" + jh
    );
  }
  kl(Fs, "onAnimationEnd"), kl(Is, "onAnimationIteration"), kl(ks, "onAnimationStart"), kl("dblclick", "onDoubleClick"), kl("focusin", "onFocus"), kl("focusout", "onBlur"), kl(Zg, "onTransitionRun"), kl(wg, "onTransitionStart"), kl($g, "onTransitionCancel"), kl(Ps, "onTransitionEnd"), Ka("onMouseEnter", ["mouseout", "mouseover"]), Ka("onMouseLeave", ["mouseout", "mouseover"]), Ka("onPointerEnter", ["pointerout", "pointerover"]), Ka("onPointerLeave", ["pointerout", "pointerover"]), ma(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), ma(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), ma("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), ma(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), ma(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), ma(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var Tu = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), Bh = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Tu)
  );
  function N0(t, l) {
    l = (l & 4) !== 0;
    for (var e = 0; e < t.length; e++) {
      var a = t[e], n = a.event;
      a = a.listeners;
      t: {
        var u = void 0;
        if (l)
          for (var c = a.length - 1; 0 <= c; c--) {
            var s = a[c], m = s.instance, S = s.currentTarget;
            if (s = s.listener, m !== u && n.isPropagationStopped())
              break t;
            u = s, n.currentTarget = S;
            try {
              u(n);
            } catch (N) {
              oi(N);
            }
            n.currentTarget = null, u = m;
          }
        else
          for (c = 0; c < a.length; c++) {
            if (s = a[c], m = s.instance, S = s.currentTarget, s = s.listener, m !== u && n.isPropagationStopped())
              break t;
            u = s, n.currentTarget = S;
            try {
              u(n);
            } catch (N) {
              oi(N);
            }
            n.currentTarget = null, u = m;
          }
      }
    }
  }
  function yt(t, l) {
    var e = l[rs];
    e === void 0 && (e = l[rs] = /* @__PURE__ */ new Set());
    var a = t + "__bubble";
    e.has(a) || (O0(l, t, 2, !1), e.add(a));
  }
  function Lo(t, l, e) {
    var a = 0;
    l && (a |= 4), O0(
      e,
      t,
      a,
      l
    );
  }
  var cc = "_reactListening" + Math.random().toString(36).slice(2);
  function Qo(t) {
    if (!t[cc]) {
      t[cc] = !0, ms.forEach(function(e) {
        e !== "selectionchange" && (Bh.has(e) || Lo(e, !1, t), Lo(e, !0, t));
      });
      var l = t.nodeType === 9 ? t : t.ownerDocument;
      l === null || l[cc] || (l[cc] = !0, Lo("selectionchange", !1, l));
    }
  }
  function O0(t, l, e, a) {
    switch (yv(l)) {
      case 2:
        var n = C1;
        break;
      case 8:
        n = R1;
        break;
      default:
        n = or;
    }
    e = n.bind(
      null,
      l,
      e,
      t
    ), n = void 0, !Wc || l !== "touchstart" && l !== "touchmove" && l !== "wheel" || (n = !0), a ? n !== void 0 ? t.addEventListener(l, e, {
      capture: !0,
      passive: n
    }) : t.addEventListener(l, e, !0) : n !== void 0 ? t.addEventListener(l, e, {
      passive: n
    }) : t.addEventListener(l, e, !1);
  }
  function Zo(t, l, e, a, n) {
    var u = a;
    if ((l & 1) === 0 && (l & 2) === 0 && a !== null)
      t: for (; ; ) {
        if (a === null) return;
        var c = a.tag;
        if (c === 3 || c === 4) {
          var s = a.stateNode.containerInfo;
          if (s === n) break;
          if (c === 4)
            for (c = a.return; c !== null; ) {
              var m = c.tag;
              if ((m === 3 || m === 4) && c.stateNode.containerInfo === n)
                return;
              c = c.return;
            }
          for (; s !== null; ) {
            if (c = da(s), c === null) return;
            if (m = c.tag, m === 5 || m === 6 || m === 26 || m === 27) {
              a = u = c;
              continue t;
            }
            s = s.parentNode;
          }
        }
        a = a.return;
      }
    Os(function() {
      var S = u, N = Kc(e), C = [];
      t: {
        var p = td.get(t);
        if (p !== void 0) {
          var z = ii, Y = t;
          switch (t) {
            case "keypress":
              if (ni(e) === 0) break t;
            case "keydown":
            case "keyup":
              z = Sg;
              break;
            case "focusin":
              Y = "focus", z = Pc;
              break;
            case "focusout":
              Y = "blur", z = Pc;
              break;
            case "beforeblur":
            case "afterblur":
              z = Pc;
              break;
            case "click":
              if (e.button === 2) break t;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              z = Rs;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              z = fg;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              z = Ng;
              break;
            case Fs:
            case Is:
            case ks:
              z = sg;
              break;
            case Ps:
              z = Ag;
              break;
            case "scroll":
            case "scrollend":
              z = ig;
              break;
            case "wheel":
              z = Rg;
              break;
            case "copy":
            case "cut":
            case "paste":
              z = mg;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              z = Ds;
              break;
            case "submit":
              z = _g;
              break;
            case "toggle":
            case "beforetoggle":
              z = Dg;
          }
          var Q = (l & 4) !== 0, it = !Q && (t === "scroll" || t === "scrollend"), b = Q ? p !== null ? p + "Capture" : null : p;
          Q = [];
          for (var y = S, E; y !== null; ) {
            var A = y;
            if (E = A.stateNode, A = A.tag, A !== 5 && A !== 26 && A !== 27 || E === null || b === null || (A = Qn(y, b), A != null && Q.push(
              Eu(y, A, E)
            )), it) break;
            y = y.return;
          }
          0 < Q.length && (p = new z(
            p,
            Y,
            null,
            e,
            N
          ), C.push({ event: p, listeners: Q }));
        }
      }
      if ((l & 7) === 0) {
        t: {
          if (z = t === "mouseover" || t === "pointerover", p = t === "mouseout" || t === "pointerout", z && e !== $c && (Y = e.relatedTarget || e.fromElement) && (da(Y) || Y[Za]))
            break t;
          (p || z) && (Y = N.window === N ? N : (z = N.ownerDocument) ? z.defaultView || z.parentWindow : window, p ? (z = e.relatedTarget || e.toElement, p = S, z = z ? da(z) : null, z !== null && (it = v(z), Q = z.tag, z !== it || Q !== 5 && Q !== 27 && Q !== 6) && (z = null)) : (p = null, z = S), p !== z && (Q = Rs, A = "onMouseLeave", b = "onMouseEnter", y = "mouse", (t === "pointerout" || t === "pointerover") && (Q = Ds, A = "onPointerLeave", b = "onPointerEnter", y = "pointer"), it = p == null ? Y : Ln(p), E = z == null ? Y : Ln(z), Y = new Q(
            A,
            y + "leave",
            p,
            e,
            N
          ), Y.target = it, Y.relatedTarget = E, A = null, da(N) === S && (Q = new Q(
            b,
            y + "enter",
            z,
            e,
            N
          ), Q.target = E, Q.relatedTarget = it, A = Q), it = A, Q = p && z ? ot(
            p,
            z,
            Yh
          ) : null, p !== null && A0(
            C,
            Y,
            p,
            Q,
            !1
          ), z !== null && it !== null && A0(
            C,
            it,
            z,
            Q,
            !0
          )));
        }
        t: {
          if (p = S ? Ln(S) : window, z = p.nodeName && p.nodeName.toLowerCase(), z === "select" || z === "input" && p.type === "file")
            var X = Gs;
          else if (Ys(p))
            if (Vs)
              X = Xg;
            else {
              X = Gg;
              var ht = qg;
            }
          else
            z = p.nodeName, !z || z.toLowerCase() !== "input" || p.type !== "checkbox" && p.type !== "radio" ? S && wc(S.elementType) && (X = Gs) : X = Vg;
          if (X && (X = X(t, S))) {
            qs(
              C,
              X,
              e,
              N
            );
            break t;
          }
          ht && ht(t, p, S);
        }
        switch (ht = S ? Ln(S) : window, t) {
          case "focusin":
            (Ys(ht) || ht.contentEditable === "true") && (Pa = ht, cf = S, In = null);
            break;
          case "focusout":
            In = cf = Pa = null;
            break;
          case "mousedown":
            ff = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            ff = !1, Js(C, e, N);
            break;
          case "selectionchange":
            if (Qg) break;
          case "keydown":
          case "keyup":
            Js(C, e, N);
        }
        var K;
        if (lf)
          t: {
            switch (t) {
              case "compositionstart":
                var tt = "onCompositionStart";
                break t;
              case "compositionend":
                tt = "onCompositionEnd";
                break t;
              case "compositionupdate":
                tt = "onCompositionUpdate";
                break t;
            }
            tt = void 0;
          }
        else
          ka ? js(t, e) && (tt = "onCompositionEnd") : t === "keydown" && e.keyCode === 229 && (tt = "onCompositionStart");
        tt && (Us && e.locale !== "ko" && (ka || tt !== "onCompositionStart" ? tt === "onCompositionEnd" && ka && (K = As()) : (qe = N, Fc = "value" in qe ? qe.value : qe.textContent, ka = !0)), ht = fc(S, tt), 0 < ht.length && (tt = new Ms(
          tt,
          t,
          null,
          e,
          N
        ), C.push({ event: tt, listeners: ht }), K ? tt.data = K : (K = Bs(e), K !== null && (tt.data = K)))), (K = xg ? Hg(t, e) : jg(t, e)) && (tt = fc(S, "onBeforeInput"), 0 < tt.length && (ht = new Ms(
          "onBeforeInput",
          "beforeinput",
          null,
          e,
          N
        ), C.push({
          event: ht,
          listeners: tt
        }), ht.data = K)), xh(
          C,
          t,
          S,
          e,
          N
        );
      }
      N0(C, l);
    });
  }
  function Eu(t, l, e) {
    return {
      instance: t,
      listener: l,
      currentTarget: e
    };
  }
  function fc(t, l) {
    for (var e = l + "Capture", a = []; t !== null; ) {
      var n = t, u = n.stateNode;
      if (n = n.tag, n !== 5 && n !== 26 && n !== 27 || u === null || (n = Qn(t, e), n != null && a.unshift(
        Eu(t, n, u)
      ), n = Qn(t, l), n != null && a.push(
        Eu(t, n, u)
      )), t.tag === 3) return a;
      t = t.return;
    }
    return [];
  }
  function Yh(t) {
    if (t === null) return null;
    do
      t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function A0(t, l, e, a, n) {
    for (var u = l._reactName, c = []; e !== null && e !== a; ) {
      var s = e, m = s.alternate, S = s.stateNode;
      if (s = s.tag, m !== null && m === a) break;
      s !== 5 && s !== 26 && s !== 27 || S === null || (m = S, n ? (S = Qn(e, u), S != null && c.unshift(
        Eu(e, S, m)
      )) : n || (S = Qn(e, u), S != null && c.push(
        Eu(e, S, m)
      ))), e = e.return;
    }
    c.length !== 0 && t.push({ event: l, listeners: c });
  }
  var qh = /\r\n?/g, Gh = /\u0000|\uFFFD/g;
  function C0(t) {
    return (typeof t == "string" ? t : "" + t).replace(qh, `
`).replace(Gh, "");
  }
  function R0(t, l) {
    return l = C0(l), C0(t) === l;
  }
  function Ct(t, l, e, a, n, u) {
    switch (e) {
      case "children":
        if (typeof a == "string")
          l === "body" || l === "textarea" && a === "" || Wa(t, a);
        else if (typeof a == "number" || typeof a == "bigint")
          l !== "body" && Wa(t, "" + a);
        else return;
        break;
      case "className":
        li(t, "class", a);
        break;
      case "tabIndex":
        li(t, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        li(t, e, a);
        break;
      case "style":
        zs(t, a, u);
        return;
      case "data":
        if (l !== "object") {
          li(t, "data", a);
          break;
        }
      case "src":
      case "href":
        if (a === "" && (l !== "a" || e !== "href")) {
          t.removeAttribute(e);
          break;
        }
        if (a == null || typeof a == "function" || typeof a == "symbol" || typeof a == "boolean") {
          t.removeAttribute(e);
          break;
        }
        a = ei(a), t.setAttribute(e, a);
        break;
      case "action":
      case "formAction":
        if (typeof a == "function") {
          t.setAttribute(
            e,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof u == "function" && (e === "formAction" ? (l !== "input" && Ct(t, l, "name", n.name, n, null), Ct(
            t,
            l,
            "formEncType",
            n.formEncType,
            n,
            null
          ), Ct(
            t,
            l,
            "formMethod",
            n.formMethod,
            n,
            null
          ), Ct(
            t,
            l,
            "formTarget",
            n.formTarget,
            n,
            null
          )) : (Ct(t, l, "encType", n.encType, n, null), Ct(t, l, "method", n.method, n, null), Ct(t, l, "target", n.target, n, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          t.removeAttribute(e);
          break;
        }
        a = ei(a), t.setAttribute(e, a);
        break;
      case "onClick":
        a != null && (t.onclick = ie);
        return;
      case "onScroll":
        a != null && yt("scroll", t);
        return;
      case "onScrollEnd":
        a != null && yt("scrollend", t);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(f(61));
          if (e = a.__html, e != null) {
            if (n.children != null) throw Error(f(60));
            u?.__html !== e && (t.innerHTML = e);
          }
        }
        break;
      case "multiple":
        t.multiple = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "muted":
        t.muted = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (a == null || typeof a == "function" || typeof a == "boolean" || typeof a == "symbol") {
          t.removeAttribute("xlink:href");
          break;
        }
        e = ei(a), t.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          e
        );
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        a != null && typeof a != "function" && typeof a != "symbol" ? t.setAttribute(e, a) : t.removeAttribute(e);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "credentialless":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        a && typeof a != "function" && typeof a != "symbol" ? t.setAttribute(e, "") : t.removeAttribute(e);
        break;
      case "capture":
      case "download":
        a === !0 ? t.setAttribute(e, "") : a !== !1 && a != null && typeof a != "function" && typeof a != "symbol" ? t.setAttribute(e, a) : t.removeAttribute(e);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        a != null && typeof a != "function" && typeof a != "symbol" && !isNaN(a) && 1 <= a ? t.setAttribute(e, a) : t.removeAttribute(e);
        break;
      case "rowSpan":
      case "start":
        a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a) ? t.removeAttribute(e) : t.setAttribute(e, a);
        break;
      case "popover":
        yt("beforetoggle", t), yt("toggle", t), ti(t, "popover", a);
        break;
      case "xlinkActuate":
        Se(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        Se(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        Se(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        Se(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        Se(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        Se(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        Se(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        Se(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        Se(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        ti(t, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < e.length) || e[0] !== "o" && e[0] !== "O" || e[1] !== "n" && e[1] !== "N")
          e = ng.get(e) || e, ti(t, e, a);
        else return;
    }
    Tt = !0;
  }
  function wo(t, l, e, a, n, u) {
    switch (e) {
      case "style":
        zs(t, a, u);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(f(61));
          if (e = a.__html, e != null) {
            if (n.children != null) throw Error(f(60));
            u?.__html !== e && (t.innerHTML = e);
          }
        }
        break;
      case "children":
        if (typeof a == "string") Wa(t, a);
        else if (typeof a == "number" || typeof a == "bigint")
          Wa(t, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && yt("scroll", t);
        return;
      case "onScrollEnd":
        a != null && yt("scrollend", t);
        return;
      case "onClick":
        a != null && (t.onclick = ie);
        return;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        return;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!vs.hasOwnProperty(e))
          t: {
            if (e[0] === "o" && e[1] === "n" && (n = e.endsWith("Capture"), u = e.slice(2, n ? e.length - 7 : void 0), l = t[Tl] || null, l = l != null ? l[e] : null, typeof l == "function" && t.removeEventListener(u, l, n), typeof a == "function")) {
              typeof l != "function" && l !== null && (e in t ? t[e] = null : t.hasAttribute(e) && t.removeAttribute(e)), t.addEventListener(u, a, n);
              break t;
            }
            Tt = !0, e in t ? t[e] = a : a === !0 ? t.setAttribute(e, "") : ti(t, e, a);
          }
        return;
    }
    Tt = !0;
  }
  function sl(t, l, e) {
    switch (l) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        yt("error", t), yt("load", t);
        var a = !1, n = !1, u;
        for (u in e)
          if (e.hasOwnProperty(u)) {
            var c = e[u];
            if (c != null)
              switch (u) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  n = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(f(137, l));
                default:
                  Ct(t, l, u, c, e, null);
              }
          }
        n && Ct(t, l, "srcSet", e.srcSet, e, null), a && Ct(t, l, "src", e.src, e, null);
        return;
      case "input":
        yt("invalid", t);
        var s = u = c = n = null, m = null, S = null;
        for (a in e)
          if (e.hasOwnProperty(a)) {
            var N = e[a];
            if (N != null)
              switch (a) {
                case "name":
                  n = N;
                  break;
                case "type":
                  c = N;
                  break;
                case "checked":
                  m = N;
                  break;
                case "defaultChecked":
                  S = N;
                  break;
                case "value":
                  u = N;
                  break;
                case "defaultValue":
                  s = N;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (N != null)
                    throw Error(f(137, l));
                  break;
                default:
                  Ct(t, l, a, N, e, null);
              }
          }
        Ss(
          t,
          u,
          s,
          m,
          S,
          c,
          n,
          !1
        );
        return;
      case "select":
        yt("invalid", t), a = c = u = null;
        for (n in e)
          if (e.hasOwnProperty(n) && (s = e[n], s != null))
            switch (n) {
              case "value":
                u = s;
                break;
              case "defaultValue":
                c = s;
                break;
              case "multiple":
                a = s;
              default:
                Ct(t, l, n, s, e, null);
            }
        l = u, e = c, t.multiple = !!a, l != null ? Ja(t, !!a, l, !1) : e != null && Ja(t, !!a, e, !0);
        return;
      case "textarea":
        yt("invalid", t), u = n = a = null;
        for (c in e)
          if (e.hasOwnProperty(c) && (s = e[c], s != null))
            switch (c) {
              case "value":
                a = s;
                break;
              case "defaultValue":
                n = s;
                break;
              case "children":
                u = s;
                break;
              case "dangerouslySetInnerHTML":
                if (s != null) throw Error(f(91));
                break;
              default:
                Ct(t, l, c, s, e, null);
            }
        Es(t, a, n, u);
        return;
      case "option":
        for (m in e)
          e.hasOwnProperty(m) && (a = e[m], a != null) && (m === "selected" ? t.selected = a && typeof a != "function" && typeof a != "symbol" : Ct(t, l, m, a, e, null));
        return;
      case "dialog":
        yt("beforetoggle", t), yt("toggle", t), yt("cancel", t), yt("close", t);
        break;
      case "iframe":
      case "object":
        yt("load", t);
        break;
      case "video":
      case "audio":
        for (a = 0; a < Tu.length; a++)
          yt(Tu[a], t);
        break;
      case "image":
        yt("error", t), yt("load", t);
        break;
      case "details":
        yt("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        yt("error", t), yt("load", t);
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (S in e)
          if (e.hasOwnProperty(S) && (a = e[S], a != null))
            switch (S) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(f(137, l));
              default:
                Ct(t, l, S, a, e, null);
            }
        return;
      default:
        if (wc(l)) {
          for (N in e)
            e.hasOwnProperty(N) && (a = e[N], a !== void 0 && wo(
              t,
              l,
              N,
              a,
              e,
              void 0
            ));
          return;
        }
    }
    for (s in e)
      e.hasOwnProperty(s) && (a = e[s], a != null && Ct(t, l, s, a, e, null));
  }
  var Vh = {};
  function Xh(t, l, e, a) {
    switch (l) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var n = null, u = null, c = null, s = null, m = null, S = null, N = null;
        for (z in e) {
          var C = e[z];
          if (e.hasOwnProperty(z) && C != null)
            switch (z) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                m = C;
              default:
                a.hasOwnProperty(z) || Ct(t, l, z, null, a, C);
            }
        }
        for (var p in a) {
          var z = a[p];
          if (C = e[p], a.hasOwnProperty(p) && (z != null || C != null))
            switch (p) {
              case "type":
                z !== C && (Tt = !0), u = z;
                break;
              case "name":
                z !== C && (Tt = !0), n = z;
                break;
              case "checked":
                z !== C && (Tt = !0), S = z;
                break;
              case "defaultChecked":
                z !== C && (Tt = !0), N = z;
                break;
              case "value":
                z !== C && (Tt = !0), c = z;
                break;
              case "defaultValue":
                z !== C && (Tt = !0), s = z;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (z != null)
                  throw Error(f(137, l));
                break;
              default:
                z !== C && Ct(
                  t,
                  l,
                  p,
                  z,
                  a,
                  C
                );
            }
        }
        Qc(
          t,
          c,
          s,
          m,
          S,
          N,
          u,
          n
        );
        return;
      case "select":
        z = c = s = p = null;
        for (u in e)
          if (m = e[u], e.hasOwnProperty(u) && m != null)
            switch (u) {
              case "value":
                break;
              case "multiple":
                z = m;
              default:
                a.hasOwnProperty(u) || Ct(
                  t,
                  l,
                  u,
                  null,
                  a,
                  m
                );
            }
        for (n in a)
          if (u = a[n], m = e[n], a.hasOwnProperty(n) && (u != null || m != null))
            switch (n) {
              case "value":
                u !== m && (Tt = !0), p = u;
                break;
              case "defaultValue":
                u !== m && (Tt = !0), s = u;
                break;
              case "multiple":
                u !== m && (Tt = !0), c = u;
              default:
                u !== m && Ct(
                  t,
                  l,
                  n,
                  u,
                  a,
                  m
                );
            }
        l = s, e = c, a = z, p != null ? Ja(t, !!e, p, !1) : !!a != !!e && (l != null ? Ja(t, !!e, l, !0) : Ja(t, !!e, e ? [] : "", !1));
        return;
      case "textarea":
        z = p = null;
        for (s in e)
          if (n = e[s], e.hasOwnProperty(s) && n != null && !a.hasOwnProperty(s))
            switch (s) {
              case "value":
                break;
              case "children":
                break;
              default:
                Ct(t, l, s, null, a, n);
            }
        for (c in a)
          if (n = a[c], u = e[c], a.hasOwnProperty(c) && (n != null || u != null))
            switch (c) {
              case "value":
                n !== u && (Tt = !0), p = n;
                break;
              case "defaultValue":
                n !== u && (Tt = !0), z = n;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (n != null) throw Error(f(91));
                break;
              default:
                n !== u && Ct(t, l, c, n, a, u);
            }
        Ts(t, p, z);
        return;
      case "option":
        for (var Y in e)
          p = e[Y], e.hasOwnProperty(Y) && p != null && !a.hasOwnProperty(Y) && (Y === "selected" ? t.selected = !1 : Ct(
            t,
            l,
            Y,
            null,
            a,
            p
          ));
        for (m in a)
          p = a[m], z = e[m], a.hasOwnProperty(m) && p !== z && (p != null || z != null) && (m === "selected" ? (p !== z && (Tt = !0), t.selected = p && typeof p != "function" && typeof p != "symbol") : Ct(
            t,
            l,
            m,
            p,
            a,
            z
          ));
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var Q in e)
          p = e[Q], e.hasOwnProperty(Q) && p != null && !a.hasOwnProperty(Q) && Ct(t, l, Q, null, a, p);
        for (S in a)
          if (p = a[S], z = e[S], a.hasOwnProperty(S) && p !== z && (p != null || z != null))
            switch (S) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (p != null)
                  throw Error(f(137, l));
                break;
              default:
                Ct(
                  t,
                  l,
                  S,
                  p,
                  a,
                  z
                );
            }
        return;
      default:
        if (wc(l)) {
          for (var it in e)
            p = e[it], e.hasOwnProperty(it) && p !== void 0 && !a.hasOwnProperty(it) && wo(
              t,
              l,
              it,
              void 0,
              a,
              p
            );
          for (N in a)
            p = a[N], z = e[N], !a.hasOwnProperty(N) || p === z || p === void 0 && z === void 0 || wo(
              t,
              l,
              N,
              p,
              a,
              z
            );
          return;
        }
    }
    for (var b in e)
      p = e[b], e.hasOwnProperty(b) && p != null && !a.hasOwnProperty(b) && Ct(t, l, b, null, a, p);
    for (C in a)
      p = a[C], z = e[C], !a.hasOwnProperty(C) || p === z || p == null && z == null || Ct(t, l, C, p, a, z);
  }
  function M0(t) {
    switch (t) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function Lh() {
    if (typeof performance.getEntriesByType == "function") {
      for (var t = 0, l = 0, e = performance.getEntriesByType("resource"), a = 0; a < e.length; a++) {
        var n = e[a], u = n.transferSize, c = n.initiatorType, s = n.duration;
        if (u && s && M0(c)) {
          for (c = 0, s = n.responseEnd, a += 1; a < e.length; a++) {
            var m = e[a], S = m.startTime;
            if (S > s) break;
            var N = m.transferSize, C = m.initiatorType;
            N && M0(C) && (m = m.responseEnd, c += N * (m < s ? 1 : (s - S) / (m - S)));
          }
          if (--a, l += 8 * (u + c) / (n.duration / 1e3), t++, 10 < t) break;
        }
      }
      if (0 < t) return l / t / 1e6;
    }
    return navigator.connection && (t = navigator.connection.downlink, typeof t == "number") ? t : 5;
  }
  var $o = null, Ko = null;
  function _u(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function D0(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function U0(t, l) {
    if (t === 0)
      switch (l) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return t === 1 && l === "foreignObject" ? 0 : t;
  }
  function x0(t, l, e, a) {
    return e = _u(
      e
    ).createElement(t), e[il] = a, e[Tl] = l, sl(e, t, l), Pt(e), e;
  }
  function Jo(t, l) {
    return t === "textarea" || t === "noscript" || typeof l.children == "string" || typeof l.children == "number" || typeof l.children == "bigint" || typeof l.dangerouslySetInnerHTML == "object" && l.dangerouslySetInnerHTML !== null && l.dangerouslySetInnerHTML.__html != null;
  }
  var Wo = null;
  function Qh() {
    var t = window.event;
    return t && t.type === "popstate" ? t === Wo ? !1 : (Wo = t, !0) : (Wo = null, !1);
  }
  var Fo = typeof setTimeout == "function" ? setTimeout : void 0, Zh = typeof clearTimeout == "function" ? clearTimeout : void 0, H0 = typeof Promise == "function" ? Promise : void 0, j0 = typeof requestAnimationFrame == "function" ? requestAnimationFrame : Fo, wh = typeof queueMicrotask == "function" ? queueMicrotask : typeof H0 < "u" ? function(t) {
    return H0.resolve(null).then(t).catch($h);
  } : Fo;
  function $h(t) {
    setTimeout(function() {
      throw t;
    });
  }
  function na(t) {
    return t === "head";
  }
  function B0(t, l) {
    var e = l, a = 0;
    do {
      var n = e.nextSibling;
      if (t.removeChild(e), n && n.nodeType === 8)
        if (e = n.data, e === "/$" || e === "/&") {
          if (a === 0) {
            t.removeChild(n), xn(l);
            return;
          }
          a--;
        } else if (e === "$" || e === "$?" || e === "$~" || e === "$!" || e === "&")
          a++;
        else if (e === "html")
          nr(
            t.ownerDocument.documentElement
          );
        else if (e === "head") {
          e = t.ownerDocument.head, nr(e);
          for (var u = e.firstChild; u; ) {
            var c = u.nextSibling, s = u.nodeName;
            u[Xn] || s === "SCRIPT" || s === "STYLE" || s === "LINK" && u.rel.toLowerCase() === "stylesheet" || e.removeChild(u), u = c;
          }
        } else
          e === "body" && nr(t.ownerDocument.body);
      e = n;
    } while (e);
    xn(l);
  }
  function Y0(t, l) {
    var e = t;
    t = 0;
    do {
      var a = e.nextSibling;
      if (e.nodeType === 1 ? l ? (e._stashedDisplay = e.style.display, e.style.display = "none") : (e.style.display = e._stashedDisplay || "", e.getAttribute("style") === "" && e.removeAttribute("style")) : e.nodeType === 3 && (l ? (e._stashedText = e.nodeValue, e.nodeValue = "") : e.nodeValue = e._stashedText || ""), a && a.nodeType === 8)
        if (e = a.data, e === "/$") {
          if (t === 0) break;
          t--;
        } else
          e !== "$" && e !== "$?" && e !== "$~" && e !== "$!" || t++;
      e = a;
    } while (e);
  }
  function q0(t, l, e) {
    if (l = CSS.escape(l) !== l ? "r-" + btoa(l).replace(/=/g, "") : l, t.style.viewTransitionName = l, e != null && (t.style.viewTransitionClass = e), e = getComputedStyle(t), e.display === "inline") {
      if (l = t.getClientRects(), l.length === 1) var a = 1;
      else
        for (var n = a = 0; n < l.length; n++) {
          var u = l[n];
          0 < u.width && 0 < u.height && a++;
        }
      a === 1 && (t = t.style, t.display = l.length === 1 ? "inline-block" : "block", t.marginTop = "-" + e.paddingTop, t.marginBottom = "-" + e.paddingBottom);
    }
  }
  function G0(t, l) {
    t = t.style, l = l.style;
    var e = l != null ? l.hasOwnProperty("viewTransitionName") ? l.viewTransitionName : l.hasOwnProperty("view-transition-name") ? l["view-transition-name"] : null : null;
    t.viewTransitionName = e == null || typeof e == "boolean" ? "" : ("" + e).trim(), e = l != null ? l.hasOwnProperty("viewTransitionClass") ? l.viewTransitionClass : l.hasOwnProperty("view-transition-class") ? l["view-transition-class"] : null : null, t.viewTransitionClass = e == null || typeof e == "boolean" ? "" : ("" + e).trim(), t.display === "inline-block" && (l == null ? t.display = t.margin = "" : (e = l.display, t.display = e == null || typeof e == "boolean" ? "" : e, e = l.margin, e != null ? t.margin = e : (e = l.hasOwnProperty("marginTop") ? l.marginTop : l["margin-top"], t.marginTop = e == null || typeof e == "boolean" ? "" : e, l = l.hasOwnProperty("marginBottom") ? l.marginBottom : l["margin-bottom"], t.marginBottom = l == null || typeof l == "boolean" ? "" : l)));
  }
  function Kh(t, l, e) {
    return e = e.ownerDocument.defaultView, {
      rect: t,
      abs: l.position === "absolute" || l.position === "fixed",
      clip: l.clipPath !== "none" || l.overflow !== "visible" || l.filter !== "none" || l.mask !== "none" || l.mask !== "none" || l.borderRadius !== "0px",
      view: 0 <= t.bottom && 0 <= t.right && t.top <= e.innerHeight && t.left <= e.innerWidth
    };
  }
  function Io(t) {
    var l = t.getBoundingClientRect(), e = getComputedStyle(t);
    return Kh(l, e, t);
  }
  function Jh(t) {
    return t.documentElement.clientHeight;
  }
  function Wh(t) {
    this.addEventListener("load", t), this.addEventListener("error", t);
  }
  function Fh(t, l, e, a, n, u, c, s, m) {
    var S = l.nodeType === 9 ? l : l.ownerDocument;
    try {
      var N = S.startViewTransition({
        update: function() {
          var p = S.defaultView, z = p.navigation && p.navigation.transition, Y = S.fonts.status;
          a();
          var Q = [];
          if (Y === "loaded" && (Jh(S), S.fonts.status === "loading" && Q.push(S.fonts.ready)), Y = Q.length, t !== null)
            for (var it = t.suspenseyImages, b = 0, y = 0; y < it.length; y++) {
              var E = it[y];
              if (!E.complete) {
                var A = E.getBoundingClientRect();
                if (0 < A.bottom && 0 < A.right && A.top < p.innerHeight && A.left < p.innerWidth) {
                  if (b += iv(E), b > sc) {
                    Q.length = Y;
                    break;
                  }
                  E = new Promise(
                    Wh.bind(E)
                  ), Q.push(E);
                }
              }
            }
          if (0 < Q.length)
            return p = Promise.race([
              Promise.all(Q),
              new Promise(function(X) {
                return setTimeout(X, 500);
              })
            ]).then(n, n), (z ? Promise.allSettled([z.finished, p]) : p).then(u, u);
          if (n(), z)
            return z.finished.then(
              u,
              u
            );
          u();
        },
        types: e
      });
      S.__reactViewTransition = N;
      var C = [];
      return N.ready.then(
        function() {
          for (var p = S.documentElement.getAnimations({
            subtree: !0
          }), z = 0; z < p.length; z++) {
            var Y = p[z], Q = Y.effect, it = Q.pseudoElement;
            if (it != null && it.startsWith("::view-transition")) {
              C.push(Y), Y = Q.getKeyframes();
              for (var b = it = void 0, y = !0, E = 0; E < Y.length; E++) {
                var A = Y[E], X = A.width;
                if (it === void 0) it = X;
                else if (it !== X) {
                  y = !1;
                  break;
                }
                if (X = A.height, b === void 0) b = X;
                else if (b !== X) {
                  y = !1;
                  break;
                }
                delete A.width, delete A.height, A.transform === "none" && delete A.transform;
              }
              y && it !== void 0 && b !== void 0 && (Q.setKeyframes(Y), y = getComputedStyle(
                Q.target,
                Q.pseudoElement
              ), y.width !== it || y.height !== b) && (y = Y[0], y.width = it, y.height = b, y = Y[Y.length - 1], y.width = it, y.height = b, Q.setKeyframes(Y));
            }
          }
          c();
        },
        function(p) {
          S.__reactViewTransition === N && (S.__reactViewTransition = null);
          try {
            typeof p == "object" && p !== null && p.name === "InvalidStateError" && (p.message === "View transition was skipped because document visibility state is hidden." || p.message === "Skipping view transition because document visibility state has become hidden." || p.message === "Skipping view transition because viewport size changed." || p.message === "Transition was aborted because of invalid state") && (p = null), p !== null && m(p);
          } finally {
            a(), n(), c();
          }
        }
      ), N.finished.finally(function() {
        for (var p = 0; p < C.length; p++)
          C[p].cancel();
        S.__reactViewTransition === N && (S.__reactViewTransition = null), s();
      }), N;
    } catch {
      return a(), n(), c(), null;
    }
  }
  function xa(t, l) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + t + "(" + l + ")";
  }
  xa.prototype.animate = function(t, l) {
    return l = typeof l == "number" ? { duration: l } : G({}, l), l.pseudoElement = this._selector, this._scope.animate(t, l);
  }, xa.prototype.getAnimations = function() {
    for (var t = this._scope, l = this._selector, e = t.getAnimations({ subtree: !0 }), a = [], n = 0; n < e.length; n++) {
      var u = e[n].effect;
      u !== null && u.target === t && u.pseudoElement === l && a.push(e[n]);
    }
    return a;
  }, xa.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function V0(t) {
    return {
      name: t,
      group: new xa("group", t),
      imagePair: new xa("image-pair", t),
      old: new xa("old", t),
      new: new xa("new", t)
    };
  }
  function Vl(t) {
    this._fragmentFiber = t, this._observers = this._eventListeners = null;
  }
  Vl.prototype.addEventListener = function(t, l, e) {
    var a = null, n = null;
    if (!(e != null && typeof e != "boolean" && (a = e.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var u = this._eventListeners;
      if (L0(u, t, l, e) === -1) {
        var c = this, s = l;
        e != null && typeof e != "boolean" && e.once === !0 && (s = function(m) {
          c.removeEventListener(
            t,
            l,
            e
          ), typeof l == "function" ? l.call(this, m) : l.handleEvent(m);
        }), a !== null && (n = c.removeEventListener.bind(
          c,
          t,
          l,
          e
        ), a.addEventListener("abort", n, { once: !0 }), n = a.removeEventListener.bind(a, "abort", n)), a = An(e), u.push({
          type: t,
          listener: l,
          optionsOrUseCapture: e,
          attachedListener: s,
          cleanup: n
        }), h(
          this._fragmentFiber.child,
          !1,
          Ih,
          t,
          s,
          a
        );
      }
      this._eventListeners = u;
    }
  };
  function Ih(t, l, e, a) {
    return V(t).addEventListener(
      l,
      e,
      a
    ), !1;
  }
  Vl.prototype.removeEventListener = function(t, l, e) {
    var a = this._eventListeners;
    if (a !== null && (l = L0(
      a,
      t,
      l,
      e
    ), l !== -1)) {
      var n = a[l];
      e = n.attachedListener;
      var u = n.cleanup;
      n = An(n.optionsOrUseCapture), h(
        this._fragmentFiber.child,
        !1,
        kh,
        t,
        e,
        n
      ), a.splice(l, 1), u !== null && u();
    }
  };
  function kh(t, l, e, a) {
    return V(t).removeEventListener(
      l,
      e,
      a
    ), !1;
  }
  function An(t) {
    return t != null && typeof t != "boolean" && (t.once === !0 || t.signal instanceof AbortSignal) ? { capture: t.capture, passive: t.passive } : t;
  }
  function X0(t) {
    return t == null ? "c=0" : typeof t == "boolean" ? "c=" + (t ? "1" : "0") : "c=" + (t.capture ? "1" : "0");
  }
  function L0(t, l, e, a) {
    if (t.length === 0) return -1;
    a = X0(a);
    for (var n = 0; n < t.length; n++) {
      var u = t[n];
      if (u.type === l && u.listener === e && X0(u.optionsOrUseCapture) === a)
        return n;
    }
    return -1;
  }
  Vl.prototype.dispatchEvent = function(t) {
    var l = M(
      this._fragmentFiber
    );
    if (l === null) return !0;
    l = V(l);
    var e = this._eventListeners;
    if (e !== null && 0 < e.length || !t.bubbles) {
      var a = l.nodeType === 9 ? l.createComment("") : document.createTextNode("");
      if (e)
        for (var n = 0; n < e.length; n++) {
          var u = e[n];
          a.addEventListener(
            u.type,
            u.attachedListener,
            An(u.optionsOrUseCapture)
          );
        }
      if (l.appendChild(a), t = a.dispatchEvent(t), e)
        for (n = 0; n < e.length; n++)
          u = e[n], a.removeEventListener(
            u.type,
            u.attachedListener,
            An(u.optionsOrUseCapture)
          );
      return l.removeChild(a), t;
    }
    return l.dispatchEvent(t);
  }, Vl.prototype.focus = function(t) {
    h(
      this._fragmentFiber.child,
      !0,
      Q0,
      t,
      void 0,
      void 0
    );
  };
  function Q0(t, l) {
    return t.tag === 6 ? !1 : (t = V(t), r1(t, l));
  }
  Vl.prototype.focusLast = function(t) {
    var l = [];
    h(
      this._fragmentFiber.child,
      !0,
      ko,
      l,
      void 0,
      void 0
    );
    for (var e = l.length - 1; 0 <= e && !Q0(l[e], t); e--) ;
  };
  function ko(t, l) {
    return l.push(t), !1;
  }
  Vl.prototype.blur = function() {
    var t = M(
      this._fragmentFiber
    );
    t !== null && (t = V(t), t = _u(t).activeElement, t !== null && h(
      this._fragmentFiber.child,
      !1,
      Ph,
      t,
      void 0,
      void 0
    ));
  };
  function Ph(t, l) {
    return t.tag === 6 ? !1 : (t = V(t), t === l || t.contains(l) ? (l.blur(), !0) : !1);
  }
  Vl.prototype.observeUsing = function(t) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(t), h(
      this._fragmentFiber.child,
      !1,
      t1,
      t,
      void 0,
      void 0
    );
  };
  function t1(t, l) {
    return t.tag === 6 || (t = V(t), l.observe(t)), !1;
  }
  Vl.prototype.unobserveUsing = function(t) {
    var l = this._observers;
    if (l !== null && l.has(t)) {
      l.delete(t), h(
        this._fragmentFiber.child,
        !1,
        l1,
        t,
        void 0,
        void 0
      );
      for (var e = l = 0; e < ae.length; e++) {
        var a = ae[e];
        a.fragmentInstance === this && a.observer === t ? t.unobserve(a.instance) : ae[l++] = a;
      }
      ae.length = l;
    }
  };
  function l1(t, l) {
    return t.tag === 6 || (t = V(t), l.unobserve(t)), !1;
  }
  var ae = [], Po = !1;
  function e1(t, l, e) {
    ae.push({
      fragmentInstance: t,
      observer: l,
      instance: e
    }), Po || (Po = !0, s1(function() {
      Po = !1;
      var a = ae;
      ae = [];
      for (var n = 0; n < a.length; n++) {
        var u = a[n];
        u.observer.unobserve(u.instance);
      }
    }));
  }
  Vl.prototype.getClientRects = function() {
    var t = [];
    return h(
      this._fragmentFiber.child,
      !1,
      a1,
      t,
      void 0,
      void 0
    ), t;
  };
  function a1(t, l) {
    if (t.tag === 6) {
      t = t.stateNode;
      var e = t.ownerDocument.createRange();
      e.selectNodeContents(t), l.push.apply(l, e.getClientRects());
    } else
      t = V(t), l.push.apply(l, t.getClientRects());
    return !1;
  }
  Vl.prototype.getRootNode = function(t) {
    var l = M(
      this._fragmentFiber
    );
    return l === null ? this : V(l).getRootNode(t);
  }, Vl.prototype.compareDocumentPosition = function(t) {
    var l = M(
      this._fragmentFiber
    );
    if (l === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var e = [];
    h(
      this._fragmentFiber.child,
      !1,
      ko,
      e,
      void 0,
      void 0
    );
    var a = V(l);
    if (e.length === 0) {
      if (e = a, q(this._fragmentFiber)) {
        t: {
          for (l = this._fragmentFiber.return; l !== null; ) {
            if (l.tag === 4) {
              l = l.stateNode.containerInfo;
              break t;
            }
            if (l.tag === 3 || l.tag === 5 || l.tag === 27)
              break;
            l = l.return;
          }
          l = null;
        }
        l != null && (e = l);
      }
      l = this._fragmentFiber;
      var n = a = e.compareDocumentPosition(t);
      return e === t ? n = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (e = B(l)[1], e === null ? n = Node.DOCUMENT_POSITION_PRECEDING : (t = V(e).compareDocumentPosition(
        t
      ), n = t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), n |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    l = V(e[0]), n = V(e[e.length - 1]);
    var u = q(this._fragmentFiber) ? l.parentElement : a;
    if (u == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = u.compareDocumentPosition(l) & Node.DOCUMENT_POSITION_CONTAINED_BY, u = u.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var c = l.compareDocumentPosition(t), s = n.compareDocumentPosition(t), m = c & Node.DOCUMENT_POSITION_CONTAINED_BY || s & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return s = a && u && c & Node.DOCUMENT_POSITION_FOLLOWING && s & Node.DOCUMENT_POSITION_PRECEDING, l = a && l === t || u && n === t || m || s ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && l === t || !u && n === t ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : c, l & Node.DOCUMENT_POSITION_DISCONNECTED || l & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || n1(
      l,
      this._fragmentFiber,
      e[0],
      e[e.length - 1],
      t
    ) ? l : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function n1(t, l, e, a, n) {
    var u = da(n);
    if (t & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (e = !!u)
        t: {
          for (; u !== null; ) {
            if (u.tag === 7 && (u === l || u.alternate === l)) {
              e = !0;
              break t;
            }
            u = u.return;
          }
          e = !1;
        }
      return e;
    }
    if (t & Node.DOCUMENT_POSITION_CONTAINS) {
      if (u === null)
        return u = n.ownerDocument, n === u || n === u.documentElement || n === u.body;
      t: {
        for (u = l, l = M(l); u !== null; ) {
          if (!(u.tag !== 5 && u.tag !== 3 && u.tag !== 27 || u !== l && u.alternate !== l)) {
            u = !0;
            break t;
          }
          u = u.return;
        }
        u = !1;
      }
      return u;
    }
    return t & Node.DOCUMENT_POSITION_PRECEDING ? ((l = !!u) && !(l = u === e) && (l = ot(
      e,
      u,
      nt
    ), l === null ? l = !1 : (h(
      l,
      !0,
      et,
      u,
      e
    ), u = lt, lt = null, l = u !== null)), l) : t & Node.DOCUMENT_POSITION_FOLLOWING ? ((l = !!u) && !(l = u === a) && (l = ot(
      a,
      u,
      nt
    ), l === null ? l = !1 : (h(
      l,
      !0,
      dt,
      u,
      a
    ), u = lt, F = lt = null, l = u !== null)), l) : !1;
  }
  function Z0(t, l) {
    var e = t.ownerDocument.createRange();
    e.selectNodeContents(t), t = e.getBoundingClientRect(), window.scrollTo(
      window.scrollX + t.left,
      l ? window.scrollY + t.top : window.scrollY + t.bottom - window.innerHeight
    );
  }
  Vl.prototype.scrollIntoView = function(t) {
    if (typeof t == "object") throw Error(f(566));
    var l = [];
    h(
      this._fragmentFiber.child,
      !1,
      ko,
      l,
      void 0,
      void 0
    );
    var e = t !== !1;
    if (l.length === 0) {
      var a = B(
        this._fragmentFiber
      );
      if (a = e ? a[1] || a[0] || M(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        t = V(a), Z0(t, e);
        return;
      }
      if (a = V(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          e = "host" in a ? a.host : null, e !== null && e.scrollIntoView(t);
          return;
        }
        a.scrollIntoView(t);
      }
    }
    for (a = e ? l.length - 1 : 0; a !== (e ? -1 : l.length); ) {
      var n = l[a];
      n.tag === 6 ? (n = V(n), Z0(n, e)) : V(n).scrollIntoView(t), a += e ? -1 : 1;
    }
  };
  function u1(t, l) {
    return t = V(t), w0(t, l), !1;
  }
  function w0(t, l) {
    t.reactFragments == null && (t.reactFragments = /* @__PURE__ */ new Set()), t.reactFragments.add(l);
  }
  function $0(t, l) {
    var e = l._eventListeners;
    if (e !== null)
      for (var a = 0; a < e.length; a++) {
        var n = e[a];
        t.addEventListener(
          n.type,
          n.attachedListener,
          An(n.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (e = l._observers, e !== null && e.forEach(function(u) {
      for (var c = 0, s = 0; s < ae.length; s++) {
        var m = ae[s];
        (m.fragmentInstance !== l || m.observer !== u || m.instance !== t) && (ae[c++] = m);
      }
      ae.length = c, u.observe(t);
    }), w0(t, l));
  }
  function i1(t, l) {
    var e = l._eventListeners;
    if (e !== null)
      for (var a = 0; a < e.length; a++) {
        var n = e[a];
        t.removeEventListener(
          n.type,
          n.attachedListener,
          An(n.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (e = l._observers, e !== null && e.forEach(function(u) {
      typeof u.rootMargin == "string" ? e1(
        l,
        u,
        t
      ) : u.unobserve(t);
    }), t.reactFragments != null && t.reactFragments.delete(l));
  }
  function tr(t) {
    var l = t.firstChild;
    for (l && l.nodeType === 10 && (l = l.nextSibling); l; ) {
      var e = l;
      switch (l = l.nextSibling, e.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          tr(e), Pu(e);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (e.rel.toLowerCase() === "stylesheet") continue;
      }
      t.removeChild(e);
    }
  }
  function c1(t, l, e, a) {
    for (; t.nodeType === 1; ) {
      var n = e;
      if (t.nodeName.toLowerCase() !== l.toLowerCase()) {
        if (!a && (t.nodeName !== "INPUT" || t.type !== "hidden"))
          break;
      } else if (a) {
        if (!t[Xn])
          switch (l) {
            case "meta":
              if (!t.hasAttribute("itemprop")) break;
              return t;
            case "link":
              if (u = t.getAttribute("rel"), u === "stylesheet" && t.hasAttribute("data-precedence"))
                break;
              if (u !== n.rel || t.getAttribute("href") !== (n.href == null || n.href === "" ? null : n.href) || t.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin) || t.getAttribute("title") !== (n.title == null ? null : n.title))
                break;
              return t;
            case "style":
              if (t.hasAttribute("data-precedence")) break;
              return t;
            case "script":
              if (u = t.getAttribute("src"), (u !== (n.src == null ? null : n.src) || t.getAttribute("type") !== (n.type == null ? null : n.type) || t.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin)) && u && t.hasAttribute("async") && !t.hasAttribute("itemprop"))
                break;
              return t;
            default:
              return t;
          }
      } else if (l === "input" && t.type === "hidden") {
        var u = n.name == null ? null : "" + n.name;
        if (n.type === "hidden" && t.getAttribute("name") === u)
          return t;
      } else return t;
      if (t = Fl(t.nextSibling), t === null) break;
    }
    return null;
  }
  function f1(t, l, e) {
    if (l === "") return null;
    for (; t.nodeType !== 3; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e || (t = Fl(t.nextSibling), t === null)) return null;
    return t;
  }
  function K0(t, l) {
    for (; t.nodeType !== 8; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !l || (t = Fl(t.nextSibling), t === null)) return null;
    return t;
  }
  function lr(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function er(t) {
    return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState !== "loading";
  }
  function o1(t, l) {
    var e = t.ownerDocument;
    if (t.data === "$~") t._reactRetry = l;
    else if (t.data !== "$?" || e.readyState !== "loading")
      l();
    else {
      var a = function() {
        l(), e.removeEventListener("DOMContentLoaded", a);
      };
      e.addEventListener("DOMContentLoaded", a), t._reactRetry = a;
    }
  }
  function Fl(t) {
    for (; t != null; t = t.nextSibling) {
      var l = t.nodeType;
      if (l === 1 || l === 3) break;
      if (l === 8) {
        if (l = t.data, l === "$" || l === "$!" || l === "$?" || l === "$~" || l === "&" || l === "F!" || l === "F")
          break;
        if (l === "/$" || l === "/&") return null;
      }
    }
    return t;
  }
  var ar = null;
  function J0(t) {
    t = t.nextSibling;
    for (var l = 0; t; ) {
      if (t.nodeType === 8) {
        var e = t.data;
        if (e === "/$" || e === "/&") {
          if (l === 0)
            return Fl(t.nextSibling);
          l--;
        } else
          e !== "$" && e !== "$!" && e !== "$?" && e !== "$~" && e !== "&" || l++;
      }
      t = t.nextSibling;
    }
    return null;
  }
  function W0(t) {
    t = t.previousSibling;
    for (var l = 0; t; ) {
      if (t.nodeType === 8) {
        var e = t.data;
        if (e === "$" || e === "$!" || e === "$?" || e === "$~" || e === "&") {
          if (l === 0) return t;
          l--;
        } else e !== "/$" && e !== "/&" || l++;
      }
      t = t.previousSibling;
    }
    return null;
  }
  function r1(t, l) {
    function e() {
      a = !0;
    }
    if (t.ownerDocument.activeElement === t) return !0;
    var a = !1;
    try {
      t.ownerDocument.addEventListener("focus", e, !0), (t.focus || HTMLElement.prototype.focus).call(t, l);
    } finally {
      t.ownerDocument.removeEventListener("focus", e, !0);
    }
    return a;
  }
  function s1(t) {
    j0(function() {
      j0(function(l) {
        return t(l);
      });
    });
  }
  function F0(t, l, e) {
    switch (l = _u(e), t) {
      case "html":
        if (t = l.documentElement, !t) throw Error(f(452));
        return t;
      case "head":
        if (t = l.head, !t) throw Error(f(453));
        return t;
      case "body":
        if (t = l.body, !t) throw Error(f(454));
        return t;
      default:
        throw Error(f(451));
    }
  }
  function I0(t, l, e) {
    for (var a in e) {
      var n = e[a];
      e.hasOwnProperty(a) && n != null && Ct(t, l, a, null, Vh, n);
    }
    e.dangerouslySetInnerHTML != null && (t.textContent = ""), t.onclick === ie && (t.onclick = null), Pu(t);
  }
  function nr(t) {
    for (var l = t.attributes; l.length; )
      t.removeAttributeNode(l[0]);
    Pu(t);
  }
  var Il = /* @__PURE__ */ new Map(), k0 = /* @__PURE__ */ new Set();
  function zu(t) {
    if (typeof t.getRootNode == "function") {
      var l = t.getRootNode();
      if (l.nodeType === 9 || l.nodeType === 11) return l;
    }
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  var xe = W.d;
  W.d = {
    f: d1,
    r: m1,
    D: v1,
    C: y1,
    L: g1,
    m: h1,
    X: b1,
    S: p1,
    M: S1
  };
  function d1() {
    var t = xe.f(), l = ec();
    return t || l;
  }
  function m1(t) {
    var l = wa(t);
    l !== null && l.tag === 5 && l.type === "form" ? tm(l) : xe.r(t);
  }
  var Cn = typeof document > "u" ? null : document;
  function P0(t, l, e) {
    var a = Cn;
    if (a && typeof l == "string" && l) {
      var n = Ql(l);
      n = 'link[rel="' + t + '"][href="' + n + '"]', typeof e == "string" && (n += '[crossorigin="' + e + '"]'), k0.has(n) || (k0.add(n), t = { rel: t, crossOrigin: e, href: l }, a.querySelector(n) === null && (l = a.createElement("link"), sl(l, "link", t), Pt(l), a.head.appendChild(l)));
    }
  }
  function v1(t) {
    xe.D(t), P0("dns-prefetch", t, null);
  }
  function y1(t, l) {
    xe.C(t, l), P0("preconnect", t, l);
  }
  function g1(t, l, e) {
    xe.L(t, l, e);
    var a = Cn;
    if (a && t && l) {
      var n = 'link[rel="preload"][as="' + Ql(l) + '"]';
      l === "image" && e && e.imageSrcSet ? (n += '[imagesrcset="' + Ql(
        e.imageSrcSet
      ) + '"]', typeof e.imageSizes == "string" && (n += '[imagesizes="' + Ql(
        e.imageSizes
      ) + '"]')) : n += '[href="' + Ql(t) + '"]';
      var u = n;
      switch (l) {
        case "style":
          u = Rn(t);
          break;
        case "script":
          u = Mn(t);
      }
      if (!(Il.has(u) || (t = G(
        {
          rel: "preload",
          href: l === "image" && e && e.imageSrcSet ? void 0 : t,
          as: l
        },
        e
      ), Il.set(u, t), a.querySelector(n) !== null || l === "style" && a.querySelector(Nu(u)) || l === "script" && a.querySelector(Ou(u))))) {
        var c = a.createElement("link");
        sl(c, "link", t), l === "style" && (c[ku] = !0, c.onload = c.onerror = function() {
          ds(c);
        }), Pt(c), a.head.appendChild(c);
      }
    }
  }
  function h1(t, l) {
    xe.m(t, l);
    var e = Cn;
    if (e && t) {
      var a = l && typeof l.as == "string" ? l.as : "script", n = 'link[rel="modulepreload"][as="' + Ql(a) + '"][href="' + Ql(t) + '"]', u = n;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          u = Mn(t);
      }
      if (!Il.has(u) && (t = G({ rel: "modulepreload", href: t }, l), Il.set(u, t), e.querySelector(n) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (e.querySelector(Ou(u)))
              return;
        }
        a = e.createElement("link"), sl(a, "link", t), Pt(a), e.head.appendChild(a);
      }
    }
  }
  function p1(t, l, e) {
    xe.S(t, l, e);
    var a = Cn;
    if (a && t) {
      var n = $a(a).hoistableStyles, u = Rn(t);
      l = l || "default";
      var c = n.get(u);
      if (!c) {
        var s = { loading: 0, preload: null };
        if (c = a.querySelector(
          Nu(u)
        ))
          s.loading = 5;
        else {
          t = G(
            { rel: "stylesheet", href: t, "data-precedence": l },
            e
          ), (e = Il.get(u)) && ur(t, e);
          var m = c = a.createElement("link");
          Pt(m), sl(m, "link", t), m._p = new Promise(function(S, N) {
            m.onload = S, m.onerror = N;
          }), m.addEventListener("load", function() {
            s.loading |= 1;
          }), m.addEventListener("error", function() {
            s.loading |= 2;
          }), s.loading |= 4, oc(c, l, a);
        }
        c = {
          type: "stylesheet",
          instance: c,
          count: 1,
          state: s
        }, n.set(u, c);
      }
    }
  }
  function b1(t, l) {
    xe.X(t, l);
    var e = Cn;
    if (e && t) {
      var a = $a(e).hoistableScripts, n = Mn(t), u = a.get(n);
      u || (u = e.querySelector(Ou(n)), u || (t = G({ src: t, async: !0 }, l), (l = Il.get(n)) && ir(t, l), u = e.createElement("script"), Pt(u), sl(u, "link", t), e.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, a.set(n, u));
    }
  }
  function S1(t, l) {
    xe.M(t, l);
    var e = Cn;
    if (e && t) {
      var a = $a(e).hoistableScripts, n = Mn(t), u = a.get(n);
      u || (u = e.querySelector(Ou(n)), u || (t = G({ src: t, async: !0, type: "module" }, l), (l = Il.get(n)) && ir(t, l), u = e.createElement("script"), Pt(u), sl(u, "link", t), e.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, a.set(n, u));
    }
  }
  function tv(t, l, e, a) {
    var n = (n = ue.current) ? zu(n) : null;
    if (!n) throw Error(f(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof e.precedence == "string" && typeof e.href == "string" ? (e = Rn(e.href), l = $a(
          n
        ).hoistableStyles, a = l.get(e), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, l.set(e, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (e.rel === "stylesheet" && typeof e.href == "string" && typeof e.precedence == "string") {
          t = Rn(e.href);
          var u = $a(
            n
          ).hoistableStyles, c = u.get(t);
          if (c || (n = n.ownerDocument || n, c = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, u.set(t, c), (u = n.querySelector(
            Nu(t)
          )) ? u._p || (c.instance = u, c.state.loading = 5) : (u = Il.get(t), u || (u = {
            rel: "preload",
            as: "style",
            href: e.href,
            crossOrigin: e.crossOrigin,
            integrity: e.integrity,
            media: e.media,
            hrefLang: e.hrefLang,
            referrerPolicy: e.referrerPolicy
          }, Il.set(t, u)), T1(
            n,
            t,
            u,
            c.state
          ))), l && a === null)
            throw Error(f(528, ""));
          return c;
        }
        if (l && a !== null)
          throw Error(f(529, ""));
        return null;
      case "script":
        return l = e.async, e = e.src, typeof e == "string" && l && typeof l != "function" && typeof l != "symbol" ? (e = Mn(e), l = $a(
          n
        ).hoistableScripts, a = l.get(e), a || (a = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, l.set(e, a)), a) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(f(444, t));
    }
  }
  function Rn(t) {
    return 'href="' + Ql(t) + '"';
  }
  function Nu(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function lv(t) {
    return G({}, t, {
      "data-precedence": t.precedence,
      precedence: null
    });
  }
  function T1(t, l, e, a) {
    if (l = t.querySelector(
      'link[rel="preload"][as="style"][' + l + "]"
    )) {
      if (l[ku] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      l = t.createElement("link"), l[ku] = !0, l.onload = l.onerror = ds.bind(null, l), sl(l, "link", e), Pt(l), t.head.appendChild(l);
    a.preload = l, l.addEventListener("load", function() {
      return a.loading |= 1;
    }), l.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function Mn(t) {
    return '[src="' + Ql(t) + '"]';
  }
  function Ou(t) {
    return "script[async]" + t;
  }
  function ev(t, l, e) {
    if (l.count++, l.instance === null)
      switch (l.type) {
        case "style":
          var a = t.querySelector(
            'style[data-href~="' + Ql(e.href) + '"]'
          );
          if (a)
            return l.instance = a, Pt(a), a;
          var n = G({}, e, {
            "data-href": e.href,
            "data-precedence": e.precedence,
            href: null,
            precedence: null
          });
          return a = (t.ownerDocument || t).createElement(
            "style"
          ), Pt(a), sl(a, "style", n), oc(a, e.precedence, t), l.instance = a;
        case "stylesheet":
          n = Rn(e.href);
          var u = t.querySelector(
            Nu(n)
          );
          if (u)
            return l.state.loading |= 4, l.instance = u, Pt(u), u;
          a = lv(e), (n = Il.get(n)) && ur(a, n), u = (t.ownerDocument || t).createElement("link"), Pt(u);
          var c = u;
          return c._p = new Promise(function(s, m) {
            c.onload = s, c.onerror = m;
          }), sl(u, "link", a), l.state.loading |= 4, oc(u, e.precedence, t), l.instance = u;
        case "script":
          return u = Mn(e.src), (n = t.querySelector(
            Ou(u)
          )) ? (l.instance = n, Pt(n), n) : (a = e, (n = Il.get(u)) && (a = G({}, e), ir(a, n)), t = t.ownerDocument || t, n = t.createElement("script"), Pt(n), sl(n, "link", a), t.head.appendChild(n), l.instance = n);
        case "void":
          return null;
        default:
          throw Error(f(443, l.type));
      }
    else
      l.type === "stylesheet" && (l.state.loading & 4) === 0 && (a = l.instance, l.state.loading |= 4, oc(a, e.precedence, t));
    return l.instance;
  }
  function oc(t, l, e) {
    for (var a = e.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), n = a.length ? a[a.length - 1] : null, u = n, c = 0; c < a.length; c++) {
      var s = a[c];
      if (s.dataset.precedence === l) u = s;
      else if (u !== n) break;
    }
    u ? u.parentNode.insertBefore(t, u.nextSibling) : (l = e.nodeType === 9 ? e.head : e, l.insertBefore(t, l.firstChild));
  }
  function ur(t, l) {
    t.crossOrigin == null && (t.crossOrigin = l.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = l.referrerPolicy), t.title == null && (t.title = l.title);
  }
  function ir(t, l) {
    t.crossOrigin == null && (t.crossOrigin = l.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = l.referrerPolicy), t.integrity == null && (t.integrity = l.integrity);
  }
  var rc = null;
  function av(t, l, e) {
    if (rc === null) {
      var a = /* @__PURE__ */ new Map(), n = rc = /* @__PURE__ */ new Map();
      n.set(e, a);
    } else
      n = rc, a = n.get(e), a || (a = /* @__PURE__ */ new Map(), n.set(e, a));
    if (a.has(t)) return a;
    for (a.set(t, null), e = e.getElementsByTagName(t), n = 0; n < e.length; n++) {
      var u = e[n];
      if (!(u[Xn] || u[il] || t === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
        var c = u.getAttribute(l) || "";
        c = t + c;
        var s = a.get(c);
        s ? s.push(u) : a.set(c, [u]);
      }
    }
    return a;
  }
  function cr(t, l, e) {
    t = t.ownerDocument || t, t.head.insertBefore(
      e,
      l === "title" ? t.querySelector("head > title") : null
    );
  }
  function E1(t, l, e) {
    if (e === 1 || l.itemProp != null) return !1;
    switch (t) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof l.precedence != "string" || typeof l.href != "string" || l.href === "")
          break;
        return !0;
      case "link":
        if (typeof l.rel != "string" || typeof l.href != "string" || l.href === "" || l.onLoad || l.onError)
          break;
        return l.rel === "stylesheet" ? (t = l.disabled, typeof l.precedence == "string" && t == null) : !0;
      case "script":
        if (l.async && typeof l.async != "function" && typeof l.async != "symbol" && !l.onLoad && !l.onError && l.src && typeof l.src == "string")
          return !0;
    }
    return !1;
  }
  function nv(t, l) {
    return t === "img" && l.src != null && l.src !== "" && l.onLoad == null && l.loading !== "lazy";
  }
  function uv(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function iv(t) {
    return (t.width || 100) * (t.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function cv(t, l) {
    typeof l.decode == "function" && (t.imgCount++, l.complete || (t.imgBytes += iv(l), t.suspenseyImages.push(l)), t = N1.bind(t), l.decode().then(t, t));
  }
  function _1(t, l, e, a) {
    if (e.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (e.state.loading & 4) === 0) {
      if (e.instance === null) {
        var n = Rn(a.href), u = l.querySelector(
          Nu(n)
        );
        if (u) {
          l = u._p, l !== null && typeof l == "object" && typeof l.then == "function" && (t.count++, t = Au.bind(t), l.then(t, t)), e.state.loading |= 4, e.instance = u, Pt(u);
          return;
        }
        u = l.ownerDocument || l, a = lv(a), (n = Il.get(n)) && ur(a, n), u = u.createElement("link"), Pt(u);
        var c = u;
        c._p = new Promise(function(s, m) {
          c.onload = s, c.onerror = m;
        }), sl(u, "link", a), e.instance = u;
      }
      t.stylesheets === null && (t.stylesheets = /* @__PURE__ */ new Map()), t.stylesheets.set(e, l), (l = e.state.preload) && (e.state.loading & 3) === 0 && (t.count++, e = Au.bind(t), l.addEventListener("load", e), l.addEventListener("error", e));
    }
  }
  var sc = 0;
  function z1(t, l) {
    return t.stylesheets && t.count === 0 && mc(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function(e) {
      var a = setTimeout(function() {
        if (t.stylesheets && mc(t, t.stylesheets), t.unsuspend) {
          var u = t.unsuspend;
          t.unsuspend = null, u();
        }
      }, 6e4 + l);
      0 < t.imgBytes && sc === 0 && (sc = 62500 * Lh());
      var n = setTimeout(
        function() {
          if (t.waitingForImages = !1, t.count === 0 && (t.stylesheets && mc(t, t.stylesheets), t.unsuspend)) {
            var u = t.unsuspend;
            t.unsuspend = null, u();
          }
        },
        (t.imgBytes > sc ? 50 : 800) + l
      );
      return t.unsuspend = e, function() {
        t.unsuspend = null, clearTimeout(a), clearTimeout(n);
      };
    } : null;
  }
  function fv(t) {
    if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
      if (t.stylesheets) mc(t, t.stylesheets);
      else if (t.unsuspend) {
        var l = t.unsuspend;
        t.unsuspend = null, l();
      }
    }
  }
  function Au() {
    this.count--, fv(this);
  }
  function N1() {
    this.imgCount--, fv(this);
  }
  var dc = null;
  function mc(t, l) {
    t.stylesheets = null, t.unsuspend !== null && (t.count++, dc = /* @__PURE__ */ new Map(), l.forEach(O1, t), dc = null, Au.call(t));
  }
  function O1(t, l) {
    if (!(l.state.loading & 4)) {
      var e = dc.get(t);
      if (e) var a = e.get(null);
      else {
        e = /* @__PURE__ */ new Map(), dc.set(t, e);
        for (var n = t.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), u = 0; u < n.length; u++) {
          var c = n[u];
          (c.nodeName === "LINK" || c.getAttribute("media") !== "not all") && (e.set(c.dataset.precedence, c), a = c);
        }
        a && e.set(null, a);
      }
      n = l.instance, c = n.getAttribute("data-precedence"), u = e.get(c) || a, u === a && e.set(null, n), e.set(c, n), this.count++, a = Au.bind(this), n.addEventListener("load", a), n.addEventListener("error", a), u ? u.parentNode.insertBefore(n, u.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(n, t.firstChild)), l.state.loading |= 4;
    }
  }
  var Dn = {
    $$typeof: _t,
    Provider: null,
    Consumer: null,
    _currentValue: yl,
    _currentValue2: yl,
    _threadCount: 0
  };
  function A1(t, l, e, a, n, u, c, s, m) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Gc(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Gc(0), this.hiddenUpdates = Gc(null), this.identifierPrefix = a, this.onUncaughtError = n, this.onCaughtError = u, this.onRecoverableError = c, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = m, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function ov(t, l, e, a, n, u, c, s, m, S, N, C) {
    return t = new A1(
      t,
      l,
      e,
      c,
      m,
      S,
      N,
      C,
      s
    ), l = 1, u === !0 && (l |= 24), u = El(3, null, null, l), t.current = u, u.stateNode = t, l = Tf(), l.refCount++, t.pooledCache = l, l.refCount++, u.memoizedState = {
      element: a,
      isDehydrated: e,
      cache: l
    }, Nf(u), t;
  }
  function rv(t) {
    return t ? (t = en, t) : en;
  }
  function sv(t, l, e, a, n, u) {
    n = rv(n), a.context === null ? a.context = n : a.pendingContext = n, a = $e(l), a.payload = { element: e }, u = u === void 0 ? null : u, u !== null && (a.callback = u), e = Ke(t, a, l), e !== null && (Ol(e, t, l), nu(e, t, l));
  }
  function dv(t, l) {
    if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
      var e = t.retryLane;
      t.retryLane = e !== 0 && e < l ? e : l;
    }
  }
  function fr(t, l) {
    dv(t, l), (t = t.alternate) && dv(t, l);
  }
  function mv(t) {
    if (t.tag === 13 || t.tag === 31) {
      var l = ga(t, 67108864);
      l !== null && Ol(l, t, 67108864), fr(t, 67108864);
    }
  }
  function vv(t) {
    if (t.tag === 13 || t.tag === 31) {
      var l = Gl();
      l = Vc(l);
      var e = ga(t, l);
      e !== null && Ol(e, t, l), fr(t, l);
    }
  }
  var Un = !0;
  function C1(t, l, e, a) {
    var n = L.T;
    L.T = null;
    var u = W.p;
    try {
      W.p = 2, or(t, l, e, a);
    } finally {
      W.p = u, L.T = n;
    }
  }
  function R1(t, l, e, a) {
    var n = L.T;
    L.T = null;
    var u = W.p;
    try {
      W.p = 8, or(t, l, e, a);
    } finally {
      W.p = u, L.T = n;
    }
  }
  function or(t, l, e, a) {
    if (Un) {
      var n = rr(a);
      if (n === null)
        Zo(
          t,
          l,
          a,
          vc,
          e
        ), gv(t, a);
      else if (D1(
        n,
        t,
        l,
        e,
        a
      ))
        a.stopPropagation();
      else if (gv(t, a), l & 4 && -1 < M1.indexOf(t)) {
        for (; n !== null; ) {
          var u = wa(n);
          if (u !== null)
            switch (u.tag) {
              case 3:
                if (u = u.stateNode, u.current.memoizedState.isDehydrated) {
                  var c = sa(u.pendingLanes);
                  if (c !== 0) {
                    var s = u;
                    for (s.pendingLanes |= 2, s.entangledLanes |= 2; c; ) {
                      var m = 1 << 31 - Ul(c);
                      s.entanglements[1] |= m, c &= ~m;
                    }
                    ge(u), (zt & 6) === 0 && (Pi = Ml() + 500, Su(0));
                  }
                }
                break;
              case 31:
              case 13:
                s = ga(u, 2), s !== null && Ol(s, u, 2), ec(), fr(u, 2);
            }
          if (u = rr(a), u === null && Zo(
            t,
            l,
            a,
            vc,
            e
          ), u === n) break;
          n = u;
        }
        n !== null && a.stopPropagation();
      } else
        Zo(
          t,
          l,
          a,
          null,
          e
        );
    }
  }
  function rr(t) {
    return t = Kc(t), sr(t);
  }
  var vc = null;
  function sr(t) {
    if (vc = null, t = da(t), t !== null) {
      var l = v(t);
      if (l === null) t = null;
      else {
        var e = l.tag;
        if (e === 13) {
          if (t = T(l), t !== null) return t;
          t = null;
        } else if (e === 31) {
          if (t = _(l), t !== null) return t;
          t = null;
        } else if (e === 3) {
          if (l.stateNode.current.memoizedState.isDehydrated)
            return l.tag === 3 ? l.stateNode.containerInfo : null;
          t = null;
        } else l !== t && (t = null);
      }
    }
    return vc = t, null;
  }
  function yv(t) {
    switch (t) {
      case "beforetoggle":
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "seeked":
      case "submit":
      case "toggle":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "fullscreenerror":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "resize":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (Ly()) {
          case ts:
            return 2;
          case ls:
            return 8;
          case Ku:
          case Qy:
            return 32;
          case es:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var dr = !1, ua = null, ia = null, ca = null, Cu = /* @__PURE__ */ new Map(), Ru = /* @__PURE__ */ new Map(), fa = [], M1 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function gv(t, l) {
    switch (t) {
      case "focusin":
      case "focusout":
        ua = null;
        break;
      case "dragenter":
      case "dragleave":
        ia = null;
        break;
      case "mouseover":
      case "mouseout":
        ca = null;
        break;
      case "pointerover":
      case "pointerout":
        Cu.delete(l.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Ru.delete(l.pointerId);
    }
  }
  function Mu(t, l, e, a, n, u) {
    return t === null || t.nativeEvent !== u ? (t = {
      blockedOn: l,
      domEventName: e,
      eventSystemFlags: a,
      nativeEvent: u,
      targetContainers: [n]
    }, l !== null && (l = wa(l), l !== null && mv(l)), t) : (t.eventSystemFlags |= a, l = t.targetContainers, n !== null && l.indexOf(n) === -1 && l.push(n), t);
  }
  function D1(t, l, e, a, n) {
    switch (l) {
      case "focusin":
        return ua = Mu(
          ua,
          t,
          l,
          e,
          a,
          n
        ), !0;
      case "dragenter":
        return ia = Mu(
          ia,
          t,
          l,
          e,
          a,
          n
        ), !0;
      case "mouseover":
        return ca = Mu(
          ca,
          t,
          l,
          e,
          a,
          n
        ), !0;
      case "pointerover":
        var u = n.pointerId;
        return Cu.set(
          u,
          Mu(
            Cu.get(u) || null,
            t,
            l,
            e,
            a,
            n
          )
        ), !0;
      case "gotpointercapture":
        return u = n.pointerId, Ru.set(
          u,
          Mu(
            Ru.get(u) || null,
            t,
            l,
            e,
            a,
            n
          )
        ), !0;
    }
    return !1;
  }
  function hv(t) {
    var l = da(t.target);
    if (l !== null) {
      var e = v(l);
      if (e !== null) {
        if (l = e.tag, l === 13) {
          if (l = T(e), l !== null) {
            t.blockedOn = l, os(t.priority, function() {
              vv(e);
            });
            return;
          }
        } else if (l === 31) {
          if (l = _(e), l !== null) {
            t.blockedOn = l, os(t.priority, function() {
              vv(e);
            });
            return;
          }
        } else if (l === 3 && e.stateNode.current.memoizedState.isDehydrated) {
          t.blockedOn = e.tag === 3 ? e.stateNode.containerInfo : null;
          return;
        }
      }
    }
    t.blockedOn = null;
  }
  function yc(t) {
    if (t.blockedOn !== null) return !1;
    for (var l = t.targetContainers; 0 < l.length; ) {
      var e = rr(t.nativeEvent);
      if (e === null) {
        e = t.nativeEvent;
        var a = new e.constructor(
          e.type,
          e
        );
        $c = a, e.target.dispatchEvent(a), $c = null;
      } else
        return l = wa(e), l !== null && mv(l), t.blockedOn = e, !1;
      l.shift();
    }
    return !0;
  }
  function pv(t, l, e) {
    yc(t) && e.delete(l);
  }
  function U1() {
    dr = !1, ua !== null && yc(ua) && (ua = null), ia !== null && yc(ia) && (ia = null), ca !== null && yc(ca) && (ca = null), Cu.forEach(pv), Ru.forEach(pv);
  }
  function gc(t, l) {
    t.blockedOn === l && (t.blockedOn = null, dr || (dr = !0, i.unstable_scheduleCallback(
      i.unstable_NormalPriority,
      U1
    )));
  }
  var hc = null;
  function bv(t) {
    hc !== t && (hc = t, i.unstable_scheduleCallback(
      i.unstable_NormalPriority,
      function() {
        hc === t && (hc = null);
        for (var l = 0; l < t.length; l += 3) {
          var e = t[l], a = t[l + 1], n = t[l + 2];
          if (typeof a != "function") {
            if (sr(a || e) === null)
              continue;
            break;
          }
          var u = wa(e);
          u !== null && (t.splice(l, 3), l -= 3, $f(
            u,
            {
              pending: !0,
              data: n,
              method: e.method,
              action: a
            },
            a,
            n
          ));
        }
      }
    ));
  }
  function xn(t) {
    function l(m) {
      return gc(m, t);
    }
    ua !== null && gc(ua, t), ia !== null && gc(ia, t), ca !== null && gc(ca, t), Cu.forEach(l), Ru.forEach(l);
    for (var e = 0; e < fa.length; e++) {
      var a = fa[e];
      a.blockedOn === t && (a.blockedOn = null);
    }
    for (; 0 < fa.length && (e = fa[0], e.blockedOn === null); )
      hv(e), e.blockedOn === null && fa.shift();
    if (e = (t.ownerDocument || t).$$reactFormReplay, e != null)
      for (a = 0; a < e.length; a += 3) {
        var n = e[a], u = e[a + 1], c = n[Tl] || null;
        if (typeof u == "function")
          c || bv(e);
        else if (c) {
          var s = null;
          if (u && u.hasAttribute("formAction")) {
            if (n = u, c = u[Tl] || null)
              s = c.formAction;
            else if (sr(n) !== null) continue;
          } else s = c.action;
          typeof s == "function" ? e[a + 1] = s : (e.splice(a, 3), a -= 3), bv(e);
        }
      }
  }
  function Sv() {
    function t(u) {
      u.canIntercept && u.info === "react-transition" && u.intercept({
        handler: function() {
          return new Promise(function(c) {
            return n = c;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function l() {
      n !== null && (n(), n = null), a || setTimeout(e, 20);
    }
    function e() {
      if (!a && !navigation.transition) {
        var u = navigation.currentEntry;
        u && u.url != null && navigation.navigate(u.url, {
          state: u.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var a = !1, n = null;
      return navigation.addEventListener("navigate", t), navigation.addEventListener("navigatesuccess", l), navigation.addEventListener("navigateerror", l), setTimeout(e, 100), function() {
        a = !0, navigation.removeEventListener("navigate", t), navigation.removeEventListener("navigatesuccess", l), navigation.removeEventListener("navigateerror", l), n !== null && (n(), n = null);
      };
    }
  }
  function mr(t) {
    this._internalRoot = t;
  }
  pc.prototype.render = mr.prototype.render = function(t) {
    var l = this._internalRoot;
    if (l === null) throw Error(f(409));
    var e = l.current, a = Gl();
    sv(e, a, t, l, null, null);
  }, pc.prototype.unmount = mr.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var l = t.containerInfo;
      sv(t.current, 2, null, t, null, null), ec(), l[Za] = null;
    }
  };
  function pc(t) {
    this._internalRoot = t;
  }
  pc.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var l = fs();
      t = { blockedOn: null, target: t, priority: l };
      for (var e = 0; e < fa.length && l !== 0 && l < fa[e].priority; e++) ;
      fa.splice(e, 0, t), e === 0 && hv(t);
    }
  };
  var Tv = o.version;
  if (Tv !== "19.3.0")
    throw Error(
      f(
        527,
        Tv,
        "19.3.0"
      )
    );
  W.findDOMNode = function(t) {
    var l = t._reactInternals;
    if (l === void 0)
      throw typeof t.render == "function" ? Error(f(188)) : (t = Object.keys(t).join(","), Error(f(268, t)));
    return t = x(l), t = t !== null ? R(t) : null, t = t === null ? null : t.stateNode, t;
  };
  var x1 = {
    bundleType: 0,
    version: "19.3.0",
    rendererPackageName: "react-dom",
    currentDispatcherRef: L,
    reconcilerVersion: "19.3.0"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var bc = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!bc.isDisabled && bc.supportsFiber)
      try {
        qn = bc.inject(
          x1
        ), Dl = bc;
      } catch {
      }
  }
  return Hu.createRoot = function(t, l) {
    if (!d(t)) throw Error(f(299));
    var e = !1, a = "", n = rm, u = sm, c = dm;
    return l != null && (l.unstable_strictMode === !0 && (e = !0), l.identifierPrefix !== void 0 && (a = l.identifierPrefix), l.onUncaughtError !== void 0 && (n = l.onUncaughtError), l.onCaughtError !== void 0 && (u = l.onCaughtError), l.onRecoverableError !== void 0 && (c = l.onRecoverableError)), l = ov(
      t,
      1,
      !1,
      null,
      null,
      e,
      a,
      null,
      n,
      u,
      c,
      Sv
    ), t[Za] = l.current, Qo(t), new mr(l);
  }, Hu.hydrateRoot = function(t, l, e) {
    if (!d(t)) throw Error(f(299));
    var a = !1, n = "", u = rm, c = sm, s = dm, m = null;
    return e != null && (e.unstable_strictMode === !0 && (a = !0), e.identifierPrefix !== void 0 && (n = e.identifierPrefix), e.onUncaughtError !== void 0 && (u = e.onUncaughtError), e.onCaughtError !== void 0 && (c = e.onCaughtError), e.onRecoverableError !== void 0 && (s = e.onRecoverableError), e.formState !== void 0 && (m = e.formState)), l = ov(
      t,
      1,
      !0,
      l,
      e ?? null,
      a,
      n,
      m,
      u,
      c,
      s,
      Sv
    ), l.context = rv(null), e = l.current, a = Gl(), a = Vc(a), n = $e(a), n.callback = null, Ke(e, n, a), e = a, l.current.lanes = e, Vn(l, e), ge(l), t[Za] = l.current, Qo(t), new pc(l);
  }, Hu.version = "19.3.0", Hu;
}
var Zv;
function jb() {
  if (Zv) return _r.exports;
  Zv = 1;
  function i() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i);
      } catch (o) {
        console.error(o);
      }
  }
  return i(), _r.exports = Hb(), _r.exports;
}
var Bb = jb();
const Yb = {
  primaryColor: "red",
  colors: {
    red: [
      "#fff0ef",
      "#ffe0dd",
      "#ffc1bb",
      "#ff9f94",
      "#ff7d70",
      "#f35b4c",
      "#dc2f23",
      "#c4261a",
      "#a81e15",
      "#86170f"
    ]
  },
  fontFamily: "Inter, ui-sans-serif, sans-serif"
};
let Or = null;
const Ec = /* @__PURE__ */ new Map();
let qb = 0, _c = 0, Ur = !1;
const qy = P.createContext(0), xr = /* @__PURE__ */ new Set();
function Gb({ children: i }) {
  const [o, r] = P.useState(0);
  return P.useEffect(() => {
    const f = () => {
      r((d) => d + 1);
      for (const d of xr) d();
    };
    return window.addEventListener("assemblash:localechange", f), () => window.removeEventListener("assemblash:localechange", f);
  }, []), /* @__PURE__ */ H.jsx(qy.Provider, { value: o, children: i });
}
function $b() {
  return P.useContext(qy);
}
function Kb(i) {
  return xr.add(i), () => xr.delete(i);
}
let Hr = null;
function Vb() {
  const [i, o] = P.useState([]);
  return P.useLayoutEffect(() => (Hr = o, () => {
    Hr = null;
  }), []), i;
}
function Xb() {
  const i = Hr;
  if (!i) throw new Error("The Mantine root has not started");
  const o = [...Ec].map(
    ([r, f]) => zc.createPortal(f.content, f.container, r)
  );
  zc.flushSync(() => i(o));
}
function jr() {
  Ur = !0, !(_c > 0) && (Ur = !1, Xb());
}
function Jb(i) {
  _c++;
  try {
    i();
  } finally {
    _c--, _c === 0 && Ur && jr();
  }
}
function Wb(i) {
  if (Or) throw new Error("The Mantine root already started");
  Or = Bb.createRoot(i), zc.flushSync(() => Or?.render(
    /* @__PURE__ */ H.jsx(ay, { theme: Yb, defaultColorScheme: "auto", children: /* @__PURE__ */ H.jsx(Gb, { children: /* @__PURE__ */ H.jsx(Vb, {}) }) })
  ));
}
function Fb(i, o, r) {
  const f = ++qb;
  return Ec.set(i, { container: o, content: r, revision: f }), jr(), () => {
    Ec.get(i)?.revision === f && (Ec.delete(i), jr());
  };
}
export {
  qr as $,
  Vu as A,
  Ut as B,
  gp as C,
  Jr as D,
  Z1 as E,
  Ga as F,
  Wr as G,
  qu as H,
  pe as I,
  Jb as J,
  L1 as K,
  Xa as L,
  K1 as M,
  kv as N,
  Lr as O,
  Kr as P,
  I1 as Q,
  G1 as R,
  Jv as S,
  Ir as T,
  Gu as U,
  Cc as V,
  sb as W,
  rb as X,
  hp as Y,
  $p as Z,
  Zp as _,
  It as a,
  wb as a0,
  Sl as a1,
  Iv as a2,
  fp as a3,
  w1 as a4,
  he as a5,
  Kb as a6,
  F1 as b,
  Zb as c,
  Qb as d,
  Cp as e,
  Al as f,
  Ar as g,
  ny as h,
  qa as i,
  H as j,
  vl as k,
  Bn as l,
  Fb as m,
  $b as n,
  wu as o,
  W1 as p,
  Lb as q,
  P as r,
  Wb as s,
  zc as t,
  Xt as u,
  Va as v,
  Ya as w,
  U as x,
  ja as y,
  Gr as z
};
