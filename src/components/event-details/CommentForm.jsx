import { useState } from "react";

export default function CommentForm({ onSubmitComment }) {
  const [content, setContent] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!content.trim()) return;
    onSubmitComment(content.trim());
    setContent("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-4">
      <div className="w-10 h-10 rounded-full bg-[#7c5cfc] text-white font-bold text-xs flex items-center justify-center shrink-0">
        ME
      </div>
      <div className="flex-1 space-y-3">
        <textarea
          rows={2}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Leave a review or question..."
          className="w-full text-xs bg-[#0e0f17] border border-white/10 rounded-2xl p-4 text-white placeholder-slate-500 focus:outline-none focus:border-[#d4f831] transition"
        />
        <div className="flex justify-end">
          <button
            type="submit"
            className="px-5 py-2.5 rounded-full bg-[#7c5cfc] hover:bg-[#6c4ce8] text-white text-xs font-bold uppercase tracking-wider transition cursor-pointer"
          >
            Post Comment
          </button>
        </div>
      </div>
    </form>
  );
}

