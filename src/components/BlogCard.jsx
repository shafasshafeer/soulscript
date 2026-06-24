// import {React,useState} from 'react'
// import Card from 'react-bootstrap/Card';
// import Modal from 'react-bootstrap/Modal';
// import { serverUrl } from '../services/ServerUrl';
// import { historyApi } from '../services/allApis';


// function BlogCard({blog}) {



//   const [show, setShow] = useState(false);

//   const handleClose = () => setShow(false);
//   const handleShow = async () => {
    
//     setShow(true);
  
//   const {title,authorname}=blog
// //  console.log(title,authorname);
  
// const token = JSON.parse(sessionStorage.getItem("token"))

// if(token){

//   const reqHeader = {

//       "Content-Type": "application/json",
//        "Authorization": `Bearer ${token}`

//   }

//   const reqBody = {title,authorname}

  

//     const result = await historyApi(reqBody,reqHeader)
//     // console.log(result);
    
  

    
 

// }



//   }


//   return (
//     <>  <div  className=' mt-5 '>

//         <Card onClick={handleShow} style={{ width: '100%' }}>
//           <Card.Img height={'250px'} variant="top" src= {`${serverUrl}/uploads/${blog.blogImage}`}/>
//           <Card.Body>
//             <Card.Title>
//               <p style={{ textAlign: 'center' }}>{blog?.title}</p>
//             </Card.Title>
//             <Card.Text>
//             {blog?.category}
//             </Card.Text>
//           </Card.Body>
//         </Card> 


//       </div>


//       <div>

//         <Modal show={show} onHide={handleClose} size='lg'>
//           <Modal.Header closeButton>
//             <Modal.Title className='text-warning'>{blog?.title}</Modal.Title>
//           </Modal.Header>
//           <Modal.Body>

//             <img src={`${serverUrl}/uploads/${blog.blogImage}`} alt="" width={'100%'} />


//             <div className='mt-3'>
//               <span className='ms-2'> by</span> <span className='fw-bolder ms-2 '>{blog.authorname} </span>
//               <div>published on {new Date(blog?.createdAt).toLocaleDateString()}</div>

//               <div className='mt-5'> <p>{blog?.content}</p></div>

//             </div>

//           </Modal.Body>

//         </Modal>






//       </div>
// </>
//   )
// }

// export default BlogCard












import React, { useState } from 'react'
import { Card, Modal } from 'react-bootstrap'
import { FaUser, FaCalendar, FaBookOpen, FaEye, FaHeart, FaShare, FaTimes } from 'react-icons/fa'
import { serverUrl } from '../services/ServerUrl'
import { historyApi } from '../services/allApis'
import './BlogCard.css'

