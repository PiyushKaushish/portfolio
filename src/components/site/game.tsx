"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { Award } from "lucide-react";

// Little achievement system: things to find on the page.
export const ACHIEVEMENTS = {
  boot: "Sat through the boot",
  command: "First command",
  whoami: "Identity confirmed",
  palette: "Power user",
  request: "Consent granted",
  recovered: "Failed over and recovered",
  killWorker: "Chaos engineer",
  flood: "Load tester",
  commit: "Code reviewer",
  element: "Element hunter",
  bot: "Bot whisperer",
  coffee: "Coffee break",
  matrix: "Followed the white rabbit",
  sudo: "Nice try",
  hire: "Offer sent",
  coverage: "Full coverage",
} as const;
export type AchievementId = keyof typeof ACHIEVEMENTS;
export const TOTAL_ACHIEVEMENTS = Object.keys(ACHIEVEMENTS).length;

type Toast = { id: number; title: string; n: number };

type Game = {
  unlocked: Set<AchievementId>;
  unlock: (id: AchievementId) => void;
  paletteOpen: boolean;
  setPaletteOpen: (v: boolean) => void;
  bots: number;
  addBot: () => void;
  coffee: boolean;
  setCoffee: (v: boolean) => void;
};

const Ctx = createContext<Game | null>(null);

export function useGame() {
  const g = useContext(Ctx);
  if (!g) throw new Error("useGame outside GameProvider");
  return g;
}

// A tiny event bus so the command palette and terminal can drive the mini-games.
export function emit(name: string, detail?: unknown) {
  window.dispatchEvent(new CustomEvent(name, { detail }));
}
export function useOn(name: string, fn: (detail: unknown) => void) {
  const ref = useRef(fn);
  ref.current = fn;
  useEffect(() => {
    const h = (e: Event) => ref.current((e as CustomEvent).detail);
    window.addEventListener(name, h);
    return () => window.removeEventListener(name, h);
  }, [name]);
}

export function GameProvider({ children }: { children: React.ReactNode }) {
  const [unlocked, setUnlocked] = useState<Set<AchievementId>>(new Set());
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [bots, setBots] = useState(7);
  const [coffee, setCoffee] = useState(false);
  const seq = useRef(0);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("pk-achievements") || "[]") as AchievementId[];
      setUnlocked(new Set(saved.filter((k) => k in ACHIEVEMENTS)));
    } catch {}
  }, []);

  const unlock = useCallback((id: AchievementId) => {
    setUnlocked((prev) => {
      if (prev.has(id)) return prev;
      const next = new Set(prev).add(id);
      try {
        localStorage.setItem("pk-achievements", JSON.stringify([...next]));
      } catch {}
      const t = { id: ++seq.current, title: ACHIEVEMENTS[id], n: next.size };
      setToasts((ts) => [...ts, t]);
      setTimeout(() => setToasts((ts) => ts.filter((x) => x.id !== t.id)), 3600);
      return next;
    });
  }, []);

  const addBot = useCallback(() => setBots((b) => Math.min(b + 1, 14)), []);

  return (
    <Ctx.Provider value={{ unlocked, unlock, paletteOpen, setPaletteOpen, bots, addBot, coffee, setCoffee }}>
      {children}
      <div className="pointer-events-none fixed right-4 top-20 z-[70] grid gap-2" aria-live="polite">
        {toasts.map((t) => (
          <div
            key={t.id}
            className="flex items-center gap-3 rounded-xl border border-green/40 bg-panel/95 px-4 py-3 shadow-2xl backdrop-blur animate-[toastIn_.35s_ease-out]"
          >
            <span className="grid size-8 place-items-center rounded-lg bg-green text-bg">
              <Award className="size-4" />
            </span>
            <span>
              <span className="block font-mono text-[10.5px] uppercase tracking-wider text-faint">
                Achievement unlocked · {t.n}/{TOTAL_ACHIEVEMENTS}
              </span>
              <span className="block text-[15px] font-semibold">{t.title}</span>
            </span>
          </div>
        ))}
      </div>
      <style>{`@keyframes toastIn{from{opacity:0;transform:translateY(-8px) scale(.97)}}`}</style>
    </Ctx.Provider>
  );
}
