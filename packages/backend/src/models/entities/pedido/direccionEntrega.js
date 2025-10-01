import { CampoRequerido } from "../../../errors/campoRequerido.js"

export class DireccionEntrega {
    constructor(direccionData) {
        //Supongo estos 4 campos obligatorios inicialmente
        if (!direccionData.calle) {
            throw new CampoRequerido("Calle")
        }

        if (!direccionData.ciudad) {
            throw new CampoRequerido("Ciudad")
        }

        if (!direccionData.provincia) {
            throw new CampoRequerido("Provincia")
        }

        if (!direccionData.pais) {
            throw new CampoRequerido("Pais")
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

    getCalle() {
        return this.calle;
    }

    getAltura() {
        return this.altura;
    }

    getPiso() {
        return this.piso;
    }

    getDepartamento() {
        return this.departamento;
    }

    getCodigoPostal() {
        return this.codigoPostal;
    }

    getCiudad() {
        return this.ciudad;
    }

    getProvincia() {
        return this.provincia;
    }

    getPais() {
        return this.pais;
    }

    getLat() {
        return this.lat;
    }

    getLon() {
        return this.lon;
    }

    setCalle(valor) {
        if (!valor)
            throw new CampoRequerido("Calle");
        this.calle = valor;
    }

    setAltura(valor) {
        this.altura = valor;
    }

    setPiso(valor) {
        this.piso = valor ?? "";
    }

    setDepartamento(valor) {
        this.departamento = valor ?? "";
    }

    setCodigoPostal(valor) {
        this.codigoPostal = valor;
    }

    setCiudad(valor) {
        if (!valor)
            throw new CampoRequerido("Ciudad");
        this.ciudad = valor;
    }

    setProvincia(valor) {
        if (!valor) throw new CampoRequerido("Provincia");
        this.provincia = valor;
    }

    setPais(valor) {
        if (!valor) throw new CampoRequerido("País");
        this.pais = valor;
    }

    setLat(valor) {
        this.lat = valor;
    }

    setLon(valor) {
        this.lon = valor;
    }
}