function BlogCard({ blog }) {
  const [show, setShow] = useState(false)
  const [isLiked, setIsLiked] = useState(false)
  const [likeCount, setLikeCount] = useState(0)
  const [imgError, setImgError] = useState(false)

  const handleClose = () => setShow(false)
  
  const handleShow = async () => {
    setShow(true)
    const { title, authorname } = blog
    const token = JSON.parse(sessionStorage.getItem("token"))

    if (token) {
      const reqHeader = {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      }
      const reqBody = { title, authorname }
      await historyApi(reqBody, reqHeader)
    }
  }

  const handleLike = () => {
    setIsLiked(!isLiked)
    setLikeCount(isLiked ? likeCount - 1 : likeCount + 1)
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: blog?.title,
        text: `Check out this amazing blog: ${blog?.title}`,
        url: window.location.href
      }).catch(() => console.log('Share cancelled'))
    } else {
      navigator.clipboard.writeText(window.location.href)
      alert('Link copied to clipboard!')
    }
  }

  // Generate SVG fallback image (NO external URLs)
  const generateFallbackImage = (text = 'No Image') => {
    const encodedText = encodeURIComponent(text || 'No Image')
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" width="400" height="300">
        <defs>
          <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:#1a0a0a;stop-opacity:1" />
            <stop offset="100%" style="stop-color:#2d0a0a;stop-opacity:1" />
          </linearGradient>
          <linearGradient id="borderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:#f59e0b;stop-opacity:0.4" />
            <stop offset="100%" style="stop-color:#fb923c;stop-opacity:0.4" />
          </linearGradient>
        </defs>
        <rect width="400" height="300" fill="url(#bgGrad)" />
        <rect x="30" y="30" width="340" height="240" rx="12" 
              fill="none" stroke="url(#borderGrad)" stroke-width="2" />
        <text x="200" y="140" font-family="Arial" font-size="48" 
              text-anchor="middle" fill="#f59e0b" opacity="0.8">📝</text>
        <text x="200" y="190" font-family="Arial" font-size="16" 
              text-anchor="middle" fill="#9ca3af">${encodedText}</text>
      </svg>
    `)}`
  }

  // Get image source with fallback
  const getImageSrc = () => {
    // If there's an error or no image, use SVG fallback
    if (imgError || !blog?.blogImage) {
      return generateFallbackImage(blog?.title || 'Blog Post')
    }
    return `${serverUrl}/uploads/${blog.blogImage}`
  }

  return (
    <>
      <div className="blog-card-wrapper">
        <Card className="blog-card" onClick={handleShow}>
          <div className="blog-image-container">
            <Card.Img 
              variant="top" 
              src={getImageSrc()}
              className="blog-image"
              alt={blog?.title || 'Blog post'}
              onError={(e) => {
                setImgError(true)
                e.target.src = generateFallbackImage(blog?.title || 'Blog Post')
                e.target.onerror = null // Prevent infinite loop
              }}
              loading="lazy"
            />
            <div className="category-badge">
              {blog?.category || 'Uncategorized'}
            </div>
            <div className="read-time-badge">
              <FaBookOpen className="badge-icon" />
              <span>5 min read</span>
            </div>
          </div>

          <Card.Body className="blog-body">
            <div className="blog-meta">
              <div className="author-info">
                <FaUser className="meta-icon" />
                <span>{blog?.authorname || 'Anonymous'}</span>
              </div>
              <div className="date-info">
                <FaCalendar className="meta-icon" />
                <span>{new Date(blog?.createdAt).toLocaleDateString()}</span>
              </div>
            </div>

            <Card.Title className="blog-title">
              {blog?.title?.length > 50 ? `${blog.title.substring(0, 50)}...` : blog?.title}
            </Card.Title>

            <Card.Text className="blog-preview">
              {blog?.content?.length > 120 ? `${blog.content.substring(0, 120)}...` : blog?.content}
            </Card.Text>

            <div className="blog-footer">
              <div className="blog-actions">
                <button 
                  className={`action-btn ${isLiked ? 'liked' : ''}`}
                  onClick={(e) => {
                    e.stopPropagation()
                    handleLike()
                  }}
                >
                  <FaHeart className="action-icon" />
                  <span>{likeCount || 0}</span>
                </button>
                <button 
                  className="action-btn"
                  onClick={(e) => {
                    e.stopPropagation()
                    handleShare()
                  }}
                >
                  <FaShare className="action-icon" />
                  <span>Share</span>
                </button>
                <button className="action-btn view-btn">
                  <FaEye className="action-icon" />
                  <span>Read More</span>
                </button>
              </div>
            </div>
          </Card.Body>
        </Card>
      </div>

      <Modal show={show} onHide={handleClose} size="lg" className="premium-modal" centered>
        <Modal.Header closeButton className="modal-header-custom">
          <Modal.Title className="modal-title-custom">{blog?.title}</Modal.Title>
          <button className="modal-close-btn" onClick={handleClose}>
            <FaTimes />
          </button>
        </Modal.Header>
        
        <Modal.Body className="modal-body-custom">
          <div className="modal-image-container">
            <img 
              src={getImageSrc()}
              alt={blog?.title}
              className="modal-image"
              onError={(e) => {
                e.target.src = generateFallbackImage(blog?.title || 'Blog Post')
                e.target.onerror = null
              }}
              loading="lazy"
            />
            <div className="modal-image-overlay">
              <div className="modal-badge">{blog?.category || 'Uncategorized'}</div>
            </div>
          </div>

          <div className="modal-author-section">
            <div className="modal-author-avatar">
              <FaUser className="avatar-icon" />
            </div>
            <div className="modal-author-details">
              <h4 className="modal-author-name">{blog?.authorname || 'Anonymous'}</h4>
              <div className="modal-author-meta">
                <FaCalendar className="meta-icon-small" />
                <span>Published on {new Date(blog?.createdAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}</span>
              </div>
            </div>
          </div>

          <div className="modal-content-section">
            <p className="modal-content-text">{blog?.content}</p>
          </div>

          <div className="modal-tags-section">
            <span className="tag-label">Tags:</span>
            <span className="tag-item">#Story</span>
            <span className="tag-item">#Blog</span>
            <span className="tag-item">#Writing</span>
          </div>
        </Modal.Body>
      </Modal>
    </>
  )
}

export default BlogCard