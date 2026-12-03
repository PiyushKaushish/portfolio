"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { site } from "@/content/site";
import { SECTIONS } from "@/components/site/nav";
import { emit, useGame } from "@/components/site/game";
import { cn } from "@/lib/utils";

type Cmd = { group: "Go to" | "Actions"; label: string; hint: string; run: () => void };

const go = (id: string, then?: () => void) => {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  if (then) setTimeout(then, 700);
};

export function CommandPalette() {
  const { paletteOpen: open, setPaletteOpen: setOpen, unlock, addBot, setCoffee, coffee } = useGame();
  const [q, setQ] = useState("");
  const [i, setI] = useState(0);
  const input = useRef<HTMLInputElement>(null);

  const cmds = useMemo<Cmd[]>(
    () => [
      ...SECTIONS.map((s, n) => ({ group: "Go to" as const, label: s.label[0].toUpperCase() + s.label.slice(1), hint: `0${n}`, run: () => go(s.id) })),
      { group: "Actions", label: "Send an interop consent request", hint: "iop", run: () => go("requests", () => emit("lab:send")) },
      { group: "Actions", label: "Make a Connected-AA fail (and fail over)", hint: "failover", run: () => go("requests", () => emit("lab:fail")) },
      { group: "Actions", label: "Release the chaos monkey on the queue", hint: "chaos", run: () => go("queue", () => emit("queue:chaos")) },
      { group: "Actions", label: "Flood the job queue", hint: "load", run: () => go("queue", () => emit("queue:flood")) },
      { group: "Actions", label: "Run whoami", hint: "term", run: () => go("top", () => emit("term:run", "whoami")) },
      { group: "Actions", label: "Enter the matrix", hint: "fx", run: () => emit("fx:matrix") },
      { group: "Actions", label: "Hire another bot", hint: "+1", run: addBot },
      { group: "Actions", label: coffee ? "End the coffee break" : "Send the bots on a coffee break", hint: "☕", run: () => (setCoffee(!coffee), unlock("coffee")) },
      { group: "Actions", label: "Copy my email", hint: "copy", run: () => navigator.clipboard?.writeText(site.email).catch(() => {}) },
      { group: "Actions", label: "Open my resume", hint: "pdf", run: () => window.open(site.links.resume, "_blank") },
      { group: "Actions", label: "Email me", hint: "mail", run: () => (window.location.href = `mailto:${site.email}`) },
    ],
    [addBot, coffee, setCoffee, unlock],
  );

  const list = cmds.filter((c) => c.label.toLowerCase().includes(q.toLowerCase()));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(!open);
      } else if (e.key === "/" && !open && !(e.target instanceof HTMLInputElement)) {
        e.preventDefault();
        setOpen(true);
      }
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open, setOpen]);

  useEffect(() => {
    if (open) {
      unlock("palette");
      setQ("");
      setI(0);
      setTimeout(() => input.current?.focus(), 10);
    }
  }, [open, unlock]);

  if (!open) return null;

  const pick = (c: Cmd) => {
    setOpen(false);
    c.run();
  };

  let lastGroup = "";
  return (
    <div className="fixed inset-0 z-[80] grid place-items-start bg-black/60 px-4 pt-[12vh] backdrop-blur-sm" onClick={() => setOpen(false)}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        onClick={(e) => e.stopPropagation()}
        className="mx-auto w-full max-w-[560px] overflow-hidden rounded-2xl border border-line-2 bg-panel shadow-2xl"
      >
        <div className="flex items-center gap-3 border-b border-line px-4">
          <span className="font-mono text-green">&gt;</span>
          <input
            ref={input}
            value={q}
            onChange={(e) => (setQ(e.target.value), setI(0))}
            onKeyDown={(e) => {
              if (e.key === "Escape") setOpen(false);
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setI((x) => Math.min(x + 1, list.length - 1));
              }
              if (e.key === "ArrowUp") {
                e.preventDefault();
                setI((x) => Math.max(x - 1, 0));
              }
              if (e.key === "Enter" && list[i]) pick(list[i]);
            }}
            placeholder="Type a command or search…"
            aria-label="Search commands"
            className="h-14 flex-1 bg-transparent text-[16px] text-ink outline-none placeholder:text-faint"
          />
          <span className="kbd">esc</span>
        </div>
        <ul className="max-h-[52vh] overflow-y-auto p-2" role="listbox">
          {list.map((c, n) => {
            const head = c.group !== lastGroup ? ((lastGroup = c.group), c.group) : null;
            return (
              <li key={c.label}>
                {head && <p className="px-3 pb-1 pt-3 font-mono text-[10.5px] uppercase tracking-wider text-faint">{head}</p>}
                <button
                  type="button"
                  role="option"
                  aria-selected={n === i}
                  onMouseEnter={() => setI(n)}
                  onClick={() => pick(c)}
                  className={cn(
                    "flex w-full items-center justify-between rounded-lg border-l-2 px-3 py-2.5 text-left text-[15px]",
                    n === i ? "border-green bg-panel-2 text-ink" : "border-transparent text-mute",
                  )}
                >
                  {c.label}
                  <span className="font-mono text-[11px] text-faint">{c.hint}</span>
                </button>
              </li>
            );
          })}
          {!list.length && <li className="px-3 py-6 text-center font-mono text-[13px] text-faint">no command matches &quot;{q}&quot;</li>}
        </ul>
        <div className="flex justify-between border-t border-line px-4 py-2.5 font-mono text-[11px] text-faint">
          <span>↑ ↓ navigate · ↵ run</span>
          <span>{cmds.length} commands</span>
        </div>
      </div>
    </div>
  );
}
