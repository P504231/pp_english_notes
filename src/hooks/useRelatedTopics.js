import { useMemo } from 'react';
import { TOPIC_MAP } from '../data/knowledgeRegistry';
import { TOPIC_RELATIONSHIPS } from '../data/topicRelationships';
import { QUESTIONS } from '../data/questionRelationships';
import { getBacklinksForTopic } from '../utils/backlinks';
import { getPrerequisiteChain, getDependentTopics } from '../utils/dependencyResolver';

export function useRelatedTopics(topicId) {
  return useMemo(() => {
    const rel = TOPIC_RELATIONSHIPS[topicId] || {};
    const mapIds = (arr = []) => arr.map((id) => TOPIC_MAP[id]).filter(Boolean);
    return {
      prerequisites: mapIds(rel.prerequisites),
      related: mapIds(rel.related),
      advanced: mapIds(rel.advanced),
      confused: mapIds(rel.confused),
      nextLogical: rel.nextLogical ? TOPIC_MAP[rel.nextLogical] : null,
      backlinks: getBacklinksForTopic(topicId),
      dependencyChain: getPrerequisiteChain(topicId),
      dependents: getDependentTopics(topicId),
      questions: QUESTIONS.filter((q) => q.topicId === topicId),
    };
  }, [topicId]);
}
