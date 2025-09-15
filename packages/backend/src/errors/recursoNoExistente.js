export class RecursoNoExistente extends Error {
    constructor(recurso, id) {
        super();
        this.message = "El recurso " + recurso + " con id: " + id + " no existe.";
    }
}