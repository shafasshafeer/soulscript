// services/ServerUrl.js

// ✅ Backend URL on Render
const RENDER_URL = 'https://blog-server-1-bjz6.onrender.com'

// ✅ Frontend URL on Vercel (for CORS)
const VERCEL_URL = 'https://your-frontend-name.vercel.app' // Replace with your actual Vercel URL

// ✅ Automatically detect environment
export const serverUrl = process.env.NODE_ENV === 'production' 
    ? RENDER_URL 
    : 'http://localhost:5000'

// Or use environment variable (recommended)
// export const serverUrl = process.env.REACT_APP_API_URL || 'http://localhost:5000'

console.log(`🌐 Server URL (${process.env.NODE_ENV}):`, serverUrl)