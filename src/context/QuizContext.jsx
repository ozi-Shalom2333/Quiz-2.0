import { createContext, useContext, useEffect, useMemo, useState } from "react";
import baseQuestions from "../data/questions";
import { shuffleArray } from "../utils/shuffle";

const QuizContext = createContext();

export function QuizProvider({ children }) {
  // You can tweak total quiz time (seconds)
  const totalTime = 90;

  // Screens: "start" | "quiz" | "result"
  const [screen, setScreen] = useState("start");

  // We keep questions in state so we can replace with shuffled copies
  const [questions, setQuestions] = useState(baseQuestions);

  // Current question index
  const [current, setCurrent] = useState(0);

  // Answers: array of chosen option indices per question; null = unanswered
  const [answers, setAnswers] = useState(Array(baseQuestions.length).fill(null));

  // Timer state
  const [timeLeft, setTimeLeft] = useState(totalTime);

  // Shuffle both questions and their options, preserving correct answer
  function buildShuffledQuiz() {
    const shuffledQuestions = shuffleArray(baseQuestions).map((q) => {
      const pairs = q.options.map((text, idx) => ({
        text,
        isCorrect: idx === q.answer,
      }));
      const shuffledPairs = shuffleArray(pairs);
      const newAnswer = shuffledPairs.findIndex((p) => p.isCorrect);
      return {
        ...q,
        options: shuffledPairs.map((p) => p.text),
        answer: newAnswer,
      };
    });
    return shuffledQuestions;
  }

  // Start or restart the quiz
  function startQuiz() {
    const fresh = buildShuffledQuiz();
    setQuestions(fresh);
    setScreen("quiz");
    setCurrent(0);
    setAnswers(Array(fresh.length).fill(null));
    setTimeLeft(totalTime);
  }

  // Select an answer for the current question
  function selectAnswer(idx) {
    setAnswers((prev) => {
      const copy = [...prev];
      copy[current] = idx;
      return copy;
    });
  }

  // Navigation
  function nextQuestion() {
    setCurrent((c) => (c < questions.length - 1 ? c + 1 : c));
  }
  function prevQuestion() {
    setCurrent((c) => (c > 0 ? c - 1 : c));
  }

  // Submit the quiz explicitly
  function submitQuiz() {
    setScreen("result");
  }

  // Derived score
  const score = useMemo(() => {
    return answers.reduce(
      (acc, ans, i) => acc + (ans === questions[i]?.answer ? 1 : 0),
      0
    );
  }, [answers, questions]);

  // Timer effect: tick during "quiz", auto-submit on zero
  useEffect(() => {
    if (screen !== "quiz") return;
    if (timeLeft <= 0) {
      setScreen("result");
      return;
    }
    const id = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearInterval(id);
  }, [screen, timeLeft]);

  const value = {
    // state
    screen,
    questions,
    current,
    answers,
    timeLeft,
    totalTime,

    // computed
    score,

    // actions
    startQuiz,
    selectAnswer,
    nextQuestion,
    prevQuestion,
    submitQuiz,

    // helpers
    setScreen,
    setCurrent
  };

  return <QuizContext.Provider value={value}>{children}</QuizContext.Provider>;
}

export const useQuiz = () => useContext(QuizContext);
