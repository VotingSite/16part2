import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Auth from "./pages/Auth";
import StudentDashboard from "./pages/StudentDashboard";
import StudentProfile from "./pages/StudentProfile";
import StudentSettings from "./pages/StudentSettings";
import StudentTests from "./pages/StudentTests";
import StudentResults from "./pages/StudentResults";
import StudentLeaderboard from "./pages/StudentLeaderboard";
import StudentAchievements from "./pages/StudentAchievements";
import StudentMiniGames from "./pages/StudentMiniGames";
import AdminDashboard from "./pages/AdminDashboard";
import AdminProfile from "./pages/AdminProfile";
import AdminSettings from "./pages/AdminSettings";
import StudentManagement from "./pages/StudentManagement";
import NotFound from "./pages/NotFound";
import TakeTest from "./pages/TakeTest";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Auth />} />
          <Route path="/student" element={<StudentDashboard />} />
          <Route path="/student/tests" element={<StudentTests />} />
          <Route path="/student/results" element={<StudentResults />} />
          <Route path="/student/leaderboard" element={<StudentLeaderboard />} />
          <Route path="/student/achievements" element={<StudentAchievements />} />
          <Route path="/student/minigames" element={<StudentMiniGames />} />
          <Route path="/student/profile" element={<StudentProfile />} />
          <Route path="/student/settings" element={<StudentSettings />} />
          <Route path="/student/test/:testId" element={<TakeTest />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/profile" element={<AdminProfile />} />
          <Route path="/admin/settings" element={<AdminSettings />} />
          <Route path="/admin/students" element={<StudentManagement />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
