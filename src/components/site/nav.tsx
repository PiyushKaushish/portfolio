"use client";

import { useEffect, useState } from "react";
import { Search, Menu, X } from "lucide-react";
import { site } from "@/content/site";
import { useGame } from "@/components/site/game";
import { cn } from "@/lib/utils";

export const SECTIONS = [
  { id: "top", label: "home" },
  { id: "log", label: "experience" },
  { id: "requests", label: "requests" },
  { id: "queue", label: "queue" },
  { id: "projects", label: "projects" },
  { id: "stack", label: "stack" },
  { id: "contact", label: "contact" },
];

export function Logo({ className }: { className?: string }) {
  return (
    <a href="#top" className={cn("caret font-mono text-[15px] font-bold tracking-tight", className)} aria-label={`${site.fullName}, home`}>
      {site.logo.base}
      <span className="text-green">{site.logo.ext}</span>
    </a>
  );
}

export function Nav() {
  const { setPaletteOpen } = useGame();
  const [active, setActive] = useState("top");
  const [progress, setProgress] = useState(0);
  const [open, setOpen] = useState(false);
  const [mac, setMac] = useState(false);

  useEffect(() => {
    setMac(/Mac|iPhone|iPad/.test(navigator.platform));
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - innerHeight;
      setProgress(h > 0 ? scrollY / h : 0);
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) io.observe(el);
    });
    return () => {
      removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  return (
    <>
      <div aria-hidden className="fixed inset-x-0 top-0 z-[60] h-[2px]">
        <div className="h-full origin-left bg-green" style={{ transform: `scaleX(${progress})` }} />
      </div>

      <header className="fixed inset-x-0 top-0 z-50 border-b border-line/70 bg-bg/75 backdrop-blur-md">
        <nav className="mx-auto flex h-14 max-w-[1240px] items-center justify-between gap-4 px-[clamp(18px,3vw,32px)]" aria-label="Main">
          <Logo />
          <ul className="hidden items-center gap-1 lg:flex">
            {SECTIONS.slice(1).map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className={cn(
                    "rounded-md px-2.5 py-2 font-mono text-[12.5px] transition-colors",
                    active === s.id ? "text-green" : "text-mute hover:text-ink",
                  )}
                >
                  ./{s.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className="flex h-9 items-center gap-2 rounded-full border border-line-2 bg-panel px-3 font-mono text-[12px] text-mute transition hover:text-ink active:scale-95"
              aria-label="Open command palette"
            >
              <Search className="size-3.5" /> <span className="hidden sm:inline">search</span>
              <span className="kbd hidden sm:inline">{mac ? "⌘" : "Ctrl"} K</span>
            </button>
            <span className="hidden items-center gap-2 rounded-full border border-line-2 bg-panel px-3 py-2 font-mono text-[11.5px] text-mute md:flex">
              <span className="size-1.5 rounded-full bg-green shadow-[0_0_8px] shadow-green" /> all services healthy
            </span>
            <button
              type="button"
              className="grid size-9 place-items-center rounded-full border border-line-2 bg-panel text-mute lg:hidden"
              aria-expanded={open}
              aria-controls="menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((o) => !o)}
            >
              {open ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>
        </nav>
        {open && (
          <ul id="menu" className="grid gap-1 border-t border-line bg-bg px-5 py-5 lg:hidden">
            {SECTIONS.slice(1).map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} onClick={() => setOpen(false)} className="block py-2.5 font-mono text-[17px] text-ink">
                  <span className="text-green">./</span>
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        )}
      </header>

      {/* side section rail */}
      <nav aria-label="Sections" className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 xl:block">
        <ul className="grid gap-3">
          {SECTIONS.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className="group flex items-center justify-end gap-2" aria-label={s.label}>
                <span className="font-mono text-[11px] text-faint opacity-0 transition group-hover:opacity-100">{s.label}</span>
                <span className={cn("block h-[2px] rounded transition-all", active === s.id ? "w-6 bg-green" : "w-3 bg-line-2")} />
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
