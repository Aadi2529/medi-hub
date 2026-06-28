import { ADMIN, STORAGE_KEYS } from "../utils/constants";

export const registerUser = (userData) => {
  const users = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS)) || [];
  const existingUser = users.find((user) => user.email === userData.email);

  if (existingUser) {
    return null;
  }

  const newUser = {
    id: Date.now(),
    ...userData,
    role: "user",
  };

  users.push(newUser);
  localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
  return newUser;
};

export const loginUser = (email, password) => {
  if (email === ADMIN.email && password === ADMIN.password) {
    const adminSession = {
      name: ADMIN.name,
      email: ADMIN.email,
      role: ADMIN.role,
    };
    sessionStorage.setItem(
      STORAGE_KEYS.CURRENT_USER,
      JSON.stringify(adminSession)
    );
    return adminSession;
  }

  const users = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS)) || [];
  const foundUser = users.find(
    (user) => user.email === email && user.password === password
  );

  if (foundUser) {
    const userSession = {
      name: foundUser.name,
      email: foundUser.email,
      role: foundUser.role,
    };
    sessionStorage.setItem(
      STORAGE_KEYS.CURRENT_USER,
      JSON.stringify(userSession)
    );
    return userSession;
  }

  return null;
};

export const logoutUser = () => {
  sessionStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
};

export const getUserProfile = (email) => {
  const users = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS)) || [];
  return users.find((user) => user.email === email) || null;
};
