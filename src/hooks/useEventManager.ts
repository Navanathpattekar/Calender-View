// import { useCallback, useState } from 'react'
// import { CalendarEvent } from '../types'

// export function useEventManager(initial: CalendarEvent[] = []) {
//   const [events, setEvents] = useState<CalendarEvent[]>(initial)

//   const add = useCallback((e: CalendarEvent) => {
//     setEvents(prev => [e, ...prev])
//   }, [])
//   const update = useCallback((id: string, updates: Partial<CalendarEvent>) => {
//     setEvents(prev => prev.map(ev => (ev.id === id ? { ...ev, ...updates } : ev)))
//   }, [])
//   const remove = useCallback((id: string) => setEvents(prev => prev.filter(ev => ev.id !== id)), [])

//   return { events, add, update, remove }
// }


// src/hooks/useEventManager.ts
import { useState, useEffect } from "react";
import { CalendarEvent } from "../types";

export function useEventManager(initialEvents: CalendarEvent[]) {
  const [events, setEvents] = useState<CalendarEvent[]>(() => {
    const saved = localStorage.getItem("calendar_events");
    return saved ? JSON.parse(saved) : initialEvents;
  });

  useEffect(() => {
    localStorage.setItem("calendar_events", JSON.stringify(events));
  }, [events]);

  const add = (event: CalendarEvent) => {
    setEvents((prev) => [...prev, event]);
  };

  const update = (id: string, updated: CalendarEvent) => {
    setEvents((prev) => prev.map((e) => (e.id === id ? updated : e)));
  };

  const remove = (id: string) => {
    setEvents((prev) => prev.filter((e) => e.id !== id));
  };

  return { events, add, update, remove };
}
