import Application from '../models/Application.js';

const asyncHandler = fn => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

export const getApplications = asyncHandler(async (req, res) => {
  const { search = '', status = '' } = req.query;
  const filter = {};
  if (status) filter.status = status;
  if (search.trim()) filter.$or = [
    { company: { $regex: search.trim(), $options: 'i' } },
    { role: { $regex: search.trim(), $options: 'i' } },
    { location: { $regex: search.trim(), $options: 'i' } }
  ];
  const applications = await Application.find(filter).sort({ appliedDate: -1, createdAt: -1 });
  res.json({ success: true, count: applications.length, data: applications });
});

export const getStats = asyncHandler(async (req, res) => {
  const grouped = await Application.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]);
  const stats = { total: 0, Applied: 0, Shortlisted: 0, Interview: 0, Offered: 0, Rejected: 0 };
  grouped.forEach(item => { stats[item._id] = item.count; stats.total += item.count; });
  res.json({ success: true, data: stats });
});

export const createApplication = asyncHandler(async (req, res) => {
  const application = await Application.create(req.body);
  res.status(201).json({ success: true, message: 'Application created', data: application });
});

export const updateApplication = asyncHandler(async (req, res) => {
  const application = await Application.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!application) return res.status(404).json({ success: false, message: 'Application not found' });
  res.json({ success: true, message: 'Application updated', data: application });
});

export const deleteApplication = asyncHandler(async (req, res) => {
  const application = await Application.findByIdAndDelete(req.params.id);
  if (!application) return res.status(404).json({ success: false, message: 'Application not found' });
  res.json({ success: true, message: 'Application deleted' });
});
