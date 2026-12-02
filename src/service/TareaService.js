// Servicios de tareas (CRUD en memoria)
import { Router } from "express";

const tareasRouter = Router();

// "Base de datos" en memoria
const tareas = [
    { id: 1, titulo: "Tarea 1", completada: false }
];

// Como no hay base de datos, llevamos un contador para generar los IDs.
// Nunca se reutiliza un ID, aunque se elimine una tarea (evita duplicados).
let siguienteId = 2;

// Valida que el id de la URL sea un entero positivo. Devuelve el número o null.
const parsearId = (valor) => {
    if (!/^\d+$/.test(valor)) return null;
    const id = parseInt(valor, 10);
    return id > 0 ? id : null;
};

// Valida que el título sea un string no vacío
const tituloValido = (titulo) =>
    typeof titulo === "string" && titulo.trim().length > 0;

// ---------------------------------------------------------
// GET /tareas -> consultar todas las tareas
// ---------------------------------------------------------
tareasRouter.get("/", (req, res) => {
    res.status(200).json(tareas);
});

// ---------------------------------------------------------
// GET /tareas/:id -> consultar una tarea por ID
// ---------------------------------------------------------
tareasRouter.get("/:id", (req, res) => {
    const id = parsearId(req.params.id);
    if (id === null) {
        return res.status(400).json({ error: "El id debe ser un número entero positivo" });
    }

    const tarea = tareas.find((t) => t.id === id);
    if (!tarea) {
        return res.status(404).json({ error: "Tarea no encontrada" });
    }

    res.status(200).json(tarea);
});

// ---------------------------------------------------------
// POST /tareas -> registrar una tarea (solo recibe el título)
// ---------------------------------------------------------
tareasRouter.post("/", (req, res) => {
    const { titulo } = req.body ?? {};

    if (titulo === undefined) {
        return res.status(400).json({ error: "El título es requerido" });
    }
    if (!tituloValido(titulo)) {
        return res.status(400).json({ error: "El título debe ser un texto no vacío" });
    }

    const nuevaTarea = {
        id: siguienteId++,
        titulo: titulo.trim(),
        completada: false // siempre false por default
    };
    tareas.push(nuevaTarea);

    res.status(201).json(nuevaTarea);
});

// ---------------------------------------------------------
// PATCH /tareas/:id -> actualizar una tarea
// ---------------------------------------------------------
tareasRouter.patch("/:id", (req, res) => {
    const id = parsearId(req.params.id);
    if (id === null) {
        return res.status(400).json({ error: "El id debe ser un número entero positivo" });
    }

    const { titulo, completada } = req.body ?? {};

    if (titulo === undefined) {
        return res.status(400).json({ error: "El título es requerido" });
    }
    if (!tituloValido(titulo)) {
        return res.status(400).json({ error: "El título debe ser un texto no vacío" });
    }
    if (completada === undefined) {
        return res.status(400).json({ error: "La completada es requerida" });
    }
    if (typeof completada !== "boolean") {
        return res.status(400).json({ error: "La completada debe ser true o false" });
    }

    const tarea = tareas.find((t) => t.id === id);
    if (!tarea) {
        return res.status(404).json({ error: "Tarea no encontrada" });
    }

    tarea.titulo = titulo.trim();
    tarea.completada = completada;

    res.status(200).json(tarea);
});

// ---------------------------------------------------------
// DELETE /tareas/:id -> eliminar una tarea
// ---------------------------------------------------------
tareasRouter.delete("/:id", (req, res) => {
    const id = parsearId(req.params.id);
    if (id === null) {
        return res.status(400).json({ error: "El id debe ser un número entero positivo" });
    }

    const indice = tareas.findIndex((t) => t.id === id);
    if (indice === -1) {
        return res.status(404).json({ error: "Tarea no encontrada" });
    }

    const [eliminada] = tareas.splice(indice, 1);
    res.status(200).json({ mensaje: "Tarea eliminada", tarea: eliminada });
});

export default tareasRouter;
