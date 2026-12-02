"use client";

import { useState } from "react";
import { Check, Copy, FileText, ArrowUpRight } from "lucide-react";
import { site } from "@/content/site";
import { Button } from "@/components/ui/button";
import { BrandIcon } from "@/components/visuals/brand-icon";

export function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const links = [
    { label: "LinkedIn", href: site.links.linkedin, icon: <BrandIcon name="LinkedIn" className="size-5" /> },
    { label: "GitHub", href: site.links.github, icon: <BrandIcon name="GitHub" className="size-5" /> },
    { label: "Resume (PDF)", href: site.links.resume, icon: <FileText className="size-5 text-mute" /> },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="section relative isolate overflow-hidden border-t border-line/60">
      <div aria-hidden className="pointer-events-none absolute bottom-[-320px] left-1/2 -z-10 h-[560px] w-[1000px] -translate-x-1/2 rounded-full bg-accent/15 blur-[120px]" />
      <div className="wrap">
        <h2 id="contact-title" className="max-w-[16ch] text-[clamp(40px,6vw,72px)] font-semibold leading-[1.02] tracking-[-0.035em]">
          {site.contact.title}
        </h2>
        <p className="mt-6 max-w-[56ch] text-[17px] text-mute">{site.contact.text}</p>

        <div className="mt-12 flex flex-wrap items-center gap-x-5 gap-y-4">
          <a
            href={`mailto:${site.email}`}
            className="link-draw break-all text-[clamp(22px,3.6vw,44px)] font-semibold tracking-tight text-ink"
          >
            {site.email}
          </a>
          <Button variant="outline" onClick={copy} aria-live="polite">
            {copied ? <Check className="text-ok" /> : <Copy />}
            {copied ? "Copied" : "Copy email"}
          </Button>
        </div>

        <ul className="mt-12 grid gap-3 sm:grid-cols-3">
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                target="_blank"
                rel="noreferrer"
                className="lift group flex min-h-[60px] items-center justify-between gap-3 rounded-[var(--radius-lg)] border border-line bg-surface/60 px-5 py-4"
              >
                <span className="flex items-center gap-3 font-medium">
                  {l.icon}
                  {l.label}
                </span>
                <ArrowUpRight className="size-4 text-faint transition-colors group-hover:text-ink" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
