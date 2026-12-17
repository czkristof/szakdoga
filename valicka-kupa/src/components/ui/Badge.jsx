import React from "react";

export const Badge = ({
  children,
  variant = "default",
  className = "",
}) => {
  const variants = {
    default:
      "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border-slate-200 dark:border-slate-700",

    live:
      "bg-pitch-500/10 text-pitch-600 dark:text-pitch-400 border-pitch-500/30 font-semibold animate-pulse",

    navy:
      "bg-navy-50 text-navy-700 dark:bg-navy-900/60 dark:text-navy-300 border-navy-200 dark:border-navy-800",

    finished:
      "bg-slate-200 text-slate-600 dark:bg-slate-800 dark:text-slate-400 border-transparent",

    scheduled:
      "bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-300 border-blue-200 dark:border-blue-800",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs border ${
        variants[variant] || variants.default
      } ${className}`}
    >
      {children}
    </span>
  );
};
