"ezamen unidad uno";
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var CategoriProducto;
(function (CategoriProducto) {
    CategoriProducto["Herramienta"] = "Herramienta";
    CategoriProducto["Material"] = "Material";
    CategoriProducto["Electrico"] = "Electrico";
    CategoriProducto["Plomeria"] = "Plomeria";
})(CategoriProducto || (CategoriProducto = {}));
const codigoProducto = 1001;
const nombreProducto = "Martillo";
const enStock = true;
const precioUnitario = 45.50;
const categoria = CategoriProducto.Herramienta;
const producto1 = [1001, "Taladro", CategoriProducto.Electrico, 450.00, true];
const [, nombreP1, , precioP1] = producto1;
console.log(`Nombre: ${nombreP1}`);
console.log(`Precio: ${precioP1}`);
//lista enlazada simple
class Nodo {
    valor;
    siguiente;
    constructor(valor) {
        this.valor = valor;
        this.siguiente = null;
    }
}
class ListaEnlazada {
    cabeza = null;
    insertarAlFinal(valor) {
        const nuevo = new Nodo(valor);
        if (this.cabeza === null) {
            this.cabeza = nuevo;
            return;
        }
        let actual = this.cabeza;
        while (actual.siguiente !== null) {
            actual = actual.siguiente;
        }
        actual.siguiente = nuevo;
    }
    eliminarPrimero() {
        if (this.cabeza === null)
            return null;
        const valor = this.cabeza.valor;
        this.cabeza = this.cabeza.siguiente;
        return valor;
    }
    buscar(valor) {
        let actual = this.cabeza;
        while (actual !== null) {
            if (actual.valor === valor)
                return true;
            actual = actual.siguiente;
        }
        return false;
    }
    tamaño() {
        let contador = 0;
        let actual = this.cabeza;
        while (actual !== null) {
            contador++;
            actual = actual.siguiente;
        }
        return contador;
    }
    imprimir() {
        let actual = this.cabeza;
        while (actual !== null) {
            console.log(actual.valor);
            actual = actual.siguiente;
        }
    }
}
console.log("\n--- Lista Enlazada ---");
const listaClientes = new ListaEnlazada();
listaClientes.insertarAlFinal("Juan");
listaClientes.insertarAlFinal("María");
listaClientes.insertarAlFinal("Pedro");
listaClientes.insertarAlFinal("Ana");
console.log("Buscar María (existe):", listaClientes.buscar("María"));
console.log("Buscar Carlos (no existe):", listaClientes.buscar("Carlos"));
console.log("Eliminando primero:", listaClientes.eliminarPrimero());
console.log("Lista resultante:");
listaClientes.imprimir();
class PilaArreglo {
    elementos = [];
    apilar(elemento) {
        this.elementos.push(elemento);
    }
    desapilar() {
        return this.elementos.pop();
    }
    tope() {
        return this.elementos[this.elementos.length - 1];
    }
    tamaño() {
        return this.elementos.length;
    }
    estaVacia() {
        return this.elementos.length === 0;
    }
}
console.log("\n--- Pila: Historial de Navegación ---");
const historial = new PilaArreglo();
historial.apilar("google.com");
historial.apilar("unah.edu.hn");
historial.apilar("campus.unah.edu.hn");
historial.apilar("correo.unah.edu.hn");
console.log("Página actual:", historial.tope());
console.log("Atrás:", historial.desapilar());
console.log("Atrás:", historial.desapilar());
console.log("Páginas restantes:", historial.tamaño());
class ColaArreglo {
    elementos = [];
    encolar(elemento) {
        this.elementos.push(elemento);
    }
    desencolar() {
        return this.elementos.shift();
    }
    frente() {
        return this.elementos[0];
    }
    tamaño() {
        return this.elementos.length;
    }
    estaVacia() {
        return this.elementos.length === 0;
    }
}
console.log("\n--- Cola: Atención al Cliente ---");
const caja = new ColaArreglo();
caja.encolar("Juan");
caja.encolar("María");
caja.encolar("Pedro");
caja.encolar("Ana");
caja.encolar("Carlos");
console.log("Al frente:", caja.frente());
console.log("Atendiendo:", caja.desencolar());
console.log("Atendiendo:", caja.desencolar());
console.log("Atendiendo:", caja.desencolar());
console.log("Clientes esperando:", caja.tamaño());
const ventas = [
    { id: 1, producto: "Martillo", monto: 120.00, categoria: "Herramienta", pagado: true },
    { id: 2, producto: "Cable 10m", monto: 85.50, categoria: "Electrico", pagado: false },
    { id: 3, producto: "Llave inglesa", monto: 95.00, categoria: "Herramienta", pagado: true },
    { id: 4, producto: "Tubo PVC 1/2", monto: 32.00, categoria: "Plomeria", pagado: true },
    { id: 5, producto: "Taladro", monto: 450.00, categoria: "Electrico", pagado: false },
    { id: 6, producto: "Cemento 50kg", monto: 210.00, categoria: "Material", pagado: true },
    { id: 7, producto: "Sierra circular", monto: 380.00, categoria: "Herramienta", pagado: true },
    { id: 8, producto: "Cinta métrica", monto: 55.00, categoria: "Herramienta", pagado: false },
];
console.log("\n--- Métodos de Arreglos ---");
// filter — O(n): recorre cada elemento una vez
const ventasPagadas = ventas.filter(v => v.pagado === true);
console.log("Ventas pagadas:", ventasPagadas.map(v => v.producto));
// map — O(n): recorre cada elemento una vez
const nombresProductos = ventas.map(v => v.producto);
console.log("Nombres de productos:", nombresProductos);
// reduce — O(n): recorre cada elemento una vez
const totalVentas = ventas.reduce((acc, v) => acc + v.monto, 0);
console.log("Total ventas:", totalVentas);
// filter + reduce encadenados — O(n) + O(n) = O(n)
const totalHerramientas = ventas
    .filter(v => v.categoria === "Herramienta")
    .reduce((acc, v) => acc + v.monto, 0);
console.log("Total Herramientas:", totalHerramientas);
// sort — O(n log n): algoritmo de comparacion; map posterior O(n)
ventas.sort((a, b) => b.monto - a.monto);
ventas.map(v => console.log(`${v.producto}: L.${v.monto}`));
//# sourceMappingURL=index.js.map