// Importamos el framework Express
const express = require("express");
const conexion = require("./config/db");

// Creamos la aplicación
const app = express();

// Definimos el puerto del servidor
const PORT = 3000;

// Middleware para aceptar datos en formato JSON
app.use(express.json());
const estudianteRoutes = require("./routes/estudianteRoutes");
app.use("/estudiantes", estudianteRoutes);
const cursoRoutes = require("./routes/cursoRoutes");
app.use("/cursos", cursoRoutes);

// Ruta principal
app.get("/", (req, res) => {
    res.send("API Universidad XYZ funcionando correctamente");
});

// Iniciamos el servidor
app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});