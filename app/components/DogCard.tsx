"use client";

import { useState } from "react";

// ── Types ──────────────────────────────────────────────────
interface DogApiResponse {
  message: string; // image URL
  status: string;
}

// ── Utility: parse breed name from dog.ceo URL ─────────────
function parseBreed(url: string): string {
  // URL pattern: https://images.dog.ceo/breeds/<breed-slug>/filename.jpg
  const match = url.match(/breeds\/([^/]+)/);
  if (!match) return "Unknown";
  // Convert slug like "hound-afghan" → "Afghan Hound"
  return match[1]
    .split("-")
    .reverse()
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

export default function DogCard() {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [breed, setBreed] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  // ── Fetch a random dog image ───────────────────────────
  async function fetchDog() {
    setLoading(true);
    setError(null);
    setCopied(false);
    try {
      const res = await fetch("https://dog.ceo/api/breeds/image/random");
      if (!res.ok) throw new Error(`API error: ${res.status}`);
      const data: DogApiResponse = await res.json();
      setImageUrl(data.message);
      setBreed(parseBreed(data.message));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch dog image.");
    } finally {
      setLoading(false);
    }
  }

  // ── Copy image URL to clipboard ────────────────────────
  async function copyUrl() {
    if (!imageUrl) return;
    try {
      await navigator.clipboard.writeText(imageUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setError("Clipboard access denied.");
    }
  }

  return (
    <div className="glass p-6 flex flex-col gap-5 h-full">
      {/* ── Header ── */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-2xl shadow-lg">
            🐶
          </div>
          <div>
            <h2 className="text-lg font-bold text-white" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
              Dog Finder
            </h2>
            <p className="text-xs text-slate-400">Random dog images by breed</p>
          </div>
        </div>
        <span className="text-[10px] font-semibold px-2 py-1 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/20 whitespace-nowrap">
          dog.ceo
        </span>
      </div>

      {/* ── Image area ── */}
      <div className="relative w-full rounded-2xl overflow-hidden bg-white/5 border border-white/8 aspect-[4/3]">
        {!imageUrl && !loading && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-slate-500">
            <span className="text-5xl">🐾</span>
            <p className="text-sm">Click &quot;Get Dog&quot; to fetch!</p>
          </div>
        )}

        {loading && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/40 z-10">
            <div className="flex flex-col items-center gap-3">
              <div className="spinner" />
              <p className="text-sm text-slate-300">Fetching doggo…</p>
            </div>
          </div>
        )}

        {imageUrl && !loading && (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imageUrl}
              alt={`Random ${breed}`}
              className="w-full h-full object-cover fade-up"
            />
            {/* Breed overlay */}
            <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 to-transparent px-4 py-3">
              <span className="text-sm font-semibold text-white">🏷️ {breed}</span>
            </div>
          </>
        )}
      </div>

      {/* ── Info row ── */}
      {imageUrl && (
        <div className="flex flex-col gap-2 text-sm fade-up">
          <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/5">
            <span className="text-slate-400 shrink-0">🔗 URL</span>
            <span className="text-slate-300 truncate text-xs">{imageUrl}</span>
          </div>
        </div>
      )}

      {/* ── Error ── */}
      {error && (
        <div className="px-3 py-2 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
          ⚠️ {error}
        </div>
      )}

      {/* ── Actions ── */}
      <div className="flex gap-2 mt-auto">
        <button
          id="dog-get-btn"
          onClick={fetchDog}
          disabled={loading}
          className="btn-glow flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-white font-semibold text-sm disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
        >
          {loading ? <div className="spinner" /> : <span>🐕</span>}
          {loading ? "Loading…" : "Get Dog"}
        </button>

        {imageUrl && (
          <button
            id="dog-copy-btn"
            onClick={copyUrl}
            className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-slate-300 text-sm font-medium hover:bg-white/10 transition-colors cursor-pointer"
          >
            {copied ? "✅ Copied!" : "📋 Copy URL"}
          </button>
        )}
      </div>
    </div>
  );
}
