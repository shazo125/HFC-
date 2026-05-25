import './Toast.css'

export default function Toast({ show, msg }) {
  return (
    <div className={`toast ${show ? 'show' : ''}`}>
      {msg}
    </div>
  )
}
