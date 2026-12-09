import express from "express";
import { usuarioRouter } from "./routes/usuario_routes";

const app = express()
const port = 3000


app.use(express.json())
app.use("/usuarios", usuarioRouter)


app.listen(port, () => {
    console.log("Servidor ligado em http://localhost:"+ port )
})