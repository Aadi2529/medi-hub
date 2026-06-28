import { DOCTORS, STORAGE_KEYS } from "../utils/constants";

export const initializeDoctors = () => {
  const doctors = localStorage.getItem(STORAGE_KEYS.DOCTORS);
  if (!doctors) {
    localStorage.setItem(STORAGE_KEYS.DOCTORS, JSON.stringify(DOCTORS));
  }
};

export const getDoctors = () => {
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.DOCTORS)) || [];
};

export const addDoctor = (doctorData) => {
  const doctors = getDoctors();
  const newDoctor = {
    id: Date.now(),
    ...doctorData,
    fee: Number(doctorData.fee),
  };
  doctors.push(newDoctor);
  localStorage.setItem(STORAGE_KEYS.DOCTORS, JSON.stringify(doctors));
  return newDoctor;
};

export const updateDoctor = (updatedDoctor) => {
  const doctors = getDoctors().map((doctor) =>
    doctor.id === updatedDoctor.id
      ? { ...updatedDoctor, fee: Number(updatedDoctor.fee) }
      : doctor
  );
  localStorage.setItem(STORAGE_KEYS.DOCTORS, JSON.stringify(doctors));
};

export const deleteDoctor = (doctorId) => {
  const doctors = getDoctors().filter((doctor) => doctor.id !== doctorId);
  localStorage.setItem(STORAGE_KEYS.DOCTORS, JSON.stringify(doctors));
};
