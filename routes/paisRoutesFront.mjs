import express from 'express';
import {
    getDashboardController,
    agregarPaisController,
    editarPaisController,
    acercaDeController
} from '../controllers/paisController.mjs';

const router = express.Router();

// Rutas visuales (Renderizan vistas EJS)
router.get('/', getDashboardController);       
router.get('/crear', agregarPaisController);     
router.get('/editar/:id', editarPaisController);
router.get('/acerca-de', acercaDeController);  

export default router;