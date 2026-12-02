"use client";

import { useEffect, useState } from "react";
import { Menu, X, FileText } from "lucide-react";
import { site } from "@/content/site";
import { Button } from "@/components/ui/button";
import { BrandIcon } from "@/components/visuals/brand-icon";
import { cn } from "@/lib/utils";

const links = [
  { href: "#work", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#stack", label: "Stack" },
  { href: "#contact", label: "Contact" },
];

export function Logo() {
  return (
    <a href="#top" className="group flex items-center gap-2.5 font-semibold tracking-tight" aria-label={`${site.name}, back to top`}>
      <span className="grid size-8 place-items-center rounded-[9px] bg-accent font-mono text-[13px] font-semibold text-white transition-transform group-active:scale-95">
        PK
      </span>
      <span className="text-[15px]">{site.name}</span>
    </a>
  );
}

export function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive("#" + e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    links.forEach((l) => {
      const el = document.querySelector(l.href);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={cn(
        "glass fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-300",
        scrolled || open
          ? "border-b border-line/80 bg-bg/70 backdrop-blur-xl backdrop-saturate-150"
          : "border-b border-transparent",
      )}
    >
      <nav className="wrap flex h-16 items-center justify-between gap-4" aria-label="Main">
        <Logo />
        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className={cn(
                  "rounded-md px-3 py-2 text-[15px] transition-colors",
                  active === l.href ? "text-ink" : "text-mute hover:text-ink",
                )}
                aria-current={active === l.href ? "true" : undefined}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="hidden items-center gap-2 md:flex">
          <Button asChild variant="ghost" size="icon" aria-label="GitHub profile">
            <a href={site.links.github} target="_blank" rel="noreferrer">
              <BrandIcon name="GitHub" mono className="size-[18px]" />
            </a>
          </Button>
          <Button asChild variant="outline" size="sm">
            <a href={site.links.resume} target="_blank" rel="noreferrer">
              <FileText /> Resume
            </a>
          </Button>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X /> : <Menu />}
        </Button>
      </nav>

      <div
        id="mobile-menu"
        hidden={!open}
        className="h-[calc(100dvh-64px)] overflow-y-auto border-t border-line bg-bg px-5 pb-10 pt-6 md:hidden"
      >
        <ul className="grid gap-1">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block rounded-lg px-3 py-3 text-2xl font-semibold tracking-tight text-ink active:bg-white/5"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-8 grid gap-3">
          <Button asChild size="lg">
            <a href={`mailto:${site.email}`}>Email me</a>
          </Button>
          <Button asChild variant="outline" size="lg">
            <a href={site.links.resume} target="_blank" rel="noreferrer">
              <FileText /> Resume
            </a>
          </Button>
        </div>
      </div>
    </header>
  );
}
