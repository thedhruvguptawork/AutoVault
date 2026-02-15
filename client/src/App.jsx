import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import CarDetails from "./pages/CarDetails";
import Compare from "./pages/Compare";
import Navbar from "./components/Navbar";
import Explore from "./pages/Explore";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Garage from "./pages/Garage";
function App() {
  return (
    <Router>
      <Navbar />
      <Routes>


        <Route path="/" element={<Home />} />
        <Route path="/explore" element={<Explore />} />

        <Route path="/car/:id" element={<CarDetails />} />
        <Route path="/compare" element={<Compare />} />


        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />


<Route path="/garage" element={<Garage />} />

      </Routes>
    </Router>
  );
}

export default App;
