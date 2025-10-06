export const EstadoPedido = Object.freeze({
    PENDIENTE: "pendiente",
    CONFIRMADO: "confirmado",
    EN_PREPARACION: "en_preparacion",
    ENVIADO: "enviado",
    ENTREGADO: "entregado",
    CANCELADO: "cancelado"
});

//No supe donde poner esta clase: nose si es del todo un service ya que ahi se orquestan reglas del flujo y no las reglas de negocio
//Tampoco se del todo si es una entidad, lo dejo aca por ahora
export class TransicionesDeEstado {
    static transicionesValidas = Object.freeze({
        [EstadoPedido.PENDIENTE]: [EstadoPedido.CONFIRMADO, EstadoPedido.CANCELADO],
        [EstadoPedido.CONFIRMADO]: [EstadoPedido.EN_PREPARACION, EstadoPedido.CANCELADO],
        [EstadoPedido.EN_PREPARACION]: [EstadoPedido.ENVIADO, EstadoPedido.CANCELADO],
        [EstadoPedido.ENVIADO]: [EstadoPedido.ENTREGADO, EstadoPedido.CANCELADO],
        [EstadoPedido.ENTREGADO]: [],
        [EstadoPedido.CANCELADO]: []
    });

    static puedeTransicionar(de, a) {
        // Permitir transición inicial desde estado no definido
        if ((de === undefined || de === null) && a === EstadoPedido.PENDIENTE) {
            return true;
        }

        const posibles = this.transicionesValidas[de] || [];
        return posibles.includes(a);
    }
}