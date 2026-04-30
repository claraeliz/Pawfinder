import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import AllPets from './pages/AllPets'
import AdoptAPet from './pages/AdoptAPet'
import About from './pages/About'
import AddAPet from './pages/AddAPet'
import History from './pages/History'
import Users from './pages/Users'
import Blacklist from './pages/Blacklist'
import Profile from './pages/Profile'
import Dashboard from './pages/Dashboard'
import Login from './pages/Login'
import Register from './pages/Register'
import ProtectedRoute from './components/ProtectedRoute'
import { AuthProvider } from './context/AuthContext'
import { AdoptionProvider } from './context/AdoptionContext'
import { PetProvider } from './context/PetContext'
import { Navigate } from 'react-router-dom'
import { useAuth } from './context/AuthContext'


function HomeRedirect() {
  const { user } = useAuth()
  return user ? <Navigate to="/dashboard" /> : <Navigate to="/all-pets" />
}

function App() {
  return (
    <AdoptionProvider>
      <AuthProvider>
        <PetProvider>
            <BrowserRouter>
              <Routes>
                <Route element={<Layout />}>
                    <Route path="/" element={<HomeRedirect />}></Route>
                    <Route path="/dashboard" element={
                      <ProtectedRoute role="admin">
                        <Dashboard />
                      </ProtectedRoute>
                      }></Route>
                    <Route path="/about" element={<About />}></Route>
                    <Route path="/all-pets" element={<AllPets />}></Route>
                    <Route path="/adopt-a-pet/:id?" element={
                      <ProtectedRoute>
                          <AdoptAPet />
                      </ProtectedRoute>
                      }></Route>
                    <Route path="/add-a-pet/" element={
                      <ProtectedRoute role="admin">
                          <AddAPet />
                      </ProtectedRoute>
                      }></Route>
                    <Route path="/history" element={
                      <ProtectedRoute role="admin">
                          <History />
                      </ProtectedRoute>
                      }></Route>
                    <Route path="/users" element={
                      <ProtectedRoute role="admin">
                        <Users />
                      </ProtectedRoute> 
                      }></Route>
                    <Route path="/blacklist" element={
                      <ProtectedRoute role="admin">
                          <Blacklist />
                      </ProtectedRoute>
                      }></Route>
                    <Route path="/profile" element={
                      <ProtectedRoute>
                        <Profile />
                      </ProtectedRoute>                  
                      }></Route>
                    <Route path="/login" element={<Login />}></Route>
                    <Route path="/register" element={<Register />}></Route>
                </Route>
              </Routes>
            </BrowserRouter>
        </PetProvider>
      </AuthProvider>
   </AdoptionProvider>
  )
}

export default App