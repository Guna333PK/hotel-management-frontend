import { useNavigate } from "react-router-dom";
import "./dashboard.css";

export default function Dashboard() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div className="dashboard">
      <div className="overlay">
        <h1>Hotel Paradise</h1>

        <div className="buttons">
          <button onClick={() => navigate("/rooms")}>View Rooms</button>
          <button onClick={() => navigate("/bookings")}>My Bookings</button>
          <button onClick={logout} className="logout">Logout</button>
        </div>
      </div>
    </div>
  );
}
