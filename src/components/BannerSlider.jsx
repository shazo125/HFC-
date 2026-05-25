import { useState, useEffect, useRef } from 'react'
import { banners } from '../data/banners'
import './BannerSlider.css'

export default function BannerSlider() {
  const [current, setCurrent] = useState(0)
  const timerRef = useRef(null)
  const touchStartX = useRef(0)

  const goTo = (index) => setCurrent((index + banners.length) % banners.length)

  const resetTimer = () => {
    clearInterval(timerRef.current)
    timerRef.current = setInterval(() => {
      setCurrent(prev => (prev + 1) % banners.length)
    }, 3800)
  }

  useEffect(() => { resetTimer(); return () => clearInterval(timerRef.current) }, [])

  return (
    <div className="banner-section">
      <div
        className="banner-slider"
        onTouchStart={e => { touchStartX.current = e.touches[0].clientX }}
        onTouchEnd={e => {
          const diff = touchStartX.current - e.changedTouches[0].clientX
          if (Math.abs(diff) > 40) { goTo(diff > 0 ? current + 1 : current - 1); resetTimer() }
        }}
      >
        {banners.map((b, i) => (
          <div key={b.id} className={`banner-slide ${i === current ? 'active' : ''}`} style={{ background: b.bg }}>
            <div className="banner-content">
              <span className="banner-badge">{b.badge}</span>
              <h2 className="banner-title">
                {b.title}
                <span className="banner-highlight">{b.discount}</span>
              </h2>
              <p className="banner-desc">{b.desc}</p>
              <button className="banner-btn">
                Order Now <i className="fas fa-arrow-right"></i>
              </button>
            </div>

            <div className="banner-img-area">
              <div className="banner-img-ring">
                <div className="banner-img-inner">
                  <img src={b.img} alt={b.title} />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="banner-dots">
        {banners.map((_, i) => (
          <span key={i} className={`dot ${i === current ? 'active' : ''}`}
            onClick={() => { goTo(i); resetTimer() }} />
        ))}
      </div>
    </div>
  )
}
