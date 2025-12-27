import { useEffect, useState } from "react";
import { api } from "../api";
import "./rooms.css";

export default function Rooms() {
  const [rooms, setRooms] = useState([]);

  const user = JSON.parse(localStorage.getItem("user"));
  const email = user?.email;

  useEffect(() => {
    loadRooms();
  }, []);

  const loadRooms = async () => {
    try {
      const res = await api.get("/api/rooms");
      setRooms(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const bookRoom = async (id) => {
    try {
      await api.post(`/api/bookings/${id}?email=${email}`);
      alert("Room booked successfully!");
      loadRooms(); // refresh UI
    } catch (err) {
      alert("Booking failed");
    }
  };

  const getImage = (type) => {
    if (type === "1BHK") return "/images/room1.jpg";
    if (type === "2BHK") return "/images/room2.jpeg";
    if (type === "3BHK") return "/images/room3.webp";
    return "/images/suiteroom.jpg";
  };

  return (
    <div className="rooms-page">
      <h2 className="title">Available Rooms</h2>

      <div className="rooms-grid">
        {rooms.map((room) => (
          <div key={room.id} className="room-card">
            <img src={getImage(room.type)} alt="room" />

            <h3>{room.type}</h3>
            <p>Room #{room.roomNumber}</p>
            <p>₹ {room.price}</p>

            {room.available ? (
              <button onClick={() => bookRoom(room.id)}>Book</button>
            ) : (
              <span className="booked">Booked</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
