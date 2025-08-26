import Card from '../../../components/ui/Card.jsx'

const sample = [
  { id: 1, doctor: 'Dr. Alice Smith', date: '2025-09-12', time: '10:00', status: 'Upcoming' },
  { id: 2, doctor: 'Dr. Bob Johnson', date: '2025-08-01', time: '14:30', status: 'Completed' },
]

function MyAppointments() {
  return (
    <div className="container">
      <h2>My Appointments</h2>
      <Card>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                <th style={{ textAlign: 'left', padding: 12, borderBottom: '1px solid #EEF2F7' }}>Doctor</th>
                <th style={{ textAlign: 'left', padding: 12, borderBottom: '1px solid #EEF2F7' }}>Date</th>
                <th style={{ textAlign: 'left', padding: 12, borderBottom: '1px solid #EEF2F7' }}>Time</th>
                <th style={{ textAlign: 'left', padding: 12, borderBottom: '1px solid #EEF2F7' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {sample.map(a => (
                <tr key={a.id}>
                  <td style={{ padding: 12, borderBottom: '1px solid #F3F4F6' }}>{a.doctor}</td>
                  <td style={{ padding: 12, borderBottom: '1px solid #F3F4F6' }}>{a.date}</td>
                  <td style={{ padding: 12, borderBottom: '1px solid #F3F4F6' }}>{a.time}</td>
                  <td style={{ padding: 12, borderBottom: '1px solid #F3F4F6' }}>{a.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}

export default MyAppointments
