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
        const nuevoPedido = await this.pedidoService.crear(body);
        res.status(201).json(nuevoPedido);
    }

    async confirmar(req, res) {
        const { pedidoId } = req.params;

        if (!pedidoId)
            throw new CampoRequerido("pedidoId")

        if (!isValidObjectId(pedidoId))
            throw new FormatoInvalido("pedidoId")

        const pedidoConfirmado = await this.pedidoService.confirmar(pedidoId);
        res.status(201).json(pedidoConfirmado);
    }

    async preparar(req, res) {
        const { pedidoId } = req.params;

        if (!pedidoId)
            throw new CampoRequerido("pedidoId")

        if (!isValidObjectId(pedidoId))
            throw new FormatoInvalido("pedidoId")

        const pedidoPreparado = await this.pedidoService.preparar(pedidoId);
        res.status(201).json(pedidoPreparado);
    }

    async enviar(req, res) {
        const { pedidoId } = req.params;

        if (!pedidoId)
            throw new CampoRequerido("pedidoId")

        if (!isValidObjectId(pedidoId))
            throw new FormatoInvalido("pedidoId")

        const pedidoEnviado = await this.pedidoService.enviar(pedidoId);
        res.status(201).json(pedidoEnviado);
    }

    async entregar(req, res) {
        const { pedidoId } = req.params;

        if (!pedidoId)
            throw new CampoRequerido("pedidoId")

        if (!isValidObjectId(pedidoId))
            throw new FormatoInvalido("pedidoId")

        const pedidoEntregado = await this.pedidoService.entregar(pedidoId);
        res.status(201).json(pedidoEntregado);
    }

    async cancelar(req, res) {
        const { pedidoId } = req.params;

        if (!pedidoId)
            throw new CampoRequerido("pedidoId")

        if (!isValidObjectId(pedidoId))
            throw new FormatoInvalido("pedidoId")

        const pedidoCancelado = await this.pedidoService.cancelar(pedidoId);
        res.status(201).json(pedidoCancelado);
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

    async actualizarEstado(req,res){
        const body = req.body
        pedidoActualizado = await this.pedidoService.actualizarEstado(body)
        res.status(200).json(pedidoActualizado)
    }

}