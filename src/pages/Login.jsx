import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"


function Login() {
  const{login} = useAuth()
  const[email, setEmail] = useState('')
  const[pass, setPass] = useState('')
  const navigate = useNavigate()

  function handleSubmit(e) {
    e.preventDefault()
    login(email,pass)
    navigate('/dashboard')
  }

  return (
    <div className="flex items-center justify-center min-h-[80vh]">
      <div className="bg-white rounded-xl shadow p-8 w-full max-w-sm flex flex-col gap-6">
        <h1 className="text-2xl font-semibold text-[#1a1a1a]">Login</h1>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} className="border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#9B89C4]" />
          <input type="password" placeholder="Password" value={pass} onChange={e => setPass(e.target.value)} className="border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#9B89C4]" />
          <button type="submit" className="bg-[#9B89C4] text-white py-2 px-6 rounded-lg cursor-pointer hover:bg-[#8a78b3] transition-colors">Login</button>
        </form>
      </div>
    </div>
  )
}

export default Login
