"use client";

import { useState } from "react";

// ── Types ──────────────────────────────────────────────────
interface WeatherData {
  current: {
    temperature_2m: number;
    wind_speed_10m: number;
    relative_humidity_2m: number;
    weather_code: number;
    apparent_temperature: number;
  };
  current_units: {
    temperature_2m: string;
    wind_speed_10m: string;
  };
}

// ── Weather code → description + emoji ────────────────────
function describeWeather(code: number): { label: string; emoji: string } {
  if (code === 0)              return { label: "Clear Sky",         emoji: "☀️" };
  if (code <= 3)               return { label: "Partly Cloudy",     emoji: "⛅" };
  if (code <= 49)              return { label: "Foggy / Drizzle",   emoji: "🌫️" };
  if (code <= 67)              return { label: "Rainy",             emoji: "🌧️" };
  if (code <= 77)              return { label: "Snowy",             emoji: "❄️" };
  if (code <= 82)              return { label: "Rain Showers",      emoji: "🌦️" };
  if (code <= 99)              return { label: "Thunderstorm",      emoji: "⛈️" };
  return { label: "Unknown", emoji: "🌡️" };
}

// ── Popular cities with lat/lon ────────────────────────────
const CITIES = [
  { name: "New Delhi",     lat: 28.6139,  lon: 77.2090  },
  { name: "Mumbai",        lat: 19.0760,  lon: 72.8777  },
  { name: "London",        lat: 51.5074,  lon: -0.1278  },
  { name: "New York",      lat: 40.7128,  lon: -74.0060 },
  { name: "Tokyo",         lat: 35.6895,  lon: 139.6917 },
  { name: "Sydney",        lat: -33.8688, lon: 151.2093 },
  { name: "Paris",         lat: 48.8566,  lon: 2.3522   },
  { name: "Dubai",         lat: 25.2048,  lon: 55.2708  },
];

export default function WeatherCard() {
  const [city, setCity]       = useState(CITIES[0]);
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState<string | null>(null);

  // ── Fetch weather from Open-Meteo (no API key required) ──
  async function fetchWeather() {
    setLoading(true);
    setError(null);
    try {
      const url =
        `https://api.open-meteo.com/v1/forecast` +
        `?latitude=${city.lat}&longitude=${city.lon}` +
        `&current=temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,weather_code` +
        `&wind_speed_unit=kmh&timezone=auto`;
      const res = await fetch(url);
      if (!res.ok) throw new Error(`API error: ${res.status}`);
      const data: WeatherData = await res.json();
      setWeather(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch weather.");
    } finally {
      setLoading(false);
    }
  }

  const wx = weather ? describeWeather(weather.current.weather_code) : null;

  return (
    <div className="glass p-6 flex flex-col gap-5 h-full">
      {/* ── Header ── */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-sky-400 to-blue-600 flex items-center justify-center text-2xl shadow-lg">
            🌤️
          </div>
          <div>
            <h2 className="text-lg font-bold text-white" style={{ fontFamily: "var(--font-display)" }}>
              Live Weather
            </h2>
            <p className="text-xs text-slate-400">Open-Meteo • No API key needed</p>
          </div>
        </div>
        <span className="text-[10px] font-semibold px-2 py-1 rounded-full bg-sky-500/10 text-sky-300 border border-sky-500/20 whitespace-nowrap">
          open-meteo
        </span>
      </div>

      {/* ── City selector ── */}
      <div className="flex flex-wrap gap-1.5">
        {CITIES.map((c) => (
          <button
            key={c.name}
            onClick={() => { setCity(c); setWeather(null); setError(null); }}
            className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer ${
              city.name === c.name
                ? "bg-sky-500/25 text-sky-300 border border-sky-500/40"
                : "bg-white/5 text-slate-400 border border-white/8 hover:text-slate-200 hover:bg-white/10"
            }`}
          >
            {c.name}
          </button>
        ))}
      </div>

      {/* ── Weather display ── */}
      <div className="flex-1 flex flex-col justify-center min-h-[160px]">
        {!weather && !loading && !error && (
          <div className="flex flex-col items-center justify-center h-full gap-3 text-slate-500">
            <span className="text-5xl">🌍</span>
            <p className="text-sm">Select a city and click Fetch</p>
          </div>
        )}

        {loading && (
          <div className="flex flex-col items-center justify-center h-full gap-3">
            <div className="spinner" />
            <p className="text-sm text-slate-400">Fetching weather…</p>
          </div>
        )}

        {error && (
          <div className="px-3 py-2 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
            ⚠️ {error}
          </div>
        )}

        {weather && wx && !loading && (
          <div className="flex flex-col gap-3 fade-up">
            {/* Big temp display */}
            <div className="flex items-center justify-between px-4 py-4 rounded-2xl bg-gradient-to-br from-sky-500/10 to-blue-500/10 border border-sky-500/20">
              <div>
                <p className="text-4xl font-extrabold text-white" style={{ fontFamily: "var(--font-display)" }}>
                  {weather.current.temperature_2m}°C
                </p>
                <p className="text-sm text-sky-300 mt-1">{wx.label} in {city.name}</p>
                <p className="text-xs text-slate-500 mt-0.5">
                  Feels like {weather.current.apparent_temperature}°C
                </p>
              </div>
              <span className="text-6xl">{wx.emoji}</span>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-2 gap-2">
              {[
                { icon: "💧", label: "Humidity",   value: `${weather.current.relative_humidity_2m}%` },
                { icon: "💨", label: "Wind Speed", value: `${weather.current.wind_speed_10m} km/h` },
              ].map((s) => (
                <div key={s.label} className="px-3 py-2 rounded-xl bg-white/5 border border-white/8">
                  <p className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider">
                    {s.icon} {s.label}
                  </p>
                  <p className="text-sm font-bold text-slate-200 mt-0.5">{s.value}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ── Action ── */}
      <button
        id="weather-fetch-btn"
        onClick={fetchWeather}
        disabled={loading}
        className="btn-glow w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 text-white font-semibold text-sm disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
      >
        {loading ? <div className="spinner" /> : <span>🌤️</span>}
        {loading ? "Loading…" : "Get Weather"}
      </button>
    </div>
  );
}
