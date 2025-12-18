export default function JobCard({ job }) {
  return (
    <div className="job-card">
      <h3>{job.title}</h3>
      <p>{job.company}</p>
      <p>{job.location} | {job.type}</p>
      <p>Experience: {job.experience}</p>
    </div>
  );
}
