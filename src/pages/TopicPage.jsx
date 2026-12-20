import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Sparkles } from 'lucide-react';
import { TOPIC_MAP, CHAPTER_MAP } from '../data/knowledgeRegistry';
import { useRelatedTopics } from '../hooks/useRelatedTopics';
import RichNoteCard from '../components/knowledge/RichNoteCard';
import TopicDependencies from '../components/knowledge/TopicDependencies';
import RelatedTopics from '../components/knowledge/RelatedTopics';
import Backlinks from '../components/knowledge/Backlinks';
import SmartRecommendations from '../components/knowledge/SmartRecommendations';

export default function TopicPage({ revision }) {
  const { topicId } = useParams();
  const topic = TOPIC_MAP[topicId];
  const rel = useRelatedTopics(topicId);

  if (!topic) {
    return (
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-10 text-center">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">Topic Not Found</h2>
        <Link to="/" className="text-indigo-600 dark:text-indigo-400 font-semibold text-sm mt-3 inline-block">← Return to Grammar Hub</Link>
      </div>
    );
  }

  const chapter = CHAPTER_MAP[topic.chapterId];
  const isCompleted = revision.completedTopics.includes(topic.id);
  const dueCardsForTopic = [...revision.overdue, ...revision.dueToday].filter((c) => c.topicId === topic.id);
  const strugglingPrereqs = revision.difficult.some((c) => c.topicId === topic.id) ? rel.prerequisites : [];

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <Link to="/" className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 dark:text-slate-400 hover:text-indigo-700"><ArrowLeft className="w-4 h-4" /><span>Back to Grammar Hub</span></Link>
        <button onClick={() => revision.markTopicCompleted(topic.id)} className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold ${isCompleted ? 'bg-emerald-100 dark:bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 border border-emerald-200' : 'bg-indigo-600 hover:bg-indigo-700 text-white'}`}>
          <CheckCircle2 className="w-4 h-4" /><span>{isCompleted ? 'Completed' : 'Mark Topic Read'}</span>
        </button>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 mb-6 shadow-sm">
        <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-bold text-white mb-2.5" style={{ backgroundColor: chapter?.color || '#4f46e5' }}>Module {chapter?.number}: {chapter?.title}</span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">{topic.title}</h1>
        <p className="text-slate-600 dark:text-slate-400 text-sm mt-2">{topic.summary}</p>
      </div>

      <TopicDependencies chain={rel.dependencyChain} currentTopicId={topic.id} completedTopics={revision.completedTopics} />

      <div className="space-y-5">
        {(topic.content || []).map((sec, idx) => (
          <RichNoteCard key={idx} section={sec} topicId={topic.id} accentColor={chapter?.color} />
        ))}
      </div>

      {topic.facts && topic.facts.length > 0 && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-indigo-200 dark:border-indigo-500/30 p-6 mt-6">
          <div className="flex items-center gap-2 text-sm font-bold text-indigo-900 dark:text-indigo-300 mb-4"><Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400" /><span>Auto-Extracted Revision Cards ({topic.facts.length})</span></div>
          <div className="space-y-3">
            {topic.facts.map((f, i) => (
              <div key={i} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700/70">
                <span className="text-[11px] font-bold uppercase text-indigo-700 dark:text-indigo-300">{f.type}</span>
                <div className="font-semibold text-slate-900 dark:text-white text-sm mt-0.5">{f.q}</div>
                <div className="text-sm text-slate-700 dark:text-slate-300 mt-1.5">{f.a}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      <SmartRecommendations nextLogical={rel.nextLogical} prerequisites={rel.prerequisites} completedTopics={revision.completedTopics} dueCardsForTopic={dueCardsForTopic} strugglingPrereqs={strugglingPrereqs} />
      <RelatedTopics prerequisites={rel.prerequisites} related={rel.related} advanced={rel.advanced} confused={rel.confused} questions={rel.questions} />
      <Backlinks backlinks={rel.backlinks} />
    </div>
  );
}
