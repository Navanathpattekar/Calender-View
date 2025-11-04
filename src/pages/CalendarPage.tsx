import CalendarView from "../components/Calendar/CalendarView";
import { sampleEvents } from "../sample-data";

export default function CalendarPage() {
  return (
    <div className="p-4">
      <CalendarView initialView="month" initialEvents={sampleEvents} />
    </div>
  );
}
