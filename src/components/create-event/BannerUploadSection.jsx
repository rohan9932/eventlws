import { useRef } from "react";
import { resolveImageUrl } from "../../utils/formatters";

export default function BannerUploadSection({
  bannerUrl,
  onBannerChange,
  onFileSelect,
}) {
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      onFileSelect(file);
    }
  };

  const handlePreviewClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="p-5 bg-[#12131e] rounded-2xl border border-white/5 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300">
            Event Banner Image *
          </label>
          <span className="text-[10px] text-slate-400">
            Stores in:{" "}
            <code className="text-[#d4f831] font-mono">
              public/uploads/events/
            </code>
          </span>
        </div>
        <span
          id="bannerUploadStatus"
          className="text-[10px] font-bold px-3 py-1 rounded-full bg-white/5 text-slate-400 border border-white/5"
        >
          Ready
        </span>
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-4">
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept="image/*"
          className="hidden"
        />
        <button
          type="button"
          onClick={handlePreviewClick}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#d4f831] hover:bg-[#c5ea24] text-[#0e0f17] font-black text-xs uppercase tracking-wider transition shadow-md shadow-[#d4f831]/20 cursor-pointer"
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
              strokeWidth="2"
              d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"
            />
          </svg>
          <span>Upload Banner File</span>
        </button>
        <span className="text-[11px] text-slate-500">
          Supports JPG, PNG, WebP up to 10MB
        </span>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between text-[11px]">
          <span className="text-slate-400 font-bold uppercase tracking-wider">
            Database Image URL
          </span>
          {bannerUrl && (
            <span
              id="bannerSavedIndicator"
              className="text-emerald-400 text-[10px] font-bold"
            >
              ● Synced with Backend
            </span>
          )}
        </div>
        <input
          id="bannerInput"
          type="text"
          value={bannerUrl}
          onChange={(e) => onBannerChange(e.target.value)}
          placeholder="/uploads/events/..."
          className="w-full text-xs bg-[#0e0f17] border border-white/10 rounded-xl p-3 text-white placeholder-slate-500 focus:outline-none focus:border-[#d4f831] font-mono transition"
        />
      </div>

      <div
        id="bannerPreviewBox"
        onClick={handlePreviewClick}
        className="h-44 w-full rounded-2xl overflow-hidden bg-[#0e0f17] border border-white/5 relative group cursor-pointer"
        title="Click to upload new banner"
      >
        {bannerUrl ? (
          <img
            id="bannerImg"
            src={resolveImageUrl(bannerUrl)}
            alt="Banner Preview"
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center text-slate-500 text-xs">
            <span>No banner selected</span>
          </div>
        )}
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition flex items-center justify-center gap-2 text-white">
          <svg
            className="w-5 h-5 text-[#d4f831]"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"
            />
          </svg>
          <span className="text-xs font-black uppercase text-[#d4f831]">
            Change Banner Image
          </span>
        </div>
      </div>
    </div>
  );
}

