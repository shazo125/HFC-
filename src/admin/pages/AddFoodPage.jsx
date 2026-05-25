import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/axios'
import FoodForm from '../components/FoodForm'
import './AddFoodPage.css'

export default function AddFoodPage() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSubmit = async (formData) => {
    setLoading(true)
    setError('')
    try {
      await api.post('/foods', formData)
      navigate('/admin/foods')
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add food')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="add-food-page">
      <div className="add-food-header">
        <div className="add-food-header-left">
          <button className="back-btn" onClick={() => navigate('/admin/foods')}>
            <i className="fas fa-arrow-left"></i>
          </button>
          <div>
            <h1 className="add-food-title">Add New Product</h1>
            <p className="add-food-subtitle">Create a new item for your restaurant menu</p>
          </div>
        </div>
        <div className="add-food-header-right">
          <button className="cancel-btn" onClick={() => navigate('/admin/foods')}>Cancel</button>
          <button className="save-btn" onClick={() => document.getElementById('food-form-submit').click()} disabled={loading}>
            {loading ? <i className="fas fa-spinner fa-spin"></i> : <i className="fas fa-check"></i>}
            Save Product
          </button>
        </div>
      </div>

      <div className="add-food-content">
        <div className="add-food-form-container">
          <FoodForm
            onSubmit={handleSubmit}
            loading={loading}
            error={error}
            onCancel={() => navigate('/admin/foods')}
            hideActions={true}
          />
        </div>
        
        <div className="add-food-tips">
          <div className="tip-card">
            <div className="tip-icon"><i className="fas fa-lightbulb"></i></div>
            <h3 className="tip-title">Pro Tips</h3>
            <ul className="tip-list">
              <li>Use high-quality images (1:1 ratio works best)</li>
              <li>Write a catchy description to attract customers</li>
              <li>Set accurate tags for better search visibility</li>
              <li>Featured items appear on the main banner</li>
            </ul>
          </div>
          
          <div className="preview-card-placeholder">
            <i className="fas fa-eye"></i>
            <p>Live Preview Coming Soon</p>
          </div>
        </div>
      </div>
    </div>
  )
}
