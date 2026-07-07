import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../Context/AuthContext";

export default function Navbar() {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-[#1A1A2E] sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <span className="font-bold text-white text-base tracking-wide">
            Link<span className="text-[#E8622A]">Pro</span>
          </span>
          <span className="text-white/20 text-xs font-light hidden sm:inline">
            by DIGI&DO
          </span>
        </Link>

        {/* Liens desktop */}
        <div className="hidden md:flex items-center gap-6">
          <Link
            to="/recherche"
            className={`text-sm transition-colors ${isActive("/recherche") ? "text-white" : "text-white/60 hover:text-white"}`}
          >
            Rechercher
          </Link>
          {isAdmin && (
            <Link
              to="/admin"
              className={`text-sm transition-colors ${isActive("/admin") ? "text-white" : "text-white/60 hover:text-white"}`}
            >
              Admin
            </Link>
          )}
          {user ? (
            <div className="flex items-center gap-3">
              <Link
                to="/dashboard"
                className={`text-sm transition-colors ${isActive("/dashboard") ? "text-white" : "text-white/60 hover:text-white"}`}
              >
                Mon espace
              </Link>
              <button
                onClick={handleLogout}
                className="text-sm text-white/60 hover:text-white transition-colors"
              >
                Déconnexion
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link
                to="/login"
                className="text-sm text-white/60 hover:text-white transition-colors"
              >
                Connexion
              </Link>
              <Link
                to="/inscription"
                className="bg-[#E8622A] text-white text-sm px-4 py-1.5 rounded hover:bg-[#d4541e] transition-colors"
              >
                Devenir prestataire
              </Link>
            </div>
          )}
        </div>

        {/* Burger mobile */}
        <button
          className="md:hidden text-white/60 hover:text-white"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {menuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Menu mobile */}
      {menuOpen && (
        <div className="md:hidden border-t border-white/10 px-4 py-3 flex flex-col gap-3">
          <Link
            to="/recherche"
            className="text-sm text-white/70"
            onClick={() => setMenuOpen(false)}
          >
            Rechercher
          </Link>
          {isAdmin && (
            <Link
              to="/admin"
              className="text-sm text-white/70"
              onClick={() => setMenuOpen(false)}
            >
              Admin
            </Link>
          )}
          {user ? (
            <>
              <Link
                to="/dashboard"
                className="text-sm text-white/70"
                onClick={() => setMenuOpen(false)}
              >
                Mon espace
              </Link>
              <button
                onClick={() => {
                  handleLogout();
                  setMenuOpen(false);
                }}
                className="text-sm text-white/70 text-left"
              >
                Déconnexion
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="text-sm text-white/70"
                onClick={() => setMenuOpen(false)}
              >
                Connexion
              </Link>
              <Link
                to="/inscription"
                className="text-sm text-[#E8622A]"
                onClick={() => setMenuOpen(false)}
              >
                Devenir prestataire
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
