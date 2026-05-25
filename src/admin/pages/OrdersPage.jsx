import { useState, useEffect } from 'react'
import api from '../api/axios'
import './OrdersPage.css'

const STATUSES = ['pending','confirmed','preparing','delivered','cancelled']
const SC = { pending:'#F59E0B', confirmed:'#3B82F6', preparing:'#8B5CF6', delivered:'#10B981', cancelled:'#EF4444' }

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')
  const [expanded, setExpanded] = useState(null)

  useEffect(() => {
    api.get('/orders').then(r => setOrders(r.data)).catch(console.error).finally(() => setLoading(false))
  }, [])

  const updateStatus = async (id, status) => {
    try {
      const { data } = await api.patch(`/orders/${id}/status`, { status })
      setOrders(prev => prev.map(o => o._id === id ? data : o))
    } catch { alert('Failed') }
  }

  const filtered = filter === 'all' ? orders : orders.filter(o => o.status === filter)

  return (
    <div className="aord">
      <div className="aord-filters">
        <button className={`aord-tab ${filter==='all'?'active':''}`} onClick={() => setFilter('all')}>
          All <span className="aord-count">{orders.length}</span>
        </button>
        {STATUSES.map(s => (
          <button key={s} className={`aord-tab ${filter===s?'active':''}`} onClick={() => setFilter(s)}
            style={filter===s?{borderColor:SC[s],color:SC[s],background:SC[s]+'15'}:{}}>
            {s} <span className="aord-count">{orders.filter(o=>o.status===s).length}</span>
          </button>
        ))}
      </div>

      {loading ? (
        <div className="aord-loading"><i className="fas fa-spinner fa-spin"></i> Loading orders...</div>
      ) : filtered.length === 0 ? (
        <div className="aord-empty"><i className="fas fa-receipt"></i><p>No orders found</p></div>
      ) : (
        <div className="aord-list">
          {filtered.map(order => (
            <div key={order._id} className="aord-card">
              <div className="aord-card-hdr" onClick={() => setExpanded(expanded===order._id ? null : order._id)}>
                <div className="aord-card-left">
                  <div className="aord-icon"><i className="fas fa-receipt"></i></div>
                  <div>
                    <p className="aord-customer">{order.customerName}</p>
                    <p className="aord-meta">{order.customerPhone} • {order.items?.length} items • {new Date(order.createdAt).toLocaleString()}</p>
                  </div>
                </div>
                <div className="aord-card-right">
                  <span className="aord-total">Rs. {order.total?.toLocaleString()}</span>
                  <span className="aord-status" style={{background:SC[order.status]+'20',color:SC[order.status]}}>{order.status}</span>
                  <i className={`fas fa-chevron-${expanded===order._id?'up':'down'}`} style={{color:'#9CA3AF',fontSize:12}}></i>
                </div>
              </div>

              {expanded === order._id && (
                <div className="aord-body">
                  <div className="aord-items">
                    {order.items?.map((item, i) => (
                      <div key={i} className="aord-item-row">
                        <div className="aord-item-img">
                          <img src={`http://localhost:5000${item.img}`} alt={item.name} onError={e=>e.target.style.display='none'} />
                        </div>
                        <span className="aord-item-name">{item.name}</span>
                        <span className="aord-item-qty">x{item.qty}</span>
                        <span className="aord-item-price">Rs. {(item.price*item.qty).toLocaleString()}</span>
                      </div>
                    ))}
                  </div>

                  <div className="aord-summary">
                    <div className="aord-sum-row"><span>Subtotal</span><span>Rs. {order.subtotal?.toLocaleString()}</span></div>
                    <div className="aord-sum-row"><span>Delivery</span><span>Rs. {order.delivery}</span></div>
                    <div className="aord-sum-row total"><span>Total</span><span>Rs. {order.total?.toLocaleString()}</span></div>
                  </div>

                  <div className="aord-address"><i className="fas fa-map-marker-alt"></i><span>{order.address}</span></div>

                  <div className="aord-status-update">
                    <span>Update Status:</span>
                    <div className="aord-status-btns">
                      {STATUSES.map(s => (
                        <button key={s} className={`aord-status-btn ${order.status===s?'active':''}`}
                          style={order.status===s?{background:SC[s],color:'#fff',borderColor:SC[s]}:{}}
                          onClick={() => updateStatus(order._id, s)}>{s}</button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
