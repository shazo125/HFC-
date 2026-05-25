import { useState, useEffect } from 'react'
import axios from 'axios'
import { categories } from '../data/banners'
import './FoodsPage.css'

const allCats = ['All', ...categories.map(c => c.label)]
const BASE_URL = 'http://localhost:5000'

export default function FoodsPage({ onAddToCart, onItemClick }) {
  const [activeTab, setActiveTab] = useState('All')
  const [search, setSearch] = useState('')
  const [foods, setFoods] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchFoods = async () => {
      setLoading(true)
      try {
        const { data } = await axios.get(`${BASE_URL}/api/foods`, {
          params: { category: activeTab, search }
        })
        setFoods(data)
      } catch (err) {
        console.error('Fetch foods error:', err)
      } finally {
        setLoading(false)
      }
    }
    fetchFoods()
  }, [activeTab, search])

  return (
    <div className="foods-page">
      {/* Header */}
      <div className="foods-header">
        <h2 className="foods-title">Our Menu</h2>
        <p className="foods-sub">Fresh & Delicious, Made for You</p>
      </div>

      {/* Search */}
      <div className="foods-search-wrap">
        <div className="foods-search">
          <i className="fas fa-search"></i>
          <input
            type="text"
            placeholder="Search food..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          {search && (
            <button className="clear-btn" onClick={() => setSearch('')}>
              <i className="fas fa-times"></i>
            </button>
          )}
        </div>
      </div>

      {/* Category Tabs */}
      <div className="foods-tabs">
        {allCats.map(cat => (
          <button
            key={cat}
            className={`tab-btn ${activeTab === cat ? 'active' : ''}`}
            onClick={() => setActiveTab(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Count */}
      <div className="foods-count">
        <span>{foods.length} items</span>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="foods-loading">
          <i className="fas fa-spinner fa-spin"></i>
          <p>Loading menu...</p>
        </div>
      ) : foods.length === 0 ? (
        <div className="foods-empty">
          <i className="fas fa-search"></i>
          <p>No items found</p>
          <span>Try a different search or category</span>
        </div>
      ) : (
        <div className="foods-grid">
          {foods.map(item => (
            <div key={item._id} className="menu-card" onClick={() => onItemClick(item)}>
              <div className="menu-img-wrap">
                {item.tag && <span className="menu-tag">{item.tag}</span>}
                <img src={item.img.startsWith('http') ? item.img : `${BASE_URL}${item.img}`} alt={item.name} onError={e => e.target.src = '/images/burger.jpg'} />
              </div>
              <div className="menu-info">
                <p className="menu-name">{item.name}</p>
                <p className="menu-desc">{item.desc}</p>
                <div className="menu-rating">
                  <i className="fas fa-star"></i>
                  <span>{item.rating}</span>
                  <span className="review-count">({item.reviews || 0})</span>
                </div>
                <div className="menu-bottom">
                  <span className="menu-price">Rs. {item.price}</span>
                  <button className="add-btn" onClick={e => { e.stopPropagation(); onAddToCart(item) }}>
                    <i className="fas fa-plus"></i>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <div style={{ height: 20 }} />
    </div>
  )
}
