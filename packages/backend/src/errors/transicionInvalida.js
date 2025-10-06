export class TransicionInvalida extends Error {
    constructor(estado, nuevoEstado) {
        super();
        this.message = `Transición inválida: no se puede pasar de ${estado} a ${nuevoEstado}`
    }
}