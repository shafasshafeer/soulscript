// import React from 'react'
// import { Link } from 'react-router-dom'

// function PageNotFound() {
//   return (
//     <>



// <div className='d-flex justify-content-center align-items-center' style={{width:'100%',height:'100vh'}}>


// <div className='row'>

//   <div className="col-md-1"></div>
//     <div className="col-md-10">

//       <img style={{width:'100%', height:'450px'}} src="https://images.squarespace-cdn.com/content/v1/6006dd43893bc73c30c23d0d/1611062696335-6GPMFGGT0LNC898XH6OS/ezgif.com-crop.gif" alt="" />
//       <h1 className='mt-3 text-center' style={{fontWeight:'800'}}>Look like your lost</h1>
//       <h4 className='text-center'> the page you are looking is unavailable</h4>

// <Link to={'/'}>

//   <button className='btn btn-warning mt-5 ms-5 ' >Back to home</button>
// </Link>

//     </div>
//   <div className="col-md-1"></div>

// </div>

// </div>






//     </>
//   )
// }

// export default PageNotFound















import React from 'react'
import { Link } from 'react-router-dom'
import { FaHome, FaArrowLeft, FaExclamationTriangle, FaSearch } from 'react-icons/fa'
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
            {/* 404 Number */}
            <div className="not-found-number">
              <span className="digit">4</span>
              <span className="digit zero">
                <FaExclamationTriangle className="zero-icon" />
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
                <button className="search-btn">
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
              >
                <FaArrowLeft className="btn-icon" />
                Go Back
              </button>
            </div>

            {/* Helpful Links */}
            <div className="not-found-links">
              <p className="links-title">You might want to visit:</p>
              <div className="links-grid">
                <Link to="/blog" className="help-link">
                  📚 Browse Blogs
                </Link>
                <Link to="/dashboard" className="help-link">
                  📊 Dashboard
                </Link>
                <Link to="/contact" className="help-link">
                  📧 Contact Us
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