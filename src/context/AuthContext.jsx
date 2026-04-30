
import { createContext, useState, useContext } from 'react'

const AuthContext = createContext()

export function AuthProvider({children}) {

    const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')) || null)

    
    function register(userData) {
        const role = userData.email === 'admin@pawfinder.com' ? 'admin' : 'subscriber'
        const newUser = { ...userData, role }
        setUser(newUser)
        // salveaza in localStorage
        localStorage.setItem('user', JSON.stringify(newUser))

        const users = JSON.parse(localStorage.getItem('users')) || []
        users.push(newUser)
        localStorage.setItem('users', JSON.stringify(users))
    }

    function login(email, pass) {
        const users = JSON.parse(localStorage.getItem('users')) || []
        const existingUser = users.find(u => u.email === email)
        
        if (email === 'admin@pawfinder.com') {
            const u = { email, role: 'admin' }
            setUser(u)
            localStorage.setItem('user', JSON.stringify(u))
        } else if (existingUser) {
            setUser(existingUser)
            localStorage.setItem('user', JSON.stringify(existingUser))
        }
    }

    function updateUser(userData) {
        setUser(userData)
        localStorage.setItem('user',  JSON.stringify(userData))
    }

    function logout() {
        setUser(null)
        localStorage.removeItem('user')
    }

  
    return (
       <AuthContext.Provider value={{user, login, logout, register, updateUser}}>
            {children}
       </AuthContext.Provider>
    )
}

export function useAuth() {
    return useContext(AuthContext)
}

