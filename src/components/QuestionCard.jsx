import { useQuiz } from "../context/QuizContext";

export default function QuestionCard() {
  const { questions, current, answers, selectAnswer } = useQuiz();
  const q = questions[current];
  const selected = answers[current];

  return (
    <section className="bg-white rounded-xl shadow-md p-6">
      <div className="flex items-baseline justify-between mb-4">
        <h3 className="text-xl font-semibold">{q.question}</h3>
        <div className="text-sm text-slate-500">
          Question {current + 1} / {questions.length}
        </div>
      </div>

      <div className="grid gap-2">
        {q.options.map((opt, idx) => {
          const isSelected = selected === idx;
          return (
            <label
              key={idx}
              className={[
                "flex items-center gap-3 border rounded-lg p-3 cursor-pointer transition",
                isSelected
                  ? "border-sky-400 bg-sky-50"
                  : "border-slate-200 hover:bg-slate-50"
              ].join(" ")}
            >
              <input
                type="radio"
                name={`q-${current}`}
                checked={isSelected}
                onChange={() => selectAnswer(idx)}
                className="accent-sky-500"
              />
              <span className="text-slate-800">{opt}</span>
            </label>
          );
        })}
      </div>
    </section>
  );
}
