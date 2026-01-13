// Middleware pour vérifier si l'email existe déjà
const db = require("../models");
const Client = db.client;
const Admin = db.admin;

// Vérifier si l'email est déjà utilisé
const checkDuplicateEmail = async (req, res, next) => {
  try {
    // Vérifier chez les clients
    const clientEmail = await Client.findOne({ email: req.body.email });
    if (clientEmail) {
      return res.status(400).send({
        message: "Erreur : Cet email est déjà utilisé par un client",
      });
    }

    // Vérifier chez les admins
    const adminEmail = await Admin.findOne({ email: req.body.email });
    if (adminEmail) {
      return res.status(400).send({
        message: "Erreur : Cet email est déjà utilisé par un admin",
      });
    }

    // Si l'email n'existe pas, continuer
    next();
  } catch (error) {
    return res.status(500).send({
      message: "Erreur serveur : " + error.message,
    });
  }
};

module.exports = {
  checkDuplicateEmail,
};
