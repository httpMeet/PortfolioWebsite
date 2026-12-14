"use client";

import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "framer-motion";
import {
  Cloud, Cpu, Database, FileBarChart, Layers, Play,
  Server, ShieldCheck, Sparkles, type LucideIcon,
} from "lucide-react";
import styles from "./request-demo.module.css";

export function RequestTeaser() {
  return (
    <a href="#request-demo" className="group block rounded-3xl border border-white/10 bg-slate-900/70 p-5 sm:p-7 hover:border-rose-400/60 focus-visible:outline-rose-400">
      <div className="flex flex-wrap gap-2 justify-between font-mono text-xs text-slate-300">
        <span className="text-rose-300">Interactive simulation</span>
        <span>POST /api/reports</span>
      </div>
      <div aria-hidden="true" className="flex items-center py-7 sm:py-12">
        {[FileBarChart, Server, Layers, Cloud].map((Icon, i) => (
          <div key={i} className="flex items-center flex-1 last:flex-none">
            <span className="rounded-xl border border-rose-300/25 bg-rose-400/10 p-2 sm:p-3 text-rose-300 shadow-[0_0_35px_#fb71851a]">
              <Icon size={21} />
            </span>
            {i < 3 && <div className="h-px flex-1 bg-gradient-to-r from-rose-400/30 via-rose-300 to-rose-400/30" />}
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-white sm:text-2xl">Watch a request</h2>
          <p className="mt-1 text-sm text-slate-400">Follow a report from click to cloud.</p>
        </div>
        <Play className="shrink-0 rounded-full bg-rose-500 p-3 text-white group-hover:bg-rose-600" size={44} fill="currentColor" />
      </div>
    </a>
  );
}

// Progress includes the viewport before the sticky section starts (0–20%).
const scenes = [
  [.00, "Dashboard", "Generate a report or keep scrolling."],
  [.30, "Network", "The dashboard sends a request to Laravel."],
  [.345, "Backend", "Laravel routes the request."],
  [.39, "Backend", "Sanctum verifies access."],
  [.45, "Backend", "PostgreSQL records job 42."],
  [.51, "Queue", "Laravel queues the job in Redis."],
  [.57, "Queue", "The API responds before work begins."],
  [.64, "Background", "A separate worker picks up job 42."],
  [.70, "Background", "The worker calls the AI service."],
  [.76, "Background", "The worker saves the report to Azure Blob Storage."],
  [.83, "Dashboard", "The dashboard checks job 42."],
  [.91, "Dashboard", "The completed report is available."],
] as const;

type Service = [LucideIcon, string];
const api: Service[] = [[Server, "Laravel"], [ShieldCheck, "Sanctum"], [Database, "PostgreSQL"]];
const jobs: Service[] = [[Cpu, "Worker"], [Sparkles, "AI service"], [Cloud, "Azure Blob Storage"]];

function Connector({ progress, at }: { progress: MotionValue<number>; at: number }) {
  const length = useTransform(progress, [at - .025, at], ["0%", "100%"]);
  const opacity = useTransform(progress, [at - .025, at - .021, at - .004, at], [0, 1, 1, 0]);
  return (
    <div className={styles.wire} aria-hidden="true">
      <motion.div className={styles.signal} style={{ width: length }}>
        <motion.span style={{ opacity }} />
      </motion.div>
    </div>
  );
}

function Pipeline({ stage, progress }: { stage: number; progress: MotionValue<number> }) {
  const background = stage >= 7;
  const first = background ? 7 : 2;
  return (
    <div className={styles.pipeline} data-worker={background}>
      <p className={styles.eyebrow}>{background ? "After 202 Accepted · Job 42" : "POST /api/reports"}</p>
      <div className={styles.chain}>
        {(background ? jobs : api).map(([Icon, label], index) => (
          <div key={label} className={styles.hop}>
            {index > 0 && <Connector at={scenes[first + index][0]} progress={progress} />}
            <div className={styles.node} data-active={stage === first + index}>
              <Icon aria-hidden="true" />
              {label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Dashboard({ stage, progress, generate }: {
  stage: number;
  progress: MotionValue<number>;
  generate: () => void;
}) {
  const press = useTransform(progress, [.265, .286, .299], [1, .92, 1]);
  return (
    <div className={styles.dashboard}>
      <div className={styles.chart} aria-hidden="true">
        {[29, 48, 39, 63, 50, 74, 63, 94, 82, 100].map((height, i) =>
          <span key={i} style={{ height: height + "%" }} />)}
      </div>
      <h3>{stage === 0 ? "Monthly report" : stage === 10 ? "Report queued" : "Report ready"}</h3>
      {stage === 0 ? (
        <motion.button type="button" onClick={generate} style={{ scale: press }} className={styles.action}>
          Generate report
        </motion.button>
      ) : (
        <div className={styles.result}>
          <code>GET /api/reports/42</code>
          {stage === 11 && <>
            <strong>200 OK</strong>
            <code>{'{"id":42,"status":"ready"}'}</code>
          </>}
        </div>
      )}
    </div>
  );
}

export function RequestDemo() {
  const track = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start end", "end end"] });
  const hinge = useTransform(scrollYProgress, [.19, .24], [89, 0]);
  const [stage, setStage] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", value => {
    setStage(scenes.reduce<number>((current, [at], i) => value >= at ? i : current, 0));
  });

  function generate() {
    const rect = track.current!.getBoundingClientRect();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
      top: window.scrollY + rect.top - window.innerHeight + rect.height * .32,
      behavior: reduced ? "instant" : "smooth",
    });
  }

  return (
    <section id="request-demo" ref={track} className={styles.track} aria-label="Watch a request">
      <div className={styles.sticky}>
        <div className={styles.laptop}>
          <motion.div className={styles.lid} style={{ rotateX: hinge }}>
            <div className={styles.display} data-scene={stage}>
              <div className={styles.bar}>
                <span><FileBarChart size={18} />{scenes[stage][1]}</span>
                <span>Interactive simulation</span>
              </div>
              <div className={styles.content}>
                {stage === 0 || stage >= 10 ? (
                  <Dashboard stage={stage} progress={scrollYProgress} generate={generate} />
                ) : stage === 1 ? (
                  <div className={styles.network}>
                    <p className={styles.eyebrow}>Network activity</p>
                    <code><b>POST</b> /api/reports</code>
                    <span>Request sent</span>
                  </div>
                ) : stage === 5 || stage === 6 ? (
                  <div className={styles.queue}>
                    <Layers />
                    <h3>Redis</h3>
                    <p>Job 42 queued</p>
                    <code>{stage === 5 ? "Awaiting response" : "202 Accepted"}</code>
                  </div>
                ) : (
                  <Pipeline stage={stage} progress={scrollYProgress} />
                )}
              </div>
              <div className={styles.footer}>
                <p>{scenes[stage][2]}</p>
                <div className={styles.meter} aria-hidden="true">
                  {scenes.map((_, i) => <span key={i} data-complete={i <= stage} />)}
                </div>
                <div>
                  <span>{stage === 0 ? "No real API calls, credentials or services." : "Scroll to explore"}</span>
                  <a href="#projects">Projects</a>
                </div>
              </div>
            </div>
          </motion.div>
          <div className={styles.base} />
        </div>
      </div>
    </section>
  );
}
