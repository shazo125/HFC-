import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell, PieChart, Pie, Legend, ComposedChart, Line } from 'recharts'
import api from '../api/axios'
import './Dashboard.css'

const SC = { 
  pending: '#F59E0B', 
  confirmed: '#3B82F6', 
  preparing: '#8B5CF6', 
  delivered: '#10B981', 
  cancelled: '#EF4444' 
}

const COLORS = ['#F5A623', '#10B981', '#3B82F6', '#8B5CF6', '#EF4444', '#EC4899']

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="custom-chart-tooltip">
        <p className="tooltip-label">{label}</p>
        <div className="tooltip-divider"></div>
        {payload.map((entry, index) => (
          <div key={index} className="tooltip-item" style={{ color: entry.color }}>
            <span className="dot" style={{ backgroundColor: entry.color }}></span>
            <span className="name">{entry.name}:</span>
            <span className="value">{entry.name === 'Revenue' ? `Rs. ${entry.value.toLocaleString()}` : entry.value}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export default function Dashboard() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    api.get('/admin/dashboard')
      .then(r => setData(r.data))
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  if (loading) return (
    <div className="adash-loading">
      <div className="adash-loader"></div>
      <p>Building your dashboard...</p>
    </div>
  )

  const stats = [
    { label: 'Revenue', value: `Rs. ${(data?.revenue || 0).toLocaleString()}`, icon: 'fas fa-wallet', color: '#10B981', trend: '+12.5%', sub: 'Total earnings' },
    { label: 'Orders', value: data?.totalOrders || 0, icon: 'fas fa-shopping-bag', color: '#3B82F6', trend: '+8.2%', sub: 'Lifetime orders' },
    { label: 'Customers', value: data?.totalCustomers || 0, icon: 'fas fa-users', color: '#8B5CF6', trend: '+5.4%', sub: 'Unique clients' },
    { label: 'Avg Order', value: `Rs. ${data?.totalOrders ? Math.round(data.revenue / data.totalOrders) : 0}`, icon: 'fas fa-chart-pie', color: '#F5A623', trend: '+2.1%', sub: 'Per transaction' },
  ]

  // Prepare chart data
  const chartData = data?.salesHistory?.length > 0 ? data.salesHistory.map(s => ({
    name: new Date(s._id).toLocaleDateString('en-US', { weekday: 'short' }),
    Revenue: s.total,
    Orders: s.count
  })) : [
    { name: 'Mon', Revenue: 4500, Orders: 12 },
    { name: 'Tue', Revenue: 5200, Orders: 15 },
    { name: 'Wed', Revenue: 3800, Orders: 9 },
    { name: 'Thu', Revenue: 6500, Orders: 18 },
    { name: 'Fri', Revenue: 4800, Orders: 14 },
    { name: 'Sat', Revenue: 7200, Orders: 22 },
    { name: 'Sun', Revenue: 6100, Orders: 19 },
  ]

  const categoryData = data?.topCategories?.length > 0 ? data.topCategories.map(c => ({
    name: c._id,
    value: c.count
  })) : [
    { name: 'Burgers', value: 45 },
    { name: 'Pizza', value: 32 },
    { name: 'Sides', value: 18 },
    { name: 'Drinks', value: 25 },
  ]

  const totalWeeklyRevenue = chartData.reduce((sum, item) => sum + item.Revenue, 0)
  const totalWeeklyOrders = chartData.reduce((sum, item) => sum + item.Orders, 0)

  return (
    <div className="adashboard">
      {/* Header Section */}
      <div className="adash-header">
        <div>
          <h1 className="adash-title">Dashboard Overview</h1>
          <p className="adash-subtitle">Welcome back! Here's what's happening today.</p>
        </div>
        <div className="adash-actions">
          <button className="adash-btn-secondary"><i className="fas fa-download"></i> Export</button>
          <button className="adash-btn-primary" onClick={() => navigate('/admin/foods')}><i className="fas fa-plus"></i> Add Product</button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="adash-stats">
        {stats.map((s, i) => (
          <div key={i} className="adash-stat-card">
            <div className="adash-stat-top">
              <div className="adash-stat-icon" style={{ backgroundColor: s.color + '20', color: s.color }}>
                <i className={s.icon}></i>
              </div>
              <span className="adash-stat-trend" style={{ color: s.trend.startsWith('+') ? '#10B981' : '#EF4444' }}>
                {s.trend} <i className={`fas fa-caret-${s.trend.startsWith('+') ? 'up' : 'down'}`}></i>
              </span>
            </div>
            <div className="adash-stat-info">
              <h2 className="adash-stat-value">{s.value}</h2>
              <p className="adash-stat-label">{s.label}</p>
              <p className="adash-stat-sub">{s.sub}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="adash-charts-grid">
        <div className="adash-card chart-main enhanced-chart">
          <div className="adash-card-hdr chart-hdr-premium">
            <div className="hdr-info">
              <div className="hdr-top">
                <h3>Sales Performance</h3>
                <div className="hdr-period-toggle">
                  <button className="period-btn active">7D</button>
                  <button className="period-btn">1M</button>
                  <button className="period-btn">1Y</button>
                </div>
              </div>
              <div className="hdr-stats-row">
                <div className="hdr-stat">
                  <span className="stat-dot revenue"></span>
                  <span className="stat-label">Total Revenue:</span>
                  <span className="stat-val">Rs. {totalWeeklyRevenue.toLocaleString()}</span>
                  <span className="stat-trend positive"><i className="fas fa-arrow-up"></i> 12%</span>
                </div>
                <div className="hdr-stat">
                  <span className="stat-dot orders"></span>
                  <span className="stat-label">Total Orders:</span>
                  <span className="stat-val">{totalWeeklyOrders}</span>
                  <span className="stat-trend positive"><i className="fas fa-arrow-up"></i> 8%</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="adash-chart-container">
            <ResponsiveContainer width="100%" height={380}>
              <ComposedChart data={chartData} margin={{ top: 20, right: 10, left: -10, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRevPremium" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#F5A623" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#F5A623" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="#E2E8F0" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: '#94A3B8', fontSize: 12, fontWeight: 600}} 
                  dy={15} 
                />
                <YAxis 
                  yId="left"
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: '#94A3B8', fontSize: 12, fontWeight: 600}} 
                  tickFormatter={v => `Rs.${v >= 1000 ? v/1000 + 'k' : v}`} 
                />
                <YAxis 
                  yId="right"
                  orientation="right"
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: '#94A3B8', fontSize: 12, fontWeight: 600}} 
                />
                <Tooltip 
                  content={<CustomTooltip />} 
                  cursor={{fill: 'rgba(226, 232, 240, 0.4)', radius: 10}}
                />
                
                {/* Orders as Bars */}
                <Bar 
                  yId="right"
                  name="Orders"
                  dataKey="Orders" 
                  barSize={35} 
                  radius={[6, 6, 0, 0]}
                  fill="#3B82F6"
                  opacity={0.8}
                  animationDuration={1500}
                >
                  {chartData.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={entry.Orders > 15 ? '#3B82F6' : '#94A3B8'} 
                      fillOpacity={0.6}
                    />
                  ))}
                </Bar>

                {/* Revenue as Area with Line */}
                <Area 
                  yId="left"
                  name="Revenue"
                  type="monotone" 
                  dataKey="Revenue" 
                  stroke="#F5A623" 
                  strokeWidth={4} 
                  fillOpacity={1} 
                  fill="url(#colorRevPremium)" 
                  animationDuration={2000}
                />
                
                {/* Decorative Line on top of Area */}
                <Line
                  yId="left"
                  type="monotone"
                  dataKey="Revenue"
                  stroke="#F5A623"
                  strokeWidth={0}
                  dot={{ r: 4, fill: '#F5A623', strokeWidth: 2, stroke: '#fff' }}
                  activeDot={{ r: 6, strokeWidth: 0 }}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="adash-card enhanced-chart">
          <div className="adash-card-hdr">
            <div className="hdr-info">
              <h3>Popular Categories</h3>
              <p>Distribution by sales volume</p>
            </div>
          </div>
          <div className="adash-chart-container pie-center">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={8}
                  dataKey="value"
                  animationDuration={1500}
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="none" />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
                <Legend verticalAlign="bottom" iconType="circle" wrapperStyle={{ fontSize: '12px', fontWeight: 600 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Bottom Grid */}
      <div className="adash-grid">
        {/* Recent Orders */}
        <div className="adash-card">
          <div className="adash-card-hdr">
            <h3>Recent Activity</h3>
            <button className="adash-view-all" onClick={() => navigate('/admin/orders')}>View All</button>
          </div>
          <div className="adash-list">
            {!data?.recentOrders?.length ? (
              <div className="adash-empty">
                <div className="adash-empty-icon"><i className="fas fa-receipt"></i></div>
                <p>No recent orders found</p>
              </div>
            ) : (
              data.recentOrders.map(o => (
                <div key={o._id} className="adash-item-row">
                  <div className="adash-item-left">
                    <div className="adash-item-avatar" style={{ backgroundColor: SC[o.status] + '15', color: SC[o.status] }}>
                      <i className="fas fa-shopping-cart"></i>
                    </div>
                    <div>
                      <p className="adash-item-title">{o.customerName}</p>
                      <p className="adash-item-meta">{o.items?.length} items • {new Date(o.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
                    </div>
                  </div>
                  <div className="adash-item-right">
                    <span className="adash-badge" style={{ backgroundColor: SC[o.status] + '15', color: SC[o.status] }}>{o.status}</span>
                    <p className="adash-item-price">Rs. {o.total?.toLocaleString()}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Top Products */}
        <div className="adash-card">
          <div className="adash-card-hdr">
            <h3>Popular Dishes</h3>
            <button className="adash-view-all" onClick={() => navigate('/admin/foods')}>Manage</button>
          </div>
          <div className="adash-list">
            {!data?.topFoods?.length ? (
              <div className="adash-empty">
                <div className="adash-empty-icon"><i className="fas fa-utensils"></i></div>
                <p>No sales data yet</p>
              </div>
            ) : (
              data.topFoods.map((f, i) => (
                <div key={i} className="adash-item-row">
                  <div className="adash-item-left">
                    <div className="adash-item-img">
                      <img src={`http://localhost:5000${f.img}`} alt={f._id} onError={e => e.target.src = '/images/burger.jpg'} />
                    </div>
                    <div>
                      <p className="adash-item-title">{f._id}</p>
                      <p className="adash-item-meta">{f.count} orders</p>
                    </div>
                  </div>
                  <div className="adash-item-right">
                    <div className="adash-rank">#{i+1}</div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
