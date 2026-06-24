// import React, { useContext } from 'react'
// import logo  from './assets/logo.png'
// import { FaPowerOff } from "react-icons/fa6";
// import { Navigate, useNavigate } from 'react-router-dom';
// import { loginContext } from './context/ContextShare';

// function Header() {
// const {setLoginResponse}= useContext(loginContext)

// const navigate=useNavigate()

//   const logoutButton = ()=>{
//     sessionStorage.removeItem("existingUser")
//     sessionStorage.removeItem("token")
    
//     setLoginResponse(false)

//     navigate("/")
//   }

//   return (
//     <>
//     <nav className='navbar bg-light'>
//         <div>
// <img className='ms-4' style={{width:'100px'}} src={logo} alt="" />
// <h1>BLOG APP</h1>

//         </div>


//         <div>
//             <button  onClick={logoutButton} style={{marginRight:'100px'}} className='btn btn-danger  '><FaPowerOff />Logout</button>
//         </div>
//     </nav>
    
//     </>
//   )
// }

// export default Header














import React, { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FaPowerOff, FaUser, FaBlog, FaBars, FaTimes, FaHome, FaBook, FaEnvelope } from 'react-icons/fa'
import { loginContext } from './context/ContextShare'  // ✅ Fixed: ./context instead of ../context
import logo from './assets/logo.png'  // ✅ Fixed: ./assets instead of ./assets
import './Header.css'

function Header() {
  const { setLoginResponse } = useContext(loginContext)
  const navigate = useNavigate()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const logoutButton = () => {
    sessionStorage.removeItem("existingUser")
    sessionStorage.removeItem("token")
    setLoginResponse(false)
    navigate("/")
  }

  // Get user info from session
  const getUserInfo = () => {
    const user = JSON.parse(sessionStorage.getItem("existingUser"))
    return user?.username || "User"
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
                e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='50' height='50'%3E%3Crect width='50' height='50' rx='12' fill='%23f59e0b'/%3E%3Ctext x='25' y='35' font-size='24' text-anchor='middle' fill='%231a0a0a' font-weight='bold'%3EB%3C/text%3E%3C/svg%3E"
              }}
            />
            <span className="logo-text">
              BLOG<span className="logo-highlight">HOUSE</span>
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="header-nav desktop-nav">
          <Link to="/" className="nav-link">
            <FaHome className="nav-icon" />
            Home
          </Link>
          <Link to="/blog" className="nav-link">
            <FaBlog className="nav-icon" />
            Blogs
          </Link>
          <Link to="/contact" className="nav-link">
            <FaEnvelope className="nav-icon" />
            Contact
          </Link>
        </div>

        {/* Right Section */}
        <div className="header-right">
          <div className="user-info">
            <div className="user-avatar">
              <FaUser className="avatar-icon" />
            </div>
            <span className="username">{getUserInfo()}</span>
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
              <FaUser className="avatar-icon" />
            </div>
            <div className="mobile-user-details">
              <span className="mobile-username">{getUserInfo()}</span>
              <span className="mobile-user-role">Blogger</span>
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
            <Link to="/contact" className="mobile-nav-link" onClick={closeMobileMenu}>
              <FaEnvelope className="mobile-nav-icon" />
              Contact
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