import { useEffect, useState } from "react";
import { api } from "../api";
import "./bookings.css";

export default function Bookings() {
  const [bookings, setBookings] = useState([]);

  const user = JSON.parse(localStorage.getItem("user"));
  const email = user?.email;

  useEffect(() => {
    api.get(`/api/bookings?email=${email}`)
      .then(res => setBookings(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div className="booking-page">
      <h2>My Bookings</h2>

      {bookings.length === 0 && <p>No bookings found</p>}

      <div className="booking-list">
        {bookings.map(b => (
          <div key={b.id} className="booking-card">
            <h3>Room {b.roomNumber}</h3>
            <p>Type: {b.roomType}</p>
            <p>Price: ₹{b.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
