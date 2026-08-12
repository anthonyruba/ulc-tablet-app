import { useEffect, useState } from 'react'
import Button from '../ui/Button'
import Confetti from './Confetti'
import { APPOINTMENT_TYPE_LABELS, type Appointment } from '../../types'
import './ConfirmationScreen.css'

interface ConfirmationScreenProps {
  appointment: Appointment
  onDone: () => void
}

function formatDate(dateStr: string): string {
  const date = new Date(`${dateStr}T00:00:00`)
  return date.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })
}

export default function ConfirmationScreen({ appointment, onDone }: ConfirmationScreenProps) {
  const [showConfetti, setShowConfetti] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setShowConfetti(false), 4000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="confirmation-screen">
      {showConfetti && <Confetti />}

      <div className="confirmation-banner confirmation-banner-pop">
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="15" stroke="currentColor" strokeWidth="2" />
          <path d="M9.5 16.5l4 4L22.5 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="confirmation-banner-text">Appointment Confirmed!</span>
      </div>

      <div className="confirmation-details">
        <p className="text-body-md-bold">{APPOINTMENT_TYPE_LABELS[appointment.type]}</p>
        <p className="text-body-sm">
          {appointment.customer.firstName} {appointment.customer.lastName} · {formatDate(appointment.slot.date)} at{' '}
          {appointment.slot.time}
        </p>
      </div>

      <Button variant="primary" onClick={onDone}>
        Back to Home
      </Button>
    </div>
  )
}
