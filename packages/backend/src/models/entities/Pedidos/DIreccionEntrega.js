export class DireccionEntrega{
    constructor(direccionData){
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