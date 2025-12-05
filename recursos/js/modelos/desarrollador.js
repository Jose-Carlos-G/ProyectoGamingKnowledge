export default class desarrollador{
    constructor(id, nombre, pais, fechaFundacion, urlWeb, descripcion, logoUrl, urlBanner){
        this.id = id;
        this.nombre = nombre;
        this.pais = pais;
        this.fechaFundacion = fechaFundacion;
        this.urlWeb = urlWeb;
        this.descripcion = descripcion;
        this.logoUrl = logoUrl,
        this.urlBanner = urlBanner;
    }

    toJSON(){
        return{
            id: this.id,
            nombre: this.nombre,
            pais: this.pais,
            fechaFundacion: this.fechaFundacion,
            urlWeb: this.urlWeb,
            descripcion: this.descripcion,
            logoUrl: this.logoUrl,
            urlBanner: this.urlBanner
        };
    }

    getNombre() {
        return this.nombre;
    }

    getPais() {
        return this.pais;
    }
}