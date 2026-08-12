export type AppointmentType = 'blood-draw' | 'good-faith-exam' | 'telehealth'

export interface Customer {
  id: string
  firstName: string
  lastName: string
  phone: string
  email: string
  dob: string
}

export interface TimeSlot {
  date: string
  time: string
}

export interface Appointment {
  id: string
  type: AppointmentType
  customer: Customer
  slot: TimeSlot
  createdAt: string
}

export const APPOINTMENT_TYPE_LABELS: Record<AppointmentType, string> = {
  'blood-draw': 'Request Blood Draw',
  'good-faith-exam': 'Good Faith Exam',
  telehealth: 'Schedule Telehealth Appointment',
}
