import { isValidObjectId } from "mongoose";
import { FormatoInvalido } from "../errors/formatoInvalido.js";
import { CampoRequerido } from "../errors/campoRequerido.js";
import { RecursoNoExistente } from "../errors/recursoNoExistente.js";

export class PedidoController {

    constructor(pedidoService) {
        this.pedidoService = pedidoService
    }

    async crear(req, res) {
        const body = req.body;
                console.log("entro a service")
                        console.log(body)


        const nuevoPedido = await this.pedidoService.crear(body);
        res.status(201).json(nuevoPedido);
    }

    async buscarPorId(req, res) {
        const { pedidoId } = req.params;

        if (!pedidoId)
            throw new CampoRequerido("pedidoId")
        if (!isValidObjectId(pedidoId))
            throw new FormatoInvalido("pedidoId")

        const pedido = await this.pedidoService.buscarPorId(pedidoId);

        if (!pedido)
            throw new RecursoNoExistente("Pedido", pedidoId);

        res.status(200).json(pedido);
    }

    async buscarTodos(req, res) {
        const { page = 1, limit = 10 } = req.query;
        const filtros = req.query;

        const pedidosPaginados = await this.pedidoService.buscarTodos(page, limit, filtros);
        res.status(200).json(pedidosPaginados);
    }

    async actualizarEstado(req, res) {
        const { pedidoId } = req.params;
        const usuario = req.usuario

        if (!pedidoId)
            throw new CampoRequerido("pedidoId")
        if (!isValidObjectId(pedidoId))
            throw new FormatoInvalido("pedidoId")

        const body = req.body
        const pedidoActualizado = await this.pedidoService.actualizarEstado(pedidoId, body, usuario)
        res.status(200).json(pedidoActualizado)
    }

    async eliminar(req, res) {
        const { pedidoId } = req.params;

        if (!pedidoId)
            throw new CampoRequerido("pedidoId")
        if (!isValidObjectId(pedidoId))
            throw new FormatoInvalido("pedidoId")

        const pedido = await this.pedidoService.buscarPorId(pedidoId);

        if (!pedido)
            throw new RecursoNoExistente("Pedido", pedidoId);

        const pedidoEliminado = await this.pedidoService.eliminar(pedidoId);
        res.status(200).json(pedidoEliminado);
    }
}