import { e as createLucideIcon, f as createStore, g as createId, u as useStore, r as reactExports, j as jsxRuntimeExports, X, H as ArrowUp, J as ArrowDown, n as notify } from "./newtab.js";
import { W as WidgetFrame } from "./WidgetFrame.js";
import { P as Plus } from "./plus.js";
import { C as CircleCheckBig } from "./circlecheckbig.js";
import "./Menu.js";
import "./check.js";
const __iconNode = [
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
  ["path", { d: "M3 10h18", key: "8toen8" }]
];
const Calendar = createLucideIcon("calendar", __iconNode);
const initialState = {
  priorities: [],
  date: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10)
};
const dailyPlannerStore = createStore(initialState);
function ensureToday(state) {
  const today = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
  if (state.date === today) return state;
  return { ...state, date: today, priorities: [] };
}
function addDailyPriority(input) {
  const state = ensureToday(dailyPlannerStore.getState());
  const priority = {
    id: createId("dp"),
    taskId: input.taskId,
    title: input.title.trim(),
    done: false,
    order: state.priorities.length
  };
  dailyPlannerStore.setState((prev) => {
    const current = ensureToday(prev);
    return {
      ...current,
      priorities: [...current.priorities, priority]
    };
  });
  return priority;
}
function toggleDailyPriority(id) {
  dailyPlannerStore.setState((prev) => {
    const current = ensureToday(prev);
    return {
      ...current,
      priorities: current.priorities.map(
        (p) => p.id === id ? { ...p, done: !p.done } : p
      )
    };
  });
}
function removeDailyPriority(id) {
  dailyPlannerStore.setState((prev) => {
    const current = ensureToday(prev);
    return {
      ...current,
      priorities: current.priorities.filter((p) => p.id !== id)
    };
  });
}
function reorderDailyPriorities(ids) {
  dailyPlannerStore.setState((prev) => {
    const current = ensureToday(prev);
    const byId = new Map(current.priorities.map((p) => [p.id, p]));
    return {
      ...current,
      priorities: ids.map((id) => byId.get(id)).filter(Boolean)
    };
  });
}
function getPlannerDate() {
  return ensureToday(dailyPlannerStore.getState()).date;
}
function DailyPlannerWidget({ widgetChrome }) {
  const state = useStore(dailyPlannerStore, (state2) => state2);
  const date = useStore(dailyPlannerStore, getPlannerDate);
  const [draft, setDraft] = reactExports.useState("");
  const priorities = reactExports.useMemo(
    () => [...state.priorities].sort((a, b) => a.order - b.order),
    [state.priorities]
  );
  const addPriority = () => {
    if (!draft.trim()) return;
    addDailyPriority({ taskId: null, title: draft.trim() });
    setDraft("");
    notify.success("Priority added.");
  };
  const handleReorder = (fromIndex, toIndex) => {
    const next = [...priorities];
    const [moved] = next.splice(fromIndex, 1);
    next.splice(toIndex, 0, moved);
    reorderDailyPriorities(next.map((p) => p.id));
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    WidgetFrame,
    {
      id: "dailyPlanner",
      title: "Daily Planner",
      icon: Calendar,
      widgetChrome,
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex min-h-0 flex-1 flex-col gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] font-medium text-muted", children: new Date(date).toLocaleDateString(void 0, {
          weekday: "short",
          month: "short",
          day: "numeric"
        }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              className: "gf-input flex-1",
              value: draft,
              onChange: (e) => setDraft(e.target.value),
              placeholder: "Today's priority…",
              "aria-label": "Daily priority",
              onKeyDown: (e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  addPriority();
                }
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              className: "gf-btn gf-btn--primary !px-3",
              onClick: addPriority,
              disabled: !draft.trim(),
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 14, "aria-hidden": true })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-0 flex-1 overflow-y-auto gf-scroll space-y-1", children: priorities.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col items-center justify-center py-6 text-center text-muted", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "No priorities for today." }) }) : priorities.map((priority, index) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: `flex items-center gap-2 rounded-lg px-2.5 py-1.5 border border-line bg-white/[0.03] ${priority.done ? "bg-white/[0.05]" : ""}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  className: `gf-icon-btn !h-6 !w-6 p-0 ${priority.done ? "text-success" : "text-muted"}`,
                  onClick: () => toggleDailyPriority(priority.id),
                  "aria-label": priority.done ? "Mark incomplete" : "Mark done",
                  children: priority.done ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { size: 12, "aria-hidden": true }) : /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 10, "aria-hidden": true })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: `min-w-0 flex-1 truncate text-[12.5px] ${priority.done ? "line-through text-muted" : "text-fg"}`,
                  children: priority.title
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
                index !== 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    className: "gf-icon-btn !h-6 !w-6 p-0",
                    onClick: () => handleReorder(index, index - 1),
                    "aria-label": "Move up",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUp, { size: 10, "aria-hidden": true })
                  }
                ),
                index !== priorities.length - 1 && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    className: "gf-icon-btn !h-6 !w-6 p-0",
                    onClick: () => handleReorder(index, index + 1),
                    "aria-label": "Move down",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowDown, { size: 10, "aria-hidden": true })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    className: "gf-icon-btn !h-6 !w-6 p-0 text-danger hover:bg-red-500/10",
                    onClick: () => removeDailyPriority(priority.id),
                    "aria-label": "Remove",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 10, "aria-hidden": true })
                  }
                )
              ] })
            ]
          },
          priority.id
        )) })
      ] })
    }
  );
}
export {
  DailyPlannerWidget
};
