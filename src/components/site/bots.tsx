"use client";

import { useEffect, useRef, useState } from "react";
import { useGame } from "@/components/site/game";

// Small pixel bots that wander the page. Click one. "+ hire" in the bottom bar adds more.
const SPRITE = [
  "....aa....",
  ".....a....",
  "..hhhhhh..",
  ".hhhhhhhh.",
  ".hheehheh.",
  ".hhhhhhhh.",
  "..hhmmhh..",
  ".bbbbbbbb.",
  "bbbbbbbbbb",
  ".bb....bb.",
];
const COLORS = ["#6ee7a0", "#6cb6ff", "#b79cff", "#f6a56b", "#f5d36b", "#f47a7a"];
const SAYS = [
  "retrying…",
  "acquiring lock",
  "GC pause",
  "reading the logs",
  "SELECT * FROM coffee",
  "idempotent, promise",
  "p95 looks good",
  "rotating keys",
  "202 Accepted",
  "on it",
];
const OUCH = ["ouch!", "filing a bug", "that's not a REST call", "500: emotional damage", "hey!"];

function Sprite({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 10 10" width="26" height="26" shapeRendering="crispEdges" aria-hidden>
      {SPRITE.flatMap((row, y) =>
        row.split("").map((c, x) => {
          if (c === ".") return null;
          const fill = c === "e" ? "#0a0c0f" : c === "m" ? "#0a0c0f" : c === "a" ? "#e7ecf2" : c === "b" ? "#2a3340" : color;
          return <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={fill} />;
        }),
      )}
    </svg>
  );
}

// Park the first bots near the section headings so every screen has one or two.
const ANCHORS = ["top", "log", "requests", "queue", "projects", "stack", "contact"];
function anchorY(i: number, H: number) {
  const el = document.getElementById(ANCHORS[i % ANCHORS.length]);
  if (!el) return 400 + Math.random() * (H - 800);
  const top = el.getBoundingClientRect().top + scrollY;
  return Math.max(90, top + (i === 0 ? 120 : 60) + Math.random() * 90);
}

type Bot = { id: number; x: number; y: number; vx: number; color: string; say: string; sayUntil: number; hop: number };

export function Bots() {
  const { bots: count, unlock, coffee } = useGame();
  const [list, setList] = useState<Bot[]>([]);
  const els = useRef(new Map<number, HTMLButtonElement>());
  const data = useRef<Bot[]>([]);
  const coffeeRef = useRef(coffee);
  coffeeRef.current = coffee;
  const [height, setHeight] = useState(0);

  // keep the bot list the same length as the count
  useEffect(() => {
    const H = document.documentElement.scrollHeight;
    setHeight(H);
    const cur = data.current;
    while (cur.length < count) {
      const fromTop = cur.length >= 6;
      cur.push({
        id: cur.length + 1,
        x: 40 + Math.random() * (innerWidth - 120),
        y: fromTop ? scrollY + 110 + Math.random() * 160 : anchorY(cur.length, H),
        vx: (Math.random() < 0.5 ? -1 : 1) * (0.25 + Math.random() * 0.35),
        color: COLORS[cur.length % COLORS.length],
        say: fromTop ? "reporting for duty" : "",
        sayUntil: fromTop ? Date.now() + 2200 : 0,
        hop: 0,
      });
    }
    setList([...cur]);
  }, [count]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let last = performance.now();
    const step = (t: number) => {
      const dt = Math.min(50, t - last);
      last = t;
      const W = innerWidth;
      const now = Date.now();
      for (const b of data.current) {
        if (!coffeeRef.current) {
          b.x += b.vx * dt * 0.06;
          if (b.x < 16 || b.x > W - 44) b.vx *= -1;
          if (Math.random() < 0.0007 && now > b.sayUntil) {
            b.say = SAYS[Math.floor(Math.random() * SAYS.length)];
            b.sayUntil = now + 2400;
          }
        }
        b.hop = Math.max(0, b.hop - dt * 0.004);
        const el = els.current.get(b.id);
        if (el) {
          const bob = coffeeRef.current ? 0 : Math.abs(Math.sin(t / 140 + b.id)) * 2;
          el.style.transform = `translate(${b.x}px, ${b.y - bob - Math.sin(b.hop * Math.PI) * 26}px) scaleX(${b.vx < 0 ? -1 : 1})`;
          const bubble = el.querySelector<HTMLElement>("[data-say]");
          if (bubble) {
            const text = coffeeRef.current ? "on coffee break ☕" : now < b.sayUntil ? b.say : "";
            bubble.textContent = text;
            bubble.style.opacity = text ? "1" : "0";
            bubble.style.transform = `translateX(-50%) scaleX(${b.vx < 0 ? -1 : 1})`;
          }
        }
      }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    const onResize = () => setHeight(document.documentElement.scrollHeight);
    addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("resize", onResize);
    };
  }, []);

  const poke = (id: number) => {
    const b = data.current.find((x) => x.id === id);
    if (!b) return;
    b.hop = 1;
    b.vx *= -1.4;
    b.vx = Math.sign(b.vx) * Math.min(Math.abs(b.vx), 1.2);
    b.say = OUCH[Math.floor(Math.random() * OUCH.length)];
    b.sayUntil = Date.now() + 1800;
    unlock("bot");
  };

  return (
    <div aria-hidden className="pointer-events-none absolute left-0 top-0 z-30 w-full overflow-hidden" style={{ height }}>
      {list.map((b) => (
        <button
          key={b.id}
          ref={(el) => {
            if (el) els.current.set(b.id, el);
          }}
          tabIndex={-1}
          onClick={() => poke(b.id)}
          className="pointer-events-auto absolute left-0 top-0 cursor-pointer will-change-transform"
          style={{ transform: `translate(${b.x}px, ${b.y}px)` }}
        >
          <span
            data-say
            className="absolute bottom-full left-1/2 mb-1 whitespace-nowrap rounded-md bg-ink px-1.5 py-0.5 font-mono text-[10.5px] font-semibold text-bg opacity-0 transition-opacity"
          />
          <Sprite color={b.color} />
        </button>
      ))}
    </div>
  );
}
