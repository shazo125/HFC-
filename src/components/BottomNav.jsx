import './BottomNav.css'

const navItems = [
  { id: 'home',    label: 'Home',    icon: 'fas fa-home' },
  { id: 'foods',   label: 'Foods',   icon: 'fas fa-utensils' },
  { id: 'visit',   label: 'Visit',   icon: 'fas fa-map-marker-alt' },
  { id: 'contact', label: 'Contact', icon: 'fas fa-phone' },
]

export default function BottomNav({ activePage, setActivePage }) {
  return (
    <nav className="bottom-nav">
      {navItems.map(item => (
        <button
          key={item.id}
          className={`nav-item ${activePage === item.id ? 'active' : ''}`}
          onClick={() => setActivePage(item.id)}
        >
          <div className={`nav-icon-wrap ${activePage === item.id ? 'active' : ''}`}>
            <i className={item.icon}></i>
          </div>
          <span>{item.label}</span>
        </button>
      ))}
    </nav>
  )
}
