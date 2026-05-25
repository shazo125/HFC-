import './DeliveryBar.css'

export default function DeliveryBar() {
  return (
    <div className="delivery-bar">
      <div className="delivery-location">
        <i className="fas fa-map-marker-alt location-icon"></i>
        <div>
          <span className="deliver-to">Deliver to</span>
          <button className="location-btn">
            Model Town, Lahore <i className="fas fa-chevron-down"></i>
          </button>
        </div>
      </div>
    </div>
  )
}
