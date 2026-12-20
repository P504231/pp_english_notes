import { TOPICS, CHAPTER_MAP } from '../data/knowledgeRegistry';

export function generateRevisionCardsFromNotes() {
  const cards = [];
  TOPICS.forEach((topic) => {
    const chapter = CHAPTER_MAP[topic.chapterId];
    (topic.facts || []).forEach((fact, idx) => {
      cards.push({
        id: `rc-${topic.id}-${idx + 1}`,
        topicId: topic.id,
        chapterId: topic.chapterId,
        chapterTitle: chapter ? chapter.title : '',
        topicTitle: topic.title,
        category: fact.type || 'Rule',
        front: fact.q,
        back: fact.a,
        route: `/topic/${topic.id}`,
        source: 'notes',
      });
    });
  });
  return cards;
}

export function createCardFromQuestion(questionObj, topicObj, chapterObj) {
  return {
    id: `rc-q-${questionObj.id}`,
    topicId: questionObj.topicId,
    chapterId: topicObj ? topicObj.chapterId : '',
    chapterTitle: chapterObj ? chapterObj.title : '',
    topicTitle: topicObj ? topicObj.title : questionObj.topicId,
    category: 'Missed MCQ',
    front: questionObj.question,
    back: `Correct Answer: ${questionObj.options[questionObj.correctIndex]}. ${questionObj.explanation}`,
    route: `/topic/${questionObj.topicId}`,
    source: 'practice',
  };
}
