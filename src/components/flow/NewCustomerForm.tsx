import { useState, type FormEvent } from 'react'
import Input from '../ui/Input'
import Button from '../ui/Button'
import type { Customer } from '../../types'
import './NewCustomerForm.css'

interface NewCustomerFormProps {
  onSubmit: (customer: Omit<Customer, 'id'>) => void
  onCancel: () => void
}

export default function NewCustomerForm({ onSubmit, onCancel }: NewCustomerFormProps) {
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [dob, setDob] = useState('')

  const isValid = firstName.trim() && lastName.trim() && phone.trim() && email.trim() && dob.trim()

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!isValid) return
    onSubmit({ firstName, lastName, phone, email, dob })
  }

  return (
    <form className="new-customer-form" onSubmit={handleSubmit}>
      <div className="new-customer-heading">
        <h2 className="text-h3-bold">New Customer</h2>
        <p className="text-body-sm">Enter the customer's details to create their account.</p>
      </div>
      <div className="new-customer-grid">
        <Input label="First Name" value={firstName} onChange={(e) => setFirstName(e.target.value)} placeholder="Enter..." required />
        <Input label="Last Name" value={lastName} onChange={(e) => setLastName(e.target.value)} placeholder="Enter..." required />
        <Input label="Phone Number" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="555-000-0000" required />
        <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter..." required />
        <Input label="Date of Birth" type="date" value={dob} onChange={(e) => setDob(e.target.value)} required />
      </div>
      <div className="new-customer-actions">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" variant="primary" disabled={!isValid}>
          Create Account
        </Button>
      </div>
    </form>
  )
}
