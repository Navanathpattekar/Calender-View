import { CalendarEvent } from '../../types'

export interface CalendarViewProps {
  initialView?: 'month' | 'week'
  initialEvents?: CalendarEvent[]
}
