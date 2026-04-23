const Job = require('../models/Job');

// @desc    Get all jobs (public)
exports.getJobs = async (req, res) => {
  try {
    const keyword = req.query.keyword ? {
      $or: [
        { title: { $regex: req.query.keyword, $options: 'i' } },
        { description: { $regex: req.query.keyword, $options: 'i' } }
      ]
    } : {};

    const location = req.query.location ? { location: { $regex: req.query.location, $options: 'i' } } : {};

    const salaryMin = req.query.salaryMin;
    const salaryMax = req.query.salaryMax;
    const salaryFilter = {};
    if (salaryMin || salaryMax) {
      salaryFilter.salary = {};
      if (salaryMin) salaryFilter.salary.$gte = salaryMin;
      if (salaryMax) salaryFilter.salary.$lte = salaryMax;
    }

    const jobs = await Job.find({ 
      ...keyword, 
      ...location, 
      ...salaryFilter,
      status: 'open' 
    })
      .populate('employer', 'name company profilePicture')
      .sort({ createdAt: -1 })
      .limit(20);

    res.json({
      success: true,
      count: jobs.length,
      data: jobs
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get single job (public)
exports.getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id)
      .populate('employer', 'name company profilePicture');

    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job not found'
      });
    }

    res.json({
      success: true,
      data: job
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get employer's jobs
exports.getMyJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ employer: req.user._id })
      .populate({
        path: 'applications',
        populate: { path: 'candidate', select: 'name email profilePicture' },
        options: { sort: { createdAt: -1 } }
      })
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      data: jobs
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Create job (employer)
exports.createJob = async (req, res) => {
  try {
    const jobData = {
      ...req.body,
      employer: req.user._id
    };

    const job = await Job.create(jobData);
    const populatedJob = await Job.findById(job._id).populate('employer', 'name company');
    
    res.status(201).json({
      success: true,
      data: populatedJob
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// @desc    Update job (employer)
exports.updateJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    
    if (!job) {
      return res.status(404).json({ success: false, message: 'Job not found' });
    }

    if (job.employer.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    const updatedJob = await Job.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    }).populate('employer', 'name company');

    res.json({ success: true, data: updatedJob });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// @desc    Delete job (employer)
exports.deleteJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({ success: false, message: 'Job not found' });
    }

    if (job.employer.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    await Job.findByIdAndDelete(req.params.id);

    res.json({ success: true, message: 'Job deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

