import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center text-center px-4 py-20">
      <div className="w-20 h-20 rounded-3xl bg-[#7c5cfc]/10 border border-[#7c5cfc]/30 flex items-center justify-center mb-6 shadow-xl shadow-[#7c5cfc]/20">
        <span className="text-3xl font-black text-[#d4f831]">404</span>
      </div>
      <h1 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-white mb-3">
        Page Not Found
      </h1>
      <p className="text-slate-400 text-sm max-w-md mb-8">
        The page you are looking for doesn't exist, has been removed, or is temporarily unavailable.
      </p>
      <Link
        to="/"
        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#d4f831] text-[#0e0f17] font-black text-xs uppercase tracking-wider hover:bg-[#c5ea24] transition shadow-lg shadow-[#d4f831]/20"
      >
        <span>Back to Home</span>
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
        </svg>
      </Link>
    </div>
  );
}

