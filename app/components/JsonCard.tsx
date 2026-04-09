"use client";

import { useState } from "react";

// ── Types ──────────────────────────────────────────────────
type ResourceType = "posts" | "comments" | "albums" | "photos";

interface Post   { id: number; userId: number; title: string; body: string }
interface Comment { id: number; postId: number; name: string; email: string; body: string }
interface Album  { id: number; userId: number; title: string }
interface Photo  { id: number; albumId: number; title: string; url: string; thumbnailUrl: string }

type AnyResource = Post | Comment | Album | Photo;

const TABS: { label: string; value: ResourceType; icon: string; color: string }[] = [
  { label: "Posts",    value: "posts",    icon: "📝", color: "from-violet-500 to-purple-600" },
  { label: "Comments", value: "comments", icon: "💬", color: "from-blue-500 to-cyan-500" },
  { label: "Albums",   value: "albums",   icon: "🎵", color: "from-fuchsia-500 to-pink-600" },
  { label: "Photos",   value: "photos",   icon: "🖼️", color: "from-orange-500 to-amber-500" },
];

const BASE = "https://jsonplaceholder.typicode.com";

export default function JsonCard() {
  const [activeTab, setActiveTab] = useState<ResourceType>("posts");
  const [idInput, setIdInput]     = useState<string>("");
  const [results, setResults]     = useState<AnyResource[] | null>(null);
  const [loading, setLoading]     = useState(false);
  const [error, setError]         = useState<string | null>(null);

  // ── Fetch from JSONPlaceholder ─────────────────────────
  async function fetchData() {
    setLoading(true);
    setError(null);
    setResults(null);
    try {
      const id = idInput.trim() ? `/${idInput.trim()}` : "";
      // When fetching a single item it returns an object; list returns array
      const url = `${BASE}/${activeTab}${id}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error(`API error: ${res.status} — resource not found`);
      const data = await res.json();
      // Normalize: API returns single object or array.
      // Limit list to first 10 items to keep UI clean.
      const normalized: AnyResource[] = Array.isArray(data) ? data.slice(0, 10) : [data];
      setResults(normalized);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Fetch failed.");
    } finally {
      setLoading(false);
    }
  }

  // ── Render a single result card ────────────────────────
  function renderItem(item: AnyResource, index: number) {
    const base = "px-4 py-3 rounded-xl bg-white/5 border border-white/8 flex flex-col gap-1 fade-up";

    if (activeTab === "posts") {
      const p = item as Post;
      return (
        <div key={p.id} className={base} style={{ animationDelay: `${index * 40}ms` }}>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-violet-500/20 text-violet-300">#{p.id}</span>
            <span className="text-[10px] text-slate-500">User {p.userId}</span>
          </div>
          <p className="text-sm font-semibold text-slate-200 capitalize">{p.title}</p>
          <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">{p.body}</p>
        </div>
      );
    }

    if (activeTab === "comments") {
      const c = item as Comment;
      return (
        <div key={c.id} className={base} style={{ animationDelay: `${index * 40}ms` }}>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-500/20 text-blue-300">#{c.id}</span>
            <span className="text-[10px] text-slate-500 truncate">{c.email}</span>
          </div>
          <p className="text-sm font-semibold text-slate-200 capitalize">{c.name}</p>
          <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">{c.body}</p>
        </div>
      );
    }

    if (activeTab === "albums") {
      const a = item as Album;
      return (
        <div key={a.id} className={base} style={{ animationDelay: `${index * 40}ms` }}>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-fuchsia-500/20 text-fuchsia-300">#{a.id}</span>
            <span className="text-[10px] text-slate-500">User {a.userId}</span>
          </div>
          <p className="text-sm font-semibold text-slate-200 capitalize">{a.title}</p>
        </div>
      );
    }

    if (activeTab === "photos") {
      const ph = item as Photo;
      return (
        <div key={ph.id} className={`${base} flex-row items-center gap-3`} style={{ animationDelay: `${index * 40}ms` }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={ph.thumbnailUrl}
            alt={ph.title}
            className="w-12 h-12 rounded-lg object-cover shrink-0 bg-white/10"
          />
          <div className="flex flex-col min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-orange-500/20 text-orange-300">#{ph.id}</span>
            </div>
            <p className="text-xs font-medium text-slate-200 capitalize truncate">{ph.title}</p>
          </div>
        </div>
      );
    }

    return null;
  }

  const activeTabMeta = TABS.find((t) => t.value === activeTab)!;

  return (
    <div className="glass p-6 flex flex-col gap-5">
      {/* ── Header ── */}
      <div className="flex items-start justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-2xl shadow-lg">
            📦
          </div>
          <div>
            <h2 className="text-lg font-bold text-white" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
              JSONPlaceholder
            </h2>
            <p className="text-xs text-slate-400">Fake REST API — posts, comments, albums, photos</p>
          </div>
        </div>
        <span className="text-[10px] font-semibold px-2 py-1 rounded-full bg-violet-500/10 text-violet-300 border border-violet-500/20">
          jsonplaceholder
        </span>
      </div>

      {/* ── Tabs ── */}
      <div className="flex gap-1.5 p-1 rounded-xl bg-white/5 border border-white/8" role="tablist">
        {TABS.map((tab) => (
          <button
            key={tab.value}
            role="tab"
            aria-selected={activeTab === tab.value}
            id={`json-tab-${tab.value}`}
            onClick={() => { setActiveTab(tab.value); setResults(null); setError(null); }}
            className={`flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              activeTab === tab.value
                ? `bg-gradient-to-r ${tab.color} text-white shadow-md`
                : "text-slate-400 hover:text-slate-200 hover:bg-white/5"
            }`}
          >
            <span>{tab.icon}</span>
            <span className="hidden sm:inline">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* ── Filter bar ── */}
      <div className="flex gap-2">
        <input
          id="json-id-input"
          type="number"
          min={1}
          max={100}
          value={idInput}
          onChange={(e) => setIdInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && fetchData()}
          placeholder="Enter ID (1–100) or leave empty for list"
          className="flex-1 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-200 text-sm placeholder:text-slate-600 outline-none focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/30 transition-all"
        />
        <button
          id="json-fetch-btn"
          onClick={fetchData}
          disabled={loading}
          className={`btn-glow px-5 py-2.5 rounded-xl bg-gradient-to-r ${activeTabMeta.color} text-white font-semibold text-sm disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap flex items-center gap-2`}
        >
          {loading ? <div className="spinner" /> : <span>🔍</span>}
          {loading ? "Fetching…" : "Fetch"}
        </button>
      </div>

      {/* ── Results ── */}
      <div className="min-h-[200px] max-h-[400px] overflow-y-auto pr-1 flex flex-col gap-2 scrollbar-thin">
        {!results && !loading && !error && (
          <div className="flex flex-col items-center justify-center h-[200px] gap-3 text-slate-500">
            <span className="text-5xl">📂</span>
            <p className="text-sm">Select a resource and click Fetch</p>
          </div>
        )}

        {loading && (
          <div className="flex flex-col items-center justify-center h-[200px] gap-3">
            <div className="spinner" />
            <p className="text-sm text-slate-400">Fetching {activeTab}…</p>
          </div>
        )}

        {error && (
          <div className="px-3 py-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
            ⚠️ {error}
          </div>
        )}

        {results && !loading && (
          <>
            <p className="text-[11px] text-slate-500 font-semibold">
              Showing {results.length} {activeTab}
            </p>
            {results.map((item, i) => renderItem(item, i))}
          </>
        )}
      </div>
    </div>
  );
}
