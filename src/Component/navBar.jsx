
import { Link, NavLink } from "react-router-dom";
import { BookOpen, Plus } from "lucide-react";

export default function Navbar() {
  return (
    <header className="navbar">
      {/* Logo */}
      <Link to="/" className="logo">
        <BookOpen size={24} />
        <span>InkSpace</span>
      </Link>

      {/* Navigation */}
      <nav className="nav-links">
        <NavLink to="/" className="nav-link">
          Home
        </NavLink>

        <NavLink to="/create" className="create-link">
          <Plus size={18} />
          <span>Write a post</span>
        </NavLink>
      </nav>
    </header>
  );
}
