import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Classes from "./pages/Classes";
import Students from "./pages/Students";
import Enrollments from "./pages/Enrollments";
import Layout from "./components/Layout";
import StudentFormPage from "./pages/StudentFormPage";
import ClassFormPage from "./pages/ClassFormPage";
import { Toaster } from "react-hot-toast";
import StudentDetailsPage from "./pages/StudentDetailsPage";

const App = () => {
  return (
    <>
      <Toaster />
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Navigate to="/students" replace />} />

            <Route path="students">
              <Route index element={<Students />} />
              <Route path="new" element={<StudentFormPage />} />
              <Route path="edit/:id" element={<StudentFormPage isEditing />} />
              <Route path="details/:id" element={<StudentDetailsPage />} />
            </Route>

            <Route path="classes">
              <Route index element={<Classes />} />
              <Route path="new" element={<ClassFormPage />} />
            </Route>

            <Route path="enrollments" element={<Enrollments />} />
          </Route>
        </Routes>
      </Router>
    </>
  );
};

export default App;
