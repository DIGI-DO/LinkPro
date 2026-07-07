import React from "react";

const NOTES = [
  { label: "4 étoiles et +", value: "4" },
  { label: "3 étoiles et +", value: "3" },
  { label: "Toutes les notes", value: "" },
];

export default function SidebarFilters({
  zones,
  activeZones,
  noteMin,
  onZoneChange,
  onNoteChange,
}) {
  const toggleZone = (zoneId) => {
    if (activeZones.includes(zoneId)) {
      onZoneChange(activeZones.filter((z) => z !== zoneId));
    } else {
      onZoneChange([...activeZones, zoneId]);
    }
  };

  return (
    <aside className="hidden lg:block w-48 flex-shrink-0">
      <div className="sticky top-32">
        {/* Zones */}
        <div className="mb-6">
          <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-3">
            Zone / Commune
          </p>
          <div className="flex flex-col gap-1.5">
            {zones.map((zone) => (
              <label
                key={zone.id}
                className="flex items-center gap-2 cursor-pointer group"
              >
                <input
                  type="checkbox"
                  checked={activeZones.includes(String(zone.id))}
                  onChange={() => toggleZone(String(zone.id))}
                  className="accent-[#E8622A] w-3.5 h-3.5"
                />
                <span className="text-sm text-gray-600 group-hover:text-gray-900 transition-colors">
                  {zone.nom}
                </span>
              </label>
            ))}
          </div>
          {activeZones.length > 0 && (
            <button
              onClick={() => onZoneChange([])}
              className="mt-2 text-xs text-[#E8622A] hover:underline"
            >
              Effacer
            </button>
          )}
        </div>

        {/* Note minimale */}
        <div className="mb-6">
          <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-3">
            Note minimale
          </p>
          <div className="flex flex-col gap-1.5">
            {NOTES.map((n) => (
              <label
                key={n.value}
                className="flex items-center gap-2 cursor-pointer group"
              >
                <input
                  type="radio"
                  name="note_min"
                  value={n.value}
                  checked={noteMin === n.value}
                  onChange={() => onNoteChange(n.value)}
                  className="accent-[#E8622A] w-3.5 h-3.5"
                />
                <span className="text-sm text-gray-600 group-hover:text-gray-900 transition-colors">
                  {n.label}
                </span>
              </label>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
}
