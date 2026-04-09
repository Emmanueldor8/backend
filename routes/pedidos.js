const express = require("express");
const router = express.Router();
const DetallePedido = require("../models/DetallePedido");

// =========================
// GET
// =========================
router.get("/", async (req, res) => {
  try {
    const pedidos = await DetallePedido.find();
    res.json(pedidos);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error al obtener pedidos" });
  }
});

// =========================
// POST
// =========================
router.post("/", async (req, res) => {
  console.log("BODY:", req.body);

  try {
    const nuevo = new DetallePedido(req.body);
    await nuevo.save();

    console.log("✅ GUARDADO EN MONGO:", nuevo); // 👈 CLAVE

    res.json(nuevo);
  } catch (error) {
    console.error("❌ ERROR:", error);
    res.status(500).json({ message: "Error al crear pedido" });
  }
});

// =========================
// DELETE
// =========================
router.delete("/:id", async (req, res) => {
  try {
    await DetallePedido.findByIdAndDelete(req.params.id);
    res.json({ message: "Eliminado" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error al eliminar" });
  }
});
router.put("/:id", async (req, res) => {
  try {
    const actualizado = await DetallePedido.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true },
    );

    if (!actualizado) {
      return res.status(404).json({ message: "Pedido no encontrado" });
    }

    console.log("✏️ ACTUALIZADO:", actualizado);

    res.json(actualizado);
  } catch (error) {
    console.error("❌ ERROR UPDATE:", error);
    res.status(500).json({ message: "Error al actualizar pedido" });
  }
});
module.exports = router;
