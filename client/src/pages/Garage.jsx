import { useEffect, useState } from "react";
import axios from "axios";
import CarCard from "../components/CarCard";
import "./Garage.css";

function Garage() {

  const [cars, setCars] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {

    const fetchGarage = async () => {

      const saved = await axios.get(
        "http://localhost:5000/api/garage",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const allCars = await axios.get(
        "http://localhost:5000/api/cars/search"
      );

      const filtered = allCars.data.filter(car =>
        saved.data.some(s => s.carId === car.id)
      );

      setCars(filtered);
    };

    if (token) fetchGarage();

  }, [token]);

  if (!token) return <h2 style={{textAlign:"center",marginTop:"150px"}}>Login required</h2>;

  return (
    <div className="garage">

      <h1>My Garage</h1>

      <div className="garage-grid">
        {cars.map(car => (
          <CarCard key={car.id} car={car} />
        ))}
      </div>

    </div>
  );
}

export default Garage;
