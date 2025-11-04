import React, { createContext, useContext, useState, useEffect } from "react";

interface User {
  name: string;
  email: string;
  password: string;
  photo?: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => boolean;
  signup: (user: User) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  login: () => false,
  signup: () => false,
  logout: () => {},
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  // ✅ Load session on mount
  useEffect(() => {
    const storedUser = localStorage.getItem("currentUser");
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch {
        localStorage.removeItem("currentUser"); // cleanup if corrupted
      }
    }
  }, []);

  // ✅ Login existing user
  const login = (email: string, password: string) => {
    const allUsers: User[] = JSON.parse(localStorage.getItem("users") || "[]");
    const found = allUsers.find(
      (u) => u.email === email && u.password === password
    );
    if (found) {
      setUser(found);
      localStorage.setItem("currentUser", JSON.stringify(found));
      return true;
    }
    return false;
  };

  // ✅ Signup new user
  const signup = (userData: User) => {
    const allUsers: User[] = JSON.parse(localStorage.getItem("users") || "[]");
    const exists = allUsers.some((u) => u.email === userData.email);

    if (exists) return false; // User already exists

    const updated = [...allUsers, userData];
    localStorage.setItem("users", JSON.stringify(updated));

    // Set current session user
    setUser(userData);
    localStorage.setItem("currentUser", JSON.stringify(userData));
    return true;
  };

  // ✅ Logout — full cleanup
  const logout = () => {
    setUser(null);
    localStorage.removeItem("currentUser");

    // optional: clear temporary data like theme/events if user-specific
    sessionStorage.clear();
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// ✅ Safe custom hook
export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
