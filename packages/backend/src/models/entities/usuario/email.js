export class Email {
    constructor(email) {
        this.email = email;

        if (!this.esValido()) {
            throw new Error(`Email inválido: ${email}`);
        }
    }

    esValido() {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(this.email);
    }
}