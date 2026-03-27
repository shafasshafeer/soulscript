import React from 'react'
import logo from '../src/assets/logo.png'
function Footer() {
  return (
    <>
    
    

<footer className='container bg-light mt-5'>

<div className='row'>


<div style={{textAlign:'center'}} className="col-lg-4 ">

    <img style={{width:'100px'}} src={logo} alt="" />
    <h1>My Blogs</h1>
    <p>sharing ideas and stories to around the world</p>
</div>
<div style={{display:'flex', flexDirection:'column',gap:'20px', textAlign:'center'}} className="col-lg-4 mt-5"> 

    <a href=""> <i className="fa-solid fa-house"></i>home</a>
    <a href=""><i className="fa-solid fa-address-book"></i> contact</a>
    <a href=""><i className="fa-solid fa-address-card"></i>about</a>
    <a href=""><i className="fa-solid fa-blog"></i>blogs</a>
</div>
<div  style={{display:'flex', flexDirection:'column', gap:'20px', textAlign:'center'}} className="col-lg-4 mt-5">

<a href=""><i className="fa-brands fa-twitter"></i>twitter</a>
<a href=""><i className="fa-brands fa-whatsapp"></i>whatsapp</a>
<a href=""><i className="fa-brands fa-facebook"></i>facebook</a>
<a href=""><i className="fa-brands fa-instagram"></i>instagram</a>

</div>
<div className="col-lg-4"></div>



    <hr className="border-secondary" />

        <div className="text-center">
          <small>© {new Date().getFullYear()} MyBlog. All rights reserved.</small>
        </div>
</div>

</footer>

    
    
    </>
  )
}

export default Footer