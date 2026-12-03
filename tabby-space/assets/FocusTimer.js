import { e as createLucideIcon, f as createStore, g as createId, u as useStore, r as reactExports, n as notify, j as jsxRuntimeExports, aQ as Timer, X, ao as Clock } from "./newtab.js";
import { W as WidgetFrame } from "./WidgetFrame.js";
import { P as Play } from "./play.js";
import { P as Pause } from "./pause.js";
import "./Menu.js";
import "./check.js";
const __iconNode = [
  ["path", { d: "M13 21h8", key: "1jsn5i" }],
  [
    "path",
    {
      d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
      key: "1a8usu"
    }
  ]
];
const PenLine = createLucideIcon("pen-line", __iconNode);
const initialState = {
  sessions: [],
  activeSessionId: null,
  startedAt: null,
  plannedSeconds: 25 * 60,
  // 25 minutes default
  isPaused: false
};
const focusStore = createStore(initialState);
function startFocusSession(durationSeconds) {
  const now = Date.now();
  const session = {
    id: createId("focus"),
    startedAt: now,
    endedAt: null,
    durationSeconds,
    completedSeconds: 0,
    completed: false
  };
  focusStore.setState((previous) => ({
    ...previous,
    activeSessionId: session.id,
    startedAt: now,
    plannedSeconds: durationSeconds,
    isPaused: false,
    sessions: [...previous.sessions, session]
  }));
}
function togglePause() {
  focusStore.setState((previous) => ({
    ...previous,
    isPaused: !previous.isPaused
  }));
}
function stopFocusSession() {
  const state = focusStore.getState();
  if (!state.activeSessionId || !state.startedAt) return;
  const now = Date.now();
  const session = state.sessions.find((s) => s.id === state.activeSessionId);
  if (!session) return;
  const elapsed = Math.floor((now - state.startedAt) / 1e3);
  const completedSeconds = Math.min(session.completedSeconds + elapsed, session.durationSeconds);
  focusStore.setState((previous) => ({
    ...previous,
    activeSessionId: null,
    startedAt: null,
    isPaused: false,
    sessions: previous.sessions.map(
      (s) => s.id === state.activeSessionId ? { ...s, endedAt: now, completedSeconds, completed: completedSeconds >= s.durationSeconds } : s
    )
  }));
}
function completeFocusSession() {
  const state = focusStore.getState();
  if (!state.activeSessionId || !state.startedAt) return;
  const now = Date.now();
  focusStore.setState((previous) => ({
    ...previous,
    activeSessionId: null,
    startedAt: null,
    isPaused: false,
    sessions: previous.sessions.map(
      (s) => s.id === state.activeSessionId ? {
        ...s,
        endedAt: now,
        completedSeconds: s.durationSeconds,
        completed: true
      } : s
    )
  }));
}
function getElapsedSeconds() {
  const state = focusStore.getState();
  if (!state.startedAt) return 0;
  const now = Date.now();
  return Math.floor((now - state.startedAt) / 1e3);
}
function getTotalFocusSeconds() {
  return focusStore.getState().sessions.filter((s) => s.completed).reduce((total, s) => total + s.durationSeconds, 0);
}
function getSessionsToday() {
  const today = /* @__PURE__ */ new Date();
  today.setHours(0, 0, 0, 0);
  const todayStart = today.getTime();
  return focusStore.getState().sessions.filter((s) => s.completed && s.startedAt >= todayStart).length;
}
const PRESET_MINUTES = [5, 10, 15, 25, 30, 45, 60];
function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}
function FocusTimer({ widgetChrome }) {
  const state = useStore(focusStore, (state2) => state2);
  const [, setTick] = reactExports.useState(0);
  const [editingTime, setEditingTime] = reactExports.useState(false);
  const [customMinutes, setCustomMinutes] = reactExports.useState("");
  const remaining = Math.max(
    0,
    state.plannedSeconds - (state.startedAt ? getElapsedSeconds() : 0) - state.sessions.reduce(
      (total, s) => s.id === state.activeSessionId ? total + s.completedSeconds : total,
      0
    )
  );
  const isRunning = state.activeSessionId !== null && !state.isPaused;
  reactExports.useEffect(() => {
    if (!isRunning) return;
    let timeoutId;
    const schedule = () => {
      timeoutId = setTimeout(() => {
        if (!document.hidden) setTick((t) => t + 1);
        schedule();
      }, 1e3);
    };
    schedule();
    const onVisibilityChange = () => {
      if (!document.hidden) setTick((t) => t + 1);
    };
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      if (timeoutId !== void 0) clearTimeout(timeoutId);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [isRunning]);
  const handleStart = reactExports.useCallback(() => {
    if (state.activeSessionId) {
      togglePause();
      return;
    }
    startFocusSession(state.plannedSeconds);
  }, [state.activeSessionId, state.plannedSeconds, togglePause, startFocusSession]);
  const handleStop = reactExports.useCallback(() => {
    stopFocusSession();
  }, [stopFocusSession]);
  const handleComplete = reactExports.useCallback(() => {
    completeFocusSession();
    notify.success("Focus session completed.");
  }, [completeFocusSession]);
  const setDuration = reactExports.useCallback((minutes) => {
    focusStore.setState((prev) => ({ ...prev, plannedSeconds: minutes * 60 }));
    setEditingTime(false);
  }, []);
  const totalFocus = getTotalFocusSeconds();
  const todaySessions = getSessionsToday();
  const progress = state.plannedSeconds > 0 ? Math.max(0, Math.min(100, (1 - remaining / state.plannedSeconds) * 100)) : 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(WidgetFrame, { id: "focus", title: "Focus", icon: Timer, widgetChrome, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex min-h-0 flex-1 flex-col items-center justify-center gap-2", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex items-center justify-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { className: "w-24 h-24", viewBox: "0 0 100 100", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "circle",
          {
            cx: "50",
            cy: "50",
            r: "42",
            fill: "none",
            stroke: "rgb(var(--gf-line))",
            strokeWidth: "6",
            strokeLinecap: "round"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "circle",
          {
            cx: "50",
            cy: "50",
            r: "42",
            fill: "none",
            stroke: "var(--gf-accent)",
            strokeWidth: "6",
            strokeLinecap: "round",
            strokeDasharray: "264",
            strokeDashoffset: `${264 * (1 - progress / 100)}`,
            transform: "rotate(-90 50 50)",
            className: "transition-all duration-1000 ease-out"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 flex flex-col items-center justify-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "tabular-nums text-[34px] font-bold text-fg", children: formatTime(remaining) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted mt-0.5", children: isRunning ? "In progress" : "Ready" })
      ] })
    ] }),
    !isRunning && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-1", children: editingTime ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          type: "number",
          min: "1",
          max: "1440",
          value: customMinutes,
          onChange: (e) => setCustomMinutes(e.target.value),
          className: "w-[44px] text-[11px] text-center border border-line rounded px-1 py-0.5 text-fg focus:outline-none focus:border-accent",
          placeholder: "Min"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          className: "gf-btn gf-btn--primary !px-2 !py-0.5 text-[10px]",
          onClick: () => {
            const m = parseInt(customMinutes, 10);
            if (m && m > 0) setDuration(m);
          },
          disabled: !customMinutes || parseInt(customMinutes, 10) <= 0,
          children: "Set"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          className: "gf-btn gf-btn--ghost !px-2 !py-0.5 text-[10px]",
          onClick: () => setEditingTime(false),
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 10, "aria-hidden": true })
        }
      )
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[10px] text-muted", children: [
        Math.floor(state.plannedSeconds / 60),
        " min"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          className: "gf-btn gf-btn--ghost !px-1.5 !py-0.5 text-[10px]",
          onClick: () => setEditingTime(true),
          "aria-label": "Edit focus duration",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(PenLine, { size: 10, "aria-hidden": true })
        }
      )
    ] }) }),
    editingTime && !isRunning && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-0.5 mt-1", children: PRESET_MINUTES.map((m) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        onClick: () => setDuration(m),
        className: "gf-btn gf-btn--ghost !px-1.5 !py-0.5 text-[10px] rounded-md",
        children: m
      },
      m
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
      !isRunning ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          className: "gf-btn gf-btn--primary !px-2 !py-0.5 text-[10px]",
          onClick: handleStart,
          "aria-label": "Start focus session",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { size: 12, "aria-hidden": true }),
            " Start"
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            className: "gf-btn gf-btn--ghost !px-1 !py-0.5 text-[10px]",
            onClick: togglePause,
            "aria-label": state.isPaused ? "Resume" : "Pause",
            children: state.isPaused ? /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { size: 12, "aria-hidden": true }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Pause, { size: 12, "aria-hidden": true })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            className: "gf-btn gf-btn--ghost !px-1 !py-0.5 text-[10px] text-danger",
            onClick: handleStop,
            "aria-label": "Stop session",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 10, "aria-hidden": true })
          }
        )
      ] }),
      isRunning && remaining > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          className: "gf-btn gf-btn--ghost !px-1 !py-0.5 text-[10px] text-success",
          onClick: handleComplete,
          "aria-label": "Complete early",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 10, "aria-hidden": true })
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-1 flex flex-col items-center gap-0.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-[10px] text-muted", children: [
        todaySessions,
        " session",
        todaySessions === 1 ? "" : "s",
        " today"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "gf-tabular text-[11px] font-semibold text-fg", children: [
        Math.floor(totalFocus / 60),
        " min total focus"
      ] })
    ] })
  ] }) });
}
export {
  FocusTimer
};
