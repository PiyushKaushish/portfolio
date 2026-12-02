"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { site } from "@/content/site";
import { useGame } from "@/components/site/game";
import { Scramble } from "@/components/site/scramble";

export function Contact() {
  const { unlock } = useGame();
  const [copied, setCopied] = useState(false);
  const [answer, setAnswer] = useState("");
  const [sent, setSent] = useState<"no" | "yes" | "declined">("no");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (/^y(es)?$/i.test(answer.trim())) {
      setSent("yes");
      unlock("hire");
      const subject = encodeURIComponent("Let's talk about a backend role");
      setTimeout(() => (window.location.href = `mailto:${site.email}?subject=${subject}`), 900);
    } else setSent("declined");
  };

  const rows = [
    { k: "LinkedIn", v: site.links.linkedin.label, href: site.links.linkedin.url },
    { k: "GitHub", v: site.links.github.label, href: site.links.github.url },
    { k: "Resume", v: "resume.pdf", href: site.links.resume },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="section">
      <div className="wrap grid gap-10 lg:grid-cols-2 lg:items-start">
        <div>
          <p className="font-mono text-[12px] uppercase tracking-[0.12em] text-green">06 / contact</p>
          <h2 id="contact-title" className="mt-3 text-[clamp(38px,6vw,58px)] font-bold leading-[1.04]">
            <Scramble text={site.contact.title} />
          </h2>
          <ul className="mt-9 grid gap-2.5">
            {rows.map((r) => (
              <li key={r.k}>
                <a
                  href={r.href}
                  target="_blank"
                  rel="noreferrer"
                  className="panel group flex min-h-[60px] items-center justify-between px-5 transition hover:border-line-2"
                >
                  <span className="text-[16px]">{r.k}</span>
                  <span className="flex items-center gap-2 font-mono text-[12.5px] text-mute group-hover:text-ink">
                    {r.v} <ArrowUpRight className="size-3.5 text-green" />
                  </span>
                </a>
              </li>
            ))}
            <li className="flex gap-2.5">
              <a href={`mailto:${site.email}`} className="panel group flex min-h-[60px] min-w-0 flex-1 items-center justify-between gap-3 px-5 transition hover:border-line-2">
                <span className="text-[16px]">Email</span>
                <span className="flex min-w-0 items-center gap-2 font-mono text-[12.5px] text-mute group-hover:text-ink">
                  <span className="truncate">{site.email}</span> <ArrowUpRight className="size-3.5 shrink-0 text-green" />
                </span>
              </a>
              <button type="button" onClick={copy} className="panel min-h-[60px] px-4 font-mono text-[12px] text-mute hover:text-ink active:scale-95" aria-label="Copy email address">
                {copied ? <Check className="size-4 text-green" /> : <Copy className="size-4" />}
              </button>
            </li>
          </ul>
        </div>

        <div className="panel overflow-hidden shadow-[0_30px_80px_-30px_rgba(0,0,0,.8)]">
          <div className="flex items-center gap-2 border-b border-line px-4 py-2.5">
            <span className="size-2.5 rounded-full bg-red" />
            <span className="size-2.5 rounded-full bg-yellow" />
            <span className="size-2.5 rounded-full bg-green" />
            <span className="ml-2 font-mono text-[11.5px] text-faint">hire.http — rest client</span>
          </div>
          <div className="p-5 font-mono text-[12.5px] leading-[1.8]">
            <p className="text-ink">
              <span className="text-orange">POST</span> /api/hire HTTP/1.1
            </p>
            <p className="text-faint">Host: {site.handle}.dev</p>
            <p className="text-faint">Content-Type: application/json</p>
            <pre className="mt-3 whitespace-pre-wrap text-green">{`{
  "candidate": "${site.fullName}",
  "role":      "${site.contact.status}",
  "base":      "${site.contact.base}",
  "stack":     ["Python", "Go", "PostgreSQL"],
  "available": true
}`}</pre>

            {sent === "yes" ? (
              <div className="mt-4 border-t border-line pt-4" aria-live="polite">
                <p className="text-green">HTTP/1.1 201 Created</p>
                <p className="text-mute">Location: mailto:{site.email}</p>
                <p className="mt-2 text-ink">opening your mail app… talk soon.</p>
              </div>
            ) : (
              <form onSubmit={submit} className="mt-4 border-t border-line pt-4">
                <p className="text-ink">Send this request?</p>
                <p className="text-faint">Only &apos;yes&apos; will be accepted.</p>
                {sent === "declined" && <p className="text-orange">Request not sent. Type yes when you&apos;re ready.</p>}
                <div className="mt-3 flex items-center gap-3">
                  <label htmlFor="hire-in" className="text-green">
                    Enter a value:
                  </label>
                  <input
                    id="hire-in"
                    value={answer}
                    onChange={(e) => setAnswer(e.target.value)}
                    placeholder="yes"
                    autoComplete="off"
                    className="min-w-0 flex-1 border-b border-line-2 bg-transparent py-1 text-ink caret-green outline-none placeholder:text-faint focus:border-green"
                  />
                  <button type="submit" className="chip">
                    send ↵
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
