const express = require('express');
const multer = require('multer');
const { 
  createApplication, 
  getMyApplications, 
  getJobApplications,
  updateApplicationStatus 
} = require('../controllers/applicationController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// Multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/resumes/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});
const upload = multer({ storage });

router.use(protect);

// Candidate: create application
router.post('/', upload.single('resume'), createApplication);

// Candidate: my applications
router.get('/myapplications', getMyApplications);

// Employer: job applications
router.get('/:jobId/applications', authorize('employer'), getJobApplications);

// Employer: update status
router.put('/:id/status', authorize('employer'), updateApplicationStatus);

module.exports = router;

