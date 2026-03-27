import React, { useContext, useState } from 'react'
import login from '../assets/login.png'
import logo from '../assets/logo.png'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { ToastContainer, toast } from 'react-toastify'
import { loginApi, registerApi } from '../services/allApis'
import { loginContext } from '../context/ContextShare'


function Auth({ register }) {



    const { setLoginResponse } = useContext(loginContext)

    const navigate = useNavigate()

    const [userDetails, setUserDetails] = useState({
        username: "",
        email: "",
        password: ""
    })


    const handleRegister = async (e) => {
        e.preventDefault()


        const { username, email, password } = userDetails

        // console.log(username);



        if (!username || !email || !password) {
            toast.info("please fill all the fields")
        }
        else {
            const result = await registerApi(userDetails)
            //   console.log(result);
            if (result.status == 201) {
                toast.success("registration successfull")

                setUserDetails({
                    username: "",
                    email: "",
                    password: ""
                })



                navigate(
                    '/login'
                )



            }

            else if (result.status == 401) {

                toast.warning("already exist!!!")


                setUserDetails({
                    username: "",
                    email: "",
                    password: ""
                })



                navigate(
                    '/login'
                )


            }

            else {
                toast.warning("something wrong")
                setUserDetails({
                    username: "",
                    email: "",
                    password: ""
                })
            }




        }
    }



    // const handleLogin = async (e) => {


    //     e.preventDefault()

    //     const { email, password } = userDetails

    //     if (!email || !password) {

    //         toast.info("Please fill all the fields")
    //     }

    //     else {
    //         const result = await loginApi({ email, password })



    //         if (result.status == 200) {
    //             toast.success("Login successfull")


    //             setUserDetails(
    //                 {
    //                     username: "",
    //                     email: "",
    //                     password: ""
    //                 }
    //             )

    //             sessionStorage.setItem("ExistingUser",JSON.stringify(result.data.existingUser))

    //             sessionStorage.setItem("token",JSON.stringify(result.data.token))

    //             navigate('/')
    //         }

    //     }
    // }



    const handleLogin = async (e) => {

        e.preventDefault()

        const { email, password } = userDetails

        if (!email || !password) {
            toast.info("please fill all the fields")
        }

        else {
            const result = await loginApi({ email, password })

            if (result.status == 200) {
                toast.success("login successfull")
                setLoginResponse(true)
                setUserDetails({
                    username: "",
                    email: "",
                    password: ""
                })

                // console.log(result);


                sessionStorage.setItem("existingUser", JSON.stringify(result.data.existingUser))
                sessionStorage.setItem("token", JSON.stringify(result.data.token))

                setTimeout(() => {
                    navigate('/')
                }, 1500)


            }

            else {
                toast.warning("something wrong")
            }


        }


    }


    return (
        <>



            <div className="row">


                <div className="col-md-6">

                    <img className='mt-5 ms-5' style={{ width: '500px', paddingTop: '100px' }} src={login} alt="" />


                </div>



                <div className="col-md-4">

                    <img className='ms-5' style={{ width: '150px' }} src={logo} alt="" />

                    <h2 className='fw-bolder ms-5'>Soul Script</h2>
                    {register ?
                        <h5 className='fw-bolder text-warning ms-5 mt-5' >Sign Up to your Account</h5> :
                        <h5 className='fw-bolder text-warning ms-5' >Sign in to your Account</h5>
                    }


                    <div className='mt-5'>
                        <form >
                            {register && <div>
                                <input className='form-control border-warning border-4 ' placeholder='Username' type="text" onChange={(e) => setUserDetails({ ...userDetails, username: e.target.value })} value={userDetails.username} />

                            </div>}

                            <div>
                                <input className='form-control border-warning border-4 mt-4' placeholder='email' type="email" onChange={(e) => setUserDetails({ ...userDetails, email: e.target.value })} value={userDetails.email} />

                            </div>

                            <div>
                                <input className='form-control border-warning border-4 mt-4 ' placeholder='Password' type="password" onChange={(e) => setUserDetails({ ...userDetails, password: e.target.value })} value={userDetails.password} />

                            </div>
                        </form>

                        {register ? <div>

                            <button onClick={(e) => handleRegister(e)} style={{ width: '350px' }} className='btn btn-warning fw-bolder ms-5 mt-5'>Register</button>

                            <div>
                                <p className='ms-5'>  Already a User ?  click here to <Link to={'/login'}>Login</Link></p>
                            </div>
                        </div>
                            :
                            <div>

                                <button style={{ width: '350px' }} className='btn btn-warning fw-bolder ms-5 mt-3' onClick={(e) => handleLogin(e)}>Login</button>

                                <div>
                                    <p className='ms-5'>  New User ?  click here to <Link to={'/register'}>Register</Link></p>
                                </div>
                            </div>}

                    </div>


                </div>


                <div className="col-md-2"></div>

            </div>




            <ToastContainer
                position="top-right"
                autoClose={1000}

                theme="light"
            />



        </>
    )
}

export default Auth