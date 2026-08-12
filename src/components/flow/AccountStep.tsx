import { useMemo, useState } from 'react'
import Input from '../ui/Input'
import Button from '../ui/Button'
import NewCustomerForm from './NewCustomerForm'
import { addCustomer, searchCustomers } from '../../data/mockCustomers'
import type { Customer } from '../../types'
import './AccountStep.css'

interface AccountStepProps {
  onSelectCustomer: (customer: Customer) => void
}

export default function AccountStep({ onSelectCustomer }: AccountStepProps) {
  const [query, setQuery] = useState('')
  const [showNewCustomerForm, setShowNewCustomerForm] = useState(false)

  const results = useMemo(() => searchCustomers(query), [query])
  const hasSearched = query.trim().length > 0

  function handleCreate(customer: Omit<Customer, 'id'>) {
    const created = addCustomer(customer)
    onSelectCustomer(created)
  }

  if (showNewCustomerForm) {
    return (
      <div className="account-step">
        <NewCustomerForm onSubmit={handleCreate} onCancel={() => setShowNewCustomerForm(false)} />
      </div>
    )
  }

  return (
    <div className="account-step">
      <h2 className="account-step-title text-h3-bold">Find Customer Account</h2>
      <p className="account-step-subtitle text-body-sm">Search by name or phone number.</p>
      <Input
        label="Search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Enter name or phone number..."
        autoFocus
      />

      {hasSearched && results.length > 0 && (
        <ul className="account-results">
          {results.map((customer) => (
            <li key={customer.id} className="account-result-row">
              <div className="account-result-info">
                <span className="text-body-sm-bold">
                  {customer.firstName} {customer.lastName}
                </span>
                <span className="text-body-xs account-result-meta">{customer.phone} · {customer.email}</span>
              </div>
              <Button variant="primary" size="small" onClick={() => onSelectCustomer(customer)}>
                Select
              </Button>
            </li>
          ))}
        </ul>
      )}

      {hasSearched && results.length === 0 && (
        <div className="account-no-match">
          <p className="text-body-sm">No account found for "{query}".</p>
          <Button variant="secondary" onClick={() => setShowNewCustomerForm(true)}>
            Add New Customer
          </Button>
        </div>
      )}

      {!hasSearched && (
        <button type="button" className="account-add-link text-body-sm" onClick={() => setShowNewCustomerForm(true)}>
          + Add a new customer instead
        </button>
      )}
    </div>
  )
}
