import { al as useNow, r as reactExports, j as jsxRuntimeExports, ap as CalendarDays } from "./newtab.js";
import { W as WidgetFrame } from "./WidgetFrame.js";
import "./Menu.js";
import "./check.js";
function DateWidget({ widgetChrome }) {
  const now = useNow(6e4);
  const dayOfWeek = reactExports.useMemo(
    () => new Intl.DateTimeFormat("en-US", { weekday: "short" }).format(now).toUpperCase(),
    [now]
  );
  const monthName = reactExports.useMemo(
    () => new Intl.DateTimeFormat("en-US", { month: "short" }).format(now).toUpperCase(),
    [now]
  );
  const dayNumber = now.getDate();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(WidgetFrame, { id: "date", title: "Date", icon: CalendarDays, widgetChrome, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex h-full flex-col items-center justify-center text-center select-none", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-cehuwu text-[12px] font-bold tracking-wider text-rose-400", children: dayOfWeek }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-cehuwu text-[clamp(2.4rem,4.5vw,3rem)] font-bold leading-none tracking-tight text-white my-1", children: dayNumber }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-cehuwu text-[10.5px] font-semibold uppercase tracking-wider text-white/60", children: monthName })
  ] }) });
}
export {
  DateWidget
};
