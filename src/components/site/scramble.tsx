"use client";

import { useEffect, useRef, useState } from "react";
import { tone, type ToneName } from "@/lib/tones";
import { cn } from "@/lib/utils";

const GLYPHS = "!<>-_\\/[]{}=+*^?#%&$01";

// Text that arrives scrambled and decodes itself when it scrolls into view.
export function Scramble({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [out, setOut] = useState(text);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let started = false;
    const scrambled = () =>
      text
        .split("")
        .map((c) => (c === " " ? " " : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
        .join("");
    setOut(scrambled());
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting || started) return;
        started = true;
        const t0 = performance.now();
        const dur = 500 + text.length * 22;
        const step = (t: number) => {
          const p = Math.min(1, (t - t0) / dur);
          const done = Math.floor(p * text.length);
          setOut(
            text
              .split("")
              .map((c, i) => (i < done || c === " " ? c : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
              .join(""),
          );
          if (p < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [text]);

  return (
    <span ref={ref} className={className} aria-label={text}>
      <span aria-hidden>{out}</span>
    </span>
  );
}

export function SectionHeading({
  id,
  index,
  kicker,
  title,
  text,
  color = "green",
}: {
  id: string;
  index: string;
  kicker: string;
  title: string;
  text?: string;
  color?: ToneName;
}) {
  return (
    <header className="mb-12">
      <p className={cn("font-mono text-[12px] uppercase tracking-[0.12em]", tone[color].text)}>
        {index} / {kicker}
      </p>
      <h2 id={`${id}-title`} className="mt-3 text-[clamp(36px,6vw,56px)] font-bold leading-[1.05]">
        <Scramble text={title} />
      </h2>
      <span aria-hidden className={cn("mt-5 block h-[3px] w-[220px] rounded-full opacity-80", tone[color].bg)} />
      {text && <p className="mt-6 max-w-[58ch] text-[17px] text-mute">{text}</p>}
    </header>
  );
}
