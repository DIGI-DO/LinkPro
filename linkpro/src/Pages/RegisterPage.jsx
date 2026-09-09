import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { authService, prestataireService } from "../Services/api";
import { useCategories, useZones } from "../Hooks/usePrestataires";
import { rules } from "../utils/validators";

const STEPS = ["Compte", "Profil", "Confirmation"];

function StepIndicator({ current }) {
  return (
    <div className="flex items-center justify-center gap-3 mb-8">
      {STEPS.map((label, i) => (
        <React.Fragment key={label}>
          <div className="flex items-center gap-2">
            <div
              className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-medium transition-colors ${
                i < current
                  ? "bg-green-500 text-white"
                  : i === current
                    ? "bg-[#E8622A] text-white"
                    : "bg-gray-100 text-gray-400"
              }`}
            >
              {i < current ? "✓" : i + 1}
            </div>
            <span
              className={`text-sm ${i === current ? "text-gray-900 font-medium" : "text-gray-400"}`}
            >
              {label}
            </span>
          </div>
          {i < STEPS.length - 1 && <div className="w-8 h-px bg-gray-200" />}
        </React.Fragment>
      ))}
    </div>
  );
}

export default function RegisterPage() {
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  // On stocke le token temporairement entre l'étape 1 et 2
  const [tempToken, setTempToken] = useState(null);

  const { data: categories = [] } = useCategories();
  const { data: zones = [] } = useZones();

  const {
    register,
    handleSubmit,
    trigger,
    formState: { errors },
  } = useForm();

  // Étape 0 → 1 : créer le compte User
  const handleCompte = async (data) => {
    const valid = await trigger([
      "email",
      "password",
      "prenom",
      "nom",
      "telephone",
    ]);
    if (!valid) return;
    setLoading(true);
    try {
      await authService.register({
        email: data.email,
        password: data.password,
        prenom: data.prenom,
        nom: data.nom,
        telephone: data.telephone,
      });
      // Connexion automatique pour récupérer le token
      const loginRes = await authService.login(data.email, data.password);
      setTempToken(loginRes.data.token);
      localStorage.setItem("token", loginRes.data.token);
      setStep(1);
    } catch (err) {
      const msg = err.response?.data?.message || "Une erreur est survenue.";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  // Étape 1 → 2 : créer le profil Prestataire
  const handleProfil = async (data) => {
    const valid = await trigger([
      "nomActivite",
      "categorieId",
      "zoneId",
      "description",
    ]);
    if (!valid) return;
    setLoading(true);
    try {
      await prestataireService.create({
        nomActivite: data.nomActivite,
        categorieId: data.categorieId,
        zoneId: data.zoneId,
        adresse: data.adresse,
        description: data.description,
        whatsapp: data.whatsapp,
      });
      toast.success("Profil créé ! En attente de validation.");
      setStep(2);
    } catch (err) {
      const msg =
        err.response?.data?.message || "Erreur lors de la création du profil.";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 py-8 bg-gray-50">
      <div className="w-full max-w-md">
        <div className="text-center mb-6">
          <Link to="/" className="inline-block">
            <span className="text-xl font-bold text-[#1A1A2E]">
              Link<span className="text-[#E8622A]">Pro</span>
            </span>
          </Link>
          <p className="text-gray-500 text-sm mt-2">
            Créez votre profil prestataire
          </p>
        </div>

        <StepIndicator current={step} />

        <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
          {/* Étape 0 — Compte */}
          {step === 0 && (
            <form
              onSubmit={handleSubmit(handleCompte)}
              className="flex flex-col gap-4"
            >
              <h2 className="text-base font-semibold text-gray-800 mb-1">
                Informations personnelles
              </h2>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-gray-500 block mb-1.5">
                    Prénom *
                  </label>
                  <input
                    {...register("prenom", rules.nom)}
                    placeholder="Amadou"
                    className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#E8622A] transition-colors"
                  />
                  {errors.prenom && (
                    <p className="text-xs text-red-500 mt-1">
                      {errors.prenom.message}
                    </p>
                  )}
                </div>
                <div>
                  <label className="text-xs text-gray-500 block mb-1.5">
                    Nom *
                  </label>
                  <input
                    {...register("nom", rules.nom)}
                    placeholder="Diallo"
                    className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#E8622A] transition-colors"
                  />
                  {errors.nom && (
                    <p className="text-xs text-red-500 mt-1">
                      {errors.nom.message}
                    </p>
                  )}
                </div>
              </div>
              <div>
                <label className="text-xs text-gray-500 block mb-1.5">
                  Email *
                </label>
                <input
                  {...register("email", rules.email)}
                  type="email"
                  placeholder="vous@exemple.com"
                  className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#E8622A] transition-colors"
                />
                {errors.email && (
                  <p className="text-xs text-red-500 mt-1">
                    {errors.email.message}
                  </p>
                )}
              </div>
              <div>
                <label className="text-xs text-gray-500 block mb-1.5">
                  Téléphone *
                </label>
                <input
                  {...register("telephone", rules.telephone)}
                  placeholder="77 123 45 67"
                  className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#E8622A] transition-colors"
                />
                {errors.telephone && (
                  <p className="text-xs text-red-500 mt-1">
                    {errors.telephone.message}
                  </p>
                )}
              </div>
              <div>
                <label className="text-xs text-gray-500 block mb-1.5">
                  Mot de passe *
                </label>
                <input
                  {...register("password", rules.password)}
                  type="password"
                  placeholder="Minimum 8 caractères"
                  className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#E8622A] transition-colors"
                />
                {errors.password && (
                  <p className="text-xs text-red-500 mt-1">
                    {errors.password.message}
                  </p>
                )}
              </div>
              <button
                type="submit"
                disabled={loading}
                className="bg-[#E8622A] hover:bg-[#d4541e] text-white py-2.5 rounded-lg text-sm font-medium transition-colors mt-2 disabled:opacity-50"
              >
                {loading ? "Création du compte..." : "Continuer →"}
              </button>
            </form>
          )}

          {/* Étape 1 — Profil prestataire */}
          {step === 1 && (
            <form
              onSubmit={handleSubmit(handleProfil)}
              className="flex flex-col gap-4"
            >
              <h2 className="text-base font-semibold text-gray-800 mb-1">
                Votre activité
              </h2>
              <div>
                <label className="text-xs text-gray-500 block mb-1.5">
                  Nom de votre activité *
                </label>
                <input
                  {...register("nomActivite", rules.nom)}
                  placeholder="Ex: Coiffure Aminata, Plomberie Seck..."
                  className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#E8622A] transition-colors"
                />
                {errors.nomActivite && (
                  <p className="text-xs text-red-500 mt-1">
                    {errors.nomActivite.message}
                  </p>
                )}
              </div>
              <div>
                <label className="text-xs text-gray-500 block mb-1.5">
                  Catégorie *
                </label>
                <select
                  {...register("categorieId", {
                    required: "Choisissez une catégorie",
                  })}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#E8622A] transition-colors bg-white"
                >
                  <option value="">Sélectionner...</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.nom}
                    </option>
                  ))}
                </select>
                {errors.categorieId && (
                  <p className="text-xs text-red-500 mt-1">
                    {errors.categorieId.message}
                  </p>
                )}
              </div>
              <div>
                <label className="text-xs text-gray-500 block mb-1.5">
                  Zone / Commune *
                </label>
                <select
                  {...register("zoneId", { required: "Choisissez une zone" })}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#E8622A] transition-colors bg-white"
                >
                  <option value="">Sélectionner...</option>
                  {zones.map((z) => (
                    <option key={z.id} value={z.id}>
                      {z.nom}
                    </option>
                  ))}
                </select>
                {errors.zoneId && (
                  <p className="text-xs text-red-500 mt-1">
                    {errors.zoneId.message}
                  </p>
                )}
              </div>
              <div>
                <label className="text-xs text-gray-500 block mb-1.5">
                  Adresse (optionnel)
                </label>
                <input
                  {...register("adresse")}
                  placeholder="Rue, quartier..."
                  className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#E8622A] transition-colors"
                />
              </div>
              <div>
                <label className="text-xs text-gray-500 block mb-1.5">
                  WhatsApp (optionnel)
                </label>
                <input
                  {...register("whatsapp")}
                  placeholder="77 123 45 67"
                  className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#E8622A] transition-colors"
                />
              </div>
              <div>
                <label className="text-xs text-gray-500 block mb-1.5">
                  Description *
                </label>
                <textarea
                  {...register("description", rules.description)}
                  rows={3}
                  placeholder="Décrivez votre activité, vos services, votre expérience..."
                  className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#E8622A] transition-colors resize-none"
                />
                {errors.description && (
                  <p className="text-xs text-red-500 mt-1">
                    {errors.description.message}
                  </p>
                )}
              </div>
              <div className="flex gap-2 mt-2">
                <button
                  type="button"
                  onClick={() => setStep(0)}
                  className="flex-1 border border-gray-200 text-gray-600 py-2.5 rounded-lg text-sm hover:border-gray-400 transition-colors"
                >
                  ← Retour
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-[#E8622A] hover:bg-[#d4541e] text-white py-2.5 rounded-lg text-sm font-medium transition-colors disabled:opacity-50"
                >
                  {loading ? "Création du profil..." : "Créer mon profil"}
                </button>
              </div>
            </form>
          )}

          {/* Étape 2 — Confirmation */}
          {step === 2 && (
            <div className="text-center">
              <div className="w-14 h-14 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">✓</span>
              </div>
              <h2 className="text-base font-semibold text-gray-800 mb-2">
                Profil créé !
              </h2>
              <p className="text-sm text-gray-500 mb-6 leading-relaxed">
                Votre profil est en attente de validation par notre équipe. Vous
                serez notifié dès qu'il sera actif sur l'annuaire.
              </p>
              <p className="text-xs text-gray-400 mb-6">
                En attendant, vous pouvez compléter votre profil depuis votre
                espace.
              </p>
              <Link
                to="/dashboard"
                className="inline-block bg-[#E8622A] hover:bg-[#d4541e] text-white px-6 py-2.5 rounded-lg text-sm font-medium transition-colors"
              >
                Accéder à mon espace →
              </Link>
            </div>
          )}
        </div>

        {step === 0 && (
          <p className="text-center text-sm text-gray-500 mt-5">
            Déjà inscrit ?{" "}
            <Link
              to="/login"
              className="text-[#E8622A] hover:underline font-medium"
            >
              Se connecter
            </Link>
          </p>
        )}
      </div>
    </div>
  );
}
