export class FormatoInvalido extends Error {
    constructor(parametro) {
        super();
        this.message = "Parámetro con formato incorrecto: " + parametro;
    }
}