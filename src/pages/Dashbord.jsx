// import React from 'react'
// import Profile from '../components/Profile'
// import AddBlog from '../components/AddBlog'
// import MyBlog from '../components/MyBlog'
// import Header from '../Header'
// import { Form, Link } from 'react-router-dom'
// import Button from 'react-bootstrap/Button';
// import Modal from 'react-bootstrap/Modal';
// import { useState } from 'react';
// import { toast, ToastContainer } from 'react-toastify'
// import { AddTestimonialsApi } from '../services/allApis'

// function Dashbord() {





//   const [testimonialData, setTestimonialData] = useState({
//     feedback: "",
//     rating: ""
//   })

//   const [show, setShow] = useState(false);

//   const handleClose = () => {
//     setTestimonialData({
//       feedback: "",
//       rating: ""
//     })
//     setShow(false);
//   }
//   const handleShow = () => setShow(true);


//   const handleClose1 = () => {
//     setTestimonialData({
//       feedback: "",
//       rating: ""
//     })
//   }

//   const addTestimonial = async () => {

//     const { feedback, rating } = testimonialData
//     if (!feedback || !rating) {

//       toast.warning("please fill all the fields")

//       return

//     }

//     const token = JSON.parse(sessionStorage.getItem("token")
//     )

//     if (token) {

//       const reqHeader = {

//         "Content-Type": "Application/json",
//         "Authorization": `Bearer ${token}`
//       }


//       const result = await AddTestimonialsApi(testimonialData, reqHeader)


   

//         if (result.status == 200) {
//           toast.success("testimonial added successfully")
//           setTestimonialData({
//       feedback: "",
//       rating: ""
//     })
//           handleClose()
//         }
// else{

//   toast.error("somthing wrong")
// }
     






//     }

//   }


//   return (
//     <>


//       <Header />


//       {/* <AddBlog/> */}

//       <div className="row px-5">
//         <div className="col-md-8 mt-5 px-3">
//           <MyBlog />
//         </div>

//         <div className="col-md-4">
//           <Profile />
//         </div>
//       </div>


//       <div className="row">
//         <div className="col-md-6 mt-5">

//           <Link to={'/readhistory'}>
//             <button style={{ width: "300px" }} className='btn btn-success ms-5'>
//               Read History
//             </button>

//           </Link>

//           {/* <Link to={'/testimonial'}>
//   <button style={{width:"300px"}} className='btn btn-primary ms-5 '>
//    Testimonials
//   </button>
// </Link> */}



//           <Button className='ms-5' variant="primary" onClick={handleShow}>
//             Add Review
//           </Button>

//           <Modal show={show} onHide={handleClose}>
//             <Modal.Header closeButton>
//               <Modal.Title>add review to blogs</Modal.Title>
//             </Modal.Header>

//             <Modal.Body>

//               <form >
//                 <input value={testimonialData.feedback} onChange={(e) => setTestimonialData({ ...testimonialData, feedback: e.target.value })} style={{ width: "300px", height: "" }} className='mt-3' placeholder='feedback' type="text" />

//                 <select value={testimonialData.rating} onChange={(e) => setTestimonialData({ ...testimonialData, rating: e.target.value })} className='mt-2' >

//                   <option>choose your rating</option>
//                   <option value="5">Excellent</option>
//                   <option value="4">good</option>
//                   <option value="3">average</option>
//                   <option value="2">bad</option>

//                 </select>

//               </form>

//             </Modal.Body>
//             <Modal.Footer>
//               <Button variant="secondary" onClick={handleClose1}>
//                 Cancel
//               </Button>
//               <Button variant="primary" onClick={addTestimonial}>
//                 Add Review
//               </Button>
//             </Modal.Footer>
//           </Modal>

//         </div>
//         <div className="col-md-6 mt-5">


//         </div>
//       </div>

//     </>








//   )
// }

// export default Dashbord













