import { resolveImageUrl } from "../../utils/formatters";

export default function SpeakerFormRow({
  speaker,
  index,
  canRemove,
  onChange,
  onRemove,
}) {
  const photoUrl = speaker.photo_url || speaker.avatar || "";

  return (
    <div
      className="p-4 sm:p-5 bg-[#0e0f17] rounded-2xl border border-white/10 space-y-4 relative group transition-all"
      data-speaker-id={index + 1}
    >
      <div className="flex items-center justify-between pb-3 border-b border-white/5">
        <div className="flex items-center gap-2">
          <span className="w-6 h-6 rounded-lg bg-[#7c5cfc]/20 border border-[#7c5cfc]/30 text-[#7c5cfc] font-black text-[11px] flex items-center justify-center">
            {index + 1}
          </span>
          <span className="text-xs font-black uppercase tracking-wider text-slate-200">
            Keynote Speaker #{index + 1}
          </span>
        </div>
        <div className="flex items-center gap-2.5">
          <span className="text-[9px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            Verified Speaker
          </span>
          {canRemove && (
            <button
              type="button"
              onClick={() => onRemove(index)}
              className="text-[10px] font-bold text-rose-400 hover:text-rose-300 uppercase tracking-wider px-2 py-0.5 rounded bg-rose-500/10 hover:bg-rose-500/20 transition cursor-pointer"
            >
              Remove
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">
            Speaker Name *
          </label>
          <input
            type="text"
            required
            value={speaker.name || ""}
            onChange={(e) => onChange(index, "name", e.target.value)}
            placeholder="e.g. Sumit Saha"
            className="w-full text-xs bg-[#12131e] border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-[#7c5cfc] transition"
          />
        </div>
        <div>
          <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">
            Speaker Role / Company *
          </label>
          <input
            type="text"
            required
            value={speaker.role || ""}
            onChange={(e) => onChange(index, "role", e.target.value)}
            placeholder="e.g. Founder at Learn with Sumit"
            className="w-full text-xs bg-[#12131e] border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-[#7c5cfc] transition"
          />
        </div>
      </div>

      <div>
        <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">
          Keynote Topic / Short Bio (Optional)
        </label>
        <input
          type="text"
          value={speaker.bio || ""}
          onChange={(e) => onChange(index, "bio", e.target.value)}
          placeholder="e.g. Architecting Distributed Services & High Concurrency"
          className="w-full text-xs bg-[#12131e] border border-white/10 rounded-xl p-3 text-white placeholder-slate-500 focus:outline-none focus:border-[#7c5cfc] transition"
        />
      </div>

      <div className="p-3.5 bg-[#12131e] rounded-xl border border-white/5 flex flex-col sm:flex-row items-center gap-4">
        <div className="w-16 h-16 rounded-xl bg-[#0e0f17] border border-white/10 overflow-hidden shadow-md shrink-0">
          {photoUrl ? (
            <img
              src={resolveImageUrl(photoUrl)}
              alt={speaker.name || "Speaker"}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-xs text-slate-600 font-bold">
              Photo
            </div>
          )}
        </div>
        <div className="flex-1 w-full space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-300">
              Speaker Photo URL
            </span>
            {photoUrl && (
              <span className="text-[10px] text-slate-500 font-mono truncate max-w-xs">
                {photoUrl}
              </span>
            )}
          </div>
          <input
            type="text"
            value={photoUrl}
            onChange={(e) => onChange(index, "photo_url", e.target.value)}
            placeholder="assets/images/... or https://..."
            className="w-full text-[11px] bg-[#0e0f17] border border-white/10 rounded-lg p-2 text-white placeholder-slate-500 font-mono focus:outline-none focus:border-[#7c5cfc]"
          />
        </div>
      </div>
    </div>
  );
}

