export default function Home({ setPage }) {
  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="container">
          <h2 className="hero-title gradient-text">
            Gérez vos réclamations en toute simplicité
          </h2>
          <p className="hero-subtitle">
            Plateforme moderne de gestion des réclamations Tunisie Telecom.
            <br />
            Soumettez vos demandes en ligne et suivez leur traitement en
            temps réel avec notre interface intuitive.
          </p>
          <div className="hero-buttons">
            <button className="btn-primary">
              💬 Déposer une réclamation →
            </button>
            <button
              className="btn-outline"
              onClick={() => setPage("clientSignup")}
            >
              S'inscrire
            </button>
          </div>
        </div>
      </section>

      {/* Comment ça marche */}
      <section className="how-it-works">
        <div className="container">
          <h2>Comment ça marche ?</h2>
          <p className="subtitle">Un processus simple en 3 étapes</p>

          <div className="steps-grid">
            <div className="step-box blue">
              <div className="icon-circle blue">💬</div>
              <h3>1. Soumettez</h3>
              <p>
                Décrivez votre problème en détail avec notre formulaire
                intuitif.
              </p>
            </div>
            <div className="step-box purple">
              <div className="icon-circle purple">⚡</div>
              <h3>2. Suivez</h3>
              <p>
                Recevez des mises à jour en temps réel sur l'avancement de
                votre dossier.
              </p>
            </div>
            <div className="step-box green">
              <div className="icon-circle green">✅</div>
              <h3>3. Résolvez</h3>
              <p>
                Obtenez une solution rapide et efficace grâce à nos experts.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
