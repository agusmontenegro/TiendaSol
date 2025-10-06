import { isValidObjectId } from "mongoose";
import { FormatoInvalido } from "../errors/formatoInvalido.js";
import { CampoRequerido } from "../errors/campoRequerido.js";
import { RecursoNoExistente } from "../errors/recursoNoExistente.js";

export class ProductoController {

    constructor(productoService) {
        this.productoService = productoService
    }

    async crear(req, res) {
        const body = req.body;

        if (!body.vendedorId)
            throw new CampoRequerido("vendedorId")

        if (!isValidObjectId(body.vendedorId))
            throw new FormatoInvalido("vendedorId")

        const nuevoProducto = await this.productoService.crear(body);
        res.status(201).json(nuevoProducto);
    }

    async buscarPorId(req, res) {
        const { productoId } = req.params;

        if (!productoId)
            throw new CampoRequerido("productoId")
        if (!isValidObjectId(productoId))
            throw new FormatoInvalido("productoId")

        const producto = await this.productoService.buscarPorId(productoId);

        if (!producto)
            throw new RecursoNoExistente("Producto", productoId);

        res.status(200).json(producto);
    }

    async listarPorVendedor(req, res, next) {
        try {
         const { vendedorId } = req.params;
          if (!vendedorId) throw new CampoRequerido("vendedorId");
          if (!isValidObjectId(vendedorId)) throw new FormatoInvalido("vendedorId");

        const {
           q,
           minPrice,
           maxPrice,
           page,
          limit,
          sort,
         order
        } = req.query;

         const opciones = {
            vendedorId,
            termino: q,
            precioMinimo: minPrice !== undefined ? (Number.isNaN(Number(minPrice)) ? undefined : Number(minPrice)) : undefined,
            precioMaximo: maxPrice !== undefined ? (Number.isNaN(Number(maxPrice)) ? undefined : Number(maxPrice)) : undefined,
            pagina: page !== undefined ? (Number.isNaN(Number(page)) ? 1 : Number(page)) : 1,
            limite: limit !== undefined ? (Number.isNaN(Number(limit)) ? 20 : Number(limit)) : 20,
            orden: {
            campo: sort || "precio",
            direccion: (order === "desc" || order === "descendente") ? "desc" : "asc"
            }
        };

        const resultado = await this.productoService.listarPorVendedor(opciones);

        res.status(200).json(resultado);
        } catch (err) {
        next(err);
        }
    }
    async buscarTodos(req, res) {
        const { page = 1, limit = 10 } = req.query;
        const filtros = req.query;

        const productosPaginados = await this.productoService.buscarTodos(page, limit, filtros);
        res.status(200).json(productosPaginados);
    }
}