const cursoModel = require("../models/cursoModel");

const listarCursos = (req, res) => {
    cursoModel.obtenerCursos((error, resultados) => {
        if (error) {
            return res.status(500).json({
                mensaje: "Error al obtener cursos"
            });
        }

        res.json(resultados);
    });
};

const registrarCurso = (req, res) => {
    const datos = req.body;

    cursoModel.insertarCurso(datos, (error, resultado) => {
        if (error) {
            return res.status(500).json({
                mensaje: "Error al registrar curso"
            });
        }

        res.status(201).json({
            mensaje: "Curso registrado correctamente"
        });
    });
};

const actualizarCurso = (req, res) => {
    const id = req.params.id;
    const datos = req.body;

    cursoModel.actualizarCurso(id, datos, (error, resultado) => {
        if (error) {
            return res.status(500).json({
                mensaje: "Error al actualizar curso"
            });
        }

        res.json({
            mensaje: "Curso actualizado correctamente"
        });
    });
};

const eliminarCurso = (req, res) => {
    const id = req.params.id;

    cursoModel.eliminarCurso(id, (error, resultado) => {
        if (error) {
            return res.status(500).json({
                mensaje: "Error al eliminar curso"
            });
        }

        res.json({
            mensaje: "Curso eliminado correctamente"
        });
    });
};

module.exports = {
    listarCursos,
    registrarCurso,
    actualizarCurso,
    eliminarCurso
};