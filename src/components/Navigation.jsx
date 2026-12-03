import { NavLink, Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { LogOut } from 'lucide-react'

function Navigation() {
  const { isAuthenticated, user, logout } = useAuth()
  const navigate = useNavigate()

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Inspiration', path: '/inspiration' },
  ]

  if (isAuthenticated) {
    navLinks.push(
      { name: 'Room Designer', path: '/room-designer' },
      { name: 'My Projects', path: '/projects' },
    )
  }

  function handleLogout() {
    logout()
    navigate('/', { replace: true })
  }

  return (
    <nav className="navigation">
      {navLinks.map((link) => (
        <NavLink
          key={link.path}
          to={link.path}
          end={link.path === '/'}
          className={({ isActive }) =>
            isActive ? 'nav-link active' : 'nav-link'
          }
        >
          {link.name}
        </NavLink>
      ))}

      {isAuthenticated ? (
        <>
          <span className="nav-link">
            Welcome, {user.username}
          </span>

          <button
            type="button"
            className="nav-link logout-button"
            onClick={handleLogout}
            aria-label="Log out"
            title="Log out"
          >
            <LogOut size={16} />
          </button>
        </>
      ) : (
        <>
          <Link to="/login" className="nav-link">
            Sign In
          </Link>

          <Link to="/register" className="nav-link">
            Register
          </Link>
        </>
      )}
    </nav>
  )
}

export default Navigation
