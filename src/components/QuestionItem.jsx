import React from "react";

const QuestionItem = ({
  question,
  index,
  updateQuestion,
  updateOption,
  setCorrectAnswer,
  addOption,
}) => {
  return (
    <div className="bg-gray-50 border border-gray-200 rounded-2xl shadow-md p-6 space-y-5">
      {/* Question Input */}
      <div className="relative w-full">
        <input
          type="text"
          name={`question-${index}`}
          value={question.question}
          onChange={(e) => updateQuestion(index, e.target.value)}
          placeholder=" "
          className="peer w-full border border-gray-300 rounded-xl bg-gray-50 px-4 pt-6 pb-2 text-gray-800 placeholder-transparent focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition"
        />
        <label
          className="absolute left-4 top-2 text-gray-500 text-sm font-medium transition-all
          peer-placeholder-shown:top-6 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-base
          peer-focus:top-2 peer-focus:text-gray-700 peer-focus:text-sm"
        >
          Question {index + 1}
        </label>
      </div>

      {/* Options */}
      <div className="space-y-3">
        {question.options.map((opt, oIndex) => (
          <div key={oIndex} className="flex items-center gap-3">
            <input
              type="radio"
              name={`correct-${index}`}
              checked={question.correctIndex === oIndex}
              onChange={() => setCorrectAnswer(index, oIndex)}
              className="accent-primary w-5 h-5"
            />
            <div className="relative flex-1">
              <input
                type="text"
                name={`option-${index}-${oIndex}`}
                value={opt}
                onChange={(e) => updateOption(index, oIndex, e.target.value)}
                placeholder=" "
                className="peer w-full border border-gray-300 rounded-xl bg-gray-50 px-4 pt-5 pb-2 text-gray-800 placeholder-transparent focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition"
              />
              <label
                className="absolute left-4 top-1.5 text-gray-500 text-sm font-medium transition-all
                peer-placeholder-shown:top-5 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-base
                peer-focus:top-1.5 peer-focus:text-gray-700 peer-focus:text-sm"
              >
                Option {oIndex + 1}
              </label>
            </div>
          </div>
        ))}
      </div>

      {/* Add Option Button */}
      <button
        onClick={() => addOption(index)}
        className="mt-3 text-primary font-medium hover:underline transition"
      >
        + Add Option
      </button>
    </div>
  );
};

export default QuestionItem;
