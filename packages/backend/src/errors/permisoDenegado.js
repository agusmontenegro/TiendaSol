export class PermisoDenegado extends Error {
    constructor(rol, accion) {
        super();
        this.message = `Como ${rol} usted no posee permisos para ${accion}`
    }
}