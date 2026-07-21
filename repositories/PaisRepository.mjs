import Pais from '../models/Pais.mjs';
import IRepository from './IRepository.mjs';

class PaisRepository extends IRepository {
    
    async obtenerTodos() {
        return await Pais.find({ creador: 'Sergio Ruben Tula' });
    }

    async obtenerPorId(id) {
        return await Pais.findById(id);
    }

    async agregarPais(datos) {
        const nuevoPais = new Pais(datos);
        return await nuevoPais.save();
    }

    async editarPais(id, datos) {
        return await Pais.findByIdAndUpdate(id, datos, { new: true, runValidators: true });
    }

    async editarPais(id, datos) {
        return await Pais.findByIdAndUpdate(id, datos, { returnDocument: 'after', runValidators: true });
    }

    async eliminarPais(id) {
        return await Pais.findByIdAndDelete(id);
    }
}

export default new PaisRepository();