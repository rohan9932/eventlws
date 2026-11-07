import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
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
import NotFoundPage from "./pages/NotFoundPage";

export default function App() {
  const [currentUser, setCurrentUser] = useState(null);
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

  const handleLogout = () => {
    setCurrentUser(null);
  };

  return (
    <BrowserRouter>
      <div className="bg-[#0e0f17] text-slate-100 min-h-screen flex flex-col selection:bg-[#d4f831] selection:text-[#0e0f17]">
        <Navbar
          user={currentUser}
          onOpenSearch={handleOpenSearch}
          onLogout={handleLogout}
        />

        <main className="flex-1">
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<HomePage />} />
            <Route path="/events/:id" element={<EventDetailsPage />} />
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
      </div>
    </BrowserRouter>
  );
}
