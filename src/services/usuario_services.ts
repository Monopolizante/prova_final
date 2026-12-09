import { usuarioRepository } from "../repositories/usuario_repository";

class UsuarioServices{
    async getAll(){
        const data = await usuarioRepository.getAll()
        return data
    }
    async getById(userId: string){
        const data = await usuarioRepository.getById(userId)
        return data 
    }
}
export const usuarioServices = new UsuarioServices