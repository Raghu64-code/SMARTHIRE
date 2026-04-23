const Application = require('../models/Application');
const Job = require('../models/Job');

// @desc    Create job application (candidate)
exports.createApplication = async (req, res) => {
  try {
    const { job: jobId, coverLetter } = req.body;
    const resume = req.file ? req.file.path : null;

    if (!resume) {
      return res.status(400).json({ success: false, message: 'Resume required' });
    }

    // Check if already applied
    const existingApp = await Application.findOne({ 
      candidate: req.user._id, 
      job: jobId 
    });
    if (existingApp) {
      return res.status(400).json({ 
        success: false, 
        message: 'Already applied to this job' 
      });
    }

    const job = await Job.findById(jobId);
    if (!job || job.status === 'closed') {
      return res.status(400).json({ success: false, message: 'Job not available' });
    }

    const application = await Application.create({
      candidate: req.user._id,
      job: jobId,
      coverLetter,
      resume
    });

    res.status(201).json({ 
      success: true, 
      data: application 
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get my applications (candidate)
exports.getMyApplications = async (req, res) => {
  try {
    const applications = await Application.find({ candidate: req.user._id })
      .populate('job', 'title company salary')
      .sort({ createdAt: -1 });

    res.json({ success: true, data: applications });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get job applications (employer)
exports.getJobApplications = async (req, res) => {
  try {
    const job = await Job.findById(req.params.jobId);
    
    if (job.employer.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    const applications = await Application.find({ job: req.params.jobId })
      .populate('candidate', 'name email resume')
      .sort({ createdAt: -1 });

    res.json({ success: true, data: applications });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update application status (employer)
exports.updateApplicationStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const application = await Application.findById(req.params.id).populate('job');

    if (!application) {
      return res.status(404).json({ success: false, message: 'Application not found' });
    }

    if (application.job.employer.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    const updated = await Application.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    res.json({ success: true, data: updated });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

