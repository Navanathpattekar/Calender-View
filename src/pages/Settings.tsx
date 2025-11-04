import React, { useState, useEffect } from "react";

export default function Settings() {
  const [defaultView, setDefaultView] = useState("month");
  const [accentColor, setAccentColor] = useState("#3b82f6");
  const [darkMode, setDarkMode] = useState(localStorage.getItem("theme") === "dark");
  const [notifications, setNotifications] = useState(
    localStorage.getItem("notifications") === "true"
  );
  const [saved, setSaved] = useState(false);

  // Load preferences
  useEffect(() => {
    const stored = localStorage.getItem("calendarSettings");
    if (stored) {
      const s = JSON.parse(stored);
      setDefaultView(s.defaultView || "month");
      setAccentColor(s.accentColor || "#3b82f6");
      setNotifications(s.notifications ?? true);
    }
  }, []);

  // Apply dark/light mode immediately
  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) root.classList.add("dark");
    else root.classList.remove("dark");
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  const handleSave = () => {
    const prefs = { defaultView, accentColor, notifications };
    localStorage.setItem("calendarSettings", JSON.stringify(prefs));
    localStorage.setItem("notifications", notifications.toString());
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="p-6 space-y-6">
      <h2 className="text-2xl font-bold mb-2">Settings ⚙️</h2>
      <p className="text-gray-500 dark:text-gray-400">
        Customize your calendar and app preferences.
      </p>

      <div className="grid gap-6 mt-6 max-w-lg">
        {/* Default Calendar View */}
        <div>
          <label className="block font-medium mb-1">Default Calendar View</label>
          <select
            value={defaultView}
            onChange={(e) => setDefaultView(e.target.value)}
            className="w-full border rounded p-2 bg-white dark:bg-gray-800 dark:text-white"
          >
            <option value="month">Month</option>
            <option value="week">Week</option>
            <option value="day">Day</option>
          </select>
        </div>

        {/* Accent Color */}
        <div>
          <label className="block font-medium mb-1">Accent Color</label>
          <input
            type="color"
            value={accentColor}
            onChange={(e) => setAccentColor(e.target.value)}
            className="w-16 h-10 p-1 border rounded"
          />
          <p className="text-sm text-gray-500 mt-1">
            Used for highlights and event colors.
          </p>
        </div>

        {/* Theme Toggle */}
        <div className="flex items-center justify-between">
          <span className="font-medium">Dark Mode</span>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={darkMode}
              onChange={() => setDarkMode((v) => !v)}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-400 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-5 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
          </label>
        </div>

        {/* Notifications */}
        <div className="flex items-center justify-between">
          <span className="font-medium">Enable Reminders</span>
          <input
            type="checkbox"
            checked={notifications}
            onChange={() => setNotifications((n) => !n)}
            className="w-5 h-5 accent-blue-600"
          />
        </div>

        {/* Save Button */}
        <button
          onClick={handleSave}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
        >
          Save Preferences
        </button>

        {saved && (
          <p className="text-green-500 text-sm font-medium">✅ Preferences Saved!</p>
        )}
      </div>
    </div>
  );
}
