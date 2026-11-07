import { resolveImageUrl, getInitials } from "../../utils/formatters";

export default function SpeakerCard({ speaker }) {
  const photo = speaker.photo_url || speaker.photo || speaker.avatar;

  return (
    <div>
      <div className="aspect-square rounded-[2rem] overflow-hidden bg-[#171825] border border-white/5 flex items-center justify-center group shadow-xl">
        {photo ? (
          <img
            src={resolveImageUrl(photo)}
            alt={speaker.name}
            className="w-full h-full object-cover object-center group-hover:scale-105 transition duration-500"
          />
        ) : (
          <span className="text-2xl font-black text-white">
            {getInitials(speaker.name)}
          </span>
        )}
      </div>
      <div className="mt-3.5">
        <h4 className="text-base font-black uppercase text-[#d4f831] tracking-wide">
          {speaker.name}
        </h4>
        <p className="text-xs text-slate-400 mt-0.5">
          {speaker.role || speaker.company || speaker.bio || "Keynote Speaker"}
        </p>
      </div>
    </div>
  );
}

