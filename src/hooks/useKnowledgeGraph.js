import { useMemo } from 'react';
import { CHAPTERS, TOPICS, CHAPTER_MAP, TOPIC_MAP } from '../data/knowledgeRegistry';
import { TOPIC_RELATIONSHIPS } from '../data/topicRelationships';
import { QUESTIONS } from '../data/questionRelationships';
import { validateKnowledgeGraph } from '../utils/validateKnowledgeGraph';

export function useKnowledgeGraph() {
  const validation = useMemo(() => validateKnowledgeGraph(), []);

  const graphData = useMemo(() => {
    const nodes = [];
    const edges = [];
    const centerX = 560;
    const centerY = 380;
    const chapterRadius = 240;

    CHAPTERS.forEach((ch, idx) => {
      const angle = (idx / CHAPTERS.length) * Math.PI * 2 - Math.PI / 2;
      const cx = centerX + Math.cos(angle) * chapterRadius;
      const cy = centerY + Math.sin(angle) * chapterRadius;

      nodes.push({ id: ch.id, label: `Mod ${ch.number}: ${ch.title}`, shortLabel: `M${ch.number}`, type: 'chapter', color: ch.color, x: cx, y: cy, data: ch });

      const chTopics = TOPICS.filter((t) => t.chapterId === ch.id);
      chTopics.forEach((topic, tIdx) => {
        const spread = (tIdx - (chTopics.length - 1) / 2) * 0.25;
        const topicAngle = angle + spread;
        const topicRadius = chapterRadius + 115 + (tIdx % 2) * 26;
        nodes.push({
          id: topic.id,
          label: topic.title,
          shortLabel: topic.title.length > 22 ? topic.title.slice(0, 20) + '…' : topic.title,
          type: 'topic',
          color: ch.color,
          chapterId: ch.id,
          x: centerX + Math.cos(topicAngle) * topicRadius,
          y: centerY + Math.sin(topicAngle) * topicRadius,
          data: topic,
        });
        edges.push({ id: `e-ch-${ch.id}-${topic.id}`, source: ch.id, target: topic.id, kind: 'contains' });
      });
    });

    Object.entries(TOPIC_RELATIONSHIPS).forEach(([src, rel]) => {
      (rel.prerequisites || []).forEach((tgt) => edges.push({ id: `e-pre-${src}-${tgt}`, source: tgt, target: src, kind: 'prerequisite' }));
      (rel.related || []).forEach((tgt) => edges.push({ id: `e-rel-${src}-${tgt}`, source: src, target: tgt, kind: 'related' }));
    });

    return { nodes, edges };
  }, []);

  return { chapters: CHAPTERS, topics: TOPICS, chapterMap: CHAPTER_MAP, topicMap: TOPIC_MAP, questions: QUESTIONS, relationships: TOPIC_RELATIONSHIPS, graphData, validation };
}
