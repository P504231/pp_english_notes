export const REVISION_INTERVALS = [1, 3, 7, 15, 30];

export function getLocalDateStr(date = new Date(), dayOffset = 0) {
  const d = new Date(date.getFullYear(), date.getMonth(), date.getDate() + dayOffset);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function addDaysToDateStr(dateStr, days) {
  const [y, m, d] = dateStr.split('-').map(Number);
  return getLocalDateStr(new Date(y, m - 1, d + days));
}

export function diffDays(dateStrA, dateStrB) {
  const [y1, m1, d1] = dateStrA.split('-').map(Number);
  const [y2, m2, d2] = dateStrB.split('-').map(Number);
  return Math.round((Date.UTC(y2, m2 - 1, d2) - Date.UTC(y1, m1 - 1, d1)) / (1000 * 60 * 60 * 24));
}

export function createInitialCardState(cardId, todayStr) {
  return {
    cardId,
    lastReviewedAt: null,
    nextReviewAt: todayStr,
    interval: 0,
    repetitions: 0,
    difficulty: 'new',
    lapseCount: 0,
    bookmarked: false,
    reviewHistory: [],
  };
}

export function scheduleNextReview(prevState, rating, todayStr) {
  const state = prevState || createInitialCardState('unknown', todayStr);
  const currentStepIdx = REVISION_INTERVALS.findIndex((d) => d >= (state.interval || 0));

  let nextInterval = 1;
  let nextRepetitions = state.repetitions;
  let nextLapseCount = state.lapseCount || 0;

  if (rating === 'again') {
    nextInterval = 1;
    nextRepetitions = 0;
    nextLapseCount += 1;
  } else if (rating === 'hard') {
    nextInterval = 2;
    nextRepetitions = Math.max(1, state.repetitions);
  } else if (rating === 'good') {
    nextInterval = state.repetitions === 0
      ? REVISION_INTERVALS[0]
      : REVISION_INTERVALS[currentStepIdx === -1 ? REVISION_INTERVALS.length - 1 : Math.min(currentStepIdx + 1, REVISION_INTERVALS.length - 1)];
    nextRepetitions = state.repetitions + 1;
  } else if (rating === 'easy') {
    nextInterval = state.repetitions === 0
      ? REVISION_INTERVALS[2]
      : REVISION_INTERVALS[currentStepIdx === -1 ? REVISION_INTERVALS.length - 1 : Math.min(currentStepIdx + 2, REVISION_INTERVALS.length - 1)];
    nextRepetitions = state.repetitions + 2;
  }

  return {
    ...state,
    lastReviewedAt: todayStr,
    nextReviewAt: addDaysToDateStr(todayStr, nextInterval),
    interval: nextInterval,
    repetitions: nextRepetitions,
    difficulty: rating,
    lapseCount: nextLapseCount,
    reviewHistory: [...state.reviewHistory, { reviewedAt: todayStr, rating, intervalAssigned: nextInterval }],
  };
}

export function getCardStatus(cardState, todayStr) {
  if (!cardState || !cardState.nextReviewAt) return 'due';
  const delta = diffDays(todayStr, cardState.nextReviewAt);
  if (delta < 0) return 'overdue';
  if (delta === 0) return 'due';
  return 'upcoming';
}
