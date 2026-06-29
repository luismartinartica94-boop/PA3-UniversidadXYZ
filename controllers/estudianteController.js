const estudianteModel = require("../models/estudianteModel");

const listarEstudiantes = (req, res) => {

    estudianteModel.obtenerEstudiantes((error, resultados) => {

        if (error) {
            return res.status(500).json({
                mensaje: "Error al obtener estudiantes"
            });
        }

        res.json(resultados);

    });

};
const registrarEstudiante = (req, res) => {

    const datos = req.body;

    estudianteModel.insertarEstudiante(datos, (error, resultado) => {

        if (error) {
            return res.status(500).json({
                mensaje: "Error al registrar estudiante"
            });
        }

        res.status(201).json({
            mensaje: "Estudiante registrado correctamente"
        });

    });

};

const actualizarEstudiante = (req, res) => {

    const id = req.params.id;
    const datos = req.body;

    estudianteModel.actualizarEstudiante(id, datos, (error, resultado) => {

        if (error) {
            return res.status(500).json({
                mensaje: "Error al actualizar estudiante"
            });
        }

        res.json({
            mensaje: "Estudiante actualizado correctamente"
        });

    });

};
const eliminarEstudiante = (req, res) => {
    const id = req.params.id;

    estudianteModel.eliminarEstudiante(id, (error, resultado) => {
        if (error) {
            return res.status(500).json({
                mensaje: "Error al eliminar estudiante"
            });
        }

        res.json({
            mensaje: "Estudiante eliminado correctamente"
        });
    });
};

module.exports = {
    listarEstudiantes,
    registrarEstudiante,
    actualizarEstudiante,
    eliminarEstudiante
};