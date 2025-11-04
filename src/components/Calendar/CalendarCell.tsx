import React from 'react'
import { CalendarEvent } from '../../types'
import { fmt } from '../../utils/date.utils'
import clsx from 'clsx'

interface Props {
  date: Date
  currentMonth: Date
  events: CalendarEvent[]
  onDayClick: (date: Date) => void
}

export const CalendarCell: React.FC<Props> = ({ date, currentMonth, events, onDayClick }) => {
  const day = date.getDate()
  const isThisMonth = date.getMonth() === currentMonth.getMonth()

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => onDayClick(date)}
      onKeyDown={(e) => { if (e.key === 'Enter') onDayClick(date) }}
      aria-label={`${fmt(date,'MMMM d, yyyy')}. ${events.length} events.`}
      className={clsx('border h-28 p-2 cursor-pointer transition-colors bg-white', {
        'bg-neutral-50': !isThisMonth,
      })}
    >
      <div className="flex justify-between items-start mb-1">
        <span className={clsx('text-sm font-medium', { 'text-neutral-400': !isThisMonth })}>{day}</span>
      </div>

      <div
        className={`p-2 text-center rounded cursor-pointer transition ${
          fmt(date, "yyyy-MM-dd") === fmt(new Date(), "yyyy-MM-dd")
            ? "bg-blue-600 text-white font-bold"
            : "hover:bg-blue-50 dark:hover:bg-gray-800"
        }`}
        onClick={() => onDayClick(date)}
      >
        {date.getDate()}
      </div>


      <div className="space-y-1 overflow-hidden">
        {events.slice(0,3).map(ev => (
          <div key={ev.id} className="text-xs px-2 py-1 rounded truncate" style={{ backgroundColor: ev.color || '#efefef' }}>
            {ev.title}
          </div>
        ))}
        {events.length > 3 && (
          <button className="text-xs text-primary-600 hover:underline">+{events.length - 3} more</button>
        )}
      </div>
    </div>
  )
}
