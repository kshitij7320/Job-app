import { useJobStore } from "../store/useJobStore";

const JobCard = ({ job }) => {
  const { savedJobs, addJob, removeJob } = useJobStore();

  const isSaved = savedJobs.find((j) => j.id === job.id);

  return (
    <div style={{ border: "1px solid #ccc", padding: "10px", margin: "10px" }}>
      <h3>{job.title}</h3>
      <p>{job.body}</p>

      <button
        onClick={() =>
          isSaved ? removeJob(job.id) : addJob(job)
        }
      >
        {isSaved ? "Remove" : "Save"}
      </button>
    </div>
  );
};

export default JobCard;