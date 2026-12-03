import { e as createLucideIcon, f as createStore, g as createId, r as reactExports, u as useStore, n as notify, j as jsxRuntimeExports, d as SquareCheckBig, A as ArrowRight, X, t as tasksActions, h as bookmarksActions } from "./newtab.js";
import { M as Modal } from "./Modal.js";
import { F as FileText } from "./filetext.js";
import { L as Link } from "./link.js";
import { P as Plus } from "./plus.js";
const __iconNode = [
  [
    "path",
    {
      d: "M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5",
      key: "1gvzjb"
    }
  ],
  ["path", { d: "M9 18h6", key: "x1upvd" }],
  ["path", { d: "M10 22h4", key: "ceow96" }]
];
const Lightbulb = createLucideIcon("lightbulb", __iconNode);
const initialState = { items: [] };
const captureStore = createStore(initialState);
function createCapture(input) {
  const now = Date.now();
  const item = {
    id: createId("cap"),
    kind: input.kind,
    title: input.title.trim(),
    body: (input.body ?? "").trim(),
    url: (input.url ?? "").trim(),
    tags: input.tags ?? [],
    createdAt: now,
    updatedAt: now
  };
  captureStore.setState((previous) => ({
    ...previous,
    items: [item, ...previous.items]
  }));
  return item;
}
function deleteCapture(id) {
  captureStore.setState((previous) => ({
    ...previous,
    items: previous.items.filter((item) => item.id !== id)
  }));
}
const KINDS = [
  { id: "note", label: "Note", icon: FileText },
  { id: "task", label: "Task", icon: SquareCheckBig },
  { id: "link", label: "Link", icon: Link },
  { id: "idea", label: "Idea", icon: Lightbulb }
];
function KindButton({
  kind,
  selected,
  onSelect
}) {
  const Icon = KINDS.find((k) => k.id === kind)?.icon ?? Plus;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      role: "radio",
      "aria-checked": selected,
      onClick: () => onSelect(kind),
      className: `flex flex-col items-center gap-1.5 rounded-lg px-3 py-2.5 transition-colors ${selected ? "bg-[rgb(var(--gf-accent-rgb)/0.2)] text-fg border border-[rgb(var(--gf-accent-rgb)/0.4)]" : "text-secondary hover:bg-[var(--gf-hover)] hover:text-fg border border-transparent"}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 16, "aria-hidden": true }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] font-medium", children: kind[0].toUpperCase() + kind.slice(1) })
      ]
    }
  );
}
function QuickCapture({
  open,
  onClose
}) {
  const [kind, setKind] = reactExports.useState("note");
  const [title, setTitle] = reactExports.useState("");
  const [body, setBody] = reactExports.useState("");
  const [url, setUrl] = reactExports.useState("");
  const [tags, setTags] = reactExports.useState("");
  const [busy, setBusy] = reactExports.useState(false);
  const captures = useStore(captureStore, (state) => state.items);
  const handleSubmit = reactExports.useCallback(
    async (event) => {
      event.preventDefault();
      setBusy(true);
      try {
        createCapture({
          kind,
          title,
          body: kind === "link" ? "" : body,
          url: kind === "link" ? url : "",
          tags: tags.split(",").map((t) => t.trim()).filter((t) => t.length > 0)
        });
        setTitle("");
        setBody("");
        setUrl("");
        setTags("");
        notify.success("Captured.");
      } finally {
        setBusy(false);
      }
    },
    [kind, title, body, url, tags]
  );
  const handleDelete = (id) => {
    deleteCapture(id);
    notify.info("Capture deleted.");
  };
  const handlePromote = (item) => {
    if (item.kind === "note") {
      notify.info("Open the Notes widget to edit this capture.");
    } else if (item.kind === "task") {
      tasksActions.add(item.title);
      notify.info("Task created from capture.");
    } else if (item.kind === "link") {
      bookmarksActions.add({ title: item.title, url: item.url });
      notify.info("Shortcut created from capture.");
    }
    deleteCapture(item.id);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Modal,
    {
      open,
      onClose,
      title: "Quick Capture",
      description: "Save a note, task, link or idea. It stays here until you promote it or delete it.",
      footer: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", className: "gf-btn gf-btn--ghost", onClick: onClose, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 15, "aria-hidden": true }),
          "Close"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            className: "gf-btn gf-btn--primary",
            disabled: busy || title.trim().length === 0,
            onClick: (event) => {
              event.preventDefault();
              handleSubmit(event);
            },
            children: busy ? "Saving…" : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 14, "aria-hidden": true }),
              " Save"
            ] })
          }
        )
      ] }),
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-4 gap-2", children: KINDS.map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          KindButton,
          {
            kind: k.id,
            selected: kind === k.id,
            onSelect: setKind
          },
          k.id
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-[12px] font-semibold mb-1 text-secondary", children: "Title" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              className: "gf-input w-full",
              value: title,
              onChange: (event) => setTitle(event.target.value),
              placeholder: "What's on your mind?",
              "aria-label": "Capture title"
            }
          )
        ] }),
        kind !== "link" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-[12px] font-semibold mb-1 text-secondary", children: "Details" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "textarea",
            {
              className: "gf-input gf-scroll min-h-[100px] flex-1 resize-y leading-relaxed",
              value: body,
              onChange: (event) => setBody(event.target.value),
              placeholder: "Add details…",
              "aria-label": "Capture details"
            }
          )
        ] }),
        kind === "link" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-[12px] font-semibold mb-1 text-secondary", children: "Website address" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              className: "gf-input w-full",
              value: url,
              onChange: (event) => setUrl(event.target.value),
              placeholder: "https://example.com",
              "aria-label": "Link URL"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-[12px] font-semibold mb-1 text-secondary", children: "Tags (comma-separated)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              className: "gf-input w-full",
              value: tags,
              onChange: (event) => setTags(event.target.value),
              placeholder: "work, reading, ideas",
              "aria-label": "Capture tags"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-[12px] font-semibold text-secondary", children: "Recent captures" }),
          captures.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[12.5px] text-muted", children: "No captures yet." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "mt-1.5 space-y-1", children: captures.slice(0, 8).map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "li",
            {
              className: "flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 border border-line/50 bg-white/[0.03]",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 min-w-0 flex-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "text-[11.5px] font-medium truncate text-fg",
                      title: item.title,
                      children: item.title
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "span",
                    {
                      className: "text-[10px] font-medium text-muted truncate",
                      title: item.kind,
                      children: [
                        "[",
                        item.kind,
                        "]"
                      ]
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      className: "gf-icon-btn !h-6 !w-6 p-0",
                      "aria-label": `Promote: ${item.title}`,
                      title: "Promote",
                      onClick: () => handlePromote(item),
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 12, "aria-hidden": true })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      className: "gf-icon-btn !h-6 !w-6 p-0",
                      "aria-label": `Delete: ${item.title}`,
                      title: "Delete",
                      onClick: () => handleDelete(item.id),
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 10, "aria-hidden": true })
                    }
                  )
                ] })
              ]
            },
            item.id
          )) })
        ] })
      ] })
    }
  );
}
export {
  QuickCapture
};
