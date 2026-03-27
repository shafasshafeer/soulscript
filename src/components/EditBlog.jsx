import React, { useContext, useEffect, useState } from 'react'
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { FaEdit } from "react-icons/fa";
import { serverUrl } from '../services/ServerUrl';
import { toast } from 'react-toastify';
import { updateBlogApi } from '../services/allApis';
import { editContext } from '../context/ContextShare';

function EditBlog({ blog }) {



  const [blogData, setBlogData] = useState({
    title: blog?.title,
    authorname: blog?.authorname,
    category: blog?.category,
    content: blog?.content,
    blogImage: ""
  })

  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

   const {setEditResponse} = useContext(editContext)


  const [preview, setPreview] = useState({
    
  })
  // const [editStatus,setEditStatus]=useState(false)


  // console.log(blog);


  const handleClose1 = () => {
    setBlogData({
      title: blog?.title,
      authorname: blog?.authorname,
      category: blog?.category,
      content: blog?.content,
      blogImage: ""
    })

    setPreview("")

  }







  const EditBlog = async () => {

    const { title, authorname, category, content, blogImage } = blogData

    if (!title || !authorname || !category || !content || !blogImage) {
      toast.warning("please fill all the fields")
    }
    else {
      const reqBody = new FormData()
      reqBody.append("title", title)
      reqBody.append("authorname", authorname)
      reqBody.append("category", category)
      reqBody.append("content", content)

      { preview ? reqBody.append("blogImage", blogData.blogImage) : reqBody.append("blogImage", blog.blogImage) }


      const token = JSON.parse(sessionStorage.getItem("token"))

      if (token) {
        const reqHeader = {
          "Content-Type": "multipart/form-data",
          "Authorization": `Bearer ${token}`
        }

        try {
          
          const result = await updateBlogApi(blog._id, reqBody, reqHeader)
          // console.log(result);


          if(result.status==200){
            toast.success("Blog Updated successfully")
                   
              setEditResponse(result.data)

          }
          else{
            toast.warning("something wrong")
          }

        } catch (error) {
          // console.log(error);

        }

        handleClose()



      }




    }
  }



  useEffect(() => {
    if (blogData.blogImage) {

      const url = URL.createObjectURL(blogData.blogImage)

      setPreview(url)
    }
          // setEditStatus(false)

  }, [blogData.blogImage])

  return (
    <>




      {/* <button className='btn btn-warning' onClick={handleShow}> edit Blog</button> */}
      <   FaEdit onClick={handleShow} />





      <Modal size='lg' show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title className='fw-bolder text-warning'>Soul Script</Modal.Title>
        </Modal.Header>
        <Modal.Body>


          <div style={{ display: "flex" }}>

            <div>
              <label htmlFor='prjimg'>
                <img style={{ width: '400px' }} src={preview ? preview : `${serverUrl}/uploads/${blog.blogImage}`} alt="" />
              </label>

              <input type="file" style={{ display: "none" }} id='prjimg' onChange={(e) => setBlogData({ ...blogData, blogImage: e.target.files[0] })} />
            </div>

            <div>
              <form >

                <input style={{ color: "orange", marginTop: "60px", width: "300px" }} className='form-control ms-5  ' placeholder='title' type="text" value={blogData.title} onChange={(e) => setBlogData({ ...blogData, title: e.target.value })} />

                <input style={{ color: "orange", marginTop: "20px", width: "300px" }} className='form-control ms-5  ' placeholder='Author Name' type="text" value={blogData.authorname} onChange={(e) => setBlogData({ ...blogData, authorname: e.target.value })} />


                <input style={{ color: "orange", marginTop: "20px", width: "300px" }} className='form-control ms-5 ' placeholder='Category' type="text" value={blogData.category} onChange={(e) => setBlogData({ ...blogData, category: e.target.value })} />


                <textarea style={{ color: "orange", marginTop: "20px", width: "300px" }} className='form-control ms-5 ' placeholder='Content' type="text" value={blogData.content} onChange={(e) => setBlogData({ ...blogData, content: e.target.value })} />




              </form>

            </div>
          </div>




        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose1}>
            Close
          </Button>
          <Button variant="primary" onClick={EditBlog}>
            Save
          </Button>
        </Modal.Footer>
      </Modal>








    </>
  )
}

export default EditBlog