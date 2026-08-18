import React, { useEffect, useState } from 'react'
import { MdDelete } from "react-icons/md"
import { FaHistory, FaTrash, FaBookOpen, FaUser, FaClock, FaArrowLeft, FaSearch } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { deleteHistoryApi, readHistoryApi } from '../services/allApis'
import './ReadHistory.css'

function ReadHistory() {
  const [historyDetails, setHistoryDetails] = useState([])
  const [deleteStatus, setDeleteStatus] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [filteredHistory, setFilteredHistory] = useState([])

  const deleteHistory = async (id) => {
    setIsLoading(true)
    try {
      const result = await deleteHistoryApi(id)
      if (result.status === 200) {
        setDeleteStatus(true)
        toast.success("History entry deleted successfully! 🗑️", {
          autoClose: 2000
        })
      }
    } catch (error) {
      console.error("Delete error:", error)
      toast.error("Failed to delete history entry", {
        autoClose: 2000
      })
    } finally {
      setIsLoading(false)
    }
  }

  const getHistory = async () => {
    const token = JSON.parse(sessionStorage.getItem("token"))

    if (token) {
      const reqHeader = {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      }

      try {
        const result = await readHistoryApi(reqHeader)
        setHistoryDetails(result.data)
        setFilteredHistory(result.data)
      } catch (error) {
        console.error("Fetch error:", error)
        toast.error("Failed to load history", {
          autoClose: 2000
        })
      }
    }
  }

  useEffect(() => {
    getHistory()
    setDeleteStatus(false)
  }, [deleteStatus])

  useEffect(() => {
    if (searchTerm.trim() === "") {
      setFilteredHistory(historyDetails)
    } else {
      const filtered = historyDetails.filter(item =>
        item.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.authorname?.toLowerCase().includes(searchTerm.toLowerCase())
      )
      setFilteredHistory(filtered)
    }
  }, [searchTerm, historyDetails])

  // Format date
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  // Get initials for avatar
  const getInitials = (name) => {
    return name?.charAt(0)?.toUpperCase() || 'U'
  }

  // Get random color for avatar
  const getAvatarColor = (name) => {
    const colors = ['#667eea', '#764ba2', '#f093fb', '#f5576c', '#4facfe', '#00f2fe', '#f6d365', '#fda085']
    const index = name?.length % colors.length || 0
    return colors[index]
  }

  return (
    <div className="read-history-page">
      <div className="read-history-container">
        {/* Header Section */}
        <div className="read-history-header">
          <div className="read-history-header-content">
            <Link to="/dashboard" className="back-btn">
              <FaArrowLeft className="back-icon" />
              Back to Dashboard
            </Link>
            <div className="read-history-title-section">
              <span className="read-history-badge">
                <FaHistory className="badge-icon" />
                Reading Activity
              </span>
              <h1 className="read-history-main-title">
                Read <span className="read-history-title-highlight">History</span>
              </h1>
              <p className="read-history-subtitle">
                Track all the blogs you've read
              </p>
            </div>
            <div className="read-history-stats">
              <div className="read-history-stat">
                <span className="stat-number">{historyDetails?.length || 0}</span>
                <span className="stat-label">Blogs Read</span>
              </div>
            </div>
          </div>

          {/* Search Bar */}
          <div className="read-history-search-wrapper">
            <div className="read-history-search-container">
              <FaSearch className="search-icon" />
              <input
                className="search-input"
                type="text"
                placeholder="Search by title or author..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              {searchTerm && (
                <button 
                  className="search-clear"
                  onClick={() => setSearchTerm("")}
                  type="button"
                >
                  ✕
                </button>
              )}
            </div>
          </div>
        </div>

        {/* History Table */}
        {filteredHistory?.length > 0 ? (
          <div className="read-history-table-wrapper">
            <div className="table-header-info">
              <span className="results-count">
                Showing {filteredHistory.length} of {historyDetails.length} entries
              </span>
            </div>
            <div className="read-history-table-scroll">
              <table className="read-history-table">
                <thead>
                  <tr>
                    <th className="col-id">#</th>
                    <th className="col-title">Blog Title</th>
                    <th className="col-author">Author</th>
                    <th className="col-time">Read Time</th>
                    <th className="col-action">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredHistory?.map((item, index) => (
                    <tr key={item._id}>
                      <td className="col-id">
                        <span className="row-number">{index + 1}</span>
                      </td>
                      <td className="col-title">
                        <div className="blog-title-cell">
                          <FaBookOpen className="title-icon" />
                          <span className="title-text">{item.title}</span>
                        </div>
                      </td>
                      <td className="col-author">
                        <div className="author-cell">
                          <div 
                            className="author-avatar"
                            style={{ background: getAvatarColor(item.authorname) }}
                          >
                            {getInitials(item.authorname)}
                          </div>
                          <span>{item.authorname}</span>
                        </div>
                      </td>
                      <td className="col-time">
                        <div className="time-cell">
                          <FaClock className="time-icon" />
                          <span>{formatDate(item.createdAt)}</span>
                        </div>
                      </td>
                      <td className="col-action">
                        <button 
                          className="delete-btn" 
                          onClick={() => deleteHistory(item._id)}
                          disabled={isLoading}
                          title="Delete history entry"
                          type="button"
                        >
                          <MdDelete className="delete-icon" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="read-history-empty">
            <div className="read-history-empty-icon">📖</div>
            <h3 className="read-history-empty-title">
              {searchTerm ? 'No Results Found' : 'No Reading History'}
            </h3>
            <p className="read-history-empty-text">
              {searchTerm 
                ? `No entries found for "${searchTerm}"` 
                : "You haven't read any blogs yet. Start exploring!"}
            </p>
            {searchTerm ? (
              <button 
                className="read-history-empty-btn secondary"
                onClick={() => setSearchTerm("")}
                type="button"
              >
                Clear Search
              </button>
            ) : (
              <Link to="/blog" className="read-history-empty-btn">
                <FaBookOpen className="btn-icon" />
                Explore Blogs
              </Link>
            )}
          </div>
        )}
      </div>

      <ToastContainer
        position="top-right"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop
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

export default ReadHistory