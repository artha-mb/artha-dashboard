import { FaUserCircle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const AdminLandingPage = () => {
  const navigate = useNavigate();

  const handleAddExam = () => {
    navigate("/create-exam");
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Top Navbar */}
      <div className="flex justify-between items-center px-6 py-4 bg-white shadow">
        <h1 className="text-xl font-bold text-blue-600">Dashboard</h1>
        <FaUserCircle className="text-3xl text-blue-500 cursor-pointer" />
      </div>

      {/* Center Content */}
      <div className="flex flex-col justify-center items-center h-[80vh] space-y-6">
        
        {/* Exam Portal Text */}
        <div className="text-center">
          <h2 className="text-3xl font-bold text-blue-700">
            Exam Portal
          </h2>
          <p className="text-gray-600 mt-3">
            Manage and create exam questions efficiently. Add, edit, and organize questions to
          </p>
          <p className="text-gray-600">
            ensure smooth exam preparation and accurate assessments.
          </p>
        </div>

        {/* Add Exam Button */}
        <div>
          <button
            onClick={handleAddExam}
            className="bg-blue-500 text-white px-5 py-2 rounded-md font-semibold hover:bg-blue-600 transition"
          >
            + Add Exam
          </button>
        </div>

      </div>
    </div>
  );
};

export default AdminLandingPage;
