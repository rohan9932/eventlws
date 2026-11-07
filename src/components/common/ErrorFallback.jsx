export default function ErrorFallback({ message, onRetry }) {
  const displayMessage =
    message || "An unexpected error occurred while communicating with the server.";

  return (
    <div className="bg-[#171825] border border-rose-500/20 rounded-[2rem] p-8 text-center shadow-xl space-y-4 max-w-lg mx-auto my-8">
      <div className="w-14 h-14 rounded-2xl bg-rose-500/10 text-rose-400 text-2xl flex items-center justify-center mx-auto">
        ⚠️
      </div>
      <div className="space-y-1">
        <h3 className="text-base font-black uppercase text-white tracking-wide">
          Unable to Load Content
        </h3>
        <p className="text-xs text-slate-400 leading-relaxed">
          {displayMessage}
        </p>
      </div>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#d4f831] hover:bg-[#c5ea24] text-[#0e0f17] font-black text-xs uppercase tracking-wider transition shadow-md shadow-[#d4f831]/10 cursor-pointer"
        >
          <span>Try Again</span>
          <span>↻</span>
        </button>
      )}
    </div>
  );
}

