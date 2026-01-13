import { useState } from "react";

export default function Client({ setPage, setActor, setUserEmail }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch("http://localhost:8080/api/auth/signin/client", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Erreur de connexion");
        return;
      }

      // Save token and email
      localStorage.setItem("token", data.accessToken);
      localStorage.setItem("clientEmail", data.email);

      // Update App state
      setActor("client"); // tell App that a client is logged in
      setUserEmail(data.email.split("@")[0]); // extract name before @

      // Redirect to Client Dashboard
      setPage("clientDashboard");
    } catch (err) {
      setError("Erreur serveur : " + err.message);
    }
  };

  return (
    <div className="login-box">
      <div className="login-card">
        <div className="login-icon">👤</div>
        <h2 className="login-title">Espace Client</h2>
        <p className="login-subtitle">Accès réservé aux clients</p>

        <form className="login-form" onSubmit={handleLogin}>
          <label>Email client</label>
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
            Se connecter
          </button>
        </form>

        <p className="signup-link">
          Pas encore de compte ?{" "}
          <button onClick={() => setPage("clientSignup")} className="link-btn">
            S’inscrire
          </button>
        </p>


        {error && <p className="error">{error}</p>}

        <button className="back-link" onClick={() => setPage("home")}>
          ⬅ Retour à l'accueil
        </button>
      </div>
    </div>
  );
}
