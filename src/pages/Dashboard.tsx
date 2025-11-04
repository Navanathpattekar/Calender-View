import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useEvents } from "../context/EventContext"; // ✅ shared events

export default function Dashboard() {
  const [time, setTime] = useState(new Date());
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState<"tasks" | "events" | null>(null);
  const { events } = useEvents(); // ✅ get all calendar events

  const today = new Date().toISOString().split("T")[0];

  // Sample daily tasks
  const tasks = [
    { id: 1, name: "Team Meeting", desc: "Weekly sync with dev team", date: today, time: "10:00 AM" },
    { id: 2, name: "Code Review", desc: "Review pull requests", date: today, time: "12:00 PM" },
    { id: 3, name: "Testing", desc: "Run regression tests", date: today, time: "3:00 PM" },
  ];

  // ✅ Get upcoming calendar events
  const upcomingEvents = events.filter((ev) => new Date(ev.startDate) >= new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleOpenModal = (type: "tasks" | "events") => {
    setModalType(type);
    setModalOpen(true);
  };

  const handleClose = () => {
    setModalOpen(false);
    setModalType(null);
  };

  return (
    <div className="space-y-6 relative">
      <h2 className="text-2xl font-bold">Dashboard Overview</h2>
      <p className="text-gray-500 dark:text-gray-400">
        Real-time stats and synced calendar events.
      </p>

      {/* Real-time summary cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 rounded-lg bg-blue-100 dark:bg-blue-900">
          📅 <b>{time.toLocaleDateString()}</b>
        </div>
        <div className="p-4 rounded-lg bg-green-100 dark:bg-green-900">
          ⏰ <b>{time.toLocaleTimeString()}</b>
        </div>
        <button
          onClick={() => handleOpenModal("tasks")}
          className="p-4 rounded-lg bg-yellow-100 dark:bg-yellow-900 text-left hover:scale-105 transition"
        >
          ✅ <b>{tasks.length}</b> Tasks Today
        </button>
        <button
          onClick={() => handleOpenModal("events")}
          className="p-4 rounded-lg bg-red-100 dark:bg-red-900 text-left hover:scale-105 transition"
        >
          ⚡ <b>{upcomingEvents.length}</b> Upcoming Events
        </button>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow-xl max-w-lg w-full mx-4"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
            >
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-semibold text-blue-600 dark:text-blue-400">
                  {modalType === "tasks" ? "Today's Tasks" : "Upcoming Events"}
                </h3>
                <button
                  onClick={handleClose}
                  className="text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
                >
                  ✖
                </button>
              </div>

              <div className="space-y-3 max-h-80 overflow-y-auto">
                {(modalType === "tasks" ? tasks : upcomingEvents).map((item: any) => (
                  <div
                    key={item.id}
                    className="border border-gray-200 dark:border-gray-700 rounded-lg p-3 hover:bg-gray-50 dark:hover:bg-gray-800 transition"
                  >
                    <div className="flex justify-between">
                      <h4 className="font-medium">{item.title || item.name}</h4>
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        {item.date || new Date(item.startDate).toLocaleDateString()} •{" "}
                        {item.time ||
                          new Date(item.startDate).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      {item.description || item.desc}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex justify-end">
                <button
                  onClick={handleClose}
                  className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
