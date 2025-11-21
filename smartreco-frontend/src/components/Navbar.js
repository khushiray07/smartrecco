"use client"
import { useTheme } from '@/context/ThemeProvider'
import React, { useState } from 'react'

const Navbar = () => {
  const { toggleTheme, isRagOn } = useTheme()
  const [isLoggingOut, setIsLoggingOut] = useState(false)

  const handleLogout = async () => {
    try {
      setIsLoggingOut(true)
      const token = localStorage.getItem('token')

      if (token) {
        // Call backend logout endpoint to invalidate token
        await fetch("http://localhost:8000/api/logout/", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Token ${token}`
          },
        }).catch(err => console.error("Logout API error:", err))
      }

      // Clear authentication tokens from localStorage
      localStorage.removeItem('token')
      localStorage.removeItem('access')
      localStorage.removeItem('refresh')

      // Clear cookies if any
      document.cookie = 'access=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT;'
      document.cookie = 'refresh=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT;'
      document.cookie = 'token=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT;'

      // Redirect to signin page
      window.location.href = '/signin'
    } catch (error) {
      console.error("Logout error:", error)
      // Still clear local data even if API call fails
      localStorage.clear()
      window.location.href = '/signin'
    } finally {
      setIsLoggingOut(false)
    }
  }

  return (
    <nav className='w-full flex justify-between py-4 px-2'>
      <p className='font-mono text-accent text-2xl font-semibold tracking-wide'>
        SmartRecco
      </p>
      <button
        className='bg-text-secondary text-secondary text-lg font-semibold tracking-wider px-4 py-1 rounded-full shadow-lg border border-white/50 cursor-pointer font-poppins'
        onClick={toggleTheme}
      >
        RAG:{" "}
        <span
          className={isRagOn ? "text-accent/60" : "text-white/60"}
        >
          {isRagOn ? "ON" : "OFF"}
        </span>
      </button>
      <button
        onClick={handleLogout}
        disabled={isLoggingOut}
        className="bg-primary text-text-secondary text-lg px-4 py-1 rounded-full cursor-pointer font-medium shadow-sm font-poppins hover:bg-secondary transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isLoggingOut ? 'Logging out...' : 'Logout'}
      </button>
    </nav>
  )
}

export default Navbar