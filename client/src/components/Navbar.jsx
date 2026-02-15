import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar() {

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <nav className="navbar">

      <Link to="/" className="logo">
        AutoVault
      </Link>

      <div className="nav-right">

        <Link to="/">Home</Link>
        <Link to="/explore">Explore</Link>

        {token ? (
          <>
            <Link to="/garage">My Garage</Link>
            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="https://portfolio-one-nu-cwuhzbdqmy.vercel.app/">Developer</Link>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}

      </div>

    </nav>
  );
}

export default Navbar;
