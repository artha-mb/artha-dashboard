import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminFormBuilder() {
  const [questions, setQuestions] = useState([]);
  const navigate = useNavigate();

  const addQuestion = () => {
    setQuestions([
      ...questions,
      {
        id: Date.now(),
        question: "",
        options: ["", ""],
      },
    ]);
  };

  const updateQuestion = (index, value) => {
    const updated = [...questions];
    updated[index].question = value;
    setQuestions(updated);
  };

  const updateOption = (qIndex, oIndex, value) => {
    const updated = [...questions];
    updated[qIndex].options[oIndex] = value;
    setQuestions(updated);
  };

  const addOption = (qIndex) => {
    const updated = [...questions];
    updated[qIndex].options.push("");
    setQuestions(updated);
  };

  const handleSubmit = () => {
    console.log("Form Questions:", questions);

    // 👉 navigate to Success page
    navigate("/success");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center p-6">
      {/* MAIN CARD */}
      <div className="w-full max-w-3xl bg-white rounded-lg shadow-md">
        
        {/* TOP BAR */}
        <div className="h-2 bg-blue-700 rounded-t-lg"></div>

        {/* HEADER */}
        <div className="flex justify-between items-center p-6 border-b">
          <h1 className="text-2xl font-serif text-black">
            Online Test Builder (Admin)
          </h1>
          <span className="text-sm text-gray-600">
            {questions.length} Questions
          </span>
        </div>

        {/* QUESTIONS */}
        <div className="p-6 space-y-6">
          {questions.map((q, qIndex) => (
            <div
              key={q.id}
              className="bg-gray-50 border border-gray-200 rounded-md p-5"
            >
              {/* QUESTION */}
              <input
                type="text"
                placeholder="Question"
                value={q.question}
                onChange={(e) =>
                  updateQuestion(qIndex, e.target.value)
                }
                className="w-full bg-transparent border-b-2 border-gray-300
                           focus:border-blue-600 focus:outline-none
                           text-lg text-black pb-2"
              />

              {/* OPTIONS */}
              <div className="mt-4 space-y-3 pl-4">
                {q.options.map((opt, oIndex) => (
                  <div key={oIndex} className="flex items-center gap-3">
                    <span className="w-4 h-4 rounded-full border-2 border-gray-400"></span>

                    <input
                      type="text"
                      placeholder={`Option ${oIndex + 1}`}
                      value={opt}
                      onChange={(e) =>
                        updateOption(qIndex, oIndex, e.target.value)
                      }
                      className="flex-1 bg-transparent hover:border-b-2 border-gray-500
                                 focus:border-blue-500 focus:outline-none
                                 text-gray-800 pb-1"
                    />
                  </div>
                ))}
              </div>

              {/* ADD OPTION */}
              <button
                onClick={() => addOption(qIndex)}
                className="mt-3 text-blue-600 text-sm hover:underline"
              >
                + Add option
              </button>
            </div>
          ))}
        </div>

        {/* FOOTER */}
        <div className="flex justify-between items-center p-6 border-t">
          <button
            onClick={addQuestion}
            className="text-blue-600 font-medium hover:underline"
          >
            + Add Question
          </button>

          <button
            onClick={handleSubmit}
            className="bg-blue-700 text-white px-6 py-2 rounded"
          >
            Submit
          </button>
        </div>
      </div>
    </div>
  );
}

export default AdminFormBuilder;
