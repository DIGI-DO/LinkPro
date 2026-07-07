import React, { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import api from "../Services/api/AuthService";
import { Avatar, Badge, Spinner } from "../Components/ui/index";
import { formatDate } from "../utils/formatters";

const TABS = ["Prestataires", "Paiements"];
const STATUTS = ["tous", "en_attente", "actif", "suspendu"];

export default function AdminPage() {
  const [tab, setTab] = useState(0);
  const [statut, setStatut] = useState("en_attente");
  const queryClient = useQueryClient();

  const { data: prestataires = [], isLoading } = useQuery({
    queryKey: ["admin-prestataires", statut],
    queryFn: () =>
      api
        .get("/admin/prestataires", {
          params: { statut: statut === "tous" ? undefined : statut },
        })
        .then((r) => r.data),
  });

  const { data: paiements = [] } = useQuery({
    queryKey: ["admin-paiements"],
    queryFn: () => api.get("/admin/paiements").then((r) => r.data),
    enabled: tab === 1,
  });

  const actionMutation = useMutation({
    mutationFn: ({ id, action }) =>
      api.put(`/admin/prestataires/${id}/${action}`),
    onSuccess: (_, { action }) => {
      toast.success(
        action === "valider" ? "Profil validé !" : "Profil suspendu.",
      );
      queryClient.invalidateQueries(["admin-prestataires"]);
    },
    onError: () => toast.error("Une erreur est survenue."),
  });

  const BADGE_MAP = {
    actif: "green",
    en_attente: "blue",
    suspendu: "red",
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-[#1A1A2E] px-4 py-5">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-white font-bold text-lg">Back-office Link Pro</h1>
          <p className="text-white/40 text-sm">Administration DIGI&DO</p>
        </div>
      </div>

      {/* Résumé rapide */}
      <div className="max-w-5xl mx-auto px-4 py-4 grid grid-cols-3 gap-4">
        {[
          {
            label: "En attente",
            val: prestataires.filter((p) => p.statut === "en_attente").length,
            color: "text-blue-600",
          },
          {
            label: "Actifs",
            val: prestataires.filter((p) => p.statut === "actif").length,
            color: "text-green-600",
          },
          {
            label: "Suspendus",
            val: prestataires.filter((p) => p.statut === "suspendu").length,
            color: "text-red-600",
          },
        ].map((s) => (
          <div
            key={s.label}
            className="bg-white border border-gray-100 rounded-xl p-4 text-center"
          >
            <div className={`text-2xl font-bold ${s.color}`}>{s.val}</div>
            <div className="text-xs text-gray-400 mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Onglets */}
      <div className="bg-white border-b border-gray-100 sticky top-14 z-30">
        <div className="max-w-5xl mx-auto px-4 flex gap-1">
          {TABS.map((t, i) => (
            <button
              key={t}
              onClick={() => setTab(i)}
              className={`px-4 py-3 text-sm transition-colors border-b-2 ${
                tab === i
                  ? "border-[#E8622A] text-[#E8622A] font-medium"
                  : "border-transparent text-gray-500 hover:text-gray-800"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-5">
        {/* Onglet Prestataires */}
        {tab === 0 && (
          <>
            {/* Filtre statut */}
            <div className="flex gap-2 mb-4 flex-wrap">
              {STATUTS.map((s) => (
                <button
                  key={s}
                  onClick={() => setStatut(s)}
                  className={`px-3 py-1.5 rounded-full text-xs transition-colors capitalize ${
                    statut === s
                      ? "bg-[#E8622A] text-white"
                      : "bg-white border border-gray-200 text-gray-500 hover:border-gray-400"
                  }`}
                >
                  {s === "tous" ? "Tous" : s.replace("_", " ")}
                </button>
              ))}
            </div>

            {isLoading ? (
              <div className="flex justify-center py-12">
                <Spinner />
              </div>
            ) : prestataires.length === 0 ? (
              <p className="text-center text-gray-400 py-12">
                Aucun prestataire dans cette catégorie.
              </p>
            ) : (
              <div className="flex flex-col gap-3">
                {prestataires.map((p) => (
                  <div
                    key={p.id}
                    className="bg-white border border-gray-100 rounded-xl p-4 flex items-center gap-4"
                  >
                    <Avatar prenom={p.prenom} nom={p.nom} size="md" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <p className="text-sm font-medium text-gray-800">
                          {p.prenom} {p.nom}
                        </p>
                        <Badge variant={BADGE_MAP[p.statut] || "default"}>
                          {p.statut?.replace("_", " ")}
                        </Badge>
                      </div>
                      <p className="text-xs text-gray-500">
                        {p.nomActivite} · {p.categorie?.nom} · {p.zone?.nom}
                      </p>
                      <p className="text-xs text-gray-400 mt-0.5">
                        Inscrit le {formatDate(p.createdAt)}
                      </p>
                    </div>
                    <div className="flex gap-2 flex-shrink-0">
                      {p.statut !== "actif" && (
                        <button
                          onClick={() =>
                            actionMutation.mutate({
                              id: p.id,
                              action: "valider",
                            })
                          }
                          disabled={actionMutation.isPending}
                          className="bg-green-500 hover:bg-green-600 text-white text-xs px-3 py-1.5 rounded transition-colors disabled:opacity-50"
                        >
                          Valider
                        </button>
                      )}
                      {p.statut !== "suspendu" && (
                        <button
                          onClick={() =>
                            actionMutation.mutate({
                              id: p.id,
                              action: "suspendre",
                            })
                          }
                          disabled={actionMutation.isPending}
                          className="bg-red-50 hover:bg-red-100 text-red-600 text-xs px-3 py-1.5 rounded border border-red-100 transition-colors disabled:opacity-50"
                        >
                          Suspendre
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {/* Onglet Paiements */}
        {tab === 1 && (
          <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  {["Prestataire", "Montant", "Moyen", "Statut", "Date"].map(
                    (h) => (
                      <th
                        key={h}
                        className="text-left text-xs text-gray-400 font-medium px-4 py-3"
                      >
                        {h}
                      </th>
                    ),
                  )}
                </tr>
              </thead>
              <tbody>
                {paiements.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="text-center text-gray-400 py-8">
                      Aucun paiement.
                    </td>
                  </tr>
                ) : (
                  paiements.map((p) => (
                    <tr
                      key={p.id}
                      className="border-b border-gray-50 last:border-0 hover:bg-gray-50/50"
                    >
                      <td className="px-4 py-3 text-gray-800">
                        {p.prestataire?.prenom} {p.prestataire?.nom}
                      </td>
                      <td className="px-4 py-3 font-medium text-gray-900">
                        {p.montant?.toLocaleString()} FCFA
                      </td>
                      <td className="px-4 py-3 text-gray-500 capitalize">
                        {p.moyen}
                      </td>
                      <td className="px-4 py-3">
                        <Badge
                          variant={
                            p.statut === "succès"
                              ? "green"
                              : p.statut === "en_attente"
                                ? "blue"
                                : "red"
                          }
                        >
                          {p.statut}
                        </Badge>
                      </td>
                      <td className="px-4 py-3 text-gray-400 text-xs">
                        {formatDate(p.createdAt)}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
