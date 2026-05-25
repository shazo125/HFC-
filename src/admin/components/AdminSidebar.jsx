import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import './AdminSidebar.css'

const navItems = [
  { to: '/admin/dashboard', icon: 'fas fa-grid-2',   label: 'Dashboard', simpleIcon: 'fas fa-th-large' },
  { to: '/admin/foods',     icon: 'fas fa-utensils', label: 'Menu Management', simpleIcon: 'fas fa-utensils' },
  { to: '/admin/orders',    icon: 'fas fa-receipt',  label: 'Orders', simpleIcon: 'fas fa-receipt' },
  { to: '/admin/messages',  icon: 'fas fa-envelope', label: 'Messages', simpleIcon: 'fas fa-envelope' },
  { to: '/admin/profile',   icon: 'fas fa-user-gear', label: 'Settings', simpleIcon: 'fas fa-cog' },
]

export default function AdminSidebar({ open }) {
  const { admin, logout } = useAuth()
  const navigate = useNavigate()

  return (
    <aside className={`admin-sidebar ${open ? 'open' : 'closed'}`}>
      {/* Logo */}
      <div className="asb-logo" onClick={() => navigate('/admin/dashboard')}>
        <div className="asb-logo-icon">
          <i className="fas fa-utensils"></i>
          <div className="asb-logo-glow"></div>
        </div>
        {open && (
          <div className="asb-logo-text">
            <span className="asb-brand">HFC <span className="asb-brand-dot">.</span></span>
            <span className="asb-brand-sub">KITCHEN ADMIN</span>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav className="asb-nav">
        <div className="asb-nav-section">{open && 'MAIN MENU'}</div>
        {navItems.map(item => (
          <NavLink key={item.to} to={item.to}
            className={({ isActive }) => `asb-link ${isActive ? 'active' : ''}`}>
            {({ isActive }) => (
              <>
                <div className="asb-link-icon">
                  <i className={item.simpleIcon}></i>
                </div>
                {open && <span className="asb-link-label">{item.label}</span>}
                {isActive && open && <div className="asb-active-indicator"></div>}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="asb-footer">
        {open && (
          <div className="asb-user-card">
            <div className="asb-user-avatar">
              {admin?.name?.[0]?.toUpperCase() || 'A'}
              <div className="asb-user-status"></div>
            </div>
            <div className="asb-user-info">
              <p className="asb-user-name">{admin?.name || 'Admin'}</p>
              <p className="asb-user-role">Super Admin</p>
            </div>
          </div>
        )}
        
        <div className="asb-footer-actions">
          <button className="asb-action-btn logout" onClick={() => { logout(); navigate('/admin/login') }} title="Logout">
            <i className="fas fa-sign-out-alt"></i>
            {open && <span>Sign Out</span>}
          </button>
          
          {open && (
            <button className="asb-back-app" onClick={() => navigate('/')}>
              <i className="fas fa-external-link-alt"></i>
              <span>Live Website</span>
            </button>
          )}
        </div>
      </div>
    </aside>
  )
}
