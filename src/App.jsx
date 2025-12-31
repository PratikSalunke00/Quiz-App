import { useState } from "react";
import "./App.css";
import questions from "./data";
import { ArrowRight } from "lucide-react";
import toast, { Toaster } from "react-hot-toast";

const startIndex = 0;
const endIndex = questions.length - 10;
const randomIndex =
  Math.floor(Math.random() * (endIndex - startIndex + 1)) + startIndex;

const questionSet = questions.slice(randomIndex, randomIndex + 10);

function App() {
  const [questionindex, setQuestionIndex] = useState(0);

  const [optionStyles, setOptionStyles] = useState({
    0: {},
    1: {},
    2: {},
    3: {},
  });

  const currentQuestion = questionSet[questionindex];

  const checkAnswer = (selectedOption, idx) => {
    if (currentQuestion.answer === selectedOption) {
      toast.success("Currect Answer!");
      setOptionStyles({
        ...optionStyles,
        [idx]: { backgroundColor: "lightgreen" },
      });
    } else {
      toast.error(
        "Wrong Answer! The correct answer is:" + currentQuestion.answer
      );
      setOptionStyles({
        ...optionStyles,
        [idx]: { backgroundColor: "lightcoral" },
      });
    }
  };

  return (
    <div>
      <h1 className="app-heading"> Quiz App</h1>
      <p className="text-question-number">Question: {questionindex + 1}</p>
      <p className="text-question">{currentQuestion.question}</p>

      {currentQuestion.options.map((option, idx) => {
        return (
          <div
            key={idx}
            className="option-card"
            onClick={() => {
              checkAnswer(option, idx);
            }}
            style={optionStyles[idx]}
          >
            {option}
          </div>
        );
      })}

      <ArrowRight
        className="img-next-question"
        onClick={() => {
          if (questionindex < questionSet.length - 1) {
            setQuestionIndex(questionindex + 1);
            setOptionStyles({
              0: {},
              1: {},
              2: {},
              3: {},
            });
          }
        }}
      />

      <Toaster />
    </div>
  );
}

export default App;
