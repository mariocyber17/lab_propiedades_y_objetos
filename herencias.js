class Vehiculos {
    constructor(marca, modelo, placa) {
        this.marca = marca;
        this.modelo = modelo;
        this.placa = placa;
        this.encendido = false;
    }
    encender() {
        this.encendido = true;
        console.log(`El vehículo ${this.marca} está encendido`);
    }
    apagar() {
        this.encendido = false;
        console.log(`El vehículo ${this.marca} está apagado`);
    }
}
const auto1 = new Vehiculos("BMW", 2025, "ABC123");
const auto2 = new Vehiculos("Audi", 2024, "ELA675");
auto1.encender();
auto2.apagar();
class Carro extends Vehiculos {
    constructor(marca, modelo, placa, puertas) {
        super(marca, modelo, placa);
        this.puertas = puertas;
    }
    abrirPuertas() {
        console.log("Las puertas están abiertas");
    }
}
class Moto extends Vehiculos {
    constructor(marca, modelo, placa, cilindraje) {
        super(marca, modelo, placa);
        this.cilindraje = cilindraje;
    }
    derrapo() {
        console.log("La moto se derrapó");
    }
}
const moto1 = new Moto("AKT", 2020, "ASR456", 600);
moto1.encender();