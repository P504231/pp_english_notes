import { useState, useEffect, useMemo, useCallback } from 'react';
import { generateRevisionCardsFromNotes, createCardFromQuestion } from '../utils/autoRevisionGenerator';
import { getLocalDateStr, createInitialCardState, scheduleNextReview, getCardStatus } from '../utils/revisionAlgorithm';
import { TOPIC_MAP, CHAPTER_MAP } from '../data/knowledgeRegistry';

const STORAGE_KEY = 'ssc_cgl_english_revision_v1';

function loadStore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function useRevisionStore() {
  const baseCards = useMemo(() => generateRevisionCardsFromNotes(), []);
  const [dayOffset, setDayOffset] = useState(0);
  const todayStr = useMemo(() => getLocalDateStr(new Date(), dayOffset), [dayOffset]);

  const [store, setStore] = useState(() => {
    const saved = loadStore();
    if (saved) return saved;
    const initToday = getLocalDateStr(new Date(), 0);
    const states = {};
    baseCards.forEach((c) => { states[c.id] = createInitialCardState(c.id, initToday); });
    return { cardStates: states, customCards: [], completedTopics: [], dailyActivity: {}, practiceStats: {} };
  });

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(store)); } catch {}
  }, [store]);

  const allCards = useMemo(() => [...baseCards, ...(store.customCards || [])], [baseCards, store.customCards]);

  const rateCard = useCallback((cardId, rating) => {
    setStore((prev) => {
      const current = prev.cardStates[cardId] || createInitialCardState(cardId, todayStr);
      const updated = scheduleNextReview(current, rating, todayStr);
      return {
        ...prev,
        cardStates: { ...prev.cardStates, [cardId]: updated },
        dailyActivity: { ...prev.dailyActivity, [todayStr]: (prev.dailyActivity[todayStr] || 0) + 1 },
      };
    });
  }, [todayStr]);

  const toggleBookmark = useCallback((cardId) => {
    setStore((prev) => {
      const current = prev.cardStates[cardId] || createInitialCardState(cardId, todayStr);
      return { ...prev, cardStates: { ...prev.cardStates, [cardId]: { ...current, bookmarked: !current.bookmarked } } };
    });
  }, [todayStr]);

  const markTopicCompleted = useCallback((topicId) => {
    setStore((prev) => prev.completedTopics.includes(topicId) ? prev : { ...prev, completedTopics: [...prev.completedTopics, topicId] });
  }, []);

  const recordQuestionAttempt = useCallback((questionObj, isCorrect) => {
    setStore((prev) => {
      const prevStat = prev.practiceStats[questionObj.id] || { attempts: 0, wrong: 0 };
      let nextCustomCards = prev.customCards || [];
      let nextCardStates = { ...prev.cardStates };

      if (!isCorrect) {
        const cardId = `rc-q-${questionObj.id}`;
        if (!nextCustomCards.some((c) => c.id === cardId)) {
          const topic = TOPIC_MAP[questionObj.topicId];
          const chapter = topic ? CHAPTER_MAP[topic.chapterId] : null;
          nextCustomCards = [...nextCustomCards, createCardFromQuestion(questionObj, topic, chapter)];
          nextCardStates[cardId] = { ...createInitialCardState(cardId, todayStr), difficulty: 'again', lapseCount: 1 };
        } else {
          const existing = nextCardStates[cardId] || createInitialCardState(cardId, todayStr);
          nextCardStates[cardId] = { ...existing, nextReviewAt: todayStr, difficulty: 'again', lapseCount: (existing.lapseCount || 0) + 1 };
        }
      }

      return {
        ...prev,
        customCards: nextCustomCards,
        cardStates: nextCardStates,
        practiceStats: { ...prev.practiceStats, [questionObj.id]: { attempts: prevStat.attempts + 1, wrong: prevStat.wrong + (isCorrect ? 0 : 1) } },
      };
    });
  }, [todayStr]);

  const resetProgress = useCallback(() => {
    const initToday = getLocalDateStr(new Date(), 0);
    const states = {};
    baseCards.forEach((c) => { states[c.id] = createInitialCardState(c.id, initToday); });
    setDayOffset(0);
    setStore({ cardStates: states, customCards: [], completedTopics: [], dailyActivity: {}, practiceStats: {} });
  }, [baseCards]);

  const derived = useMemo(() => {
    const dueToday = [], overdue = [], upcoming = [], difficult = [], repeatedlyForgotten = [], recentlyRevised = [];
    let totalReviews = 0, rememberedCorrectly = 0, revisedCardCount = 0;

    allCards.forEach((card) => {
      const st = store.cardStates[card.id] || createInitialCardState(card.id, todayStr);
      const status = getCardStatus(st, todayStr);
      const enriched = { ...card, state: st, status };
      if (status === 'overdue') overdue.push(enriched);
      else if (status === 'due') dueToday.push(enriched);
      else upcoming.push(enriched);
      if (st.difficulty === 'hard' || st.difficulty === 'again') difficult.push(enriched);
      if ((st.lapseCount || 0) >= 2) repeatedlyForgotten.push(enriched);
      if (st.lastReviewedAt) { revisedCardCount += 1; recentlyRevised.push(enriched); }
      (st.reviewHistory || []).forEach((h) => { totalReviews += 1; if (h.rating === 'good' || h.rating === 'easy') rememberedCorrectly += 1; });
    });

    recentlyRevised.sort((a, b) => (b.state.lastReviewedAt || '').localeCompare(a.state.lastReviewedAt || ''));

    let streak = 0;
    let cursor = todayStr;
    while ((store.dailyActivity[cursor] || 0) > 0) {
      streak += 1;
      cursor = getLocalDateStr(new Date(), dayOffset - streak);
    }

    const last7Days = [];
    for (let i = 6; i >= 0; i--) {
      const dStr = getLocalDateStr(new Date(), dayOffset - i);
      last7Days.push({ date: dStr, label: dStr.slice(5), count: store.dailyActivity[dStr] || 0 });
    }

    return {
      dueToday, overdue, upcoming, difficult, repeatedlyForgotten,
      recentlyRevised: recentlyRevised.slice(0, 8),
      totalReviews, rememberedCorrectly, revisedCardCount,
      completionPct: allCards.length > 0 ? Math.round((revisedCardCount / allCards.length) * 100) : 0,
      streak, last7Days,
    };
  }, [allCards, store.cardStates, store.dailyActivity, todayStr, dayOffset]);

  return {
    allCards, cardStates: store.cardStates, completedTopics: store.completedTopics, practiceStats: store.practiceStats,
    todayStr, dayOffset, advanceDay: () => setDayOffset((d) => d + 1), resetDay: () => setDayOffset(0),
    rateCard, toggleBookmark, markTopicCompleted, recordQuestionAttempt, resetProgress, ...derived,
  };
}
