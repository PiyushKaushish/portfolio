"use client";

import { useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import { site } from "@/content/site";
import { gsap, useGSAP } from "@/lib/gsap";
import { BrandIcon } from "@/components/visuals/brand-icon";
import { cn } from "@/lib/utils";

const { trace } = site;
const TOTAL = Math.max(...trace.spans.map((s) => s.start + s.ms));
const TICKS = [0, 50, 100, 150];
const PLAY = 1.6; // seconds for the whole request to play out

// Light JSON colouring without a library: keys, strings, punctuation.
function Json({ src }: { src: string }) {
  const parts = src.split(/("(?:[^"\\]|\\.)*"\s*:?)/g);
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith('"') ? (
          <span key={i} className={p.trimEnd().endsWith(":") ? "text-[#9fb6ff]" : "text-ok"}>
            {p}
          </span>
        ) : (
          <span key={i} className="text-faint">
            {p}
          </span>
        ),
      )}
    </>
  );
}

export function TraceConsole() {
  const root = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const { contextSafe } = useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        {
          motion: "(prefers-reduced-motion: no-preference)",
          reduce: "(prefers-reduced-motion: reduce)",
        },
        (ctx) => {
          const { reduce } = ctx.conditions as { reduce: boolean };
          const counter = { v: 0 };
          const total = root.current!.querySelector<HTMLElement>("[data-total]")!;
          if (reduce) {
            total.textContent = `${TOTAL} ms`;
            setDone(true);
            return;
          }
          const tl = gsap.timeline({ delay: 0.5, onComplete: () => setDone(true) });
          tl.from("[data-row]", { opacity: 0, x: -8, duration: 0.35, stagger: 0.05, ease: "power2.out" }, 0);
          gsap.utils.toArray<HTMLElement>("[data-bar]").forEach((bar) => {
            const start = Number(bar.dataset.start);
            const ms = Number(bar.dataset.ms);
            tl.fromTo(
              bar,
              { scaleX: 0 },
              { scaleX: 1, duration: Math.max(0.22, (ms / TOTAL) * PLAY), ease: "power1.inOut" },
              0.3 + (start / TOTAL) * PLAY,
            );
          });
          tl.to(
            counter,
            {
              v: TOTAL,
              duration: PLAY,
              ease: "none",
              onUpdate: () => (total.textContent = `${Math.round(counter.v)} ms`),
            },
            0.3,
          );
          tlRef.current = tl;
        },
      );
    },
    { scope: root },
  );

  const replay = contextSafe(() => {
    if (!tlRef.current) return;
    setDone(false);
    tlRef.current.restart(true, false);
  });

  return (
    <div ref={root} className="panel overflow-hidden rounded-[var(--radius-xl)]" aria-label="Example trace of one consent request">
      {/* Title bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3 sm:px-5">
        <div className="flex min-w-0 items-center gap-3 font-mono text-[13px]">
          <span className="rounded-md bg-accent-soft px-2 py-0.5 font-semibold text-[#b9cbff]">{trace.method}</span>
          <span className="truncate text-ink">{trace.path}</span>
        </div>
        <div className="flex items-center gap-3 font-mono text-[13px]">
          <span
            className={cn(
              "inline-flex items-center gap-2 rounded-full border px-2.5 py-0.5 transition-colors duration-300",
              done ? "border-ok/30 bg-ok/10 text-ok" : "border-warn/30 bg-warn/10 text-warn",
            )}
            aria-live="polite"
          >
            <span className={cn("size-1.5 rounded-full", done ? "bg-ok" : "animate-pulse bg-warn")} />
            {done ? "201 Created" : "in flight"}
          </span>
          <span data-total className="w-[58px] text-right tabular-nums text-mute">
            0 ms
          </span>
          <button
            type="button"
            onClick={replay}
            className="grid size-8 cursor-pointer place-items-center rounded-md text-mute transition hover:bg-white/5 hover:text-ink active:scale-90"
            aria-label="Replay the request"
          >
            <RotateCcw className="size-4" />
          </button>
        </div>
      </div>

      <div className="grid md:grid-cols-[minmax(0,5fr)_minmax(0,8fr)]">
        {/* Request body */}
        <div className="hidden border-r border-line p-5 md:block">
          <p className="mb-3 text-[13px] text-faint">Request body</p>
          <pre className="overflow-x-auto font-mono text-[13px] leading-[1.75]">
            <Json src={trace.request} />
          </pre>
        </div>

        {/* Waterfall */}
        <div className="p-4 sm:p-5">
          <div className="mb-2 grid grid-cols-[minmax(0,8.5rem)_minmax(0,1fr)] gap-3 text-[12px] text-faint sm:grid-cols-[minmax(0,14rem)_minmax(0,1fr)]">
            <span>Span</span>
            <div className="relative h-4 font-mono">
              {TICKS.map((t) => (
                <span key={t} className="absolute -translate-x-1/2 first:translate-x-0" style={{ left: `${(t / TOTAL) * 100}%` }}>
                  {t}
                </span>
              ))}
            </div>
          </div>
          <ul className="grid gap-1.5">
            {trace.spans.map((s) => (
              <li
                key={s.name}
                data-row
                className="grid grid-cols-[minmax(0,8.5rem)_minmax(0,1fr)] items-center gap-3 sm:grid-cols-[minmax(0,14rem)_minmax(0,1fr)]"
              >
                <span
                  className="flex min-w-0 items-center gap-2 font-mono text-[12.5px] text-ink sm:text-[13px]"
                  style={{ paddingLeft: `${s.depth * 12}px` }}
                >
                  {s.lang === "go" && <BrandIcon name="Go" className="size-4" />}
                  {s.lang === "python" && <BrandIcon name="Python" className="size-4" />}
                  {!s.lang && <span className="size-1.5 shrink-0 rounded-full bg-faint" />}
                  <span className="truncate">{s.name}</span>
                </span>
                <div className="relative h-7 rounded-md bg-white/[0.025]">
                  {TICKS.slice(1).map((t) => (
                    <span key={t} className="absolute inset-y-0 w-px bg-line/70" style={{ left: `${(t / TOTAL) * 100}%` }} />
                  ))}
                  <span
                    data-bar
                    data-start={s.start}
                    data-ms={s.ms}
                    className={cn(
                      "absolute inset-y-1 origin-left rounded-[5px]",
                      s.depth === 0 ? "bg-accent/45" : s.name.startsWith("aa-") ? "bg-ok/70" : "bg-accent",
                    )}
                    style={{ left: `${(s.start / TOTAL) * 100}%`, width: `${(s.ms / TOTAL) * 100}%` }}
                  />
                  <span
                    className="absolute top-1/2 -translate-y-1/2 pl-1.5 font-mono text-[11.5px] tabular-nums text-mute"
                    style={
                      (s.start + s.ms) / TOTAL <= 0.8
                        ? { left: `${((s.start + s.ms) / TOTAL) * 100}%` }
                        : s.start / TOTAL > 0.3
                          ? { right: `${100 - (s.start / TOTAL) * 100}%`, paddingRight: 6 }
                          : { right: `${100 - ((s.start + s.ms) / TOTAL) * 100}%`, paddingRight: 8, color: "#eef2ff" }
                    }
                  >
                    {s.ms} ms
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Metrics strip: the hard facts */}
      <dl className="grid grid-cols-3 border-t border-line">
        {site.hero.facts.map((f, i) => (
          <div key={f.label} className={cn("flex flex-col-reverse px-4 py-4 sm:px-5", i > 0 && "border-l border-line")}>
            <dt className="text-[13px] leading-snug text-mute">{f.label}</dt>
            <dd className="text-[clamp(20px,3vw,28px)] font-semibold tracking-tight tabular-nums text-ink">{f.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
