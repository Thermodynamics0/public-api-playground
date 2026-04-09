"use client";

import { useState } from "react";

// ── Types ──────────────────────────────────────────────────
interface RandomUserResult {
  name: { first: string; last: string; title: string };
  email: string;
  location: { country: string; city: string };
  picture: { large: string; medium: string };
  dob: { age: number };
  phone: string;
  gender: string;
}

interface RandomUserApiResponse {
  results: RandomUserResult[];
}

export default function UserCard() {
  const [user, setUser] = useState<RandomUserResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // ── Fetch a random user ────────────────────────────────
  async function fetchUser() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("https://randomuser.me/api/");
      if (!res.ok) throw new Error(`API error: ${res.status}`);
      const data: RandomUserApiResponse = await res.json();
      setUser(data.results[0]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch user.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="glass p-6 flex flex-col gap-5 h-full">
      {/* ── Header ── */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center text-2xl shadow-lg">
            👤
          </div>
          <div>
            <h2 className="text-lg font-bold text-white" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
              User Profile
            </h2>
            <p className="text-xs text-slate-400">Random user generator</p>
          </div>
        </div>
        <span className="text-[10px] font-semibold px-2 py-1 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 whitespace-nowrap">
          randomuser.me
        </span>
      </div>

      {/* ── User display ── */}
      <div className="flex-1 flex flex-col justify-center min-h-[220px]">
        {!user && !loading && !error && (
          <div className="flex flex-col items-center justify-center h-full gap-3 text-slate-500">
            <span className="text-5xl">🌍</span>
            <p className="text-sm">Generate a random user profile!</p>
          </div>
        )}

        {loading && (
          <div className="flex flex-col items-center justify-center h-full gap-3">
            <div className="spinner" />
            <p className="text-sm text-slate-400">Finding someone…</p>
          </div>
        )}

        {error && (
          <div className="px-3 py-2 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
            ⚠️ {error}
          </div>
        )}

        {user && !loading && (
          <div className="flex flex-col gap-4 fade-up">
            {/* Avatar + name */}
            <div className="flex items-center gap-4">
              <div className="relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={user.picture.large}
                  alt={`${user.name.first} ${user.name.last}`}
                  className="w-20 h-20 rounded-2xl object-cover ring-2 ring-emerald-500/40"
                  style={{ animation: "pulseGlow 3s ease-in-out infinite" }}
                />
                <span className="absolute -bottom-1 -right-1 text-base bg-black rounded-full px-1">
                  {user.gender === "male" ? "👨" : "👩"}
                </span>
              </div>

              <div>
                <h3 className="text-lg font-bold text-white">
                  {user.name.title} {user.name.first} {user.name.last}
                </h3>
                <span className="inline-block mt-1 text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/25">
                  📍 {user.location.city}, {user.location.country}
                </span>
              </div>
            </div>

            {/* Info grid */}
            <div className="grid grid-cols-2 gap-2">
              {[
                { icon: "📧", label: "Email", value: user.email },
                { icon: "🌍", label: "Country", value: user.location.country },
                { icon: "🎂", label: "Age", value: `${user.dob.age} years` },
                { icon: "📱", label: "Phone", value: user.phone },
              ].map((item) => (
                <div
                  key={item.label}
                  className="px-3 py-2 rounded-xl bg-white/5 border border-white/8"
                >
                  <p className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider">
                    {item.icon} {item.label}
                  </p>
                  <p className="text-slate-200 text-xs font-medium mt-0.5 truncate" title={item.value}>
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ── Actions ── */}
      <button
        id="user-get-btn"
        onClick={fetchUser}
        disabled={loading}
        className="btn-glow w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold text-sm disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
      >
        {loading ? <div className="spinner" /> : <span>🎲</span>}
        {loading ? "Loading…" : user ? "Get Another" : "Get User"}
      </button>
    </div>
  );
}
