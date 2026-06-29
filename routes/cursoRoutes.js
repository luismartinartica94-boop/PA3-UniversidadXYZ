const express = require("express");
const router = express.Router();

const cursoController = require("../controllers/cursoController");

router.get("/", cursoController.listarCursos);
router.post("/", cursoController.registrarCurso);
router.put("/:id", cursoController.actualizarCurso);
router.delete("/:id", cursoController.eliminarCurso);

module.exports = router;