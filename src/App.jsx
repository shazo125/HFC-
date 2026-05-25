import { useState, useEffect } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Header from './components/Header'
import DeliveryBar from './components/DeliveryBar'
import SearchBar from './components/SearchBar'
import BannerSlider from './components/BannerSlider'
import Categories from './components/Categories'
import FeaturedFood from './components/FeaturedFood'
import PopularNearYou from './components/PopularNearYou'
import BottomNav from './components/BottomNav'
import Toast from './components/Toast'
import FoodsPage from './pages/FoodsPage'
import ContactPage from './pages/ContactPage'
import VisitUsPage from './pages/VisitUsPage'
import CartPage from './pages/CartPage'
import FoodDetailPage from './pages/FoodDetailPage'
import AdminApp from './admin/AdminApp'
import './App.css'

// ---- Customer App ----
function CustomerApp() {
  const [activePage, setActivePage] = useState('home')
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('hfc_cart')
    return saved ? JSON.parse(saved) : []
  })
  const [toast, setToast] = useState({ show: false, msg: '' })
  const [selectedFood, setSelectedFood] = useState(null)
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')

  useEffect(() => {
    localStorage.setItem('hfc_cart', JSON.stringify(cart))
  }, [cart])

  const showToast = (msg) => {
    setToast({ show: true, msg })
    setTimeout(() => setToast({ show: false, msg: '' }), 2200)
  }

  const addToCart = (item) => {
    setCart(prev => {
      const id = item._id || item.id
      // Same food + same size = same cart item
      const existing = prev.find(c => (c._id || c.id) === id && c.selectedSize === (item.selectedSize || null))
      if (existing) return prev.map(c =>
        (c._id || c.id) === id && c.selectedSize === (item.selectedSize || null)
          ? { ...c, qty: c.qty + (item.qty || 1) }
          : c
      )
      return [...prev, { ...item, qty: item.qty || 1 }]
    })
    showToast(`${item.name}${item.selectedSize ? ` (${item.selectedSize})` : ''} added to cart 🛒`)
  }

  const removeFromCart = (id, selectedSize) => setCart(prev =>
    prev.filter(c => !((c._id || c.id) === id && c.selectedSize === selectedSize))
  )
  const updateQty = (id, delta, selectedSize) => setCart(prev =>
    prev.map(c => (c._id || c.id) === id && c.selectedSize === selectedSize
      ? { ...c, qty: Math.max(1, c.qty + delta) }
      : c
    )
  )
  const clearCart = () => setCart([])
  const openDetail = (food) => { setSelectedFood(food); setActivePage('detail') }

  const cartCount = cart.reduce((sum, c) => sum + c.qty, 0)
  const cartTotal = cart.reduce((sum, c) => sum + c.price * c.qty, 0)

  return (
    <div className="app-wrapper">
      {activePage !== 'detail' && <Header cartCount={cartCount} onCartClick={() => setActivePage('cart')} />}
      {activePage === 'home' && <DeliveryBar />}

      <main className="main-content">
        {activePage === 'home' && (
          <>
            <SearchBar search={search} setSearch={setSearch} activeCategory={activeCategory} setActiveCategory={setActiveCategory} />
            <BannerSlider />
            <Categories activeCategory={activeCategory} setActiveCategory={setActiveCategory} />
            <FeaturedFood onAddToCart={addToCart} onItemClick={openDetail} search={search} activeCategory={activeCategory} />
            <PopularNearYou onAddToCart={addToCart} onItemClick={openDetail} search={search} activeCategory={activeCategory} />
            <div style={{ height: 20 }} />
          </>
        )}
        {activePage === 'foods'   && <FoodsPage onAddToCart={addToCart} onItemClick={openDetail} />}
        {activePage === 'contact' && <ContactPage showToast={showToast} />}
        {activePage === 'visit'   && <VisitUsPage />}
        {activePage === 'cart'    && <CartPage cart={cart} cartTotal={cartTotal} onRemove={removeFromCart} onUpdateQty={updateQty} onBack={() => setActivePage('home')} showToast={showToast} clearCart={clearCart} />}
        {activePage === 'detail'  && selectedFood && <FoodDetailPage food={selectedFood} onAddToCart={addToCart} onBack={() => setActivePage('home')} showToast={showToast} />}
      </main>

      {activePage !== 'cart' && activePage !== 'detail' && (
        <BottomNav activePage={activePage} setActivePage={setActivePage} />
      )}
      <Toast show={toast.show} msg={toast.msg} />
    </div>
  )
}

// ---- Root App with Router ----
export default function App() {
  return (
    <Routes>
      {/* Admin routes */}
      <Route path="/admin/*" element={<AdminApp />} />
      {/* Customer app */}
      <Route path="/*" element={<CustomerApp />} />
    </Routes>
  )
}
