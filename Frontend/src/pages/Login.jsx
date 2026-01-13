import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    // مثال مؤقت : نفرق بين admin و client بالـ email
    if (email === "admin@email.com" && password === "admin123") {
      navigate("/admin/dashboard");
    } else if (email === "client@email.com" && password === "client123") {
      navigate("/client/dashboard");
    } else {
      alert("Email ou mot de passe incorrect !");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Connexion</h2>
      <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", width: "300px", margin: "auto" }}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Mot de passe"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit" style={{ marginTop: "10px" }}>Se connecter</button>
      </form>
    </div>
  );
}

export default Login;
