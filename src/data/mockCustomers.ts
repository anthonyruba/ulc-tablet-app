import type { Customer } from '../types'

const seedCustomers: Customer[] = [
  { id: 'c1', firstName: 'Avery', lastName: 'Thompson', phone: '555-201-4471', email: 'avery.thompson@example.com', dob: '1985-03-12' },
  { id: 'c2', firstName: 'Jordan', lastName: 'Reyes', phone: '555-330-8821', email: 'jordan.reyes@example.com', dob: '1990-07-22' },
  { id: 'c3', firstName: 'Morgan', lastName: 'Blake', phone: '555-118-2290', email: 'morgan.blake@example.com', dob: '1978-11-04' },
  { id: 'c4', firstName: 'Casey', lastName: 'Nguyen', phone: '555-442-1187', email: 'casey.nguyen@example.com', dob: '1995-01-30' },
  { id: 'c5', firstName: 'Riley', lastName: 'Foster', phone: '555-289-6634', email: 'riley.foster@example.com', dob: '1982-09-17' },
  { id: 'c6', firstName: 'Dakota', lastName: 'Simmons', phone: '555-573-9902', email: 'dakota.simmons@example.com', dob: '1988-05-08' },
  { id: 'c7', firstName: 'Emerson', lastName: 'Patel', phone: '555-664-3315', email: 'emerson.patel@example.com', dob: '1993-12-19' },
  { id: 'c8', firstName: 'Harper', lastName: 'Coleman', phone: '555-807-2246', email: 'harper.coleman@example.com', dob: '1975-02-27' },
  { id: 'c9', firstName: 'Quinn', lastName: 'Whitfield', phone: '555-995-1102', email: 'quinn.whitfield@example.com', dob: '2000-06-14' },
  { id: 'c10', firstName: 'Sydney', lastName: 'Marsh', phone: '555-126-7783', email: 'sydney.marsh@example.com', dob: '1998-10-02' },
]

const customers: Customer[] = [...seedCustomers]

export function getAllCustomers(): Customer[] {
  return customers
}

export function searchCustomers(query: string): Customer[] {
  const q = query.trim().toLowerCase()
  if (!q) return []
  return customers.filter((c) => {
    const fullName = `${c.firstName} ${c.lastName}`.toLowerCase()
    const digits = c.phone.replace(/\D/g, '')
    const queryDigits = q.replace(/\D/g, '')
    return (
      fullName.includes(q) ||
      c.firstName.toLowerCase().includes(q) ||
      c.lastName.toLowerCase().includes(q) ||
      (queryDigits.length > 0 && digits.includes(queryDigits))
    )
  })
}

export function addCustomer(customer: Omit<Customer, 'id'>): Customer {
  const newCustomer: Customer = { ...customer, id: `c${customers.length + 1}-${Date.now()}` }
  customers.push(newCustomer)
  return newCustomer
}
