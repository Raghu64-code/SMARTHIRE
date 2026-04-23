import { useState } from 'react'
import { useForm } from 'react-hook-form'
import api from '../services/api'
import toast from 'react-hot-toast'
import { ArrowLeft, MapPin, DollarSign, FileText } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const PostJob = () => {
  const navigate = useNavigate()
  const { register, handleSubmit, formState: { errors }, reset } = useForm()

  const onSubmit = async (data) => {
    try {
      await api.post('/jobs', data)
      toast.success('Job posted successfully!')
      reset()
      navigate('/dashboard')
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to post job')
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <button 
        onClick={() => navigate('/dashboard')}
        className="flex items-center text-gray-600 hover:text-gray-900 mb-8"
      >
        <ArrowLeft className="w-5 h-5 mr-2" />
        Back to Dashboard
      </button>

      <div className="bg-white p-8 rounded-2xl shadow-xl border">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Post New Job</h1>
        <p className="text-gray-600 mb-8">Share your opportunity with thousands of candidates</p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3 flex items-center">
              <FileText className="w-5 h-5 mr-2 text-primary-600" />
              Job Title
            </label>
            <input
              {...register('title', { required: 'Job title is required' })}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500"
              placeholder="e.g. Senior React Developer"
            />
            {errors.title && <p className="text-red-600 text-sm mt-1">{errors.title.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3 flex items-center">
              <FileText className="w-5 h-5 mr-2 text-primary-600" />
              Description
            </label>
            <textarea
              {...register('description', { required: 'Description required', maxLength: 1000 })}
              rows="5"
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 resize-vertical"
              placeholder="Tell candidates about this role..."
            />
            {errors.description && <p className="text-red-600 text-sm mt-1">{errors.description.message}</p>}
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3 flex items-center">
                <MapPin className="w-5 h-5 mr-2 text-primary-600" />
                Location
              </label>
              <input
                {...register('location', { required: 'Location required' })}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500"
                placeholder="e.g. Remote, New York, SF"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3 flex items-center">
                <DollarSign className="w-5 h-5 mr-2 text-primary-600" />
                Salary Range
              </label>
              <input
                {...register('salary', { required: 'Salary info required' })}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500"
                placeholder="e.g. $80k-$120k or Negotiable"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Requirements (one per line)
            </label>
            <textarea
              {...register('requirements', {})}
              rows="4"
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500"
              placeholder="3+ years React experience&#10;Node.js knowledge&#10;..."
            />
          </div>

          <button 
            type="submit"
            className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-semibold py-4 rounded-xl shadow-lg hover:shadow-xl transition-all"
          >
            Post Job Now
          </button>
        </form>
      </div>
    </div>
  )
}

export default PostJob

