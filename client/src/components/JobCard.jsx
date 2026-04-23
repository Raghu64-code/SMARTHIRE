import { MapPin, Eye, ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useContext } from 'react'
import AuthContext from '../context/AuthContext'

const JobCard = ({ job }) => {
  const { user } = useContext(AuthContext)

  return (
    <motion.div 
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 300 }}
      className="bg-white rounded-xl shadow-md hover:shadow-xl border border-gray-100 group cursor-pointer overflow-hidden"
    >
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <h3 className="text-xl font-bold text-gray-900 line-clamp-1 pr-4">
            {job.title}
          </h3>
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${
            job.status === 'open' 
              ? 'bg-green-100 text-green-800' 
              : 'bg-gray-100 text-gray-800'
          }`}>
            {job.status}
          </span>
        </div>
        
        <p className="text-sm text-gray-600 mb-4 line-clamp-3">{job.description}</p>
        
        <div className="space-y-2 mb-6">
          <div className="flex items-center text-sm">
            <MapPin className="w-4 h-4 mr-1 text-gray-400" />
            <span className="text-gray-600">{job.location}</span>
          </div>
          {job.salary && (
            <div className="text-lg font-semibold text-primary-600 bg-primary-50 px-3 py-1 rounded-lg inline-block">
              💰 {job.salary}
            </div>
          )}
        </div>
      </div>
      
      <div className="flex items-center justify-between text-sm text-gray-500 p-4 bg-gray-50">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
            <Eye className="w-4 h-4 text-primary-600" />
          </div>
          <div>
            <div className="font-medium text-gray-900">{job.employer?.name || 'Company'}</div>
            {job.employer?.company && (
              <div className="text-xs">{job.employer.company}</div>
            )}
          </div>
        </div>
        <Link 
          to={`/jobs/${job._id}`}
          className="group-hover:text-primary-600 flex items-center text-xs font-medium"
        >
          View Details <ArrowRight className="w-3 h-3 ml-1 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </motion.div>
  )
}

export default JobCard

