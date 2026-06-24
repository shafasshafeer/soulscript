// import React, { useEffect, useState } from 'react'
// import { FaArrowRight } from "react-icons/fa";
// import blogg from '../assets/blogg.png'
// import HomeBlog from '../components/HomeBlog';
// import { Link, Navigate } from 'react-router-dom';
// import TestimonialCard from '../components/TestimonialCard';
// import Slider from "react-slick";
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";
// import { getHomeBlogeApi, getTestimonialApi } from '../services/allApis';
// import BlogCard from '../components/BlogCard';


// function Home() {




//   const [token, setToken] = useState("")


//   const [homeBlog, setHomeBlog] = useState([])

//   const [getAlltestimonilas, setGetAllTestimonials]=useState([])


// const AllTestimonials = async()=>{
//   const result = await getTestimonialApi()
//   setGetAllTestimonials(result.data)
// }


//   const settings = {
//     dots: true,
//     infinite: true,
//     speed: 500,
//     slidesToShow: 3,
//     slidesToScroll: 3
//   };


//   const getHomeBlog = async () => {
//     const result = await getHomeBlogeApi()
// setHomeBlog(result.data)
//     // console.log(result);

//   }

// // console.log(homeBlog);


//   useEffect(() => {

//     if (sessionStorage.getItem("token")
//     ) {
//       setToken(sessionStorage.getItem("token"))
//     }

//     getHomeBlog()
//     AllTestimonials()

//   },[])

//   return (
//     <>

//       <div style={{ width: '100%', height: '300px' }} className='bg-warning'>

//         <div className="row">

//           <div className="col-lg-6">
//             <h1 className='fw-bolder text-light mt-5' style={{ textAlign: 'center', marginRight: '300px' }}>SoulScripts</h1>
//             <p className='fw-bolder text-light ms-5'>capture thoughts, publish stories and inspire  all in one place</p>
//             <div>
//               {!token ? <Link to={'register'}><button className='btn btn-light text-warning ms-5'>Get Started  <FaArrowRight /></button></Link> :
//                 <Link to={'Dashbord'}><button className='btn btn-light text-warning ms-5'>Blog-Dashboard  <FaArrowRight /></button></Link>}
//             </div>

//           </div>
//           <div className="col-lg-6">

//             <img className='ms-5' style={{ width: '400px', marginRight: '200px' }} src={blogg} alt="" />
//           </div>

//         </div>



//       </div>

//     <h1 className='text-warning fw-bolder'>Latest Blog</h1>


//    { homeBlog?.length>0? <div  className="row p-5">

// {homeBlog?.map((item)=>(<div   className="col-md-4 slider-container " key={item._id}>


// <   BlogCard  blog= {item}/>
// </div>))}
// <div className="col-lg-6"> 
// <Link to={'blog'}>
//     <button  style={{marginLeft:'400px'}} className='btn btn-ligh text-warning'>view All</button>
    
// </Link>
// </div>



// </div>:null}

//       <div className='mt-5'>



//         <h1 className='fw-bolder ms-5 text-warning'>What People Say</h1>
//         <p className='ms-5'>writers and Readers Love SoulScript  for its simplicity, creativity and freedom of expression</p>
//         <div >
//           <p className='ms-5 text-warning'> Real Stories , Real Voices</p>
//         </div>

//       </div>




//       <div className="slider-container">
//         {getAlltestimonilas?.length>0 ?<Slider {...settings}>
        
//          {getAlltestimonilas.map((item)=>(<div   className='px-3' key={item._id}>
//             <TestimonialCard testimonial={item} />
//           </div>)) }
//         </Slider> :<p>Nothing to display</p> }
//       </div>

//     </>
//   )
// }

// export default Home












import React, { useEffect, useState } from 'react'
import { FaArrowRight, FaPen, FaUsers, FaBookOpen, FaStar } from "react-icons/fa";
import { Link } from 'react-router-dom';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import blogg from '../assets/blogg.png'
import { getHomeBlogeApi, getTestimonialApi } from '../services/allApis';
import BlogCard from '../components/BlogCard';
import TestimonialCard from '../components/TestimonialCard';
import './Home.css'; // We'll create this CSS file

