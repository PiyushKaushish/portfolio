import { GraduationCap, BookOpen } from "lucide-react";
import { site } from "@/content/site";

export function Education() {
  const e = site.education;
  const f = site.projects.featured;
  return (
    <section id="education" aria-labelledby="education-title" className="section border-t border-line/60">
      <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
        <h2 id="education-title" className="text-[clamp(32px,4.4vw,52px)] font-semibold leading-[1.05]">
          Education and research
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="panel rounded-[var(--radius-xl)] p-6 sm:p-7">
            <GraduationCap aria-hidden className="size-6 text-accent" />
            <p className="mt-5 font-mono text-[13px] text-faint">{e.period}</p>
            <h3 className="mt-1 text-[20px] font-semibold leading-snug">{e.degree}</h3>
            <p className="mt-1 text-mute">{e.school}</p>
            <p className="mt-6">
              <span className="text-[40px] font-semibold leading-none tracking-tight">{e.score}</span>
              <span className="ml-2 text-[14px] text-mute">{e.scoreLabel}</span>
            </p>
          </div>
          <div className="panel rounded-[var(--radius-xl)] p-6 sm:p-7">
            <BookOpen aria-hidden className="size-6 text-ok" />
            <p className="mt-5 font-mono text-[13px] text-faint">{f.badge}</p>
            <h3 className="mt-1 text-[20px] font-semibold leading-snug">{f.title}</h3>
            <p className="mt-3 text-[15px] text-mute">
              Real-time 3D pose estimation using YOLOv8 and graph neural networks, for sports analytics, rehab and AR/VR.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
