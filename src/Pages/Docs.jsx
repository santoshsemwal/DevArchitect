function DocsSection() {
  return (
    <section id="docs" className="max-w-5xl mx-auto px-6 py-20">

      {/* HEADER */}
      <div className="mb-12">
        <div className="text-[11px] font-mono text-cyan-400 tracking-[2px] uppercase mb-3">
          // documentation
        </div>

        <h2 className="text-4xl font-bold text-slate-100 tracking-tight mb-4">
          DevArchitect Docs
        </h2>

        <p className="text-slate-400 max-w-2xl leading-relaxed">
          Build frontend, backend, and full-stack applications instantly using a single command.
        </p>
      </div>

      {/* INTRO */}
      <div className="bg-[#0d1117]/80 border border-cyan-500/10 rounded-2xl p-6 mb-6">
        <h3 className="text-xl font-semibold text-slate-100 mb-4">
          🚀 DevArchitect
        </h3>

        <p className="text-slate-400 leading-relaxed mb-4">
          DevArchitect is a powerful CLI tool that helps developers generate frontend,
          backend, and full-stack applications instantly using a single command.
        </p>

        <p className="text-slate-500 leading-relaxed">
          It automates repetitive setup tasks like React + Vite setup,
          Express backend setup, Tailwind CSS configuration,
          folder structure creation, and dependency installation.
        </p>
      </div>

      {/* FEATURES */}
      <div className="bg-[#0d1117]/80 border border-cyan-500/10 rounded-2xl p-6 mb-6">
        <h3 className="text-xl font-semibold text-slate-100 mb-5">
          ✨ Features
        </h3>

        <div className="grid sm:grid-cols-2 gap-4 text-sm">
          {[
            "⚡ Generate React + Vite frontend",
            "🛠️ Generate Express.js backend",
            "🎨 Optional Tailwind CSS support",
            "📁 Clean scalable folder structure",
            "🔐 JWT + MongoDB ready backend",
            "🚀 Interactive CLI experience",
            "📦 Automatic dependency installation",
            "💻 Full Stack project generation",
          ].map((item) => (
            <div
              key={item}
              className="flex items-center gap-3 text-slate-400"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
              {item}
            </div>
          ))}
        </div>
      </div>

      {/* INSTALLATION */}
      <div className="bg-[#0d1117]/80 border border-cyan-500/10 rounded-2xl p-6 mb-6">
        <h3 className="text-xl font-semibold text-slate-100 mb-5">
          📦 Installation
        </h3>

        <div className="space-y-4">

          <div>
            <p className="text-sm text-slate-500 mb-2">
              Using npx (Recommended)
            </p>

            <div className="bg-[#070b14] border border-cyan-500/10 rounded-xl px-4 py-3 font-mono text-cyan-400 text-sm">
              npx create-devarchitect
            </div>
          </div>

          <div>
            <p className="text-sm text-slate-500 mb-2">
              Global Installation
            </p>

            <div className="bg-[#070b14] border border-cyan-500/10 rounded-xl px-4 py-3 font-mono text-cyan-400 text-sm">
              npm install -g create-devarchitect
            </div>
          </div>

        </div>
      </div>

      {/* USAGE */}
      <div className="bg-[#0d1117]/80 border border-cyan-500/10 rounded-2xl p-6 mb-6">
        <h3 className="text-xl font-semibold text-slate-100 mb-5">
          🚀 Usage
        </h3>

        <div className="bg-[#070b14] border border-cyan-500/10 rounded-xl px-4 py-3 font-mono text-cyan-400 text-sm mb-5">
          npx create-devarchitect
        </div>

        <div className="space-y-3 text-sm text-slate-400">
          <p>✔ Project Name</p>
          <p>✔ Project Type</p>
          <p className="ml-4 text-slate-500">Frontend</p>
          <p className="ml-4 text-slate-500">Backend</p>
          <p className="ml-4 text-slate-500">Full Stack</p>
          <p>✔ Tailwind CSS option</p>
        </div>
      </div>

      {/* STRUCTURE */}
      <div className="grid md:grid-cols-2 gap-6 mb-6">

        {/* FRONTEND */}
        <div className="bg-[#0d1117]/80 border border-cyan-500/10 rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-slate-100 mb-4">
            Frontend Structure
          </h3>

          <pre className="text-sm font-mono text-slate-400 leading-7 overflow-x-auto">
{`frontend/
 ├── src/
 │   ├── components/
 │   ├── pages/
 │   ├── hooks/
 │   ├── services/
 │   ├── assets/
 │
 ├── public/
 ├── package.json
 └── vite.config.js`}
          </pre>
        </div>

        {/* BACKEND */}
        <div className="bg-[#0d1117]/80 border border-cyan-500/10 rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-slate-100 mb-4">
            Backend Structure
          </h3>

          <pre className="text-sm font-mono text-slate-400 leading-7 overflow-x-auto">
{`backend/
 ├── routes/
 ├── controllers/
 ├── models/
 ├── middleware/
 ├── config/
 ├── server.js
 ├── .env
 └── package.json`}
          </pre>
        </div>

      </div>

      {/* ROADMAP */}
      <div className="bg-[#0d1117]/80 border border-cyan-500/10 rounded-2xl p-6 mb-6">
        <h3 className="text-xl font-semibold text-slate-100 mb-5">
          🚀 Future Roadmap
        </h3>

        <div className="grid sm:grid-cols-2 gap-4 text-sm">
          {[
            "Next.js support",
            "TypeScript templates",
            "Docker setup",
            "Prisma integration",
            "AI-generated boilerplates",
            "Authentication templates",
            "Database automation",
          ].map((item) => (
            <div
              key={item}
              className="flex items-center gap-3 text-slate-400"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
              {item}
            </div>
          ))}
        </div>
      </div>

      {/* AUTHOR */}
      <div className="bg-[#0d1117]/80 border border-cyan-500/10 rounded-2xl p-6 text-center">
        <h3 className="text-xl font-semibold text-slate-100 mb-3">
          👨‍💻 Author
        </h3>

        <p className="text-slate-400 mb-4">
          Santosh Semwal
        </p>

        <a
          href="https://github.com/santoshsemwal/DevArchitect"
          target="_blank"
          rel="noopener noreferrer"
          className="
            inline-flex items-center gap-2
            px-5 py-2.5 rounded-xl
            border border-cyan-500/20
            text-cyan-400
            hover:bg-cyan-500/10
            transition-all duration-300
          "
        >
          ⭐ View on GitHub
        </a>
      </div>

    </section>
  );
}

export default DocsSection;