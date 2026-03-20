
class Contenido {
    constructor(titulo, genero, anio) {
        this.titulo = titulo;
        this.genero = genero;
        this.anio = anio;
        this.disponible = true;
    }

    ficha() {
        return `Titulo: ${this.titulo}, 
        Genero: ${this.genero}, 
        Año: ${this.anio}`;
    }

    retirar() {
        this.disponible = false;
        return `${this.titulo} ha sido retirado`;
    }

    estado() {
        return this.disponible ? "Disponible" : "Retirado";
    }
}

class Pelicula extends Contenido {
    constructor(titulo, genero, anio, duracion) {
        super(titulo, genero, anio);
        this.duracion = duracion;
    }

    duracionFormateada() {
        let horas = Math.floor(this.duracion / 60);
        let minutos = this.duracion % 60;
        return `${horas}h ${minutos}min`;
    }

    ficha() {
        return super.ficha() + `,
        Duracion: ${this.duracionFormateada()}`;
    }
}

class Serie extends Contenido {
    constructor(titulo, genero, anio, temporadas) {
        super(titulo, genero, anio);
        this.temporadas = temporadas;
        this.episodiosPorTemporada = 0;
    }

    registrarEpisodios(cantidad) {
        this.episodiosPorTemporada = cantidad;
        return `Se registraron ${cantidad} episodios por temporada`;
    }

    totalEpisodios() {
        return this.temporadas * this.episodiosPorTemporada;
    }

    ficha() {
        return super.ficha() + `,
        Temporadas: ${this.temporadas},
        Total episodios: ${this.totalEpisodios()}`;
    }
}
const peli1 = new Pelicula("Avatar", "Ciencia Ficcion", 2009, 162);
const peli2 = new Pelicula("Titanic", "Drama", 1997, 195);
const peli3 = new Pelicula("Avengers", "Accion", 2012, 143);

const serie1 = new Serie("Breaking Bad", "Drama", 2008, 5);
const serie2 = new Serie("Stranger Things", "Ciencia Ficcion", 2016, 4);
const serie3 = new Serie("Dark", "Misterio", 2017, 3);

serie1.registrarEpisodios(10);
serie2.registrarEpisodios(8);
serie3.registrarEpisodios(10);

const catalogo = [peli1, peli2, peli3, serie1, serie2, serie3];

for (let i = 0; i < catalogo.length; i++) {
    console.log(catalogo[i].ficha());
}

peli1.retirar();
serie2.retirar();

console.log(peli1.estado());
console.log(serie2.estado());

let disponibles = 0;

for (let i = 0; i < catalogo.length; i++) {
    if (catalogo[i].disponible === true) {
        disponibles++;
    }
}

console.log(`Disponibles: ${disponibles}`);