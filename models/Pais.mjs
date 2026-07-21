
/*Definir el modelo asegura que cada documento en una colección 
contenga la misma estructura de datos facilitando la validación 
y manipulación de los datos.*/

import mongoose from 'mongoose';

const paisSchema = new mongoose.Schema({

    // name.official: 3-90 caracteres.
    name: {
        official: { type: String, required: true, minlength: 3, maxlength: 90 }
    },
    // capital: cada elemento 3-90 caracteres.
    capital: [{ type: String, minlength: 3, maxlength: 90 }],
    // borders: cada código 3 letras mayúsculas.
    borders: [{ type: String, match: [/^[A-Z]{3}$/, 'Cada frontera debe tener exactamente 3 letras mayúsculas'] }],
    // Usamos una Expresión Regular (Regex): ^[A-Z]{3}$ significa "exactamente 3 letras mayúsculas"
    // area: número positivo   
    area: { type: Number, required: true, min: [0, 'El área no puede ser negativa'] 
    },
    // population: entero positivo
    population: { type: Number,  required: true, min: [0, 'La población no puede ser negativa'],
        validate: { validator: Number.isInteger,message: 'La población debe ser un número entero' }
    },
    // gini: 0-100.
    gini: { type: Number, required: false, min: [0, 'El Índice Gini mínimo es 0'], max: [100, 'El Índice Gini máximo es 100'] },
    
    timezones: { type: [String], required: [true, 'El campo de zonas horarias es obligatorio'] },
    flagUrl: { type: String, required: true},
    creador: { type: String, required: true },
    createdAt: { type: Date, default: Date.now }
});

const Pais = mongoose.model('Pais', paisSchema, 'Grupo-17');
export default Pais;


/*

2do metodo:

borders: [{ type: String, minlength: [3, 'Cada frontera debe tener 3 letras'], maxlength: [3, 'Cada frontera debe tener 3 letras'],
    validate: {
        validator: function(texto) {
            return texto === texto.toUpperCase(); 
        },message: 'Los códigos de frontera deben estar en mayúsculas'
    }
}]



import mongoose from 'mongoose';
const paisSchema = new mongoose.Schema({
    name: {
        official: { type: String, required: true, minlength: 3, maxlength: 90 }
    },
    capital: [String],
    borders: [String],
    area: { type: Number, min: 0 },
    population: { type: Number, min: 0 },
    gini: { type: Number, required: false }, // no es requerido porque  hay paises que no tienen ese dato
    timezones: [String],
    flagUrl: String,
    creador: { type: String, required: true },
    createdAt: { type: Date, default: Date.now }
});

const Pais = mongoose.model('Pais', paisSchema, 'Grupo-17');
export default Pais;
*/