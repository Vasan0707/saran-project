import Card from '../../../components/ui/Card.jsx'

const sample = [
  { id: 1, name: 'Jane Doe', age: 29, history: 'Allergy to penicillin. Previous flu.' },
  { id: 2, name: 'John Smith', age: 41, history: 'Hypertension. Back pain episodes.' },
]

function Patients() {
  return (
    <div className="container">
      <h2>Patients</h2>
      <Card>
        {sample.map(p => (
          <div key={p.id} style={{ padding: '12px 0', borderBottom: '1px solid #F3F4F6' }}>
            <div style={{ fontWeight: 700 }}>{p.name} — {p.age} yrs</div>
            <div style={{ color: '#4B5563' }}>History: {p.history}</div>
          </div>
        ))}
      </Card>
    </div>
  )
}

export default Patients
