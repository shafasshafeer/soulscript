import React, { useEffect, useState } from 'react'
import { FaStar, FaQuoteLeft, FaUsers, FaComment, FaArrowLeft, FaHeart } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import TestimonialCard from '../components/TestimonialCard'
import { getTestimonialApi } from '../services/allApis'
import './TestimonialPage.css'

function TestimonialPage() {
  const [testimonials, setTestimonials] = useState([])
  const [isLoading, setIsLoading] = useState(false)

  const getAllTestimonials = async () => {
    setIsLoading(true)
    try {
      const result = await getTestimonialApi()
      setTestimonials(result.data)
    } catch (error) {
      console.error("Error fetching testimonials:", error)
      toast.error("Failed to load testimonials", {
        autoClose: 2000
      })
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    getAllTestimonials()
  }, [])

  // Calculate stats
  const totalTestimonials = testimonials?.length || 0
  const averageRating = totalTestimonials > 0 
    ? (testimonials.reduce((acc, curr) => acc + (curr.rating || 0), 0) / totalTestimonials).toFixed(1)
    : 0

  // Get rating distribution
  const getRatingDistribution = () => {
    const distribution = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 }
    testimonials.forEach(item => {
      if (item.rating && distribution[item.rating] !== undefined) {
        distribution[item.rating]++
      }
    })
    return distribution
  }

  const ratingDistribution = getRatingDistribution()

  return (
    <div className="testimonial-page">
      <div className="testimonial-container">
        {/* Header Section */}
        <div className="testimonial-header">
          <div className="testimonial-header-content">
            <Link to="/dashboard" className="back-btn">
              <FaArrowLeft className="back-icon" />
              Back to Dashboard
            </Link>
            
            <div className="testimonial-title-section">
              <span className="testimonial-badge">
                <FaQuoteLeft className="badge-icon" />
                Testimonials
              </span>
              <h1 className="testimonial-main-title">
                What People <span className="testimonial-title-highlight">Say</span>
              </h1>
              <p className="testimonial-subtitle">
                Writers and readers love SoulScript for its simplicity, creativity, and freedom of expression
              </p>
              <p className="testimonial-quote">
                ✦ Real Stories, Real Voices ✦
              </p>
            </div>

            {/* Stats Section */}
            <div className="testimonial-stats">
              <div className="testimonial-stat">
                <FaUsers className="stat-icon users-icon" />
                <div>
                  <span className="stat-number">{totalTestimonials}</span>
                  <span className="stat-label">Testimonials</span>
                </div>
              </div>
              <div className="testimonial-stat">
                <FaStar className="stat-icon star-icon" />
                <div>
                  <span className="stat-number">{averageRating}</span>
                  <span className="stat-label">Average Rating</span>
                </div>
              </div>
              <div className="testimonial-stat">
                <FaHeart className="stat-icon heart-icon" />
                <div>
                  <span className="stat-number">{totalTestimonials > 0 ? '100%' : '0%'}</span>
                  <span className="stat-label">Satisfaction</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Rating Distribution */}
        {totalTestimonials > 0 && (
          <div className="rating-distribution-wrapper">
            <div className="rating-distribution">
              <h4 className="distribution-title">Rating Distribution</h4>
              {[5, 4, 3, 2, 1].map(rating => {
                const count = ratingDistribution[rating] || 0
                const percentage = totalTestimonials > 0 ? (count / totalTestimonials) * 100 : 0
                return (
                  <div className="distribution-row" key={rating}>
                    <span className="distribution-label">
                      {rating} <FaStar className="dist-star" />
                    </span>
                    <div className="distribution-bar-wrapper">
                      <div 
                        className="distribution-bar"
                        style={{ width: `${percentage}%` }}
                      >
                        <span className="distribution-count">{count}</span>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* Testimonials Grid */}
        {isLoading ? (
          <div className="testimonial-loading">
            <div className="loader-spinner"></div>
            <p>Loading testimonials...</p>
          </div>
        ) : (
          <>
            {totalTestimonials > 0 ? (
              <div className="testimonial-grid">
                {testimonials.map((item) => (
                  <div className="testimonial-grid-item" key={item._id}>
                    <TestimonialCard testimonial={item} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="testimonial-empty">
                <div className="testimonial-empty-icon">💬</div>
                <h3 className="testimonial-empty-title">No Testimonials Yet</h3>
                <p className="testimonial-empty-text">
                  Be the first to share your experience with SoulScript!
                </p>
                <Link to="/dashboard" className="testimonial-empty-btn">
                  Share Your Story
                </Link>
              </div>
            )}
          </>
        )}
      </div>

      <ToastContainer
        position="top-right"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </div>
  )
}

export default TestimonialPage