import { useState } from 'react'
import Card from '../../../components/ui/Card.jsx'
import FormInput from '../../../components/ui/FormInput.jsx'
import Button from '../../../components/ui/Button.jsx'

function BookAppointment() {
  const [specialization, setSpecialization] = useState('')
  const [doctor, setDoctor] = useState('')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')

  function onSubmit(e) {
    e.preventDefault()
    alert('Appointment booked (demo)')
  }

  return (
    <div className="container">
      <h2>Book Appointment</h2>
      <Card>
        <form onSubmit={onSubmit} style={{ display: 'grid', gap: 14, gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
          <div>
            <label style={{ display: 'block', fontSize: 14, color: 'var(--color-muted)', fontWeight: 600, marginBottom: 8 }}>Specialization</label>
            <select value={specialization} onChange={(e) => setSpecialization(e.target.value)} style={{ width: '100%', padding: '12px 14px', borderRadius: 10, border: '1px solid #E5E7EB' }}>
              <option value="">Select...</option>
              <option>General Physician</option>
              <option>Cardiologist</option>
              <option>Dermatologist</option>
              <option>Neurologist</option>
              <option>Pediatrician</option>
            </select>
          </div>
          <div>
            <label style={{ display: 'block', fontSize: 14, color: 'var(--color-muted)', fontWeight: 600, marginBottom: 8 }}>Doctor</label>
            <select value={doctor} onChange={(e) => setDoctor(e.target.value)} style={{ width: '100%', padding: '12px 14px', borderRadius: 10, border: '1px solid #E5E7EB' }}>
              <option value="">Select...</option>
              <option>Dr. Alice Smith</option>
              <option>Dr. Bob Johnson</option>
            </select>
          </div>
          <FormInput label="Date" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          <FormInput label="Time" type="time" value={time} onChange={(e) => setTime(e.target.value)} />
          <div style={{ gridColumn: '1 / -1' }}>
            <Button type="submit">Book</Button>
          </div>
        </form>
      </Card>
    </div>
  )
}

export default BookAppointment
