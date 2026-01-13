const mongoose = require("mongoose")

const reclamationSchema = new mongoose.Schema(
  {
    client: { 
      type: mongoose.Schema.Types.ObjectId, 
      ref: "Client", 
      required: true 
    },
    subject: { 
      type: String, 
      required: true 
    },
    description: { 
      type: String, 
      required: true 
    },
    status: { 
      type: String, 
      enum: ["Nouveau", "En cours", "Résolu"], 
      default: "Nouveau" 
    },
    handledBy: { type: mongoose.Schema.Types.ObjectId, ref: "Admin" },
    },
  {
    timestamps: true, 
  },
)

module.exports = mongoose.model("Reclamation", reclamationSchema)
