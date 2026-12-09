import jwt from "jsonwebtoken"
import {type Request, type Response, NextFunction} from 'express'
import "dotenv/config"

export function auth(err: Error, req: Request, res: Response, next: NextFunction){
    const segredo = process.env.CHAVE_SECRETA
    if(!req.auth){
        jwt.sign(req, segredo, {expiresIn: 60 * 60 * 60}, (err, token){
            console.log(token, "?")
        })
        next()
    } else {
        const [ ,token] = req.auth.trim(" ")
        
        if(jwt.verify(token, segredo)){
            next()
        } else{
            return res.json({"message": "Usuário Inválido"})
        }
    }
}


