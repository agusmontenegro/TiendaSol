export class CampoInconsistente extends Error {
    constructor(campo, motivo) {
        super();
        this.message = `El campo ${campo} es considerado inconsistente porque ${motivo}`
    }
}