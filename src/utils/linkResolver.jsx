import React from 'react';
import { Link } from 'react-router-dom';
import { TOPICS } from '../data/knowledgeRegistry';

const TERM_ENTRIES = [];
TOPICS.forEach((topic) => {
  [topic.title, ...(topic.aliases || [])].forEach((term) => {
    if (term && term.length >= 4) {
      TERM_ENTRIES.push({ term, topicId: topic.id, topicTitle: topic.title });
    }
  });
});
TERM_ENTRIES.sort((a, b) => b.term.length - a.term.length);

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

const COMBINED_REGEX = new RegExp(
  `\\b(${TERM_ENTRIES.map((e) => escapeRegex(e.term)).join('|')})\\b`,
  'gi'
);

const TERM_LOOKUP = new Map();
TERM_ENTRIES.forEach((entry) => {
  const key = entry.term.toLowerCase();
  if (!TERM_LOOKUP.has(key)) TERM_LOOKUP.set(key, entry);
});

export function renderLinkedText(text, currentTopicId) {
  if (!text) return null;
  const linkedTopicIds = new Set();
  const nodes = [];
  let lastIndex = 0;

  for (const match of text.matchAll(COMBINED_REGEX)) {
    const matchedText = match[0];
    const startIdx = match.index;
    const entry = TERM_LOOKUP.get(matchedText.toLowerCase());
    if (!entry || entry.topicId === currentTopicId || linkedTopicIds.has(entry.topicId)) continue;

    if (startIdx > lastIndex) nodes.push(text.slice(lastIndex, startIdx));
    linkedTopicIds.add(entry.topicId);
    nodes.push(
      <Link
        key={`${entry.topicId}-${startIdx}`}
        to={`/topic/${entry.topicId}`}
        className="concept-link"
        title={`Go to: ${entry.topicTitle}`}
      >
        {matchedText}
      </Link>
    );
    lastIndex = startIdx + matchedText.length;
  }

  if (lastIndex < text.length) nodes.push(text.slice(lastIndex));
  return nodes;
}
