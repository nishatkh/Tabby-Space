import { e as createLucideIcon, u as useStore, N as weatherSettingsStore, T as weatherCacheStore, r as reactExports, L as weatherActions } from "./newtab.js";
import { a as fetchWeather, b as detectLocationAuto, i as isCacheFresh } from "./weather.js";
const __iconNode$1 = [
  ["path", { d: "M12 2v2", key: "tus03m" }],
  ["path", { d: "m4.93 4.93 1.41 1.41", key: "149t6j" }],
  ["path", { d: "M20 12h2", key: "1q8mjw" }],
  ["path", { d: "m19.07 4.93-1.41 1.41", key: "1shlcs" }],
  ["path", { d: "M15.947 12.65a4 4 0 0 0-5.925-4.128", key: "dpwdj0" }],
  ["path", { d: "M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z", key: "s09mg5" }]
];
const CloudSun = createLucideIcon("cloud-sun", __iconNode$1);
const __iconNode = [
  [
    "path",
    {
      d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
      key: "1r0f0z"
    }
  ],
  ["circle", { cx: "12", cy: "10", r: "3", key: "ilqhr7" }]
];
const MapPin = createLucideIcon("map-pin", __iconNode);
const selectSettings = (state) => state;
const selectCache = (state) => state;
function useWeather() {
  const settings = useStore(weatherSettingsStore, selectSettings);
  const snapshot = useStore(weatherCacheStore, selectCache);
  const [status, setStatus] = reactExports.useState("idle");
  const [error, setError] = reactExports.useState(null);
  const inFlightRef = reactExports.useRef(false);
  const abortRef = reactExports.useRef(null);
  const location = settings.location;
  const enabled = settings.enabled;
  const refresh = reactExports.useCallback(() => {
    if (!enabled || !location || inFlightRef.current) return;
    inFlightRef.current = true;
    const controller = new AbortController();
    abortRef.current = controller;
    setStatus("loading");
    setError(null);
    fetchWeather(location, controller.signal).then((next) => {
      weatherActions.cache(next);
      setStatus("idle");
      setError(null);
    }).catch((cause) => {
      if (controller.signal.aborted) {
        setStatus("idle");
        return;
      }
      setStatus("error");
      setError(
        cause instanceof Error && cause.name === "AbortError" ? "The weather request timed out." : cause instanceof Error ? cause.message : "Weather is unavailable right now."
      );
    }).finally(() => {
      inFlightRef.current = false;
      abortRef.current = null;
      setStatus((prev) => prev === "loading" ? "idle" : prev);
    });
  }, [enabled, location]);
  reactExports.useEffect(
    () => () => {
      abortRef.current?.abort();
      inFlightRef.current = false;
    },
    []
  );
  const autoDetectDoneRef = reactExports.useRef(false);
  reactExports.useEffect(() => {
    if (autoDetectDoneRef.current || location !== null) return;
    const controller = new AbortController();
    setStatus("loading");
    void detectLocationAuto(controller.signal).then((detected) => {
      if (controller.signal.aborted) return;
      autoDetectDoneRef.current = true;
      if (detected) {
        weatherActions.setLocation(detected);
        weatherActions.setEnabled(true);
      } else {
        setStatus("idle");
      }
    }).catch(() => {
      if (!controller.signal.aborted) {
        autoDetectDoneRef.current = true;
        setStatus("idle");
      }
    });
    return () => controller.abort();
  }, [location]);
  const locationKey = location ? `${location.latitude},${location.longitude}` : "";
  reactExports.useEffect(() => {
    if (!enabled || !location) return;
    if (isCacheFresh(snapshot)) return;
    refresh();
  }, [enabled, locationKey]);
  return {
    settings,
    snapshot,
    status,
    error,
    isStale: snapshot !== null && !isCacheFresh(snapshot),
    refresh
  };
}
export {
  CloudSun as C,
  MapPin as M,
  useWeather as u
};
