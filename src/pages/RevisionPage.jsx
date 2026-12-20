import React from 'react';
import RevisionDashboard from '../components/revision/RevisionDashboard';
export default function RevisionPage({ revision }) {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">Smart Revision Dashboard</h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">Spaced repetition intervals: <strong>1 → 3 → 7 → 15 → 30 days</strong>. Saved locally in your browser.</p>
      </div>
      <RevisionDashboard revision={revision} />
    </div>
  );
}
