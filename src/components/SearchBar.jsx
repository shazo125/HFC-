import { useState, useRef, useEffect } from 'react'
import { categories } from '../data/banners'
import './SearchBar.css'

const allCats = ['All', ...categories.map(c => c.label)]

export default function SearchBar({ search, setSearch, activeCategory, setActiveCategory }) {
  const [showFilter, setShowFilter] = useState(false)
  const filterRef = useRef(null)

  // Close dropdown when clicking outside
  useEffect(() => {
    const handler = (e) => {
      if (filterRef.current && !filterRef.current.contains(e.target)) {
        setShowFilter(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  return (
    <div className="search-section">
      <div className="search-bar">
        <i className="fas fa-search search-icon"></i>
        <input
          type="text"
          placeholder="Search for burgers, pizza, biryani..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        {search ? (
          <button className="clear-search-btn" onClick={() => setSearch('')}>
            <i className="fas fa-times"></i>
          </button>
        ) : null}
        <div className="filter-wrap" ref={filterRef}>
          <button
            className={`filter-btn ${showFilter || activeCategory !== 'All' ? 'active' : ''}`}
            onClick={() => setShowFilter(v => !v)}
          >
            <i className="fas fa-sliders-h"></i>
            {activeCategory !== 'All' && <span className="filter-dot"></span>}
          </button>

          {showFilter && (
            <div className="filter-dropdown">
              <p className="filter-label">Filter by Category</p>
              <div className="filter-cats">
                {allCats.map(cat => (
                  <button
                    key={cat}
                    className={`filter-cat-btn ${activeCategory === cat ? 'active' : ''}`}
                    onClick={() => { setActiveCategory(cat); setShowFilter(false) }}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
