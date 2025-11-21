'use client'
import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function SigninPage() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleLogin = async (e) => {
    if (e) e.preventDefault()

    if (!username || !password) {
      setError('Please fill in all fields')
      return
    }

    try {
      setLoading(true)
      setError('')
      console.log("Attempting login for:", username)

      const res = await fetch("http://localhost:8000/api/login/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username,
          password,
        }),
      })

      console.log("Login response status:", res.status)
      const data = await res.json()
      console.log("Login response data:", data)

      if (res.ok) {
        // Save token to localStorage
        localStorage.setItem('token', data.token)
        console.log("Token saved, redirecting to home...")

        // Redirect to home page
        router.push("/")
      } else {
        setError(data.error || "Invalid credentials")
      }
    } catch (err) {
      console.error("Login error:", err)
      setError("Failed to connect to server. Please check if backend is running.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="min-h-screen bg-gradient flex items-center justify-center px-4">
      <div className='w-full max-w-md bg-white/10 p-8 rounded-xl shadow-md border border-white/25'>
        <div className='text-center mb-6'>
          <h2 className="text-3xl font-bold text-accent tracking-wider mb-2">Welcome Back!</h2>
          <p className="text-base text-text-secondary tracking-wider">Sign in to continue</p>
        </div>
        <form onSubmit={handleLogin}>
          <input
            id="signin-username"
            className="w-full p-3 border-[1.5px] border-accent rounded outline-0 text-text-primary mb-6 bg-white/5"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <input
            id="signin-password"
            className="w-full p-3 border-[1.5px] border-accent rounded outline-0 text-text-primary mb-4 bg-white/5"
            placeholder="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {error && (
            <p className="text-error text-sm mb-4 text-center">*{error}</p>
          )}
          <button
            id="signin-button"
            type="submit"
            className="bg-accent w-full text-white tracking-wider text-lg px-4 py-3 rounded cursor-pointer hover:brightness-110 transition-all duration-300 ease-in-out disabled:opacity-50 disabled:cursor-not-allowed mb-4 font-semibold"
            disabled={loading}
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>
        <p className="text-text-secondary text-center text-sm">
          Don't have an account?{" "}
          <Link href="/register" className="text-accent hover:underline font-semibold">
            Register
          </Link>
        </p>
      </div>
    </section>
  )
}