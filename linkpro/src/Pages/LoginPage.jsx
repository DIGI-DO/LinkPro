import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../Hooks/useAuth";
import toast from "react-hot-toast";
import { getRoleFromUser } from "../Context/AuthContext";

export default function LoginPage() {
  const { login, getUserRole } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/dashboard";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error("Veuillez remplir tous les champs.");
      return;
    }
    setLoading(true);
    try {
      const userData = await login(email, password);
      const role = getRoleFromUser(userData);
      toast.success(`Bienvenue ${userData.prenom} !`);
      if (role === "ROLE_ADMIN") {
        navigate("/admin", { replace: true });
      } else {
        const destination = from && from !== "/login" ? from : "/dashboard";
        navigate(destination, { replace: true });
      }
    } catch (err) {
      const status = err.response?.status;
      if (status === 401 || status === 403) {
        toast.error("Email ou mot de passe incorrect.");
      } else {
        toast.error("Une erreur est survenue. Veuillez réessayer.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 bg-gray-50">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-block">
            <span className="text-xl font-bold text-[#1A1A2E]">
              Link<span className="text-[#E8622A]">Pro</span>
            </span>
          </Link>
          <p className="text-gray-500 text-sm mt-2">
            Connectez-vous à votre espace
          </p>
        </div>

        <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label className="text-xs text-gray-500 block mb-1.5">
                Adresse email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="vous@exemple.com"
                autoComplete="email"
                className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#E8622A] transition-colors"
              />
            </div>

            <div>
              <label className="text-xs text-gray-500 block mb-1.5">
                Mot de passe
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  autoComplete="current-password"
                  className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#E8622A] transition-colors pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  aria-label={showPassword ? "Masquer" : "Afficher"}
                >
                  {showPassword ? "🙈" : "👁️"}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="bg-[#E8622A] hover:bg-[#d4541e] text-white py-2.5 rounded-lg text-sm font-medium transition-colors disabled:opacity-50 mt-1"
            >
              {loading ? "Connexion..." : "Se connecter"}
            </button>
          </form>
        </div>

        <p className="text-center text-sm text-gray-500 mt-5">
          Pas encore inscrit ?{" "}
          <Link
            to="/inscription"
            className="text-[#E8622A] hover:underline font-medium"
          >
            Créer un compte prestataire
          </Link>
        </p>
      </div>
    </div>
  );
}
