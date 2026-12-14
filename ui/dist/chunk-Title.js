import { r as S, q as Ue, j as u, p as _e, u as x, a as w, U as He, c as W, n as z, l as Pe, h as ge, f as E, b as Me, B as N, W as B, e as $e, L as Oe, I as Ve } from "./chunk-mantine-root.js";
function Ze(t = "mantine-") {
  return `${t}${Math.random().toString(36).slice(2, 11)}`;
}
function Ge(t) {
  const e = S.useId(), [s, r] = S.useState(`mantine-${e.replace(/:/g, "")}`), o = S.useRef(!1);
  return Ue(() => {
    o.current || (o.current = !0, r(Ze()));
  }, []), typeof t == "string" ? t : s;
}
function ut({ value: t, defaultValue: e, finalValue: s, onChange: r = () => {
} }) {
  const [o, n] = S.useState(e !== void 0 ? e : s), l = (a, ...d) => {
    n(a), r?.(a, ...d);
  };
  return t !== void 0 ? [
    t,
    r,
    !0
  ] : [
    o,
    l,
    !1
  ];
}
function ze({ size: t = "var(--cb-icon-size, 70%)", style: e, ...s }) {
  return /* @__PURE__ */ u.jsx("svg", {
    viewBox: "0 0 15 15",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    style: {
      ...e,
      width: t,
      height: t
    },
    ...s,
    children: /* @__PURE__ */ u.jsx("path", {
      d: "M11.7816 4.03157C12.0062 3.80702 12.0062 3.44295 11.7816 3.2184C11.5571 2.99385 11.193 2.99385 10.9685 3.2184L7.50005 6.68682L4.03164 3.2184C3.80708 2.99385 3.44301 2.99385 3.21846 3.2184C2.99391 3.44295 2.99391 3.80702 3.21846 4.03157L6.68688 7.49999L3.21846 10.9684C2.99391 11.193 2.99391 11.557 3.21846 11.7816C3.44301 12.0061 3.80708 12.0061 4.03164 11.7816L7.50005 8.31316L10.9685 11.7816C11.193 12.0061 11.5571 12.0061 11.7816 11.7816C12.0062 11.557 12.0062 11.193 11.7816 10.9684L8.31322 7.49999L11.7816 4.03157Z",
      fill: "currentColor",
      fillRule: "evenodd",
      clipRule: "evenodd"
    })
  });
}
ze.displayName = "@mantine/core/CloseIcon";
var Ne = {
  root: "m_86a44da5",
  "root--subtle": "m_220c80f2"
};
const Je = { variant: "subtle" }, we = W((t, { size: e, radius: s, iconSize: r }) => ({ root: {
  "--cb-size": ge(e, "cb-size"),
  "--cb-radius": s === void 0 ? void 0 : Pe(s),
  "--cb-icon-size": z(r)
} })), de = _e((t) => {
  const e = x("CloseButton", Je, t), { iconSize: s, children: r, vars: o, radius: n, className: l, classNames: a, style: d, styles: v, unstyled: c, "data-disabled": h, disabled: i, variant: p, icon: m, mod: g, attributes: y, __staticSelector: R, ...I } = e, f = w({
    name: R || "CloseButton",
    props: e,
    className: l,
    style: d,
    classes: Ne,
    classNames: a,
    styles: v,
    unstyled: c,
    attributes: y,
    vars: o,
    varsResolver: we
  });
  return /* @__PURE__ */ u.jsxs(He, {
    ...I,
    unstyled: c,
    variant: p,
    disabled: i,
    mod: [{ disabled: i || h }, g],
    ...f("root", {
      variant: p,
      active: !i && !h
    }),
    children: [m || /* @__PURE__ */ u.jsx(ze, {}), r]
  });
});
de.classes = Ne;
de.varsResolver = we;
de.displayName = "@mantine/core/CloseButton";
const Re = S.createContext({ size: "sm" }), je = E((t) => {
  const e = x("InputClearButton", null, t), { size: s, variant: r, vars: o, classNames: n, styles: l, ...a } = e, d = S.use(Re), { resolvedClassNames: v, resolvedStyles: c } = Me({
    classNames: n,
    styles: l,
    props: e
  });
  return /* @__PURE__ */ u.jsx(de, {
    variant: r || "transparent",
    size: s || d?.size || "sm",
    classNames: v,
    styles: c,
    __staticSelector: "InputClearButton",
    style: {
      pointerEvents: "all",
      background: "var(--input-bg)",
      ...a.style
    },
    ...a
  });
});
je.displayName = "@mantine/core/InputClearButton";
const Ke = {
  xs: 7,
  sm: 8,
  md: 10,
  lg: 12,
  xl: 15
};
function Qe({ __clearable: t, __clearSection: e, rightSection: s, __defaultRightSection: r, size: o = "sm", __clearSectionMode: n = "both" }) {
  const l = t && e;
  return n === "rightSection" ? s === null ? null : s || r : n === "clear" ? s === null ? null : l || r : l && (s || r) ? /* @__PURE__ */ u.jsxs("div", {
    "data-combined-clear-section": !0,
    style: {
      display: "flex",
      gap: 2,
      alignItems: "center",
      paddingInlineEnd: Ke[o]
    },
    children: [l, s || r]
  }) : s === null ? null : s || l || r;
}
const O = S.createContext({
  offsetBottom: !1,
  offsetTop: !1,
  describedBy: void 0,
  getStyles: null,
  inputId: void 0,
  labelId: void 0
});
var b = {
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
const Ce = W((t, { size: e }) => ({ description: { "--input-description-size": e === void 0 ? void 0 : `calc(${B(e)} - ${z(2)})` } })), Y = E((t) => {
  const e = x("InputDescription", null, t), { classNames: s, className: r, style: o, styles: n, unstyled: l, vars: a, __staticSelector: d, __inheritStyles: v = !0, attributes: c, ...h } = x("InputDescription", null, e), i = S.use(O), p = w({
    name: ["InputWrapper", d],
    props: e,
    classes: b,
    className: r,
    style: o,
    classNames: s,
    styles: n,
    unstyled: l,
    attributes: c,
    rootSelector: "description",
    vars: a,
    varsResolver: Ce
  }), m = v && i?.getStyles || p;
  return /* @__PURE__ */ u.jsx(N, {
    component: "p",
    ...m("description", i?.getStyles ? {
      className: r,
      style: o
    } : void 0),
    ...h
  });
});
Y.classes = b;
Y.varsResolver = Ce;
Y.displayName = "@mantine/core/InputDescription";
const Be = W((t, { size: e }) => ({ error: { "--input-error-size": e === void 0 ? void 0 : `calc(${B(e)} - ${z(2)})` } })), ee = E((t) => {
  const e = x("InputError", null, t), { classNames: s, className: r, style: o, styles: n, unstyled: l, vars: a, attributes: d, __staticSelector: v, __inheritStyles: c = !0, ...h } = e, i = w({
    name: ["InputWrapper", v],
    props: e,
    classes: b,
    className: r,
    style: o,
    classNames: s,
    styles: n,
    unstyled: l,
    attributes: d,
    rootSelector: "error",
    vars: a,
    varsResolver: Be
  }), p = S.use(O), m = c && p?.getStyles || i;
  return /* @__PURE__ */ u.jsx(N, {
    component: "p",
    ...m("error", p?.getStyles ? {
      className: r,
      style: o
    } : void 0),
    ...h
  });
});
ee.classes = b;
ee.varsResolver = Be;
ee.displayName = "@mantine/core/InputError";
const Xe = { labelElement: "label" }, We = W((t, { size: e }) => ({ label: {
  "--input-label-size": B(e),
  "--input-asterisk-color": void 0
} })), te = E((t) => {
  const e = x("InputLabel", Xe, t), { classNames: s, className: r, style: o, styles: n, unstyled: l, vars: a, labelElement: d, required: v, htmlFor: c, onMouseDown: h, children: i, __staticSelector: p, mod: m, attributes: g, ...y } = e, R = w({
    name: ["InputWrapper", p],
    props: e,
    classes: b,
    className: r,
    style: o,
    classNames: s,
    styles: n,
    unstyled: l,
    attributes: g,
    rootSelector: "label",
    vars: a,
    varsResolver: We
  }), I = S.use(O), f = I?.getStyles || R, $ = y.component || d, k = typeof $ != "string" || $ === "label";
  return /* @__PURE__ */ u.jsxs(N, {
    ...f("label", I?.getStyles ? {
      className: r,
      style: o
    } : void 0),
    component: d,
    htmlFor: k ? c : void 0,
    mod: [{ required: v }, m],
    onMouseDown: (j) => {
      h?.(j), !j.defaultPrevented && j.detail > 1 && j.preventDefault();
    },
    ...y,
    children: [i, v && /* @__PURE__ */ u.jsx("span", {
      ...f("required"),
      "aria-hidden": !0,
      children: " *"
    })]
  });
});
te.classes = b;
te.varsResolver = We;
te.displayName = "@mantine/core/InputLabel";
const be = E((t) => {
  const e = x("InputPlaceholder", null, t), { classNames: s, className: r, style: o, styles: n, unstyled: l, vars: a, __staticSelector: d, error: v, mod: c, attributes: h, ...i } = e, p = w({
    name: ["InputPlaceholder", d],
    props: e,
    classes: b,
    className: r,
    style: o,
    classNames: s,
    styles: n,
    unstyled: l,
    attributes: h,
    rootSelector: "placeholder"
  });
  return /* @__PURE__ */ u.jsx(N, {
    ...p("placeholder"),
    mod: [{ error: !!v }, c],
    component: "span",
    ...i
  });
});
be.classes = b;
be.displayName = "@mantine/core/InputPlaceholder";
const Ee = W((t, { size: e }) => ({ success: { "--input-success-size": e === void 0 ? void 0 : `calc(${B(e)} - ${z(2)})` } })), se = E((t) => {
  const e = x("InputSuccess", null, t), { classNames: s, className: r, style: o, styles: n, unstyled: l, vars: a, attributes: d, __staticSelector: v, __inheritStyles: c = !0, ...h } = e, i = w({
    name: ["InputWrapper", v],
    props: e,
    classes: b,
    className: r,
    style: o,
    classNames: s,
    styles: n,
    unstyled: l,
    attributes: d,
    rootSelector: "success",
    vars: a,
    varsResolver: Ee
  }), p = S.use(O), m = c && p?.getStyles || i;
  return /* @__PURE__ */ u.jsx(N, {
    component: "p",
    ...m("success", p?.getStyles ? {
      className: r,
      style: o
    } : void 0),
    ...h
  });
});
se.classes = b;
se.varsResolver = Ee;
se.displayName = "@mantine/core/InputSuccess";
function Ye(t, { hasDescription: e, hasError: s }) {
  const r = t.findIndex((a) => a === "input"), o = t.slice(0, r), n = t.slice(r + 1), l = e && o.includes("description") || s && o.includes("error");
  return {
    offsetBottom: e && n.includes("description") || s && n.includes("error"),
    offsetTop: l
  };
}
const et = {
  labelElement: "label",
  inputContainer: (t) => t,
  inputWrapperOrder: [
    "label",
    "description",
    "input",
    "error"
  ]
}, ke = W((t, { size: e }) => ({
  label: {
    "--input-label-size": B(e),
    "--input-asterisk-color": void 0
  },
  error: { "--input-error-size": e === void 0 ? void 0 : `calc(${B(e)} - ${z(2)})` },
  success: { "--input-success-size": e === void 0 ? void 0 : `calc(${B(e)} - ${z(2)})` },
  description: { "--input-description-size": e === void 0 ? void 0 : `calc(${B(e)} - ${z(2)})` }
})), pe = E((t) => {
  const e = x("InputWrapper", et, t), { classNames: s, className: r, style: o, styles: n, unstyled: l, vars: a, size: d, variant: v, __staticSelector: c, inputContainer: h, inputWrapperOrder: i, label: p, error: m, success: g, description: y, labelProps: R, descriptionProps: I, errorProps: f, successProps: $, labelElement: k, children: j, withAsterisk: L, id: F, required: V, __stylesApiProps: U, mod: me, attributes: Z, ...H } = e, A = w({
    name: ["InputWrapper", c],
    props: U || e,
    classes: b,
    className: r,
    style: o,
    classNames: s,
    styles: n,
    unstyled: l,
    attributes: Z,
    vars: a,
    varsResolver: ke
  }), P = {
    size: d,
    variant: v,
    __staticSelector: c
  }, C = Ge(F), G = typeof L == "boolean" ? L : V, re = f?.id || `${C}-error`, oe = $?.id || `${C}-success`, ne = I?.id || `${C}-description`, ie = C, J = !!m && typeof m != "boolean", T = !!g && typeof g != "boolean" && !m, q = !!y, K = J && i.includes("error"), Q = T && i.includes("error"), ve = q && i.includes("description"), le = `${K ? re : ""} ${Q ? oe : ""} ${ve ? ne : ""}`, he = le.trim().length > 0 ? le.trim() : void 0, ae = R?.id || `${C}-label`, ce = p && /* @__PURE__ */ u.jsx(te, {
    labelElement: k,
    id: ae,
    htmlFor: ie,
    required: G,
    ...P,
    ...R,
    children: p
  }, "label"), M = q && /* @__PURE__ */ u.jsx(Y, {
    ...I,
    ...P,
    size: I?.size || P.size,
    id: I?.id || ne,
    children: y
  }, "description"), ye = /* @__PURE__ */ u.jsx(S.Fragment, { children: h(j) }, "input"), D = J && /* @__PURE__ */ S.createElement(ee, {
    ...f,
    ...P,
    size: f?.size || P.size,
    key: "error",
    id: f?.id || re
  }, m), fe = T && /* @__PURE__ */ S.createElement(se, {
    ...$,
    ...P,
    size: $?.size || P.size,
    key: "success",
    id: $?.id || oe
  }, g), ue = i.map((X) => {
    switch (X) {
      case "label":
        return ce;
      case "input":
        return ye;
      case "description":
        return M;
      case "error":
        return D || fe;
      default:
        return null;
    }
  });
  return /* @__PURE__ */ u.jsx(O, {
    value: {
      getStyles: A,
      describedBy: he,
      inputId: ie,
      labelId: ce && i.includes("label") ? ae : void 0,
      ...Ye(i, {
        hasDescription: q,
        hasError: J || T
      })
    },
    children: /* @__PURE__ */ u.jsx(N, {
      variant: v,
      size: d,
      mod: [{
        error: !!m,
        success: !!g && !m
      }, me],
      id: k === "label" ? void 0 : F,
      ...A("root"),
      ...H,
      children: ue
    })
  });
});
pe.classes = b;
pe.varsResolver = ke;
pe.displayName = "@mantine/core/InputWrapper";
const tt = {
  variant: "default",
  leftSectionPointerEvents: "none",
  rightSectionPointerEvents: "none",
  withAria: !0,
  withErrorStyles: !0,
  withSuccessStyles: !0,
  size: "sm",
  loading: !1,
  loadingPosition: "right"
}, Le = W((t, e, s) => ({ wrapper: {
  "--input-margin-top": s.offsetTop ? "calc(var(--mantine-spacing-xs) / 2)" : void 0,
  "--input-margin-bottom": s.offsetBottom ? "calc(var(--mantine-spacing-xs) / 2)" : void 0,
  "--input-height": ge(e.size, "input-height"),
  "--input-fz": B(e.size),
  "--input-radius": e.radius === void 0 ? void 0 : Pe(e.radius),
  "--input-left-section-width": e.leftSectionWidth !== void 0 ? z(e.leftSectionWidth) : void 0,
  "--input-right-section-width": e.rightSectionWidth !== void 0 ? z(e.rightSectionWidth) : void 0,
  "--input-padding-y": e.multiline ? ge(e.size, "input-padding-y") : void 0,
  "--input-left-section-pointer-events": e.leftSectionPointerEvents,
  "--input-right-section-pointer-events": e.rightSectionPointerEvents
} })), _ = _e((t) => {
  const e = x("Input", tt, t), { classNames: s, className: r, style: o, styles: n, unstyled: l, required: a, __staticSelector: d, __stylesApiProps: v, size: c, wrapperProps: h, error: i, success: p, disabled: m, leftSection: g, leftSectionProps: y, leftSectionWidth: R, rightSection: I, rightSectionProps: f, rightSectionWidth: $, rightSectionPointerEvents: k, leftSectionPointerEvents: j, variant: L, vars: F, pointer: V, multiline: U, radius: me, id: Z, withAria: H, withErrorStyles: A, withSuccessStyles: P, mod: C, inputSize: G, attributes: re, __clearSection: oe, __clearable: ne, __clearSectionMode: ie, __defaultRightSection: J, loading: T, loadingPosition: q, __bottomSection: K, __bottomSectionProps: Q, rootRef: ve, dir: le, ...he } = e, { styleProps: ae, rest: ce } = $e(he), M = S.use(O), ye = {
    offsetBottom: M?.offsetBottom,
    offsetTop: M?.offsetTop
  }, D = w({
    name: ["Input", d],
    props: v || e,
    classes: b,
    className: r,
    style: o,
    classNames: s,
    styles: n,
    unstyled: l,
    attributes: re,
    stylesCtx: ye,
    rootSelector: "wrapper",
    vars: F,
    varsResolver: Le
  }), fe = H ? {
    required: a,
    disabled: m,
    "aria-invalid": i ? !0 : void 0,
    "aria-describedby": M?.describedBy,
    id: M?.inputId || Z
  } : {}, ue = T ? /* @__PURE__ */ u.jsx(Oe, { size: q === "left" ? "calc(var(--input-left-section-size) / 2)" : "calc(var(--input-right-section-size) / 2)" }) : null, X = T && q === "left" ? ue : g, Se = Qe({
    __clearable: ne,
    __clearSection: oe,
    rightSection: T && q === "right" ? ue : I,
    __defaultRightSection: J,
    size: c,
    __clearSectionMode: ie
  });
  return /* @__PURE__ */ u.jsx(Re, {
    value: { size: c || "sm" },
    children: /* @__PURE__ */ u.jsxs(N, {
      ref: ve,
      dir: le,
      ...D("wrapper"),
      ...ae,
      ...h,
      mod: [{
        error: !!i && A,
        success: !!p && !i && P,
        pointer: V,
        disabled: m,
        multiline: U,
        withRightSection: !!Se,
        withLeftSection: !!X,
        withBottomSection: !!K
      }, C],
      variant: L,
      size: c,
      children: [
        X && /* @__PURE__ */ u.jsx("div", {
          ...y,
          "data-position": "left",
          ...D("section", {
            className: y?.className,
            style: y?.style
          }),
          children: X
        }),
        /* @__PURE__ */ u.jsx(N, {
          component: "input",
          ...ce,
          ...fe,
          required: a,
          mod: {
            disabled: m,
            error: !!i && A,
            success: !!p && !i && P
          },
          variant: L,
          __size: G,
          ...D("input")
        }),
        K && /* @__PURE__ */ u.jsx("div", {
          ...Q,
          ...D("bottomSection", {
            className: Q?.className,
            style: Q?.style
          }),
          children: K
        }),
        Se && /* @__PURE__ */ u.jsx("div", {
          ...f,
          "data-position": "right",
          ...D("section", {
            className: f?.className,
            style: f?.style
          }),
          children: Se
        })
      ]
    })
  });
});
_.classes = b;
_.varsResolver = Le;
_.Wrapper = pe;
_.Label = te;
_.Error = ee;
_.Success = se;
_.Description = Y;
_.Placeholder = be;
_.ClearButton = je;
_.displayName = "@mantine/core/Input";
function st(t, e, s) {
  const r = x([
    "Input",
    "InputWrapper",
    t
  ], e, s), { label: o, description: n, error: l, success: a, required: d, classNames: v, styles: c, className: h, unstyled: i, __staticSelector: p, __stylesApiProps: m, errorProps: g, successProps: y, labelProps: R, descriptionProps: I, wrapperProps: f, id: $, size: k, style: j, inputContainer: L, inputWrapperOrder: F, withAsterisk: V, variant: U, vars: me, mod: Z, attributes: H, ...A } = r, { styleProps: P, rest: C } = $e(A), G = {
    label: o,
    description: n,
    error: l,
    success: a,
    required: d,
    classNames: v,
    className: h,
    __staticSelector: p,
    __stylesApiProps: m || r,
    errorProps: g,
    successProps: y,
    labelProps: R,
    descriptionProps: I,
    unstyled: i,
    styles: c,
    size: k,
    style: j,
    inputContainer: L,
    inputWrapperOrder: F,
    withAsterisk: V,
    variant: U,
    id: $,
    mod: Z,
    attributes: H,
    ...f
  };
  return {
    ...C,
    classNames: v,
    styles: c,
    unstyled: i,
    wrapperProps: {
      ...G,
      ...P
    },
    inputProps: {
      required: d,
      classNames: v,
      styles: c,
      unstyled: i,
      size: k,
      __staticSelector: p,
      __stylesApiProps: m || r,
      error: l,
      success: a,
      variant: U,
      id: $,
      attributes: H
    }
  };
}
const rt = {
  __staticSelector: "InputBase",
  withAria: !0,
  size: "sm"
}, Ae = _e((t) => {
  const { inputProps: e, wrapperProps: s, ...r } = st("InputBase", rt, t);
  return /* @__PURE__ */ u.jsx(_.Wrapper, {
    ...s,
    children: /* @__PURE__ */ u.jsx(_, {
      ...e,
      ...r
    })
  });
});
Ae.classes = {
  ..._.classes,
  ..._.Wrapper.classes
};
Ae.displayName = "@mantine/core/InputBase";
var Te = { root: "m_6d731127" };
const ot = {
  gap: "md",
  align: "stretch",
  justify: "flex-start"
}, qe = W((t, { gap: e, align: s, justify: r }) => ({ root: {
  "--stack-gap": Ve(e),
  "--stack-align": s,
  "--stack-justify": r
} })), Ie = E((t) => {
  const e = x("Stack", ot, t), { classNames: s, className: r, style: o, styles: n, unstyled: l, vars: a, align: d, justify: v, gap: c, variant: h, attributes: i, ...p } = e, m = w({
    name: "Stack",
    props: e,
    classes: Te,
    className: r,
    style: o,
    classNames: s,
    styles: n,
    unstyled: l,
    attributes: i,
    vars: a,
    varsResolver: qe
  });
  return /* @__PURE__ */ u.jsx(N, {
    ...m("root"),
    variant: h,
    ...p
  });
});
Ie.classes = Te;
Ie.varsResolver = qe;
Ie.displayName = "@mantine/core/Stack";
const nt = [
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6"
], it = [
  "xs",
  "sm",
  "md",
  "lg",
  "xl"
];
function lt(t, e) {
  const s = e !== void 0 ? e : `h${t}`;
  return nt.includes(s) ? {
    fontSize: `var(--mantine-${s}-font-size)`,
    fontWeight: `var(--mantine-${s}-font-weight)`,
    lineHeight: `var(--mantine-${s}-line-height)`
  } : it.includes(s) ? {
    fontSize: `var(--mantine-font-size-${s})`,
    fontWeight: `var(--mantine-h${t}-font-weight)`,
    lineHeight: `var(--mantine-h${t}-line-height)`
  } : {
    fontSize: z(s),
    fontWeight: `var(--mantine-h${t}-font-weight)`,
    lineHeight: `var(--mantine-h${t}-line-height)`
  };
}
var De = { root: "m_8a5d1357" };
const at = { order: 1 }, Fe = W((t, { order: e, size: s, lineClamp: r, textWrap: o }) => {
  const n = lt(e || 1, s);
  return { root: {
    "--title-fw": n.fontWeight,
    "--title-lh": n.lineHeight,
    "--title-fz": n.fontSize,
    "--title-line-clamp": typeof r == "number" ? r.toString() : void 0,
    "--title-text-wrap": o
  } };
}), xe = E((t) => {
  const e = x("Title", at, t), { classNames: s, className: r, style: o, styles: n, unstyled: l, order: a, vars: d, size: v, variant: c, lineClamp: h, textWrap: i, mod: p, attributes: m, ...g } = e, y = w({
    name: "Title",
    props: e,
    classes: De,
    className: r,
    style: o,
    classNames: s,
    styles: n,
    unstyled: l,
    attributes: m,
    vars: d,
    varsResolver: Fe
  });
  return [
    1,
    2,
    3,
    4,
    5,
    6
  ].includes(a) ? /* @__PURE__ */ u.jsx(N, {
    ...y("root"),
    component: `h${a}`,
    variant: c,
    mod: [{
      order: a,
      lineClamp: typeof h == "number"
    }, p],
    size: v,
    ...g
  }) : null;
});
xe.classes = De;
xe.varsResolver = Fe;
xe.displayName = "@mantine/core/Title";
export {
  de as C,
  _ as I,
  Ie as S,
  xe as T,
  ut as a,
  O as b,
  Ae as c,
  st as d,
  Ze as r,
  Ge as u
};
