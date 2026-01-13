// Initialisation mta3 models
const mongoose = require("mongoose")

const db = {}

db.mongoose = mongoose

// Na3mlou import lil models
db.client = require("./client.model.js")
db.admin = require("./admin.model.js")
db.reclamation = require("./reclamation.model.js")

module.exports = db
