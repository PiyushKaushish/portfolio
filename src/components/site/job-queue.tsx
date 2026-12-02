"use client";

import { useEffect, useRef, useState } from "react";
import { Zap, Waves } from "lucide-react";
import { SectionHeading } from "@/components/site/scramble";
import { useGame, useOn } from "@/components/site/game";
import { cn } from "@/lib/utils";

type Job = { id: number; name: string; tries: number; progress: number };
type Worker = { id: number; state: "idle" | "busy" | "dead" | "restarting"; job: Job | null; since: number };

const NAMES = ["send-statement", "sync-ledger", "fetch-fi-data", "renew-consent", "nightly-report", "purge-sessions", "reindex-docs"];
let jobSeq = 1;
const newJob = (): Job => ({ id: jobSeq++, name: NAMES[Math.floor(Math.random() * NAMES.length)], tries: 0, progress: 0 });
const mkWorker = (id: number): Worker => ({ id, state: "idle", job: null, since: 0 });

export function JobQueue() {
  const { unlock } = useGame();
  const [workers, setWorkers] = useState<Worker[]>(() => [1, 2, 3, 4].map(mkWorker));
  const [queue, setQueue] = useState<Job[]>(() => Array.from({ length: 5 }, newJob));
  const [done, setDone] = useState(0);
  const [retries, setRetries] = useState(0);
  const [heals, setHeals] = useState(0);
  const [autoHeal, setAutoHeal] = useState(true);
  const [msg, setMsg] = useState("scheduler started with 4 workers");
  const visible = useRef(false);
  const root = useRef<HTMLElement>(null);
  const state = useRef({ workers, queue, autoHeal });
  state.current = { workers, queue, autoHeal };

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => (visible.current = e.isIntersecting), { rootMargin: "200px" });
    if (root.current) io.observe(root.current);
    const id = setInterval(() => {
      if (!visible.current) return;
      const now = Date.now();
      let { workers: ws, queue: q } = state.current;
      q = [...q];
      if (Math.random() < 0.55) q.push(newJob());
      let finished = 0;
      let healed = 0;
      ws = ws.map((w) => {
        if (w.state === "dead" && state.current.autoHeal && now - w.since > 1800) return { ...w, state: "restarting", since: now };
        if (w.state === "restarting" && now - w.since > 900) {
          healed++;
          return { ...w, state: "idle", since: now };
        }
        if (w.state === "busy" && w.job) {
          const p = w.job.progress + 18 + Math.random() * 22;
          if (p >= 100) {
            finished++;
            return { ...w, state: "idle", job: null };
          }
          return { ...w, job: { ...w.job, progress: p } };
        }
        if (w.state === "idle" && q.length) return { ...w, state: "busy", job: q.shift()! };
        return w;
      });
      setWorkers(ws);
      setQueue(q.slice(0, 120));
      if (finished) setDone((d) => d + finished);
      if (healed) {
        setHeals((h) => h + healed);
        setMsg(`supervisor restarted ${healed} worker${healed > 1 ? "s" : ""}, queue drained normally`);
      }
    }, 450);
    return () => {
      clearInterval(id);
      io.disconnect();
    };
  }, []);

  const kill = (id: number) => {
    unlock("killWorker");
    const w = state.current.workers.find((x) => x.id === id);
    if (!w || w.state === "dead" || w.state === "restarting") return;
    if (w.job) {
      const j = { ...w.job, tries: w.job.tries + 1, progress: 0 };
      setQueue((q) => [j, ...q]);
      setRetries((r) => r + 1);
      setMsg(`worker-${id} killed · ${j.name} #${j.id} re-queued (try ${j.tries + 1})`);
    } else setMsg(`worker-${id} killed while idle`);
    setWorkers((ws) => ws.map((x) => (x.id === id ? { ...x, state: "dead", job: null, since: Date.now() } : x)));
  };
  const chaos = () => {
    const alive = state.current.workers.filter((w) => w.state !== "dead");
    alive.sort(() => Math.random() - 0.5).slice(0, Math.max(1, Math.ceil(alive.length / 2))).forEach((w) => kill(w.id));
  };
  const flood = () => {
    unlock("flood");
    setQueue((q) => [...q, ...Array.from({ length: 40 }, newJob)]);
    setMsg("40 jobs pushed at once · workers are catching up");
  };
  const scale = (d: number) => {
    const ws = state.current.workers;
    if (d > 0 && ws.length < 8) setWorkers([...ws, mkWorker(Math.max(...ws.map((w) => w.id)) + 1)]);
    if (d < 0 && ws.length > 1) {
      const last = ws[ws.length - 1];
      if (last.job) setQueue((q) => [{ ...last.job!, progress: 0 }, ...q]);
      setWorkers(ws.slice(0, -1));
    }
  };

  useOn("queue:chaos", chaos);
  useOn("queue:flood", flood);

  const alive = workers.filter((w) => w.state === "busy" || w.state === "idle").length;

  return (
    <section ref={root} id="queue" aria-labelledby="queue-title" className="section">
      <div className="wrap">
        <SectionHeading
          id="queue"
          index="03"
          kicker="job queue"
          color="orange"
          title="Go on. Kill a worker."
          text="A small version of Chronos, my Go job scheduler. Click any worker to kill it mid-job. The job goes back in the queue, and a supervisor brings the worker back."
        />

        <div className="mb-5 flex flex-wrap items-center gap-2.5">
          <label className="mr-2 flex cursor-pointer items-center gap-2 text-[15px] text-mute">
            <input type="checkbox" checked={autoHeal} onChange={(e) => setAutoHeal(e.target.checked)} className="size-4 accent-[#6ee7a0]" />
            Auto-restart
          </label>
          <button type="button" onClick={() => scale(-1)} className="grid size-10 place-items-center rounded-xl border border-line-2 bg-panel font-mono text-mute hover:text-ink active:scale-95" aria-label="Remove a worker">
            −
          </button>
          <button type="button" onClick={() => scale(1)} className="grid size-10 place-items-center rounded-xl border border-line-2 bg-panel font-mono text-mute hover:text-ink active:scale-95" aria-label="Add a worker">
            +
          </button>
          <button type="button" onClick={chaos} className="inline-flex h-10 items-center gap-2 rounded-xl border border-line-2 bg-panel px-4 text-[14.5px] font-semibold hover:border-faint active:scale-95">
            <Zap className="size-4 text-orange" /> Chaos monkey
          </button>
          <button type="button" onClick={flood} className="glow-green inline-flex h-10 items-center gap-2 rounded-xl bg-green px-4 text-[14.5px] font-semibold text-bg active:scale-95">
            <Waves className="size-4" /> Flood 40 jobs
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {[
            { k: "workers", v: `${alive}/${workers.length}`, s: "alive", c: "text-ink" },
            { k: "queue depth", v: queue.length, s: "jobs waiting", c: queue.length > 30 ? "text-orange" : "text-ink" },
            { k: "completed", v: done, s: `${retries} retried, 0 lost`, c: "text-green" },
            { k: "pager", v: 0, s: `humans woken up · ${heals} self-heals`, c: "text-ink" },
          ].map((m) => (
            <div key={m.k} className="panel p-4">
              <p className="font-mono text-[11.5px] text-faint">{m.k}</p>
              <p className={cn("mt-1 text-[30px] font-bold leading-none tabular-nums", m.c)}>{m.v}</p>
              <p className="mt-1.5 font-mono text-[11.5px] text-faint">{m.s}</p>
            </div>
          ))}
        </div>

        <div className="panel mt-3 p-4">
          <p className="mb-2 font-mono text-[11.5px] text-faint">queue</p>
          <div className="flex min-h-6 flex-wrap gap-1" aria-hidden>
            {queue.slice(0, 80).map((j) => (
              <span key={j.id} className={cn("h-4 w-2.5 rounded-[3px]", j.tries ? "bg-orange" : "bg-blue/70")} />
            ))}
            {queue.length > 80 && <span className="font-mono text-[11px] text-faint">+{queue.length - 80}</span>}
            {!queue.length && <span className="font-mono text-[11.5px] text-faint">empty, workers waiting</span>}
          </div>
        </div>

        <ul className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {workers.map((w) => (
            <li key={w.id}>
              <button
                type="button"
                onClick={() => kill(w.id)}
                disabled={w.state === "dead" || w.state === "restarting"}
                className={cn(
                  "panel w-full cursor-crosshair p-4 text-left transition active:scale-[.98] disabled:cursor-not-allowed",
                  w.state === "dead" && "border-red/50 bg-red/[0.05]",
                  w.state === "restarting" && "border-orange/50",
                )}
                aria-label={`worker-${w.id}, ${w.state}. Click to kill`}
              >
                <span className="flex items-center justify-between font-mono text-[12.5px]">
                  <span className="font-semibold text-ink">worker-{w.id}</span>
                  <span
                    className={cn(
                      "rounded-full px-2 py-0.5 text-[11px]",
                      w.state === "busy" && "bg-green/15 text-green",
                      w.state === "idle" && "bg-line text-mute",
                      w.state === "dead" && "bg-red/15 text-red",
                      w.state === "restarting" && "bg-orange/15 text-orange",
                    )}
                  >
                    {w.state === "dead" ? "killed" : w.state}
                  </span>
                </span>
                <span className="mt-3 block truncate font-mono text-[12px] text-mute">
                  {w.job ? `${w.job.name} #${w.job.id}${w.job.tries ? ` · try ${w.job.tries + 1}` : ""}` : w.state === "dead" ? (autoHeal ? "supervisor restarting soon…" : "auto-restart is off") : "waiting for work"}
                </span>
                <span className="mt-3 block h-1.5 overflow-hidden rounded bg-line">
                  <span className="block h-full rounded bg-green transition-[width] duration-300" style={{ width: `${w.job ? w.job.progress : 0}%` }} />
                </span>
              </button>
            </li>
          ))}
        </ul>

        <p className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1 font-mono text-[12px] text-faint">
          <span className="flex items-center gap-1.5"><span className="h-3 w-2 rounded-sm bg-blue/70" /> new job</span>
          <span className="flex items-center gap-1.5"><span className="h-3 w-2 rounded-sm bg-orange" /> retried job</span>
          <span className="text-mute" aria-live="polite">› {msg}</span>
        </p>
      </div>
    </section>
  );
}
