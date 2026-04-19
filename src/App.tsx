import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import NotFound from "./pages/NotFound.tsx";
import Login from "./pages/Login.tsx";
import DashboardLayout from "./layouts/DashboardLayout.tsx";
import AdminDashboard from "./pages/admin/AdminDashboard.tsx";
import FacultyDashboard from "./pages/faculty/FacultyDashboard.tsx";
import StudentDashboard from "./pages/student/StudentDashboard.tsx";
import PlaceholderPage from "./pages/PlaceholderPage.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/login" element={<Login />} />
          <Route path="/login/:role" element={<Login />} />

          {/* Admin */}
          <Route path="/admin" element={<DashboardLayout role="admin" />}>
            <Route index element={<AdminDashboard />} />
            <Route path="branches" element={<PlaceholderPage title="Branches" />} />
            <Route path="subjects" element={<PlaceholderPage title="Subjects" />} />
            <Route path="faculty" element={<PlaceholderPage title="Faculty" />} />
            <Route path="students" element={<PlaceholderPage title="Students" />} />
            <Route path="assignments" element={<PlaceholderPage title="Assignments" />} />
            <Route path="reports" element={<PlaceholderPage title="Reports" />} />
            <Route path="co-analysis" element={<PlaceholderPage title="CO Analysis" />} />
          </Route>

          {/* Faculty */}
          <Route path="/faculty" element={<DashboardLayout role="faculty" />}>
            <Route index element={<FacultyDashboard />} />
            <Route path="subjects" element={<PlaceholderPage title="My Subjects" />} />
            <Route path="question-template" element={<PlaceholderPage title="Question Template" />} />
            <Route path="mid-sem-marks" element={<PlaceholderPage title="Mid Sem Marks" />} />
            <Route path="other-marks" element={<PlaceholderPage title="Other Marks" />} />
            <Route path="view-marks" element={<PlaceholderPage title="View Marks" />} />
          </Route>

          {/* Student */}
          <Route path="/student" element={<DashboardLayout role="student" />}>
            <Route index element={<StudentDashboard />} />
            <Route path="results" element={<PlaceholderPage title="My Results" />} />
            <Route path="subject-comparison" element={<PlaceholderPage title="Subject Comparison" />} />
            <Route path="question-marks" element={<PlaceholderPage title="My Question-wise Marks" />} />
            <Route path="co-analysis" element={<PlaceholderPage title="My CO Analysis" />} />
            <Route path="co-comparison" element={<PlaceholderPage title="My CO Comparison" />} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
