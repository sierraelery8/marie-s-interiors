import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import Navigation from './Navigation'
import './Header.css'

function Header() {
  const { isAuthenticated } = useAuth()

  return (
    <header className="site-header">
      <Link to="/" className="brand">
        <span className="brand-name">MARIE S.</span>
        <span className="brand-subtitle">INTERIORS</span>
      </Link>

      <Navigation />

      <Link
        to={isAuthenticated ? '/room-designer' : '/register'}
        className="consultation-button"
      >
        {isAuthenticated ? 'Book a Consultation' : 'Get Started'}
      </Link>
    </header>
  )
}

export default Header
