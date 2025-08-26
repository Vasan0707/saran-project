import Card from '../../../components/ui/Card.jsx'
import Button from '../../../components/ui/Button.jsx'

const sample = [
  { id: 1, patient: 'Jane Doe', date: '2025-09-12', time: '10:00', reason: 'Fever' },
  { id: 2, patient: 'John Smith', date: '2025-09-12', time: '11:00', reason: 'Back pain' },
]

function Appointments() {
  return (
    <div className="container">
      <h2>Appointments</h2>
      <Card>
        {sample.map(req => (
          <div key={req.id} style={{ display: 'grid', gridTemplateColumns: '1fr auto', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid #F3F4F6' }}>
            <div>
              <div style={{ fontWeight: 700 }}>{req.date} {req.time} — {req.patient}</div>
              <div style={{ color: '#4B5563' }}>Reason: {req.reason}</div>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <Button size="sm">Accept</Button>
              <Button size="sm" variant="ghost">Reject</Button>
            </div>
          </div>
        ))}
      </Card>
    </div>
  )
}

export default Appointments
