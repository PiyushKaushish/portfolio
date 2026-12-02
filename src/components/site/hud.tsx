"use client";

import { useEffect, useState } from "react";
import { Award, Coffee, Plus, TriangleAlert } from "lucide-react";
import { emit, TOTAL_ACHIEVEMENTS, useGame, useOn } from "@/components/site/game";
import { cn } from "@/lib/utils";

// Bottom-left "kill -9" button and bottom-right status bar, plus the page-wide effects.
export function Hud() {
  const { unlocked, bots, addBot, coffee, setCoffee, unlock } = useGame();
  const [crash, setCrash] = useState(0); // 0 none, 1 crashing, 2 rebooting

  useEffect(() => {
    const onScroll = () => {
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 40) unlock("coverage");
    };
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, [unlock]);

  const killAll = () => {
    if (crash) return;
    setCrash(1);
    emit("fx:shake");
    setTimeout(() => setCrash(2), 1300);
    setTimeout(() => setCrash(0), 2900);
  };

  return (
    <>
      <button
        type="button"
        onClick={killAll}
        className="fixed bottom-4 left-4 z-40 hidden items-center gap-2 rounded-xl border border-orange/60 bg-[repeating-linear-gradient(135deg,rgba(246,165,107,.12)_0_8px,transparent_8px_16px)] px-3.5 py-2.5 font-mono text-[11.5px] font-bold uppercase tracking-wider text-orange backdrop-blur transition hover:bg-orange/10 active:scale-95 sm:flex"
      >
        <TriangleAlert className="size-4" /> kill -9
      </button>

      <div className="fixed bottom-4 right-4 z-40 flex items-center gap-1.5 rounded-xl border border-line-2 bg-panel/90 p-1.5 font-mono text-[11.5px] text-mute shadow-xl backdrop-blur">
        <span className="flex items-center gap-1.5 rounded-lg border border-line-2 px-2 py-1.5 text-green" title="Achievements">
          <Award className="size-3.5" /> {unlocked.size}/{TOTAL_ACHIEVEMENTS}
        </span>
        <span className="hidden items-center gap-1.5 px-1.5 sm:flex">
          <span className="size-1.5 rounded-full bg-green" /> {bots} bots on shift
        </span>
        <button type="button" onClick={addBot} className="flex items-center gap-1 rounded-lg border border-line-2 px-2 py-1.5 font-semibold text-ink hover:border-faint active:scale-95" aria-label="Hire another bot">
          <Plus className="size-3" /> hire
        </button>
        <button
          type="button"
          aria-pressed={coffee}
          onClick={() => {
            setCoffee(!coffee);
            unlock("coffee");
          }}
          className={cn("flex items-center gap-1 rounded-lg border px-2 py-1.5 font-semibold active:scale-95", coffee ? "border-orange/60 text-orange" : "border-line-2 text-ink hover:border-faint")}
        >
          <Coffee className="size-3" /> {coffee ? "back to work" : "coffee break"}
        </button>
      </div>

      {crash > 0 && (
        <div className="fixed inset-0 z-[90] grid place-items-center bg-bg/92 px-6 font-mono text-[13px] backdrop-blur-sm" role="alert">
          <div className="max-w-[460px] leading-[1.8]">
            <p className="text-red">fatal error: all goroutines are asleep - deadlock!</p>
            <p className="text-mute">goroutine 1 [chan receive]:</p>
            <p className="text-mute">main.portfolio() /src/page.go:42</p>
            {crash === 2 && (
              <>
                <p className="mt-3 text-orange">supervisor: restarting portfolio (attempt 1/3)…</p>
                <p className="text-green">✓ healthy. nothing was lost. that&apos;s the point.</p>
              </>
            )}
          </div>
        </div>
      )}
      <Effects />
    </>
  );
}

function Effects() {
  const [matrix, setMatrix] = useState(false);
  useOn("fx:shake", () => {
    const m = document.getElementById("main");
    if (!m || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    m.classList.remove("is-shaking");
    void m.offsetWidth;
    m.classList.add("is-shaking");
    setTimeout(() => m.classList.remove("is-shaking"), 1500);
  });
  useOn("fx:matrix", () => setMatrix(true));

  useEffect(() => {
    if (!matrix) return;
    const c = document.getElementById("matrix") as HTMLCanvasElement | null;
    if (!c) return;
    const ctx = c.getContext("2d")!;
    c.width = innerWidth;
    c.height = innerHeight;
    const cols = Math.floor(c.width / 16);
    const drops = Array.from({ length: cols }, () => Math.random() * -40);
    const chars = "アイウエオカキクケコ0123456789{}[]<>=+GOPY";
    let raf = 0;
    const draw = () => {
      ctx.fillStyle = "rgba(10,12,15,.12)";
      ctx.fillRect(0, 0, c.width, c.height);
      ctx.fillStyle = "#6ee7a0";
      ctx.font = "14px monospace";
      drops.forEach((d, i) => {
        ctx.fillText(chars[Math.floor(Math.random() * chars.length)], i * 16, d * 16);
        drops[i] = d * 16 > c.height && Math.random() > 0.97 ? 0 : d + 1;
      });
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    const t = setTimeout(() => setMatrix(false), 4200);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(t);
    };
  }, [matrix]);

  return matrix ? (
    <canvas id="matrix" aria-hidden onClick={() => setMatrix(false)} className="fixed inset-0 z-[95] cursor-pointer" />
  ) : null;
}
