import { Link } from "react-router-dom";

export default function NavBar() {
  return (
    <nav className="p-4 bg-gray-800 text-white flex gap-4">
      <Link to="/">Home</Link>
      <Link to="/planet">Planets</Link>
      <Link to="/star">Stars</Link>
      <Link to="/galaxy">Galaxies</Link>
      <Link to="/nebula">Nebulae</Link>
    </nav>
  );
}
