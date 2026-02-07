const accentMap = {
  green: "from-emerald-500/20 to-emerald-700/10 hover:shadow-emerald-500/30",
  blue: "from-blue-500/20 to-blue-700/10 hover:shadow-blue-500/30",
  purple: "from-violet-500/20 to-violet-700/10 hover:shadow-violet-500/30",
  cyan: "from-cyan-500/20 to-cyan-700/10 hover:shadow-cyan-500/30",
  red: "from-rose-500/20 to-rose-700/10 hover:shadow-rose-500/30",
  yellow: "from-amber-500/20 to-amber-700/10 hover:shadow-amber-500/30",
  indigo: "from-indigo-500/20 to-indigo-700/10 hover:shadow-indigo-500/30",
  emerald: "from-emerald-500/20 to-emerald-700/10 hover:shadow-emerald-500/30",
};

export default function SubjectGrid({
  subjects,
  onSelect,
  onChangeSemester,
}) {
  return (
    <main className="max-w-7xl mx-auto p-10 text-white">
      {/* Header */}
      <div className="flex justify-between items-center mb-12">
        <h2 className="text-4xl font-extrabold">
          Subjects
        </h2>

        <button
          onClick={onChangeSemester}
          className="
            btn-animated
            px-5 py-2 rounded-xl
            bg-white/10 hover:bg-white/20
            border border-white/10
            backdrop-blur
          "
        >
          🔁 Change Semester
        </button>
      </div>

      {/* Subject Grid */}
      <div className="stagger grid md:grid-cols-3 gap-8">
        {Object.values(subjects).map((sub, i) => (
          <div
            key={sub.title}
            style={{ "--i": i }}
            onClick={() => onSelect(sub)}
            className={`
              animate-in btn-animated
              relative p-6 rounded-2xl cursor-pointer
              bg-gradient-to-br ${accentMap[sub.accent]}
              border border-white/10
              backdrop-blur-xl
              transition-all duration-300
            `}
          >
            {/* Dark overlay */}
            <div className="absolute inset-0 rounded-2xl bg-black/40" />

            <div className="relative z-10">
              <h3 className="text-xl font-bold mb-1">
                {sub.title}
              </h3>
              <p className="text-gray-300 text-sm">
                Modules & CAE papers
              </p>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
