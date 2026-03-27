import React from 'react'
import Profile from '../components/Profile'
import AddBlog from '../components/AddBlog'
import MyBlog from '../components/MyBlog'
import Header from '../Header'
import { Form, Link } from 'react-router-dom'
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { useState } from 'react';
import { toast, ToastContainer } from 'react-toastify'
import { AddTestimonialsApi } from '../services/allApis'

function Dashbord() {





  const [testimonialData, setTestimonialData] = useState({
    feedback: "",
    rating: ""
  })

  const [show, setShow] = useState(false);

  const handleClose = () => {
    setTestimonialData({
      feedback: "",
      rating: ""
    })
    setShow(false);
  }
  const handleShow = () => setShow(true);


  const handleClose1 = () => {
    setTestimonialData({
      feedback: "",
      rating: ""
    })
  }

  const addTestimonial = async () => {

    const { feedback, rating } = testimonialData
    if (!feedback || !rating) {

      toast.warning("please fill all the fields")

      return

    }

    const token = JSON.parse(sessionStorage.getItem("token")
    )

    if (token) {

      const reqHeader = {

        "Content-Type": "Application/json",
        "Authorization": `Bearer ${token}`
      }


      const result = await AddTestimonialsApi(testimonialData, reqHeader)


   

        if (result.status == 200) {
          toast.success("testimonial added successfully")
          setTestimonialData({
      feedback: "",
      rating: ""
    })
          handleClose()
        }
else{

  toast.error("somthing wrong")
}
     






    }

  }


  return (
    <>


      <Header />


      {/* <AddBlog/> */}

      <div className="row px-5">
        <div className="col-md-8 mt-5 px-3">
          <MyBlog />
        </div>

        <div className="col-md-4">
          <Profile />
        </div>
      </div>


      <div className="row">
        <div className="col-md-6 mt-5">

          <Link to={'/readhistory'}>
            <button style={{ width: "300px" }} className='btn btn-success ms-5'>
              Read History
            </button>

          </Link>

          {/* <Link to={'/testimonial'}>
  <button style={{width:"300px"}} className='btn btn-primary ms-5 '>
   Testimonials
  </button>
</Link> */}



          <Button className='ms-5' variant="primary" onClick={handleShow}>
            Add Review
          </Button>

          <Modal show={show} onHide={handleClose}>
            <Modal.Header closeButton>
              <Modal.Title>add review to blogs</Modal.Title>
            </Modal.Header>

            <Modal.Body>

              <form >
                <input value={testimonialData.feedback} onChange={(e) => setTestimonialData({ ...testimonialData, feedback: e.target.value })} style={{ width: "300px", height: "" }} className='mt-3' placeholder='feedback' type="text" />

                <select value={testimonialData.rating} onChange={(e) => setTestimonialData({ ...testimonialData, rating: e.target.value })} className='mt-2' >

                  <option>choose your rating</option>
                  <option value="5">Excellent</option>
                  <option value="4">good</option>
                  <option value="3">average</option>
                  <option value="2">bad</option>

                </select>

              </form>

            </Modal.Body>
            <Modal.Footer>
              <Button variant="secondary" onClick={handleClose1}>
                Cancel
              </Button>
              <Button variant="primary" onClick={addTestimonial}>
                Add Review
              </Button>
            </Modal.Footer>
          </Modal>

        </div>
        <div className="col-md-6 mt-5">


        </div>
      </div>

    </>








  )
}

export default Dashbord