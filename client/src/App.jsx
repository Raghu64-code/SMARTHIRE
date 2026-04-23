import { Routes, Route, Navigate } from 'react-router-dom'
import { useContext } from 'react'
import { AnimatePresence } from 'framer-motion'
import { useLocation } from 'react-router-dom'
import AuthContext from './context/AuthContext'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import Jobs from './pages/Jobs'
import JobDetails from './pages/JobDetails'
import Dashboard from './pages/Dashboard'
import PostJob from './pages/PostJob'
import Profile from './pages/Profile'
import toast from 'react-hot-toast'

function App() {
  const { user } = useContext(AuthContext)
  const location = useLocation()

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="container mx-auto px-4 py-8 max-w-7xl">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/jobs" element={<Jobs />} />
            <Route path="/jobs/:id" element={<JobDetails />} />
            <Route path="/dashboard" element={
              user ? <Dashboard /> : <Navigate to="/login" />
            } />
            <Route path="/post-job" element={
              user?.role === 'employer' ? <PostJob /> : <Navigate to="/dashboard" />
            } />
            <Route path="/profile" element={
              user ? <Profile /> : <Navigate to="/login" />
            } />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </AnimatePresence>
      </main>
    </div>
  )
}

export default App

