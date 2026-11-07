import { useEffect } from "react";
import { createPortal } from "react-dom";
import { usePortal } from "../../hooks/usePortal";

export default function DeleteConfirmationModal({
  isOpen,
  eventTitle,
  onConfirm,
  onCancel,
}) {
  const isMounted = usePortal();

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onCancel();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onCancel]);

  if (!isMounted || !isOpen) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-50 bg-[#0e0f17]/85 backdrop-blur-md flex items-center justify-center p-4 transition-all"
      onClick={onCancel}
    >
      <div
        className="relative w-full max-w-md bg-[#171825] border border-white/10 rounded-[2rem] shadow-2xl overflow-hidden p-6 sm:p-8 space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-rose-500/10 text-rose-400 flex items-center justify-center shrink-0 text-xl font-bold border border-rose-500/20">
            ⚠️
          </div>
          <div>
            <h3 className="text-lg font-black uppercase text-white tracking-wide">
              Delete Tech Event
            </h3>
            <span className="text-[10px] text-rose-400 font-bold uppercase tracking-wider">
              Irreversible Action
            </span>
          </div>
        </div>

        <p className="text-xs text-slate-300 leading-relaxed">
          Are you sure you want to permanently delete this event? This action
          cannot be undone and will permanently remove this workshop from the
          platform.
        </p>

        {eventTitle && (
          <div className="p-3 rounded-xl bg-[#12131e] border border-white/5 text-xs text-[#d4f831] font-bold truncate">
            {eventTitle}
          </div>
        )}

        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onCancel}
            className="px-5 py-2.5 rounded-full bg-[#12131e] border border-white/10 hover:border-white/20 text-slate-300 font-bold text-xs uppercase tracking-wider transition cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="px-5 py-2.5 rounded-full bg-rose-500 hover:bg-rose-600 text-white font-black text-xs uppercase tracking-wider transition shadow-lg shadow-rose-500/20 cursor-pointer"
          >
            Delete Event
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}

