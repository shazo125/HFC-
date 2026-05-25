import { useState } from 'react'
import axios from 'axios'
import './CartPage.css'

const BASE_URL = 'http://localhost:5000'

export default function CartPage({ cart, cartTotal, onRemove, onUpdateQty, onBack, showToast, clearCart }) {
  const [ordered, setOrdered] = useState(false)
  const [lastOrder, setLastOrder] = useState(null)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    customerName: '',
    customerPhone: '',
    address: '',
    notes: ''
  })

  const delivery = 50
  const grandTotal = cartTotal + delivery

  const handleOrder = async (e) => {
    e.preventDefault()
    if (cart.length === 0) return
    
    // Simple validation
    if (form.customerPhone.length < 10) {
      alert('Please enter a valid phone number')
      return
    }

    setLoading(true)
    try {
      const orderData = {
        customerName: form.customerName,
        customerPhone: form.customerPhone,
        address: form.address,
        notes: form.notes,
        items: cart.map(item => ({
          food: item._id || item.id,
          name: item.name + (item.selectedSize ? ` (${item.selectedSize})` : ''),
          price: item.price,
          qty: item.qty,
          img: item.img
        })),
        subtotal: cartTotal,
        delivery: delivery,
        total: grandTotal
      }

      const res = await axios.post(`${BASE_URL}/api/orders`, orderData)
      setLastOrder({ ...orderData, id: res.data._id || 'HFC-' + Date.now() })
      setOrdered(true)
      if (clearCart) clearCart()
    } catch (err) {
      alert('Failed to place order. Please try again.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const downloadReceipt = () => {
    if (!lastOrder) return

    const receiptContent = `
------------------------------------------
          HFC KITCHEN RECEIPT
------------------------------------------
Order ID: ${lastOrder.id}
Date: ${new Date().toLocaleString()}
Customer: ${lastOrder.customerName}
Phone: ${lastOrder.customerPhone}
Address: ${lastOrder.address}
------------------------------------------
ITEMS:
${lastOrder.items.map(item => `${item.name.padEnd(20)} x${item.qty}   Rs. ${item.price * item.qty}`).join('\n')}
------------------------------------------
Subtotal:      Rs. ${lastOrder.subtotal.toLocaleString()}
Delivery Fee:  Rs. ${lastOrder.delivery.toLocaleString()}
GRAND TOTAL:   Rs. ${lastOrder.total.toLocaleString()}
------------------------------------------
   Thank you for ordering from HFC!
------------------------------------------
    `
    const blob = new Blob([receiptContent], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `HFC_Receipt_${lastOrder.id}.txt`
    link.click()
    URL.revokeObjectURL(url)
  }

  if (ordered) {
    return (
      <div className="order-success">
        <div className="success-content">
          <div className="success-lottie">
            <div className="success-circle">
              <i className="fas fa-check"></i>
            </div>
          </div>
          <h2>Order Received!</h2>
          <p>Thank you for choosing HFC. Your food is being prepared and will arrive soon.</p>
          
          <div className="order-summary-card">
            <div className="summary-row">
              <span>Order ID</span>
              <span className="summary-val">#{lastOrder?.id?.slice(-6).toUpperCase()}</span>
            </div>
            <div className="summary-row">
              <span>Order Total</span>
              <span className="summary-val">Rs. {grandTotal.toLocaleString()}</span>
            </div>
            <div className="summary-row">
              <span>Delivery Time</span>
              <span className="summary-val">30-40 min</span>
            </div>
          </div>

          <div className="success-actions">
            <button className="download-receipt-btn" onClick={downloadReceipt}>
              <i className="fas fa-file-download"></i> Download Receipt
            </button>
            <button className="back-home-btn" onClick={() => { setOrdered(false); onBack(); }}>
              <i className="fas fa-home"></i> Back to Menu
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="cart-page">
      {/* Header */}
      <div className="cart-header">
        <button className="cart-back" onClick={onBack}>
          <i className="fas fa-arrow-left"></i>
        </button>
        <div className="cart-header-text">
          <h2 className="cart-title">My Cart</h2>
          <p className="cart-subtitle">{cart.length} items selected</p>
        </div>
        <button className="clear-cart-btn" onClick={clearCart} disabled={cart.length === 0}>
          <i className="fas fa-trash-alt"></i>
        </button>
      </div>

      <div className="cart-content">
        {cart.length === 0 ? (
          <div className="cart-empty">
            <div className="empty-illustration">
              <div className="empty-bag">
                <i className="fas fa-shopping-basket"></i>
              </div>
            </div>
            <h3>Your cart is empty</h3>
            <p>Hungry? Add some delicious items from our menu and we'll deliver them to your door!</p>
            <button className="browse-btn" onClick={onBack}>
              Explore Menu
            </button>
          </div>
        ) : (
          <>
            {/* Items List */}
            <div className="cart-items-section">
              <h3 className="section-label">Order Items</h3>
              <div className="cart-items">
                {cart.map((item, idx) => {
                  const id = item._id || item.id
                  const cartKey = `${id}-${item.selectedSize || 'default'}-${idx}`
                  return (
                    <div key={cartKey} className="cart-item">
                      <div className="cart-item-img">
                        <img 
                          src={item.img.startsWith('http') ? item.img : `${BASE_URL}${item.img}`} 
                          alt={item.name} 
                          onError={e => e.target.src = '/images/burger.jpg'}
                        />
                      </div>
                      <div className="cart-item-details">
                        <div className="cart-item-main">
                          <p className="cart-item-name">
                            {item.name}
                            {item.selectedSize && (
                              <span className="cart-item-size"> · {item.selectedSize}</span>
                            )}
                          </p>
                          <button className="item-remove-icon" onClick={() => onRemove(id, item.selectedSize || null)}>
                            <i className="fas fa-times"></i>
                          </button>
                        </div>
                        <p className="cart-item-price">Rs. {item.price.toLocaleString()}</p>
                        <div className="cart-item-footer">
                          <div className="cart-item-qty">
                            <button className="qty-ctrl" onClick={() => onUpdateQty(id, -1, item.selectedSize || null)}>
                              <i className="fas fa-minus"></i>
                            </button>
                            <span className="qty-num">{item.qty}</span>
                            <button className="qty-ctrl" onClick={() => onUpdateQty(id, 1, item.selectedSize || null)}>
                              <i className="fas fa-plus"></i>
                            </button>
                          </div>
                          <span className="cart-item-total">
                            Rs. {(item.price * item.qty).toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Checkout Form */}
            <div className="checkout-section">
              <h3 className="section-label">Delivery Information</h3>
              <form onSubmit={handleOrder} className="checkout-form">
                <div className="form-card">
                  <div className="input-group">
                    <div className="input-icon"><i className="fas fa-user"></i></div>
                    <input 
                      type="text" 
                      required 
                      placeholder="Full Name"
                      value={form.customerName}
                      onChange={e => setForm({...form, customerName: e.target.value})}
                    />
                  </div>
                  <div className="input-group">
                    <div className="input-icon"><i className="fas fa-phone-alt"></i></div>
                    <input 
                      type="tel" 
                      required 
                      placeholder="Phone Number (03xx-xxxxxxx)"
                      value={form.customerPhone}
                      onChange={e => setForm({...form, customerPhone: e.target.value})}
                    />
                  </div>
                  <div className="input-group">
                    <div className="input-icon"><i className="fas fa-map-marker-alt"></i></div>
                    <textarea 
                      required 
                      placeholder="Full Delivery Address"
                      rows={2}
                      value={form.address}
                      onChange={e => setForm({...form, address: e.target.value})}
                    ></textarea>
                  </div>
                  <div className="input-group">
                    <div className="input-icon"><i className="fas fa-sticky-note"></i></div>
                    <input 
                      type="text" 
                      placeholder="Order Notes (Optional)"
                      value={form.notes}
                      onChange={e => setForm({...form, notes: e.target.value})}
                    />
                  </div>
                </div>

                {/* Summary Card */}
                <div className="bill-card">
                  <div className="bill-row">
                    <span>Subtotal</span>
                    <span>Rs. {cartTotal.toLocaleString()}</span>
                  </div>
                  <div className="bill-row">
                    <span>Delivery Fee</span>
                    <span className="free-text">Rs. {delivery}</span>
                  </div>
                  <div className="bill-divider"></div>
                  <div className="bill-row total">
                    <span>Total Amount</span>
                    <span className="grand-total">Rs. {grandTotal.toLocaleString()}</span>
                  </div>
                </div>

                <button type="submit" className="place-order-btn" disabled={loading}>
                  {loading ? (
                    <><i className="fas fa-spinner fa-spin"></i> Processing...</>
                  ) : (
                    <>Confirm Order • Rs. {grandTotal.toLocaleString()}</>
                  )}
                </button>
              </form>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
