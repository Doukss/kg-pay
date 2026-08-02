import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import AuthLayout from "./AuthLayout.jsx";
import Input from "../../components/ui/Input.jsx";
import Button from "../../components/ui/Button.jsx";
import { useAuth } from "../../context/AuthContext.jsx";

export default function LoginPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();

  function handleChange(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    setFieldErrors((errors) => ({ ...errors, [e.target.name]: "" }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setFieldErrors({});
    setLoading(true);
    try {
      await login(form);
      navigate("/dashboard");
    } catch (err) {
      if (err.field) setFieldErrors({ [err.field]: err.message });
      else setError(err.message || "Une erreur est survenue. Réessayez.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthLayout
      title="Connectez-vous"
      subtitle="Retrouvez votre registre de loyers."
      footer={
        <>
          Pas encore de compte ?{" "}
          <Link to="/register">Créer un compte agence</Link>
        </>
      }
    >
      <form
        className="flex flex-col gap-space-3 mt-space-2"
        onSubmit={handleSubmit}
        noValidate
      >
        {error && (
          <p
            className="bg-danger-soft text-danger px-space-3 py-space-2 rounded-sm text-step--1"
            role="alert"
          >
            {error}
          </p>
        )}
        <Input
          id="email"
          name="email"
          type="email"
          label="Email professionnel"
          placeholder="agence@exemple.sn"
          value={form.email}
          onChange={handleChange}
          error={fieldErrors.email}
          required
        />
        <Input
          id="password"
          name="password"
          type="password"
          label="Mot de passe"
          placeholder="••••••••"
          value={form.password}
          onChange={handleChange}
          error={fieldErrors.password}
          required
        />
        <Button type="submit" variant="primary" disabled={loading}>
          {loading ? "Connexion…" : "Se connecter"}
        </Button>
      </form>
    </AuthLayout>
  );
}
