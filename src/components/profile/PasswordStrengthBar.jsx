import { calculatePasswordStrength } from "../../utils/passwordStrength";

export default function PasswordStrengthBar({ password }) {
  const strength = calculatePasswordStrength(password);
  const score = password ? strength.score : 0;

  return (
    <div className="mt-3 p-3.5 bg-[#12131e] rounded-2xl border border-white/5 space-y-2">
      <div className="flex items-center justify-between text-xs">
        <span className="text-slate-400 font-semibold text-[11px]">
          Dynamic Strength:
        </span>
        <span
          id="strengthText"
          className={`font-black uppercase text-[11px] ${
            password ? strength.textColor : "text-slate-500"
          }`}
        >
          {strength.label}
        </span>
      </div>

      {/* 4 Color Progress Bars */}
      <div className="grid grid-cols-4 gap-2 h-2 w-full">
        <div
          id="bar1"
          className={`rounded-full transition-all duration-300 ${
            score >= 1 ? "bg-rose-500" : "bg-slate-800"
          }`}
        />
        <div
          id="bar2"
          className={`rounded-full transition-all duration-300 ${
            score >= 2 ? "bg-amber-500" : "bg-slate-800"
          }`}
        />
        <div
          id="bar3"
          className={`rounded-full transition-all duration-300 ${
            score >= 3 ? "bg-yellow-400" : "bg-slate-800"
          }`}
        />
        <div
          id="bar4"
          className={`rounded-full transition-all duration-300 ${
            score >= 4 ? "bg-emerald-400" : "bg-slate-800"
          }`}
        />
      </div>

      {/* 4 Colors legend */}
      <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1 border-t border-white/5">
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-rose-500 inline-block" /> Weak
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-amber-500 inline-block" /> Medium
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-yellow-400 inline-block" /> Strong
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" /> Perfect
        </span>
      </div>
    </div>
  );
}
