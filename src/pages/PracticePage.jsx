import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, XCircle, ExternalLink, Brain } from 'lucide-react';
import { TOPIC_MAP } from '../data/knowledgeRegistry';

export default function PracticePage({ questions, onAttempt }) {
  const [selectedTopic, setSelectedTopic] = useState('all');
  const [answers, setAnswers] = useState({});
  const visibleQuestions = selectedTopic === 'all' ? questions : questions.filter((q) => q.topicId === selectedTopic);

  const handleSelect = (q, idx) => {
    if (answers[q.id] !== undefined) return;
    setAnswers((prev) => ({ ...prev, [q.id]: idx }));
    onAttempt(q, idx === q.correctIndex);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">Grammar Practice Bank</h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">Missed MCQs are <strong>automatically scheduled as revision cards</strong>.</p>
        </div>
        <select value={selectedTopic} onChange={(e) => setSelectedTopic(e.target.value)} className="px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-sm text-slate-700 dark:text-slate-200">
          <option value="all">All Modules ({questions.length} MCQs)</option>
          {Object.values(TOPIC_MAP).map((t) => (<option key={t.id} value={t.id}>{t.title}</option>))}
        </select>
      </div>
      <div className="space-y-4">
        {visibleQuestions.map((q, qIdx) => {
          const picked = answers[q.id];
          const answered = picked !== undefined;
          const isCorrect = picked === q.correctIndex;
          return (
            <div key={q.id} className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-indigo-700 dark:text-indigo-300">Q{qIdx + 1} • {TOPIC_MAP[q.topicId]?.title}</span>
                <Link to={`/topic/${q.topicId}`} className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-indigo-600"><span>Rule</span><ExternalLink className="w-3.5 h-3.5" /></Link>
              </div>
              <h3 className="font-bold text-slate-900 dark:text-white text-base mb-4">{q.question}</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {q.options.map((opt, idx) => {
                  let cls = 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 hover:bg-indigo-50 text-slate-800 dark:text-slate-200';
                  if (answered) {
                    if (idx === q.correctIndex) cls = 'border-emerald-400 bg-emerald-50 dark:bg-emerald-500/15 text-emerald-900 dark:text-emerald-200 font-semibold';
                    else if (idx === picked) cls = 'border-rose-400 bg-rose-50 dark:bg-rose-500/15 text-rose-900 dark:text-rose-200 font-semibold';
                    else cls = 'border-slate-100 dark:border-slate-800 text-slate-400';
                  }
                  return (
                    <button key={idx} disabled={answered} onClick={() => handleSelect(q, idx)} className={`text-left px-4 py-2.5 rounded-xl border text-sm ${cls}`}>
                      <span className="font-mono text-xs mr-2 opacity-70">{String.fromCharCode(65 + idx)}.</span>{opt}
                    </button>
                  );
                })}
              </div>
              {answered && (
                <div className={`mt-4 p-3.5 rounded-xl text-sm border ${isCorrect ? 'bg-emerald-50 dark:bg-emerald-500/10 border-emerald-200 text-emerald-900 dark:text-emerald-200' : 'bg-rose-50 dark:bg-rose-500/10 border-rose-200 text-rose-900 dark:text-rose-200'}`}>
                  <div className="flex items-center gap-1.5 font-bold mb-1">
                    {isCorrect ? <><CheckCircle2 className="w-4 h-4" /><span>Correct!</span></> : <><XCircle className="w-4 h-4" /><span>Added to Revision Queue!</span><Link to="/revision" className="ml-auto inline-flex items-center gap-1 text-xs underline"><Brain className="w-3.5 h-3.5" />Revise</Link></>}
                  </div>
                  <p className="text-xs opacity-90">{q.explanation}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
