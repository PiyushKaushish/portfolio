import { site } from "@/content/site";
import { BrandIcon, hasBrandIcon } from "@/components/visuals/brand-icon";
import { SectionHead } from "@/components/sections/experience";

export function Stack() {
  return (
    <section id="stack" aria-labelledby="stack-title" className="section border-t border-line/60">
      <div className="wrap">
        <SectionHead id="stack" title="Stack" text="What I reach for, grouped by the job it does." />
        <div className="grid gap-px overflow-hidden rounded-[var(--radius-xl)] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {site.stack.map((g) => (
            <div key={g.group} className="bg-bg p-6 sm:p-7">
              <h3 className="mb-5 text-[15px] font-medium text-mute">{g.group}</h3>
              <ul className="flex flex-wrap gap-2">
                {g.items.map((t) => (
                  <li
                    key={t}
                    className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface/70 px-3 py-2 text-[14.5px] text-ink transition-colors hover:border-line-strong"
                  >
                    {hasBrandIcon(t) ? (
                      <BrandIcon name={t} className="size-[18px]" />
                    ) : (
                      <span aria-hidden className="size-1.5 rounded-full bg-accent" />
                    )}
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
