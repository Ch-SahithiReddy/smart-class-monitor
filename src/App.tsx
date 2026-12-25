import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { ThemeProvider } from "next-themes";
import { AuthProvider } from "@/contexts/AuthContext";
import ProtectedRoute from "@/components/ProtectedRoute";
import AnimatedPage from "@/components/AnimatedPage";
import AnimatedBackground from "@/components/AnimatedBackground";
import ScanningGrid from "@/components/ScanningGrid";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Students from "./pages/Students";
import Suspicious from "./pages/Suspicious";
import Analytics from "./pages/Analytics";
import Settings from "./pages/Settings";
import MyAttendance from "./pages/MyAttendance";
import UserManagement from "./pages/UserManagement";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route
          path="/login"
          element={
            <AnimatedPage>
              <Login />
            </AnimatedPage>
          }
        />
        
        {/* Admin and Teacher routes */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute allowedRoles={["admin", "teacher"]}>
              <AnimatedPage>
                <Dashboard />
              </AnimatedPage>
            </ProtectedRoute>
          }
        />
        <Route
          path="/students"
          element={
            <ProtectedRoute allowedRoles={["admin", "teacher"]}>
              <AnimatedPage>
                <Students />
              </AnimatedPage>
            </ProtectedRoute>
          }
        />
        <Route
          path="/suspicious"
          element={
            <ProtectedRoute allowedRoles={["admin", "teacher"]}>
              <AnimatedPage>
                <Suspicious />
              </AnimatedPage>
            </ProtectedRoute>
          }
        />
        <Route
          path="/analytics"
          element={
            <ProtectedRoute allowedRoles={["admin", "teacher"]}>
              <AnimatedPage>
                <Analytics />
              </AnimatedPage>
            </ProtectedRoute>
          }
        />
        
        {/* Student route */}
        <Route
          path="/my-attendance"
          element={
            <ProtectedRoute allowedRoles={["student"]}>
              <AnimatedPage>
                <MyAttendance />
              </AnimatedPage>
            </ProtectedRoute>
          }
        />
        
        {/* Common routes */}
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <AnimatedPage>
                <Profile />
              </AnimatedPage>
            </ProtectedRoute>
          }
        />
        <Route
          path="/settings"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AnimatedPage>
                <Settings />
              </AnimatedPage>
            </ProtectedRoute>
          }
        />
        <Route
          path="/user-management"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AnimatedPage>
                <UserManagement />
              </AnimatedPage>
            </ProtectedRoute>
          }
        />
        
        {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
        <Route
          path="*"
          element={
            <AnimatedPage>
              <NotFound />
            </AnimatedPage>
          }
        />
      </Routes>
    </AnimatePresence>
  );
};

const App = () => (
  <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AnimatedBackground />
        <ScanningGrid />
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <AuthProvider>
            <AnimatedRoutes />
          </AuthProvider>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </ThemeProvider>
);

export default App;