import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { toast, ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { FaStar, FaHistory, FaPlus, FaTimes, FaUser, FaBlog, FaComments, FaArrowRight } from 'react-icons/fa'
import Profile from '../components/Profile'
import AddBlog from '../components/AddBlog'
import MyBlog from '../components/MyBlog'
import Header from '../Header'
import { AddTestimonialsApi } from '../services/allApis'
import './Dashboard.css'

function Dashboard() {
  const [testimonialData, setTestimonialData] = useState({
    feedback: "",
    rating: ""
  })
  const [show, setShow] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleClose = () => {
    setTestimonialData({
      feedback: "",
      rating: ""
    })
    setShow(false)
  }

  const handleShow = () => setShow(true)

  const addTestimonial = async () => {
    const { feedback, rating } = testimonialData
    
    if (!feedback || !rating) {
      toast.warning("Please fill all the fields")
      return
    }

    setIsLoading(true)

    const token = JSON.parse(sessionStorage.getItem("token"))

    if (token) {
      const reqHeader = {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      }

      try {
        const result = await AddTestimonialsApi(testimonialData, reqHeader)

        if (result.status === 200) {
          toast.success("Testimonial added successfully! 🎉")
          setTestimonialData({
            feedback: "",
            rating: ""
          })
          handleClose()
        } else {
          toast.error("Something went wrong. Please try again.")
        }
      } catch (error) {
        toast.error("Network error. Please try again.")
      } finally {
        setIsLoading(false)
      }
    } else {
      toast.warning("Please login to add a testimonial.")
      setIsLoading(false)
    }
  }

  // Get star rating display
  const renderStars = (rating) => {
    return Array(5).fill(0).map((_, index) => (
      <FaStar 
        key={index} 
        className={index < rating ? 'star-filled' : 'star-empty'} 
        size={18}
      />
    ))
  }

  return (
    <div className="dashboard-container">
      <Header />

      {/* Dashboard Content */}
      <div className="dashboard-content">
        {/* Stats Cards */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon-wrapper blog-icon">
              <FaBlog className="stat-icon" />
            </div>
            <div className="stat-info">
              <h3 className="stat-number">12</h3>
              <p className="stat-label">Total Blogs</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon-wrapper history-icon">
              <FaHistory className="stat-icon" />
            </div>
            <div className="stat-info">
              <h3 className="stat-number">48</h3>
              <p className="stat-label">Read History</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon-wrapper review-icon">
              <FaComments className="stat-icon" />
            </div>
            <div className="stat-info">
              <h3 className="stat-number">24</h3>
              <p className="stat-label">Reviews</p>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="dashboard-grid">
          {/* Left Column - My Blogs */}
          <div className="dashboard-main">
            <div className="section-header">
              <h2 className="section-title">
                <FaBlog className="section-icon" />
                My Blogs
              </h2>
              {/* <Link to="/add-blog" className="add-blog-btn">
                <FaPlus className="btn-icon" />
                Add New Blog
              </Link> */}
            </div>
            <div className="my-blogs-wrapper">
              <MyBlog />
            </div>
          </div>

          {/* Right Column - Profile & Actions */}
          <div className="dashboard-sidebar">
            {/* Profile Card */}
            <div className="profile-card-wrapper">
              <Profile />
            </div>

            {/* Quick Actions */}
            <div className="quick-actions">
              <h3 className="actions-title">Quick Actions</h3>
              
              <Link to="/readhistory" className="action-card history-action">
                <div className="action-icon-wrapper">
                  <FaHistory className="action-icon" />
                </div>
                <div className="action-info">
                  <h4>Read History</h4>
                  <p>View your reading history</p>
                </div>
                <FaArrowRight className="action-arrow" />
              </Link>

              <button className="action-card review-action" onClick={handleShow}>
                <div className="action-icon-wrapper review-icon-wrapper">
                  <FaStar className="action-icon" />
                </div>
                <div className="action-info">
                  <h4>Add Review</h4>
                  <p>Share your feedback</p>
                </div>
                <FaArrowRight className="action-arrow" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Premium Modal */}
      <div className={`modal-overlay ${show ? 'active' : ''}`} onClick={handleClose}>
        <div className="modal-premium" onClick={(e) => e.stopPropagation()}>
          <div className="modal-header-premium">
            <h3 className="modal-title-premium">
              <FaStar className="modal-title-icon" />
              Add Your Review
            </h3>
            <button className="modal-close-premium" onClick={handleClose}>
              <FaTimes />
            </button>
          </div>
          
          <div className="modal-body-premium">
            <p className="modal-subtitle">
              Share your experience with our community
            </p>
            
            <form className="modal-form">
              <div className="form-group-premium">
                <label className="form-label">Your Feedback</label>
                <textarea
                  className="form-textarea"
                  placeholder="Write your feedback here..."
                  value={testimonialData.feedback}
                  onChange={(e) => setTestimonialData({ ...testimonialData, feedback: e.target.value })}
                  rows="4"
                />
              </div>

              <div className="form-group-premium">
                <label className="form-label">Rating</label>
                <div className="rating-select-wrapper">
                  <div className="rating-preview">
                    {testimonialData.rating ? renderStars(parseInt(testimonialData.rating)) : 'Select your rating'}
                  </div>
                  <select
                    className="form-select-premium"
                    value={testimonialData.rating}
                    onChange={(e) => setTestimonialData({ ...testimonialData, rating: e.target.value })}
                  >
                    <option value="">Choose your rating</option>
                    <option value="5">⭐⭐⭐⭐⭐ - Excellent</option>
                    <option value="4">⭐⭐⭐⭐ - Good</option>
                    <option value="3">⭐⭐⭐ - Average</option>
                    <option value="2">⭐⭐ - Fair</option>
                    <option value="1">⭐ - Poor</option>
                  </select>
                </div>
              </div>
            </form>
          </div>
          
          <div className="modal-footer-premium">
            <button className="btn-cancel" onClick={handleClose}>
              Cancel
            </button>
            <button 
              className="btn-submit"
              onClick={addTestimonial}
              disabled={isLoading}
            >
              {isLoading ? (
                <span className="loader-small"></span>
              ) : (
                <>
                  <FaStar className="btn-icon" />
                  Submit Review
                </>
              )}
            </button>
          </div>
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
    </div>
  )
}

export default Dashboard