enum CategoriProducto {
  Herramienta = "Herramienta",
  Material = "Material",
  Electrico = "Electrico",
  Plomeria = "Plomeria",
}

const codigoProducto: number = 1001;
const nombreProducto: string = "Martillo";
const enStock: boolean = true;
const precioUnitario: number = 45.50;
const categoria: CategoriProducto = CategoriProducto.Herramienta;

//tu´la de registro
type RegistroProducto = [number, string, CategoriProducto, number, boolean];

const producto1: RegistroProducto = [1001, "Taladro", CategoriProducto.Electrico, 450.00, true];

const [, nombreP1, , precioP1] = producto1;
console.log(`Nombre: ${nombreP1}`);
console.log(`Precio: ${precioP1}`);

//lista enlazada simple
class Nodo<T> {
  public valor: T;
  public siguiente: Nodo<T> | null;

  constructor(valor: T) {
    this.valor = valor;
    this.siguiente = null;
  }
}

interface ILista<T> {
  insertarAlFinal(valor: T): void;
  eliminarPrimero(): T | null;
  buscar(valor: T): boolean;
  tamaño(): number;
  imprimir(): void;
}

class ListaEnlazada<T> implements ILista<T> {
  private cabeza: Nodo<T> | null = null;

  insertarAlFinal(valor: T): void {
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

  eliminarPrimero(): T | null {
    if (this.cabeza === null) return null;
    const valor = this.cabeza.valor;
    this.cabeza = this.cabeza.siguiente;
    return valor;
  }

  buscar(valor: T): boolean {
    let actual = this.cabeza;
    while (actual !== null) {
      if (actual.valor === valor) return true;
      actual = actual.siguiente;
    }
    return false;
  }

  tamaño(): number {
    let contador = 0;
    let actual = this.cabeza;
    while (actual !== null) {
      contador++;
      actual = actual.siguiente;
    }
    return contador;
  }

  imprimir(): void {
    let actual = this.cabeza;
    while (actual !== null) {
      console.log(actual.valor);
      actual = actual.siguiente;
    }
  }
}

console.log("\n--- Lista Enlazada ---");
const listaClientes = new ListaEnlazada<string>();
listaClientes.insertarAlFinal("Juan");
listaClientes.insertarAlFinal("María");
listaClientes.insertarAlFinal("Pedro");
listaClientes.insertarAlFinal("Ana");

console.log("Buscar María (existe):", listaClientes.buscar("María"));
console.log("Buscar Carlos (no existe):", listaClientes.buscar("Carlos"));

console.log("Eliminando primero:", listaClientes.eliminarPrimero());

console.log("Lista resultante:");
listaClientes.imprimir();

//pila - historial de
interface IPila<T> {
  apilar(elemento: T): void;
  desapilar(): T | undefined;
  tope(): T | undefined;
  tamaño(): number;
  estaVacia(): boolean;
}

class PilaArreglo<T> implements IPila<T> {
  private elementos: T[] = [];

  apilar(elemento: T): void {
    this.elementos.push(elemento);
  }

  desapilar(): T | undefined {
    return this.elementos.pop();
  }

  tope(): T | undefined {
    return this.elementos[this.elementos.length - 1];
  }

  tamaño(): number {
    return this.elementos.length;
  }

  estaVacia(): boolean {
    return this.elementos.length === 0;
  }
}

console.log("\n--- Pila: Historial de Navegación ---");
const historial = new PilaArreglo<string>();
historial.apilar("google.com");
historial.apilar("unah.edu.hn");
historial.apilar("campus.unah.edu.hn");
historial.apilar("correo.unah.edu.hn");

console.log("Página actual:", historial.tope());

console.log("Atrás:", historial.desapilar());
console.log("Atrás:", historial.desapilar());

console.log("Páginas restantes:", historial.tamaño());

//cola - sistema de ateccion al cliente
interface ICola<T> {
  encolar(elemento: T): void;
  desencolar(): T | undefined;
  frente(): T | undefined;
  tamaño(): number;
  estaVacia(): boolean;
}

class ColaArreglo<T> implements ICola<T> {
  private elementos: T[] = [];

  encolar(elemento: T): void {
    this.elementos.push(elemento);
  }

  desencolar(): T | undefined {
    return this.elementos.shift();
  }

  frente(): T | undefined {
    return this.elementos[0];
  }

  tamaño(): number {
    return this.elementos.length;
  }

  estaVacia(): boolean {
    return this.elementos.length === 0;
  }
}

console.log("\n--- Cola: Atención al Cliente ---");
const caja = new ColaArreglo<string>();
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

//metodos de arreglos y complejidad
interface Venta {
  id: number;
  producto: string;
  monto: number;
  categoria: string;
  pagado: boolean;
}

const ventas: Venta[] = [
  { id: 1, producto: "Martillo",       monto: 120.00, categoria: "Herramienta", pagado: true  },
  { id: 2, producto: "Cable 10m",      monto: 85.50,  categoria: "Electrico",   pagado: false },
  { id: 3, producto: "Llave inglesa",  monto: 95.00,  categoria: "Herramienta", pagado: true  },
  { id: 4, producto: "Tubo PVC 1/2",   monto: 32.00,  categoria: "Plomeria",    pagado: true  },
  { id: 5, producto: "Taladro",        monto: 450.00, categoria: "Electrico",   pagado: false },
  { id: 6, producto: "Cemento 50kg",   monto: 210.00, categoria: "Material",    pagado: true  },
  { id: 7, producto: "Sierra circular",monto: 380.00, categoria: "Herramienta", pagado: true  },
  { id: 8, producto: "Cinta métrica",  monto: 55.00,  categoria: "Herramienta", pagado: false },
];

console.log("\n--- Métodos de Arreglos ---");

// filter — O(n): recorre cada elemento una vez
const ventasPagadas: Venta[] = ventas.filter(v => v.pagado === true);
console.log("Ventas pagadas:", ventasPagadas.map(v => v.producto));

// map — O(n): recorre cada elemento una vez
const nombresProductos: string[] = ventas.map(v => v.producto);
console.log("Nombres de productos:", nombresProductos);

// reduce — O(n): recorre cada elemento una vez
const totalVentas: number = ventas.reduce((acc, v) => acc + v.monto, 0);
console.log("Total ventas:", totalVentas);

// filter + reduce encadenados — O(n) + O(n) = O(n)
const totalHerramientas: number = ventas
  .filter(v => v.categoria === "Herramienta")
  .reduce((acc, v) => acc + v.monto, 0);
console.log("Total Herramientas:", totalHerramientas);

// sort — O(n log n): algoritmo de comparacion; map posterior O(n)
ventas.sort((a, b) => b.monto - a.monto);
ventas.map(v => console.log(`${v.producto}: L.${v.monto}`));