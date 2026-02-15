const express = require("express");
const jwt = require("jsonwebtoken");
const Garage = require("../models/Garage");

const router = express.Router();


// token verify helper
const verifyToken = (req) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) return null;

  const token = authHeader.split(" ")[1];

  if (!token) return null;

  try {
    return jwt.verify(token, process.env.JWT_SECRET);
  } catch (err) {
    return null;
  }
};


// SAVE CAR
router.post("/save", async (req, res) => {

  const decoded = verifyToken(req);

  if (!decoded) {
    return res.status(401).json({ msg: "Unauthorized" });
  }

  const { carId } = req.body;

  if (!carId) {
    return res.status(400).json({ msg: "Car ID required" });
  }

  try {

    const exists = await Garage.findOne({
      userId: decoded.id,
      carId
    });

    if (exists) {
      return res.json({ msg: "Already saved" });
    }

    const entry = new Garage({
      userId: decoded.id,
      carId
    });

    await entry.save();

    res.json({ msg: "Saved to garage" });

  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
});


// GET USER GARAGE
router.get("/", async (req, res) => {

  const decoded = verifyToken(req);

  if (!decoded) {
    return res.status(401).json({ msg: "Unauthorized" });
  }

  try {

    const savedCars = await Garage.find({
      userId: decoded.id
    });

    res.json(savedCars);

  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
});


// REMOVE FROM GARAGE
router.delete("/remove", async (req, res) => {

  const decoded = verifyToken(req);

  if (!decoded) {
    return res.status(401).json({ msg: "Unauthorized" });
  }

  const { carId } = req.body;

  if (!carId) {
    return res.status(400).json({ msg: "Car ID required" });
  }

  try {

    await Garage.deleteOne({
      userId: decoded.id,
      carId
    });

    res.json({ msg: "Removed from garage" });

  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
});


module.exports = router;
