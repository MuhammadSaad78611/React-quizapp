import React, { useEffect, useState } from "react";
import "./App.css";
function App() {
  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [marks, setMarks] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);

  function fetchQuizData() {
    fetch("https://the-trivia-api.com/v2/questions")
      .then((res) => res.json())
      .then((data) => {
        const formatted = data.map((item) => {
          const allOptions = [...item.incorrectAnswers, item.correctAnswer].sort(
            () => Math.random() - 0.5
          );
          return {
            questionText: item.question.text,
            options: allOptions,
            correct: item.correctAnswer,
          };
        });
        setQuestions(formatted);
      })
      .catch((err) => console.log(err));
  }

  useEffect(() => {
    fetchQuizData();
  }, []);

  function handleNextClick() {
    if (selectedAnswer) {
      if (selectedAnswer === questions[currentQuestion].correct) {
        setMarks(marks + 1);
      }

      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer("");
      } else {
        setIsCompleted(true);
      }
    } else {
      alert("Please select an option before going next!");
    }
  }

  if (!questions.length) {
    return (
      <div className="quiz-box loader">
        <h1>Quiz App</h1>
        <img
          src="https://static.wixstatic.com/media/68315b_30dbad1140034a3da3c59278654e1655~mv2.gif"
          width="50px"
          alt="loading..."
        />
      </div>
    );
  }

  if (isCompleted) {
    return (
      <div className="quiz-box result">
        <h1>Quiz Finished!</h1>
        <h2>
          Your Score: {marks} / {questions.length}
        </h2>
      </div>
    );
  }

  return (
    <div className="quiz-box">
      <h1>Quiz App</h1>
      <div>
        <h3>{questions[currentQuestion].questionText}</h3>
        <ul>
          {questions[currentQuestion].options.map((opt, idx) => (
            <li key={idx}>
              <label>
                <input
                  type="radio"
                  name="option"
                  value={opt}
                  checked={selectedAnswer === opt}
                  onChange={(e) => setSelectedAnswer(e.target.value)}
                />
                {opt}
              </label>
            </li>
          ))}
        </ul>
        <button onClick={handleNextClick}>Next Question</button>
      </div>
    </div>
  );
}

export default App;
