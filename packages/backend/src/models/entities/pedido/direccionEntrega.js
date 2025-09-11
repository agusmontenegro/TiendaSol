export class DireccionEntrega {
    constructor(direccionData) {
        //Supongo estos 4 campos obligatorios inicialmente
        if (!direccionData.calle) {
            throw new Error("El campo Calle es obligatorio")
        }

        if (!direccionData.ciudad) {
            throw new Error("El campo Ciudad es obligatorio")
        }

        if (!direccionData.provincia) {
            throw new Error("El campo Provincia es obligatorio")
        }

        if (!direccionData.pais) {
            throw new Error("El campo País es obligatorio")
        }

        this.calle = direccionData.calle
        this.altura = direccionData.altura
        this.piso = direccionData.piso ?? ""
        this.departamento = direccionData.departamento ?? ""
        this.codigoPostal = direccionData.codigoPostal
        this.ciudad = direccionData.ciudad
        this.provincia = direccionData.provincia
        this.pais = direccionData.pais
        this.lat = direccionData.lat
        this.lon = direccionData.lon
    }
}