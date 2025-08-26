import { useState } from 'react'
import { Link } from 'react-router-dom'
import AuthLayout from './AuthLayout.jsx'
import FormInput from '../../components/ui/FormInput.jsx'
import Button from '../../components/ui/Button.jsx'

function DoctorSignup() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [specialization, setSpecialization] = useState('')
  const [errors, setErrors] = useState({})

  function validate() {
    const next = {}
    if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) next.email = 'Enter a valid email'
    if (!specialization) next.specialization = 'Select specialization'
    if (password.length < 6) next.password = 'Min 6 characters'
    if (password !== confirm) next.confirm = 'Passwords do not match'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  function onSubmit(e) {
    e.preventDefault()
    if (!validate()) return
    alert('Doctor registered (demo)')
  }

  return (
    <AuthLayout title="Doctor Signup" subtitle="Join and manage your patients.">
      <form onSubmit={onSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <FormInput label="Email" value={email} onChange={(e) => setEmail(e.target.value)} error={errors.email} type="email" placeholder="you@example.com" />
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
          {errors.specialization ? <div style={{ color: '#B91C1C', fontSize: 12 }}>{errors.specialization}</div> : null}
        </div>
        <FormInput label="Password" value={password} onChange={(e) => setPassword(e.target.value)} error={errors.password} type="password" placeholder="••••••••" />
        <FormInput label="Confirm Password" value={confirm} onChange={(e) => setConfirm(e.target.value)} error={errors.confirm} type="password" placeholder="••••••••" />
        <Button full type="submit">Create account</Button>
        <div style={{ fontSize: 14 }}>
          Already have an account? <Link to="/doctor/login">Login</Link>
        </div>
      </form>
    </AuthLayout>
  )
}

export default DoctorSignup
