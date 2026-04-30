function PetModal({pet, onClose, onAdopt}) {
    return(
       <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl p-6 max-w-md w-full flex flex-col gap-4">
                <div className="flex justify-between items-start">
                    <div className="text-2xl font-semibold text-[#1a1a1a]">{pet.name}</div>
                    <button onClick={onClose} className="text-gray-400 hover:text-[#1a1a1a] cursor-pointer text-xl leading-none">✕</button>
                </div>
                <img src={pet.image} alt={pet.name} className="w-full h-48 object-cover rounded-lg" />
                <div className="text-sm text-gray-600 flex flex-col gap-2">
                    <p>{pet.name} is a {pet.breed} breed. {pet.gender === 'female' ? 'She' : 'He'} likes {pet.likes} and usually takes {pet.walksPerDay} walks / day.</p>
                    <p>Currently {pet.gender === 'female' ? 'she' : 'he'} is in <span className="font-medium text-[#9B89C4]">{pet.condition}</span> condition.</p>
                    <p>{pet.name} dislikes {pet.dislikes}.</p>
                    <p>Extra information: {pet.extra}</p>
                </div>
                <div className="flex justify-center pt-2">
                    <button className="bg-[#9B89C4] text-white py-2 px-8 rounded-lg cursor-pointer hover:bg-[#8a78b3] transition-colors" onClick={onAdopt}>Adopt</button>
                </div>
            </div>
        </div>
    )
}

export default PetModal