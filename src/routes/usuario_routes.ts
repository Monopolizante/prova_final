import {Router} from "express"
import { usuarioController } from "../controllers/usuario_controller";
import { auth } from "../middleware/auth";

export const usuarioRouter = Router()

usuarioRouter.get("/", usuarioController.getAll)
usuarioRouter.get ("/procurarporid", usuarioController.getById)
usuarioRouter.post("/", auth, usuarioController.create)