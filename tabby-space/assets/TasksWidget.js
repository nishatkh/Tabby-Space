import { e as createLucideIcon, u as useStore, P as tasksStore, r as reactExports, j as jsxRuntimeExports, d as SquareCheckBig, t as tasksActions, az as Pencil, n as notify, a7 as confirmAction } from "./newtab.js";
import { W as WidgetFrame, a as WidgetEmptyState } from "./WidgetFrame.js";
import { P as Plus } from "./plus.js";
import { T as Trash2 } from "./trash2.js";
import "./Menu.js";
import "./check.js";
const __iconNode = [
  ["path", { d: "M2 5h20", key: "1fs1ex" }],
  ["path", { d: "M6 12h12", key: "8npq4p" }],
  ["path", { d: "M9 19h6", key: "456am0" }]
];
const ListFilter = createLucideIcon("list-filter", __iconNode);
const selectTasks = (state) => state;
const FILTERS = [
  { id: "all", label: "All" },
  { id: "active", label: "Active" },
  { id: "completed", label: "Done" }
];
function TaskRow({ task, index, onRemove }) {
  const [editing, setEditing] = reactExports.useState(false);
  const [value, setValue] = reactExports.useState(task.text);
  const cancelledRef = reactExports.useRef(false);
  const checkboxId = `task-${task.id}`;
  const commit = () => {
    const next = value.trim();
    setEditing(false);
    if (next.length === 0 || next === task.text) {
      setValue(task.text);
      return;
    }
    tasksActions.update(task.id, next);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "group flex items-center gap-2 rounded-xl px-2 py-1.5 transition-colors hover:bg-[var(--gf-hover)]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "input",
      {
        id: checkboxId,
        type: "checkbox",
        className: "h-[15px] w-[15px] shrink-0",
        checked: task.done,
        onChange: (event) => tasksActions.setDone(task.id, event.target.checked)
      }
    ),
    editing ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      "input",
      {
        autoFocus: true,
        className: "gf-input !min-h-0 flex-1 !py-1 text-[13.5px]",
        value,
        "aria-label": "Edit task",
        onChange: (event) => setValue(event.target.value),
        onKeyDown: (event) => {
          if (event.key === "Enter") {
            event.preventDefault();
            commit();
          }
          if (event.key === "Escape") {
            event.preventDefault();
            cancelledRef.current = true;
            setValue(task.text);
            setEditing(false);
          }
        },
        onBlur: () => {
          if (cancelledRef.current) {
            cancelledRef.current = false;
            return;
          }
          commit();
        }
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
      "label",
      {
        htmlFor: checkboxId,
        className: `min-w-0 flex-1 cursor-pointer text-[13.5px] leading-snug break-words ${task.done ? "text-muted line-through" : ""}`,
        children: task.text
      }
    ),
    !editing ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "gf-reveal flex shrink-0 items-center gap-0.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          className: "gf-icon-btn !h-7 !w-7",
          "aria-label": `Edit task: ${task.text}`,
          onClick: () => {
            setValue(task.text);
            setEditing(true);
          },
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { size: 13, "aria-hidden": true })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          className: "gf-icon-btn !h-7 !w-7",
          "aria-label": `Delete task: ${task.text}`,
          onClick: () => onRemove(task, index),
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 13, "aria-hidden": true })
        }
      )
    ] }) : null
  ] });
}
function TasksWidget({ widgetChrome }) {
  const tasks = useStore(tasksStore, selectTasks);
  const [filter, setFilter] = reactExports.useState("all");
  const [draft, setDraft] = reactExports.useState("");
  const activeCount = tasks.reduce((total, task) => task.done ? total : total + 1, 0);
  const completedCount = tasks.length - activeCount;
  const visible = filter === "active" ? tasks.filter((task) => !task.done) : filter === "completed" ? tasks.filter((task) => task.done) : tasks;
  const addTask = (event) => {
    event.preventDefault();
    const text = draft.trim();
    if (text.length === 0) return;
    tasksActions.add(text);
    setDraft("");
  };
  const removeWithUndo = (task, index) => {
    tasksActions.remove(task.id);
    notify.info("Task removed.", {
      actionLabel: "Undo",
      duration: 7e3,
      action: () => {
        tasksStore.setState((previous) => {
          if (previous.some((item) => item.id === task.id)) return previous;
          const next = previous.slice();
          next.splice(Math.min(index, next.length), 0, task);
          return next;
        });
      }
    });
  };
  const clearCompleted = async () => {
    const confirmed = await confirmAction({
      title: "Clear completed tasks?",
      message: `${completedCount} completed ${completedCount === 1 ? "task" : "tasks"} will be deleted. This cannot be undone.`,
      confirmLabel: "Clear tasks",
      tone: "danger"
    });
    if (!confirmed) return;
    tasksActions.clearCompleted();
    notify.success("Completed tasks cleared.");
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(WidgetFrame, { id: "tasks", title: "Tasks", icon: SquareCheckBig, widgetChrome, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "gf-tasks-standard flex min-h-0 flex-1 flex-col", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { className: "flex gap-2", onSubmit: addTask, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "gf-visually-hidden", htmlFor: "gf-task-input", children: "New task" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          id: "gf-task-input",
          className: "gf-input gf-tasks-input",
          value: draft,
          maxLength: 500,
          placeholder: "Add a task and press Enter",
          autoComplete: "off",
          onChange: (event) => setDraft(event.target.value)
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "submit",
          className: "gf-btn gf-btn--primary !px-3",
          "aria-label": "Add task",
          disabled: draft.trim().length === 0,
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 16, "aria-hidden": true })
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "gf-tasks-filters mt-2 flex flex-wrap items-center gap-1.5", role: "group", "aria-label": "Filter tasks", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ListFilter, { size: 14, "aria-hidden": true, className: "mr-0.5 text-muted" }),
      FILTERS.map((option) => {
        const count = option.id === "all" ? tasks.length : option.id === "active" ? activeCount : completedCount;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            className: "gf-chip",
            "aria-pressed": filter === option.id,
            onClick: () => setFilter(option.id),
            children: [
              option.label,
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted", children: count })
            ]
          },
          option.id
        );
      })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 min-h-0 flex-1", children: visible.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      WidgetEmptyState,
      {
        icon: SquareCheckBig,
        message: tasks.length === 0 ? "No tasks yet" : filter === "active" ? "Nothing left to do" : "No completed tasks",
        hint: tasks.length === 0 ? "Type above to add your first task." : filter === "active" ? "Everything on your list is done." : "Completed tasks will appear here."
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "gf-scroll max-h-[170px] space-y-0.5 overflow-y-auto pr-1", children: visible.map((task, index) => /* @__PURE__ */ jsxRuntimeExports.jsx(TaskRow, { task, index, onRemove: removeWithUndo }, task.id)) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "gf-tasks-footer mt-2 border-t border-line/40 pt-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex items-center justify-between text-[11.5px] text-muted",
        role: "status",
        "aria-live": "polite",
        children: [
          tasks.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "No tasks yet" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gf-tabular font-semibold text-fg", children: activeCount }),
              " remaining"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": "true", className: "h-3 w-px bg-line" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gf-tabular font-semibold text-fg", children: completedCount }),
              " completed"
            ] })
          ] }),
          completedCount > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              className: "gf-btn gf-btn--ghost !min-h-0 !px-1.5 !py-0.5 !text-[11px]",
              onClick: () => void clearCompleted(),
              children: "Clear completed"
            }
          ) : null
        ]
      }
    ) })
  ] }) });
}
export {
  TasksWidget
};
