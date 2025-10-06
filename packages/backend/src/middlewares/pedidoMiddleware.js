import { CampoInconsistente } from "../errors/campoInconsistente.js";
import { CampoRequerido } from "../errors/campoRequerido.js";
import { FormatoInvalido } from "../errors/formatoInvalido.js";
import { PermisoDenegado } from "../errors/permisoDenegado.js";
import { RecursoNoExistente } from "../errors/recursoNoExistente.js";
import { StockInsuficiente } from "../errors/stockInsuficiente.js";
import { TransicionInvalida } from "../errors/transicionInvalida.js";

export function pedidoErrorHandler(err, _req, res, _next) {
    console.log(err.message);

    if (err.constructor.name === RecursoNoExistente.name) {
        res.status(404).json({ id: err.id, message: err.message });
        return;
    }

    if (err.constructor.name === FormatoInvalido.name) {
        res.status(400).json({ message: err.message });
        return;
    }

    if (err.constructor.name === CampoRequerido.name) {
        res.status(400).json({ message: err.message });
        return;
    }

    if (err.constructor.name === PermisoDenegado.name) {
        res.status(400).json({ message: err.message });
        return;
    }

    if (err.constructor.name === StockInsuficiente.name) {
        res.status(400).json({ message: err.message });
        return;
    }

    if (err.constructor.name === CampoInconsistente.name) {
        res.status(400).json({ message: err.message });
        return;
    }

    if (err.constructor.name === TransicionInvalida.name) {
        res.status(400).json({ message: err.message });
        return;
    }


    res.status(500).json({ error: "Ups. Algo sucedio en el servidor." });
}