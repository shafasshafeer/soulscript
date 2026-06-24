// import React from 'react'
// import Header from '../Header'
// import { FaSearch } from "react-icons/fa";
// import Button from 'react-bootstrap/Button';
// import Card from 'react-bootstrap/Card';


// import { useState } from 'react';
// // import Button from 'react-bootstrap/Button';
// import Modal from 'react-bootstrap/Modal';
// import BlogCard from '../components/BlogCard';
// import { Link } from 'react-router-dom';
// import { useEffect } from 'react';
// import { AllblogsApi } from '../services/allApis';






// function Blog() {



//   const [token, setToken] = useState("")

//   const [allBlog, setAllBlog] = useState([])

//   const [searchKey, setSearchKey] = useState("")

//   const [show, setShow] = useState(false);

//   const handleClose = () => setShow(false);
//   const handleShow = () => setShow(true);


//   const allBlogs = async (searchKey) => {
//     const result = await AllblogsApi(searchKey)
//     setAllBlog(result.data)
//   }

//   useEffect(() => {
//     if (sessionStorage.getItem("token")) {
//       setToken(sessionStorage.getItem("token"))
//     }
//     allBlogs(searchKey)
//   }, [searchKey])


//   return (
//     <>


//       <Header />


//       {token ? <div className='mt-5 text-warning' style={{ textAlign: 'center' }}>

//         <h1 >
//           All Blogs
//         </h1>

//         <div >
//           <form action="">
//             <div className='d-flex'> <input style={{ width: '500px', marginLeft: '500px' }} className='form-control border-4 ' placeholder='Search' type="search" onChange={(e)=>setSearchKey(e.target.value)} /> <i class="fa-solid fa-magnifying-glass trans"></i></div>
//           </form>
//         </div>

//         {allBlog?.length > 0 ? <div className='row '>

//           {allBlog?.map((item) => (

//             <div className="col md-4 p-5" key={item._id}>
//               <BlogCard blog={item} />
//             </div>
//           ))}




//         </div> : <p>nothing to display</p>}







//       </div>




//         : <div style={{ textAlign: 'center' }}>


//           <h1> page not found</h1>

//           <p>you are not logined  please login...</p>

//           <Link to={'/login'}> go to login page</Link>

//         </div>
//       }






//     </>
//   )
// }

// export default Blog
















import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { FaSearch, FaBlog, FaLock, FaArrowRight } from 'react-icons/fa'
import { ToastContainer, toast } from 'react-toastify'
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
      setAllBlog(result.data)
    } catch (error) {
      console.error("Error fetching blogs:", error)
      toast.error("Failed to load blogs")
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
                          ✕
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
                      {allBlog?.map((item) => (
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

      <ToastContainer
        position="top-right"
        autoClose={1500}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
      />
    </>
  )
}

export default Blog