import React from 'react'
import CalendarView from './CalendarView'
import { sampleEvents } from '../../sample-data'

export default { title: 'Calendar/CalendarView' }

export const Default = () => <CalendarView initialView="month" initialEvents={sampleEvents} />
export const Empty = () => <CalendarView initialView="month" initialEvents={[]} />
export const Week = () => <CalendarView initialView="week" initialEvents={sampleEvents} />
