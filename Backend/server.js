// Fichier principal du server
const express = require("express");
const connectToDatabase = require("./config/db.config");
const cors = require("cors");

const app = express();

// Configuration CORS
const corsOptions = {
  origin: "http://localhost:5173", // ton frontend React
};

app.use(cors(corsOptions));

// Parse JSON et URL-encoded
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Connexion à la base de données
connectToDatabase();

// Route simple
app.get("/", (req, res) => {
  res.json({ message: "Bienvenue sur l'application Telecom Reclamation." });
});

// Import des routes
require("./routes/auth.routes")(app);
require("./routes/client.routes")(app);
require("./routes/admin.routes")(app);

// Configuration du port
const PORT = process.env.PORT || 8080;

// Démarrage du server
app.listen(PORT, () => {
  console.log(`Server fonctionne sur le port ${PORT}.`);
});
