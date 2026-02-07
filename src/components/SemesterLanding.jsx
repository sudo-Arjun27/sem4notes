import { useEffect } from "react";

export default function SemesterLanding({ onSelect }) {
  // Cursor halo (SAFE: CSS variables only)
  useEffect(() => {
    const updateHalo = (e) => {
      const x = (e.clientX / window.innerWidth) * 100;
      const y = (e.clientY / window.innerHeight) * 100;
      document.documentElement.style.setProperty("--x", `${x}%`);
      document.documentElement.style.setProperty("--y", `${y}%`);
    };

    window.addEventListener("mousemove", updateHalo);
    return () => window.removeEventListener("mousemove", updateHalo);
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden flex items-center justify-center text-white">
      
      {/* ===== BACKGROUND STACK ===== */}
      <div className="dark-gradient-bg" />
      <div className="grid-bg" />
      <div className="wave-bg" />
      <div className="cursor-halo" />
      <div className="noise-overlay" />

      {/* ===== GLASS CARD ===== */}
      <div
        className="
          relative z-10
          bg-slate-900/60 backdrop-blur-2xl
          border border-white/10
          rounded-3xl
          px-16 py-14
          text-center
          shadow-2xl
          animate-fade-up
        "
      >
        {/* ===== TITLE ===== */}
        <h1
          className="
            text-5xl font-extrabold tracking-tight mb-12
            text-transparent bg-clip-text
            bg-gradient-to-r from-pink-400 via-purple-500 to-indigo-400
            gradient-text
          "
        >
          Select Semester
        </h1>

        {/* ===== BUTTONS ===== */}
        <div className="flex gap-10 justify-center">
          <button
            onClick={() => onSelect(3)}
            className="
              gradient-btn animate-float
              px-14 py-6 rounded-2xl
              text-2xl font-extrabold
              bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-500
              text-black
              hover:scale-110
              transition-all duration-300
              shadow-2xl shadow-cyan-500/40
            "
          >
            Semester 3
          </button>

          <button
            onClick={() => onSelect(4)}
            style={{ animationDelay: "0.4s" }}
            className="
              gradient-btn animate-float
              px-14 py-6 rounded-2xl
              text-2xl font-extrabold
              bg-gradient-to-r from-indigo-400 via-violet-500 to-pink-500
              text-white
              hover:scale-110
              transition-all duration-300
              shadow-2xl shadow-pink-500/40
            "
          >
            Semester 4
          </button>
        </div>
      </div>
    </div>
  );
}
