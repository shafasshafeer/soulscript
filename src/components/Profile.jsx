// import React, { useContext, useEffect } from 'react'
// import { useState } from 'react';
// import Button from 'react-bootstrap/Button';
// import Card from 'react-bootstrap/Card';
// import Collapse from 'react-bootstrap/Collapse';
// import { CgProfile } from "react-icons/cg";
// import { FaChevronUp } from "react-icons/fa";
// import { FaChevronDown } from "react-icons/fa";
// import { serverUrl } from '../services/ServerUrl';
// import { toast } from 'react-toastify';
// import { updateProfileApi } from '../services/allApis';
// import { profileContext } from '../context/ContextShare';


// function Profile() {



//   const [open, setOpen] = useState(false);


//   const [profileData, setProfileData] = useState({
//     username: "",
//     phoneNumber: "",
//     email: "",
//     password: "",
//     profileImage: ""

//   })



//   const [existingImage, setExistingImage] = useState("")

//   const [preview, setPreview] = useState("")

//     const {setProfileResponse}=useContext(profileContext)
  


//   const updateProfile = async () => {


//     const { email, password, phoneNumber, username, profileImage } = profileData

//     if (!username || !phoneNumber ) {

//       toast.warning("please fill all the feilds")

//     }

//     else {

//       const reqBody = new FormData()

//       reqBody.append("username", username),
//         reqBody.append("phoneNumber", phoneNumber),
//         reqBody.append("email", email),
//         reqBody.append("password", password)

//       preview ? reqBody.append("profileImage", profileImage) : reqBody.append("profileImage", existingImage)



//       const token = JSON.parse(sessionStorage.getItem("token"))

//       if (token) {

//         const reqHeader = {
//           "Content-Type": "multipart/form-data",
//           "Authorization": `Bearer ${token}`

//         }


//         try {

//           const result = await updateProfileApi(reqBody, reqHeader)

//           sessionStorage.setItem("existingUser", JSON.stringify(result.data))

          
//           setExistingImage("")

//           // console.log(result);


//           toast.success("profile updated successfully")

//           setProfileResponse(result.data)
          

//         } catch (error) {
//           // console.log(error);

//         }

//       }

//     }



//   }





//   useEffect(() => {


//     if (sessionStorage.getItem("existingUser")) {
//       const user = JSON.parse(sessionStorage.getItem("existingUser"))
//       // console.log(user);

//       setProfileData({
//         ...profileData, username: user.username,
//         email: user.email,
//         password: user.password,
//         phoneNumber: user.phoneNumber

//       })

//       setExistingImage(user.profileImage)

//     }
//   }, [])



//   useEffect(() => {
//     if (profileData.profileImage) {
//       setPreview(URL.createObjectURL(profileData.profileImage))
//     }
//   }, [profileData.profileImage])


//   // console.log(existingImage);




//   return (
//     <>


//       <div className='mt-5'>

//         <Button style={{ marginLeft: '130px' }}
//           onClick={() => setOpen(!open)}
//           aria-controls="example-collapse-text"
//           aria-expanded={open}

//         >


//           <span>   Auther Profile {open ? <FaChevronUp /> : <FaChevronDown />}</span>
//         </Button>


//         <div style={{ minHeight: '150px', marginTop: '30px' }} className='d-flex justify-content-center align-items-center'>
//           <Collapse in={open} >
//             <div id="example-collapse-text">
//               <form>


//                 <label htmlFor='prfImg'>


//                   <div style={{ textAlign: 'center', width: '400px' }}>
//                     <img style={{ width: '250px', height: '250px' }} src={preview ? preview : existingImage ? `${serverUrl}/uploads/${existingImage}` : "https://png.pngtree.com/png-clipart/20230927/original/pngtree-man-avatar-image-for-profile-png-image_13001882.png"} alt="" />

//                     <input type="file" style={{ display: "none" }} id='prfImg' onChange={(e) => setProfileData({ ...profileData, profileImage: e.target.files[0] })} />


//                   </div>
//                 </label>



//                 <div className='mt-5'>


//                   <input className='form-control border-3 bg-light w-80' placeholder='Name' type="text" onChange={(e) => setProfileData({ ...profileData, username: e.target.value })} value={profileData.username} />


//                 </div>

//                 <div className='mt-5'>


//                   <input className='form-control border-3 bg-light w-80' placeholder='9876543' type="text" onChange={(e) => setProfileData({ ...profileData, phoneNumber: e.target.value })} value={profileData.phoneNumber} />


//                 </div>

//                 <div className='mt-3'>
//                   <button onClick={updateProfile} className='btn btn-info' type='button'> Update Author Details</button>
//                 </div>

//               </form>
//             </div>
//           </Collapse>
//         </div>







//       </div>


//     </>
//   )
// }

// export default Profile













import React, { useContext, useEffect, useState } from 'react'
import { FaChevronUp, FaChevronDown, FaUser, FaPhone, FaEnvelope, FaLock, FaCamera, FaSave, FaUserEdit } from 'react-icons/fa'
import { toast } from 'react-toastify'
import { serverUrl } from '../services/ServerUrl'
import { updateProfileApi } from '../services/allApis'
import { profileContext } from '../context/ContextShare'
import './Profile.css'

