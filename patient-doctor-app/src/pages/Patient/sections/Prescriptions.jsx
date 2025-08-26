import Card from '../../../components/ui/Card.jsx'

const sample = [
  { id: 1, doctor: 'Dr. Alice Smith', date: '2025-07-01', notes: 'Take after meals', file: 'prescription-1.pdf' },
  { id: 2, doctor: 'Dr. Bob Johnson', date: '2025-07-15', notes: 'Bed rest 3 days', file: 'prescription-2.pdf' },
]

function Prescriptions() {
  return (
    <div className="container">
      <h2>Prescriptions</h2>
      <Card>
        {sample.map(p => (
          <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid #F3F4F6' }}>
            <div>
              <div style={{ fontWeight: 700 }}>{p.date} — {p.doctor}</div>
              <div style={{ color: '#4B5563' }}>{p.notes}</div>
            </div>
            <a href="#" download={p.file} style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Download</a>
          </div>
        ))}
      </Card>
    </div>
  )
}

export default Prescriptions
