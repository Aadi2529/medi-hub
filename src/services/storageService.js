import { DOCTORS, STORAGE_KEYS } from "../utils/constants";

export const initializeStorage = () => {
  // Doctors
  const existingDoctors = localStorage.getItem(STORAGE_KEYS.DOCTORS);
  if (!existingDoctors) {
    localStorage.setItem(STORAGE_KEYS.DOCTORS, JSON.stringify(DOCTORS));
  }

  // Appointments
  const existingAppointments = localStorage.getItem(STORAGE_KEYS.APPOINTMENTS);
  if (!existingAppointments) {
    localStorage.setItem(STORAGE_KEYS.APPOINTMENTS, JSON.stringify([]));
  }

  // Users (leave empty list if not present)
  const existingUsers = localStorage.getItem(STORAGE_KEYS.USERS);
  if (!existingUsers) {
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify([]));
  }

  // Current user is intentionally NOT initialized/overwritten here.
  // It will be set on login and loaded by AuthContext from sessionStorage.
};
