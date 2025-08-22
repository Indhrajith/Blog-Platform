import React, { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  // Hardcoded PIN for demo (replace with secure backend auth later)
  const OWNER_PIN = "1234";

  const login = async (pin) => {
    if (pin === OWNER_PIN) {
      setUser({ role: "owner" });
      return true; // success
    }
    return false; // failure
  };

  const logout = () => {
    setUser(null);
  };

  const isOwner = user?.role === "owner";

  return (
    <AuthContext.Provider value={{ user, login, logout, isOwner }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
