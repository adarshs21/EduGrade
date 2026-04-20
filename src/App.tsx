import type { ReactNode } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Index from "./pages/Index";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";

// dashboards (create these if not present)
import AdminDashboard from "./pages/admin/AdminDashboard";
import FacultyDashboard from "./pages/faculty/FacultyDashboard";
import StudentDashboard from "./pages/student/StudentDashboard";
import FacultySubjectStudents from "./pages/faculty/FacultySubjectStudents";
import FacultyQuestionTemplate from "./pages/faculty/FacultyQuestionTemplate";
import FacultyMidSemMarks from "./pages/faculty/FacultyMidSemMarks";
import FacultyOtherMarks from "./pages/faculty/FacultyOtherMarks";
import StudentResults from "./pages/student/StudentResults";
import StudentSubjectComparison from "./pages/student/StudentSubjectComparison";

type AuthUser = {
  role: "admin" | "faculty" | "student";
  [key: string]: unknown;
};

const getAuthState = () => {
  const token = localStorage.getItem("token");
  const userJson = localStorage.getItem("user");

  if (!token || !userJson) {
    return { token: null, user: null as AuthUser | null };
  }

  try {
    const user = JSON.parse(userJson) as AuthUser;
    if (user && (user.role === "admin" || user.role === "faculty" || user.role === "student")) {
      return { token, user };
    }
  } catch {
    // ignore invalid stored user
  }

  return { token: null, user: null as AuthUser | null };
};

const getDashboardRoute = (role: string | undefined) => {
  if (role === "admin") return "/admin/dashboard";
  if (role === "faculty") return "/faculty/dashboard";
  if (role === "student") return "/student/dashboard";
  return "/login";
};

const ProtectedRoute = ({
  children,
  requiredRole,
}: {
  children: ReactNode;
  requiredRole: "admin" | "faculty" | "student";
}) => {
  const { token, user } = getAuthState();

  if (!token || !user) {
    return <Navigate to="/login" replace />;
  }

  if (user.role !== requiredRole) {
    return <Navigate to={getDashboardRoute(user.role)} replace />;
  }

  return <>{children}</>;
};

const PublicOnlyRoute = ({ children }: { children: ReactNode }) => {
  const { token, user } = getAuthState();

  if (token && user) {
    return <Navigate to={getDashboardRoute(user.role)} replace />;
  }

  return <>{children}</>;
};

function App() {
  return (
    <Routes>
      <Route path="/" element={<Index />} />
      <Route path="/login" element={<PublicOnlyRoute><Login /></PublicOnlyRoute>} />

      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute requiredRole="admin">
            <AdminDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/faculty/dashboard"
        element={
          <ProtectedRoute requiredRole="faculty">
            <FacultyDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/faculty/subjects/:subjectId"
        element={
          <ProtectedRoute requiredRole="faculty">
            <FacultySubjectStudents />
          </ProtectedRoute>
        }
      />
      <Route
        path="/faculty/subjects/:subjectId/template"
        element={
          <ProtectedRoute requiredRole="faculty">
            <FacultyQuestionTemplate />
          </ProtectedRoute>
        }
      />
      <Route
        path="/faculty/subjects/:subjectId/midsem"
        element={
          <ProtectedRoute requiredRole="faculty">
            <FacultyMidSemMarks />
          </ProtectedRoute>
        }
      />
      <Route
        path="/faculty/subjects/:subjectId/other-marks"
        element={
          <ProtectedRoute requiredRole="faculty">
            <FacultyOtherMarks />
          </ProtectedRoute>
        }
      />
      <Route
        path="/student/dashboard"
        element={
          <ProtectedRoute requiredRole="student">
            <StudentDashboard />
          </ProtectedRoute>
        }
      />
      <Route path="/student/results" element={<StudentResults />} />
      <Route
  path="/student/comparison"
  element={<StudentSubjectComparison />}
/>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;