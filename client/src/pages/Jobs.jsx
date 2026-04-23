 import { useState, useEffect } from 'react'
import { Search, Filter, MapPin } from 'lucide-react'
import api from '../services/api'
import JobCard from '../components/JobCard'
import toast from 'react-hot-toast'

const Jobs = () => {
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({
    keyword: '',
    location: ''
  })

  useEffect(() => {
    fetchJobs()
  }, [])

  const fetchJobs = async () => {
    try {
      const params = new URLSearchParams()
      if (filters.keyword) params.append('keyword', filters.keyword)
      if (filters.location) params.append('location', filters.location)
      
      const res = await api.get(`/jobs?${params}`)
      setJobs(res.data.data)
    } catch (error) {
      toast.error('Failed to load jobs')
    } finally {
      setLoading(false)
    }
  }

  const handleFilter = () => {
    fetchJobs()
  }

if (loading) {
    return (
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 py-20">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="animate-pulse">
            <div className="bg-gray-200 h-48 rounded-xl"></div>
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col lg:flex-row gap-4 bg-white p-6 rounded-xl shadow-sm">
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Latest Jobs</h1>
          <p className="text-gray-600">Discover amazing opportunities</p>
        </div>
        
        <div className="flex flex-wrap gap-3">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Job title, company..."
              className="w-full pl-11 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              value={filters.keyword}
              onChange={(e) => setFilters({...filters, keyword: e.target.value})}
            />
          </div>
          
          <div className="relative flex-1 min-w-[200px]">
            <MapPin className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Location"
              className="w-full pl-11 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              value={filters.location}
              onChange={(e) => setFilters({...filters, location: e.target.value})}
            />
          </div>
          
          <button 
            onClick={handleFilter}
            className="btn-primary px-6 whitespace-nowrap"
          >
            <Filter className="w-5 h-5 inline mr-2" />
            Filter
          </button>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {jobs.length ? (
          jobs.map(job => (
            <JobCard key={job._id} job={job} />
          ))
        ) : (
          <div className="col-span-full text-center py-20 text-gray-500">
            No jobs found. Try different filters.
          </div>
        )}
      </div>
    </div>
  )
}

export default Jobs

