import { Router } from "express";

const router = Router();

let inventario = [
    {
        id: 1,
        nombre: "Poción de vida",
        tipo: "CONSUMIBLE",
        cantidad: 5,
        valor: 50
    },
    {
        id: 2,
        nombre: "Espada de hierro",
        tipo: "ARMA",
        cantidad: 1,
        valor: 250
    },
    {
        id: 3,
        nombre: "Escudo de madera",
        tipo: "ARMADURA",
        cantidad: 1,
        valor: 100
    }
];

let contadorId = 4;

router.get("/", (req, res) => {
    res.status(200).json(inventario);
});

router.post("/", (req, res) => {
    const { nombre, tipo, cantidad, valor } = req.body || {};

    if (!nombre || typeof nombre !== "string" || nombre.trim() === "") {
        return res.status(400).json({ mensaje: "El nonbre del objeto es obligatorio" });
    }

    const tiposPermitidos = ["ARMA", "ARMADURA", "CONSUMIBLE"];
    if (!tipo || !tiposPermitidos.includes(tipo.toUpperCase())) {
        return res.status(400).json({ mensaje: "El tipo debe ser ARMA, ARMADURA o CONSUMIBLE" });
    }

    if (typeof cantidad !== "number" || cantidad <= 0) {
        return res.status(400).json({ mensaje: "La cantidad debe ser mayor a cero" });
    }

    if (typeof valor !== "number" || valor < 0) {
        return res.status(400).json({ mensaje: "El valor no puede ser negativo" });
    }

    const nuevoObjeto = {
        id: contadorId++,
        nombre: nombre.trim(),
        tipo: tipo.toUpperCase(),
        cantidad: cantidad,
        valor: valor
    };

    inventario.push(nuevoObjeto);
    res.status(201).json(nuevoObjeto);
});

router.post("/:id/usar", (req, res) => {
    const id = parseInt(req.params.id);

    const posicion = inventario.findIndex(obj => obj.id === id);

    if (posicion === -1) {
        return res.status(404).json({ mensaje: "No se encontro el objeto con ese ID" });
    }

    const objeto = inventario[posicion];

    if (objeto.cantidad <= 0) {
        return res.status(400).json({ mensaje: "No quedan unidades disponibles de este objeto" });
    }

    objeto.cantidad = objeto.cantidad - 1;

    if (objeto.cantidad === 0) {
        inventario.splice(posicion, 1);
        return res.status(200).json({
            mensaje: "Objeto utilizado y eliminado del inventario porque se agoto",
            objeto: objeto
        });
    }

    res.status(200).json({
        mensaje: "Objeto utilizado correctamente",
        objeto: objeto
    });
});

export default router;