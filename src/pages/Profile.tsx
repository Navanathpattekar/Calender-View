import React from "react";
import { useAuth } from "../context/AuthContext";

export default function Profile() {
  const { user, logout } = useAuth();

  if (!user) return <div className="p-6 text-center">No user data found.</div>;

  return (
    <div className="p-6 flex flex-col items-center gap-4">
      <img
        src={user.photo}
        alt="Profile"
        className="w-24 h-24 rounded-full border-4 border-blue-500 shadow"
      />
      <h2 className="text-2xl font-semibold">{user.name}</h2>
      <p className="text-gray-500 dark:text-gray-400">{user.email}</p>
      <button
        onClick={logout}
        className="px-4 py-2 mt-2 bg-red-600 text-white rounded hover:bg-red-700 transition"
      >
        Logout
      </button>
    </div>
  );
}
