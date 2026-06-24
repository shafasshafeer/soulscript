// 











import React, { useContext, useEffect, useRef, useState } from 'react'
import { FaPlus, FaTimes, FaImage, FaHeading, FaUser, FaTag, FaFileAlt, FaUpload, FaCamera } from 'react-icons/fa'
import { Modal, Button } from 'react-bootstrap'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { AddBlogApi } from '../services/allApis'
import { addContext } from '../context/ContextShare'
import './AddBlog.css'

function AddBlog() {
  const fileInput = useRef(null)
  const [show, setShow] = useState(false)
  const [imgUrl, setImgUrl] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  
  const [blogDetails, setBlogDetails] = useState({
    title: "",
    authorname: "",
    category: "",
    content: "",
    blogImage: ""
  })

  const { setAddResponse } = useContext(addContext)

  const handleClose = () => {
    setShow(false)
    resetForm()
  }

  const resetForm = () => {
    setBlogDetails({
      title: "",
      authorname: "",
      category: "",
      content: "",
      blogImage: ""
    })
    setImgUrl("")
    if (fileInput.current) {
      fileInput.current.value = ""
    }
  }

  const handleAddBlog = async () => {
    const { title, authorname, category, content, blogImage } = blogDetails

    if (!title || !authorname || !category || !content || !blogImage) {
      toast.warning("Please fill all the fields")
      return
    }

    setIsLoading(true)

    const reqBody = new FormData()
    reqBody.append("title", title)
    reqBody.append("authorname", authorname)
    reqBody.append("category", category)
    reqBody.append("content", content)
    reqBody.append("blogImage", blogImage)

    const token = JSON.parse(sessionStorage.getItem("token"))

    if (token) {
      const reqHeader = {
        "Content-Type": "multipart/form-data",
        "Authorization": `Bearer ${token}`
      }

      try {
        const result = await AddBlogApi(reqBody, reqHeader)
        
        if (result.status === 200) {
          toast.success("Blog added successfully! 🎉")
          setAddResponse(result.data)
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
      toast.warning("Please login to add a blog.")
      setIsLoading(false)
    }
  }

  const handleShow = () => {
    setShow(true)
  }

  const handleImage = (e) => {
    const file = e.target.files[0]
    if (file) {
      setBlogDetails({ ...blogDetails, blogImage: file })
    }
  }

  useEffect(() => {
    if (blogDetails.blogImage) {
      const url = URL.createObjectURL(blogDetails.blogImage)
      setImgUrl(url)
    }
  }, [blogDetails.blogImage])

  return (
    <>
      {/* Add Blog Button */}
      <button className="add-blog-btn" onClick={handleShow} type="button">
        <FaPlus className="btn-icon" />
        <span>Add Blog</span>
      </button>

      {/* React Bootstrap Modal */}
      <Modal 
        show={show} 
        onHide={handleClose} 
        size="lg" 
        centered
        className="add-blog-modal"
        backdrop="static"
      >
        <Modal.Header closeButton className="modal-header-custom">
          <Modal.Title className="modal-title-custom">
            <FaUpload className="modal-title-icon" />
            Create New Blog
          </Modal.Title>
        </Modal.Header>

        <Modal.Body className="modal-body-custom">
          <div className="blog-form-grid">
            {/* Image Upload Section */}
            <div className="image-upload-section">
              <label htmlFor="blogImage" className="image-upload-label">
                <div className="image-preview-wrapper">
                  {imgUrl ? (
                    <img 
                      className="image-preview" 
                      src={imgUrl} 
                      alt="Blog cover" 
                    />
                  ) : (
                    <div className="image-placeholder">
                      <FaImage className="placeholder-icon" />
                      <span>Upload Cover Image</span>
                      <span className="placeholder-sub">Click to browse</span>
                    </div>
                  )}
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
          <Button variant="secondary" className="btn-cancel-modal" onClick={handleClose}>
            Cancel
          </Button>
          <Button 
            variant="primary" 
            className="btn-submit-modal" 
            onClick={handleAddBlog}
            disabled={isLoading}
          >
            {isLoading ? (
              <span className="loader-small"></span>
            ) : (
              <>
                <FaUpload className="btn-icon" />
                Publish Blog
              </>
            )}
          </Button>
        </Modal.Footer>
      </Modal>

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

export default AddBlog