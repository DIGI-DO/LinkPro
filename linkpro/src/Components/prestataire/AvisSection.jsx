import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { avisService } from "../../Services/api/AuthService";
import { Stars } from "../ui";
import { formatDateRelative } from "../../utils/formatters";
import { rules } from "../../utils/validators";

function NoteDistribution({ avis }) {
  const counts = [5, 4, 3, 2, 1].map((n) => ({
    note: n,
    count: avis.filter((a) => Math.round(a.note) === n).length,
  }));
  const max = Math.max(...counts.map((c) => c.count), 1);
  const moyenne = avis.length
    ? avis.reduce((s, a) => s + a.note, 0) / avis.length
    : 0;

  return (
    <div className="flex items-center gap-6 pb-4 border-b border-gray-100 mb-4">
      <div className="text-center flex-shrink-0">
        <div className="text-4xl font-bold text-gray-900">
          {moyenne.toFixed(1)}
        </div>
        <Stars note={moyenne} size="md" />
        <div className="text-xs text-gray-400 mt-1">{avis.length} avis</div>
      </div>
      <div className="flex-1">
        {counts.map(({ note, count }) => (
          <div key={note} className="flex items-center gap-2 mb-1">
            <span className="text-xs text-gray-400 w-3">{note}</span>
            <div className="flex-1 h-1.5 bg-gray-100 rounded-full">
              <div
                className="h-1.5 bg-[#E8622A] rounded-full transition-all"
                style={{ width: `${(count / max) * 100}%` }}
              />
            </div>
            <span className="text-xs text-gray-400 w-4 text-right">
              {count}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function StarPicker({ value, onChange }) {
  const [hover, setHover] = useState(0);
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          onClick={() => onChange(n)}
          onMouseEnter={() => setHover(n)}
          onMouseLeave={() => setHover(0)}
          className="text-2xl transition-colors"
          aria-label={`${n} étoile${n > 1 ? "s" : ""}`}
        >
          <span
            className={
              (hover || value) >= n ? "text-[#E8622A]" : "text-gray-200"
            }
          >
            ★
          </span>
        </button>
      ))}
    </div>
  );
}

export default function AvisSection({ prestataireId, avis = [] }) {
  const [showForm, setShowForm] = useState(false);
  const queryClient = useQueryClient();

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: { nom_auteur: "", commentaire: "", note: 0 },
  });
  const note = watch("note");

  const mutation = useMutation({
    mutationFn: (data) => avisService.create(prestataireId, data),
    onSuccess: () => {
      toast.success(
        "Votre avis a été soumis. Il sera visible après validation.",
      );
      reset();
      setShowForm(false);
      queryClient.invalidateQueries(["prestataire", prestataireId]);
    },
    onError: () => toast.error("Une erreur est survenue. Veuillez réessayer."),
  });

  const onSubmit = (data) => {
    if (!data.note) {
      toast.error("Veuillez donner une note.");
      return;
    }
    mutation.mutate(data);
  };

  return (
    <div>
      {avis.length > 0 && <NoteDistribution avis={avis} />}

      {/* Liste des avis */}
      <div className="space-y-4 mb-6">
        {avis.length === 0 && (
          <p className="text-sm text-gray-400 text-center py-4">
            Aucun avis pour l'instant. Soyez le premier !
          </p>
        )}
        {avis.map((a) => (
          <div
            key={a.id}
            className="pb-4 border-b border-gray-50 last:border-0"
          >
            <div className="flex items-center justify-between mb-1">
              <span className="text-sm font-medium text-gray-800">
                {a.nomAuteur}
              </span>
              <Stars note={a.note} size="sm" />
            </div>
            <p className="text-xs text-gray-400 mb-2">
              {formatDateRelative(a.createdAt)}
            </p>
            <p className="text-sm text-gray-600 leading-relaxed">
              {a.commentaire}
            </p>
          </div>
        ))}
      </div>

      {/* Bouton / Formulaire */}
      {!showForm ? (
        <button
          onClick={() => setShowForm(true)}
          className="text-sm text-[#E8622A] border border-[#E8622A]/30 hover:border-[#E8622A] px-4 py-2 rounded transition-colors"
        >
          + Laisser un avis
        </button>
      ) : (
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="bg-gray-50 rounded-xl p-4"
        >
          <p className="text-sm font-medium text-gray-800 mb-3">Votre avis</p>

          <div className="mb-3">
            <label className="text-xs text-gray-500 mb-1 block">Note *</label>
            <StarPicker value={note} onChange={(n) => setValue("note", n)} />
          </div>

          <div className="mb-3">
            <label className="text-xs text-gray-500 mb-1 block">
              Votre nom *
            </label>
            <input
              {...register("nom_auteur", rules.nom)}
              placeholder="Ex: Fatou S."
              className="w-full border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-[#E8622A] transition-colors"
            />
            {errors.nom_auteur && (
              <p className="text-xs text-red-500 mt-1">
                {errors.nom_auteur.message}
              </p>
            )}
          </div>

          <div className="mb-4">
            <label className="text-xs text-gray-500 mb-1 block">
              Commentaire *
            </label>
            <textarea
              {...register("commentaire", rules.description)}
              placeholder="Décrivez votre expérience..."
              rows={3}
              className="w-full border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-[#E8622A] transition-colors resize-none"
            />
            {errors.commentaire && (
              <p className="text-xs text-red-500 mt-1">
                {errors.commentaire.message}
              </p>
            )}
          </div>

          <div className="flex gap-2">
            <button
              type="submit"
              disabled={mutation.isPending}
              className="bg-[#E8622A] hover:bg-[#d4541e] text-white text-sm px-4 py-2 rounded transition-colors disabled:opacity-50"
            >
              {mutation.isPending ? "Envoi..." : "Soumettre"}
            </button>
            <button
              type="button"
              onClick={() => {
                setShowForm(false);
                reset();
              }}
              className="text-sm text-gray-500 hover:text-gray-700 px-4 py-2"
            >
              Annuler
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
