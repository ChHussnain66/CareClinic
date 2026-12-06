export const resources = [
  {
    path: 'patients', api: '/patients', title: 'Patients', addLabel: 'Add patient',
    fields: [
      { name: 'name', label: 'Full name', type: 'text', required: true },
      { name: 'age', label: 'Age', type: 'number' },
      { name: 'gender', label: 'Gender', type: 'select', options: ['Male', 'Female', 'Other'], default: 'Male' },
      { name: 'phone', label: 'Phone', type: 'text' },
      { name: 'address', label: 'Address', type: 'textarea' },
    ],
  },
  {
    path: 'appointments', api: '/appointments', title: 'Appointments', addLabel: 'Add appointment',
    fields: [
      { name: 'patient', label: 'Patient', type: 'ref', required: true, api: '/patients', labelKey: 'name' },
      { name: 'doctor', label: 'Doctor', type: 'ref', required: true, api: '/doctors', labelKey: 'name' },
      { name: 'date', label: 'Date', type: 'date', required: true },
      { name: 'time', label: 'Time', type: 'time' },
      { name: 'status', label: 'Status', type: 'select', options: ['Scheduled', 'Completed', 'Cancelled'], default: 'Scheduled' },
      { name: 'reason', label: 'Reason', type: 'textarea' },
    ],
  },
  {
    path: 'records', api: '/records', title: 'Medical Records', addLabel: 'Add record',
    fields: [
      { name: 'patient', label: 'Patient', type: 'ref', required: true, api: '/patients', labelKey: 'name' },
      { name: 'doctor', label: 'Doctor', type: 'ref', api: '/doctors', labelKey: 'name' },
      { name: 'date', label: 'Date', type: 'date' },
      { name: 'diagnosis', label: 'Diagnosis', type: 'text', required: true },
      { name: 'prescription', label: 'Prescription', type: 'textarea' },
      { name: 'notes', label: 'Notes', type: 'textarea' },
    ],
  },
  {
    path: 'doctors', api: '/doctors', title: 'Doctors', addLabel: 'Add doctor',
    fields: [
      { name: 'name', label: 'Full name', type: 'text', required: true },
      { name: 'specialization', label: 'Specialization', type: 'text' },
      { name: 'phone', label: 'Phone', type: 'text' },
      { name: 'email', label: 'Email', type: 'text' },
      { name: 'fee', label: 'Fee (PKR)', type: 'number' },
    ],
  },
  {
    path: 'medicines', api: '/medicines', title: 'Medicines', addLabel: 'Add medicine',
    fields: [
      { name: 'name', label: 'Medicine', type: 'text', required: true },
      { name: 'category', label: 'Category', type: 'text' },
      { name: 'quantity', label: 'Quantity', type: 'number' },
      { name: 'price', label: 'Price (PKR)', type: 'number' },
      { name: 'expiryDate', label: 'Expiry date', type: 'date' },
    ],
  },
  {
    path: 'billing', api: '/billing', title: 'Billing', addLabel: 'Add bill',
    fields: [
      { name: 'patient', label: 'Patient', type: 'ref', required: true, api: '/patients', labelKey: 'name' },
      { name: 'description', label: 'Description', type: 'text' },
      { name: 'amount', label: 'Amount (PKR)', type: 'number', required: true },
      { name: 'status', label: 'Status', type: 'select', options: ['Unpaid', 'Paid'], default: 'Unpaid' },
      { name: 'date', label: 'Date', type: 'date' },
    ],
  },
]