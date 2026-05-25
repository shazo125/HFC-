import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import api from '../api/axios'
import FoodForm from '../components/FoodForm'

export default function EditFoodPage() {
  const { id } = useParams()
  const [food, setFood] = useState(null)
  const [loading, setLoading] = useState(false)
  const [fetching, setFetching] = useState(true)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    api.get(`/foods/${id}`)
      .then(r => setFood(r.data))
      .catch(() => navigate('/admin/foods'))
      .finally(() => setFetching(false))
  }, [id])

  const handleSubmit = async (formData) => {
    setLoading(true)
    setError('')
    try {
      await api.put(`/foods/${id}`, formData)
      navigate('/admin/foods')
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update food')
    } finally {
      setLoading(false)
    }
  }

  if (fetching) return (
    <div style={{ display:'flex', alignItems:'center', justifyContent:'center', height:200, color:'#6B7280', gap:10 }}>
      <i className="fas fa-spinner fa-spin"></i> Loading...
    </div>
  )

  return (
    <FoodForm
      title="Edit Food"
      initialData={food}
      onSubmit={handleSubmit}
      loading={loading}
      error={error}
      onCancel={() => navigate('/admin/foods')}
    />
  )
}
