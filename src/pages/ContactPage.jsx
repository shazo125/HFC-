import { useState } from 'react'
import axios from 'axios'
import './ContactPage.css'

const BASE_URL = 'http://localhost:5000'

export default function ContactPage({ showToast }) {
  const [form, setForm] = useState({ name: '', phone: '', message: '' })
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name || !form.phone || !form.message) return
    
    setLoading(true)
    try {
      await axios.post(`${BASE_URL}/api/messages`, form)
      showToast('Message sent successfully! ✅')
      setForm({ name: '', phone: '', message: '' })
    } catch (err) {
      showToast('Failed to send message. ❌')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="contact-page">

      {/* Header */}
      <div className="contact-header">
        <h2 className="contact-title">Contact Us</h2>
        <p className="contact-sub">We'd love to hear from you</p>
      </div>

      {/* Info Cards */}
      <div className="contact-cards">
        <div className="contact-card">
          <div className="contact-card-icon" style={{ background: 'linear-gradient(135deg,#ff6b35,#f5a623)' }}>
            <i className="fas fa-phone"></i>
          </div>
          <div>
            <p className="contact-card-label">Call Us</p>
            <p className="contact-card-value">+92 300 1234567</p>
          </div>
        </div>

        <div className="contact-card">
          <div className="contact-card-icon" style={{ background: 'linear-gradient(135deg,#43b89c,#2d8a6e)' }}>
            <i className="fas fa-envelope"></i>
          </div>
          <div>
            <p className="contact-card-label">Email Us</p>
            <p className="contact-card-value">info@hfc.pk</p>
          </div>
        </div>

        <div className="contact-card">
          <div className="contact-card-icon" style={{ background: 'linear-gradient(135deg,#667eea,#764ba2)' }}>
            <i className="fas fa-map-marker-alt"></i>
          </div>
          <div>
            <p className="contact-card-label">Visit Us</p>
            <p className="contact-card-value">Model Town, Lahore</p>
          </div>
        </div>

        <div className="contact-card">
          <div className="contact-card-icon" style={{ background: 'linear-gradient(135deg,#f5a623,#e8940f)' }}>
            <i className="fas fa-clock"></i>
          </div>
          <div>
            <p className="contact-card-label">Open Hours</p>
            <p className="contact-card-value">10 AM – 12 AM Daily</p>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="contact-divider">
        <span>Send a Message</span>
      </div>

      {/* Form */}
      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Your Name</label>
          <div className="input-wrap">
            <i className="fas fa-user"></i>
            <input
              type="text"
              placeholder="Enter your name"
              value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })}
            />
          </div>
        </div>

        <div className="form-group">
          <label>Phone Number</label>
          <div className="input-wrap">
            <i className="fas fa-phone"></i>
            <input
              type="tel"
              placeholder="+92 300 0000000"
              value={form.phone}
              onChange={e => setForm({ ...form, phone: e.target.value })}
            />
          </div>
        </div>

        <div className="form-group">
          <label>Message</label>
          <div className="input-wrap textarea-wrap">
            <i className="fas fa-comment-dots"></i>
            <textarea
              placeholder="Write your message here..."
              rows={4}
              value={form.message}
              onChange={e => setForm({ ...form, message: e.target.value })}
            />
          </div>
        </div>

        <button type="submit" className="submit-btn" disabled={loading}>
          {loading ? 'Sending...' : (
            <><i className="fas fa-paper-plane"></i> Send Message</>
          )}
        </button>
      </form>

      {/* Social */}
      <div className="social-section">
        <p className="social-title">Follow Us</p>
        <div className="social-links">
          <a href="#" className="social-btn facebook">
            <i className="fab fa-facebook-f"></i>
          </a>
          <a href="#" className="social-btn instagram">
            <i className="fab fa-instagram"></i>
          </a>
          <a href="#" className="social-btn whatsapp">
            <i className="fab fa-whatsapp"></i>
          </a>
          <a href="#" className="social-btn tiktok">
            <i className="fab fa-tiktok"></i>
          </a>
        </div>
      </div>

      <div style={{ height: 20 }} />
    </div>
  )
}
