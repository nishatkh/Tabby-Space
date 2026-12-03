import { e as createLucideIcon, j as jsxRuntimeExports, r as reactExports, u as useStore, i as prefsStore, k as isValidSearchTemplate, l as prefsActions, q as SEARCH_PROVIDERS, C as CUSTOM_PROVIDER_ID, v as isRemoteImageUrl, W as WALLPAPER_PRESETS, w as ACCENTS, x as prepareWallpaperFile, g as createId, y as putWallpaperBlob, n as notify, z as WallpaperError, B as prepareVideoFile, D as putVideoBlob, V as VideoError, E as layoutStore, F as WIDGETS, G as layoutActions, H as ArrowUp, I as moveWidgetInLayout, J as ArrowDown, K as WIDGET_SIZES, R as RotateCcw, L as weatherActions, S as Search, M as SCHEMA_VERSION, N as weatherSettingsStore, O as notesStore, P as tasksStore, Q as bookmarksStore, T as weatherCacheStore, U as getWallpaperBlob, Y as flushAllStores, Z as asNumber, _ as sanitizeWeatherSettings, $ as sanitizeLayout, a0 as sanitizeNotes, a1 as sanitizeTasks, a2 as sanitizeBookmarks, a3 as sanitizePreferences, a4 as asString, a5 as asRecord, a6 as storageUsageBytes, a7 as confirmAction, a8 as resetContent, a9 as resetSettings, aa as eraseAllData, ab as uiStore, ac as LayoutGrid, ad as closeSettings, ae as withAlpha, af as openSettingsWheel, ag as ArrowLeft, X, ah as hexToRgb } from "./newtab.js";
import { C as Check } from "./check.js";
import { T as Trash2 } from "./trash2.js";
import { u as useWeather, M as MapPin, C as CloudSun } from "./useWeather.js";
import { s as searchLocations, g as getCurrentCoordinates } from "./weather.js";
import { A as AnimatePresence, m as motion } from "./proxy.js";
const __iconNode$a = [
  [
    "path",
    {
      d: "m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",
      key: "9ktpf1"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]
];
const Compass = createLucideIcon("compass", __iconNode$a);
const __iconNode$9 = [
  ["ellipse", { cx: "12", cy: "5", rx: "9", ry: "3", key: "msslwz" }],
  ["path", { d: "M3 5V19A9 3 0 0 0 21 19V5", key: "1wlel7" }],
  ["path", { d: "M3 12A9 3 0 0 0 21 12", key: "mv7ke4" }]
];
const Database = createLucideIcon("database", __iconNode$9);
const __iconNode$8 = [
  ["path", { d: "M12 15V3", key: "m9g1x1" }],
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
  ["path", { d: "m7 10 5 5 5-5", key: "brsn70" }]
];
const Download = createLucideIcon("download", __iconNode$8);
const __iconNode$7 = [
  ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M9 15h6", key: "cctwl0" }],
  ["path", { d: "M12 18v-6", key: "17g6i2" }]
];
const FilePlus = createLucideIcon("file-plus", __iconNode$7);
const __iconNode$6 = [
  ["path", { d: "M16 5h6", key: "1vod17" }],
  ["path", { d: "M19 2v6", key: "4bpg5p" }],
  ["path", { d: "M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5", key: "1ue2ih" }],
  ["path", { d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21", key: "1xmnt7" }],
  ["circle", { cx: "9", cy: "9", r: "2", key: "af1f0g" }]
];
const ImagePlus = createLucideIcon("image-plus", __iconNode$6);
const __iconNode$5 = [
  ["line", { x1: "2", x2: "5", y1: "12", y2: "12", key: "bvdh0s" }],
  ["line", { x1: "19", x2: "22", y1: "12", y2: "12", key: "1tbv5k" }],
  ["line", { x1: "12", x2: "12", y1: "2", y2: "5", key: "11lu5j" }],
  ["line", { x1: "12", x2: "12", y1: "19", y2: "22", key: "x3vr5v" }],
  ["circle", { cx: "12", cy: "12", r: "7", key: "fim9np" }],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
];
const LocateFixed = createLucideIcon("locate-fixed", __iconNode$5);
const __iconNode$4 = [
  [
    "path",
    {
      d: "M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z",
      key: "e79jfc"
    }
  ],
  ["circle", { cx: "13.5", cy: "6.5", r: ".5", fill: "currentColor", key: "1okk4w" }],
  ["circle", { cx: "17.5", cy: "10.5", r: ".5", fill: "currentColor", key: "f64h9f" }],
  ["circle", { cx: "6.5", cy: "12.5", r: ".5", fill: "currentColor", key: "qy21gx" }],
  ["circle", { cx: "8.5", cy: "7.5", r: ".5", fill: "currentColor", key: "fotxhn" }]
];
const Palette = createLucideIcon("palette", __iconNode$4);
const __iconNode$3 = [
  ["path", { d: "M14 17H5", key: "gfn3mx" }],
  ["path", { d: "M19 7h-9", key: "6i9tg" }],
  ["circle", { cx: "17", cy: "17", r: "3", key: "18b49y" }],
  ["circle", { cx: "7", cy: "7", r: "3", key: "dfmy0x" }]
];
const Settings2 = createLucideIcon("settings-2", __iconNode$3);
const __iconNode$2 = [
  ["path", { d: "M10 5H3", key: "1qgfaw" }],
  ["path", { d: "M12 19H3", key: "yhmn1j" }],
  ["path", { d: "M14 3v4", key: "1sua03" }],
  ["path", { d: "M16 17v4", key: "1q0r14" }],
  ["path", { d: "M21 12h-9", key: "1o4lsq" }],
  ["path", { d: "M21 19h-5", key: "1rlt1p" }],
  ["path", { d: "M21 5h-7", key: "1oszz2" }],
  ["path", { d: "M8 10v4", key: "tgpxqk" }],
  ["path", { d: "M8 12H3", key: "a7s4jb" }]
];
const SlidersHorizontal = createLucideIcon("sliders-horizontal", __iconNode$2);
const __iconNode$1 = [
  ["path", { d: "M12 3v12", key: "1x0j5s" }],
  ["path", { d: "m17 8-5-5-5 5", key: "7q97r8" }],
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }]
];
const Upload = createLucideIcon("upload", __iconNode$1);
const __iconNode = [
  [
    "path",
    {
      d: "m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5",
      key: "ftymec"
    }
  ],
  ["rect", { x: "2", y: "6", width: "14", height: "12", rx: "2", key: "158x01" }]
];
const Video = createLucideIcon("video", __iconNode);
function SettingsRow({ label, description, htmlFor, children, stacked }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: stacked ? "flex flex-col gap-2.5 py-3.5" : "flex flex-wrap items-center justify-between gap-3 py-3.5",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
          htmlFor ? /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor, className: "block text-[13.5px] font-semibold", children: label }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block text-[13.5px] font-semibold", children: label }),
          description ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-0.5 max-w-[52ch] text-[12.5px] leading-relaxed text-muted", children: description }) : null
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: stacked ? "w-full" : "shrink-0", children })
      ]
    }
  );
}
function Toggle({ checked, onChange, label, id }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "button",
    {
      type: "button",
      id,
      role: "switch",
      "aria-checked": checked,
      "aria-label": label,
      className: "gf-switch",
      onClick: () => onChange(!checked)
    }
  );
}
function Segmented({
  label,
  value,
  options,
  onChange
}) {
  const name = reactExports.useId();
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "gf-seg", role: "radiogroup", "aria-label": label, children: options.map((option) => /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "gf-seg__option", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "input",
      {
        type: "radio",
        name,
        value: option.value,
        checked: value === option.value,
        onChange: () => onChange(option.value)
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: option.label })
  ] }, option.value)) });
}
function Slider({ label, value, min, max, step = 1, format, onChange }) {
  const id = reactExports.useId();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex w-full items-center gap-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "input",
      {
        id,
        type: "range",
        className: "gf-range flex-1",
        min,
        max,
        step,
        value,
        "aria-label": label,
        onChange: (event) => onChange(Number(event.target.value))
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gf-tabular w-[52px] shrink-0 text-right text-[12.5px] text-secondary", children: format(value) })
  ] });
}
function SectionHeading({ children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-7 mb-1.5 border-t border-line pt-4 text-[12.5px] font-semibold text-secondary first:mt-0 first:border-t-0 first:pt-0", children });
}
function Divider() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("hr", { className: "my-1 border-line" });
}
const selectPrefs$1 = (state) => state;
const LOCALES = [
  { value: "auto", label: "Automatic (browser language)" },
  { value: "en-US", label: "English (United States)" },
  { value: "en-GB", label: "English (United Kingdom)" },
  { value: "de-DE", label: "Deutsch" },
  { value: "fr-FR", label: "Français" },
  { value: "es-ES", label: "Español" },
  { value: "it-IT", label: "Italiano" },
  { value: "pt-BR", label: "Português (Brasil)" },
  { value: "nl-NL", label: "Nederlands" },
  { value: "ja-JP", label: "日本語" },
  { value: "ko-KR", label: "한국어" },
  { value: "zh-CN", label: "中文（简体）" }
];
function GeneralSection() {
  const prefs = useStore(prefsStore, selectPrefs$1);
  const nameId = reactExports.useId();
  const localeId = reactExports.useId();
  const providerId = reactExports.useId();
  const templateId = reactExports.useId();
  const templateErrorId = reactExports.useId();
  const templateValid = isValidSearchTemplate(prefs.customSearchTemplate);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col px-5 pb-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeading, { children: "Your name" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SettingsRow,
      {
        label: "Display name",
        description: "Used in the greeting. Leave empty for a plain time-of-day greeting.",
        htmlFor: nameId,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            id: nameId,
            className: "gf-input w-[240px] max-w-full",
            value: prefs.displayName,
            maxLength: 48,
            placeholder: "Your name",
            onChange: (event) => prefsActions.update({ displayName: event.target.value })
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsRow, { label: "Show greeting", description: "Hide it for a cleaner, clock-only header.", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      Toggle,
      {
        label: "Show greeting",
        checked: prefs.greetingEnabled,
        onChange: (greetingEnabled) => prefsActions.update({ greetingEnabled })
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Divider, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeading, { children: "Clock and date" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsRow, { label: "Time format", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      Segmented,
      {
        label: "Time format",
        value: prefs.clockFormat,
        options: [
          { value: "24h", label: "24-hour" },
          { value: "12h", label: "12-hour" }
        ],
        onChange: (clockFormat) => prefsActions.update({ clockFormat })
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsRow, { label: "Clock style", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      Segmented,
      {
        label: "Clock style",
        value: prefs.clockStyle,
        options: [
          { value: "digital", label: "Digital" },
          { value: "analog", label: "Analog" }
        ],
        onChange: (clockStyle) => prefsActions.update({ clockStyle })
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsRow, { label: "Show seconds", description: "The clock ticks every second when enabled.", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      Toggle,
      {
        label: "Show seconds",
        checked: prefs.showSeconds,
        onChange: (showSeconds) => prefsActions.update({ showSeconds })
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SettingsRow,
      {
        label: "Language and date format",
        description: "Controls how the clock and date are written.",
        htmlFor: localeId,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "select",
          {
            id: localeId,
            className: "gf-input w-[240px] max-w-full",
            value: prefs.locale,
            onChange: (event) => prefsActions.update({ locale: event.target.value }),
            children: LOCALES.map((locale) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: locale.value, children: locale.label }, locale.value))
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Divider, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeading, { children: "Search" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsRow, { label: "Search provider", description: "Used by the search bar.", htmlFor: providerId, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "select",
      {
        id: providerId,
        className: "gf-input w-[240px] max-w-full",
        value: prefs.searchProvider,
        onChange: (event) => prefsActions.update({ searchProvider: event.target.value }),
        children: [
          SEARCH_PROVIDERS.map((provider) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: provider.id, children: provider.name }, provider.id)),
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: CUSTOM_PROVIDER_ID, children: "Custom address" })
        ]
      }
    ) }),
    prefs.searchProvider === CUSTOM_PROVIDER_ID ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      SettingsRow,
      {
        label: "Custom search address",
        description: "Replace the search term with {query}. Only https addresses are accepted.",
        htmlFor: templateId,
        stacked: true,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              id: templateId,
              className: "gf-input",
              value: prefs.customSearchTemplate,
              maxLength: 512,
              spellCheck: false,
              "aria-invalid": !templateValid,
              "aria-describedby": templateValid ? void 0 : templateErrorId,
              placeholder: "https://example.com/search?q={query}",
              onChange: (event) => prefsActions.update({ customSearchTemplate: event.target.value })
            }
          ),
          !templateValid ? /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { id: templateErrorId, role: "alert", className: "mt-1.5 text-[12.5px] text-danger", children: [
            "This address needs an https:// prefix and a ",
            "{query}",
            " placeholder."
          ] }) : null
        ]
      }
    ) : null,
    /* @__PURE__ */ jsxRuntimeExports.jsx(Divider, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeading, { children: "Shortcuts" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SettingsRow,
      {
        label: "Open shortcuts in a new tab",
        description: "Off: a shortcut replaces this page. On: opens in a new tab.",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Toggle,
          {
            label: "Open shortcuts in a new tab",
            checked: prefs.openLinksInNewTab,
            onChange: (openLinksInNewTab) => prefsActions.update({ openLinksInNewTab })
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SettingsRow,
      {
        label: "Show site favicons",
        description: "Icons come from Chrome's local cache. Nothing is sent to the network.",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Toggle,
          {
            label: "Show site favicons",
            checked: prefs.showFavicons,
            onChange: (showFavicons) => prefsActions.update({ showFavicons })
          }
        )
      }
    )
  ] });
}
const selectPrefs = (state) => state;
const POSITIONS = [
  { value: "center", label: "Center" },
  { value: "top", label: "Top" },
  { value: "bottom", label: "Bottom" }
];
function AccentPicker() {
  const accent = useStore(prefsStore, (state) => state.accent);
  const name = reactExports.useId();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("fieldset", { className: "m-0 flex flex-wrap gap-2 border-0 p-0", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("legend", { className: "gf-visually-hidden", children: "Accent colour" }),
    ACCENTS.map((option) => /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "gf-swatch", title: option.name, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          type: "radio",
          name,
          value: option.id,
          checked: accent === option.id,
          "aria-label": option.name,
          onChange: () => prefsActions.update({ accent: option.id })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gf-swatch__dot", style: { backgroundColor: option.color }, children: accent === option.id ? /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { size: 14, "aria-hidden": true, style: { color: option.onColor } }) : null })
    ] }, option.id))
  ] });
}
function AppearanceSection() {
  const prefs = useStore(prefsStore, selectPrefs);
  const wallpaper = prefs.wallpaper;
  const [uploadError, setUploadError] = reactExports.useState(null);
  const [uploading, setUploading] = reactExports.useState(false);
  const [urlDraft, setUrlDraft] = reactExports.useState(wallpaper.url);
  const [videoError, setVideoError] = reactExports.useState(null);
  const [videoUploading, setVideoUploading] = reactExports.useState(false);
  const [videoUrlDraft, setVideoUrlDraft] = reactExports.useState(wallpaper.url);
  const fileRef = reactExports.useRef(null);
  const videoFileRef = reactExports.useRef(null);
  const urlId = reactExports.useId();
  const urlErrorId = reactExports.useId();
  const fileInputId = reactExports.useId();
  const videoUrlId = reactExports.useId();
  const videoUrlErrorId = reactExports.useId();
  const videoFileInputId = reactExports.useId();
  reactExports.useEffect(() => {
    setUrlDraft(wallpaper.url);
  }, [wallpaper.url]);
  reactExports.useEffect(() => {
    setVideoUrlDraft(wallpaper.url);
  }, [wallpaper.url]);
  const handleFile = async (file) => {
    if (!file) return;
    setUploadError(null);
    setUploading(true);
    try {
      const prepared = await prepareWallpaperFile(file);
      const assetId = createId("wp");
      await putWallpaperBlob(assetId, prepared.blob);
      prefsActions.setWallpaper({ source: "upload", assetId });
      notify.success("Background updated.");
    } catch (cause) {
      setUploadError(
        cause instanceof WallpaperError ? cause.message : "That image could not be processed. Try a JPG or PNG."
      );
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  };
  const handleVideoFile = async (file) => {
    if (!file) return;
    setVideoError(null);
    setVideoUploading(true);
    try {
      const blob = await prepareVideoFile(file);
      const assetId = createId("vd");
      await putVideoBlob(assetId, blob);
      prefsActions.setWallpaper({ source: "video", assetId });
      notify.success("Live background updated.");
    } catch (cause) {
      setVideoError(
        cause instanceof VideoError ? cause.message : "That video could not be processed. Try an MP4 or WebM."
      );
    } finally {
      setVideoUploading(false);
      if (videoFileRef.current) videoFileRef.current.value = "";
    }
  };
  const urlValid = isRemoteImageUrl(urlDraft);
  const videoUrlValid = videoUrlDraft.length > 0;
  const isImageSource = wallpaper.source === "upload" || wallpaper.source === "url";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col px-5 pb-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeading, { children: "Appearance" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsRow, { label: "Accent colour", description: "Used sparingly for focus, selection and primary actions.", stacked: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(AccentPicker, {}) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Divider, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeading, { children: "Background" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsRow, { label: "Source", stacked: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      Segmented,
      {
        label: "Background source",
        value: wallpaper.source,
        options: [
          { value: "preset", label: "Presets" },
          { value: "upload", label: "Image" },
          { value: "url", label: "Image link" },
          { value: "video", label: "Video / live" },
          { value: "none", label: "None" }
        ],
        onChange: (source) => {
          setUploadError(null);
          setVideoError(null);
          prefsActions.setWallpaper({ source });
        }
      }
    ) }),
    wallpaper.source === "preset" ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-2 pt-1 sm:grid-cols-4", children: WALLPAPER_PRESETS.map((preset) => {
      const selected = wallpaper.presetId === preset.id;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          "aria-pressed": selected,
          "aria-label": `${preset.name} background`,
          className: "relative h-[62px] overflow-hidden rounded-xl border transition",
          style: {
            backgroundImage: preset.css,
            borderColor: selected ? "rgb(var(--gf-accent-rgb) / 0.9)" : "var(--gf-line)"
          },
          onClick: () => prefsActions.setWallpaper({
            presetId: preset.id,
            overlayOpacity: preset.suggestedOverlay
          }),
          children: [
            selected ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute top-1.5 right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-accent-fg", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { size: 12, "aria-hidden": true }) }) : null,
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute inset-x-0 bottom-0 bg-[rgb(0_0_0/0.4)] px-2 py-0.5 text-left text-[11px] font-medium text-white", children: preset.name })
          ]
        },
        preset.id
      );
    }) }) : null,
    wallpaper.source === "upload" ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2 pt-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            id: fileInputId,
            ref: fileRef,
            type: "file",
            accept: "image/png,image/jpeg,image/webp,image/avif,image/gif",
            className: "gf-visually-hidden",
            onChange: (event) => void handleFile(event.target.files?.[0])
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { htmlFor: fileInputId, className: "gf-btn cursor-pointer", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { size: 15, "aria-hidden": true }),
          wallpaper.assetId ? "Replace image" : "Choose image"
        ] }),
        wallpaper.assetId ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            className: "gf-btn",
            onClick: () => prefsActions.setWallpaper({ source: "preset", assetId: "" }),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 15, "aria-hidden": true }),
              "Remove"
            ]
          }
        ) : null,
        uploading ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[12.5px] text-muted", children: "Processing…" }) : null
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[12.5px] text-muted", children: "Stored on this device only (IndexedDB), downscaled to 2560 px and re-encoded to WebP. Maximum 25 MB." }),
      uploadError ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { role: "alert", className: "text-[12.5px] text-danger", children: uploadError }) : null
    ] }) : null,
    wallpaper.source === "url" ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5 pt-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: urlId, className: "text-[12.5px] font-semibold", children: "Image address" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            id: urlId,
            className: "gf-input flex-1",
            value: urlDraft,
            spellCheck: false,
            placeholder: "https://example.com/photo.jpg",
            "aria-invalid": urlDraft.length > 0 && !urlValid,
            "aria-describedby": urlDraft.length > 0 && !urlValid ? urlErrorId : void 0,
            onChange: (event) => setUrlDraft(event.target.value)
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            className: "gf-btn gf-btn--primary",
            disabled: !urlValid,
            onClick: () => prefsActions.setWallpaper({ url: urlDraft.trim() }),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ImagePlus, { size: 15, "aria-hidden": true }),
              "Use image"
            ]
          }
        )
      ] }),
      urlDraft.length > 0 && !urlValid ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { id: urlErrorId, role: "alert", className: "text-[12.5px] text-danger", children: "Enter a full https:// image address." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[12.5px] text-muted", children: "The image is loaded directly by your browser. Nothing is uploaded anywhere." })
    ] }) : null,
    wallpaper.source === "video" ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2 pt-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            id: videoFileInputId,
            ref: videoFileRef,
            type: "file",
            accept: "video/mp4,video/webm,video/ogg",
            className: "gf-visually-hidden",
            onChange: (event) => void handleVideoFile(event.target.files?.[0])
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { htmlFor: videoFileInputId, className: "gf-btn cursor-pointer", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(FilePlus, { size: 15, "aria-hidden": true }),
          wallpaper.assetId ? "Replace video" : "Choose video"
        ] }),
        wallpaper.assetId ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            className: "gf-btn",
            onClick: () => prefsActions.setWallpaper({ source: "preset", assetId: "" }),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 15, "aria-hidden": true }),
              "Remove"
            ]
          }
        ) : null,
        videoUploading ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[12.5px] text-muted", children: "Processing…" }) : null
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[12.5px] text-muted", children: "Stored on this device only (IndexedDB). Video plays muted, looped and inline. Maximum 200 MB." }),
      videoError ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { role: "alert", className: "text-[12.5px] text-danger", children: videoError }) : null,
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5 pt-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: videoUrlId, className: "text-[12.5px] font-semibold", children: "Video address" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              id: videoUrlId,
              className: "gf-input flex-1",
              value: videoUrlDraft,
              spellCheck: false,
              placeholder: "https://example.com/background.mp4",
              "aria-invalid": videoUrlDraft.length > 0 && !videoUrlValid,
              "aria-describedby": videoUrlDraft.length > 0 && !videoUrlValid ? videoUrlErrorId : void 0,
              onChange: (event) => setVideoUrlDraft(event.target.value)
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              className: "gf-btn gf-btn--primary",
              disabled: !videoUrlValid,
              onClick: () => prefsActions.setWallpaper({ source: "video", url: videoUrlDraft.trim() }),
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Video, { size: 15, "aria-hidden": true }),
                "Use video"
              ]
            }
          )
        ] }),
        videoUrlDraft.length > 0 && !videoUrlValid ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { id: videoUrlErrorId, role: "alert", className: "text-[12.5px] text-danger", children: "Enter a full https:// video address." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[12.5px] text-muted", children: "The video is loaded directly by your browser. Nothing is uploaded anywhere." })
      ] })
    ] }) : null,
    wallpaper.source === "none" ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "pt-1 text-[12.5px] text-muted", children: "No background image — a plain canvas colour is used." }) : null,
    isImageSource ? /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsRow, { label: "Image position", description: "How the image is positioned when cropped.", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      Segmented,
      {
        label: "Image position",
        value: wallpaper.position,
        options: POSITIONS,
        onChange: (position) => prefsActions.setWallpaper({ position })
      }
    ) }) : null,
    /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsRow, { label: "Overlay strength", description: "Darkens or lightens the background so text stays readable.", stacked: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      Slider,
      {
        label: "Overlay strength",
        value: Math.round(wallpaper.overlayOpacity * 100),
        min: 0,
        max: 90,
        format: (value) => `${value}%`,
        onChange: (value) => prefsActions.setWallpaper({ overlayOpacity: value / 100 })
      }
    ) }),
    isImageSource ? /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsRow, { label: "Background blur", description: "Applies to the background image only.", stacked: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      Slider,
      {
        label: "Background blur",
        value: wallpaper.blur,
        min: 0,
        max: 40,
        format: (value) => value === 0 ? "Off" : `${value} px`,
        onChange: (value) => prefsActions.setWallpaper({ blur: value })
      }
    ) }) : null,
    /* @__PURE__ */ jsxRuntimeExports.jsx(Divider, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeading, { children: "Glass panels" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SettingsRow,
      {
        label: "Liquid glass",
        description: "Drag down for soft blur glass, or up for stronger Apple-style refraction.",
        stacked: true,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Slider,
          {
            label: "Liquid glass intensity",
            value: Math.round(prefs.glass.liquidIntensity * 100),
            min: 0,
            max: 100,
            format: (value) => value === 0 ? "Blur glass" : `${value}%`,
            onChange: (value) => prefsActions.setGlass({ liquidIntensity: value / 100 })
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SettingsRow,
      {
        label: "Panel opacity",
        description: "Higher values are more readable; lower values show more of the background.",
        stacked: true,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Slider,
          {
            label: "Panel opacity",
            value: Math.round(prefs.glass.opacity * 100),
            min: 10,
            max: 90,
            format: (value) => `${value}%`,
            onChange: (value) => prefsActions.setGlass({ opacity: value / 100 })
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SettingsRow,
      {
        label: "Panel blur",
        description: "Set to 0 to disable backdrop blur entirely.",
        stacked: true,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Slider,
          {
            label: "Panel blur",
            value: prefs.glass.blur,
            min: 0,
            max: 40,
            format: (value) => value === 0 ? "Off" : `${value} px`,
            onChange: (value) => prefsActions.setGlass({ blur: value })
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Divider, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeading, { children: "Motion" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsRow, { label: "Animation", description: "Follow the system setting, or force it on or off.", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      Segmented,
      {
        label: "Animation preference",
        value: prefs.motion,
        options: [
          { value: "system", label: "System" },
          { value: "reduced", label: "Reduced" },
          { value: "full", label: "Full" }
        ],
        onChange: (motion2) => prefsActions.update({ motion: motion2 })
      }
    ) })
  ] });
}
const selectLayout = (state) => state;
function LayoutSection() {
  const layout = useStore(layoutStore, selectLayout);
  const visibleCount = layout.widgets.filter((widget) => widget.visible).length;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col px-5 pb-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeading, { children: "Widgets" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mb-2 text-[12.5px] text-muted", children: "Turn widgets on or off, change their width and reorder them. You can also drag the grip on any widget directly on the dashboard." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "flex flex-col gap-2", children: layout.widgets.map((item, index) => {
      const definition = WIDGETS[item.id];
      const Icon = definition.icon;
      const isFixed = Boolean(definition.fixedSize);
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "li",
        {
          className: "flex flex-wrap items-center gap-x-3 gap-y-2 rounded-xl border border-line px-3 py-2.5",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Toggle,
              {
                label: `Show the ${definition.title} widget`,
                checked: item.visible,
                onChange: (visible) => {
                  layoutActions.setVisible(item.id, visible);
                  void layoutStore.flush();
                }
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex min-w-0 flex-1 items-center gap-2 text-[13.5px] font-medium", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 14, "aria-hidden": true, className: "shrink-0 text-muted" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gf-truncate", children: definition.title }),
              !item.visible ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[12px] text-muted", children: "(hidden)" }) : null,
              isFixed ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] text-muted/60", children: "· square" }) : null
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-0.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  className: "gf-icon-btn !h-8 !w-8",
                  "aria-label": `Move ${definition.title} earlier`,
                  disabled: index === 0,
                  onClick: () => {
                    layoutStore.setState((previous) => ({
                      widgets: moveWidgetInLayout(previous.widgets, item.id, -1)
                    }));
                    void layoutStore.flush();
                  },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUp, { size: 15, "aria-hidden": true })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  className: "gf-icon-btn !h-8 !w-8",
                  "aria-label": `Move ${definition.title} later`,
                  disabled: index === layout.widgets.length - 1,
                  onClick: () => {
                    layoutStore.setState((previous) => ({
                      widgets: moveWidgetInLayout(previous.widgets, item.id, 1)
                    }));
                    void layoutStore.flush();
                  },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowDown, { size: 15, "aria-hidden": true })
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex items-center gap-1", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "select",
              {
                "aria-label": `Position for ${definition.title}`,
                className: "gf-input !min-h-9 !w-[130px] text-[12px]",
                value: item.side ?? (["clock", "date", "weather"].includes(item.id) ? "left" : "right"),
                onChange: (event) => layoutActions.setSide(item.id, event.target.value),
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "left", children: "Left side" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "center", children: "Middle side" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "right", children: "Right side" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "top", children: "Upper side (Top)" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "bottom", children: "Down side (Bottom)" })
                ]
              }
            ) }),
            !isFixed ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "label",
                {
                  className: "gf-visually-hidden",
                  htmlFor: `widget-size-${item.id}`,
                  children: `Size of ${definition.title}`
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "select",
                {
                  id: `widget-size-${item.id}`,
                  className: "gf-input !min-h-9 !w-[128px] text-[12.5px]",
                  value: item.size,
                  onChange: (event) => {
                    layoutActions.setSize(item.id, event.target.value);
                    void layoutStore.flush();
                  },
                  children: WIDGET_SIZES.map((size) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: size.id, children: size.name }, size.id))
                }
              )
            ] }) : null
          ]
        },
        item.id
      );
    }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 flex flex-wrap gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          className: "gf-btn",
          onClick: () => {
            layoutActions.resetPositions();
            notify.success("Widgets auto-aligned.");
          },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Compass, { size: 15, "aria-hidden": true }),
            "Auto-align widgets"
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          className: "gf-btn",
          onClick: () => {
            layoutActions.reset();
            notify.success("Widget layout reset.");
          },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(RotateCcw, { size: 15, "aria-hidden": true }),
            "Reset layout"
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          className: "gf-btn",
          onClick: () => {
            layoutStore.setState((previous) => ({
              widgets: previous.widgets.map((widget) => ({ ...widget, visible: true }))
            }));
            notify.success("All widgets shown.");
          },
          children: "Show all widgets"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-3 text-[12.5px] text-muted", role: "status", children: [
      visibleCount,
      " of ",
      layout.widgets.length,
      " widgets visible."
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-[12.5px] text-muted", children: "Resetting the layout restores the default widget order, sizes and visibility. Your shortcuts, tasks and notes are not affected." })
  ] });
}
function WeatherSection() {
  const { settings, snapshot, error, status, refresh } = useWeather();
  const [query, setQuery] = reactExports.useState("");
  const [results, setResults] = reactExports.useState(null);
  const [searching, setSearching] = reactExports.useState(false);
  const [message, setMessage] = reactExports.useState(null);
  const [locating, setLocating] = reactExports.useState(false);
  const searchId = reactExports.useId();
  const messageId = reactExports.useId();
  const abortRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length < 2) {
      setResults(null);
      return;
    }
    const controller = new AbortController();
    abortRef.current = controller;
    const timer = setTimeout(() => {
      setSearching(true);
      searchLocations(trimmed, controller.signal).then((found) => {
        if (controller.signal.aborted) return;
        setResults(found);
        setMessage(found.length === 0 ? "No matching cities found." : null);
      }).catch(() => {
        if (controller.signal.aborted) return;
        setResults([]);
        setMessage("City search is unavailable right now. You can still use your location.");
      }).finally(() => {
        if (!controller.signal.aborted) setSearching(false);
      });
    }, 400);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query]);
  const chooseLocation = (location) => {
    weatherActions.setLocation(location);
    weatherActions.setEnabled(true);
    setQuery("");
    setResults(null);
    setMessage(null);
    notify.success(`Weather location set to ${location.name}.`);
  };
  const applyCurrentLocation = async () => {
    setLocating(true);
    setMessage(null);
    try {
      const coordinates = await getCurrentCoordinates();
      chooseLocation({
        name: "Current location",
        country: "",
        admin: "",
        latitude: coordinates.latitude,
        longitude: coordinates.longitude,
        timezone: ""
      });
    } catch (cause) {
      setMessage(cause instanceof Error ? cause.message : "Location is unavailable.");
    } finally {
      setLocating(false);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col px-5 pb-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeading, { children: "Weather" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SettingsRow,
      {
        label: "Show weather",
        description: "Weather is optional. Nothing is fetched until you turn it on and pick a location.",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Toggle,
          {
            label: "Show weather widget",
            checked: settings.enabled,
            onChange: (enabled) => weatherActions.setEnabled(enabled)
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsRow, { label: "Units", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      Segmented,
      {
        label: "Temperature units",
        value: settings.unit,
        options: [
          { value: "celsius", label: "°C" },
          { value: "fahrenheit", label: "°F" }
        ],
        onChange: (unit) => weatherActions.setUnit(unit)
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Divider, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeading, { children: "Location" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-line px-3.5 py-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[13px] font-semibold", children: settings.location ? settings.location.name : "No location selected" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-0.5 text-[12.5px] text-muted", children: settings.location ? `${[settings.location.admin, settings.location.country].filter(Boolean).join(", ") || "Coordinates"} (${settings.location.latitude.toFixed(3)}, ${settings.location.longitude.toFixed(3)})` : "Search for a city below, or use your current location." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2.5 flex flex-wrap gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            className: "gf-btn",
            disabled: locating,
            onClick: () => void applyCurrentLocation(),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(LocateFixed, { size: 15, "aria-hidden": true }),
              locating ? "Locating…" : "Use my location"
            ]
          }
        ),
        settings.location ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              className: "gf-btn",
              disabled: status === "loading",
              onClick: refresh,
              children: "Refresh now"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              className: "gf-btn gf-btn--ghost",
              onClick: () => {
                weatherActions.setLocation(null);
                notify.info("Weather location cleared.");
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 15, "aria-hidden": true }),
                "Clear"
              ]
            }
          )
        ] }) : null
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 flex flex-col gap-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: searchId, className: "text-[12.5px] font-semibold", children: "Search for a city" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Search,
          {
            size: 15,
            "aria-hidden": true,
            className: "pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            id: searchId,
            className: "gf-input pl-9",
            value: query,
            placeholder: "e.g. Lisbon",
            autoComplete: "off",
            "aria-describedby": message ? messageId : void 0,
            onChange: (event) => {
              setQuery(event.target.value);
              setMessage(null);
            }
          }
        )
      ] }),
      searching ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[12.5px] text-muted", children: "Searching…" }) : null,
      message ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { id: messageId, role: "status", className: "text-[12.5px] text-muted", children: message }) : null,
      results && results.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "gf-scroll mt-1 max-h-[220px] overflow-y-auto rounded-xl border border-line", children: results.map((location, index) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          className: "flex w-full items-center gap-2 px-3 py-2 text-left text-[13px] transition-colors hover:bg-[var(--gf-hover)]",
          onClick: () => chooseLocation(location),
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { size: 14, "aria-hidden": true, className: "shrink-0 text-muted" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "min-w-0 flex-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block truncate font-medium", children: location.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block truncate text-[12px] text-muted", children: [location.admin, location.country].filter(Boolean).join(", ") })
            ] })
          ]
        }
      ) }, `${location.latitude}-${location.longitude}-${index}`)) }) : null
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Divider, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeading, { children: "Status" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[12.5px] text-muted", children: !settings.enabled ? "Weather is currently turned off." : error ? `Last attempt failed: ${error}` : snapshot ? `Last updated ${new Date(snapshot.fetchedAt).toLocaleTimeString()} for ${snapshot.locationName}. Cached for 30 minutes.` : "Waiting for the first update." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 flex gap-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        className: "gf-btn",
        disabled: !settings.enabled || status === "loading",
        onClick: refresh,
        children: status === "loading" ? "Refreshing…" : "Refresh weather"
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-[12px] text-muted", children: "Forecast data comes from Open-Meteo. Tabby Space sends only the coordinates of the location you choose, keeps the result on this device for 30 minutes, and never polls in the background." })
  ] });
}
const BACKUP_KIND = "glassflow-backup";
function createBackup() {
  return {
    kind: BACKUP_KIND,
    schemaVersion: SCHEMA_VERSION,
    exportedAt: (/* @__PURE__ */ new Date()).toISOString(),
    preferences: prefsStore.getState(),
    bookmarks: bookmarksStore.getState(),
    tasks: tasksStore.getState(),
    notes: notesStore.getState(),
    layout: layoutStore.getState(),
    weather: weatherSettingsStore.getState()
  };
}
function parseBackup(raw) {
  const record = asRecord(raw);
  if (record.kind !== BACKUP_KIND) {
    return { ok: false, error: "That file is not a Tabby Space backup." };
  }
  const version = asNumber(record.schemaVersion, 0, 0, 1e4);
  if (version > SCHEMA_VERSION) {
    return {
      ok: false,
      error: `That backup comes from a newer version of Tabby Space (schema ${version}).`
    };
  }
  const known = ["preferences", "bookmarks", "tasks", "notes", "layout", "weather"];
  if (!known.some((key) => key in record)) {
    return { ok: false, error: "That backup does not contain any Tabby Space data." };
  }
  return {
    ok: true,
    backup: {
      kind: BACKUP_KIND,
      schemaVersion: version,
      exportedAt: asString(record.exportedAt),
      preferences: sanitizePreferences(record.preferences),
      bookmarks: sanitizeBookmarks(record.bookmarks),
      tasks: sanitizeTasks(record.tasks),
      notes: sanitizeNotes(record.notes),
      layout: sanitizeLayout(record.layout),
      weather: sanitizeWeatherSettings(record.weather)
    }
  };
}
async function readBackupFile(file) {
  let parsed;
  try {
    parsed = JSON.parse(await file.text());
  } catch {
    return { ok: false, error: "That file is not valid JSON." };
  }
  return parseBackup(parsed);
}
async function applyBackup(backup) {
  prefsStore.setState(backup.preferences);
  bookmarksStore.setState(backup.bookmarks);
  tasksStore.setState(backup.tasks);
  notesStore.setState(backup.notes);
  layoutStore.setState(backup.layout);
  weatherSettingsStore.setState(backup.weather);
  weatherCacheStore.setState(null);
  const wallpaper = backup.preferences.wallpaper;
  if (wallpaper.source === "upload" && wallpaper.assetId.length > 0) {
    const blob = await getWallpaperBlob(wallpaper.assetId);
    if (!blob) {
      prefsActions.setWallpaper({ source: "preset", assetId: "" });
    }
  }
  await flushAllStores();
}
function downloadBackup() {
  const backup = createBackup();
  const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `tabby-space-backup-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.json`;
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2e3);
}
function formatBytes(bytes) {
  if (bytes === null) return "Not reported in this context";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}
