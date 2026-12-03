import { e as createLucideIcon, u as useStore, i as prefsStore, al as useNow, r as reactExports, j as jsxRuntimeExports, aK as Cloudy, ak as openSettings, aL as TriangleAlert, L as weatherActions, aM as resolveLocale, aN as RefreshCw } from "./newtab.js";
import { a as WidgetEmptyState, W as WidgetFrame } from "./WidgetFrame.js";
import { u as useWeather, M as MapPin, C as CloudSun } from "./useWeather.js";
import { d as describeWeather, f as formatTemp, g as getCurrentCoordinates } from "./weather.js";
import { C as CloudRain } from "./cloudrain.js";
import "./Menu.js";
import "./check.js";
const __iconNode$a = [
  ["path", { d: "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242", key: "1pljnt" }],
  ["path", { d: "M8 19v1", key: "1dk2by" }],
  ["path", { d: "M8 14v1", key: "84yxot" }],
  ["path", { d: "M16 19v1", key: "v220m7" }],
  ["path", { d: "M16 14v1", key: "g12gj6" }],
  ["path", { d: "M12 21v1", key: "q8vafk" }],
  ["path", { d: "M12 16v1", key: "1mx6rx" }]
];
const CloudDrizzle = createLucideIcon("cloud-drizzle", __iconNode$a);
const __iconNode$9 = [
  ["path", { d: "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242", key: "1pljnt" }],
  ["path", { d: "M16 17H7", key: "pygtm1" }],
  ["path", { d: "M17 21H9", key: "1u2q02" }]
];
const CloudFog = createLucideIcon("cloud-fog", __iconNode$9);
const __iconNode$8 = [
  ["path", { d: "M6 16.326A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 .5 8.973", key: "1cez44" }],
  ["path", { d: "m13 12-3 5h4l-3 5", key: "1t22er" }]
];
const CloudLightning = createLucideIcon("cloud-lightning", __iconNode$8);
const __iconNode$7 = [
  ["path", { d: "M13 16a3 3 0 0 1 0 6H7a5 5 0 1 1 4.9-6z", key: "ie2ih4" }],
  [
    "path",
    {
      d: "M18.376 14.512a6 6 0 0 0 3.461-4.127c.148-.625-.659-.97-1.248-.714a4 4 0 0 1-5.259-5.26c.255-.589-.09-1.395-.716-1.248a6 6 0 0 0-4.594 5.36",
      key: "zwnc1e"
    }
  ]
];
const CloudMoon = createLucideIcon("cloud-moon", __iconNode$7);
const __iconNode$6 = [
  ["path", { d: "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242", key: "1pljnt" }],
  ["path", { d: "M8 15h.01", key: "a7atzg" }],
  ["path", { d: "M8 19h.01", key: "puxtts" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }],
  ["path", { d: "M12 21h.01", key: "h35vbk" }],
  ["path", { d: "M16 15h.01", key: "rnfrdf" }],
  ["path", { d: "M16 19h.01", key: "1vcnzz" }]
];
const CloudSnow = createLucideIcon("cloud-snow", __iconNode$6);
const __iconNode$5 = [
  ["path", { d: "M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z", key: "p7xjir" }]
];
const Cloud = createLucideIcon("cloud", __iconNode$5);
const __iconNode$4 = [
  [
    "path",
    {
      d: "M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z",
      key: "1ptgy4"
    }
  ],
  [
    "path",
    {
      d: "M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97",
      key: "1sl1rz"
    }
  ]
];
const Droplets = createLucideIcon("droplets", __iconNode$4);
const __iconNode$3 = [
  [
    "path",
    {
      d: "M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401",
      key: "kfwtm"
    }
  ]
];
const Moon = createLucideIcon("moon", __iconNode$3);
const __iconNode$2 = [
  ["polygon", { points: "3 11 22 2 13 21 11 13 3 11", key: "1ltx0t" }]
];
const Navigation = createLucideIcon("navigation", __iconNode$2);
const __iconNode$1 = [
  ["circle", { cx: "12", cy: "12", r: "4", key: "4exip2" }],
  ["path", { d: "M12 2v2", key: "tus03m" }],
  ["path", { d: "M12 20v2", key: "1lh1kg" }],
  ["path", { d: "m4.93 4.93 1.41 1.41", key: "149t6j" }],
  ["path", { d: "m17.66 17.66 1.41 1.41", key: "ptbguv" }],
  ["path", { d: "M2 12h2", key: "1t8f8n" }],
  ["path", { d: "M20 12h2", key: "1q8mjw" }],
  ["path", { d: "m6.34 17.66-1.41 1.41", key: "1m8zz5" }],
  ["path", { d: "m19.07 4.93-1.41 1.41", key: "1shlcs" }]
];
const Sun = createLucideIcon("sun", __iconNode$1);
const __iconNode = [
  ["path", { d: "M12.8 19.6A2 2 0 1 0 14 16H2", key: "148xed" }],
  ["path", { d: "M17.5 8a2.5 2.5 0 1 1 2 4H2", key: "1u4tom" }],
  ["path", { d: "M9.8 4.4A2 2 0 1 1 11 8H2", key: "75valh" }]
];
const Wind = createLucideIcon("wind", __iconNode);
const ICONS = {
  sun: Sun,
  moon: Moon,
  "cloud-sun": CloudSun,
  "cloud-moon": CloudMoon,
  cloud: Cloud,
  fog: CloudFog,
  drizzle: CloudDrizzle,
  rain: CloudRain,
  sleet: CloudRain,
  snow: CloudSnow,
  thunder: CloudLightning
};
function relativeTime(from, now) {
  const minutes = Math.round(Math.max(0, now - from) / 6e4);
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours} h ago`;
  return `${Math.round(hours / 24)} d ago`;
}
function weekday(date, locale) {
  const parsed = /* @__PURE__ */ new Date(`${date}T12:00:00`);
  if (Number.isNaN(parsed.getTime())) return date;
  return new Intl.DateTimeFormat(resolveLocale(locale), { weekday: "short" }).format(parsed);
}
function WeatherWidget({ widgetChrome }) {
  const { settings, snapshot, status, error, isStale, refresh } = useWeather();
  const locale = useStore(prefsStore, (state) => state.locale);
  const now = useNow(6e4);
  const [locating, setLocating] = reactExports.useState(false);
  const [locationError, setLocationError] = reactExports.useState(null);
  const unit = settings.unit;
  const isConfigured = settings.enabled && settings.location !== null;
  const detectLocalWeather = async () => {
    setLocating(true);
    setLocationError(null);
    try {
      const coordinates = await getCurrentCoordinates();
      weatherActions.setLocation({
        name: "Current location",
        country: "",
        admin: "",
        latitude: coordinates.latitude,
        longitude: coordinates.longitude,
        timezone: ""
      });
      weatherActions.setEnabled(true);
    } catch (cause) {
      setLocationError(
        cause instanceof Error ? cause.message : "Could not determine your location."
      );
    } finally {
      setLocating(false);
    }
  };
  const actions = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        className: "gf-icon-btn",
        "aria-label": "See weather for my location",
        title: "See weather for my location",
        disabled: locating,
        onClick: () => void detectLocalWeather(),
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Navigation, { size: 16, "aria-hidden": true, className: locating ? "animate-pulse" : void 0 })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        className: "gf-icon-btn",
        "aria-label": "Refresh weather",
        title: "Refresh weather",
        disabled: !isConfigured || status === "loading",
        onClick: refresh,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          RefreshCw,
          {
            size: 16,
            "aria-hidden": true,
            className: status === "loading" ? "animate-spin" : void 0
          }
        )
      }
    )
  ] });
  const body = (() => {
    if (!settings.enabled) {
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "gf-weather-compact hidden flex-col items-center justify-center gap-1.5 p-1 text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Cloudy, { size: 18, "aria-hidden": true, className: "text-muted shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              className: "gf-btn gf-btn--primary !min-h-7 !px-2.5 !text-[11.5px]",
              disabled: locating,
              onClick: () => void detectLocalWeather(),
              children: locating ? "Locating…" : "See weather"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              className: "text-[11px] text-muted underline decoration-dotted hover:text-fg",
              onClick: () => openSettings("weather"),
              children: "Choose city"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "gf-weather-standard", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          WidgetEmptyState,
          {
            icon: Cloudy,
            message: "See your local weather",
            hint: locationError ?? "Click below to allow location access and show weather where you are.",
            action: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap justify-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  className: "gf-btn gf-btn--primary",
                  disabled: locating,
                  onClick: () => void detectLocalWeather(),
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Navigation, { size: 15, "aria-hidden": true }),
                    locating ? "Finding location…" : "See weather"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "gf-btn", onClick: () => openSettings("weather"), children: "Choose city" })
            ] })
          }
        ) })
      ] });
    }
    if (!settings.location) {
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "gf-weather-compact hidden flex-col items-center justify-center gap-1.5 p-1 text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { size: 18, "aria-hidden": true, className: "text-muted shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              className: "gf-btn gf-btn--primary !min-h-7 !px-2.5 !text-[11.5px]",
              disabled: locating,
              onClick: () => void detectLocalWeather(),
              children: locating ? "Locating…" : "See weather"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              className: "text-[11px] text-muted underline decoration-dotted hover:text-fg",
              onClick: () => openSettings("weather"),
              children: "Choose city"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "gf-weather-standard", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          WidgetEmptyState,
          {
            icon: MapPin,
            message: "Choose a location",
            hint: locationError ?? "Allow location access to see local weather, or choose a city in settings.",
            action: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap justify-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  className: "gf-btn gf-btn--primary",
                  disabled: locating,
                  onClick: () => void detectLocalWeather(),
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Navigation, { size: 15, "aria-hidden": true }),
                    locating ? "Finding location…" : "See weather"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "gf-btn", onClick: () => openSettings("weather"), children: "Choose city" })
            ] })
          }
        ) })
      ] });
    }
    if (!snapshot) {
      if (status === "error") {
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "gf-weather-compact hidden flex-col items-center justify-center gap-1.5 p-1 text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { size: 18, "aria-hidden": true, className: "text-warning shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] font-medium", children: "Unavailable" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                className: "gf-btn !min-h-7 !px-2.5 !text-[11.5px]",
                onClick: refresh,
                children: "Try again"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "gf-weather-standard flex flex-col items-center gap-2 rounded-2xl border border-dashed border-line px-4 py-7 text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { size: 20, "aria-hidden": true, className: "text-warning" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[13.5px] font-medium", children: "Weather is unavailable" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "max-w-[40ch] text-[12.5px] text-muted", children: error ?? "The weather service could not be reached." }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-1 flex gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "gf-btn", onClick: refresh, children: "Try again" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  className: "gf-btn gf-btn--ghost",
                  onClick: () => openSettings("weather"),
                  children: "Change location"
                }
              )
            ] })
          ] })
        ] });
      }
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3", "aria-busy": "true", "aria-live": "polite", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gf-visually-hidden", children: "Loading weather" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-14 w-14 animate-pulse rounded-2xl bg-[var(--gf-hover)]" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-6 w-20 animate-pulse rounded-md bg-[var(--gf-hover)]" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-3 w-28 animate-pulse rounded-md bg-[var(--gf-hover)]" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-12 animate-pulse rounded-xl bg-[var(--gf-hover)]" })
      ] });
    }
    const description = describeWeather(snapshot.code, snapshot.isDay);
    const Icon = ICONS[description.icon];
    const today = snapshot.days[0];
    const upcoming = snapshot.days.slice(1, 5);
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col h-full", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "gf-weather-compact hidden flex-col justify-between h-full p-1 text-left", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 text-[13px] font-semibold text-white", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gf-truncate max-w-[96px]", children: snapshot.locationName }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Navigation, { size: 11, className: "rotate-45 shrink-0 opacity-80" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "gf-tabular font-cehuwu text-[clamp(2.1rem,4vw,2.6rem)] font-light leading-none tracking-tight text-white my-1", children: formatTemp(snapshot.temperature, unit) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-0.5 text-left", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 text-[11.5px] font-medium text-white/90", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 13, className: "shrink-0 text-white" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gf-truncate", children: description.label })
          ] }),
          today ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "gf-tabular text-[10.5px] font-medium text-muted", children: [
            "H:",
            formatTemp(today.max, unit),
            " L:",
            formatTemp(today.min, unit)
          ] }) : null
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "gf-weather-standard flex flex-col gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "gf-weather-main flex items-start gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[rgb(var(--gf-accent-rgb)/0.16)]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 30, "aria-hidden": true, className: "text-accent" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "gf-tabular font-cehuwu gf-weather-temp text-[2.1rem] leading-none font-light", children: formatTemp(snapshot.temperature, unit) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-[13.5px] font-medium", children: description.label }),
            today ? /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "gf-tabular mt-0.5 text-[12px] text-muted", children: [
              "High ",
              formatTemp(today.max, unit),
              ", low ",
              formatTemp(today.min, unit)
            ] }) : null,
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-1 flex items-center gap-1 text-[12px] text-muted", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { size: 11, "aria-hidden": true, className: "shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gf-truncate", children: snapshot.locationName })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("dl", { className: "gf-weather-details grid grid-cols-3 gap-2 text-[12px]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-line px-2.5 py-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("dt", { className: "flex items-center gap-1 text-muted", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Sun, { size: 11, "aria-hidden": true }),
              "Feels like"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("dd", { className: "gf-tabular mt-0.5 font-medium", children: formatTemp(snapshot.apparent, unit) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-line px-2.5 py-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("dt", { className: "flex items-center gap-1 text-muted", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Droplets, { size: 11, "aria-hidden": true }),
              "Humidity"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("dd", { className: "gf-tabular mt-0.5 font-medium", children: [
              Math.round(snapshot.humidity),
              "%"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-line px-2.5 py-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("dt", { className: "flex items-center gap-1 text-muted", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Wind, { size: 11, "aria-hidden": true }),
              "Wind"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("dd", { className: "gf-tabular mt-0.5 font-medium", children: [
              Math.round(snapshot.windSpeed),
              " km/h"
            ] })
          ] })
        ] }),
        upcoming.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "gf-weather-forecast grid grid-cols-4 gap-1.5", children: upcoming.map((day) => {
          const dayDescription = describeWeather(day.code, true);
          const DayIcon = ICONS[dayDescription.icon];
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "li",
            {
              className: "flex flex-col items-center gap-1 rounded-xl border border-line px-1 py-2",
              title: dayDescription.label,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11.5px] font-medium text-muted", children: weekday(day.date, locale) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(DayIcon, { size: 16, "aria-hidden": true, className: "text-secondary" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "gf-tabular text-[11.5px]", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: formatTemp(day.max, unit) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted", children: [
                    " / ",
                    formatTemp(day.min, unit)
                  ] })
                ] })
              ]
            },
            day.date
          );
        }) }) : null,
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "flex flex-wrap items-center gap-x-2 text-[11.5px] text-muted", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            "Updated ",
            relativeTime(snapshot.fetchedAt, now.getTime())
          ] }),
          isStale ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-warning", children: "Refresh pending" }) : null,
          status === "error" ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-warning", children: "Could not refresh, showing saved data" }) : null,
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              className: "underline decoration-dotted hover:text-fg",
              onClick: () => openSettings("weather"),
              children: "Change"
            }
          )
        ] })
      ] })
    ] });
  })();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    WidgetFrame,
    {
      id: "weather",
      title: "Weather",
      icon: Cloudy,
      widgetChrome,
      actions,
      children: body
    }
  );
}
export {
  WeatherWidget
};
