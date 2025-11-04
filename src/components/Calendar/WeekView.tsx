import React, { useMemo, useRef, useState } from 'react'
import { startOfWeek, addDays, format, setHours, setMinutes, addMinutes, differenceInMinutes } from 'date-fns'
import { CalendarEvent } from '../../types'
import clsx from 'clsx'
import { minutesBetween } from '../../utils/date.utils'

interface Props {
  current: Date
  events: CalendarEvent[]
  onEventClick?: (ev: CalendarEvent) => void
  onCreateRange?: (s: Date, e: Date) => void
  highlightToday?: string | Date // <-- added
}

export const WeekView: React.FC<Props> = ({ current, events, onEventClick, onCreateRange, highlightToday }) => {
  const start = useMemo(()=> startOfWeek(current, { weekStartsOn: 0 }), [current])
  const days = useMemo(()=> Array.from({length:7}).map((_,i)=> addDays(start,i)), [start])
  const containerRef = useRef<HTMLDivElement|null>(null)

  // drag-create state
  const [dragStart, setDragStart] = useState<number | null>(null)
  const [dragDayIdx, setDragDayIdx] = useState<number | null>(null)
  const [dragRect, setDragRect] = useState<{top:number,height:number}|null>(null)

  const hours = Array.from({length:24}).map((_,i)=>i)

  function yToMinutes(y:number, rect:DOMRect){
    const pct = y / rect.height
    return Math.round(pct * (24*60))
  }

  function minutesToY(mins:number, rect:DOMRect){
    const pct = mins / (24*60)
    return Math.round(pct * rect.height)
  }

  function handleMouseDown(e: React.MouseEvent){
    const el = containerRef.current
    if(!el) return
    const rect = el.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const colWidth = rect.width / 7
    const dayIdx = Math.floor(x / colWidth)
    setDragDayIdx(dayIdx)
    const mins = yToMinutes(y, rect)
    setDragStart(mins)
    setDragRect({top: minutesToY(mins, rect), height: 2})
  }

  function handleMouseMove(e: React.MouseEvent){
    if(dragStart === null) return
    const el = containerRef.current
    if(!el) return
    const rect = el.getBoundingClientRect()
    const y = e.clientY - rect.top
    const mins = yToMinutes(y, rect)
    const top = Math.min(dragStart, mins)
    const height = Math.abs(mins - dragStart)
    setDragRect({top: minutesToY(top, rect), height: minutesToY(height, rect)})
  }

  function handleMouseUp(){
    if(dragStart === null || dragDayIdx === null || !containerRef.current) {
      setDragStart(null); setDragDayIdx(null); setDragRect(null); return
    }
    const rect = containerRef.current.getBoundingClientRect()
    const day = addDays(start, dragDayIdx)
    const topMins = Math.round((dragRect?.top || 0) / rect.height * 24*60)
    const heightMins = Math.round((dragRect?.height || 0) / rect.height * 24*60)
    const base = setMinutes(setHours(day,0),0)
    const s = addMinutes(base, topMins)
    const e = addMinutes(s, Math.max(30, heightMins))
    onCreateRange?.(s,e)
    setDragStart(null); setDragDayIdx(null); setDragRect(null)
  }

  return (
    <div
      className="border rounded overflow-hidden"
      onMouseLeave={()=>{ setDragStart(null); setDragDayIdx(null); setDragRect(null)}}
    >
      <div className="grid grid-cols-7">
        {days.map(d => <div key={d.toISOString()} className="text-center text-xs py-2 bg-neutral-100">{format(d,'EEE dd')}</div>)}
      </div>

      <div
        ref={containerRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        className="relative h-[700px] bg-white grid grid-cols-7"
        role="application"
        aria-label="Week view time slots"
      >
        {days.map((d, idx)=>(
          <div key={idx} className="border-l last:border-r" style={{position:'relative', minHeight:0}}>
            {/* background hour lines */}
            {hours.map(h=>(
              <div key={h} className="h-[29.1666px] border-b border-dashed border-neutral-100 text-[10px] px-1" aria-hidden>
                <div className="text-[10px]">{h}:00</div>
              </div>
            ))}

            {/* events for this day */}
            {events.filter(ev => new Date(ev.startDate).toDateString() === d.toDateString()).map(ev=>{
              const start = new Date(ev.startDate)
              const end = new Date(ev.endDate)
              const rect = containerRef.current?.getBoundingClientRect()
              const top = rect ? Math.max(0, minutesToY(minutesBetween(new Date(setHours(setMinutes(d,0),0)), start), rect)) : 0
              const height = rect ? Math.max(20, minutesToY(minutesBetween(start, end), rect)) : 40
              return (
                <button key={ev.id} onClick={()=>onEventClick?.(ev)} style={{position:'absolute', left:6, right:6, top, height, backgroundColor: ev.color || '#efefef'}} className="text-xs p-1 rounded-md text-left overflow-hidden">
                  <div className="font-semibold text-[11px]">{ev.title}</div>
                  <div className="text-[10px]">{format(start,'HH:mm')} - {format(end,'HH:mm')}</div>
                </button>
              )
            })}
          </div>
        ))}

        {/* drag rect */}
        {dragRect && dragDayIdx !== null && (
          <div style={{
            position:'absolute',
            left: `${(dragDayIdx/7)*100}%`,
            width: `${100/7}%`,
            top: dragRect.top,
            height: dragRect.height,
            backgroundColor: 'rgba(14,165,233,0.15)',
            border: '2px dashed rgba(14,165,233,0.4)'
          }} />
        )}
      </div>
    </div>
  )
}
