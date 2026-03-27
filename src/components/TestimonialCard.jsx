import React from 'react'
import profile from '../assets/profile.png'
import { FaStar } from "react-icons/fa";
import { serverUrl } from '../services/ServerUrl';

function TestimonialCard({testimonial}) {
  return (
    <>

      <div>


        <div className="card border-1 box-shadow bg-light p-5">

          <div style={{ display: 'flex', justifyContent: 'space-evenly' }}>
            <img className='ms-2 mt-3' style={{ width: '100px' }} src={testimonial.userId.profileImage?`${serverUrl}/uploads/${testimonial.userId.profileImage}`: {profile}} alt="" />

            <div>

              <h2 className='ms-4 mt-4'>{testimonial.userId.username}</h2>
              <p className='ms-4'>
                Verified Reader


              </p>  </div>



          </div>

          <hr />


          <h3 className='fw-bolder text-warning'>feedback:</h3>
          <p>{testimonial.feedback}</p>


          <div className='ms-3'>
            <span>{"⭐".repeat(testimonial.rating)}</span>

            <button className='btn btn-success ms-3'>{testimonial.rating==5?"Excellent":testimonial.rating==4?"Average":testimonial.rating==3?"Good":"poor"}</button>

          </div>



        </div>






      </div>



    </>
  )
}

export default TestimonialCard