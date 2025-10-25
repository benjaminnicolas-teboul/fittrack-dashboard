import { useState, useEffect } from "react";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { useAuth } from "../contexts/AuthContext";
import { db } from "../firebase/config";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";

export default function Profile() {
  const { currentUser } = useAuth();
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState({
    name: "",
    weight: "",
    height: ""
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Charge les données Firestore au montage
  useEffect(() => {
    if (!currentUser) return;
    const fetchProfile = async () => {
      setLoading(true);
      try {
        const docRef = doc(db, "users", currentUser.uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setProfile(docSnap.data());
        }
      } catch {
        setError("Erreur de chargement des données.");
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, [currentUser]);

  // Mise à jour profil dans Firestore
  const handleSave = async () => {
    setError("");
    setSuccess("");
    try {
      const docRef = doc(db, "users", currentUser.uid);
      await setDoc(docRef, profile, { merge: true });
      setSuccess("Profil sauvegardé avec succès !");
    } catch {
      setError("Erreur lors de la sauvegarde.");
    }
  };

  if (loading) return <p>Chargement...</p>;

  return (
    <div className="max-w-md mx-auto mt-20 p-6 bg-white dark:bg-gray-800 rounded-lg shadow">
      <h2 className="text-xl font-semibold mb-4">Mon profil</h2>

      <Input
        label="Nom"
        value={profile.name}
        onChange={e => setProfile({ ...profile, name: e.target.value })}
        placeholder="Votre nom"
      />
      <Input
        label="Poids (kg)"
        type="number"
        value={profile.weight}
        onChange={e => setProfile({ ...profile, weight: e.target.value })}
        placeholder="Votre poids"
      />
      <Input
        label="Taille (cm)"
        type="number"
        value={profile.height}
        onChange={e => setProfile({ ...profile, height: e.target.value })}
        placeholder="Votre taille"
      />

      {error && <p className="text-red-600 mt-2">{error}</p>}
      {success && <p className="text-green-600 mt-2">{success}</p>}

      <Button onClick={handleSave} className="mt-4 w-full">
        Sauvegarder
      </Button>
    </div>
  );
}