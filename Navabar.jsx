// src/components/Navbar.jsx
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="">
      <h1 className="">URL Shortener</h1>
      <div className="">
        <Link to="/" className="">
          Shortener
        </Link>
        <Link to="/stats" className="">
          Statistics
        </Link>
      </div>
    </nav>
  );
}
