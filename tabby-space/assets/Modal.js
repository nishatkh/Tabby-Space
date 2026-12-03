import { r as reactExports, j as jsxRuntimeExports, X } from "./newtab.js";
function Modal({
  open,
  onClose,
  title,
  description,
  nav,
  children,
  footer,
  variant = "default"
}) {
  const ref = reactExports.useRef(null);
  const titleId = reactExports.useId();
  reactExports.useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    else if (!open && dialog.open) dialog.close();
  }, [open]);
  reactExports.useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "dialog",
    {
      ref,
      className: `gf-dialog${variant === "narrow" ? " gf-dialog--narrow" : ""}`,
      "aria-labelledby": titleId,
      onCancel: (event) => {
        event.preventDefault();
        onClose();
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "flex shrink-0 items-start gap-4 border-b border-line px-5 py-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { id: titleId, className: "text-[16px] font-semibold tracking-[-0.01em]", children: title }),
            description ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-0.5 text-[13px] text-muted", children: description }) : null
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "gf-icon-btn", "aria-label": "Close dialog", onClick: onClose, children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 17, "aria-hidden": true }) })
        ] }),
        nav ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "shrink-0 border-b border-line px-3 py-2", children: nav }) : null,
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "gf-dialog__body gf-scroll", children }),
        footer ? /* @__PURE__ */ jsxRuntimeExports.jsx("footer", { className: "flex shrink-0 flex-wrap items-center justify-end gap-2 border-t border-line px-5 py-3.5", children: footer }) : null
      ]
    }
  );
}
export {
  Modal as M
};
