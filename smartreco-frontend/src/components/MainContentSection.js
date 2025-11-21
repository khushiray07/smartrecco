"use client"
import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import InputForm from './InputForm'
import Recommendations from "@/components/Recommendations";


const MainContentSection = () => {
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)
  const [recommendations, setRecommendations] = useState([])
  const router = useRouter()

  const questionSubmitHandler = async (inputQuery) => {
    if (inputQuery.trim() === "") {
      setError("Type what you want to search")
      return
    }

    try {
      setLoading(true)
      setError(null)
      setRecommendations([])

      // Get token from localStorage
      const token = localStorage.getItem('token')

      if (!token) {
        setError("Please login to get recommendations")
        router.push('/signin')
        return
      }

      const response = await fetch("http://localhost:8000/api/recommend/", {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Token ${token}`
        },
        body: JSON.stringify({ query: inputQuery })
      })

      if (response.status === 401) {
        setError("Session expired. Please login again.")
        localStorage.removeItem('token')
        router.push('/signin')
        return
      }

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        setError(errorData.error || "Sorry, something went wrong")
        return
      }

      const data = await response.json()
      setRecommendations([data.recommendations])

    } catch (error) {
      console.error("Error: ", error)
      setError("Failed to perform the search")
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className='text-center'>
      <InputForm
        questionSubmitHandler={questionSubmitHandler}
        error={error}
        loading={loading}
      />
      <Recommendations
        recommendations={recommendations}
      />
    </section>
  )
}

export default MainContentSection