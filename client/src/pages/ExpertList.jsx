import { useEffect, useState } from "react";
import API from "../api/api";
import ExpertCard from "../components/ExpertCard";

export default function ExpertList() {
  const [experts, setExperts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchExperts = async () => {
    setLoading(true);
    const res = await API.get(`/experts?search=${search}&category=${category}`);
    setExperts(res.data.experts);
    setLoading(false);
  };

  useEffect(() => { fetchExperts(); }, []);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Find an Expert</h1>

      {/* Filters */}
      <div className="flex gap-4 mb-6">
        <input
          placeholder="Search expert..."
          className="border p-2 rounded w-full"
          onChange={(e)=>setSearch(e.target.value)}
        />

        <select
          className="border p-2 rounded"
          onChange={(e)=>setCategory(e.target.value)}
        >
          <option value="">All</option>
          <option>Doctor</option>
          <option>Lawyer</option>
          <option>Mentor</option>
        </select>

        <button
          onClick={fetchExperts}
          className="bg-indigo-600 text-white px-4 rounded"
        >
          Search
        </button>
      </div>

      {/* Loading */}
      {loading && <p>Loading experts...</p>}

      {/* Grid */}
      <div className="grid md:grid-cols-3 gap-6">
        {experts.map((exp) => (
          <ExpertCard key={exp._id} expert={exp} />
        ))}
      </div>
    </div>
  );
}