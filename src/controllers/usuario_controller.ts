import {type Request, type Response} from "express"
import { usuarioServices } from "../services/usuario_services";

class UsuarioController{
    async getAll(_req: Request, res: Response){
        try {
            console.log(_req)
            const data = await usuarioServices.getAll()
            return res.status(200).json({"data": data})
        } catch (errorMessage) {
            console.error(errorMessage)
            return res.status(500).json({"error": errorMessage})
        }
    }
    async getById(req: Request, res: Response){
        try {
            const userId = req.query.id
            console.log(userId)
            if (!userId){
                return res.json({"message": "Id Não inserido"})
            }
            const data = await usuarioServices.getById(userId)
            return res.status(200).json(data)
        } catch (errorMessage) {
            console.error(errorMessage)
            return res.status(500).json({"error": "Id inválido"})
        }
    }
}

export const usuarioController = new UsuarioController