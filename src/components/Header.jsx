import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../state/AuthContext";
import { Menu, X } from "lucide-react"; // for hamburger icons

export default function Header() {
  const { isOwner, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/");
    setMenuOpen(false);
  };

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <header className="border-b bg-white/70 backdrop-blur sticky top-0 z-20">
      <div className="container mx-auto flex items-center justify-between py-3 px-4">
        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-bold tracking-tight"
          onClick={() => setMenuOpen(false)}
        >
          Blog<span className="text-indigo-600">Box</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-4">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `px-3 py-2 rounded-xl transition ${
                isActive ? "bg-indigo-100 text-indigo-700" : "hover:bg-gray-100"
              }`
            }
          >
            Home
          </NavLink>

          {isOwner && (
            <NavLink
              to="/new"
              className="px-3 py-2 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 transition"
            >
              New Post
            </NavLink>
          )}

          {!isOwner ? (
            <NavLink
              to="/login"
              className="px-3 py-2 rounded-xl border border-gray-300 hover:bg-gray-100 transition"
            >
              Owner Login
            </NavLink>
          ) : (
            <button
              onClick={handleLogout}
              className="px-3 py-2 rounded-xl border border-gray-300 hover:bg-gray-100 transition"
            >
              Logout
            </button>
          )}
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={toggleMenu}
          className="md:hidden p-2 rounded-lg hover:bg-gray-100"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {menuOpen && (
        <nav className="md:hidden bg-white border-t px-4 py-3 space-y-2">
          <NavLink
            to="/"
            onClick={() => setMenuOpen(false)}
            className={({ isActive }) =>
              `block px-3 py-2 rounded-lg ${
                isActive ? "bg-indigo-100 text-indigo-700" : "hover:bg-gray-100"
              }`
            }
          >
            Home
          </NavLink>

          {isOwner && (
            <NavLink
              to="/new"
              onClick={() => setMenuOpen(false)}
              className="block px-3 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700"
            >
              New Post
            </NavLink>
          )}

          {!isOwner ? (
            <NavLink
              to="/login"
              onClick={() => setMenuOpen(false)}
              className="block px-3 py-2 rounded-lg border border-gray-300 hover:bg-gray-100"
            >
              Owner Login
            </NavLink>
          ) : (
            <button
              onClick={handleLogout}
              className="w-full text-left px-3 py-2 rounded-lg border border-gray-300 hover:bg-gray-100"
            >
              Logout
            </button>
          )}
        </nav>
      )}
    </header>
  );
}
