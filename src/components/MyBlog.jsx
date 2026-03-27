import React, { useState, useEffect, useContext } from 'react'
import { createRequestHandler, Link } from 'react-router-dom'
import { FaRegEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import AddBlog from './AddBlog';
import EditBlog from './EditBlog';
import { deleteBlogApi, myBlogApi } from '../services/allApis';
import { addContext, editContext, profileContext } from '../context/ContextShare';









function MyBlog() {

  const [myblogs, setMyBlogs] = useState([]);

  const { addResponse } = useContext(addContext)

  const { editResponse } = useContext(editContext)

  const {profileResponse}=useContext(profileContext)

  const [deleteStatus, setDeleteStatus] = useState(false)

  const [username,setUsername] = useState("")


  const DeleteBlog = async (id) => {

    const result = await deleteBlogApi(id)

    if (result.status == 200) {
      setDeleteStatus(true)
    }

  }




  const UserBlog = async () => {



    const token = JSON.parse(sessionStorage.getItem("token"))

    if (token) {

      const reqHeader = {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      }

      const result = await myBlogApi(reqHeader)

      // console.log(result);

      setMyBlogs(result.data)


    }








  }


  useEffect(() => {

    UserBlog()
    setDeleteStatus(false)

  }, [addResponse, deleteStatus, editResponse])



useEffect(()=>{

  setUsername(JSON.parse(sessionStorage.getItem("existingUser")).username)



},[profileResponse])




  return (
    <>

      <div className='card border-2 shadow ms-5 pb-5 px-4 '>


        <div style={{ display: 'flex', justifyContent: "space-between", marginRight: '50px' }} className='mt-3'>
 
          <h1>Welcome <span className='text-warning'>{username}</span></h1>
          <div className='d-flex'>
            
  
  
            <span><AddBlog /></span>
  
          </div>

          
        </div>

        <h3 className='ms-5'>My Blogs</h3>


        {myblogs?.length > 0 ? <div className='card bg-light ms-5'>
          {myblogs?.map((item) => (
            <div className='px-3' style={{ display: 'flex', justifyContent: 'space-between' }} key={item._id}>
              <div className='mt-3'>
                <h3 className='text-info'>{item.title}</h3>
                <p>{item.authorname} <span className='text-danger'> {new Date(item.createdAt).toLocaleDateString()}</span></p>

              </div>

              <div>

                <button style={{ marginTop: '30px' }} className=' btn text-info '><  EditBlog blog={item} /></button>

                <button style={{ marginTop: '30px' }} className=' btn text-danger ' onClick={() => DeleteBlog(item._id)}><MdDelete /></button>

              </div>

            </div>
          ))
          }
        </div> : <p>Nothing to display</p>}


      </div>























    </>
  )
}

export default MyBlog