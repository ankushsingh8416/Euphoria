"use client";
import { createContext, useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { decodeJwt } from "jose";
import { useRouter } from "next/navigation";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const { data: session } = useSession();
  const router = useRouter();
  const [authToken, setAuthToken] = useState(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedToken = localStorage.getItem("authToken");
      if (storedToken) {
        setAuthToken(storedToken);
        let decodedToken = null;
        try { decodedToken = decodeJwt(storedToken); } catch {}

        if (window.location.pathname === "/cpanel/login" && decodedToken?.isAdmin) {
          router.push("/cpanel/dashboard");
        }
      }
    }
  }, []);

  const setToken = (token) => {
    localStorage.setItem("authToken", token);
    setAuthToken(token);
  };

  return (
    <AuthContext.Provider value={{ authToken, setToken }}>
      {children}
    </AuthContext.Provider>
  );
};
