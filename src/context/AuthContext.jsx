import { createContext, useState } from "react";
import { STORAGE_KEYS } from "../utils/constants";

export const AuthContext =
  createContext();

const AuthProvider = ({ children }) => {

  const [currentUser, setCurrentUser] =
    useState(
      JSON.parse(
        sessionStorage.getItem(
          STORAGE_KEYS.CURRENT_USER
        )
      ) || null
    );

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        setCurrentUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;