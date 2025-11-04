import { startOfMonth, startOfWeek, addDays, isSameDay, isSameMonth, format, differenceInMinutes, setMinutes, setHours } from 'date-fns'

export const getCalendarGrid = (date: Date): Date[] => {
  const firstOfMonth = startOfMonth(date)
  const start = startOfWeek(firstOfMonth, { weekStartsOn: 0 })
  const grid: Date[] = []
  for (let i = 0; i < 42; i++) {
    grid.push(addDays(start, i))
  }
  return grid
}

export const isToday = (d: Date) => isSameDay(d, new Date())
export const sameMonth = (d: Date, base: Date) => isSameMonth(d, base)
export const fmt = (d: Date, f = 'yyyy-MM-dd') => format(d, f)

export const minutesBetween = (start: Date, end: Date) => differenceInMinutes(end, start)
export const normalizeToDayStart = (d: Date) => setMinutes(setHours(d,0),0)