function ActionRow({ title, description, children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line px-3.5 py-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[13px] font-semibold", children: title }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-0.5 max-w-[52ch] text-[12.5px] leading-relaxed text-muted", children: description })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex shrink-0 flex-wrap gap-2", children })
  ] });
}
function DataSection() {
  const bookmarkCount = useStore(bookmarksStore, (state) => state.length);
  const taskCount = useStore(tasksStore, (state) => state.length);
  const noteCount = useStore(notesStore, (state) => state.length);
  const [usage, setUsage] = reactExports.useState(null);
  const [busy, setBusy] = reactExports.useState(false);
  const fileRef = reactExports.useRef(null);
  const importId = reactExports.useId();
  const refreshUsage = reactExports.useCallback(async () => {
    setUsage(await storageUsageBytes());
  }, []);
  reactExports.useEffect(() => {
    void refreshUsage();
  }, [refreshUsage]);
  const handleImport = async (file) => {
    if (!file) return;
    const result = await readBackupFile(file);
    if (fileRef.current) fileRef.current.value = "";
    if (!result.ok || !result.backup) {
      notify.error(result.error ?? "That backup could not be read.");
      return;
    }
    const backup = result.backup;
    const confirmed = await confirmAction({
      title: "Import this backup?",
      message: `It contains ${backup.bookmarks.length} shortcuts, ${backup.tasks.length} tasks, ${backup.notes.length} notes and a full set of appearance settings. Importing replaces your current dashboard; this cannot be undone.`,
      confirmLabel: "Import backup",
      tone: "danger"
    });
    if (!confirmed) return;
    setBusy(true);
    try {
      await applyBackup(backup);
      notify.success("Backup imported.");
      await refreshUsage();
    } catch {
      notify.error("The backup could not be written to storage.");
    } finally {
      setBusy(false);
    }
  };
  const runReset = async (kind) => {
    const options = {
      content: {
        title: "Reset content?",
        message: "Shortcuts, tasks, notes and weather data will be replaced by the starter examples. Appearance settings are kept.",
        confirmLabel: "Reset content"
      },
      settings: {
        title: "Reset appearance and layout?",
        message: "Theme, accent, background, glass, motion and widget layout return to their defaults. Your shortcuts, tasks and notes are kept.",
        confirmLabel: "Reset settings"
      },
      everything: {
        title: "Erase all Tabby Space data?",
        message: "Every preference, shortcut, task, note, uploaded background and cached forecast will be permanently deleted from this browser.",
        confirmLabel: "Erase everything"
      }
    }[kind];
    const confirmed = await confirmAction({ ...options, tone: "danger" });
    if (!confirmed) return;
    setBusy(true);
    try {
      if (kind === "content") {
        await resetContent();
        notify.success("Content reset to the starter examples.");
      } else if (kind === "settings") {
        await resetSettings();
        notify.success("Appearance and layout reset.");
      } else {
        await eraseAllData();
        notify.success("All Tabby Space data erased.");
      }
      await refreshUsage();
    } catch {
      notify.error("That reset could not be completed. Nothing else was changed.");
    } finally {
      setBusy(false);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3 px-5 pb-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeading, { children: "Stored data" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("dl", { className: "grid grid-cols-3 gap-2 text-center", children: [
      { label: "Shortcuts", value: bookmarkCount },
      { label: "Tasks", value: taskCount },
      { label: "Notes", value: noteCount }
    ].map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-line px-2 py-2.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("dt", { className: "text-[12px] text-muted", children: item.label }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("dd", { className: "gf-tabular mt-0.5 text-[17px] font-semibold", children: item.value })
    ] }, item.label)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[12.5px] text-muted", children: [
      "Using ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gf-tabular font-medium text-fg", children: formatBytes(usage) }),
      " of extension storage. Everything is stored locally in this browser — Tabby Space has no server and no account."
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeading, { children: "Backup" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      ActionRow,
      {
        title: "Export a backup",
        description: "Downloads a JSON file with your preferences, shortcuts, tasks, notes and layout.",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            className: "gf-btn",
            disabled: busy,
            onClick: () => {
              downloadBackup();
              notify.success("Backup downloaded.");
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { size: 15, "aria-hidden": true }),
              "Export"
            ]
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      ActionRow,
      {
        title: "Import a backup",
        description: "Restores a previously exported file. Invalid entries fall back to defaults instead of breaking the dashboard.",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              id: importId,
              ref: fileRef,
              type: "file",
              accept: "application/json,.json",
              className: "gf-visually-hidden",
              onChange: (event) => void handleImport(event.target.files?.[0])
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { htmlFor: importId, className: "gf-btn cursor-pointer", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { size: 15, "aria-hidden": true }),
            "Import"
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeading, { children: "Reset" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      ActionRow,
      {
        title: "Reset content",
        description: "Replaces shortcuts, tasks, notes and weather data with the starter examples. Appearance settings are kept.",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            className: "gf-btn",
            disabled: busy,
            onClick: () => void runReset("content"),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(RotateCcw, { size: 15, "aria-hidden": true }),
              "Reset content"
            ]
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      ActionRow,
      {
        title: "Reset appearance and layout",
        description: "Returns theme, accent, background, glass, motion and the widget layout to their defaults. Your content is kept.",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            className: "gf-btn",
            disabled: busy,
            onClick: () => void runReset("settings"),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SlidersHorizontal, { size: 15, "aria-hidden": true }),
              "Reset settings"
            ]
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      ActionRow,
      {
        title: "Erase everything",
        description: "Deletes all Tabby Space data from this browser, including uploaded backgrounds. This cannot be undone.",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            className: "gf-btn gf-btn--danger",
            disabled: busy,
            onClick: () => void runReset("everything"),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 15, "aria-hidden": true }),
              "Erase all data"
            ]
          }
        )
      }
    )
  ] });
}
const SECTION_META = {
  general: {
    id: "general",
    label: "General",
    description: "Clock style, search engine, greeting, and links",
    icon: Settings2,
    Panel: GeneralSection
  },
  appearance: {
    id: "appearance",
    label: "Appearance",
    description: "Wallpapers, accent colors, liquid glass, and motion",
    icon: Palette,
    Panel: AppearanceSection
  },
  layout: {
    id: "layout",
    label: "Widgets",
    description: "Show, hide, reorder, and resize dashboard widgets",
    icon: LayoutGrid,
    Panel: LayoutSection
  },
  weather: {
    id: "weather",
    label: "Weather",
    description: "Location, city search, and temperature units",
    icon: CloudSun,
    Panel: WeatherSection
  },
  data: {
    id: "data",
    label: "Data",
    description: "Export or import backups and reset stored data",
    icon: Database,
    Panel: DataSection
  }
};
function mixHex(hexA, hexB, weightB) {
  const a = hexToRgb(hexA) ?? [109, 108, 245];
  const b = hexToRgb(hexB) ?? [2, 6, 18];
  const w = Math.max(0, Math.min(1, weightB));
  const r = Math.round(a[0] * (1 - w) + b[0] * w);
  const g = Math.round(a[1] * (1 - w) + b[1] * w);
  const bl = Math.round(a[2] * (1 - w) + b[2] * w);
  return `#${[r, g, bl].map((v) => v.toString(16).padStart(2, "0")).join("")}`;
}
function SettingsDialog() {
  const open = useStore(uiStore, (state) => state.settingsOpen);
  const section = useStore(uiStore, (state) => state.settingsSection);
  const accentId = useStore(prefsStore, (state) => state.accent);
  const accentColor = ACCENTS.find((item) => item.id === accentId)?.color ?? "#6d6cf5";
  const palette = reactExports.useMemo(() => {
    const core = mixHex(accentColor, "#020612", 0.92);
    const bright = mixHex(accentColor, "#ffffff", 0.24);
    const highlight = mixHex(accentColor, "#ffffff", 0.72);
    return { core, base: accentColor, bright, highlight };
  }, [accentColor]);
  reactExports.useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeSettings();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);
  const meta = SECTION_META[section];
  const Icon = meta.icon;
  const Panel = meta.Panel;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: open ? /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      role: "dialog",
      "aria-modal": "true",
      "aria-labelledby": "gf-settings-window-title",
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
      transition: { duration: 0.18 },
      className: "fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-md",
      onClick: closeSettings,
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, scale: 0.94, y: 12, filter: "blur(6px)" },
          animate: { opacity: 1, scale: 1, y: 0, filter: "blur(0px)" },
          exit: { opacity: 0, scale: 0.96, y: 8, filter: "blur(4px)" },
          transition: { type: "spring", stiffness: 320, damping: 26, mass: 0.8 },
          className: "relative flex max-h-[min(86dvh,760px)] w-full max-w-[640px] flex-col overflow-hidden rounded-[26px] text-fg backdrop-blur-2xl",
          style: {
            background: `radial-gradient(120% 60% at 50% 0%, ${withAlpha(palette.base, 0.18)} 0%, ${withAlpha(palette.core, 0.95)} 58%)`,
            border: `1px solid ${withAlpha(palette.bright, 0.32)}`,
            boxShadow: `inset 0 1px 0 ${withAlpha(palette.highlight, 0.45)}, inset 0 -1px 0 ${withAlpha(palette.bright, 0.18)}, 0 28px 70px -16px rgba(0, 0, 0, 0.85), 0 0 42px -12px ${withAlpha(palette.base, 0.38)}`
          },
          onClick: (event) => event.stopPropagation(),
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "header",
              {
                className: "flex shrink-0 items-center gap-3.5 px-5 py-4",
                style: { borderBottom: `1px solid ${withAlpha(palette.bright, 0.18)}` },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl text-fg",
                      style: {
                        backgroundColor: withAlpha(palette.base, 0.18),
                        boxShadow: `inset 0 1px 1px ${withAlpha(palette.highlight, 0.55)}, inset 0 0 0 1px ${withAlpha(palette.bright, 0.35)}`
                      },
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 18, "aria-hidden": true })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "h2",
                      {
                        id: "gf-settings-window-title",
                        className: "text-[16px] font-semibold tracking-[-0.01em] text-fg",
                        children: meta.label
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-0.5 truncate text-[12.5px] text-muted", children: meta.description })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "gf-btn !min-h-8 !px-3 !text-[12.5px]",
                      onClick: openSettingsWheel,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { size: 14, "aria-hidden": true }),
                        "Wheel"
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      className: "gf-icon-btn gf-icon-btn--bordered",
                      "aria-label": `Close ${meta.label} settings`,
                      onClick: closeSettings,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 16, "aria-hidden": true })
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "gf-scroll min-h-0 flex-1 overflow-y-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Panel, {}) })
          ]
        },
        section
      )
    }
  ) : null });
}
export {
  SettingsDialog as default
};
