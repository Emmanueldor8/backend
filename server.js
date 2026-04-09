const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// 🔥 CONEXIÓN MONGO
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("Mongo conectado 🔥"))
  .catch((err) => console.error(err));

// RUTAS
app.use("/api/auth", require("./routes/auth"));
app.use("/api/pedidos", require("./routes/pedidos"));

app.get("/", (req, res) => {
  res.send("Servidor funcionando 🔥");
});

app.listen(4000, () => {
  console.log("Servidor corriendo en puerto 4000");
});
