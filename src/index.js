import "dotenv/config"; // carga las variables del archivo .env
import app from "./app.js";

// puerto en el que iniciará (usa el del .env o 3000 por defecto)
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`El servidor corriendo en el puerto ${PORT}`);
});
