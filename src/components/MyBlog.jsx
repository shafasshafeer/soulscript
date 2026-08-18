// import React, { useState, useEffect, useContext } from 'react'
// import { Link } from 'react-router-dom'
// import { FaRegEdit, FaPlus, FaBlog, FaUser, FaCalendar, FaTrash, FaEdit, FaSearch } from 'react-icons/fa'
// import { MdDelete } from "react-icons/md"
// import Button from 'react-bootstrap/Button'
// import Modal from 'react-bootstrap/Modal'
// import { ToastContainer, toast } from 'react-toastify'
// import 'react-toastify/dist/ReactToastify.css'
// import AddBlog from './AddBlog'
// import EditBlog from './EditBlog'
// import { deleteBlogApi, myBlogApi } from '../services/allApis'
// import { addContext, editContext, profileContext } from '../context/ContextShare'
// import './MyBlog.css'

// function MyBlog() {
//   const [myblogs, setMyBlogs] = useState([])
//   const [deleteStatus, setDeleteStatus] = useState(false)
//   const [username, setUsername] = useState("")
//   const [searchTerm, setSearchTerm] = useState("")
//   const [filteredBlogs, setFilteredBlogs] = useState([])
//   const [showDeleteModal, setShowDeleteModal] = useState(false)
//   const [selectedBlogId, setSelectedBlogId] = useState(null)
//   const [isLoading, setIsLoading] = useState(false)

//   const { addResponse } = useContext(addContext)
//   const { editResponse } = useContext(editContext)
//   const { profileResponse } = useContext(profileContext)

//   const DeleteBlog = async (id) => {
//     setIsLoading(true)
//     try {
//       const result = await deleteBlogApi(id)
//       if (result.status === 200) {
//         setDeleteStatus(true)
//         setShowDeleteModal(false)
//         toast.success("Blog deleted successfully! 🗑️", {
//           autoClose: 2000
//         })
//       } else {
//         toast.error("Failed to delete blog", {
//           autoClose: 2000
//         })
//       }
//     } catch (error) {
//       console.error("Delete error:", error)
//       toast.error("Network error. Please try again.", {
//         autoClose: 2000
//       })
//     } finally {
//       setIsLoading(false)
//     }
//   }

//   const UserBlog = async () => {
//     const token = JSON.parse(sessionStorage.getItem("token"))
//     if (token) {
//       const reqHeader = {
//         'Content-Type': 'application/json',
//         'Authorization': `Bearer ${token}`
//       }
//       try {
//         const result = await myBlogApi(reqHeader)
//         setMyBlogs(result.data)
//         setFilteredBlogs(result.data)
//       } catch (error) {
//         console.error("Fetch error:", error)
//         toast.error("Failed to load blogs", {
//           autoClose: 2000
//         })
//       }
//     }
//   }

//   useEffect(() => {
//     UserBlog()
//     setDeleteStatus(false)
//   }, [addResponse, deleteStatus, editResponse])

//   useEffect(() => {
//     const user = JSON.parse(sessionStorage.getItem("existingUser"))
//     setUsername(user?.username || "User")
//   }, [profileResponse])

//   useEffect(() => {
//     if (searchTerm.trim() === "") {
//       setFilteredBlogs(myblogs)
//     } else {
//       const filtered = myblogs.filter(blog =>
//         blog.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//         blog.authorname?.toLowerCase().includes(searchTerm.toLowerCase())
//       )
//       setFilteredBlogs(filtered)
//     }
//   }, [searchTerm, myblogs])

//   const handleDeleteClick = (id) => {
//     setSelectedBlogId(id)
//     setShowDeleteModal(true)
//   }

//   const confirmDelete = () => {
//     if (selectedBlogId) {
//       DeleteBlog(selectedBlogId)
//     }
//   }

//   return (
//     <>
//       <div className="myblog-wrapper">
//         {/* Header Section */}
//         <div className="myblog-header">
//           <div className="header-top">
//             <div className="welcome-section">
//               <h1 className="welcome-title">
//                 Welcome back, <span className="username-highlight">{username}</span>
//               </h1>
//               <p className="welcome-subtitle">
//                 <FaBlog className="subtitle-icon" />
//                 Manage your blog posts
//               </p>
//             </div>
//             <div className="header-actions">
//               <AddBlog />
//             </div>
//           </div>

//           {/* Search Bar */}
//           <div className="search-wrapper">
//             <div className="search-container">
//               <FaSearch className="search-icon" />
//               <input
//                 className="search-input"
//                 type="text"
//                 placeholder="Search your blogs..."
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//               />
//               {searchTerm && (
//                 <button 
//                   className="clear-search"
//                   onClick={() => setSearchTerm("")}
//                   type="button"
//                 >
//                   ✕
//                 </button>
//               )}
//             </div>
//           </div>
//         </div>

//         {/* Blogs List */}
//         <div className="myblog-content">
//           <div className="blogs-header">
//             <h3 className="blogs-title">
//               <FaBlog className="title-icon" />
//               My Blogs ({filteredBlogs?.length || 0})
//             </h3>
//           </div>

