import { useState } from 'react'
import './FoodDetailPage.css'

const BASE_URL = 'http://localhost:5000'

export default function FoodDetailPage({ food, onAddToCart, onBack, showToast }) {
  const hasSizes = food.sizes && food.sizes.length > 0
  const [qty, setQty] = useState(1)
  const [selectedSize, setSelectedSize] = useState(0)

  const currentPrice = hasSizes ? food.sizes[selectedSize].price : food.price
  const finalPrice = currentPrice * qty

  const handleAdd = () => {
    const cartItem = {
      ...food,
      price: currentPrice,
      selectedSize: hasSizes ? food.sizes[selectedSize].label : null,
      qty,
    }
    onAddToCart(cartItem)
    showToast(`${food.name}${hasSizes ? ` (${food.sizes[selectedSize].label})` : ''} added to cart 🛒`)
    onBack()
  }

  const imgSrc = food.img
    ? (food.img.startsWith('http') ? food.img : `${BASE_URL}${food.img}`)
    : '/images/burger.jpg'

  return (
    <div className="detail-page">

      {/* Hero Image */}
      <div className="detail-hero">
        <img src={imgSrc} alt={food.name} onError={e => e.target.src = '/images/burger.jpg'} />
        <div className="detail-hero-overlay" />

        <button className="detail-back" onClick={onBack}>
          <i className="fas fa-arrow-left"></i>
        </button>

        {food.tag && <span className="detail-tag">{food.tag}</span>}
      </div>

      {/* Content */}
      <div className="detail-content">

        {/* Name & Rating */}
        <div className="detail-top">
          <div>
            <h2 className="detail-name">{food.name}</h2>
            {food.category && <span className="detail-category">{food.category}</span>}
          </div>
          <div className="detail-rating-box">
            <i className="fas fa-star"></i>
            <span>{food.rating}</span>
          </div>
        </div>

        {/* Stats row */}
        <div className="detail-stats">
          <div className="stat-item">
            <i className="fas fa-star"></i>
            <span>{food.rating} Rating</span>
          </div>
          <div className="stat-divider" />
          <div className="stat-item">
            <i className="fas fa-comment"></i>
            <span>{food.reviews} Reviews</span>
          </div>
          <div className="stat-divider" />
          <div className="stat-item">
            <i className="fas fa-clock"></i>
            <span>20-30 min</span>
          </div>
        </div>

        {/* Description */}
        <div className="detail-section">
          <h4 className="detail-section-title">Description</h4>
          <p className="detail-desc">
            {food.desc || 'A delicious dish prepared with the finest ingredients, crafted to perfection by our expert chefs. Fresh, flavorful, and made just for you.'}
          </p>
        </div>

        {/* Size Selection — only if sizes exist */}
        {hasSizes && (
          <div className="detail-section">
            <h4 className="detail-section-title">Choose Size</h4>
            <div className="size-options">
              {food.sizes.map((s, i) => (
                <button
                  key={i}
                  className={`size-btn ${selectedSize === i ? 'active' : ''}`}
                  onClick={() => setSelectedSize(i)}
                >
                  <span className="size-label">{s.label}</span>
                  <span className="size-price">Rs. {s.price}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Quantity */}
        <div className="detail-section">
          <h4 className="detail-section-title">Quantity</h4>
          <div className="qty-row">
            <div className="qty-control">
              <button className="qty-btn" onClick={() => setQty(q => Math.max(1, q - 1))}>
                <i className="fas fa-minus"></i>
              </button>
              <span className="qty-num">{qty}</span>
              <button className="qty-btn" onClick={() => setQty(q => q + 1)}>
                <i className="fas fa-plus"></i>
              </button>
            </div>
            <div className="detail-total">
              <span className="total-label">Total</span>
              <span className="total-price">Rs. {finalPrice.toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Add to Cart */}
        <button className="detail-add-btn" onClick={handleAdd}>
          <i className="fas fa-shopping-cart"></i>
          Add to Cart — Rs. {finalPrice.toLocaleString()}
        </button>

      </div>
    </div>
  )
}
