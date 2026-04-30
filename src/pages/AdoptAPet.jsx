import { useLocation } from "react-router-dom"
import { useState } from "react"
import { useAdopt } from "../context/AdoptionContext"
import usePets from "../hooks/usePets"

function AdoptAPet() {
  const{state} = useLocation()
  const { pets } = usePets()
  const[petName, setPetName] = useState(state ? state.pet.name : '')
  const[fname, setFname] = useState('')
  const[lname, setLname] = useState('')
  const[email, setEmail] = useState('')
  const[phone, setPhone] = useState('')
  const[city, setCity] = useState('')
  const[submitted, setSubmitted] = useState(false)
  const { newAdoption } = useAdopt()

  function handleSubmit(e) {
    e.preventDefault()
    const exists = pets.some(p => p.name.toLowerCase() === petName.toLowerCase())
    if (!exists) {
      alert('Pet not found in our system!')
      return
    }
    // validate inputs
    setSubmitted(true)

    const adoptedPet = pets.find(p => p.name.toLowerCase() === petName.toLowerCase())
    newAdoption({ ...adoptedPet, fname, lname, email, phone, city, date: new Date().toLocaleDateString() })

    
  }

  if (submitted) return (
    <div className="bg-white rounded-xl shadow p-8 max-w-sm text-center">
      <p className="text-[#9B89C4] text-lg font-medium">Thank you!</p>
      <p className="text-gray-600 mt-2">Your adoption request for <span className="font-semibold">{petName}</span> has been sent.</p>
    </div>
  )

  return (
    <div className="bg-white rounded-xl shadow p-8 max-w-sm">
      <h1 className="text-2xl font-semibold mb-6 text-[#1a1a1a]">Adopt a Pet</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input required type="text" value={fname} placeholder="First name" onChange={e => setFname(e.target.value)} className="border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#9B89C4]" />
        <input required type="text" value={lname} placeholder="Last name" onChange={e => setLname(e.target.value)} className="border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#9B89C4]" />
        <input required type="email" value={email} placeholder="Email" onChange={e => setEmail(e.target.value)} className="border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#9B89C4]" />
        <input required type="tel" value={phone} placeholder="Phone" onChange={e => setPhone(e.target.value)} className="border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#9B89C4]" />
        <input required type="text" value={city} placeholder="City" onChange={e => setCity(e.target.value)} className="border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#9B89C4]" />
        <input required type="text" value={petName} placeholder="Pet name" onChange={e => setPetName(e.target.value)} className="border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#9B89C4]" />
        <button type="submit" className="bg-[#9B89C4] text-white py-2 px-6 rounded-lg cursor-pointer hover:bg-[#8a78b3] transition-colors">Send Request</button>
      </form>
    </div>
  )
}

export default AdoptAPet
