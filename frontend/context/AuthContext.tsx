"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axiosInstance from "@/utils/axiosInstance";

/* =========================
   TYPES
========================= */
interface User {
  _id: string;
  email: string;
  role_id: "ADMIN" | "PRINCIPAL" | "FACULTY" | "STUDENT" | "PARENT";
  institution_id: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

/* =========================
   CONTEXT
========================= */
const AuthContext = createContext<AuthContextType | null>(null);

/* =========================
   PROVIDER
========================= */
export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  /* =========================
     LOAD USER ON REFRESH
  ========================= */
  const fetchCurrentUser = async () => {
    try {
      const res = await axiosInstance.get("/user/me");
      setUser(res.data.data);
    } catch (error) {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCurrentUser();
  }, []);

  /* =========================
     LOGIN
  ========================= */
  const login = async (email: string, password: string) => {
    const res = await axiosInstance.post("/user/login", {
      email,
      password,
    });

    const loggedInUser: User = res.data.data.user;
    console.log("Logged in user:", loggedInUser);
    setUser(loggedInUser);

    // 🔀 Role-based redirect
    router.push(`/${loggedInUser.role_id.toLowerCase()}/dashboard`);
  };

  /* =========================
     LOGOUT
  ========================= */
  const logout = async () => {
    await axiosInstance.post("/user/logout");
    setUser(null);
    router.push("/login");
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

/* =========================
   HOOK
========================= */
export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return ctx;
};
