import React, { useState, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import {
  usePrestataires,
  useCategories,
  useZones,
} from "../Hooks/usePrestataires";
import SearchBar from "../Components/search/SearchBar";
import CategoryFilter from "../Components/search/CategoryFilter";
import SidebarFilters from "../Components/search/SidebarFilters";
import PrestataireCard from "../Components/prestataire/PrestataireCard";
import { Pagination, Spinner } from "../Components/ui/index";

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [filters, setFilters] = useState({
    q: searchParams.get("q") || "",
    categorie: searchParams.get("categorie") || "",
    zone: searchParams.get("zone") || "",
    note_min: searchParams.get("note_min") || "",
    sort: searchParams.get("sort") || "note",
    page: parseInt(searchParams.get("page") || "1"),
  });

  const { data, isLoading, isError } = usePrestataires(filters);
  const { data: categories } = useCategories();
  const { data: zones } = useZones();

  const updateFilters = useCallback(
    (newFilters) => {
      const updated = { ...filters, ...newFilters, page: 1 };
      setFilters(updated);
      const params = {};
      Object.entries(updated).forEach(([k, v]) => {
        if (v) params[k] = v;
      });
      setSearchParams(params);
    },
    [filters, setSearchParams],
  );

  const prestataires = data?.items || [];
  const total = data?.total || 0;
  const totalPages = data?.totalPages || 1;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero + barre de recherche */}
      <div className="bg-[#1A1A2E] py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-white text-xl font-bold mb-1">
            Trouvez le bon prestataire à Dakar
          </h1>
          <p className="text-white/50 text-sm mb-5">
            Plombier, coiffeur, électricien, maçon... votre lien avec les pros
            du quartier.
          </p>
          <SearchBar
            defaultValue={filters.q}
            defaultZone={filters.zone}
            zones={zones || []}
            onSearch={(q, zone) => updateFilters({ q, zone })}
          />
        </div>
      </div>

      {/* Filtre par catégorie */}
      <CategoryFilter
        categories={categories || []}
        active={filters.categorie}
        onChange={(cat) => updateFilters({ categorie: cat })}
      />

      {/* Corps : sidebar + grille */}
      <div className="max-w-6xl mx-auto px-4 py-6 flex gap-6">
        <SidebarFilters
          zones={zones || []}
          activeZones={filters.zone ? filters.zone.split(",") : []}
          noteMin={filters.note_min}
          onZoneChange={(z) => updateFilters({ zone: z.join(",") })}
          onNoteChange={(note) => updateFilters({ note_min: note })}
        />

        <main className="flex-1 min-w-0">
          {/* En-tête résultats */}
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm text-gray-500">
              <span className="font-medium text-gray-900">{total}</span>{" "}
              prestataire{total !== 1 ? "s" : ""} trouvé{total !== 1 ? "s" : ""}
              {filters.categorie && (
                <span className="text-gray-400"> · {filters.categorie}</span>
              )}
            </p>
            <select
              value={filters.sort}
              onChange={(e) => updateFilters({ sort: e.target.value })}
              className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 bg-white outline-none focus:border-[#E8622A] transition-colors"
            >
              <option value="note">Mieux notés</option>
              <option value="recent">Plus récents</option>
              <option value="avis">Nombre d'avis</option>
            </select>
          </div>

          {/* Chargement */}
          {isLoading && (
            <div className="flex justify-center py-16">
              <Spinner size="lg" />
            </div>
          )}

          {/* Erreur */}
          {isError && (
            <div className="text-center py-16 text-red-500 text-sm">
              Une erreur est survenue. Veuillez réessayer.
            </div>
          )}

          {/* Aucun résultat */}
          {!isLoading && !isError && prestataires.length === 0 && (
            <div className="text-center py-16">
              <div className="text-4xl mb-3">🔍</div>
              <p className="text-gray-500 text-sm mb-2">
                Aucun prestataire trouvé
              </p>
              <p className="text-gray-400 text-xs">
                Essayez d'élargir votre recherche ou de changer de zone
              </p>
              {(filters.q || filters.categorie || filters.zone) && (
                <button
                  onClick={() =>
                    updateFilters({
                      q: "",
                      categorie: "",
                      zone: "",
                      note_min: "",
                    })
                  }
                  className="mt-4 text-sm text-[#E8622A] hover:underline"
                >
                  Effacer tous les filtres
                </button>
              )}
            </div>
          )}

          {/* Grille résultats */}
          {!isLoading && !isError && prestataires.length > 0 && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {prestataires.map((p) => (
                  <PrestataireCard key={p.id} prestataire={p} />
                ))}
              </div>
              <Pagination
                current={filters.page}
                total={totalPages}
                onChange={(page) => {
                  setFilters((f) => ({ ...f, page }));
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              />
            </>
          )}
        </main>
      </div>
    </div>
  );
}
