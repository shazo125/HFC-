import './PromoBanner.css'

export default function PromoBanner({ showToast }) {
  const handleApply = () => {
    navigator.clipboard.writeText('WELCOME10')
      .then(() => showToast('Code WELCOME10 copied! 🎉'))
      .catch(() => showToast('Use code: WELCOME10'))
  }

  return (
    <div className="promo-wrap">
      <div className="promo-banner">
        <div className="promo-deco-circle promo-deco-1"></div>
        <div className="promo-deco-circle promo-deco-2"></div>
        <div className="promo-left">
          <div className="promo-icon">
            <i className="fas fa-percent"></i>
          </div>
          <div className="promo-text">
            <p className="promo-title">Get 10% OFF on your first order</p>
            <p className="promo-code">Use code: <strong>WELCOME10</strong></p>
          </div>
        </div>
        <button className="promo-btn" onClick={handleApply}>
          Apply Now
        </button>
      </div>
    </div>
  )
}
