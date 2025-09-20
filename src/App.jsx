import { QuizProvider, useQuiz } from "./context/QuizContext";
import StartScreen from "./components/StartScreen";
import QuestionCard from "./components/QuestionCard";
import Controls from "./components/Controls";
import ResultScreen from "./components/ResultScreen";
import Timer from "./components/Timer";
import { FlaskConical } from "lucide-react";

function Shell() {
  const { screen } = useQuiz();

  return (
    <div className="min-h-screen">
      <header className="max-w-4xl mx-auto px-4 pt-8 pb-6 flex items-center gap-3">
        <div className="p-2 rounded-xl bg-gradient-to-br from-emerald-500 to-sky-500 text-white shadow">
          <FlaskConical size={22} />
        </div>
        <div>
          <h1 className="text-xl font-bold">BioQuiz</h1>
          <p className="text-sm text-slate-500">Modern Biology Quiz with Timer</p>
        </div>
        <div className="ml-auto">{screen === "quiz" && <Timer />}</div>
      </header>

      <main className="max-w-4xl mx-auto px-4 pb-10">
        {screen === "start" && <StartScreen />}
        {screen === "quiz" && (
          <div className="grid gap-4">
            <QuestionCard />
            <Controls />
          </div>
        )}
        {screen === "result" && <ResultScreen />}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <QuizProvider>
      <Shell />
    </QuizProvider>
  );
}
