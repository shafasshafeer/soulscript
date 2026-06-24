// import React, { useContext, useEffect, useState } from 'react'
// import Button from 'react-bootstrap/Button';
// import Modal from 'react-bootstrap/Modal';
// import { FaEdit } from "react-icons/fa";
// import { serverUrl } from '../services/ServerUrl';
// import { toast } from 'react-toastify';
// import { updateBlogApi } from '../services/allApis';
// import { editContext } from '../context/ContextShare';

// function EditBlog({ blog }) {



//   const [blogData, setBlogData] = useState({
//     title: blog?.title,
//     authorname: blog?.authorname,
//     category: blog?.category,
//     content: blog?.content,
//     blogImage: ""
//   })

//   const [show, setShow] = useState(false);

//   const handleClose = () => setShow(false);
//   const handleShow = () => setShow(true);

//    const {setEditResponse} = useContext(editContext)


//   const [preview, setPreview] = useState({
    
//   })
//   // const [editStatus,setEditStatus]=useState(false)


//   // console.log(blog);


//   const handleClose1 = () => {
//     setBlogData({
//       title: blog?.title,
//       authorname: blog?.authorname,
//       category: blog?.category,
//       content: blog?.content,
//       blogImage: ""
//     })

//     setPreview("")

//   }







//   const EditBlog = async () => {

//     const { title, authorname, category, content, blogImage } = blogData

//     if (!title || !authorname || !category || !content || !blogImage) {
//       toast.warning("please fill all the fields")
//     }
//     else {
//       const reqBody = new FormData()
//       reqBody.append("title", title)
//       reqBody.append("authorname", authorname)
//       reqBody.append("category", category)
//       reqBody.append("content", content)

//       { preview ? reqBody.append("blogImage", blogData.blogImage) : reqBody.append("blogImage", blog.blogImage) }


//       const token = JSON.parse(sessionStorage.getItem("token"))

//       if (token) {
//         const reqHeader = {
//           "Content-Type": "multipart/form-data",
//           "Authorization": `Bearer ${token}`
//         }

//         try {
          
//           const result = await updateBlogApi(blog._id, reqBody, reqHeader)
//           // console.log(result);


//           if(result.status==200){
//             toast.success("Blog Updated successfully")
                   
//               setEditResponse(result.data)

//           }
//           else{
//             toast.warning("something wrong")
//           }

//         } catch (error) {
//           // console.log(error);

//         }

//         handleClose()



//       }




//     }
//   }



//   useEffect(() => {
//     if (blogData.blogImage) {

//       const url = URL.createObjectURL(blogData.blogImage)

//       setPreview(url)
//     }
//           // setEditStatus(false)

//   }, [blogData.blogImage])

//   return (
//     <>




//       {/* <button className='btn btn-warning' onClick={handleShow}> edit Blog</button> */}
//       <   FaEdit onClick={handleShow} />





//       <Modal size='lg' show={show} onHide={handleClose}>
//         <Modal.Header closeButton>
//           <Modal.Title className='fw-bolder text-warning'>Soul Script</Modal.Title>
//         </Modal.Header>
//         <Modal.Body>


//           <div style={{ display: "flex" }}>

//             <div>
//               <label htmlFor='prjimg'>
//                 <img style={{ width: '400px' }} src={preview ? preview : `${serverUrl}/uploads/${blog.blogImage}`} alt="" />
//               </label>

//               <input type="file" style={{ display: "none" }} id='prjimg' onChange={(e) => setBlogData({ ...blogData, blogImage: e.target.files[0] })} />
//             </div>

//             <div>
//               <form >

//                 <input style={{ color: "orange", marginTop: "60px", width: "300px" }} className='form-control ms-5  ' placeholder='title' type="text" value={blogData.title} onChange={(e) => setBlogData({ ...blogData, title: e.target.value })} />

//                 <input style={{ color: "orange", marginTop: "20px", width: "300px" }} className='form-control ms-5  ' placeholder='Author Name' type="text" value={blogData.authorname} onChange={(e) => setBlogData({ ...blogData, authorname: e.target.value })} />


//                 <input style={{ color: "orange", marginTop: "20px", width: "300px" }} className='form-control ms-5 ' placeholder='Category' type="text" value={blogData.category} onChange={(e) => setBlogData({ ...blogData, category: e.target.value })} />


//                 <textarea style={{ color: "orange", marginTop: "20px", width: "300px" }} className='form-control ms-5 ' placeholder='Content' type="text" value={blogData.content} onChange={(e) => setBlogData({ ...blogData, content: e.target.value })} />




//               </form>

//             </div>
//           </div>




//         </Modal.Body>
//         <Modal.Footer>
//           <Button variant="secondary" onClick={handleClose1}>
//             Close
//           </Button>
//           <Button variant="primary" onClick={EditBlog}>
//             Save
//           </Button>
//         </Modal.Footer>
//       </Modal>








//     </>
//   )
// }

// export default EditBlog










import React, { useContext, useEffect, useState } from 'react'
import { FaEdit, FaTimes, FaHeading, FaUser, FaTag, FaFileAlt, FaSave, FaCamera, FaImage } from 'react-icons/fa'
import { Modal, Button } from 'react-bootstrap'
import { ToastContainer, toast } from 'react-toastify'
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
    setShow(false)
    resetForm()
  }

  const handleShow = () => {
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

    if (!title || !authorname || !category || !content) {
      toast.warning("Please fill all the fields")
      return
    }

    setIsLoading(true)

    const reqBody = new FormData()
    reqBody.append("title", title)
    reqBody.append("authorname", authorname)
    reqBody.append("category", category)
    reqBody.append("content", content)

    if (preview) {
      reqBody.append("blogImage", blogImage)
    } else {
      reqBody.append("blogImage", blog.blogImage)
    }

    const token = JSON.parse(sessionStorage.getItem("token"))

    if (token) {
      const reqHeader = {
        "Content-Type": "multipart/form-data",
        "Authorization": `Bearer ${token}`
      }

      try {
        const result = await updateBlogApi(blog._id, reqBody, reqHeader)

        if (result.status === 200) {
          toast.success("Blog updated successfully! 🎉")
          setEditResponse(result.data)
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
      toast.warning("Please login to update blog.")
      setIsLoading(false)
    }
  }

  const handleImage = (e) => {
    const file = e.target.files[0]
    if (file) {
      setBlogData({ ...blogData, blogImage: file })
    }
  }

  useEffect(() => {
    if (blogData.blogImage) {
      const url = URL.createObjectURL(blogData.blogImage)
      setPreview(url)
    }
  }, [blogData.blogImage])

  const getImageSrc = () => {
    if (preview) return preview
    if (blog?.blogImage) return `${serverUrl}/uploads/${blog.blogImage}`
    return null
  }

  return (
    <>
      {/* Edit Button */}
      <button className="edit-trigger-btn" onClick={handleShow} type="button">
        <FaEdit className="edit-icon" />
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
                {preview ? 'New image selected' : 'Current image shown'}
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
          <Button variant="secondary" className="btn-cancel-modal" onClick={handleClose}>
            Cancel
          </Button>
          <Button 
            variant="primary" 
            className="btn-submit-modal" 
            onClick={handleUpdateBlog}
            disabled={isLoading}
          >
            {isLoading ? (
              <span className="loader-small"></span>
            ) : (
              <>
                <FaSave className="btn-icon" />
                Update Blog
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

export default EditBlog