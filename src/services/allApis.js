// import { serverUrl } from "./ServerUrl"

// import {axiosApi} from './axiosApi'


// export const registerApi = async (reqbody) => {
//     return await axiosApi('POST', `${serverUrl}/register`, reqbody, "")
// }


// export const loginApi = async(reqbody)=>{
//     return await axiosApi('POST',`${serverUrl}/login`,reqbody,"")
// }

// export const AddBlogApi = async(reqBody,reqHeader)=>{
//     return await axiosApi('POST',`${serverUrl}/Addblog`,reqBody,reqHeader)
// }

// export const getHomeBlogeApi = async()=>{
//     return await axiosApi('GET',`${serverUrl}/homeBlog`,"","")
// }

// export const AllblogsApi = async(searchKey)=>{
//     return await axiosApi('GET',`${serverUrl}/Allblogs?search=${searchKey}`,"","")
// }

// export const myBlogApi = async(reqHeader)=>{
//     return await axiosApi('GET',`${serverUrl}/userBlogs`,"",reqHeader)
// }

// export const deleteBlogApi = async (id)=>{
//     return await axiosApi('DELETE',`${serverUrl}/deleteBlogs/${id}`)
// }


// export const updateBlogApi = async(id,reqBody,reqHeader)=>{
//     return await axiosApi("PUT",`${serverUrl}/update-blog/${id}`,reqBody,reqHeader)
// }

// export const updateProfileApi = async(reqbody,reqHeader)=>{
//     return await axiosApi("PUT",`${serverUrl}/userProfile`,reqbody,reqHeader)
// }

// export const historyApi = async (reqBody,reqHeader)=>{
//     return await axiosApi("POST",`${serverUrl}/addHistory`,reqBody,reqHeader)
// }


// export const readHistoryApi = async (reqHeader)=>{
//     return await axiosApi("GET",`${serverUrl}/readhistory`,"",reqHeader)
// }

// export const deleteHistoryApi = async(id)=>{
//     return await axiosApi("DELETE",`${serverUrl}/deleteHistory/${id}`,{},"")
// }


// export const AddTestimonialsApi = async (reqBody,reqHeader)=>{
//     return await axiosApi("POST",`${serverUrl}/addTestimonials`,reqBody,reqHeader)
// }

// export const getTestimonialApi = async ()=>{
//     return await axiosApi("GET",`${serverUrl}/allTestimonials`,"","")
// }


// services/allApis.js

import { serverUrl } from "./ServerUrl"
import { axiosApi } from './axiosApi'

// AUTH APIS
export const registerApi = async (reqbody) => {
  return await axiosApi('POST', `${serverUrl}/register`, reqbody, {
    "Content-Type": "application/json"
  })
}

export const loginApi = async (reqbody) => {
  return await axiosApi('POST', `${serverUrl}/login`, reqbody, {
    "Content-Type": "application/json"
  })
}

// BLOG APIS
export const AddBlogApi = async (reqBody, reqHeader) => {
  // Remove Content-Type from headers for FormData
  const headers = { ...reqHeader }
  delete headers['Content-Type']
  
  return await axiosApi('POST', `${serverUrl}/Addblog`, reqBody, headers)
}

export const getHomeBlogeApi = async () => {
  return await axiosApi('GET', `${serverUrl}/homeBlog`, {}, {})
}

export const AllblogsApi = async (searchKey) => {
  return await axiosApi('GET', `${serverUrl}/Allblogs?search=${searchKey || ''}`, {}, {})
}

export const myBlogApi = async (reqHeader) => {
  return await axiosApi('GET', `${serverUrl}/userBlogs`, {}, reqHeader)
}

export const deleteBlogApi = async (id) => {
  return await axiosApi('DELETE', `${serverUrl}/deleteBlogs/${id}`, {})
}

export const updateBlogApi = async (id, reqBody, reqHeader) => {
  const headers = { ...reqHeader }
  delete headers['Content-Type']
  
  return await axiosApi('PUT', `${serverUrl}/update-blog/${id}`, reqBody, headers)
}

// PROFILE API
export const updateProfileApi = async (reqBody, reqHeader) => {
  const headers = { ...reqHeader }
  delete headers['Content-Type']
  
  return await axiosApi('PUT', `${serverUrl}/userProfile`, reqBody, headers)
}

// HISTORY APIS
export const historyApi = async (reqBody, reqHeader) => {
  return await axiosApi('POST', `${serverUrl}/addHistory`, reqBody, reqHeader)
}

export const readHistoryApi = async (reqHeader) => {
  return await axiosApi('GET', `${serverUrl}/readhistory`, {}, reqHeader)
}

export const deleteHistoryApi = async (id) => {
  return await axiosApi('DELETE', `${serverUrl}/deleteHistory/${id}`, {})
}

// TESTIMONIAL APIS
export const AddTestimonialsApi = async (reqBody, reqHeader) => {
  return await axiosApi('POST', `${serverUrl}/addTestimonials`, reqBody, reqHeader)
}

export const getTestimonialApi = async () => {
  return await axiosApi('GET', `${serverUrl}/allTestimonials`, {}, {})
}