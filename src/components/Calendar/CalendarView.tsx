import React, { useState, useEffect } from "react";
import { CalendarViewProps } from "./CalendarView.types";
import { useCalendar } from "../../hooks/useCalendar";
import { useEvents } from "../../context/EventContext";
import { MonthView } from "./MonthView";
import { WeekView } from "./WeekView";
import { DayView } from "./DayView";
import { EventModal } from "./EventModal";
import { CalendarEvent } from "../../types";
import { fmt } from "../../utils/date.utils";

/** Utility: shift date based on view mode */
const shiftDate = (date: Date, view: string | undefined, delta: number) => {
  const d = new Date(date);
  if (view === "week") {
    d.setDate(d.getDate() + 7 * delta);
  } else if (view === "day") {
    d.setDate(d.getDate() + 1 * delta);
  } else {
    d.setMonth(d.getMonth() + delta);
  }
  return d;
};

const CalendarView: React.FC<CalendarViewProps> = ({
  initialView = "month",
  initialEvents = [],
}) => {
  const cal = useCalendar(new Date());
  const current: Date = (cal as any).current ?? new Date();
  const view: string = (cal as any).view ?? initialView;
  const setView: (v: any) => void = (cal as any).setView ?? (() => {});
  const setCurrent: ((d: Date) => void) | undefined = (cal as any).setCurrent;
  const prev: (() => void) | undefined = (cal as any).prev;
  const next: (() => void) | undefined = (cal as any).next;
  const goToToday: (() => void) | undefined =
    (cal as any).goToToday ??
    (() => {
      if (typeof setCurrent === "function") setCurrent(new Date());
    });

  const { events, add, update, remove } = useEvents();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Partial<CalendarEvent>>();

  /** 🧠 Load settings from localStorage */
  const settings = JSON.parse(localStorage.getItem("calendarSettings") || "{}");
  const accentColor = settings.accentColor || "#2563eb"; // default blue
  const defaultView = settings.defaultView || initialView;
  const remindersEnabled = settings.notifications ?? true;

  // Set default view once at mount
  useEffect(() => {
    setView(defaultView);
  }, [defaultView, setView]);

  // 🔔 Simple console reminder logic
  useEffect(() => {
    if (!remindersEnabled) return;
    const now = Date.now();
    const upcoming = events.filter((ev) => {
      const start = new Date(ev.startDate).getTime();
      return start > now && start - now < 5 * 60 * 1000; // next 5 mins
    });
    if (upcoming.length) {
      upcoming.forEach((ev) =>
        console.log(`🔔 Reminder: ${ev.title} at ${fmt(ev.startDate, "hh:mm a")}`)
      );
    }
  }, [events, remindersEnabled]);

  /** Navigation handlers */
  const handlePrev = () => {
    if (typeof setCurrent === "function") {
      setCurrent(shiftDate(current, view, -1));
    } else if (typeof prev === "function") {
      prev();
    }
  };

  const handleNext = () => {
    if (typeof setCurrent === "function") {
      setCurrent(shiftDate(current, view, 1));
    } else if (typeof next === "function") {
      next();
    }
  };

  const handleToday = () => {
    if (typeof goToToday === "function") goToToday();
    else if (typeof setCurrent === "function") setCurrent(new Date());
  };

  /** Event modal controls */
  const openCreate = (d: Date) => {
    setEditing({ startDate: d, endDate: new Date(d.getTime() + 30 * 60000) });
    setModalOpen(true);
  };

  const onSave = (ev: CalendarEvent) => {
    const exists = events.find((e) => e.id === ev.id);
    exists ? update(ev.id, ev) : add(ev);
    setModalOpen(false);
  };

  const onEditEvent = (ev: CalendarEvent) => {
    setEditing(ev);
    setModalOpen(true);
  };

  const onCreateRange = (s: Date, e: Date) => {
    setEditing({ startDate: s, endDate: e });
    setModalOpen(true);
  };

  /** UI */
  return (
    
    <div className="p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <button
            onClick={handlePrev}
            className="px-3 py-1 rounded border"
            style={{ borderColor: accentColor, color: accentColor }}
          >
            Prev
          </button>
          <button
            onClick={handleToday}
            className="px-3 py-1 rounded border"
            style={{ borderColor: accentColor, color: accentColor }}
          >
            Today
          </button>
          <button
            onClick={handleNext}
            className="px-3 py-1 rounded border"
            style={{ borderColor: accentColor, color: accentColor }}
          >
            Next
          </button>
        </div>

        <div className="flex items-center gap-2">
          <div className="text-sm font-medium">{fmt(current, "MMMM yyyy")}</div>
          <select
            value={view}
            onChange={(e) => setView(e.target.value as any)}
            className="border p-1 rounded"
            style={{ borderColor: accentColor }}
          >
            <option value="month">Month</option>
            <option value="week">Week</option>
            <option value="day">Day</option>
          </select>
        </div>
      </div>

      {/* Views */}
      {view === "month" && (
        <MonthView current={current} events={events} onDayClick={openCreate} />
      )}
      {view === "week" && (
        <WeekView
          current={current}
          events={events}
          onEventClick={onEditEvent}
          onCreateRange={onCreateRange}
        />
      )}
      {view === "day" && (
        <DayView
          current={current}
          events={events}
          onEventClick={onEditEvent}
          onCreateRange={onCreateRange}
        />
      )}

      {/* Modal */}
      <EventModal
        open={modalOpen}
        initial={editing}
        onClose={() => setModalOpen(false)}
        onSave={onSave}
        onDelete={(id) => remove(id)}
      />
    </div>
  );
};

export default CalendarView;
