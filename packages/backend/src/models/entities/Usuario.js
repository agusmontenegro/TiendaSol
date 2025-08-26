export class Usuario{
    constructor(usuarioData){
        this.id = usuarioData.id
        this.nombre = usuarioData.nombre
        this.email = usuarioData.email
        this.telefono = usuarioData.telefono
        this.tipo = usuarioData.tipo
        this.fechaAlta = usuarioData.fechaAlta || new Date()
    }
}