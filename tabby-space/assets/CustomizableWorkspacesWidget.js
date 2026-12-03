import { e as createLucideIcon, f as createStore, g as createId, u as useStore, r as reactExports, j as jsxRuntimeExports, X, n as notify, E as layoutStore } from "./newtab.js";
import { W as WidgetFrame } from "./WidgetFrame.js";
import { P as PanelsTopLeft } from "./panelstopleft.js";
import { P as Play } from "./play.js";
import { T as Trash2 } from "./trash2.js";
import "./Menu.js";
import "./check.js";
const __iconNode = [
  [
    "path",
    {
      d: "M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",
      key: "1c8476"
    }
  ],
  ["path", { d: "M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7", key: "1ydtos" }],
  ["path", { d: "M7 3v4a1 1 0 0 0 1 1h7", key: "t51u73" }]
];
const Save = createLucideIcon("save", __iconNode);
const initialState = { workspaces: [] };
const customWorkspacesStore = createStore(initialState);
function createCustomWorkspace(input) {
  const now = Date.now();
  const workspace = {
    id: createId("cw"),
    name: input.name.trim(),
    layout: input.layout,
    createdAt: now
  };
  customWorkspacesStore.setState((previous) => ({
    ...previous,
    workspaces: [workspace, ...previous.workspaces]
  }));
  return workspace;
}
function applyCustomWorkspace(id) {
  const workspace = customWorkspacesStore.getState().workspaces.find((w) => w.id === id);
  if (!workspace) return null;
  return workspace.layout;
}
function updateCustomWorkspace(id, changes) {
  customWorkspacesStore.setState((previous) => ({
    ...previous,
    workspaces: previous.workspaces.map(
      (w) => w.id === id ? { ...w, ...changes } : w
    )
  }));
}
function deleteCustomWorkspace(id) {
  customWorkspacesStore.setState((previous) => ({
    ...previous,
    workspaces: previous.workspaces.filter((w) => w.id !== id)
  }));
}
function CustomizableWorkspacesWidget({
  widgetChrome
}) {
  const workspaces = useStore(customWorkspacesStore, (state) => state.workspaces);
  const [draftName, setDraftName] = reactExports.useState("");
  const [editingId, setEditingId] = reactExports.useState(null);
  const [editDraft, setEditDraft] = reactExports.useState(null);
  const visibleWorkspaces = reactExports.useMemo(
    () => [...workspaces].sort((a, b) => b.createdAt - a.createdAt),
    [workspaces]
  );
  const saveCurrentLayout = () => {
    if (!draftName.trim()) return;
    const currentLayout = layoutStore.getState();
    createCustomWorkspace({ name: draftName, layout: currentLayout });
    setDraftName("");
    notify.success(`Workspace "${draftName}" saved.`);
  };
  const applyWorkspace = (id) => {
    const layout = applyCustomWorkspace(id);
    if (!layout) return;
    layoutStore.setState({ widgets: layout.widgets });
    void layoutStore.flush();
    notify.success("Workspace applied.");
  };
  const startRename = (workspace) => {
    setEditingId(workspace.id);
    setEditDraft(workspace.name);
  };
  const saveRename = () => {
    if (!editingId || editDraft === null) return;
    updateCustomWorkspace(editingId, { name: editDraft.trim() });
    setEditingId(null);
    setEditDraft(null);
    notify.success("Workspace renamed.");
  };
  const cancelRename = () => {
    setEditingId(null);
    setEditDraft(null);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    WidgetFrame,
    {
      id: "customizableWorkspaces",
      title: "Workspaces",
      icon: PanelsTopLeft,
      widgetChrome,
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex min-h-0 flex-1 flex-col gap-2", children: [
        editingId ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              className: "gf-input w-full",
              value: editDraft ?? "",
              onChange: (e) => setEditDraft(e.target.value),
              placeholder: "Workspace name"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                className: "gf-btn gf-btn--primary !px-3",
                onClick: saveRename,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Save, { size: 14, "aria-hidden": true }),
                  " Save"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "gf-btn gf-btn--ghost !px-3", onClick: cancelRename, children: "Cancel" })
          ] })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              className: "gf-input flex-1",
              value: draftName,
              onChange: (e) => setDraftName(e.target.value),
              placeholder: "Workspace name",
              "aria-label": "Workspace name"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              className: "gf-btn gf-btn--primary !px-3",
              onClick: saveCurrentLayout,
              disabled: !draftName.trim(),
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Save, { size: 14, "aria-hidden": true })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-0 flex-1 overflow-y-auto gf-scroll space-y-1", children: visibleWorkspaces.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center justify-center py-6 text-center text-muted", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "No workspaces saved yet." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-[11px]", children: "Configure your dashboard, then save it as a workspace." })
        ] }) : visibleWorkspaces.map((workspace) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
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
                    onClick: () => applyWorkspace(workspace.id),
                    "aria-label": `Apply ${workspace.name}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { size: 12, "aria-hidden": true })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "min-w-0 flex-1 truncate text-[12.5px] font-medium text-fg",
                    children: workspace.name
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    className: "gf-icon-btn !h-6 !w-6 p-0",
                    onClick: () => startRename(workspace),
                    "aria-label": "Rename",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 10, "aria-hidden": true })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    className: "gf-icon-btn !h-6 !w-6 p-0 text-danger hover:bg-red-500/10",
                    onClick: () => deleteCustomWorkspace(workspace.id),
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
  CustomizableWorkspacesWidget
};
