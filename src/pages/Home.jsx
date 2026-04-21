import { useState } from "react";
import { useJobs } from "../hooks/useJobs";
import JobCard from "../components/JobCard";
import SearchBar from "../components/SearchBar";

const Home = () => {
  const { data, isLoading, error } = useJobs();
  const [search, setSearch] = useState("");

  if (isLoading) return <h2>Loading...</h2>;
  if (error) return <h2>Error fetching jobs</h2>;

  const filteredJobs = data.filter((job) =>
    job.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h1>Job Listings</h1>

      <SearchBar setSearch={setSearch} />

      {filteredJobs.map((job) => (
        <JobCard key={job.id} job={job} />
      ))}
    </div>
  );
};

export default Home;