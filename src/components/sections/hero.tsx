"use client";

import { useRef } from "react";
import { ArrowDownRight, Mail } from "lucide-react";
import { site } from "@/content/site";
import { Button } from "@/components/ui/button";
import { BrandIcon } from "@/components/visuals/brand-icon";
import { TraceConsole } from "@/components/visuals/trace-console";
import { gsap, useGSAP } from "@/lib/gsap";

export function Hero() {
  const root = useRef<HTMLElement>(null);

  // The hero enters once on load (taste rule 5). Nothing else on the page fades in on scroll.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-enter]", {
          y: 18,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.08,
        });
        gsap.from("[data-enter-panel]", {
          y: 32,
          opacity: 0,
          scale: 0.985,
          duration: 1,
          ease: "power3.out",
          delay: 0.25,
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="top" className="relative isolate overflow-hidden pt-28 pb-6 sm:pt-36 sm:pb-10">
      <div aria-hidden className="grid-ground pointer-events-none absolute inset-0 -z-10" />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[-280px] -z-10 h-[560px] w-[1100px] -translate-x-1/2 rounded-full bg-accent/20 blur-[120px]"
      />

      <div className="wrap">
        <p data-enter className="inline-flex items-center gap-2.5 text-[14px] text-mute">
          <span className="eyebrow-dot" aria-hidden />
          {site.status}
        </p>

        <div className="mt-6 grid items-end gap-x-14 gap-y-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)]">
          <h1 data-enter className="text-[clamp(40px,6.2vw,76px)] font-semibold leading-[1.02] tracking-[-0.035em]">
            {site.hero.title}
          </h1>
          <div className="grid gap-6 lg:pb-2">
            <p data-enter className="text-[17px] leading-relaxed text-mute">
              {site.hero.intro}
            </p>
            <div data-enter className="flex flex-wrap gap-3">
              <Button asChild size="lg">
                <a href={`mailto:${site.email}`}>
                  <Mail /> Email me
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href={site.links.github} target="_blank" rel="noreferrer">
                  <BrandIcon name="GitHub" mono className="size-[18px]" /> See my GitHub
                </a>
              </Button>
            </div>
          </div>
        </div>

        <div data-enter-panel className="mt-14 sm:mt-16">
          <TraceConsole />
        </div>

        <a
          href="#work"
          className="mt-10 inline-flex items-center gap-2 text-[14px] text-mute transition-colors hover:text-ink"
        >
          <ArrowDownRight className="size-4" /> See where this runs
        </a>
      </div>
    </section>
  );
}
