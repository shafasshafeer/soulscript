import React, { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FaPowerOff, FaUser, FaBlog, FaBars, FaTimes, FaHome, FaBook, FaEnvelope, FaPenFancy } from 'react-icons/fa'
import { loginContext } from './context/ContextShare'
import logo from './assets/logo.png'
import './Header.css'

function Header() {
  const { setLoginResponse } = useContext(loginContext)
  const navigate = useNavigate()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  // ✅ FIXED: Get user info from session with error handling - handles "undefined" string
  const getUserInfo = () => {
    try {
      const userData = sessionStorage.getItem("existingUser")
      // Check for null, undefined, or the string "undefined"
      if (!userData || userData === 'undefined' || userData === 'null') {
        return "User"
      }
      const user = JSON.parse(userData)
      return user?.username || "User"
    } catch (error) {
      console.error('Error parsing user data:', error)
      return "User"
    }
  }

  // ✅ Store user info to avoid calling function multiple times
  const userInfo = getUserInfo()
  const userInitial = userInfo.charAt(0).toUpperCase()

  const logoutButton = () => {
    sessionStorage.removeItem("existingUser")
    sessionStorage.removeItem("token")
    setLoginResponse(false)
    navigate("/")
  }

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false)
  }

  return (
    <header className="premium-header">
      <div className="header-container">
        {/* Logo Section */}
        <Link to="/" className="header-logo" onClick={closeMobileMenu}>
          <div className="logo-wrapper">
            <img 
              className="logo-image" 
              src={logo} 
              alt="Blog App" 
              onError={(e) => {
                e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='50' height='50'%3E%3Crect width='50' height='50' rx='12' fill='%23667eea'/%3E%3Ctext x='25' y='35' font-size='24' text-anchor='middle' fill='white' font-weight='bold'%3EB%3C/text%3E%3C/svg%3E"
              }}
            />
            <span className="logo-text">
              Soul<span className="logo-highlight">Script</span>
            </span>
            <span className="logo-badge">✧</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="header-nav desktop-nav">
          <Link to="/" className="nav-link">
            <FaHome className="nav-icon" />
            <span>Home</span>
          </Link>
          <Link to="/blog" className="nav-link">
            <FaBlog className="nav-icon" />
            <span>Blogs</span>
          </Link>
          <Link to="/testimonial" className="nav-link">
            <FaPenFancy className="nav-icon" />
            <span>Testimonials</span>
          </Link>
        </div>

        {/* Right Section */}
        <div className="header-right">
          <div className="user-info">
            <div className="user-avatar">
              <span className="avatar-initials">{userInitial}</span>
            </div>
            <span className="username">{userInfo}</span>
          </div>

          <button className="logout-btn" onClick={logoutButton}>
            <FaPowerOff className="logout-icon" />
            <span>Logout</span>
          </button>

          {/* Mobile Menu Toggle */}
          <button className="mobile-toggle" onClick={toggleMobileMenu}>
            {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className={`mobile-nav ${isMobileMenuOpen ? 'open' : ''}`}>
        <div className="mobile-nav-content">
          <div className="mobile-user-info">
            <div className="mobile-user-avatar">
              <span className="avatar-initials-large">{userInitial}</span>
            </div>
            <div className="mobile-user-details">
              <span className="mobile-username">{userInfo}</span>
              <span className="mobile-user-role">✧ Blogger</span>
            </div>
          </div>

          <nav className="mobile-nav-links">
            <Link to="/" className="mobile-nav-link" onClick={closeMobileMenu}>
              <FaHome className="mobile-nav-icon" />
              Home
            </Link>
            <Link to="/blog" className="mobile-nav-link" onClick={closeMobileMenu}>
              <FaBlog className="mobile-nav-icon" />
              Blogs
            </Link>
            <Link to="/testimonial" className="mobile-nav-link" onClick={closeMobileMenu}>
              <FaPenFancy className="mobile-nav-icon" />
              Testimonials
            </Link>
            <button className="mobile-logout-btn" onClick={logoutButton}>
              <FaPowerOff className="mobile-nav-icon" />
              Logout
            </button>
          </nav>
        </div>
      </div>
    </header>
  )
}

export default Header