import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export default function TopicDependencies({ chain, currentTopicId, completedTopics = [] }) {
  if (!chain || chain.length <= 1) return null;
  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 mb-6">
      <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">Topic Dependency Path</div>
      <div className="flex flex-wrap items-center gap-2">
        {chain.map((topic, idx) => {
          const isCurrent = topic.id === currentTopicId;
          const isDone = completedTopics.includes(topic.id);
          return (
            <React.Fragment key={topic.id}>
              <Link to={`/topic/${topic.id}`} className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                isCurrent ? 'bg-indigo-600 text-white border-indigo-600' : isDone ? 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 border-emerald-200 dark:border-emerald-500/30' : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700'
              }`}>
                {isDone && !isCurrent && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />}
                <span>{topic.title}</span>
              </Link>
              {idx < chain.length - 1 && <ArrowRight className="w-3.5 h-3.5 text-slate-400" />}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}
