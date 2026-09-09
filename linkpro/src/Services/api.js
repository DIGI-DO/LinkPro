import axios from "axios";

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "http://localhost:8000/api",
  headers: { "Content-Type": "application/json" },
});

// Injecter le token JWT sur chaque requête
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

const AUTH_ROUTES = ["/auth/login", "/auth/register", "/auth/me"];

// Gérer les 401 globalement
api.interceptors.response.use(
  (res) => res,
  (error) => {
    const url = error.config?.url || "";
    const isAuthRoute = AUTH_ROUTES.some((route) => url.includes(route));

    if (error.response?.status === 401 && !isAuthRoute) {
      localStorage.removeItem("token");
      window.location.href = "/login";
    }

    return Promise.reject(error);
  },
);

// --- Auth ---
export const authService = {
  login: (email, password) => api.post("/auth/login", { email, password }),
  register: (data) => api.post("/auth/register", data),
  me: () => api.get("/auth/me"),
};

// --- Prestataires ---
export const prestataireService = {
  search: (params) => api.get("/prestataires", { params }),
  getOne: (id) => api.get(`/prestataires/${id}`),
  create: (data) => api.post("/prestataires", data),
  update: (id, data) => api.put(`/prestataires/${id}`, data),
  getMyProfile: () => api.get("/prestataires/me"),
};

// --- Catégories ---
export const categorieService = {
  getAll: () => api.get("/categories"),
};

// --- Zones ---
export const zoneService = {
  getAll: () => api.get("/zones"),
};

// --- Avis ---
export const avisService = {
  getByPrestataire: (id) => api.get(`/prestataires/${id}/avis`),
  create: (id, data) => api.post(`/prestataires/${id}/avis`, data),
};

// --- Abonnements ---
export const abonnementService = {
  initier: (data) => api.post("/abonnements/initier", data),
  getStatut: (id) => api.get(`/abonnements/${id}/statut`),
};

export default api;
