import { categories } from '../data/banners'
import './Categories.css'

export default function Categories({ activeCategory, setActiveCategory }) {
  return (
    <div className="categories-section">
      <div className="categories-scroll">
        {categories.map(cat => (
          <button
            key={cat.id}
            className={`cat-item ${activeCategory === cat.label ? 'active' : ''}`}
            onClick={() => setActiveCategory(activeCategory === cat.label ? 'All' : cat.label)}
          >
            <div className="cat-icon-wrap">
              <i className={cat.icon}></i>
            </div>
            <span>{cat.label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
