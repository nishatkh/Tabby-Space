import { e as createLucideIcon, f as createStore, u as useStore, r as reactExports, j as jsxRuntimeExports, aS as Radio } from "./newtab.js";
import { W as WidgetFrame } from "./WidgetFrame.js";
import { P as Pause } from "./pause.js";
import { P as Play } from "./play.js";
import { C as CloudRain } from "./cloudrain.js";
import "./Menu.js";
import "./check.js";
const __iconNode$3 = [
  [
    "path",
    {
      d: "m17 14 3 3.3a1 1 0 0 1-.7 1.7H4.7a1 1 0 0 1-.7-1.7L7 14h-.3a1 1 0 0 1-.7-1.7L9 9h-.2A1 1 0 0 1 8 7.3L12 3l4 4.3a1 1 0 0 1-.8 1.7H15l3 3.3a1 1 0 0 1-.7 1.7H17Z",
      key: "cpyugq"
    }
  ],
  ["path", { d: "M12 22v-3", key: "kmzjlo" }]
];
const TreePine = createLucideIcon("tree-pine", __iconNode$3);
const __iconNode$2 = [
  [
    "path",
    {
      d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
      key: "uqj9uw"
    }
  ],
  ["path", { d: "M16 9a5 5 0 0 1 0 6", key: "1q6k2b" }],
  ["path", { d: "M19.364 18.364a9 9 0 0 0 0-12.728", key: "ijwkga" }]
];
const Volume2 = createLucideIcon("volume-2", __iconNode$2);
const __iconNode$1 = [
  [
    "path",
    {
      d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
      key: "uqj9uw"
    }
  ],
  ["line", { x1: "22", x2: "16", y1: "9", y2: "15", key: "1ewh16" }],
  ["line", { x1: "16", x2: "22", y1: "9", y2: "15", key: "5ykzw1" }]
];
const VolumeX = createLucideIcon("volume-x", __iconNode$1);
const __iconNode = [
  [
    "path",
    {
      d: "M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",
      key: "knzxuh"
    }
  ],
  [
    "path",
    {
      d: "M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",
      key: "2jd2cc"
    }
  ],
  [
    "path",
    {
      d: "M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",
      key: "rd2r6e"
    }
  ]
];
const Waves = createLucideIcon("waves", __iconNode);
const AMBIENT_SOUNDS = [
  {
    id: "rain",
    name: "Rain",
    url: "https://actions.google.com/sounds/v1/ambience/rain_heavy_thunder_and_birds.ogg"
  },
  {
    id: "forest",
    name: "Forest",
    url: "https://actions.google.com/sounds/v1/ambience/forest_morning_birds.ogg"
  },
  {
    id: "ocean",
    name: "Ocean",
    url: "https://actions.google.com/sounds/v1/ambience/ocean_waves.ogg"
  },
  {
    id: "coffeeShop",
    name: "Coffee Shop",
    url: "https://actions.google.com/sounds/v1/ambience/coffee_shop.ogg"
  },
  {
    id: "whiteNoise",
    name: "White Noise",
    url: "https://actions.google.com/sounds/v1/ambience/white_noise.ogg"
  }
];
const initialState = {
  enabled: false,
  volume: 0.5,
  activeSound: null
};
const ambientSoundsStore = createStore(initialState);
function toggleAmbientSounds() {
  ambientSoundsStore.setState((previous) => ({
    ...previous,
    enabled: !previous.enabled
  }));
}
function setAmbientVolume(volume) {
  ambientSoundsStore.setState((previous) => ({
    ...previous,
    volume: Math.max(0, Math.min(1, volume))
  }));
}
function setAmbientSound(id) {
  ambientSoundsStore.setState((previous) => ({
    ...previous,
    activeSound: id
  }));
}
function getAmbientSound(id) {
  return AMBIENT_SOUNDS.find((s) => s.id === id);
}
const SOUND_ICONS = {
  rain: CloudRain,
  forest: TreePine,
  ocean: Waves,
  coffeeShop: Radio,
  whiteNoise: Volume2
};
function AmbientSoundsWidget({ widgetChrome }) {
  const state = useStore(ambientSoundsStore, (state2) => state2);
  const audioRef = reactExports.useRef(null);
  const [volumeDraft, setVolumeDraft] = reactExports.useState(state.volume);
  reactExports.useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = "";
        audioRef.current.load();
        audioRef.current = null;
      }
    };
  }, []);
  reactExports.useEffect(() => {
    if (!state.enabled || !state.activeSound) {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = "";
        audioRef.current.load();
      }
      return;
    }
    const sound = getAmbientSound(state.activeSound);
    if (!sound) return;
    try {
      if (!audioRef.current) {
        const audio = new Audio(sound.url);
        audio.loop = true;
        audio.volume = state.volume;
        audioRef.current = audio;
        void audio.play().catch(() => {
        });
      } else {
        if (audioRef.current.src !== sound.url) {
          audioRef.current.src = sound.url;
        }
        audioRef.current.volume = state.volume;
        void audioRef.current.play().catch(() => {
        });
      }
    } catch {
    }
  }, [state.enabled, state.activeSound]);
  reactExports.useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = state.volume;
    }
  }, [state.volume]);
  const handleToggle = reactExports.useCallback(() => {
    toggleAmbientSounds();
  }, [toggleAmbientSounds]);
  const handleSoundSelect = reactExports.useCallback(
    (id) => {
      setAmbientSound(id);
      if (!state.enabled) {
        toggleAmbientSounds();
      }
    },
    [state.enabled, setAmbientSound, toggleAmbientSounds]
  );
  const handleVolumeChange = reactExports.useCallback(
    (value) => {
      setVolumeDraft(value);
      setAmbientVolume(value);
      if (audioRef.current) audioRef.current.volume = value;
    },
    [setAmbientVolume]
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    WidgetFrame,
    {
      id: "ambientSounds",
      title: "Ambient Sounds",
      icon: Radio,
      widgetChrome,
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex min-h-0 flex-1 flex-col gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            state.enabled ? /* @__PURE__ */ jsxRuntimeExports.jsx(Volume2, { size: 16, "aria-hidden": true, className: "text-success" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(VolumeX, { size: 16, "aria-hidden": true, className: "text-muted" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[12.5px] font-medium", children: state.enabled ? "Ambient sounds on" : "Ambient sounds off" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              className: "gf-btn gf-btn--ghost !px-2",
              onClick: handleToggle,
              "aria-label": state.enabled ? "Turn off ambient sounds" : "Turn on ambient sounds",
              children: state.enabled ? /* @__PURE__ */ jsxRuntimeExports.jsx(Pause, { size: 14, "aria-hidden": true }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { size: 14, "aria-hidden": true })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[11px] text-muted w-[32px] shrink-0", children: [
            Math.round(state.volume * 100),
            "%"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "range",
              min: "0",
              max: "100",
              step: "5",
              value: Math.round(volumeDraft * 100),
              onChange: (e) => handleVolumeChange(Number(e.target.value) / 100),
              className: "w-full h-1 bg-white/[0.1] rounded-lg appearance-none cursor-pointer accent-accent"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-1", children: AMBIENT_SOUNDS.map((sound) => {
          const Icon = SOUND_ICONS[sound.id];
          const active = state.activeSound === sound.id && state.enabled;
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              role: "radio",
              "aria-checked": active,
              onClick: () => handleSoundSelect(sound.id),
              className: `flex flex-col items-center gap-1 rounded-lg px-2 py-2 transition-colors ${active ? "bg-[rgb(var(--gf-accent-rgb)/0.2)] text-accent border border-[rgb(var(--gf-accent-rgb)/0.4)]" : "text-secondary hover:bg-[var(--gf-hover)] hover:text-fg border border-transparent"}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 16, "aria-hidden": true }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-medium", children: sound.name })
              ]
            },
            sound.id
          );
        }) }),
        !state.enabled && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted text-center", children: "Turn on ambient sounds to begin playback." })
      ] })
    }
  );
}
export {
  AmbientSoundsWidget
};
