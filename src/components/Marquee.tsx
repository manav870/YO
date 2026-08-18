import type { CSSProperties } from "react";

type Props = {
  items: string[];
  reverse?: boolean;
  speed?: number;
  dark?: boolean;
};

export default function Marquee({ items, reverse = false, speed = 30, dark = false }: Props) {
  const star = dark ? "text-signal" : "text-signal";
  return (
    <div
      className={`marquee overflow-hidden border-y-2 border-ink py-3 ${
        dark ? "bg-ink text-paper" : "bg-sun text-ink"
      }`}
      aria-hidden="true"
    >
      <div
        className={`marquee-track flex w-max ${reverse ? "rev" : ""}`}
        style={{ "--speed": `${speed}s` } as CSSProperties}
      >
        {[0, 1].map((dup) => (
          <div key={dup} className="flex shrink-0 items-center">
            {items.map((w, i) => (
              <span
                key={`${dup}-${i}`}
                className="flex items-center gap-5 pr-5 font-display text-lg font-extrabold tracking-tight whitespace-nowrap md:text-xl"
              >
                {w}
                <span className={`text-base ${star}`}>✳</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
