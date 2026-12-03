import { j as jsxRuntimeExports } from "./newtab.js";
import { M as Menu } from "./Menu.js";
function WidgetFrame({
  id,
  title,
  icon: Icon,
  widgetChrome,
  actions,
  children
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "flex min-h-0 flex-1 flex-col", "aria-label": title, id: `widget-${id}`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "gf-widget__header", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "gf-widget__title", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 14, "aria-hidden": true, className: "shrink-0 opacity-80" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate", children: title })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ml-auto flex items-center gap-1", children: [
        actions ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "gf-widget__actions-extra flex items-center gap-1", children: actions }) : null,
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "gf-widget-menu opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-150", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Menu, { label: `${title} options`, items: widgetChrome.menuItems }) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "gf-widget__body", children })
  ] });
}
function WidgetEmptyState({ icon: Icon, message, hint, action }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-line px-4 py-7 text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 20, "aria-hidden": true, className: "text-muted" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[13.5px] font-medium", children: message }),
    hint ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "max-w-[38ch] text-[12.5px] text-muted", children: hint }) : null,
    action ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1.5", children: action }) : null
  ] });
}
export {
  WidgetFrame as W,
  WidgetEmptyState as a
};
