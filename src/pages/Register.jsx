import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"


function Register() {
  const{register} = useAuth()
  const[pass, setPass] = useState('')
  const navigate = useNavigate()

  const[fname, setFname] = useState('')
  const[lname, setLname] = useState('')
  const[email, setEmail] = useState('')
  const[phone, setPhone] = useState('')
  const[bDate, setBDate] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    register({fname, lname, email, phone, bDate, pass})
    navigate('/dashboard')
  }

  return (
    <div className="flex items-center justify-center min-h-[80vh]">
      <div className="bg-white rounded-xl shadow p-8 w-full max-w-sm flex flex-col gap-6">
        <h1 className="text-2xl font-semibold text-[#1a1a1a]">Register</h1>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input required type="text" value={fname} placeholder="First name" onChange={e => setFname(e.target.value)} className="border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#9B89C4]" />
          <input required type="text" value={lname} placeholder="Last name" onChange={e => setLname(e.target.value)} className="border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#9B89C4]" />
          <input required type="email" value={email} placeholder="Email" onChange={e => setEmail(e.target.value)} className="border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#9B89C4]" />
          <input required type="tel" value={phone} placeholder="Phone" onChange={e => setPhone(e.target.value)} className="border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#9B89C4]" />
          <input required type="date" value={bDate} onChange={e => setBDate(e.target.value)} className="border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#9B89C4]" />
          <input required type="password" value={pass} placeholder="Password" onChange={e => setPass(e.target.value)} className="border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#9B89C4]" />
          <button type="submit" className="bg-[#9B89C4] text-white py-2 px-6 rounded-lg cursor-pointer hover:bg-[#8a78b3] transition-colors">Register</button>
        </form>
      </div>
    </div>
  )
}

export default Register
