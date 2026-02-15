import "./SpecTable.css";

function SpecTable({car}) {

  return (
    <table className="spec-table">
      <tbody>
        <tr><td>Year</td><td>{car.year}</td></tr>
        <tr><td>Engine</td><td>{car.engine}</td></tr>
        <tr><td>Horsepower</td><td>{car.hp} HP</td></tr>
        <tr><td>Transmission</td><td>{car.transmission}</td></tr>
        <tr><td>Top Speed</td><td>{car.topSpeed} km/h</td></tr>
        <tr><td>Fuel Type</td><td>{car.fuelType}</td></tr>
        <tr><td>Price</td><td>₹{car.priceINR.toLocaleString()}</td></tr>
      </tbody>
    </table>
  );
}

export default SpecTable;
