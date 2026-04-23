const Home = () => {
  return (
    <div className="text-center py-20">
      <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-primary-600 to-blue-700 bg-clip-text text-transparent mb-6">
        Find Your Dream Job
      </h1>
      <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
        SmartHire connects talented candidates with great companies. Post jobs, 
        search opportunities, and manage applications all in one place.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <a href="/jobs" className="btn-primary text-lg py-4 px-8">
          Browse Jobs
        </a>
        <a href="/register" className="border border-gray-300 text-gray-800 font-medium py-4 px-8 rounded-lg hover:bg-gray-50 transition">
          Get Started Free
        </a>
      </div>
      
      {/* Stats - fake for now */}
      <div className="grid md:grid-cols-3 gap-8 mt-24">
        <div>
          <div className="text-3xl font-bold text-primary-600">10K+</div>
          <div className="text-gray-600">Jobs Posted</div>
        </div>
        <div>
          <div className="text-3xl font-bold text-green-600">50K+</div>
          <div className="text-gray-600">Candidates</div>
        </div>
        <div>
          <div className="text-3xl font-bold text-purple-600">1K+</div>
          <div className="text-gray-600">Companies</div>
        </div>
      </div>
    </div>
  )
}

export default Home

