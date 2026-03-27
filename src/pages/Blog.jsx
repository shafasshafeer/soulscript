import React from 'react'
import Header from '../Header'
import { FaSearch } from "react-icons/fa";
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';


import { useState } from 'react';
// import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import BlogCard from '../components/BlogCard';
import { Link } from 'react-router-dom';
import { useEffect } from 'react';
import { AllblogsApi } from '../services/allApis';






function Blog() {



  const [token, setToken] = useState("")

  const [allBlog, setAllBlog] = useState([])

  const [searchKey, setSearchKey] = useState("")

  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);


  const allBlogs = async (searchKey) => {
    const result = await AllblogsApi(searchKey)
    setAllBlog(result.data)
  }

  useEffect(() => {
    if (sessionStorage.getItem("token")) {
      setToken(sessionStorage.getItem("token"))
    }
    allBlogs(searchKey)
  }, [searchKey])


  return (
    <>


      <Header />


      {token ? <div className='mt-5 text-warning' style={{ textAlign: 'center' }}>

        <h1 >
          All Blogs
        </h1>

        <div >
          <form action="">
            <div className='d-flex'> <input style={{ width: '500px', marginLeft: '500px' }} className='form-control border-4 ' placeholder='Search' type="search" onChange={(e)=>setSearchKey(e.target.value)} /> <i class="fa-solid fa-magnifying-glass trans"></i></div>
          </form>
        </div>

        {allBlog?.length > 0 ? <div className='row '>

          {allBlog?.map((item) => (

            <div className="col md-4 p-5" key={item._id}>
              <BlogCard blog={item} />
            </div>
          ))}




        </div> : <p>nothing to display</p>}







      </div>




        : <div style={{ textAlign: 'center' }}>


          <h1> page not found</h1>

          <p>you are not logined  please login...</p>

          <Link to={'/login'}> go to login page</Link>

        </div>
      }






    </>
  )
}

export default Blog