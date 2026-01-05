"use client";

import { createContext, useContext, useState } from "react";

type AuthContextType = {
  isLoggedIn: boolean;
  userEmail: string | null;
  login: (email: string) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [userEmail, setUserEmail] = useState<string | null>(null);

  function login(email: string) {
    setUserEmail(email);
  }

  function logout() {
    setUserEmail(null);
  }

  return (
    <AuthContext.Provider
      value={{
        isLoggedIn: !!userEmail,
        userEmail,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return context;
}
