import React from "react";

const ICONS = {
  "Beauté & bien-être": "💅",
  Bâtiment: "🏗️",
  Plomberie: "🔧",
  Électricité: "⚡",
  Artisanat: "🎨",
  Maçonnerie: "🧱",
};

export default function CategoryFilter({ categories, active, onChange }) {
  return (
    <div className="bg-white border-b border-gray-100 sticky top-14 z-40">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex gap-1 overflow-x-auto py-2 scrollbar-hide">
          <button
            onClick={() => onChange("")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm whitespace-nowrap transition-colors ${
              !active
                ? "bg-orange-100 text-orange-800 border border-orange-200"
                : "text-gray-500 hover:text-gray-800 border border-transparent hover:border-gray-200"
            }`}
          >
            Toutes
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => onChange(active === cat.slug ? "" : cat.slug)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm whitespace-nowrap transition-colors ${
                active === cat.slug
                  ? "bg-orange-100 text-orange-800 border border-orange-200"
                  : "text-gray-500 hover:text-gray-800 border border-transparent hover:border-gray-200"
              }`}
            >
              <span>{ICONS[cat.nom] || "📌"}</span>
              {cat.nom}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
