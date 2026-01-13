import { useState } from "react";

export default function ClientSignup({ setPage }) {
  const [nom, setNom] = useState("");
  const [prenom, setPrenom] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      const res = await fetch("http://localhost:8080/api/auth/signup/client", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nom, prenom, email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Erreur d'inscription");
        return;
      }

      setSuccess("Inscription réussie ! Vous pouvez maintenant vous connecter.");
      setTimeout(() => setPage("clientLogin"), 2000); // redirect after 2s
    } catch (err) {
      setError("Erreur serveur : " + err.message);
    }
  };

  return (
    <div className="login-box">
      <div className="login-card">
        <div className="login-icon">📝</div>
        <h2 className="login-title">Créer un compte Client</h2>

        <form className="login-form" onSubmit={handleSignup}>
          <label>Nom</label>
          <input
            type="text"
            value={nom}
            onChange={(e) => setNom(e.target.value)}
            required
          />
          <label>Prénom</label>
          <input
            type="text"
            value={prenom}
            onChange={(e) => setPrenom(e.target.value)}
            required
          />
          <label>Email</label>
          <input
            type="email"
            placeholder="exemple@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <label>Mot de passe</label>
          <input
            type="password"
            placeholder="********"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit" className="btn-primary">
            S’inscrire
          </button>
        </form>

        {error && <p className="error">{error}</p>}
        {success && <p className="success">{success}</p>}

        <button className="back-link" onClick={() => setPage("clientLogin")}>
          ⬅ Déjà un compte ? Se connecter
        </button>
      </div>
    </div>
  );
}
