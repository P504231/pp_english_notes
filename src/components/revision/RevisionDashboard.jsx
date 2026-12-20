import React, { useState } from 'react';
import { Bookmark, Trash2 } from 'lucide-react';
import RevisionCard from './RevisionCard';
import RevisionAnalytics from './RevisionAnalytics';

export default function RevisionDashboard({ revision }) {
  const [activeTab, setActiveTab] = useState('due');
  const [onlyBookmarked, setOnlyBookmarked] = useState(false);

  const tabs = [
    { id: 'due', label: 'Due Today', count: revision.dueToday.length },
    { id: 'overdue', label: 'Overdue', count: revision.overdue.length },
    { id: 'upcoming', label: 'Upcoming', count: revision.upcoming.length },
    { id: 'all', label: 'All Cards', count: revision.allCards.length },
  ];

  const rawList = activeTab === 'due' ? revision.dueToday : activeTab === 'overdue' ? revision.overdue : activeTab === 'upcoming' ? revision.upcoming : revision.allCards.map((c) => ({
    ...c, state: revision.cardStates[c.id],
    status: revision.overdue.some((x) => x.id === c.id) ? 'overdue' : revision.dueToday.some((x) => x.id === c.id) ? 'due' : 'upcoming',
  }));
  const filteredList = onlyBookmarked ? rawList.filter((c) => c.state?.bookmarked) : rawList;

  const kpis = [
    { label: 'Due Today', value: revision.dueToday.length, tone: 'text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-500/10 border-amber-200 dark:border-amber-500/30' },
    { label: 'Overdue', value: revision.overdue.length, tone: 'text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-500/10 border-rose-200 dark:border-rose-500/30' },
    { label: 'Upcoming', value: revision.upcoming.length, tone: 'text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-500/10 border-emerald-200 dark:border-emerald-500/30' },
    { label: 'Streak', value: `${revision.streak}d`, tone: 'text-orange-700 dark:text-orange-300 bg-orange-50 dark:bg-orange-500/10 border-orange-200 dark:border-orange-500/30' },
    { label: 'Revised', value: revision.revisedCardCount, tone: 'text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-500/10 border-indigo-200 dark:border-indigo-500/30' },
    { label: 'Completion', value: `${revision.completionPct}%`, tone: 'text-sky-700 dark:text-sky-300 bg-sky-50 dark:bg-sky-500/10 border-sky-200 dark:border-sky-500/30' },
  ];

  return (
    <div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
        {kpis.map((k) => (
          <div key={k.label} className={`rounded-xl border p-3.5 ${k.tone}`}><div className="text-xs font-semibold opacity-80">{k.label}</div><div className="text-2xl font-extrabold mt-1">{k.value}</div></div>
        ))}
      </div>
      <RevisionAnalytics totalReviews={revision.totalReviews} rememberedCorrectly={revision.rememberedCorrectly} difficultCount={revision.difficult.length} forgottenCount={revision.repeatedlyForgotten.length} last7Days={revision.last7Days} />
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div className="flex flex-wrap gap-1.5 bg-white dark:bg-slate-900 p-1 rounded-xl border border-slate-200 dark:border-slate-800">
          {tabs.map((t) => (
            <button key={t.id} onClick={() => setActiveTab(t.id)} className={`px-3.5 py-2 rounded-lg text-sm font-semibold flex items-center gap-1.5 ${activeTab === t.id ? 'bg-indigo-600 text-white' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'}`}>
              <span>{t.label}</span><span className={`text-xs px-1.5 py-0.5 rounded-full ${activeTab === t.id ? 'bg-indigo-500 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'}`}>{t.count}</span>
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setOnlyBookmarked((b) => !b)} className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold border ${onlyBookmarked ? 'bg-amber-50 dark:bg-amber-500/15 border-amber-300 text-amber-800 dark:text-amber-200' : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'}`}><Bookmark className="w-3.5 h-3.5" /><span>Bookmarked</span></button>
          <button onClick={() => { if (window.confirm('Reset all revision progress?')) revision.resetProgress(); }} className="inline-flex items-center gap-1 px-3 py-2 rounded-lg text-xs font-semibold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-rose-600 dark:text-rose-400"><Trash2 className="w-3.5 h-3.5" /><span>Reset</span></button>
        </div>
      </div>
      {filteredList.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-10 text-center text-slate-500 dark:text-slate-400">No cards in this bucket! Click <strong>+1 Day</strong> to simulate future reviews.</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredList.map((card) => (<RevisionCard key={card.id} card={card} onRate={revision.rateCard} onToggleBookmark={revision.toggleBookmark} />))}
        </div>
      )}
    </div>
  );
}
