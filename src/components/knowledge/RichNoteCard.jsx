import React from 'react';
import { Lightbulb, XCircle, CheckCircle2, ArrowRight } from 'lucide-react';
import { renderLinkedText } from '../../utils/linkResolver';

export default function RichNoteCard({ section, topicId, accentColor }) {
  return (
    <article className="bg-white dark:bg-slate-900/90 rounded-2xl border border-slate-200/90 dark:border-slate-800 p-6 shadow-sm transition-colors">
      <div className="flex items-center gap-2.5 mb-3">
        <span className="w-1.5 h-6 rounded-full shrink-0" style={{ backgroundColor: accentColor || '#4f46e5' }} />
        <h2 className="text-lg font-extrabold text-slate-900 dark:text-white tracking-tight">
          {section.heading}
        </h2>
      </div>

      {section.lead && (
        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
          {renderLinkedText(section.lead, topicId)}
        </p>
      )}

      {section.points && section.points.length > 0 && (
        <div className="space-y-2.5 mb-4">
          {section.points.map((pt, idx) => (
            <div key={idx} className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50/90 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/60">
              <span className="mt-1.5 w-2 h-2 rounded-full bg-indigo-500 dark:bg-indigo-400 shrink-0" />
              <div className="text-[14.5px] leading-relaxed text-slate-700 dark:text-slate-200">
                <span className="font-bold text-slate-900 dark:text-white mr-1.5">{pt.label}:</span>
                <span>{renderLinkedText(pt.text, topicId)}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {section.table && (
        <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700/80 mb-4">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-slate-100/90 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
                {section.table.headers.map((h, i) => (
                  <th key={i} className="px-4 py-2.5 text-xs font-bold uppercase tracking-wider border-b border-slate-200 dark:border-slate-700">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {section.table.rows.map((row, rIdx) => (
                <tr key={rIdx} className="bg-white dark:bg-slate-900/50 hover:bg-indigo-50/40 dark:hover:bg-indigo-950/30">
                  {row.map((cell, cIdx) => (
                    <td key={cIdx} className={`px-4 py-2.5 align-top leading-relaxed ${cIdx === 0 ? 'font-bold text-indigo-700 dark:text-indigo-300' : 'text-slate-700 dark:text-slate-300'}`}>
                      {renderLinkedText(cell, topicId)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {section.examples && section.examples.length > 0 && (
        <div className="space-y-2 mb-4">
          {section.examples.map((ex, i) => (
            <div key={i} className="grid grid-cols-1 sm:grid-cols-2 gap-2 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/70 text-sm">
              <div className="flex items-start gap-2 text-rose-700 dark:text-rose-300">
                <XCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span className="line-through decoration-rose-400/70">{ex.wrong}</span>
              </div>
              <div className="flex items-start gap-2 text-emerald-700 dark:text-emerald-300 font-semibold">
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{ex.right}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {section.callout && (
        <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-amber-50/90 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/30 text-amber-950 dark:text-amber-200 text-sm leading-relaxed">
          <Lightbulb className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
          <div>{renderLinkedText(section.callout, topicId)}</div>
        </div>
      )}
    </article>
  );
}
