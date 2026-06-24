// import React, { useContext, useState } from 'react'
// import login from '../assets/login.png'
// import logo from '../assets/logo.png'
// import { Link, Navigate, useNavigate } from 'react-router-dom'
// import { ToastContainer, toast } from 'react-toastify'
// import { loginApi, registerApi } from '../services/allApis'
// import { loginContext } from '../context/ContextShare'


// function Auth({ register }) {



//     const { setLoginResponse } = useContext(loginContext)

//     const navigate = useNavigate()

//     const [userDetails, setUserDetails] = useState({
//         username: "",
//         email: "",
//         password: ""
//     })


//     const handleRegister = async (e) => {
//         e.preventDefault()


//         const { username, email, password } = userDetails

//         // console.log(username);



//         if (!username || !email || !password) {
//             toast.info("please fill all the fields")
//         }
//         else {
//             const result = await registerApi(userDetails)
//             //   console.log(result);
//             if (result.status == 201) {
//                 toast.success("registration successfull")

//                 setUserDetails({
//                     username: "",
//                     email: "",
//                     password: ""
//                 })



//                 navigate(
//                     '/login'
//                 )



//             }

//             else if (result.status == 401) {

//                 toast.warning("already exist!!!")


//                 setUserDetails({
//                     username: "",
//                     email: "",
//                     password: ""
//                 })



//                 navigate(
//                     '/login'
//                 )


//             }

//             else {
//                 toast.warning("something wrong")
//                 setUserDetails({
//                     username: "",
//                     email: "",
//                     password: ""
//                 })
//             }




//         }
//     }



//     // const handleLogin = async (e) => {


//     //     e.preventDefault()

//     //     const { email, password } = userDetails

//     //     if (!email || !password) {

//     //         toast.info("Please fill all the fields")
//     //     }

//     //     else {
//     //         const result = await loginApi({ email, password })



//     //         if (result.status == 200) {
//     //             toast.success("Login successfull")


//     //             setUserDetails(
//     //                 {
//     //                     username: "",
//     //                     email: "",
//     //                     password: ""
//     //                 }
//     //             )

//     //             sessionStorage.setItem("ExistingUser",JSON.stringify(result.data.existingUser))

//     //             sessionStorage.setItem("token",JSON.stringify(result.data.token))

//     //             navigate('/')
//     //         }

//     //     }
//     // }



//     const handleLogin = async (e) => {

//         e.preventDefault()

//         const { email, password } = userDetails

//         if (!email || !password) {
//             toast.info("please fill all the fields")
//         }

//         else {
//             const result = await loginApi({ email, password })

//             if (result.status == 200) {
//                 toast.success("login successfull")
//                 setLoginResponse(true)
//                 setUserDetails({
//                     username: "",
//                     email: "",
//                     password: ""
//                 })

//                 // console.log(result);


//                 sessionStorage.setItem("existingUser", JSON.stringify(result.data.existingUser))
//                 sessionStorage.setItem("token", JSON.stringify(result.data.token))

//                 setTimeout(() => {
//                     navigate('/')
//                 }, 1500)


//             }

//             else {
//                 toast.warning("something wrong")
//             }


//         }


//     }


//     return (
//         <>



//             <div className="row">


//                 <div className="col-md-6">

//                     <img className='mt-5 ms-5' style={{ width: '500px', paddingTop: '100px' }} src={login} alt="" />


//                 </div>



//                 <div className="col-md-4">

//                     <img className='ms-5' style={{ width: '150px' }} src={logo} alt="" />

//                     <h2 className='fw-bolder ms-5'>Soul Script</h2>
//                     {register ?
//                         <h5 className='fw-bolder text-warning ms-5 mt-5' >Sign Up to your Account</h5> :
//                         <h5 className='fw-bolder text-warning ms-5' >Sign in to your Account</h5>
//                     }


//                     <div className='mt-5'>
//                         <form >
//                             {register && <div>
//                                 <input className='form-control border-warning border-4 ' placeholder='Username' type="text" onChange={(e) => setUserDetails({ ...userDetails, username: e.target.value })} value={userDetails.username} />

