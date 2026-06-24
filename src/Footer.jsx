// import React from 'react'
// import logo from '../src/assets/logo.png'
// function Footer() {
//   return (
//     <>
    
    

// <footer className='container bg-light mt-5'>

// <div className='row'>


// <div style={{textAlign:'center'}} className="col-lg-4 ">

//     <img style={{width:'100px'}} src={logo} alt="" />
//     <h1>My Blogs</h1>
//     <p>sharing ideas and stories to around the world</p>
// </div>
// <div style={{display:'flex', flexDirection:'column',gap:'20px', textAlign:'center'}} className="col-lg-4 mt-5"> 

//     <a href=""> <i className="fa-solid fa-house"></i>home</a>
//     <a href=""><i className="fa-solid fa-address-book"></i> contact</a>
//     <a href=""><i className="fa-solid fa-address-card"></i>about</a>
//     <a href=""><i className="fa-solid fa-blog"></i>blogs</a>
// </div>
// <div  style={{display:'flex', flexDirection:'column', gap:'20px', textAlign:'center'}} className="col-lg-4 mt-5">

// <a href=""><i className="fa-brands fa-twitter"></i>twitter</a>
// <a href=""><i className="fa-brands fa-whatsapp"></i>whatsapp</a>
// <a href=""><i className="fa-brands fa-facebook"></i>facebook</a>
// <a href=""><i className="fa-brands fa-instagram"></i>instagram</a>

// </div>
// <div className="col-lg-4"></div>



//     <hr className="border-secondary" />

//         <div className="text-center">
//           <small>© {new Date().getFullYear()} MyBlog. All rights reserved.</small>
//         </div>
// </div>

// </footer>

    
    
//     </>
//   )
// }

// export default Footer



import React from 'react'
// import logo from '../src/assets/logo.png'
// import logo from '../assets/logo.png'
import logo from '../src/assets/logo.png'
import { Link } from 'react-router-dom'
import { 
  FaHome, FaAddressBook, FaAddressCard, FaBlog, 
  FaTwitter, FaWhatsapp, FaFacebook, FaInstagram,
  FaArrowRight, FaHeart, FaMapMarkerAlt, FaPhone, FaEnvelope 
} from 'react-icons/fa'
import './Footer.css'

function Footer() {
  const currentYear = new Date().getFullYear()

  // Generate a simple SVG logo if image fails
  const getLogoFallback = () => {
    return `data:image/svg+xml,${encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100">
        <defs>
          <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:#f59e0b;stop-opacity:1" />
            <stop offset="100%" style="stop-color:#fb923c;stop-opacity:1" />
          </linearGradient>
        </defs>
        <rect width="100" height="100" rx="20" fill="url(#logoGrad)"/>
        <text x="50" y="65" font-family="Arial" font-size="40" font-weight="bold" text-anchor="middle" fill="#1a0a0a">MB</text>
      </svg>
    `)}`
  }

  return (


    
    <footer className="premium-footer">
      <div className="footer-container">
        {/* Main Footer Content */}
        <div className="footer-grid">
          {/* Brand Section */}
          <div className="footer-brand">
            <div className="brand-wrapper">
              {/* <img 
                className="footer-logo" 
                src={getLogoFallback()}
                alt="My Blogs" 
                onError={(e) => {
                  e.target.onerror = null
                  e.target.src = getLogoFallback()
                }}
              /> */}
              <img 
  className="footer-logo" 
  src={logo}
  alt="My Blogs" 
  onError={(e) => {
    e.target.onerror = null
    e.target.src = getLogoFallback()
  }}
/>
              <h2 className="brand-name">
                BLOG<span className="brand-highlight">HOUSE</span>
              </h2>
            </div>
            <p className="brand-tagline">
              Sharing ideas and stories to inspire the world
            </p>
            <div className="brand-social">
              <a href="#" className="social-link" aria-label="Twitter">
                <FaTwitter />
              </a>
              <a href="#" className="social-link" aria-label="WhatsApp">
                <FaWhatsapp />
              </a>
              <a href="#" className="social-link" aria-label="Facebook">
                <FaFacebook />
              </a>
              <a href="#" className="social-link" aria-label="Instagram">
                <FaInstagram />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-links">
            <h3 className="links-title">Quick Links</h3>
            <ul className="links-list">
              <li>
                <Link to="/">
                  <FaHome className="link-icon" />
                  Home
                </Link>
              </li>
              <li>
                <Link to="/contact">
                  <FaAddressBook className="link-icon" />
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/about">
                  <FaAddressCard className="link-icon" />
                  About
                </Link>
              </li>
              <li>
                <Link to="/blog">
                  <FaBlog className="link-icon" />
                  Blogs
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="footer-contact">
            <h3 className="links-title">Get in Touch</h3>
            <ul className="contact-list">
              <li>
                <FaMapMarkerAlt className="contact-icon" />
                <span>123 Blog Street, NYC</span>
              </li>
              <li>
                <FaPhone className="contact-icon" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li>
                <FaEnvelope className="contact-icon" />
                <span>info@myblogs.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="footer-newsletter">
            <h3 className="links-title">Subscribe</h3>
            <p className="newsletter-text">
              Get the latest blog posts delivered to your inbox
            </p>
            <div className="newsletter-form">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="newsletter-input"
              />
              <button className="newsletter-btn">
                <FaArrowRight />
              </button>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <p className="copyright">
              © {currentYear} <span className="copyright-brand">MyBlog</span>. 
              All rights reserved.
            </p>
            <div className="footer-bottom-links">
              <Link to="/privacy">Privacy Policy</Link>
              <Link to="/terms">Terms of Service</Link>
              <Link to="/cookies">Cookies</Link>
            </div>
            <p className="made-with">
              Made with <FaHeart className="heart-icon" /> by MyBlog Team
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer