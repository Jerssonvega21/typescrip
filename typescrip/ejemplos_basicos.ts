// ═══════════════════════════════════════════════════════════════════════
// EJEMPLOS BÁSICOS DE TYPESCRIPT - Paso a Paso
// ═══════════════════════════════════════════════════════════════════════

// ──────────────────────────────────────────────────────────────────────
// 1. TIPOS BÁSICOS EN TYPESCRIPT
// ──────────────────────────────────────────────────────────────────────

// Tipos primitivos
const nombre: string = "Juan";           // Texto
const edad: number = 25;                 // Número
const activo: boolean = true;            // Verdadero/Falso
const nada: null = null;                 // Nulo
const indefinido: undefined = undefined; // Indefinido

// Arreglos
const numeros: number[] = [1, 2, 3, 4, 5];
const nombres: Array<string> = ["Juan", "María", "Carlos"];

// Union types (múltiples tipos permitidos)
const valor: string | number = 42;       // Puede ser string O number


// ──────────────────────────────────────────────────────────────────────
// 2. INTERFACES - Definir la estructura de un objeto
// ──────────────────────────────────────────────────────────────────────

// Interfaz simple
interface Persona {
  nombre: string;
  edad: number;
  email: string;
}

// Usar la interfaz
const persona1: Persona = {
  nombre: "Juan García",
  edad: 30,
  email: "juan@example.com"
};

// Interfaz con propiedades opcionales
interface Auto {
  marca: string;
  modelo: string;
  año?: number;              // El ? significa que es opcional
  activo?: boolean;
}

const miAuto: Auto = {
  marca: "Toyota",
  modelo: "Corolla"
  // año no es obligatorio
};


// ──────────────────────────────────────────────────────────────────────
// 3. FUNCIONES CON TIPOS
// ──────────────────────────────────────────────────────────────────────

// Función simple
function saludar(nombre: string): string {
  return `Hola, ${nombre}!`;
}

// Función con múltiples parámetros
function sumar(a: number, b: number): number {
  return a + b;
}

// Función que retorna void (no retorna nada)
function mostrarMensaje(mensaje: string): void {
  console.log(mensaje);
}

// Función con parámetros opcionales
function crearUsuario(nombre: string, email?: string): string {
  if (email) {
    return `Usuario ${nombre} con email ${email}`;
  }
  return `Usuario ${nombre} sin email`;
}

// Función que acepta parámetros de diferentes tipos
function procesar(valor: string | number): string {
  if (typeof valor === "string") {
    return valor.toUpperCase();
  } else {
    return (valor * 2).toString();
  }
}


// ──────────────────────────────────────────────────────────────────────
// 4. ARREGLOS TIPADOS
// ──────────────────────────────────────────────────────────────────────

// Arreglo de números
const calificaciones: number[] = [85, 90, 92, 88, 95];

// Arreglo de strings
const frutas: string[] = ["manzana", "banana", "naranja"];

// Arreglo de objetos (usando interfaz)
interface Producto {
  id: number;
  nombre: string;
  precio: number;
}

const productos: Producto[] = [
  { id: 1, nombre: "Laptop", precio: 1000 },
  { id: 2, nombre: "Mouse", precio: 25 },
  { id: 3, nombre: "Teclado", precio: 75 }
];

// Métodos de arreglos con tipos
const numeros2: number[] = [1, 2, 3, 4, 5];

// Map: transforma cada elemento
const doubles = numeros2.map((n: number): number => n * 2);
// Resultado: [2, 4, 6, 8, 10]

// Filter: filtra elementos
const pares = numeros2.filter((n: number): boolean => n % 2 === 0);
// Resultado: [2, 4]

// Reduce: combina elementos en uno solo
const suma = numeros2.reduce((total: number, n: number): number => total + n, 0);
// Resultado: 15


// ──────────────────────────────────────────────────────────────────────
// 5. EJEMPLO COMPLETO: Carrito de Compras
// ──────────────────────────────────────────────────────────────────────

interface Articulo {
  id: number;
  nombre: string;
  precio: number;
  cantidad: number;
}

interface Carrito {
  articulos: Articulo[];
  total: number;
}

// Función para agregar artículo al carrito
function agregarArticulo(carrito: Carrito, articulo: Articulo): void {
  carrito.articulos.push(articulo);
  carrito.total += articulo.precio * articulo.cantidad;
}

// Función para calcular el total
function calcularTotal(articulos: Articulo[]): number {
  return articulos.reduce((total: number, art: Articulo): number => {
    return total + (art.precio * art.cantidad);
  }, 0);
}

// Función para obtener artículos por rango de precio
function articulosPorPrecio(articulos: Articulo[], minimo: number, maximo: number): Articulo[] {
  return articulos.filter((art: Articulo): boolean => {
    return art.precio >= minimo && art.precio <= maximo;
  });
}

// Usar las funciones
const miCarrito: Carrito = {
  articulos: [],
  total: 0
};

// Agregar artículos
agregarArticulo(miCarrito, {
  id: 1,
  nombre: "Laptop",
  precio: 1200,
  cantidad: 1
});

agregarArticulo(miCarrito, {
  id: 2,
  nombre: "Mouse",
  precio: 30,
  cantidad: 2
});


// ──────────────────────────────────────────────────────────────────────
// 6. COMPARACIÓN: JavaScript vs TypeScript
// ──────────────────────────────────────────────────────────────────────

// JAVASCRIPT (sin tipos)
/*
function calcularPromedio(notas) {
  return notas.reduce((a, b) => a + b) / notas.length;
}

const resultado = calcularPromedio([85, 90, 92]);
const resultado2 = calcularPromedio("85, 90, 92");  // ¡Error en tiempo de ejecución!
*/

// TYPESCRIPT (con tipos)
/*
function calcularPromedio(notas: number[]): number {
  return notas.reduce((a: number, b: number): number => a + b) / notas.length;
}

const resultado = calcularPromedio([85, 90, 92]);  // ✓ Correcto
const resultado2 = calcularPromedio("85, 90, 92"); // ✗ Error en compilación (no ejecuta)
*/

// En TypeScript, el error se detecta ANTES de ejecutar
// En JavaScript, el error solo se detecta AL EJECUTAR


// ──────────────────────────────────────────────────────────────────────
// 7. BENEFICIOS DE TYPESCRIPT
// ──────────────────────────────────────────────────────────────────────

/*
✓ Seguridad de tipos: Los errores se detectan antes de ejecutar
✓ Mejor autocompletado: El editor sabe qué propiedades existen
✓ Documentación automática: Los tipos sirven como documentación
✓ Refactorización segura: Al cambiar un tipo, el compilador avisa
✓ Menos bugs en producción: Muchos errores se evitan en compilación
✓ Código más legible: Los tipos aclaran qué datos espera cada función

✗ Necesita compilación: Hay que convertir TypeScript a JavaScript
✗ Más código: Hay que escribir los tipos
✗ Curva de aprendizaje: Requiere aprender el sistema de tipos
*/

// ═══════════════════════════════════════════════════════════════════════
