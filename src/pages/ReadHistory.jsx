// import React, { useEffect, useState } from 'react'
// import { MdDelete } from "react-icons/md";
// import { deleteBlogApi, deleteHistoryApi, readHistoryApi } from '../services/allApis';



// function ReadHistory() {


// const [historyDetails,setHistoryDetails]= useState([])

// const [deleteStatus,setDeleteStatus]=useState(false)



// const deleteHistory = async(id)=>{

//   const result= await deleteHistoryApi(id)
//   // console.log(result);

//   if(result.status==200){
//     setDeleteStatus(true)
//   }
  
// }


// const getHistory = async ()=>{

// const token = JSON.parse(sessionStorage.getItem("token"))

// if(token){

//  const reqHeader = {

//       "Content-Type": "application/json",
//        "Authorization": `Bearer ${token}`

//   }


//   const result = await readHistoryApi(reqHeader)

//   setHistoryDetails(result.data)
  


// }

// }


// useEffect(()=>{

//   getHistory()
//   setDeleteStatus(false)
// },[deleteStatus])


// // console.log(historyDetails);


//   return (
//     <>
    
//     <div style={{justifyContent:'center', alignItems:'center', textAlign:'center'}} >
//       <h1 className='text-warning'>Read History</h1>


// { historyDetails?.length>0 ? <table style={{marginLeft:'300px', marginTop:'50px'}} >

// <thead className='bg-warning'>

// <tr>
//   <th style={{width:'90px'}}>#</th>
//   <th style={{width:'280px'}}>Blog Title</th>
//   <th style={{width:'150px'}}> Author</th>
//   <th style={{width:'150px'}}> Read Time</th>
//   <th style={{width:'190px'}}> Action</th>
// </tr>

// </thead>

// { historyDetails?.map((item,index)=>(


// <tbody key={item._id}>
// <tr>
//  <td>{index+1}</td>
//  <td>{item.title}</td>
//  <td>{item.authorname}</td>
//  <td>{new Date(item.createdAt).toLocaleString()}</td>
//  <td><button  onClick={()=>deleteHistory(item._id)} className='btn btn-danger'><MdDelete /></button></td>
// </tr>

// </tbody>


// ))}


// </table> :<p>Nothing to display</p>} 


//     </div>
    
//     </>
//   )
// }

// export default ReadHistory












import React, { useEffect, useState } from 'react'
import { MdDelete } from "react-icons/md"  // ✅ Correct import - from 'react-icons/md'
import { FaHistory, FaTrash, FaBookOpen, FaUser, FaClock, FaArrowLeft } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { deleteHistoryApi, readHistoryApi } from '../services/allApis'
import './ReadHistory.css'

function ReadHistory() {
  const [historyDetails, setHistoryDetails] = useState([])
  const [deleteStatus, setDeleteStatus] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const deleteHistory = async (id) => {
    setIsLoading(true)
    try {
      const result = await deleteHistoryApi(id)
      if (result.status === 200) {
        setDeleteStatus(true)
        toast.success("History entry deleted successfully! 🗑️")
      }
    } catch (error) {
      console.error("Delete error:", error)
      toast.error("Failed to delete history entry")
    } finally {
      setIsLoading(false)
    }
  }

  const getHistory = async () => {
    const token = JSON.parse(sessionStorage.getItem("token"))

    if (token) {
      const reqHeader = {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      }

      try {
        const result = await readHistoryApi(reqHeader)
        setHistoryDetails(result.data)
      } catch (error) {
        console.error("Fetch error:", error)
        toast.error("Failed to load history")
      }
    }
  }

  useEffect(() => {
    getHistory()
    setDeleteStatus(false)
  }, [deleteStatus])

  // Format date
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  // Get initials for avatar
  const getInitials = (name) => {
    return name?.charAt(0)?.toUpperCase() || 'U'
  }

  return (
    <div className="read-history-page">
      <div className="read-history-container">
        {/* Header Section */}
        <div className="read-history-header">
          <div className="read-history-header-content">
            <Link to="/" className="back-btn">
              <FaArrowLeft className="back-icon" />
              Back to Dashboard
            </Link>
            <div className="read-history-title-section">
              <span className="read-history-badge">
                <FaHistory className="badge-icon" />
                Reading Activity
              </span>
              <h1 className="read-history-main-title">
                Read <span className="read-history-title-highlight">History</span>
              </h1>
              <p className="read-history-subtitle">
                Track all the blogs you've read
              </p>
            </div>
            <div className="read-history-stats">
              <div className="read-history-stat">
                <span className="stat-number">{historyDetails?.length || 0}</span>
                <span className="stat-label">Blogs Read</span>
              </div>
            </div>
          </div>
        </div>

        {/* History Table */}
        {historyDetails?.length > 0 ? (
          <div className="read-history-table-wrapper">
            <div className="read-history-table-scroll">
              <table className="read-history-table">
                <thead>
                  <tr>
                    <th className="col-id">#</th>
                    <th className="col-title">Blog Title</th>
                    <th className="col-author">Author</th>
                    <th className="col-time">Read Time</th>
                    <th className="col-action">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {historyDetails?.map((item, index) => (
                    <tr key={item._id}>
                      <td className="col-id">
                        <span className="row-number">{index + 1}</span>
                      </td>
                      <td className="col-title">
                        <div className="blog-title-cell">
                          <FaBookOpen className="title-icon" />
                          <span className="title-text">{item.title}</span>
                        </div>
                      </td>
                      <td className="col-author">
                        <div className="author-cell">
                          <div className="author-avatar">
                            {getInitials(item.authorname)}
                          </div>
                          <span>{item.authorname}</span>
                        </div>
                      </td>
                      <td className="col-time">
                        <div className="time-cell">
                          <FaClock className="time-icon" />
                          <span>{formatDate(item.createdAt)}</span>
                        </div>
                      </td>
                      <td className="col-action">
                        <button 
                          className="delete-btn" 
                          onClick={() => deleteHistory(item._id)}
                          disabled={isLoading}
                          title="Delete history entry"
                        >
                          <MdDelete className="delete-icon" />  {/* ✅ Now using MdDelete */}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="read-history-empty">
            <div className="read-history-empty-icon">📖</div>
            <h3 className="read-history-empty-title">No Reading History</h3>
            <p className="read-history-empty-text">
              You haven't read any blogs yet. Start exploring!
            </p>
            <Link to="/blog" className="read-history-empty-btn">
              <FaBookOpen className="btn-icon" />
              Explore Blogs
            </Link>
          </div>
        )}
      </div>

      <ToastContainer
        position="top-right"
        autoClose={1500}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
      />
    </div>
  )
}

export default ReadHistory