import React from "react";

export const Card = ({ children, className = "", hover = false }) => {
  return (
    <div
      className={`bg-white dark:bg-darkSurface-card rounded-2xl border border-slate-200/80 dark:border-darkSurface-border shadow-sm p-5 transition-all duration-200 ${
        hover
          ? "hover:shadow-md hover:border-slate-300 dark:hover:border-slate-700"
          : ""
      } ${className}`}
    >
      {children}
    </div>
  );
};
