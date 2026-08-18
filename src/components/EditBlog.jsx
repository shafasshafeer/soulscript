import React, { useContext, useEffect, useState } from 'react'
import { FaEdit, FaTimes, FaHeading, FaUser, FaTag, FaFileAlt, FaSave, FaCamera, FaImage } from 'react-icons/fa'
import { Modal, Button } from 'react-bootstrap'
import { toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { serverUrl } from '../services/ServerUrl'
import { updateBlogApi } from '../services/allApis'
import { editContext } from '../context/ContextShare'
import './EditBlog.css'

function EditBlog({ blog }) {
  const [blogData, setBlogData] = useState({
    title: blog?.title || "",
    authorname: blog?.authorname || "",
    category: blog?.category || "",
    content: blog?.content || "",
    blogImage: ""
  })

  const [show, setShow] = useState(false)
  const [preview, setPreview] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const { setEditResponse } = useContext(editContext)

  const handleClose = () => {
    console.log('🔴 Closing edit modal...')
    setShow(false)
    resetForm()
  }

  const handleShow = () => {
    console.log('🟢 Opening edit modal...')
    setShow(true)
  }

  const resetForm = () => {
    setBlogData({
      title: blog?.title || "",
      authorname: blog?.authorname || "",
      category: blog?.category || "",
      content: blog?.content || "",
      blogImage: ""
    })
    setPreview("")
  }

  const handleUpdateBlog = async () => {
    const { title, authorname, category, content, blogImage } = blogData

    console.log('📝 Updating blog:', { title, authorname, category, content })

    // Validate
    if (!title || !authorname || !category || !content) {
      toast.warning("Please fill all the fields", {
        autoClose: 2000
      })
      return
    }

    setIsLoading(true)

    try {
      const reqBody = new FormData()
      reqBody.append("title", title)
      reqBody.append("authorname", authorname)
      reqBody.append("category", category)
      reqBody.append("content", content)

      if (preview && blogImage) {
        reqBody.append("blogImage", blogImage)
      } else {
        reqBody.append("blogImage", blog.blogImage)
      }

      const token = JSON.parse(sessionStorage.getItem("token"))
      console.log('🔑 Token:', token ? 'Present' : 'Missing')

      if (!token) {
        toast.warning("Please login to update blog.", {
          autoClose: 2000
        })
        setIsLoading(false)
        return
      }

      const reqHeader = {
        "Authorization": `Bearer ${token}`
      }

      console.log('📤 Sending update request...')
      const result = await updateBlogApi(blog._id, reqBody, reqHeader)
      console.log('📥 Update response:', result)

      if (result.status === 200 || result.status === 201) {
        // ✅ Update context
        setEditResponse(result.data)
        
        // ✅ Show success toast with autoClose
        toast.success("Blog updated successfully! 🎉", {
          autoClose: 1500, // 1.5 seconds
        })
        
        // ✅ Close modal after toast disappears
        setTimeout(() => {
          handleClose()
        }, 1600) // Slightly longer than toast autoClose
        
      } else {
        const errorMsg = result.data?.message || result.error || "Something went wrong. Please try again."
        toast.error(errorMsg, {
          autoClose: 3000
        })
        setIsLoading(false)
      }
    } catch (error) {
      console.error('🚨 Update error:', error)
      toast.error("Network error. Please try again.", {
        autoClose: 3000
      })
      setIsLoading(false)
    } finally {
      // ✅ Only set loading to false if not already done
      setIsLoading(false)
    }
  }

  const handleImage = (e) => {
    const file = e.target.files[0]
    console.log('📁 Selected file for edit:', file)
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast.error("Image is too large. Please select an image under 5MB.", {
          autoClose: 3000
        })
        e.target.value = ""
        return
      }

      const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp', 'image/jpg']
      if (!allowedTypes.includes(file.type)) {
        toast.error("Invalid file type. Please upload JPG, PNG, GIF, or WEBP.", {
          autoClose: 3000
        })
        e.target.value = ""
        return
      }

      setBlogData({ ...blogData, blogImage: file })
    }
  }

  useEffect(() => {
    if (blogData.blogImage) {
      try {
        const url = URL.createObjectURL(blogData.blogImage)
        setPreview(url)
        return () => {
          if (url) URL.revokeObjectURL(url)
        }
      } catch (error) {
        console.error('Error creating preview:', error)
      }
    }
  }, [blogData.blogImage])

  const getImageSrc = () => {
    if (preview) return preview
    if (blog?.blogImage) return `${serverUrl}/uploads/${blog.blogImage}`
    return null
  }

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

  return (
    <>
      {/* Edit Button */}
      <button className="edit-trigger-btn" onClick={handleShow} type="button">
        <FaEdit className="edit-icon" />
        <span className="edit-tooltip">Edit Blog</span>
      </button>

      {/* React Bootstrap Modal */}
      <Modal 
        show={show} 
        onHide={handleClose} 
        size="lg" 
        centered
        className="edit-blog-modal"
        backdrop="static"
      >
        <Modal.Header closeButton className="modal-header-custom">
          <Modal.Title className="modal-title-custom">
            <FaEdit className="modal-title-icon" />
            Edit Blog
          </Modal.Title>
        </Modal.Header>

        <Modal.Body className="modal-body-custom">
          <div className="edit-form-grid">
            {/* Image Upload Section */}
            <div className="image-edit-section">
              <label htmlFor="editBlogImage" className="image-edit-label">
                <div className="image-preview-wrapper">
                  {getImageSrc() ? (
                    <img 
                      className="image-preview" 
                      src={getImageSrc()} 
                      alt="Blog cover" 
                      onError={(e) => {
                        e.target.src = generateFallbackImage(blog?.title || 'Blog')
                      }}
                    />
                  ) : (
                    <div className="image-placeholder">
                      <FaImage className="placeholder-icon" />
                      <span>No Image</span>
                      <span className="placeholder-sub">Click to upload</span>
                    </div>
                  )}
                  <div className="image-upload-overlay">
                    <FaCamera className="overlay-icon" />
                    <span>Change Image</span>
                  </div>
                </div>
                <input 
                  type="file" 
                  id="editBlogImage" 
                  style={{ display: "none" }} 
                  onChange={handleImage} 
                  accept="image/*"
                />
              </label>
              <p className="image-hint">
                {preview ? '✨ New image selected' : '📷 Current image shown'}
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
                    value={blogData.title} 
                    onChange={(e) => setBlogData({ ...blogData, title: e.target.value })} 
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
                    value={blogData.authorname} 
                    onChange={(e) => setBlogData({ ...blogData, authorname: e.target.value })} 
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
                    value={blogData.category} 
                    onChange={(e) => setBlogData({ ...blogData, category: e.target.value })} 
                  />
                </div>

                <div className="form-field">
                  <div className="field-icon-wrapper textarea-icon">
                    <FaFileAlt className="field-icon" />
                  </div>
                  <textarea 
                    className="form-textarea-premium" 
                    placeholder="Write your blog content..." 
                    value={blogData.content} 
                    onChange={(e) => setBlogData({ ...blogData, content: e.target.value })} 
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
            onClick={handleUpdateBlog}
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <span className="loader-small"></span>
                <span>Updating...</span>
              </>
            ) : (
              <>
                <FaSave className="btn-icon" />
                Update Blog
              </>
            )}
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  )
}

export default EditBlog