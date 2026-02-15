import { useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
import "./CarCard.css";

function CarCard({ car }) {

  const navigate = useNavigate();
  const [saved, setSaved] = useState(false);

  const handleSave = async (e) => {
    e.stopPropagation();

    const token = localStorage.getItem("token");

    if (!token) {
      alert("Login required");
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:5000/api/garage/save",
        { carId: car.id },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      console.log(res.data);
      setSaved(true);

    } catch (err) {
  console.log("FULL ERROR:", err);
  console.log("RESPONSE:", err.response);
  console.log("DATA:", err.response?.data);
  alert("Error saving car");
}

  };

  return (
    <div
      className="car-card"
      onClick={() => navigate(`/car/${car.id}`)}
    >

      <div className="card-image">

        <img
  src={car.image}
  alt={`${car.brand} ${car.model}`}
  onError={(e) =>
    (e.target.src =
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70")
  }
/>


        <div
          className={`save-icon ${saved ? "saved" : ""}`}
          onClick={handleSave}
        >
          ♥
        </div>

      </div>

      <div className="card-body">
        <h3>{car.brand} {car.model}</h3>

        <div className="card-specs">
          <span>{car.hp} HP</span>
          <span>{car.topSpeed} km/h</span>
        </div>

        <p className="price">
          ₹{car.priceINR.toLocaleString()}
        </p>
      </div>

    </div>
  );
}

export default CarCard;
