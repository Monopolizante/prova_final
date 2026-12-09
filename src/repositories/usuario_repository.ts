import {knex} from "../database_connection/connection"

class UsuarioRepository {
    async getAll(){
        try {
            const data = await knex("usuarios").select("*")
            return data
        } catch (error) {
            throw error
        }
    }
    async getById(userId: string){
        const data = await knex("usuarios").select("*").where('id_usuario', userId)
        return data
    }
}

export const usuarioRepository = new UsuarioRepository