import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { FaSearch, FaBlog, FaLock, FaArrowRight, FaTimes } from 'react-icons/fa'
import { toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import Header from '../Header'
import BlogCard from '../components/BlogCard'
import { AllblogsApi } from '../services/allApis'
import './Blog.css'

function Blog() {
  const [token, setToken] = useState("")
  const [allBlog, setAllBlog] = useState([])
  const [searchKey, setSearchKey] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const allBlogs = async (searchKey) => {
    setIsLoading(true)
    try {
      const result = await AllblogsApi(searchKey)
      console.log('📥 All blogs response:', result)
      
      // ✅ Fix: Extract data correctly
      let blogs = []
      if (result?.data?.data) {
        blogs = result.data.data
      } else if (result?.data && Array.isArray(result.data)) {
        blogs = result.data
      } else if (Array.isArray(result)) {
        blogs = result
      }
      
      console.log('✅ Blogs found:', blogs.length)
      setAllBlog(blogs)
    } catch (error) {
      console.error("Error fetching blogs:", error)
      toast.error("Failed to load blogs", {
        autoClose: 2000
      })
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    if (sessionStorage.getItem("token")) {
      setToken(sessionStorage.getItem("token"))
    }
    allBlogs(searchKey)
  }, [searchKey])

  return (
    <>
      <Header />

      <div className="blog-page">
        <div className="blog-container">
          {token ? (
            <>
              {/* Header Section */}
              <div className="blog-header">
                <div className="blog-header-content">
                  <div className="blog-title-section">
                    <span className="blog-badge">📚 Explore</span>
                    <h1 className="blog-main-title">
                      All <span className="blog-title-highlight">Blogs</span>
                    </h1>
                    <p className="blog-subtitle">
                      Discover amazing stories from our community
                    </p>
                  </div>

                  {/* Search Bar */}
                  <div className="blog-search-wrapper">
                    <div className="blog-search-container">
                      <FaSearch className="blog-search-icon" />
                      <input
                        className="blog-search-input"
                        type="search"
                        placeholder="Search blogs by title, author, or category..."
                        onChange={(e) => setSearchKey(e.target.value)}
                        value={searchKey}
                      />
                      {searchKey && (
                        <button 
                          className="blog-search-clear"
                          onClick={() => setSearchKey("")}
                          type="button"
                        >
                          <FaTimes />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Results Count */}
                  <div className="blog-results">
                    <span className="blog-results-count">
                      <FaBlog className="results-icon" />
                      {allBlog?.length || 0} {allBlog?.length === 1 ? 'Blog' : 'Blogs'} found
                    </span>
                  </div>
                </div>
              </div>

              {/* Blogs Grid */}
              {isLoading ? (
                <div className="blog-loading">
                  <div className="loader-spinner"></div>
                  <p>Loading blogs...</p>
                </div>
              ) : (
                <>
                  {allBlog?.length > 0 ? (
                    <div className="blog-grid">
                      {allBlog.map((item) => (
                        <div className="blog-grid-item" key={item._id}>
                          <BlogCard blog={item} />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="blog-empty">
                      <div className="blog-empty-icon">📝</div>
                      <h3 className="blog-empty-title">No Blogs Found</h3>
                      <p className="blog-empty-text">
                        {searchKey 
                          ? `No results found for "${searchKey}"` 
                          : "Be the first to share your story!"}
                      </p>
                      {searchKey && (
                        <button 
                          className="blog-empty-btn"
                          onClick={() => setSearchKey("")}
                          type="button"
                        >
                          Clear Search
                        </button>
                      )}
                    </div>
                  )}
                </>
              )}
            </>
          ) : (
            // Not Logged In
            <div className="blog-restricted">
              <div className="blog-restricted-content">
                <div className="blog-restricted-icon">🔒</div>
                <h1 className="blog-restricted-title">Page Not Found</h1>
                <p className="blog-restricted-text">
                  You are not logged in. Please login to access the blogs.
                </p>
                <Link to="/login" className="blog-restricted-btn">
                  Go to Login Page
                  <FaArrowRight className="btn-arrow" />
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  )
}

export default Blog