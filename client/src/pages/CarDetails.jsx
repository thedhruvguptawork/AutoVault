import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import SpecTable from "../components/SpecTable";

function CarDetails() {

    const { id } = useParams();
    const [car, setCar] = useState(null);

    useEffect(() => {
        axios.get(`http://localhost:5000/api/cars/${id}`)
            .then(res => setCar(res.data));
    }, [id]);

    if (!car) return <p>Loading...</p>;
    const saveToGarage = async () => {
        await axios.post("http://localhost:5000/api/garage/save", {
            userId: "123", // replace later with real auth id
            carId: car.id
        });
        alert("Saved");
    };

    return (
        <div style={{ padding: "30px" }}>
            <h1>{car.brand} {car.model}</h1>
            <SpecTable car={car} />
            <button onClick={saveToGarage}>Save To Garage</button>

        </div>
    );
}

export default CarDetails;
