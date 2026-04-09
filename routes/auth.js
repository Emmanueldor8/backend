const express = require("express");
const router = express.Router();

router.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (email === "test@test.com" && password === "123456") {
    return res.json({
      success: true,
      user: { email },
      token: "fake-token-123",
    });
  }

  res.json({
    success: false,
    message: "Credenciales incorrectas",
  });
});

module.exports = router;
