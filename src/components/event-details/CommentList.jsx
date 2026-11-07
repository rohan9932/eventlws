import CommentForm from "./CommentForm";
import { formatDate, getInitials } from "../../utils/formatters";

export default function CommentList({
  comments,
  onDeleteComment,
  onSubmitComment,
}) {
  const count = comments ? comments.length : 0;

  return (
    <div className="bg-[#171825] border border-white/5 rounded-[2rem] p-8 space-y-6 shadow-xl">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-black uppercase text-white">
          Discussions & Reviews
        </h2>
        <span id="commentsCountBadge" className="text-xs font-bold text-slate-400">
          {count} {count === 1 ? "Comment" : "Comments"}
        </span>
      </div>

      <CommentForm onSubmitComment={onSubmitComment} />

      <div className="divide-y divide-white/5 pt-4 space-y-4">
        {count === 0 ? (
          <p className="text-xs text-slate-500 py-4 text-center">
            No comments yet. Be the first to start the discussion!
          </p>
        ) : (
          comments.map((c) => {
            const author = c.author_name || c.user_name || "Community Member";
            const dateStr = formatDate(c.created_at || c.date);
            const canDelete = Boolean(c.can_delete);

            return (
              <div key={c.id} className="pt-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#7c5cfc] text-white font-bold text-xs flex items-center justify-center shrink-0">
                      {getInitials(author)}
                    </div>
                    <div>
                      <h5 className="text-xs font-bold text-white">{author}</h5>
                      <span className="text-[10px] text-slate-500">{dateStr}</span>
                    </div>
                  </div>
                  {canDelete && (
                    <button
                      type="button"
                      onClick={() => onDeleteComment(c.id)}
                      className="text-xs text-rose-500 hover:underline cursor-pointer"
                    >
                      Delete
                    </button>
                  )}
                </div>
                <p className="text-xs text-slate-300 mt-2 pl-11">
                  {c.content || c.comment}
                </p>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

