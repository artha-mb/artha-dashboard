import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createExam } from "../api";
import InputField from "../components/InputField";

const CreateExamDescription = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    examName: "",
    examDate: "",
    duration: "",
    eligibility: "",
    description: "",
  });

  const examOptions = ["JEE", "MAINS", "GATE"];
  const eligibilityOptions = [
    "10th Class",
    "Intermediate",
    "Graduation",
    "Post Graduation",
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const generateExamId = () =>
    "EXAM-" + Date.now() + "-" + Math.floor(Math.random() * 1000);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const examId = generateExamId();
    const payload = { id: examId, ...formData, createdAt: new Date().toISOString() };

    try {
      await createExam(payload);
      navigate(`/create-mock-test/${examId}`);
    } catch (error) {
      console.error(error);
      alert("Failed to create exam");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-lg p-6">
        <h1 className="text-2xl font-bold mb-6 text-center">Post Government Exam</h1>
        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Exam Name */}
          <div>
            <label className="block text-sm font-medium mb-1">Exam Name</label>
            <select
              name="examName"
              value={formData.examName}
              onChange={handleChange}
              className="w-full rounded-lg border px-3 py-2"
              required
            >
              <option value="">Select Exam</option>
              {examOptions.map((exam, i) => (
                <option key={i} value={exam}>{exam}</option>
              ))}
            </select>
          </div>

          {/* Exam Date */}
          <InputField
            label="Exam Date"
            type="date"
            name="examDate"
            value={formData.examDate}
            onChange={handleChange}
          />

          {/* Duration */}
          <InputField
            label="Duration"
            name="duration"
            value={formData.duration}
            onChange={handleChange}
          />

          {/* Eligibility as dropdown */}
          <div>
            <label className="block text-sm font-medium mb-1">Eligibility</label>
            <select
              name="eligibility"
              value={formData.eligibility}
              onChange={handleChange}
              className="w-full rounded-lg border px-3 py-2"
              required
            >
              <option value="">Select Eligibility</option>
              {eligibilityOptions.map((option, i) => (
                <option key={i} value={option}>{option}</option>
              ))}
            </select>
          </div>

          {/* Description */}
          <InputField
            label="Description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            textarea
          />

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold"
          >
            Create Exam
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateExamDescription;
