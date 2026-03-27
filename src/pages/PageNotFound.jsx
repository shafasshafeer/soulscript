import React from 'react'
import { Link } from 'react-router-dom'

function PageNotFound() {
  return (
    <>



<div className='d-flex justify-content-center align-items-center' style={{width:'100%',height:'100vh'}}>


<div className='row'>

  <div className="col-md-1"></div>
    <div className="col-md-10">

      <img style={{width:'100%', height:'450px'}} src="https://images.squarespace-cdn.com/content/v1/6006dd43893bc73c30c23d0d/1611062696335-6GPMFGGT0LNC898XH6OS/ezgif.com-crop.gif" alt="" />
      <h1 className='mt-3 text-center' style={{fontWeight:'800'}}>Look like your lost</h1>
      <h4 className='text-center'> the page you are looking is unavailable</h4>

<Link to={'/'}>

  <button className='btn btn-warning mt-5 ms-5 ' >Back to home</button>
</Link>

    </div>
  <div className="col-md-1"></div>

</div>

</div>






    </>
  )
}

export default PageNotFound