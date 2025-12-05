export default class usuario{
    constructor(id, nombre, email, clave, tipo, urlAvatar, 
        bio, fechaCreacion, fechaActualizacion, favoritos = []){
        this.id = id;
        this.nombre = nombre;
        this.email = email;
        this.clave = clave;
        this.tipo = tipo;
        this.urlAvatar = urlAvatar;
        this.bio = bio;
        this.fechaCreacion = fechaCreacion;
        this.fechaActualizacion = fechaActualizacion;
        this.favoritos = favoritos ?? [];
    }

    toJSON(){
        return{
            id: this.id,
            nombre: this.nombre,
            email: this.email,
            clave: this.clave,
            tipo: this.tipo,
            urlAvatar: this.urlAvatar,
            bio: this.bio,
            fechaCreacion: this.fechaCreacion,
            fechaActualizacion: this.fechaActualizacion,
            favoritos: this.favoritos
        };
    }

    getNombre() {
        return this.nombre;
    }

    getEmail() {
        return this.email;
    }
}