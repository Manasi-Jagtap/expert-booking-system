import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-indigo-600 text-white px-6 py-4 flex justify-between">
      <Link to="/" className="text-xl font-bold">ExpertBook</Link>

      <Link
        to="/my-bookings"
        className="bg-white text-indigo-600 px-4 py-2 rounded-lg"
      >
        My Bookings
      </Link>
    </nav>
  );
}