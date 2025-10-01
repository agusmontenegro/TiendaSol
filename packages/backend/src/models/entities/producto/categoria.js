import { CampoRequerido } from "../../../errors/campoRequerido.js";

export class Categoria {
    constructor(categoriaData) {
        if (!categoriaData.nombre) {
            throw new CampoRequerido("Nombre");
        }

        this.nombre = categoriaData.nombre;
    }

    getNombre() {
        return this.nombre;
    }

    setNombre(valor) {
        if (!valor) {
            throw new CampoRequerido("Nombre");
        }
        this.nombre = valor;
    }
}
