export default function Support({ setPage }) {
  return (
    <div className="support-box">
      <div className="support-card">
        <div className="support-icon">📞</div>
        <h2 className="support-title">Support en ligne</h2>
        <p className="support-subtitle">
          Contactez notre équipe pour toute assistance
        </p>

        <ul className="support-list">
          <li>📧 Email : support@telecom.tn</li>
          <li>☎️ Téléphone : +216 71 000 000</li>
          <li>💬 Chat disponible 24/7</li>
        </ul>

        <button className="back-link" onClick={() => setPage("home")}>
          ⬅ Retour à l'accueil
        </button>
      </div>
    </div>
  );
}
