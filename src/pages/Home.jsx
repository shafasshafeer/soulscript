import React, { useEffect, useState } from 'react'
import { FaArrowRight, FaPen, FaUsers, FaBookOpen, FaStar } from "react-icons/fa";
import { Link } from 'react-router-dom';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import blogg from '../assets/blogg.png'
import { getHomeBlogeApi, getTestimonialApi } from '../services/allApis';
import BlogCard from '../components/BlogCard';
import TestimonialCard from '../components/TestimonialCard';
import './Home.css';

function Home() {
  const [token, setToken] = useState("")
  const [homeBlog, setHomeBlog] = useState([])
  const [getAlltestimonilas, setGetAllTestimonials] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  const AllTestimonials = async () => {
    try {
      const result = await getTestimonialApi()
      console.log('📥 Testimonials API Response:', result)
      
      // ✅ Extract data from response correctly
      let testimonials = []
      if (result?.data?.data) {
        testimonials = result.data.data
      } else if (result?.data && Array.isArray(result.data)) {
        testimonials = result.data
      } else if (Array.isArray(result)) {
        testimonials = result
      }
      
      console.log('✅ Testimonials found:', testimonials.length)
      setGetAllTestimonials(testimonials)
    } catch (error) {
      console.error('❌ Error fetching testimonials:', error)
      setGetAllTestimonials([])
    }
  }

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    pauseOnHover: true,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        }
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        }
      }
    ]
  };

  const getHomeBlog = async () => {
    try {
      const result = await getHomeBlogeApi()
      console.log('📥 Blogs API Response:', result)
      
      // ✅ Extract data from response correctly
      let blogs = []
      if (result?.data?.data) {
        blogs = result.data.data
      } else if (result?.data && Array.isArray(result.data)) {
        blogs = result.data
      } else if (Array.isArray(result)) {
        blogs = result
      }
      
      console.log('✅ Blogs found:', blogs.length)
      setHomeBlog(blogs)
    } catch (error) {
      console.error('❌ Error fetching blogs:', error)
      setHomeBlog([])
    }
  }

  useEffect(() => {
    if (sessionStorage.getItem("token")) {
      setToken(sessionStorage.getItem("token"))
    }
    
    // ✅ Fetch data in parallel
    const fetchData = async () => {
      setIsLoading(true)
      await Promise.all([getHomeBlog(), AllTestimonials()])
      setIsLoading(false)
    }
    
    fetchData()
  }, [])

  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero-section">
        {/* Background Particles */}
        <div className="particles-container">
          <div className="particle particle-1"></div>
          <div className="particle particle-2"></div>
          <div className="particle particle-3"></div>
        </div>

        <div className="hero-content">
          <div className="hero-grid">
            {/* Left Content */}
            <div className="hero-text">
              <div className="welcome-badge">
                ✦ Welcome to SoulScripts
              </div>
              
              <h1 className="hero-title">
                Capture Thoughts,
                <br />
                <span className="hero-title-gradient">
                  Publish Stories
                </span>
              </h1>
              
              <p className="hero-description">
                Capture thoughts, publish stories, and inspire millions — all in one place.
                Join thousands of writers sharing their voice with the world.
              </p>

              {/* Stats */}
              <div className="stats-container">
                <div className="stat-item">
                  <FaUsers className="stat-icon" />
                  <div>
                    <span className="stat-number">10K+</span>
                    <span className="stat-label">Writers</span>
                  </div>
                </div>
                <div className="stat-item">
                  <FaBookOpen className="stat-icon" />
                  <div>
                    <span className="stat-number">50K+</span>
                    <span className="stat-label">Stories</span>
                  </div>
                </div>
                <div className="stat-item">
                  <FaStar className="stat-icon" />
                  <div>
                    <span className="stat-number">4.9</span>
                    <span className="stat-label">Rating</span>
                  </div>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="cta-container">
                {!token ? (
                  <Link to='/register'>
                    <button className="btn-primary">
                      <span>Get Started</span>
                      <FaArrowRight className="btn-icon" />
                    </button>
                  </Link>
                ) : (
                  <Link to='/dashboard'>
                    <button className="btn-primary">
                      <FaPen className="btn-icon-rotate" />
                      <span>Blog Dashboard</span>
                    </button>
                  </Link>
                )}
                
                <Link to='/blog'>
                  <button className="btn-secondary">
                    Explore Blogs
                  </button>
                </Link>
              </div>
            </div>

            {/* Right Image */}
            <div className="hero-image">
              <div className="image-wrapper">
                <div className="image-glow"></div>
                <img 
                  className="hero-img"
                  src={blogg} 
                  alt="SoulScripts"
                />
                <div className="trending-badge">
                  ✨ Trending
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="scroll-indicator">
          <div className="scroll-wrapper">
            <div className="scroll-dot"></div>
          </div>
        </div>
      </section>

      {/* Latest Blogs Section */}
      {isLoading ? (
        <div className="loading-container">
          <p>Loading blogs...</p>
        </div>
      ) : homeBlog?.length > 0 ? (
        <section className="blogs-section">
          <div className="blogs-container">
            <div className="section-header">
              <span className="section-badge">Featured Content</span>
              <h2 className="section-title">
                Latest <span className="section-title-gradient">Blogs</span>
              </h2>
              <p className="section-description">
                Discover the most recent stories from our talented community
              </p>
            </div>

            <div className="blogs-grid">
              {homeBlog.slice(0, 3).map((item) => (
                <div className="blog-grid-item" key={item._id}>
                  <BlogCard blog={item} />
                </div>
              ))}
            </div>

            <div className="view-all-container">
              <Link to='/blog'>
                <button className="btn-view-all">
                  <span>View All Blogs</span>
                  <FaArrowRight className="btn-icon" />
                </button>
              </Link>
            </div>
          </div>
        </section>
      ) : (
        <section className="blogs-section">
          <div className="blogs-container">
            <div className="section-header">
              <span className="section-badge">Featured Content</span>
              <h2 className="section-title">
                Latest <span className="section-title-gradient">Blogs</span>
              </h2>
              <p className="section-description">
                Discover the most recent stories from our talented community
              </p>
            </div>
            <div className="empty-state">
              <p className="empty-title">No blogs yet</p>
              <p className="empty-subtitle">Be the first to share your story</p>
            </div>
          </div>
        </section>
      )}

      {/* Testimonials Section */}
      <section className="testimonials-section">
        <div className="testimonials-container">
          <div className="section-header">
            <span className="section-badge">Testimonials</span>
            <h2 className="section-title">
              What People <span className="section-title-gradient">Say</span>
            </h2>
            <p className="section-description">
              Writers and readers love SoulScript for its simplicity, creativity, and freedom of expression
            </p>
            <p className="testimonials-subtitle">
              ✦ Real Stories, Real Voices ✦
            </p>
          </div>

          <div className="slider-container">
            {isLoading ? (
              <div className="loading-container">
                <p>Loading testimonials...</p>
              </div>
            ) : getAlltestimonilas?.length > 0 ? (
              <Slider {...settings}>
                {getAlltestimonilas.map((item) => (
                  <div className="slider-item" key={item._id}>
                    <TestimonialCard testimonial={item} />
                  </div>
                ))}
              </Slider>
            ) : (
              <div className="empty-state">
                <p className="empty-title">No testimonials yet</p>
                <p className="empty-subtitle">Be the first to share your experience</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home