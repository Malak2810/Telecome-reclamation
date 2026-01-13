// Routes pour Admin
const controller = require("../controllers/admin.controller");
const { authJwt } = require("../middlewares");

module.exports = (app) => {
  app.use((req, res, next) => {
    res.header(
      "Access-Control-Allow-Headers",
      "x-access-token, Origin, Content-Type, Accept"
    );
    next();
  });

  // Supprimer un client
  app.delete(
    "/api/admin/clients/:id",
    [authJwt.verifyToken, authJwt.isAdmin],
    controller.deleteClient
  );

  // Voir tous les clients
  app.get(
    "/api/admin/clients",
    [authJwt.verifyToken, authJwt.isAdmin],
    controller.getAllClients
  );

  // Voir toutes les réclamations
  app.get(
    "/api/admin/reclamations",
    [authJwt.verifyToken, authJwt.isAdmin],
    controller.getAllReclamations
  );

  // Modifier le status d'une réclamation (Nouveau → En cours → Résolu)
  app.put(
    "/api/admin/reclamations/:id",
    [authJwt.verifyToken, authJwt.isAdmin],
    controller.updateReclamationStatus
  );
};
