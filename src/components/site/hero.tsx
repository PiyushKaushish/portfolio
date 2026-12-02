"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { ArrowRight } from "lucide-react";
import { site } from "@/content/site";
import { Terminal } from "@/components/site/terminal";
import { useGame } from "@/components/site/game";

function Clock() {
  const [t, setT] = useState("");
  useEffect(() => {
    const f = () =>
      setT(new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: site.timezone }).format(new Date()));
    f();
    const id = setInterval(f, 15000);
    return () => clearInterval(id);
  }, []);
  return <span className="tabular-nums">{t || "--:--"} IST</span>;
}

export function Hero() {
  const { setPaletteOpen } = useGame();
  const root = useRef<HTMLElement>(null);
  // One entrance after the boot screen hands over (gsap-react: useGSAP with scope).
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        let booting = false;
        try {
          booting = sessionStorage.getItem("pk-booted") !== "1";
        } catch {}
        const tl = gsap.from("[data-enter]", { y: 22, opacity: 0, duration: 0.8, ease: "power3.out", stagger: 0.07, paused: true });
        if (!booting) tl.play();
        const play = () => tl.play();
        window.addEventListener("boot:done", play);
        const failsafe = setTimeout(play, 5000);
        return () => {
          window.removeEventListener("boot:done", play);
          clearTimeout(failsafe);
        };
      });
    },
    { scope: root },
  );
  return (
    <section ref={root} id="top" aria-label="Intro" className="relative overflow-hidden pt-28 sm:pt-36">
      <div className="mx-auto grid max-w-[1240px] items-center gap-12 px-[clamp(18px,3vw,32px)] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
        <div>
          <p data-enter className="inline-flex flex-wrap items-center gap-x-3 gap-y-1 rounded-full border border-line-2 bg-panel px-3.5 py-1.5 font-mono text-[12px] text-mute">
            <span className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-green shadow-[0_0_8px] shadow-green" />
              {site.role} / APIs
            </span>
            <span className="text-line-2">|</span>
            <span>
              {site.location} <Clock />
            </span>
          </p>

          <h1 data-enter className="group mt-7 text-[clamp(84px,14vw,148px)] font-bold leading-[0.9] tracking-[-0.055em]">
            {site.name}
            <span className="inline-block text-green transition-transform duration-300 group-hover:-translate-y-3">.</span>
          </h1>

          <p data-enter className="mt-6 font-mono text-[13px] text-green">
            {site.roleLine.map((r, i) => (
              <span key={r}>
                {i > 0 && <span className="text-faint"> · </span>}
                {r}
              </span>
            ))}
          </p>
          <p data-enter className="mt-5 max-w-[30ch] text-[clamp(20px,2.4vw,26px)] leading-snug text-ink">{site.tagline}</p>

          <div data-enter className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#log"
              className="glow-green inline-flex h-11 items-center gap-2 rounded-xl bg-green px-5 font-semibold text-bg transition active:scale-95"
            >
              See my work <ArrowRight className="size-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex h-11 items-center rounded-xl border border-line-2 bg-panel px-5 font-semibold text-ink transition hover:border-faint active:scale-95"
            >
              Get in touch
            </a>
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className="hidden items-center gap-2 px-2 font-mono text-[12px] text-faint hover:text-mute sm:flex"
            >
              <span className="kbd">Ctrl</span>
              <span className="kbd">K</span> command palette
            </button>
          </div>
        </div>

        <div data-enter>
          <Terminal />
        </div>
      </div>

      {/* outlined marquee */}
      <div aria-hidden className="mt-20 select-none overflow-hidden border-y border-line/60 py-3 sm:mt-28">
        <div className="flex w-max animate-[marquee_40s_linear_infinite] whitespace-nowrap">
          {[0, 1].map((k) => (
            <span key={k} className="outline-text pr-8 text-[clamp(56px,9vw,104px)] font-bold leading-none tracking-[-0.03em]">
              {site.marquee.map((m) => `${m} / `).join("")}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
