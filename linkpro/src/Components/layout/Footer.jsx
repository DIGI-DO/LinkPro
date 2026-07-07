import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-[#0F0F1E] text-white/40 text-sm">
      <div className="max-w-6xl mx-auto px-4 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="font-bold text-white text-sm">
            Link<span className="text-[#E8622A]">Pro</span>
          </span>
          <span className="text-white/20">·</span>
          <span>by DIGI&DO</span>
        </div>
        <div className="flex items-center gap-4">
          <Link
            to="/recherche"
            className="hover:text-white/70 transition-colors"
          >
            Rechercher
          </Link>
          <Link
            to="/inscription"
            className="hover:text-white/70 transition-colors"
          >
            Devenir prestataire
          </Link>
          <a
            href="mailto:contact@digiendo.sn"
            className="hover:text-white/70 transition-colors"
          >
            Contact
          </a>
        </div>
        <span>© {new Date().getFullYear()} DIGI AND DO · Dakar, Sénégal</span>
      </div>
    </footer>
  );
}
