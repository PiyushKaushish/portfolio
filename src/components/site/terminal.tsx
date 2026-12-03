"use client";

import { useEffect, useRef, useState } from "react";
import { site, type Tone } from "@/content/site";
import { tone } from "@/lib/tones";
import { cn } from "@/lib/utils";
import { emit, useGame, useOn } from "@/components/site/game";

type Line = { t: string; tone?: Tone; href?: string };

const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

function run(raw: string): { out: Line[]; clear?: boolean; after?: () => void; ach?: Parameters<ReturnType<typeof useGame>["unlock"]>[0] } {
  const cmd = raw.trim();
  const [head, ...rest] = cmd.split(/\s+/);
  const arg = rest.join(" ");
  if (!cmd) return { out: [] };
  if (/^sudo\b/.test(cmd))
    return {
      out: [
        { t: `[sudo] password for visitor: ********`, tone: "mute" },
        { t: "visitor is not in the sudoers file. This incident will be reported.", tone: "red" },
      ],
      after: () => emit("fx:shake"),
      ach: "sudo",
    };
  switch (head.toLowerCase()) {
    case "help":
      return {
        out: [
          { t: "available commands:", tone: "ink" },
          { t: "  whoami        who is this guy" },
          { t: "  neofetch      system info, but it's me" },
          { t: "  curl /iop/Consent   send an interop consent request" },
          { t: "  ls projects   things I've built" },
          { t: "  stack         tools I use" },
          { t: "  resume        open my resume" },
          { t: "  hire          the important one" },
          { t: "  matrix        you know what this does" },
          { t: "  clear         clean the screen" },
        ].map((l) => ({ ...l, tone: (l.tone ?? "mute") as Tone })),
      };
    case "whoami":
      return {
        out: [
          { t: `${site.fullName.toLowerCase().replace(" ", "")}`, tone: "green" },
          { t: `${site.role} · ${site.roleLine[0]}`, tone: "ink" },
          { t: `${site.location}, India · builds APIs in Python and Go`, tone: "mute" },
        ],
        ach: "whoami",
      };
    case "neofetch":
      return {
        out: [
          { t: `visitor@${site.handle}`, tone: "green" },
          { t: "---------------", tone: "mute" },
          { t: `role     ${site.role}`, tone: "ink" },
          { t: `company  IDFC FIRST Bank`, tone: "ink" },
          { t: `langs    Python, Go, Java, SQL`, tone: "ink" },
          { t: `shell    zsh + way too many aliases`, tone: "ink" },
          { t: `data     Kafka, Airflow, Elasticsearch`, tone: "ink" },
          { t: `edu      B.Tech CSE · PES University`, tone: "ink" },
        ] as Line[],
      };
    case "curl":
      return {
        out: [
          { t: `> POST ${arg || "/iop/Consent"} HTTP/1.1  (signed, encrypted envelope)`, tone: "mute" },
          { t: "< 200 OK via connected-aa-1", tone: "green" },
          { t: '< /iop/Consent/Notification { "status": "ACTIVE" }', tone: "ink" },
          { t: "watch it travel below → ./requests", tone: "orange" },
        ],
        after: () => {
          go("requests");
          setTimeout(() => emit("lab:send"), 700);
        },
      };
    case "ls":
      return {
        out: [
          ...site.projects.map((p) => ({ t: `drwxr-xr-x  ${p.name.padEnd(16)} ${p.lang.padEnd(7)} ${"work" in p && p.work ? "@ IDFC" : "personal"}`, tone: ("work" in p && p.work ? "green" : "blue") as Tone })),
          { t: "scroll to ./projects for details", tone: "mute" },
        ],
      };
    case "stack":
      return {
        out: site.stackGroups.map((g) => ({
          t: `${g.label.padEnd(12)} ${site.stack.filter((s) => s.group === g.id).map((s) => s.name).join(", ")}`,
          tone: g.color as Tone,
        })),
      };
    case "resume":
    case "cat":
      return { out: [{ t: "opening resume.pdf ↗", tone: "green", href: site.links.resume }] };
    case "hire":
      return {
        out: [
          { t: "great choice. routing you to ./contact …", tone: "green" },
          { t: `or just write: ${site.email}`, tone: "mute" },
        ],
        after: () => go("contact"),
      };
    case "email":
    case "contact":
      return { out: [{ t: site.email, tone: "green", href: `mailto:${site.email}` }] };
    case "matrix":
      return { out: [{ t: "wake up, visitor…", tone: "green" }], after: () => emit("fx:matrix"), ach: "matrix" };
    case "date":
      return { out: [{ t: new Date().toString(), tone: "ink" }] };
    case "exit":
      return { out: [{ t: "there is no exit. only more backend.", tone: "orange" }] };
    case "clear":
      return { out: [], clear: true };
    default:
      return { out: [{ t: `zsh: command not found: ${head}. try 'help'`, tone: "red" }] };
  }
}

