"use client";

import { createContext, useContext, useState, ReactNode } from "react";

interface AuthContextType {
  isLoggedIn: boolean;
  users: { email: string; password: string }[];
  login: (email: string, password: string) => boolean;
  register: (email: string, password: string) => void;
  logout: () => void; // إضافة logout هنا
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [users, setUsers] = useState<{ email: string; password: string }[]>([]);

  const login = (email: string, password: string) => {
    const userExists = users.find(u => u.email === email && u.password === password);
    if (userExists) setIsLoggedIn(true);
    return !!userExists;
  };

  const register = (email: string, password: string) => {
    setUsers([...users, { email, password }]);
  };

  const logout = () => {
    setIsLoggedIn(false);
  };

  return (
    <AuthContext.Provider value={{ isLoggedIn, users, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};
