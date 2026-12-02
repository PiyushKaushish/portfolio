import { ArrowUpRight } from "lucide-react";
import { site } from "@/content/site";
import { Badge } from "@/components/ui/badge";
import { BrandIcon } from "@/components/visuals/brand-icon";
import { SectionHead } from "@/components/sections/experience";
import { ChronosVisual, CoderVisual, PoseVisual, SpamVisual, StocksVisual } from "@/components/visuals/project-visuals";
import { cn } from "@/lib/utils";

const visuals: Record<string, React.ReactNode> = {
  chronos: <ChronosVisual />,
  coder: <CoderVisual />,
  stocks: <StocksVisual />,
  spam: <SpamVisual />,
};

const spans: Record<string, string> = {
  chronos: "lg:col-span-5",
  coder: "lg:col-span-5",
  stocks: "lg:col-span-6",
  spam: "lg:col-span-6",
};

function Tags({ items }: { items: readonly string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((t) => (
        <Badge key={t}>{t}</Badge>
      ))}
    </div>
  );
}

export function Projects() {
  const { featured, items, more } = site.projects;
  return (
    <section id="projects" aria-labelledby="projects-title" className="section border-t border-line/60">
      <div className="wrap">
        <SectionHead
          id="projects"
          title="Projects"
          text="Published research, a Go scheduler, and ML apps with real models behind them."
        />

        <div className="grid gap-4 lg:grid-cols-12">
          {/* Featured research */}
          <article data-card className="panel lift relative flex flex-col overflow-hidden rounded-[var(--radius-xl)] p-6 sm:p-8 lg:col-span-7 lg:row-span-2">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Badge variant="accent">{featured.badge}</Badge>
              <span className="font-mono text-[13px] text-faint">MPI-INF-3DHP</span>
            </div>
            <div className="my-6 flex flex-1 items-center rounded-[var(--radius-lg)] border border-line/70 bg-bg/40 p-4 sm:p-6">
              <PoseVisual />
            </div>
            <div className="grid gap-4">
              <h3 className="text-[clamp(24px,2.6vw,32px)] font-semibold leading-tight">{featured.title}</h3>
              <p className="flex items-baseline gap-3">
                <span className="text-[clamp(30px,3.6vw,40px)] font-semibold leading-none tracking-tight text-ok">{featured.metric}</span>
                <span className="text-[15px] text-mute">{featured.metricLabel}</span>
              </p>
              <p className="max-w-[62ch] text-mute">{featured.text}</p>
              <Tags items={featured.tags} />
            </div>
          </article>

          {items.map((p) => {
            const linked = "href" in p && p.href;
            return (
              <article
                key={p.id}
                data-card
                className={cn("group panel lift relative flex flex-col overflow-hidden rounded-[var(--radius-xl)] p-6", spans[p.id])}
              >
                <div className="mb-6 rounded-[var(--radius-lg)] border border-line/70 bg-bg/40 p-4">{visuals[p.id]}</div>
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-[21px] font-semibold leading-tight">
                    {linked ? (
                      <a href={p.href} target="_blank" rel="noreferrer" className="after:absolute after:inset-0 after:content-['']">
                        {p.title}
                      </a>
                    ) : (
                      p.title
                    )}
                  </h3>
                  {linked && <ArrowUpRight aria-hidden className="size-5 shrink-0 text-faint transition group-hover:text-ink" />}
                </div>
                <p className="mt-1 text-[14px]">
                  <span className="font-semibold text-ink">{p.metric}</span> <span className="text-mute">{p.metricLabel}</span>
                </p>
                <p className="mt-3 flex-1 text-[15px] text-mute">{p.text}</p>
                <div className="mt-5">
                  <Tags items={p.tags} />
                </div>
              </article>
            );
          })}
        </div>

        {/* More from GitHub */}
        <div className="mt-14">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-[20px] font-semibold">More on GitHub</h3>
            <a href={site.links.github} target="_blank" rel="noreferrer" className="link-draw inline-flex items-center gap-1.5 text-[15px] text-mute hover:text-ink">
              All repositories <ArrowUpRight className="size-4" />
            </a>
          </div>
          <ul className="grid gap-3 md:grid-cols-3">
            {more.map((r) => (
              <li key={r.title}>
                <a
                  href={r.href}
                  target="_blank"
                  rel="noreferrer"
                  className="lift group flex h-full flex-col gap-2 rounded-[var(--radius-lg)] border border-line bg-surface/60 p-5"
                >
                  <span className="flex items-center justify-between gap-3">
                    <span className="font-semibold">{r.title}</span>
                    <ArrowUpRight className="size-4 text-faint transition-colors group-hover:text-ink" />
                  </span>
                  <span className="text-[14.5px] text-mute">{r.text}</span>
                  <span className="mt-auto flex items-center gap-2 pt-2 font-mono text-[12.5px] text-faint">
                    <BrandIcon name={r.lang} className="size-4" /> {r.lang}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
