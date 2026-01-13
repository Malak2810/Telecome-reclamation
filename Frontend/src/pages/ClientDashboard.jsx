import React, { useState, useEffect } from "react";

function ClientDashboard({ setPage }) {
  const [reclamations, setReclamations] = useState([]);
  const [newReclamation, setNewReclamation] = useState({ subject: "", description: "" });
  const [editingId, setEditingId] = useState(null);
  const [userName, setUserName] = useState("");
  const [activeTab, setActiveTab] = useState("reclamation"); // NEW: tab state
  const token = localStorage.getItem("token");
  const email = localStorage.getItem("clientEmail");

  useEffect(() => {
    if (email) setUserName(email.split("@")[0]);
    fetchReclamations();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchReclamations = async () => {
    try {
      const res = await fetch("http://localhost:8080/api/client/reclamations", {
        headers: { "x-access-token": token },
      });
      if (!res.ok) throw new Error("Erreur lors du fetch des réclamations");
      const data = await res.json();
      setReclamations(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("clientEmail");
    setPage("home");
  };

  const handleChange = (e) => setNewReclamation({ ...newReclamation, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:8080/api/client/reclamations", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-access-token": token },
        body: JSON.stringify(newReclamation),
      });
      if (!res.ok) throw new Error("Erreur lors de la création");
      setNewReclamation({ subject: "", description: "" });
      fetchReclamations();
      setActiveTab("mesReclamations"); // switch to list after creation
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (r) => {
    setEditingId(r._id);
    setNewReclamation({ subject: r.subject, description: r.description });
    setActiveTab("reclamation");
  };

  const handleUpdate = async (id) => {
    try {
      const res = await fetch(`http://localhost:8080/api/client/reclamations/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json", "x-access-token": token },
        body: JSON.stringify(newReclamation),
      });
      if (!res.ok) throw new Error("Erreur lors de la mise à jour");
      setEditingId(null);
      setNewReclamation({ subject: "", description: "" });
      fetchReclamations();
      setActiveTab("mesReclamations");
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      const res = await fetch(`http://localhost:8080/api/client/reclamations/${id}`, {
        method: "DELETE",
        headers: { "x-access-token": token },
      });
      if (!res.ok) throw new Error("Erreur lors de la suppression");
      fetchReclamations();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="container">

      {/* Tabs */}
      <div className="dashboard-tabs">
        <button
          className={`tab-button ${activeTab === "reclamation" ? "active" : ""}`}
          onClick={() => setActiveTab("reclamation")}
        >
          Réclamation
        </button>
        <button
          className={`tab-button ${activeTab === "mesReclamations" ? "active" : ""}`}
          onClick={() => setActiveTab("mesReclamations")}
        >
          Mes Réclamations
        </button>
      </div>

      {/* Réclamation form */}
      {activeTab === "reclamation" && (
        <div className="reclamation-form">
          <h2>💬 Déposer une réclamation</h2>
          <form onSubmit={(e) => editingId ? handleUpdate(editingId) : handleSubmit(e)}>
            <input
              type="text"
              name="subject"
              placeholder="Sujet"
              value={newReclamation.subject}
              onChange={handleChange}
              required
            />
            <textarea
              name="description"
              placeholder="Description"
              value={newReclamation.description}
              onChange={handleChange}
              required
            />
            <div className="form-buttons">
              <button type="submit" className="btn-primary">{editingId ? "Modifier" : "Créer"}</button>
              {editingId && (
                <button type="button" className="btn-outline" onClick={() => {
                  setEditingId(null);
                  setNewReclamation({ subject: "", description: "" });
                }}>Annuler</button>
              )}
            </div>
          </form>
        </div>
      )}

      {/* Mes Réclamations list */}
      {activeTab === "mesReclamations" && (
        <div className="reclamations-list">
          <h2>📋 Mes réclamations</h2>
          <table className="reclamations-table">
            <thead>
              <tr>
                <th>Sujet</th>
                <th>Description</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {reclamations.map((r) => (
                <tr key={r._id}>
                  <td>{r.subject}</td>
                  <td>{r.description}</td>
                  <td><span className="status">{r.status}</span></td>
                  <td>
                    {r.status === "Nouveau" ? (
                      <>
                        <button className="btn-primary" onClick={() => handleEdit(r)}>Modifier</button>
                        <button className="btn-outline" onClick={() => handleDelete(r._id)}>Supprimer</button>
                      </>
                    ) : <span>-</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

    </div>
  );
}

export default ClientDashboard;
