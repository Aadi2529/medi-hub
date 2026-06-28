import { APPOINTMENT_STATUS } from "../utils/constants";
import "../styles/AppointmentCard.css";

const AppointmentCard = ({

  appointment,
  showCancel = false,
  showStatusUpdate = false,
  onCancel,
  onStatusChange,
}) => {
  const statusClass = appointment.status.toLowerCase();

  return (
    <div className="appointment-card">
      <div className="appointment-header">
        <h3>{appointment.doctorName}</h3>
        <span className={`status-badge status-${statusClass}`}>
          {appointment.status}
        </span>
      </div>

      <p>
        <strong>Patient:</strong> {appointment.patientName}
      </p>
      <p>
        <strong>Date:</strong> {appointment.date}
      </p>
      <p>
        <strong>Time:</strong> {appointment.time}
      </p>
      <p>
        <strong>Reason:</strong> {appointment.reason}
      </p>

      {showCancel &&
        appointment.status !== APPOINTMENT_STATUS.CANCELLED &&
        appointment.status !== APPOINTMENT_STATUS.COMPLETED && (
          <button
            type="button"
            className="btn btn-danger btn-sm"
            onClick={() => onCancel(appointment.id)}
          >
            Cancel Appointment
          </button>
        )}

      {showStatusUpdate && (
        <div className="status-actions">
          <label htmlFor={`status-${appointment.id}`}>Update Status:</label>
          <select
            id={`status-${appointment.id}`}
            value={appointment.status}
            onChange={(e) => onStatusChange(appointment.id, e.target.value)}
          >
            <option value={APPOINTMENT_STATUS.PENDING}>Pending</option>
            <option value={APPOINTMENT_STATUS.CONFIRMED}>Confirmed</option>
            <option value={APPOINTMENT_STATUS.COMPLETED}>Completed</option>
            <option value={APPOINTMENT_STATUS.CANCELLED}>Cancelled</option>
          </select>
        </div>
      )}
    </div>
  );
};

export default AppointmentCard;
