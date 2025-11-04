import React, { Dispatch, SetStateAction } from "react";
import { useNavigate } from "react-router-dom";
import { Menu, CalendarDays, Sun, Moon, User } from "lucide-react";

export interface TopBarProps {
  onToggleSidebar: () => void;
  darkMode: boolean;
  setDarkMode: Dispatch<SetStateAction<boolean>>;
}

const TopBar: React.FC<TopBarProps> = ({
  onToggleSidebar,
  darkMode,
  setDarkMode,
}) => {
  const navigate = useNavigate();

  return (
    <header className="flex items-center justify-between px-4 py-3 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 shadow-sm transition-colors duration-300">
      {/* LEFT SECTION */}
      <div className="flex items-center gap-3">
        {/* ✅ Always visible hamburger */}
        <button
          onClick={onToggleSidebar}
          className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300 transition-colors"
          aria-label="Toggle sidebar"
        >
          <Menu size={22} />
        </button>

        {/* App Title — navigates to calendar */}
        <div
          onClick={() => navigate("/calendar")}
          className="flex items-center gap-2 text-lg font-semibold text-blue-700 dark:text-blue-400 cursor-pointer hover:scale-105 transition-transform"
          title="Go to Calendar"
        >
          <CalendarDays size={22} />
          <span>My Calendar</span>
        </div>
      </div>

      {/* RIGHT SECTION */}
      <div className="flex items-center gap-3">
        {/* Dark/Light mode toggle */}
        <button
          onClick={() => setDarkMode((prev) => !prev)}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          aria-label="Toggle theme"
        >
          {darkMode ? (
            <>
              <Sun size={18} className="text-yellow-400" /> <span>Light</span>
            </>
          ) : (
            <>
              <Moon size={18} className="text-blue-400" /> <span>Dark</span>
            </>
          )}
        </button>

        {/* Profile Icon — navigates to Profile */}
        <button
          onClick={() => navigate("/profile")}
          className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition"
          title="Go to Profile"
          aria-label="Profile"
        >
          <User size={20} className="text-gray-700 dark:text-gray-200" />
        </button>
      </div>
    </header>
  );
};

export default TopBar;
