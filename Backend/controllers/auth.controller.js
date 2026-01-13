// Controller mta3 authentication (signup & signin) pour Client & Admin
const db = require("../models");
const config = require("../config/auth.config");
const Client = db.client;
const Admin = db.admin;

const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

// Signup client
exports.signupClient = async (req, res) => {
  try {
    const client = new Client({
      nom: req.body.nom,
      prenom: req.body.prenom,
      email: req.body.email,
      password: bcrypt.hashSync(req.body.password, 8), // Chiffrement du mot de passe
    });

    await client.save();

    res.status(201).send({ message: "Client enregistré avec succès" });
  } catch (error) {
    res.status(500).send({
      message: error.message || "Erreur lors du signup du client",
    });
  }
};

// Signin client
exports.signinClient = async (req, res) => {
  try {
    const client = await Client.findOne({ email: req.body.email });

    if (!client) {
      return res.status(404).send({ message: "Client non trouvé" });
    }

    const passwordIsValid = bcrypt.compareSync(req.body.password, client.password);
    if (!passwordIsValid) {
      return res.status(401).send({
        accessToken: null,
        message: "Mot de passe incorrect",
      });
    }

    const token = jwt.sign({ id: client._id, role: "client" }, config.secret, {
      expiresIn: 86400, // 24 heures
    });

    res.status(200).send({
      id: client._id,
      nom: client.nom,
      prenom: client.prenom,
      email: client.email,
      accessToken: token,
    });
  } catch (error) {
    res.status(500).send({
      message: error.message || "Erreur lors du signin du client",
    });
  }
};

exports.signupAdmin = async (req, res) => {
  try {
    const admin = new Admin({
      nom: req.body.nom,
      prenom: req.body.prenom,
      email: req.body.email,
      password: bcrypt.hashSync(req.body.password, 8),
    });

    await admin.save();

    res.status(201).send({ message: "Admin créé avec succès" });
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};


// Signin admin
exports.signinAdmin = async (req, res) => {
  try {
    const admin = await Admin.findOne({ email: req.body.email });

    if (!admin) {
      return res.status(404).send({ message: "Admin non trouvé" });
    }

    const passwordIsValid = bcrypt.compareSync(req.body.password, admin.password);
    if (!passwordIsValid) {
      return res.status(401).send({
        accessToken: null,
        message: "Mot de passe incorrect",
      });
    }

    const token = jwt.sign({ id: admin._id, role: "admin" }, config.secret, {
      expiresIn: 86400, // 24 heures
    });

    res.status(200).send({
      id: admin._id,
      email: admin.email,
      accessToken: token,
    });
  } catch (error) {
    res.status(500).send({
      message: error.message || "Erreur lors du signin de l'admin",
    });
  }
};
