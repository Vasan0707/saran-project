import { useState } from 'react'
import { Link } from 'react-router-dom'
import AuthLayout from './AuthLayout.jsx'
import FormInput from '../../components/ui/FormInput.jsx'
import Button from '../../components/ui/Button.jsx'

function PatientSignup() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [errors, setErrors] = useState({})

  function validate() {
    const next = {}
    if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) next.email = 'Enter a valid email'
    if (password.length < 6) next.password = 'Min 6 characters'
    if (password !== confirm) next.confirm = 'Passwords do not match'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  function onSubmit(e) {
    e.preventDefault()
    if (!validate()) return
    alert('Patient registered (demo)')
  }

  return (
    <AuthLayout title="Patient Signup" subtitle="Create your patient account.">
      <form onSubmit={onSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <FormInput label="Email" value={email} onChange={(e) => setEmail(e.target.value)} error={errors.email} type="email" placeholder="you@example.com" />
        <FormInput label="Password" value={password} onChange={(e) => setPassword(e.target.value)} error={errors.password} type="password" placeholder="••••••••" />
        <FormInput label="Confirm Password" value={confirm} onChange={(e) => setConfirm(e.target.value)} error={errors.confirm} type="password" placeholder="••••••••" />
        <Button full type="submit">Create account</Button>
        <div style={{ fontSize: 14 }}>
          Already have an account? <Link to="/patient/login">Login</Link>
        </div>
      </form>
    </AuthLayout>
  )
}

export default PatientSignup
