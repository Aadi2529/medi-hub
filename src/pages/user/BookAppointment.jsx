import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Sidebar from "../../components/Sidebar";
import { getDoctors } from "../../services/doctorService";
import { logoutUser } from "../../services/authService";
import { bookAppointment } from "../../services/appointmentService";
import useAuth from "../../hooks/useAuth";

import "../../styles/BookAppointment.css";

const BookAppointment = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { currentUser, setCurrentUser } = useAuth();

  const [doctors, setDoctors] = useState([]);
  const [formData, setFormData] = useState({
    patientName: currentUser?.name || "",
    doctorId: "",
    doctorName: "",
    date: "",
    time: "",
    reason: "",
  });
  const [error, setError] = useState("");

  useEffect(() => {
    const list = getDoctors();
    setDoctors(list);

    if (location.state?.doctorId && list.length > 0) {
      const selected = list.find((d) => String(d.id) === String(location.state.doctorId));
      if (selected) {
        setFormData((prev) => ({
          ...prev,
          doctorId: String(selected.id),
          doctorName: selected.name,
        }));
      }
    }
  }, [location.state]);

  useEffect(() => {
    setFormData((prev) => ({ ...prev, patientName: currentUser?.name || "" }));
  }, [currentUser?.name]);

  const onChange = (e) => {
    const { name, value } = e.target;

    if (name === "doctorId") {
      const selected = doctors.find((d) => String(d.id) === String(value));
      setFormData((prev) => ({
        ...prev,
        doctorId: value,
        doctorName: selected ? selected.name : "",
      }));
      return;
    }

    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleLogout = () => {
    logoutUser();
    setCurrentUser(null);
    navigate("/login");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!formData.doctorId || !formData.doctorName) {
      setError("Please select a doctor.");
      return;
    }

    const selectedDoctor = doctors.find(
      (d) => String(d.id) === String(formData.doctorId)
    );

    const appointment = {
      patientName: formData.patientName,
      patientEmail: currentUser.email,
      doctorId: Number(formData.doctorId),
      doctorName: formData.doctorName,
      date: formData.date,
      time: formData.time,
      reason: formData.reason,
      fee: selectedDoctor ? selectedDoctor.fee : 0,
    };

    bookAppointment(appointment);
    navigate("/user/history");
  };

  return (
    <div className="dashboard-layout">
      <Sidebar role="user" />

      <main className="dashboard-main">
        <div className="dashboard-header">
          <div>
            <h1>Book Appointment</h1>
            <p className="muted">Find doctors and manage your healthcare visits</p>
          </div>
          <button type="button" className="btn btn-outline" onClick={handleLogout}>
            Logout
          </button>
        </div>

        <div className="dashboard-panel">
          <h2>Appointment Form</h2>

          {error && <p className="error-text">{error}</p>}

          <form className="form" onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="patientName">Patient Name</label>
                <input
                  type="text"
                  id="patientName"
                  name="patientName"
                  value={formData.patientName}
                  onChange={onChange}
                  readOnly
                />
              </div>

              <div className="form-group">
                <label htmlFor="doctorId">Doctor</label>
                <select
                  id="doctorId"
                  name="doctorId"
                  value={formData.doctorId}
                  onChange={onChange}
                  required
                >
                  <option value="" disabled>
                    Select a doctor
                  </option>
                  {doctors.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name} - {d.specialization}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="date">Appointment Date</label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  value={formData.date}
                  onChange={onChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="time">Appointment Time</label>
                <input
                  type="time"
                  id="time"
                  name="time"
                  value={formData.time}
                  onChange={onChange}
                  required
                />
              </div>

              <div className="form-group" style={{ gridColumn: "1 / -1" }}>
                <label htmlFor="reason">Problem / Reason for Visit</label>
                <textarea
                  id="reason"
                  name="reason"
                  value={formData.reason}
                  onChange={onChange}
                  placeholder="Describe your symptoms or reason"
                  required
                />
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                Submit Appointment
              </button>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => navigate("/user/home")}
              >
                Back to Home
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
};

export default BookAppointment;

