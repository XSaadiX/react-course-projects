import { useQuiz } from "../contexts/QuizContext";

const ROUNDS = [
  ["classic", "Classic", "Jonas's 15 questions"],
  ["advanced", "Advanced", "7 questions by Saadi, Parts 3–5"],
  ["all", "Everything", "All 22, back to back"],
];

function StartScreen() {
  const { numQuestions, dispatch, round, highscore } = useQuiz();

  return (
    <div className="start">
      <h2>Welcome to The React Quiz!</h2>
      <div className="rounds">
        {ROUNDS.map(([v, l, d]) => (
          <button
            key={v}
            className={`round ${round === v ? "on" : ""}`}
            onClick={() => dispatch({ type: "setRound", payload: v })}
          >
            <b>{l}</b>
            <span>{d}</span>
          </button>
        ))}
      </div>
      <h3>
        {numQuestions} questions to test your React mastery
        {highscore > 0 && ` · best score ${highscore}`}
      </h3>
      <button
        className="btn btn-ui"
        onClick={() => dispatch({ type: "start" })}
      >
        Let's start
      </button>
    </div>
  );
}

export default StartScreen;
