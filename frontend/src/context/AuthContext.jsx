import { createContext, useContext, useEffect, useState } from "react";
import { logout as apiLogout } from "../lib/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => ({
    name: localStorage.getItem("name"),
    email: localStorage.getItem("email"),
    role: localStorage.getItem("role"),
    isLoggedIn: !!localStorage.getItem("token"),
  }));

  const loginUser = (data) => {
    setUser({
      name: data.name,
      email: data.email,
      role: data.role,
      isLoggedIn: true,
    });
  };

  const logout = () => {
    apiLogout();
    setUser({ name: null, email: null, role: null, isLoggedIn: false });
  };

  return (
    <AuthContext.Provider value={{ user, loginUser, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
