import { Routes, Route, Navigate } from "react-router-dom";

import LandingPage from "../pages/public/LandingPage";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";

import AdminDashboard from "../pages/admin/AdminDashboard";
import ManageDoctors from "../pages/admin/ManageDoctors";
import Appointments from "../pages/admin/Appointments";

import Home from "../pages/user/Home";
import BookAppointment from "../pages/user/BookAppointment";
import History from "../pages/user/History";
import Profile from "../pages/user/Profile";

import ProtectedRoute from "../components/ProtectedRoute";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Admin Protected */}
      <Route
        path="/admin"
        element={<Navigate to="/admin/dashboard" replace />}
      />

      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute allowedRole="admin">
            <AdminDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/doctors"
        element={
          <ProtectedRoute allowedRole="admin">
            <ManageDoctors />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/appointments"
        element={
          <ProtectedRoute allowedRole="admin">
            <Appointments />
          </ProtectedRoute>
        }
      />

      {/* User Protected */}
      <Route
        path="/user"
        element={<Navigate to="/user/home" replace />}
      />

      <Route
        path="/user/home"
        element={
          <ProtectedRoute allowedRole="user">
            <Home />
          </ProtectedRoute>
        }
      />

      <Route
        path="/user/book"
        element={
          <ProtectedRoute allowedRole="user">
            <BookAppointment />
          </ProtectedRoute>
        }
      />

      <Route
        path="/user/history"
        element={
          <ProtectedRoute allowedRole="user">
            <History />
          </ProtectedRoute>
        }
      />

      <Route
        path="/user/profile"
        element={
          <ProtectedRoute allowedRole="user">
            <Profile />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
};

export default AppRoutes;

