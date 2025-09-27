import { Moneda } from "../models/entities/Moneda.js";
import { EstadoPedido } from "../models/entities/pedido/estadoPedido.js";
import { TipoUsuario } from "../models/entities/usuario/tipoUsuario.js";

export function esEstadoValido(estado) {
    return Object.values(EstadoPedido).includes(estado)
}

export function esMonedaValida(moneda) {
    return Object.values(Moneda).includes(moneda)
}

export function esTipoUsuarioValido(rol) {
    return Object.values(TipoUsuario).includes(rol)
}