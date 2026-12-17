import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import { AuthProvider } from "./context/AuthContext";
import { ProtectedRoute } from "./routes/ProtectedRoute";

import { PublicLayout } from "./components/layout/PublicLayout";
import { HomePage } from "./pages/public/HomePage";
import { GroupsPage } from "./pages/public/GroupsPage";
import { MatchesPage } from "./pages/public/MatchPage";
import { BracketPage } from "./pages/public/BracketPage";
import { ScorersPage } from "./pages/public/ScorersPage";

import { AdminLayout } from "./components/layout/AdminLayout";
import { LoginPage } from "./pages/admin/LoginPage";
import { AdminTeamsPage } from "./pages/admin/AdminTeamsPage";
import { AdminDashboardPage } from "./pages/admin/AdminDashboardPage";
import { AdminDrawPage } from "./pages/admin/AdminDrawPage";
import { AdminMatchesPage } from "./pages/admin/AdminMatchesPage";
import { AdminSchedulePage } from "./pages/admin/AdminSchedulePage";


export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            {/* Publikus elrendezés és oldalak */}
            <Route element={<PublicLayout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/tabella" element={<GroupsPage />} />

              <Route path="/meccsek" element={<MatchesPage />} />

              <Route path="/agrajz" element={<BracketPage />} />

              <Route path="/gollövok" element={<ScorersPage />} />
            </Route>

            {/* Admin bejelentkezés */}
            <Route path="/admin/login" element={<LoginPage />} />

            <Route
              path="/admin"
              element={
                <ProtectedRoute requireAdmin={true}>
                  <AdminLayout />
                </ProtectedRoute>
              }
            >
              <Route path="dashboard" element={<AdminDashboardPage />} />

              <Route path="teams" element={<AdminTeamsPage />} />
              <Route path="draw" element={<AdminDrawPage />} />
              <Route path="schedule" element={<AdminSchedulePage />} />
              <Route path="matches" element={<AdminMatchesPage />} />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}
