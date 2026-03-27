import React, { useContext, useEffect } from 'react'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Collapse from 'react-bootstrap/Collapse';
import { CgProfile } from "react-icons/cg";
import { FaChevronUp } from "react-icons/fa";
import { FaChevronDown } from "react-icons/fa";
import { serverUrl } from '../services/ServerUrl';
import { toast } from 'react-toastify';
import { updateProfileApi } from '../services/allApis';
import { profileContext } from '../context/ContextShare';


function Profile() {



  const [open, setOpen] = useState(false);


  const [profileData, setProfileData] = useState({
    username: "",
    phoneNumber: "",
    email: "",
    password: "",
    profileImage: ""

  })



  const [existingImage, setExistingImage] = useState("")

  const [preview, setPreview] = useState("")

    const {setProfileResponse}=useContext(profileContext)
  


  const updateProfile = async () => {


    const { email, password, phoneNumber, username, profileImage } = profileData

    if (!username || !phoneNumber ) {

      toast.warning("please fill all the feilds")

    }

    else {

      const reqBody = new FormData()

      reqBody.append("username", username),
        reqBody.append("phoneNumber", phoneNumber),
        reqBody.append("email", email),
        reqBody.append("password", password)

      preview ? reqBody.append("profileImage", profileImage) : reqBody.append("profileImage", existingImage)



      const token = JSON.parse(sessionStorage.getItem("token"))

      if (token) {

        const reqHeader = {
          "Content-Type": "multipart/form-data",
          "Authorization": `Bearer ${token}`

        }


        try {

          const result = await updateProfileApi(reqBody, reqHeader)

          sessionStorage.setItem("existingUser", JSON.stringify(result.data))

          
          setExistingImage("")

          // console.log(result);


          toast.success("profile updated successfully")

          setProfileResponse(result.data)
          

        } catch (error) {
          // console.log(error);

        }

      }

    }



  }





  useEffect(() => {


    if (sessionStorage.getItem("existingUser")) {
      const user = JSON.parse(sessionStorage.getItem("existingUser"))
      // console.log(user);

      setProfileData({
        ...profileData, username: user.username,
        email: user.email,
        password: user.password,
        phoneNumber: user.phoneNumber

      })

      setExistingImage(user.profileImage)

    }
  }, [])



  useEffect(() => {
    if (profileData.profileImage) {
      setPreview(URL.createObjectURL(profileData.profileImage))
    }
  }, [profileData.profileImage])


  // console.log(existingImage);




  return (
    <>


      <div className='mt-5'>

        <Button style={{ marginLeft: '130px' }}
          onClick={() => setOpen(!open)}
          aria-controls="example-collapse-text"
          aria-expanded={open}

        >


          <span>   Auther Profile {open ? <FaChevronUp /> : <FaChevronDown />}</span>
        </Button>


        <div style={{ minHeight: '150px', marginTop: '30px' }} className='d-flex justify-content-center align-items-center'>
          <Collapse in={open} >
            <div id="example-collapse-text">
              <form>


                <label htmlFor='prfImg'>


                  <div style={{ textAlign: 'center', width: '400px' }}>
                    <img style={{ width: '250px', height: '250px' }} src={preview ? preview : existingImage ? `${serverUrl}/uploads/${existingImage}` : "https://png.pngtree.com/png-clipart/20230927/original/pngtree-man-avatar-image-for-profile-png-image_13001882.png"} alt="" />

                    <input type="file" style={{ display: "none" }} id='prfImg' onChange={(e) => setProfileData({ ...profileData, profileImage: e.target.files[0] })} />


                  </div>
                </label>



                <div className='mt-5'>


                  <input className='form-control border-3 bg-light w-80' placeholder='Name' type="text" onChange={(e) => setProfileData({ ...profileData, username: e.target.value })} value={profileData.username} />


                </div>

                <div className='mt-5'>


                  <input className='form-control border-3 bg-light w-80' placeholder='9876543' type="text" onChange={(e) => setProfileData({ ...profileData, phoneNumber: e.target.value })} value={profileData.phoneNumber} />


                </div>

                <div className='mt-3'>
                  <button onClick={updateProfile} className='btn btn-info' type='button'> Update Author Details</button>
                </div>

              </form>
            </div>
          </Collapse>
        </div>







      </div>


    </>
  )
}

export default Profile