import { body, validationResult } from 'express-validator';

/*****************************************************************************************
                     VALIDACIONES DE LOS DATOS DE UN PAIS (MIDDLEWARE)
 ****************************************************************************************  */


export const validarPais = [
    // name.official: 3-90 caracteres.
    body("name.official")
        .notEmpty().withMessage("El nombre oficial es requerido")
        .trim()
        .isLength({ min: 3, max: 90 }).withMessage("El nombre debe tener entre 3 y 90 caracteres"),

    // capital: cada elemento 3-90 caracteres.
    body("capital").isArray().withMessage("La capital debe tener formato de lista"),
    body("capital.*") // El .* aplica la regla a cada capital dentro del array
        .trim()
        .isLength({ min: 3, max: 90 }).withMessage("Cada capital debe tener entre 3 y 90 caracteres"),

    // borders: cada código 3 letras mayúsculas.
    body("borders").isArray().withMessage("Las fronteras deben tener formato de lista"),
    body("borders.*") 
        .trim()
        .isLength({ min: 3, max: 3 }).withMessage("Cada código de frontera debe tener exactamente 3 letras")
        .isUppercase().withMessage("Los códigos de frontera deben estar en mayúsculas"),

    // area: número positivo (usamos isFloat por si tiene decimales).
    body("area")
        .notEmpty().withMessage("El área es requerida")
        .isNumeric().withMessage("El área debe ser un número")
        .isFloat({ min: 0 }).withMessage("El área debe ser un número positivo"),

    // population: entero positivo (para que no tenga decimales--> isInt).
    body("population")
        .notEmpty().withMessage("La población es requerida")
        .isInt({ min: 0 }).withMessage("La población debe ser un número entero positivo"),

    // gini: 0-100.
    body("gini")
        .optional({ nullable: true }) // Permite que venga nulo o vacío
        .isFloat({ min: 0, max: 100 }).withMessage("El Índice Gini debe estar entre 0 y 100"),

    // Middleware final para capturar y enviar los errores
    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ 
                mensaje: "Error de validación en los datos",
                errores: errors.array() 
            });
        }
        next();
    }
];