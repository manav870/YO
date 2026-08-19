import { useState } from "react";
import { GREETINGS } from "../data/content";
import Reveal from "./Reveal";

const TILTS = ["-rotate-1", "rotate-1", "rotate-0", "-rotate-2", "rotate-2"];

export default function WorldGrid() {
  const [said, setSaid] = useState<Set<number>>(new Set());

  const toggle = (i: number) => {
    setSaid((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  };

  return (
    <section id="world" className="relative border-b-2 border-ink bg-paper">
      <div className="mx-auto max-w-6xl px-4 py-20 md:px-8 md:py-28">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="font-mono text-xs tracking-[0.25em] text-cobalt">
                02 — FIELD TRANSLATIONS
              </p>
              <h2 className="mt-3 font-display text-5xl font-extrabold tracking-tight md:text-7xl">
                SAY YO IN
                <br />
                16 LANGUAGES<span className="text-signal">.</span>
              </h2>
            </div>
            <div className="shadow-hard-sun border-2 border-ink bg-paper px-5 py-3 text-right">
              <p className="font-mono text-[10px] tracking-[0.2em] text-ink/60">
                GREETINGS DELIVERED
              </p>
              <p className="font-display text-3xl font-extrabold tracking-tight">
                {said.size}
                <span className="text-ink/40">/{GREETINGS.length}</span>
              </p>
              {said.size === GREETINGS.length && (
                <p className="font-mono text-[10px] tracking-[0.2em] text-signal">
                  ★ CERTIFIED POLYGLOT
                </p>
              )}
            </div>
          </div>
        </Reveal>

        <p className="mt-6 max-w-md text-sm leading-relaxed text-ink/70">
          Tap a card the first time you say it out loud. No witnesses required. Pronounce it badly —
          that's how all of them were learned.
        </p>

        <div className="mt-12 grid grid-cols-2 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {GREETINGS.map((g, i) => {
            const isSaid = said.has(i);
            const darkCard = i % 5 === 0;
            const accent = i % 7 === 3;
            return (
              <Reveal key={g.g} delay={(i % 4) * 70}>
                <button
                  type="button"
                  onClick={() => toggle(i)}
                  aria-pressed={isSaid}
                  className={`group w-full border-2 border-ink p-5 text-left transition-all duration-200 hover:-translate-y-1.5 hover:rotate-0 hover:shadow-hard ${TILTS[i % TILTS.length]} ${
                    darkCard ? "bg-ink text-paper" : isSaid ? "bg-sun" : "bg-paper"
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.2em]">
                    <span className={darkCard ? "text-paper/60" : "text-ink/50"}>
                      {String(i + 1).padStart(2, "0")} / {g.place.toUpperCase()}
                    </span>
                    {isSaid ? (
                      <span className="bg-signal px-1.5 py-0.5 font-bold text-paper">✓ SAID</span>
                    ) : (
                      <span
                        className={`opacity-0 transition-opacity group-hover:opacity-100 ${
                          darkCard ? "text-paper/70" : "text-ink/60"
                        }`}
                      >
                        + SAY
                      </span>
                    )}
                  </div>
                  <p
                    className={`mt-4 font-display text-4xl font-extrabold leading-none tracking-tight ${
                      accent && !darkCard ? "text-signal" : ""
                    }`}
                  >
                    {g.g}
                  </p>
                  <p
                    className={`mt-2 font-mono text-[11px] tracking-widest ${
                      darkCard ? "text-sun" : "text-cobalt"
                    }`}
                  >
                    /{g.pron}/
                  </p>
                  <p
                    className={`mt-3 text-xs leading-relaxed ${
                      darkCard ? "text-paper/70" : "text-ink/70"
                    }`}
                  >
                    {g.note}
                  </p>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
