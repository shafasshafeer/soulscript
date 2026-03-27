
import { Route,Routes } from 'react-router-dom'
import './App.css'
import Footer from './Footer'
import Header from './Header'
import Home from './pages/Home'
import Auth from './pages/Auth'
import Blog from './pages/Blog'
import TestimonialPage from './pages/TestimonialPage'
import Dashbord from './pages/Dashbord'
import ReadHistory from './pages/ReadHistory'
import PageNotFound from './pages/PageNotFound'
import { ToastContainer } from 'react-toastify'
import { useContext } from 'react'
import { loginContext } from './context/ContextShare'



function App() {



const {loginResponse}=useContext(loginContext)


  return (
    <>

      {/* <Header />

      <Footer /> */}



      <ToastContainer style={{zIndex:"10000"}} />


      <Routes>

        <Route path='/' element={<Home />} />
        <Route path='register' element={<Auth register />} />
        <Route path='login' element={<Auth />} />
        <Route path='blog' element={<Blog />} />
        <Route path='testimonial' element={<TestimonialPage />} />
        <Route path='dashbord' element={loginResponse?<Dashbord />:<PageNotFound /> } />
        <Route path='readhistory' element={<ReadHistory />} />
        <Route path='pgn' element={<PageNotFound />} />

      </Routes>

      <Footer/>

    </>
  )
}

export default App
