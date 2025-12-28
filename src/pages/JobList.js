import { useEffect, useState } from "react";
import { getAllJobs } from "../services/jobService";

function JobList() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    getAllJobs()
      .then((res) => setJobs(res.data))
      .catch(() => alert("Failed to load jobs"));
  }, []);

  return (
    <div className="container mt-5">
      <h2>Jobs</h2>

      {jobs.map((job) => (
        <div key={job.id} className="card p-3 mb-3">
          <h5>{job.title}</h5>
          <p>{job.location}</p>
        </div>
      ))}
    </div>
  );
}

export default JobList;
