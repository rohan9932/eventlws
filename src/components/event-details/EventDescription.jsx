import { useState } from "react";

export default function EventDescription({ description }) {
  const [isExpanded, setIsExpanded] = useState(false);

  const text = description || "";
  const words = text.trim() ? text.trim().split(/\s+/) : [];
  const isLong = words.length > 150;

  const displayText =
    isLong && !isExpanded
      ? words.slice(0, 150).join(" ") + "..."
      : text;

  return (
    <div className="bg-[#171825] border border-white/5 rounded-[2rem] p-8 space-y-4 shadow-xl">
      <h2 className="text-xl font-black uppercase text-white">
        About This Event
      </h2>
      <div className="text-xs sm:text-sm text-slate-300 leading-relaxed whitespace-pre-line">
        <p>{displayText}</p>
      </div>
      {isLong && (
        <button
          type="button"
          onClick={() => setIsExpanded((prev) => !prev)}
          className="text-xs font-bold uppercase tracking-wider text-[#d4f831] hover:underline cursor-pointer"
        >
          {isExpanded ? "Show Less ↑" : "Show More ↓"}
        </button>
      )}
    </div>
  );
}

