const mongoose = require("mongoose");

const detallePedidoSchema = new mongoose.Schema({
  pedido_id: {
    type: String,
    required: true,
  },
  producto_id: {
    type: String,
    required: true,
  },
  cantidad: {
    type: Number,
    required: true,
  },
  subtotal: {
    type: Number,
    required: true,
  },
}, {
  timestamps: true
});

module.exports = mongoose.model("DetallePedido", detallePedidoSchema);