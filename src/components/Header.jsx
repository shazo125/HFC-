import { useNavigate } from 'react-router-dom'
import './Header.css'

export default function Header({ cartCount, onCartClick }) {
  const navigate = useNavigate()

  return (
    <header className="header">
      <button className="icon-btn menu-btn">
        <span className="bar"></span>
        <span className="bar"></span>
        <span className="bar bar-short"></span>
      </button>

      <div className="logo">
        <div className="logo-icon-wrap">
          <i className="fas fa-utensils logo-icon"></i>
        </div>
        <div className="logo-text">
          <span className="logo-main">HFC</span>
          <span className="logo-sub">Delicious Always</span>
        </div>
      </div>

      <div className="header-actions">
        <button className="icon-btn" onClick={() => navigate('/admin')} title="Admin Panel">
          <i className="fas fa-shield-halved"></i>
        </button>
        <button className="icon-btn cart-btn" onClick={onCartClick}>
          <i className="fas fa-shopping-cart"></i>
          {cartCount > 0 && <span className="badge">{cartCount}</span>}
        </button>
      </div>
    </header>
  )
}
