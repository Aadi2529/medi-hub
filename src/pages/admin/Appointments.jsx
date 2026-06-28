import { useEffect, useState } from "react";
import Sidebar from "../../components/Sidebar";
import {
  getAppointments,
  updateAppointmentStatus,
} from "../../services/appointmentService";
import { APPOINTMENT_STATUS } from "../../utils/constants";
import "../../styles/Appointments.css";

const Appointments = () => {
  const [appointments, setAppointments] = useState([]);

  const loadAppointments = () => {
    setAppointments(getAppointments());
  };

  useEffect(() => {
    loadAppointments();
  }, []);

  const handleStatusChange = (appointmentId, status) => {
    updateAppointmentStatus(appointmentId, status);
    loadAppointments();
  };

  return (
    <div className="dashboard-layout">
      <Sidebar role="admin" />

      <main className="dashboard-main">
        <div className="dashboard-header">
          <div>
            <h1>Manage Appointments</h1>
            <p className="muted">View and update appointment status</p>
          </div>
        </div>

        <div className="dashboard-panel">
          <h2>All Appointments ({appointments.length})</h2>
          {appointments.length === 0 ? (
            <p className="muted">No appointments booked yet.</p>
          ) : (
            <div className="table-wrapper">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Patient Name</th>
                    <th>Doctor Name</th>
                    <th>Date</th>
                    <th>Time</th>
                    <th>Problem</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {appointments.slice().reverse().map((appointment) => (
                    <tr key={appointment.id}>
                      <td className="patient-name-cell">{appointment.patientName}</td>
                      <td>{appointment.doctorName}</td>
                      <td>{appointment.date}</td>
                      <td>{appointment.time}</td>
                      <td>
                        <span className="reason-text">{appointment.reason}</span>
                      </td>
                      <td>
                        <select
                          value={appointment.status}
                          onChange={(e) => handleStatusChange(appointment.id, e.target.value)}
                          className={`status-select status-select-${String(appointment.status).toLowerCase()}`}
                        >
                          <option value={APPOINTMENT_STATUS.PENDING}>Pending</option>
                          <option value={APPOINTMENT_STATUS.CONFIRMED}>Confirmed</option>
                          <option value={APPOINTMENT_STATUS.COMPLETED}>Completed</option>
                          <option value={APPOINTMENT_STATUS.CANCELLED}>Cancelled</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Appointments;
