import { r as reactExports, p as paletteStore, c as closePalette, m as moveSelection, a as activateSelection, o as openPalette, s as setPaletteQuery, j as jsxRuntimeExports, S as Search, b as Settings, d as SquareCheckBig } from "./newtab.js";
import { P as Plus } from "./plus.js";
import { P as PanelsTopLeft } from "./panelstopleft.js";
import { F as FileText } from "./filetext.js";
import { L as Link } from "./link.js";
const ICONS = {
  Link,
  FileText,
  CheckSquare: SquareCheckBig,
  Settings,
  Layout: PanelsTopLeft,
  Plus
};
function IconFor(name) {
  const Component = ICONS[name] ?? Link;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Component, { size: 14, "aria-hidden": true, className: "shrink-0 opacity-60" });
}
function ResultItem({
  item,
  isSelected,
  onSelect
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      role: "option",
      "aria-selected": isSelected,
      onClick: onSelect,
      onMouseEnter: () => {
      },
      className: `flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left transition-colors ${isSelected ? "bg-[rgb(var(--gf-accent-rgb)/0.2)] text-fg" : "text-secondary hover:bg-[var(--gf-hover)] hover:text-fg"}`,
      children: [
        IconFor(item.icon),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[13px] font-medium truncate", children: item.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11.5px] truncate text-muted", children: item.subtitle })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "shrink-0 text-[10px] font-medium text-muted", children: item.kind })
      ]
    }
  );
}
function ShortcutHint() {
  const hint = typeof navigator !== "undefined" && /Mac|iPod|iPhone|iPad/.test(navigator.platform) ? "⌘ K" : "Ctrl K";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between rounded-lg border border-line px-3 py-2 bg-[rgb(var(--gf-surface-rgb)/0.4)]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] font-medium text-muted", children: "Universal search" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 text-[11px] font-mono text-secondary", children: [
      hint,
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted", children: "open" })
    ] })
  ] });
}
function TabPills({
  tab,
  onTabChange
}) {
  const tabs = [
    { id: "all", label: "All" },
    { id: "go", label: "Go" },
    { id: "create", label: "Create" },
    { id: "settings", label: "Settings" }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1 overflow-x-auto pb-1", children: tabs.map((t) => {
    const active = tab === t.id;
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        role: "tab",
        "aria-pressed": active,
        onClick: () => onTabChange(t.id),
        className: `shrink-0 rounded-lg px-2.5 py-1 text-[11px] font-medium transition-colors ${active ? "bg-[rgb(var(--gf-accent-rgb)/0.2)] text-fg" : "text-secondary hover:bg-[var(--gf-hover)] hover:text-fg"}`,
        children: t.label
      },
      t.id
    );
  }) });
}
function CommandPalette() {
  const [state, setState] = reactExports.useState(paletteStore.getState());
  const inputRef = reactExports.useRef(null);
  const resultsRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    const unsubscribe = paletteStore.subscribe(() => {
      setState(paletteStore.getState());
    });
    return unsubscribe;
  }, []);
  reactExports.useEffect(() => {
    if (state.open && inputRef.current) {
      inputRef.current.focus();
    }
  }, [state.open]);
  reactExports.useEffect(() => {
    const container = resultsRef.current;
    if (!container) return;
    const selected = container.querySelector('[aria-selected="true"]');
    if (selected) {
      selected.scrollIntoView({ block: "nearest" });
    }
  }, [state.items, state.selectedIndex]);
  const handleKeyDown = reactExports.useCallback(
    (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closePalette();
        return;
      }
      if (event.key === "ArrowDown") {
        event.preventDefault();
        moveSelection(1);
        return;
      }
      if (event.key === "ArrowUp") {
        event.preventDefault();
        moveSelection(-1);
        return;
      }
      if (event.key === "Enter") {
        event.preventDefault();
        activateSelection();
        return;
      }
      if (event.key === "Tab") {
        event.preventDefault();
        closePalette();
        openPalette(state.query);
        return;
      }
    },
    [state.query]
  );
  const handleQueryChange = reactExports.useCallback(
    (event) => {
      setPaletteQuery(event.target.value);
    },
    []
  );
  const handleItemSelect = reactExports.useCallback(
    (item) => {
      item.action();
    },
    []
  );
  const visibleItems = reactExports.useMemo(() => {
    if (state.tab === "all") return state.items;
    return state.items.filter((item) => item.tab === state.tab);
  }, [state.items, state.tab]);
  if (!state.open) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "fixed inset-0 z-[100] flex flex-col items-center justify-center",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": "Command palette",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            className: "absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity",
            onClick: closePalette,
            "aria-hidden": "true"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "w-full max-w-[460px] flex flex-col gap-2 rounded-2xl border border-[rgb(255,255,255/0.12)] bg-[rgb(var(--gf-surface-rgb)/0.85)] p-1 shadow-2xl",
            style: { backdropFilter: "blur(24px) saturate(180%)" },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("header", { className: "px-4 pt-4 pb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShortcutHint, {}) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { size: 16, className: "absolute left-3 top-1/2 -translate-y-1/2 text-muted shrink-0", "aria-hidden": true }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "input",
                    {
                      ref: inputRef,
                      type: "text",
                      autoFocus: true,
                      value: state.query,
                      onChange: handleQueryChange,
                      onKeyDown: handleKeyDown,
                      placeholder: "Search bookmarks, notes, tasks, settings…",
                      className: "w-full bg-transparent pl-9 pr-3 py-2.5 text-[14px] text-fg outline-none",
                      "aria-label": "Command palette search"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(TabPills, { tab: state.tab, onTabChange: () => {
                } })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  ref: resultsRef,
                  className: "px-2 pb-3 max-h-[320px] overflow-y-auto gf-scroll",
                  role: "listbox",
                  "aria-label": "Results",
                  children: visibleItems.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 py-6 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[13px] text-muted", children: "No matches" }) }) : visibleItems.map((item, index) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    ResultItem,
                    {
                      item,
                      isSelected: index === state.selectedIndex,
                      onSelect: () => handleItemSelect(item)
                    },
                    item.id
                  ))
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("footer", { className: "px-4 pt-2 pb-4 border-t border-[rgb(255,255,255/0.12)]", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-2 text-[11px] text-muted", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "↑↓ navigate · Enter select · Esc close" }) }) })
            ]
          }
        )
      ]
    }
  );
}
export {
  CommandPalette
};
