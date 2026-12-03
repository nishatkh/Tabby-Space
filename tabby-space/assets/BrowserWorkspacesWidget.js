import { f as createStore, g as createId, u as useStore, r as reactExports, j as jsxRuntimeExports, aR as Monitor, X, n as notify } from "./newtab.js";
import { W as WidgetFrame } from "./WidgetFrame.js";
import { P as Play } from "./play.js";
import { P as Plus } from "./plus.js";
import { T as Trash2 } from "./trash2.js";
import "./Menu.js";
import "./check.js";
const initialState = { workspaces: [] };
const browserWorkspacesStore = createStore(initialState);
function createBrowserWorkspace(input) {
  const now = Date.now();
  const workspace = {
    id: createId("ws"),
    name: input.name.trim(),
    urls: input.urls.filter((u) => u.trim().length > 0),
    createdAt: now
  };
  browserWorkspacesStore.setState((previous) => ({
    ...previous,
    workspaces: [workspace, ...previous.workspaces]
  }));
  return workspace;
}
function reopenWorkspace(id) {
  const workspace = browserWorkspacesStore.getState().workspaces.find((w) => w.id === id);
  if (!workspace) return;
  for (const url of workspace.urls) {
    window.open(url, "_blank", "noopener,noreferrer");
  }
}
function updateBrowserWorkspace(id, changes) {
  browserWorkspacesStore.setState((previous) => ({
    ...previous,
    workspaces: previous.workspaces.map(
      (w) => w.id === id ? { ...w, ...changes } : w
    )
  }));
}
function deleteBrowserWorkspace(id) {
  browserWorkspacesStore.setState((previous) => ({
    ...previous,
    workspaces: previous.workspaces.filter((w) => w.id !== id)
  }));
}
function BrowserWorkspacesWidget({
  widgetChrome
}) {
  const workspaces = useStore(browserWorkspacesStore, (state) => state.workspaces);
  const [draftName, setDraftName] = reactExports.useState("");
  const [draftUrls, setDraftUrls] = reactExports.useState("");
  const [editingId, setEditingId] = reactExports.useState(null);
  const [editDraft, setEditDraft] = reactExports.useState(null);
  const visibleWorkspaces = reactExports.useMemo(
    () => [...workspaces].sort((a, b) => b.createdAt - a.createdAt),
    [workspaces]
  );
  const addWorkspace = () => {
    if (!draftName.trim() || !draftUrls.trim()) return;
    const urls = draftUrls.split(/[\n,]+/).map((u) => u.trim()).filter(Boolean);
    createBrowserWorkspace({ name: draftName, urls });
    setDraftName("");
    setDraftUrls("");
    notify.success("Workspace saved.");
  };
  const startEdit = (workspace) => {
    setEditingId(workspace.id);
    setEditDraft({ name: workspace.name, urls: workspace.urls.join("\n") });
  };
  const saveEdit = () => {
    if (!editingId || !editDraft) return;
    updateBrowserWorkspace(editingId, {
      name: editDraft.name,
      urls: editDraft.urls.split(/[\n,]+/).map((u) => u.trim()).filter(Boolean)
    });
    setEditingId(null);
    setEditDraft(null);
    notify.success("Workspace updated.");
  };
  const cancelEdit = () => {
    setEditingId(null);
    setEditDraft(null);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    WidgetFrame,
    {
      id: "browserWorkspaces",
      title: "Browser Workspaces",
      icon: Monitor,
      widgetChrome,
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex min-h-0 flex-1 flex-col gap-2", children: [
        editingId ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              className: "gf-input w-full",
              value: editDraft?.name ?? "",
              onChange: (e) => setEditDraft({ ...editDraft, name: e.target.value }),
              placeholder: "Workspace name"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "textarea",
            {
              className: "gf-input gf-scroll min-h-[80px] flex-1 resize-y",
              value: editDraft?.urls ?? "",
              onChange: (e) => setEditDraft({ ...editDraft, urls: e.target.value }),
              placeholder: "One URL per line"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                className: "gf-btn gf-btn--primary !px-3",
                onClick: saveEdit,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { size: 14, "aria-hidden": true }),
                  " Save"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "gf-btn gf-btn--ghost !px-3", onClick: cancelEdit, children: "Cancel" })
          ] })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                className: "gf-input flex-1",
                value: draftName,
                onChange: (e) => setDraftName(e.target.value),
                placeholder: "Workspace name"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                className: "gf-input flex-1",
                value: draftUrls,
                onChange: (e) => setDraftUrls(e.target.value),
                placeholder: "https://example.com",
                "aria-label": "Workspace URL"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                className: "gf-btn gf-btn--primary !px-3",
                onClick: addWorkspace,
                disabled: !draftName.trim() || !draftUrls.trim(),
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 14, "aria-hidden": true })
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              className: "gf-input w-full",
              placeholder: "More URLs (one per line or comma-separated)",
              "aria-label": "Additional workspace URLs"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-0 flex-1 overflow-y-auto gf-scroll space-y-1", children: visibleWorkspaces.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col items-center justify-center py-6 text-center text-muted", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "No workspaces saved yet." }) }) : visibleWorkspaces.map((workspace) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 border border-line bg-white/[0.03]",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 min-w-0 flex-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    className: "gf-icon-btn !h-6 !w-6 p-0 text-accent",
                    onClick: () => reopenWorkspace(workspace.id),
                    "aria-label": `Open ${workspace.name}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { size: 12, "aria-hidden": true })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "a",
                  {
                    href: "#",
                    className: "min-w-0 flex-1 truncate text-[12.5px] font-medium text-fg",
                    onClick: (e) => {
                      e.preventDefault();
                      reopenWorkspace(workspace.id);
                    },
                    title: workspace.name,
                    children: workspace.name
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted", children: `${workspace.urls.length} link${workspace.urls.length === 1 ? "" : "s"}` })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    className: "gf-icon-btn !h-6 !w-6 p-0",
                    onClick: () => startEdit(workspace),
                    "aria-label": "Edit",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 10, "aria-hidden": true })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    className: "gf-icon-btn !h-6 !w-6 p-0 text-danger hover:bg-red-500/10",
                    onClick: () => deleteBrowserWorkspace(workspace.id),
                    "aria-label": "Delete",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 10, "aria-hidden": true })
                  }
                )
              ] })
            ]
          },
          workspace.id
        )) })
      ] })
    }
  );
}
export {
  BrowserWorkspacesWidget
};
