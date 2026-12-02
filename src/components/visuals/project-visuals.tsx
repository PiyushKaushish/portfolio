"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

/*
  Small live visuals for project cards. Each plays a short loop when it scrolls into view
  (two cycles, about 3s each) and replays when you point at the card. Under reduced motion
  they show their finished state.
*/
function useCardLoop(build: (tl: gsap.core.Timeline) => void, final?: () => void) {
  const ref = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ paused: true, repeat: 1, repeatDelay: 0.6 });
        build(tl);
        tlRef.current = tl;
        ScrollTrigger.create({ trigger: ref.current, start: "top 80%", once: true, onEnter: () => tl.play(0) });
        const card = ref.current?.closest("[data-card]");
        const replay = () => !tl.isActive() && tl.play(0);
        card?.addEventListener("pointerenter", replay);
        return () => card?.removeEventListener("pointerenter", replay);
      });
      mm.add("(prefers-reduced-motion: reduce)", () => final?.());
    },
    { scope: ref },
  );
  return ref;
}

/* 3D pose: a COCO-style skeleton drawn as a graph. Message passing runs from the hips outward. */
const J: [number, number, number][] = [
  [150, 34, 1], [138, 28, 0.8], [162, 28, 0.6], [128, 34, 0.7], [172, 34, 0.5],
  [118, 74, 1], [184, 72, 0.5], [96, 112, 0.9], [204, 106, 0.45], [84, 148, 0.85], [214, 136, 0.4],
  [128, 150, 1], [174, 150, 0.55], [118, 200, 0.95], [184, 198, 0.5], [104, 246, 0.9], [196, 244, 0.45],
];
const E: [number, number][] = [
  [11, 12], [11, 5], [12, 6], [5, 6], [5, 7], [7, 9], [6, 8], [8, 10], [11, 13], [13, 15], [12, 14], [14, 16],
  [5, 0], [6, 0], [0, 1], [0, 2], [1, 3], [2, 4],
];
// hop distance from the hips, used to order the pulse
const HOP = [4, 5, 5, 6, 6, 1, 1, 2, 2, 3, 3, 0, 0, 1, 1, 2, 2];

export function PoseVisual() {
  const ref = useCardLoop((tl) => {
    tl.fromTo("[data-j]", { scale: 0.4, transformOrigin: "50% 50%" }, { scale: 1, duration: 0.3, stagger: { each: 0.04 } }, 0);
    for (let h = 0; h <= 6; h++) {
      tl.to(`[data-hop="${h}"]`, { fill: "#2fd39a", duration: 0.18, yoyo: true, repeat: 1 }, 0.5 + h * 0.22);
      tl.to(`[data-ehop="${h}"]`, { stroke: "#2fd39a", duration: 0.18, yoyo: true, repeat: 1 }, 0.42 + h * 0.22);
    }
  });
  return (
    <div ref={ref} className="relative grid w-full min-h-[260px] grid-cols-[minmax(0,1fr)_auto] items-center gap-4">
      <svg viewBox="40 10 220 256" className="h-full max-h-[380px] min-h-[240px] w-full" aria-hidden>
        <ellipse cx="150" cy="252" rx="78" ry="8" fill="#4c7dff" opacity="0.12" />
        {E.map(([a, b], i) => (
          <line
            key={i}
            data-ehop={Math.min(HOP[a], HOP[b])}
            x1={J[a][0]} y1={J[a][1]} x2={J[b][0]} y2={J[b][1]}
            stroke="#4c7dff" strokeOpacity={0.35 + 0.6 * Math.min(J[a][2], J[b][2])} strokeWidth="3" strokeLinecap="round"
          />
        ))}
        {J.map(([x, y, z], i) => (
          <circle key={i} data-j data-hop={HOP[i]} cx={x} cy={y} r={3 + z * 3} fill="#eef2ff" fillOpacity={0.45 + z * 0.55} />
        ))}
      </svg>
      <ol className="grid gap-2 font-mono text-[12px] text-mute">
        {["2D keypoints", "GCN", "Residual GIN", "3D pose"].map((s, i) => (
          <li key={s} className="flex items-center gap-2">
            <span className={cn("size-1.5 rounded-full", i === 3 ? "bg-ok" : "bg-accent")} />
            {s}
          </li>
        ))}
      </ol>
    </div>
  );
}

