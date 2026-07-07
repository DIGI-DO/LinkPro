import { useQuery } from "@tanstack/react-query";
import {
  prestataireService,
  categorieService,
  zoneService,
} from "../Services/api/AuthService";

// Recherche prestataires avec filtres
export function usePrestataires(filters) {
  return useQuery({
    queryKey: ["prestataires", filters],
    queryFn: () => prestataireService.search(filters).then((r) => r.data),
    keepPreviousData: true,
    staleTime: 1000 * 60 * 2, // 2 minutes
  });
}

// Détail d'un prestataire
export function usePrestataire(id) {
  return useQuery({
    queryKey: ["prestataire", id],
    queryFn: () => prestataireService.getOne(id).then((r) => r.data),
    enabled: !!id,
  });
}

// Profil du prestataire connecté
export function useMonProfil() {
  return useQuery({
    queryKey: ["monProfil"],
    queryFn: () => prestataireService.getMyProfile().then((r) => r.data),
  });
}

// Toutes les catégories
export function useCategories() {
  return useQuery({
    queryKey: ["categories"],
    queryFn: () => categorieService.getAll().then((r) => r.data),
    staleTime: 1000 * 60 * 30, // 30 minutes
  });
}

// Toutes les zones
export function useZones() {
  return useQuery({
    queryKey: ["zones"],
    queryFn: () => zoneService.getAll().then((r) => r.data),
    staleTime: 1000 * 60 * 30,
  });
}
