import { useState } from "react"
import { usePet } from "../context/PetContext"
import { useLocation } from "react-router-dom"


function AddAPet() {
  const {state} = useLocation()
  const [name, setName] = useState(state?.pet?.name || '')
  const [species, setSpecies] = useState(state?.pet?.species || 'dog')
  const [breed, setBreed] = useState(state?.pet?.breed || '')
  const [gender, setGender] = useState(state?.pet?.gender || '')
  const [age, setAge] = useState(state?.pet?.age || '')
  const [walksPerDay, setWalksPerDay] = useState(state?.pet?.walksPerDay || '')
  const [condition, setCondition] = useState(state?.pet?.condition || 'healthy')
  const [likes, setLikes] = useState(state?.pet?.likes || '')
  const [dislikes, setDislikes] = useState(state?.pet?.dislikes || '')
  const [extra, setExtra] = useState(state?.pet?.extra || '')
  const [image, setImage] = useState(state?.pet?.image || '')
  const [submitted, setSubmitted] = useState(false)
  const { newPet, updatePet } = usePet()

  function handleSubmit(e) {
    e.preventDefault()
    // conectam la PetsContext
    if(state?.pet) {
      updatePet({ ...state.pet, name, species, breed, age, gender, walksPerDay, condition, likes, dislikes, extra, image })
    } else {
      newPet({name, species, breed, age, gender, walksPerDay, condition, likes, dislikes, extra, image, dateAdded: new Date().toLocaleDateString()})
    }
   
    setSubmitted(true)
  }

  if (submitted) return <p className="p-6 text-green-600">{state?.pet ? 'Pet updated successfully!' : 'Pet added successfully!'}</p>

  return (
    <div className="p-6 max-w-lg">
      <h1 className="text-2xl font-semibold mb-6">Add a Pet</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input required type="text" placeholder="Name" value={name} onChange={e => setName(e.target.value)} className="border border-gray-300 rounded-md px-3 py-2" />
        <select value={species} onChange={e => setSpecies(e.target.value)} className="border border-gray-300 rounded-md px-3 py-2">
          <option value="dog">Dog</option>
          <option value="cat">Cat</option>
          <option value="rabbit">Rabbit</option>
          <option value="other">Other</option>
        </select>
        <input required type="text" placeholder="Breed" value={breed} onChange={e => setBreed(e.target.value)} className="border border-gray-300 rounded-md px-3 py-2" />
         <input required type="text" placeholder="Gender" value={gender} onChange={e => setGender(e.target.value)} className="border border-gray-300 rounded-md px-3 py-2" />
        <input required type="number" placeholder="Age (years)" value={age} onChange={e => setAge(e.target.value)} className="border border-gray-300 rounded-md px-3 py-2" />
        <input required type="number" placeholder="Walks per day" value={walksPerDay} onChange={e => setWalksPerDay(e.target.value)} className="border border-gray-300 rounded-md px-3 py-2" />
        <select value={condition} onChange={e => setCondition(e.target.value)} className="border border-gray-300 rounded-md px-3 py-2">
          <option value="healthy">Healthy</option>
          <option value="sick">Sick</option>
        </select>
        <input required type="text" placeholder="Likes" value={likes} onChange={e => setLikes(e.target.value)} className="border border-gray-300 rounded-md px-3 py-2" />
        <input required type="text" placeholder="Dislikes" value={dislikes} onChange={e => setDislikes(e.target.value)} className="border border-gray-300 rounded-md px-3 py-2" />
        <input type="text" placeholder="Extra info" value={extra} onChange={e => setExtra(e.target.value)} className="border border-gray-300 rounded-md px-3 py-2" />
        <input required type="text" placeholder="Image URL" value={image} onChange={e => setImage(e.target.value)} className="border border-gray-300 rounded-md px-3 py-2" />
        <button type="submit" className="bg-[#9B89C4] text-white py-2 px-6 rounded-lg cursor-pointer hover:bg-[#8a78b3] transition-colors">{state?.pet ? 'Update Pet' : 'Add Pet'}</button>
      </form>
    </div>
  )
}

export default AddAPet
