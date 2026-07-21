/*a capa de controladores gestiona las solicitudes del cliente y llama a la 
capa de servicios para realizar las operaciones necesarias*/

import { 
    obtenerTodosLosPaises, 
    obtenerPaisPorId, 
    crearNuevoPais, 
    actualizarPais, 
    eliminarPaisPorId 
} from '../services/paisService.mjs';


/********************************************************
         CONTROLADORES DE API (Devuelven JSON)
 ******************************************************** */

export async function obtenerTodosLosPaisesController(req, res) {
    try {
        const paises = await obtenerTodosLosPaises();
        res.status(200).json(paises);
    } catch (error) {
        res.status(500).send({ 
            mensaje: 'Error al obtener los países', 
            error: error.message 
        });
    }
}

export async function obtenerPaisPorIdController(req, res) {
    try {
        const { id } = req.params;
        const pais = await obtenerPaisPorId(id);
        
        if (!pais) {
            return res.status(404).send({ mensaje: 'País no encontrado' });
        }
        
        res.status(200).json(pais);
    } catch (error) {
        res.status(500).send({ 
            mensaje: 'Error al obtener el país', 
            error: error.message 
        });
    }
}

export async function crearNuevoPaisController(req, res) {
    try {
        const paisData = req.body;
        // Forzamos tu firma para que no se pierda al consultar la BD
        paisData.creador = 'Sergio Ruben Tula'; 
        
        const paisCreado = await crearNuevoPais(paisData);
        res.status(201).json({ 
            mensaje: 'Nuevo país creado exitosamente', 
            pais: paisCreado 
        });
    } catch (error) {
        res.status(500).send({ 
            mensaje: 'Error al crear el nuevo país', 
            error: error.message 
        });
    }
}

export async function actualizarPaisController(req, res) {
    try {
        const { id } = req.params;
        
        // Pasamos req.body directamente a la capa de servicios (como lo tenías)
        const paisActualizado = await actualizarPais(id, req.body);
        
        if (!paisActualizado) {
            return res.status(404).send({ mensaje: 'País no encontrado para actualizar' });
        }
        
        res.status(200).json({ 
            mensaje: 'País actualizado', 
            pais: paisActualizado 
        });
    } catch (error) {
        res.status(500).send({ 
            mensaje: 'Error al actualizar el país', 
            error: error.message 
        });
    }
}






export async function eliminarPaisPorIdController(req, res) {
    try {
        const { id } = req.params;
        const paisEliminado = await eliminarPaisPorId(id);
        
        if (!paisEliminado) {
            return res.status(404).send({ mensaje: 'País no encontrado para eliminar' });
        }
        
        res.status(200).json({ 
            mensaje: 'País eliminado', 
            pais: paisEliminado 
        });
    } catch (error) {
        res.status(500).send({ 
            mensaje: 'Error al eliminar el país', 
            error: error.message 
        });
    }
}









/*****************************************************************
 *   CONTROLADORES DEL DASHBOARD DE PAISES (VISTAS PRINCIPALES)
 * ***************************************************************/

// 1. Dibuja la pantalla principal (Dashboard)
export async function getDashboardController(req, res) {
    try {
        const paises = await obtenerTodosLosPaises();
        res.render("dashboard", { title: 'Inicio - Dashboard', paises });
    } catch(error) {
        res.status(500).send("Error al obtener los países");
    }
}

// 2. Dibuja el formulario vacío para crear un país
export async function agregarPaisController(req, res) {
    res.render("añadirPais", { title: 'Agregar País' });
}

// 3. Dibuja el formulario de edición cargando los datos previos vía fetch a tu propia API
export async function editarPaisController(req, res) {
    try {
        const { id } = req.params;
        const baseUrl = `${req.protocol}://${req.get('host')}`;
        
        // Hacemos el fetch a la ruta de la API que crearemos luego
        const respuesta = await fetch(`${baseUrl}/api/paises/${id}`);    
        
        if (!respuesta.ok) {
            return res.status(404).send("País no encontrado");
        }

        const pais = await respuesta.json();
        
        // Aseguramos pasar el ID a la vista
        pais.id = req.params.id;
        
        res.render("editarPais", { title: 'Editar País', pais });
    } catch (error) {
        res.status(500).send("Error al cargar la vista de edición: " + error.message);
    }
}

export async function acercaDeController(req, res){
    res.render("acerca-de", { title: 'Acerca de' });
}
