export class Categoria {
    constructor(nombre) {
        if (!nombre) {
            throw new Error("El campo Nombre es obligatorio");
        }

        this.nombre = nombre
    }
}