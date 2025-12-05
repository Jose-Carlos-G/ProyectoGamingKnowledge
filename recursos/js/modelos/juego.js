export default class juego{
    constructor(id, titulo, descripcion, fechaLanzamiento, tipo, urlImagen,  
                urlImagenV, urlBanner, icono, capturas = [], plataforma, 
                genero, clasificacionEdad, puntuacion, idDesarrollador){
        this.id = id;
        this.titulo = titulo;
        this.descripcion = descripcion;
        this.fechaLanzamiento = fechaLanzamiento;
        this.tipo = tipo;
        this.urlImagen = urlImagen;
        this.urlImagenV = urlImagenV;
        this.urlBanner = urlBanner;
        this.icono = icono;
        this.capturas = capturas;
        this.plataforma = plataforma;
        this.genero = genero;
        this.clasificacionEdad = clasificacionEdad;
        this.puntuacion = puntuacion;
        this.idDesarrollador = idDesarrollador;
    }

    toJSON(){
        return{
            id: this.id,
            titulo: this.titulo,
            descripcion: this.descripcion,
            fechaLanzamiento: this.fechaLanzamiento,
            tipo: this.tipo,
            urlImagen: this.urlImagen,
            urlImagenV: this.urlImagenV,
            urlBanner: this.urlBanner,
            icono: this.icono,
            capturas: this.capturas,
            plataforma: this.plataforma,
            genero: this.genero,
            clasificacionEdad: this.clasificacionEdad,
            puntuacion: this.puntuacion,
            idDesarrollador: this.idDesarrollador
        };
    }

    getTitulo() {
        return this.titulo;
    }

    getPuntuacion() {
        return this.puntuacion;
    }
}