import { useState } from "react";
import { motion } from "framer-motion";
import { Trophy, RotateCcw } from "lucide-react";

const questions = [
  {
    question: "Which reindeer has a red nose?",
    options: ["Dasher", "Rudolph", "Comet", "Blitzen"],
    answer: "Rudolph",
  },
  {
    question: "Where does Santa live?",
    options: ["London", "North Pole", "Paris", "New York"],
    answer: "North Pole",
  },
  {
    question: "What do people traditionally decorate at Christmas?",
    options: ["Palm tree", "Oak tree", "Christmas tree", "Bamboo"],
    answer: "Christmas tree",
  },
  {
    question: "What is Santa's vehicle?",
    options: ["Car", "Train", "Sleigh", "Airplane"],
    answer: "Sleigh",
  },
  {
    question: "Which plant is associated with Christmas kissing traditions?",
    options: ["Rose", "Mistletoe", "Tulip", "Sunflower"],
    answer: "Mistletoe",
  },
];

function ChristmasQuiz() {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);
  const [finished, setFinished] = useState(false);

  const question = questions[current];

  const chooseAnswer = (option) => {
    if (selected !== null) return;

    setSelected(option);

    if (option === question.answer) {
      setScore((previous) => previous + 1);
    }
  };

  const nextQuestion = () => {
    if (current === questions.length - 1) {
      setFinished(true);
    } else {
      setCurrent((previous) => previous + 1);
      setSelected(null);
    }
  };

  const restartQuiz = () => {
    setCurrent(0);
    setScore(0);
    setSelected(null);
    setFinished(false);
  };

  return (
    <section className="px-5 py-24">

      <div className="text-center mb-10">
        <p className="text-yellow-400 tracking-[4px] uppercase text-sm mb-4">
          Test your festive knowledge
        </p>

        <h2 className="text-4xl font-bold">
          Christmas Quiz 🎅
        </h2>
      </div>

      <div className="max-w-xl mx-auto bg-[#123b2b] border border-yellow-400/20 rounded-3xl p-6 md:p-8">

        {finished ? (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-center"
          >
            <Trophy size={55} className="mx-auto text-yellow-400 mb-5" />

            <h3 className="text-3xl font-bold mb-4">
              Quiz Completed!
            </h3>

            <p className="text-gray-300 text-lg">
              Your score is {score} / {questions.length}
            </p>

            <p className="text-yellow-300 mt-3">
              {score === 5
                ? "You're a Christmas expert! 🎄"
                : "Great effort! Keep spreading Christmas magic! 🎁"}
            </p>

            <button
              onClick={restartQuiz}
              className="mt-8 bg-yellow-400 text-green-950 rounded-full px-7 py-3 font-bold flex items-center gap-2 mx-auto"
            >
              <RotateCcw size={17} />
              Play Again
            </button>
          </motion.div>
        ) : (
          <>
            <div className="flex justify-between text-sm text-gray-400 mb-5">
              <span>Question {current + 1} of {questions.length}</span>
              <span>Score: {score}</span>
            </div>

            <div className="h-2 bg-black/30 rounded-full mb-7 overflow-hidden">
              <div
                className="h-full bg-yellow-400 transition-all"
                style={{
                  width: `${((current + 1) / questions.length) * 100}%`,
                }}
              />
            </div>

            <h3 className="text-xl md:text-2xl font-bold mb-7">
              {question.question}
            </h3>

            <div className="grid gap-3">
              {question.options.map((option) => {
                const isCorrect = option === question.answer;
                const isSelected = selected === option;

                return (
                  <button
                    key={option}
                    onClick={() => chooseAnswer(option)}
                    disabled={selected !== null}
                    className={`p-4 rounded-xl border text-left transition ${
                      selected !== null && isCorrect
                        ? "bg-green-600/30 border-green-400"
                        : isSelected
                        ? "bg-red-600/30 border-red-400"
                        : "bg-white/5 border-white/10 hover:bg-white/10"
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>

            {selected !== null && (
              <div className="mt-6">
                <p className="text-yellow-300 mb-4">
                  {selected === question.answer
                    ? "Correct! Well done! 🎉"
                    : `Not quite! The answer is ${question.answer}.`}
                </p>

                <button
                  onClick={nextQuestion}
                  className="w-full bg-yellow-400 text-green-950 rounded-full py-3 font-bold"
                >
                  {current === questions.length - 1
                    ? "See My Result"
                    : "Next Question"}
                </button>
              </div>
            )}
          </>
        )}

      </div>
    </section>
  );
}

export default ChristmasQuiz;