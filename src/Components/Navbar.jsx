function Navbar() {
  return (
    <>
      <nav
        className="
          sticky top-0 z-50
          flex items-center justify-between
          px-6 md:px-10 py-4
          border-b border-cyan-500/10
          bg-[#0a0e1a]/80
          backdrop-blur-xl
        "
      >

        {/* LOGO */}
        <div className="font-mono text-xl font-bold tracking-tight">
          <span className="text-cyan-400">Dev</span>
          <span className="text-purple-400">Architect</span>
        </div>

        {/* NAV LINKS */}
        <div className="hidden md:flex items-center gap-8">

          <a
            href="#features"
            className="
              text-sm text-slate-500
              hover:text-cyan-400
              transition-colors duration-300
            "
          >
            Features
          </a>

          <a
            href="#docs"
            className="
              text-sm text-slate-500
              hover:text-cyan-400
              transition-colors duration-300
            "
          >
            Docs
          </a>

          <a
            href="#install"
            className="
              text-sm text-slate-500
              hover:text-cyan-400
              transition-colors duration-300
            "
          >
            Install
          </a>

          {/* GITHUB BUTTON */}
          <a
            href="https://github.com/santoshsemwal/DevArchitect"
            target="_blank"
            rel="noopener noreferrer"
            className="
              px-4 py-2 rounded-lg
              border border-cyan-500/20
              text-cyan-400 text-sm font-medium
              hover:bg-cyan-500/10
              hover:border-cyan-400/40
              hover:shadow-[0_0_25px_rgba(34,211,238,0.15)]
              transition-all duration-300
            "
          >
            GitHub
          </a>

        </div>

      </nav>
    </>
  );
}

export default Navbar;