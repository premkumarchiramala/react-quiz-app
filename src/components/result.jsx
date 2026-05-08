import "../styles/result.css";

function Result({ score, total, restartQuiz }) {
  return (
    <div className="result-box">
      <h2>Quiz Completed</h2>
      <h3>
        Your Score: {score}/{total}
      </h3>

      <button onClick={restartQuiz}>
        Restart Quiz
      </button>
    </div>
  );
}

export default Result;