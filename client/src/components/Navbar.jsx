import { useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { LogOut, User, Briefcase } from 'lucide-react'
import AuthContext from '../context/AuthContext'
import toast from 'react-hot-toast'

const Navbar = () => {
  const { user, logout } = useContext(AuthContext)
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <nav className="bg-white shadow-sm border-b">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <Link to="/" className="text-2xl font-bold text-primary-600">
            Smart<span className="text-gray-800">Hire</span>
          </Link>
          
          <div className="flex items-center space-x-6">
            <Link to="/jobs" className="text-gray-700 hover:text-primary-600 transition">
              Jobs
            </Link>
            
            {user ? (
              <>
                {user.role === 'employer' && (
                  <Link to="/post-job" className="btn-primary text-sm">
                    <Briefcase className="w-4 h-4 inline mr-1" /> Post Job
                  </Link>
                )}
<div className="relative group">
                  <Link to="/dashboard" className="flex items-center space-x-2 text-gray-700 hover:text-primary-600">
                    <User className="w-5 h-5" />
                    <span>{user.name}</span>
                  </Link>
                  <Link to="/profile" className="absolute right-0 top-full mt-1 bg-white shadow-lg rounded-lg py-2 px-4 border text-sm opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50 whitespace-nowrap">
                    Profile
                  </Link>
                </div>
                <button 
                  onClick={handleLogout}
                  className="flex items-center space-x-1 text-gray-600 hover:text-red-600 p-2 rounded-lg hover:bg-gray-100 transition"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn-primary text-sm">Login</Link>
                <Link to="/register" className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium py-2 px-4 rounded-lg transition">
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar

