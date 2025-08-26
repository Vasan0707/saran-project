import { useState } from 'react'
import Card from '../../../components/ui/Card.jsx'
import FormInput from '../../../components/ui/FormInput.jsx'
import Button from '../../../components/ui/Button.jsx'

function Profile() {
  const [name, setName] = useState('Dr. Alice Smith')
  const [specialization, setSpecialization] = useState('General Physician')
  const [phone, setPhone] = useState('')
  const [bio, setBio] = useState('')

  function onSubmit(e) {
    e.preventDefault()
    alert('Profile updated (demo)')
  }

  return (
    <div className="container">
      <h2>Profile</h2>
      <Card>
        <form onSubmit={onSubmit} style={{ display: 'grid', gap: 14, gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))' }}>
          <FormInput label="Full Name" value={name} onChange={(e) => setName(e.target.value)} />
          <FormInput label="Specialization" value={specialization} onChange={(e) => setSpecialization(e.target.value)} />
          <FormInput label="Phone" value={phone} onChange={(e) => setPhone(e.target.value)} />
          <div style={{ gridColumn: '1 / -1' }}>
            <label style={{ display: 'block', fontSize: 14, color: 'var(--color-muted)', fontWeight: 600, marginBottom: 8 }}>Bio</label>
            <textarea value={bio} onChange={(e) => setBio(e.target.value)} style={{ width: '100%', padding: '12px 14px', borderRadius: 10, border: '1px solid #E5E7EB', minHeight: 100 }} />
          </div>
          <div style={{ gridColumn: '1 / -1' }}>
            <Button type="submit">Save changes</Button>
          </div>
        </form>
      </Card>
    </div>
  )
}

export default Profile
