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

// ✅ FIXED: Delete Blog API with token
export const deleteBlogApi = async (id) => {
    try {
        // ✅ Get token from session storage
        const tokenData = sessionStorage.getItem("token")
        let token = null
        
        if (tokenData) {
            try {
                token = JSON.parse(tokenData)
            } catch (e) {
                token = tokenData
            }
        }
        
        console.log('🗑️ Delete Blog ID:', id)
        console.log('🔑 Token:', token ? 'Present' : 'Missing')
        
        // ✅ If no token, return error
        if (!token) {
            return {
                status: 401,
                success: false,
                error: 'Please login to delete a blog'
            }
        }
        
        // ✅ Create headers with token
        const reqHeader = {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        }
        
        return await axiosApi('DELETE', `${serverUrl}/deleteBlogs/${id}`, {}, reqHeader)
    } catch (error) {
        console.error('❌ Delete API error:', error)
        return {
            status: 500,
            success: false,
            data: null,
            error: error.message
        }
    }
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
  try {
    const tokenData = sessionStorage.getItem("token")
    let token = null
    
    if (tokenData) {
      try {
        token = JSON.parse(tokenData)
      } catch (e) {
        token = tokenData
      }
    }
    
    const reqHeader = {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`
    }
    
    return await axiosApi('DELETE', `${serverUrl}/deleteHistory/${id}`, {}, reqHeader)
  } catch (error) {
    console.error('❌ Delete History API error:', error)
    return {
      status: 500,
      success: false,
      data: null,
      error: error.message
    }
  }
}

// TESTIMONIAL APIS
export const AddTestimonialsApi = async (reqBody, reqHeader) => {
  return await axiosApi('POST', `${serverUrl}/addTestimonials`, reqBody, reqHeader)
}

export const getTestimonialApi = async () => {
  return await axiosApi('GET', `${serverUrl}/allTestimonials`, {}, {})
}