function Home() {
  const [token, setToken] = useState("")
  const [homeBlog, setHomeBlog] = useState([])
  const [getAlltestimonilas, setGetAllTestimonials] = useState([])

  const AllTestimonials = async () => {
    const result = await getTestimonialApi()
    setGetAllTestimonials(result.data)
  }

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    pauseOnHover: true,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        }
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        }
      }
    ]
  };

  const getHomeBlog = async () => {
    const result = await getHomeBlogeApi()
    setHomeBlog(result.data)
  }

  useEffect(() => {
    if (sessionStorage.getItem("token")) {
      setToken(sessionStorage.getItem("token"))
    }
    getHomeBlog()
    AllTestimonials()
  }, [])

  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero-section">
        {/* Background Particles */}
        <div className="particles-container">
          <div className="particle particle-1"></div>
          <div className="particle particle-2"></div>
          <div className="particle particle-3"></div>
        </div>

        <div className="hero-content">
          <div className="hero-grid">
            {/* Left Content */}
            <div className="hero-text">
              <div className="welcome-badge">
                ✦ Welcome to SoulScripts
              </div>
              
              <h1 className="hero-title">
                Capture Thoughts,
                <br />
                <span className="hero-title-gradient">
                  Publish Stories
                </span>
              </h1>
              
              <p className="hero-description">
                Capture thoughts, publish stories, and inspire millions — all in one place.
                Join thousands of writers sharing their voice with the world.
              </p>

              {/* Stats */}
              <div className="stats-container">
                <div className="stat-item">
                  <FaUsers className="stat-icon" />
                  <div>
                    <span className="stat-number">10K+</span>
                    <span className="stat-label">Writers</span>
                  </div>
                </div>
                <div className="stat-item">
                  <FaBookOpen className="stat-icon" />
                  <div>
                    <span className="stat-number">50K+</span>
                    <span className="stat-label">Stories</span>
                  </div>
                </div>
                <div className="stat-item">
                  <FaStar className="stat-icon" />
                  <div>
                    <span className="stat-number">4.9</span>
                    <span className="stat-label">Rating</span>
                  </div>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="cta-container">
                {!token ? (
                  <Link to='/register'>
                    <button className="btn-primary">
                      <span>Get Started</span>
                      <FaArrowRight className="btn-icon" />
                    </button>
                  </Link>
                ) : (
                  <Link to='/dashboard'>
                    <button className="btn-primary">
                      <FaPen className="btn-icon-rotate" />
                      <span>Blog Dashboard</span>
                    </button>
                  </Link>
                )}
                
                <Link to='/blog'>
                  <button className="btn-secondary">
                    Explore Blogs
                  </button>
                </Link>
              </div>
            </div>

            {/* Right Image */}
            <div className="hero-image">
              <div className="image-wrapper">
                <div className="image-glow"></div>
                <img 
                  className="hero-img"
                  src={blogg} 
                  alt="SoulScripts"
                />
                <div className="trending-badge">
                  ✨ Trending
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="scroll-indicator">
          <div className="scroll-wrapper">
            <div className="scroll-dot"></div>
          </div>
        </div>
      </section>

      {/* Latest Blogs Section */}
      {homeBlog?.length > 0 && (
        <section className="blogs-section">
          <div className="blogs-container">
            <div className="section-header">
              <span className="section-badge">Featured Content</span>
              <h2 className="section-title">
                Latest <span className="section-title-gradient">Blogs</span>
              </h2>
              <p className="section-description">
                Discover the most recent stories from our talented community
              </p>
            </div>

            <div className="blogs-grid">
              {homeBlog.slice(0, 3).map((item) => (
                <BlogCard key={item._id} blog={item} />
              ))}
            </div>

            <div className="view-all-container">
              <Link to='/blog'>
                <button className="btn-view-all">
                  <span>View All Blogs</span>
                  <FaArrowRight className="btn-icon" />
                </button>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Testimonials Section */}
      <section className="testimonials-section">
        <div className="testimonials-container">
          <div className="section-header">
            <span className="section-badge">Testimonials</span>
            <h2 className="section-title">
              What People <span className="section-title-gradient">Say</span>
            </h2>
            <p className="section-description">
              Writers and readers love SoulScript for its simplicity, creativity, and freedom of expression
            </p>
            <p className="testimonials-subtitle">
              ✦ Real Stories, Real Voices ✦
            </p>
          </div>

          <div className="slider-container">
            {getAlltestimonilas?.length > 0 ? (
              <Slider {...settings}>
                {getAlltestimonilas.map((item) => (
                  <div className="slider-item" key={item._id}>
                    <TestimonialCard testimonial={item} />
                  </div>
                ))}
              </Slider>
            ) : (
              <div className="empty-state">
                <p className="empty-title">No testimonials yet</p>
                <p className="empty-subtitle">Be the first to share your experience</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home