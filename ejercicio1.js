class Empleado {
    constructor(nombre, cargo, salario) {
        this.nombre = nombre;
        this.cargo = cargo;
        this.salario = salario;
        this.activo = true;
    }

    presentarse() {
        return `Hola, soy ${this.nombre} y trabajo como ${this.cargo}`;
    
    }

    calcularSalarioAnual() {
        return this.salario * 12;
    }

    desactivar() {
        this.activo = false; 
        return `${this.nombre} ha sido desactivado`;
    }

    info() {
        return `nombre: ${this.nombre}, 
        cargo: ${this.cargo}, 
        salario: ${this.salario},
        estado: ${this.activo}`; 
    }
}   

const empleado1 = new Empleado("Manuel Gomez",
     "Desarrollador FullStack", 3000);
const empleado2 = new Empleado("Alexandra Diaz",
      "Desarrollador FullStack", 2000);
const empleado3 = new Empleado("Ivan Chavez",
    "Desarrollador FullStack", 5000);

console.log(empleado1.presentarse());
console.log(empleado1.calcularSalarioAnual());
console.log(empleado1.info());

console.log(empleado2.presentarse());
console.log(empleado2.calcularSalarioAnual());
console.log(empleado2.info());

console.log(empleado3.presentarse());
console.log(empleado3.calcularSalarioAnual());
console.log(empleado3.info());


empleado1.desactivar();
console.log(empleado1.info());

class Lider extends Empleado {
    constructor(nombre, salario, equipo) {
     super(nombre, "lider de equipo", salario);
     this.equipo = equipo;
    }

presentarEquipo() {
    return `El equipo es: ${this.equipo.join(",")}`;
}

agregarMiembro(nombre) {
    this.equipo.push(nombre);
    return `${nombre} Ha sido agregado al equipo.`;
}

info() {
    return super.info() + `Equipo: ${this.equipo.length}`;
}

}

const lider1 = new Lider("Alex", 7000, ["Alexa", "Oscar"]);
console.log(lider1.calcularSalarioAnual());