"use client";

import { useState } from "react";
import { site } from "@/content/site";
import { tone } from "@/lib/tones";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/site/scramble";
import { useGame } from "@/components/site/game";

function Commit({ c }: { c: (typeof site.commits)[number] }) {
  const { unlock } = useGame();
  const [open, setOpen] = useState<boolean>(c.open);
  return (
    <li className="relative pl-12">
      <span aria-hidden className="absolute left-[11px] top-0 h-full w-px bg-line-2" />
      <span aria-hidden className="absolute left-0 top-[6px] grid size-[23px] place-items-center rounded-full border-2 border-green bg-bg" />
      <button
        type="button"
        aria-expanded={open}
        onClick={() => {
          setOpen((o) => !o);
          unlock("commit");
        }}
        className="group w-full cursor-pointer text-left"
      >
        <span className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
          <span className="font-mono text-[13px] text-orange">{c.hash}</span>
          <span className="rounded-full border border-green/50 px-2 py-0.5 font-mono text-[11px] text-green">{c.tag}</span>
          <span className="text-[clamp(17px,2vw,20px)] font-semibold text-ink group-hover:text-green">{c.title}</span>
          <span className="font-mono text-[12px] text-faint">
            {c.when} · {c.where}
          </span>
          <span className="ml-auto font-mono text-[13px] text-faint">[ {open ? "-" : "+"} ]</span>
        </span>
        <span className="mt-1.5 block text-[15px] text-mute">{c.summary}</span>
      </button>

      {open && (
        <div className="mt-4 overflow-hidden rounded-xl border border-line bg-panel font-mono text-[12.5px] leading-[1.7]">
          {c.hunks.map((h) => (
            <div key={h.name}>
              <p className="border-y border-line/80 bg-blue/[0.06] px-4 py-1.5 text-blue first:border-t-0">@@ {h.name} @@</p>
              {h.lines.map((l) => (
                <p key={l} className="bg-green/[0.05] px-4 py-1 text-ink/90">
                  <span className="mr-2 text-green">+</span>
                  {l}
                </p>
              ))}
            </div>
          ))}
          <div className="flex flex-wrap gap-2 border-t border-line p-3">
            {c.tags.map((t) => (
              <span key={t} className="rounded-full border border-line-2 px-2.5 py-1 text-[11px] text-mute">
                {t}
              </span>
            ))}
          </div>
        </div>
      )}
      <div className="h-8" />
    </li>
  );
}

export function Experience() {
  const e = site.education;
  const r = site.research;
  return (
    <section id="log" aria-labelledby="log-title" className="section">
      <div className="wrap">
        <SectionHeading
          id="log"
          index="01"
          kicker="experience"
          title="git log --career"
          text="Backend and data work for a bank: consent flows, interoperability, pipelines and deploys. Click a commit to see the diff."
        />

        <div className="mb-14 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {site.stats.map((s) => (
            <div key={s.label} className={cn("panel border-t-2 p-5", tone[s.color].top)}>
              <p className={cn("text-[clamp(26px,3.4vw,34px)] font-bold leading-none tracking-tight", tone[s.color].text)}>{s.value}</p>
              <p className="mt-3 text-[13.5px] leading-snug text-mute">{s.label}</p>
            </div>
          ))}
        </div>

        <ol>
          {site.commits.map((c) => (
            <Commit key={c.hash} c={c} />
          ))}
        </ol>

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <div>
            <div className="mb-3 flex items-baseline justify-between">
              <h3 className="text-[22px] font-bold">Education</h3>
              <span className="font-mono text-[12px] text-faint">$ cat education.yaml</span>
            </div>
            <div className="panel border-l-2 border-l-blue p-5 font-mono text-[13px]">
              <p className="text-blue">- college:</p>
              <p className="mt-1 font-sans text-[19px] font-semibold text-ink">{e.school}</p>
              <p className="font-sans text-mute">{e.degree}</p>
              <p className="mt-3 flex justify-between text-faint">
                <span>{e.when}</span>
                <span className="rounded-full border border-blue/50 px-2 text-blue">{e.score}</span>
              </p>
            </div>
          </div>
          <div>
            <div className="mb-3 flex items-baseline justify-between">
              <h3 className="text-[22px] font-bold">Research</h3>
              <span className="font-mono text-[12px] text-faint">$ ls ~/papers</span>
            </div>
            <div className="panel border-l-2 border-l-orange p-5 font-mono text-[13px]">
              <p className="text-orange">- published: {r.venue}</p>
              <p className="mt-1 font-sans text-[19px] font-semibold text-ink">{r.title}</p>
              <p className="mt-1 font-sans text-[14.5px] text-mute">{r.text}</p>
            </div>
          </div>
          <div className="md:col-span-2 lg:col-span-1">
            <div className="mb-3 flex items-baseline justify-between">
              <h3 className="text-[22px] font-bold">Clubs &amp; leadership</h3>
              <span className="font-mono text-[12px] text-faint">$ ls ~/clubs</span>
            </div>
            <div className="panel border-l-2 border-l-purple p-5 font-mono text-[13px]">
              {site.leadership.map((l, i) => (
                <div key={l.org} className={i > 0 ? "mt-4" : ""}>
                  <p className="text-purple">- club: {l.org}</p>
                  <p className="mt-1 font-sans text-[19px] font-semibold text-ink">{l.role}</p>
                  <p className="mt-1 font-sans text-[14.5px] text-mute">{l.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
