export class CambioEstadoPedido{

    constructor(cambioEstadoData){
        this.fecha = cambioEstadoData.fecha || new Date()
        this.estadoPedido = cambioEstadoData.estado
        this.pedido = cambioEstadoData.pedido
        this.usuario = cambioEstadoData.usuario
        this.motivo = cambioEstadoData.motivo
    }
}

