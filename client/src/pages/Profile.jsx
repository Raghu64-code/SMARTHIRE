import { useState, useContext, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { User, Mail, Briefcase, FileText, Camera, Save } from 'lucide-react'
import { motion } from 'framer-motion'
import AuthContext from '../context/AuthContext'
import api from '../services/api'
import toast from 'react-hot-toast'

const Profile = () => {
  const { user, logout } = useContext(AuthContext)
  const [loading, setLoading] = useState(false)
  const [profilePic, setProfilePic] = useState(user?.profilePicture || '/default-avatar.png')
  const { register, handleSubmit, formState: { errors }, setValue } = useForm({
    defaultValues: {
      name: user?.name || '',
      email: user?.email || '',
      company: user?.company || ''
    }
  })

  useEffect(() => {
    if (user) {
      setValue('name', user.name)
      setValue('email', user.email)
      setValue('company', user.company || '')
    }
  }, [user, setValue])

  const onSubmit = async (data) => {
    setLoading(true)
    try {
      toast.success('Profile updated!')
      // Backend update call would go here
    } catch (error) {
      toast.error('Update failed')
    } finally {
      setLoading(false)
    }
  }

  const handleProfilePic = (e) => {
    const file = e.target.files[0]
    if (file) {
      const url = URL.createObjectURL(file)
      setProfilePic(url)
    }
  }

  if (!user) {
    return <div className="text-center py-20 text-gray-500">Please log in</div>
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-2xl mx-auto space-y-8 py-12"
    >
      {/* Profile Header */}
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="text-center bg-white p-8 rounded-2xl shadow-xl border"
      >
        <div className="mx-auto w-32 h-32 relative mb-6">
          <img 
            src={profilePic} 
            alt="Profile"
            className="w-32 h-32 rounded-full object-cover shadow-2xl border-4 border-white"
          />
          <label className="absolute -bottom-2 -right-2 bg-primary-600 text-white p-3 rounded-full cursor-pointer hover:bg-primary-700 transition-all shadow-lg">
            <Camera className="w-5 h-5" />
            <input 
              type="file" 
              className="hidden" 
              onChange={handleProfilePic}
              accept="image/*"
            />
          </label>
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-2">{user.name}</h1>
        <p className="text-xl text-gray-600 capitalize mb-1">{user.role}</p>
        <p className="text-lg text-gray-500">{user.email}</p>
      </motion.div>

      {/* Form */}
      <motion.form 
        onSubmit={handleSubmit(onSubmit)}
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-white p-8 rounded-2xl shadow-xl border space-y-6"
      >
        <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
          <User className="w-7 h-7 mr-3 text-primary-600" />
          Edit Profile
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Full Name *
            </label>
            <input
              {...register('name', { required: 'Name is required' })}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition"
              placeholder="Enter your full name"
            />
            {errors.name && <p className="text-red-600 text-sm mt-1">{errors.name.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Email *
            </label>
            <input
              {...register('email', { required: 'Email is required' })}
              type="email"
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition"
              placeholder="your@email.com"
            />
            {errors.email && <p className="text-red-600 text-sm mt-1">{errors.email.message}</p>}
          </div>
        </div>

        {user.role === 'employer' && (
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Company (Optional)
            </label>
            <input
              {...register('company')}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition"
              placeholder="Your company name"
            />
          </div>
        )}

        {user.role === 'candidate' && (
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Resume (Optional)
            </label>
            <input
              type="file"
              accept=".pdf,.doc,.docx"
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-primary-50 file:text-primary-700 hover:file:bg-primary-100 cursor-pointer"
            />
          </div>
        )}

        <div className="flex gap-4 pt-4">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={loading}
            className="flex-1 bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 text-white font-semibold py-4 rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center space-x-2"
          >
            <Save className="w-5 h-5" />
            <span>{loading ? 'Saving...' : 'Save Changes'}</span>
          </motion.button>
          <button
            type="button"
            onClick={logout}
            className="flex-1 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-semibold py-4 rounded-xl shadow-lg hover:shadow-xl transition-all"
          >
            Logout
          </button>
        </div>
      </motion.form>

      <div className="text-center text-sm text-gray-500 py-8 bg-gray-50 rounded-xl">
        Member since: {new Date(user.createdAt).toLocaleDateString('en-IN')}
      </div>
    </motion.div>
  )
}

export default Profile

