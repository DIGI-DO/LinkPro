import React from "react";
import { useParams, Link } from "react-router-dom";
import { usePrestataire } from "../Hooks/usePrestataires";
import { useQuery } from "@tanstack/react-query";
import { avisService } from "../Services/api/AuthService";
import { Avatar, Stars, Badge, Spinner } from "../Components/ui/index";
import ContactSidebar from "../Components/prestataire/ContactSidebar";
import AvisSection from "../Components/prestataire/AvisSection";

export default function PrestatairePage() {
  const { id } = useParams();

  const { data: prestataire, isLoading, isError } = usePrestataire(id);
  const { data: avis = [] } = useQuery({
    queryKey: ["avis", id],
    queryFn: () => avisService.getByPrestataire(id).then((r) => r.data),
    enabled: !!id,
  });

  if (isLoading)
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <Spinner size="lg" />
      </div>
    );

  if (isError || !prestataire)
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <p className="text-gray-500 mb-4">Ce prestataire est introuvable.</p>
        <Link
          to="/recherche"
          className="text-[#E8622A] hover:underline text-sm"
        >
          ← Retour à la recherche
        </Link>
      </div>
    );

  const {
    prenom,
    nom,
    nomActivite,
    description,
    services,
    zone,
    categorie,
    estVedette,
    estVerifie,
  } = prestataire;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-[#1A1A2E] px-4 py-6">
        <div className="max-w-5xl mx-auto">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs text-white/40 mb-5">
            <Link to="/" className="hover:text-white/70 transition-colors">
              Accueil
            </Link>
            <span>›</span>
            <Link
              to="/recherche"
              className="hover:text-white/70 transition-colors"
            >
              Recherche
            </Link>
            {categorie && (
              <>
                <span>›</span>
                <Link
                  to={`/recherche?categorie=${categorie.slug}`}
                  className="hover:text-white/70 transition-colors"
                >
                  {categorie.nom}
                </Link>
              </>
            )}
            <span>›</span>
            <span className="text-white/70">
              {prenom} {nom}
            </span>
          </nav>

          <div className="flex items-start gap-4">
            <Avatar
              prenom={prenom}
              nom={nom}
              src={prestataire.photoUrl}
              size="xl"
            />
            <div className="flex-1">
              <div className="flex flex-wrap gap-2 mb-2">
                {estVedette && <Badge variant="orange">En vedette</Badge>}
                {estVerifie && <Badge variant="green">✓ Profil vérifié</Badge>}
              </div>
              <h1 className="text-white text-xl font-bold mb-1">
                {prenom} {nom}
              </h1>
              <p className="text-white/60 text-sm mb-3">
                {nomActivite || categorie?.nom}
                {zone && <span> · {zone.nom}, Dakar</span>}
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <Stars
                  note={prestataire.notesMoyenne || 0}
                  size="md"
                  showNote
                  count={prestataire.nombreAvis}
                />
                {prestataire.tempsReponse && (
                  <span className="text-white/40 text-xs">
                    ⏱ Répond {prestataire.tempsReponse}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Corps */}
      <div className="max-w-5xl mx-auto px-4 py-6 flex gap-6 items-start">
        {/* Colonne principale */}
        <div className="flex-1 min-w-0 flex flex-col gap-4">
          {/* À propos */}
          {description && (
            <section className="bg-white border border-gray-100 rounded-xl p-5">
              <h2 className="text-sm font-medium text-gray-400 uppercase tracking-wider mb-3">
                À propos
              </h2>
              <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-line">
                {description}
              </p>
            </section>
          )}

          {/* Services */}
          {services?.length > 0 && (
            <section className="bg-white border border-gray-100 rounded-xl p-5">
              <h2 className="text-sm font-medium text-gray-400 uppercase tracking-wider mb-3">
                Services proposés
              </h2>
              <div className="flex flex-wrap gap-2">
                {services.map((s, i) => (
                  <span
                    key={i}
                    className="bg-gray-50 border border-gray-100 rounded-full px-3 py-1 text-sm text-gray-600"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </section>
          )}

          {/* Avis */}
          <section className="bg-white border border-gray-100 rounded-xl p-5">
            <h2 className="text-sm font-medium text-gray-400 uppercase tracking-wider mb-4">
              Avis clients{" "}
              {avis.length > 0 && (
                <span className="text-gray-900 normal-case">
                  ({avis.length})
                </span>
              )}
            </h2>
            <AvisSection prestataireId={id} avis={avis} />
          </section>
        </div>

        {/* Sidebar contact */}
        <aside className="w-56 flex-shrink-0 hidden md:block sticky top-28">
          <ContactSidebar prestataire={prestataire} />
        </aside>
      </div>

      {/* Boutons flottants mobile */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 p-3 flex gap-2 z-50">
        {(prestataire.whatsapp || prestataire.telephone) && (
          <a
            href={`https://wa.me/221${(prestataire.whatsapp || prestataire.telephone).replace(/\D/g, "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 bg-[#25D366] text-white py-2.5 rounded-lg text-sm font-medium"
          >
            WhatsApp
          </a>
        )}
        {prestataire.telephone && (
          <a
            href={`tel:${prestataire.telephone}`}
            className="flex-1 flex items-center justify-center gap-2 bg-gray-100 text-gray-700 py-2.5 rounded-lg text-sm"
          >
            Appeler
          </a>
        )}
      </div>
    </div>
  );
}
