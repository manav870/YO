import { useEffect, useState } from "react";

function useClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);
  return now;
}

export function TopBar() {
  const now = useClock();
  const time = now.toLocaleTimeString("en-GB", { hour12: false });

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b-2 border-ink bg-paper/95 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 md:px-8">
        <a
          href="#top"
          className="font-display text-xl font-extrabold tracking-tight transition-transform hover:-rotate-3"
        >
          YO<span className="text-signal">®</span>
        </a>
        <nav className="hidden items-center gap-7 font-mono text-[11px] tracking-[0.2em] md:flex">
          {[
            ["MACHINE", "#machine"],
            ["WORLD", "#world"],
            ["ANATOMY", "#anatomy"],
            ["ETIQUETTE", "#etiquette"],
          ].map(([label, href]) => (
            <a key={href} href={href} className="transition-colors hover:text-signal">
              {label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.15em]">
          <span className="cursor-blink inline-block h-2 w-2 rounded-full bg-signal" />
          <span>LOCAL {time}</span>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  const now = new Date().getFullYear();
  return (
    <footer className="bg-dots overflow-hidden bg-ink text-paper">
      <div className="mx-auto max-w-6xl px-4 pt-16 md:px-8">
        <div className="flex flex-wrap items-start justify-between gap-10 border-b border-paper/25 pb-12">
          <div>
            <p className="font-display text-3xl font-extrabold tracking-tight">
              THE YO STANDARD<span className="text-signal">.</span>
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-paper/60">
              An independent publication of the Department of Casual Address. We set no rules, we
              measure everything, and we are always waving.
            </p>
          </div>
          <div className="flex gap-12 font-mono text-[11px] tracking-[0.2em]">
            <div className="space-y-3">
              <p className="text-paper/40">INDEX</p>
              <a href="#machine" className="block transition-colors hover:text-signal">
                THE MACHINE
              </a>
              <a href="#world" className="block transition-colors hover:text-signal">
                THE WORLD
              </a>
              <a href="#anatomy" className="block transition-colors hover:text-signal">
                THE ANATOMY
              </a>
            </div>
            <div className="space-y-3">
              <p className="text-paper/40">SPECS</p>
              <p>/JOʊ/ · INTERJECTION</p>
              <p>RANGE: INFINITE</p>
              <p>EST. 1976</p>
            </div>
          </div>
        </div>

        <p
          className="pointer-events-none mt-10 select-none whitespace-nowrap text-center font-display text-[22vw] font-extrabold leading-[0.8] tracking-tight text-outline-paper"
          aria-hidden="true"
        >
          YOOO
        </p>
        <div className="flex flex-wrap items-center justify-between gap-3 py-8 font-mono text-[10px] tracking-[0.2em] text-paper/50">
          <p>© {now} — NO RIGHTS RESERVED. ALL YOS RESERVED.</p>
          <a href="#top" className="border-b-2 border-signal pb-0.5 transition-colors hover:text-signal">
            BACK TO TOP ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
