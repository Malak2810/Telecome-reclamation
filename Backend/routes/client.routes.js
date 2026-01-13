// Routes pour Client
const controller = require("../controllers/client.controller");
const { authJwt } = require("../middlewares");

module.exports = (app) => {
  app.use((req, res, next) => {
    res.header(
      "Access-Control-Allow-Headers",
      "x-access-token, Origin, Content-Type, Accept"
    );
    next();
  });

  // Créer une réclamation
  app.post(
    "/api/client/reclamations",
    [authJwt.verifyToken, authJwt.isClient],
    controller.createReclamation
  );

  // Voir toutes ses réclamations
  app.get(
    "/api/client/reclamations",
    [authJwt.verifyToken, authJwt.isClient],
    controller.getMyReclamations
  );

  // Voir une réclamation spécifique
  app.get(
    "/api/client/reclamations/:id",
    [authJwt.verifyToken, authJwt.isClient],
    controller.getReclamationById
  );

  // Modifier une réclamation (si status = "Nouveau")
  app.put(
    "/api/client/reclamations/:id",
    [authJwt.verifyToken, authJwt.isClient],
    controller.updateReclamation
  );

  // Supprimer une réclamation (si status = "Nouveau")
  app.delete(
    "/api/client/reclamations/:id",
    [authJwt.verifyToken, authJwt.isClient],
    controller.deleteReclamation
  );
};
