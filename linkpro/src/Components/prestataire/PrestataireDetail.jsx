import React from "react";
import { Avatar, Stars, Badge } from "../ui/index";
import AvisSection from "./AvisSection";
import ContactSidebar from "./ContactSidebar";

export default function PrestataireDetail({ prestataire, avis = [] }) {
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
    photoUrl,
    notesMoyenne,
    nombreAvis,
    tempsReponse,
  } = prestataire;

  return (
    <div className="flex gap-6 items-start">
      {/* Colonne principale */}
      <div className="flex-1 min-w-0 flex flex-col gap-4">
        {/* En-tête prestataire */}
        <div className="bg-white border border-gray-100 rounded-xl p-5">
          <div className="flex items-start gap-4">
            <Avatar prenom={prenom} nom={nom} src={photoUrl} size="lg" />
            <div className="flex-1">
              <div className="flex flex-wrap gap-2 mb-1.5">
                {estVedette && <Badge variant="orange">En vedette</Badge>}
                {estVerifie && <Badge variant="green">✓ Profil vérifié</Badge>}
              </div>
              <h1 className="text-lg font-bold text-gray-900 mb-0.5">
                {prenom} {nom}
              </h1>
              <p className="text-sm text-gray-500 mb-2">
                {nomActivite || categorie?.nom}
                {zone && (
                  <span className="text-gray-400"> · {zone.nom}, Dakar</span>
                )}
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <Stars
                  note={notesMoyenne || 0}
                  size="md"
                  showNote
                  count={nombreAvis}
                />
                {tempsReponse && (
                  <span className="text-gray-400 text-xs">
                    ⏱ Répond {tempsReponse}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Description */}
        {description && (
          <section className="bg-white border border-gray-100 rounded-xl p-5">
            <h2 className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-3">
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
            <h2 className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-3">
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
          <h2 className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-4">
            Avis clients{" "}
            {avis.length > 0 && (
              <span className="text-gray-900 normal-case font-semibold">
                ({avis.length})
              </span>
            )}
          </h2>
          <AvisSection prestataireId={prestataire.id} avis={avis} />
        </section>
      </div>

      {/* Sidebar contact — masquée sur mobile (gérée dans PrestatairePage) */}
      <aside className="w-56 flex-shrink-0 hidden md:block sticky top-28">
        <ContactSidebar prestataire={prestataire} />
      </aside>
    </div>
  );
}
