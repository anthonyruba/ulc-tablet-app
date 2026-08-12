import Button from '../ui/Button'
import { APPOINTMENT_TYPE_LABELS, type AppointmentType, type Customer, type TimeSlot } from '../../types'
import './ConfirmStep.css'

interface ConfirmStepProps {
  appointmentType: AppointmentType
  customer: Customer
  slot: TimeSlot
  onConfirm: () => void
}

function formatDate(dateStr: string): string {
  const date = new Date(`${dateStr}T00:00:00`)
  return date.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })
}

export default function ConfirmStep({ appointmentType, customer, slot, onConfirm }: ConfirmStepProps) {
  return (
    <div className="confirm-step">
      <h2 className="confirm-step-title text-h3-bold">Confirm Appointment</h2>

      <div className="confirm-card">
        <div className="confirm-row">
          <span className="text-body-sm confirm-label">Appointment Type</span>
          <span className="text-body-sm-bold">{APPOINTMENT_TYPE_LABELS[appointmentType]}</span>
        </div>
        <div className="confirm-row">
          <span className="text-body-sm confirm-label">Customer</span>
          <span className="text-body-sm-bold">
            {customer.firstName} {customer.lastName}
          </span>
        </div>
        <div className="confirm-row">
          <span className="text-body-sm confirm-label">Phone</span>
          <span className="text-body-sm-bold">{customer.phone}</span>
        </div>
        <div className="confirm-row">
          <span className="text-body-sm confirm-label">Date & Time</span>
          <span className="text-body-sm-bold">
            {formatDate(slot.date)} at {slot.time}
          </span>
        </div>
      </div>

      <Button variant="primary" onClick={onConfirm} className="confirm-submit">
        Confirm Appointment
      </Button>
    </div>
  )
}
