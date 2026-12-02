"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { tone } from "@/lib/tones";
import { cn } from "@/lib/utils";
import { useGame } from "@/components/site/game";

// A short start-up screen. Plays once per visit; any key or click skips it.
export function BootScreen() {
  const { unlock } = useGame();
  const [shown, setShown] = useState(0);
  const [pct, setPct] = useState(0);
  const [gone, setGone] = useState(false);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("pk-booted") === "1";
      sessionStorage.setItem("pk-booted", "1");
    } catch {}
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen || reduce) {
      setGone(true);
      return;
    }
    document.documentElement.style.overflow = "hidden";
    const timers: ReturnType<typeof setTimeout>[] = [];
    site.boot.forEach((_, i) => timers.push(setTimeout(() => setShown(i + 1), 180 + i * 190)));
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(100, ((t - start) / 1900) * 100);
      setPct(p);
      if (p < 100) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    let finished = false;
    const finish = (watched: boolean) => {
      if (finished) return;
      finished = true;
      if (watched) unlock("boot");
      setLeaving(true);
      window.dispatchEvent(new Event("boot:done"));
      timers.push(setTimeout(() => setGone(true), 450));
      document.documentElement.style.overflow = "";
    };
    timers.push(setTimeout(() => finish(true), 2500));
    const skip = () => finish(false);
    window.addEventListener("keydown", skip, { once: true });
    window.addEventListener("pointerdown", skip, { once: true });
    return () => {
      timers.forEach(clearTimeout);
      cancelAnimationFrame(raf);
      window.removeEventListener("keydown", skip);
      window.removeEventListener("pointerdown", skip);
      document.documentElement.style.overflow = "";
    };
  }, [unlock]);

  if (gone) return null;

  return (
    <div
      role="status"
      aria-label="Loading"
      className={cn(
        "fixed inset-0 z-[100] grid place-items-center bg-bg px-6 transition-opacity duration-500",
        leaving && "pointer-events-none opacity-0",
      )}
      style={{ animation: "bootFailsafe 0s 5s forwards" }}
    >
      <div className="w-full max-w-[490px] font-mono text-[13px] leading-[1.6]">
        <p className="text-mute">{site.handle}-bios 2026.12 · backend team</p>
        {site.boot.slice(0, shown).map((l) => (
          <p key={l.k} className={cn("grid grid-cols-[48px_1fr]", "tone" in l && l.tone ? tone[l.tone].text : "text-mute")}>
            <span>{l.k}</span>
            <span>
              {l.v} {l.s && <>{".".repeat(Math.max(3, 30 - l.v.length))} {l.s}</>}
            </span>
          </p>
        ))}
        <p className="mt-10 font-sans text-[clamp(56px,12vw,72px)] font-bold leading-none tracking-[-0.04em] text-ink">
          {site.logo.base}
          <span className="text-green">{site.logo.ext}</span>
        </p>
        <div className="mt-6 h-[3px] w-full overflow-hidden rounded bg-line">
          <div className="h-full bg-green" style={{ width: `${pct}%` }} />
        </div>
        <div className="mt-3 flex justify-between text-[11px] text-faint">
          <span>{Math.round(pct)}%</span>
          <span>press any key to skip</span>
        </div>
      </div>
      <style>{`@keyframes bootFailsafe{to{opacity:0;visibility:hidden}}`}</style>
    </div>
  );
}
