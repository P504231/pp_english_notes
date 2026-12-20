import React from 'react';
import { Link } from 'react-router-dom';
import { GitBranch, Compass, Sparkles, AlertCircle, HelpCircle } from 'lucide-react';

function TopicPillList({ title, icon: Icon, items, badgeClass }) {
  if (!items || items.length === 0) return null;
  return (
    <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-4">
      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
        <Icon className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
        <span>{title}</span>
      </div>
      <div className="flex flex-wrap gap-2">
        {items.map((t) => (
          <Link key={t.id} to={`/topic/${t.id}`} className={`px-3 py-1.5 rounded-lg text-sm font-medium border transition-colors ${badgeClass}`}>
            {t.title}
          </Link>
        ))}
      </div>
    </div>
  );
}

export default function RelatedTopics({ prerequisites, related, advanced, confused, questions }) {
  return (
    <section className="space-y-4 mt-8">
      <h2 className="text-lg font-bold text-slate-900 dark:text-white">Connected Grammar Rules</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <TopicPillList title="Prerequisite Rules" icon={GitBranch} items={prerequisites} badgeClass="bg-amber-50 dark:bg-amber-500/10 border-amber-200 dark:border-amber-500/30 text-amber-900 dark:text-amber-200" />
        <TopicPillList title="Closely Related" icon={Compass} items={related} badgeClass="bg-indigo-50 dark:bg-indigo-500/10 border-indigo-200 dark:border-indigo-500/30 text-indigo-900 dark:text-indigo-200" />
        <TopicPillList title="Advanced Concepts" icon={Sparkles} items={advanced} badgeClass="bg-emerald-50 dark:bg-emerald-500/10 border-emerald-200 dark:border-emerald-500/30 text-emerald-900 dark:text-emerald-200" />
        <TopicPillList title="Frequently Confused" icon={AlertCircle} items={confused} badgeClass="bg-rose-50 dark:bg-rose-500/10 border-rose-200 dark:border-rose-500/30 text-rose-900 dark:text-rose-200" />
      </div>
      {questions && questions.length > 0 && (
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              <HelpCircle className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              <span>Linked Practice Questions ({questions.length})</span>
            </div>
            <Link to="/practice" className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">Open Practice Bank →</Link>
          </div>
          <ul className="space-y-2">
            {questions.map((q) => (
              <li key={q.id} className="text-sm text-slate-700 dark:text-slate-200 bg-slate-50 dark:bg-slate-800/70 rounded-lg px-3 py-2 border border-slate-100 dark:border-slate-700/60">
                <span className="font-semibold text-indigo-700 dark:text-indigo-300 mr-2">[{q.subtopic}]</span>
                {q.question}
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
