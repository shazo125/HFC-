import { useState, useEffect } from 'react'
import axios from 'axios'
import './PopularNearYou.css'

const BASE_URL = 'http://localhost:5000'

export default function PopularNearYou({ onAddToCart, onItemClick, search = '', activeCategory = 'All' }) {
  const [foods, setFoods] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    axios.get(`${BASE_URL}/api/foods`)
      .then(r => setFoods(r.data.slice(0, 8)))
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  const filtered = foods.filter(f => {
    const matchSearch = search === '' || f.name.toLowerCase().includes(search.toLowerCase())
    const matchCat = activeCategory === 'All' || (f.category || '').toLowerCase() === activeCategory.toLowerCase()
    return matchSearch && matchCat
  })

  if (loading) return <div className="section-loading">Loading popular...</div>
  if (filtered.length === 0) return null

  const handleAddBtn = (e, food) => {
    e.stopPropagation()
    if (food.sizes && food.sizes.length > 0) {
      onItemClick(food)
    } else {
      onAddToCart(food)
    }
  }

  if (loading) return <div className="section-loading">Loading popular...</div>
  if (filtered.length === 0) return null

  return (
    <div className="section">
      <div className="section-header">
        <h3 className="section-title">📍 Popular Near You</h3>
        <a href="#" className="view-all">View All</a>
      </div>
      <div className="popular-list">
        {filtered.map((food) => (
          <div key={food._id} className="popular-card" onClick={() => onItemClick(food)}>
            <div className="popular-img-wrap">
              <img
                src={food.img.startsWith('http') ? food.img : `${BASE_URL}${food.img}`}
                alt={food.name}
                onError={e => e.target.src = '/images/burger.jpg'}
              />
            </div>
            <div className="popular-info">
              <p className="popular-name">{food.name}</p>
              <p className="popular-desc">{food.desc}</p>
              <div className="popular-rating">
                <i className="fas fa-star"></i>
                <span>{food.rating}</span>
                <span className="review-count">({food.reviews || 0})</span>
              </div>
            </div>
            <div className="popular-right">
              <span className="popular-price">Rs. {food.price}</span>
              <button className="add-btn" onClick={e => handleAddBtn(e, food)}>
                {food.sizes && food.sizes.length > 0
                  ? <i className="fas fa-chevron-right"></i>
                  : <i className="fas fa-plus"></i>
                }
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
