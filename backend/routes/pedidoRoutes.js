const express = require("express");

const router = express.Router();

const {
  createPedido,
  getPedidos,
  deletePedido,
} = require("../controllers/pedidoController");

router.post("/", createPedido);

router.get("/:email", getPedidos);

router.delete("/:id", deletePedido);

module.exports = router;