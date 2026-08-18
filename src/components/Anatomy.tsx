import { ANATOMY, O_METER } from "../data/content";
import Reveal from "./Reveal";

export default function Anatomy() {
  return (
    <section id="anatomy" className="bg-dots relative border-b-2 border-ink bg-ink text-paper">
      <div className="mx-auto max-w-6xl px-4 py-20 md:px-8 md:py-28">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.35fr] lg:gap-20">
          {/* sticky rail */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <p className="font-mono text-xs tracking-[0.25em] text-signal">03 — FIELD NOTES</p>
              <h2 className="mt-4 font-display text-5xl font-extrabold leading-[0.95] tracking-tight md:text-6xl">
                ANATOMY
                <br />
                OF A YO
                <span className="text-signal">.</span>
              </h2>
              <div className="mt-10 flex items-center gap-6">
                <svg
                  viewBox="0 0 100 100"
                  className="spin-slow h-20 w-20 shrink-0 text-signal"
                  aria-hidden="true"
                >
                  <g fill="currentColor">
                    <rect x="45" y="2" width="10" height="96" />
                    <rect x="45" y="2" width="10" height="96" transform="rotate(45 50 50)" />
                    <rect x="45" y="2" width="10" height="96" transform="rotate(90 50 50)" />
                    <rect x="45" y="2" width="10" height="96" transform="rotate(135 50 50)" />
                  </g>
                </svg>
                <div>
                  <p className="font-display text-6xl font-extrabold tracking-tight text-sun md:text-7xl">
                    /JOʊ/
                  </p>
                  <p className="mt-2 font-mono text-[10px] tracking-[0.25em] text-paper/60">
                    ONE VOWEL · ONE BREATH · INFINITE RANGE
                  </p>
                </div>
              </div>
              <p className="mt-10 max-w-sm text-sm leading-relaxed text-paper/70">
                Five field notes from the department of casual address. Read them in order, out of
                order, or the way you already knew them all along — you knew them.
              </p>
            </Reveal>
          </div>

          {/* scrolling notes */}
          <div>
            {ANATOMY.map((b, i) => (
              <Reveal key={b.no} delay={i * 40}>
                <article className="border-t-2 border-paper/25 py-8 first:border-t-0 first:pt-0 md:py-10">
                  <div className="flex items-baseline gap-5">
                    <span className="font-mono text-sm font-bold text-signal">{b.no}</span>
                    <h3 className="font-display text-2xl font-extrabold tracking-tight md:text-3xl">
                      {b.title}
                    </h3>
                  </div>
                  <p className="mt-4 max-w-xl text-sm leading-relaxed text-paper/75 md:text-base">
                    {b.body}
                  </p>
                  {b.no === "03" && (
                    <div className="mt-6 max-w-xl space-y-2">
                      {O_METER.map((m, j) => (
                        <div key={m.o} className="flex items-center gap-4">
                          <span className="w-20 shrink-0 font-mono text-xs font-bold">{m.o}</span>
                          <div className="h-3 flex-1 border border-paper/30 bg-paper/10">
                            <div
                              className="h-full bg-signal"
                              style={{ width: `${20 + j * 20}%` }}
                            />
                          </div>
                          <span className="hidden w-48 shrink-0 font-mono text-[10px] tracking-wide text-paper/60 sm:block">
                            {m.label}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
