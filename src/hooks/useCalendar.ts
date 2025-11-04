import { useCallback, useState } from 'react'

export type ViewMode = 'month' | 'week'

export function useCalendar(initialDate: Date = new Date()) {
  const [current, setCurrent] = useState<Date>(initialDate)
  const [view, setView] = useState<ViewMode>('month')

  const next = useCallback(() => {
    setCurrent(prev => new Date(prev.getFullYear(), prev.getMonth() + 1, 1))
  }, [])
  const prev = useCallback(() => {
    setCurrent(prev => new Date(prev.getFullYear(), prev.getMonth() - 1, 1))
  }, [])
  const goToToday = useCallback(() => setCurrent(new Date()), [])

  return { current, view, setView, next, prev, goToToday, setCurrent }
}
