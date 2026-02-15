const express = require('express');
const router = express.Router();
const cars = require('../data/cars')

router.get("/search", (req,res)=>{

    const { q } = req.query;

    // If no query → return all cars
    if(!q || q.trim() === ""){
        return res.json(cars);
    }

    const query = q.toLowerCase().trim();

    const results = cars.filter(car => {

        return (
            car.brand.toLowerCase().includes(query) ||
            car.model.toLowerCase().includes(query) ||
            car.engine.toLowerCase().includes(query) ||
            car.fuelType.toLowerCase().includes(query) ||
            car.year.toString().includes(query)
        );

    });

    res.json(results);

});

// multiple car compare kese karenge
router.get("/compare", (req, res) => {
  const { ids } = req.query;

  if (!ids) return res.json([]);

  const idArray = ids.split(",").map(id => Number(id));

  const selectedCars = cars.filter(car =>
    idArray.includes(car.id)
  );

  res.json(selectedCars);
});


module.exports = router;    