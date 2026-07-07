import React, { useState } from "react";

export default function SearchBar({
  defaultValue = "",
  defaultZone = "",
  zones = [],
  onSearch,
}) {
  const [q, setQ] = useState(defaultValue);
  const [zone, setZone] = useState(defaultZone);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(q, zone);
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 flex-col sm:flex-row">
      <div className="flex-1 flex items-center gap-2 bg-white/10 border border-white/15 rounded px-3 py-2">
        <svg
          className="w-4 h-4 text-white/40 flex-shrink-0"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
        <input
          type="text"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Plombier, coiffure, maçon..."
          className="bg-transparent text-white placeholder-white/30 text-sm outline-none flex-1"
        />
        {q && (
          <button
            type="button"
            onClick={() => setQ("")}
            className="text-white/40 hover:text-white/70"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        )}
      </div>

      <div className="flex items-center gap-2 bg-white/10 border border-white/15 rounded px-3 py-2 min-w-[160px]">
        <svg
          className="w-4 h-4 text-white/40 flex-shrink-0"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
          />
        </svg>
        <select
          value={zone}
          onChange={(e) => setZone(e.target.value)}
          className="bg-transparent text-white/70 text-sm outline-none flex-1 appearance-none"
        >
          <option value="" className="text-gray-900">
            Toute zone
          </option>
          {zones.map((z) => (
            <option key={z.id} value={z.id} className="text-gray-900">
              {z.nom}
            </option>
          ))}
        </select>
      </div>

      <button
        type="submit"
        className="bg-[#E8622A] hover:bg-[#d4541e] text-white text-sm font-medium px-5 py-2 rounded transition-colors"
      >
        Rechercher
      </button>
    </form>
  );
}
