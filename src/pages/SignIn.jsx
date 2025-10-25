import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";

export default function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login, loginWithGoogle } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await login(email, password);
      navigate("/dashboard");
    } catch (err) {
      setError("Erreur : " + (err.message || "Connexion impossible."));
    }
  };

  const handleGoogle = async () => {
    try {
      await loginWithGoogle();
      navigate("/dashboard");
    } catch (err) {
      setError("Erreur Google: " + (err.message || ""));
    }
  };

  return (
    <div className="w-full max-w-xs mx-auto mt-20">
      <h2 className="text-center text-2xl font-bold mb-6">Connexion</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input label="Email" type="email" value={email} onChange={e => setEmail(e.target.value)} required />
        <Input label="Mot de passe" type="password" value={password} onChange={e => setPassword(e.target.value)} required />
        {error && <p className="text-red-600">{error}</p>}
        <Button type="submit" className="w-full">Se connecter</Button>
      </form>
      <Button onClick={handleGoogle} variant="outline" className="w-full mt-4">
        Connexion avec Google
      </Button>
      <p className="text-center text-sm text-gray-600 mt-2">
        Pas encore de compte ? <Link to="/signup" className="text-primary underline">Inscription</Link>
      </p>
    </div>
  );
}