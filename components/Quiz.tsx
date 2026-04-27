"use client";
import { useState } from "react";
import { saveQuiz } from "@/lib/progress";

export type QuizQuestion = {
  q: string;
  options: string[];
  answerIndex: number;
  explain?: string;
};

type Props = {
  moduleId: number;
  questions: QuizQuestion[];
};

export function Quiz({ moduleId, questions }: Props) {
  const [picks, setPicks] = useState<(number | null)[]>(questions.map(() => null));
  const [submitted, setSubmitted] = useState(false);

  const correct = picks.reduce<number>(
    (acc, p, i) => acc + (p === questions[i].answerIndex ? 1 : 0),
    0
  );
  const score = Math.round((correct / questions.length) * 100);

  function submit() {
    setSubmitted(true);
    saveQuiz(moduleId, score);
  }

  return (
    <section className="my-6 bg-(--color-card) border border-(--color-border) rounded-xl p-4">
      <h3 className="font-semibold mb-3">📝 이해도 체크</h3>
      <ol className="space-y-4">
        {questions.map((q, i) => (
          <li key={i}>
            <p className="mb-2 font-medium">
              {i + 1}. {q.q}
            </p>
            <div className="grid gap-2">
              {q.options.map((opt, j) => {
                const picked = picks[i] === j;
                const isAnswer = j === q.answerIndex;
                const cls = !submitted
                  ? picked
                    ? "border-(--color-accent) bg-(--color-accent)/10"
                    : "border-(--color-border)"
                  : isAnswer
                  ? "border-(--color-success) bg-(--color-success)/10"
                  : picked
                  ? "border-(--color-danger) bg-(--color-danger)/10"
                  : "border-(--color-border)";
                return (
                  <button
                    key={j}
                    onClick={() => {
                      if (submitted) return;
                      const next = [...picks];
                      next[i] = j;
                      setPicks(next);
                    }}
                    className={`text-left text-sm px-3 py-2 rounded-lg border ${cls}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
            {submitted && q.explain ? (
              <p className="text-xs text-(--color-muted) mt-2">💡 {q.explain}</p>
            ) : null}
          </li>
        ))}
      </ol>
      {!submitted ? (
        <button
          onClick={submit}
          disabled={picks.some((p) => p === null)}
          className="mt-4 w-full py-3 rounded-lg bg-(--color-accent) text-white disabled:opacity-40"
        >
          제출
        </button>
      ) : (
        <div className="mt-4 text-center">
          <div className="text-2xl font-bold">{score}점</div>
          <div className="text-sm text-(--color-muted)">
            {score >= 80 ? "✅ 모듈 통과!" : "80점 이상이 필요합니다. 다시 시도하려면 새로고침하세요."}
          </div>
        </div>
      )}
    </section>
  );
}