//                             </div>}

//                             <div>
//                                 <input className='form-control border-warning border-4 mt-4' placeholder='email' type="email" onChange={(e) => setUserDetails({ ...userDetails, email: e.target.value })} value={userDetails.email} />

//                             </div>

//                             <div>
//                                 <input className='form-control border-warning border-4 mt-4 ' placeholder='Password' type="password" onChange={(e) => setUserDetails({ ...userDetails, password: e.target.value })} value={userDetails.password} />

//                             </div>
//                         </form>

//                         {register ? <div>

//                             <button onClick={(e) => handleRegister(e)} style={{ width: '350px' }} className='btn btn-warning fw-bolder ms-5 mt-5'>Register</button>

//                             <div>
//                                 <p className='ms-5'>  Already a User ?  click here to <Link to={'/login'}>Login</Link></p>
//                             </div>
//                         </div>
//                             :
//                             <div>

//                                 <button style={{ width: '350px' }} className='btn btn-warning fw-bolder ms-5 mt-3' onClick={(e) => handleLogin(e)}>Login</button>

//                                 <div>
//                                     <p className='ms-5'>  New User ?  click here to <Link to={'/register'}>Register</Link></p>
//                                 </div>
//                             </div>}

//                     </div>


//                 </div>


//                 <div className="col-md-2"></div>

//             </div>




//             <ToastContainer
//                 position="top-right"
//                 autoClose={1000}

//                 theme="light"
//             />



//         </>
//     )
// }

// export default Auth
























import React, { useContext, useState } from 'react'
import login from '../assets/login.png'
import logo from '../assets/logo.png'
import { Link, useNavigate } from 'react-router-dom'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { loginApi, registerApi } from '../services/allApis'
import { loginContext } from '../context/ContextShare'
import { FaUser, FaEnvelope, FaLock, FaArrowRight, FaGoogle, FaFacebook, FaTwitter } from 'react-icons/fa'
import './Auth.css'

