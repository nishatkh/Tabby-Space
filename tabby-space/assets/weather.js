import { a5 as asRecord, Z as asNumber, aO as asArray, a4 as asString, aP as isRecord } from "./newtab.js";
const GEOCODING_ENDPOINT = "https://geocoding-api.open-meteo.com/v1/search";
const FORECAST_ENDPOINT = "https://api.open-meteo.com/v1/forecast";
const CACHE_TTL_MS = 30 * 60 * 1e3;
const REQUEST_TIMEOUT_MS = 1e4;
function describeWeather(code, isDay) {
  switch (code) {
    case 0:
      return { label: "Clear", icon: isDay ? "sun" : "moon" };
    case 1:
      return { label: "Mainly clear", icon: isDay ? "cloud-sun" : "cloud-moon" };
    case 2:
      return { label: "Partly cloudy", icon: isDay ? "cloud-sun" : "cloud-moon" };
    case 3:
      return { label: "Overcast", icon: "cloud" };
    case 45:
    case 48:
      return { label: code === 45 ? "Fog" : "Rime fog", icon: "fog" };
    case 51:
    case 53:
    case 55:
      return { label: "Drizzle", icon: "drizzle" };
    case 56:
    case 57:
      return { label: "Freezing drizzle", icon: "sleet" };
    case 61:
      return { label: "Light rain", icon: "rain" };
    case 63:
      return { label: "Rain", icon: "rain" };
    case 65:
      return { label: "Heavy rain", icon: "rain" };
    case 66:
    case 67:
      return { label: "Freezing rain", icon: "sleet" };
    case 71:
      return { label: "Light snow", icon: "snow" };
    case 73:
      return { label: "Snow", icon: "snow" };
    case 75:
      return { label: "Heavy snow", icon: "snow" };
    case 77:
      return { label: "Snow grains", icon: "snow" };
    case 80:
    case 81:
      return { label: "Rain showers", icon: "rain" };
    case 82:
      return { label: "Violent rain showers", icon: "rain" };
    case 85:
    case 86:
      return { label: "Snow showers", icon: "snow" };
    case 95:
      return { label: "Thunderstorm", icon: "thunder" };
    case 96:
    case 99:
      return { label: "Thunderstorm with hail", icon: "thunder" };
    default:
      return { label: "Unknown", icon: "cloud" };
  }
}
function toDisplayTemp(celsius, unit) {
  return unit === "fahrenheit" ? celsius * 9 / 5 + 32 : celsius;
}
function formatTemp(celsius, unit, withUnit = false) {
  const value = Math.round(toDisplayTemp(celsius, unit));
  if (!withUnit) return `${value}°`;
  return unit === "fahrenheit" ? `${value}°F` : `${value}°C`;
}
function isCacheFresh(snapshot, ttl = CACHE_TTL_MS) {
  if (!snapshot) return false;
  return Date.now() - snapshot.fetchedAt < ttl;
}
async function requestJson(url, signal) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  const onAbort = () => controller.abort();
  signal?.addEventListener("abort", onAbort, { once: true });
  try {
    const response = await fetch(url, { signal: controller.signal, credentials: "omit" });
    if (!response.ok) {
      throw new Error(`Weather service responded with ${response.status}.`);
    }
    return await response.json();
  } finally {
    clearTimeout(timeout);
    signal?.removeEventListener("abort", onAbort);
  }
}
async function searchLocations(query, signal) {
  const trimmed = query.trim();
  if (trimmed.length < 2) return [];
  const url = `${GEOCODING_ENDPOINT}?name=${encodeURIComponent(trimmed)}&count=8&language=en&format=json`;
  const payload = asRecord(await requestJson(url, signal));
  const results = asArray(payload.results);
  return results.filter(isRecord).map((entry) => ({
    name: asString(entry.name),
    country: asString(entry.country),
    admin: asString(entry.admin1),
    latitude: asNumber(entry.latitude, 0, -90, 90),
    longitude: asNumber(entry.longitude, 0, -180, 180),
    timezone: asString(entry.timezone)
  }));
}
async function fetchWeather(location, signal) {
  const params = new URLSearchParams({
    latitude: String(location.latitude),
    longitude: String(location.longitude),
    current: "temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code,wind_speed_10m",
    daily: "weather_code,temperature_2m_max,temperature_2m_min",
    timezone: "auto",
    forecast_days: "5",
    temperature_unit: "celsius",
    wind_speed_unit: "kmh"
  });
  const payload = asRecord(await requestJson(`${FORECAST_ENDPOINT}?${params.toString()}`, signal));
  const current = asRecord(payload.current);
  const daily = asRecord(payload.daily);
  const temperature = asNumber(current.temperature_2m, NaN);
  if (Number.isNaN(temperature)) {
    throw new Error("The weather service returned an unexpected response.");
  }
  const times = asArray(daily.time);
  const codes = asArray(daily.weather_code);
  const maxes = asArray(daily.temperature_2m_max);
  const mins = asArray(daily.temperature_2m_min);
  const days = times.slice(0, 5).map((time, index) => ({
    date: asString(time),
    code: asNumber(codes[index], 0, 0, 99),
    max: asNumber(maxes[index], temperature),
    min: asNumber(mins[index], temperature)
  }));
  return {
    temperature,
    apparent: asNumber(current.apparent_temperature, temperature),
    humidity: asNumber(current.relative_humidity_2m, 0, 0, 100),
    windSpeed: asNumber(current.wind_speed_10m, 0, 0),
    code: asNumber(current.weather_code, 0, 0, 99),
    isDay: asNumber(current.is_day, 1, 0, 1) === 1,
    days,
    fetchedAt: Date.now(),
    locationName: location.name,
    unit: "celsius"
  };
}
function getCurrentCoordinates() {
  return new Promise((resolve, reject) => {
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      reject(new Error("This browser does not support location services."));
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude
        });
      },
      (error) => {
        reject(
          new Error(
            error.code === error.PERMISSION_DENIED ? "Location permission was denied. You can search for a city instead." : "Could not determine your location. You can search for a city instead."
          )
        );
      },
      { timeout: REQUEST_TIMEOUT_MS, maximumAge: 10 * 60 * 1e3 }
    );
  });
}
function cityFromTimeZone() {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (!tz || !tz.includes("/")) return null;
    const rawCity = tz.split("/").pop()?.replace(/_/g, " ").trim() ?? "";
    return rawCity.length >= 2 ? rawCity : null;
  } catch {
    return null;
  }
}
async function detectLocationAuto(signal) {
  const tzCity = cityFromTimeZone();
  try {
    const coords = await getCurrentCoordinates();
    return {
      name: tzCity ?? "Current location",
      country: "",
      admin: "",
      latitude: coords.latitude,
      longitude: coords.longitude,
      timezone: ""
    };
  } catch {
    if (!tzCity) return null;
    try {
      const matches = await searchLocations(tzCity, signal);
      return matches[0] ?? null;
    } catch {
      return null;
    }
  }
}
export {
  fetchWeather as a,
  detectLocationAuto as b,
  describeWeather as d,
  formatTemp as f,
  getCurrentCoordinates as g,
  isCacheFresh as i,
  searchLocations as s,
  toDisplayTemp as t
};
