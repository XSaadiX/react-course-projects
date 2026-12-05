import { useQuiz } from "../contexts/QuizContext";

function FinishScreen() {
  const { points, maxPossiblePoints, highscore, dispatch, mistakes } = useQuiz();

  const percentage = (points / maxPossiblePoints) * 100;

  let emoji;
  if (percentage === 100) emoji = "🥇";
  if (percentage >= 80 && percentage < 100) emoji = "🎉";
  if (percentage >= 50 && percentage < 80) emoji = "🙃";
  if (percentage >= 0 && percentage < 50) emoji = "🤨";
  if (percentage === 0) emoji = "🤦‍♂️";

  return (
    <>
      <p className="result">
        <span>{emoji}</span> You scored <strong>{points}</strong> out of{" "}
        {maxPossiblePoints} ({Math.ceil(percentage)}%)
      </p>
      <p className="highscore">(Highscore: {highscore} points)</p>
      {mistakes.length > 0 && (
        <div className="review">
          <h4>Review your {mistakes.length} wrong {mistakes.length === 1 ? "answer" : "answers"}</h4>
          <ul>
            {mistakes.map(({ q, picked }, i) => (
              <li key={i}>
                <p>{q.question}</p>
                <p>
                  <span className="bad">{picked === null ? "No answer" : q.options[picked]}</span>
                  {" → "}
                  <span className="good">{q.options[q.correctOption]}</span>
                </p>
              </li>
            ))}
          </ul>
        </div>
      )}
      <button
        className="btn btn-ui"
        onClick={() => dispatch({ type: "restart" })}
      >
        Restart quiz
      </button>
    </>
  );
}

export default FinishScreen;
