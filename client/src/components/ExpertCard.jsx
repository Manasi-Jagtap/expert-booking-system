import { Link } from "react-router-dom";

export default function ExpertCard({ expert }) {
  return (
    <div className="bg-white p-5 rounded-2xl shadow hover:shadow-lg transition">
      <h2 className="text-xl font-semibold">{expert.name}</h2>
      <p className="text-gray-500">{expert.category}</p>

      <div className="flex justify-between mt-3">
        <span>⭐ {expert.rating}</span>
        <span>{expert.experience} yrs</span>
      </div>

      <Link
        to={`/expert/${expert._id}`}
        className="block text-center mt-4 bg-indigo-600 text-white py-2 rounded-lg"
      >
        View Details
      </Link>
    </div>
  );
}