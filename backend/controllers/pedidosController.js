const Pedido = require('../models/pedidoModel');

exports.crearPedido = async (req, res) => {
  try {
    const pedido = new Pedido(req.body);
    const nuevoPedido = await pedido.save();
    res.status(201).json(nuevoPedido);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al crear pedido', error });
  }
};

exports.obtenerPedidos = async (req, res) => {
  try {
    const pedidos = await Pedido.find().populate('cliente').populate('items.flor');
    res.json(pedidos);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener pedidos', error });
  }
};
