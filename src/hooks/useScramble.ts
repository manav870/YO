import { useEffect, useState } from "react";

const POOL = "YOHJAXKW!#?%&";

/**
 * Cycles through words with a scramble-decode effect.
 * Falls back to a plain fade-cycle when the user prefers reduced motion.
 */
export function useScramble(words: string[], holdMs = 1700): string {
  const [text, setText] = useState(words[0]);

  useEffect(() => {
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced) {
      let i = 0;
      const id = window.setInterval(() => {
        i = (i + 1) % words.length;
        setText(words[i]);
      }, holdMs + 600);
      return () => window.clearInterval(id);
    }

    let i = 0;
    let frame = 0;
    let timer = 0;
    let alive = true;

    const decode = () => {
      i = (i + 1) % words.length;
      const target = words[i];
      const steps = 16;
      frame = 0;
      const tick = () => {
        if (!alive) return;
        frame++;
        const progress = frame / steps;
        const out = target
          .split("")
          .map((c, idx) => {
            if (idx < progress * target.length) return c;
            return POOL[Math.floor(Math.random() * POOL.length)];
          })
          .join("");
        setText(out);
        if (frame < steps) {
          timer = window.setTimeout(tick, 42);
        } else {
          timer = window.setTimeout(decode, holdMs);
        }
      };
      timer = window.setTimeout(tick, 42);
    };

    timer = window.setTimeout(decode, holdMs + 900);
    return () => {
      alive = false;
      window.clearTimeout(timer);
    };
  }, [words, holdMs]);

  return text;
}
