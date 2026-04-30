import { createContext, useState, useContext } from 'react'

const PetContext = createContext()

export function PetProvider({children}) {
    const[pets, setPets] = useState(
          JSON.parse(localStorage.getItem('pets')) || []
    )

    function newPet(petData) {
        const updatedPets = [...pets, { ...petData, isAdminPet: true, id: 20 + pets.length }]
        setPets(updatedPets)
        localStorage.setItem('pets',  JSON.stringify(updatedPets))
    }

    function updatePet(updatedPet) {
        const updatedPets = pets.map(pet => pet.id === updatedPet.id ? updatedPet : pet)
        setPets(updatedPets)
        localStorage.setItem('pets',  JSON.stringify(updatedPets))
    }


    return(
        <PetContext.Provider value={{pets, newPet, updatePet}}>
            {children}
        </PetContext.Provider>
    )

}

export function usePet() {
    return useContext(PetContext)
}