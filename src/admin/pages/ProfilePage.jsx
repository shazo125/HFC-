import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import './ProfilePage.css'

export default function AdminProfilePage() {
  const { admin, updateProfile } = useAuth()
  const [form, setForm] = useState({
    name: admin?.name || '',
    email: admin?.email || '',
    password: '',
    confirmPassword: ''
  })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    if (form.password && form.password !== form.confirmPassword) {
      return setError('Passwords do not match')
    }
    setLoading(true)
    try {
      const payload = { name: form.name, email: form.email }
      if (form.password) payload.password = form.password
      await updateProfile(payload)
      setSuccess('Profile updated successfully!')
      setForm(f => ({ ...f, password: '', confirmPassword: '' }))
    } catch (err) {
      setError(err.response?.data?.message || 'Update failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="aprof">
      <div className="aprof-card">
        <div className="aprof-top">
          <div className="aprof-avatar">{admin?.name?.[0]?.toUpperCase() || 'A'}</div>
          <div>
            <h2 className="aprof-name">{admin?.name}</h2>
            <p className="aprof-role">Administrator</p>
          </div>
        </div>

        {success && <div className="aprof-success"><i className="fas fa-check-circle"></i> {success}</div>}
        {error && <div className="aprof-error"><i className="fas fa-exclamation-circle"></i> {error}</div>}

        <form onSubmit={handleSubmit} className="aprof-form">
          <h3 className="aprof-section">Account Information</h3>
          <div className="aprof-grid">
            <div className="aprof-group">
              <label>Full Name</label>
              <div className="aprof-input">
                <i className="fas fa-user"></i>
                <input value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="Your name" required />
              </div>
            </div>
            <div className="aprof-group">
              <label>Email Address</label>
              <div className="aprof-input">
                <i className="fas fa-envelope"></i>
                <input type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} required />
              </div>
            </div>
          </div>

          <h3 className="aprof-section" style={{ marginTop: 24 }}>Change Password</h3>
          <p className="aprof-sub">Leave blank to keep current password</p>
          <div className="aprof-grid">
            <div className="aprof-group">
              <label>New Password</label>
              <div className="aprof-input">
                <i className="fas fa-lock"></i>
                <input type="password" value={form.password} onChange={e => setForm({...form, password: e.target.value})} placeholder="New password" />
              </div>
            </div>
            <div className="aprof-group">
              <label>Confirm Password</label>
              <div className="aprof-input">
                <i className="fas fa-lock"></i>
                <input type="password" value={form.confirmPassword} onChange={e => setForm({...form, confirmPassword: e.target.value})} placeholder="Confirm password" />
              </div>
            </div>
          </div>

          <div className="aprof-actions">
            <button type="submit" className="aprof-save" disabled={loading}>
              {loading
                ? <><i className="fas fa-spinner fa-spin"></i> Saving...</>
                : <><i className="fas fa-check"></i> Save Changes</>
              }
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
