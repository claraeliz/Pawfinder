import { useAuth } from "../context/AuthContext"
import { Link, useLocation } from "react-router-dom"

function Sidebar({ onClose }) {
    const { user, logout } = useAuth()
    const { pathname } = useLocation()

    const linkClass = (path) =>
        `block px-4 py-2 rounded-lg transition-colors ${
            pathname === path
                ? 'bg-[#9B89C4] text-white font-medium'
                : 'text-[#1a1a1a] hover:bg-[#E8E4F3]'
        }`

    const handleLinkClick = () => {
        if (onClose) onClose()
    }

    return (
        <nav className="w-[220px] min-h-screen bg-white border-r border-gray-100 p-6 flex flex-col gap-2">
            <div className="flex items-center justify-between mb-6">
                <div className="text-xl font-bold text-[#9B89C4]">PawFinder</div>
                <button onClick={onClose} className="lg:hidden text-gray-400 hover:text-[#1a1a1a] cursor-pointer text-xl leading-none">✕</button>
            </div>
                {user === null &&
                    <ul className="flex flex-col gap-1">
                        <li><Link to="/about" onClick={handleLinkClick} className={linkClass('/about')}>About</Link></li>
                        <li><Link to="/all-pets" onClick={handleLinkClick} className={linkClass('/all-pets')}>All Pets</Link></li>
                        <li><Link to="/register" onClick={handleLinkClick} className={linkClass('/register')}>Register</Link></li>
                        <li><Link to="/login" onClick={handleLinkClick} className={linkClass('/login')}>Login</Link></li>
                    </ul>
                }
                {user !== null && user.role === 'admin' &&
                    <ul className="flex flex-col gap-1">
                        <li><Link to="/" onClick={handleLinkClick} className={linkClass('/')}>Dashboard</Link></li>
                        <li><Link to="/about" onClick={handleLinkClick} className={linkClass('/about')}>About</Link></li>
                        <li><Link to="/all-pets" onClick={handleLinkClick} className={linkClass('/all-pets')}>All Pets</Link></li>
                        <li><Link to="/add-a-pet" onClick={handleLinkClick} className={linkClass('/add-a-pet')}>Add a Pet</Link></li>
                        <li><Link to="/history" onClick={handleLinkClick} className={linkClass('/history')}>Adoption History</Link></li>
                        <li><Link to="/users" onClick={handleLinkClick} className={linkClass('/users')}>Users</Link></li>
                        <li><Link to="/blacklist" onClick={handleLinkClick} className={linkClass('/blacklist')}>Blacklist</Link></li>
                        <li><Link to="/profile" onClick={handleLinkClick} className={linkClass('/profile')}>Profile</Link></li>
                        <li><button onClick={logout} className="block w-full text-left px-4 py-2 rounded-lg text-[#1a1a1a] hover:bg-[#E8E4F3] transition-colors mt-4">Logout</button></li>
                    </ul>
                }
                {user !== null && user.role === 'subscriber' &&
                    <ul className="flex flex-col gap-1">
                        <li><Link to="/about" onClick={handleLinkClick} className={linkClass('/about')}>About</Link></li>
                        <li><Link to="/all-pets" onClick={handleLinkClick} className={linkClass('/all-pets')}>All Pets</Link></li>
                        <li><Link to="/adopt-a-pet" onClick={handleLinkClick} className={linkClass('/adopt-a-pet')}>Adopt a Pet</Link></li>
                        <li><Link to="/profile" onClick={handleLinkClick} className={linkClass('/profile')}>Profile</Link></li>
                        <li><button onClick={logout} className="block w-full text-left px-4 py-2 rounded-lg text-[#1a1a1a] hover:bg-[#E8E4F3] transition-colors mt-4">Logout</button></li>
                    </ul>
                }
        </nav>
    )
}

export default Sidebar
