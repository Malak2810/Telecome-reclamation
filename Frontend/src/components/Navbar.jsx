import React from "react";
import logo from "../assets/image.png";

function Navbar({ actor, userEmail, handleLogout, setPage }) {
  // Extract the first part of the email before '@'
  const userName = userEmail ? userEmail.split("@")[0] : "";

  return (
    <header className={actor === "admin" ? "dashboard-header" : "header"}>
      <div className="header-left">
        <img src={logo} alt="Tunisie Telecom" className="logo" />
        <div>
          {actor === "admin" ? (
            <>
              <h2>Administration</h2>
              <span>Panneau de contrôle</span>
            </>
          ) : (
            <>
              <h1 className="title">Portail Réclamations</h1>
              <p className="subtitle">Tunisie Telecom</p>
            </>
          )}
        </div>
      </div>

      {/* Guest Navigation */}
      {actor === "guest" && (
        <nav className="nav">
          <button className="btn-outline" onClick={() => setPage("clientLogin")}>
            👤 Espace Client
          </button>
          <button className="btn-primary" onClick={() => setPage("adminLogin")}>
            🛡️ Espace Admin
          </button>
        </nav>
      )}

      {/* Logged-in actions */}
      {(actor === "client" || actor === "admin") && (
        <div className="header-actions">
          <span>Bienvenue <strong>{userName}</strong></span>
          <button className="btn logout" onClick={handleLogout}>
            Déconnexion
          </button>
        </div>
      )}
    </header>
  );
}

export default Navbar;
