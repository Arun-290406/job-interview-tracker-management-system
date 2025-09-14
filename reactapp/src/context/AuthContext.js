import React, { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  // Mocked applications (in real app, fetch from API)
  const allApplications = [
    { id: 1, position: "Frontend Developer", company: "Google", status: "Interview Scheduled", candidate: "candidate@test.com" },
    { id: 2, position: "Backend Engineer", company: "Microsoft", status: "Pending", candidate: "candidate@test.com" },
    { id: 3, position: "Data Scientist", company: "Netflix", status: "Rejected", candidate: "other@test.com" },
  ];

  // Dummy login
  const login = (email, password) => {
    if (email === "candidate@test.com" && password === "1234") {
      setUser({ email, role: "candidate" });
      return { success: true, role: "candidate" };
    } else if (email === "counselor@test.com" && password === "1234") {
      setUser({ email, role: "counselor" });
      return { success: true, role: "counselor" };
    } else if (email === "admin@test.com" && password === "1234") {
      setUser({ email, role: "admin" });
      return { success: true, role: "admin" };
    } else {
      return { success: false, message: "Invalid email or password" };
    }
  };

  const logout = () => {
    setUser(null);
  };

  // Role-based application access
  const getApplications = () => {
    if (!user) return [];
    if (user.role === "admin") return allApplications;
    if (user.role === "candidate") {
      return allApplications.filter((app) => app.candidate === user.email);
    }
    if (user.role === "counselor") {
      // maybe show all, or filtered differently
      return allApplications;
    }
    return [];
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, getApplications }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
