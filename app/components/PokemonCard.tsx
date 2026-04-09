"use client";

import { useState } from "react";

// ── Types ──────────────────────────────────────────────────
interface PokemonSprites {
  front_default: string;
  front_shiny: string;
}
interface PokemonStat {
  base_stat: number;
  stat: { name: string };
}
interface PokemonType {
  type: { name: string };
}
interface Pokemon {
  id: number;
  name: string;
  height: number;
  weight: number;
  base_experience: number;
  sprites: PokemonSprites;
  stats: PokemonStat[];
  types: PokemonType[];
}

// ── Type colour mapping ────────────────────────────────────
const TYPE_COLORS: Record<string, string> = {
  fire: "from-orange-500 to-red-500",    water: "from-blue-400 to-cyan-500",
  grass: "from-green-400 to-emerald-500", electric: "from-yellow-400 to-amber-500",
  psychic: "from-pink-500 to-rose-600",  ice: "from-cyan-300 to-sky-500",
  dragon: "from-indigo-500 to-violet-600", dark: "from-gray-600 to-gray-800",
  fairy: "from-pink-300 to-fuchsia-500", normal: "from-slate-400 to-slate-600",
  fighting: "from-red-600 to-orange-700", poison: "from-purple-500 to-violet-600",
  ground: "from-amber-600 to-yellow-700", rock: "from-stone-500 to-stone-700",
  ghost: "from-purple-700 to-indigo-800", steel: "from-slate-400 to-blue-500",
  bug: "from-lime-500 to-green-600",     flying: "from-sky-300 to-indigo-400",
};

// Stat short-names
const STAT_SHORT: Record<string, string> = {
  hp: "HP", attack: "ATK", defense: "DEF",
  "special-attack": "SpA", "special-defense": "SpD", speed: "SPD",
};

// Total Pokémon count (Gen I–IX)
const MAX_POKEMON = 1025;

