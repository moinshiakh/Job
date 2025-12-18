let jobs = [];

exports.getJobs = (req, res) => {
  const { location, type, experience } = req.query;
  let filtered = jobs;

  if (location) filtered = filtered.filter(j => j.location?.toLowerCase().includes(location.toLowerCase()));
  if (type) filtered = filtered.filter(j => j.type?.toLowerCase() === type.toLowerCase());
  if (experience) filtered = filtered.filter(j => j.experience?.toLowerCase() === experience.toLowerCase());

  res.json(filtered);
};

exports.getJobById = (req, res) => {
  const job = jobs.find(j => j.id === req.params.id);
  job ? res.json(job) : res.status(404).json({ message: "Job not found" });
};
