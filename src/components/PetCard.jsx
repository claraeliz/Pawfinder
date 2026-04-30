import { useAuth } from "../context/AuthContext"
import { useNavigate } from "react-router-dom"

function PetCard({pet, onSelect}) {

    const{user} = useAuth()
    const navigate = useNavigate()

    function editPet() {
        navigate('/add-a-pet', { state: { pet: pet } })
    }
    
    return(
        <div onClick={() => onSelect(pet)} className="rounded-xl shadow-md relative overflow-hidden cursor-pointer min-h-64 max-h-64 hover:shadow-lg transition-shadow">
            <div className="relative h-full w-full z-[-1]"><img className="w-full max-w-full h-full object-cover" src={pet.image} alt="" /></div>
            {pet.isAdminPet && user.role == 'admin' && <button onClick={e =>{
                e.stopPropagation()
                editPet()
            }} className="cursor-pointer z-[99] absolute top-3 right-3 bg-[#9B89C4] text-white text-xs px-2 py-1 rounded-md hover:bg-[#8a78b3] transition-colors">Edit</button>}
            <div className="absolute w-full z-[1] bottom-0 flex justify-center items-center flex-col bg-white/90 py-2">
                <div className="font-medium text-[#1a1a1a]">{pet.name}</div>
                <div className="text-sm text-gray-500">{pet.age} yrs · {pet.gender}</div>
            </div>
        </div>
    )
}

export default PetCard