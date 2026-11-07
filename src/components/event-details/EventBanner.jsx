import { resolveImageUrl } from "../../utils/formatters";

export default function EventBanner({ bannerUrl, category, title }) {
  return (
    <div className="relative h-80 sm:h-96 rounded-[2rem] overflow-hidden border border-white/5 shadow-2xl">
      <img
        src={resolveImageUrl(bannerUrl)}
        alt={title}
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0e0f17] via-[#0e0f17]/40 to-transparent flex items-end p-8 sm:p-12">
        <div>
          <span className="px-3.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-[#d4f831] text-[#0e0f17] mb-4 inline-block">
            {category}
          </span>
          <h1 className="text-3xl sm:text-5xl font-black uppercase text-white tracking-tight leading-tight">
            {title}
          </h1>
        </div>
      </div>
    </div>
  );
}

