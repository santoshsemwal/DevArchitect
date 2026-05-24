import { useState, useEffect } from "react";

function useTypewriter(text, delay = 600, speed = 65) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);
  useEffect(() => {
    let i = 0;
    const t = setTimeout(() => {
      const id = setInterval(() => {
        setDisplayed(text.slice(0, ++i));
        if (i >= text.length) { clearInterval(id); setDone(true); }
      }, speed + Math.random() * 25);
      return () => clearInterval(id);
    }, delay);
    return () => clearTimeout(t);
  }, [text, delay, speed]);
  return { displayed, done };
}

function CopyBtn({ text }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };
  return (
    <button
      onClick={copy}
      className={`text-xs px-3 py-1 rounded border font-mono transition-all duration-200 whitespace-nowrap ${
        copied
          ? "border-green-500/40 text-green-400 bg-green-500/10"
          : "border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/15"
      }`}
    >
      {copied ? "copied!" : "copy"}
    </button>
  );
}

const TERM_LINES = [
  { text: "? Select project type", cls: "text-purple-400", delay: 900 },
  { text: "  ❯ Full Stack",        cls: "text-slate-300",  delay: 1300 },
  { text: "    Frontend only",     cls: "text-slate-600",  delay: 1450 },
  { text: "    Backend only",      cls: "text-slate-600",  delay: 1550 },
  { text: "",                      cls: "",                delay: 2200 },
  { text: "? Include Tailwind CSS? (Y/n) Y", cls: "text-purple-400", delay: 2400 },
  { text: "",                      cls: "",                delay: 3000 },
  { text: "✔ Frontend created",    cls: "text-green-400",  delay: 3200 },
  { text: "✔ Backend created",     cls: "text-green-400",  delay: 3800 },
  { text: "✔ Tailwind installed",  cls: "text-green-400",  delay: 4400 },
  { text: "✔ Ready to ship 🚀",    cls: "text-green-400",  delay: 5000 },
];

function Terminal() {
  const { displayed, done } = useTypewriter("npx create-devarchitect");
  const [lines, setLines] = useState([]);

  useEffect(() => {
    if (!done) return;
    TERM_LINES.forEach(({ text, cls, delay }) => {
      setTimeout(() => setLines(prev => [...prev, { text, cls }]), delay - 900);
    });
  }, [done]);

  return (
    <div className="max-w-lg mx-auto rounded-xl overflow-hidden border border-cyan-500/20 bg-[#0d1117]">
      <div className="flex items-center gap-2 px-4 py-3 bg-[#161b27] border-b border-white/5">
        <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
        <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
        <span className="w-3 h-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 text-[11px] text-slate-600 font-mono">terminal</span>
      </div>
      <div className="p-5 font-mono text-sm leading-loose">
        <div>
          <span className="text-slate-600">$ </span>
          <span className="text-cyan-400">{displayed}</span>
          {!done && <span className="inline-block w-2 h-3.5 bg-cyan-400 align-[-2px] animate-pulse" />}
        </div>
        {lines.map((l, i) => (
          <div key={i} className={l.cls || "text-slate-600"}>{l.text || "\u00a0"}</div>
        ))}
      </div>
    </div>
  );
}

function FeatureCard({ icon, title, desc, iconColor = "text-cyan-400" }) {
  return (
    <div className="bg-[#0d1117] border border-cyan-500/10 rounded-xl p-5 hover:border-cyan-500/30 transition-colors duration-200">
      <span className={`text-xl ${iconColor} mb-3 block`}>{icon}</span>
      <h3 className="text-sm font-semibold text-slate-200 mb-1.5">{title}</h3>
      <p className="text-xs text-slate-500 leading-relaxed">{desc}</p>
    </div>
  );
}

function StepCard({ num, title, code, desc }) {
  return (
    <div className="bg-[#0d1117] border border-purple-500/15 rounded-xl p-5">
      <div className="text-[10px] font-mono text-purple-400 tracking-widest mb-2">STEP {num}</div>
      <h3 className="text-sm font-semibold text-slate-200 mb-2">{title}</h3>
      {code && (
        <div className="font-mono text-xs text-cyan-400 bg-cyan-500/10 rounded-md px-3 py-2 mt-2">
          {code}
        </div>
      )}
      {desc && <p className="text-xs text-slate-500 mt-2 leading-relaxed">{desc}</p>}
    </div>
  );
}

