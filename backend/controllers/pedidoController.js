const Pedido = require("../models/Pedido");

const createPedido = async (req, res) => {
  try {
    const { userEmail, destino } = req.body;

    if (!userEmail || !destino) {
      return res.status(400).json({
        message: "Faltan datos",
      });
    }

    const nuevoPedido = new Pedido({
      userEmail,
      destino,
    });

    await nuevoPedido.save();

    res.json({
      message: "Pedido guardado",
      pedido: nuevoPedido,
    });
  } catch (error) {
    res.status(500).json(error);
  }
};

const getPedidos = async (req, res) => {
  try {
    const pedidos = await Pedido.find({
      userEmail: req.params.email,
    });

    res.json(pedidos);
  } catch (error) {
    res.status(500).json(error);
  }
};

const deletePedido = async (req, res) => {
  try {
    await Pedido.findByIdAndDelete(req.params.id);

    res.json({
      message: "Pedido eliminado",
    });
  } catch (error) {
    res.status(500).json(error);
  }
};

module.exports = {
  createPedido,
  getPedidos,
  deletePedido,
};