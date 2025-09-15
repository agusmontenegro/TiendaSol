import { FormatoInvalido } from "../../../errors/formatoInvalido.js";

export class Email {
    constructor(email) {
        this.email = email;

        if (!this.esValido()) {
            throw new FormatoInvalido(email);
        }
    }

    esValido() {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(this.email);
    }
}