function InstallRow({ cmd }) {
  return (
    <div className="flex items-center gap-3 bg-[#0d1117] border border-cyan-500/20 rounded-xl px-5 py-4">
      <span className="font-mono text-sm text-slate-600">$</span>
      <span className="font-mono text-sm text-cyan-400 flex-1">{cmd}</span>
      <CopyBtn text={cmd} />
    </div>
  );
}

function RoadItem({ icon, label, iconColor = "text-cyan-400" }) {
  return (
    <div className="flex items-start gap-3 bg-[#0d1117] border border-purple-500/12 rounded-xl p-4">
      <span className={`text-base mt-0.5 shrink-0 ${iconColor}`}>{icon}</span>
      <span className="text-sm text-slate-400">{label}</span>
    </div>
  );
}

function Divider() {
  return <hr className="border-t border-cyan-500/10 my-0" />;
}

import DocsSection from "./DocsSection";

export default function Home() {
  return (
    <div className="bg-[#0a0e1a] text-slate-300 min-h-screen font-sans">

      {/* HERO */}
      <section className="relative text-center py-20 px-6 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-150 h-75 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="inline-flex items-center gap-2 text-[11px] font-mono px-3 py-1.5 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-400 mb-6">
          <span className="text-[8px]">◆</span> v1.0 — Now on npm
        </div>
        <h1 className="text-5xl font-bold leading-tight tracking-tight text-slate-100 mb-4">
          Build <span className="text-cyan-400">Full Stack</span> Apps<br />
          <span className="text-purple-400">Instantly</span>
        </h1>
        <p className="text-base text-slate-400 max-w-md mx-auto mb-8 leading-relaxed">
          DevArchitect is a powerful CLI tool that generates frontend, backend, and full-stack applications in seconds — no setup, no boilerplate.
        </p>
        <div className="flex items-center justify-center gap-3 mb-10 flex-wrap">
          <button className="px-6 py-2.5 rounded-lg font-semibold text-sm bg-linear-to-r from-cyan-400 to-purple-400 text-[#0a0e1a] hover:opacity-85 transition-opacity">
            Get Started
          </button>
          <button className="flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm border border-slate-700 text-slate-300 hover:border-cyan-500/40 hover:text-cyan-400 transition-all">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
            </svg>
            View GitHub
          </button>
        </div>
        <Terminal />
      </section>

      <Divider />

      {/* WHAT IS IT */}
      <section className="max-w-2xl mx-auto px-6 py-16">
        <div className="text-[11px] font-mono text-cyan-400 tracking-[2px] uppercase mb-3">// overview</div>
        <h2 className="text-2xl font-semibold text-slate-100 mb-4 tracking-tight">What is DevArchitect?</h2>
        <p className="text-[15px] text-slate-400 leading-relaxed mb-3">
          DevArchitect is a Node.js CLI tool that automates full-stack project setup. Instead of manually wiring React, Express, Tailwind, JWT, and MongoDB every single time — DevArchitect creates everything in one command.
        </p>
        <p className="text-[15px] text-slate-400 leading-relaxed">
          One prompt. One command. A production-ready codebase.
        </p>
      </section>

      <Divider />

      {/* FEATURES */}
      <section id="features" className="max-w-2xl mx-auto px-6 py-16">
        <div className="text-[11px] font-mono text-cyan-400 tracking-[2px] uppercase mb-3">// why devarchitect</div>
        <h2 className="text-2xl font-semibold text-slate-100 mb-2 tracking-tight">Built for real developers</h2>
        <p className="text-sm text-slate-500 mb-6">Stop wasting hours on project scaffolding. Start shipping faster.</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          <FeatureCard icon="⚡" title="Faster development"  desc="Skip repetitive setup. Your project is ready in seconds."        iconColor="text-cyan-400" />
          <FeatureCard icon="🧱" title="Clean architecture"  desc="Prebuilt scalable folder structure for every project type."       iconColor="text-purple-400" />
          <FeatureCard icon="🎨" title="Tailwind support"    desc="Optional Tailwind CSS setup included out of the box."            iconColor="text-cyan-400" />
          <FeatureCard icon="🔐" title="Backend ready"       desc="JWT + MongoDB backend structure preconfigured and wired."        iconColor="text-purple-400" />
          <FeatureCard icon="🚀" title="Production friendly" desc="Professional setup patterns for real-world deployments."        iconColor="text-green-400" />
        </div>
      </section>

      <Divider />

      {/* HOW IT WORKS */}
      <section className="max-w-2xl mx-auto px-6 py-16">
        <div className="text-[11px] font-mono text-cyan-400 tracking-[2px] uppercase mb-3">// how it works</div>
        <h2 className="text-2xl font-semibold text-slate-100 mb-6 tracking-tight">Four steps to a full-stack app</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <StepCard num="01" title="Run the command"     code="npx create-devarchitect" />
          <StepCard num="02" title="Select project type" desc="Frontend, backend, or full-stack — your choice." />
          <StepCard num="03" title="Choose Tailwind"     desc="Opt in or out of Tailwind CSS setup instantly." />
          <StepCard num="04" title="Project generated"   desc="Your entire structure is scaffolded and ready." />
        </div>
      </section>

      <Divider />

      {/* STRUCTURE */}
      <section className="max-w-2xl mx-auto px-6 py-16">
        <div className="text-[11px] font-mono text-cyan-400 tracking-[2px] uppercase mb-3">// generated structure</div>
        <h2 className="text-2xl font-semibold text-slate-100 mb-2 tracking-tight">Clean, scalable by default</h2>
        <p className="text-sm text-slate-500 mb-6">Every project follows a consistent, professional folder structure.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            {
              label: "Frontend",
              lines: [
                { t: "frontend/",            c: "text-cyan-400" },
                { t: "  └── src/",           c: "text-purple-400" },
                { t: "        ├── components/", c: "text-slate-400" },
                { t: "        ├── pages/",    c: "text-slate-400" },
                { t: "        ├── hooks/",    c: "text-slate-400" },
                { t: "        └── services/", c: "text-slate-400" },
              ],
            },
            {
              label: "Backend",
              lines: [
                { t: "backend/",             c: "text-cyan-400" },
                { t: "  ├── routes/",        c: "text-slate-400" },
                { t: "  ├── controllers/",   c: "text-slate-400" },
                { t: "  ├── models/",        c: "text-slate-400" },
                { t: "  └── middleware/",    c: "text-slate-400" },
              ],
            },
          ].map(({ label, lines }) => (
            <div key={label} className="bg-[#0d1117] border border-cyan-500/15 rounded-xl p-5 font-mono text-xs leading-7">
              <div className="flex items-center gap-1.5 text-slate-600 mb-3 text-[11px]">
                <span className="text-purple-400">▸</span> {label}
              </div>
              {lines.map((l, i) => (
                <div key={i} className={l.c}>{l.t}</div>
              ))}
            </div>
          ))}
        </div>
      </section>

      <Divider />

      {/* INSTALL */}
      <section id="install" className="max-w-2xl mx-auto px-6 py-16">
        <div className="text-[11px] font-mono text-cyan-400 tracking-[2px] uppercase mb-3">// installation</div>
        <h2 className="text-2xl font-semibold text-slate-100 mb-2 tracking-tight">Get started in seconds</h2>
        <p className="text-sm text-slate-500 mb-6">Install globally or use npx to run without installing.</p>
        <div className="space-y-3">
          <InstallRow cmd="npm install -g create-devarchitect" />
          <div className="text-center text-xs font-mono text-slate-600">— or —</div>
          <InstallRow cmd="npx create-devarchitect" />
        </div>
      </section>

      <Divider />

      {/* DOCS SECTION */}
      <DocsSection />

    </div>
  );
}