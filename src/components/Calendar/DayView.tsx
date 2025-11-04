import React, { useRef, useState } from "react";
import { format, setHours, setMinutes, addMinutes, startOfDay, addHours } from "date-fns";
import { CalendarEvent } from "../../types";
import { minutesBetween } from "../../utils/date.utils";

interface Props {
  current: Date;
  events: CalendarEvent[];
  onEventClick: (ev: CalendarEvent) => void;
  onCreateRange: (start: Date, end: Date) => void;
}

export const DayView: React.FC<Props> = ({
  current,
  events,
  onEventClick,
  onCreateRange,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [dragStart, setDragStart] = useState<number | null>(null);
  const [dragRect, setDragRect] = useState<{ top: number; height: number } | null>(null);

  const hours = Array.from({ length: 24 }).map((_, i) => i);

  function yToMinutes(y: number, rect: DOMRect) {
    const pct = y / rect.height;
    return Math.round(pct * (24 * 60));
  }

  function minutesToY(mins: number, rect: DOMRect) {
    const pct = mins / (24 * 60);
    return Math.round(pct * rect.height);
  }

  function handleMouseDown(e: React.MouseEvent) {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const y = e.clientY - rect.top;
    const mins = yToMinutes(y, rect);
    setDragStart(mins);
    setDragRect({ top: minutesToY(mins, rect), height: 2 });
  }

  function handleMouseMove(e: React.MouseEvent) {
    if (dragStart === null) return;
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const y = e.clientY - rect.top;
    const mins = yToMinutes(y, rect);
    const top = Math.min(dragStart, mins);
    const height = Math.abs(mins - dragStart);
    setDragRect({ top: minutesToY(top, rect), height: minutesToY(height, rect) });
  }

  function handleMouseUp() {
    if (dragStart === null || !containerRef.current) {
      setDragStart(null);
      setDragRect(null);
      return;
    }
    const rect = containerRef.current.getBoundingClientRect();
    const base = startOfDay(current);
    const topMins = Math.round((dragRect?.top || 0) / rect.height * 24 * 60);
    const heightMins = Math.round((dragRect?.height || 0) / rect.height * 24 * 60);
    const s = addMinutes(base, topMins);
    const e = addMinutes(s, Math.max(30, heightMins));
    onCreateRange(s, e);
    setDragStart(null);
    setDragRect(null);
  }

  return (
    <div className="border rounded overflow-hidden">
      <div className="text-center py-2 bg-neutral-100 text-sm font-medium">
        {format(current, "EEEE, MMMM d, yyyy")}
      </div>

      <div
        ref={containerRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        className="relative h-[700px] bg-white"
      >
        {hours.map((h) => (
          <div
            key={h}
            className="h-[29.1666px] border-b border-dashed border-neutral-100 text-[10px] px-1"
          >
            <div className="text-[10px]">{h}:00</div>
          </div>
        ))}

        {events
          .filter(
            (ev) =>
              new Date(ev.startDate).toDateString() === current.toDateString()
          )
          .map((ev) => {
            const start = new Date(ev.startDate);
            const end = new Date(ev.endDate);
            const rect = containerRef.current?.getBoundingClientRect();
            const top = rect
              ? Math.max(
                  0,
                  minutesToY(
                    minutesBetween(startOfDay(current), start),
                    rect
                  )
                )
              : 0;
            const height = rect
              ? Math.max(
                  20,
                  minutesToY(minutesBetween(start, end), rect)
                )
              : 40;
            return (
              <button
                key={ev.id}
                onClick={() => onEventClick(ev)}
                style={{
                  position: "absolute",
                  left: 6,
                  right: 6,
                  top,
                  height,
                  backgroundColor: ev.color || "#efefef",
                }}
                className="text-xs p-1 rounded-md text-left overflow-hidden"
              >
                <div className="font-semibold text-[11px]">{ev.title}</div>
                <div className="text-[10px]">
                  {format(start, "HH:mm")} - {format(end, "HH:mm")}
                </div>
              </button>
            );
          })}

        {dragRect && (
          <div
            style={{
              position: "absolute",
              left: "0",
              right: "0",
              top: dragRect.top,
              height: dragRect.height,
              backgroundColor: "rgba(14,165,233,0.15)",
              border: "2px dashed rgba(14,165,233,0.4)",
            }}
          />
        )}
      </div>
    </div>
  );
};
