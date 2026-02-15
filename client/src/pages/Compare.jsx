import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import "./Compare.css";

function Compare() {

  const location = useLocation();
  const [cars, setCars] = useState([]);

  useEffect(() => {
    const query = new URLSearchParams(location.search);
    const ids = query.get("ids");

    if (ids) {
      axios
        .get(`http://localhost:5000/api/cars/compare?ids=${ids}`)
        .then(res => setCars(res.data));
    }
  }, [location]);

  if (cars.length === 0) return <p>No cars selected</p>;

  return (
    <div className="compare">

      <h1>Car Comparison</h1>

      <table>
        <thead>
          <tr>
            <th>Spec</th>
            {cars.map(car => (
              <th key={car.id}>{car.brand} {car.model}</th>
            ))}
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>Horsepower</td>
            {cars.map(car => <td key={car.id}>{car.hp} HP</td>)}
          </tr>
          <tr>
            <td>Top Speed</td>
            {cars.map(car => <td key={car.id}>{car.topSpeed} km/h</td>)}
          </tr>
          <tr>
            <td>Transmission</td>
            {cars.map(car => <td key={car.id}>{car.transmission}</td>)}
          </tr>
          <tr>
            <td>Fuel Type</td>
            {cars.map(car => <td key={car.id}>{car.fuelType}</td>)}
          </tr>
          <tr>
            <td>Price</td>
            {cars.map(car => (
              <td key={car.id}>
                ₹{car.priceINR.toLocaleString()}
              </td>
            ))}
          </tr>
        </tbody>
      </table>

    </div>
  );
}

export default Compare;
