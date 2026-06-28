export const ADMIN = {
  name: "Admin",
  email: "admin@gmail.com",
  password: "123456",
  role: "admin",
};

export const DOCTORS = [
  {
    id: 1,
    name: "Dr. Rahul Sharma",
    specialization: "Dentist",
    experience: "5 years",
    fee: 500,
  },
  {
    id: 2,
    name: "Dr. Priya Patil",
    specialization: "Skin Consultation",
    experience: "7 years",
    fee: 700,
  },
  {
    id: 3,
    name: "Dr. Amit Verma",
    specialization: "General Checkup",
    experience: "8 years",
    fee: 400,
  },
  {
    id: 4,
    name: "Dr. Sneha Reddy",
    specialization: "Diabetes Care",
    experience: "6 years",
    fee: 600,
  },
];

export const STORAGE_KEYS = {
  USERS: "medicare_users",
  DOCTORS: "medicare_doctors",
  APPOINTMENTS: "medicare_appointments",
  CURRENT_USER: "medicare_current_user",
};

export const APPOINTMENT_STATUS = {
  PENDING: "Pending",
  CONFIRMED: "Confirmed",
  CANCELLED: "Cancelled",
  COMPLETED: "Completed",
};
