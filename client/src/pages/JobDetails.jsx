import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, FileText, MapPin, DollarSign, Briefcase, User } from 'lucide-react'
import api from '../services/api'
import { motion, AnimatePresence } from 'framer-motion'
import toast from 'react-hot-toast'
import { useContext } from 'react'
import AuthContext from '../context/AuthContext'

const JobDetails = () => {
  const { id } = useParams()
  const [job, setJob] = useState(null)
  const [loading, setLoading] = useState(true)
  const [showApplyModal, setShowApplyModal] = useState(false)
  const { user } = useContext(AuthContext)

  useEffect(() => {
    fetchJob()
  }, [id])

  const fetchJob = async () => {
    try {
      const res = await api.get(`/jobs/${id}`)
      setJob(res.data.data)
    } catch (error) {
      toast.error('Failed to load job')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-gray-500"
        >
          Loading job details...
        </motion.div>
      </div>
    )
  }

  if (!job) {
    return <div>Job not found</div>
  }

  const handleApply = () => {
    if (!user) {
      toast.error('Please login to apply')
      return
    }
    setShowApplyModal(true)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto space-y-8"
    >
      {/* Header */}
      <div className="bg-white rounded-2xl shadow-xl border p-8">
        <Link 
          to="/jobs" 
          className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-6"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to jobs
        </Link>
        
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="lg:flex-1">
            <div className="flex items-start justify-between mb-4">
              <h1 className="text-3xl font-bold text-gray-900">{job.title}</h1>
              <span className={`px-4 py-2 rounded-full text-sm font-medium ${
                job.status === 'open' 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-gray-100 text-gray-800'
              }`}>
                {job.status.toUpperCase()}
              </span>
            </div>
            
            <div className="space-y-2 mb-8">
              <div className="flex items-center">
                <Briefcase className="w-5 h-5 text-gray-400 mr-2" />
                <span className="font-semibold text-gray-900">{job.employer?.name || 'Company'}</span>
              </div>
              {job.employer?.company && (
                <div className="text-gray-600">{job.employer.company}</div>
              )}
              <div className="flex items-center">
                <MapPin className="w-5 h-5 text-gray-400 mr-2" />
                <span className="text-gray-600">{job.location}</span>
              </div>
              {job.salary && (
                <div className="flex items-center">
                  <DollarSign className="w-5 h-5 text-gray-400 mr-2" />
                  <span className="text-lg font-semibold text-green-600 bg-green-50 px-3 py-1 rounded-full">
                    {job.salary}
                  </span>
                </div>
              )}
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <button
                onClick={handleApply}
                disabled={job.status !== 'open' || !user}
                className="bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 text-white font-semibold py-4 px-8 rounded-xl shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
              >
                <FileText className="w-5 h-5 mr-2" />
                Apply Now
              </button>
              <Link 
                to="/jobs" 
                className="border border-gray-200 hover:border-gray-300 text-gray-700 font-medium py-4 px-8 rounded-xl hover:bg-gray-50 transition flex items-center justify-center"
              >
                Browse More Jobs
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Description & Requirements */}
      <div className="grid lg:grid-cols-2 gap-8">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white rounded-2xl shadow-xl border p-8"
        >
          <h2 className="text-2xl font-bold mb-6 flex items-center">
            <FileText className="w-7 h-7 mr-3 text-primary-600" />
            Description
          </h2>
          <div className="prose max-w-none text-gray-700 leading-relaxed">
            <p>{job.description}</p>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <div className="bg-white rounded-2xl shadow-xl border p-8">
            <h2 className="text-2xl font-bold mb-6 flex items-center">
              <User className="w-7 h-7 mr-3 text-primary-600" />
              Requirements
            </h2>
            <ul className="space-y-3">
              {job.requirements?.map((req, idx) => (
                <motion.li 
                  key={idx}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex items-start p-3 bg-gray-50 rounded-xl"
                >
                  <div className="w-2 h-2 bg-primary-600 rounded-full mt-2 mr-3 flex-shrink-0" />
                  <span>{req}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>

      {/* Apply Modal */}
      <AnimatePresence>
        {showApplyModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            onClick={(e) => e.target === e.currentTarget && setShowApplyModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-white rounded-2xl p-8 max-w-md w-full max-h-[90vh] overflow-y-auto"
            >
              <h3 className="text-2xl font-bold mb-6">Apply for {job.title}</h3>
              <p className="text-gray-600 mb-8">Please upload your resume and cover letter.</p>
              {/* Form would go here */}
              <div className="flex gap-3">
                <button 
                  className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium py-3 px-6 rounded-xl transition"
                  onClick={() => setShowApplyModal(false)}
                >
                  Cancel
                </button>
                <button className="flex-1 btn-primary py-3 px-6">
                  Submit Application
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default JobDetails

