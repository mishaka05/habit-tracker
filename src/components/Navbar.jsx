import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>Habit Tracker</h2>

      <div>
        <Link to="/">Home</Link>
        {" | "}
        <Link to="/about">About</Link>
      </div>
    </nav>
  );
}

export default Navbar;