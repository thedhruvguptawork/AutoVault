import { useState, useEffect } from "react";
import axios from "axios";
import SearchBar from "../components/SearchBar";
import CarCard from "../components/CarCard";
import "./Explore.css";

function Explore() {

  const [cars, setCars] = useState([]);

  const fetchCars = async (query = "") => {
    const res = await axios.get(
      `http://localhost:5000/api/cars/search?q=${query}`
    );
    setCars(res.data);
  };

  useEffect(() => {
    fetchCars();
  }, []);

  return (
    <div className="explore">

      <SearchBar onSearch={fetchCars} />

      <div className="cars-grid">
        {cars.map(car => (
          <CarCard key={car.id} car={car} />
        ))}
      </div>

    </div>
  );
}

export default Explore;
