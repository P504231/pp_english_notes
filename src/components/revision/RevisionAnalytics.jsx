import React from 'react';
import { BarChart3 } from 'lucide-react';

export default function RevisionAnalytics({ totalReviews, rememberedCorrectly, difficultCount, forgottenCount, last7Days }) {
  const accuracy = totalReviews > 0 ? Math.round((rememberedCorrectly / totalReviews) * 100) : 0;
  const maxDayCount = Math.max(1, ...last7Days.map((d) => d.count));
  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 mb-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white"><BarChart3 className="w-5 h-5 text-indigo-600 dark:text-indigo-400" /><span>Revision Analytics</span></div>
        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-indigo-50 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300">Accuracy: {accuracy}%</span>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="grid grid-cols-2 gap-3">
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/80"><div className="text-xs text-slate-500 dark:text-slate-400">Total Reviews</div><div className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{totalReviews}</div></div>
          <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-500/10"><div className="text-xs text-emerald-700 dark:text-emerald-300">Correct</div><div className="text-2xl font-bold text-emerald-900 dark:text-emerald-200 mt-1">{rememberedCorrectly}</div></div>
          <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-500/10"><div className="text-xs text-amber-700 dark:text-amber-300">Difficult</div><div className="text-2xl font-bold text-amber-900 dark:text-amber-200 mt-1">{difficultCount}</div></div>
          <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-500/10"><div className="text-xs text-rose-700 dark:text-rose-300">Forgotten</div><div className="text-2xl font-bold text-rose-900 dark:text-rose-200 mt-1">{forgottenCount}</div></div>
        </div>
        <div className="lg:col-span-2 flex items-end gap-3 h-32 pt-4">
          {last7Days.map((day) => (
            <div key={day.date} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
              <span className="text-[11px] font-bold text-slate-700 dark:text-slate-300">{day.count}</span>
              <div className={`w-full max-w-[42px] rounded-t-lg ${day.count > 0 ? 'bg-indigo-600 dark:bg-indigo-500' : 'bg-slate-200 dark:bg-slate-800'}`} style={{ height: `${Math.max(8, Math.round((day.count / maxDayCount) * 100))}%` }} />
              <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">{day.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
