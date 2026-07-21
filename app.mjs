import express from 'express';
import expressLayouts from 'express-ejs-layouts';
import path from 'path';
import { connectDB } from './config/dbConfig.mjs';
import { cargarBaseDeDatos } from './services/paisService.mjs';
import paisRoutes from './routes/paisRoutes.mjs';
import paisRoutesFront from './routes/paisRoutesFront.mjs';


const app = express();
const PORT = process.env.PORT || 3000;



// setear configuración del motor de vistas EJS
app.set("view engine", "ejs");
app.set('views', path.resolve('./views'));

//Configurar express ejs layouts
app.use(expressLayouts);
app.set('layout', 'layout'); // Establecer el layout principal

//Agregar archivos estativos:
app.use(express.static(path.resolve('./public')));

// Middleware para parsear JSON (fundamental para tu API y fetch)
app.use(express.json()); 


// Conexión a MongoDB + Carga de paises Inicial
connectDB().then(() => {
    cargarBaseDeDatos();
});


// Configuración de rutas
app.use('/api', paisRoutes); // --> Conectado a la BD (Rutas de la API)
app.use('/', paisRoutesFront); // --> Rutas para el frontend (Vistas EJS)

// Manejo de errores para rutas no encontradas
app.use((req, res) => {
  res.status(404).send({ mensaje: "Ruta no encontrada" });
});


// Iniciar el servidor
app.listen(PORT, () => {
  console.log(`Servidor escuchando en el puerto ${PORT}`);
});
