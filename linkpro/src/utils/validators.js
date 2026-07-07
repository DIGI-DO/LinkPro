// Règles de validation réutilisables (compatibles react-hook-form)

export const rules = {
  required: { required: "Ce champ est obligatoire" },

  email: {
    required: "L'email est obligatoire",
    pattern: {
      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      message: "Adresse email invalide",
    },
  },

  password: {
    required: "Le mot de passe est obligatoire",
    minLength: {
      value: 8,
      message: "Minimum 8 caractères",
    },
  },

  telephone: {
    required: "Le numéro de téléphone est obligatoire",
    pattern: {
      value: /^(\+221|00221)?[7][0-9]{8}$/,
      message: "Numéro sénégalais invalide (ex: 77 123 45 67)",
    },
  },

  nom: {
    required: "Ce champ est obligatoire",
    minLength: { value: 2, message: "Minimum 2 caractères" },
    maxLength: { value: 100, message: "Maximum 100 caractères" },
  },

  description: {
    required: "La description est obligatoire",
    minLength: { value: 20, message: "Minimum 20 caractères" },
    maxLength: { value: 1000, message: "Maximum 1000 caractères" },
  },

  note: {
    required: "Veuillez donner une note",
    min: { value: 1, message: "Note minimale : 1" },
    max: { value: 5, message: "Note maximale : 5" },
  },
};

// Validation manuelle (hors react-hook-form)
export function isEmailValid(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function isTelephoneValid(tel) {
  return /^(\+221|00221)?[7][0-9]{8}$/.test(tel?.replace(/\s/g, ""));
}