function Auth({ register }) {
  const { setLoginResponse } = useContext(loginContext)
  const navigate = useNavigate()

  const [userDetails, setUserDetails] = useState({
    username: "",
    email: "",
    password: ""
  })

  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleRegister = async (e) => {
    e.preventDefault()
    setIsLoading(true)

    const { username, email, password } = userDetails

    if (!username || !email || !password) {
      toast.info("Please fill all the fields")
      setIsLoading(false)
      return
    }

    try {
      const result = await registerApi(userDetails)
      
      if (result.status === 201) {
        toast.success("Registration successful! 🎉")
        setUserDetails({
          username: "",
          email: "",
          password: ""
        })
        setTimeout(() => navigate('/login'), 1500)
      } else if (result.status === 401) {
        toast.warning("User already exists! Please login.")
        setUserDetails({
          username: "",
          email: "",
          password: ""
        })
        setTimeout(() => navigate('/login'), 1500)
      } else {
        toast.warning("Something went wrong. Please try again.")
      }
    } catch (error) {
      toast.error("Network error. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleLogin = async (e) => {
    e.preventDefault()
    setIsLoading(true)

    const { email, password } = userDetails

    if (!email || !password) {
      toast.info("Please fill all the fields")
      setIsLoading(false)
      return
    }

    try {
      const result = await loginApi({ email, password })

      if (result.status === 200) {
        toast.success("Login successful! Welcome back! 🎉")
        setLoginResponse(true)
        setUserDetails({
          username: "",
          email: "",
          password: ""
        })

        sessionStorage.setItem("existingUser", JSON.stringify(result.data.existingUser))
        sessionStorage.setItem("token", JSON.stringify(result.data.token))

        setTimeout(() => navigate('/'), 1500)
      } else {
        toast.warning("Invalid credentials. Please try again.")
      }
    } catch (error) {
      toast.error("Network error. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-wrapper">
        {/* Left Side - Image/Brand */}
        <div className="auth-left">
          <div className="auth-left-content">
            <div className="auth-brand">
              <h1 className="auth-brand-name">
                Soul<span className="brand-highlight">Script</span>
              </h1>
              <p className="auth-brand-tagline">
                {register 
                  ? "Join our community of writers" 
                  : "Welcome back to your creative space"}
              </p>
            </div>
            
            <div className="auth-image-wrapper">
              <div className="auth-image-glow"></div>
              <img 
                className="auth-image" 
                src={login} 
                alt="SoulScript" 
              />
            </div>

            <div className="auth-features">
              <div className="feature-item">
                <span className="feature-dot"></span>
                <span>Share your stories</span>
              </div>
              <div className="feature-item">
                <span className="feature-dot"></span>
                <span>Connect with readers</span>
              </div>
              <div className="feature-item">
                <span className="feature-dot"></span>
                <span>Get inspired daily</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="auth-right">
          <div className="auth-form-container">
            {/* Logo */}
            <div className="auth-logo-wrapper">
              <img className="auth-logo" src={logo} alt="SoulScript" />
              <h2 className="auth-title">
                {register ? 'Create Account' : 'Welcome Back'}
              </h2>
              <p className="auth-subtitle">
                {register 
                  ? 'Start your journey with SoulScript' 
                  : 'Sign in to continue your journey'}
              </p>
            </div>

            {/* Form */}
            <form className="auth-form" onSubmit={register ? handleRegister : handleLogin}>
              {register && (
                <div className="form-group">
                  <div className="input-wrapper">
                    <FaUser className="input-icon" />
                    <input
                      className="form-input"
                      placeholder="Username"
                      type="text"
                      onChange={(e) => setUserDetails({ ...userDetails, username: e.target.value })}
                      value={userDetails.username}
                      required
                    />
                  </div>
                </div>
              )}

              <div className="form-group">
                <div className="input-wrapper">
                  <FaEnvelope className="input-icon" />
                  <input
                    className="form-input"
                    placeholder="Email Address"
                    type="email"
                    onChange={(e) => setUserDetails({ ...userDetails, email: e.target.value })}
                    value={userDetails.email}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <div className="input-wrapper">
                  <FaLock className="input-icon" />
                  <input
                    className="form-input"
                    placeholder="Password"
                    type={showPassword ? "text" : "password"}
                    onChange={(e) => setUserDetails({ ...userDetails, password: e.target.value })}
                    value={userDetails.password}
                    required
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? '👁️' : '👁️‍🗨️'}
                  </button>
                </div>
              </div>

              {!register && (
                <div className="form-options">
                  <label className="remember-me">
                    <input type="checkbox" />
                    <span>Remember me</span>
                  </label>
                  <a href="#" className="forgot-password">Forgot Password?</a>
                </div>
              )}

              <button
                type="submit"
                className="submit-btn"
                disabled={isLoading}
              >
                {isLoading ? (
                  <span className="loader"></span>
                ) : (
                  <>
                    {register ? 'Create Account' : 'Sign In'}
                    <FaArrowRight className="btn-icon" />
                  </>
                )}
              </button>
            </form>

            {/* Social Login */}
            <div className="social-section">
              <div className="divider">
                <span>Or continue with</span>
              </div>
              <div className="social-buttons">
                <button className="social-btn google">
                  <FaGoogle />
                </button>
                <button className="social-btn facebook">
                  <FaFacebook />
                </button>
                <button className="social-btn twitter">
                  <FaTwitter />
                </button>
              </div>
            </div>

            {/* Footer Link */}
            <div className="auth-footer">
              <p>
                {register ? 'Already have an account?' : "Don't have an account?"}
                <Link to={register ? '/login' : '/register'} className="auth-link">
                  {register ? ' Sign In' : ' Sign Up'}
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>

      <ToastContainer
        position="top-right"
        autoClose={1500}
        hideProgressBar={false}
        newestOnTop={false}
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

export default Auth