# modulo3-sprint5

Gestor de Países Hispanoamericanos
Proyecto Integrador para el Módulo 3 (Sprint 5). 
Autor: Tula Sergio Ruben

Se trata de una aplicación web Full-Stack construida bajo la arquitectura MVC (Modelo-Vista-Controlador). Funciona como un panel de administración (Dashboard) interactivo para visualizar y gestionar datos de países.


/*****************************************************************

                    OBJETIVOS DEL PROYECTO
******************************************************************/

En este proyecto, se resolvieron los siguientes puntos:

*   **Carga de Datos automático:** Consumir la API externa de *RestCountries* para descargar información real de los países y guardarla en mi propia base de datos.
*   **Gestión Completa (CRUD):** Permitir al usuario crear nuevos países, leer el listado, actualizar sus datos y eliminar registros desde una interfaz amigable.
*   **Validaciones Robustas:** Bloquear datos incorrectos antes de que lleguen a la base de datos (Ej: evitar que pongan letras en un campo de población).
*   **Desafíos Avanzados:** Implementé un buscador en tiempo real y un sistema de paginación directamente en el cliente (Front-end) para que la tabla sea rápida de navegar.



/*****************************************************************

                    TECNOLOGIAS UTILIZDAS
******************************************************************/

El proyecto funciona gracias a las dependencias declaradas en el `package.json`. Cada una cumple un rol específico:

*   **Node.js & Express (`express`):** El motor del backend. Se encarga de levantar el servidor y manejar todas las rutas (GET, POST, PUT, DELETE).
*   **MongoDB & Mongoose (`mongoose`):** Nuestra base de datos NoSQL y el ORM que usamos para definir cómo se estructuran los datos de cada país.
*   **EJS (`ejs` & `express-ejs-layouts`):** El motor de plantillas. Nos permite inyectar código JavaScript directamente en el HTML para crear vistas dinámicas y reutilizar componentes (como el Navbar o el Footer).
*   **Express Validator (`express-validator`):** Nuestro escudo de seguridad. Valida estrictamente cada formulario en el backend para aplicar la "Defensa en Profundidad".
*   **Dotenv (`dotenv`):** Herramienta clave para proteger variables sensibles (como contraseñas o puertos) en un entorno de desarrollo.


/*****************************************************************

        PASOS DE EJECUCIÓN (CÓMO INSTALAR Y CORRER)
******************************************************************/

¡No necesitas instalar nada para probarlo! Puedes ver el proyecto funcionando en producción aquí:
**[Gestor de Países - Despliegue en Render](https://modulo3-sprint5.onrender.com/)**

O bien si quieres probar el poyecto de forma local en tu maquina. Ten en cuenta los siguientes pasos: 


1. Clona este repositorio en tu computadora:

- **Consola:** git clone [https://github.com/sergitula/modulo3-sprint5.git](https://github.com/sergitula/modulo3-sprint5.git)

2. Ingresa a la carpeta del proyecto

- **Consola:** cd modulo3-sprint5

3. Instala las herramientas: Comando para leer el archivo package.json y descarga todas las librerías necesarias para que la app funcione.

- **Consola:** npm install


4. Configura el entorno- Consideraciones Especiales:

Para que la aplicación logre conectarse a MongoDB y sepa en qué puerto correr, necesitas crear un archivo llamado exactamente ".env" en la carpeta principal de este proyecto. Debe tener en cuenta las siguientes variables de entorno:

- MONGODB_URL= "mongodb+srv://grupo-17:grupo-17@cluster0.blryo.mongodb.net/NodeMod3Cohorte5"
- PORT = "3000"
- API_URL_COUNTRIES=https://api.restcountries.com/countries/v5?region=America&limit=60
- API_KEY_COUNTRIES=rc_live_9dcc917737bd48c093b125717bf94060


5. Levantar el servidor:

- **Consola:**  node app.mjs

- Abre tu navegador y entra a http://localhost:3000. ¡Listo!
- Si tu base de datos local o en la nube está vacía, la misma se conectará a la API de RestCountries y guardará los países iniciales.


