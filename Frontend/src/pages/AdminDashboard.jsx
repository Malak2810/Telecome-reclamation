import React, { useEffect, useState } from "react";
import "./AdminDashboard.css";

function AdminDashboard({ setPage }) {
  const adminEmail = localStorage.getItem("adminEmail");
  const token = localStorage.getItem("token");

  const [activeTab, setActiveTab] = useState("reclamations"); // "reclamations" | "clients"
  const [reclamations, setReclamations] = useState([]);
  const [clients, setClients] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [subjectFilter, setSubjectFilter] = useState("");
  const [stats, setStats] = useState({ total: 0, nouveau: 0, encours: 0, resolu: 0 });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Compute stats for reclamations
  const computeStats = (arr) => {
    const total = arr.length;
    const nouveau = arr.filter((r) => r.status === "Nouveau").length;
    const encours = arr.filter((r) => r.status === "En cours").length;
    const resolu = arr.filter((r) => r.status === "Résolu").length;
    setStats({ total, nouveau, encours, resolu });
  };

  // Fetch reclamations
  const fetchReclamations = async () => {
    try {
      const res = await fetch("http://localhost:8080/api/admin/reclamations", {
        headers: { "x-access-token": token },
      });
      if (!res.ok) throw new Error(`Erreur fetch réclamations: ${res.status}`);
      const data = await res.json();
      setReclamations(data);
      computeStats(data);
    } catch (err) {
      console.error(err);
      setError("Impossible de charger les réclamations.");
    }
  };

  // Fetch clients
  const fetchClients = async () => {
    try {
      const res = await fetch("http://localhost:8080/api/admin/clients", {
        headers: { "x-access-token": token },
      });
      if (!res.ok) throw new Error(`Erreur fetch clients: ${res.status}`);
      const data = await res.json();
      setClients(data);
    } catch (err) {
      console.error(err);
      setError("Impossible de charger les clients.");
    }
  };

  useEffect(() => {
    fetchReclamations();
    fetchClients();
    // eslint-disable-next-line
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("adminEmail");
    setPage("home");
  };

  const nextStatus = { "Nouveau": "En cours", "En cours": "Résolu", "Résolu": "Résolu" };

  const handleChangeStatus = async (id, currentStatus) => {
    const newStatus = nextStatus[currentStatus] || "Nouveau";
    if (!window.confirm(`Changer le statut de "${currentStatus}" → "${newStatus}" ?`)) return;

    try {
      const res = await fetch(`http://localhost:8080/api/admin/reclamations/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json", "x-access-token": token },
        body: JSON.stringify({ status: newStatus }),
      });
      if (!res.ok) throw new Error(`Erreur update: ${res.status}`);
      setReclamations((prev) =>
        prev.map((r) => (r._id === id ? { ...r, status: newStatus } : r))
      );
      computeStats(reclamations.map((r) => (r._id === id ? { ...r, status: newStatus } : r)));
    } catch (err) {
      console.error(err);
      setError("Impossible de changer le statut.");
    }
  };

  const handleDeleteClient = async (id) => {
    if (!window.confirm("Voulez-vous vraiment supprimer ce client ?")) return;
    try {
      const res = await fetch(`http://localhost:8080/api/admin/clients/${id}`, {
        method: "DELETE",
        headers: { "x-access-token": token },
      });
      if (!res.ok) throw new Error(`Erreur delete client: ${res.status}`);
      setClients((prev) => prev.filter((c) => c._id !== id));
    } catch (err) {
      console.error(err);
      setError("Impossible de supprimer le client.");
    }
  };

  // Filters for reclamations
  const filteredRecs = reclamations.filter((r) => {
    const searchText = search.trim().toLowerCase();
    let clientText = r.client ? `${r.client.nom || ""} ${r.client.prenom || ""} ${r.client.email || ""}` : "";
    const subjectOk = subjectFilter === "" || r.subject === subjectFilter;
    const statusOk = statusFilter === "" || r.status === statusFilter;
    const searchOk =
      !searchText ||
      clientText.toLowerCase().includes(searchText) ||
      (r.subject || "").toLowerCase().includes(searchText);
    return searchOk && subjectOk && statusOk;
  });

  const subjects = Array.from(new Set(reclamations.map((r) => r.subject).filter(Boolean)));

  return (
    <div className="dashboard-container">
      <section className="dashboard-banner">
        <div>
          <h2>Tableau de bord administrateur</h2>
          <p>Gérez et supervisez toutes les réclamations et clients</p>
        </div>
        <div className="banner-icon">📊</div>
      </section>

      {message && <div className="message success">{message}</div>}
      {error && <div className="message error">{error}</div>}

      {/* Tabs */}
      <div className="dashboard-tabs">
        <button
          className={`tab-button ${activeTab === "reclamations" ? "active" : ""}`}
          onClick={() => setActiveTab("reclamations")}
        >
          Réclamations
        </button>
        <button
          className={`tab-button ${activeTab === "clients" ? "active" : ""}`}
          onClick={() => setActiveTab("clients")}
        >
          Clients
        </button>
      </div>


      {/* Reclamations tab */}
      {activeTab === "reclamations" && (
        <>
          <section className="stats-cards">
            <div className="card total"><span>Total</span><h3>{stats.total}</h3></div>
            <div className="card nouveau"><span>Nouveau</span><h3>{stats.nouveau}</h3></div>
            <div className="card encours"><span>En cours</span><h3>{stats.encours}</h3></div>
            <div className="card resolu"><span>Résolu</span><h3>{stats.resolu}</h3></div>
          </section>

          <section className="filters">
            <input
              type="text"
              placeholder="Rechercher client ou sujet..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
              <option value="">Tous les statuts</option>
              <option value="Nouveau">Nouveau</option>
              <option value="En cours">En cours</option>
              <option value="Résolu">Résolu</option>
            </select>
            <select value={subjectFilter} onChange={(e) => setSubjectFilter(e.target.value)}>
              <option value="">Tous les sujets</option>
              {subjects.map((s, i) => <option key={i} value={s}>{s}</option>)}
            </select>
            <button className="btn reset" onClick={() => { setSearch(""); setStatusFilter(""); setSubjectFilter(""); }}>Réinitialiser</button>
          </section>

          <section className="reclamations">
            <table>
              <thead>
                <tr>
                  <th>Client</th>
                  <th>Email</th>
                  <th>Sujet</th>
                  <th>Statut</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredRecs.map((r) => (
                  <tr key={r._id}>
                    <td>{r.client ? `${r.client.nom} ${r.client.prenom || ""}` : "-"}</td>
                    <td>{r.client?.email || "-"}</td>
                    <td>{r.subject}</td>
                    <td>{r.status}</td>
                    <td>
                      {r.status !== "Résolu" ? (
                        <button
                          className="btn-primary"
                          onClick={() => handleChangeStatus(r._id, r.status)}
                        >
                          Avancer statut
                        </button>
                      ) : <span>-</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </>
      )}

      {/* Clients tab */}
      {activeTab === "clients" && (
        <>
          <section className="stats-cards">
            <div className="card total"><span>Total clients</span><h3>{clients.length}</h3></div>
          </section>

          <section className="filters">
            <input
              type="text"
              placeholder="Rechercher client par nom ou email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button className="btn reset" onClick={() => setSearch("")}>
              Réinitialiser
            </button>
          </section>

          <section className="client-list">
            {clients
              .filter(c => {
                const searchText = search.toLowerCase();
                return (
                  !searchText ||
                  c.nom.toLowerCase().includes(searchText) ||
                  c.prenom.toLowerCase().includes(searchText) ||
                  c.email.toLowerCase().includes(searchText)
                );
              })
              .map(c => (
                <div key={c._id} className="client-item">
                  <div className="info">
                    <h4>{c.nom} {c.prenom}</h4>
                    <span className="muted">{c.email}</span>
                  </div>
                  <div className="meta">
                    <button className="btn btn-outline" onClick={() => handleDeleteClient(c._id)}>Supprimer</button>
                  </div>
                </div>
              ))}
          </section>
        </>
      )}
    </div>
  );
}

export default AdminDashboard;
