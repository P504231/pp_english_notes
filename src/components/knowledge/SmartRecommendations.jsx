import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Brain, AlertTriangle, Sparkles } from 'lucide-react';

export default function SmartRecommendations({ nextLogical, prerequisites, completedTopics, dueCardsForTopic, strugglingPrereqs }) {
  const missingPrereqs = (prerequisites || []).filter((p) => !completedTopics.includes(p.id));
  return (
    <div className="bg-gradient-to-br from-indigo-50 to-sky-50 dark:from-indigo-950/50 dark:to-slate-900 rounded-2xl border border-indigo-200 dark:border-indigo-800/60 p-5 mt-6">
      <div className="flex items-center gap-2 text-sm font-bold text-indigo-950 dark:text-indigo-200 mb-4">
        <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
        <span>Intelligent Next-Step Recommendations</span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {nextLogical && (
          <Link to={`/topic/${nextLogical.id}`} className="flex items-center justify-between p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-indigo-200 dark:border-slate-700 hover:border-indigo-400 transition-colors">
            <div>
              <div className="text-[11px] font-semibold uppercase text-indigo-600 dark:text-indigo-400">Next Logical Topic</div>
              <div className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">{nextLogical.title}</div>
            </div>
            <ArrowRight className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
          </Link>
        )}
        {dueCardsForTopic.length > 0 && (
          <Link to="/revision" className="flex items-center justify-between p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-rose-200 dark:border-rose-500/30">
            <div>
              <div className="text-[11px] font-semibold uppercase text-rose-600 dark:text-rose-400">Needs Revision</div>
              <div className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">{dueCardsForTopic.length} card(s) due</div>
            </div>
            <Brain className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />
          </Link>
        )}
        {missingPrereqs.length > 0 && (
          <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-amber-200 dark:border-amber-500/30">
            <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase text-amber-700 dark:text-amber-400 mb-1.5">
              <AlertTriangle className="w-3.5 h-3.5" /><span>Missing Prerequisites</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {missingPrereqs.map((p) => (
                <Link key={p.id} to={`/topic/${p.id}`} className="text-xs font-semibold px-2.5 py-1 rounded-md bg-amber-50 dark:bg-amber-500/15 text-amber-900 dark:text-amber-200">{p.title}</Link>
              ))}
            </div>
          </div>
        )}
        {strugglingPrereqs && strugglingPrereqs.length > 0 && (
          <div className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-500/10 border border-rose-300 dark:border-rose-500/30">
            <div className="text-[11px] font-semibold uppercase text-rose-700 dark:text-rose-300 mb-1">Review Prerequisites First</div>
            <div className="flex flex-wrap gap-1.5">
              {strugglingPrereqs.map((p) => (
                <Link key={p.id} to={`/topic/${p.id}`} className="text-xs font-semibold px-2.5 py-1 rounded-md bg-white dark:bg-slate-900 text-rose-800 dark:text-rose-200 border border-rose-200 dark:border-rose-500/30">{p.title}</Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
