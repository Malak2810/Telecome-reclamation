// Controller mta3 admin
const db = require("../models");
const bcrypt = require("bcryptjs");
const Client = db.client;
const Admin = db.admin;
const Reclamation = db.reclamation;

// Supprimer un client
exports.deleteClient = async (req, res) => {
  try {
    const clientId = req.params.id;

    // Chercher le client
    const client = await Client.findById(clientId);
    if (!client) {
      return res.status(404).send({ message: "Client non trouvé" });
    }

    // Supprimer toutes les réclamations du client
    await Reclamation.deleteMany({ client: clientId });

    // Supprimer le client
    await Client.findByIdAndDelete(clientId);

    res.status(200).send({ message: "Client supprimé avec succès" });
  } catch (error) {
    res.status(500).send({
      message: error.message || "Erreur lors de la suppression du client",
    });
  }
};

// Créer un nouvel admin
exports.createAdmin = async (req, res) => {
  try {
    const admin = new Admin({
      email: req.body.email,
      password: bcrypt.hashSync(req.body.password, 8), // Chiffrement du mot de passe
    });

    await admin.save();

    res.status(201).send({
      message: "Admin créé avec succès",
      admin: {
        id: admin._id,
        email: admin.email,
      },
    });
  } catch (error) {
    res.status(500).send({
      message: error.message || "Erreur lors de la création de l'admin",
    });
  }
};

// Modifier un admin
exports.updateAdmin = async (req, res) => {
  try {
    const adminId = req.params.id;

    // Chercher l'admin
    const admin = await Admin.findById(adminId);
    if (!admin) {
      return res.status(404).send({ message: "Admin non trouvé" });
    }

    // Mettre à jour les champs
    const updateData = {
      email: req.body.email || admin.email,
    };

    // Si mot de passe fourni
    if (req.body.password) {
      updateData.password = bcrypt.hashSync(req.body.password, 8);
    }

    const updatedAdmin = await Admin.findByIdAndUpdate(adminId, updateData, { new: true });

    res.status(200).send({
      message: "Admin modifié avec succès",
      admin: {
        id: updatedAdmin._id,
        email: updatedAdmin.email,
      },
    });
  } catch (error) {
    res.status(500).send({
      message: error.message || "Erreur lors de la modification de l'admin",
    });
  }
};

// Récupérer tous les clients
exports.getAllClients = async (req, res) => {
  try {
    const clients = await Client.find().select("-password"); // On ne renvoie pas le mot de passe
    res.status(200).send(clients);
  } catch (error) {
    res.status(500).send({
      message: error.message || "Erreur lors de la récupération des clients",
    });
  }
};

// Récupérer toutes les réclamations
exports.getAllReclamations = async (req, res) => {
  try {
    const reclamations = await Reclamation.find()
      .populate("client", "nom prenom email")
      .populate("handledBy", "email"); // On peut voir quel admin a traité la réclamation

    res.status(200).send(reclamations);
  } catch (error) {
    res.status(500).send({
      message: error.message || "Erreur lors de la récupération des réclamations",
    });
  }
};

// Mettre à jour le statut d'une réclamation
exports.updateReclamationStatus = async (req, res) => {
  try {
    const reclamationId = req.params.id;
    const { status } = req.body;

    const reclamation = await Reclamation.findByIdAndUpdate(
      reclamationId,
      { status, handledBy: req.userId },
      { new: true }
    );

    res.status(200).send({
      message: "Réclamation mise à jour",
      reclamation,
    });
  } catch (error) {
    res.status(500).send({
      message: error.message || "Erreur lors de la mise à jour de la réclamation",
    });
  }
};
