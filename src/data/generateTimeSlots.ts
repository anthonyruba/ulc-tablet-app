export interface DaySlots {
  date: string
  label: string
  dayName: string
  dayNum: string
  slots: { time: string; available: boolean }[]
}

const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

function formatTime(hour: number, minute: number): string {
  const period = hour >= 12 ? 'PM' : 'AM'
  const displayHour = hour % 12 === 0 ? 12 : hour % 12
  const displayMinute = minute === 0 ? '00' : String(minute)
  return `${displayHour}:${displayMinute} ${period}`
}

export function generateUpcomingDays(count = 7): DaySlots[] {
  const today = new Date()
  const days: DaySlots[] = []

  for (let i = 0; i < count; i++) {
    const date = new Date(today)
    date.setDate(today.getDate() + i)
    const dateKey = date.toISOString().slice(0, 10)
    const dayName = i === 0 ? 'Today' : DAY_NAMES[date.getDay()]
    const dayNum = `${String(date.getMonth() + 1).padStart(2, '0')}/${String(date.getDate()).padStart(2, '0')}`

    const slots: { time: string; available: boolean }[] = []
    for (let hour = 9; hour < 17; hour++) {
      for (const minute of [0, 30]) {
        const seed = date.getDate() * 31 + hour * 7 + minute
        const available = seed % 4 !== 0
        slots.push({ time: formatTime(hour, minute), available })
      }
    }

    days.push({ date: dateKey, label: dayNum, dayName, dayNum, slots })
  }

  return days
}
