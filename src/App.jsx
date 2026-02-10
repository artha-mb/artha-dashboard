import { Routes, Route } from "react-router-dom";
import CreateExam from "./pages/CreateExam";
import MockExam from "./pages/Mockexam";
import Success from "./pages/Success";
import AdminLandingPage from "./pages/AdminLandingPage";


function App() {
  return (
    <Routes>
      <Route path="/" element={<AdminLandingPage />} />
      <Route path="/create-exam" element={<CreateExam />} />
      <Route path="/create-mock-test/:id" element={<MockExam />} />
      <Route path="/success" element={<Success />} />
    </Routes>
  );
}

export default App;
