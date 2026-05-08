import "../styles/question.css";

function Question({ data, handleAnswer, questionNumber }) {
  return (
    <div className="question-box">
      <h2>Question {questionNumber}</h2>
      <h3>{data.question}</h3>

      <div className="options">
        {data.options.map((option, index) => (
          <button
            key={index}
            onClick={() => handleAnswer(option)}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Question;