import { useEffect, useState } from "react";
import { Footer, TopBar } from "./components/Chrome";
import WaveMachine from "./components/WaveMachine";
import WorldGrid from "./components/WorldGrid";
import Anatomy from "./components/Anatomy";
import Etiquette from "./components/Etiquette";
import Marquee from "./components/Marquee";
import Reveal from "./components/Reveal";
import { useScramble } from "./hooks/useScramble";
import {
  MARQUEE_ROW_A,
  MARQUEE_ROW_B,
  SCRAMBLE_WORDS,
  STATS,
  todLabel,
} from "./data/content";

function StarBurst({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <g fill="currentColor">
        <rect x="45" y="2" width="10" height="96" />
        <rect x="45" y="2" width="10" height="96" transform="rotate(45 50 50)" />
        <rect x="45" y="2" width="10" height="96" transform="rotate(90 50 50)" />
        <rect x="45" y="2" width="10" height="96" transform="rotate(135 50 50)" />
      </g>
    </svg>
  );
}

function Hero() {
  const word = useScramble(SCRAMBLE_WORDS);
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const time = now.toLocaleTimeString("en-GB", { hour12: false });

  return (
    <header id="top" className="bg-rules relative overflow-hidden pt-24 md:pt-28">
      <div className="pointer-events-none absolute -right-28 -top-28 text-signal/15 md:-right-16 md:-top-16">
        <StarBurst className="spin-slow h-[340px] w-[340px] md:h-[520px] md:w-[520px]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 md:px-8">
        <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.25em] text-ink/60 md:text-[11px]">
          <p>A FIELD MANUAL FOR THE UNIVERSAL GREETING</p>
          <p className="hidden sm:block">EST. 2026 — REV. {new Date().getFullYear()}</p>
        </div>

        <h1 className="mt-6 whitespace-nowrap font-display text-[clamp(4.5rem,17vw,16rem)] font-extrabold leading-[0.85] tracking-[-0.04em]">
          {word}
          <span className="text-signal">.</span>
        </h1>

        <div className="mt-10 grid gap-8 border-t-2 border-ink pt-8 md:grid-cols-3">
          <div className="md:col-span-2">
            <p className="max-w-xl text-lg leading-relaxed md:text-xl">
              One sound. Every planet. This is the operating manual for{" "}
              <em className="font-semibold not-italic underline decoration-signal decoration-4 underline-offset-4">
                yo
              </em>{" "}
              — the shortest, laziest, most universally accepted greeting in human history. Learn
              to throw it. Learn to receive it.{" "}
              <span className="font-semibold">Never yo a yo.</span>
            </p>
            <div className="mt-6 flex flex-wrap gap-x-8 gap-y-2 font-mono text-[10px] tracking-[0.2em] text-ink/50">
              <span>PART OF SPEECH: INTERJECTION</span>
              <span>SYLLABLES: 1</span>
              <span>FORMALITY: 0/10</span>
            </div>
          </div>

          <div className="shadow-hard-sm w-fit border-2 border-ink bg-cream px-5 py-4">
            <p className="font-mono text-[10px] tracking-[0.25em] text-ink/60">
              RIGHT NOW, LOCAL
            </p>
            <p className="mt-1 font-display text-4xl font-extrabold tracking-tight tabular-nums">
              {time}
            </p>
            <p className="mt-2 font-mono text-[10px] tracking-[0.18em] text-signal">
              → {todLabel(now.getHours()).toUpperCase()}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between py-8 font-mono text-[10px] tracking-[0.25em] text-ink/50">
          <p className="flex items-center gap-2">
            SCROLL — THE MACHINE IS BELOW
            <span className="animate-bounce inline-block text-signal">↓</span>
          </p>
          <p className="hidden sm:block">/JOʊ/ · ONE BREATH · SHIPS WORLDWIDE</p>
        </div>
      </div>
    </header>
  );
}

function StatsStrip() {
  return (
    <section className="border-b-2 border-ink bg-ink text-paper">
      <div className="mx-auto grid max-w-6xl grid-cols-2 md:grid-cols-4">
        {STATS.map((s, i) => (
          <Reveal key={s.l} delay={i * 80} className={i > 0 ? "border-l-2 border-paper/15" : ""}>
            <div className="px-4 py-7 md:px-6">
              <p className="font-display text-3xl font-extrabold tracking-tight text-sun md:text-4xl">
                {s.n}
              </p>
              <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-paper/55">
                {s.l}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export default function App() {
  return (
    <div className="min-h-screen overflow-x-clip">
      <div className="noise-layer" aria-hidden="true" />
      <TopBar />
      <main>
        <Hero />
        <Marquee items={MARQUEE_ROW_A} speed={34} />
        <WaveMachine />
        <Marquee items={MARQUEE_ROW_B} reverse dark speed={40} />
        <WorldGrid />
        <StatsStrip />
        <Anatomy />
        <Etiquette />
      </main>
      <Footer />
    </div>
  );
}
