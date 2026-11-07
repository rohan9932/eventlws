export function calculatePasswordStrength(password) {
  if (!password) {
    return {
      score: 0,
      label: "Enter Password",
      colorClass: "bg-slate-800",
      textColor: "text-slate-500",
    };
  }

  let score = 0;
  if (password.length >= 6) score += 1;
  if (password.length >= 8 && /[A-Z]/.test(password)) score += 1;
  if (/\d/.test(password)) score += 1;
  if (/[^a-zA-Z0-9]/.test(password) && password.length >= 8) score += 1;

  const levels = [
    {
      score: 1,
      label: "Weak",
      colorClass: "bg-rose-500",
      textColor: "text-rose-400",
    },
    {
      score: 2,
      label: "Somewhat Good",
      colorClass: "bg-amber-500",
      textColor: "text-amber-400",
    },
    {
      score: 3,
      label: "Medium",
      colorClass: "bg-yellow-400",
      textColor: "text-yellow-400",
    },
    {
      score: 4,
      label: "Strong",
      colorClass: "bg-emerald-400",
      textColor: "text-emerald-400",
    },
  ];

  const clampedScore = Math.min(Math.max(score, 1), 4);
  return levels[clampedScore - 1];
}

