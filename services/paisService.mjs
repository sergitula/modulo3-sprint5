import Pais from '../models/Pais.mjs';
import paisRepository from '../repositories/PaisRepository.mjs';

export const cargarBaseDeDatos = async () => {
    try {
        // 1. Evitar duplicados teniendo en cuenta el atributo area (que no exsiste en la colección de superhéroes)
        // const cantidadPaises = await Pais.countDocuments({ "name.official": { $exists: true } });
        const cantidadPaises = await Pais.countDocuments({ area: { $exists: true } });
        
        if (cantidadPaises > 0) {
            console.log('La colección ya contiene países. Omitiendo la descarga.');
            return; 
        }

        console.log('Descargando datos de la API - RestCountries ');
        const response = await fetch(
            process.env.API_URL_COUNTRIES,
            { headers: { 'Authorization': `Bearer ${process.env.API_KEY_COUNTRIES}` } }
        );
        const datos = await response.json();

        let paisesAmerica = [];
    
        if (Array.isArray(datos)) {
            paisesAmerica = datos;
        } else if (datos.data && Array.isArray(datos.data.objects)) {
            paisesAmerica = datos.data.objects;
        } else if (datos.data && Array.isArray(datos.data)) {
            paisesAmerica = datos.data;
        } else {
            console.error('La API devolvió un formato inesperado o un error:', datos);
            return; 
        }


        // 3. Filtrar los países que hablan español (clave "spa")
        const paisesHispano = paisesAmerica.filter(pais => {
            if (!pais.languages) return false;
            // Recorremos el arreglo de idiomas buscando el código 'spa' o 'es'
            return pais.languages.some(lang => lang.iso639_3 === 'spa' || lang.iso639_1 === 'es');
        });

        // console.log(`Países hispanohablantes encontrados: ${paisesHispano.length}`);

        // 4. Limpieza y mapeo

        const paisesFormateados = paisesHispano.map(pais => {
            let ultimoValorGini = null;
            if (pais.economy && pais.economy.gini_coefficient && Object.keys(pais.economy.gini_coefficient).length > 0){
                ultimoValorGini = Object.values(pais.economy.gini_coefficient)[0]; 
            }       
            return {
                name: {
                    official: pais.names ? pais.names.official : 'Desconocido'
                },
                // Extraemos solo la propiedad 'name' del arreglo de objetos de la capital
                capital: pais.capitals ? pais.capitals.map(c => c.name) : [],
                borders: pais.borders || [],
                // Extraemos el número exacto de los kilómetros
                area: pais.area ? pais.area.kilometers : 0, 
                population: pais.population || 0,
                gini: ultimoValorGini,
                timezones: pais.timezones || [],
                flagUrl: pais.flag ? pais.flag.url_png : '', 
                creador: 'Sergio Ruben Tula' 
            };
        });


        console.log(`Intentando guardar ${paisesFormateados.length} países...`);

        // 5. Guardar en MongoDB (convivirán pacíficamente junto a los superhéroes en Grupo-17)
        await Pais.insertMany(paisesFormateados);
        console.log('¡Base de datos cargada exitosamente - Paises de América que hablan español!');

    } catch (error) {
        console.error('Error al cargar la base de datos:', error.message);
    }
};


/*****************************************************************
 *          METODOS CRUD PARA EL SERVICIO DE PAÍSES
*****************************************************************/

export async function obtenerTodosLosPaises() {
    return await paisRepository.obtenerTodos();
}

export async function obtenerPaisPorId(id) {
    return await paisRepository.obtenerPorId(id);
}

export async function crearNuevoPais(datosPais) {
    return await paisRepository.agregarPais(datosPais);
}

export async function actualizarPais(id, datosPais) {
    return await paisRepository.editarPais(id, datosPais);
}

export async function eliminarPaisPorId(id) {
    return await paisRepository.eliminarPais(id);
}