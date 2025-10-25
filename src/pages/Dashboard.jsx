import { useAuth } from "../contexts/AuthContext";
import Button from "../components/ui/Button";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="max-w-lg mx-auto mt-16">
      <h1 className="text-2xl font-bold mb-4">Welcome, {currentUser?.email} !</h1>
      <Button onClick={() => { logout(); navigate("/"); }}>Déconnexion</Button>
    </div>
  );
}