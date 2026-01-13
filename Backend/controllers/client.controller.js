// Controller mta3 Client
const db = require("../models");
const Reclamation = db.reclamation;
const Client = db.client;

// Créer une nouvelle réclamation
exports.createReclamation = async (req, res) => {
  try {
    const reclamation = new Reclamation({
      client: req.userId, // ID du client connecté, à récupérer depuis le middleware auth
      subject: req.body.subject,
      description: req.body.description,
    });

    await reclamation.save();

    res.status(201).send({
      message: "Réclamation créée avec succès",
      reclamation,
    });
  } catch (error) {
    res.status(500).send({
      message: error.message || "Erreur lors de la création de la réclamation",
    });
  }
};

// Modifier une réclamation (uniquement si elle n'est pas traitée)
exports.updateReclamation = async (req, res) => {
  try {
    const reclamationId = req.params.id;

    const reclamation = await Reclamation.findOne({ _id: reclamationId, client: req.userId });

    if (!reclamation) {
      return res.status(404).send({ message: "Réclamation non trouvée" });
    }

    if (reclamation.status !== "Nouveau") {
      return res.status(400).send({ message: "Impossible de modifier une réclamation déjà en cours ou résolue" });
    }

    reclamation.subject = req.body.subject || reclamation.subject;
    reclamation.description = req.body.description || reclamation.description;

    await reclamation.save();

    res.status(200).send({
      message: "Réclamation mise à jour avec succès",
      reclamation,
    });
  } catch (error) {
    res.status(500).send({
      message: error.message || "Erreur lors de la mise à jour de la réclamation",
    });
  }
};

// Supprimer une réclamation (uniquement si elle n'est pas traitée)
exports.deleteReclamation = async (req, res) => {
  try {
    const reclamationId = req.params.id;

    const reclamation = await Reclamation.findOne({ _id: reclamationId, client: req.userId });

    if (!reclamation) {
      return res.status(404).send({ message: "Réclamation non trouvée" });
    }

    if (reclamation.status !== "Nouveau") {
      return res.status(400).send({ message: "Impossible de supprimer une réclamation déjà en cours ou résolue" });
    }

    await Reclamation.findByIdAndDelete(reclamationId);

    res.status(200).send({ message: "Réclamation supprimée avec succès" });
  } catch (error) {
    res.status(500).send({
      message: error.message || "Erreur lors de la suppression de la réclamation",
    });
  }
};

// Voir toutes ses réclamations
exports.getAllReclamations = async (req, res) => {
  try {
    const reclamations = await Reclamation.find({ client: req.userId }).populate("handledBy", "email");

    res.status(200).send(reclamations);
  } catch (error) {
    res.status(500).send({
      message: error.message || "Erreur lors de la récupération des réclamations",
    });
  }
};

// Voir une réclamation spécifique
exports.getReclamationById = async (req, res) => {
  try {
    const reclamation = await Reclamation.findOne({ _id: req.params.id, client: req.userId }).populate("handledBy", "email");
    if (!reclamation) {
      return res.status(404).send({ message: "Réclamation non trouvée" });
    }
    res.status(200).send(reclamation);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};

// Renommer getAllReclamations pour la cohérence
exports.getMyReclamations = exports.getAllReclamations;
