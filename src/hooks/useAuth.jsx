import React, { createContext, useState, useContext, useEffect } from "react";
import api from "../api/axiosInstance";

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // 🔥 Load user from localStorage
  useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }

    setLoading(false);
  }, []);

  // 🔥 LOGIN
  const login = async (email, password) => {
    try {
      const res = await api.post("/auth/login", {
        email,        // ✅ CORRECT FIELD
        password,     // ✅ CORRECT FIELD
      });

      console.log("LOGIN SUCCESS:", res.data);

      const { token, user } = res.data;

      // Save
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      setUser(user);

      return { success: true, user }; // ✅ IMPORTANT

    } catch (error) {
      console.log("LOGIN ERROR:", error.response?.data);

      return {
        success: false,
        message:
          error.response?.data?.message || "Invalid credentials",
      };
    }
  };

  // 🔥 LOGOUT
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };

   const isAuthenticated = !!user;
  return (
    <AuthContext.Provider value={{ user, login, logout, loading, isAuthenticated }}>
      {children}
    </AuthContext.Provider>
  );
};