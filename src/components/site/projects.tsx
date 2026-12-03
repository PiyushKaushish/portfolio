import { ArrowUpRight, Building2, Folder } from "lucide-react";
import { site } from "@/content/site";
import { SectionHeading } from "@/components/site/scramble";
import { cn } from "@/lib/utils";

const langColor: Record<string, string> = { Go: "bg-blue", Python: "bg-yellow", Java: "bg-orange" };

type Project = (typeof site.projects)[number];

function Card({ p }: { p: Project }) {
  const href = "href" in p ? p.href : undefined;
  const work = "work" in p && p.work;
  const Tag = href ? "a" : "div";
  return (
    <Tag
      {...(href ? { href, target: "_blank", rel: "noreferrer" } : {})}
      className={cn("panel group flex h-full flex-col p-5 transition", href && "hover:-translate-y-0.5 hover:border-line-2", work && "border-t-2 border-t-green")}
    >
      <span className="flex items-center justify-between gap-3 font-mono text-[12.5px]">
        <span className={cn("flex items-center gap-2", work ? "text-green" : "text-purple")}>
          {work ? <Building2 className="size-4" /> : <Folder className="size-4" />} {p.name}/
        </span>
        {href ? (
          <ArrowUpRight className="size-4 shrink-0 text-faint transition group-hover:text-ink" />
        ) : (
          <span className="text-faint">{work ? "internal" : "private"}</span>
        )}
      </span>
      <span className="mt-4 block text-[19px] font-semibold leading-snug">{p.title}</span>
      <span className="mt-2 block flex-1 text-[14.5px] leading-relaxed text-mute">{p.text}</span>
      <span className="mt-5 flex flex-wrap items-center gap-2">
        <span className="mr-1 flex items-center gap-1.5 font-mono text-[11.5px] text-mute">
          <span className={cn("size-2 rounded-full", langColor[p.lang] ?? "bg-faint")} />
          {p.lang}
        </span>
        {p.tags.map((t) => (
          <span key={t} className="rounded-full border border-line-2 px-2 py-0.5 font-mono text-[11px] text-faint">
            {t}
          </span>
        ))}
      </span>
    </Tag>
  );
}

export function Projects() {
  const work = site.projects.filter((p) => "work" in p && p.work);
  const personal = site.projects.filter((p) => !("work" in p && p.work));
  return (
    <section id="projects" aria-labelledby="projects-title" className="section">
      <div className="wrap">
        <SectionHeading
          id="projects"
          index="04"
          kicker="projects"
          color="purple"
          title="ls -la ~/projects"
          text="What I've shipped at IDFC FIRST Bank, and what I've built on my own: a scheduler, published research and ML apps."
        />

        <div className="mb-4 flex items-baseline justify-between gap-3">
          <h3 className="text-[22px] font-bold">Work at IDFC FIRST Bank</h3>
          <span className="font-mono text-[12px] text-faint">$ ls ~/work/idfc</span>
        </div>
        <ul className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {work.map((p) => (
            <li key={p.name}>
              <Card p={p} />
            </li>
          ))}
        </ul>

        <div className="mb-4 mt-12 flex items-baseline justify-between gap-3">
          <h3 className="text-[22px] font-bold">Personal &amp; research</h3>
          <span className="font-mono text-[12px] text-faint">$ ls ~/side-projects</span>
        </div>
        <ul className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {personal.map((p) => (
            <li key={p.name}>
              <Card p={p} />
            </li>
          ))}
        </ul>
        <a
          href={site.links.github.url}
          target="_blank"
          rel="noreferrer"
          className="mt-6 inline-flex items-center gap-1.5 font-mono text-[13px] text-mute hover:text-green"
        >
          more on github.com/{site.links.github.label} <ArrowUpRight className="size-3.5" />
        </a>
      </div>
    </section>
  );
}