function Profile() {
  const [open, setOpen] = useState(false)
  const [profileData, setProfileData] = useState({
    username: "",
    phoneNumber: "",
    email: "",
    password: "",
    profileImage: ""
  })
  const [existingImage, setExistingImage] = useState("")
  const [preview, setPreview] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const { setProfileResponse } = useContext(profileContext)

  const updateProfile = async () => {
    const { username, phoneNumber, email, password, profileImage } = profileData

    if (!username || !phoneNumber) {
      toast.warning("Please fill all the fields")
      return
    }

    setIsLoading(true)

    const reqBody = new FormData()
    reqBody.append("username", username)
    reqBody.append("phoneNumber", phoneNumber)
    reqBody.append("email", email)
    reqBody.append("password", password)
    
    if (preview) {
      reqBody.append("profileImage", profileImage)
    } else {
      reqBody.append("profileImage", existingImage)
    }

    const token = JSON.parse(sessionStorage.getItem("token"))

    if (token) {
      const reqHeader = {
        "Content-Type": "multipart/form-data",
        "Authorization": `Bearer ${token}`
      }

      try {
        const result = await updateProfileApi(reqBody, reqHeader)
        
        if (result.status === 200) {
          sessionStorage.setItem("existingUser", JSON.stringify(result.data))
          setExistingImage("")
          toast.success("Profile updated successfully! 🎉")
          setProfileResponse(result.data)
          
          // Update local state with new data
          setProfileData({
            ...profileData,
            username: result.data.username,
            phoneNumber: result.data.phoneNumber,
            email: result.data.email,
            password: result.data.password
          })
          setExistingImage(result.data.profileImage)
          setPreview("")
        } else {
          toast.error("Failed to update profile. Please try again.")
        }
      } catch (error) {
        toast.error("Network error. Please try again.")
      } finally {
        setIsLoading(false)
      }
    } else {
      toast.warning("Please login to update profile.")
      setIsLoading(false)
    }
  }

  useEffect(() => {
    if (sessionStorage.getItem("existingUser")) {
      const user = JSON.parse(sessionStorage.getItem("existingUser"))
      setProfileData({
        ...profileData,
        username: user.username || "",
        email: user.email || "",
        password: user.password || "",
        phoneNumber: user.phoneNumber || ""
      })
      setExistingImage(user.profileImage || "")
    }
  }, [])

  useEffect(() => {
    if (profileData.profileImage) {
      setPreview(URL.createObjectURL(profileData.profileImage))
    }
  }, [profileData.profileImage])

  // Get profile image source
  const getProfileImage = () => {
    if (preview) return preview
    if (existingImage) return `${serverUrl}/uploads/${existingImage}`
    return "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect width='200' height='200' fill='%231a0a0a'/%3E%3Ctext x='100' y='120' font-size='80' text-anchor='middle' fill='%23f59e0b'%3E👤%3C/text%3E%3C/svg%3E"
  }

  return (
    <div className="profile-wrapper">
      {/* Toggle Button */}
      <button 
        className={`profile-toggle-btn ${open ? 'active' : ''}`}
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        <FaUserEdit className="toggle-icon" />
        <span>Author Profile</span>
        {open ? <FaChevronUp className="chevron-icon" /> : <FaChevronDown className="chevron-icon" />}
      </button>

      {/* Profile Content */}
      <div className={`profile-collapse ${open ? 'open' : ''}`}>
        <div className="profile-card">
          <form className="profile-form">
            {/* Profile Image */}
            <div className="profile-image-section">
              <label htmlFor="prfImg" className="profile-image-label">
                <div className="profile-image-wrapper">
                  <img 
                    className="profile-image" 
                    src={getProfileImage()} 
                    alt="Profile" 
                  />
                  <div className="profile-image-overlay">
                    <FaCamera className="camera-icon" />
                    <span>Change Photo</span>
                  </div>
                </div>
                <input 
                  type="file" 
                  style={{ display: "none" }} 
                  id="prfImg" 
                  accept="image/*"
                  onChange={(e) => setProfileData({ ...profileData, profileImage: e.target.files[0] })} 
                />
              </label>
            </div>

            {/* Form Fields */}
            <div className="profile-fields">
              <div className="form-field">
                <div className="field-icon-wrapper">
                  <FaUser className="field-icon" />
                </div>
                <input 
                  className="form-input-premium" 
                  placeholder="Full Name" 
                  type="text" 
                  onChange={(e) => setProfileData({ ...profileData, username: e.target.value })} 
                  value={profileData.username} 
                />
              </div>

              <div className="form-field">
                <div className="field-icon-wrapper">
                  <FaPhone className="field-icon" />
                </div>
                <input 
                  className="form-input-premium" 
                  placeholder="Phone Number" 
                  type="text" 
                  onChange={(e) => setProfileData({ ...profileData, phoneNumber: e.target.value })} 
                  value={profileData.phoneNumber} 
                />
              </div>

              <div className="form-field">
                <div className="field-icon-wrapper">
                  <FaEnvelope className="field-icon" />
                </div>
                <input 
                  className="form-input-premium" 
                  placeholder="Email" 
                  type="email" 
                  value={profileData.email} 
                  disabled 
                />
              </div>

              <div className="form-field">
                <div className="field-icon-wrapper">
                  <FaLock className="field-icon" />
                </div>
                <input 
                  className="form-input-premium" 
                  placeholder="Password" 
                  type="password" 
                  value={profileData.password} 
                  disabled 
                />
              </div>
            </div>

            {/* Update Button */}
            <button 
              className="update-btn" 
              type="button" 
              onClick={updateProfile}
              disabled={isLoading}
            >
              {isLoading ? (
                <span className="loader-small"></span>
              ) : (
                <>
                  <FaSave className="btn-icon" />
                  Update Profile
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Profile