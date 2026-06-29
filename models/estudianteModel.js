const conexion = require("../config/db");

// Obtener todos los estudiantes
const obtenerEstudiantes = (callback) => {
    const sql = "SELECT * FROM estudiantes";

    conexion.query(sql, callback);
};

// Insertar un estudiante
const insertarEstudiante = (datos, callback) => {

    const sql = `
        INSERT INTO estudiantes
        (codigo, nombres, apellidos, correo, carrera)
        VALUES (?, ?, ?, ?, ?)
    `;

    conexion.query(sql, [
        datos.codigo,
        datos.nombres,
        datos.apellidos,
        datos.correo,
        datos.carrera
    ], callback);

};
const actualizarEstudiante = (id, datos, callback) => {
    const sql = `
        UPDATE estudiantes
        SET codigo = ?, nombres = ?, apellidos = ?, correo = ?, carrera = ?
        WHERE id = ?
    `;

    conexion.query(sql, [
        datos.codigo,
        datos.nombres,
        datos.apellidos,
        datos.correo,
        datos.carrera,
        id
    ], callback);
};
const eliminarEstudiante = (id, callback) => {
    const sql = "DELETE FROM estudiantes WHERE id = ?";

    conexion.query(sql, [id], callback);
};


// Exportamos las funciones
module.exports = {
    obtenerEstudiantes,
    insertarEstudiante,
    actualizarEstudiante,
    eliminarEstudiante
};