export function Terminal() {
  const { unlock } = useGame();
  const [lines, setLines] = useState<Line[]>(site.terminal.intro.map((l) => ({ ...l })));
  const [value, setValue] = useState("");
  const [hist, setHist] = useState<string[]>([]);
  const [hi, setHi] = useState(-1);
  const body = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    body.current?.scrollTo({ top: body.current.scrollHeight });
  }, [lines]);

  const exec = (cmd: string) => {
    const r = run(cmd);
    unlock("command");
    if (r.ach) unlock(r.ach);
    setHist((h) => [cmd, ...h].slice(0, 30));
    setHi(-1);
    setLines((ls) => (r.clear ? [] : [...ls, { t: `visitor@prod:~$ ${cmd}`, tone: "green" }, ...r.out]));
    if (r.after) setTimeout(r.after, 250);
  };

  useOn("term:run", (d) => exec(String(d)));

  return (
    <div className="panel overflow-hidden shadow-[0_30px_80px_-30px_rgba(0,0,0,.8)]" onClick={() => input.current?.focus()}>
      <div className="flex items-center gap-2 border-b border-line px-4 py-2.5">
        <span className="size-2.5 rounded-full bg-red" />
        <span className="size-2.5 rounded-full bg-yellow" />
        <span className="size-2.5 rounded-full bg-green" />
        <span className="ml-2 font-mono text-[11.5px] text-faint">visitor@{site.handle} — zsh — 80×24</span>
      </div>
      <div ref={body} className="h-[260px] overflow-y-auto px-4 pt-3 font-mono text-[12.5px] leading-[1.75] sm:h-[280px]">
        {lines.map((l, i) =>
          l.href ? (
            <a key={i} href={l.href} target="_blank" rel="noreferrer" className={cn("block underline-offset-4 hover:underline", tone[l.tone ?? "ink"].text)}>
              {l.t}
            </a>
          ) : (
            <p key={i} className={cn("whitespace-pre-wrap break-words", tone[l.tone ?? "ink"].text)}>
              {l.t}
            </p>
          ),
        )}
        <form
          className="flex items-center gap-2 pb-3"
          onSubmit={(e) => {
            e.preventDefault();
            exec(value);
            setValue("");
          }}
        >
          <label htmlFor="term-in" className="shrink-0 text-green">
            visitor@prod:~$
          </label>
          <input
            id="term-in"
            ref={input}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "ArrowUp" && hist.length) {
                e.preventDefault();
                const n = Math.min(hi + 1, hist.length - 1);
                setHi(n);
                setValue(hist[n]);
              }
              if (e.key === "ArrowDown") {
                e.preventDefault();
                const n = Math.max(hi - 1, -1);
                setHi(n);
                setValue(n === -1 ? "" : hist[n]);
              }
            }}
            autoComplete="off"
            spellCheck={false}
            placeholder="type 'help'"
            className="min-w-0 flex-1 bg-transparent text-ink caret-green outline-none placeholder:text-faint"
          />
        </form>
      </div>
      <div className="flex flex-wrap gap-2 border-t border-line p-3">
        {site.terminal.chips.map((c) => (
          <button key={c} type="button" className="chip" onClick={(e) => (e.stopPropagation(), exec(c))}>
            {c}
          </button>
        ))}
      </div>
    </div>
  );
}
