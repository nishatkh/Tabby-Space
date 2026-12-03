import { u as useStore, i as prefsStore, al as useNow, am as formatClock, an as splitClock, r as reactExports, j as jsxRuntimeExports, ao as Clock } from "./newtab.js";
import { W as WidgetFrame } from "./WidgetFrame.js";
import "./Menu.js";
import "./check.js";
const selectPrefs = (state) => state;
function ClockWidget({ widgetChrome }) {
  const prefs = useStore(prefsStore, selectPrefs);
  const now = useNow(1e3);
  const raw = formatClock(now, {
    format: prefs.clockFormat,
    showSeconds: prefs.showSeconds,
    locale: prefs.locale
  });
  const { time, period } = splitClock(raw);
  const dayOfWeek = reactExports.useMemo(
    () => new Intl.DateTimeFormat("en-US", { weekday: "short" }).format(now),
    [now]
  );
  const month = reactExports.useMemo(
    () => new Intl.DateTimeFormat("en-US", { month: "short" }).format(now),
    [now]
  );
  const dayNumber = now.getDate();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(WidgetFrame, { id: "clock", title: "Clock", icon: Clock, widgetChrome, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex h-full flex-col items-center justify-center gap-1", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-cehuwu text-[clamp(2rem,4vw,2.75rem)] font-bold tabular-nums tracking-tight text-white leading-none", children: time }),
    period ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-cehuwu text-[10px] font-medium uppercase tracking-wider text-white/60", children: period }) : null,
    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-cehuwu text-[10px] font-medium tracking-wider text-white/50", children: [
      dayOfWeek,
      ", ",
      month,
      " ",
      dayNumber
    ] })
  ] }) });
}
export {
  ClockWidget
};
