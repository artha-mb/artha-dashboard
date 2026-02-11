import { useNavigate } from "react-router-dom";

const Success = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-white p-4">
      
      {/* Animated green circle with tick */}
      <div className="w-28 h-28 flex items-center justify-center rounded-full bg-green-600 animate-bounce-scale">
        <svg
          className="w-12 h-12 text-white"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M5 13l4 4L19 7"
          />
        </svg>
      </div>

      {/* Fade-in success text */}
      <h2 className="mt-6 text-2xl font-semibold text-gray-800 animate-fade-in text-center">
        Mock Test Created Successfully
      </h2>

      {/* Buttons */}
      <div className="mt-6 flex gap-4">
        <button
          onClick={() => navigate("/create-exam")}
          className="bg-blue-700 text-white px-6 py-2 rounded font-semibold transform transition-transform hover:scale-105 hover:bg-blue-800"
        >
          Create Another Exam
        </button>

        <button
          onClick={() => navigate("/")}
          className="border-2 border-blue-700 text-blue-700 px-6 py-2 rounded font-semibold transform transition-transform hover:scale-105 hover:bg-blue-50"
        >
          Go to Admin Panel
        </button>
      </div>
    </div>
  );
};

export default Success;
