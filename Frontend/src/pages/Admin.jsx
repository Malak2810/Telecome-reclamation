import { useState } from "react";

function Admin({ setPage, setActor, setUserEmail }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch("http://localhost:8080/api/auth/signin/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Erreur de connexion");
        return;
      }

      // Sauvegarder token
      localStorage.setItem("token", data.accessToken);
      localStorage.setItem("adminEmail", data.email);

      // Mettre à jour App state pour Navbar
      setUserEmail(data.email);   // ← important
      setActor("admin");          // ← important

      // Aller vers Dashboard
      setPage("admindashboard");
    } catch (err) {
      setError("Erreur serveur : " + err.message);
    }
  };

  return (
    <div className="login-box">
      <div className="login-card">
        <div className="login-icon">🛡️</div>
        <h2 className="login-title">Espace Admin</h2>
        <p className="login-subtitle">Accès réservé aux administrateurs</p>

        <form className="login-form" onSubmit={handleLogin}>
          <label>Email administrateur</label>
          <input
            type="email"
            placeholder="admin@email.com"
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
            Se connecter
          </button>
        </form>

        {error && <p className="error">{error}</p>}

        <button className="back-link" onClick={() => setPage("home")}>
          ⬅ Retour à l'accueil
        </button>
      </div>
    </div>
  );
}

export default Admin;
