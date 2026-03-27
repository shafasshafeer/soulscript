import React, { useContext } from 'react'
import logo  from './assets/logo.png'
import { FaPowerOff } from "react-icons/fa6";
import { Navigate, useNavigate } from 'react-router-dom';
import { loginContext } from './context/ContextShare';

function Header() {
const {setLoginResponse}= useContext(loginContext)

const navigate=useNavigate()

  const logoutButton = ()=>{
    sessionStorage.removeItem("existingUser")
    sessionStorage.removeItem("token")
    
    setLoginResponse(false)

    navigate("/")
  }

  return (
    <>
    <nav className='navbar bg-light'>
        <div>
<img className='ms-4' style={{width:'100px'}} src={logo} alt="" />
<h1>BLOG APP</h1>

        </div>


        <div>
            <button  onClick={logoutButton} style={{marginRight:'100px'}} className='btn btn-danger  '><FaPowerOff />Logout</button>
        </div>
    </nav>
    
    </>
  )
}

export default Header