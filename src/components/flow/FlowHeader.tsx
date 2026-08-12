import { APPOINTMENT_TYPE_LABELS, type AppointmentType } from '../../types'
import './FlowHeader.css'

export type StepKey = 'account' | 'prep' | 'schedule' | 'confirm'

const STANDARD_STEPS: { key: StepKey; label: string }[] = [
  { key: 'account', label: 'Account' },
  { key: 'schedule', label: 'Schedule' },
  { key: 'confirm', label: 'Confirm' },
]

const BLOOD_DRAW_STEPS: { key: StepKey; label: string }[] = [
  { key: 'account', label: 'Account' },
  { key: 'prep', label: 'Prepare' },
]

interface FlowHeaderProps {
  appointmentType: AppointmentType
  currentStep: StepKey
  onBack: () => void
}

export default function FlowHeader({ appointmentType, currentStep, onBack }: FlowHeaderProps) {
  const steps = appointmentType === 'blood-draw' ? BLOOD_DRAW_STEPS : STANDARD_STEPS
  const currentIndex = steps.findIndex((s) => s.key === currentStep)

  return (
    <div className="flow-header">
      <div className="flow-header-top">
        <button type="button" className="flow-back" onClick={onBack} aria-label="Go back">
          ← Back
        </button>
        <h1 className="flow-title text-h4-bold">{APPOINTMENT_TYPE_LABELS[appointmentType]}</h1>
      </div>
      <ol className="flow-steps">
        {steps.map((step, index) => (
          <li
            key={step.key}
            className={[
              'flow-step',
              index === currentIndex ? 'flow-step-active' : '',
              index < currentIndex ? 'flow-step-done' : '',
            ]
              .filter(Boolean)
              .join(' ')}
          >
            <span className="flow-step-index">{index + 1}</span>
            <span className="flow-step-label text-body-sm">{step.label}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}
