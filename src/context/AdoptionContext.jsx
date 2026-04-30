import { createContext, useState, useContext } from 'react'

const AdoptionContext = createContext()

export function AdoptionProvider({children}) {
    const [adoptions, setAdoptions] = useState(
        JSON.parse(localStorage.getItem('adoptions')) || []
    )


    function newAdoption(adoptionData) {
        const updated = [...adoptions, adoptionData]
        setAdoptions(updated)
        localStorage.setItem('adoptions', JSON.stringify(updated))
    }



    return (
        <AdoptionContext.Provider value={{adoptions, newAdoption}}>
            {children}
        </AdoptionContext.Provider>
    )
}


export function useAdopt() {
    return useContext(AdoptionContext)
}