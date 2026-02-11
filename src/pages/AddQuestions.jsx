import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { saveQuestionsBatch } from "../api";
import QuestionItem from "../components/QuestionItem";

const AddQuestions = () => {
  const [questions, setQuestions] = useState([]);
  const navigate = useNavigate();
  const { examId } = useParams();

  const addQuestion = () => {
    setQuestions((prev) => [
      ...prev,
      { id: Date.now(), question: "", options: ["", ""], correctIndex: null },
    ]);
  };

  const updateQuestion = (index, value) => {
    setQuestions((prev) =>
      prev.map((q, i) => (i === index ? { ...q, question: value } : q))
    );
  };

  const updateOption = (qIndex, oIndex, value) => {
    setQuestions((prev) =>
      prev.map((q, i) =>
        i === qIndex
          ? { ...q, options: q.options.map((opt, j) => (j === oIndex ? value : opt)) }
          : q
      )
    );
  };

  const setCorrectAnswer = (qIndex, oIndex) => {
    setQuestions((prev) =>
      prev.map((q, i) => (i === qIndex ? { ...q, correctIndex: oIndex } : q))
    );
  };

  const addOption = (qIndex) => {
    setQuestions((prev) =>
      prev.map((q, i) => (i === qIndex ? { ...q, options: [...q.options, ""] } : q))
    );
  };

  const handleSubmit = async () => {
    if (!questions.length) return alert("Add at least one question");

    const payload = questions.map((q, i) => ({
      id: `${examId}-Q${i + 1}`,
      examId,
      questionNumber: i + 1,
      question: q.question.trim(),
      options: q.options.map((o) => o.trim()),
      correctAnswer: q.options[q.correctIndex],
    }));

    try {
      await saveQuestionsBatch(payload);
      navigate("/success");
    } catch (error) {
      console.error(error);
      alert("Failed to save questions");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center p-6">
      <div className="w-full max-w-3xl bg-white rounded-lg shadow-md p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-serif">Online Test Builder (Admin)</h1>
          <span>{questions.length} Questions</span>
        </div>

        {/* Added space-y-4 to give gap between QuestionItem cards */}
        <div className="space-y-4">
          {questions.map((q, i) => (
            <QuestionItem
              key={q.id}
              question={q}
              index={i}
              updateQuestion={updateQuestion}
              updateOption={updateOption}
              setCorrectAnswer={setCorrectAnswer}
              addOption={addOption}
            />
          ))}
        </div>

        <div className="flex justify-between mt-6">
          <button onClick={addQuestion} className="text-blue-600 font-medium">
            + Add Question
          </button>
          <button className="bg-blue-700 text-white px-6 py-2 rounded" onClick={handleSubmit}>
            Submit
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddQuestions;
