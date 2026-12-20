import { TOPIC_RELATIONSHIPS } from '../data/topicRelationships';
import { TOPIC_MAP } from '../data/knowledgeRegistry';

export function getPrerequisiteChain(topicId) {
  const visited = new Set();
  const chain = [];
  function dfs(id) {
    if (visited.has(id) || !TOPIC_MAP[id]) return;
    visited.add(id);
    (TOPIC_RELATIONSHIPS[id]?.prerequisites || []).forEach((pId) => {
      if (!visited.has(pId)) dfs(pId);
    });
    chain.push(TOPIC_MAP[id]);
  }
  dfs(topicId);
  return chain;
}

export function getDependentTopics(topicId) {
  return Object.entries(TOPIC_RELATIONSHIPS)
    .filter(([, rel]) => (rel.prerequisites || []).includes(topicId))
    .map(([id]) => TOPIC_MAP[id])
    .filter(Boolean);
}
