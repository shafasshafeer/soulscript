import React, { useContext, useEffect, useRef, useState } from 'react'
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { ToastContainer, toast } from 'react-toastify'
import { AddBlogApi } from '../services/allApis';
import { addContext } from '../context/ContextShare';










// const handleAddBlog= async(e)=>{

//   e.preventDefault()

// const {title,name,category,content}=blogDetails

// }




function AddBlog() {


  const fileInput = useRef(null)

  const [show, setShow] = useState(false);

  const [imgUrl, SetImgUrl] = useState("")

  const [blogDetails, setBlogDetails] = useState({

    title: "",
    authorname: "",
    category: "",
    content: "",
    blogImage: ""
  })

  const {setAddResponse} = useContext(addContext)


  const handleClose = () => {
    setShow(false);
    handleClose1()
  }

  const handleClose1 = () => {

    setBlogDetails({
      title: "",
      authorname: "",
      category: "",
      content: "",
      blogImage: ""
    })
    SetImgUrl("")

    if (fileInput.current) {
      fileInput.current.value = ""
    }


  }



  const handleAddBlog = async () => {

    const { title, authorname, category, content, blogImage } = blogDetails

    if (!title || !authorname || !category || !content || !blogImage) {

      toast.warning("please fill all the feilds")
    }

    else {
      const reqBody = new FormData()

      reqBody.append("title", title)
      reqBody.append("authorname", authorname)
      reqBody.append("category", category)
      reqBody.append("content", content)
      reqBody.append("blogImage", blogImage)



      const token =JSON.parse(sessionStorage.getItem("token"))

      if (token) {
        const reqHeader = {
          "Content-Type": "multipart/form-data",
          "Authorization": `Beare ${token}`
        }

        const result = await AddBlogApi(reqBody, reqHeader)
        // console.log(result);


        if(result.status == 200){
          toast.success("blog added succesfully")
          setAddResponse(result.data)
          handleClose()
        }
else{

  toast.warning("somthing wrong")
  handleClose()
}
      }

    }
  }







  const handleShow = () => setShow(true);

  const handleImage = (e) => {
    const file = e.target.files[0]


    if (file) {
      setBlogDetails({ ...blogDetails, blogImage: file })
    }

  }





  // const handleAddBlog = async (e) => {

  //   e.preventDefault()


  //   const { title, authorname, category, content } = blogDetails

  // }

  // console.log(blogDetails);


  useEffect(() => {

    if (blogDetails.blogImage) {
      const url = URL.createObjectURL(blogDetails.blogImage)
      SetImgUrl(url)
    }

  }, [blogDetails.blogImage])




  return (
    <>



      <button className='btn btn-warning' onClick={handleShow}> Add Blog</button>






      <Modal size='lg' show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title className='fw-bolder text-warning'>Soul Script</Modal.Title>
        </Modal.Header>
        <Modal.Body className='p-5'>
          <div className="row w-100">
            <div className="col-md-6 col-sm-12">
              <label>
                <input type="file" id='blogImage' style={{ display: "none" }} onChange={(e) => handleImage(e)} ref={fileInput} />
                <img src={imgUrl ? imgUrl : "https://webecreator.com/blog/wp-content/uploads/2018/06/main-qimg-c5f57fef8a38ebefafd305cf6a4c6d64.png"} alt="" width={'100%'} />
              </label>
            </div>
            <div className="col-md-6 col-sm-12">

              <form >

                <input style={{ color: "orange", marginTop: "60px" }} className='form-control ms-5 w-100 ' placeholder='title' type="text" onChange={(e) => setBlogDetails({ ...blogDetails, title: e.target.value })} value={blogDetails.title} />

                <input style={{ color: "orange", marginTop: "20px" }} className='form-control ms-5 w-100  ' placeholder='Author Name' type="text" onChange={(e) => setBlogDetails({ ...blogDetails, authorname: e.target.value })} value={blogDetails.authorname} />


                <input style={{ color: "orange", marginTop: "20px" }} className='form-control ms-5 w-100' placeholder='Category' type="text" onChange={(e) => setBlogDetails({ ...blogDetails, category: e.target.value })} value={blogDetails.category} />


                <textarea style={{ color: "orange", marginTop: "20px" }} className='form-control ms-5 w-100' placeholder='Content' type="text" onChange={(e) => setBlogDetails({ ...blogDetails, content: e.target.value })} value={blogDetails.content} />




              </form>
            </div>
          </div>





        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose1}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleAddBlog}>
            Add
          </Button>
        </Modal.Footer>
      </Modal>









      <ToastContainer />






    </>
  );





}




export default AddBlog