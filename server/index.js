require('dotenv').config();
const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')


const app = express();
app.use(cors());
app.use(express.json());

 mongoose.connect(process.env.MONGO_URI)
 .then(()=>console.log("MONGODB CONNECTED"))
 .catch(err=>console.log(err));

app.get("/",(req,res)=>{
  res.send("AutoVault API Running")
})

const authRoutes = require("./Routes/auth");
app.use("/api/auth", authRoutes);

const carRoutes = require("./Routes/cars");
app.use("/api/cars", carRoutes);

const garageRoutes = require("./Routes/garage");
app.use("/api/garage", garageRoutes);


const PORT = process.env.PORT||5000;
console.log("JWT_SECRET:", process.env.JWT_SECRET);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});