import { site } from "@/content/site";
import { Logo } from "@/components/sections/nav";

export function Footer() {
  return (
    <footer className="border-t border-line/60 py-10">
      <div className="wrap flex flex-wrap items-center justify-between gap-6 text-[14px] text-faint">
        <Logo />
        <p>
          {site.role} in {site.location}. Built with Next.js, GSAP and shadcn/ui.
        </p>
        <p>© {new Date().getFullYear()} {site.name}</p>
      </div>
    </footer>
  );
}
