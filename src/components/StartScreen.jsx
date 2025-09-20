import { Play } from "lucide-react";
import { useQuiz } from "../context/QuizContext";

export default function StartScreen() {
  const { startQuiz, questions, totalTime } = useQuiz();

  return (
    <section className="bg-white rounded-xl shadow-md p-6 text-center">
      <h2 className="text-3xl font-semibold">Biology Quiz</h2>
      <p className="text-slate-600 mt-2">
        {questions.length} questions • {totalTime}s timer
      </p>
      <p className="text-slate-500 text-sm mt-1">
        Questions and options are reshuffled every time you start.
      </p>
      <button
        onClick={startQuiz}
        className="mt-5 inline-flex items-center gap-2 bg-gradient-to-r from-emerald-500 to-sky-500 text-white font-medium px-5 py-2.5 rounded-lg shadow hover:opacity-95 transition"
      >
        <Play size={18} /> Start Quiz
      </button>
    </section>
  );
}
