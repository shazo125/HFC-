import { useState, useEffect } from 'react'
import './FoodForm.css'

const CATS = ['Burgers','Pizza','Biryani','Drinks','Desserts','Other']
const TAGS = ['','Bestseller','Popular','Hot','New','Fresh']

// Fixed size options — admin just enables/disables and sets price
const SIZE_OPTIONS = ['Small', 'Medium', 'Large']

export default function FoodForm({ title, initialData, onSubmit, loading, error, onCancel, hideActions = false }) {
  const [form, setForm] = useState({ name:'', category:'Burgers', price:'', desc:'', tag:'', featured:false, rating:'4.5' })
  const [imgFile, setImgFile] = useState(null)
  const [imgPreview, setImgPreview] = useState('')

  // sizes state: { Small: {enabled, price}, Medium: {enabled, price}, Large: {enabled, price} }
  const [sizes, setSizes] = useState({
    Small:  { enabled: false, price: '' },
    Medium: { enabled: false, price: '' },
    Large:  { enabled: false, price: '' },
  })

  useEffect(() => {
    if (initialData) {
      setForm({
        name: initialData.name || '',
        category: initialData.category || 'Burgers',
        price: initialData.price || '',
        desc: initialData.desc || '',
        tag: initialData.tag || '',
        featured: initialData.featured || false,
        rating: initialData.rating || '4.5',
      })
      if (initialData.img) setImgPreview(
        initialData.img.startsWith('http') ? initialData.img : `http://localhost:5000${initialData.img}`
      )
      // Load existing sizes back into the toggle state
      if (initialData.sizes && initialData.sizes.length > 0) {
        const updated = { Small: { enabled: false, price: '' }, Medium: { enabled: false, price: '' }, Large: { enabled: false, price: '' } }
        initialData.sizes.forEach(s => {
          if (updated[s.label] !== undefined) {
            updated[s.label] = { enabled: true, price: String(s.price) }
          }
        })
        setSizes(updated)
      }
    }
  }, [initialData])

  const handleImg = (e) => {
    const file = e.target.files[0]
    if (!file) return
    setImgFile(file)
    setImgPreview(URL.createObjectURL(file))
  }

  const toggleSize = (label) => {
    setSizes(prev => ({
      ...prev,
      [label]: { ...prev[label], enabled: !prev[label].enabled }
    }))
  }

  const setSizePrice = (label, price) => {
    setSizes(prev => ({
      ...prev,
      [label]: { ...prev[label], price }
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Build sizes array from enabled sizes
    const sizesArray = SIZE_OPTIONS
      .filter(label => sizes[label].enabled && sizes[label].price)
      .map(label => ({ label, price: Number(sizes[label].price) }))

    const fd = new FormData()
    Object.entries(form).forEach(([k, v]) => fd.append(k, v))
    fd.append('sizes', JSON.stringify(sizesArray))
    if (imgFile) fd.append('img', imgFile)
    onSubmit(fd)
  }

  return (
    <div className="aff-container">
      {title && <h2 className="aff-title">{title}</h2>}
      {error && <div className="aff-error"><i className="fas fa-exclamation-circle"></i> {error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="aff-section">
          <h3 className="aff-section-title">Media</h3>
          <div className="aff-img-upload">
            <div className="aff-img-preview" onClick={() => document.getElementById('aff-img-input').click()}>
              {imgPreview
                ? <img src={imgPreview} alt="preview" onError={() => setImgPreview('')} />
                : <div className="aff-img-placeholder">
                    <div className="upload-icon"><i className="fas fa-cloud-upload-alt"></i></div>
                    <span>Drag and drop image here, or click to browse</span>
                  </div>
              }
              <div className="aff-img-overlay"><i className="fas fa-edit"></i> Replace Image</div>
            </div>
            <input id="aff-img-input" type="file" accept="image/*" onChange={handleImg} style={{display:'none'}} />
            <div className="aff-img-info">
              <p>Image requirements:</p>
              <ul>
                <li>Resolution: Min 600x600 px</li>
                <li>Format: JPG, PNG, WEBP</li>
                <li>Size: Max 5MB</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="aff-section">
          <h3 className="aff-section-title">General Information</h3>
          <div className="aff-grid">
            <div className="aff-group full">
              <label>Product Name</label>
              <div className="aff-input-wrapper">
                <i className="fas fa-utensils"></i>
                <input value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="e.g. Zinger Burger" required />
              </div>
            </div>
            
            <div className="aff-group">
              <label>Category</label>
              <div className="aff-input-wrapper">
                <i className="fas fa-th-large"></i>
                <select value={form.category} onChange={e => setForm({...form, category: e.target.value})}>
                  {CATS.map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
            </div>

            <div className="aff-group">
              <label>Base Price (Rs.) <span style={{fontSize:'11px',color:'#aaa'}}>— used if no sizes</span></label>
              <div className="aff-input-wrapper">
                <i className="fas fa-tag"></i>
                <input type="number" value={form.price} onChange={e => setForm({...form, price: e.target.value})} placeholder="500" required min="1" />
              </div>
            </div>

            <div className="aff-group">
              <label>Badge/Tag</label>
              <div className="aff-input-wrapper">
                <i className="fas fa-star"></i>
                <select value={form.tag} onChange={e => setForm({...form, tag: e.target.value})}>
                  {TAGS.map(t => <option key={t} value={t}>{t || 'No Tag'}</option>)}
                </select>
              </div>
            </div>

            <div className="aff-group">
              <label>Initial Rating</label>
              <div className="aff-input-wrapper">
                <i className="fas fa-chart-line"></i>
                <input type="number" value={form.rating} onChange={e => setForm({...form, rating: e.target.value})} min="1" max="5" step="0.1" />
              </div>
            </div>

            <div className="aff-group full">
              <label>Product Description</label>
              <div className="aff-input-wrapper textarea">
                <i className="fas fa-align-left"></i>
                <textarea value={form.desc} onChange={e => setForm({...form, desc: e.target.value})} placeholder="Write a short description about the food..." rows={4} />
              </div>
            </div>

            <div className="aff-group full">
              <div className="aff-toggle-card">
                <div className="toggle-info">
                  <h4>Featured Product</h4>
                  <p>Display this item in the prominent banner section</p>
                </div>
                <label className="aff-switch">
                  <input type="checkbox" checked={form.featured} onChange={e => setForm({...form, featured: e.target.checked})} />
                  <span className="slider round"></span>
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Sizes Section */}
        <div className="aff-section">
          <h3 className="aff-section-title">
            Sizes
            <span style={{fontSize:'12px',fontWeight:'400',color:'#aaa',textTransform:'none',letterSpacing:0}}>
              &nbsp;— enable sizes and set price for each
            </span>
          </h3>

          <div className="aff-sizes-grid">
            {SIZE_OPTIONS.map(label => (
              <div key={label} className={`aff-size-card ${sizes[label].enabled ? 'enabled' : ''}`}>
                <div className="aff-size-card-top">
                  <div className="aff-size-card-label">
                    <span className="aff-size-icon">
                      {label === 'Small' ? 'S' : label === 'Medium' ? 'M' : 'L'}
                    </span>
                    <span className="aff-size-name">{label}</span>
                  </div>
                  {/* Toggle switch */}
                  <label className="aff-switch">
                    <input
                      type="checkbox"
                      checked={sizes[label].enabled}
                      onChange={() => toggleSize(label)}
                    />
                    <span className="slider round"></span>
                  </label>
                </div>

                {sizes[label].enabled && (
                  <div className="aff-size-price-input">
                    <div className="aff-input-wrapper">
                      <i className="fas fa-tag"></i>
                      <input
                        type="number"
                        placeholder="Price (Rs.)"
                        value={sizes[label].price}
                        onChange={e => setSizePrice(label, e.target.value)}
                        min="1"
                        required
                      />
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {!hideActions && (
          <div className="aff-actions">
            <button type="button" className="aff-cancel" onClick={onCancel}>Discard Changes</button>
            <button type="submit" className="aff-save" disabled={loading}>
              {loading ? <><i className="fas fa-spinner fa-spin"></i> Saving...</> : <><i className="fas fa-save"></i> Save Product</>}
            </button>
          </div>
        )}
        <button id="food-form-submit" type="submit" style={{display:'none'}}></button>
      </form>
    </div>
  )
}
