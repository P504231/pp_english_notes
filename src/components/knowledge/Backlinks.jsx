import React from 'react';
import { Link } from 'react-router-dom';
import { Link2 } from 'lucide-react';

export default function Backlinks({ backlinks }) {
  if (!backlinks || backlinks.length === 0) return null;
  return (
    <div className="bg-slate-900 text-slate-100 rounded-2xl p-5 mt-6 border border-slate-800">
      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-300 mb-3">
        <Link2 className="w-4 h-4" />
        <span>Referenced By (Dynamic Backlinks — {backlinks.length})</span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
        {backlinks.map((t) => (
          <Link key={t.id} to={`/topic/${t.id}`} className="block p-3 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700/80 transition-colors">
            <div className="text-sm font-semibold text-white">{t.title}</div>
            <div className="text-xs text-slate-400 line-clamp-1 mt-0.5">{t.summary}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
