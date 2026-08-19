import React, { useContext, useEffect, useRef, useState } from 'react'
import { FaPlus, FaImage, FaHeading, FaUser, FaTag, FaFileAlt, FaUpload, FaCamera, FaTimes } from 'react-icons/fa'
import { Modal, Button } from 'react-bootstrap'
import { toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { AddBlogApi } from '../services/allApis'
import { addContext } from '../context/ContextShare'
import './AddBlog.css'

function AddBlog() {
  const fileInput = useRef(null)
  const [show, setShow] = useState(false)
  const [imgUrl, setImgUrl] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [imageError, setImageError] = useState(false)
  
  const [blogDetails, setBlogDetails] = useState({
    title: "",
    authorname: "",
    category: "",
    content: "",
    blogImage: ""
  })

  const { setAddResponse } = useContext(addContext)

  // ✅ Safe function to get token - handles "undefined" string
  const getSafeToken = () => {
    try {
      const tokenData = sessionStorage.getItem("token")
      console.log('🔍 Checking token in sessionStorage:', tokenData)
      if (!tokenData || tokenData === 'undefined' || tokenData === 'null') {
        console.log('❌ No valid token found')
        return null
      }
      const parsed = JSON.parse(tokenData)
      console.log('✅ Token parsed successfully')
      return parsed
    } catch (error) {
      console.error('❌ Error parsing token:', error)
      return null
    }
  }

  // Handle show modal
  const handleShow = () => {
    console.log('🟢 Opening modal...')
    setShow(true)
  }

  // Handle close modal
  const handleClose = () => {
    console.log('🔴 Closing modal...')
    setShow(false)
    resetForm()
  }

  // Reset form
  const resetForm = () => {
    setBlogDetails({
      title: "",
      authorname: "",
      category: "",
      content: "",
      blogImage: ""
    })
    setImgUrl("")
    setImageError(false)
    if (fileInput.current) {
      fileInput.current.value = ""
    }
  }

  // Handle image selection
  const handleImage = (e) => {
    const file = e.target.files[0]
    console.log('📁 Selected file:', file)
    
    if (file) {
      // Check file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        toast.error("Image is too large. Please select an image under 5MB.", {
          autoClose: 3000
        })
        if (fileInput.current) {
          fileInput.current.value = ""
        }
        return
      }

      // Check file type
      const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp', 'image/jpg']
      if (!allowedTypes.includes(file.type)) {
        toast.error("Invalid file type. Please upload JPG, PNG, GIF, or WEBP.", {
          autoClose: 3000
        })
        if (fileInput.current) {
          fileInput.current.value = ""
        }
        return
      }

      setBlogDetails({ ...blogDetails, blogImage: file })
      setImageError(false)
    }
  }

  // Generate fallback image
  const generateFallbackImage = (text = 'No Image') => {
    const encodedText = encodeURIComponent(text || 'No Image')
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" width="400" height="300">
        <defs>
          <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:#f5f7fa;stop-opacity:1" />
            <stop offset="100%" style="stop-color:#c3cfe2;stop-opacity:1" />
          </linearGradient>
        </defs>
        <rect width="400" height="300" fill="url(#bgGrad)" />
        <text x="200" y="150" font-family="Arial" font-size="48" text-anchor="middle" fill="#667eea">📝</text>
        <text x="200" y="190" font-family="Arial" font-size="16" text-anchor="middle" fill="#636e72">${encodedText}</text>
      </svg>
    `)}`
  }

  // Get image source
  const getImageSrc = () => {
    if (imgUrl) return imgUrl
    if (imageError || !blogDetails.blogImage) {
      return generateFallbackImage(blogDetails.title || 'Upload Image')
    }
    return imgUrl || generateFallbackImage(blogDetails.title || 'Upload Image')
  }

  // Handle add blog
  const handleAddBlog = async () => {
    const { title, authorname, category, content, blogImage } = blogDetails

    // Validate all fields
    if (!title || !authorname || !category || !content || !blogImage) {
      toast.warning("Please fill all the fields and select an image.", {
        autoClose: 3000
      })
      return
    }

    setIsLoading(true)

    try {
      // Create FormData
      const reqBody = new FormData()
      reqBody.append("title", title.trim())
      reqBody.append("authorname", authorname.trim())
      reqBody.append("category", category.trim())
      reqBody.append("content", content.trim())
      reqBody.append("blogImage", blogImage)

      // Log FormData contents (for debugging)
      console.log('📦 FormData contents:')
      for (let pair of reqBody.entries()) {
        console.log(pair[0] + ': ' + (pair[1] instanceof File ? pair[1].name : pair[1]))
      }

      // ✅ Use safe token function
      const token = getSafeToken()
      console.log('🔑 Token:', token ? 'Present' : 'Missing')

      if (!token) {
        toast.warning("Please login to add a blog.", {
          autoClose: 3000
        })
        setIsLoading(false)
        return
      }

      // Headers - ONLY Authorization, NO Content-Type
      const reqHeader = {
        "Authorization": `Bearer ${token}`
      }

      console.log('📤 Sending request to server...')
      const result = await AddBlogApi(reqBody, reqHeader)
      
      console.log('📥 Response:', result)

      // Handle success
      if (result.success && (result.status === 200 || result.status === 201)) {
        toast.success("Blog added successfully! 🎉", {
          autoClose: 2000,
          onClose: () => {
            setAddResponse(result.data)
            handleClose()
          }
        })
      } else {
        // Handle specific error status codes
        let errorMsg = "Something went wrong. Please try again."
        
        if (result.status === 400) {
          errorMsg = "Bad request. Please check all fields."
        } else if (result.status === 401) {
          errorMsg = "Session expired. Please login again."
        } else if (result.status === 403) {
          errorMsg = "You don't have permission to add a blog."
        } else if (result.status === 406) {
          errorMsg = "Server rejected the content type. Please try a different image format."
        } else if (result.status === 413) {
          errorMsg = "Image file is too large. Please use a smaller image (max 5MB)."
        } else if (result.status === 500) {
          errorMsg = "Server error. Please try again later."
        } else if (result.status === 503) {
          errorMsg = "Server is not responding. Please check your connection."
        }

        // Use server error message if available
        if (result.data?.message) {
          errorMsg = result.data.message
        } else if (result.error) {
          errorMsg = result.error
        }

        toast.error(errorMsg, {
          autoClose: 5000
        })
      }
    } catch (error) {
      console.error('🚨 AddBlog exception:', error)
      toast.error("Network error. Please check your connection and try again.", {
        autoClose: 5000
      })
    } finally {
      setIsLoading(false)
    }
  }

  // Preview image
  useEffect(() => {
    if (blogDetails.blogImage) {
      try {
        const url = URL.createObjectURL(blogDetails.blogImage)
        setImgUrl(url)
        // Clean up URL when component unmounts or image changes
        return () => {
          if (url) URL.revokeObjectURL(url)
        }
      } catch (error) {
        console.error('Error creating preview:', error)
        setImageError(true)
      }
    }
  }, [blogDetails.blogImage])

  // ✅ Check login status when component mounts
  useEffect(() => {
    const token = getSafeToken()
    console.log('🔍 AddBlog mounted - Token:', token ? 'Present ✅' : 'Missing ❌')
  }, [])

  return (
    <>
      {/* Add Blog Button */}
      <button 
        className="add-blog-btn" 
        onClick={handleShow} 
        type="button"
        aria-label="Add new blog"
      >
        <FaPlus className="btn-icon" />
        <span>Add Blog</span>
      </button>

      {/* Modal */}
      <Modal 
        show={show} 
        onHide={handleClose} 
        size="lg" 
        centered
        className="add-blog-modal"
        backdrop="static"
        keyboard={false}
      >
        <Modal.Header className="modal-header-custom">
          <Modal.Title className="modal-title-custom">
            <FaUpload className="modal-title-icon" />
            Create New Blog
          </Modal.Title>
          <button className="modal-close-btn" onClick={handleClose} type="button">
            <FaTimes />
          </button>
        </Modal.Header>

        <Modal.Body className="modal-body-custom">
          <div className="blog-form-grid">
            {/* Image Upload Section */}
            <div className="image-upload-section">
              <label htmlFor="blogImage" className="image-upload-label">
                <div className="image-preview-wrapper">
                  <img 
                    className="image-preview" 
                    src={getImageSrc()} 
                    alt="Blog cover" 
                    onError={() => setImageError(true)}
                  />
                  <div className="image-upload-overlay">
                    <FaCamera className="overlay-icon" />
                    <span>Change Image</span>
                  </div>
                </div>
                <input 
                  type="file" 
                  id="blogImage" 
                  style={{ display: "none" }} 
                  onChange={handleImage} 
                  ref={fileInput}
                  accept="image/*"
                />
              </label>
              <p className="image-hint">
                {imgUrl ? '✅ Image selected' : '📷 Click to upload image'}
              </p>
            </div>

            {/* Form Fields */}
            <div className="form-fields-section">
              <div className="form-field-group">
                <div className="form-field">
                  <div className="field-icon-wrapper">
                    <FaHeading className="field-icon" />
                  </div>
                  <input 
                    className="form-input-premium" 
                    placeholder="Blog Title" 
                    type="text" 
                    onChange={(e) => setBlogDetails({ ...blogDetails, title: e.target.value })} 
                    value={blogDetails.title} 
                    maxLength="100"
                  />
                </div>

                <div className="form-field">
                  <div className="field-icon-wrapper">
                    <FaUser className="field-icon" />
                  </div>
                  <input 
                    className="form-input-premium" 
                    placeholder="Author Name" 
                    type="text" 
                    onChange={(e) => setBlogDetails({ ...blogDetails, authorname: e.target.value })} 
                    value={blogDetails.authorname} 
                  />
                </div>

                <div className="form-field">
                  <div className="field-icon-wrapper">
                    <FaTag className="field-icon" />
                  </div>
                  <input 
                    className="form-input-premium" 
                    placeholder="Category" 
                    type="text" 
                    onChange={(e) => setBlogDetails({ ...blogDetails, category: e.target.value })} 
                    value={blogDetails.category} 
                  />
                </div>

                <div className="form-field">
                  <div className="field-icon-wrapper textarea-icon">
                    <FaFileAlt className="field-icon" />
                  </div>
                  <textarea 
                    className="form-textarea-premium" 
                    placeholder="Write your blog content..." 
                    onChange={(e) => setBlogDetails({ ...blogDetails, content: e.target.value })} 
                    value={blogDetails.content}
                    rows="6"
                  />
                </div>
              </div>
            </div>
          </div>
        </Modal.Body>

        <Modal.Footer className="modal-footer-custom">
          <Button 
            variant="secondary" 
            className="btn-cancel-modal" 
            onClick={handleClose}
            disabled={isLoading}
          >
            Cancel
          </Button>
          <Button 
            variant="primary" 
            className="btn-submit-modal" 
            onClick={handleAddBlog}
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <span className="loader-small"></span>
                <span>Publishing...</span>
              </>
            ) : (
              <>
                <FaUpload className="btn-icon" />
                Publish Blog
              </>
            )}
          </Button>
        </Modal.Footer>
      </Modal>

      {/* ❌ ToastContainer REMOVED - Only in Dashboard.jsx */}
    </>
  )
}

export default AddBlog