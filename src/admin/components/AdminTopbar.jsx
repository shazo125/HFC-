import { useLocation } from 'react-router-dom'
import './AdminTopbar.css'

const titles = {
  '/admin/dashboard':  'Dashboard',
  '/admin/foods/add':  'Add New Food',
  '/admin/foods/edit': 'Edit Food',
  '/admin/foods':      'Manage Foods',
  '/admin/orders':     'Orders',
  '/admin/profile':    'Profile',
}

export default function AdminTopbar({ onMenuClick }) {
  const { pathname } = useLocation()
  const title = Object.entries(titles).find(([k]) => pathname.startsWith(k))?.[1] || 'Admin'

  return (
    <div className="admin-topbar">
      <div className="atb-left">
        <button className="atb-menu" onClick={onMenuClick}>
          <i className="fas fa-bars-staggered"></i>
        </button>
        <div className="atb-breadcrumb">
          <span className="atb-bc-root">Admin</span>
          <i className="fas fa-chevron-right"></i>
          <span className="atb-bc-current">{title}</span>
        </div>
      </div>
      
      <div className="atb-right">
        <div className="atb-search">
          <i className="fas fa-search"></i>
          <input type="text" placeholder="Search orders, foods..." />
        </div>
        
        <div className="atb-actions">
          <button className="atb-icon-btn">
            <i className="fas fa-bell"></i>
            <span className="atb-badge"></span>
          </button>
          <button className="atb-icon-btn">
            <i className="fas fa-moon"></i>
          </button>
        </div>
      </div>
    </div>
  )
}
