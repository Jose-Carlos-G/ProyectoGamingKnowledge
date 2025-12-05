export default class review{
    constructor(id, puntuacionReview, tituloReview, contenido, fechaCreacion, 
        fechaActualizacion, idJuego, idUsuario){
        this.id = id;
        this.puntuacionReview = puntuacionReview;
        this.tituloReview = tituloReview;
        this.contenido = contenido;
        this.fechaCreacion = fechaCreacion;
        this.fechaActualizacion = fechaActualizacion;
        this.idJuego = idJuego;
        this.idUsuario = idUsuario;
    }

    toJSON(){
        return{
            id: this.id,
            puntuacionReview: this.puntuacionReview,
            tituloReview: this.tituloReview,
            contenido: this.contenido,
            fechaCreacion: this.fechaCreacion,
            fechaActualizacion: this.fechaActualizacion,
            idJuego: this.idJuego,
            idUsuario: this.idUsuario
        }
    }

    getTitulo() {
        return this.tituloReview;
    }

    getPuntuacion() {
        return this.puntuacionReview;
    }
}