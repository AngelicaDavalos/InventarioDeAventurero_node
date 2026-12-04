//importamos todas la librerias para configurar nuestro proyecto 
import express from "express";
import cors from "cors";

//importar los routers 
import InventarioRouter from "./service/InventarioService.js";

//crear instancia para express 
const app = express();
//configura cors para configurar las respuestas para permitir las peticiones desde el frontend 
app.use(cors());
//configurar el express para que pueda recibir datos en formato json 
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Hola mundo desde mi servidor de express");
});

//Configurar el router de inventario
app.use("/inventario", InventarioRouter);

export default app;