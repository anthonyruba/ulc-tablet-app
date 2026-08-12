import Button from '../ui/Button'
import { DropletIcon } from '../home/icons'
import { CalendarIcon, DocumentIcon, IdCardIcon, InsuranceCardIcon } from './prepIcons'
import type { Customer } from '../../types'
import './BloodDrawPrepStep.css'

interface BloodDrawPrepStepProps {
  customer: Customer
  onDone: () => void
}

const CHECKLIST = [
  { Icon: DocumentIcon, label: 'Your printed requisition form' },
  { Icon: IdCardIcon, label: 'A physical government-issued ID' },
  { Icon: InsuranceCardIcon, label: 'Health insurance or medical card' },
]

export default function BloodDrawPrepStep({ customer, onDone }: BloodDrawPrepStepProps) {
  return (
    <div className="prep-step">
      <div className="prep-onscreen">
        <h2 className="prep-title text-h3-bold">Get {customer.firstName} Ready for the Blood Draw</h2>
        <p className="prep-subtitle text-body-sm">Walk through this with the customer before they head to the lab.</p>

        <div className="prep-tip">
          <span className="prep-tip-icon">
            <CalendarIcon />
          </span>
          <div className="prep-tip-body">
            <p className="text-body-sm-bold">Book an Appointment</p>
            <p className="text-body-sm">
              While some locations accept walk-ins, scheduling an appointment online via your lab's booking portal
              dramatically reduces wait times.
            </p>
          </div>
        </div>

        <div className="prep-checklist-card">
          <p className="prep-checklist-title text-body-sm-bold">What to Bring</p>
          <ul className="prep-checklist">
            {CHECKLIST.map(({ Icon, label }) => (
              <li key={label} className="prep-checklist-item">
                <span className="prep-checklist-icon">
                  <Icon />
                </span>
                <span className="text-body-sm">{label}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="prep-tip">
          <span className="prep-tip-icon">
            <DropletIcon />
          </span>
          <div className="prep-tip-body">
            <p className="text-body-sm-bold">Stay Hydrated</p>
            <p className="text-body-sm">
              Drink plenty of water before the appointment. Being well-hydrated makes it significantly easier for the
              phlebotomist to locate a vein.
            </p>
          </div>
        </div>

        <div className="prep-actions">
          <Button variant="outline" onClick={() => window.print()}>
            Print Form
          </Button>
          <Button variant="primary" onClick={onDone}>
            Done
          </Button>
        </div>
      </div>

      <div className="prep-printable">
        <h1>Blood Draw Requisition</h1>
        <p className="prep-printable-org">Ultimate Longevity Center</p>
        <dl className="prep-printable-fields">
          <div>
            <dt>Patient Name</dt>
            <dd>
              {customer.firstName} {customer.lastName}
            </dd>
          </div>
          <div>
            <dt>Date of Birth</dt>
            <dd>{customer.dob}</dd>
          </div>
          <div>
            <dt>Phone</dt>
            <dd>{customer.phone}</dd>
          </div>
          <div>
            <dt>Tests Ordered</dt>
            <dd className="prep-printable-blank" />
          </div>
          <div>
            <dt>Ordering Provider</dt>
            <dd className="prep-printable-blank" />
          </div>
        </dl>
        <p className="prep-printable-signature">Phlebotomist Signature: ______________________ Date: __________</p>
      </div>
    </div>
  )
}
