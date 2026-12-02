"use client";

import { useRef, useState } from "react";
import { Send } from "lucide-react";
import { SectionHeading } from "@/components/site/scramble";
import { useGame, useOn } from "@/components/site/game";
import { cn } from "@/lib/utils";

type StageState = "idle" | "active" | "ok" | "retry" | "fail";
const STAGES = [
  { name: "Client", sub: "bank app", ms: 4 },
  { name: "API gateway", sub: "auth · rate limit", ms: 6 },
  { name: "Consent service", sub: "Go", ms: 14 },
  { name: "Orchestrator", sub: "Python", ms: 9 },
  { name: "AA network", sub: "Sahamati", ms: 38 },
  { name: "Store", sub: "PostgreSQL", ms: 5 },
];
type Log = { t: string; tone: "mute" | "green" | "orange" | "red" | "blue" };

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export function RequestLab() {
  const { unlock } = useGame();
  const [states, setStates] = useState<StageState[]>(STAGES.map(() => "idle"));
  const [pos, setPos] = useState(0);
  const [status, setStatus] = useState<"idle" | "in flight" | "201 Created" | "recovering">("idle");
  const [inject, setInject] = useState(false);
  const [logs, setLogs] = useState<Log[]>([{ t: "$ waiting for a request…", tone: "mute" }]);
  const [run, setRun] = useState(41);
  const busy = useRef(false);
  const logBox = useRef<HTMLDivElement>(null);

  const log = (t: string, tone: Log["tone"] = "mute") => {
    const ts = new Date().toLocaleTimeString("en-GB", { hour12: false });
    setLogs((l) => [...l.slice(-40), { t: `${ts}  ${t}`, tone }]);
    requestAnimationFrame(() => logBox.current?.scrollTo({ top: logBox.current.scrollHeight, behavior: "smooth" }));
  };
  const setStage = (i: number, s: StageState) => setStates((st) => st.map((x, j) => (j === i ? s : x)));

  const send = async (fail = inject) => {
    if (busy.current) return;
    busy.current = true;
    const n = run + 1;
    setRun(n);
    setStates(STAGES.map(() => "idle"));
    setStatus("in flight");
    setLogs([]);
    log(`req #${n}  POST /v2/consents  ${fail ? "(bank API will time out)" : ""}`, "blue");
    let total = 0;
    for (let i = 0; i < STAGES.length; i++) {
      setPos(i);
      setStage(i, "active");
      await sleep(420);
      if (i === 4 && fail) {
        for (let attempt = 1; attempt <= 2; attempt++) {
          setStage(i, "retry");
          setStatus("recovering");
          log(`aa-network  timeout after 3000ms (attempt ${attempt})`, "red");
          const backoff = 200 * 2 ** (attempt - 1);
          log(`orchestrator  retry in ${backoff}ms with backoff + same idempotency key`, "orange");
          await sleep(650);
          setStage(i, "active");
          await sleep(350);
        }
        log("aa-network  ack on attempt 3, no duplicate consent created", "green");
        total += 3000 * 2 + 600;
      }
      total += STAGES[i].ms;
      setStage(i, "ok");
      log(`${STAGES[i].name.toLowerCase().padEnd(16)} ok  ${STAGES[i].ms}ms`, "mute");
    }
    setPos(STAGES.length - 1);
    setStatus("201 Created");
    log(`201 Created  consent_id=cn_${Math.random().toString(16).slice(2, 6)}  total ${total}ms`, "green");
    unlock("request");
    if (fail) unlock("recovered");
    busy.current = false;
  };

  useOn("lab:send", () => send(false));
  useOn("lab:fail", () => send(true));

  const pct = (pos / (STAGES.length - 1)) * 100;

  return (
    <section id="requests" aria-labelledby="requests-title" className="section">
      <div className="wrap">
        <SectionHeading
          id="requests"
          index="02"
          kicker="requests"
          color="blue"
          title="Send a request. Watch it land."
          text="This is the kind of path I build every day: retries, idempotency keys and clear logs, so a timeout never turns into a lost or doubled consent. Try breaking it."
        />

        <div className="mb-5 flex flex-wrap items-center justify-end gap-4">
          <label className="flex cursor-pointer items-center gap-2.5 text-[15px] text-mute">
            <input type="checkbox" checked={inject} onChange={(e) => setInject(e.target.checked)} className="size-4 accent-[#f47a7a]" />
            Make the bank API time out
          </label>
          <button
            type="button"
            onClick={() => send()}
            className="glow-green inline-flex h-11 items-center gap-2 rounded-xl bg-green px-5 font-semibold text-bg transition active:scale-95"
          >
            <Send className="size-4" /> Send request
          </button>
        </div>

        <div className="panel p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[12.5px] text-mute">
            <span>
              req <span className="text-ink">#{run}</span> · POST <span className="text-ink">/v2/consents</span> · region{" "}
              <span className="text-ink">ap-south-1</span>
            </span>
            <span
              className={cn(
                "flex items-center gap-2",
                status === "201 Created" ? "text-green" : status === "recovering" ? "text-orange" : status === "in flight" ? "text-blue" : "text-faint",
              )}
            >
              <span className={cn("size-1.5 rounded-full bg-current", status !== "idle" && status !== "201 Created" && "animate-pulse")} /> {status}
            </span>
          </div>

          {/* track */}
          <div className="relative mx-3 mb-4 mt-8 h-6">
            <div className="absolute inset-x-0 top-1/2 border-t-2 border-dashed border-line-2" />
            <div className="absolute left-0 top-1/2 h-[2px] -translate-y-px bg-blue transition-[width] duration-400" style={{ width: `${pct}%` }} />
            {STAGES.map((s, i) => (
              <span
                key={s.name}
                className={cn(
                  "absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 bg-bg transition-colors",
                  states[i] === "ok" ? "border-green" : states[i] === "retry" ? "border-red" : states[i] === "active" ? "border-blue" : "border-line-2",
                )}
                style={{ left: `${(i / (STAGES.length - 1)) * 100}%` }}
              />
            ))}
            <span
              aria-hidden
              className={cn(
                "absolute top-1/2 grid size-7 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-md border font-mono text-[10px] font-bold transition-[left] duration-400 ease-out",
                status === "recovering" ? "border-red bg-red/15 text-red" : "border-green bg-green/15 text-green",
              )}
              style={{ left: `${pct}%` }}
            >
              {"{}"}
            </span>
          </div>

          <ol className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
            {STAGES.map((s, i) => (
              <li
                key={s.name}
                className={cn(
                  "rounded-xl border bg-panel-2 p-3.5 transition-colors",
                  states[i] === "ok" ? "border-green/40" : states[i] === "retry" ? "border-red/60" : states[i] === "active" ? "border-blue/60" : "border-line",
                )}
              >
                <span className="flex items-center justify-between font-mono text-[11px] text-faint">
                  <span
                    className={cn(
                      "grid size-5 place-items-center rounded",
                      states[i] === "ok" ? "bg-green/15 text-green" : states[i] === "retry" ? "bg-red/15 text-red" : "bg-line text-faint",
                    )}
                  >
                    {states[i] === "ok" ? "✓" : states[i] === "retry" ? "!" : "○"}
                  </span>
                  0{i + 1}
                </span>
                <span className="mt-3 block text-[15px] font-semibold leading-tight">{s.name}</span>
                <span className="font-mono text-[11.5px] text-faint">
                  {states[i] === "idle" ? s.sub : states[i] === "retry" ? "retrying…" : states[i] === "active" ? "working…" : `${s.ms}ms`}
                </span>
              </li>
            ))}
          </ol>

          <div ref={logBox} className="mt-4 h-[150px] overflow-y-auto rounded-xl border border-line bg-bg p-4 font-mono text-[12px] leading-[1.75]" aria-live="polite">
            {logs.map((l, i) => (
              <p
                key={i}
                className={cn(
                  "whitespace-pre-wrap",
                  { mute: "text-mute", green: "text-green", orange: "text-orange", red: "text-red", blue: "text-blue" }[l.tone],
                )}
              >
                {l.t}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
