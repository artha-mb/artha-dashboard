import axios from "axios";

const BASE_URL = "http://localhost:4200";

// -------------------- EXAMS --------------------
export const createExam = async (examData) => {
  const response = await fetch(`${BASE_URL}/exams`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(examData),
  });

  if (!response.ok) throw new Error("Failed to create exam");
  return response.json();
};

// -------------------- QUESTIONS --------------------
export const getQuestionsByExamId = async (examId) => {
  const response = await fetch(
    `${BASE_URL}/questions?examId=${examId}`
  );

  if (!response.ok) throw new Error("Failed to fetch questions");
  return response.json();
};

// ✅ BATCH SAVE
export const saveQuestionsBatch = (questions) => {
  return axios.post(`${BASE_URL}/questions`, questions);
};

export const getExams = async () => {
  const res = await fetch("http://localhost:4200/exams");
  if (!res.ok) throw new Error("Failed to fetch exams");
  return res.json();
};
