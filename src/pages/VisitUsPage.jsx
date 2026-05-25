import { useEffect } from 'react'
import './VisitUsPage.css'

export default function VisitUsPage() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="visit-us-page">
      {/* Hero Section */}
      <div className="visit-hero">
        <div className="visit-hero-overlay"></div>
        <div className="visit-hero-content">
          <h1 className="visit-title">Visit HFC Muzaffargarh</h1>
          <p className="visit-subtitle">Experience the taste of quality in the heart of the city</p>
        </div>
      </div>

      <div className="visit-container">
        {/* Info Grid */}
        <div className="visit-grid">
          <div className="visit-info-card">
            <div className="info-icon"><i className="fas fa-map-marked-alt"></i></div>
            <h3>Our Location</h3>
            <p>HFC Muzaffargarh Branch</p>
            <p className="info-detail">Main City Center, Near Al-Abbas Chowk, Muzaffargarh, Punjab, Pakistan</p>
            <button className="get-directions-btn" onClick={() => window.open('https://www.google.com/maps/search/HFC+Muzaffargarh', '_blank')}>
              <i className="fas fa-directions"></i> Get Directions
            </button>
          </div>

          <div className="visit-info-card">
            <div className="info-icon"><i className="fas fa-clock"></i></div>
            <h3>Opening Hours</h3>
            <div className="hours-row">
              <span>Monday - Friday</span>
              <span>11:00 AM - 12:00 AM</span>
            </div>
            <div className="hours-row">
              <span>Saturday - Sunday</span>
              <span>11:00 AM - 01:00 AM</span>
            </div>
            <p className="info-note">* Hours may vary on holidays</p>
          </div>

          <div className="visit-info-card">
            <div className="info-icon"><i className="fas fa-phone-alt"></i></div>
            <h3>Contact Support</h3>
            <p>Branch Manager</p>
            <p className="info-detail">+92 300 1234567</p>
            <p className="info-detail">support@hfc.pk</p>
            <div className="social-links">
              <a href="#"><i className="fab fa-facebook-f"></i></a>
              <a href="#"><i className="fab fa-instagram"></i></a>
              <a href="#"><i className="fab fa-whatsapp"></i></a>
            </div>
          </div>
        </div>

        {/* Map Section */}
        <div className="visit-map-section">
          <div className="map-header">
            <h2>Find Us on Map</h2>
            <div className="map-divider"></div>
          </div>
          <div className="map-container">
            {/* Using a generic Muzaffargarh map embed as a placeholder */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d55302.26162334963!2d71.157833!3d30.071111!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x393b03698063a8d1%3A0xc07a82987a071728!2sMuzaffargarh%2C%20Punjab!5e0!3m2!1sen!2spk!4v1716634567890!5m2!1sen!2spk" 
              width="100%" 
              height="450" 
              style={{ border: 0, borderRadius: '24px' }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>

        {/* Ambience Section */}
        <div className="visit-ambience">
          <div className="ambience-image-box">
            <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80" alt="HFC Interior" />
          </div>
          <div className="ambience-content">
            <h2>Premium Dining Experience</h2>
            <p>Our Muzaffargarh branch offers a spacious, family-friendly environment with modern interior and top-notch service. Whether it's a quick lunch or a family dinner, we ensure a memorable experience for every guest.</p>
            <div className="amenities">
              <div className="amenity"><i className="fas fa-wifi"></i> Free Wi-Fi</div>
              <div className="amenity"><i className="fas fa-parking"></i> Parking Space</div>
              <div className="amenity"><i className="fas fa-snowflake"></i> Fully AC</div>
              <div className="amenity"><i className="fas fa-child"></i> Kids Area</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
