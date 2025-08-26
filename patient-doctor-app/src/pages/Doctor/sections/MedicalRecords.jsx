import Card from '../../../components/ui/Card.jsx'

const sample = [
  { id: 1, patient: 'Jane Doe', file: 'blood-test.pdf' },
  { id: 2, patient: 'John Smith', file: 'xray-back.png' },
]

function MedicalRecords() {
  return (
    <div className="container">
      <h2>Medical Records</h2>
      <Card>
        {sample.map(r => (
          <div key={r.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid #F3F4F6' }}>
            <div>
              <div style={{ fontWeight: 700 }}>{r.patient}</div>
              <div style={{ color: '#4B5563' }}>{r.file}</div>
            </div>
            <a href="#" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>View</a>
          </div>
        ))}
      </Card>
    </div>
  )
}

export default MedicalRecords
