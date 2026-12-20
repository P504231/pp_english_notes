import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { X, ShieldCheck, AlertTriangle } from 'lucide-react';
import Navbar from './components/layout/Navbar';
import HomePage from './pages/HomePage';
import TopicPage from './pages/TopicPage';
import RevisionPage from './pages/RevisionPage';
import KnowledgeMapPage from './pages/KnowledgeMapPage';
import PracticePage from './pages/PracticePage';
import { useKnowledgeGraph } from './hooks/useKnowledgeGraph';
import { useRevisionStore } from './hooks/useRevisionStore';
import { useTheme } from './hooks/useTheme';

export default function App() {
  const kg = useKnowledgeGraph();
  const revision = useRevisionStore();
  const { isDark, toggleTheme } = useTheme();
  const [showValidator, setShowValidator] = useState(false);
  const dueCount = revision.dueToday.length + revision.overdue.length;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-200">
      <Navbar
        dueCount={dueCount}
        todayStr={revision.todayStr}
        dayOffset={revision.dayOffset}
        onAdvanceDay={revision.advanceDay}
        onResetDay={revision.resetDay}
        validation={kg.validation}
        onOpenValidator={() => setShowValidator(true)}
        isDark={isDark}
        onToggleTheme={toggleTheme}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6">
        <Routes>
          <Route path="/" element={<HomePage chapters={kg.chapters} topics={kg.topics} completedTopics={revision.completedTopics} dueCount={dueCount} />} />
          <Route path="/topic/:topicId" element={<TopicPage revision={revision} />} />
          <Route path="/revision" element={<RevisionPage revision={revision} />} />
          <Route path="/knowledge-map" element={<KnowledgeMapPage graphData={kg.graphData} />} />
          <Route path="/practice" element={<PracticePage questions={kg.questions} onAttempt={revision.recordQuestionAttempt} />} />
        </Routes>
      </main>

      {showValidator && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white">
                {kg.validation.isValid ? <ShieldCheck className="w-5 h-5 text-emerald-600" /> : <AlertTriangle className="w-5 h-5 text-amber-600" />}
                <span>Knowledge Graph Integrity Report</span>
              </div>
              <button onClick={() => setShowValidator(false)} className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"><X className="w-4 h-4" /></button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4 text-center">
              <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800"><div className="text-lg font-bold">{kg.validation.stats.chapters}</div><div className="text-[11px] text-slate-500">Modules</div></div>
              <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800"><div className="text-lg font-bold">{kg.validation.stats.topics}</div><div className="text-[11px] text-slate-500">Sections</div></div>
              <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800"><div className="text-lg font-bold">{kg.validation.stats.questions}</div><div className="text-[11px] text-slate-500">MCQs</div></div>
              <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800"><div className="text-lg font-bold">{kg.validation.stats.relationships}</div><div className="text-[11px] text-slate-500">Links</div></div>
            </div>
            <div className={`p-3.5 rounded-xl text-sm border ${kg.validation.isValid ? 'bg-emerald-50 dark:bg-emerald-500/10 border-emerald-200 text-emerald-900 dark:text-emerald-200' : 'bg-amber-50 dark:bg-amber-500/10 border-amber-200 text-amber-900 dark:text-amber-200'}`}>
              {kg.validation.isValid ? 'All module IDs, topic links, and prerequisite chains passed with zero errors.' : `${kg.validation.errors.length} errors, ${kg.validation.warnings.length} warnings.`}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
