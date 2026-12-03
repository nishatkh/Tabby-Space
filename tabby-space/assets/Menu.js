import { e as createLucideIcon, r as reactExports, j as jsxRuntimeExports, aT as reactDomExports } from "./newtab.js";
import { C as Check } from "./check.js";
const __iconNode = [
  ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
  ["circle", { cx: "19", cy: "12", r: "1", key: "1wjl8i" }],
  ["circle", { cx: "5", cy: "12", r: "1", key: "1pcz8c" }]
];
const Ellipsis = createLucideIcon("ellipsis", __iconNode);
function Menu({
  items,
  label,
  icon: Icon = Ellipsis,
  align = "right",
  triggerClassName = "gf-icon-btn",
  triggerChildren
}) {
  const [open, setOpen] = reactExports.useState(false);
  const [position, setPosition] = reactExports.useState({ left: 0, top: 0 });
  const [positioned, setPositioned] = reactExports.useState(false);
  const triggerRef = reactExports.useRef(null);
  const menuRef = reactExports.useRef(null);
  const itemRefs = reactExports.useRef([]);
  const itemsRef = reactExports.useRef(items);
  const menuId = reactExports.useId();
  reactExports.useEffect(() => {
    itemsRef.current = items;
  }, [items]);
  reactExports.useLayoutEffect(() => {
    if (!open) return;
    const updatePosition = () => {
      const trigger = triggerRef.current?.getBoundingClientRect();
      const menu2 = menuRef.current?.getBoundingClientRect();
      if (!trigger || !menu2) return;
      const gap = 6;
      const margin = 8;
      const maxLeft = Math.max(margin, window.innerWidth - menu2.width - margin);
      const maxTop = Math.max(margin, window.innerHeight - menu2.height - margin);
      const preferredLeft = align === "right" ? trigger.right - menu2.width : trigger.left;
      const fitsBelow = trigger.bottom + gap + menu2.height <= window.innerHeight - margin;
      const preferredTop = fitsBelow ? trigger.bottom + gap : trigger.top - menu2.height - gap;
      setPosition({
        left: Math.min(Math.max(margin, preferredLeft), maxLeft),
        top: Math.min(Math.max(margin, preferredTop), maxTop)
      });
      setPositioned(true);
    };
    setPositioned(false);
    updatePosition();
    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition, true);
    return () => {
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition, true);
    };
  }, [align, open]);
  reactExports.useEffect(() => {
    if (!open) return;
    const focusItem = (index) => {
      const list = itemsRef.current;
      if (list.length === 0) return;
      const start = Math.max(0, Math.min(list.length - 1, index));
      for (let offset = 0; offset < list.length; offset += 1) {
        const candidate = itemRefs.current[(start + offset) % list.length];
        if (candidate && !candidate.disabled) {
          candidate.focus();
          return;
        }
      }
    };
    const onPointerDown = (event) => {
      const target = event.target;
      if (!menuRef.current?.contains(target) && !triggerRef.current?.contains(target)) {
        setOpen(false);
      }
    };
    const onKeyDown = (event) => {
      const list = itemsRef.current;
      const current = itemRefs.current.findIndex((element) => element === document.activeElement);
      switch (event.key) {
        case "Escape":
          event.preventDefault();
          setOpen(false);
          triggerRef.current?.focus();
          break;
        case "ArrowDown":
          event.preventDefault();
          focusItem(current < 0 ? 0 : (current + 1) % list.length);
          break;
        case "ArrowUp":
          event.preventDefault();
          focusItem(current <= 0 ? list.length - 1 : current - 1);
          break;
        case "Home":
          event.preventDefault();
          focusItem(0);
          break;
        case "End":
          event.preventDefault();
          focusItem(list.length - 1);
          break;
        case "Tab":
          setOpen(false);
          break;
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    focusItem(0);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);
  const menu = open ? /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      ref: menuRef,
      id: menuId,
      role: "menu",
      "aria-label": label,
      className: "gf-glass-raised gf-menu-popover max-h-[min(70vh,420px)] min-w-[196px] overflow-y-auto rounded-xl p-1",
      style: {
        left: position.left,
        top: position.top,
        visibility: positioned ? "visible" : "hidden"
      },
      children: items.map((item, index) => {
        const ItemIcon = item.icon;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          item.separatorBefore ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { role: "separator", className: "my-1 h-px bg-line" }) : null,
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              ref: (element) => {
                itemRefs.current[index] = element;
              },
              type: "button",
              role: "menuitem",
              disabled: item.disabled,
              className: `flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-[13.5px] transition-colors ${item.danger ? "text-danger hover:bg-danger/15" : "hover:bg-[var(--gf-hover)]"}`,
              onClick: () => {
                setOpen(false);
                item.onSelect();
              },
              children: [
                ItemIcon ? /* @__PURE__ */ jsxRuntimeExports.jsx(ItemIcon, { size: 15, "aria-hidden": true, className: "shrink-0 opacity-80" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-[15px] shrink-0", "aria-hidden": true }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "min-w-0 flex-1 truncate", children: item.label }),
                item.checked ? /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { size: 14, "aria-hidden": true, className: "shrink-0 text-accent" }) : null
              ]
            }
          )
        ] }, item.id);
      })
    }
  ) : null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        ref: triggerRef,
        type: "button",
        className: triggerClassName,
        "aria-label": label,
        "aria-haspopup": "menu",
        "aria-expanded": open,
        onClick: () => setOpen((previous) => !previous),
        children: triggerChildren ?? /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 16, "aria-hidden": true })
      }
    ),
    menu && typeof document !== "undefined" ? reactDomExports.createPortal(menu, document.body) : null
  ] });
}
export {
  Menu as M
};
