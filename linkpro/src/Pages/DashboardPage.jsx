import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { useAuth } from "../Hooks/useAuth";
import {
  useMonProfil,
  useCategories,
  useZones,
} from "../Hooks/usePrestataires";
import { prestataireService } from "../Services/api/AuthService";
import { Avatar, Stars, Badge, Spinner } from "../Components/ui/index";
import { rules } from "../utils/validators";
import { formatDate } from "../utils/formatters";

const TABS = ["Mon profil", "Statistiques", "Abonnement"];

export default function DashboardPage() {
  const { user } = useAuth();
  const [tab, setTab] = useState(0);
  const [editing, setEditing] = useState(false);
  const queryClient = useQueryClient();

  const { data: profil, isLoading } = useMonProfil();
  const { data: categories = [] } = useCategories();
  const { data: zones = [] } = useZones();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const mutation = useMutation({
    mutationFn: (data) => prestataireService.update(profil.id, data),
    onSuccess: () => {
      toast.success("Profil mis à jour !");
      setEditing(false);
      queryClient.invalidateQueries(["monProfil"]);
    },
    onError: () => toast.error("Erreur lors de la mise à jour."),
  });

  const startEdit = () => {
    reset({
      nomActivite: profil.nomActivite,
      description: profil.description,
      adresse: profil.adresse,
      telephone: profil.telephone,
      whatsapp: profil.whatsapp,
      instagram: profil.instagram,
      facebook: profil.facebook,
      categorieId: profil.categorie?.id,
      zoneId: profil.zone?.id,
    });
    setEditing(true);
  };

  if (isLoading)
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <Spinner size="lg" />
      </div>
    );

  const abonnementActif = profil?.abonnement?.statut === "actif";

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-[#1A1A2E] px-4 py-6">
        <div className="max-w-4xl mx-auto flex items-center gap-4">
          <Avatar prenom={user?.prenom} nom={user?.nom} size="lg" />
          <div>
            <h1 className="text-white font-bold text-lg">
              Bonjour, {user?.prenom} 👋
            </h1>
            <p className="text-white/50 text-sm">
              {profil?.nomActivite || "Mon espace prestataire"}
            </p>
            <div className="mt-1">
              {abonnementActif ? (
                <Badge variant="green">Abonnement actif</Badge>
              ) : (
                <Badge variant="red">Abonnement inactif</Badge>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Onglets */}
      <div className="bg-white border-b border-gray-100 sticky top-14 z-30">
        <div className="max-w-4xl mx-auto px-4 flex gap-1">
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

      <div className="max-w-4xl mx-auto px-4 py-6">
        {/* Onglet Profil */}
        {tab === 0 && (
          <div className="bg-white border border-gray-100 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-semibold text-gray-800">Mon profil</h2>
              {!editing && (
                <button
                  onClick={startEdit}
                  className="text-sm text-[#E8622A] border border-[#E8622A]/30 hover:border-[#E8622A] px-3 py-1.5 rounded transition-colors"
                >
                  Modifier
                </button>
              )}
            </div>

            {!editing ? (
              <div className="flex flex-col gap-4 text-sm">
                {[
                  { label: "Nom d'activité", val: profil?.nomActivite },
                  { label: "Catégorie", val: profil?.categorie?.nom },
                  { label: "Zone", val: profil?.zone?.nom },
                  { label: "Adresse", val: profil?.adresse },
                  { label: "Téléphone", val: profil?.telephone },
                  { label: "WhatsApp", val: profil?.whatsapp },
                  { label: "Instagram", val: profil?.instagram },
                  { label: "Facebook", val: profil?.facebook },
                ].map(
                  ({ label, val }) =>
                    val && (
                      <div
                        key={label}
                        className="flex gap-3 pb-3 border-b border-gray-50 last:border-0 last:pb-0"
                      >
                        <span className="text-gray-400 min-w-[120px]">
                          {label}
                        </span>
                        <span className="text-gray-800">{val}</span>
                      </div>
                    ),
                )}
                {profil?.description && (
                  <div className="flex gap-3 pb-3 border-b border-gray-50">
                    <span className="text-gray-400 min-w-[120px]">
                      Description
                    </span>
                    <p className="text-gray-800 leading-relaxed">
                      {profil.description}
                    </p>
                  </div>
                )}
              </div>
            ) : (
              <form
                onSubmit={handleSubmit((d) => mutation.mutate(d))}
                className="flex flex-col gap-4"
              >
                <div>
                  <label className="text-xs text-gray-500 block mb-1.5">
                    Nom d'activité *
                  </label>
                  <input
                    {...register("nomActivite", rules.nom)}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#E8622A] transition-colors"
                  />
                  {errors.nomActivite && (
                    <p className="text-xs text-red-500 mt-1">
                      {errors.nomActivite.message}
                    </p>
                  )}
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs text-gray-500 block mb-1.5">
                      Catégorie
                    </label>
                    <select
                      {...register("categorieId")}
                      className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#E8622A] bg-white"
                    >
                      {categories.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.nom}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs text-gray-500 block mb-1.5">
                      Zone
                    </label>
                    <select
                      {...register("zoneId")}
                      className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#E8622A] bg-white"
                    >
                      {zones.map((z) => (
                        <option key={z.id} value={z.id}>
                          {z.nom}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="text-xs text-gray-500 block mb-1.5">
                    Adresse
                  </label>
                  <input
                    {...register("adresse")}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#E8622A] transition-colors"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs text-gray-500 block mb-1.5">
                      Téléphone
                    </label>
                    <input
                      {...register("telephone", rules.telephone)}
                      className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#E8622A] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-gray-500 block mb-1.5">
                      WhatsApp
                    </label>
                    <input
                      {...register("whatsapp")}
                      className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#E8622A] transition-colors"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-xs text-gray-500 block mb-1.5">
                    Description *
                  </label>
                  <textarea
                    {...register("description", rules.description)}
                    rows={4}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#E8622A] transition-colors resize-none"
                  />
                  {errors.description && (
                    <p className="text-xs text-red-500 mt-1">
                      {errors.description.message}
                    </p>
                  )}
                </div>
                <div className="flex gap-2">
                  <button
                    type="submit"
                    disabled={mutation.isPending}
                    className="bg-[#E8622A] text-white px-5 py-2.5 rounded-lg text-sm font-medium disabled:opacity-50"
                  >
                    {mutation.isPending ? "Enregistrement..." : "Enregistrer"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditing(false)}
                    className="border border-gray-200 text-gray-600 px-5 py-2.5 rounded-lg text-sm hover:border-gray-400"
                  >
                    Annuler
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {/* Onglet Stats */}
        {tab === 1 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {[
              { label: "Vues ce mois", val: profil?.vuesMois || 0, icon: "👁️" },
              {
                label: "Clics WhatsApp",
                val: profil?.clicsWhatsapp || 0,
                icon: "💬",
              },
              {
                label: "Appels directs",
                val: profil?.clicsAppel || 0,
                icon: "📞",
              },
              { label: "Avis reçus", val: profil?.nombreAvis || 0, icon: "⭐" },
              {
                label: "Note moyenne",
                val: profil?.notesMoyenne
                  ? `${profil.notesMoyenne.toFixed(1)}/5`
                  : "—",
                icon: "🏆",
              },
              {
                label: "Profil complet",
                val: profil?.description && profil?.telephone ? "✓" : "⚠️",
                icon: "📋",
              },
            ].map((s) => (
              <div
                key={s.label}
                className="bg-white border border-gray-100 rounded-xl p-4"
              >
                <div className="text-2xl mb-2">{s.icon}</div>
                <div className="text-2xl font-bold text-gray-900">{s.val}</div>
                <div className="text-xs text-gray-400 mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>
        )}

        {/* Onglet Abonnement */}
        {tab === 2 && (
          <div className="bg-white border border-gray-100 rounded-2xl p-6">
            <h2 className="font-semibold text-gray-800 mb-5">Mon abonnement</h2>
            <div
              className={`rounded-xl p-4 mb-5 ${abonnementActif ? "bg-green-50 border border-green-100" : "bg-red-50 border border-red-100"}`}
            >
              <div className="flex items-center gap-2 mb-1">
                <span
                  className={`text-sm font-medium ${abonnementActif ? "text-green-700" : "text-red-700"}`}
                >
                  {abonnementActif
                    ? "✓ Abonnement actif"
                    : "⚠ Abonnement inactif"}
                </span>
              </div>
              {profil?.abonnement && (
                <p className="text-xs text-gray-500">
                  Expire le {formatDate(profil.abonnement.dateFin)}
                </p>
              )}
            </div>
            <div className="border border-gray-100 rounded-xl p-4 mb-5">
              <div className="flex justify-between items-center mb-1">
                <span className="text-sm text-gray-600">
                  Abonnement mensuel
                </span>
                <span className="font-bold text-gray-900">10 000 FCFA</span>
              </div>
              <p className="text-xs text-gray-400">
                Accès complet à l'annuaire Link Pro
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <button className="flex items-center justify-center gap-2 bg-[#1A1A2E] text-white py-2.5 rounded-lg text-sm font-medium">
                💙 Renouveler avec Wave
              </button>
              <button className="flex items-center justify-center gap-2 bg-orange-500 text-white py-2.5 rounded-lg text-sm font-medium">
                🟠 Renouveler avec Orange Money
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
