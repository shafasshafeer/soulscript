import React, { useState } from 'react'
import profile from '../assets/profile.png'
import { FaStar, FaQuoteLeft, FaQuoteRight, FaCheckCircle, FaCalendar, FaUser } from "react-icons/fa"
import { serverUrl } from '../services/ServerUrl'
import './TestimonialCard.css'

function TestimonialCard({ testimonial }) {
  const [imageError, setImageError] = useState(false)

  // SVG Fallback Avatar with Light Theme Gradient
  const getFallbackAvatar = () => {
    const name = testimonial.userId?.username || 'User'
    const initial = name.charAt(0).toUpperCase()
    
    return `data:image/svg+xml,${encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" width="100" height="100">
        <defs>
          <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:#667eea;stop-opacity:1" />
            <stop offset="100%" style="stop-color:#764ba2;stop-opacity:1" />
          </linearGradient>
        </defs>
        <rect width="100" height="100" rx="50" fill="url(#grad)"/>
        <text x="50" y="65" font-family="Arial" font-size="40" font-weight="bold" text-anchor="middle" fill="#ffffff">${initial}</text>
      </svg>
    `)}`
  }

  const getRatingLabel = (rating) => {
    const labels = {
      5: 'Excellent',
      4: 'Great',
      3: 'Good',
      2: 'Fair',
      1: 'Needs Improvement'
    }
    return labels[rating] || 'Average'
  }

  const getRatingColor = (rating) => {
    const colors = {
      5: '#22c55e',
      4: '#f59e0b',
      3: '#f97316',
      2: '#ef4444',
      1: '#dc2626'
    }
    return colors[rating] || '#6b7280'
  }

  const getRatingGradient = (rating) => {
    const gradients = {
      5: 'linear-gradient(135deg, #22c55e, #16a34a)',
      4: 'linear-gradient(135deg, #f59e0b, #d97706)',
      3: 'linear-gradient(135deg, #f97316, #ea580c)',
      2: 'linear-gradient(135deg, #ef4444, #dc2626)',
      1: 'linear-gradient(135deg, #dc2626, #b91c1c)'
    }
    return gradients[rating] || 'linear-gradient(135deg, #6b7280, #4b5563)'
  }

  const getStars = (rating) => {
    return Array(5).fill(0).map((_, index) => (
      <FaStar 
        key={index}
        className={`star ${index < rating ? 'star-filled' : 'star-empty'}`}
        size={20}
      />
    ))
  }

  const getProfileImage = () => {
    // If there's an error or no profile image, use SVG fallback
    if (imageError || !testimonial.userId?.profileImage) {
      return getFallbackAvatar()
    }
    return `${serverUrl}/uploads/${testimonial.userId.profileImage}`
  }

  return (
    <div className="testimonial-card-wrapper">
      <div className="testimonial-card">
        {/* Quote Icon */}
        <div className="quote-icon">
          <FaQuoteLeft className="quote-left" />
        </div>

        {/* Profile Section */}
        <div className="profile-section">
          <div className="profile-image-wrapper">
            <img 
              className="profile-image"
              src={getProfileImage()}
              alt={testimonial.userId?.username || 'User'}
              onError={() => setImageError(true)}
              loading="lazy"
            />
            <div className="profile-status">
              <FaCheckCircle className="status-icon" />
            </div>
          </div>

          <div className="profile-info">
            <h3 className="profile-name">
              {testimonial.userId?.username || 'Anonymous User'}
            </h3>
            <div className="profile-badge">
              <span className="badge-verified">Verified Reader</span>
            </div>
            <div className="profile-date">
              <FaCalendar className="date-icon" />
              <span>
                {testimonial.createdAt 
                  ? new Date(testimonial.createdAt).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric'
                    })
                  : 'Recent'
                }
              </span>
            </div>
          </div>
        </div>

        {/* Rating Section */}
        <div className="rating-section">
          <div className="stars-container">
            {getStars(testimonial.rating || 0)}
          </div>
          <div 
            className="rating-badge"
            style={{ 
              background: getRatingGradient(testimonial.rating)
            }}
          >
            {getRatingLabel(testimonial.rating)}
          </div>
        </div>

        {/* Feedback Content */}
        <div className="feedback-section">
          <p className="feedback-text">
            <FaQuoteRight className="quote-inline" />
            {testimonial.feedback || 'No feedback provided.'}
            <FaQuoteRight className="quote-inline quote-end" />
          </p>
        </div>

        {/* Footer */}
        <div className="card-footer">
          <div className="footer-divider"></div>
          <div className="footer-content">
            <span className="footer-label">⭐ Trusted Review</span>
            <span className="footer-verified">
              <FaCheckCircle className="verify-icon" />
              Verified
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TestimonialCard