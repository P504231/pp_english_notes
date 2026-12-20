import { TOPIC_RELATIONSHIPS } from '../data/topicRelationships';
import { TOPIC_MAP } from '../data/knowledgeRegistry';

export function computeAllBacklinks() {
  const backlinks = {};
  Object.keys(TOPIC_MAP).forEach((id) => { backlinks[id] = []; });
  Object.entries(TOPIC_RELATIONSHIPS).forEach(([sourceId, rel]) => {
    const targets = new Set([
      ...(rel.prerequisites || []),
      ...(rel.related || []),
      ...(rel.advanced || []),
      ...(rel.confused || []),
    ]);
    if (rel.nextLogical) targets.add(rel.nextLogical);
    targets.forEach((targetId) => {
      if (targetId !== sourceId && backlinks[targetId]) {
        backlinks[targetId].push(sourceId);
      }
    });
  });
  return backlinks;
}

const CACHED_BACKLINKS = computeAllBacklinks();

export function getBacklinksForTopic(topicId) {
  return (CACHED_BACKLINKS[topicId] || []).map((id) => TOPIC_MAP[id]).filter(Boolean);
}
