import React, { useEffect, useState } from 'react'
import { FaArrowRight } from "react-icons/fa";
import blogg from '../assets/blogg.png'
import HomeBlog from '../components/HomeBlog';
import { Link, Navigate } from 'react-router-dom';
import TestimonialCard from '../components/TestimonialCard';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { getHomeBlogeApi, getTestimonialApi } from '../services/allApis';
import BlogCard from '../components/BlogCard';


function Home() {




  const [token, setToken] = useState("")


  const [homeBlog, setHomeBlog] = useState([])

  const [getAlltestimonilas, setGetAllTestimonials]=useState([])


const AllTestimonials = async()=>{
  const result = await getTestimonialApi()
  setGetAllTestimonials(result.data)
}


  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 3
  };


  const getHomeBlog = async () => {
    const result = await getHomeBlogeApi()
setHomeBlog(result.data)
    // console.log(result);

  }

// console.log(homeBlog);


  useEffect(() => {

    if (sessionStorage.getItem("token")
    ) {
      setToken(sessionStorage.getItem("token"))
    }

    getHomeBlog()
    AllTestimonials()

  },[])

  return (
    <>

      <div style={{ width: '100%', height: '300px' }} className='bg-warning'>

        <div className="row">

          <div className="col-lg-6">
            <h1 className='fw-bolder text-light mt-5' style={{ textAlign: 'center', marginRight: '300px' }}>SoulScripts</h1>
            <p className='fw-bolder text-light ms-5'>capture thoughts, publish stories and inspire  all in one place</p>
            <div>
              {!token ? <Link to={'register'}><button className='btn btn-light text-warning ms-5'>Get Started  <FaArrowRight /></button></Link> :
                <Link to={'Dashbord'}><button className='btn btn-light text-warning ms-5'>Blog-Dashboard  <FaArrowRight /></button></Link>}
            </div>

          </div>
          <div className="col-lg-6">

            <img className='ms-5' style={{ width: '400px', marginRight: '200px' }} src={blogg} alt="" />
          </div>

        </div>



      </div>

    <h1 className='text-warning fw-bolder'>Latest Blog</h1>


   { homeBlog?.length>0? <div  className="row p-5">

{homeBlog?.map((item)=>(<div   className="col-md-4 slider-container " key={item._id}>


<   BlogCard  blog= {item}/>
</div>))}
<div className="col-lg-6"> 
<Link to={'blog'}>
    <button  style={{marginLeft:'400px'}} className='btn btn-ligh text-warning'>view All</button>
    
</Link>
</div>



</div>:null}

      <div className='mt-5'>



        <h1 className='fw-bolder ms-5 text-warning'>What People Say</h1>
        <p className='ms-5'>writers and Readers Love SoulScript  for its simplicity, creativity and freedom of expression</p>
        <div >
          <p className='ms-5 text-warning'> Real Stories , Real Voices</p>
        </div>

      </div>




      <div className="slider-container">
        {getAlltestimonilas?.length>0 ?<Slider {...settings}>
        
         {getAlltestimonilas.map((item)=>(<div   className='px-3' key={item._id}>
            <TestimonialCard testimonial={item} />
          </div>)) }
        </Slider> :<p>Nothing to display</p> }
      </div>

    </>
  )
}

export default Home