//           {filteredBlogs?.length > 0 ? (
//             <div className="blogs-list">
//               {filteredBlogs.map((item) => (
//                 <div className="blog-item" key={item._id}>
//                   <div className="blog-item-content">
//                     <div className="blog-info">
//                       <h4 className="blog-title">{item.title}</h4>
//                       <div className="blog-meta">
//                         <span className="blog-author">
//                           <FaUser className="meta-icon" />
//                           {item.authorname}
//                         </span>
//                         <span className="blog-date">
//                           <FaCalendar className="meta-icon" />
//                           {new Date(item.createdAt).toLocaleDateString('en-US', {
//                             year: 'numeric',
//                             month: 'short',
//                             day: 'numeric'
//                           })}
//                         </span>
//                       </div>
//                     </div>
//                     <div className="blog-actions">
//                       {/* Edit Blog - Wrapped in div to prevent button nesting */}
//                       <div className="action-wrapper edit-wrapper">
//                         <EditBlog blog={item} />
//                       </div>
//                       {/* Delete Blog */}
//                       <button 
//                         className="action-btn delete-btn" 
//                         onClick={() => handleDeleteClick(item._id)}
//                         type="button"
//                         aria-label="Delete blog"
//                       >
//                         <MdDelete className="action-icon" />
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           ) : (
//             <div className="empty-state">
//               <div className="empty-icon">📝</div>
//               <h4 className="empty-title">No Blogs Yet</h4>
//               <p className="empty-text">Start writing your first blog post today!</p>
//               <div className="empty-action">
//               </div>
//             </div>
//           )}
//         </div>
//       </div>

//       {/* Delete Confirmation Modal */}
//       <Modal 
//         show={showDeleteModal} 
//         onHide={() => setShowDeleteModal(false)} 
//         centered 
//         className="delete-modal"
//         backdrop="static"
//       >
//         <Modal.Header closeButton className="delete-modal-header">
//           <Modal.Title className="delete-modal-title">
//             <FaTrash className="delete-icon" />
//             Confirm Delete
//           </Modal.Title>
//         </Modal.Header>
//         <Modal.Body className="delete-modal-body">
//           <p className="delete-confirm-text">
//             Are you sure you want to delete this blog post?
//           </p>
//           <p className="delete-warning-text">
//             This action cannot be undone.
//           </p>
//         </Modal.Body>
//         <Modal.Footer className="delete-modal-footer">
//           <Button 
//             variant="secondary" 
//             className="cancel-btn"
//             onClick={() => setShowDeleteModal(false)}
//           >
//             Cancel
//           </Button>
//           <Button 
//             variant="danger" 
//             className="confirm-delete-btn"
//             onClick={confirmDelete}
//             disabled={isLoading}
//           >
//             {isLoading ? (
//               <span className="loader-small"></span>
//             ) : (
//               <>
//                 <FaTrash className="btn-icon" />
//                 Delete Blog
//               </>
//             )}
//           </Button>
//         </Modal.Footer>
//       </Modal>

//       <ToastContainer
//         position="top-right"
//         autoClose={2000}
//         hideProgressBar={false}
//         newestOnTop
//         closeOnClick
//         rtl={false}
//         pauseOnFocusLoss
//         draggable
//         pauseOnHover
//         theme="light"
//       />
//     </>
//   )
// }

// export default MyBlog











import React, { useState, useEffect, useContext } from 'react'
import { Link } from 'react-router-dom'
import { FaRegEdit, FaPlus, FaBlog, FaUser, FaCalendar, FaTrash, FaEdit, FaSearch } from 'react-icons/fa'
import { MdDelete } from "react-icons/md"
import Button from 'react-bootstrap/Button'
import Modal from 'react-bootstrap/Modal'
import { toast } from 'react-toastify'  // ✅ Only import toast, NOT ToastContainer
import 'react-toastify/dist/ReactToastify.css'
import AddBlog from './AddBlog'
import EditBlog from './EditBlog'
import { deleteBlogApi, myBlogApi } from '../services/allApis'
import { addContext, editContext, profileContext } from '../context/ContextShare'
import './MyBlog.css'

function MyBlog() {
  const [myblogs, setMyBlogs] = useState([])
  const [deleteStatus, setDeleteStatus] = useState(false)
  const [username, setUsername] = useState("")
  const [searchTerm, setSearchTerm] = useState("")
  const [filteredBlogs, setFilteredBlogs] = useState([])
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [selectedBlogId, setSelectedBlogId] = useState(null)
  const [isLoading, setIsLoading] = useState(false)

  const { addResponse } = useContext(addContext)
  const { editResponse } = useContext(editContext)
  const { profileResponse } = useContext(profileContext)

  const DeleteBlog = async (id) => {
    setIsLoading(true)
    try {
      const result = await deleteBlogApi(id)
      if (result.status === 200) {
        setDeleteStatus(true)
        setShowDeleteModal(false)
        toast.success("Blog deleted successfully! 🗑️", {
          autoClose: 2000
        })
      } else {
        toast.error("Failed to delete blog", {
          autoClose: 2000
        })
      }
    } catch (error) {
      console.error("Delete error:", error)
      toast.error("Network error. Please try again.", {
        autoClose: 2000
      })
    } finally {
      setIsLoading(false)
    }
  }

  const UserBlog = async () => {
    const token = JSON.parse(sessionStorage.getItem("token"))
    if (token) {
      const reqHeader = {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      }
      try {
        const result = await myBlogApi(reqHeader)
        setMyBlogs(result.data)
        setFilteredBlogs(result.data)
      } catch (error) {
        console.error("Fetch error:", error)
        toast.error("Failed to load blogs", {
          autoClose: 2000
        })
      }
    }
  }

  useEffect(() => {
    UserBlog()
    setDeleteStatus(false)
  }, [addResponse, deleteStatus, editResponse])

  useEffect(() => {
    const user = JSON.parse(sessionStorage.getItem("existingUser"))
    setUsername(user?.username || "User")
  }, [profileResponse])

  useEffect(() => {
    if (searchTerm.trim() === "") {
      setFilteredBlogs(myblogs)
    } else {
      const filtered = myblogs.filter(blog =>
        blog.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        blog.authorname?.toLowerCase().includes(searchTerm.toLowerCase())
      )
      setFilteredBlogs(filtered)
    }
  }, [searchTerm, myblogs])

  const handleDeleteClick = (id) => {
    setSelectedBlogId(id)
    setShowDeleteModal(true)
  }

  const confirmDelete = () => {
    if (selectedBlogId) {
      DeleteBlog(selectedBlogId)
    }
  }

  return (
    <>
      <div className="myblog-wrapper">
        {/* Header Section */}
        <div className="myblog-header">
          <div className="header-top">
            <div className="welcome-section">
              <h1 className="welcome-title">
                Welcome back, <span className="username-highlight">{username}</span>
              </h1>
              <p className="welcome-subtitle">
                <FaBlog className="subtitle-icon" />
                Manage your blog posts
              </p>
            </div>
            <div className="header-actions">
              <AddBlog />
            </div>
          </div>

          {/* Search Bar */}
          <div className="search-wrapper">
            <div className="search-container">
              <FaSearch className="search-icon" />
              <input
                className="search-input"
                type="text"
                placeholder="Search your blogs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              {searchTerm && (
                <button 
                  className="clear-search"
                  onClick={() => setSearchTerm("")}
                  type="button"
                >
                  ✕
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Blogs List */}
        <div className="myblog-content">
          <div className="blogs-header">
            <h3 className="blogs-title">
              <FaBlog className="title-icon" />
              My Blogs ({filteredBlogs?.length || 0})
            </h3>
          </div>

          {filteredBlogs?.length > 0 ? (
            <div className="blogs-list">
              {filteredBlogs.map((item) => (
                <div className="blog-item" key={item._id}>
                  <div className="blog-item-content">
                    <div className="blog-info">
                      <h4 className="blog-title">{item.title}</h4>
                      <div className="blog-meta">
                        <span className="blog-author">
                          <FaUser className="meta-icon" />
                          {item.authorname}
                        </span>
                        <span className="blog-date">
                          <FaCalendar className="meta-icon" />
                          {new Date(item.createdAt).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric'
                          })}
                        </span>
                      </div>
                    </div>
                    <div className="blog-actions">
                      {/* Edit Blog - Wrapped in div to prevent button nesting */}
                      <div className="action-wrapper edit-wrapper">
                        <EditBlog blog={item} />
                      </div>
                      {/* Delete Blog */}
                      <button 
                        className="action-btn delete-btn" 
                        onClick={() => handleDeleteClick(item._id)}
                        type="button"
                        aria-label="Delete blog"
                      >
                        <MdDelete className="action-icon" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <div className="empty-icon">📝</div>
              <h4 className="empty-title">No Blogs Yet</h4>
              <p className="empty-text">Start writing your first blog post today!</p>
              <div className="empty-action">
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      <Modal 
        show={showDeleteModal} 
        onHide={() => setShowDeleteModal(false)} 
        centered 
        className="delete-modal"
        backdrop="static"
      >
        <Modal.Header closeButton className="delete-modal-header">
          <Modal.Title className="delete-modal-title">
            <FaTrash className="delete-icon" />
            Confirm Delete
          </Modal.Title>
        </Modal.Header>
        <Modal.Body className="delete-modal-body">
          <p className="delete-confirm-text">
            Are you sure you want to delete this blog post?
          </p>
          <p className="delete-warning-text">
            This action cannot be undone.
          </p>
        </Modal.Body>
        <Modal.Footer className="delete-modal-footer">
          <Button 
            variant="secondary" 
            className="cancel-btn"
            onClick={() => setShowDeleteModal(false)}
          >
            Cancel
          </Button>
          <Button 
            variant="danger" 
            className="confirm-delete-btn"
            onClick={confirmDelete}
            disabled={isLoading}
          >
            {isLoading ? (
              <span className="loader-small"></span>
            ) : (
              <>
                <FaTrash className="btn-icon" />
                Delete Blog
              </>
            )}
          </Button>
        </Modal.Footer>
      </Modal>

      {/* ❌ REMOVED ToastContainer from here */}
    </>
  )
}

export default MyBlog