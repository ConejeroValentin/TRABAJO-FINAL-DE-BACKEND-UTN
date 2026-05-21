const mongoose = require("mongoose");

const pedidoSchema = new mongoose.Schema({
  userEmail: {
    type: String,
    required: true,
  },

  destino: {
    type: String,
    required: true,
  },
});

module.exports = mongoose.model("Pedido", pedidoSchema);