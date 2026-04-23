const express = require('express');
const { 
  getJobs, 
  getJobById,
  getMyJobs, 
  createJob, 
  deleteJob, 
  updateJob 
} = require('../controllers/jobController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router({ mergeParams: true });

// GET /api/jobs - public job listing
router.route('/').get(getJobs);

// Protected routes
router.use(protect);

// Employer only
router.route('/myjobs').get(authorize('employer'), getMyJobs);
router.route('/').post(authorize('employer'), createJob);
router.route('/:id')
  .get(getJobById)
  .put(authorize('employer'), updateJob)
  .delete(authorize('employer'), deleteJob);

module.exports = router;

