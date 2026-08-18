import React, { useContext, useState } from 'react'
import login from '../assets/login.png'
import logo from '../assets/logo.png'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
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

  // Toast auto-dismiss is now handled by ToastContainer autoClose
  // We'll also ensure navigation happens after toast disappears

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
        toast.success("Registration successful! 🎉", {
          autoClose: 2000,
          onClose: () => navigate('/login')
        })
        setUserDetails({
          username: "",
          email: "",
          password: ""
        })
      } else if (result.status === 401) {
        toast.warning("User already exists! Please login.", {
          autoClose: 2000,
          onClose: () => navigate('/login')
        })
        setUserDetails({
          username: "",
          email: "",
          password: ""
        })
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
        toast.success("Login successful! Welcome back! 🎉", {
          autoClose: 2000,
          onClose: () => {
            setLoginResponse(true)
            setUserDetails({
              username: "",
              email: "",
              password: ""
            })
            sessionStorage.setItem("existingUser", JSON.stringify(result.data.existingUser))
            sessionStorage.setItem("token", JSON.stringify(result.data.token))
            navigate('/')
          }
        })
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
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </div>
  )
}

export default Auth