import { useEffect, useState } from "react";
import Sidebar from "../../components/Sidebar";
import { getUserAppointments, cancelAppointment } from "../../services/appointmentService";
import { APPOINTMENT_STATUS } from "../../utils/constants";
import useAuth from "../../hooks/useAuth";
import "../../styles/History.css";

const History = () => {
  const { currentUser } = useAuth();
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    if (!currentUser?.email) return;
    setAppointments(getUserAppointments(currentUser.email));
  }, [currentUser?.email]);

  const handleCancel = (appointmentId) => {
    cancelAppointment(appointmentId);
    setAppointments((prev) =>
      prev.map((a) =>
        a.id === appointmentId
          ? { ...a, status: APPOINTMENT_STATUS.CANCELLED }
          : a
      )
    );
  };

  return (
    <div className="dashboard-layout">
      <Sidebar role="user" />

      <main className="dashboard-main">
        <div className="dashboard-header">
          <div>
            <h1>Appointment History</h1>
            <p className="muted">View your booked appointments and cancel if needed</p>
          </div>
        </div>

        <div className="dashboard-panel">
          {appointments.length === 0 ? (
            <p className="muted">No appointments found.</p>
          ) : (
            <div className="appointment-history-list">
              {appointments
                .slice()
                .reverse()
                .map((appointment) => (
                  <div className="appointment-card" key={appointment.id}>
                    <div className="appointment-header">
                      <h3>{appointment.doctorName}</h3>
                      <span
                        className={`status-badge status-${String(
                          appointment.status
                        ).toLowerCase()}`}
                      >
                        {appointment.status}
                      </span>
                    </div>

                    <div className="appointment-details">
                      <p>
                        <strong>Date:</strong> {appointment.date}
                      </p>
                      <p>
                        <strong>Time:</strong> {appointment.time}
                      </p>
                      <p>
                        <strong>Reason:</strong> {appointment.reason}
                      </p>
                      <p>
                        <strong>Fee:</strong> ₹{appointment.fee}
                      </p>
                    </div>

                    {(appointment.status === APPOINTMENT_STATUS.PENDING ||
                      appointment.status === APPOINTMENT_STATUS.CONFIRMED) && (
                        <button
                          type="button"
                          className="btn btn-danger btn-sm cancel-btn"
                          onClick={() => handleCancel(appointment.id)}
                        >
                          Cancel Appointment
                        </button>
                      )}
                  </div>
                ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default History;

