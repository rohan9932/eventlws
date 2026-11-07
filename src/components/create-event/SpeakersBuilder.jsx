import SpeakerFormRow from "./SpeakerFormRow";

export default function SpeakersBuilder({
  speakers,
  onAddSpeaker,
  onUpdateSpeaker,
  onRemoveSpeaker,
}) {
  return (
    <div className="p-6 bg-[#12131e] rounded-3xl border border-white/5 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-white/5">
        <div>
          <div className="flex items-center gap-2.5">
            <h3 className="text-xs font-black uppercase tracking-wider text-white">
              Keynote Speakers & Photo Upload
            </h3>
            <span
              id="speakerCountPill"
              className="text-[10px] font-black px-2.5 py-0.5 rounded-full bg-[#7c5cfc]/20 text-[#7c5cfc] border border-[#7c5cfc]/30"
            >
              {speakers.length} Speaker{speakers.length === 1 ? "" : "s"} Added
            </span>
          </div>
          <p className="text-[11px] text-slate-400 mt-0.5">
            Add multiple keynote speakers with photo upload. Uploaded photos are
            stored in{" "}
            <code className="text-[#7c5cfc] font-mono">
              public/uploads/speakers/
            </code>
          </p>
        </div>

        <button
          type="button"
          onClick={onAddSpeaker}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#7c5cfc] hover:bg-[#6c4ce8] text-white font-black text-xs uppercase tracking-wider transition shadow-md shadow-[#7c5cfc]/20 self-start sm:self-auto cursor-pointer"
        >
          <svg
            className="w-3.5 h-3.5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2.5"
              d="M12 4v16m8-8H4"
            />
          </svg>
          <span>Add Speaker</span>
        </button>
      </div>

      {/* Speakers Dynamic List */}
      <div id="speakersContainer" className="space-y-4">
        {speakers.map((speaker, index) => (
          <SpeakerFormRow
            key={speaker.id || index}
            speaker={speaker}
            index={index}
            canRemove={speakers.length > 1}
            onChange={onUpdateSpeaker}
            onRemove={onRemoveSpeaker}
          />
        ))}
      </div>

      {/* Add Speaker Button (Dashed Bottom) */}
      <button
        type="button"
        onClick={onAddSpeaker}
        className="w-full py-4 px-4 rounded-2xl border-2 border-dashed border-[#7c5cfc]/30 hover:border-[#7c5cfc] bg-[#7c5cfc]/5 hover:bg-[#7c5cfc]/10 text-slate-300 hover:text-white font-bold text-xs uppercase tracking-wider transition flex items-center justify-center gap-2 group cursor-pointer"
      >
        <span className="w-5 h-5 rounded-full bg-[#7c5cfc] text-white flex items-center justify-center text-xs font-black group-hover:scale-110 transition">
          +
        </span>
        <span>Add Another Keynote Speaker</span>
      </button>
    </div>
  );
}

