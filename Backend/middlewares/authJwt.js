// Middleware pour vérifier JWT token et rôles
const jwt = require("jsonwebtoken");
const config = require("../config/auth.config.js");
const db = require("../models");
const Client = db.client;
const Admin = db.admin;

// Vérifier le token
const verifyToken = (req, res, next) => {
  const token = req.headers["x-access-token"];
  if (!token) {
    return res.status(403).send({ message: "Aucun token fourni!" });
  }

  jwt.verify(token, config.secret, (err, decoded) => {
    if (err) {
      return res.status(401).send({ message: "Non autorisé!" });
    }
    req.userId = decoded.id;
    req.userRole = decoded.role; // 'client' ou 'admin'
    next();
  });
};

// Vérifier si l'utilisateur est client
const isClient = async (req, res, next) => {
  if (req.userRole !== "client") {
    return res.status(403).send({ message: "Vous devez être client pour effectuer cette action" });
  }

  try {
    const client = await Client.findById(req.userId);
    if (!client) {
      return res.status(403).send({ message: "Client non trouvé" });
    }
    next();
  } catch (error) {
    return res.status(500).send({ message: "Erreur: " + error.message });
  }
};

// Vérifier si l'utilisateur est admin
const isAdmin = async (req, res, next) => {
  if (req.userRole !== "admin") {
    return res.status(403).send({ message: "Vous devez être admin pour effectuer cette action" });
  }

  try {
    const admin = await Admin.findById(req.userId);
    if (!admin) {
      return res.status(403).send({ message: "Admin non trouvé" });
    }
    next();
  } catch (error) {
    return res.status(500).send({ message: "Erreur: " + error.message });
  }
};

module.exports = {
  verifyToken,
  isClient,
  isAdmin,
};
