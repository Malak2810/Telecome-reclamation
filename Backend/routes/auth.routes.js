// Routes pour l'authentification
const controller = require("../controllers/auth.controller");
const { verifySignUp } = require("../middlewares");

module.exports = (app) => {
  app.use((req, res, next) => {
    res.header(
      "Access-Control-Allow-Headers",
      "x-access-token, Origin, Content-Type, Accept"
    );
    next();
  });

  // Route signup client
  app.post(
    "/api/auth/signup/client",
    [verifySignUp.checkDuplicateEmail],
    controller.signupClient
  );

  // Route mta3 signup admin
app.post("/api/auth/signup/admin", controller.signupAdmin)


  // Route signin client
  app.post("/api/auth/signin/client", controller.signinClient);

  // Route signin admin
  app.post("/api/auth/signin/admin", controller.signinAdmin);
};
