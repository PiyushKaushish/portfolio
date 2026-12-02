import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="border-t border-line/70 pb-24 pt-8">
      <div className="wrap flex flex-wrap items-center justify-between gap-4 font-mono text-[12px] text-faint">
        <span>© {new Date().getFullYear()} {site.fullName} · deployed on Vercel, written in TypeScript (sorry, Go)</span>
        <span>type <span className="text-mute">/</span> or <span className="text-mute">Ctrl K</span> anywhere</span>
      </div>
    </footer>
  );
}
