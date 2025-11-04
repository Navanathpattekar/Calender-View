import React, { useMemo } from 'react'
import { getCalendarGrid, fmt } from '../../utils/date.utils'
import { CalendarEvent } from '../../types'
import { CalendarCell } from './CalendarCell'

interface Props {
  current: Date
  events: CalendarEvent[]
  onDayClick: (d: Date) => void
}

export const MonthView: React.FC<Props> = ({ current, events, onDayClick }) => {
  const grid = useMemo(() => getCalendarGrid(current), [current])

  const eventsByDay = useMemo(() => {
    const map = new Map<string, CalendarEvent[]>()
    for (const ev of events) {
      const key = fmt(ev.startDate, 'yyyy-MM-dd')
      const arr = map.get(key) || []
      arr.push(ev)
      map.set(key, arr)
    }
    return map
  }, [events])

  return (
    <div className="grid grid-cols-7 gap-1">
      {['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d => (
        <div key={d} className="text-center text-xs font-medium py-2 bg-neutral-100">{d}</div>
      ))}

      {grid.map(day => (
        <CalendarCell key={day.toISOString()} date={day} currentMonth={current} events={eventsByDay.get(fmt(day)) || []} onDayClick={onDayClick} />
      ))}
    </div>
  )
}
