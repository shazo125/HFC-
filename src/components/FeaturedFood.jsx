import { useState, useEffect } from 'react'
import axios from 'axios'
import { featuredFoods } from '../data/banners'
import './FeaturedFood.css'

const BASE_URL = 'http://localhost:5000'

export default function FeaturedFood({ onAddToCart, onItemClick, search = '', activeCategory = 'All' }) {
  const [foods, setFoods] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    axios.get(`${BASE_URL}/api/foods?featured=true`)
      .then(r => setFoods(r.data))
      .catch(() => {
        // Backend not available — use static data
        setFoods(featuredFoods)
      })
      .finally(() => setLoading(false))
  }, [])

  const filtered = foods.filter(f => {
    const matchSearch = search === '' || f.name.toLowerCase().includes(search.toLowerCase())
    const matchCat = activeCategory === 'All' || (f.category || '').toLowerCase() === activeCategory.toLowerCase()
    return matchSearch && matchCat
  })

  if (loading) return <div className="section-loading">Loading featured...</div>
  if (filtered.length === 0) return null

  const handleAddBtn = (e, food) => {
    e.stopPropagation()
    // If food has sizes, go to detail page to pick size first
    if (food.sizes && food.sizes.length > 0) {
      onItemClick(food)
    } else {
      onAddToCart(food)
    }
  }

  if (loading) return <div className="section-loading">Loading featured...</div>
  if (filtered.length === 0) return null

  return (
    <div className="section">
      <div className="section-header">
        <h3 className="section-title">🔥 Featured Food</h3>
        <a href="#" className="view-all">View All</a>
      </div>
      <div className="featured-scroll">
        {filtered.map((food) => (
          <div key={food._id} className="food-card" onClick={() => onItemClick(food)}>
            <div className="food-img-wrap">
              {food.tag && <span className="food-tag">{food.tag}</span>}
              <img
                src={food.img.startsWith('http') ? food.img : `${BASE_URL}${food.img}`}
                alt={food.name}
                onError={e => e.target.src = '/images/burger.jpg'}
              />
            </div>
            <div className="food-info">
              <p className="food-name">{food.name}</p>
              <div className="food-rating">
                <i className="fas fa-star"></i>
                <span>{food.rating}</span>
                <span className="review-count">({food.reviews || 0})</span>
              </div>
              <div className="food-bottom">
                <span className="food-price">Rs. {food.price}</span>
                <button className="add-btn" onClick={e => handleAddBtn(e, food)}>
                  {food.sizes && food.sizes.length > 0
                    ? <i className="fas fa-chevron-right"></i>
                    : <i className="fas fa-plus"></i>
                  }
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
