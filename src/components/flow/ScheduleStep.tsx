import { useMemo, useState } from 'react'
import { generateUpcomingDays } from '../../data/generateTimeSlots'
import type { TimeSlot } from '../../types'
import './ScheduleStep.css'

interface ScheduleStepProps {
  onSelectSlot: (slot: TimeSlot) => void
}

export default function ScheduleStep({ onSelectSlot }: ScheduleStepProps) {
  const days = useMemo(() => generateUpcomingDays(7), [])
  const [activeDate, setActiveDate] = useState(days[0].date)

  const activeDay = days.find((d) => d.date === activeDate) ?? days[0]

  return (
    <div className="schedule-step">
      <h2 className="schedule-step-title text-h3-bold">Choose Date & Time</h2>

      <div className="schedule-day-tabs">
        {days.map((day) => (
          <button
            key={day.date}
            type="button"
            className={['schedule-day-tab', day.date === activeDate ? 'schedule-day-tab-active' : ''].join(' ')}
            onClick={() => setActiveDate(day.date)}
          >
            <span className="text-h4-bold schedule-day-name">{day.dayName}</span>
            <span className="text-body-xs schedule-day-num">{day.dayNum}</span>
          </button>
        ))}
      </div>

      <div className="schedule-slots">
        {activeDay.slots.map((slot) => (
          <button
            key={slot.time}
            type="button"
            className="schedule-slot"
            disabled={!slot.available}
            onClick={() => onSelectSlot({ date: activeDay.date, time: slot.time })}
          >
            {slot.time}
          </button>
        ))}
      </div>
    </div>
  )
}
