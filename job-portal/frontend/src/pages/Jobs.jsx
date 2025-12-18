import { useState, useEffect } from "react";
import { fetchJobs } from "../api/jobsApi";
import JobFilter from "../components/JobFilter";
import JobList from "../components/JobList";

export default function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [filters, setFilters] = useState({});

  useEffect(() => {
    fetchJobs(filters).then(setJobs);
  }, [filters]);

  return (
    <div>
      <h1>Job Portal</h1>
      <JobFilter filters={filters} setFilters={setFilters} />
      <JobList jobs={jobs} />
    </div>
  );
}