export default function PokemonCard() {
  const [query, setQuery]     = useState("");
  const [poke, setPoke]       = useState<Pokemon | null>(null);
  const [shiny, setShiny]     = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState<string | null>(null);

  // ── Fetch pokemon by name or id ────────────────────────
  async function fetchPokemon(nameOrId?: string | number) {
    const q = nameOrId ?? query.trim().toLowerCase();
    if (!q) { setError("Enter a Pokémon name or number."); return; }
    setLoading(true);
    setError(null);
    setShiny(false);
    try {
      const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${q}`);
      if (!res.ok) throw new Error(`Pokémon not found: "${q}"`);
      const data: Pokemon = await res.json();
      setPoke(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Fetch failed.");
      setPoke(null);
    } finally {
      setLoading(false);
    }
  }

  // ── Random pokemon ─────────────────────────────────────
  function fetchRandom() {
    const id = Math.floor(Math.random() * MAX_POKEMON) + 1;
    setQuery(String(id));
    fetchPokemon(id);
  }

  const primaryType  = poke?.types[0]?.type.name ?? "normal";
  const gradient     = TYPE_COLORS[primaryType] ?? "from-slate-500 to-slate-700";
  const sprite       = shiny ? poke?.sprites.front_shiny : poke?.sprites.front_default;

  return (
    <div className="glass p-6 flex flex-col gap-5 h-full">
      {/* ── Header ── */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-yellow-400 to-red-500 flex items-center justify-center text-2xl shadow-lg">
            ⚡
          </div>
          <div>
            <h2 className="text-lg font-bold text-white" style={{ fontFamily: "var(--font-display)" }}>
              Pokédex
            </h2>
            <p className="text-xs text-slate-400">PokéAPI • Search 1025 Pokémon</p>
          </div>
        </div>
        <span className="text-[10px] font-semibold px-2 py-1 rounded-full bg-yellow-500/10 text-yellow-300 border border-yellow-500/20 whitespace-nowrap">
          pokeapi.co
        </span>
      </div>

      {/* ── Search bar ── */}
      <div className="flex gap-2">
        <input
          id="pokemon-input"
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && fetchPokemon()}
          placeholder="Name or number (e.g. pikachu, 25)"
          className="flex-1 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-200 text-sm placeholder:text-slate-600 outline-none focus:border-yellow-500/50 focus:ring-1 focus:ring-yellow-500/30 transition-all"
        />
      </div>

      {/* ── Pokemon display ── */}
      <div className="flex-1 flex flex-col justify-center min-h-[210px]">
        {!poke && !loading && !error && (
          <div className="flex flex-col items-center justify-center h-full gap-3 text-slate-500">
            <span className="text-5xl">🔴</span>
            <p className="text-sm">Search a Pokémon to get started!</p>
          </div>
        )}

        {loading && (
          <div className="flex flex-col items-center justify-center h-full gap-3">
            <div className="spinner" />
            <p className="text-sm text-slate-400">Fetching Pokémon data…</p>
          </div>
        )}

        {error && (
          <div className="px-3 py-2 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
            ⚠️ {error}
          </div>
        )}

        {poke && !loading && (
          <div className="flex flex-col gap-3 fade-up">
            {/* Sprite + name band */}
            <div className={`flex items-center gap-4 px-4 py-3 rounded-2xl bg-gradient-to-r ${gradient} bg-opacity-20`}>
              {sprite && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={sprite}
                  alt={poke.name}
                  className="w-20 h-20 object-contain drop-shadow-lg cursor-pointer"
                  title="Click to toggle shiny"
                  onClick={() => setShiny((s) => !s)}
                />
              )}
              <div>
                <p className="text-[11px] text-white/60 font-bold">#{String(poke.id).padStart(4, "0")}</p>
                <h3 className="text-xl font-extrabold text-white capitalize" style={{ fontFamily: "var(--font-display)" }}>
                  {poke.name}
                </h3>
                <div className="flex gap-1 mt-1 flex-wrap">
                  {poke.types.map((t) => (
                    <span
                      key={t.type.name}
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full capitalize text-white bg-gradient-to-r ${TYPE_COLORS[t.type.name] ?? "from-slate-500 to-slate-700"}`}
                    >
                      {t.type.name}
                    </span>
                  ))}
                  {shiny && (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-yellow-400/20 text-yellow-300 border border-yellow-400/30">
                      ✨ Shiny
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Quick stats */}
            <div className="grid grid-cols-3 gap-1.5">
              {poke.stats.slice(0, 6).map((s) => (
                <div key={s.stat.name} className="px-2 py-1.5 rounded-xl bg-white/5 border border-white/8 text-center">
                  <p className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">
                    {STAT_SHORT[s.stat.name] ?? s.stat.name}
                  </p>
                  <p className="text-sm font-bold text-slate-200">{s.base_stat}</p>
                  {/* Stat bar */}
                  <div className="mt-1 h-1 rounded-full bg-white/10 overflow-hidden">
                    <div
                      className={`h-full rounded-full bg-gradient-to-r ${gradient}`}
                      style={{ width: `${Math.min((s.base_stat / 255) * 100, 100)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Height / Weight / Exp */}
            <div className="flex gap-2 text-xs text-slate-400">
              <span>📏 {(poke.height * 10)}cm</span>
              <span>⚖️ {(poke.weight / 10)}kg</span>
              <span>✨ {poke.base_experience} XP</span>
              <span className="ml-auto text-slate-600 text-[10px]">Tap sprite for shiny</span>
            </div>
          </div>
        )}
      </div>

      {/* ── Actions ── */}
      <div className="flex gap-2">
        <button
          id="pokemon-search-btn"
          onClick={() => fetchPokemon()}
          disabled={loading}
          className="btn-glow flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-yellow-500 to-red-500 text-white font-semibold text-sm disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
        >
          {loading ? <div className="spinner" /> : <span>🔍</span>}
          {loading ? "Loading…" : "Search"}
        </button>
        <button
          id="pokemon-random-btn"
          onClick={fetchRandom}
          disabled={loading}
          className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-slate-300 text-sm font-medium hover:bg-white/10 transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
        >
          🎲 Random
        </button>
      </div>
    </div>
  );
}
