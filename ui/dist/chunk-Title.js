import { u as P, h as L, v as M, j as d, I as v, f as I, a as j, B as k, c as N, S as Q, x as U } from "./chunk-mantine-root.js";
function X(e, s, t) {
  const r = P([
    "Input",
    "InputWrapper",
    e
  ], s, t), { label: o, description: a, error: i, success: n, required: h, classNames: l, styles: p, className: f, unstyled: c, __staticSelector: u, __stylesApiProps: m, errorProps: g, successProps: y, labelProps: A, descriptionProps: H, wrapperProps: C, id: x, size: z, style: V, inputContainer: q, inputWrapperOrder: E, withAsterisk: F, variant: $, vars: at, mod: O, attributes: w, ...D } = r, { styleProps: G, rest: J } = L(D), K = {
    label: o,
    description: a,
    error: i,
    success: n,
    required: h,
    classNames: l,
    className: f,
    __staticSelector: u,
    __stylesApiProps: m || r,
    errorProps: g,
    successProps: y,
    labelProps: A,
    descriptionProps: H,
    unstyled: c,
    styles: p,
    size: z,
    style: V,
    inputContainer: q,
    inputWrapperOrder: E,
    withAsterisk: F,
    variant: $,
    id: x,
    mod: O,
    attributes: w,
    ...C
  };
  return {
    ...J,
    classNames: l,
    styles: p,
    unstyled: c,
    wrapperProps: {
      ...K,
      ...G
    },
    inputProps: {
      required: h,
      classNames: l,
      styles: p,
      unstyled: c,
      size: z,
      __staticSelector: u,
      __stylesApiProps: m || r,
      error: i,
      success: n,
      variant: $,
      id: x,
      attributes: w
    }
  };
}
const Y = {
  __staticSelector: "InputBase",
  withAria: !0,
  size: "sm"
}, W = M((e) => {
  const { inputProps: s, wrapperProps: t, ...r } = X("InputBase", Y, e);
  return /* @__PURE__ */ d.jsx(v.Wrapper, {
    ...t,
    children: /* @__PURE__ */ d.jsx(v, {
      ...s,
      ...r
    })
  });
});
W.classes = {
  ...v.classes,
  ...v.Wrapper.classes
};
W.displayName = "@mantine/core/InputBase";
var b = { root: "m_6d731127" };
const Z = {
  gap: "md",
  align: "stretch",
  justify: "flex-start"
}, R = N((e, { gap: s, align: t, justify: r }) => ({ root: {
  "--stack-gap": Q(s),
  "--stack-align": t,
  "--stack-justify": r
} })), S = I((e) => {
  const s = P("Stack", Z, e), { classNames: t, className: r, style: o, styles: a, unstyled: i, vars: n, align: h, justify: l, gap: p, variant: f, attributes: c, ...u } = s, m = j({
    name: "Stack",
    props: s,
    classes: b,
    className: r,
    style: o,
    classNames: t,
    styles: a,
    unstyled: i,
    attributes: c,
    vars: n,
    varsResolver: R
  });
  return /* @__PURE__ */ d.jsx(k, {
    ...m("root"),
    variant: f,
    ...u
  });
});
S.classes = b;
S.varsResolver = R;
S.displayName = "@mantine/core/Stack";
const tt = [
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6"
], st = [
  "xs",
  "sm",
  "md",
  "lg",
  "xl"
];
function et(e, s) {
  const t = s !== void 0 ? s : `h${e}`;
  return tt.includes(t) ? {
    fontSize: `var(--mantine-${t}-font-size)`,
    fontWeight: `var(--mantine-${t}-font-weight)`,
    lineHeight: `var(--mantine-${t}-line-height)`
  } : st.includes(t) ? {
    fontSize: `var(--mantine-font-size-${t})`,
    fontWeight: `var(--mantine-h${e}-font-weight)`,
    lineHeight: `var(--mantine-h${e}-line-height)`
  } : {
    fontSize: U(t),
    fontWeight: `var(--mantine-h${e}-font-weight)`,
    lineHeight: `var(--mantine-h${e}-line-height)`
  };
}
var T = { root: "m_8a5d1357" };
const rt = { order: 1 }, B = N((e, { order: s, size: t, lineClamp: r, textWrap: o }) => {
  const a = et(s || 1, t);
  return { root: {
    "--title-fw": a.fontWeight,
    "--title-lh": a.lineHeight,
    "--title-fz": a.fontSize,
    "--title-line-clamp": typeof r == "number" ? r.toString() : void 0,
    "--title-text-wrap": o
  } };
}), _ = I((e) => {
  const s = P("Title", rt, e), { classNames: t, className: r, style: o, styles: a, unstyled: i, order: n, vars: h, size: l, variant: p, lineClamp: f, textWrap: c, mod: u, attributes: m, ...g } = s, y = j({
    name: "Title",
    props: s,
    classes: T,
    className: r,
    style: o,
    classNames: t,
    styles: a,
    unstyled: i,
    attributes: m,
    vars: h,
    varsResolver: B
  });
  return [
    1,
    2,
    3,
    4,
    5,
    6
  ].includes(n) ? /* @__PURE__ */ d.jsx(k, {
    ...y("root"),
    component: `h${n}`,
    variant: p,
    mod: [{
      order: n,
      lineClamp: typeof f == "number"
    }, u],
    size: l,
    ...g
  }) : null;
});
_.classes = T;
_.varsResolver = B;
_.displayName = "@mantine/core/Title";
export {
  W as I,
  S,
  _ as T,
  X as u
};
