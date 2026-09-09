import React from "react";
import { Link } from "react-router-dom";
import { Avatar, Stars, Badge } from "../ui/index";
import { whatsappLink } from "../../utils/formatters";

export default function PrestataireCard({ prestataire }) {
  const {
    id,
    prenom,
    nom,
    nomActivite,
    categorie,
    zone,
    notesMoyenne,
    nombreAvis,
    estVedette,
    estVerifie,
    photoUrl,
    telephone,
    whatsapp,
    description,
  } = prestataire;

  const waLink = whatsappLink(
    whatsapp || telephone,
    `Bonjour ${prenom}, je vous contacte via Link Pro.`,
  );

  return (
    <div
      className={`bg-white rounded-xl border transition-all hover:shadow-sm overflow-hidden flex flex-col ${
        estVedette ? "border-[#E8622A] border-[1.5px]" : "border-gray-100"
      }`}
    >
      {/* En-tête carte */}
      <Link to={`/prestataires/${id}`} className="p-4 flex-1 block">
        {estVedette && (
          <div className="mb-2">
            <Badge variant="orange">En vedette</Badge>
          </div>
        )}

        <div className="flex items-start gap-3">
          <Avatar prenom={prenom} nom={nom} src={photoUrl} size="md" />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap">
              <p className="text-sm font-semibold text-gray-900 truncate">
                {prenom} {nom}
              </p>
              {estVerifie && (
                <span className="text-green-500 text-xs" title="Profil vérifié">
                  ✓
                </span>
              )}
            </div>
            <p className="text-xs text-gray-500 truncate mt-0.5">
              {nomActivite || categorie?.nom}
            </p>
            {zone && (
              <div className="flex items-center gap-1 mt-1.5">
                <svg
                  className="w-3 h-3 text-gray-300 flex-shrink-0"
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
                <span className="text-xs text-gray-400">{zone.nom}</span>
              </div>
            )}
          </div>
        </div>

        {/* Description courte */}
        {description && (
          <p className="text-xs text-gray-400 mt-3 leading-relaxed line-clamp-2">
            {description}
          </p>
        )}
      </Link>

      {/* Pied de carte */}
      <div className="px-4 py-2.5 border-t border-gray-50 flex items-center justify-between">
        <Stars note={notesMoyenne || 0} size="sm" count={nombreAvis} />
        {whatsapp || telephone ? (
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="flex items-center gap-1 text-xs text-[#25D366] hover:text-[#1da851] font-medium transition-colors"
            aria-label="Contacter sur WhatsApp"
          >
            <svg
              className="w-3.5 h-3.5"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
            </svg>
            WhatsApp
          </a>
        ) : (
          <span className="text-xs text-gray-300">Pas de contact</span>
        )}
      </div>
    </div>
  );
}
