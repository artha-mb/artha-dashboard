import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";
import { getExams } from "../api";

const AdminLandingPage = () => {
  const navigate = useNavigate();
  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchExams = async () => {
      try {
        const data = await getExams();
        setExams(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchExams();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="flex justify-between items-center px-6 py-4 bg-white shadow">
        <h1 className="text-xl font-bold text-blue-600">Dashboard</h1>
        <FaUserCircle className="text-3xl text-blue-500 cursor-pointer" />
      </div>

      {loading && <div className="flex justify-center items-center h-[80vh] text-gray-500">Loading exams...</div>}

      {!loading && exams.length === 0 && (
        <div className="flex flex-col justify-center items-center h-[80vh] space-y-6">
          <h2 className="text-3xl font-bold text-blue-700">Exam Portal</h2>
          <p className="text-gray-600 text-center max-w-xl">
            Manage and create exam questions efficiently.
          </p>
          <button
            onClick={() => navigate("/create-exam")}
            className="bg-blue-500 text-white px-6 py-2 rounded-md font-semibold hover:bg-blue-600 transition"
          >
            + Add Exam
          </button>
        </div>
      )}

      {!loading && exams.length > 0 && (
        <div className="p-6 max-w-6xl mx-auto">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800">Existing Exams</h2>
            <button
              onClick={() => navigate("/create-exam")}
              className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600"
            >
              + Add Exam
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {exams.map((exam, index) => (
              <div key={exam.id} className="bg-white rounded-lg shadow-md hover:shadow-lg transition p-5 border-l-4 border-blue-600">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800">{index + 1}. {exam.examName}</h3>
                    <p className="text-sm text-gray-500 mt-1">Exam Date: <span className="font-medium">{exam.examDate}</span></p>
                  </div>
                  <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">{exam.id}</span>
                </div>
                <div className="mt-4 space-y-2 text-sm text-gray-700">
                  <p><span className="font-medium">Duration:</span> {exam.duration}</p>
                  <p><span className="font-medium">Eligibility:</span> {exam.eligibility}</p>
                  <p><span className="font-medium">Description:</span> {exam.description}</p>
                </div>
                <div className="flex justify-between items-center mt-5">
                  <p className="text-xs text-gray-400">Created: {new Date(exam.createdAt).toLocaleString()}</p>
                  <button
                    onClick={() => navigate(`/exams/${exam.id}`)}
                    className="text-blue-600 text-sm font-medium hover:underline"
                  >
                    Manage →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminLandingPage;
