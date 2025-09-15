export class CampoRequerido extends Error {
    constructor(campo) {
        super();
        this.message = "Se requiere el campo: " + campo;
    }
}