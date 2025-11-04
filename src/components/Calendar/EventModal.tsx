import React, { useEffect, useState } from "react";
import { CalendarEvent } from "../../types";

interface Props {
  open: boolean;
  initial?: Partial<CalendarEvent>;
  onClose: () => void;
  onSave: (ev: CalendarEvent) => void;
  onDelete?: (id: string) => void;
}

const presetColors = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6"];

export const EventModal: React.FC<Props> = ({
  open,
  initial,
  onClose,
  onSave,
  onDelete,
}) => {
  const [title, setTitle] = useState(initial?.title || "");
  const [description, setDescription] = useState(initial?.description || "");
  const [start, setStart] = useState(
    initial?.startDate ? toInputDate(initial.startDate) : toInputDate(new Date())
  );
  const [end, setEnd] = useState(
    initial?.endDate
      ? toInputDate(initial.endDate)
      : toInputDate(new Date(Date.now() + 30 * 60000))
  );
  const [color, setColor] = useState(initial?.color || presetColors[0]);

  useEffect(() => {
    if (open) {
      setTitle(initial?.title || "");
      setDescription(initial?.description || "");
      setStart(
        initial?.startDate
          ? toInputDate(initial.startDate)
          : toInputDate(new Date())
      );
      setEnd(
        initial?.endDate
          ? toInputDate(initial.endDate)
          : toInputDate(new Date(Date.now() + 30 * 60000))
      );
      setColor(initial?.color || presetColors[0]);
    }
  }, [open, initial]);

  if (!open) return null;

  function save() {
    if (!title.trim()) return alert("Title required");
    const id = (initial && (initial as any).id) || "evt-" + Date.now();
    const s = new Date(start);
    const e = new Date(end);
    if (e <= s) return alert("End must be after start");
    onSave({
      id,
      title,
      description,
      startDate: s,
      endDate: e,
      color,
      category: initial?.category,
    });
    onClose();
  }

  return (
    <div
      className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div className="bg-white rounded-xl p-4 w-full max-w-md shadow">
        <h2 id="modal-title" className="text-lg font-semibold mb-2">
          {initial?.id ? "Edit Event" : "Create Event"}
        </h2>
        <label className="block mb-2">
          <div className="text-xs">Title</div>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            maxLength={100}
            className="w-full border p-2 rounded mt-1"
          />
        </label>
        <label className="block mb-2">
          <div className="text-xs">Description</div>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            maxLength={500}
            className="w-full border p-2 rounded mt-1"
          />
        </label>
        <div className="grid grid-cols-2 gap-2 mb-2">
          <label>
            <div className="text-xs">Start</div>
            <input
              type="datetime-local"
              value={start}
              onChange={(e) => setStart(e.target.value)}
              className="w-full border p-2 rounded mt-1"
            />
          </label>
          <label>
            <div className="text-xs">End</div>
            <input
              type="datetime-local"
              value={end}
              onChange={(e) => setEnd(e.target.value)}
              className="w-full border p-2 rounded mt-1"
            />
          </label>
        </div>

        <div className="mb-4">
          <div className="text-xs mb-1">Color</div>
          <div className="flex gap-2">
            {presetColors.map((c) => (
              <button
                key={c}
                aria-label={`color-${c}`}
                onClick={() => setColor(c)}
                className={`w-8 h-8 rounded ${
                  color === c ? "ring-2 ring-offset-1 ring-primary-500" : ""
                }`}
                style={{ backgroundColor: c }}
              />
            ))}
          </div>
        </div>

        <div className="flex justify-between">
          <div className="flex gap-2">
            {initial?.id && (
              <button
                onClick={() => {
                  if (initial?.id && confirm("Delete?")) {
                    onDelete?.((initial as any).id);
                    onClose();
                  }
                }}
                className="px-3 py-1 bg-red-500 text-white rounded"
              >
                Delete
              </button>
            )}
            <button onClick={onClose} className="px-3 py-1 border rounded">
              Cancel
            </button>
          </div>
          <button
            onClick={save}
            className="px-3 py-1 bg-primary-600 text-white rounded"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

function toInputDate(d: Date | string) {
  const date = new Date(d);
  const pad = (n: number) => String(n).padStart(2, "0");
  const yyyy = date.getFullYear();
  const mm = pad(date.getMonth() + 1);
  const dd = pad(date.getDate());
  const hh = pad(date.getHours());
  const mi = pad(date.getMinutes());
  return `${yyyy}-${mm}-${dd}T${hh}:${mi}`;
}
