import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import QueryProvider from "./provider/QueryProvider";
import AuthProvider from "./provider/AuthProvider";
import { useAuth } from "./hooks/useAuth";

import Navbar from "./components/common/Navbar";
import Footer from "./components/common/Footer";
import ProtectedRoute from "./components/common/ProtectedRoute";
import SearchModal from "./components/common/SearchModal";

import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import RegisterAttendeePage from "./pages/RegisterAttendeePage";
import RegisterOrganizerPage from "./pages/RegisterOrganizerPage";
import EventDetailsPage from "./pages/EventDetailsPage";
import AttendeeDashboardPage from "./pages/AttendeeDashboardPage";
import OrganizerDashboardPage from "./pages/OrganizerDashboardPage";
import ManageEventsPage from "./pages/ManageEventsPage";
import CreateEventPage from "./pages/CreateEventPage";
import EditEventPage from "./pages/EditEventPage";
import EventAttendeesPage from "./pages/EventAttendeesPage";
import EditProfilePage from "./pages/EditProfilePage";
import OrganizerProfilePage from "./pages/OrganizerProfilePage";
import NotFoundPage from "./pages/NotFoundPage";

function AppRoutes() {
  const { user, logout } = useAuth();
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleOpenSearch = () => {
    setIsSearchOpen(true);
  };

  const handleCloseSearch = () => {
    setIsSearchOpen(false);
  };

  return (
    <div className="bg-[#0e0f17] text-slate-100 min-h-screen flex flex-col selection:bg-[#d4f831] selection:text-[#0e0f17]">
      <Navbar
        user={user}
        onOpenSearch={handleOpenSearch}
        onLogout={logout}
      />

      <main className="flex-1">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/events/:id" element={<EventDetailsPage />} />
          <Route path="/organizers" element={<OrganizerProfilePage />} />
          <Route path="/organizers/:id" element={<OrganizerProfilePage />} />
          <Route path="/organizer-profile" element={<OrganizerProfilePage />} />
          <Route path="/organizer-profile.html" element={<OrganizerProfilePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterAttendeePage />} />
          <Route
            path="/register-organizer"
            element={<RegisterOrganizerPage />}
          />

          {/* Attendee Only Routes */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute allowedRoles={["attendee"]}>
                <AttendeeDashboardPage />
              </ProtectedRoute>
            }
          />

          {/* Organizer Only Routes */}
          <Route
            path="/organizer/dashboard"
            element={
              <ProtectedRoute allowedRoles={["organizer"]}>
                <OrganizerDashboardPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/organizer/events"
            element={
              <ProtectedRoute allowedRoles={["organizer"]}>
                <ManageEventsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/organizer/events/create"
            element={
              <ProtectedRoute allowedRoles={["organizer"]}>
                <CreateEventPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/organizer/events/:id/edit"
            element={
              <ProtectedRoute allowedRoles={["organizer"]}>
                <EditEventPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/organizer/events/:id/attendees"
            element={
              <ProtectedRoute allowedRoles={["organizer"]}>
                <EventAttendeesPage />
              </ProtectedRoute>
            }
          />

          {/* Shared Authenticated Routes */}
          <Route
            path="/profile"
            element={
              <ProtectedRoute allowedRoles={["attendee", "organizer"]}>
                <EditProfilePage />
              </ProtectedRoute>
            }
          />

          {/* Fallback */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <Footer />

      <SearchModal isOpen={isSearchOpen} onClose={handleCloseSearch} />

      <ToastContainer
        position="bottom-right"
        autoClose={3500}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        theme="dark"
        toastClassName="!bg-[#171825] !border !border-white/10 !text-white !rounded-2xl !shadow-2xl"
      />
    </div>
  );
}

export default function App() {
  return (
    <QueryProvider>
      <AuthProvider>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </AuthProvider>
    </QueryProvider>
  );
}
