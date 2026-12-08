const express = require("express");
const router = express.Router();

const usuarioController = require("../../controllers/usuarioController.js");

router.post("/cadastrar", usuarioController.cadastrar);
router.post("/login", usuarioController.login);

// Histórico de logins
router.get("/historico", usuarioController.listarLogins);

module.exports = router;