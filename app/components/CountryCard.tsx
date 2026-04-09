"use client";

import { useState } from "react";

// ── Types ──────────────────────────────────────────────────
interface CountryCurrency {
  name: string;
  symbol?: string;
}
interface CountryLanguages {
  [code: string]: string;
}
interface Country {
  name: { common: string; official: string };
  capital?: string[];
  region: string;
  subregion?: string;
  population: number;
  area: number;
  flags: { png: string; alt?: string };
  currencies?: { [code: string]: CountryCurrency };
  languages?: CountryLanguages;
  timezones: string[];
  tld?: string[];
  cca2: string;
}

// Format large numbers with commas
function fmtNum(n: number) {
  return new Intl.NumberFormat().format(n);
}

export default function CountryCard() {
  const [query, setQuery]       = useState("");
  const [country, setCountry]   = useState<Country | null>(null);
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState<string | null>(null);

  // ── Fetch country from REST Countries API ─────────────
  async function fetchCountry(name?: string) {
    const q = (name ?? query).trim();
    if (!q) { setError("Enter a country name."); return; }
    setLoading(true);
    setError(null);
    setCountry(null);
    try {
      const res = await fetch(
        `https://restcountries.com/v3.1/name/${encodeURIComponent(q)}?fullText=false&fields=name,capital,region,subregion,population,area,flags,currencies,languages,timezones,tld,cca2`
      );
      if (!res.ok) throw new Error(`Country "${q}" not found.`);
      const data: Country[] = await res.json();
      // pick first result
      setCountry(data[0]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Fetch failed.");
    } finally {
      setLoading(false);
    }
  }

  // ── Quick-access popular countries ────────────────────
  const QUICK = ["India", "USA", "Japan", "Brazil", "Germany", "Australia"];

  return (
    <div className="glass p-6 flex flex-col gap-5 h-full">
      {/* ── Header ── */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-green-500 to-teal-600 flex items-center justify-center text-2xl shadow-lg">
            🌐
          </div>
          <div>
            <h2 className="text-lg font-bold text-white" style={{ fontFamily: "var(--font-display)" }}>
              Country Explorer
            </h2>
            <p className="text-xs text-slate-400">REST Countries • 250+ nations</p>
          </div>
        </div>
        <span className="text-[10px] font-semibold px-2 py-1 rounded-full bg-green-500/10 text-green-300 border border-green-500/20 whitespace-nowrap">
          restcountries
        </span>
      </div>

      {/* ── Search + quick buttons ── */}
      <div className="flex flex-col gap-2">
        <div className="flex gap-2">
          <input
            id="country-input"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && fetchCountry()}
            placeholder="Type a country name…"
            className="flex-1 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-200 text-sm placeholder:text-slate-600 outline-none focus:border-green-500/50 focus:ring-1 focus:ring-green-500/30 transition-all"
          />
          <button
            id="country-search-btn"
            onClick={() => fetchCountry()}
            disabled={loading}
            className="btn-glow px-4 py-2.5 rounded-xl bg-gradient-to-r from-green-500 to-teal-600 text-white font-semibold text-sm disabled:opacity-60 cursor-pointer"
          >
            {loading ? <div className="spinner" /> : "🔍"}
          </button>
        </div>
        {/* Quick buttons */}
        <div className="flex flex-wrap gap-1.5">
          {QUICK.map((c) => (
            <button
              key={c}
              onClick={() => { setQuery(c); fetchCountry(c); }}
              className="px-2.5 py-1 rounded-lg text-xs font-medium bg-white/5 border border-white/8 text-slate-400 hover:text-slate-200 hover:bg-white/10 transition-all cursor-pointer"
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* ── Country display ── */}
      <div className="flex-1 flex flex-col justify-center min-h-[180px]">
        {!country && !loading && !error && (
          <div className="flex flex-col items-center justify-center h-full gap-3 text-slate-500">
            <span className="text-5xl">🗺️</span>
            <p className="text-sm">Search any country in the world!</p>
          </div>
        )}

        {loading && (
          <div className="flex flex-col items-center justify-center h-full gap-3">
            <div className="spinner" />
            <p className="text-sm text-slate-400">Looking up country…</p>
          </div>
        )}

        {error && (
          <div className="px-3 py-2 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
            ⚠️ {error}
          </div>
        )}

        {country && !loading && (
          <div className="flex flex-col gap-3 fade-up">
            {/* Flag + name */}
            <div className="flex items-center gap-4 px-4 py-3 rounded-2xl bg-white/5 border border-white/8">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={country.flags.png}
                alt={country.flags.alt ?? `Flag of ${country.name.common}`}
                className="h-14 w-auto rounded-md shadow-md object-cover"
              />
              <div>
                <h3 className="text-xl font-extrabold text-white" style={{ fontFamily: "var(--font-display)" }}>
                  {country.name.common}
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">{country.name.official}</p>
                <div className="flex gap-1 mt-1 flex-wrap">
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-green-500/15 text-green-300 border border-green-500/25">
                    {country.region}
                  </span>
                  {country.subregion && (
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 text-slate-400 border border-white/10">
                      {country.subregion}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Info grid */}
            <div className="grid grid-cols-2 gap-2">
              {[
                { icon: "🏙️", label: "Capital",    value: country.capital?.join(", ") ?? "N/A" },
                { icon: "👥", label: "Population",  value: fmtNum(country.population) },
                { icon: "📏", label: "Area",         value: `${fmtNum(country.area)} km²` },
                { icon: "🕐", label: "Timezone",    value: country.timezones[0] },
                {
                  icon: "💰", label: "Currency",
                  value: Object.values(country.currencies ?? {})
                    .map((c) => `${c.name}${c.symbol ? ` (${c.symbol})` : ""}`)
                    .join(", ") || "N/A",
                },
                {
                  icon: "🗣️", label: "Languages",
                  value: Object.values(country.languages ?? {}).slice(0, 3).join(", ") || "N/A",
                },
              ].map((item) => (
                <div key={item.label} className="px-3 py-2 rounded-xl bg-white/5 border border-white/8">
                  <p className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider">
                    {item.icon} {item.label}
                  </p>
                  <p className="text-xs font-medium text-slate-200 mt-0.5 truncate" title={item.value}>
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
