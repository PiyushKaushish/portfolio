"use client";

import { useRef } from "react";
import { site } from "@/content/site";
import { Badge } from "@/components/ui/badge";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

export function SectionHead({ id, title, text }: { id: string; title: string; text?: string }) {
  return (
    <div className="mb-12 grid gap-4 sm:mb-16 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:items-end">
      <h2 id={`${id}-title`} className="text-[clamp(32px,4.4vw,52px)] font-semibold leading-[1.05]">
        {title}
      </h2>
      {text && <p className="max-w-[52ch] text-[17px] text-mute md:justify-self-end">{text}</p>}
    </div>
  );
}

export function Experience() {
  const root = useRef<HTMLElement>(null);

  // The page's scroll moment: a trace line fills as you read, and each role lights up when reached.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-fill]",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: { trigger: "[data-rail-list]", start: "top 70%", end: "bottom 60%", scrub: 0.4 },
          },
        );
        gsap.utils.toArray<HTMLElement>("[data-node]").forEach((node) => {
          ScrollTrigger.create({
            trigger: node,
            start: "top 70%",
            onEnter: () => node.classList.add("is-on"),
            onLeaveBack: () => node.classList.remove("is-on"),
          });
        });
      });
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set("[data-fill]", { scaleY: 1 });
        gsap.utils.toArray<HTMLElement>("[data-node]").forEach((n) => n.classList.add("is-on"));
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="work" aria-labelledby="work-title" className="section border-t border-line/60">
      <div className="wrap">
        <SectionHead
          id="work"
          title="Experience"
          text="Banking systems where every request is money or trust. I care about speed, retries and clear failure paths."
        />

        <ol data-rail-list className="relative">
          {/* the rail */}
          <span aria-hidden className="absolute bottom-2 left-[7px] top-2 w-px bg-line md:left-[calc(13rem+7px)]" />
          <span
            aria-hidden
            data-fill
            className="absolute bottom-2 left-[7px] top-2 w-px origin-top bg-gradient-to-b from-accent to-ok md:left-[calc(13rem+7px)]"
          />

          {site.experience.map((job) => (
            <li key={job.company} className="relative grid gap-x-10 pb-16 last:pb-0 md:grid-cols-[13rem_minmax(0,1fr)]">
              <div className="mb-3 pl-9 md:mb-0 md:pl-0 md:pt-1 md:text-right md:pr-12">
                <p className="font-mono text-[13.5px] text-ink">{job.period}</p>
                <p className="text-[14px] text-faint">{job.place}</p>
              </div>

              <span
                aria-hidden
                data-node
                className="group absolute left-0 top-1.5 grid size-[15px] place-items-center rounded-full border border-line-strong bg-bg transition-colors duration-500 md:left-[13rem] [&.is-on]:border-ok"
              >
                <span className="size-[7px] rounded-full bg-line-strong transition-colors duration-500 group-[.is-on]:bg-ok" />
              </span>

              <div className="pl-9 md:pl-10">
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="text-[clamp(22px,2.4vw,28px)] font-semibold leading-tight">{job.role}</h3>
                  {job.current && <Badge variant="ok">Current</Badge>}
                </div>
                <p className="mt-1 text-[17px] font-medium text-[#b9cbff]">{job.company}</p>
                <p className="mt-4 max-w-[68ch] text-mute">{job.summary}</p>
                <ul className="mt-5 grid max-w-[72ch] gap-3">
                  {job.points.map((p) => (
                    <li key={p} className="relative pl-6 text-[16px] leading-relaxed text-ink/90">
                      <span aria-hidden className="absolute left-0 top-[0.7em] h-px w-3 bg-accent" />
                      {p}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap gap-2">
                  {job.tags.map((t) => (
                    <Badge key={t}>{t}</Badge>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
