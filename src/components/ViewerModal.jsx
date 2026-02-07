export default function ViewerModal({ title, src, onClose }) {
  return (
    <div
      className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-slate-900 rounded-2xl w-full max-w-6xl h-[90vh] overflow-hidden border border-white/10"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex justify-between items-center p-4 border-b border-white/10">
          <h3 className="text-amber-400 font-bold text-lg">
            {title}
          </h3>
          <button
            onClick={onClose}
            className="text-2xl text-white hover:text-red-400"
          >
            ×
          </button>
        </div>

        {/* Iframe */}
        <iframe
          src={src}
          className="w-full h-full"
          loading="lazy"
        />
      </div>
    </div>
  );
}
