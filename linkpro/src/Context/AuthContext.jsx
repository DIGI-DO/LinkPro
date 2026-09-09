import React, { createContext, useContext, useState, useEffect } from "react";
import { authService } from "../Services/api";

const AuthContext = createContext(null);

export function getRoleFromUser(u) {
  if (!u) return null;
  if (Array.isArray(u.role) && u.roles.length > 0) return u.role[0];
  if (typeof u.role === "string") return u.role;
  if (Array.isArray(u.roles) && u.roles.length > 0) return u.roles[0];
  return null;
}
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Restaurer la session au chargement
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      setLoading(false);
      return;
    }
    authService
      .me()
      .then((res) => setUser(res.data))
      .catch(() => localStorage.removeItem("token"))
      .finally(() => setLoading(false));
  }, []);

  const login = async (email, password) => {
    // 1. Connexion (Symfony renvoie { token: "..." })
    const res = await authService.login(email, password);
    const token = res.data.token;

    if (!token) {
      throw new Error("Aucun token reçu du serveur");
    }

    // 2. Stockage du token
    localStorage.setItem("token", token);

    // 3. Récupération directe du profil
    const meRes = await authService.me();
    const userData = meRes.data;

    // 4. Mise à jour du state React
    setUser(userData);

    return userData;
  };

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
  };

  const getUserRole = (u) => {
    if (!u) return null;
    if (Array.isArray(u.roles)) return u.roles[0];
    if (u.role) return u.role;
    return null;
  };

  const isAdmin = getUserRole(user) === "ROLE_ADMIN";
  const isPrestataire = getUserRole(user) === "ROLE_PRESTATAIRE";

  return (
    <AuthContext.Provider
      value={{ user, loading, login, logout, isAdmin, isPrestataire }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth doit être utilisé dans AuthProvider");
  return ctx;
}
