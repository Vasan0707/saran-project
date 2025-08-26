import { useState } from 'react'
import Card from '../../../components/ui/Card.jsx'
import FormInput from '../../../components/ui/FormInput.jsx'
import Button from '../../../components/ui/Button.jsx'

const sample = [
  { id: 1, patient: 'Jane Doe', date: '2025-07-01', notes: 'Take after meals' },
]

function Prescriptions() {
  const [patient, setPatient] = useState('')
  const [notes, setNotes] = useState('')
  const [medicines, setMedicines] = useState('')
  const [items, setItems] = useState(sample)

  function onSubmit(e) {
    e.preventDefault()
    const newItem = { id: Date.now(), patient, date: new Date().toISOString().slice(0,10), notes: `${notes} | ${medicines}`}
    setItems([newItem, ...items])
    setPatient(''); setNotes(''); setMedicines('')
  }

  return (
    <div className="container">
      <h2>Prescriptions</h2>
      <Card>
        <form onSubmit={onSubmit} style={{ display: 'grid', gap: 14, gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
          <FormInput label="Patient Name" value={patient} onChange={(e) => setPatient(e.target.value)} />
          <FormInput label="Notes" value={notes} onChange={(e) => setNotes(e.target.value)} />
          <FormInput label="Medicines" value={medicines} onChange={(e) => setMedicines(e.target.value)} />
          <div style={{ gridColumn: '1 / -1' }}>
            <Button type="submit">Add prescription</Button>
          </div>
        </form>
      </Card>

      <Card style={{ marginTop: 16 }}>
        {items.map(p => (
          <div key={p.id} style={{ padding: '12px 0', borderBottom: '1px solid #F3F4F6' }}>
            <div style={{ fontWeight: 700 }}>{p.date} — {p.patient}</div>
            <div style={{ color: '#4B5563' }}>{p.notes}</div>
          </div>
        ))}
      </Card>
    </div>
  )
}

export default Prescriptions
