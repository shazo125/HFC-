import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/axios'
import './FoodsPage.css'

const CATS = ['All','Burgers','Pizza','Biryani','Drinks','Desserts','Other']

export default function AdminFoodsPage() {
  const [foods, setFoods] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('All')
  const [search, setSearch] = useState('')
  const [deleting, setDeleting] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    api.get('/foods').then(r => setFoods(r.data)).catch(console.error).finally(() => setLoading(false))
  }, [])

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this food item?')) return
    setDeleting(id)
    try {
      await api.delete(`/foods/${id}`)
      setFoods(prev => prev.filter(f => f._id !== id))
    } catch { alert('Delete failed') }
    finally { setDeleting(null) }
  }

  const toggleFeatured = async (id) => {
    try {
      const { data } = await api.patch(`/foods/${id}/featured`)
      setFoods(prev => prev.map(f => f._id === id ? data : f))
    } catch { alert('Failed to update') }
  }

  const filtered = foods.filter(f => {
    const matchCat = filter === 'All' || f.category === filter
    const matchSearch = f.name.toLowerCase().includes(search.toLowerCase())
    return matchCat && matchSearch
  })

  return (
    <div className="afm">
      <div className="afm-toolbar">
        <div className="afm-search">
          <i className="fas fa-search"></i>
          <input placeholder="Search foods..." value={search} onChange={e => setSearch(e.target.value)} />
          {search && <button onClick={() => setSearch('')}><i className="fas fa-times"></i></button>}
        </div>
        <button className="afm-add-btn" onClick={() => navigate('/admin/foods/add')}>
          <i className="fas fa-plus"></i> Add Food
        </button>
      </div>

      <div className="afm-cats">
        {CATS.map(c => (
          <button key={c} className={`afm-cat ${filter === c ? 'active' : ''}`} onClick={() => setFilter(c)}>{c}</button>
        ))}
      </div>

      <p className="afm-count">{filtered.length} items</p>

      {loading ? (
        <div className="afm-loading"><i className="fas fa-spinner fa-spin"></i> Loading...</div>
      ) : filtered.length === 0 ? (
        <div className="afm-empty"><i className="fas fa-utensils"></i><p>No foods found</p></div>
      ) : (
        <div className="afm-table-wrap">
          <table className="afm-table">
            <thead>
              <tr><th>Food</th><th>Category</th><th>Price</th><th>Rating</th><th>Featured</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {filtered.map(food => (
                <tr key={food._id}>
                  <td>
                    <div className="afm-food-cell">
                      <div className="afm-food-img">
                        <img src={`http://localhost:5000${food.img}`} alt={food.name}
                          onError={e => { e.target.style.display='none' }} />
                      </div>
                      <div>
                        <p className="afm-food-name">{food.name}</p>
                        {food.tag && <span className="afm-food-tag">{food.tag}</span>}
                      </div>
                    </div>
                  </td>
                  <td><span className="afm-cat-badge">{food.category}</span></td>
                  <td><span className="afm-price">Rs. {food.price?.toLocaleString()}</span></td>
                  <td><span className="afm-rating"><i className="fas fa-star"></i> {food.rating}</span></td>
                  <td>
                    <button className={`afm-featured ${food.featured ? 'on' : 'off'}`} onClick={() => toggleFeatured(food._id)}>
                      <i className="fas fa-star"></i> {food.featured ? 'Featured' : 'Set Featured'}
                    </button>
                  </td>
                  <td>
                    <div className="afm-actions">
                      <button className="afm-btn edit" onClick={() => navigate(`/admin/foods/edit/${food._id}`)}>
                        <i className="fas fa-pen"></i>
                      </button>
                      <button className="afm-btn delete" onClick={() => handleDelete(food._id)} disabled={deleting === food._id}>
                        {deleting === food._id ? <i className="fas fa-spinner fa-spin"></i> : <i className="fas fa-trash"></i>}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
