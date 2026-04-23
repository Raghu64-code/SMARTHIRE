import { useState, useEffect, useContext } from 'react'
import AuthContext from '../context/AuthContext'
import api from '../services/api'
import { Briefcase, User, FileText } from 'lucide-react'
import toast from 'react-hot-toast'

const Dashboard = () => {
  const { user } = useContext(AuthContext)
  const [stats, setStats] = useState({})
  const [recentItems, setRecentItems] = useState([])

  useEffect(() => {
    fetchDashboardData()
  }, [user])

  const fetchDashboardData = async () => {
    try {
        if (user.role === 'employer') {
          const [jobsRes] = await Promise.all([
            api.get('/jobs/myjobs')
          ])
          const totalApps = jobsRes.data.data.reduce((sum, job) => sum + (job.applications?.length || 0), 0)
          setStats({
            jobs: jobsRes.data.data.length,
            applications: totalApps,
            candidates: totalApps // unique candidates
          })
          setRecentItems(jobsRes.data.data.slice(0, 5))
        } else {
          const res = await api.get('/applications/myapplications')
          setStats({
            applications: res.data.data.length,
            savedJobs: 0
          })
          setRecentItems(res.data.data.slice(0, 5))
        }
    } catch (error) {
      toast.error('Failed to load dashboard')
    }
  }

  const StatsCard = ({ icon: Icon, title, value, color = 'primary' }) => (
    <div className={`p-6 rounded-xl shadow-sm border border-${color}-100 bg-${color}-50/50`}>
      <div className="flex items-center">
        <div className={`p-3 rounded-lg bg-${color}-100`}>
          <Icon className={`w-6 h-6 text-${color}-600`} />
        </div>
        <div className="ml-4">
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
        </div>
      </div>
    </div>
  )

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600">
            Welcome back, <span className="font-semibold">{user.name}</span>!
          </p>
        </div>
        {user.role === 'employer' && (
          <a href="/post-job" className="btn-primary">
            <Briefcase className="w-4 h-4 inline mr-2" />
            Post New Job
          </a>
        )}
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {user.role === 'employer' ? (
          <>
            <StatsCard icon={Briefcase} title="Total Jobs" value={stats.jobs || 0} />
            <StatsCard icon={FileText} title="Applications" value={stats.applications || 0} color="green" />
            <StatsCard icon={User} title="Candidates" value={stats.candidates || 0} color="purple" />
          </>
        ) : (
          <>
            <StatsCard icon={FileText} title="Applications" value={stats.applications || 0} color="blue" />
            <StatsCard icon={Briefcase} title="Saved Jobs" value={stats.jobs || 0} />
          </>
        )}
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-6">Recent Activity</h2>
        <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
          {recentItems.map((item) => (
            <div key={item._id} className="p-6 border-b last:border-b-0 hover:bg-gray-50">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-gray-900">{item.title || item.job?.title}</h3>
                  <p className="text-sm text-gray-600">{item.status || 'Posted'}</p>
                </div>
                <span className="text-sm text-gray-500">
                  {new Date(item.createdAt || item.job.createdAt).toLocaleDateString()}
                </span>
              </div>
            </div>
          ))}
          {!recentItems.length && (
            <div className="text-center py-12 text-gray-500">
              No recent activity
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Dashboard

