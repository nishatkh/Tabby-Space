import { f as createStore, g as createId, u as useStore, r as reactExports, j as jsxRuntimeExports, X, n as notify } from "./newtab.js";
import { W as WidgetFrame } from "./WidgetFrame.js";
import { L as Link } from "./link.js";
import { P as Plus } from "./plus.js";
import { C as CircleCheckBig } from "./circlecheckbig.js";
import "./Menu.js";
import "./check.js";
const initialState = { items: [] };
const readItLaterStore = createStore(initialState);
function addReadItLaterItem(input) {
  const now = Date.now();
  const item = {
    id: createId("ril"),
    url: input.url,
    title: input.title.trim(),
    description: (input.description ?? "").trim(),
    tags: input.tags ?? [],
    read: false,
    addedAt: now
  };
  readItLaterStore.setState((previous) => ({
    ...previous,
    items: [item, ...previous.items]
  }));
  return item;
}
function toggleReadItLaterItem(id) {
  readItLaterStore.setState((previous) => ({
    ...previous,
    items: previous.items.map(
      (item) => item.id === id ? { ...item, read: !item.read } : item
    )
  }));
}
function deleteReadItLaterItem(id) {
  readItLaterStore.setState((previous) => ({
    ...previous,
    items: previous.items.filter((item) => item.id !== id)
  }));
}
function getUnreadCount() {
  return readItLaterStore.getState().items.filter((item) => !item.read).length;
}
function ReadItLaterWidget({ widgetChrome }) {
  const items = useStore(readItLaterStore, (state) => state.items);
  const unreadCount = useStore(readItLaterStore, getUnreadCount);
  const [draftUrl, setDraftUrl] = reactExports.useState("");
  const [draftTitle, setDraftTitle] = reactExports.useState("");
  const [draftTags, setDraftTags] = reactExports.useState("");
  const addItem = () => {
    if (!draftUrl.trim() || !draftTitle.trim()) return;
    addReadItLaterItem({
      url: draftUrl,
      title: draftTitle,
      tags: draftTags.split(",").map((t) => t.trim()).filter(Boolean)
    });
    setDraftUrl("");
    setDraftTitle("");
    setDraftTags("");
    notify.success("Saved to read-it-later.");
  };
  const visibleItems = reactExports.useMemo(() => items, [items]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    WidgetFrame,
    {
      id: "readItLater",
      title: "Read It Later",
      icon: Link,
      widgetChrome,
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex min-h-0 flex-1 flex-col gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                className: "gf-input flex-1",
                value: draftUrl,
                onChange: (e) => setDraftUrl(e.target.value),
                placeholder: "https://example.com/article",
                "aria-label": "Article URL"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                className: "gf-input flex-1",
                value: draftTitle,
                onChange: (e) => setDraftTitle(e.target.value),
                placeholder: "Title",
                "aria-label": "Article title"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                className: "gf-btn gf-btn--primary !px-3",
                onClick: addItem,
                disabled: !draftUrl.trim() || !draftTitle.trim(),
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 14, "aria-hidden": true })
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              className: "gf-input w-full",
              value: draftTags,
              onChange: (e) => setDraftTags(e.target.value),
              placeholder: "Tags (comma-separated)",
              "aria-label": "Tags"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-between", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[12px] font-medium text-muted", children: [
          items.length,
          " saved · ",
          unreadCount,
          " unread"
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-0 flex-1 overflow-y-auto gf-scroll space-y-1", children: visibleItems.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col items-center justify-center py-6 text-center text-muted", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Nothing saved yet." }) }) : visibleItems.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex items-center gap-2 rounded-lg px-2.5 py-1.5 border border-line bg-white/[0.03]",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  className: `gf-icon-btn !h-6 !w-6 p-0 ${item.read ? "text-success" : "text-muted"}`,
                  onClick: () => toggleReadItLaterItem(item.id),
                  "aria-label": item.read ? "Mark unread" : "Mark read",
                  children: item.read ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { size: 12, "aria-hidden": true }) : /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 10, "aria-hidden": true })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "a",
                {
                  href: item.url,
                  target: "_blank",
                  rel: "noopener noreferrer",
                  className: "min-w-0 flex-1 truncate text-[12.5px] font-medium text-fg hover:underline",
                  title: item.title,
                  children: item.title
                }
              ),
              item.tags.length !== 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex gap-0.5", children: item.tags.map((tag) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "span",
                {
                  className: "rounded-md bg-white/[0.05] px-1.5 py-0.5 text-[10px] text-muted",
                  children: [
                    "#",
                    tag
                  ]
                },
                tag
              )) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  className: "gf-icon-btn !h-6 !w-6 p-0 text-danger hover:bg-red-500/10",
                  onClick: () => deleteReadItLaterItem(item.id),
                  "aria-label": "Delete",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 10, "aria-hidden": true })
                }
              )
            ]
          },
          item.id
        )) })
      ] })
    }
  );
}
export {
  ReadItLaterWidget
};
