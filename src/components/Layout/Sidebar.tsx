import React from "react";
import { motion } from "framer-motion";
import { Home, Calendar, Settings, User } from "lucide-react";
import { Link } from "react-router-dom";

interface Props {
  open: boolean;
  onClose: () => void;
  darkMode?: boolean;
}

const Sidebar: React.FC<Props> = ({ open, onClose, darkMode }) => {
  return (
    <motion.aside
      initial={{ x: -250 }}
      animate={{ x: open ? 0 : -250 }}
      transition={{ duration: 0.3 }}
      className={`fixed top-0 left-0 h-full w-64 z-40 shadow-lg ${
        darkMode ? "bg-gray-900 text-gray-100" : "bg-white text-gray-900"
      }`}
    >
      <div className="p-4 font-bold text-lg border-b dark:border-gray-700">Navigation</div>
      <nav className="flex flex-col p-4 gap-3">
        <Link to="/" onClick={onClose} className="flex items-center gap-3 p-2 hover:bg-blue-100 rounded">
          <Home size={18} /> Dashboard
        </Link>
        <Link to="/calendar" onClick={onClose} className="flex items-center gap-3 p-2 hover:bg-blue-100 rounded">
          <Calendar size={18} /> Calendar
        </Link>
        <Link to="/profile" onClick={onClose} className="flex items-center gap-3 p-2 hover:bg-blue-100 rounded">
          <User size={18} /> Profile
        </Link>
        <Link to="/settings" onClick={onClose} className="flex items-center gap-3 p-2 hover:bg-blue-100 rounded">
          <Settings size={18} /> Settings
        </Link>
      </nav>
    </motion.aside>
  );
};

export default Sidebar;
