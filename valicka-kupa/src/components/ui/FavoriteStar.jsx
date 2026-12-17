import React from 'react';
import { Star } from 'lucide-react';

export const FavoriteStar = ({ isFavorite, onToggle, title = 'Kedvencnek jelölés' }) => {
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation(); // Ne nyissa meg a sorhoz tartozó egyéb modálokat
        onToggle();
      }}
      title={title}
      className={`p-1.5 rounded-lg transition-all ${
        isFavorite
          ? 'text-amber-400 bg-amber-400/10 hover:bg-amber-400/20 scale-105'
          : 'text-slate-400 hover:text-amber-400 hover:bg-slate-100 dark:hover:bg-navy-800'
      }`}
    >
      <Star
        className={`h-4 w-4 transition-transform ${
          isFavorite ? 'fill-amber-400 text-amber-400' : 'text-current'
        }`}
      />
    </button>
  );
};
