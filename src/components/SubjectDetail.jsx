const getEmbedLink = (link) => {
  if (!link) return null;
  const match = link.match(/file\/d\/([^/]+)/);
  return match
    ? `https://drive.google.com/file/d/${match[1]}/preview`
    : null;
};

export default function SubjectDetail({
  subject,
  onBack,
  onOpen,
  onChangeSemester,
}) {
  const modules = subject.links.filter((l) =>
    l.title.toLowerCase().includes("module")
  );

  const caes = subject.links.filter((l) =>
    l.title.toLowerCase().includes("cae")
  );

  return (
    <main className="max-w-6xl mx-auto p-10 text-white">
      {/* Top Controls */}
      <div className="flex justify-between items-center mb-10">
        <button
          onClick={onBack}
          className="btn-animated px-5 py-2 rounded-xl bg-amber-500/20 border border-amber-400/30"
        >
          ← Back
        </button>

        <button
          onClick={onChangeSemester}
          className="btn-animated px-5 py-2 rounded-xl bg-white/10 border border-white/10"
        >
          🔁 Change Semester
        </button>
      </div>

      {/* Title */}
      <h2 className="text-4xl font-extrabold mb-12">
        {subject.title}
      </h2>

      {/* MODULES */}
      <div className="stagger grid md:grid-cols-2 gap-6 mb-14">
        {modules.map((item, i) => {
          const embed = getEmbedLink(item.link);

          return (
            <button
              key={item.title}
              style={{ "--i": i }}
              onClick={() =>
                embed &&
                onOpen({
                  title: item.title,
                  src: embed,
                })
              }
              className="
                animate-in btn-animated
                text-left p-6 rounded-2xl
                bg-white/5 backdrop-blur-xl
                border border-white/10
                hover:bg-white/10
              "
            >
              <h3 className="text-lg font-semibold">
                {item.title}
              </h3>

              {!embed && (
                <p className="text-sm text-red-400 mt-1">
                  Content not available
                </p>
              )}
            </button>
          );
        })}
      </div>

      {/* DIVIDER */}
      <div className="flex items-center gap-4 mb-10">
        <div className="flex-1 h-px bg-white/10" />
        <span className="text-sm text-gray-400 tracking-widest">
          CAE PAPERS
        </span>
        <div className="flex-1 h-px bg-white/10" />
      </div>

      {/* CAE ROW */}
      <div className="stagger flex flex-wrap gap-6 justify-center">
        {caes.map((item, i) => {
          const embed = getEmbedLink(item.link);

          return (
            <button
              key={item.title}
              style={{ "--i": i }}
              onClick={() =>
                embed &&
                onOpen({
                  title: item.title,
                  src: embed,
                })
              }
              className="
                animate-in btn-animated
                px-8 py-4 rounded-xl
                bg-gradient-to-r from-rose-500/20 to-pink-500/20
                border border-rose-400/30
                hover:from-rose-500/30 hover:to-pink-500/30
              "
            >
              {item.title}
            </button>
          );
        })}
      </div>
    </main>
  );
}
