"use client";

import { useState } from "react";

// ── Types ──────────────────────────────────────────────────
// JokeAPI v2 returns either a single-part or two-part joke
interface JokeSingle {
  type: "single";
  joke: string;
  category: string;
  id: number;
}
interface JokeTwoPart {
  type: "twopart";
  setup: string;
  delivery: string;
  category: string;
  id: number;
}
type Joke = JokeSingle | JokeTwoPart;

// Category badge colours
const CATEGORY_COLORS: Record<string, string> = {
  Programming: "from-cyan-500 to-blue-500",
  Misc:        "from-violet-500 to-purple-600",
  Dark:        "from-gray-600 to-gray-800",
  Pun:         "from-pink-500 to-rose-600",
  Spooky:      "from-orange-600 to-red-700",
  Christmas:   "from-red-500 to-green-600",
};

// Available categories the user can filter by
const CATEGORIES = ["Any", "Programming", "Misc", "Pun", "Spooky", "Christmas"];

export default function JokeCard() {
  const [joke, setJoke]                 = useState<Joke | null>(null);
  const [punchlineVisible, setPunchline] = useState(false);
  const [loading, setLoading]           = useState(false);
  const [error, setError]               = useState<string | null>(null);
  const [category, setCategory]         = useState("Any");

  // ── Fetch a random joke from JokeAPI v2 ───────────────
  async function fetchJoke() {
    setLoading(true);
    setError(null);
    setPunchline(false);
    try {
      const cat = category === "Any" ? "Any" : category;
      // safemode=true avoids offensive content; lang=en for English
      const res = await fetch(
        `https://v2.jokeapi.dev/joke/${cat}?safe-mode&lang=en`
      );
      if (!res.ok) throw new Error(`API error: ${res.status}`);
      const data: Joke = await res.json();
      setJoke(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch joke.");
    } finally {
      setLoading(false);
    }
  }

  const badgeClass =
    joke ? (CATEGORY_COLORS[joke.category] ?? "from-violet-500 to-purple-600") : "";

  // For display: normalise single/twopart jokes to setup + punchline
  const setup     = joke ? (joke.type === "twopart" ? joke.setup   : joke.joke)        : "";
  const punchline = joke ? (joke.type === "twopart" ? joke.delivery : null)             : null;

  return (
    <div className="glass p-6 flex flex-col gap-5 h-full">
      {/* ── Header ── */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-pink-500 to-rose-500 flex items-center justify-center text-2xl shadow-lg">
            😄
          </div>
          <div>
            <h2
              className="text-lg font-bold text-white"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Joke Generator
            </h2>
            <p className="text-xs text-slate-400">JokeAPI v2 · Safe mode on</p>
          </div>
        </div>
        <span className="text-[10px] font-semibold px-2 py-1 rounded-full bg-pink-500/10 text-pink-300 border border-pink-500/20 whitespace-nowrap">
          jokeapi.dev
        </span>
      </div>

      {/* ── Category filter ── */}
      <div className="flex flex-wrap gap-1.5">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer ${
              category === c
                ? "bg-pink-500/25 text-pink-300 border border-pink-500/40"
                : "bg-white/5 text-slate-400 border border-white/8 hover:text-slate-200 hover:bg-white/10"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* ── Joke display ── */}
      <div className="flex-1 flex flex-col justify-center min-h-[180px]">
        {!joke && !loading && !error && (
          <div className="flex flex-col items-center justify-center h-full gap-3 text-slate-500">
            <span className="text-5xl">🎭</span>
            <p className="text-sm text-center">Ready to laugh? Click below!</p>
          </div>
        )}

        {loading && (
          <div className="flex flex-col items-center justify-center h-full gap-3">
            <div className="spinner" />
            <p className="text-sm text-slate-400">Crafting a joke…</p>
          </div>
        )}

        {error && (
          <div className="px-3 py-2 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
            ⚠️ {error}
          </div>
        )}

        {joke && !loading && (
          <div className="flex flex-col gap-3 fade-up">
            {/* Category badge */}
            <span
              className={`self-start text-[11px] font-bold px-3 py-1 rounded-full bg-gradient-to-r ${badgeClass} text-white capitalize tracking-wide`}
            >
              {joke.category}
            </span>

            {/* Setup / single joke */}
            <div className="px-4 py-4 rounded-2xl bg-white/5 border border-white/8">
              {joke.type === "twopart" && (
                <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-2">
                  Setup
                </p>
              )}
              <p className="text-slate-200 text-base leading-relaxed font-medium">{setup}</p>
            </div>

            {/* Punchline (two-part only) */}
            {joke.type === "twopart" && (
              punchlineVisible ? (
                <div className="px-4 py-4 rounded-2xl bg-gradient-to-br from-pink-500/10 to-rose-500/10 border border-pink-500/20 fade-up">
                  <p className="text-[11px] font-semibold text-pink-400 uppercase tracking-wider mb-2">
                    💥 Punchline
                  </p>
                  <p className="text-white text-base leading-relaxed font-semibold">{punchline}</p>
                </div>
              ) : (
                <div className="px-4 py-3 rounded-2xl bg-white/3 border border-white/5 flex items-center justify-center">
                  <span className="text-slate-500 text-sm italic">Punchline hidden… click to reveal 👇</span>
                </div>
              )
            )}
          </div>
        )}
      </div>

      {/* ── Actions ── */}
      <div className="flex gap-2 flex-wrap">
        <button
          id="joke-get-btn"
          onClick={fetchJoke}
          disabled={loading}
          className="btn-glow flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-pink-500 to-rose-500 text-white font-semibold text-sm disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer min-w-[120px]"
        >
          {loading ? <div className="spinner" /> : <span>🎲</span>}
          {loading ? "Loading…" : joke ? "Next Joke" : "Get Joke"}
        </button>

        {/* Reveal button — only for two-part jokes before punchline is shown */}
        {joke?.type === "twopart" && !punchlineVisible && (
          <button
            id="punchline-reveal-btn"
            onClick={() => setPunchline(true)}
            className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-slate-300 text-sm font-medium hover:bg-white/10 transition-colors cursor-pointer"
          >
            👀 Reveal
          </button>
        )}
      </div>
    </div>
  );
}
