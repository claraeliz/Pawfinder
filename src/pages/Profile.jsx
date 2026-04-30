import { useState } from "react"
import { useAuth } from "../context/AuthContext"

function Profile() {
  const [viewMode, setViewMode] = useState(true)
  const { user, updateUser } = useAuth()

  const [fname, setFname] = useState(user?.fname || '')
  const [lname, setLname] = useState(user?.lname || '')
  const [email, setEmail] = useState(user?.email || '')
  const [phone, setPhone] = useState(user?.phone || '')
  const [bDate, setBDate] = useState(user?.bDate || '')

  function handleSave(e) {
    e.preventDefault()
    const updated = { ...user, fname, lname, email, phone, bDate }
    localStorage.setItem('user', JSON.stringify(updated))
    setViewMode(true)
    updateUser(updated)
  }

  return (
    <div className="p-6 max-w-lg">
      {viewMode ? (
        <div className="bg-white rounded-xl shadow p-6 flex flex-col gap-4">
          <h1 className="text-2xl font-semibold">Profile</h1>
          <div className="flex flex-col gap-2 text-sm text-gray-700">
            <p><span className="font-semibold">First name:</span> {user?.fname}</p>
            <p><span className="font-semibold">Last name:</span> {user?.lname}</p>
            <p><span className="font-semibold">Email:</span> {user?.email}</p>
            <p><span className="font-semibold">Phone:</span> {user?.phone}</p>
            <p><span className="font-semibold">Birth date:</span> {user?.bDate}</p>
            <p><span className="font-semibold">Role:</span> {user?.role}</p>
          </div>
          <button onClick={() => setViewMode(false)} className="bg-[#9B89C4] hover:bg-[#8a78b3] transition-colors text-white py-2 px-6 rounded-md cursor-pointer w-fit">Edit</button>
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow p-6">
          <h1 className="text-2xl font-semibold mb-6">Edit Profile</h1>
          <form onSubmit={handleSave} className="flex flex-col gap-4">
            <input type="text" value={fname} onChange={e => setFname(e.target.value)} placeholder="First name" className="border border-gray-300 rounded-md px-3 py-2" />
            <input type="text" value={lname} onChange={e => setLname(e.target.value)} placeholder="Last name" className="border border-gray-300 rounded-md px-3 py-2" />
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" className="border border-gray-300 rounded-md px-3 py-2" />
            <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="Phone" className="border border-gray-300 rounded-md px-3 py-2" />
            <input type="date" value={bDate} onChange={e => setBDate(e.target.value)} className="border border-gray-300 rounded-md px-3 py-2" />
            <div className="flex gap-3">
              <button type="submit" className="bg-[#9B89C4] hover:bg-[#8a78b3] transition-colors text-white py-2 px-6 rounded-md cursor-pointer">Save</button>
              <button type="button" onClick={() => setViewMode(true)} className="border border-gray-300 py-2 px-6 rounded-md cursor-pointer">Cancel</button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}

export default Profile
