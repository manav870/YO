import { useCallback, useRef, useState, type CSSProperties } from "react";
import { YO_FLAVOR } from "../data/content";
import Reveal from "./Reveal";

type Particle = {
  id: number;
  word: string;
  left: number;
  dx: number;
  rot: number;
  dur: number;
  size: number;
  color: string;
};

let audioCtx: AudioContext | null = null;

function yoBeep(o: number) {
  try {
    const Ctx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    audioCtx ??= new Ctx();
    if (audioCtx.state === "suspended") void audioCtx.resume();
    const t = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(200 + o * 28, t);
    osc.frequency.exponentialRampToValueAtTime(68, t + 0.22);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(0.1, t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.26);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(t);
    osc.stop(t + 0.3);
  } catch {
    /* silence is also a valid yo */
  }
}

const COLORS = ["text-signal", "text-cobalt", "text-ink"];

function randomYoLength() {
  const roll = Math.random() * 100;

  if (roll < 20) return 1;
  if (roll < 40) return 2;
  if (roll < 60) return 3;
  if (roll < 75) return 4;
  if (roll < 85) return 5;
  if (roll < 98) return 6;
  return 7;
}

export default function WaveMachine() {
  const [count, setCount] = useState(0);
  const [best, setBest] = useState(0);
  const [soundOn, setSoundOn] = useState(true);
  const [word, setWord] = useState("YO");
  const [burst, setBurst] = useState(0);
  const [showWord, setShowWord] = useState(false);
  const [ringKey, setRingKey] = useState(0);
  const [particles, setParticles] = useState<Particle[]>([]);
  const idRef = useRef(0);
  const wordTimerRef = useRef<number | null>(null);

  const push = useCallback(() => {
    const c = count + 1;
    setCount(c);
    const oLen = randomYoLength();
    const w = "Y" + "O".repeat(oLen) + (oLen === 7 ? "!" : "");
    setWord(w);
    setBurst((b) => b + 1);
    setShowWord(true);
    if (wordTimerRef.current !== null) window.clearTimeout(wordTimerRef.current);
    wordTimerRef.current = window.setTimeout(() => setShowWord(false), 1200);
    setRingKey((k) => k + 1);

    if (oLen > best) setBest(oLen);
    if (soundOn) yoBeep(oLen);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const batch: Particle[] = Array.from({ length: 10 }, () => ({
      id: ++idRef.current,
      word: YO_FLAVOR[Math.floor(Math.random() * YO_FLAVOR.length)],
      left: Math.round(Math.random() * 240 - 120),
      dx: Math.round(Math.random() * 180 - 90),
      rot: Math.round(Math.random() * 70 - 35),
      dur: 1 + Math.random() * 0.8,
      size: 16 + Math.round(Math.random() * 26),
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
    }));
    setParticles((p) => [...p, ...batch]);
    const ids = new Set(batch.map((b) => b.id));
    window.setTimeout(() => {
      setParticles((p) => p.filter((pp) => !ids.has(pp.id)));
    }, 2000);
  }, [best, count, soundOn]);

  const globalShare = ((count / 1_200_000_000) * 100).toFixed(5);

  return (
    <section id="machine" className="relative border-b-2 border-ink">
      <div className="mx-auto max-w-6xl px-4 py-20 md:px-8 md:py-28">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="font-mono text-xs tracking-[0.25em] text-cobalt">01 — THE MACHINE</p>
              <h2 className="mt-3 font-display text-5xl font-extrabold tracking-tight md:text-7xl">
                PUSH THE
                <br />
                BUTTON<span className="text-signal">.</span>
              </h2>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-ink/70">
              One push. One yo. That's the whole contract. The machine answers at a random O-length
              between one and seven. Seven is a personal best you will brag about.
            </p>
          </div>
        </Reveal>

        <div className="mt-8 md:mt-14 flex flex-col items-center">
          {/* the readout */}
          <div className="flex h-16 items-center justify-center md:h-32">
            {showWord && burst > 0 && (
              <div key={burst} className="pop-in">
                <span className="font-display text-5xl font-extrabold tracking-tight md:text-8xl">
                  {word}
                </span>
              </div>
            )}
            {burst === 0 && (
              <span className="font-mono text-[10px] tracking-[0.3em] text-ink/40">
                AWAITING INPUT_
              </span>
            )}
          </div>

          {/* button + particles */}
          <div className="relative mt-2 flex h-48 w-full items-center justify-center md:h-72">
            {/* particle field */}
            <div className="pointer-events-none absolute inset-x-0 top-[18%] h-0 z-10">
              {particles.map((p) => (
                <span
                  key={p.id}
                  className={`particle absolute bottom-0 font-display font-extrabold ${p.color}`}
                  style={
                    {
                      left: `${50 + p.left / 8}%`,
                      fontSize: `${p.size}px`,
                      "--dx": `${p.dx}px`,
                      "--rot": `${p.rot}deg`,
                      "--dur": `${p.dur}s`,
                    } as CSSProperties
                  }
                >
                  {p.word}
                </span>
              ))}
            </div>

            <div className="relative">
              {/* ripple rings */}
              {ringKey > 0 && (
                <span
                  key={ringKey}
                  className="ring-pulse pointer-events-none absolute inset-0 rounded-full border-4 border-signal"
                />
              )}
              <button
                type="button"
                onClick={push}
                aria-label="Push the yo button"
                className="shadow-hard group relative flex h-40 w-40 items-center justify-center rounded-full border-4 border-ink bg-signal text-paper transition-transform duration-100 hover:-translate-y-1 active:translate-x-1 active:translate-y-1 active:shadow-none md:h-64 md:w-64 focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-cobalt"
              >
                <span className="flex flex-col items-center gap-1">
                  <span className="font-display text-3xl font-extrabold tracking-tight md:text-5xl">
                    PUSH
                  </span>
                  <span className="font-mono text-[9px] tracking-[0.3em]">FOR A YO</span>
                  <span className="mt-2 h-1 w-8 rounded-full bg-paper/70 transition-all duration-300 group-hover:w-16 group-hover:bg-paper" />
                </span>
              </button>
            </div>
          </div>

          {/* sound toggle */}
          <button
            type="button"
            onClick={() => setSoundOn((s) => !s)}
            className="mt-2 border-b-2 border-ink font-mono text-[10px] tracking-[0.2em] text-ink/70 transition-colors hover:text-signal"
          >
            SOUND: {soundOn ? "ON" : "OFF"} — {soundOn ? "the machine hums" : "the machine is shy"}
          </button>

          {/* stat plates */}
          <div className="mt-6 grid w-full grid-cols-1 gap-3 sm:grid-cols-3">
            {[
              { k: "YOS SENT (ALL-TIME)", v: count.toLocaleString() },
              { k: "BEST O-RUN", v: best > 0 ? "Y" + "O".repeat(best) : "—" },
              { k: "YOUR SHARE OF EARTH'S DAILY YOS", v: `${globalShare}%` },
            ].map((s) => (
              <div
                key={s.k}
                className="shadow-hard-sm border-2 border-ink bg-cream px-4 py-3 transition-transform duration-200 hover:-translate-y-1"
              >
                <p className="font-mono text-[9px] tracking-[0.2em] text-ink/60">{s.k}</p>
                <p className="mt-1 font-display text-2xl font-extrabold tracking-tight">
                  {s.v}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-4 font-mono text-[9px] tracking-[0.2em] text-ink/40">
            * COUNTER IS LOCAL TO THIS BROWSER. THE UNIVERSE KEEPS ITS OWN TALLY.
          </p>
        </div>
      </div>
    </section>
  );
}
