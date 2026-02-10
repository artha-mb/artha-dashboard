import { useNavigate } from "react-router-dom";

const Success = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-white">
      
      {/* Green circle with tick */}
      <div className="w-24 h-24 flex items-center justify-center rounded-full bg-green-600">
        <svg
          className="w-10 h-10 text-white"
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

      <h2 className="mt-6 text-xl font-semibold text-gray-800">
        Mock Test Created Successfully
      </h2>

      <button
        onClick={() => navigate("/create-exam")}
        className="mt-6 bg-blue-700 text-white px-6 py-2 rounded"
      >
        Create Another Exam
      </button>
    </div>
  );
};

export default Success;
