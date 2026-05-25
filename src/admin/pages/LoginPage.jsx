import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import './LoginPage.css'

export default function LoginPage() {
  const [form, setForm] = useState({ email: 'admin@hfc.pk', password: 'admin123' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(''); setLoading(true)
    try {
      await login(form.email, form.password)
      navigate('/admin/dashboard')
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed')
    } finally { setLoading(false) }
  }

  return (
    <div className="aln-page">
      <div className="aln-card">
        <div className="aln-logo">
          <div className="aln-logo-icon"><i className="fas fa-utensils"></i></div>
          <div>
            <h1 className="aln-brand">HFC</h1>
            <p className="aln-brand-sub">Admin Panel</p>
          </div>
        </div>
        <h2 className="aln-title">Welcome Back</h2>
        <p className="aln-sub">Sign in to manage your restaurant</p>
        {error && <div className="aln-error"><i className="fas fa-exclamation-circle"></i> {error}</div>}
        <form onSubmit={handleSubmit} className="aln-form">
          <div className="aln-group">
            <label>Email Address</label>
            <div className="aln-input">
              <i className="fas fa-envelope"></i>
              <input type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} placeholder="admin@hfc.pk" required />
            </div>
          </div>
          <div className="aln-group">
            <label>Password</label>
            <div className="aln-input">
              <i className="fas fa-lock"></i>
              <input type="password" value={form.password} onChange={e => setForm({...form, password: e.target.value})} placeholder="••••••••" required />
            </div>
          </div>
          <button type="submit" className="aln-btn" disabled={loading}>
            {loading ? <><i className="fas fa-spinner fa-spin"></i> Signing in...</> : <><i className="fas fa-sign-in-alt"></i> Sign In</>}
          </button>
        </form>
        <p className="aln-hint">Default: admin@hfc.pk / admin123</p>
      </div>
    </div>
  )
}
