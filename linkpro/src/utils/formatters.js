// Formatage prix en FCFA
export function formatPrix(montant) {
  return new Intl.NumberFormat("fr-SN", {
    style: "currency",
    currency: "XOF",
    minimumFractionDigits: 0,
  }).format(montant);
}

// Formatage date relative (il y a X jours...)
export function formatDateRelative(dateStr) {
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = now - date;
  const diffMin = Math.floor(diffMs / 60000);
  const diffH = Math.floor(diffMin / 60);
  const diffJ = Math.floor(diffH / 24);
  const diffS = Math.floor(diffJ / 7);
  const diffM = Math.floor(diffJ / 30);

  if (diffMin < 1) return "À l'instant";
  if (diffMin < 60) return `Il y a ${diffMin} min`;
  if (diffH < 24) return `Il y a ${diffH}h`;
  if (diffJ === 1) return "Hier";
  if (diffJ < 7) return `Il y a ${diffJ} jours`;
  if (diffS < 4) return `Il y a ${diffS} semaine${diffS > 1 ? "s" : ""}`;
  if (diffM < 12) return `Il y a ${diffM} mois`;
  return date.toLocaleDateString("fr-SN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

// Formatage date complète
export function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString("fr-SN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

// Tronquer un texte
export function truncate(str, max = 120) {
  if (!str || str.length <= max) return str;
  return str.slice(0, max).trimEnd() + "…";
}

// Formater un numéro de téléphone sénégalais
export function formatTelephone(tel) {
  if (!tel) return "";
  const cleaned = tel.replace(/\D/g, "");
  if (cleaned.length === 9) {
    return `+221 ${cleaned.slice(0, 2)} ${cleaned.slice(2, 5)} ${cleaned.slice(5, 7)} ${cleaned.slice(7)}`;
  }
  return tel;
}

// Construire un lien WhatsApp
export function whatsappLink(telephone, message = "") {
  const cleaned = telephone?.replace(/\D/g, "") || "";
  const num = cleaned.startsWith("221") ? cleaned : `221${cleaned}`;
  const text = encodeURIComponent(
    message || "Bonjour, je vous contacte via Link Pro.",
  );
  return `https://wa.me/${num}?text=${text}`;
}
