import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";

export default function SignUp() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (password.length < 6) {
      setError("Le mot de passe doit contenir au moins 6 caractères.");
      return;
    }

    setLoading(true);
    try {
      await signup(email, password);
      navigate("/dashboard");
    } catch (err) {
      // Exemple de traduction simple d’erreurs Firebase courantes
      const msg = err.message.toLowerCase();
      if (msg.includes("email-already-in-use")) {
        setError("Cet email est déjà utilisé.");
      } else if (msg.includes("invalid-email")) {
        setError("Email invalide.");
      } else {
        setError("Impossible de créer le compte. Veuillez réessayer.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-xs mx-auto mt-20">
      <h2 className="text-center text-2xl font-bold mb-6">Créer un compte</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input label="Email" type="email" value={email} onChange={e => setEmail(e.target.value)} required />
        <Input label="Mot de passe" type="password" value={password} onChange={e => setPassword(e.target.value)} required />
        {error && <p className="text-red-600">{error}</p>}
        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? "Création en cours..." : "S'inscrire"}
        </Button>
      </form>
      <p className="text-center text-sm text-gray-600 mt-2">
        Déjà un compte? <Link to="/signin" className="text-primary underline">Connexion</Link>
      </p>
    </div>
  );
}