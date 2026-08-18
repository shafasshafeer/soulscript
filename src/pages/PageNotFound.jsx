import React from 'react'
import { Link } from 'react-router-dom'
import { FaHome, FaArrowLeft, FaExclamationTriangle, FaSearch, FaCompass } from 'react-icons/fa'
import './PageNotFound.css'

function PageNotFound() {
  return (
    <div className="not-found-page">
      <div className="not-found-container">
        <div className="not-found-content">
          {/* Animated Background Elements */}
          <div className="not-found-bg-elements">
            <div className="bg-circle bg-circle-1"></div>
            <div className="bg-circle bg-circle-2"></div>
            <div className="bg-circle bg-circle-3"></div>
          </div>

          {/* Main Content */}
          <div className="not-found-main">
            {/* 404 Number with SVG Compass */}
            <div className="not-found-number">
              <span className="digit">4</span>
              <span className="digit zero">
                <FaCompass className="zero-icon" />
              </span>
              <span className="digit">4</span>
            </div>

            {/* Error Message */}
            <div className="not-found-message">
              <h1 className="not-found-title">
                Looks Like You're Lost
              </h1>
              <p className="not-found-text">
                The page you are looking for is unavailable or has been moved.
              </p>
            </div>

            {/* Search Box */}
            <div className="not-found-search">
              <div className="search-box">
                <FaSearch className="search-icon" />
                <input 
                  type="text" 
                  placeholder="Search for blogs..." 
                  className="search-input"
                />
                <button className="search-btn" type="button">
                  Search
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="not-found-actions">
              <Link to="/" className="btn-primary">
                <FaHome className="btn-icon" />
                Back to Home
              </Link>
              <button 
                className="btn-secondary"
                onClick={() => window.history.back()}
                type="button"
              >
                <FaArrowLeft className="btn-icon" />
                Go Back
              </button>
            </div>

            {/* Helpful Links */}
            <div className="not-found-links">
              <p className="links-title">✨ You might want to visit:</p>
              <div className="links-grid">
                <Link to="/blog" className="help-link">
                  <span className="link-emoji">📚</span>
                  Browse Blogs
                </Link>
                <Link to="/dashboard" className="help-link">
                  <span className="link-emoji">📊</span>
                  Dashboard
                </Link>
                <Link to="/contact" className="help-link">
                  <span className="link-emoji">📧</span>
                  Contact Us
                </Link>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="not-found-footer">
            <p>
              © {new Date().getFullYear()} SoulScript. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PageNotFound