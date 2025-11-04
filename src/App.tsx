import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout/Layout";
import CalendarView from "./components/Calendar/CalendarView";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import Login from "./pages/Login";
import Signup from "./pages/Signup"; // 🆕 Signup page
import { sampleEvents } from "./sample-data";
import { EventProvider } from "./context/EventContext";
import { AuthProvider, useAuth } from "./context/AuthContext";

// ✅ ProtectedRoute wrapper
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  return user ? <>{children}</> : <Navigate to="/login" replace />;
}

export default function App() {
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <AuthProvider>
      <EventProvider>
        <Router>
          <Routes>
            {/* 🧩 Public Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />

            {/* 🧠 Protected Routes */}
            <Route
              path="/*"
              element={
                <ProtectedRoute>
                  <Layout>
                    <center>
                    <h1
                      className="text-4xl md:text-5xl font-bold 
                                bg-gradient-to-r from-blue-600 via-purple-500 to-pink-500 
                                bg-clip-text text-transparent 
                                animate-fadeIn"
                      style={{ fontFamily: "'Dancing Script', 'Pacifico', cursive" }}
                    >
                      Welcome to Navanath’s Calendar ✨
                    </h1>
                    <p className="text-gray-500 dark:text-gray-400 mt-2 text-sm md:text-base">
                      Plan your days, celebrate festivals, and stay organized beautifully 🌸
                    </p>
                    </center>

                    <div
                      className={`max-w-6xl mx-auto rounded-2xl p-6 mt-6 shadow-lg transition-colors duration-300 ${
                        theme === "dark"
                          ? "bg-gray-900 text-white"
                          : "bg-white text-gray-800"
                      }`}
                    >
                      <Routes>
                        <Route path="/" element={<Dashboard />} />
                        <Route
                          path="/calendar"
                          element={
                            <CalendarView
                              initialView="month"
                              initialEvents={sampleEvents}
                            />
                          }
                        />
                        <Route path="/profile" element={<Profile />} />
                        <Route path="/settings" element={<Settings />} />
                        <Route path="*" element={<Navigate to="/" replace />} />
                      </Routes>
                    </div>
                  </Layout>
                </ProtectedRoute>
              }
            />
          </Routes>
        </Router>
      </EventProvider>
    </AuthProvider>
  );
}
