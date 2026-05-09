import { useState } from "react";
import API from "../api/api";

export default function MyBookings() {
  const [email, setEmail] = useState("");
  const [bookings, setBookings] = useState([]);

  const fetchBookings = async () => {
    const res = await API.get(`/bookings?email=${email}`);
    setBookings(res.data);
  };

  return (
    <div>
      <h2>My Bookings</h2>

      <input
        placeholder="Enter your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <button onClick={fetchBookings}>Search</button>

      <div className="grid gap-4 mt-6">
        {bookings.map((b) => (
          <div key={b._id} className="bg-white p-4 rounded-xl shadow">
            <h3 className="font-bold">{b.expertName}</h3>
            <p>{b.date} • {b.time}</p>
            <span className="text-indigo-600 font-semibold">{b.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}