/* Chronos: a job queue where one job fails, retries, then succeeds. */
const JOBS = [
  { name: "nightly-report", cron: "0 2 * * *", state: "succeeded" },
  { name: "sync-ledger", cron: "*/15 * * * *", state: "running" },
  { name: "purge-sessions", cron: "0 * * * *", state: "scheduled" },
];
const STATE: Record<string, string> = {
  succeeded: "text-ok border-ok/30 bg-ok/10",
  running: "text-[#b9cbff] border-accent/40 bg-accent-soft",
  scheduled: "text-mute border-line bg-white/[0.03]",
  retrying: "text-warn border-warn/30 bg-warn/10",
};
export function ChronosVisual() {
  const ref = useCardLoop((tl) => {
    const chip = ref.current!.querySelector<HTMLElement>("[data-live]")!;
    const set = (t: string) => () => {
      chip.textContent = t;
      chip.className = `rounded-full border px-2 py-px ${STATE[t]}`;
    };
    tl.call(set("running"), [], 0)
      .call(set("retrying"), [], 0.9)
      .fromTo("[data-retry]", { opacity: 0, y: -4 }, { opacity: 1, y: 0, duration: 0.25 }, 0.9)
      .call(set("running"), [], 1.7)
      .call(set("succeeded"), [], 2.5)
      .to("[data-retry]", { opacity: 0, duration: 0.25 }, 2.5);
  });
  return (
    <div ref={ref} className="grid gap-2 font-mono text-[12.5px]">
      {JOBS.map((j, i) => (
        <div key={j.name} className="flex items-center justify-between gap-3 rounded-lg border border-line bg-bg/60 px-3 py-2.5">
          <div className="min-w-0">
            <p className="truncate text-ink">{j.name}</p>
            <p className="whitespace-nowrap text-faint">{j.cron}</p>
          </div>
          <div className="flex items-center gap-2">
            {i === 1 && (
              <span data-retry className="text-warn opacity-0">
                retry 1/3
              </span>
            )}
            <span data-live={i === 1 ? "" : undefined} className={cn("rounded-full border px-2 py-px", STATE[j.state])}>
              {j.state}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

/* IDFC Coder: an engineer asks, the assistant answers with the likely cause. Example text. */
export function CoderVisual() {
  const ref = useCardLoop((tl) => {
    tl.fromTo("[data-q]", { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.3 }, 0)
      .fromTo("[data-dots]", { opacity: 0 }, { opacity: 1, duration: 0.2 }, 0.45)
      .to("[data-dots]", { opacity: 0, duration: 0.15 }, 1.2)
      .fromTo("[data-a]", { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.35 }, 1.25);
  });
  return (
    <div ref={ref} className="grid gap-2.5 text-[13.5px] leading-snug">
      <p data-q className="max-w-[85%] justify-self-end rounded-2xl rounded-br-md bg-accent px-3.5 py-2 text-white">
        Why did consent-service get slow after the 2pm deploy?
      </p>
      <span data-dots className="flex gap-1 px-1" aria-hidden>
        {[0, 1, 2].map((d) => (
          <span key={d} className="size-1.5 animate-pulse rounded-full bg-mute" style={{ animationDelay: `${d * 150}ms` }} />
        ))}
      </span>
      <div data-a className="max-w-[92%] rounded-2xl rounded-bl-md border border-line bg-bg/60 px-3.5 py-2.5 text-ink/90">
        p95 latency doubled at 14:06. The new retry policy calls the AA API three times on timeout.
        <span className="mt-1.5 block font-mono text-[12px] text-faint">sources: deploy log, grafana, runbook</span>
      </div>
    </div>
  );
}

/* Stock forecast: Monte Carlo paths fan out from today's price. */
function paths(n: number, steps: number, seed = 7) {
  let s = seed;
  const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647) - 0.5;
  return Array.from({ length: n }, () => {
    let y = 70;
    const pts = [`0,${y}`];
    for (let i = 1; i <= steps; i++) {
      y += rnd() * 14 - 0.55;
      pts.push(`${(i / steps) * 300},${y.toFixed(1)}`);
    }
    return pts.join(" ");
  });
}
const MC = paths(14, 40);
export function StocksVisual() {
  const ref = useCardLoop(
    (tl) => {
      tl.fromTo("[data-path]", { strokeDashoffset: 420 }, { strokeDashoffset: 0, duration: 1.6, ease: "power1.inOut", stagger: 0.04 }, 0);
      tl.fromTo("[data-median]", { strokeDashoffset: 420 }, { strokeDashoffset: 0, duration: 1.4, ease: "power2.out" }, 0.6);
    },
    () => gsap.set(".mc-line", { strokeDashoffset: 0 }),
  );
  return (
    <div ref={ref}>
      <svg viewBox="0 0 300 140" className="h-[150px] w-full" aria-hidden preserveAspectRatio="none">
        {[35, 70, 105].map((y) => (
          <line key={y} x1="0" x2="300" y1={y} y2={y} stroke="#1f2a4c" strokeDasharray="2 4" />
        ))}
        {MC.map((p, i) => (
          <polyline key={i} data-path className="mc-line" points={p} fill="none" stroke="#4c7dff" strokeOpacity="0.35" strokeWidth="1.2" strokeDasharray="420" strokeDashoffset="0" />
        ))}
        <polyline data-median className="mc-line" points="0,70 75,60 150,50 225,42 300,34" fill="none" stroke="#2fd39a" strokeWidth="2.5" strokeDasharray="420" strokeDashoffset="0" />
      </svg>
    </div>
  );
}

/* Spam alert: incoming messages get a score and a label. Example messages. */
const MSGS = [
  { from: "+91 98xxx", text: "You won ₹50,000! Claim now at bit.ly/…", score: 0.97, spam: true },
  { from: "HDFC-Alerts", text: "Your OTP for login is 482910", score: 0.04, spam: false },
  { from: "deals@mail", text: "Last chance: 90% off, verify card", score: 0.91, spam: true },
];
export function SpamVisual() {
  const ref = useCardLoop((tl) => {
    tl.fromTo("[data-msg]", { opacity: 0, x: -10 }, { opacity: 1, x: 0, duration: 0.3, stagger: 0.35 }, 0);
    tl.fromTo("[data-tag]", { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.25, stagger: 0.35, ease: "back.out(2)" }, 0.25);
  });
  return (
    <div ref={ref} className="grid gap-2 text-[13px]">
      {MSGS.map((m) => (
        <div key={m.text} data-msg className="flex items-center justify-between gap-3 rounded-lg border border-line bg-bg/60 px-3 py-2.5">
          <div className="min-w-0">
            <p className="font-mono text-[12px] text-faint">{m.from}</p>
            <p className={cn("truncate", m.spam ? "text-mute line-through decoration-bad/50" : "text-ink")}>{m.text}</p>
          </div>
          <span
            data-tag
            className={cn(
              "shrink-0 rounded-full border px-2 py-px font-mono text-[12px]",
              m.spam ? "border-bad/30 bg-bad/10 text-bad" : "border-ok/30 bg-ok/10 text-ok",
            )}
          >
            {m.spam ? "spam" : "safe"} {m.score.toFixed(2)}
          </span>
        </div>
      ))}
    </div>
  );
}
