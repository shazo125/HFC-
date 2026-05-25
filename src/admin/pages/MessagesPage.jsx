import { useState, useEffect } from 'react'
import api from '../api/axios'
import './MessagesPage.css'

export default function MessagesPage() {
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all') // all, new, read

  const fetchMessages = () => {
    setLoading(true)
    api.get('/messages')
      .then(r => setMessages(r.data))
      .catch(console.error)
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    fetchMessages()
  }, [])

  const markAsRead = (id) => {
    api.patch(`/messages/${id}/read`)
      .then(() => {
        setMessages(prev => prev.map(m => m._id === id ? { ...m, status: 'read' } : m))
      })
      .catch(console.error)
  }

  const deleteMessage = (id) => {
    if (!window.confirm('Are you sure you want to delete this message?')) return
    api.delete(`/messages/${id}`)
      .then(() => {
        setMessages(prev => prev.filter(m => m._id !== id))
      })
      .catch(console.error)
  }

  const filteredMessages = messages.filter(m => {
    const matchesSearch = m.name.toLowerCase().includes(search.toLowerCase()) || m.phone.includes(search)
    const matchesFilter = filter === 'all' || (filter === 'new' && m.status === 'new') || (filter === 'read' && m.status === 'read')
    return matchesSearch && matchesFilter
  })

  if (loading) return (
    <div className="adash-loading">
      <div className="adash-loader"></div>
      <p>Loading messages...</p>
    </div>
  )

  return (
    <div className="messages-page">
      <div className="adash-header">
        <div>
          <h1 className="adash-title">Customer Inquiries</h1>
          <p className="adash-subtitle">Manage feedback and support requests</p>
        </div>
        <div className="adash-actions">
          <button className="adash-btn-secondary" onClick={fetchMessages}>
            <i className="fas fa-sync-alt"></i> Refresh
          </button>
        </div>
      </div>

      <div className="msg-controls">
        <div className="msg-search">
          <i className="fas fa-search"></i>
          <input 
            type="text" 
            placeholder="Search by name or phone..." 
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <div className="msg-filters">
          <button className={`filter-btn ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>All</button>
          <button className={`filter-btn ${filter === 'new' ? 'active' : ''}`} onClick={() => setFilter('new')}>New</button>
          <button className={`filter-btn ${filter === 'read' ? 'active' : ''}`} onClick={() => setFilter('read')}>Read</button>
        </div>
      </div>

      <div className="messages-grid">
        {!filteredMessages.length ? (
          <div className="adash-card empty-msg">
            <i className="fas fa-envelope-open"></i>
            <p>{search ? 'No messages match your search.' : 'No messages received yet.'}</p>
          </div>
        ) : (
          filteredMessages.map(m => (
            <div key={m._id} className={`adash-card message-card ${m.status === 'new' ? 'new' : ''}`}>
              <div className="msg-header">
                <div className="msg-user">
                  <div className="msg-avatar" style={{ backgroundColor: m.status === 'new' ? 'var(--admin-primary)' : '#94A3B8' }}>
                    {m.name[0].toUpperCase()}
                  </div>
                  <div>
                    <h4>{m.name}</h4>
                    <p className="msg-meta">
                      <i className="fas fa-calendar-alt"></i> {new Date(m.createdAt).toLocaleDateString()} 
                      <span className="dot-sep">•</span>
                      <i className="fas fa-clock"></i> {new Date(m.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                    </p>
                  </div>
                </div>
                <div className="msg-actions">
                  <button className="msg-action-icon call" onClick={() => window.open(`tel:${m.phone}`)} title="Call Customer">
                    <i className="fas fa-phone-alt"></i>
                  </button>
                  <button className="msg-action-icon whatsapp" onClick={() => window.open(`https://wa.me/${m.phone.replace(/[^0-9]/g, '')}`)} title="WhatsApp">
                    <i className="fab fa-whatsapp"></i>
                  </button>
                  {m.status === 'new' && (
                    <button className="msg-action-icon read" onClick={() => markAsRead(m._id)} title="Mark as read">
                      <i className="fas fa-check"></i>
                    </button>
                  )}
                  <button className="msg-action-icon delete" onClick={() => deleteMessage(m._id)} title="Delete">
                    <i className="fas fa-trash-alt"></i>
                  </button>
                </div>
              </div>
              <div className="msg-body">
                <div className="msg-phone-badge">
                  <i className="fas fa-user-tag"></i> {m.phone}
                </div>
                <div className="msg-text">
                  {m.message}
                </div>
              </div>
              {m.status === 'new' && <div className="new-indicator">NEW</div>}
            </div>
          ))
        )}
      </div>
    </div>
  )
}
