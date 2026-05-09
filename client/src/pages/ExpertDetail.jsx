import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api/api";
import io from "socket.io-client";

const socket = io("http://localhost:5000");

export default function ExpertDetail() {
  const { id } = useParams();
  const [expert, setExpert] = useState(null);

  useEffect(() => {
    fetchExpert();

    socket.on("slotUpdated", fetchExpert);
    return () => socket.off("slotUpdated");
  }, []);

  const fetchExpert = async () => {
    const res = await API.get(`/experts/${id}`);
    setExpert(res.data);
  };

  if (!expert) return <h2>Loading...</h2>;

  return (
    <div>
      <h2>{expert.name}</h2>
      <p>{expert.category}</p>
      <p>Experience: {expert.experience} yrs</p>
      <p>Rating: ⭐ {expert.rating}</p>

      <h3 className="text-2xl mt-6 mb-3">Available Slots</h3>

      {expert.slots.map((day, i) => (
        <div key={i} className="mb-5">
          <h4 className="font-semibold mb-2">{day.date}</h4>

          <div className="flex flex-wrap gap-3">
            {day.times.map((time, j) => (
              <button
                key={j}
                disabled={time.booked}
                className={`px-4 py-2 rounded-lg border 
            ${time.booked
                    ? "bg-gray-300 cursor-not-allowed"
                    : "bg-green-100 hover:bg-green-200"}`}
              >
                {time.value}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}