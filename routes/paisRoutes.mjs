import express from 'express';
import {
    obtenerTodosLosPaisesController,
    obtenerPaisPorIdController,
    crearNuevoPaisController,
    actualizarPaisController,
    eliminarPaisPorIdController
} from '../controllers/paisController.mjs';
import { validarPais } from '../middlewares/middlewarePais.mjs';


const router = express.Router();

// Rutas de datos (Devuelven JSON)
router.get('/paises', obtenerTodosLosPaisesController);
router.get('/paises/:id', obtenerPaisPorIdController);
router.post('/paises',validarPais, crearNuevoPaisController);
router.put('/paises/:id',validarPais, actualizarPaisController);
router.delete('/paises/:id', eliminarPaisPorIdController);

export default router;