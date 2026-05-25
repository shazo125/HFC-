import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import AdminSidebar from './AdminSidebar'
import AdminTopbar from './AdminTopbar'
import './AdminLayout.css'

export default function AdminLayout() {
  const [open, setOpen] = useState(true)
  return (
    <div className={`admin-layout ${open ? 'sb-open' : 'sb-closed'}`}>
      <AdminSidebar open={open} />
      <div className="admin-main">
        <AdminTopbar onMenuClick={() => setOpen(o => !o)} />
        <div className="admin-content">
          <Outlet />
        </div>
      </div>
    </div>
  )
}
