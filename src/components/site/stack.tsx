"use client";

import { useState } from "react";
import { site } from "@/content/site";
import { tone } from "@/lib/tones";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/site/scramble";
import { useGame } from "@/components/site/game";

type El = (typeof site.stack)[number];

export function Stack() {
  const { unlock } = useGame();
  const [filter, setFilter] = useState<string>("all");
  const [picked, setPicked] = useState<El | null>(null);
  let n = 0;
  const numbered = site.stack.map((s) => ({ ...s, n: ++n }));

  return (
    <section id="stack" aria-labelledby="stack-title" className="section">
      <div className="wrap">
        <SectionHeading
          id="stack"
          index="05"
          kicker="stack"
          color="yellow"
          title="The periodic table of my stack."
          text={`${site.stack.length} elements I work with, grouped by what they do. Click one to see where I use it.`}
        />

        <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter elements">
          {[{ id: "all", label: "All", color: "ink" as const }, ...site.stackGroups].map((g) => (
            <button
              key={g.id}
              type="button"
              aria-pressed={filter === g.id}
              onClick={() => setFilter(g.id)}
              className={cn(
                "flex h-9 items-center gap-2 rounded-full border px-3.5 text-[14px] transition",
                filter === g.id ? "border-faint bg-panel-2 text-ink" : "border-line-2 bg-panel text-mute hover:text-ink",
              )}
            >
              <span className={cn("size-2 rounded-full", tone[g.color].bg)} />
              {g.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 items-end gap-x-2.5 gap-y-6 sm:grid-cols-3 lg:grid-cols-6">
          {site.stackGroups.map((g) => {
            const items = numbered.filter((s) => s.group === g.id);
            return (
              <div key={g.id} className={cn("transition-opacity duration-300", filter !== "all" && filter !== g.id && "opacity-20")}>
                <p className={cn("mb-2 border-b-2 pb-1 font-mono text-[11px] uppercase tracking-wider", tone[g.color].text)} style={{ borderColor: "currentColor" }}>
                  {g.label}
                </p>
                <ul className="grid gap-2">
                  {items.map((s) => (
                    <li key={s.sym}>
                      <button
                        type="button"
                        onClick={() => {
                          setPicked(s);
                          unlock("element");
                        }}
                        className={cn(
                          "w-full rounded-lg border p-2.5 text-left transition hover:-translate-y-0.5 active:scale-[.97]",
                          tone[g.color].border,
                          tone[g.color].soft,
                          picked?.sym === s.sym && "ring-2 ring-current",
                          tone[g.color].text,
                        )}
                        aria-label={`${s.name}: show where I use it`}
                      >
                        <span className="block font-mono text-[10px] text-faint">{s.n}</span>
                        <span className="flex items-baseline gap-2">
                          <span className="text-[24px] font-bold leading-tight">{s.sym}</span>
                          <span className="truncate font-mono text-[10.5px] text-mute">{s.name}</span>
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="panel mt-6 flex min-h-[72px] items-center gap-4 p-4 font-mono text-[13px]" aria-live="polite">
          {picked ? (
            <>
              <span className="text-[28px] font-bold text-green">{picked.sym}</span>
              <span>
                <span className="block text-ink">{picked.name}</span>
                <span className="block text-mute">↳ {picked.used}</span>
              </span>
            </>
          ) : (
            <span className="text-faint">$ grep -r &quot;element&quot; ~/work   # pick an element above</span>
          )}
        </div>
      </div>
    </section>
  );
}
