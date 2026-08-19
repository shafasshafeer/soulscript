import React, { useContext, useEffect, useState } from 'react'
import { FaChevronUp, FaChevronDown, FaUser, FaPhone, FaEnvelope, FaLock, FaCamera, FaSave, FaUserEdit } from 'react-icons/fa'
import { toast } from 'react-toastify'  // ✅ Only import toast
import 'react-toastify/dist/ReactToastify.css'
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

  // ✅ FIXED: Safe function to get token - handles "undefined" string
  const getSafeToken = () => {
    try {
      const tokenData = sessionStorage.getItem("token")
      // Check for null, undefined, or the string "undefined"
      if (!tokenData || tokenData === 'undefined' || tokenData === 'null') {
        return null
      }
      return JSON.parse(tokenData)
    } catch (error) {
      console.error('Error parsing token:', error)
      return null
    }
  }

  // ✅ FIXED: Safe function to get user - handles "undefined" string
  const getSafeUser = () => {
    try {
      const userData = sessionStorage.getItem("existingUser")
      // Check for null, undefined, or the string "undefined"
      if (!userData || userData === 'undefined' || userData === 'null') {
        return null
      }
      return JSON.parse(userData)
    } catch (error) {
      console.error('Error parsing user data:', error)
      return null
    }
  }

  const updateProfile = async () => {
    const { username, phoneNumber, email, password, profileImage } = profileData

    if (!username || !phoneNumber) {
      toast.warning("Please fill all the fields", {
        autoClose: 2000
      })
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

    // ✅ FIXED: Use safe token function
    const token = getSafeToken()

    if (token) {
      const reqHeader = {
        "Authorization": `Bearer ${token}`  // ✅ Remove Content-Type
      }

      try {
        const result = await updateProfileApi(reqBody, reqHeader)
        
        if (result.status === 200) {
          sessionStorage.setItem("existingUser", JSON.stringify(result.data))
          setExistingImage("")
          
          toast.success("Profile updated successfully! 🎉", {
            autoClose: 1500
          })
          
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
          toast.error("Failed to update profile. Please try again.", {
            autoClose: 2000
          })
        }
      } catch (error) {
        toast.error("Network error. Please try again.", {
          autoClose: 2000
        })
      } finally {
        setIsLoading(false)
      }
    } else {
      toast.warning("Please login to update profile.", {
        autoClose: 2000
      })
      setIsLoading(false)
    }
  }

  // ✅ FIXED: Safe user parsing
  useEffect(() => {
    const user = getSafeUser()
    if (user) {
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

  // Generate SVG fallback avatar (Light theme)
  const generateFallbackAvatar = (name = 'User') => {
    const initials = name.split(' ').map(word => word[0]).join('').toUpperCase().slice(0, 2)
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" width="200" height="200">
        <defs>
          <linearGradient id="avatarGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:#667eea;stop-opacity:1" />
            <stop offset="100%" style="stop-color:#764ba2;stop-opacity:1" />
          </linearGradient>
        </defs>
        <rect width="200" height="200" rx="100" fill="url(#avatarGrad)" />
        <text x="100" y="130" font-family="Arial" font-size="72" text-anchor="middle" fill="white" font-weight="bold">
          ${initials || '👤'}
        </text>
      </svg>
    `)}`
  }

  // Get profile image source
  const getProfileImage = () => {
    if (preview) return preview
    if (existingImage) return `${serverUrl}/uploads/${existingImage}`
    return generateFallbackAvatar(profileData.username || 'User')
  }

  return (
    <>
      <div className="profile-wrapper">
        {/* Toggle Button */}
        <button 
          className={`profile-toggle-btn ${open ? 'active' : ''}`}
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          type="button"
        >
          <FaUserEdit className="toggle-icon" />
          <span>Author Profile</span>
          {open ? <FaChevronUp className="chevron-icon" /> : <FaChevronDown className="chevron-icon" />}
        </button>

        {/* Profile Content */}
        <div className={`profile-collapse ${open ? 'open' : ''}`}>
          <div className="profile-card">
            <form className="profile-form" onSubmit={(e) => e.preventDefault()}>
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

      {/* ❌ REMOVED ToastContainer from here */}
    </>
  )
}

export default Profile