class IRepository {
    obtenerTodos() {
        throw new Error("Método 'obtenerTodos()' no implementado");
    }
    obtenerPorId(id) {
        throw new Error("Método 'obtenerPorId()' no implementado"); 
    }
    agregarPais(datos) {
        throw new Error("Método 'agregarPais()' no implementado"); 
    }
    editarPais(id, datos) {
        throw new Error("Método 'editarPais()' no implementado"); 
    }
    eliminarPais(id) {
         throw new Error("Método 'eliminarPais()' no implementado"); 
}
}

export default IRepository;