import { useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api/api";

export default function Booking() {
  const { id } = useParams();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    notes: ""
  });

  const [msg, setMsg] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post("/bookings", { ...form, expertId: id });
      setMsg("✅ Booking Successful!");
    } catch (err) {
      setMsg(err.response.data.message);
    }
  };

  return (
    <div>
      <h2>Book Session</h2>

      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl shadow max-w-lg">
        <h2 className="text-2xl font-bold mb-4">Book Session</h2>

        <input className="input" name="name" placeholder="Name" onChange={handleChange} required />
        <input className="input" name="email" placeholder="Email" onChange={handleChange} required />
        <input className="input" name="phone" placeholder="Phone" onChange={handleChange} required />
        <input className="input" type="date" name="date" onChange={handleChange} required />
        <input className="input" name="time" placeholder="Time Slot" onChange={handleChange} required />

        <textarea className="input" name="notes" placeholder="Notes" onChange={handleChange} />

        <button className="bg-indigo-600 text-white w-full py-3 rounded-lg mt-3">
          Confirm Booking
        </button>

        <p className="mt-3 text-green-600">{msg}</p>
      </form>

      
    </div>
  );
}