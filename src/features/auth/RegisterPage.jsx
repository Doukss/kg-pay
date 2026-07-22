import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import AuthLayout from "./AuthLayout.jsx";
import Input from "../../components/ui/Input.jsx";
import Button from "../../components/ui/Button.jsx";
import { useAuth } from "../../context/AuthContext.jsx";

const EMPTY_FORM = { agencyName: "", email: "", phone: "", password: "" };

export default function RegisterPage() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [form, setForm] = useState(EMPTY_FORM);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await register(form);
      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthLayout
      title="Créez votre compte agence"
      subtitle="Deux minutes suffisent. Gratuit jusqu'à 10 locataires."
      footer={
        <>
          Déjà un compte ? <Link to="/login">Se connecter</Link>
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
          id="agencyName"
          name="agencyName"
          label="Nom de l'agence"
          placeholder="Ex : Teranga Immobilier"
          value={form.agencyName}
          onChange={handleChange}
          required
        />
        <Input
          id="email"
          name="email"
          type="email"
          label="Email professionnel"
          placeholder="agence@exemple.sn"
          value={form.email}
          onChange={handleChange}
          required
        />
        <Input
          id="phone"
          name="phone"
          type="tel"
          label="Téléphone (WhatsApp)"
          placeholder="+221 77 000 00 00"
          value={form.phone}
          onChange={handleChange}
          hint="Utilisé pour vos alertes internes, pas pour les locataires."
        />
        <Input
          id="password"
          name="password"
          type="password"
          label="Mot de passe"
          placeholder="8 caractères minimum"
          value={form.password}
          onChange={handleChange}
          required
        />
        <Button type="submit" variant="gold" disabled={loading}>
          {loading ? "Création du compte…" : "Créer mon compte"}
        </Button>
      </form>
    </AuthLayout>
  );
}
