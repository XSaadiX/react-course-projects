import { createContext, useContext, useReducer, useEffect } from "react";
import data from "../../data/questions.json";
import advanced from "../advanced";

const ROUNDS = {
  classic: data.questions,
  advanced,
  all: [...data.questions, ...advanced],
};

function savedHigh() {
  try {
    return Number(localStorage.getItem("quiz-highscore")) || 0;
  } catch (e) {
    return 0;
  }
}

const QuizContext = createContext();

const SECS_PER_QUESTION = 30;

const initialState = {
  questions: [],

  // 'loading', 'error', 'ready', 'active', 'finished'
  status: "loading",
  index: 0,
  answer: null,
  points: 0,
  highscore: 0,
  secondsRemaining: null,
  round: "classic",
  mistakes: [],
};

function reducer(state, action) {
  switch (action.type) {
    case "dataReceived":
      return {
        ...state,
        questions: action.payload,
        status: "ready",
      };
    case "dataFailed":
      return {
        ...state,
        status: "error",
      };
    case "setRound":
      return { ...state, round: action.payload, questions: ROUNDS[action.payload] };
    case "start":
      return {
        ...state,
        status: "active",
        mistakes: [],
        secondsRemaining: state.questions.length * SECS_PER_QUESTION,
      };
    case "newAnswer":
      const question = state.questions.at(state.index);

      return {
        ...state,
        answer: action.payload,
        points:
          action.payload === question.correctOption
            ? state.points + question.points
            : state.points,
        mistakes:
          action.payload === question.correctOption
            ? state.mistakes
            : [...state.mistakes, { q: question, picked: action.payload }],
      };
    case "nextQuestion":
      return { ...state, index: state.index + 1, answer: null };
    case "finish":
      return {
        ...state,
        status: "finished",
        highscore:
          state.points > state.highscore ? state.points : state.highscore,
      };
    case "restart":
      return {
        ...initialState,
        questions: state.questions,
        round: state.round,
        highscore: state.highscore,
        status: "ready",
      };

    case "tick":
      return {
        ...state,
        secondsRemaining: state.secondsRemaining - 1,
        status: state.secondsRemaining === 0 ? "finished" : state.status,
      };

    default:
      throw new Error("Action unkonwn");
  }
}

function QuizProvider({ children }) {
  const [
    { questions, status, index, answer, points, highscore, secondsRemaining, round, mistakes },
    dispatch,
  ] = useReducer(reducer, { ...initialState, highscore: savedHigh() });

  useEffect(() => {
    try {
      localStorage.setItem("quiz-highscore", String(highscore));
    } catch (e) {}
  }, [highscore]);

  const numQuestions = questions.length;
  const maxPossiblePoints = questions.reduce(
    (prev, cur) => prev + cur.points,
    0
  );

  useEffect(function () {
    const t = setTimeout(
      () => dispatch({ type: "dataReceived", payload: ROUNDS.classic }),
      300
    );
    return () => clearTimeout(t);
  }, []);

  return (
    <QuizContext.Provider
      value={{
        questions,
        status,
        index,
        answer,
        points,
        highscore,
        secondsRemaining,
        numQuestions,
        maxPossiblePoints,
        round,
        mistakes,

        dispatch,
      }}
    >
      {children}
    </QuizContext.Provider>
  );
}

function useQuiz() {
  const context = useContext(QuizContext);
  if (context === undefined)
    throw new Error("QuizContext was used outside of the QuizProvider");
  return context;
}

export { QuizProvider, useQuiz };
