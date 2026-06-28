import { APPOINTMENT_STATUS, STORAGE_KEYS } from "../utils/constants";

export const initializeAppointments = () => {
  const appointments = localStorage.getItem(STORAGE_KEYS.APPOINTMENTS);
  if (!appointments) {
    localStorage.setItem(STORAGE_KEYS.APPOINTMENTS, JSON.stringify([]));
  }
};

const getAllAppointments = () => {
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.APPOINTMENTS)) || [];
};

const saveAppointments = (appointments) => {
  localStorage.setItem(STORAGE_KEYS.APPOINTMENTS, JSON.stringify(appointments));
};

export const getAppointments = () => {
  return getAllAppointments();
};

export const getUserAppointments = (userEmail) => {
  return getAllAppointments().filter(
    (appointment) => appointment.patientEmail === userEmail
  );
};

export const bookAppointment = (appointmentData) => {
  const appointments = getAllAppointments();
  const newAppointment = {
    id: Date.now(),
    ...appointmentData,
    status: APPOINTMENT_STATUS.PENDING,
    createdAt: new Date().toISOString(),
  };
  appointments.push(newAppointment);
  saveAppointments(appointments);
  return newAppointment;
};

export const cancelAppointment = (appointmentId) => {
  const appointments = getAllAppointments().map((appointment) =>
    appointment.id === appointmentId
      ? { ...appointment, status: APPOINTMENT_STATUS.CANCELLED }
      : appointment
  );
  saveAppointments(appointments);
};

export const updateAppointmentStatus = (appointmentId, status) => {
  const appointments = getAllAppointments().map((appointment) =>
    appointment.id === appointmentId ? { ...appointment, status } : appointment
  );
  saveAppointments(appointments);
};
