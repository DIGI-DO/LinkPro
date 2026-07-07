// Spinner.jsx
import React from "react";

export function Spinner({ size = "md" }) {
  const sizes = { sm: "w-4 h-4", md: "w-8 h-8", lg: "w-12 h-12" };
  return (
    <div
      className={`${sizes[size]} border-2 border-gray-200 border-t-[#E8622A] rounded-full animate-spin`}
      role="status"
      aria-label="Chargement"
    />
  );
}

// Pagination.jsx
export function Pagination({ current, total, onChange }) {
  if (total <= 1) return null;

  const pages = [];
  const delta = 2;
  for (
    let i = Math.max(1, current - delta);
    i <= Math.min(total, current + delta);
    i++
  ) {
    pages.push(i);
  }

  return (
    <div className="flex items-center justify-center gap-2 mt-8">
      <button
        onClick={() => onChange(current - 1)}
        disabled={current === 1}
        className="w-8 h-8 flex items-center justify-center rounded border border-gray-200 text-gray-500 disabled:opacity-30 hover:border-gray-400 transition-colors"
        aria-label="Page précédente"
      >
        ‹
      </button>
      {pages[0] > 1 && (
        <>
          <button
            onClick={() => onChange(1)}
            className="w-8 h-8 flex items-center justify-center rounded border border-gray-200 text-sm text-gray-600 hover:border-gray-400"
          >
            1
          </button>
          {pages[0] > 2 && <span className="text-gray-400 text-sm">…</span>}
        </>
      )}
      {pages.map((p) => (
        <button
          key={p}
          onClick={() => onChange(p)}
          className={`w-8 h-8 flex items-center justify-center rounded border text-sm transition-colors ${
            p === current
              ? "bg-[#E8622A] border-[#E8622A] text-white"
              : "border-gray-200 text-gray-600 hover:border-gray-400"
          }`}
        >
          {p}
        </button>
      ))}
      {pages[pages.length - 1] < total && (
        <>
          {pages[pages.length - 1] < total - 1 && (
            <span className="text-gray-400 text-sm">…</span>
          )}
          <button
            onClick={() => onChange(total)}
            className="w-8 h-8 flex items-center justify-center rounded border border-gray-200 text-sm text-gray-600 hover:border-gray-400"
          >
            {total}
          </button>
        </>
      )}
      <button
        onClick={() => onChange(current + 1)}
        disabled={current === total}
        className="w-8 h-8 flex items-center justify-center rounded border border-gray-200 text-gray-500 disabled:opacity-30 hover:border-gray-400 transition-colors"
        aria-label="Page suivante"
      >
        ›
      </button>
    </div>
  );
}

// Badge.jsx
export function Badge({ children, variant = "default" }) {
  const variants = {
    default: "bg-gray-100 text-gray-600",
    orange: "bg-orange-100 text-orange-800",
    green: "bg-green-100 text-green-800",
    red: "bg-red-100 text-red-800",
    blue: "bg-blue-100 text-blue-800",
  };
  return (
    <span
      className={`inline-block text-xs px-2 py-0.5 rounded ${variants[variant]}`}
    >
      {children}
    </span>
  );
}

// Stars.jsx
export function Stars({ note = 0, size = "sm", showNote = false, count }) {
  const rounded = Math.round(note);
  const sizes = { sm: "text-sm", md: "text-base", lg: "text-lg" };
  return (
    <span className={`inline-flex items-center gap-1 ${sizes[size]}`}>
      <span className="text-[#E8622A]">
        {"★".repeat(rounded)}
        {"☆".repeat(5 - rounded)}
      </span>
      {showNote && (
        <span className="text-gray-500 text-xs">{note.toFixed(1)}</span>
      )}
      {count !== undefined && (
        <span className="text-gray-400 text-xs">({count})</span>
      )}
    </span>
  );
}

// Avatar.jsx
export function Avatar({ prenom, nom, src, size = "md" }) {
  const initiales =
    `${prenom?.[0] || ""}${nom?.[0] || ""}`.toUpperCase() || "?";
  const sizes = {
    xs: "w-7 h-7 text-xs",
    sm: "w-9 h-9 text-sm",
    md: "w-11 h-11 text-base",
    lg: "w-16 h-16 text-xl",
    xl: "w-20 h-20 text-2xl",
  };
  if (src) {
    return (
      <img
        src={src}
        alt={`${prenom} ${nom}`}
        className={`${sizes[size]} rounded-full object-cover flex-shrink-0`}
      />
    );
  }
  return (
    <div
      className={`${sizes[size]} rounded-full bg-orange-100 text-orange-700 font-medium flex items-center justify-center flex-shrink-0`}
      aria-hidden="true"
    >
      {initiales}
    </div>
  );
}
