import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../../components/Sidebar";
import { getDoctors } from "../../services/doctorService";
import { getAppointments } from "../../services/appointmentService";
import { logoutUser } from "../../services/authService";
import { STORAGE_KEYS } from "../../utils/constants";
import useAuth from "../../hooks/useAuth";
import "../../styles/AdminDashboard.css";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { setCurrentUser } = useAuth();
  const [stats, setStats] = useState({
    doctors: 0,
    appointments: 0,
    patients: 0,
  });

  useEffect(() => {
    const doctors = getDoctors();
    const appointments = getAppointments();
    const users = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS)) || [];
    const patients = users.filter((user) => user.role === "user").length;

    setStats({
      doctors: doctors.length,
      appointments: appointments.length,
      patients,
    });
  }, []);

  const handleLogout = () => {
    logoutUser();
    setCurrentUser(null);
    navigate("/login");
  };

  return (
    <div className="dashboard-layout">
      <Sidebar role="admin" />

      <main className="dashboard-main">
        <div className="dashboard-header">
          <div>
            <h1>Admin Dashboard</h1>
            <p className="muted">Overview of clinic operations</p>
          </div>
          <button type="button" className="btn btn-outline" onClick={handleLogout}>
            Logout
          </button>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <h3>{stats.doctors}</h3>
            <p>Total Doctors</p>
          </div>
          <div className="stat-card">
            <h3>{stats.appointments}</h3>
            <p>Total Appointments</p>
          </div>
          <div className="stat-card">
            <h3>{stats.patients}</h3>
            <p>Total Patients</p>
          </div>
        </div>

        <div className="dashboard-panel">
          <h2>Quick Actions</h2>
          <div className="action-buttons">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => navigate("/admin/doctors")}
            >
              Manage Doctors
            </button>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => navigate("/admin/appointments")}
            >
              View Appointments
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
