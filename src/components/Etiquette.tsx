import { RULES } from "../data/content";
import Reveal from "./Reveal";

export default function Etiquette() {
  return (
    <section id="etiquette" className="relative border-b-2 border-ink">
      <div className="mx-auto max-w-6xl px-4 py-10 md:px-8 md:py-28">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="font-mono text-xs tracking-[0.25em] text-cobalt">04 — HOUSE RULES</p>
              <h2 className="mt-3 font-display text-5xl font-extrabold tracking-tight md:text-7xl">
                YO ETIQUETTE<span className="text-signal">.</span>
              </h2>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-ink/70">
              Six rules. Not enforced by anyone. Observed by people with taste. Broken proudly by
              everyone else.
            </p>
          </div>
        </Reveal>

        <div className="mt-6 grid grid-cols-1 gap-2 md:mt-12 md:grid-cols-2 md:gap-5 lg:grid-cols-3">
          {RULES.map((r, i) => (
            <Reveal
              key={r.t}
              delay={(i % 3) * 90}
              className={i % 2 === 1 ? "translate-x-4 md:translate-x-0" : ""}
            >
              <div className="group shadow-hard-sm h-full border-2 border-ink bg-paper p-3 transition-all duration-200 hover:-translate-y-1.5 hover:bg-sun md:p-6">
                <div className="flex items-start justify-between">
                  <span className="text-outline-ink font-display text-3xl font-extrabold leading-none transition-colors duration-200 group-hover:text-signal group-hover:[-webkit-text-stroke:0px] md:text-6xl">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="mt-2 inline-block h-3 w-3 rotate-45 border-2 border-ink bg-signal transition-transform duration-300 group-hover:rotate-[135deg]" />
                </div>
                <h3 className="mt-2 font-display text-base font-extrabold leading-tight tracking-tight md:mt-5 md:text-xl">
                  {r.t}
                </h3>
                <p className="mt-1 text-xs leading-snug text-ink/70 md:mt-3 md:text-sm md:leading-relaxed">
                  {r.d}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <div className="mt-14 flex flex-col items-center gap-3 border-2 border-dashed border-ink/50 px-6 py-8 text-center">
            <p className="font-mono text-[11px] tracking-[0.3em] text-ink/50">
              BY SCROLLING THIS FAR YOU HAVE ALREADY BROKEN RULE 01
            </p>
            <p className="font-display text-2xl font-extrabold tracking-tight md:text-3xl">
              WELCOME TO THE CLUB<span className="text-signal">.</span>
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
