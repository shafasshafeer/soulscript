// services/axiosApi.js

import axios from 'axios'

export const axiosApi = async (reqMethod, url, reqBody, reqHeader) => {
  try {
    const reqConfig = {
      method: reqMethod,
      url: url,
      timeout: 60000,
    }

    let headers = { ...reqHeader }

    if (!headers || Object.keys(headers).length === 0) {
      headers = { "Content-Type": "application/json" }
    }

    // ✅ IMPORTANT: Remove Content-Type for FormData
    if (reqBody instanceof FormData) {
      delete headers['Content-Type']
    }

    reqConfig.headers = headers

    if (reqMethod === 'GET' || reqMethod === 'DELETE') {
      reqConfig.params = reqBody
    } else {
      reqConfig.data = reqBody
    }

    console.log('📤 API Request:', {
      method: reqMethod,
      url: url,
      headers: headers,
      bodyType: reqBody instanceof FormData ? 'FormData' : typeof reqBody,
    })

    const result = await axios(reqConfig)

    console.log('📥 API Response:', {
      status: result.status,
      data: result.data
    })

    return {
      status: result.status,
      data: result.data,
      success: true
    }

  } catch (error) {
    console.error('❌ API Error:', {
      message: error.message,
      status: error.response?.status,
      data: error.response?.data,
      config: error.config
    })

    let errorMessage = error.message
    if (error.response?.data) {
      if (typeof error.response.data === 'string') {
        errorMessage = error.response.data
      } else if (error.response.data.message) {
        errorMessage = error.response.data.message
      } else if (error.response.data.error) {
        errorMessage = error.response.data.error
      }
    }

    if (error.response) {
      return {
        status: error.response.status,
        data: error.response.data,
        error: errorMessage,
        success: false
      }
    } else if (error.request) {
      return {
        status: 503,
        error: 'Server is not responding. Please check your connection.',
        success: false
      }
    } else {
      return {
        status: 500,
        error: error.message,
        success: false
      }
    }
  }
}