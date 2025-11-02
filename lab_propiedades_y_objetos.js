//punto 1

function Libro(titulo, autor) {
    this.titulo = titulo;
    this.autor = autor;
    this.prestado = false; // al inicio el libro está disponible

    this.prestar = function () {
        if (!this.prestado) {  
            this.prestado = true;
            return `"${this.titulo}" ha sido prestado.`; 
        } else {
            return `Error: "${this.titulo}" ya está prestado.`; 
        }
    };
}

// Prueba
const libro1 = new Libro("Cien Años de Soledad", "Gabriel García Márquez");

console.log(libro1.prestar()); //  primera vez
console.log(libro1.prestar()); //  segunda vez


//punto 2

function ListaCompras() {

  this.productos = [];

  this.agregar = function (producto) {
    if (producto !== "") {
      this.productos[this.productos.length] = producto;
    } else {
      console.log("Debes escribir un producto.");
    }
  };

  this.mostrar = function () {
    console.log("Lista de Compras:");

    if (this.productos.length === 0) {
      console.log("La lista está vacía.");
    }

    for (let i = 0; i < this.productos.length; i++) {
      console.log((i + 1) + ". " + this.productos[i]);
    }
  };
}


// Prueba
const lista = new ListaCompras();

lista.agregar("Manzanas");
lista.agregar("Arroz");
lista.agregar("Leche");

lista.mostrar();
