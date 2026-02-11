import { Routes, Route } from "react-router-dom";
import AddQuestions from "./pages/AddQuestions";
import CreateExamDescription from "./pages/CreateExamDescription";
import Success from "./pages/Success";
import AdminLandingPage from "./pages/AdminLandingPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<AdminLandingPage />} />
      <Route path="/create-exam" element={<CreateExamDescription />} />

      {/* ✅ FIXED */}
      <Route
        path="/create-mock-test/:examId"
        element={<AddQuestions />}
      />

      <Route path="/success" element={<Success />} />
    </Routes>
  );
}

export default App;
