// src/components/ResultScreen.jsx
import { RotateCcw } from "lucide-react";
import { Trophy } from 'lucide-react';
import { useQuiz } from "../context/QuizContext";

export default function ResultScreen() {
  const { score, questions, answers, startQuiz } = useQuiz();
  const total = questions.length;
  const percent = Math.round((score / total) * 100);

  return (
    <section className="bg-white rounded-xl shadow-md p-6 space-y-6">
      <header className="flex items-center justify-between">
        <div>
          <h3 className="text-2xl font-semibold flex items-center gap-3">Quiz Complete  <Trophy fill="yellow"/></h3>
          <p className="text-slate-600 mt-1">
            Score: <span className="font-bold text-slate-900">{score}</span> / {total} ({percent}%)
          </p>
        </div>
        <button
          onClick={startQuiz}
          className="inline-flex items-center gap-2 bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 rounded-md transition"
        >
          <RotateCcw size={18} /> Retake
        </button>
      </header>

      <hr />

      <div className="grid gap-4">
        {questions.map((q, i) => {
          const userIdx = answers[i];
          const correctIdx = q.answer;
          const isCorrect = userIdx === correctIdx;

          return (
            <div
              key={`result-${i}`}
              className="border rounded-lg p-4 bg-slate-50"
            >
              <div className="font-medium">{i + 1}. {q.question}</div>

              <div className="mt-2 space-y-1 text-sm">
                <div
                  className={`${
                    isCorrect ? "text-green-600" : "text-red-600"
                  }`}
                >
                  Your answer:{" "}
                  {userIdx != null ? q.options[userIdx] : "No answer"}
                </div>

                {!isCorrect && (
                  <div className="text-green-600">
                    Correct answer: {q.options[correctIdx]}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
