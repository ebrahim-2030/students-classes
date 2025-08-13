import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Classes from "./pages/Classes";
import Students from "./pages/Students";
import Layout from "./components/Layout";
import StudentFormPage from "./pages/StudentFormPage";
import ClassFormPage from "./pages/ClassFormPage";
import { Toaster } from "react-hot-toast";
import StudentDetailsPage from "./pages/StudentDetailsPage";
import StudentsClass from "./pages/StudentsClass";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

const App = () => {
  // create query client instance
  const client = new QueryClient();
  return (
    <>
      {/* enable toaster */}
      <Toaster />
      <QueryClientProvider client={client}>
        <Router>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<Navigate to="/students" replace />} />

              {/* student routes */}
              <Route path="students">
                <Route index element={<Students />} />
                <Route path="new" element={<StudentFormPage />} />
                <Route path="edit/:id" element={<StudentFormPage />} />
                <Route path="details/:id" element={<StudentDetailsPage />} />
              </Route>

              {/* class routes */}
              <Route path="classes">
                <Route index element={<Classes />} />
                <Route path="students/:id" element={<StudentsClass />} />
                <Route path="new" element={<ClassFormPage />} />
                <Route path="edit/:id" element={<ClassFormPage />} />
              </Route>
            </Route>
          </Routes>
        </Router>
        <ReactQueryDevtools initialIsOpen={false} />
      </QueryClientProvider>
    </>
  );
};

export default App;
