import { useState } from "react"
import { useNavigate } from "react-router-dom"
import usePets from "../hooks/usePets"
import PetCard from "../components/PetCard"
import PetModal from "../components/PetModal"
import { useAuth } from "../context/AuthContext"
import { usePet } from "../context/PetContext"


function AllPets() {
  const { pets, loading, error } = usePets()
  const{user} = useAuth()
  const{pets:adminPets} = usePet()
  const[selectedPet, setSelectedPet] = useState(null)
  const navigate = useNavigate()
  const allPets = [...pets, ...adminPets]

    function onSelect(pet) {
        setSelectedPet(pet)
    }

    function onClose() {
      setSelectedPet(null)
    }

    function onAdopt() {
      //redirect to AdoptAPet.jsx with the selected pet input filled
      if(user !== null) {
          navigate(`/adopt-a-pet/${selectedPet.id}`, {state : {pet: selectedPet}})
        } else {
          navigate('/login')
          return
        }
    }

    return (
      <div className="flex-1">
          {loading && <p className="p-6 text-gray-400">Loading...</p>}
          {!loading && !error &&
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {allPets.map((pet, i) =>
                <PetCard key={i} pet={pet} onSelect={setSelectedPet} />
              )}
            </div>
          }
          {selectedPet && <PetModal pet={selectedPet} onClose={onClose} onAdopt={onAdopt}/>}
      </div>
    )
}

export default AllPets
