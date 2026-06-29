const conexion = require("../config/db");

const obtenerCursos = (callback) => {
    const sql = "SELECT * FROM cursos";
    conexion.query(sql, callback);
};

const insertarCurso = (datos, callback) => {
    const sql = `
        INSERT INTO cursos
        (codigo, nombre, creditos, docente)
        VALUES (?, ?, ?, ?)
    `;

    conexion.query(sql, [
        datos.codigo,
        datos.nombre,
        datos.creditos,
        datos.docente
    ], callback);
};

const actualizarCurso = (id, datos, callback) => {
    const sql = `
        UPDATE cursos
        SET codigo = ?, nombre = ?, creditos = ?, docente = ?
        WHERE id = ?
    `;

    conexion.query(sql, [
        datos.codigo,
        datos.nombre,
        datos.creditos,
        datos.docente,
        id
    ], callback);
};

const eliminarCurso = (id, callback) => {
    const sql = "DELETE FROM cursos WHERE id = ?";
    conexion.query(sql, [id], callback);
};

module.exports = {
    obtenerCursos,
    insertarCurso,
    actualizarCurso,
    eliminarCurso
};