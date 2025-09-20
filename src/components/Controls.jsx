import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { useQuiz } from "../context/QuizContext";

export default function Controls() {
  const {
    current,
    questions,
    prevQuestion,
    nextQuestion,
    submitQuiz,
    answers
  } = useQuiz();

  const isFirst = current === 0;
  const isLast = current === questions.length - 1;
  const answered = answers[current] != null;

  return (
    <section className="bg-white rounded-xl shadow-md p-4 flex flex-wrap items-center justify-between gap-3">
      <div className="text-sm text-slate-500">
        {answered ? "Answer selected. You can change it anytime." : "Select an answer to continue."}
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={prevQuestion}
          disabled={isFirst}
          className="inline-flex items-center gap-1 px-3 py-2 border rounded-md text-slate-700 hover:bg-slate-50 disabled:opacity-40"
        >
          <ArrowLeft size={16} /> Prev
        </button>

        {!isLast ? (
          <button
            onClick={nextQuestion}
            disabled={!answered}
            className="inline-flex items-center gap-1 px-3 py-2 rounded-md text-white bg-sky-600 hover:bg-sky-700 disabled:opacity-40"
          >
            Next <ArrowRight size={16} />
          </button>
        ) : (
          <button
            onClick={submitQuiz}
            disabled={!answered}
            className="inline-flex items-center gap-1 px-3 py-2 rounded-md text-white bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40"
          >
            Submit <Check size={16} />
          </button>
        )}
      </div>
    </section>
  );
}
