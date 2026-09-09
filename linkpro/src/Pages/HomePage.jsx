import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCategories } from "../Hooks/usePrestataires";

const STATS = [
  { val: "500+", label: "Prestataires actifs" },
  { val: "5", label: "Catégories de métiers" },
  { val: "Dakar", label: "Zone de lancement" },
  { val: "10K FCFA", label: "Abonnement / mois" },
];

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Recherchez",
    desc: "Choisissez une catégorie et votre zone à Dakar.",
  },
  {
    step: "02",
    title: "Trouvez",
    desc: "Consultez les fiches des prestataires disponibles près de vous.",
  },
  {
    step: "03",
    title: "Contactez",
    desc: "Appelez ou écrivez directement sur WhatsApp en un clic.",
  },
];

export default function HomePage() {
  const { data: categories } = useCategories();
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    const q = e.target.q.value.trim();
    navigate(`/recherche${q ? `?q=${encodeURIComponent(q)}` : ""}`);
  };

  return (
    <div>
      {/* Hero */}
      <section className="bg-[#1A1A2E] py-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-block bg-[#E8622A]/20 text-[#E8622A] text-xs px-3 py-1 rounded mb-5 tracking-widest uppercase">
            Dakar, Sénégal
          </div>
          <h1 className="text-white text-3xl sm:text-4xl font-bold leading-tight mb-4">
            Votre lien avec les
            <br />
            <span className="text-[#E8622A]">prestataires de confiance</span>
          </h1>
          <p className="text-white/50 text-base mb-8 max-w-xl mx-auto">
            Trouvez un plombier, une coiffeuse, un électricien ou un maçon dans
            votre quartier — rapidement et simplement.
          </p>

          {/* Barre de recherche rapide */}
          <form onSubmit={handleSearch} className="flex gap-2 max-w-lg mx-auto">
            <input
              name="q"
              type="text"
              placeholder="Que cherchez-vous ? (plombier, coiffure...)"
              className="flex-1 bg-white/10 border border-white/15 rounded px-4 py-2.5 text-white placeholder-white/30 text-sm outline-none focus:border-white/30 transition-colors"
            />
            <button
              type="submit"
              className="bg-[#E8622A] hover:bg-[#d4541e] text-white px-5 py-2.5 rounded text-sm font-medium transition-colors whitespace-nowrap"
            >
              Rechercher
            </button>
          </form>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-[#E8622A] py-6 px-4">
        <div className="max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-4">
          {STATS.map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-white text-2xl font-bold">{s.val}</div>
              <div className="text-white/70 text-xs mt-0.5">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Catégories */}
      <section className="py-12 px-4 bg-[#F5F2ED]">
        <div className="max-w-4xl mx-auto">
          <p className="text-xs text-[#E8622A] uppercase tracking-widest mb-2 text-center">
            Catégories
          </p>
          <h2 className="text-2xl font-bold text-[#1A1A2E] text-center mb-8">
            Tous les métiers dont vous avez besoin
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {(categories || []).map((cat) => (
              <Link
                key={cat.id}
                to={`/recherche?categorie=${cat.slug}`}
                className="bg-white border border-gray-100 rounded-xl p-5 flex flex-col items-center gap-3 hover:border-[#E8622A]/30 hover:shadow-sm transition-all group"
              >
                {cat.icone ? (
                  <img
                    src={cat.icone}
                    alt={cat.nom}
                    className="w-10 h-10 object-contain"
                  />
                ) : (
                  <span className="text-3xl">📌</span>
                )}
                <span className="text-sm font-medium text-gray-800 group-hover:text-[#E8622A] transition-colors text-center">
                  {cat.nom}
                </span>
              </Link>
            ))}
          </div>
          <div className="text-center mt-6">
            <Link
              to="/recherche"
              className="text-sm text-[#E8622A] hover:underline"
            >
              Voir tous les prestataires →
            </Link>
          </div>
        </div>
      </section>

      {/* Comment ça marche */}
      <section className="py-12 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <p className="text-xs text-[#E8622A] uppercase tracking-widest mb-2 text-center">
            Simple
          </p>
          <h2 className="text-2xl font-bold text-[#1A1A2E] text-center mb-10">
            Comment ça marche
          </h2>
          <div className="grid sm:grid-cols-3 gap-8">
            {HOW_IT_WORKS.map((step) => (
              <div key={step.step} className="text-center">
                <div className="w-12 h-12 bg-[#E8622A]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-[#E8622A] font-bold text-sm">
                    {step.step}
                  </span>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA prestataire */}
      <section className="bg-[#1A1A2E] py-12 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-white text-2xl font-bold mb-3">
            Vous êtes prestataire ?
          </h2>
          <p className="text-white/50 text-sm mb-6">
            Rejoignez Link Pro et soyez visible par des milliers de clients à
            Dakar. Abonnement à seulement 10 000 FCFA/mois.
          </p>
          <Link
            to="/inscription"
            className="inline-block bg-[#E8622A] hover:bg-[#d4541e] text-white px-8 py-3 rounded text-sm font-medium transition-colors"
          >
            Créer mon profil prestataire
          </Link>
        </div>
      </section>
    </div>
  );
}
