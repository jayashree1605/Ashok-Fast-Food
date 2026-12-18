import { useState } from 'react'
import { Eye, EyeOff, UtensilsCrossed } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export default function AdminLogin() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = event => {
    event.preventDefault()
    setError('')
    if (!form.email.trim() || !form.password) {
      setError('Email and password are required.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError('Enter a valid email address.')
      return
    }
    if (form.email !== 'admin@ashok.com' || form.password !== 'admin123') {
      setError('Invalid demo credentials.')
      return
    }
    localStorage.setItem('ashok-admin-auth', 'true')
    navigate('/admin/dashboard')
  }

  return (
    <main className="admin-login-page">
      <form className="admin-login-card" onSubmit={handleSubmit}>
        <div className="brand admin-login-brand">
          <span className="brand-mark"><UtensilsCrossed /></span>
          <span>ASHOK <b>FAST FOOD</b></span>
        </div>
        <span className="eyebrow">Administration</span>
        <h1>Welcome back</h1>
        <p className="admin-login-subtitle">Sign in to manage the Ashok Fast Food demo.</p>
        {error && <div className="admin-form-error" role="alert">{error}</div>}
        <label>Email
          <input type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} placeholder="admin@ashok.com" />
        </label>
        <label>Password
          <span className="password-field">
            <input type={showPassword ? 'text' : 'password'} value={form.password} onChange={e => setForm({...form, password: e.target.value})} placeholder="Enter password" />
            <button type="button" onClick={() => setShowPassword(value => !value)} aria-label={showPassword ? 'Hide password' : 'Show password'}>
              {showPassword ? <EyeOff /> : <Eye />}
            </button>
          </span>
        </label>
        <button className="button primary full" type="submit">Login</button>
        <div className="demo-credentials"><strong>Demo credentials</strong><span>Email: admin@ashok.com</span><span>Password: admin123</span></div>
        <p className="demo-security-note">Frontend demo authentication only. Not suitable for production security.</p>
      </form>
    </main>
  )
}
