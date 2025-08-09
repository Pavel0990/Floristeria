const mongoose = require('mongoose');

const pedidoSchema = new mongoose.Schema({
  cliente: { type: mongoose.Schema.Types.ObjectId, ref: 'Usuario', required: true },
  items: [
    {
      flor: { type: mongoose.Schema.Types.ObjectId, ref: 'Flower', required: true },
      cantidad: { type: Number, required: true }
    }
  ],
  total: { type: Number, required: true },
  estado: { type: String, enum: ['pendiente','enviado','entregado'], default: 'pendiente' },
  creadoEn: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Pedido', pedidoSchema);
