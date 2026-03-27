import React from 'react'
import TestimonialCard from '../components/TestimonialCard'

function TestimonialPage() {
  return (
    <>
    
    <h1 className='fw-bolder ms-5 text-warning'>What People Say</h1>
    <p className='ms-5'>writers and Readers Love SoulScript  for its simplicity, creativity and freedom of expression</p>
    <div >
       <p className='ms-5 text-warning'> Real Stories , Real Voices</p>
    </div>

<div>
    <div className="row">

      <div className="col-md-3"><TestimonialCard/></div>
      <div className="col-md-3"><TestimonialCard/></div>
      <div className="col-md-3"><TestimonialCard/></div>
      <div className="col-md-3"><TestimonialCard/></div>
    </div>
</div>    </>
  )
}

export default TestimonialPage