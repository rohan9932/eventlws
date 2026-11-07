import { calculatePasswordStrength } from "../../utils/passwordStrength";

export default function PasswordStrengthBar({ password }) {
  const strength = calculatePasswordStrength(password);
  const score = password ? strength.score : 0;

  return (
    <div className="mt-2.5">
      <div className="flex items-center justify-between text-[11px] mb-1.5">
        <span className="text-slate-400">Password Strength:</span>
        <span className={`font-black uppercase text-[10px] ${strength.textColor}`}>
          {strength.label}
        </span>
      </div>
      <div className="grid grid-cols-4 gap-1.5 h-1.5 w-full">
        <div
          className={`rounded-full transition-all ${
            score >= 1 ? strength.colorClass : "bg-slate-800"
          }`}
        />
        <div
          className={`rounded-full transition-all ${
            score >= 2 ? strength.colorClass : "bg-slate-800"
          }`}
        />
        <div
          className={`rounded-full transition-all ${
            score >= 3 ? strength.colorClass : "bg-slate-800"
          }`}
        />
        <div
          className={`rounded-full transition-all ${
            score >= 4 ? strength.colorClass : "bg-slate-800"
          }`}
        />
      </div>
    </div>
  );
}
