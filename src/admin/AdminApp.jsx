import { Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import AdminLayout from './components/AdminLayout'
import LoginPage from './pages/LoginPage'
import Dashboard from './pages/Dashboard'
import FoodsPage from './pages/FoodsPage'
import AddFoodPage from './pages/AddFoodPage'
import EditFoodPage from './pages/EditFoodPage'
import OrdersPage from './pages/OrdersPage'
import MessagesPage from './pages/MessagesPage'
import ProfilePage from './pages/ProfilePage'
import './admin.css'

function PrivateRoute({ children }) {
  const { admin, loading } = useAuth()
  if (loading) return (
    <div className="admin-loading">
      <i className="fas fa-spinner fa-spin"></i>
    </div>
  )
  return admin ? children : <Navigate to="/admin/login" replace />
}

function AdminRoutes() {
  return (
    <Routes>
      <Route path="login" element={<LoginPage />} />
      <Route path="" element={<PrivateRoute><AdminLayout /></PrivateRoute>}>
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="foods" element={<FoodsPage />} />
        <Route path="foods/add" element={<AddFoodPage />} />
        <Route path="foods/edit/:id" element={<EditFoodPage />} />
        <Route path="orders" element={<OrdersPage />} />
        <Route path="messages" element={<MessagesPage />} />
        <Route path="profile" element={<ProfilePage />} />
      </Route>
    </Routes>
  )
}

export default function AdminApp() {
  return (
    <AuthProvider>
      <AdminRoutes />
    </AuthProvider>
  )
}
