/** Pure progress aggregations — kept JSX-free so node:test can import them. */

export interface QuizRecLike {
  choice: number;
  correct: boolean;
  at: string;
}

export interface QuizLike {
  id: string;
  topic: string;
}

export function topicStats(quiz: Record<string, QuizRecLike>, questions: QuizLike[]): Record<string, { correct: number; answered: number }> {
  const stats: Record<string, { correct: number; answered: number }> = {};
  for (const q of questions) {
    const rec = quiz[q.id];
    if (!rec) continue;
    const s = stats[q.topic] ?? { correct: 0, answered: 0 };
    s.answered += 1;
    if (rec.correct) s.correct += 1;
    stats[q.topic] = s;
  }
  return stats;
}
