import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, Eye, ExternalLink, Clock, RotateCw } from 'lucide-react';

export default function RevisionCard({ card, onRate, onToggleBookmark }) {
  const [revealed, setRevealed] = useState(false);
  const handleRate = (r) => { onRate(card.id, r); setRevealed(false); };
  const statusBadge = {
    overdue: 'bg-rose-100 dark:bg-rose-500/15 text-rose-800 dark:text-rose-300 border-rose-200 dark:border-rose-500/30',
    due: 'bg-amber-100 dark:bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-500/30',
    upcoming: 'bg-emerald-100 dark:bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 border-emerald-200 dark:border-emerald-500/30',
  }[card.status || 'due'];

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-5 flex flex-col justify-between">
      <div>
        <div className="flex items-start justify-between gap-2 mb-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="px-2 py-0.5 text-[11px] font-semibold rounded-md bg-indigo-50 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300">{card.category}</span>
            <span className={`px-2 py-0.5 text-[11px] font-semibold rounded-md border capitalize ${statusBadge}`}>{card.status}</span>
          </div>
          <button onClick={() => onToggleBookmark(card.id)} className={`p-1.5 rounded-lg border ${card.state?.bookmarked ? 'bg-amber-50 dark:bg-amber-500/15 border-amber-300 text-amber-600' : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-400'}`}>
            <Bookmark className="w-4 h-4" fill={card.state?.bookmarked ? 'currentColor' : 'none'} />
          </button>
        </div>
        <div className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">{card.chapterTitle}</div>
        <h3 className="text-base font-bold text-slate-900 dark:text-white leading-snug mb-4">{card.front}</h3>
        {revealed ? (
          <>
            <div className="p-4 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/50 border border-indigo-200 dark:border-indigo-800/70 text-sm text-slate-800 dark:text-slate-100 mb-4">
              <div className="text-[11px] font-bold uppercase text-indigo-700 dark:text-indigo-300 mb-1">Answer</div>
              {card.back}
            </div>
            <div className="grid grid-cols-4 gap-2 mb-4">
              <button onClick={() => handleRate('again')} className="py-2 rounded-lg bg-rose-50 dark:bg-rose-500/15 border border-rose-200 dark:border-rose-500/30 text-rose-800 dark:text-rose-200 text-xs font-bold flex flex-col items-center"><span>Again</span><span className="text-[10px] font-normal">1d</span></button>
              <button onClick={() => handleRate('hard')} className="py-2 rounded-lg bg-amber-50 dark:bg-amber-500/15 border border-amber-200 dark:border-amber-500/30 text-amber-800 dark:text-amber-200 text-xs font-bold flex flex-col items-center"><span>Hard</span><span className="text-[10px] font-normal">2d</span></button>
              <button onClick={() => handleRate('good')} className="py-2 rounded-lg bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-500/30 text-emerald-800 dark:text-emerald-200 text-xs font-bold flex flex-col items-center"><span>Good</span><span className="text-[10px] font-normal">Next</span></button>
              <button onClick={() => handleRate('easy')} className="py-2 rounded-lg bg-sky-50 dark:bg-sky-500/15 border border-sky-200 dark:border-sky-500/30 text-sky-800 dark:text-sky-200 text-xs font-bold flex flex-col items-center"><span>Easy</span><span className="text-[10px] font-normal">Skip</span></button>
            </div>
          </>
        ) : (
          <button onClick={() => setRevealed(true)} className="w-full py-2.5 rounded-xl bg-slate-900 dark:bg-indigo-600 hover:bg-slate-800 dark:hover:bg-indigo-500 text-white text-sm font-semibold flex items-center justify-center gap-2 mb-4">
            <Eye className="w-4 h-4" /><span>Reveal Answer</span>
          </button>
        )}
      </div>
      <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{card.state?.nextReviewAt || 'Today'}</span>
          <span className="inline-flex items-center gap-1"><RotateCw className="w-3.5 h-3.5" />{card.state?.repetitions || 0} reps</span>
        </div>
        <Link to={card.route} className="inline-flex items-center gap-1 font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"><span>Notes</span><ExternalLink className="w-3.5 h-3.5" /></Link>
      </div>
    </div>
  );
}
