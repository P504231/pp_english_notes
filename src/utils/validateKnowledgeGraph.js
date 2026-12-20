import { CHAPTERS, TOPICS, CHAPTER_MAP, TOPIC_MAP } from '../data/knowledgeRegistry';
import { TOPIC_RELATIONSHIPS } from '../data/topicRelationships';
import { QUESTIONS } from '../data/questionRelationships';

export function validateKnowledgeGraph() {
  const warnings = [];
  const errors = [];

  const seenChapters = new Set();
  CHAPTERS.forEach((c) => {
    if (seenChapters.has(c.id)) errors.push(`Duplicate Chapter ID: ${c.id}`);
    seenChapters.add(c.id);
  });

  const seenTopics = new Set();
  TOPICS.forEach((t) => {
    if (seenTopics.has(t.id)) errors.push(`Duplicate Topic ID: ${t.id}`);
    seenTopics.add(t.id);
    if (!CHAPTER_MAP[t.chapterId]) errors.push(`Topic "${t.id}" references missing Chapter "${t.chapterId}"`);
  });

  const seenQuestions = new Set();
  QUESTIONS.forEach((q) => {
    if (seenQuestions.has(q.id)) errors.push(`Duplicate Question ID: ${q.id}`);
    seenQuestions.add(q.id);
    if (!TOPIC_MAP[q.topicId]) errors.push(`Question "${q.id}" references missing Topic "${q.topicId}"`);
  });

  Object.entries(TOPIC_RELATIONSHIPS).forEach(([topicId, rel]) => {
    if (!TOPIC_MAP[topicId]) return errors.push(`Missing Topic ID in relationships: "${topicId}"`);
    ['prerequisites', 'related', 'advanced', 'confused'].forEach((group) => {
      (rel[group] || []).forEach((targetId) => {
        if (targetId === topicId) errors.push(`Self-reference in "${topicId}" (${group})`);
        else if (!TOPIC_MAP[targetId]) errors.push(`Broken ${group} ref in "${topicId}" -> "${targetId}"`);
      });
    });
    if (rel.nextLogical && !TOPIC_MAP[rel.nextLogical]) errors.push(`Broken nextLogical in "${topicId}"`);
  });

  const color = {};
  function detectCycle(id, path = []) {
    color[id] = 1;
    for (const p of TOPIC_RELATIONSHIPS[id]?.prerequisites || []) {
      if (color[p] === 1) warnings.push(`Circular prerequisite: ${[...path, id, p].join(' -> ')}`);
      else if (!color[p] && TOPIC_MAP[p]) detectCycle(p, [...path, id]);
    }
    color[id] = 2;
  }
  TOPICS.forEach((t) => { if (!color[t.id]) detectCycle(t.id); });

  return {
    isValid: errors.length === 0 && warnings.length === 0,
    errors,
    warnings,
    stats: {
      chapters: CHAPTERS.length,
      topics: TOPICS.length,
      questions: QUESTIONS.length,
      relationships: Object.values(TOPIC_RELATIONSHIPS).reduce(
        (acc, r) => acc + (r.prerequisites?.length || 0) + (r.related?.length || 0) + (r.advanced?.length || 0) + (r.confused?.length || 0),
        0
      ),
    },
  };
}
