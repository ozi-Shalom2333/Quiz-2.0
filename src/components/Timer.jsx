import { Clock } from "lucide-react";
import { useQuiz } from "../context/QuizContext";

export default function Timer() {
  const { timeLeft, totalTime } = useQuiz();
  const minutes = Math.floor(timeLeft / 60);
  const seconds = (timeLeft % 60).toString().padStart(2, "0");
  const pct = Math.max(0, Math.min(100, Math.round((timeLeft / totalTime) * 100)));

  return (
    <div className="flex items-center gap-3">
      <div className="flex items-center gap-1 text-slate-700">
        <Clock size={18} />
        <span className="font-medium tabular-nums">{minutes}:{seconds}</span>
      </div>
      <div className="w-32 h-2 bg-slate-200 rounded-full overflow-hidden">
        <div
          className="h-2 bg-gradient-to-r from-emerald-500 to-sky-500"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
