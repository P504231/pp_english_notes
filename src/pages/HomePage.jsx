import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, CheckCircle2, ArrowRight, Brain, Network, Monitor, ExternalLink } from 'lucide-react';

export default function HomePage({ chapters, topics, completedTopics, dueCount }) {
  const [query, setQuery] = useState('');
  const completionPct = topics.length ? Math.round((completedTopics.length / topics.length) * 100) : 0;

  const filteredTopics = query.trim()
    ? topics.filter((t) =>
        t.title.toLowerCase().includes(query.toLowerCase()) ||
        t.summary.toLowerCase().includes(query.toLowerCase()) ||
        (t.aliases || []).some((a) => a.toLowerCase().includes(query.toLowerCase()))
      )
    : null;

  return (
    <div className="space-y-8">
      <div className="relative overflow-hidden bg-gradient-to-br from-indigo-700 via-purple-700 to-sky-700 dark:from-indigo-950 dark:via-slate-900 dark:to-slate-900 rounded-3xl p-6 sm:p-8 text-white border border-indigo-500/20 shadow-lg">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur text-xs font-semibold mb-3">
              9 Modules • 60 Refined Grammar Rules • Spaced Repetition
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">SSC CGL English Grammar Hub</h1>
            <p className="text-indigo-100/90 text-sm sm:text-base mt-2 leading-relaxed">
              Structured grammar formulas with wrong/right examples, automatic cross-rule linking, dynamic backlinks, and an interactive knowledge graph.
            </p>
            <div className="flex flex-wrap gap-3 mt-5">
              <Link to="/revision" className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-indigo-700 font-bold text-sm hover:bg-indigo-50 shadow-sm">
                <Brain className="w-4 h-4" /><span>Start Revision ({dueCount} Due)</span>
              </Link>
              <Link to="/knowledge-map" className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm border border-white/20">
                <Network className="w-4 h-4" /><span>Knowledge Map</span>
              </Link>
              <a href="https://ppcompnotes.netlify.app/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-sky-500/30 hover:bg-sky-500/45 text-white font-semibold text-sm border border-sky-300/30">
                <Monitor className="w-4 h-4" /><span>Computer Notes Hub</span><ExternalLink className="w-3.5 h-3.5 opacity-80" />
              </a>
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/15 min-w-[210px]">
            <div className="text-xs font-semibold uppercase tracking-wider text-indigo-200">Syllabus Mastery</div>
            <div className="text-3xl font-extrabold mt-1">{completionPct}%</div>
            <div className="w-full h-2 rounded-full bg-white/20 mt-2 overflow-hidden">
              <div className="h-full rounded-full bg-emerald-400 transition-all" style={{ width: `${completionPct}%` }} />
            </div>
            <div className="text-xs text-indigo-100/80 mt-2">{completedTopics.length} of {topics.length} sections read</div>
          </div>
        </div>
      </div>

      <div className="relative max-w-xl">
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input type="text" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search any rule (e.g., Both, had had, One of, Die of, Inversion)..." className="w-full pl-10 pr-4 py-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white shadow-sm text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
      </div>

      {filteredTopics ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredTopics.map((t) => (
            <Link key={t.id} to={`/topic/${t.id}`} className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 hover:border-indigo-400">
              <div className="font-bold text-slate-900 dark:text-white">{t.title}</div>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">{t.summary}</p>
            </Link>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {chapters.map((ch) => (
            <div key={ch.id} className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-sm">
              <div className="flex items-center gap-2.5 mb-2">
                <span className="w-8 h-8 rounded-xl text-white font-bold text-sm flex items-center justify-center shrink-0" style={{ backgroundColor: ch.color }}>{ch.number}</span>
                <h2 className="font-bold text-slate-900 dark:text-white leading-tight">{ch.title}</h2>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">{ch.description}</p>
              <div className="space-y-2">
                {topics.filter((t) => t.chapterId === ch.id).map((t) => (
                  <Link key={t.id} to={`/topic/${t.id}`} className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 hover:bg-indigo-50 dark:hover:bg-indigo-500/15 border border-slate-100 dark:border-slate-700/60 text-sm font-medium text-slate-800 dark:text-slate-200">
                    <span className="flex items-center gap-2">
                      {completedTopics.includes(t.id) && <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />}
                      <span>{t.title}</span>
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
