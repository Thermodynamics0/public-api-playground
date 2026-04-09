import DogCard     from "./components/DogCard";
import JokeCard     from "./components/JokeCard";
import UserCard     from "./components/UserCard";
import WeatherCard  from "./components/WeatherCard";
import PokemonCard  from "./components/PokemonCard";
import CountryCard  from "./components/CountryCard";

export default function Home() {
  return (
    <>
      {/* ══════════════ HERO ══════════════ */}
      <header className="relative overflow-hidden pt-24 pb-20 px-6 text-center">
        {/* Background orbs */}
        <div
          aria-hidden="true"
          className="absolute -top-20 left-1/3 w-[500px] h-[500px] rounded-full bg-indigo-600/10 blur-[120px] pointer-events-none"
          style={{ animation: "float1 10s ease-in-out infinite" }}
        />
        <div
          aria-hidden="true"
          className="absolute top-10 right-1/4 w-[400px] h-[400px] rounded-full bg-violet-600/10 blur-[100px] pointer-events-none"
          style={{ animation: "float2 12s ease-in-out infinite" }}
        />
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] rounded-full bg-fuchsia-600/8 blur-[80px] pointer-events-none"
        />

        <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center gap-5">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-indigo-500/25 bg-indigo-500/8 backdrop-blur-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
            <span className="text-xs font-semibold text-indigo-300 tracking-wider uppercase">
              Live API Explorer
            </span>
          </div>

          {/* Title */}
          <h1
            className="text-6xl sm:text-7xl font-extrabold text-white leading-[1.05] tracking-tight"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Public API
            <br />
            <span className="gradient-text">Playground</span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-slate-400 max-w-lg leading-relaxed">
            Fetch real-time data from six public APIs — dogs, jokes, users,
            weather, Pokémon &amp; countries — all in one place.
          </p>

          {/* CTA scroll hint */}
          <a
            href="#main-content"
            className="mt-2 flex flex-col items-center gap-1.5 text-xs text-slate-600 hover:text-slate-400 transition-colors group"
          >
            <span>Explore below</span>
            <span className="text-lg group-hover:translate-y-1 transition-transform">↓</span>
          </a>
        </div>
      </header>

      {/* ══════════════ MAIN CONTENT ══════════════ */}
      <main
        id="main-content"
        className="max-w-7xl mx-auto px-4 sm:px-6 pb-28 flex flex-col gap-6"
      >
        {/* ── Section divider ── */}
        <SectionLabel dot="bg-indigo-400" label="Required APIs" />

        {/* Row 1 — Dog | Joke | User */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <DogCard />
          <JokeCard />
          <UserCard />
        </div>

        {/* ── Section divider ── */}
        <SectionLabel dot="bg-purple-400" label="Bonus APIs" className="mt-4" />

        {/* Row 2 — Weather | Pokédex | Country */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <WeatherCard />
          <PokemonCard />
          <CountryCard />
        </div>
      </main>

      {/* ══════════════ FOOTER ══════════════ */}
      <footer className="border-t border-white/5 py-10 text-center">
        <p className="text-sm text-slate-500">
          Built with ❤️ using{" "}
          <span className="text-slate-300 font-semibold">Next.js · React · TypeScript · Tailwind CSS</span>
        </p>
        <p className="text-xs text-slate-600 mt-1.5">
          dog.ceo &nbsp;·&nbsp; jokeapi.dev &nbsp;·&nbsp; randomuser.me &nbsp;·&nbsp;
          open-meteo.com &nbsp;·&nbsp; pokeapi.co &nbsp;·&nbsp; restcountries.com
        </p>
      </footer>
    </>
  );
}

/* ── Reusable section divider ── */
function SectionLabel({
  dot,
  label,
  className = "",
}: {
  dot: string;
  label: string;
  className?: string;
}) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <span className={`w-2 h-2 rounded-full ${dot} shrink-0`} />
      <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-slate-500">
        {label}
      </span>
      <div className="flex-1 h-px bg-white/6" />
    </div>
  );
}
