//configuracin de nuetsro servidor
//importar las librerias que vamos a utlizar
import express from "express";
import cors from "cors"; //para hacer que los navegadores no bloquee las peticiones
//Importar el oruter que creamos
//import tareasRouter (de donde viene)-> from y la extensiones del archivo ->.js
import tareasRouter from "./service/TareaService.js";
//crear una instancia de express
const app = express(); //ejemplo: Express app = new Express

//configuracion de cors
app.use(cors());

//para configuirar que el servidor entienda el formato json 
app.use(express.json());

//cuual va a hacer la ruta base ("/") -> por qu es la base desde la raiz
app.get("/", (req, res) =>{
    res.send("Hola mundo, desde mi servidor de express")
});
//funcion use
//, tareasRouter ->Para vincularlo 
app.use("/tareas",tareasRouter)

//importar la app afuera de todas las configuraciones 
export default app;
//npm init 
//type a module
//npm install 
//npm run dev