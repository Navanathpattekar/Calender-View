// import React, { createContext, useContext } from "react";
// import { useEventManager } from "../hooks/useEventManager";
// import { CalendarEvent } from "../types";
// import { sampleEvents } from "../sample-data";

// interface EventContextType {
//   events: CalendarEvent[];
//   add: (ev: CalendarEvent) => void;
//   update: (id: string, ev: CalendarEvent) => void;
//   remove: (id: string) => void;
// }

// const EventContext = createContext<EventContextType | undefined>(undefined);

// export const EventProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
//   const { events, add, update, remove } = useEventManager(sampleEvents);
//   return (
//     <EventContext.Provider value={{ events, add, update, remove }}>
//       {children}
//     </EventContext.Provider>
//   );
// };

// export const useEvents = () => {
//   const ctx = useContext(EventContext);
//   if (!ctx) throw new Error("useEvents must be used within EventProvider");
//   return ctx;
// };


import React, { createContext, useContext, useState, useEffect } from "react";
import { CalendarEvent } from "../types";

interface EventContextType {
  events: CalendarEvent[];
  add: (ev: CalendarEvent) => void;
  update: (id: string, ev: CalendarEvent) => void;
  remove: (id: string) => void;
}

const EventContext = createContext<EventContextType | undefined>(undefined);

export const EventProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [events, setEvents] = useState<CalendarEvent[]>(() => {
    const saved = localStorage.getItem("events");
    if (!saved) return [];
    try {
      const parsed = JSON.parse(saved);
      // ✅ Convert all stored date strings back to Date objects
      return parsed.map((ev: any) => ({
        ...ev,
        startDate: new Date(ev.startDate),
        endDate: new Date(ev.endDate),
      }));
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("events", JSON.stringify(events));
  }, [events]);

  const add = (ev: CalendarEvent) => setEvents((prev) => [...prev, ev]);
  const update = (id: string, ev: CalendarEvent) =>
    setEvents((prev) => prev.map((e) => (e.id === id ? ev : e)));
  const remove = (id: string) => setEvents((prev) => prev.filter((e) => e.id !== id));

  return (
    <EventContext.Provider value={{ events, add, update, remove }}>
      {children}
    </EventContext.Provider>
  );
};

export const useEvents = () => {
  const ctx = useContext(EventContext);
  if (!ctx) throw new Error("useEvents must be used within EventProvider");
  return ctx;
};
